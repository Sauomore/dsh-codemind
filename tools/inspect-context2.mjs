import fs from 'node:fs'

const file = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-context/lib/client.js'
const s = fs.readFileSync(file, 'utf8')

for (const name of ['function Hu', 'function Bu', 'function Uu', 'function it']) {
  const i = s.indexOf(name)
  if (i < 0) { console.log(`${name}: 未找到`); continue }
  console.log(`\n===== ${name} =====`)
  console.log(s.slice(i, i + 420))
}

// 找出宿主注入的 hook 名
const hooks = [...new Set([...s.matchAll(/use[A-Z][A-Za-z]{3,}/g)].map((m) => m[0]))]
console.log('\n===== 出现的 use* 名字 =====')
console.log(hooks.join(', '))
