import { execSync } from 'node:child_process'
const out = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
const token = out.split('\n').find(l => l.startsWith('password=')).slice('password='.length).trim()

const desc = '把 vibe coding 出来的黑箱拆成五张可交互的结构图：总览 / 交互层 / 代码逻辑 / 流程 / 数据流。静态 AST 打底（TS 编译器 API + CPython ast），对话里的 agent 可以增删节点与连线。'
const res = await fetch('https://api.github.com/repos/Sauomore/dsh-codemind', {
  method: 'PATCH',
  headers: {
    Authorization: 'Bearer ' + token,
    'User-Agent': 'codemind',
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({ description: desc, homepage: 'https://github.com/Sauomore/dsh-codemind' }),
})
const j = await res.json()
console.log('status:', res.status)
console.log('description:', j.description)
console.log('还有连续问号:', /\?{3,}/.test(j.description || '') ? '有 ✘' : '无 ✔')
console.log('homepage:', j.homepage)
console.log('topics:', (j.topics || []).join(','))
