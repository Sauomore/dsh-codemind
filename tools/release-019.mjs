import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = {
  Authorization: 'Bearer ' + token,
  'User-Agent': 'codemind',
  Accept: 'application/vnd.github+json',
  'Content-Type': 'application/json; charset=utf-8',
}

const body = `## 0.1.9

改用 DSH 0.3.0-rc.1 提供的**插件标准化连接鉴权 API**：\`connection.authentication\`。

### 之前
0.1.8 仍保留一段自己写的兜底：读 \`cookie\` 里的 \`dsh-auth-*\` 判断是否已登录。那是官方 API 出现之前的猜法，插件不该自己判断凭据。

### 现在
\`\`\`js
admitRequest(ctx, request, peer)
// 1. WebServer 对 auth: 'required' 路由已准入 → 直接使用传入的 Peer
// 2. 没有 Peer → ctx.connection.authentication.authenticate(request)
//      返回 { peer } | { rejection: 401 | 503 }
// 3. 两者都没有 → 401；provider 抛错 → 503
\`\`\`

三条路由（\`/codemind/rpc\`、\`/codemind/events\`、\`/codemind/health\`）统一走这一个入口，**不再读 cookie**。Host/Origin 同源校验保留——它防的是 DNS rebinding，与身份是两件事。

会话访问控制不变：身份取自 \`peer.principal\`，\`owner\` 可访问存活会话，\`session\` 身份只能访问自身/祖先；伪造 sessionId 直接拒绝。

### 验证
\`\`\`text
✔ 无 WebServer Peer → connection.authentication → 采用返回的 Peer
✔ authenticate 返回 rejection:401 → 拒绝
✔ provider 抛错 → 503
✔ WebServer 已准入的 Peer → 直接采用
✔ 无 Peer / 无鉴权服务 → 拒绝（不再手写 cookie）
✔ owner/session 越权、越界目录 → 拒绝
\`\`\`

以上用例在 \`tools/host-check.mjs\`，随包发布。

### 兼容性
DSH 0.3.0-rc.1 已验证。更早宿主若会给 \`auth: 'required'\` 路由传 Peer 仍可用；**既无 Peer 也无 \`connection.authentication\` 的宿主会直接 401**，不再有猜 cookie 的兜底。
`

const res = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ tag_name: 'v0.1.9', name: 'CodeMind 0.1.9', body, draft: false, prerelease: false }),
})
const j = await res.json()
console.log('release:', res.status, j.html_url || JSON.stringify(j).slice(0, 300))
