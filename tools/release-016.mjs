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

// 1) GitHub Release
const releaseBody = `## 0.1.6

按 dsh-plugin-index #1055 的第二轮反馈调整：**扫描范围只认调用身份获准的工作区。**

### 改动
- 新增 \`resolveWorkspace(ctx, app, { sessionId, peer })\`，按 显式 sessionId → peer 身份 → 最近会话 → 已记录的当前对话工作区 依次取**唯一**根
- 围栏只比对这一个根；移除了「所有会话目录并集」「上次项目」「宿主默认目录」三个来源
- 快照附带 \`workspaceRoot\` / \`workspaceSource\`，界面据此显示并授权
- 顶栏切换改为「本会话工作区 + 可选子目录 + **使用当前会话**」按钮，点击即授权并切换；不再接受任意路径
- \`workspaces\` 诊断命令返回单个工作区信息

### 验证
\`\`\`
显式 sessionId                → 取该会话
peer.sessionId / principal    → 取对应会话
都没有                        → 取最近会话
D:/  E:/  C:/Windows          → 拒绝
\`\`\`

### 说明
这一版把「点击才授权」做成了显式动作：只有点「使用当前会话」才会切换并授权，
不再有隐藏的自动扫描其他目录的行为。
`

const rel = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ tag_name: 'v0.1.6', name: 'CodeMind 0.1.6', body: releaseBody, draft: false, prerelease: false }),
})
const relJson = await rel.json()
console.log('release:', rel.status, relJson.html_url || JSON.stringify(relJson).slice(0, 200))

// 2) 回复 issue
const comment = `按你的反馈改完了，发布在 \`dsh-codemind@0.1.6\`（https://github.com/Sauomore/dsh-codemind/commit/cf3b43d）。

## 改动：只认一个工作区

之前是「所有活跃会话目录的并集」，这确实不符合"按当前身份过滤"。现在改为解析出**唯一**工作区：

\`\`\`js
resolveWorkspace(ctx, app, { sessionId, peer })
// 1. 请求带的 sessionId → 该会话的 cwd
// 2. 宿主 peer 指向的会话（peer.sessionId / peer.principal.sessionId 都试）
// 3. 最近创建的会话
// 4. 插件记录的当前对话工作区
\`\`\`

移除了三个过宽的来源：所有会话目录并集、上次使用的项目、宿主默认目录。

围栏只比对这一个根，越界直接拒绝并回传该根：

\`\`\`text
当前工作区 F:/Cabinet-BNN
  F:/Cabinet-BNN/x   允许
  D:/Ariadne         拒绝
  E:/ICT             拒绝
  C:/Windows         拒绝
\`\`\`

## 交互也改了

顶栏不再提供任意路径输入，改为：

- 显示「本会话工作区: <root>」
- 一个「使用当前会话」按钮，**点击才授权并切换**到该工作区
- 可选填子目录（仍在该工作区内）

这样"授权"是一个显式动作，不会在用户不知情时扫描别处。

## 想确认一个细节

\`peer\` 的字段名我是按 \`sessionId\` / \`principal.sessionId\` / \`principal.id\` 逐个探测的，如果不匹配会回落到"最近会话"。如果你的验收标准里希望**只**用 peer 身份（不回落），告诉我，我把回落分支去掉。

版本 0.1.6 已发布到 npm。`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ body: comment }),
})
const j = await res.json()
console.log('issue comment:', res.status, j.html_url || JSON.stringify(j).slice(0, 200))
