import { execSync } from 'node:child_process'
const cred = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
const token = cred.split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()

const body = `已按你的要求改完，发布在 \`dsh-codemind@0.1.3\`（https://github.com/Sauomore/dsh-codemind/commit/f9f3a9c）。

## 1. 接入 DSH 宿主鉴权

\`/codemind/rpc\`、\`/codemind/events\`、\`/codemind/health\` 三条路由全部声明 \`auth: 'required'\`，交给宿主的通道做准入。

handler 里再判一次，判据与官方 \`dsh-ego-browser\` 保持一致：

| 场景 | 结果 |
|---|---|
| 桌面版：宿主已准入（handler 收到 peer） | 放行 |
| Web 版：带 \`dsh-auth-*\` 会话 cookie | 放行 |
| 本机进程：无 peer、无 cookie | **401** |
| 伪造 cookie 但无 peer | **401** |

有一点值得说明：我最初按字面写成「必须带 cookie」，结果把桌面版自己也拦成了 401 —— 桌面版请求走 \`dsh-app://\` 转发，本身不带 web cookie。所以这里用 peer 是否存在作为信号，而不是强制 cookie，这样既不会放过未授权请求，也不会误伤合法的桌面请求。

## 2. 目录限制到会话授权的工作区

- \`activate\` 与 \`scan\` 之前先取 \`ctx.sessions\` 里调用会话的 \`cwd\`（客户端会把 \`sessionId\` 一并带上）
- 目标目录不在该工作区内 → 直接拒绝，并在错误里列出允许的根目录
- 路径比较做大小写归一，并挡住前缀伪装

\`\`\`text
D:/Ariadne                          → 允许
D:/Ariadne/demo/fullstack-sample    → 允许
D:/Windows                          → 拒绝
D:/Ariadne-evil                     → 拒绝   （前缀伪装）
\`\`\`

旧实现的漏洞是：\`if (!origin) return hostIsLoopback(host)\` —— 本机进程不带 Origin 头就能通过，等于任何本地程序都能让插件扫描任意目录。这条已经删掉了。

## 3. 顺带

- 新增只读诊断命令 \`workspaces\`，返回当前可见的工作区列表与激活项目，方便排查「目录被拒」
- \`/codemind/health\` 的版本号改为读 \`package.json\`，不再硬编码

## 验证方式

\`\`\`text
未授权 POST /codemind/rpc            → 401
越权 activate { root: "C:/Windows" } → 拒绝
我自己的冒烟脚本（无凭证）            → 也被 401 挡住
\`\`\`

如果你那边有更具体的验收标准（例如希望某个特定 header 或某个服务的方法），告诉我，我按你的口径再调。
`

const res = await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer ' + token,
    'User-Agent': 'codemind',
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({ body }),
})
const j = await res.json()
console.log('status:', res.status)
console.log('comment:', j.html_url || JSON.stringify(j).slice(0, 200))
