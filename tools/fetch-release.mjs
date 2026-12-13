const r = await fetch('https://api.github.com/repos/deepseek-ai/deepseek-harness/releases/tags/dsh-v0.3.0-rc.1', {
  headers: { 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' },
})
const j = await r.json()
console.log('status', r.status)
console.log('name:', j.name, '| published:', j.published_at)
console.log('---')
console.log(j.body)
