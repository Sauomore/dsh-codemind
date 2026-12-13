const r = await fetch('https://api.github.com/repos/deepseek-ai/deepseek-harness/releases/tags/dsh-v0.3.0-rc.1', {
  headers: { 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' },
})
const j = await r.json()
console.log('status', r.status, '| name:', j.name, '| published:', j.published_at)
const body = String(j.body || '')
const lines = body.split('\n')
const hits = lines.filter((l) => /鉴权|auth|Auth|连接/.test(l))
console.log('--- 相关行 ---')
for (const l of hits) console.log(l)
console.log('--- 链接 ---')
for (const m of body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) console.log(m[1], '->', m[2])
