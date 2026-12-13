const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'
const url = `https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/${sha}/packages/client/connection/README.md`
const r = await fetch(url, { headers: { 'User-Agent': 'codemind' } })
const t = await r.text()
console.log('status', r.status, 'len', t.length)
const lines = t.split('\n')
const keep = []
lines.forEach((l, i) => {
  if (/admit|authentication|Admission|Peer|principal/i.test(l)) keep.push(`${i + 1}: ${l}`)
})
console.log(keep.slice(0, 80).join('\n'))
