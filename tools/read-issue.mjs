import { execSync } from 'node:child_process'
const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const cs = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', { headers: H })).json()
for (const c of cs) {
  console.log(`--- ${c.user.login} @ ${c.created_at} ---`)
  console.log(c.body)
  console.log()
}
