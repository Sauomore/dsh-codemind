// 页面侧的数据桥：HTTP RPC + SSE + 一个极小的外部 store。
// 只有这个文件碰网络；其余组件只读 store。

export type Settings = {
  defaultView: string
  analysis: { maxFiles: number; maxFileBytes: number; include: string[]; exclude: string[]; python: boolean }
  autoAnalyze: 'onOpen' | 'manual' | 'watch'
  ai: { enabled: boolean; provider: string | null; model: string | null; scope: 'view' | 'module' }
  layout: { direction: 'RIGHT' | 'DOWN'; density: 'compact' | 'comfortable'; animate: boolean; colorfulEdges?: boolean; edgeWidth?: number; mode?: '2d' | '3d' | 'split' }
  locale: 'auto' | 'zh' | 'en'
  atlasDir: string
  lastProject: string | null
}

export type Status = { phase: string; message?: string; done?: number; total?: number; startedAt?: number; durationMs?: number; python?: { available: boolean; version?: string } }

export type Snapshot = {
  revision: number
  active: { root: string; name: string; hash: string } | null
  recent: { root: string; name: string }[]
  status: Status
  settings: Settings
  summary: null | {
    name: string
    root: string
    stack: { name: string }[]
    counts: Record<string, number>
    scannedAt: number
    durationMs: number
    engine: Record<string, unknown>
    entrypoints: { rel: string; kind: string; label: string }[]
  }
  catalog: { id: string; title: string; count: number | null }[]
  overlay: { dir: string; file: string; views: number; notes: number; updatedAt: number } | null
  focus: { view: string | null; nodeId: string | null; nonce: number; open?: boolean } | null
  suggestedRoot?: string | null
  /** 宿主自动识别到的当前对话工作区。 */
  sessionCwd?: string | null
  /** 本会话获准访问的工作区（围栏用同一个值）。 */
  workspaceRoot?: string | null
  workspaceSource?: string | null
  views: string[]
}

export type GraphNode = {
  id: string
  label: string
  kind: string
  sub?: string
  file?: string
  line?: number
  meta?: Record<string, unknown>
  note?: string
  group?: string
  chain?: string
  ai?: boolean
  level?: number
}

export type GraphEdge = { id: string; source: string; target: string; kind?: string; label?: string; ai?: boolean }

export type Graph = {
  view: string
  title: string
  subtitle?: string
  nodes: GraphNode[]
  edges: GraphEdge[]
  metrics?: Record<string, number>
  groups?: { name: string; count: number }[]
  chains?: { title: string; count: number }[]
  summary?: Snapshot['summary']
  empty?: boolean
  scanning?: boolean
  revision?: number
  overviewText?: string
  viewSummary?: string
  atlas?: { dir: string; overlay: string; hasOverlay: boolean }
  generatedAt?: number
}

export type NodeDetail = {
  id: string
  kind: string
  name: string
  file: string | null
  line: number
  note: { text: string; updatedAt?: number } | null
  symbols: { name: string; kind: string; line: number }[]
  imports: string[]
  importers: string[]
  snippet: string
  stats: Record<string, unknown>
  routes?: unknown[]
}

export type State = {
  snapshot: Snapshot | null
  activeView: string
  graphs: Record<string, Graph>
  node: NodeDetail | null
  nodeLoading: boolean
  busy: boolean
  error: string | null
  toast: string | null
  connected: boolean
  focusNonce: number
  aiText: Record<string, string>
  /** 每次切换项目 +1：界面据此强制重建，绕开任何缓存。 */
  refreshToken: number
  /** 最近一次项目切换的结果，供扫描区回显。 */
  lastSwitch?: { root: string; ok: boolean; at: number; message?: string } | null
  /** 当前授权：哪个目录、什么时候授权的。 */
  auth?: { root: string; at: number } | null
  /** 用户主动取消授权后置 true，避免自动授权立刻把它开回来。 */
  revoked?: boolean
}

const EMPTY: State = {
  snapshot: null,
  activeView: 'overview',
  graphs: {},
  node: null,
  nodeLoading: false,
  busy: false,
  error: null,
  toast: null,
  connected: false,
  focusNonce: 0,
  aiText: {},
  refreshToken: 0,
  auth: null,
  revoked: false,
  lastSwitch: null,
}

/**
 * 客户端把宿主会话 id 带上去：Host 侧据此确定“调用会话授权的工作区”，
 * 越界的目录会被拒绝（A 方案）。拿不到会话 id 时 Host 会退回宿主默认目录。
 */
/** 判断 path 是否落在 workspace 之内（大小写与分隔符归一）。 */
function underWorkspace(workspace: string | null | undefined, path: string | null | undefined): boolean {
  if (!workspace || !path) return false
  const norm = (value: string) =>
    value
      .replace(/\\/g, '/')
      .replace(/\/+$/, '')
      .toLowerCase()
  const w = norm(workspace)
  const p = norm(path)
  return p === w || p.startsWith(w + '/')
}

function currentSessionId(): string | undefined {
  // 与 dsh-context 一致：宿主把“当前对话”写在 localStorage 的这个键里。
  // 不读它就只能猜，之前猜成了别的会话（授权到 C:/Users/Admin/Desktop）。
  try {
    const raw = localStorage.getItem('dsh.sessions.current')
    if (raw) {
      const parsed = JSON.parse(raw)
      const id = parsed?.sessionId ?? parsed?.id ?? parsed?.session?.id
      if (typeof id === 'string' && id) return id
    }
  } catch {
    /* 读不到继续用下面的兜底 */
  }
  try {
    const anyWin = window as any
    const fromHost = anyWin.__DSH_BOOT__?.sessionId ?? anyWin.__DSH_SESSION_ID__
    if (typeof fromHost === 'string' && fromHost) return fromHost
  } catch {
    /* ignore */
  }
  return undefined
}

export async function rpc<T = unknown>(cmd: string, args: Record<string, unknown> = {}): Promise<T> {
  let lastError: unknown = null
  // 插件热重载/宿主重启的窗口期里可能有短暂的 404/405/5xx，重试一次比把错误糊到界面上好
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch('/codemind/rpc', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ cmd, sessionId: currentSessionId(), ...args }),
      })
      let payload: any = null
      try {
        payload = await res.json()
      } catch {
        payload = null
      }
      if (payload && payload.ok) return payload.data as T
      const message = payload?.error || `HTTP ${res.status}`
      const wrapped = new Error(`${cmd}: ${message}`)
      if (res.status === 405 || res.status === 404 || res.status >= 500) {
        lastError = wrapped
        await new Promise((resolve) => setTimeout(resolve, 350))
        continue
      }
      throw wrapped
    } catch (error: any) {
      lastError = new Error(`${cmd}: ${String(error?.message ?? error)}`)
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 350))
        continue
      }
      throw error
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError ?? 'rpc failed'))
}

type Listener = () => void

export class codemindStore {
  state: State = EMPTY
  private listeners = new Set<Listener>()
  private source: EventSource | null = null
  private booted = false
  private toastTimer: any = 0

  getSnapshot = (): State => this.state

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private update(patch: Partial<State>) {
    this.state = { ...this.state, ...patch }
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch {
        /* 组件自己的错误不打断其它订阅者 */
      }
    }
  }

  toast(text: string | null) {
    this.update({ toast: text })
    if (this.toastTimer) clearTimeout(this.toastTimer)
    if (text) {
      this.toastTimer = setTimeout(() => this.update({ toast: null }), 2600)
    }
  }

  /* --------------------------- 启动与订阅 --------------------------- */

  async boot() {
    if (this.booted) return
    this.booted = true
    // 宿主刚启动 / 插件刚重载时 hello 可能短暂失败，
    // 以前失败一次就永久停在 snapshot=null，界面只剩错误。
    const limits = [0, 400, 900, 1800, 3000]
    let lastError: any = null
    for (const wait of limits) {
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait))
      try {
        const snapshot = await rpc<Snapshot>('hello')
        this.applySnapshot(snapshot, { force: true })
        this.connect()
        // 自动打开只按“本会话工作区”对齐：
        // 绝不拿 snapshot.active.root 去激活——那可能是别的会话用过的目录，
        // 宿主会拒绝，界面就会出现“已授权 + 报错”并存。
        const ws = snapshot.workspaceRoot
        const active = snapshot.active?.root ?? null
        if (ws && !underWorkspace(ws, active)) {
          await this.activate(ws)
        } else if (ws && active) {
          this.loadView(this.viewFor(snapshot)).catch(() => {})
        }
        if (this.state.error) this.update({ error: null })
        return
      } catch (error: any) {
        lastError = error
      }
    }
    this.booted = false
    this.update({ error: String(lastError?.message ?? lastError ?? 'boot failed') })
  }

  private connect() {
    if (this.source) return
    try {
      const source = new EventSource('/codemind/events')
      this.source = source
      source.addEventListener('open', () => this.update({ connected: true }))
      source.addEventListener('error', () => this.update({ connected: false }))
      source.addEventListener('hello', (event: MessageEvent) => {
        try {
          this.applySnapshot(JSON.parse(event.data))
          this.update({ connected: true })
        } catch {
          /* ignore */
        }
      })
      source.addEventListener('state', (event: MessageEvent) => {
        try {
          this.applySnapshot(JSON.parse(event.data))
        } catch {
          /* ignore */
        }
      })
      source.addEventListener('progress', (event: MessageEvent) => {
        try {
          const payload = JSON.parse(event.data)
          if (this.state.snapshot) {
            const next = { ...this.state.snapshot, status: payload.status }
            // 同一步的重复进度帧不触发重渲染
            if (this.signatureOf(next) === this.signatureOf(this.state.snapshot)) return
            this.update({ snapshot: next })
          }
        } catch {
          /* ignore */
        }
      })
      source.addEventListener('focus', (event: MessageEvent) => {
        try {
          const focus = JSON.parse(event.data)
          this.onFocus(focus)
        } catch {
          /* ignore */
        }
      })
    } catch {
      /* EventSource 不可用时就退化为手动刷新 */
    }
  }

  dispose() {
    try {
      this.source?.close()
    } catch {
      /* ignore */
    }
    this.source = null
    this.listeners.clear()
  }

  viewFor(snapshot: Snapshot): string {
    const current = this.state.activeView
    if (current && snapshot.views?.includes(current)) return current
    return snapshot.settings?.defaultView || 'overview'
  }

  private signatureOf(snapshot?: Snapshot): string {
    if (!snapshot) return ''
    return JSON.stringify([
      snapshot.revision,
      snapshot.active?.root ?? null,
      // 切换对话后 active 可能没变，但“当前会话工作区”变了，必须参与去重
      snapshot.workspaceRoot ?? null,
      (snapshot as any).overlay?.updatedAt ?? null,
      snapshot.status?.phase ?? null,
      snapshot.status?.done ?? null,
      snapshot.status?.total ?? null,
      snapshot.status?.message ?? null,
      snapshot.settings ? JSON.stringify(snapshot.settings) : null,
    ])
  }

  private applySnapshot(snapshot: Snapshot, opts: { force?: boolean } = {}) {
    // 扫描进度每 240ms 推一次；跟界面无关的重复帧直接丢掉，别让整棵树跟着重渲染。
    // force：切换项目时即使签名相同也必须应用（否则第一次点击会被丢掉）。
    if (!opts.force && this.signatureOf(this.state.snapshot) === this.signatureOf(snapshot)) return
    const activeView = this.state.activeView && snapshot.views?.includes(this.state.activeView)
      ? this.state.activeView
      : this.viewFor(snapshot)
    // 项目切换时清掉旧图
    const sameProject = this.state.snapshot?.active?.root === snapshot.active?.root
    this.update({
      snapshot,
      activeView,
      graphs: sameProject ? this.state.graphs : {},
    })
    if (snapshot.active && !this.state.graphs[activeView]) {
      this.loadView(activeView, { force: !sameProject }).catch(() => {})
    }
  }

  private onFocus(focus: { view: string | null; nodeId: string | null; open?: boolean; nonce: number }) {
    // 同一条 focus 只处理一次，否则会和 setView 互相触发
    if (focus.nonce === this.state.focusNonce) return
    this.update({ focusNonce: focus.nonce })
    if (focus.view) this.setView(focus.view)
    if (focus.nodeId) {
      const found = this.findNode(focus.nodeId)
      if (found) this.selectNode(focus.nodeId)
    }
    if (focus.open) this.pendingOpen = true
  }

  pendingOpen = false
  private viewRequests = new Map<string, Promise<void>>()

  findNode(id: string): GraphNode | null {
    for (const graph of Object.values(this.state.graphs)) {
      const node = graph.nodes.find((n) => n.id === id)
      if (node) return node
    }
    return null
  }

  /* ------------------------------ 动作 ------------------------------ */

  async reload() {
    this.booted = false
    try {
      this.source?.close()
    } catch {
      /* ignore */
    }
    this.source = null
    this.update({ error: null })
    await this.boot()
    const view = this.state.activeView
    this.update({ graphs: {} })
    await this.loadView(view)
  }

  clearError() {
    this.update({ error: null })
  }

  /**
   * 切换项目。
   *
   * 返回 Promise<boolean>：成功 true、失败 false，并**同时**清掉上一次的 error。
   * 以前这里是 fire-and-forget，失败只往全局 error 里塞一条，扫描区既没有反馈也
   * 不会恢复，用户看到的就是“切不动、要刷新一次才行”。
   */
  async activate(root: string | null): Promise<boolean> {
    // 先清错误：切换动作本身就是一次重试，旧的失败信息不该继续挂着
    if (this.state.error) this.update({ error: null })
    this.update({ busy: true })
    try {
      const before = this.state.snapshot?.active?.root || null
      const snapshot = await rpc<Snapshot>('activate', { root })
      const changed = before !== (snapshot.active?.root || null)
      this.applySnapshot(snapshot, { force: changed })
      if (snapshot.active) {
        // 换项目后必须强制重载当前视图：旧图的 revision 可能和新快照撞上
        await this.loadView(this.viewFor(snapshot), { force: changed })
      }
      // 强制刷新：清空所有视图缓存 + 递增令牌让界面整块重建。
      // 不论缓存/去重/签名怎么判定，切换后一定看到新项目（用户要求“切换时强制刷新”）。
      this.update({
        busy: false,
        graphs: {},
        refreshToken: (this.state.refreshToken || 0) + 1,
      })
      // 清空后立刻重新拉当前视图，避免闪一下空页
      this.loadView(this.viewFor(snapshot), { force: true }).catch(() => {})
      this.update({
        lastSwitch: { root: snapshot.active?.root || String(root || ''), ok: true, at: Date.now() },
        auth: snapshot.active?.root ? { root: snapshot.active.root, at: Date.now() } : null,
        revoked: false,
      })

      // 兜底：切换后给 2 秒。若当前视图仍没有图、也不在加载中，说明这条路走不通，
      // 直接整页重载一次——这就是“切换时强制刷新”，保证用户不会卡在旧画面上。
      const token = this.state.refreshToken
      setTimeout(() => {
        try {
          if (this.state.refreshToken !== token) return
          if (!this.state.snapshot?.active) return
          const view = this.viewFor(this.state.snapshot)
          if (!this.state.graphs[view] && !this.state.busy) {
            this.toast('正在刷新以应用新项目…')
            setTimeout(() => {
              try {
                window.location.reload()
              } catch {
                /* 非浏览器环境忽略 */
              }
            }, 150)
          }
        } catch {
          /* ignore */
        }
      }, 2000)
      return true
    } catch (error: any) {
      const message = String(error?.message ?? error)
      this.update({ error: message, busy: false, lastSwitch: { root: String(root || ''), ok: false, at: Date.now(), message } })
      return false
    }
  }

  /**
   * 重新同步“当前会话的工作区”。
   *
   * 切换对话后 localStorage 里的当前会话已经变了，但客户端缓存的快照还是旧的，
   * 于是“授权”判断会跳过（以为已经授权过同一个目录）。这里强制重新 hello。
   */
  async refreshWorkspace(): Promise<void> {
    try {
      const snapshot = await rpc<Snapshot>('hello')
      this.applySnapshot(snapshot)
    } catch {
      /* 宿主不可用时保持原状 */
    }
  }

  /** 取消授权：清掉当前项目，并阻止自动授权立刻把它开回来。 */
  async revoke(): Promise<void> {
    this.update({ auth: null, revoked: true })
    await this.activate(null)
    this.update({ auth: null, revoked: true })
  }

  async loadView(view: string, opts: { force?: boolean } = {}) {
    const snapshot = this.state.snapshot
    if (!snapshot?.active) return
    const cached = this.state.graphs[view]
    // force：切换项目时必须绕过缓存。旧项目的图 revision 可能恰好和新快照相同，
    // 走缓存就会「点一次没反应、点第二次才刷新」。
    if (!opts.force && cached && cached.revision === snapshot.revision) return
    // 同一个 (视图, 版本) 只允许一个在途请求：重复调用直接复用，避免连点导致反复重排
    const key = `${view}@${snapshot.revision}`
    const inflight = opts.force ? undefined : this.viewRequests.get(key)
    if (inflight) return inflight
    this.update({ busy: true })
    const request = (async () => {
      try {
        const graph = await rpc<Graph>('view', { view })
        this.update({ graphs: { ...this.state.graphs, [view]: graph }, busy: false })
      } catch (error: any) {
        this.update({ busy: false, error: String(error?.message ?? error) })
      } finally {
        this.viewRequests.delete(key)
      }
    })()
    this.viewRequests.set(key, request)
    return request
  }

  setView(view: string) {
    if (this.state.activeView === view && this.state.graphs[view]) return
    this.update({ activeView: view })
    this.loadView(view).catch(() => {})
    // 注意：不要在这里回写 rpc('focus')。宿主会对 focus 广播事件，
    // 客户端收到又 setView，就形成「点一下标签 → 无限重排」的循环。
  }

  async scan() {
    this.update({ busy: true, error: null })
    try {
      await rpc('scan', { force: true })
      this.toast('已开始分析')
    } catch (error: any) {
      this.update({ error: String(error?.message ?? error) })
    } finally {
      this.update({ busy: false })
    }
  }

  async selectNode(id: string | null) {
    if (!id) {
      this.update({ node: null })
      return
    }
    this.update({ nodeLoading: true })
    try {
      const node = await rpc<NodeDetail>('node', { id })
      this.update({ node, nodeLoading: false })
    } catch (error: any) {
      this.update({ nodeLoading: false, error: String(error?.message ?? error) })
    }
  }

  async saveSettings(patch: Record<string, unknown>) {
    try {
      const settings = await rpc<Settings>('settings', { patch })
      if (this.state.snapshot) this.update({ snapshot: { ...this.state.snapshot, settings } })
      if (patch.defaultView && this.state.snapshot) {
        this.update({ activeView: String(patch.defaultView) })
      }
      return settings
    } catch (error: any) {
      this.update({ error: String(error?.message ?? error) })
      return null
    }
  }

  async probeModel(provider?: string | null, model?: string | null) {
    return rpc<{
      ok: boolean
      model?: { provider: string; model: string; source?: string }
      ms?: number
      textChars?: number
      reasoningChars?: number
      textHead?: string
      counts?: Record<string, number>
      error?: string
      failure?: unknown
    }>('llm-probe', {
      ...(provider ? { provider } : {}),
      ...(model ? { model } : {}),
    })
  }

  async interpret(target: { view?: string; nodeId?: string }) {
    this.update({ busy: true, error: null })
    try {
      // 节点级解读不落盘（由用户在抽屉里决定要不要保存）；视图级解读是“图说明”，直接存进 overlay
      const save = target.nodeId ? false : true
      const result = await rpc<{ text: string; model: { provider: string; model: string } }>('interpret', { ...target, save })
      const text = String(result?.text ?? '').trim()
      // 空结果不能覆盖已有内容，否则界面上看起来就是“点了以后框消失了”
      if (!text) throw new Error('模型返回了空内容，已保留原有解读')
      const key = target.nodeId ? `node:${target.nodeId}` : `view:${target.view}`
      this.update({ aiText: { ...this.state.aiText, [key]: text }, busy: false })
      return text
    } catch (error: any) {
      this.update({ busy: false, error: String(error?.message ?? error) })
      return null
    }
  }

  async saveNote(nodeId: string, text: string) {
    try {
      const node = await rpc<NodeDetail>('note', { id: nodeId, text })
      this.update({ node })
      this.toast('注解已保存')
      this.loadView(this.state.activeView).catch(() => {})
    } catch (error: any) {
      this.update({ error: String(error?.message ?? error) })
    }
  }

  async models() {
    return rpc<{ available: { id: string; name: string; models: { id: string; name: string }[] }[]; resolved: { provider: string; model: string; source: string } | null }>('models')
  }
}

export const store = new codemindStore()
