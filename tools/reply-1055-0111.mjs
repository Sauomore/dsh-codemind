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

const body = `读取命令已经统一拦截，发布在 \`dsh-codemind@0.1.11\`（https://github.com/Sauomore/dsh-codemind/commit/68da4a3）。

## 之前漏的地方

只有 \`activate\` / \`scan\` 走了围栏；\`hello\` / \`state\` / \`view\` / \`node\` 没校验身份，
非授权 principal 仍然能取到**别的会话已打开项目**的快照、图和节点详情。

## 现在的统一入口

\`dispatchInner\` 顶部算一次身份与工作区：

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

失败即拒绝：不返回空数据、不猜身份。非 owner 的会话身份保留“只能访问自己/祖先会话”，
没有按 12-13 那条建议一律禁止。

## 验证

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

以上用例在 \`tools/host-check.mjs\`，随包发布。

## 同版本附带

\`0.1.10\`：宿主按 \`lastProject\` 恢复的旧项目若属于别的会话，客户端不再拿它去 activate，
消除“绿色已授权 + 红色报错”并存。

npm 已发布 0.1.11。`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: H,
  body: JSON.stringify({ body }),
})
const j = await res.json()
console.log('issue comment:', res.status, j.html_url || JSON.stringify(j).slice(0, 200))
