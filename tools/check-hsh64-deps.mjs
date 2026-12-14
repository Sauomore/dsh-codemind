import fs from 'node:fs'

const root = 'D:/Deepseek-Harness/resources/app.asar/dsh/node_modules/@deepseek-ai'
for (const name of ['dsh-tools', 'dsh-compaction-basic']) {
  const dir = `${root}/${name}`
  const ok = fs.existsSync(dir)
  console.log(`${name}: ${ok ? '存在' : '缺失'}`)
  if (!ok) continue
  const pkg = JSON.parse(fs.readFileSync(`${dir}/package.json`, 'utf8'))
  console.log('  版本:', pkg.version, '| exports 键:', Object.keys(pkg.exports || {}).join(', '))
  const lib = fs.readFileSync(`${dir}/lib/index.js`, 'utf8')
  if (name === 'dsh-tools') {
    const m = lib.match(/export \{[^}]*\}/)
    console.log('  根导出:', m ? m[0].slice(0, 300) : '（未找到 export 语句）')
    console.log('  defineTool 在根导出里:', /defineTool/.test(m?.[0] || '') ? '是' : '否')
  }
}
