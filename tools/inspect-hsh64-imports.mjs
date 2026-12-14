import fs from 'node:fs'

const base = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-hsh64'

// 是否软链
const st = fs.lstatSync(base)
console.log('路径类型:', st.isSymbolicLink() ? '软链 -> ' + fs.readlinkSync(base) : '普通目录')

for (const rel of ['lib/index.js', 'lib/client.js']) {
  const p = `${base}/${rel}`
  if (!fs.existsSync(p)) { console.log(rel, '不存在'); continue }
  const src = fs.readFileSync(p, 'utf8')
  const lines = src.split('\n')
  const hits = []
  lines.forEach((l, i) => { if (l.includes('@deepseek-ai/dsh-')) hits.push(`${i + 1}: ${l.trim().slice(0, 120)}`) })
  console.log(`\n=== ${rel} 的 dsh-* 导入 (${hits.length}) ===`)
  for (const h of hits.slice(0, 20)) console.log(' ', h)
}
