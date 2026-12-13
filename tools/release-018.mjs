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

const releaseBody = `## 0.1.8

按 #1055 第三轮反馈：**服务端先确认当前身份有权访问该会话**，再决定工作区。

### 身份校验
\`peer.principal\` 由宿主认证后注入，插件不再相信客户端自称：

| 身份 | 权限 |
|---|---|
| \`{ kind: 'owner' }\` | 可访问所有存活会话 |
| \`{ kind: 'session', sessionId }\` | 只能访问自身与祖先会话（子代理场景） |
| 其它 / 无法识别 | 一律拒绝，错误里回传真实 principal 形态 |

会话必须真实存在于 \`ctx.sessions\`；伪造 id 直接拒绝。

### 实测
桌面版宿主给出的身份是 \`{"kind":"owner"}\`（插件启动时记录一次），
因此桌面页面可访问本机所有存活会话；非 owner 的 Peer 只能访问自己的会话。

### 验证
\`\`\`text
owner        + s1            → 允许
session(s2)  + s2            → 允许
session(s2)  + s1            → 拒绝（不是本会话）
未知身份      + 任意会话      → 拒绝
越界目录 C:/Windows          → 拒绝
\`\`\`

以上是 \`tools/host-check.mjs\` 的用例，随包发布。

### 其他
- 被拒绝时不会误清当前项目（denied 分支单独处理）
- 追踪日志新增 \`principal\` 字段，便于核对身份来源
`

const rel = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ tag_name: 'v0.1.8', name: 'CodeMind 0.1.8', body: releaseBody, draft: false, prerelease: false }),
})
const relJson = await rel.json()
console.log('release:', rel.status, relJson.html_url || JSON.stringify(relJson).slice(0, 200))

const comment = `按这一轮要求改完了，\`dsh-codemind@0.1.8\`（https://github.com/Sauomore/dsh-codemind/commit/43ab06e）。

## 保留客户端 sessionId，但服务端先校验身份

\`\`\`js
canAccessSession(ctx, peer, sessionId)
// 身份来自 handler 收到的 peer.principal（宿主认证后才有）
\`\`\`

| 身份 | 结果 |
|---|---|
| \`{ kind: 'owner' }\` | 可访问所有存活会话 |
| \`{ kind: 'session', sessionId }\` | 只能访问自身与祖先会话 |
| 其它 / 无法识别 | 拒绝，错误里回传真实 principal 形态 |

会话必须真实存在于 \`ctx.sessions\`，伪造 id 直接拒绝；校验不通过时 \`resolveWorkspace\` 返回 denied，围栏不会退化成“放行”。

## 实测宿主身份形态

我在插件启动时记录了一次 \`ctx.connection.browserPeer.principal\`，桌面版实际是：

\`\`\`json
{"kind":"owner"}
\`\`\`

所以桌面页面按 owner 处理；非 owner 的 Peer（例如转发出去的查看页）只能访问自己的会话。

## 验证（\`tools/host-check.mjs\`，随包发布）

\`\`\`text
owner        + s1        → 允许
session(s2)  + s2        → 允许
session(s2)  + s1        → 拒绝（不是本会话）
未知身份      + 任意会话  → 拒绝
C:/Windows               → 拒绝
\`\`\`

## 想确认一点

如果你希望**非 owner 的 Peer 一律不能访问任何会话**（不区分自身/祖先），我把 \`session\` 分支直接收紧成拒绝即可——现在是按“子代理读父会话”的常见语义放开了一层。

npm 已发布 0.1.8。`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ body: comment }),
})
const j = await res.json()
console.log('issue comment:', res.status, j.html_url || JSON.stringify(j).slice(0, 200))
