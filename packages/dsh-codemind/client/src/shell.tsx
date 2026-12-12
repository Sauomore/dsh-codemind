// 三个宿主位置的界面壳：主面板页、会话视图页、右侧栏面板。
import * as React from 'react'
import { CodeMindMark, OpenIcon, RefreshIcon, SparkIcon, VIEW_ICONS, KIND_COLORS } from './icons'
import { Btn, Chip, Empty, IconBtn } from './ui'
import { DetailDrawer } from './detail'
import { Markdown } from './md'
import { GraphPage, OverviewPage, ProjectPicker, StatusPill, ViewTabs, kindLabel, type Actions } from './pages'
import { detectLang, makeT, type Lang } from './i18n'
import type { State } from './bridge'

function useTr(state: State, hostLanguage?: () => string): [ReturnType<typeof makeT>, Lang] {
  const raw = (() => {
    try {
      if (typeof hostLanguage === 'function') {
        const value = hostLanguage()
        if (typeof value === 'string' && value.trim()) return value
      }
    } catch {
      /* 宿主语言取不到时退回文档语言 */
    }
    try {
      return document.documentElement.lang || 'zh'
    } catch {
      return 'zh'
    }
  })()
  const lang = detectLang(state.snapshot?.settings?.locale, raw)
  const tr = React.useMemo(() => makeT(lang), [lang])
  return [tr, lang]
}

function projectLine(state: State) {
  const active = state.snapshot?.active
  return active ? { name: active.name, root: active.root } : null
}

/* ------------------------------ 顶栏 ------------------------------ */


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
    <span className="cm-pill" data-tone="ok" title={`${tr('authorized')}: ${root}`}>
      <span className="cm-dot" />
      <span style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {tr('authorized')} {root}
        {when ? ` · ${when}` : ''}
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

export function TopBar(props: { state: State; tr: (k: string) => string; actions: Actions; compact?: boolean }) {
  const { state, tr, actions } = props
  const project = projectLine(state)
  const [switching, setSwitching] = React.useState(false)
  return (
    <div className="cm-topbar" style={{ flexWrap: 'wrap' }}>
      <div className="cm-brand">
        <span className="cm-logo"><CodeMindMark size={16} active /></span>
        <span className="cm-title">CodeMind</span>
      </div>
      {project ? (
        <div className="cm-project">
          <button
            type="button"
            className="cm-project-name cm-link"
            title={tr('selectProject')}
            onClick={() => setSwitching((v) => !v)}
            style={{ border: 'none', background: 'transparent', padding: 0, font: 'inherit', cursor: 'pointer' }}
          >
            {project.name}
          </button>
          {!props.compact ? <span className="cm-project-path" title={project.root}>{project.root}</span> : null}
        </div>
      ) : null}
      <div className="cm-spacer" />
      <AuthBadge state={state} tr={tr} actions={actions} />
      <StatusPill status={state.snapshot?.status} tr={tr} />
      {project ? (
        <>
          <Btn variant="ghost" onClick={() => setSwitching((v) => !v)} title={tr('selectProject')}>{tr('selectProject').replace('…', '')}</Btn>
          <Btn icon={<RefreshIcon />} onClick={actions.scan}>{tr('rescan')}</Btn>
        </>
      ) : null}
      {switching ? (
        <div style={{ flexBasis: '100%', paddingTop: 6 }}>
          {/* 和总览页共用同一个切换组件：等结果、显示回显、失败就地报错。
              之前这里是 fire-and-forget，点完立刻关掉输入框，失败也看不出来。 */}
          <ProjectPicker
            tr={tr}
            onPick={actions.activate}
            activeRoot={state.snapshot?.active?.root}
            workspace={state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || state.snapshot?.suggestedRoot}
            lastSwitch={state.lastSwitch}
          />
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------ 主面板 ------------------------------ */

export function MainPage(props: { state: State; actions: Actions; hostLanguage: () => string }) {
  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const view = state.activeView || 'overview'
  const onPick = (id: string) => actions.setView(id)

  return (
    <div className="cm-root">
      <TopBar state={state} tr={tr} actions={actions} />
      {state.error ? (
        <div className="cm-error" style={{ alignItems: 'center' }}>
          <span style={{ flex: 1 }}>{state.error}</span>
          {actions.retry ? <Btn variant="ghost" onClick={actions.retry}>重试</Btn> : null}
          {actions.dismissError ? <IconBtn title={tr('close')} onClick={actions.dismissError}><span style={{ fontSize: 12 }}>✕</span></IconBtn> : null}
        </div>
      ) : null}
      <div className="cm-body">
        <div className="cm-main">
          {state.snapshot?.active ? <ViewTabs state={state} tr={tr} onPick={onPick} /> : null}
          {view === 'overview'
            ? <OverviewPage key={`ov:${state.refreshToken || 0}`} state={state} actions={actions} tr={tr} lang={'zh'} />
            : <GraphPage key={`${view}:${state.refreshToken || 0}`} state={state} actions={actions} tr={tr} view={view} />}
        </div>
        {state.node || state.nodeLoading ? (
          <DetailDrawer
            detail={state.node}
            loading={state.nodeLoading && !state.node}
            tr={tr}
            actions={actions}
            onClose={() => actions.selectNode(null)}
          />
        ) : null}
      </div>
      {state.toast ? <div className="cm-toast">{state.toast}</div> : null}
    </div>
  )
}

/* ------------------------------ 会话视图 ------------------------------ */

export function InlinePage(props: { state: State; actions: Actions; hostLanguage: () => string; onOpenPanel: () => void }) {
  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const view = state.activeView || 'overview'
  const autoRef = React.useRef('')

  // 切换对话后当前会话变了，必须重新问宿主，否则会以为“已授权同一个目录”。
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

  // 点开「CM授权」页签即视为授权：自动把当前会话的工作区交给 CodeMind 分析，
  // 并把页面切到图视图。用户不需要再点第二次按钮。
  React.useEffect(() => {
    if (state.revoked) return
    const ws = String(state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '').trim()
    if (!ws) return
    const norm = (p) => String(p || '').replace(/\\/g, '/').toLowerCase()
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

  return (
    <div className="cm-root cm-inline">
      <div className="cm-topbar" style={{ minHeight: 44, paddingTop: 0 }}>
        <div className="cm-brand">
          <span className="cm-logo" style={{ width: 22, height: 22, borderRadius: 7 }}><CodeMindMark size={14} active /></span>
          <span className="cm-title" style={{ fontSize: 13 }}>CodeMind</span>
        </div>
        {projectLine(state) ? <span className="cm-project-name">{projectLine(state)!.name}</span> : null}
        <div className="cm-spacer" />
        <AuthBadge state={state} tr={tr} actions={actions} />
        <StatusPill status={state.snapshot?.status} tr={tr} />
        <Btn variant="ghost" icon={<OpenIcon size={13} />} onClick={() => props.onOpenPanel?.()}>{tr('openFull')}</Btn>
        <Btn icon={<RefreshIcon />} onClick={actions.scan}>{tr('rescan')}</Btn>
      </div>
      {state.snapshot?.active ? <ViewTabs state={state} tr={tr} onPick={(id) => actions.setView(id)} compact /> : null}
      {state.error ? <div className="cm-error">{state.error}</div> : null}
      {!state.snapshot?.active ? (
        <div className="cm-scroll" style={{ padding: 20 }}>
          <Empty
            title={tr('authorizingTitle')}
            hint={`${tr('authorizeHint')} · ${state.snapshot?.workspaceRoot || state.snapshot?.sessionCwd || '—'}`}
          />
        </div>
      ) : null}
      <div className="cm-body">
        <div className="cm-main">
          {view === 'overview'
            ? <OverviewPage key={`ov:${state.refreshToken || 0}`} state={state} actions={actions} tr={tr} lang={'zh'} compact />
            : <GraphPage key={`${view}:${state.refreshToken || 0}`} state={state} actions={actions} tr={tr} view={view} compact />}
        </div>
        {state.node || state.nodeLoading ? (
          <DetailDrawer
            detail={state.node}
            loading={state.nodeLoading && !state.node}
            tr={tr}
            actions={actions}
            onClose={() => actions.selectNode(null)}
          />
        ) : null}
      </div>
      {state.toast ? <div className="cm-toast">{state.toast}</div> : null}
    </div>
  )
}

/* ------------------------------ 右侧栏 ------------------------------ */

export function RightPane(props: { state: State; actions: Actions; hostLanguage: () => string; onOpenPanel: () => void }) {
  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const [busy, setBusy] = React.useState(false)
  const snapshot = state.snapshot
  const summary = snapshot?.summary
  const counts = summary?.counts || {}
  const node = state.node
  const view = state.activeView || 'overview'
  const aiText = state.aiText[`view:${view}`] || (view === 'overview' ? state.graphs.overview?.overviewText || '' : '')
  const aiEnabled = snapshot?.settings?.ai?.enabled !== false

  const interpretNode = async () => {
    if (!node) return
    setBusy(true)
    try {
      await actions.interpret({ nodeId: node.id })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="cm-root cm-right">
      <div className="cm-right-head">
        <span className="cm-logo" style={{ width: 22, height: 22, borderRadius: 7 }}><CodeMindMark size={14} active /></span>
        <strong style={{ fontSize: 13 }}>{tr('rightTitle')}</strong>
        <div className="cm-spacer" />
        <IconBtn title={tr('rightOpenPage')} onClick={() => props.onOpenPanel?.()}><OpenIcon size={14} /></IconBtn>
        <IconBtn title={tr('rescan')} onClick={actions.scan}><RefreshIcon size={14} /></IconBtn>
      </div>

      {state.error ? <div className="cm-error" style={{ margin: 0 }}>{state.error}</div> : null}

      {!snapshot?.active ? (
        <Empty title={tr('emptyNoProject')} hint={tr('emptyNoProjectHint')} />
      ) : (
        <>
          <section className="cm-right-section">
            <div className="cm-right-title">{tr('rightStatus')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <StatusPill status={snapshot.status} tr={tr} />
              {summary?.durationMs ? <span style={{ fontSize: 11, color: 'var(--cm-text-3)' }}>{`${(summary.durationMs / 1000).toFixed(1)}s`}</span> : null}
            </div>
          </section>

          {summary ? (
            <section className="cm-right-section">
              <div className="cm-right-title">{tr('rightSummary')}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{summary.name}</div>
              <div className="cm-mono" style={{ fontSize: 10.5, color: 'var(--cm-text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={summary.root}>
                {summary.root}
              </div>
              <div className="cm-metrics" data-compact="1" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginTop: 4 }}>
                <div className="cm-metric"><span className="cm-metric-num">{counts.files ?? 0}</span><span className="cm-metric-label">文件</span></div>
                <div className="cm-metric"><span className="cm-metric-num">{counts.components ?? 0}</span><span className="cm-metric-label">组件</span></div>
                <div className="cm-metric"><span className="cm-metric-num">{counts.routes ?? 0}</span><span className="cm-metric-label">路由</span></div>
              </div>
              <div className="cm-chips" style={{ marginTop: 2 }}>
                {(summary.stack || []).slice(0, 6).map((s) => <Chip key={s.name}>{s.name}</Chip>)}
              </div>
            </section>
          ) : null}

          <section className="cm-right-section">
            <div className="cm-right-title">{tr('rightViews')}</div>
            <div className="cm-chips">
              {(snapshot?.views || []).map((id) => {
                const Icon = VIEW_ICONS[id] || VIEW_ICONS.overview
                const catalog = (snapshot?.catalog || []).find((c) => c.id === id)
                return (
                  <Chip key={id} tone={view === id ? 'accent' : undefined} onClick={() => actions.setView(id)} title={catalog?.title}>
                    <Icon size={12} />
                    {catalog?.title || id}
                    {catalog?.count ? <span style={{ opacity: 0.6 }}>{catalog.count}</span> : null}
                  </Chip>
                )
              })}
            </div>
          </section>

          <section className="cm-right-section">
            <div className="cm-right-title">{tr('rightContext')}</div>
            {node ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  <span className="cm-legend-swatch" style={{ color: KIND_COLORS[node.kind] || 'var(--cm-text-3)', width: 7, height: 7, borderRadius: 4 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.name}</span>
                  <Chip>{kindLabel(tr, node.kind)}</Chip>
                </div>
                {node.file ? <div className="cm-mono" style={{ fontSize: 10.5, color: 'var(--cm-text-3)' }}>{node.file}:{node.line}</div> : null}
                {node.symbols?.length ? (
                  <div className="cm-chips">
                    {node.symbols.slice(0, 8).map((s) => <Chip key={s.name} title={s.kind}>{s.name}</Chip>)}
                  </div>
                ) : null}
                {node.note?.text ? <Markdown text={node.note.text} compact /> : null}
                <div style={{ display: 'flex', gap: 6 }}>
                  <Btn
                    variant="ghost"
                    icon={<SparkIcon size={13} />}
                    disabled={busy || !aiEnabled}
                    title={aiEnabled ? undefined : tr('aiDisabled')}
                    onClick={interpretNode}
                  >
                    {busy ? tr('interpreting') : tr('interpret')}
                  </Btn>
                  <Btn variant="ghost" onClick={() => props.onOpenPanel?.()}>{tr('rightOpenPage')}</Btn>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 12, color: 'var(--cm-text-3)', lineHeight: 1.6 }}>{tr('rightNoSelection')}</div>
            )}
          </section>

          {aiText ? (
            <section className="cm-right-section">
              <div className="cm-right-title">{tr('rightAi')}</div>
              <Markdown text={aiText} compact />
            </section>
          ) : null}
        </>
      )}
    </div>
  )
}

/* ------------------------------ 侧栏图标 ------------------------------ */

export function SidebarIcon(props: { size?: number; active?: boolean }) {
  return <CodeMindMark size={props.size || 18} active={props.active} />
}
