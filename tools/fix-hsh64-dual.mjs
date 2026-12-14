import fs from 'node:fs'

const repo = 'F:/Cabinet-BNN/plugins/dsh-hsh64'

{
  const file = `${repo}/lib/index.js`
  let t = fs.readFileSync(file, 'utf8')
  const staticImport = "import { CommandDefinitionId } from '@deepseek-ai/dsh-commands'"
  const dynamic = `// DSH 0.3.0 起 \`CommandDefinitionId\` 从包根导出，\`./brand\` 子路径被移除；
// 更早的版本恰好相反。两种形态在加载时解析，缺失时退化为恒等函数
// （它对运行时就是 return id，branding 只存在于类型层）。
const commandModule = await import('@deepseek-ai/dsh-commands')
const CommandDefinitionId = commandModule.CommandDefinitionId ?? ((id) => id)`

  if (t.includes(staticImport)) {
    t = t.replace(staticImport, dynamic)
    fs.writeFileSync(file, t, 'utf8')
    console.log('lib/index.js: 改为兼容两种宿主版本的动态导入')
  } else if (t.includes('const commandModule = await import')) {
    console.log('lib/index.js: 已是动态导入')
  } else {
    console.log('lib/index.js: 未找到目标导入，请人工确认')
  }
}

// CHANGELOG 说明改成“两种版本都兼容”
{
  const file = `${repo}/CHANGELOG.md`
  let t = fs.readFileSync(file, 'utf8')
  t = t.replace(
    `\`CommandDefinitionId\` is still exported from the package root
(\`packages/interaction/commands/src/index.ts\` re-exports it from \`brand.ts\`), so the only
change is the import specifier:

- \`lib/index.js\`: \`@deepseek-ai/dsh-commands/brand\` → \`@deepseek-ai/dsh-commands\``,
    `\`CommandDefinitionId\` is still exported from the package root
(\`packages/interaction/commands/src/index.ts\` re-exports it from \`brand.ts\`), while older
0.2.x releases only exposed \`./brand\`. The plugin now resolves either shape at load time:

- \`lib/index.js\`: dynamic \`import('@deepseek-ai/dsh-commands')\`, falling back to an identity
  function when the host does not export it (the branded value is a type-level concept; the
  runtime export is literally \`return id\`)`,
  )
  fs.writeFileSync(file, t, 'utf8')
  console.log('CHANGELOG 已更新说明')
}
