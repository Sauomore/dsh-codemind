import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 1) 在 dispatchInner 里加统一校验
const anchor = `    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : undefined
    switch (cmd) {`
if (!t.includes(anchor)) { console.log('锚点未找到'); process.exit(1) }

t = t.replace(
  anchor,
  `    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId : undefined
    // 状态、图表、节点详情都是“读取项目数据”，与 activate/scan 一样必须先确认身份。
    // 之前只有激活和扫描走了围栏，其余命令会漏出别的会话已打开的项目内容。
    const access = resolveWorkspace(ctx, app, { sessionId, peer })
    const requireAccess = () => {
      if (!access) {
        throw new Error('codemind: 无法确定当前会话的工作区，请先在 DSH 里打开一个会话再试')
      }
      if (access.denied) throw new Error(\`codemind: \${access.denied}\`)
      return access
    }
    const requireActiveInside = () => {
      const ws = requireAccess()
      if (app.activeRoot && !isInside(ws.root, app.activeRoot)) {
        throw new Error(\`codemind: 当前项目 \${app.activeRoot} 不在当前会话工作区 \${ws.root} 内\`)
      }
      return ws
    }
    switch (cmd) {`,
)

// 2) hello / state
t = t.replace(
  `      case 'hello':
      case 'state':
        dropForeignActive(sessionId, peer)
        return app.snapshot()`,
  `      case 'hello':
      case 'state':
        dropForeignActive(sessionId, peer)
        requireAccess()
        return app.snapshot()`,
)

// 3) view
t = t.replace(
  `      case 'view':
        dropForeignActive(sessionId, peer)
        return app.view(body.view)`,
  `      case 'view':
        dropForeignActive(sessionId, peer)
        requireActiveInside()
        return app.view(body.view)`,
)

// 4) node
t = t.replace(
  `      case 'node':
        return app.nodeDetail(body.id)`,
  `      case 'node':
        requireActiveInside()
        return app.nodeDetail(body.id)`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('状态/图表/节点详情已接入统一身份校验')
