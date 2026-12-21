import fs from 'node:fs'

const f = 'README.md'
const lines = fs.readFileSync(f, 'utf8').split('\n')

const r1011 =
  '| 0.1.11 | 推荐 | 状态/图表/节点详情也按会话身份拦截（回应 #1055）：无权访问直接拒绝，不再漏出其他会话已打开项目的数据 |'
const r1010 =
  '| 0.1.10 | 可用 | 不再自动激活工作区之外的目录：消除「已授权 + 报错」并存；boot 只按本会话工作区对齐 |'

const has = (v) => lines.some((l) => l.trimStart().startsWith(`| ${v} |`))
let out = lines.filter((l) => !/^\s*\| 0\.1\.1[01] \|/.test(l))
const at = out.findIndex((l) => l.trimStart().startsWith('| 0.1.9 |'))
if (at < 0) { console.log('未找到 0.1.9 行'); process.exit(1) }
out.splice(at, 0, ...(has('0.1.11') ? [] : [r1011]), ...(has('0.1.10') ? [] : [r1010]))

// 0.1.9 不再是推荐
const i9 = out.findIndex((l) => l.trimStart().startsWith('| 0.1.9 |'))
if (i9 >= 0) out[i9] = out[i9].replace('| 0.1.9 | 推荐 |', '| 0.1.9 | 可用 |')

fs.writeFileSync(f, out.join('\n'), 'utf8')
console.log(out.filter((l) => /^\| 0\.1\.\d+ \|/.test(l)).slice(0, 5).map((l) => l.split('|')[1].trim()).join(' > '))
