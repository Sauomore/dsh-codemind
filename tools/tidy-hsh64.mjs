import fs from 'node:fs'

const file = 'F:/Cabinet-BNN/plugins/dsh-hsh64/lib/index.js'
let t = fs.readFileSync(file, 'utf8')

const block = `// DSH 0.3.0 起 \`CommandDefinitionId\` 从包根导出，\`./brand\` 子路径被移除；
// 更早的版本恰好相反。两种形态在加载时解析，缺失时退化为恒等函数
// （它对运行时就是 return id，branding 只存在于类型层）。
const commandModule = await import('@deepseek-ai/dsh-commands')
const CommandDefinitionId = commandModule.CommandDefinitionId ?? ((id) => id)
`
if (!t.includes(block)) {
  console.log('未找到插入块')
  process.exit(1)
}

// 先移除，再插到最后一个 import 之后
t = t.replace(block, '')

const lines = t.split('\n')
let lastImport = -1
lines.forEach((l, i) => { if (/^import\s.+from\s+['"].+['"]\s*$/.test(l.trim())) lastImport = i })
if (lastImport < 0) { console.log('没有 import'); process.exit(1) }

const out = [...lines.slice(0, lastImport + 1), '', block.trimEnd(), ...lines.slice(lastImport + 1)]
fs.writeFileSync(file, out.join('\n'), 'utf8')
console.log('已把解析块移到所有 import 之后')
