import { execSync } from 'node:child_process'
const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()

const body = `## 0.1.5

这一版修了几个会直接影响可用性的问题，并补上了 dsh-plugin-index 要求的安全加固。

### 切换项目不再需要点两次
请求分发里的 \`activate\` 少了 \`await\`，返回的是切换前的快照，所以第一次点击看起来毫无反应。
顶栏和总览页现在也共用同一套切换组件：等结果、显示「已切换到 …」、失败就地报错。

### 面板不再崩溃
- \`OverviewPage\` / \`SettingsSection\` 里 hook 排在提前 return 之后，数据一到位就抛 React #300 / #310
- 错误边界现在会随状态自动恢复，也可以手动「重试」，不用再刷新窗口

### 安全加固（回应 dsh-plugin-index #1055）
- \`/codemind/rpc\`、\`/codemind/events\`、\`/codemind/health\` 全部声明 \`auth: 'required'\`
- 工作区围栏：\`activate\` / \`scan\` 只能落在宿主会话授权的工作区内；越界返回明确错误
- 新增只读诊断命令 \`workspaces\`

### 其他
- 彩色连线真正生效：同一视图只有一种关系时按来源节点分色，不再是整图一色
- 拖动节点时相连的线跟随重算
- 2D / 3D（等轴测）/ 左右并排三种视图
- 显示名统一为 **CodeMind**；包名、插件 id、RPC 路径等标识保持 \`dsh-codemind\`

### 验证
\`\`\`
tsc / client-check / hooks-check 全部通过
未授权 POST /codemind/rpc → 401
越权 activate(C:/Windows) → 拒绝
\`\`\`

### 已知限制
只支持 TS / JS / TSX / PY；暂无文件变更增量分析；极宽的依赖图需要平移查看。
`

const res = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer ' + token,
    'User-Agent': 'codemind',
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({ tag_name: 'v0.1.5', name: 'CodeMind 0.1.5', body, draft: false, prerelease: false }),
})
const j = await res.json()
console.log('status:', res.status)
console.log(j.html_url || JSON.stringify(j).slice(0, 300))
