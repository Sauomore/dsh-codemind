import fs from 'node:fs'

const lines = fs.readFileSync('packages/dsh-codemind/lib/http.js', 'utf8').split('\n')
const i = lines.findIndex((l) => l.includes('const dropForeignActive'))
const j = lines.findIndex((l) => l.includes('function makeDispatcher'))
console.log('makeDispatcher 行:', j + 1)
console.log('dropForeignActive 行:', i + 1)
for (let k = Math.max(0, j - 2); k < j + 12; k++) console.log(`${k + 1}: ${lines[k]}`)
console.log('...')
for (let k = i - 4; k < i + 6; k++) console.log(`${k + 1}: ${lines[k]}`)
