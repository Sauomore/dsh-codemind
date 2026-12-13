import { execSync } from 'node:child_process'
const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const rel = await (await fetch('https://api.github.com/repos/Sauomore/dsh-codemind/releases/tags/v0.1.7', { headers: H })).json()
console.log('release:', rel.name, '| draft:', rel.draft, '| 正文', (rel.body || '').length, '字符')
const npm = await (await fetch('https://registry.npmjs.org/dsh-codemind/0.1.7')).json()
console.log('npm 0.1.7 文件数:', npm.dist?.fileCount, '| 大小:', Math.round((npm.dist?.unpackedSize || 0) / 1024), 'KB')
const cs = await (await fetch('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments', { headers: H })).json()
const last = cs[cs.length - 1]
console.log('issue 最新评论:', last.user.login, '|', last.html_url.split('#')[1])
