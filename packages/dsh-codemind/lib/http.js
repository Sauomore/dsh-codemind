// HTTP 接入：注册在 DSH 的 webServer 上。
//   POST /codemind/rpc      — 页面与 Host 的命令通道
//   GET  /codemind/events   — SSE：扫描进度、状态、AI 聚焦
//   GET  /codemind/health   — 自检
//
// 鉴权（DSH 0.3.0+ 官方方式）：
//   1) 路由声明 auth: 'required'，由 WebServer 完成 Host/Origin 与凭据校验，
//      通过后把已准入的 Peer 作为第三个参数交给 handler；
//   2) 没有 Peer 时（非 WebServer 载体）调用 connection.authentication.authenticate()，
//      与宿主使用同一套凭据验证，插件不再自己读 cookie；
//   3) 身份用于会话访问控制：owner 可访问存活会话，会话身份仅限自身/祖先；
//   4) 任何读盘的命令都必须落在“调用会话的工作区”之内。
import { interpret, listProviders, probeStream, resolveModel } from './llm.js'
import { VIEW_IDS } from './defaults.js'
import { cacheDir, settingsFile } from './fsx.js'
import { overlayFileOf } from './overlay.js'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'

const PLUGIN_VERSION = (() => {
  try {
    return createRequire(import.meta.url)('../package.json').version
  } catch {
    return '0.0.0'
  }
})()

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
}

/** 宿主注入的会话 cookie 形如 dsh-auth-<id>=…；与 ego-browser 的判定保持一致。 */
// 官方鉴权：DSH 0.3.0 起由 connection.authentication 统一验证凭据，
// 插件自己的路由也走它，不再手写 cookie 探测。
const REJECTION_UNAUTHORIZED = 401
const REJECTION_UNAVAILABLE = 503

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS })
}

function hostIsLoopback(host) {
  const hostname = String(host || '').split(':')[0].replace(/^\[|\]$/g, '')
  return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '::1' || hostname === '0.0.0.0'
}

/* ------------------------------------------------------------------ */
/* 工作区围栏：所有会读盘的命令都必须落在调用会话授权的工作区内。       */
/* ------------------------------------------------------------------ */

/** 判断 child 是否等于 parent 或位于其下（大小写不敏感，兼容 Windows）。 */
export function isInside(parent, child) {
  if (typeof parent !== 'string' || typeof child !== 'string') return false
  if (!parent || !child) return false
  const norm = (p) => path.resolve(p).replace(/[\\/]+$/, '').toLowerCase()
  const a = norm(parent)
  const b = norm(child)
  if (!a || !b) return false
  return b === a || b.startsWith(a + path.sep) || b.startsWith(a + '/')
}

/**
 * 取宿主确认的调用方身份。
 *
 * 维护者要求（#1055 第三轮）：客户端可以继续传 sessionId，
 * 但服务端必须先确认“当前身份有权访问这个会话”。
 *
 * 身份来自 handler 收到的 peer.principal（宿主认证后才有），
 * 形态在不同宿主里可能是字符串或对象，这里统一成 { kind, ... }。
 */
const principalOf = (peer) => {
  const value = peer?.principal
  if (value === undefined || value === null) return null
  if (typeof value === 'string') return { kind: value }
  if (typeof value === 'object') return value
  return null
}

/**
 * 当前身份能否访问该会话。
 *
 *  - owner：宿主主人，可访问所有存活会话
 *  - session / agent：只能访问自己，以及自己的祖先会话（子代理场景）
 *  - 其它身份：拒绝
 *
 * 会话必须真实存在，不能用伪造 id 命中。
 */
const canAccessSession = (ctx, peer, sessionId) => {
  const sessions = ctx?.sessions
  const session = typeof sessions?.get === 'function' ? sessions.get(sessionId) : null
  if (!session) return { ok: false, reason: '会话不存在' }

  const principal = principalOf(peer)
  const kind = principal?.kind
  if (kind === 'owner' || kind === 'user') return { ok: true, reason: 'owner' }

  if (kind === 'session' || kind === 'agent' || kind === 'subagent') {
    const ownId = principal?.sessionId ?? principal?.id ?? principal?.session?.id
    if (!ownId) return { ok: false, reason: '会话身份缺少 id' }
    if (ownId === sessionId) return { ok: true, reason: 'self' }
    // 允许访问自己的祖先会话（子代理读父会话）
    let cursor = session
    for (let depth = 0; cursor && depth < 16; depth++) {
      const parent = cursor.parentSession ?? cursor.header?.parentSessionId ?? cursor.header?.parent
      const parentId = typeof parent === 'string' ? parent : parent?.id
      if (!parentId) break
      if (parentId === ownId) return { ok: true, reason: 'ancestor' }
      cursor = typeof sessions.get === 'function' ? sessions.get(parentId) : null
    }
    return { ok: false, reason: '不是本会话' }
  }

  // 未知身份一律拒绝；错误里带上真实形态，方便宿主侧核对应使用的字段名。
  const shape = principal ? JSON.stringify(principal).slice(0, 120) : 'none'
  return { ok: false, reason: `无法识别的调用方身份 ${shape}` }
}

/**
 * 解析这次调用“属于哪一个工作区”。
 *
 * 维护者要求（dsh-plugin-index #1055）：只能给**调用身份获准访问的那个工作区**，
 * 不能把其他活跃会话的目录合并进来。所以这里只返回一个根。
 *
 * 取值顺序：
 *   1. 请求里带的 sessionId（客户端从 localStorage 的 dsh.sessions.current 读取，
 *      与 dsh-context 插件识别当前对话的方式一致）
 *   2. 宿主 peer 指向的会话
 *
 * 两者都没有就返回 null —— 宁可拒绝，也不要把别的会话的目录当成“当前”。
 */
export function resolveWorkspace(ctx, app, { sessionId, peer } = {}) {
  const sessions = ctx?.sessions
  const cwdOf = (session) => {
    if (!session) return null
    for (const value of [session.header?.cwd, session.cwd, session.workingDirectory, session.workspace?.root]) {
      if (typeof value === 'string' && value.trim() && path.isAbsolute(value)) return value
    }
    return null
  }
  const pick = (session, source) => {
    const root = cwdOf(session)
    if (!root) return null
    return { root, source, sessionId: session?.id ?? session?.header?.id ?? null }
  }

  // 1) 显式 sessionId —— 必须先确认当前身份有权访问该会话
  try {
    if (typeof sessionId === 'string' && sessionId) {
      const verdict = canAccessSession(ctx, peer, sessionId)
      if (!verdict.ok) {
        return { denied: `当前身份无权访问会话 ${sessionId}（${verdict.reason}）` }
      }
      const hit = pick(sessions?.get?.(sessionId), 'sessionId')
      if (hit) return hit
    }
  } catch {
    /* 会话服务不可用 */
  }

  // 2) peer 身份：不同宿主的字段名不一样，逐个试
  try {
    const ids = [peer?.sessionId, peer?.principal?.sessionId, peer?.principal?.session?.id, peer?.principal?.id]
    for (const id of ids) {
      if (typeof id !== 'string' || !id) continue
      const hit = pick(sessions?.get?.(id), 'peer')
      if (hit) return hit
    }
  } catch {
    /* peer 结构不可读 */
  }

  return null
}

/**
 * 宿主鉴权判定（与 dsh-ego-browser 的策略一致，这是官方插件的通行做法）：
 *
 *  - 新版宿主：路由加了 auth: 'required' 后，能到达 handler 的请求已经过宿主授权，
 *    并以“已准入的 peer”作为第三个参数传入。**peer 存在即为已认证**。
 *    桌面版的请求走 dsh-app:// 转发，本身不带 web cookie，所以不能再校验 cookie。
 *  - 旧版宿主：没有路由级鉴权，handler 只拿 (req, res)，peer 为 undefined。
 *    这种情况下自己校验 DSH 会话 cookie，没有就拒绝——保持 fail-closed。
 *
 * 这样既不会放过未授权请求，也不会把合法的桌面请求挡在外面。
 */
/**
 * 走官方的连接鉴权（DSH 0.3.0+）。
 *
 * 路由声明 auth: 'required' 后，WebServer 已经完成准入并把 Peer 作为第三个参数传入，
 * 这时直接用它；没有 Peer 时（非 WebServer 载体、或更早的宿主）调用
 * ctx.connection.authentication.authenticate(request)，与宿主使用同一套凭据校验。
 *
 * 两层都拿不到身份就拒绝，绝不自己猜 cookie。
 */
export async function admitRequest(ctx, request, peer) {
  if (peer !== undefined && peer !== null) return { peer, via: 'webserver' }

  const connection = ctx?.get?.('connection') ?? ctx?.connection
  const authentication = connection?.authentication
  if (typeof authentication?.authenticate === 'function') {
    try {
      const result = authentication.authenticate(request)
      if (result?.peer && !result.peer.signal?.aborted) return { peer: result.peer, via: 'authentication' }
      return { rejection: result?.rejection ?? REJECTION_UNAUTHORIZED }
    } catch {
      return { rejection: REJECTION_UNAVAILABLE }
    }
  }

  return { rejection: REJECTION_UNAUTHORIZED }
}

/** Node 版同源校验（handler 路由拿到的是 IncomingMessage）。 */
function isSameOriginNode(req) {
  const host = req.headers.host || ''
  if (!host) return false
  if (req.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = req.headers.origin
  // 没有 Origin 的请求（非浏览器、或服务端 fetch）不再自动放行，
  // 身份由 admitRequest 判断；这里只决定“同源”这一维。
  if (!origin) return true
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/** 同源判定；身份由 admitRequest 依据官方鉴权结果给出。 */
function isSameOriginOnly(req) {
  return isSameOriginNode(req)
}

/** Fetch Request 版同源判定（身份由 admitRequest 负责）。 */
function isTrusted(request) {
  let url
  try {
    url = new URL(request.url)
  } catch {
    return false
  }
  const host = request.headers.get('host') || url.host
  if (!host) return false
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      if (new URL(origin).host !== host) return false
    } catch {
      return false
    }
  }
  return true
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

export function makeDispatcher(ctx, app) {
  /** 把请求的 root 夹到“调用身份获准访问的那个工作区”里；越界直接抛错。 */
  const guard = (sessionId, root, peer) => {
    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws) {
      throw new Error('codemind: 无法确定当前会话的工作区，请先在 DSH 里打开一个会话再试')
    }
    if (ws.denied) {
      throw new Error(`codemind: ${ws.denied}`)
    }
    if (root === null || root === undefined || root === '') {
      if (!app.activeRoot) return null
      if (!isInside(ws.root, app.activeRoot)) {
        throw new Error(`codemind: 当前项目 ${app.activeRoot} 不在当前会话工作区 ${ws.root} 内`)
      }
      return null
    }
    const wanted = String(root)
    if (!path.isAbsolute(wanted)) throw new Error('codemind: root 必须是绝对路径')
    if (!isInside(ws.root, wanted)) {
      throw new Error(
        `codemind: ${wanted} 不在当前会话工作区 ${ws.root} 内。` +
          `宿主鉴权要求只允许当前会话自己的工作区。`,
      )
    }
    return wanted
  }

  /**
   * 恢复的项目可能属于别的会话（上次用过的目录），一旦不在当前会话工作区就清掉，
   * 否则用户一进来就会看到「scan: ... 不在当前会话工作区」这种无解的错误。
   */
  const dropForeignActive = (sessionId, peer) => {
    if (!app.activeRoot) return
    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws || ws.denied) return
    if (!isInside(ws.root, app.activeRoot)) {
      app.activeRoot = null
      app.revision++
    }
  }

  return async (body, peer) => {
    const cmd = String(body?.cmd || '')
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : undefined
    // 计数：排查“某个命令被反复调用”这类循环问题
    app.commands[cmd] = (app.commands[cmd] || 0) + 1
    // 追踪切换类命令：出问题时能直接看到“到没到宿主、结果如何”，不用靠猜
    const trace = (outcome, detail) => {
      if (!['activate', 'scan', 'workspaces', 'hello', 'state'].includes(cmd)) return
      try {
        const file = path.join(path.dirname(settingsFile()), 'rpc.log')
        const line = `${new Date().toISOString()} ${cmd} ${outcome} ${detail} session=${sessionId ?? '(none)'} principal=${JSON.stringify(peer?.principal ?? null)} workspace=${(() => { const w = resolveWorkspace(ctx, app, { sessionId, peer }); return w?.denied ? 'denied:' + w.denied : w?.root ?? '(none)' })()}\n`
        fs.appendFile(file, line).catch(() => {})
      } catch {
        /* 追踪失败不影响主流程 */
      }
    }
    try {
      const result = await dispatchInner(body, peer)
      const ws = resolveWorkspace(ctx, app, { sessionId, peer })
      // 快照里带上“本会话获准的工作区”，界面据此显示并做“使用当前会话”按钮
      if (result && typeof result === 'object' && 'revision' in result) {
        result.workspaceRoot = ws?.root ?? null
        result.workspaceSource = ws?.source ?? null
      }
      const active = result && typeof result === 'object' ? (result.active?.root ?? null) : null
      trace('ok', `root=${JSON.stringify(body?.root ?? null)} active=${JSON.stringify(active)}`)
      return result
    } catch (error) {
      trace('error', `root=${JSON.stringify(body?.root ?? null)} msg=${String(error?.message ?? error).slice(0, 160)}`)
      throw error
    }
  }

  async function dispatchInner(body, peer) {
    const cmd = String(body?.cmd || '')
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : undefined
    // 状态、图表、节点详情都是“读取项目数据”，与 activate/scan 一样必须先确认身份。
    // 之前只有激活和扫描走了围栏，其余命令会漏出别的会话已打开的项目内容。
    const access = resolveWorkspace(ctx, app, { sessionId, peer })
    const requireAccess = () => {
      if (!access) {
        throw new Error('codemind: 无法确定当前会话的工作区，请先在 DSH 里打开一个会话再试')
      }
      if (access.denied) throw new Error(`codemind: ${access.denied}`)
      return access
    }
    const requireActiveInside = () => {
      const ws = requireAccess()
      if (app.activeRoot && !isInside(ws.root, app.activeRoot)) {
        throw new Error(`codemind: 当前项目 ${app.activeRoot} 不在当前会话工作区 ${ws.root} 内`)
      }
      return ws
    }
    switch (cmd) {
      case 'hello':
      case 'state':
        dropForeignActive(sessionId, peer)
        requireAccess()
        return app.snapshot()
      case 'activate':
        // A 方案：只允许激活落在调用会话工作区里的目录。
        // 必须 await：activate 内部要读缓存/overlay，不 await 会立刻返回**旧快照**，
        // 前端就表现为「点一次没反应，点第二次才对」。
        return await app.activate(guard(sessionId, body.root ?? null, peer))
      case 'scan':
        dropForeignActive(sessionId, peer)
        // 扫描即读盘：没有激活项目时，必须显式给出一个在工作区内的目录
        if (!app.activeRoot) guard(sessionId, body.root ?? null)
        else guard(sessionId, app.activeRoot, peer)
        return app.scan({ force: body.force === true })
      case 'view':
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        return app.view(body.view)
      case 'node':
        requireActiveInside()
        return app.nodeDetail(body.id)
      case 'workspaces':
        // 只读诊断：这条命令实际能看到哪些工作区，便于排查“目录被拒”
        return { workspace: resolveWorkspace(ctx, app, { sessionId, peer }), active: app.activeRoot }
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
        // 解读会读取节点详情/图并写回 overlay，和 view/node 一样必须先过身份校验
        dropForeignActive(sessionId, peer)
        requireActiveInside()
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
        // 重置会删盘：同样先确认当前身份可访问、且目标项目就在当前会话工作区内
        dropForeignActive(sessionId, peer)
        requireActiveInside()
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
          // 不再接受客户端传入的 file：只删由当前项目计算出来的 overlay，
          // 且它必须仍在该项目之内（atlasDir 可由设置改动，所以要再查一次）。
          const file = overlayFileOf(p.root, app.settings.get())
          if (!isInside(p.root, file)) {
            throw new Error(`codemind: overlay 路径 ${file} 不在已授权项目 ${p.root} 内，拒绝删除`)
          }
          await fs.rm(file, { force: true }).catch(() => {})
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
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        const p = app.active()
        if (!p) throw new Error('还没有选择项目')
        const overlay = await app.refreshOverlay(p)
        return overlay
      }
      case 'note': {
        dropForeignActive(sessionId, peer)
        requireActiveInside()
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
    // 交给宿主核对 DSH 会话；handler 里再自己确认一次
    auth: 'required',
    handler: async (req, res, peer) => {
      if (!isSameOriginOnly(req)) {
        res.writeHead(403, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: 'forbidden' }))
        return
      }
      // 身份由宿主确认：WebServer 传入的 Peer，或官方 connection.authentication 的校验结果
      const admission = await admitRequest(ctx, { headers: req.headers, signal: req.signal }, peer)
      if (!admission.peer) {
        res.writeHead(admission.rejection ?? 401, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: 'unauthorized' }))
        return
      }
      if (req.method !== 'POST') {
        res.writeHead(405, { allow: 'POST', ...JSON_HEADERS })
        res.end(JSON.stringify({ ok: false, error: 'method not allowed' }))
        return
      }
      try {
        const body = await readNodeBody(req)
        const data = await dispatch(body, admission.peer)
        sendNodeJson(res, 200, { ok: true, data })
      } catch (error) {
        sendNodeJson(res, 200, { ok: false, error: String(error?.message ?? error) })
      }
    },
  }))

  disposers.push(server.register({
    kind: 'exact',
    path: '/codemind/events',
    auth: 'required',
    resource: async (request, peer) => {
      if (!isTrusted(request)) return new Response('forbidden', { status: 403 })
      const admission = await admitRequest(ctx, request, peer)
      if (!admission.peer) return new Response('unauthorized', { status: admission.rejection ?? 401 })
      return sseStream(ctx, app, request)
    },
  }))

  disposers.push(server.register({
    kind: 'exact',
    path: '/codemind/health',
    auth: 'required',
    resource: async (request, peer) => {
      if (!isTrusted(request)) return new Response('forbidden', { status: 403 })
      const admission = await admitRequest(ctx, request, peer)
      if (!admission.peer) return new Response('unauthorized', { status: admission.rejection ?? 401 })
      return json({
        ok: true,
        pid: process.pid,
        revision: app.revision,
        active: app.activeRoot,
        clients: app.subscribers.size,
        clientReport: app.clientReport || null,
        commands: { ...app.commands },
        workspace: resolveWorkspace(ctx, undefined, app)?.root ?? null,
        version: PLUGIN_VERSION,
      })
    },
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
