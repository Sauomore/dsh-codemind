import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

const block = `  /**
   * 恢复的项目可能属于别的会话（上次用过的目录），一旦不在当前会话工作区就清掉，
   * 否则用户一进来就会看到「scan: ... 不在当前会话工作区」这种无解的错误。
   */
  const dropForeignActive = (sessionId, peer) => {
    if (!app.activeRoot) return
    const ws = resolveWorkspace(ctx, app, { sessionId, peer })
    if (!ws) return
    if (!isInside(ws.root, app.activeRoot)) {
      app.activeRoot = null
      app.revision++
    }
  }

`

// 先删掉原位置（在 return 之后、不可达）
if (!t.includes(block)) { console.log('未找到原块'); process.exit(1) }
t = t.replace(block, '')

// 再插到 return async 之前
const marker = '  return async (body, peer) => {'
if (!t.includes(marker)) { console.log('未找到 return 标记'); process.exit(1) }
t = t.replace(marker, block + marker)

fs.writeFileSync(f, t, 'utf8')
console.log('dropForeignActive 已移到 return 之前')
