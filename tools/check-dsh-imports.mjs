import fs from 'node:fs'
import path from 'node:path'

// 扫描插件 lib/ 里所有 @deepseek-ai/* 导入，并对照已安装 DSH 的 exports 校验子路径是否存在。
// 用途：DSH 升级后官方包可能删掉/移动子路径，插件会 ERR_PACKAGE_PATH_NOT_EXPORTED。
const pluginDir = process.argv[2] || 'F:/Cabinet-BNN/plugins/dsh-hsh64'
const dshModules = 'D:/Deepseek-Harness/resources/app.asar/dsh/node_modules'

const files = []
const walk = (dir, depth = 0) => {
  if (depth > 3) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, depth + 1)
    else if (/\.(js|mjs|cjs|ts)$/.test(entry.name)) files.push(full)
  }
}
walk(pluginDir)

const specs = new Map()
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8')
  const re = /from\s+['"](@deepseek-ai\/[^'"]+)['"]|import\(\s*['"](@deepseek-ai\/[^'"]+)['"]\s*\)|require\(\s*['"](@deepseek-ai\/[^'"]+)['"]\s*\)/g
  for (const m of text.matchAll(re)) {
    const spec = m[1] || m[2] || m[3]
    if (!specs.has(spec)) specs.set(spec, [])
    specs.get(spec).push(path.relative(pluginDir, file))
  }
}

const parseSpec = (spec) => {
  const parts = spec.split('/')
  const name = parts[0].startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
  const sub = parts.slice(name.startsWith('@') ? 2 : 1).join('/')
  return { name, sub: sub ? './' + sub : '.' }
}

let bad = 0
console.log(`扫描 ${files.length} 个文件，发现 ${specs.size} 个官方包引用：\n`)
for (const [spec, usedBy] of [...specs].sort()) {
  const { name, sub } = parseSpec(spec)
  const pkgPath = path.join(dshModules, name, 'package.json')
  if (!fs.existsSync(pkgPath)) {
    console.log(`✘ ${spec}  → 已安装 DSH 里没有这个包（${usedBy.slice(0, 3).join(', ')}）`)
    bad++
    continue
  }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  const exportsMap = pkg.exports
  if (!exportsMap) {
    console.log(`? ${spec}  → ${name}@${pkg.version} 没有 exports 字段（旧式包）`)
    continue
  }
  const keys = Object.keys(exportsMap)
  const ok = sub === '.' ? keys.includes('.') || typeof exportsMap === 'string' : keys.includes(sub)
  if (ok) {
    console.log(`✔ ${spec}  → ${name}@${pkg.version}`)
  } else {
    const suggest = keys.filter((k) => k !== '.').slice(0, 8).join(', ')
    console.log(`✘ ${spec}  → ${name}@${pkg.version} 未导出 ${sub}；可用: ${suggest}`)
    console.log(`   使用位置: ${usedBy.join(', ')}`)
    bad++
  }
}

console.log(bad ? `\n发现 ${bad} 处不兼容引用` : '\n全部兼容')
process.exitCode = bad ? 1 : 0
