import fs from 'node:fs'

const b = fs.readFileSync('packages/dsh-codemind/client/client.js', 'utf8')
const esc = (s) =>
  s.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))

for (const s of ['授权', 'Authorize', 'CodeMind 读取本会话的工作区', '使用当前会话']) {
  const hit = b.includes(s) || b.includes(esc(s))
  console.log(`${hit ? '✔' : '✘'} ${s}`)
}
