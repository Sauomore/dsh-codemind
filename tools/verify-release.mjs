import { execSync } from 'node:child_process'
const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }

const rel = await (await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases/tags/v0.1.5', { headers: H })).json()
console.log('release:', rel.name, '| draft:', rel.draft, '| 正文', (rel.body || '').length, '字符')
const repo = await (await fetch('https://api.github.com/repos/Sauomore/dsh-codemind', { headers: H })).json()
console.log('repo pushed_at:', repo.pushed_at, '| 默认分支:', repo.default_branch)
const npm = await (await fetch('https://registry.npmjs.org/dsh-codemind/0.1.5')).json()
console.log('npm 0.1.5 包名:', npm.name, '| 文件数:', npm.dist?.fileCount ?? '—')
