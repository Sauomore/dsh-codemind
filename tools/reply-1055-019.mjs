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

const body = `0.3.0-rc.1 的 release notes 里提到「插件标准化连接鉴权 API」，我去读了源码，就是
\`connection.authentication\`（\`packages/client/connection/src/authentication.ts\`）。已经按它重做了，发布在 \`dsh-codemind@0.1.9\`（https://github.com/Sauomore/dsh-codemind/commit/309b5f5）。

## 之前的问题

0.1.8 里我还留着自己写的一段兜底：读 \`cookie\` 看有没有 \`dsh-auth-*\`。那是在官方 API 出来之前的猜法，既不该由插件判断凭据，也容易和宿主的鉴权模型分叉。

## 现在怎么判

\`\`\`js
admitRequest(ctx, request, peer)
// 1. WebServer 对 auth: 'required' 路由已准入 → 直接用传入的 Peer
// 2. 没有 Peer → ctx.connection.authentication.authenticate(request)
//      返回 { peer } | { rejection: 401 | 503 }
// 3. 两者都没有 → 401；provider 抛错 → 503
\`\`\`

三条路由（\`/codemind/rpc\`、\`/codemind/events\`、\`/codemind/health\`）统一走这一个入口，**插件不再读 cookie**。Host/Origin 的同源校验保留——它防的是 DNS rebinding，跟身份是两件事。

会话访问控制不变：身份取自 \`peer.principal\`，\`owner\` 可访问存活会话，\`session\` 身份只能访问自身/祖先；伪造 sessionId 直接拒绝。

## 验证

\`\`\`text
✔ 无 WebServer Peer → connection.authentication → 采用返回的 Peer
✔ authenticate 返回 rejection:401 → 拒绝
✔ provider 抛错 → 503
✔ WebServer 已准入的 Peer → 直接采用
✔ 无 Peer / 无鉴权服务 → 拒绝（不再手写 cookie）
✔ owner/session 越权、越界目录 → 拒绝
\`\`\`

这些用例在 \`tools/host-check.mjs\` 里，随包发布。

## 兼容性

0.3.0-rc.1 已验证（本地就是这版）。更早宿主如果会给 \`auth: 'required'\` 路由传 Peer，仍然可用；**没有 peer 也没有 \`connection.authentication\` 的宿主会直接 401**，不再有猜 cookie 的兜底——这是有意的，宁可拒绝也不自己判身份。

如果验收口径里还有别的要求，比如希望插件声明 \`engines.dsh\` 下限，说一声我加上。`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ body }),
})
const j = await res.json()
console.log('issue comment:', res.status, j.html_url || JSON.stringify(j).slice(0, 200))
