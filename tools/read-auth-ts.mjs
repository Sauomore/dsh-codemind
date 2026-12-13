const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'
const url = `https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/${sha}/packages/client/connection/src/authentication.ts`
const r = await fetch(url, { headers: { 'User-Agent': 'codemind' } })
const t = await r.text()
console.log('status', r.status, 'len', t.length)
console.log(t.slice(0, 4500))
