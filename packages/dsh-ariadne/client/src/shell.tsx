// 三个宿主位置的界面壳：主面板页、会话视图页、右侧栏面板。
import * as React from 'react'
import { AriadneMark, OpenIcon, RefreshIcon, SparkIcon, VIEW_ICONS, KIND_COLORS } from './icons'
import { Btn, Chip, Empty, IconBtn } from './ui'
import { DetailDrawer } from './detail'
import { Markdown } from './md'
import { GraphPage, OverviewPage, StatusPill, ViewTabs, kindLabel, type Actions } from './pages'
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

export function TopBar(props: { state: State; tr: (k: string) => string; actions: Actions; compact?: boolean }) {
  const { state, tr, actions } = props
  const project = projectLine(state)
  const [switching, setSwitching] = React.useState(false)
  const [value, setValue] = React.useState('')
  const submit = () => {
    const next = value.trim()
    if (next) actions.activate(next)
    setSwitching(false)
    setValue('')
  }
  return (
    <div className="ari-topbar" style={{ flexWrap: 'wrap' }}>
      <div className="ari-brand">
        <span className="ari-logo"><AriadneMark size={16} active /></span>
        <span className="ari-title">Ariadne</span>
      </div>
      {project ? (
        <div className="ari-project">
          <button
            type="button"
            className="ari-project-name ari-link"
            title={tr('selectProject')}
            onClick={() => setSwitching((v) => !v)}
            style={{ border: 'none', background: 'transparent', padding: 0, font: 'inherit', cursor: 'pointer' }}
          >
            {project.name}
          </button>
          {!props.compact ? <span className="ari-project-path" title={project.root}>{project.root}</span> : null}
        </div>
      ) : null}
      <div className="ari-spacer" />
      <StatusPill status={state.snapshot?.status} tr={tr} />
      {project ? (
        <>
          <Btn variant="ghost" onClick={() => setSwitching((v) => !v)} title={tr('selectProject')}>{tr('selectProject').replace('…', '')}</Btn>
          <Btn icon={<RefreshIcon />} onClick={actions.scan}>{tr('rescan')}</Btn>
        </>
      ) : null}
      {switching ? (
        <div style={{ flexBasis: '100%', display: 'flex', gap: 8, paddingTop: 6 }}>
          <input
            className="ari-input"
            style={{ fontFamily: 'var(--dsh-font-family-code, ui-monospace, monospace)', fontSize: 11.5 }}
            value={value}
            placeholder={tr('pathPlaceholder')}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit()
              if (e.key === 'Escape') setSwitching(false)
            }}
            autoFocus
          />
          <Btn variant="primary" onClick={submit}>{tr('scanNow')}</Btn>
          <Btn variant="ghost" onClick={() => setSwitching(false)}>{tr('cancel')}</Btn>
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
    <div className="ari-root">
      <TopBar state={state} tr={tr} actions={actions} />
      {state.error ? (
        <div className="ari-error" style={{ alignItems: 'center' }}>
          <span style={{ flex: 1 }}>{state.error}</span>
          {actions.retry ? <Btn variant="ghost" onClick={actions.retry}>重试</Btn> : null}
          {actions.dismissError ? <IconBtn title={tr('close')} onClick={actions.dismissError}><span style={{ fontSize: 12 }}>✕</span></IconBtn> : null}
        </div>
      ) : null}
      <div className="ari-body">
        <div className="ari-main">
          {state.snapshot?.active ? <ViewTabs state={state} tr={tr} onPick={onPick} /> : null}
          {view === 'overview'
            ? <OverviewPage state={state} actions={actions} tr={tr} lang={'zh'} />
            : <GraphPage state={state} actions={actions} tr={tr} view={view} />}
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
      {state.toast ? <div className="ari-toast">{state.toast}</div> : null}
    </div>
  )
}

/* ------------------------------ 会话视图 ------------------------------ */

export function InlinePage(props: { state: State; actions: Actions; hostLanguage: () => string; onOpenPanel: () => void }) {
  const { state, actions } = props
  const [tr] = useTr(state, props.hostLanguage)
  const view = state.activeView || 'overview'
  return (
    <div className="ari-root ari-inline">
      <div className="ari-topbar" style={{ minHeight: 44, paddingTop: 0 }}>
        <div className="ari-brand">
          <span className="ari-logo" style={{ width: 22, height: 22, borderRadius: 7 }}><AriadneMark size={14} active /></span>
          <span className="ari-title" style={{ fontSize: 13 }}>Ariadne</span>
        </div>
        {projectLine(state) ? <span className="ari-project-name">{projectLine(state)!.name}</span> : null}
        <div className="ari-spacer" />
        <StatusPill status={state.snapshot?.status} tr={tr} />
        <Btn variant="ghost" icon={<OpenIcon size={13} />} onClick={() => props.onOpenPanel?.()}>{tr('openFull')}</Btn>
        <Btn icon={<RefreshIcon />} onClick={actions.scan}>{tr('rescan')}</Btn>
      </div>
      {state.snapshot?.active ? <ViewTabs state={state} tr={tr} onPick={(id) => actions.setView(id)} compact /> : null}
      {state.error ? <div className="ari-error">{state.error}</div> : null}
      <div className="ari-body">
        <div className="ari-main">
          {view === 'overview'
            ? <OverviewPage state={state} actions={actions} tr={tr} lang={'zh'} compact />
            : <GraphPage state={state} actions={actions} tr={tr} view={view} compact />}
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
      {state.toast ? <div className="ari-toast">{state.toast}</div> : null}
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
    <div className="ari-root ari-right">
      <div className="ari-right-head">
        <span className="ari-logo" style={{ width: 22, height: 22, borderRadius: 7 }}><AriadneMark size={14} active /></span>
        <strong style={{ fontSize: 13 }}>{tr('rightTitle')}</strong>
        <div className="ari-spacer" />
        <IconBtn title={tr('rightOpenPage')} onClick={() => props.onOpenPanel?.()}><OpenIcon size={14} /></IconBtn>
        <IconBtn title={tr('rescan')} onClick={actions.scan}><RefreshIcon size={14} /></IconBtn>
      </div>

      {state.error ? <div className="ari-error" style={{ margin: 0 }}>{state.error}</div> : null}

      {!snapshot?.active ? (
        <Empty title={tr('emptyNoProject')} hint={tr('emptyNoProjectHint')} />
      ) : (
        <>
          <section className="ari-right-section">
            <div className="ari-right-title">{tr('rightStatus')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <StatusPill status={snapshot.status} tr={tr} />
              {summary?.durationMs ? <span style={{ fontSize: 11, color: 'var(--ari-text-3)' }}>{`${(summary.durationMs / 1000).toFixed(1)}s`}</span> : null}
            </div>
          </section>

          {summary ? (
            <section className="ari-right-section">
              <div className="ari-right-title">{tr('rightSummary')}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{summary.name}</div>
              <div className="ari-mono" style={{ fontSize: 10.5, color: 'var(--ari-text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={summary.root}>
                {summary.root}
              </div>
              <div className="ari-metrics" data-compact="1" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginTop: 4 }}>
                <div className="ari-metric"><span className="ari-metric-num">{counts.files ?? 0}</span><span className="ari-metric-label">文件</span></div>
                <div className="ari-metric"><span className="ari-metric-num">{counts.components ?? 0}</span><span className="ari-metric-label">组件</span></div>
                <div className="ari-metric"><span className="ari-metric-num">{counts.routes ?? 0}</span><span className="ari-metric-label">路由</span></div>
              </div>
              <div className="ari-chips" style={{ marginTop: 2 }}>
                {(summary.stack || []).slice(0, 6).map((s) => <Chip key={s.name}>{s.name}</Chip>)}
              </div>
            </section>
          ) : null}

          <section className="ari-right-section">
            <div className="ari-right-title">{tr('rightViews')}</div>
            <div className="ari-chips">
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

          <section className="ari-right-section">
            <div className="ari-right-title">{tr('rightContext')}</div>
            {node ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  <span className="ari-legend-swatch" style={{ color: KIND_COLORS[node.kind] || 'var(--ari-text-3)', width: 7, height: 7, borderRadius: 4 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.name}</span>
                  <Chip>{kindLabel(tr, node.kind)}</Chip>
                </div>
                {node.file ? <div className="ari-mono" style={{ fontSize: 10.5, color: 'var(--ari-text-3)' }}>{node.file}:{node.line}</div> : null}
                {node.symbols?.length ? (
                  <div className="ari-chips">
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
              <div style={{ fontSize: 12, color: 'var(--ari-text-3)', lineHeight: 1.6 }}>{tr('rightNoSelection')}</div>
            )}
          </section>

          {aiText ? (
            <section className="ari-right-section">
              <div className="ari-right-title">{tr('rightAi')}</div>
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
  return <AriadneMark size={props.size || 18} active={props.active} />
}
