import fs from 'node:fs'

const f = 'packages/dsh-codemind/client/src/pages.tsx'
let t = fs.readFileSync(f, 'utf8')

// 移除临时诊断串定义
const diagStart = t.indexOf('  // 空状态里带一行诊断')
const diagEnd = t.indexOf('  const onInterpret = async () => {')
if (diagStart >= 0 && diagEnd > diagStart) {
  t = t.slice(0, diagStart) + t.slice(diagEnd)
  console.log('已移除 diagLine 定义')
}

// 移除两处渲染
t = t.replace(/\n\s*<div className="cm-diag">\{diagLine\}<\/div>/g, '')

fs.writeFileSync(f, t, 'utf8')
console.log('diagLine 残留:', t.includes('diagLine') ? '有' : '无')
