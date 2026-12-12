import fs from 'node:fs'

const f = 'README.md'
const lines = fs.readFileSync(f, 'utf8').split('\n')

const start = lines.findIndex((l) => l.startsWith('| 0.1.7 |'))
const startAlt = lines.findIndex((l) => l.startsWith('| 0.1.6 |'))
const first = Math.min(...[start, startAlt].filter((i) => i >= 0))

// 收集现有三行（去掉行首可能的空格）
const collect = (ver) => lines.find((l) => l.trimStart().startsWith(`| ${ver} |`))
const r7 = collect('0.1.7')
const r6 = collect('0.1.6')
const r5 = collect('0.1.5')

// 删掉它们
const kept = lines.filter((l) => !/^\s*\| 0\.1\.[567] \|/.test(l))

// 在原来的位置插入正确顺序
const at = kept.findIndex((l, i) => i >= first - 2 && /^\s*\| 0\.1\.3 \|/.test(l))
const insertAt = at >= 0 ? at : first
kept.splice(insertAt, 0, r7, r6, r5)

fs.writeFileSync(f, kept.join('\n'), 'utf8')
console.log('顺序:', kept.filter((l) => /^\| 0\.1\.[567] \|/.test(l)).map((l) => l.split('|')[1].trim()).join(' > '))
