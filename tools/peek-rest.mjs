import fs from 'node:fs'

const lines = fs.readFileSync('packages/dsh-codemind/lib/http.js', 'utf8').split('\n')
const idx = lines.findIndex((l) => l.includes("case 'diagnostics'"))
const end = lines.findIndex((l, i) => i > idx && /^        throw new Error\(`未知命令/.test(l))
for (let k = idx; k < Math.min(lines.length, end + 3); k++) console.log(`${k + 1}: ${lines[k]}`)
