import fs from 'node:fs'

const file = 'F:/Cabinet-BNN/plugins/dsh-hsh64/lib/index.js'
const raw = fs.readFileSync(file, 'utf8')
const eol = raw.includes('\r\n') ? '\r\n' : '\n'
const lines = raw.split(/\r?\n/)

// 找到 commandModule 行
const idx = lines.findIndex((l) => l.includes("await import('@deepseek-ai/dsh-commands')"))
if (idx < 0) { console.log('未找到动态导入'); process.exit(1) }

// 向上收集注释块
let start = idx
while (start > 0 && lines[start - 1].trim().startsWith('//')) start--
// 向下收集紧随的 const CommandDefinitionId
let end = idx
while (end + 1 < lines.length && /^\s*(const|let)\b/.test(lines[end + 1])) end++

const block = lines.slice(start, end + 1)
console.log('提取块:', block.length, '行')
lines.splice(start, block.length)

// 空行整理
while (lines[start] !== undefined && lines[start].trim() === '' && lines[start - 1] !== undefined && lines[start - 1].trim() === '') {
  lines.splice(start, 1)
}

let lastImport = -1
lines.forEach((l, i) => { if (/^import\s.+from\s+['"].+['"]\s*$/.test(l.trim())) lastImport = i })

const out = [...lines.slice(0, lastImport + 1), '', ...block, ...lines.slice(lastImport + 1)]
fs.writeFileSync(file, out.join(eol), 'utf8')
console.log('已移动到第', lastImport + 2, '行之后')
