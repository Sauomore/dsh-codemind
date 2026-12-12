import fs from 'node:fs'

const file = 'C:/Users/Admin/.dsh/profiles/desktop/node_modules/dsh-context/lib/client.js'
const s = fs.readFileSync(file, 'utf8')
for (const k of ['sessionId', 'currentSession', 'useSession', 'activeSession', 'conversationId', 'session']) {
  const idx = [...s.matchAll(new RegExp(k, 'g'))].slice(0, 3).map((m) => m.index)
  console.log(`\n== ${k} ==`)
  for (const i of idx) console.log(JSON.stringify(s.slice(Math.max(0, i - 90), i + 110)))
}
