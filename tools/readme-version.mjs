import fs from 'node:fs'

const file = 'README.md'
let s = fs.readFileSync(file, 'utf8')
const row =
  '| 0.1.6 | 推荐 | 按维护者要求改为「只认当前会话获准的工作区」：不再汇总其他会话目录；顶栏改为点击授权当前会话 |'
if (!s.includes('| 0.1.6 |')) {
  s = s.replace('| 0.1.5 | 推荐 |', row + '\n| 0.1.5 | 可用 |')
  fs.writeFileSync(file, s, 'utf8')
  console.log('README 已加 0.1.6')
} else {
  console.log('README 已有 0.1.6')
}
