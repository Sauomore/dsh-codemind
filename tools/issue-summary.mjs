import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const issue = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055', { headers: H })).json()
console.log(`#1055 [${issue.state}] comments=${issue.comments} updated=${issue.updated_at}`)
const cs = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', { headers: H })).json()
const last = cs[cs.length - 1]
console.log(`最新评论: ${last.user.login} @ ${last.created_at}`)
console.log(String(last.body).slice(0, 300))
