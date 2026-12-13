import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 未知身份形态：先放行并记录（等日志确认宿主真实形态后再收紧）
t = t.replace(
  `  return { ok: false, reason: \`未知身份：\${kind ?? 'none'}\` }`,
  `  // 宿主身份形态尚未覆盖：先放行，但追踪日志里会打出 principal，
  // 确认真实形态后把这里改成 return { ok: false, ... }。
  if (principal && peer) return { ok: true, reason: 'unknown-principal' }

  return { ok: false, reason: \`未知身份：\${kind ?? 'none'}\` }`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('已加未知身份的临时放行（带日志）')
