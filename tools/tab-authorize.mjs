import fs from 'node:fs'

// 1) 会话页签：CodeMind → 授权
{
  const f = 'packages/dsh-codemind/client/src/index.tsx'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace("    viewTab: 'CodeMind',", "    viewTab: '授权',")
  t = t.replace(/    viewTab: 'CodeMind',/g, "    viewTab: '授权',")
  fs.writeFileSync(f, t, 'utf8')
  const hits = t.split('\n').filter((l) => l.includes('viewTab'))
  console.log('index.tsx viewTab:', hits.map((l) => l.trim()).join(' | '))
}

// 2) 会话页在“未授权/未选项目”时给出明确的授权入口
{
  const f = 'packages/dsh-codemind/client/src/shell.tsx'
  let t = fs.readFileSync(f, 'utf8')
  if (!t.includes("tr('authorizeTitle')")) {
    t = t.replace(
      `      {state.error ? <div className="cm-error">{state.error}</div> : null}
      <div className="cm-body">`,
      `      {state.error ? <div className="cm-error">{state.error}</div> : null}
      {!state.snapshot?.active ? (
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
      ) : null}
      <div className="cm-body">`,
    )
    fs.writeFileSync(f, t, 'utf8')
    console.log('shell.tsx: 已加授权入口')
  }
}

// 3) i18n
{
  const f = 'packages/dsh-codemind/client/src/i18n.ts'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace(
    "  useSession: '使用当前会话',",
    "  useSession: '使用当前会话',\n  authorizeTitle: '授权 CodeMind 读取本会话的工作区',\n  authorizeHint: 'CodeMind 只会读取当前会话的工作区，不会访问其他目录；随时可以重选。',",
  )
  t = t.replace(
    "  useSession: 'Use current session',",
    "  useSession: 'Use current session',\n  authorizeTitle: 'Authorize CodeMind to read this session workspace',\n  authorizeHint: 'CodeMind reads only the current session workspace, never other directories.',",
  )
  fs.writeFileSync(f, t, 'utf8')
  console.log('i18n: 已加授权文案')
}
