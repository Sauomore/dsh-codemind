import fs from 'node:fs'

const base = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-hsh64'
const pkg = JSON.parse(fs.readFileSync(`${base}/package.json`, 'utf8'))
console.log('plugin:', pkg.name, pkg.version)
console.log('exports:', JSON.stringify(pkg.exports))

const src = fs.readFileSync(`${base}/lib/index.js`, 'utf8')
const idx = src.indexOf('dsh-commands')
console.log('\n首次出现位置:', idx)
console.log('--- 上下文 ---')
console.log(src.slice(Math.max(0, idx - 200), idx + 160))

const lines = src.split('\n')
lines.forEach((l, i) => {
  if (l.includes('dsh-commands')) console.log(`${i + 1}: ${l.trim().slice(0, 160)}`)
})
