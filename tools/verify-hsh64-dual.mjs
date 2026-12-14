import fs from 'node:fs'

const file = 'F:/Cabinet-BNN/plugins/dsh-hsh64/lib/index.js'
const t = fs.readFileSync(file, 'utf8')
console.log('仍引用 /brand:', t.includes('dsh-commands/brand') ? '是' : '否')
console.log('动态导入根:', t.includes("await import('@deepseek-ai/dsh-commands')") ? '是' : '否')
const line = t.split('\n').find((l) => l.includes('const CommandDefinitionId'))
console.log('解析行:', line?.trim())
