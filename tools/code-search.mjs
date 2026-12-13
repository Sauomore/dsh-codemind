import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const q = encodeURIComponent('PeerAdmission repo:deepseek-ai/deepseek-harness')
const r = await fetch(`https://api.github.com/search/code?q=${q}&per_page=20`, { headers: H })
const j = await r.json()
console.log('status', r.status, j.message ?? '')
for (const item of j.items || []) console.log('-', item.path)
