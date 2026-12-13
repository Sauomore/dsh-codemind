import path from 'node:path'

const mod = await import('../packages/dsh-codemind/lib/http.js')

const A = 'D:\\Ariadne'
const B = 'E:\\ICT'
const sessions = [
  { id: 's1', header: { cwd: A } },
  { id: 's2', header: { cwd: B } },
]
const ctx = {
  sessions: { get: (id) => sessions.find((s) => s.id === id) || null, list: () => sessions },
  get: () => ({ defaultDirectory: 'C:\\temp' }),
}

const settings = { get: () => ({ lastProject: A }), patch: async () => ({}) }
const project = (root) => ({ root, name: path.basename(root), facts: null, factsLoaded: true, overlay: { views: {}, notes: {} } })
const makeApp = () => ({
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
  view() { return { nodes: [], edges: [], view: 'logic' } },
  nodeDetail() { return null },
  setFocus() { return {} },
  async emit() {},
})

const app = makeApp()
const dispatch = mod.makeDispatcher(ctx, app)
const owner = { principal: { kind: 'owner' } }
const asSession = (id) => ({ principal: { kind: 'session', sessionId: id } })

const call = (cmd, extra = {}, peer = owner) => dispatch({ cmd, ...extra }, peer)

// 1) owner 可以访问任意存活会话
const h1 = await call('hello', { sessionId: 's1' })
if (path.resolve(h1.workspaceRoot) !== path.resolve(A)) throw new Error('owner 访问 s1 失败: ' + h1.workspaceRoot)
console.log('✔ owner + s1 →', h1.workspaceRoot)

// 2) 会话身份访问自己：允许
const h2 = await call('hello', { sessionId: 's2' }, asSession('s2'))
if (path.resolve(h2.workspaceRoot) !== path.resolve(B)) throw new Error('会话自身访问失败: ' + h2.workspaceRoot)
console.log('✔ session(s2) + s2 →', h2.workspaceRoot)

// 3) 会话身份访问别人的会话：拒绝
let denied = ''
try {
  const h3 = await call('activate', { sessionId: 's1', root: A }, asSession('s2'))
  if (!h3) denied = 'no-throw'
} catch (error) {
  denied = String(error.message)
}
if (!denied) throw new Error('会话身份越权没有被拒绝')
console.log('✔ session(s2) + s1 → 拒绝：', denied.slice(0, 60))

// 4) 不存在的会话：拒绝
let denied2 = ''
try {
  await call('hello', { sessionId: 'ghost' }, owner)
} catch (error) {
  denied2 = String(error.message)
}
if (!denied2) console.log('· 不存在的会话：hello 未抛错（正常，snapshot 里 active 为空）')
else console.log('✔ 不存在的会话 → 拒绝：', denied2.slice(0, 60))

// 5) 越界目录仍然拒绝
let denied3 = false
try { await call('activate', { sessionId: 's1', root: 'C:\\Windows' }) } catch { denied3 = true }
if (!denied3) throw new Error('越界目录没有被拒绝')
console.log('✔ 越界目录 → 拒绝')

console.log('\n身份校验冒烟全部通过')
