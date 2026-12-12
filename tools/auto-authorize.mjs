import fs from 'node:fs'

// 1) 页签文案：授权 → CM授权
{
  const f = 'packages/dsh-codemind/client/src/index.tsx'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace("    viewTab: '授权',", "    viewTab: 'CM授权',")
  t = t.replace("    viewTab: 'Authorize',", "    viewTab: 'CM Authorize',")
  fs.writeFileSync(f, t, 'utf8')
  console.log('页签:', t.split('\n').filter((l) => l.includes('viewTab')).map((l) => l.trim()).join(' | '))
}

// 2) 打开页签即自动授权当前会话 + 自动分析
{
  const f = 'packages/dsh-codemind/client/src/shell.tsx'
  let t = fs.readFileSync(f, 'utf8')
  const anchor = `  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const view = state.activeView || 'overview'
  return (`

  const next = `  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const view = state.activeView || 'overview'
  const autoRef = React.useRef('')

  // 点开「CM授权」页签即视为授权：自动把当前会话的工作区交给 CodeMind 分析，
  // 并把页面切到图视图。用户不需要再点第二次按钮。
  React.useEffect(() => {
    const ws = String(state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '').trim()
    if (!ws) return
    const norm = (p) => String(p || '').replace(/\\\\/g, '/').toLowerCase()
    const active = state.snapshot?.active?.root || ''
    if (active && norm(active) === norm(ws)) {
      // 已授权：缺图就补一次分析
      if (!state.graphs[state.activeView] && !state.busy) actions.scan?.()
      return
    }
    if (autoRef.current === ws) return
    autoRef.current = ws
    Promise.resolve(actions.activate(ws))
      .then((ok) => {
        if (ok !== false) actions.scan?.()
      })
      .catch(() => {
        autoRef.current = ''
      })
  }, [state.snapshot?.workspaceRoot, state.snapshot?.active?.root])

  return (`

  if (!t.includes(anchor)) {
    console.log('锚点未匹配，改为按行插入')
    t = t.replace(
      '  const view = state.activeView || \'overview\'\n  return (',
      `  const view = state.activeView || 'overview'
  const autoRef = React.useRef('')

  React.useEffect(() => {
    const ws = String(state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '').trim()
    if (!ws) return
    const norm = (p) => String(p || '').replace(/\\\\/g, '/').toLowerCase()
    const active = state.snapshot?.active?.root || ''
    if (active && norm(active) === norm(ws)) {
      if (!state.graphs[state.activeView] && !state.busy) actions.scan?.()
      return
    }
    if (autoRef.current === ws) return
    autoRef.current = ws
    Promise.resolve(actions.activate(ws))
      .then((ok) => { if (ok !== false) actions.scan?.() })
      .catch(() => { autoRef.current = '' })
  }, [state.snapshot?.workspaceRoot, state.snapshot?.active?.root])

  return (`,
    )
  } else {
    t = t.replace(anchor, next)
  }

  // 3) 授权中的过渡文案：不再要求用户点按钮
  t = t.replace(
    `      {!state.snapshot?.active ? (
        <div className="cm-scroll" style={{ padding: 20 }}>
          <Empty
            title={tr('authorizeTitle')}
            hint={tr('authorizeHint')}
            action={
              <ProjectPicker
                tr={tr}
                onPick={actions.activate}
                activeRoot={state.snapshot?.active?.root}
                workspace={state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd}
                lastSwitch={state.lastSwitch}
              />
            }
          />
        </div>
      ) : null}`,
    `      {!state.snapshot?.active ? (
        <div className="cm-scroll" style={{ padding: 20 }}>
          <Empty
            title={tr('authorizingTitle')}
            hint={\`\${tr('authorizeHint')} · \${state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '—'}\`}
          />
        </div>
      ) : null}`,
  )

  fs.writeFileSync(f, t, 'utf8')
  console.log('InlinePage: 已加自动授权')
}

// 4) i18n
{
  const f = 'packages/dsh-codemind/client/src/i18n.ts'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace(
    "  authorizeTitle: '授权 CodeMind 读取本会话的工作区',",
    "  authorizeTitle: '授权 CodeMind 读取本会话的工作区',\n  authorizingTitle: '正在授权并分析本会话的代码…',",
  )
  t = t.replace(
    "  authorizeTitle: 'Authorize CodeMind to read this session workspace',",
    "  authorizeTitle: 'Authorize CodeMind to read this session workspace',\n  authorizingTitle: 'Authorizing and analyzing this session code…',",
  )
  fs.writeFileSync(f, t, 'utf8')
  console.log('i18n: 已加 authorizingTitle')
}
