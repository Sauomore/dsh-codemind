import fs from 'node:fs'

const lines = fs.readFileSync('packages/dsh-codemind/lib/http.js', 'utf8').split('\n')
const idx = lines.findIndex((l) => l.includes("case 'reset'"))
console.log('reset 行:', idx + 1)
for (let k = Math.max(0, idx - 26); k < Math.min(lines.length, idx + 40); k++) {
  console.log(`${k + 1}: ${lines[k]}`)
}
