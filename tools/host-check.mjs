import path from 'node:path'

const mod = await import('../packages/dsh-codemind/lib/http.js')

// ---------------- 官方鉴权（connection.authentication） ----------------
const fakePeer = { principal: { kind: 'owner' }, signal: { aborted: false } }

const ctxWithAuth = (authenticate) => ({ get: (name) => (name === 'connection' ? { authentication: { authenticate } } : undefined) })

const viaAuth = await mod.admitRequest(ctxWithAuth(() => ({ peer: fakePeer })), { headers: {} }, undefined)
if (viaAuth.peer !== fakePeer) throw new Error('connection.authentication 返回的 Peer 没有被采用')
console.log('✔ 无 WebServer Peer 时走 connection.authentication →', viaAuth.via)

const denied = await mod.admitRequest(ctxWithAuth(() => ({ rejection: 401 })), { headers: {} }, undefined)
if (denied.peer || denied.rejection !== 401) throw new Error('鉴权失败没有被拒绝')
console.log('✔ authenticate 返回 rejection:401 → 拒绝')

const unavailable = await mod.admitRequest(
  ctxWithAuth(() => {
    throw new Error('provider failed')
  }),
  { headers: {} },
  undefined,
)
if (unavailable.rejection !== 503) throw new Error('provider 抛错应返回 503，实际 ' + unavailable.rejection)
console.log('✔ provider 抛错 → 503')

const viaServer = await mod.admitRequest({ get: () => undefined }, { headers: {} }, fakePeer)
if (viaServer.peer !== fakePeer) throw new Error('WebServer 传入的 Peer 没有被采用')
console.log('✔ WebServer 已准入的 Peer 直接采用')

const none = await mod.admitRequest({ get: () => undefined }, { headers: {} }, undefined)
if (none.peer || none.rejection !== 401) throw new Error('既无 Peer 也无鉴权服务时应拒绝')
console.log('✔ 无 Peer / 无鉴权服务 → 拒绝（不再手写 cookie）')

// ---------------- 会话身份 + 工作区 + 读取命令拦截 ----------------
const A = 'D:\\Ariadne'
const B = 'E:\\ICT'
const sessions = [
  { id: 's1', header: { cwd: A } },
  { id: 's2', header: { cwd: B } },
]
const ctx = {
  sessions: { get: (id) => sessions.find((s) => s.id === id) || null, list: () => sessions },
  get: () => undefined,
}

const settings = { get: () => ({ lastProject: A }), patch: async () => ({}) }
const project = (root) => ({ root, name: path.basename(root), facts: null, factsLoaded: true, overlay: { views: {}, notes: {} } })
const app = {
  activeRoot: 'C:\\Users\\Admin\\Desktop',
  revision: 1,
  settings,
  sessionCwd: A,
  commands: {},
  subscribers: new Set(),
  active() { return this.activeRoot ? project(this.activeRoot) : null },
  snapshot() {
    return { revision: this.revision, active: this.active() ? { root: this.activeRoot, name: path.basename(this.activeRoot) } : null, views: ['overview'] }
  },
  async activate(r) { this.activeRoot = r; this.revision++; return this.snapshot() },
  async scan() { return { ok: true } },
  view() { return { nodes: [{ id: 'x' }], edges: [], view: 'logic' } },
  nodeDetail(id) { return { id, name: 'secret' } },
  setFocus() { return {} },
  async emit() {},
}

const dispatch = mod.makeDispatcher(ctx, app)
const owner = { principal: { kind: 'owner' } }
const asSession = (id) => ({ principal: { kind: 'session', sessionId: id } })
const call = (cmd, extra = {}, peer = owner) => dispatch({ cmd, ...extra }, peer)

const h1 = await call('hello', { sessionId: 's1' })
if (path.resolve(h1.workspaceRoot) !== path.resolve(A)) throw new Error('owner 访问 s1 失败')
console.log('✔ owner + s1 →', h1.workspaceRoot)

const h2 = await call('hello', { sessionId: 's2' }, asSession('s2'))
if (path.resolve(h2.workspaceRoot) !== path.resolve(B)) throw new Error('会话自身访问失败')
console.log('✔ session(s2) + s2 →', h2.workspaceRoot)

const expectThrow = async (label, command, extra, peer) => {
  let threw = false
  try { await call(command, extra, peer) } catch { threw = true }
  if (!threw) throw new Error(`${label} 没有被拒绝`)
  console.log(`✔ ${label} → 拒绝`)
}

// 越权会话：状态 / 图表 / 节点详情都必须拒绝
await expectThrow('session(s2) + hello s1', 'hello', { sessionId: 's1' }, asSession('s2'))
await expectThrow('session(s2) + state s1', 'state', { sessionId: 's1' }, asSession('s2'))
await expectThrow('session(s2) + view s1', 'view', { sessionId: 's1', view: 'logic' }, asSession('s2'))
await expectThrow('session(s2) + node s1', 'node', { sessionId: 's1', id: 'c:x#Foo' }, asSession('s2'))
await expectThrow('session(s2) + activate s1', 'activate', { sessionId: 's1', root: A }, asSession('s2'))

// 无 sessionId：无法确定身份 → 读取也必须拒绝
await expectThrow('无 sessionId + view', 'view', { view: 'logic' }, owner)

// 越界目录（owner 但路径不在工作区）
await expectThrow('越界目录', 'activate', { sessionId: 's1', root: 'C:\\Windows' }, owner)

// 正常读取（owner，工作区内）
const v = await call('view', { sessionId: 's1', view: 'logic' })
if (!Array.isArray(v.nodes)) throw new Error('view 返回结构不对')
console.log('✔ owner 正常读取 view：nodes =', v.nodes.length)

console.log('\n宿主冒烟全部通过（含官方鉴权 API 与读取命令拦截）')
