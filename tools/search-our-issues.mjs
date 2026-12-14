import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const q = encodeURIComponent('repo:polang233/dsh-plugin-index is:issue is:open codemind OR hsh64')
const r = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=20`, { headers: H })
const j = await r.json()
console.log('搜索状态:', r.status, j.total_count ?? j.message)
for (const it of j.items || []) {
  console.log(`#${it.number} [${it.state}] ${it.title} | by ${it.user.login} | comments=${it.comments} | ${it.html_url}`)
}
