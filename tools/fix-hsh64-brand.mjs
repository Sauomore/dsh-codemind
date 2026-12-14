import fs from 'node:fs'
import path from 'node:path'

const file = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-hsh64/lib/index.js'
const backupDir = 'D:/Ariadne/.route-check'
const backup = path.join(backupDir, 'hsh64-index.js.bak')

const original = fs.readFileSync(file, 'utf8')
fs.mkdirSync(backupDir, { recursive: true })
fs.writeFileSync(backup, original, 'utf8')
console.log('备份 ->', backup)

const from = "import { CommandDefinitionId } from '@deepseek-ai/dsh-commands/brand'"
const to = "import { CommandDefinitionId } from '@deepseek-ai/dsh-commands'"
if (!original.includes(from)) {
  console.log('未找到目标导入，可能已修复或版本不同')
  process.exit(0)
}

fs.writeFileSync(file, original.replace(from, to), 'utf8')
console.log('已改为从包根导入（0.3.0 的 exports 不再提供 ./brand，但根导出包含 CommandDefinitionId）')
