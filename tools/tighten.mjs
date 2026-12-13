import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 收紧：未知身份不再放行，并把真实形态写进错误信息，便于对方核对
t = t.replace(
  `  // 宿主身份形态尚未覆盖：先放行，但追踪日志里会打出 principal，
  // 确认真实形态后把这里改成 return { ok: false, ... }。
  if (principal && peer) return { ok: true, reason: 'unknown-principal' }

  return { ok: false, reason: \`未知身份：\${kind ?? 'none'}\` }`,
  `  // 未知身份一律拒绝；错误里带上真实形态，方便宿主侧核对应使用的字段名。
  const shape = principal ? JSON.stringify(principal).slice(0, 120) : 'none'
  return { ok: false, reason: \`无法识别的调用方身份 \${shape}\` }`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('已收紧未知身份')
