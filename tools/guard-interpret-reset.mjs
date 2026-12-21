import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 1) 引入 overlayFileOf
if (!t.includes("from './overlay.js'")) {
  t = t.replace(
    "import { cacheDir, settingsFile } from './fsx.js'",
    "import { cacheDir, settingsFile } from './fsx.js'\nimport { overlayFileOf } from './overlay.js'",
  )
}

// 2) interpret：先校验身份与当前项目归属
t = t.replace(
  `      case 'interpret': {
        const settings = app.settings.get()`,
  `      case 'interpret': {
        // 解读会读取节点详情/图并写回 overlay，和 view/node 一样必须先过身份校验
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        const settings = app.settings.get()`,
)

// 3) reset：先校验身份与当前项目归属；overlay 只删计算出来的那个文件
t = t.replace(
  `      case 'reset': {
        const p = app.active()
        if (!p) throw new Error('还没有选择项目')`,
  `      case 'reset': {
        // 重置会删盘：同样先确认当前身份可访问、且目标项目就在当前会话工作区内
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        const p = app.active()
        if (!p) throw new Error('还没有选择项目')`,
)

t = t.replace(
  `        if (body.what === 'overlay') {
          const file = body.file
          if (file) await fs.rm(file, { force: true }).catch(() => {})`,
  `        if (body.what === 'overlay') {
          // 不再接受客户端传入的 file：只删由当前项目计算出来的 overlay，
          // 且它必须仍在该项目之内（atlasDir 可由设置改动，所以要再查一次）。
          const file = overlayFileOf(p.root, app.settings.get())
          if (!isInside(p.root, file)) {
            throw new Error(\`codemind: overlay 路径 \${file} 不在已授权项目 \${p.root} 内，拒绝删除\`)
          }
          await fs.rm(file, { force: true }).catch(() => {})`,
)

// 4) overlay / note：项目数据读取与写入也走同样的校验
t = t.replace(
  `      case 'overlay': {
        const p = app.active()`,
  `      case 'overlay': {
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        const p = app.active()`,
)
t = t.replace(
  `      case 'note': {
        const id = String(body.id || '')`,
  `      case 'note': {
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        const id = String(body.id || '')`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('interpret / reset / overlay / note 已加校验')
