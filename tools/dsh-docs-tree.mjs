import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()

const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const repo = 'deepseek-ai/deepseek-harness'
const tag = 'dsh-v0.3.0-rc.1'

const ref = await (await fetch(`https://api.github.com/repos/${repo}/git/ref/tags/${tag}`, { headers: H })).json()
const sha = ref.object?.sha
console.log('tag sha:', sha, '| type:', ref.object?.type)

let treeSha = sha
if (ref.object?.type === 'tag') {
  const t = await (await fetch(ref.object.url, { headers: H })).json()
  treeSha = t.object?.sha
}
const tree = await (await fetch(`https://api.github.com/repos/${repo}/git/trees/${treeSha}?recursive=1`, { headers: H })).json()
const paths = (tree.tree || []).map((x) => x.path)
console.log('文件总数:', paths.length, '| truncated:', tree.truncated)

const interesting = paths.filter((p) =>
  /docs\//.test(p) && /(auth|permission|security|plugin|upgrade|connection)/i.test(p) && /\.mdx?$/.test(p),
)
console.log('\n候选文档:')
for (const p of interesting.slice(0, 60)) console.log(' ', p)
