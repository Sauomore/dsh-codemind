import fs from 'node:fs'

const file = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-hsh64/lib/index.js'
const t = fs.readFileSync(file, 'utf8')
console.log('仍引用 /brand:', t.includes('dsh-commands/brand') ? '是' : '否')
console.log('从包根导入:', t.includes("from '@deepseek-ai/dsh-commands'") ? '是' : '否')
const line = t.split('\n').find((l) => l.includes('CommandDefinitionId }'))
console.log('导入行:', line?.trim())
