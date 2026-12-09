import fs from 'node:fs'
import path from 'node:path'
const ROOT = process.cwd()
const SKIP = /(^|[\\/])(node_modules|\.git|preview|\.route-check|dist)([\\/]|$)/
const EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.css', '.yml', '.yaml', '.py'])
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (SKIP.test(full)) continue
    if (e.isDirectory()) walk(full, out)
    else if (EXT.has(path.extname(e.name).toLowerCase()) && e.name !== 'client.js') out.push(full)
  }
  return out
}
const RULES = [
  [/dsh-codemind/g, 'dsh-codemind'],
  [/CodeMind/g, 'CodeMind'],
  [/codemind_(read|edit|open)/g, 'codemind_$1'],
  [/CODEMIND_/g, 'CODEMIND_'],
  [/codemind/gi, 'codemind'],
  [/codemind/g, 'CodeMind'],
]
let n = 0
for (const file of walk(ROOT)) {
  let text = fs.readFileSync(file, 'utf8')
  const before = text
  for (const [from, to] of RULES) text = text.replace(from, to)
  if (text !== before) { fs.writeFileSync(file, text, 'utf8'); n++ }
}
console.log('改名到 codemind:', n, '个文件')
