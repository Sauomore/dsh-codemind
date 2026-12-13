const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'
for (const p of ['packages/host/authentication-token/README.md', 'packages/host/authentication-desktop/README.md']) {
  const r = await fetch(`https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/${sha}/${p}`, { headers: { 'User-Agent': 'codemind' } })
  console.log(`\n===== ${p} (${r.status}) =====`)
  const t = await r.text()
  console.log(t.slice(0, 4000))
}
