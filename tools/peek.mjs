import fs from 'node:fs'
const lines = fs.readFileSync('packages/dsh-codemind/lib/http.js', 'utf8').split('\n')
const i = lines.findIndex((l) => /path:\s*'\/codemind\/rpc'/.test(l))
for (let k = i - 3; k < i + 10; k++) console.log(`${k + 1}: ${JSON.stringify(lines[k])}`)
