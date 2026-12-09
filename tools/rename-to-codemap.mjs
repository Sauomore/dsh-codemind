// 全量改名 codemind → codemind：dsh-codemind → dsh-codemind，所有对外标识同步。
// 顺序很重要：先处理复合名，再处理显示名，最后处理 CSS 前缀。
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const SKIP_DIR = /(^|[\\/])(node_modules|\.git|preview|\.route-check|dist|__pycache__)([\\/]|$)/
const EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.css', '.yml', '.yaml', '.py', '.txt'])

/** 必须按这个顺序应用，否则 useCodeMind 会被 codemind 规则改成 usecodemind。 */
const RULES = [
  ['dsh-codemind', 'dsh-codemind'],
  ['useCodeMind', 'useCodeMind'],
  ['__cmEdgePaths', '__cmEdgePaths'],
  ['codemind', 'codemind'],
  [/(?<![A-Za-z0-9_-])codemind(?![A-Za-z0-9_-])/g, 'codemind'],
  [/cm-/g, 'cm-'],
  [/\.dsh[\\/]atlas/g, '.dsh/codemind'],
]

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (SKIP_DIR.test(full)) continue
    if (entry.isDirectory()) walk(full, out)
    else if (EXT.has(path.extname(entry.name).toLowerCase())) out.push(full)
  }
  return out
}

let changed = 0
let total = 0
for (const file of walk(ROOT)) {
  if (file.endsWith('client.js')) continue // 构建产物，重新构建即可
  let text = fs.readFileSync(file, 'utf8')
  const before = text
  for (const [from, to] of RULES) {
    text = typeof from === 'string' ? text.split(from).join(to) : text.replace(from, to)
  }
  if (text !== before) {
    fs.writeFileSync(file, text, 'utf8')
    changed++
    total += 1
  }
}
console.log(`改名完成：${changed} 个文件被修改`)
