import fs from 'node:fs'

// 1) 文案：不再提示“手动填绝对路径”（输入框已经移除）
{
  const f = 'packages/dsh-codemind/client/src/i18n.ts'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace(
    'emptyNoProjectHint: \'codemind 会自动分析当前会话的工作目录；也可以手动填一个绝对路径。\'',
    'emptyNoProjectHint: \'CodeMind 以当前 DSH 会话的工作目录为准；切换对话即切换工作区。\'',
  )
  t = t.replace(
    'emptyNoProjectHint: \'codemind analyzes the current session working directory; you can also type an absolute path.\'',
    'emptyNoProjectHint: \'CodeMind uses the current DSH session working directory; switching conversations switches the workspace.\'',
  )
  fs.writeFileSync(f, t, 'utf8')
  console.log('i18n: 空状态文案已更新')
}

// 2) 移除不再使用的 .cm-diag 样式
{
  const f = 'packages/dsh-codemind/client/src/styles.css'
  let t = fs.readFileSync(f, 'utf8')
  const i = t.indexOf('/* 空状态下的诊断行')
  if (i >= 0) {
    const end = t.indexOf('}', t.indexOf('.cm-diag', i)) + 1
    t = t.slice(0, i) + t.slice(end)
    fs.writeFileSync(f, t, 'utf8')
    console.log('styles: 已移除 .cm-diag')
  }
}
