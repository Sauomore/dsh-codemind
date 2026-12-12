import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 注释同步：不再有“最近会话 / 记忆目录”兜底
const docStart = t.indexOf(' * 取值顺序：')
const docEnd = t.indexOf(' */', docStart)
if (docStart > 0 && docEnd > docStart) {
  t =
    t.slice(0, docStart) +
    ` * 取值顺序：
 *   1. 请求里带的 sessionId（客户端从 localStorage 的 dsh.sessions.current 读取，
 *      与 dsh-context 插件识别当前对话的方式一致）
 *   2. 宿主 peer 指向的会话
 *
 * 两者都没有就返回 null —— 宁可拒绝，也不要把别的会话的目录当成“当前”。
` +
    t.slice(docEnd)
}

// 追踪里带上会话 id，便于排查
t = t.replace(
  "workspace=${resolveWorkspace(ctx, app, { sessionId, peer })?.root ?? '(none)'}",
  "session=${sessionId ?? '(none)'} workspace=${resolveWorkspace(ctx, app, { sessionId, peer })?.root ?? '(none)'}",
)

fs.writeFileSync(f, t, 'utf8')
console.log('注释与追踪已更新')
