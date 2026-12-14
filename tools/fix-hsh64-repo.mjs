import fs from 'node:fs'

const repo = 'F:/Cabinet-BNN/plugins/dsh-hsh64'

// 1) 修导入：DSH 0.3.0 的 dsh-commands 不再导出 ./brand，但根导出里仍有 CommandDefinitionId
{
  const file = `${repo}/lib/index.js`
  const t = fs.readFileSync(file, 'utf8')
  const from = "import { CommandDefinitionId } from '@deepseek-ai/dsh-commands/brand'"
  const to = "import { CommandDefinitionId } from '@deepseek-ai/dsh-commands'"
  if (t.includes(from)) {
    fs.writeFileSync(file, t.replace(from, to), 'utf8')
    console.log('lib/index.js: 导入改为包根')
  } else {
    console.log('lib/index.js: 已经是包根导入')
  }
}

// 2) 版本号
{
  const file = `${repo}/package.json`
  const pkg = JSON.parse(fs.readFileSync(file, 'utf8'))
  pkg.version = '1.0.5'
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n', 'utf8')
  console.log('version ->', pkg.version)
}

// 3) CHANGELOG
{
  const file = `${repo}/CHANGELOG.md`
  let t = fs.readFileSync(file, 'utf8')
  if (!t.includes('## 1.0.5')) {
    const entry = `## 1.0.5

**Compatibility fix for DSH 0.3.0.** \`@deepseek-ai/dsh-commands\` no longer exports the
\`./brand\` subpath, so loading this plugin on 0.3.0 failed with
\`ERR_PACKAGE_PATH_NOT_EXPORTED\` and the whole plugin stayed unloaded.

\`CommandDefinitionId\` is still exported from the package root
(\`packages/interaction/commands/src/index.ts\` re-exports it from \`brand.ts\`), so the only
change is the import specifier:

- \`lib/index.js\`: \`@deepseek-ai/dsh-commands/brand\` → \`@deepseek-ai/dsh-commands\`

Checked the rest of the plugin's \`@deepseek-ai/*\` imports against the installed
0.3.0-rc.1 exports: \`dsh-tools\` and \`dsh-compaction-basic\` are still fine.

`
    t = t.replace('# Changelog\n\n', '# Changelog\n\n' + entry)
    fs.writeFileSync(file, t, 'utf8')
    console.log('CHANGELOG 已加 1.0.5')
  }
}
