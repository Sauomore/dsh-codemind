import fs from 'node:fs'

// 版本 0.1.9
{
  const f = 'packages/dsh-codemind/package.json'
  const j = JSON.parse(fs.readFileSync(f, 'utf8'))
  j.version = '0.1.9'
  fs.writeFileSync(f, JSON.stringify(j, null, 2) + '\n')
  console.log('版本 ->', j.version)
}

// README 版本表
{
  const f = 'README.md'
  const lines = fs.readFileSync(f, 'utf8').split('\n')
  const row =
    '| 0.1.9 | 推荐 | 改用 DSH 0.3.0 官方连接鉴权 API（connection.authentication）；删除手写的 cookie 探测；会话访问按 principal 校验 |'
  if (!lines.some((l) => l.trimStart().startsWith('| 0.1.9 |'))) {
    const at = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.8 |'))
    lines.splice(at, 0, row)
    const i8 = lines.findIndex((l) => l.trimStart().startsWith('| 0.1.8 |'))
    lines[i8] = lines[i8].replace('| 0.1.8 | 推荐 |', '| 0.1.8 | 可用 |')
    fs.writeFileSync(f, lines.join('\n'), 'utf8')
    console.log('README 已加 0.1.9')
  }
}
