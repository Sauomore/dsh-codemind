import path from 'node:path'

// 宿主侧冒烟：用假 ctx/app 跑 dispatcher，覆盖
//   1) 跨会话项目被清空  2) 切换对话后工作区跟着变  3) 越界拒绝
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
const app = {
  activeRoot: 'C:\\Users\\Admin\\Desktop', // 故意跨会话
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
}

const dispatch = mod.makeDispatcher(ctx, app)
const call = (cmd, extra = {}) => dispatch({ cmd, ...extra }, undefined)

// 1) 跨会话项目
const h1 = await call('hello', { sessionId: 's1' })
if (h1.active && /desktop/i.test(h1.active.root)) throw new Error('跨会话项目没被清掉')
if (path.resolve(h1.workspaceRoot) !== path.resolve(A)) throw new Error('s1 工作区不对: ' + h1.workspaceRoot)
console.log('✔ hello(s1)：清掉跨会话项目，workspace =', h1.workspaceRoot)

// 2) 切换对话 → 工作区跟着变
const h2 = await call('hello', { sessionId: 's2' })
if (path.resolve(h2.workspaceRoot) !== path.resolve(B)) throw new Error('s2 工作区不对: ' + h2.workspaceRoot)
console.log('✔ hello(s2)：切换对话后 workspace =', h2.workspaceRoot)

// 3) 在 s2 授权 B 成功，授权 A 被拒
const ok = await call('activate', { sessionId: 's2', root: B })
if (path.resolve(ok.active.root) !== path.resolve(B)) throw new Error('s2 激活失败')
console.log('✔ activate(s2)：', ok.active.root)

let rejected = false
try { await call('activate', { sessionId: 's2', root: A }) } catch { rejected = true }
if (!rejected) throw new Error('s2 授权越界目录没有被拒绝')
console.log('✔ 越界拒绝：s2 不能授权', A)

const view = await call('view', { sessionId: 's2', view: 'logic' })
if (!view || !Array.isArray(view.nodes)) throw new Error('view 结构不对')
console.log('✔ view：nodes =', view.nodes.length)

console.log('\n宿主冒烟全部通过')
