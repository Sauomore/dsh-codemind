import fs from 'node:fs'

// ---------- 1) 客户端：按 dsh-context 的方式读当前会话 ----------
{
  const f = 'packages/dsh-codemind/client/src/bridge.ts'
  let t = fs.readFileSync(f, 'utf8')
  const start = t.indexOf('function currentSessionId()')
  const end = t.indexOf('}', t.indexOf('return undefined', start)) + 1
  if (start < 0) { console.log('未找到 currentSessionId'); process.exit(1) }
  const block = `function currentSessionId(): string | undefined {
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
}`
  t = t.slice(0, start) + block + t.slice(end)
  fs.writeFileSync(f, t, 'utf8')
  console.log('bridge: currentSessionId 改为读 localStorage')
}

// ---------- 2) 宿主：只认 sessionId / peer，不再猜“最近会话” ----------
{
  const f = 'packages/dsh-codemind/lib/http.js'
  let t = fs.readFileSync(f, 'utf8')
  const start = t.indexOf('  // 3) 最近创建的会话')
  const end = t.indexOf('  // 4) 插件记录的当前对话工作区')
  if (start < 0 || end < 0) { console.log('宿主兜底段未找到'); process.exit(1) }
  t = t.slice(0, start) + t.slice(end)
  // 4) 的兜底也去掉：宁可拒绝，也不要授权到别的目录
  const s4 = t.indexOf('  // 4) 插件记录的当前对话工作区')
  const e4 = t.indexOf('  return null\n}', s4)
  t = t.slice(0, s4) + t.slice(e4)
  fs.writeFileSync(f, t, 'utf8')
  console.log('http: 已移除“最近会话/记忆目录”兜底')
}
