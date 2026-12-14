import { execSync } from 'node:child_process'
import fs from 'node:fs'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind' }
const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'

const idx = await (await fetch(`https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/${sha}/packages/interaction/commands/src/index.ts`, { headers: H })).text()
console.log('=== index.ts 里与 brand 相关 ===')
idx.split('\n').forEach((l, i) => {
  if (/brand|CommandDefinitionId/i.test(l)) console.log(`${i + 1}: ${l.trim()}`)
})

// 已安装包的实际文件
const libDir = 'D:/Deepseek-Harness/resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-commands/lib'
console.log('\n已安装 lib 目录存在:', fs.existsSync(libDir))
if (fs.existsSync(libDir)) {
  console.log(fs.readdirSync(libDir).join(', '))
}
