import fs from 'node:fs'
import path from 'node:path'

// 规则：组件函数体**顶层**的 hook 调用不能出现在顶层 return 之后。
// 只按缩进判断顶层，避免把 useEffect/map 回调里的 return 误当成提前返回。
const SRC = 'packages/dsh-codemind/client/src'
const files = fs.readdirSync(SRC).filter((f) => /\.tsx?$/.test(f))

let problems = 0
for (const file of files) {
  const lines = fs.readFileSync(path.join(SRC, file), 'utf8').split('\n')
  let current = null
  let bodyIndent = 2
  let hooks = []
  let returns = []
  const flush = () => {
    if (!current) return
    if (hooks.length && returns.length) {
      const firstReturn = Math.min(...returns)
      const late = hooks.filter((h) => h > firstReturn)
      if (late.length) {
        problems++
        console.log(`✘ ${file}:${current} —— 顶层 return@${firstReturn} 之后还有 hook@${late.join(',')}`)
      }
    }
    current = null
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    // 组件/函数两种写法都要覆盖，否则上一个函数的状态会串到下一个
    const m = line.match(/^( *)(?:export )?function ([A-Z]\w+)/)
    if (m) { flush(); current = m[2]; bodyIndent = m[1].length + 2; hooks = []; returns = [] }
    if (!current) continue
    if (line.trim() === '}') { flush(); continue }
    const indent = line.match(/^( *)/)[1].length
    if (indent !== bodyIndent) continue
    const body = line.trim()
    if (/^React\.use[A-Z]\w*\(/.test(body) || /= React\.use[A-Z]\w*\(/.test(body)) hooks.push(i + 1)
    if (/^(if \(.*\) )?return\b/.test(body)) returns.push(i + 1)
  }
  flush()
}

if (problems) {
  console.error(`\n发现 ${problems} 处 hooks 顺序隐患：顶层 hook 必须在所有顶层 return 之前。`)
  process.exit(1)
}
console.log('hooks 顺序检查通过：没有“return 之后还调 hook”的组件')
