import fs from 'node:fs'

// 版本 0.1.12
{
  const f = 'packages/dsh-codemind/package.json'
  const j = JSON.parse(fs.readFileSync(f, 'utf8'))
  j.version = '0.1.12'
  fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n')
  console.log('版本 ->', j.version)
}

// README 版本表
{
  const f = 'README.md'
  const lines = fs.readFileSync(f, 'utf8').split('\n').filter((l) => !/^\s*\| 0\.1\.12 \|/.test(l))
  const row =
    '| 0.1.12 | 推荐 | 解读与重置也接入会话身份校验；重置只删除已授权项目内计算出的 overlay，不再接受客户端传入路径 |'
  const at = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.11 |'))
  lines.splice(at, 0, row)
  const i11 = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.11 |'))
  lines[i11] = lines[i11].replace('| 0.1.11 | 推荐 |', '| 0.1.11 | 可用 |')
  fs.writeFileSync(f, lines.join('\n'), 'utf8')
  console.log('README 已加 0.1.12')
}
