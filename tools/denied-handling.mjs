import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// guard：身份被拒时直接把原因抛出去
t = t.replace(
  `    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws) {
      throw new Error('codemind: 无法确定当前会话的工作区，请先在 DSH 里打开一个会话再试')
    }`,
  `    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws) {
      throw new Error('codemind: 无法确定当前会话的工作区，请先在 DSH 里打开一个会话再试')
    }
    if (ws.denied) {
      throw new Error(\`codemind: \${ws.denied}\`)
    }`,
)

// dropForeignActive：被拒时不要清空任何东西，只按错误返回
t = t.replace(
  `  const dropForeignActive = (sessionId, peer) => {
    if (!app.activeRoot) return
    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws) return`,
  `  const dropForeignActive = (sessionId, peer) => {
    if (!app.activeRoot) return
    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws || ws.denied) return`,
)

// 追踪行：带上身份与拒绝原因
t = t.replace(
  "session=${sessionId ?? '(none)'} workspace=${resolveWorkspace(ctx, app, { sessionId, peer })?.root ?? '(none)'}",
  "session=${sessionId ?? '(none)'} principal=${JSON.stringify(peer?.principal ?? null)} workspace=${(() => { const w = resolveWorkspace(ctx, app, { sessionId, peer }); return w?.denied ? 'denied:' + w.denied : w?.root ?? '(none)' })()}",
)

fs.writeFileSync(f, t, 'utf8')
console.log('guard / dropForeignActive / 追踪 已处理 denied')
