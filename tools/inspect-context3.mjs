import fs from 'node:fs'

const file = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-context/lib/client.js'
const s = fs.readFileSync(file, 'utf8')

for (const name of ['function Vu', 'function J', 'useTabInfo', 'useProjection']) {
  const i = s.indexOf(name)
  if (i < 0) { console.log(`\n${name}: 未找到`); continue }
  console.log(`\n===== ${name} =====`)
  console.log(s.slice(i, i + 380))
}
