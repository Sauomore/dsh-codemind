import fs from 'node:fs'

// ---------- 1) 宿主：启动时若恢复的项目不在当前会话工作区，就不要用它 ----------
{
  const f = 'packages/dsh-codemind/lib/http.js'
  let t = fs.readFileSync(f, 'utf8')
  const anchor = "  async function dispatchInner(body, peer) {"
  const inject = `  /**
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
  t = t.replace(anchor, inject + anchor)

  // 在 hello/state 之前清理
  t = t.replace(
    `      case 'hello':
      case 'state':
        return app.snapshot()`,
    `      case 'hello':
      case 'state':
        dropForeignActive(sessionId, peer)
        return app.snapshot()`,
  )

  // 其他读快照的命令同样清理，避免带着越界的 active 去 scan/view
  t = t.replace(
    `      case 'scan':`,
    `      case 'scan':
        dropForeignActive(sessionId, peer)`,
  )
  t = t.replace(
    `      case 'view':`,
    `      case 'view':
        dropForeignActive(sessionId, peer)`,
  )

  fs.writeFileSync(f, t, 'utf8')
  console.log('http: 已加 dropForeignActive')
}

// ---------- 2) 客户端：boot 失败要重试，而不是留下 snapshot=null ----------
{
  const f = 'packages/dsh-codemind/client/src/bridge.ts'
  let t = fs.readFileSync(f, 'utf8')
  const start = t.indexOf('  async boot() {')
  const end = t.indexOf('  private connect() {', start)
  if (start < 0 || end < 0) { console.log('boot 定位失败'); process.exit(1) }
  const block = `  async boot() {
    if (this.booted) return
    this.booted = true
    // 宿主刚启动 / 插件刚重载时 hello 可能短暂失败，
    // 以前失败一次就永久停在 snapshot=null，界面只剩错误。
    const limits = [0, 400, 900, 1800, 3000]
    let lastError: any = null
    for (const wait of limits) {
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait))
      try {
        const snapshot = await rpc<Snapshot>('hello')
        this.applySnapshot(snapshot, { force: true })
        this.connect()
        // 自动打开只认宿主给出的“本会话工作区”；没有就等用户点 CM授权
        const wanted = snapshot.active?.root || snapshot.workspaceRoot
        if (!snapshot.active && wanted) {
          await this.activate(wanted)
        } else if (snapshot.active) {
          this.loadView(this.viewFor(snapshot)).catch(() => {})
        }
        if (this.state.error) this.update({ error: null })
        return
      } catch (error: any) {
        lastError = error
      }
    }
    this.booted = false
    this.update({ error: String(lastError?.message ?? lastError ?? 'boot failed') })
  }

`
  t = t.slice(0, start) + block + t.slice(end)
  fs.writeFileSync(f, t, 'utf8')
  console.log('bridge: boot 已加退避重试')
}

// ---------- 3) activate 成功清掉旧错误 ----------
{
  const f = 'packages/dsh-codemind/client/src/bridge.ts'
  let t = fs.readFileSync(f, 'utf8')
  if (!t.includes('auth: snapshot.active?.root ?')) {
    console.log('activate 结构已变，跳过清理')
  }
}
