import fs from 'node:fs'

const B = 'packages/dsh-codemind/client/src/bridge.ts'
const I = 'packages/dsh-codemind/client/src/index.tsx'
const S = 'packages/dsh-codemind/client/src/shell.tsx'
const P = 'packages/dsh-codemind/client/src/pages.tsx'
const T = 'packages/dsh-codemind/client/src/i18n.ts'

// ---------- 1) State: 记录授权状态 ----------
{
  let t = fs.readFileSync(B, 'utf8')
  if (!t.includes('auth?:')) {
    t = t.replace(
      '  /** 每次切换项目 +1：界面据此强制重建，绕开任何缓存。 */\n  refreshToken: number',
      '  /** 每次切换项目 +1：界面据此强制重建，绕开任何缓存。 */\n  refreshToken: number\n  /** 当前授权：哪个目录、什么时候授权的。 */\n  auth?: { root: string; at: number } | null\n  /** 用户主动取消授权后置 true，避免自动授权又立刻把它开回来。 */\n  revoked?: boolean',
    )
    t = t.replace('  refreshToken: 0,', '  refreshToken: 0,\n  auth: null,\n  revoked: false,')
    fs.writeFileSync(B, t, 'utf8')
    console.log('bridge: State 已加 auth/revoked')
  }
}

// ---------- 2) activate 成功记录授权；新增 revoke ----------
{
  let t = fs.readFileSync(B, 'utf8')
  t = t.replace(
    '      this.update({ lastSwitch: { root: snapshot.active?.root || String(root || \'\'), ok: true, at: Date.now() } })',
    `      this.update({
        lastSwitch: { root: snapshot.active?.root || String(root || ''), ok: true, at: Date.now() },
        auth: snapshot.active?.root ? { root: snapshot.active.root, at: Date.now() } : null,
        revoked: false,
      })`,
  )
  if (!t.includes('async revoke()')) {
    t = t.replace(
      '  async loadView(view: string',
      `  /** 取消授权：清掉当前项目，并阻止自动授权立刻把它开回来。 */
  async revoke(): Promise<void> {
    this.update({ auth: null, revoked: true })
    await this.activate(null)
    this.update({ auth: null, revoked: true })
  }

  async loadView(view: string`,
    )
  }
  fs.writeFileSync(B, t, 'utf8')
  console.log('bridge: activate 记录授权 + 新增 revoke')
}

// ---------- 3) api 暴露 revoke ----------
{
  let t = fs.readFileSync(I, 'utf8')
  if (!t.includes('revoke:')) {
    t = t.replace(
      '    saveSettings: (patch: Record<string, unknown>) => store.saveSettings(patch),',
      '    saveSettings: (patch: Record<string, unknown>) => store.saveSettings(patch),\n    revoke: () => store.revoke(),',
    )
    fs.writeFileSync(I, t, 'utf8')
    console.log('index: api 已加 revoke')
  }
}

// ---------- 4) Actions 类型 ----------
{
  let t = fs.readFileSync(P, 'utf8')
  if (!t.includes('revoke:')) {
    t = t.replace(
      '  activate: (root: string) => Promise<boolean> | void',
      '  activate: (root: string) => Promise<boolean> | void\n  revoke?: () => void | Promise<void>',
    )
    fs.writeFileSync(P, t, 'utf8')
    console.log('pages: Actions 已加 revoke')
  }
}

// ---------- 5) 授权状态条组件 + 两处顶栏接入 ----------
{
  let t = fs.readFileSync(S, 'utf8')
  if (!t.includes('function AuthBadge')) {
    const badge = `
/* 授权状态：自动授权后让用户看得见“授权了哪个目录、什么时候”。 */
function AuthBadge(props: { state: State; tr: (k: string) => string; actions: Actions }) {
  const { state, tr, actions } = props
  const auth = state.auth
  const root = auth?.root || state.snapshot?.active?.root || ''
  if (!root) {
    return (
      <span className="cm-pill" data-tone="idle" title={tr('notAuthorized')}>
        <span className="cm-dot" data-pulse="0" />
        {tr('notAuthorized')}
      </span>
    )
  }
  const when = auth?.at ? new Date(auth.at).toLocaleTimeString() : ''
  return (
    <span className="cm-pill" data-tone="ok" title={\`\${tr('authorized')}: \${root}\`}>
      <span className="cm-dot" />
      <span style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {tr('authorized')} {root}
        {when ? \` · \${when}\` : ''}
      </span>
      {actions.revoke ? (
        <button
          type="button"
          className="cm-link"
          style={{ border: 'none', background: 'transparent', color: 'inherit', padding: '0 0 0 6px', cursor: 'pointer', font: 'inherit', opacity: 0.8 }}
          onClick={() => actions.revoke?.()}
          title={tr('revokeAuth')}
        >
          {tr('revokeAuth')}
        </button>
      ) : null}
    </span>
  )
}

`
    t = t.replace('/* ------------------------------ 椤舵爮', badge + '/* ------------------------------ 椤舵爮')
    if (!t.includes('function AuthBadge')) {
      // 兜底：插到 TopBar 定义之前
      t = t.replace('export function TopBar(', badge + 'export function TopBar(')
    }
    fs.writeFileSync(S, t, 'utf8')
    console.log('shell: AuthBadge 已加')
  }
}

// 顶栏（主面板）
{
  let t = fs.readFileSync(S, 'utf8')
  t = t.replace(
    '      <StatusPill status={state.snapshot?.status} tr={tr} />\n      {project ? (',
    '      <AuthBadge state={state} tr={tr} actions={actions} />\n      <StatusPill status={state.snapshot?.status} tr={tr} />\n      {project ? (',
  )
  // 内嵌页顶栏
  t = t.replace(
    '        <StatusPill status={state.snapshot?.status} tr={tr} />\n        <Btn variant="ghost" icon={<OpenIcon size={13} />}',
    '        <AuthBadge state={state} tr={tr} actions={actions} />\n        <StatusPill status={state.snapshot?.status} tr={tr} />\n        <Btn variant="ghost" icon={<OpenIcon size={13} />}',
  )
  fs.writeFileSync(S, t, 'utf8')
  console.log('shell: 两处顶栏已接 AuthBadge')
}

// ---------- 6) 自动授权尊重 revoked ----------
{
  let t = fs.readFileSync(S, 'utf8')
  t = t.replace(
    "    const ws = String(state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '').trim()\n    if (!ws) return",
    "    if (state.revoked) return\n    const ws = String(state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '').trim()\n    if (!ws) return",
  )
  fs.writeFileSync(S, t, 'utf8')
  console.log('shell: 自动授权已尊重 revoked')
}

// ---------- 7) i18n ----------
{
  let t = fs.readFileSync(T, 'utf8')
  t = t.replace(
    "  authorizingTitle: '正在授权并分析本会话的代码…',",
    "  authorizingTitle: '正在授权并分析本会话的代码…',\n  authorized: '已授权',\n  notAuthorized: '未授权',\n  revokeAuth: '取消授权',",
  )
  t = t.replace(
    "  authorizingTitle: 'Authorizing and analyzing this session code…',",
    "  authorizingTitle: 'Authorizing and analyzing this session code…',\n  authorized: 'Authorized',\n  notAuthorized: 'Not authorized',\n  revokeAuth: 'Revoke',",
  )
  fs.writeFileSync(T, t, 'utf8')
  console.log('i18n: 已加授权状态文案')
}
