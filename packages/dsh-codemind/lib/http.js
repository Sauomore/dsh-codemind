// HTTP 接入：注册在 DSH 的 webServer 上，只接受同源/回环请求。
//   POST /codemind/rpc      — 页面与 Host 的命令通道
//   GET  /codemind/events   — SSE：扫描进度、状态、AI 聚焦
//   GET  /codemind/health   — 自检
import { interpret, listProviders, probeStream, resolveModel } from './llm.js'
import { VIEW_IDS } from './defaults.js'
import { cacheDir } from './fsx.js'
import fs from 'node:fs/promises'
import path from 'node:path'

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS })
}

function hostIsLoopback(host) {
  const hostname = String(host || '').split(':')[0].replace(/^\[|\]$/g, '')
  return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '::1' || hostname === '0.0.0.0'
}

/** Node 版同源校验（handler 路由拿到的是 IncomingMessage）。 */
function isTrustedNode(req) {
  const host = req.headers.host || ''
  if (!host) return false
  if (req.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = req.headers.origin
  if (!origin) return hostIsLoopback(host)
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/** Fetch Request 版同源校验（resource 路由）。 */
function isTrusted(request) {
  let url
  try {
    url = new URL(request.url)
  } catch {
    return false
  }
  const host = request.headers.get('host') || url.host
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false
  const origin = request.headers.get('origin')
  if (!origin) return hostIsLoopback(host)
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

function sendNodeJson(res, status, payload) {
  try {
    const body = JSON.stringify(payload)
    res.writeHead(status, { ...JSON_HEADERS, 'content-length': Buffer.byteLength(body) })
    res.end(body)
  } catch {
    try {
      res.writeHead(500)
      res.end()
    } catch {
      /* 连接已断 */
    }
  }
}

async function readNodeBody(req, limit = 4 * 1024 * 1024) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase()
  if (type !== 'application/json') throw new Error('content-type must be application/json')
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > limit) throw new Error('request body too large')
    chunks.push(chunk)
  }
  if (total === 0) return {}
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function makeDispatcher(ctx, app) {
  return async (body) => {
    const cmd = String(body?.cmd || '')
    // 计数：排查“某个命令被反复调用”这类循环问题
    app.commands[cmd] = (app.commands[cmd] || 0) + 1
    switch (cmd) {
      case 'hello':
      case 'state':
        return app.snapshot()
      case 'activate':
        return app.activate(body.root ?? null)
      case 'scan':
        return app.scan({ force: body.force === true })
      case 'view':
        return app.view(body.view)
      case 'node':
        return app.nodeDetail(body.id)
      case 'settings': {
        if (body.patch && typeof body.patch === 'object') {
          const next = await app.settings.patch(body.patch)
          app.revision++
          app.emit({ type: 'state', reason: 'settings' })
          return next
        }
        return app.settings.get()
      }
      case 'focus':
        return app.setFocus({ view: body.view ?? null, nodeId: body.nodeId ?? null, open: body.open === true })
      case 'models':
        return {
          available: await listProviders(ctx),
          resolved: await resolveModel(ctx, app.settings.get()),
        }
      case 'interpret': {
        const settings = app.settings.get()
        if (!settings.ai?.enabled) throw new Error('AI 解读已在设置中关闭')
        let request
        if (body.nodeId) {
          const detail = await app.nodeDetail(body.nodeId)
          request = { kind: 'node', detail }
        } else {
          const graph = await app.view(body.view)
          request = { kind: 'view', graph }
        }
        const result = await interpret(ctx, settings, request)
        // 只有拿到非空正文才落盘：空结果覆盖已保存的注解/图说明等于删数据
        if (body.save !== false && result.text && result.text.trim()) {
          const viewId = VIEW_IDS.includes(body.view) ? body.view : null
          await app.mutateOverlay((overlay) => {
            if (body.nodeId) {
              overlay.notes[String(body.nodeId)] = { text: result.text, updatedAt: Date.now(), source: 'ai' }
            } else if (viewId) {
              const bucket = (overlay.views[viewId] ||= { nodes: [], edges: [], removeNodes: [], removeEdges: [] })
              bucket.summary = result.text
            }
            return true
          }, 'interpret')
        }
        return result
      }
      case 'llm-probe':
        return probeStream(ctx, app.settings.get(), body.prompt, {
          provider: body.provider,
          model: body.model,
          reasoningEffort: body.reasoningEffort,
        })
      case 'reset': {
        const p = app.active()
        if (!p) throw new Error('还没有选择项目')
        if (body.what === 'cache') {
          await fs.rm(cacheDir(p.root), { recursive: true, force: true }).catch(() => {})
          p.facts = null
          p.factsLoaded = false
          p.graphs.clear()
          p.status = { phase: 'idle', message: '', done: 0, total: 0, startedAt: 0, durationMs: 0 }
          app.revision++
          app.emit({ type: 'state', reason: 'reset-cache' })
          return { ok: true, root: p.root }
        }
        if (body.what === 'overlay') {
          const file = body.file
          if (file) await fs.rm(file, { force: true }).catch(() => {})
          p.overlay = null
          p.overlayMtime = 0
          app.revision++
          app.emit({ type: 'state', reason: 'reset-overlay' })
          return { ok: true }
        }
        throw new Error(`不认识的 reset 目标：${body.what}`)
      }
      case 'diagnostics': {
        // 排障用：客户端入口是否进了 boot graph、bundle 解析到哪个文件。
        const out = {
          pid: process.pid,
          active: app.activeRoot,
          subscribers: app.subscribers.size,
          clientReport: app.clientReport || null,
          clientError: app.clientError || null,
          node: process.versions.node,
        }
        try {
          const modules = ctx.get('clientModules')
          if (!modules) {
            out.clientModules = null
          } else {
            const graph = modules.graph?.()
            out.clientModules = {
              rev: graph?.rev ?? null,
              entry: (graph?.entries || []).find((entry) => entry.id === 'dsh-codemind') || null,
              entryCount: (graph?.entries || []).length,
              clientPath: modules.clientPath?.('dsh-codemind') ?? null,
              baseline: modules.artifactBaseline?.('dsh-codemind') ?? null,
            }
          }
        } catch (error) {
          out.clientModulesError = String(error?.message ?? error)
        }
        return out
      }
      case 'client-error': {
        app.clientError = {
          at: Date.now(),
          stage: String(body.stage || 'unknown'),
          error: String(body.error || '').slice(0, 4000),
        }
        log(`client error (${app.clientError.stage}): ${app.clientError.error}`)
        return { ok: true }
      }
      case 'client-report': {
        const report = body.report && typeof body.report === 'object' ? body.report : {}
        app.clientReport = {
          at: Date.now(),
          steps: Array.isArray(report.steps) ? report.steps.slice(0, 40) : [],
          errors: Array.isArray(report.errors) ? report.errors.slice(0, 20) : [],
          href: typeof report.href === 'string' ? report.href.slice(0, 200) : '',
          ua: typeof body.ua === 'string' ? body.ua.slice(0, 200) : '',
        }
        log(`client report: ${JSON.stringify(app.clientReport)}`)
        return { ok: true }
      }
      case 'overlay': {
        const p = app.active()
        if (!p) throw new Error('还没有选择项目')
        const overlay = await app.refreshOverlay(p)
        return overlay
      }
      case 'note': {
        const id = String(body.id || '')
        if (!id) throw new Error('note 需要 id')
        await app.mutateOverlay((overlay) => {
          const text = String(body.text ?? '').slice(0, 4000)
          if (!text.trim()) delete overlay.notes[id]
          else overlay.notes[id] = { text, updatedAt: Date.now(), source: 'user' }
          return true
        }, 'user-note')
        return app.nodeDetail(id)
      }
      default:
        throw new Error(`未知命令：${cmd}`)
    }
  }
}

function sseStream(ctx, app, request) {
  const encoder = new TextEncoder()
  let closed = false
  let cleanup = () => {}
  const stream = new ReadableStream({
    start(controller) {
      const send = (event, data) => {
        if (closed) return
        try {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))
        } catch {
          closed = true
        }
      }
      send('hello', app.snapshot())
      const unsubscribe = app.subscribe((payload) => {
        if (payload.type === 'progress') send('progress', payload)
        else if (payload.type === 'focus') send('focus', payload.focus)
        else send('state', app.snapshot())
      })
      const ping = setInterval(() => {
        if (closed) return
        try {
          controller.enqueue(encoder.encode(': ping\n\n'))
        } catch {
          closed = true
        }
      }, 20000)
      cleanup = () => {
        clearInterval(ping)
        unsubscribe()
        try {
          controller.close()
        } catch {
          /* 已关闭 */
        }
      }
      const abort = () => {
        closed = true
        cleanup()
      }
      try {
        request.signal?.addEventListener?.('abort', abort)
      } catch {
        /* ignore */
      }
    },
    cancel() {
      closed = true
      cleanup()
    },
  })
  return new Response(stream, {
    status: 200,
    headers: {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-store, no-transform',
      connection: 'keep-alive',
      'x-accel-buffering': 'no',
    },
  })
}

export function attachHttp(ctx, app, log = () => {}) {
  const server = ctx.webServer
  if (!server?.register) {
    log('webServer 不可用：页面通道未注册（工具仍然可用）')
    return () => {}
  }
  const dispatch = makeDispatcher(ctx, app)
  const disposers = []

  disposers.push(server.register({
    kind: 'exact',
    path: '/codemind/rpc',
    handler: async (req, res) => {
      if (!isTrustedNode(req)) {
        res.writeHead(403, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: 'forbidden' }))
        return
      }
      if (req.method !== 'POST') {
        res.writeHead(405, { allow: 'POST', ...JSON_HEADERS })
        res.end(JSON.stringify({ ok: false, error: 'method not allowed' }))
        return
      }
      try {
        const body = await readNodeBody(req)
        const data = await dispatch(body)
        sendNodeJson(res, 200, { ok: true, data })
      } catch (error) {
        sendNodeJson(res, 200, { ok: false, error: String(error?.message ?? error) })
      }
    },
  }))

  disposers.push(server.register({
    kind: 'exact',
    path: '/codemind/events',
    resource: async (request) => {
      if (!isTrusted(request)) return new Response('forbidden', { status: 403 })
      return sseStream(ctx, app, request)
    },
  }))

  disposers.push(server.register({
    kind: 'exact',
    path: '/codemind/health',
    resource: async () => json({
      ok: true,
      pid: process.pid,
      revision: app.revision,
      active: app.activeRoot,
      clients: app.subscribers.size,
      clientReport: app.clientReport || null,
      commands: { ...app.commands },
      version: '0.1.0',
    }),
  }))

  // 其余 /codemind/* 的请求给出明确的 JSON 404。
  // 这里必须用 handler 而不是 resource：resource 路由对非 GET/HEAD 会被 webserver 直接回 405，
  // 在插件重启的窗口期里，客户端的一次 POST 就会看到「405」这种和真实原因无关的报错。
  disposers.push(server.register({
    kind: 'prefix',
    path: '/codemind/',
    handler: async (req, res) => {
      sendNodeJson(res, 404, { ok: false, error: `no route: ${String(req.url || '').split('?')[0]}` })
    },
  }))

  return () => {
    for (const dispose of disposers) {
      try {
        dispose()
      } catch {
        /* ignore */
      }
    }
  }
}
