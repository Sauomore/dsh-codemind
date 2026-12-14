import { execSync } from 'node:child_process'

const token = execSync('git credential fill', { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })
  .split('\n')
  .find((l) => l.startsWith('password='))
  .slice('password='.length)
  .trim()
const H = { Authorization: 'Bearer ' + token, 'User-Agent': 'codemind', Accept: 'application/vnd.github+json' }
const sha = 'bb6cdc38265d7e445b9ae6e18ff025cc918a9b87'

const tree = await (await fetch(`https://api.github.com/repos/deepseek-ai/deepseek-harness/git/trees/${sha}?recursive=1`, { headers: H })).json()
const paths = (tree.tree || []).map((x) => x.path)
const cmds = paths.filter((p) => p.startsWith('packages/interaction/commands/'))
console.log('dsh-commands 文件:')
for (const p of cmds.filter((p) => /src\/|lib\/types/.test(p)).slice(0, 40)) console.log(' ', p)

// 找 CommandDefinitionId 定义
const r = await fetch('https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/' + sha + '/packages/interaction/commands/src/brand.ts', { headers: H })
console.log('\n旧 brand.ts 状态:', r.status)
if (r.ok) console.log((await r.text()).slice(0, 800))
