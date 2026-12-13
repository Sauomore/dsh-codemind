import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const repo = 'deepseek-ai/deepseek-harness'
const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'

const tree = await (await fetch(`https://api.github.com/repos/${repo}/git/trees/${sha}?recursive=1`, { headers: H })).json()
const paths = (tree.tree || []).map((x) => x.path)

const pick = (re, limit = 40) => paths.filter((p) => re.test(p)).slice(0, limit)

console.log('== 0.3.0-rc.1 升级指南 ==')
for (const p of pick(/docs\/upgrade-guide\/v0\.3\.0/)) console.log(' ', p)

console.log('\n== 名称含 auth 的包 ==')
for (const p of pick(/packages\/[^/]+\/[^/]*auth[^/]*\/package\.json$/i)) console.log(' ', p)

console.log('\n== 名称含 connection 的包 ==')
for (const p of pick(/packages\/[^/]+\/[^/]*connection[^/]*\/package\.json$/i)) console.log(' ', p)

console.log('\n== 文档里提到 device pairing / 连接鉴权 ==')
for (const p of pick(/docs\/.*(remote|pair|connection|auth).*\.md$/i)) console.log(' ', p)
