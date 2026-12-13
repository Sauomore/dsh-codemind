import fs from 'node:fs'

const f = 'README.md'
const lines = fs.readFileSync(f, 'utf8').split('\n')
const row =
  '| 0.1.8 | 推荐 | 服务端按宿主确认的身份校验会话：owner 可访问存活会话，会话身份仅限自身/祖先；未知身份一律拒绝 |'
if (!lines.some((l) => l.trimStart().startsWith('| 0.1.8 |'))) {
  const at = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.7 |'))
  lines.splice(at, 0, row)
  // 0.1.7 不再是“推荐”
  const i7 = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.7 |'))
  lines[i7] = lines[i7].replace('| 0.1.7 | 推荐 |', '| 0.1.7 | 可用 |')
  fs.writeFileSync(f, lines.join('\n'), 'utf8')
  console.log('README 已加 0.1.8')
} else {
  console.log('README 已有 0.1.8')
}
