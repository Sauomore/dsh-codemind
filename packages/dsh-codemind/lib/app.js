// 应用核心：项目激活、扫描编排、视图缓存、overlay 写入、事件广播。
import fs from 'node:fs/promises'
import path from 'node:path'
import { SettingsStore } from './settings.js'
import { loadFacts, scanProject } from './scan.js'
import { buildView } from './graphs.js'
import { atlasDirOf, loadOverlay, overlayFileOf, saveOverlay, OverlayWriter } from './overlay.js'
import { hashPath, headLines, isAbsolutePath, normalizePath, projectName, statSafe } from './fsx.js'
import { pythonStatus } from './parse/py.js'
import { PANEL_ID, VIEW_FALLBACK_TITLES, VIEW_IDS } from './defaults.js'

function emptyStatus() {
  return { phase: 'idle', message: '', done: 0, total: 0, startedAt: 0, durationMs: 0 }
}

function cheapCatalog(facts) {
  const counts = facts?.counts || {}
  const components = counts.components || 0
  const routes = counts.routes || 0
  return VIEW_IDS.map((id) => {
    let count = null
    if (facts) {
      if (id === 'interaction') count = routes + components
      else if (id === 'logic') count = counts.modules || 0
      else if (id === 'flow') count = routes + (facts.entrypoints?.length || 0)
      else if (id === 'data') count = counts.requests || 0
    }
    return { id, title: VIEW_FALLBACK_TITLES[id], count }
  })
}

export class codemindApp {
  constructor(ctx, log = () => {}) {
    this.ctx = ctx
    this.log = log
    this.settings = new SettingsStore(log)
    this.projects = new Map()
    this.activeRoot = null
    /** 当前对话的工作区（由 agent 工具调用时自动记录），用于围栏与自动打开。 */
    this.sessionCwd = null
    this.revision = 1
    this.subscribers = new Set()
    this.overlayWriter = new OverlayWriter()
    this.focus = { view: null, nodeId: null, nonce: 0, open: false }
    this.clientReport = null
    this.clientError = null
    this.commands = Object.create(null)
    this.lastEmit = 0
    this.gcTimer = null
    const lastProject = this.settings.get().lastProject
    if (lastProject) {
      const p = this.project(lastProject)
      this.activeRoot = p?.root || null
    }
  }

  /* ----------------------------- 项目 ----------------------------- */

  project(root) {
    const norm = normalizePath(root)
    if (!norm) return null
    if (!this.projects.has(norm)) {
      this.projects.set(norm, {
        root: norm,
        name: projectName(norm),
        facts: null,
        factsLoaded: false,
        overlay: null,
        overlayMtime: 0,
        status: emptyStatus(),
        graphs: new Map(),
        scanning: null,
        catalog: null,
        catalogRevision: 0,
      })
    }
    return this.projects.get(norm)
  }

  async validateRoot(root) {
    const norm = normalizePath(root)
    if (!norm) throw new Error('项目路径为空')
    if (!isAbsolutePath(norm)) throw new Error(`需要一个绝对路径：${root}`)
    const stat = await statSafe(norm)
    if (!stat || !stat.isDirectory()) throw new Error(`目录不存在：${norm}`)
    return norm
  }

  async activate(root) {
    if (root === null || root === undefined || root === '') {
      this.activeRoot = null
      this.revision++
      this.emit({ type: 'state', reason: 'activate' })
      return this.snapshot()
    }
    const norm = await this.validateRoot(root)
    const p = this.project(norm)
    this.activeRoot = p.root
    await this.refreshOverlay(p)
    if (!p.factsLoaded) {
      p.factsLoaded = true
      const cached = await loadFacts(p.root)
      if (cached) {
        p.facts = cached
        p.status = {
          phase: 'ready',
          message: '已载入上次分析',
          done: cached.counts?.files || 0,
          total: cached.counts?.files || 0,
          startedAt: cached.scannedAt,
          durationMs: cached.durationMs || 0,
        }
      }
    }
    this.revision++
    this.emit({ type: 'state', reason: 'activate' })
    const settings = this.settings.get()
    if (settings.autoAnalyze === 'onOpen' && (!p.facts || p.facts.root !== p.root)) {
      this.scan({ background: true }).catch((error) => this.log(`auto scan failed: ${error?.message ?? error}`))
    }
    this.settings.patch({ lastProject: p.root }).catch(() => {})
    return this.snapshot()
  }

  async refreshOverlay(p) {
    const file = overlayFileOf(p.root, this.settings.get())
    const stat = await statSafe(file)
    const mtime = stat?.mtimeMs || 0
    if (p.overlay && mtime === p.overlayMtime) return p.overlay
    p.overlay = await loadOverlay(p.root, this.settings.get())
    p.overlayMtime = mtime
    return p.overlay
  }

  active() {
    return this.activeRoot ? this.projects.get(this.activeRoot) || null : null
  }

  /* ----------------------------- 扫描 ----------------------------- */

  statusPayload(p) {
    const base = p?.status || emptyStatus()
    const engine = pythonStatus()
    return {
      ...base,
      memoryFiles: p?.facts?.counts?.files || 0,
      python: engine,
    }
  }

  async scan({ force = false, background = false } = {}) {
    const p = this.active()
    if (!p) throw new Error('还没有选择项目')
    if (p.scanning) return { started: false, alreadyRunning: true }
    if (!force && p.facts && p.status.phase === 'ready') {
      // 仍然允许显式刷新；这里只防止 UI 重复触发
    }
    const settings = this.settings.get()
    p.status = { phase: 'discovering', message: '准备扫描', done: 0, total: 0, startedAt: Date.now(), durationMs: 0 }
    this.emit({ type: 'state', reason: 'scan-start' })
    const run = (async () => {
      try {
        const facts = await scanProject({
          root: p.root,
          settings,
          onProgress: (progress) => {
            const now = Date.now()
            if (now - this.lastEmit < 240 && progress.phase !== 'done') return
            this.lastEmit = now
            p.status = {
              phase: progress.phase === 'done' ? 'ready' : progress.phase,
              message: progress.message || '',
              done: progress.done || 0,
              total: progress.total || 0,
              startedAt: p.status.startedAt || now,
              durationMs: Date.now() - (p.status.startedAt || now),
            }
            this.emit({ type: 'progress', status: p.status })
          },
        })
        p.facts = facts
        p.factsLoaded = true
        p.graphs.clear()
        p.catalog = null
        p.status = {
          phase: 'ready',
          message: '分析完成',
          done: facts.counts?.files || 0,
          total: facts.counts?.files || 0,
          startedAt: facts.scannedAt,
          durationMs: facts.durationMs || 0,
        }
        this.revision++
        this.emit({ type: 'state', reason: 'scan-done' })
        return { started: true, ok: true, counts: facts.counts }
      } catch (error) {
        p.status = { ...p.status, phase: 'error', message: `分析失败：${error?.message ?? error}` }
        this.log(`scan failed: ${error?.stack ?? error}`)
        this.revision++
        this.emit({ type: 'state', reason: 'scan-error' })
        return { started: true, ok: false, error: String(error?.message ?? error) }
      } finally {
        p.scanning = null
      }
    })()
    p.scanning = run
    if (!background) return { started: true, pending: true }
    return { started: true, background: true }
  }

  async ensureFacts(p) {
    if (!p) return null
    if (p.facts) return p.facts
    if (!p.factsLoaded) {
      p.factsLoaded = true
      const cached = await loadFacts(p.root)
      if (cached) {
        p.facts = cached
        p.status = {
          phase: 'ready',
          message: '已载入上次分析',
          done: cached.counts?.files || 0,
          total: cached.counts?.files || 0,
          startedAt: cached.scannedAt,
          durationMs: cached.durationMs || 0,
        }
      }
    }
    return p.facts
  }

  /* ----------------------------- 视图 ----------------------------- */

  async view(viewId) {
    const p = this.active()
    if (!p) throw new Error('还没有选择项目')
    const id = VIEW_IDS.includes(viewId) ? viewId : this.settings.get().defaultView
    await this.ensureFacts(p)
    if (!p.facts) {
      return {
        view: id,
        title: VIEW_FALLBACK_TITLES[id],
        subtitle: '还没有分析结果',
        nodes: [],
        edges: [],
        empty: true,
        scanning: !!p.scanning,
        status: this.statusPayload(p),
      }
    }
    await this.refreshOverlay(p)
    const key = `${id}@${this.revision}`
    const cached = p.graphs.get(key)
    if (cached) return cached
    const graph = buildView(p.facts, p.overlay, id)
    graph.revision = this.revision
    graph.status = this.statusPayload(p)
    graph.atlas = {
      dir: atlasDirOf(p.root, this.settings.get()),
      overlay: overlayFileOf(p.root, this.settings.get()),
      hasOverlay: Object.keys(p.overlay?.views || {}).length > 0 || Object.keys(p.overlay?.notes || {}).length > 0,
    }
    p.graphs.set(key, graph)
    // 只保留最近 8 个视图缓存
    if (p.graphs.size > 8) {
      const first = p.graphs.keys().next().value
      p.graphs.delete(first)
    }
    return graph
  }

  async nodeDetail(id) {
    const p = this.active()
    if (!p) throw new Error('还没有选择项目')
    await this.ensureFacts(p)
    if (!p.facts) throw new Error('还没有分析结果')
    await this.refreshOverlay(p)
    const parsed = parseNodeId(id)
    const rel = parsed.rel
    const mod = rel ? p.facts.modules?.[rel] : null
    const note = p.overlay?.notes?.[id] || null
    const detail = {
      id,
      kind: parsed.kind,
      name: parsed.name || parsed.path || (rel ? rel.split('/').pop() : id),
      file: rel || null,
      line: parsed.line || 1,
      note,
      symbols: [],
      imports: [],
      importers: [],
      snippet: '',
      stats: {},
      routes: [],
      ok: true,
    }
    if (mod) {
      detail.symbols = (mod.symbols || []).filter((s) => !s.owner || s.owner === parsed.owner || !parsed.owner).slice(0, 60)
      detail.imports = (mod.imports || []).map((i) => i.from).slice(0, 40)
      detail.importers = (p.facts.reverseImports?.[rel] || []).slice(0, 40)
      detail.routes = (mod.routes || []).slice(0, 12)
      detail.stats = {
        loc: mod.loc || 0,
        symbols: (mod.symbols || []).length,
        exports: (mod.exports || []).length,
        in: (p.facts.reverseImports?.[rel] || []).length,
        out: (p.facts.moduleImports?.[rel] || []).length,
        role: mod.role || '',
        doc: mod.doc || '',
      }
      detail.snippet = await readSnippet(p.root, rel, parsed.line || 1, 34)
    }
    // 路由 / 接口类 id：补上具体实现
    if (parsed.kind === 'route' || parsed.kind === 'api') {
      const method = parsed.method
      const routePath = parsed.path
      const route = (p.facts.routes || []).find((r) => r.path === routePath && (r.methods || ['GET']).map((m) => String(m).toUpperCase()).includes(method || 'GET'))
      if (route) {
        detail.file = route.file
        detail.line = route.line || 1
        detail.name = `${method} ${routePath}`
        detail.route = route
        detail.snippet = await readSnippet(p.root, route.file, route.line || 1, 34)
        detail.stats = { ...detail.stats, routeKind: route.kind }
      }
    }
    return detail
  }

  /* ----------------------------- overlay ----------------------------- */

  async mutateOverlay(mutator, reason = 'ai') {
    const p = this.active()
    if (!p) throw new Error('还没有选择项目')
    return this.overlayWriter.run(async () => {
      const current = await loadOverlay(p.root, this.settings.get())
      const draft = JSON.parse(JSON.stringify(current))
      const result = await mutator(draft, p)
      const saved = await saveOverlay(p.root, this.settings.get(), draft)
      p.overlay = saved
      const file = overlayFileOf(p.root, this.settings.get())
      const stat = await statSafe(file)
      p.overlayMtime = stat?.mtimeMs || 0
      p.graphs.clear()
      this.revision++
      this.emit({ type: 'state', reason: `overlay:${reason}` })
      return result
    })
  }

  /* ----------------------------- 事件 ----------------------------- */

  subscribe(fn) {
    this.subscribers.add(fn)
    return () => this.subscribers.delete(fn)
  }

  emit(event) {
    const payload = event.type === 'state' || event.type === 'progress' ? event : event
    for (const fn of this.subscribers) {
      try {
        fn(payload, this)
      } catch (error) {
        this.log(`subscriber failed: ${error?.message ?? error}`)
      }
    }
  }

  setFocus({ view = null, nodeId = null, open = false, note = null } = {}) {
    this.focus = { view, nodeId, open: !!open, nonce: (this.focus.nonce || 0) + 1, note }
    this.emit({ type: 'focus', focus: this.focus })
    return this.focus
  }

  /** 没有激活项目时给出一个“建议项目”：优先当前会话工作目录，其次上次项目。 */
  /**
   * 记住“当前对话所在的工作区”。
   *
   * 桌面版页面拿不到会话 id，所以工作区不能靠前端传参，得由宿主自己识别：
   * agent 每次调用插件工具时都会带 exec.agent.session，从那里取 cwd 记下来。
   * 这个值同时作为工作区围栏的允许根，以及“没激活项目时自动打开哪个目录”的依据。
   */
  rememberSession(cwd) {
    if (typeof cwd !== 'string' || !isAbsolutePath(cwd)) return
    const next = normalizePath(cwd)
    if (this.sessionCwd === next) return
    this.sessionCwd = next
    try {
      if (this.settings.get().lastProject !== next) {
        this.settings.patch({ lastProject: next })
      }
    } catch {
      /* 设置写失败不影响内存态 */
    }
  }

  suggestedRoot() {
    // 会话工作区优先：这就是用户当前在哪个对话/项目里
    if (this.sessionCwd) return this.sessionCwd
    try {
      const wd = this.ctx.get?.('workingDirectory')
      const candidates = [
        wd?.current?.(),
        wd?.get?.(),
        wd?.value,
        wd?.root,
        wd?.cwd,
        wd?.path,
        this.ctx.get?.('workspace')?.root,
      ]
      for (const c of candidates) {
        if (typeof c === 'string' && isAbsolutePath(c)) return normalizePath(c)
        if (c && typeof c === 'object') {
          const p = c.root || c.cwd || c.path || c.directory
          if (typeof p === 'string' && isAbsolutePath(p)) return normalizePath(p)
        }
      }
    } catch {
      /* 服务不存在 */
    }
    return this.settings.get().lastProject || null
  }

  /* ----------------------------- 快照 ----------------------------- */

  snapshot() {
    const p = this.active()
    const settings = this.settings.get()
    if (p && (!p.catalog || p.catalogRevision !== this.revision)) {
      p.catalog = cheapCatalog(p.facts)
      p.catalogRevision = this.revision
    }
    // 标签上的数字只报告“已经构建过”的视图的真实节点数；没构建的就不给数字，
    // 免得出现估算值和实际图对不上的情况（比如 14 个节点显示成 87）。
    const catalog = VIEW_IDS.map((id) => {
      const built = p?.graphs?.get?.(id)
      const base = p?.catalog?.find((entry) => entry.id === id) || { id, title: VIEW_FALLBACK_TITLES[id], count: null }
      return { ...base, count: built?.nodes ? built.nodes.length : null }
    })
    const recent = [...this.projects.values()].map((x) => ({ root: x.root, name: x.name })).slice(-8)
    return {
      revision: this.revision,
      panel: PANEL_ID,
      active: p ? { root: p.root, name: p.name, hash: hashPath(p.root) } : null,
      recent,
      status: this.statusPayload(p),
      settings,
      summary: p?.facts
        ? {
            name: p.facts.name,
            root: p.facts.root,
            stack: p.facts.stack || [],
            counts: p.facts.counts || {},
            scannedAt: p.facts.scannedAt,
            durationMs: p.facts.durationMs,
            engine: p.facts.engine,
            entrypoints: (p.facts.entrypoints || []).slice(0, 12),
          }
        : null,
      catalog,
      overlay: p
        ? {
            dir: atlasDirOf(p.root, settings),
            file: overlayFileOf(p.root, settings),
            views: Object.keys(p.overlay?.views || {}).length,
            notes: Object.keys(p.overlay?.notes || {}).length,
            updatedAt: p.overlay?.updatedAt || 0,
          }
        : null,
      focus: this.focus,
      views: VIEW_IDS,
      suggestedRoot: p ? null : this.suggestedRoot(),
      // 自动识别到的“当前对话工作区”，界面用它显示提示、围栏用它做允许根
      sessionCwd: this.sessionCwd,
    }
  }

  dispose() {
    this.subscribers.clear()
    if (this.gcTimer) clearInterval(this.gcTimer)
  }
}

function parseNodeId(id) {
  const raw = String(id || '')
  const out = { kind: 'unknown', rel: null, name: null, line: 1, owner: null, path: null, method: null }
  if (raw.startsWith('m:')) {
    out.kind = 'module'
    out.rel = raw.slice(2)
    return out
  }
  if (raw.startsWith('c:')) {
    out.kind = 'component'
    const rest = raw.slice(2)
    const hash = rest.indexOf('#')
    out.rel = hash >= 0 ? rest.slice(0, hash) : rest
    out.name = hash >= 0 ? rest.slice(hash + 1) : null
    return out
  }
  if (raw.startsWith('f:')) {
    out.kind = 'function'
    const rest = raw.slice(2)
    const hash = rest.indexOf('#')
    out.rel = hash >= 0 ? rest.slice(0, hash) : rest
    out.name = hash >= 0 ? rest.slice(hash + 1) : null
    return out
  }
  if (raw.startsWith('r:')) {
    out.kind = 'route'
    const rest = raw.slice(2)
    const sep = rest.indexOf(':')
    out.method = sep >= 0 ? rest.slice(0, sep) : 'GET'
    out.path = sep >= 0 ? rest.slice(sep + 1) : rest
    return out
  }
  if (raw.startsWith('ep:')) {
    out.kind = 'entry'
    out.rel = raw.slice(3)
    return out
  }
  if (raw.startsWith('api:')) {
    out.kind = 'api'
    const rest = raw.slice(4)
    const sep = rest.indexOf(':')
    out.method = sep >= 0 ? rest.slice(0, sep) : 'GET'
    out.path = sep >= 0 ? rest.slice(sep + 1) : rest
    return out
  }
  if (raw.startsWith('fl:')) {
    const rest = raw.slice(3)
    const at = rest.lastIndexOf('@')
    const body = at >= 0 ? rest.slice(0, at) : rest
    const hash = body.indexOf('#')
    out.rel = hash >= 0 ? body.slice(0, hash) : body
    out.name = hash >= 0 ? body.slice(hash + 1) : null
    out.kind = 'function'
    return out
  }
  if (raw.startsWith('d:') || raw.startsWith('h:')) {
    const rest = raw.slice(2)
    const hash = rest.indexOf('#')
    out.rel = hash >= 0 ? rest.slice(0, hash) : rest
    const tail = hash >= 0 ? rest.slice(hash + 1) : ''
    const at = tail.lastIndexOf('@')
    out.name = at >= 0 ? tail.slice(0, at) : tail
    out.kind = raw.startsWith('d:') ? 'data' : 'handler'
    return out
  }
  return out
}

async function readSnippet(root, rel, line, radius) {
  try {
    const abs = path.join(root, rel)
    const stat = await fs.stat(abs)
    if (!stat.isFile() || stat.size > 2 * 1024 * 1024) return ''
    const text = await fs.readFile(abs, 'utf8')
    const lines = text.split(/\r?\n/)
    const start = Math.max(1, line - Math.floor(radius / 2))
    const end = Math.min(lines.length, start + radius)
    const slice = lines.slice(start - 1, end).map((text2, i) => `${String(start + i).padStart(4, ' ')}  ${text2}`)
    return headLines(slice.join('\n'), radius + 4)
  } catch {
    return ''
  }
}
