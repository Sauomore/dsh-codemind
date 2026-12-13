import fs from 'node:fs'
import path from 'node:path'

const f = 'packages/dsh-codemind/index.js'
let t = fs.readFileSync(f, 'utf8')

if (!t.includes('browserPeer')) {
  t = t.replace(
    '  ctx.inject([\'webServer\', \'sessions\', \'workingDirectory\'], (scoped) => {\n    const dispose = attachHttp(scoped, app, log)',
    `  ctx.inject(['webServer', 'sessions', 'workingDirectory'], (scoped) => {
    const dispose = attachHttp(scoped, app, log)
    // 一次性记录宿主确认的调用方身份形态：用于核对“当前身份”字段，
    // 避免再靠猜 peer.principal 的结构。
    try {
      const connection = scoped.get?.('connection') ?? scoped.connection
      const principal = connection?.browserPeer?.principal ?? null
      const file = path.join(path.dirname(settingsFile()), 'rpc.log')
      fs.appendFile(file, \`\${new Date().toISOString()} boot principal=\${JSON.stringify(principal)}\\n\`, () => {})
    } catch {
      /* 记录失败不影响插件 */
    }`,
  )
  fs.writeFileSync(f, t, 'utf8')
  console.log('index.js: 已加快启动身份记录')
} else {
  console.log('已存在')
}
