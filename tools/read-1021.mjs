import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const issue = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1021', { headers: H })).json()
console.log(`#1021 [${issue.state}] ${issue.title} | comments=${issue.comments} | updated=${issue.updated_at}`)
const cs = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1021/comments', { headers: H })).json()
for (const c of cs) {
  console.log(`\n--- ${c.user.login} @ ${c.created_at} ---`)
  console.log(String(c.body).slice(0, 1200))
}
