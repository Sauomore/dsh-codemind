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

const body = `## 0.1.11

回应 #1055 第四轮：**状态、图表、节点详情也在无权访问时统一拒绝**。

### 问题的边界

之前只有 \`activate\` / \`scan\` 做了身份校验；\`hello\` / \`state\` / \`view\` / \`node\` 没走围栏，
非授权 principal 仍能读到**别的会话已打开项目**的快照、图和节点详情。

### 现在

\`dispatchInner\` 顶部统一算一次身份与工作区：

\`\`\`js
requireAccess()        // 身份不可确定 或 denied → 抛错
requireActiveInside()  // 还要求当前项目在当前会话工作区内
\`\`\`

| 命令 | 校验 |
|---|---|
| \`hello\` / \`state\` | \`requireAccess\` |
| \`view\` | \`requireActiveInside\` |
| \`node\` | \`requireActiveInside\` |
| \`activate\` / \`scan\` | 原有 \`guard\` |

失败即拒绝：不返回空数据、不猜身份。

### 验证（\`tools/host-check.mjs\`，随包发布）

\`\`\`text
✔ session(s2) + hello s1  → 拒绝
✔ session(s2) + state s1  → 拒绝
✔ session(s2) + view  s1  → 拒绝
✔ session(s2) + node  s1  → 拒绝
✔ session(s2) + activate s1 → 拒绝
✔ 无 sessionId + view     → 拒绝
✔ 越界目录                 → 拒绝
✔ owner 正常读取 view      → nodes = 1
\`\`\`

### 同版本一并包含

- **0.1.10**：不再自动激活工作区之外的目录。宿主按 \`lastProject\` 恢复的旧项目若属于别的会话，
  客户端不再拿它去 activate，彻底消除「绿色已授权 + 红色报错」并存。

### 兼容性

DSH 0.3.0-rc.1 已验证。非 owner 的 peer 保持可访问（只被限制在自己的会话），未按较早一轮
建议一律禁止。
`

const res = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ tag_name: 'v0.1.11', name: 'CodeMind 0.1.11', body, draft: false, prerelease: false }),
})
const j = await res.json()
console.log('release:', res.status, j.html_url || JSON.stringify(j).slice(0, 300))
