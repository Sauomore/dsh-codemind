import fs from 'node:fs'

// 导出 makeDispatcher，供 tools/host-check.mjs 做宿主侧冒烟
const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')
t = t.replace('function makeDispatcher(ctx, app) {', 'export function makeDispatcher(ctx, app) {')
fs.writeFileSync(f, t, 'utf8')

// 写宿主冒烟脚本：直接跑一遍 hello/activate/scan/view，能抓到 TDZ、缺 case 等问题
const check = `import path from 'node:path'
import fs from 'node:fs'

// 宿主侧冒烟：不启动真实宿主，用假的 ctx/app 把 dispatcher 跑一遍。
// 目的：抓「return 之后声明」造成的 TDZ、命令缺 case、围栏判定这类问题。
const mod = await import('../packages/dsh-codemind/lib/http.js')

const root = 'D:\\\\Ariadne'
const sessions = [{ id: 's1', header: { cwd: root } }]
const ctx = {
  sessions: { get: (id) => sessions.find((s) => s.id === id) || null, list: () => sessions },
  get: () => ({ defaultDirectory: 'C:\\\\temp' }),
}

// 最小可用的 app 替身：足够跑快照与激活
const settings = { get: () => ({ lastProject: root }), patch: async () => ({}) }
const project = { root, name: 'Ariadne', facts: null, factsLoaded: true, overlay: { views: {}, notes: {} } }
const app = {
  activeRoot: 'C:\\\\Users\\\\Admin\\\\Desktop', // 故意放一个跨会话的目录，验证会被清掉
  revision: 1,
  settings,
  sessionCwd: root,
  commands: {},
  subscribers: new Set(),
  active() { return this.activeRoot ? project : null },
  snapshot() { return { revision: this.revision, active: this.active() ? { root: this.activeRoot, name: 'x' } : null, views: ['overview'] } },
  async activate(r) { this.activeRoot = r; this.revision++; return this.snapshot() },
  async scan() { return { ok: true } },
  view() { return { nodes: [], edges: [], view: 'logic' } },
  nodeDetail() { return null },
  setFocus() { return {} },
  async emit() {},
}

const dispatch = mod.makeDispatcher(ctx, app)
const call = (cmd, extra = {}) => dispatch({ cmd, sessionId: 's1', ...extra }, undefined)

const hello = await call('hello')
if (hello.active && hello.active.root.toLowerCase().includes('desktop')) {
  throw new Error('跨会话的 active 没有被清掉：' + hello.active.root)
}
console.log('✔ hello：跨会话项目已清空，workspaceRoot =', hello.workspaceRoot)

const activated = await call('activate', { root })
if (!activated.active || path.resolve(activated.active.root) !== path.resolve(root)) {
  throw new Error('activate 没有生效：' + JSON.stringify(activated.active))
}
console.log('✔ activate：', activated.active.root)

const view = await call('view', { view: 'logic' })
if (!view || !Array.isArray(view.nodes)) throw new Error('view 返回结构不对')
console.log('✔ view：nodes =', view.nodes.length)

// 越界必须拒绝
let rejected = false
try { await call('activate', { root: 'C:\\\\Windows' }) } catch { rejected = true }
if (!rejected) throw new Error('越界目录没有被拒绝')
console.log('✔ 越界拒绝：C:\\\\Windows')

console.log('\\n宿主冒烟全部通过')
`

fs.writeFileSync('tools/host-check.mjs', check, 'utf8')
console.log('已生成 tools/host-check.mjs')
