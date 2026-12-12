import fs from 'node:fs'

// 1) Snapshot 类型补字段
{
  const f = 'packages/dsh-codemind/client/src/bridge.ts'
  let t = fs.readFileSync(f, 'utf8')
  if (!t.includes('workspaceRoot?')) {
    t = t.replace(
      '  /** 宿主自动识别到的当前对话工作区。 */\n  sessionCwd?: string | null',
      '  /** 宿主自动识别到的当前对话工作区。 */\n  sessionCwd?: string | null\n  /** 本会话获准访问的工作区（围栏用同一个值）。 */\n  workspaceRoot?: string | null\n  workspaceSource?: string | null',
    )
    fs.writeFileSync(f, t, 'utf8')
    console.log('bridge.ts: 已加 workspaceRoot')
  }
}

// 2) 重写 ProjectPicker：点击授权当前会话 +（可选）子目录
{
  const f = 'packages/dsh-codemind/client/src/pages.tsx'
  let t = fs.readFileSync(f, 'utf8')
  const start = t.indexOf('export function ProjectPicker(')
  const endMarker = '\nfunction KindsLegend('
  const end = t.indexOf(endMarker)
  if (start < 0 || end < 0) {
    console.log('定位 ProjectPicker 失败')
    process.exit(1)
  }
  const block = `export function ProjectPicker(props: {
  tr: (k: string) => string
  onPick: (root: string) => Promise<boolean> | void
  activeRoot?: string | null
  /** 本会话获准访问的工作区（宿主给出）。 */
  workspace?: string | null
  /** 最近一次切换结果，用于回显。 */
  lastSwitch?: { root: string; ok: boolean; at: number; message?: string } | null
}) {
  const [sub, setSub] = React.useState('')
  const [pending, setPending] = React.useState(false)
  const [failure, setFailure] = React.useState<string | null>(null)

  const workspace = (props.workspace || '').trim()
  const target = sub.trim() ? \`\${workspace.replace(/[\\\\/]+$/, '')}/\${sub.trim().replace(/^[\\\\/]+/, '')}\` : workspace

  const submit = async () => {
    if (!workspace || pending) return
    setPending(true)
    setFailure(null)
    try {
      const ok = await props.onPick(target)
      if (ok === false) setFailure(props.tr('switchFailed'))
      else setSub('')
    } catch (error: any) {
      setFailure(String(error?.message ?? error))
    } finally {
      setPending(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', maxWidth: 560 }}>
      <div style={{ fontSize: 11.5, color: 'var(--cm-text-2)', lineHeight: 1.6 }}>
        {props.tr('sessionWorkspace')}: <code style={{ fontSize: 11.5 }}>{workspace || '—'}</code>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          className="cm-input"
          value={sub}
          disabled={pending || !workspace}
          placeholder={props.tr('subPathPlaceholder')}
          onChange={(e) => {
            setSub(e.target.value)
            if (failure) setFailure(null)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit()
            if (e.key === 'Escape') setSub('')
          }}
        />
        <Btn variant="primary" disabled={pending || !workspace} onClick={submit}>
          {pending ? props.tr('switching') : props.tr('useSession')}
        </Btn>
      </div>
      {failure ? (
        <div style={{ fontSize: 11.5, color: 'var(--cm-danger, #e05b4e)', lineHeight: 1.5 }}>{failure}</div>
      ) : null}
      {props.lastSwitch ? (
        <div
          style={{
            fontSize: 11,
            color: props.lastSwitch.ok ? 'var(--cm-ok, #4ea86b)' : 'var(--cm-danger, #e05b4e)',
            lineHeight: 1.5,
          }}
        >
          {props.lastSwitch.ok ? props.tr('switchedTo') : props.tr('switchFailed')} {props.lastSwitch.root}
        </div>
      ) : null}
    </div>
  )
}

`
  t = t.slice(0, start) + block + t.slice(end)
  fs.writeFileSync(f, t, 'utf8')
  console.log('pages.tsx: ProjectPicker 已改为“点击授权当前会话”')
}

// 3) 调用点传入 workspaceRoot
{
  const f = 'packages/dsh-codemind/client/src/pages.tsx'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace(
    /workspace=\{[^}]*\}/,
    'workspace={snapshot.workspaceRoot || snapshot.sessionCwd || snapshot.suggestedRoot}',
  )
  fs.writeFileSync(f, t, 'utf8')
}

{
  const f = 'packages/dsh-codemind/client/src/shell.tsx'
  let t = fs.readFileSync(f, 'utf8')
  t = t.replace(
    /workspace=\{[^}]*\}/,
    'workspace={state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || state.snapshot?.suggestedRoot}',
  )
  fs.writeFileSync(f, t, 'utf8')
  console.log('shell.tsx: 顶栏已接 workspaceRoot')
}
