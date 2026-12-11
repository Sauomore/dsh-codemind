import { execSync } from 'node:child_process'
const cred = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
const token = cred.split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const issue = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055', { headers: H })).json()
console.log('issue state:', issue.state, '| comments:', issue.comments)
const cs = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', { headers: H })).json()
for (const c of cs) console.log(`  [${c.created_at}] ${c.user.login}: ${String(c.body).slice(0, 70).replace(/\n/g, ' ')}`)

const npm = await (await fetch('https://registry.npmjs.org/dsh-codemind')).json()
console.log('\nnpm latest:', npm['dist-tags'].latest)
const repo = await (await fetch('https://api.github.com/repos/Sauomore/dsh-codemind', { headers: H })).json()
console.log('repo pushed_at:', repo.pushed_at, '| default:', repo.default_branch)
