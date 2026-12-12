import fs from 'node:fs'

// 验证单工作区解析：只认一个根，不再并集
const mod = await import('../packages/dsh-codemind/lib/http.js')

const sessions = [
  { id: 's1', header: { cwd: 'D:\\Ariadne' } },
  { id: 's2', header: { cwd: 'E:\\ICT' } },
  { id: 's3', header: { cwd: 'F:\\Cabinet-BNN' } },
]
const ctx = {
  sessions: {
    get: (id) => sessions.find((s) => s.id === id) || null,
    list: () => sessions,
  },
}
const app = { sessionCwd: 'D:\\有意思的小软件', settings: { get: () => ({ lastProject: 'F:\\Cabinet-BNN' }) } }

const cases = [
  ['显式 sessionId=s1', { sessionId: 's1' }],
  ['peer 带 sessionId=s2', { peer: { sessionId: 's2' } }],
  ['peer.principal.sessionId=s3', { peer: { principal: { sessionId: 's3' } } }],
  ['都没有 → 取最近会话', {}],
]
for (const [name, opts] of cases) {
  const ws = mod.resolveWorkspace(ctx, app, opts)
  console.log(name.padEnd(28), '→', ws ? `${ws.root} (${ws.source})` : 'null')
}

console.log('\n越界判定（当前工作区 = 最近会话 F:\\Cabinet-BNN）:')
const ws = mod.resolveWorkspace(ctx, app, {})
for (const target of ['F:/Cabinet-BNN/x', 'D:/Ariadne', 'E:/ICT', 'C:/Windows']) {
  console.log('  ', target.padEnd(22), mod.isInside(ws.root, target) ? '允许' : '拒绝')
}
