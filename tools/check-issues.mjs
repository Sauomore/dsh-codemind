import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const get = async (u) => (await fetch(u, { headers: H })).json()

const cs = await get('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments')
console.log(`#1055 评论数: ${cs.length}`)
for (const c of cs.slice(-3)) {
  console.log(`\n--- ${c.user.login} @ ${c.created_at} ---`)
  console.log(c.body)
}

const issues = await get('https://api.github.com/repos/Sauomore/dsh-codemind/issues?state=all&per_page=10')
console.log(`\n本仓库 issue 数: ${issues.length}`)
for (const i of issues) {
  console.log(`#${i.number} [${i.state}] ${i.title} | comments=${i.comments} updated=${i.updated_at}`)
}

const notifications = await get('https://api.github.com/notifications?per_page=10')
console.log(`\n通知: ${Array.isArray(notifications) ? notifications.length : 'n/a'}`)
if (Array.isArray(notifications)) {
  for (const n of notifications) console.log(`- ${n.subject.type}: ${n.subject.title} (${n.repository.full_name})`)
}
