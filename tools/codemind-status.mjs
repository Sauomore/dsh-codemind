import { execSync } from 'node:child_process'
import fs from 'node:fs'

const run = (cmd, cwd = 'D:/Ariadne') =>
  execSync(cmd, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

console.log('=== 本地仓库 (D:/Ariadne) ===')
console.log('HEAD:', run('git rev-parse --short HEAD'), '| 分支:', run('git branch --show-current'))
console.log('未推送提交:', run('git rev-list --count origin/main..HEAD'))
console.log('未提交改动:', run('git status --porcelain').split('\n').filter(Boolean).length, '个文件')
console.log('版本:', JSON.parse(fs.readFileSync('D:/Ariadne/packages/dsh-codemind/package.json', 'utf8')).version)
const st = fs.statSync('D:/Ariadne/packages/dsh-codemind/client/client.js')
console.log('client.js:', Math.round(st.size / 1024), 'KB，构建于', st.mtime.toISOString())

console.log('\n=== 远端 ===')
try {
  console.log('origin/main:', run('git ls-remote origin refs/heads/main').split('\t')[0].slice(0, 7))
} catch (e) {
  console.log('origin/main: 读取失败')
}
const tags = run('git tag --list "v0.1.*" --sort=-v:refname').split('\n').slice(0, 4)
console.log('最近 tag:', tags.join(', '))

console.log('\n=== npm ===')
const reg = await (await fetch('https://registry.npmjs.org/dsh-codemind')).json()
console.log('latest:', reg['dist-tags'].latest, '| 全部版本:', Object.keys(reg.versions).join(', '))

console.log('\n=== profile 安装 ===')
try {
  const p = JSON.parse(fs.readFileSync('C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-codemind/package.json', 'utf8'))
  console.log('已装:', p.name + '@' + p.version)
} catch {
  console.log('未安装')
}
