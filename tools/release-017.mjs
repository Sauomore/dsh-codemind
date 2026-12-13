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

// ---------- 1) GitHub Release ----------
const releaseBody = `## 0.1.7

会话页签改为 **CM授权**：点开即按当前 DSH 会话的工作目录授权并分析。

### 授权模型（回应 #1055）
- 工作区以 **DSH 会话的 cwd** 为准，与 \`dsh-context\` 插件识别当前对话的方式一致：
  读 \`localStorage['dsh.sessions.current']\` 拿到当前对话 id，再向宿主查该会话的 cwd
- 宿主只认一个工作区：\`sessionId\` 或 \`peer\` 身份；**两者都没有就拒绝**，不再回落到“最近会话”
- 启动时若恢复的项目属于别的会话，直接丢弃，避免一进来就是无解错误

### 交互
- 页签 \`CM授权\` / \`CM Authorize\`，点开自动授权并分析，无需二次点击
- 顶栏显示「已授权 <目录> · <时间>」与「取消授权」；未授权显示灰条
- 切换对话会自动重新识别工作区并切换授权

### 修复
- 切换对话后不重新识别工作区（快照签名缺 \`workspaceRoot\`，且没有重新 \`hello\`）
- \`hello\` 失败一次就永久停在空状态（boot 退避重试）
- \`dropForeignActive\` 声明写在 \`return\` 之后导致 TDZ
- 移除临时诊断行与过期的“手动填路径”提示

### 工具
- 新增 \`tools/host-check.mjs\`：双会话宿主冒烟（切换工作区 / 授权 / 越界拒绝），
  能拦住 TDZ、缺 case、围栏失效这类只有运行时才暴露的问题
`

const rel = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ tag_name: 'v0.1.7', name: 'CodeMind 0.1.7', body: releaseBody, draft: false, prerelease: false }),
})
const relJson = await rel.json()
console.log('release:', rel.status, relJson.html_url || JSON.stringify(relJson).slice(0, 200))

// ---------- 2) 回复 issue ----------
const comment = `按你上一轮的反馈又改了一版：\`dsh-codemind@0.1.7\`（https://github.com/Sauomore/dsh-codemind/commit/c91e498）。

## 关键变化：工作区以「当前会话」为准，且只认一个

\`\`\`js
resolveWorkspace(ctx, app, { sessionId, peer })
// 1. sessionId → 该会话的 cwd
// 2. peer 身份 → 该会话的 cwd
// 3. 两者都没有 → 返回 null，拒绝
\`\`\`

**已删除的过宽来源**：所有活跃会话目录并集、上次使用的项目、宿主默认目录、最近会话兜底。

当前会话 id 的取法与 \`dsh-context\` 插件一致——读 \`localStorage['dsh.sessions.current']\`，再向宿主查该会话的 \`cwd\`。这样服务端拿到的是“调用方所在的那个对话”，而不是任何能猜到的目录。

## 另一个相关修复

之前宿主启动会按 \`settings.lastProject\` 恢复上次项目。如果那个目录属于别的会话，围栏会拒绝它的 scan，用户看到的是无解错误。现在 \`hello\`/\`state\`/\`scan\`/\`view\` 前会校验，发现越界就清空，让客户端按当前会话重新授权。

## 验证

\`\`\`text
hello(s1)  workspace=D:\Ariadne
hello(s2)  workspace=E:\ICT          ← 切换会话，工作区随之改变
activate(s2, E:\ICT)  → 成功
activate(s2, D:\Ariadne) → 拒绝
\`\`\`

这些是 \`tools/host-check.mjs\` 里的双会话冒烟用例，随包发布。

## 关于 peer

如果你那边希望**只**用 peer 身份（不允许客户端传 \`sessionId\`），说一声，我把最后这条分支去掉——那样就完全由宿主认定调用方，客户端传什么都不影响。

npm 已发布 0.1.7。`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ body: comment }),
})
const j = await res.json()
console.log('issue comment:', res.status, j.html_url || JSON.stringify(j).slice(0, 200))
