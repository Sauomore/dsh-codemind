import fs from 'node:fs'

const f = 'packages/dsh-codemind/client/src/bridge.ts'
let t = fs.readFileSync(f, 'utf8')
t = t.replace(
  "      // 自动打开时只用“本会话获准的工作区”，越界的 suggestedRoot 会被围栏拒绝\n      const wanted = snapshot.active?.root || snapshot.workspaceRoot || snapshot.suggestedRoot",
  "      // 自动打开只认宿主给出的“本会话工作区”；没有就等用户点 CM授权，\n      // 不要拿 suggestedRoot 去试（那可能是别的会话目录，会被围栏拒绝并弹错）\n      const wanted = snapshot.active?.root || snapshot.workspaceRoot",
)
fs.writeFileSync(f, t, 'utf8')
console.log('boot: 仅使用 workspaceRoot')
