import fs from 'node:fs'

const B = 'packages/dsh-codemind/client/src/bridge.ts'
const I = 'packages/dsh-codemind/client/src/index.tsx'
const S = 'packages/dsh-codemind/client/src/shell.tsx'
const P = 'packages/dsh-codemind/client/src/pages.tsx'

// ---------- 1) store.refreshWorkspace：重新问宿主“当前会话的工作区是哪个” ----------
{
  let t = fs.readFileSync(B, 'utf8')
  if (!t.includes('async refreshWorkspace(')) {
    t = t.replace(
      '  /** 取消授权：清掉当前项目，并阻止自动授权立刻把它开回来。 */',
      `  /**
   * 重新同步“当前会话的工作区”。
   *
   * 切换对话后 localStorage 里的当前会话已经变了，但客户端缓存的快照还是旧的，
   * 于是“授权”判断会跳过（以为已经授权过同一个目录）。这里强制重新 hello。
   */
  async refreshWorkspace(): Promise<void> {
    try {
      const snapshot = await rpc<Snapshot>('hello')
      this.applySnapshot(snapshot, { force: true })
    } catch {
      /* 宿主不可用时保持原状 */
    }
  }

  /** 取消授权：清掉当前项目，并阻止自动授权立刻把它开回来。 */`,
    )
    fs.writeFileSync(B, t, 'utf8')
    console.log('bridge: 已加 refreshWorkspace')
  }
}

// ---------- 2) api 暴露 ----------
{
  let t = fs.readFileSync(I, 'utf8')
  if (!t.includes('refreshWorkspace:')) {
    t = t.replace(
      '    revoke: () => store.revoke(),',
      '    revoke: () => store.revoke(),\n    refreshWorkspace: () => store.refreshWorkspace(),',
    )
    fs.writeFileSync(I, t, 'utf8')
    console.log('index: api 已加 refreshWorkspace')
  }
}

// ---------- 3) Actions 类型 ----------
{
  let t = fs.readFileSync(P, 'utf8')
  if (!t.includes('refreshWorkspace?')) {
    t = t.replace(
      '  revoke?: () => void | Promise<void>',
      '  revoke?: () => void | Promise<void>\n  refreshWorkspace?: () => void | Promise<void>',
    )
    fs.writeFileSync(P, t, 'utf8')
    console.log('pages: Actions 已加 refreshWorkspace')
  }
}

// ---------- 4) InlinePage：定时 + 聚焦时重新同步 ----------
{
  let t = fs.readFileSync(S, 'utf8')
  if (!t.includes('refreshWorkspace?.()')) {
    t = t.replace(
      `  // 点开「CM授权」页签即视为授权：自动把当前会话的工作区交给 CodeMind 分析，`,
      `  // 切换对话后当前会话变了，必须重新问宿主，否则会以为“已授权同一个目录”。
  React.useEffect(() => {
    let alive = true
    const sync = () => {
      if (alive) actions.refreshWorkspace?.()
    }
    sync()
    const timer = setInterval(sync, 3000)
    const onFocus = () => sync()
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      alive = false
      clearInterval(timer)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onFocus)
    }
  }, [])

  // 点开「CM授权」页签即视为授权：自动把当前会话的工作区交给 CodeMind 分析，`,
    )
    fs.writeFileSync(S, t, 'utf8')
    console.log('shell: InlinePage 已加定时同步')
  }
}
