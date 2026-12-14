import fs from 'node:fs'

const b = fs.readFileSync('packages/dsh-codemind/client/client.js', 'utf8')
const variants = (s) => [
  s,
  s.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')),
  s.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')),
]
for (const s of ['跳过', '不在当前会话工作区', '还没有拿到当前会话的工作区']) {
  const hit = variants(s).some((v) => b.includes(v))
  console.log(`${hit ? '✔' : '✘'} ${s}`)
  if (!hit) {
    const idx = b.indexOf('toast')
    console.log('   bundle 里 toast 首次出现位置:', idx)
  }
}
