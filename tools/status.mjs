import { execSync } from 'node:child_process'
const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n').find((l) => l.startsWith('password=')).slice('password='.length).trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const get = async (url) => { try { const r = await fetch(url, { headers: H }); return await r.json() } catch (e) { return { error: String(e) } } }

console.log('=== 仓库 ===')
const repo = await get('https://api.github.com/repos/Sauomore/dsh-codemind')
console.log(`stars=${repo.stargazers_count} forks=${repo.forks_count} issues=${repo.open_issues_count} pushed=${repo.pushed_at}`)

console.log('\n=== issue #1055（dshopen 收录）===')
const issue = await get('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055')
console.log(`state=${issue.state} comments=${issue.comments} labels=${(issue.labels || []).map(l => l.name).join(',') || '无'} updated=${issue.updated_at}`)
const comments = await get('https://api.github.com/repos/polang233/dsh-plugin-index/issues/1055/comments')
for (const c of comments) console.log(`  [${c.created_at}] ${c.user.login}: ${String(c.body).slice(0, 100).replace(/\n/g, ' ')}`)

console.log('\n=== Discussion #15224 ===')
const gql = await fetch('https://api.github.com/graphql', {
  method: 'POST', headers: { ...H, 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: 'query { repository(owner:"deepseek-ai", name:"deepseek-harness") { discussion(number: 15224) { title comments(first:20){ totalCount nodes { author { login } createdAt bodyText } } } } }' }),
})
const dj = await gql.json()
const dis = dj.data?.repository?.discussion
console.log(`comments=${dis?.comments?.totalCount} title=${dis?.title}`)
for (const c of dis?.comments?.nodes || []) console.log(`  [${c.createdAt}] ${c.author.login}: ${String(c.bodyText).slice(0, 80).replace(/\n/g, ' ')}`)

console.log('\n=== npm ===')
for (const n of ['dsh-codemind']) {
  const j = await (await fetch(`https://registry.npmjs.org/${n}`)).json()
  console.log(`${n}: latest=${j['dist-tags'].latest} versions=${Object.keys(j.versions).join(',')}`)
}
const dl = await (await fetch('https://api.npmjs.org/downloads/point/last-week/dsh-codemind')).json()
console.log('npm 周下载:', dl.downloads)
