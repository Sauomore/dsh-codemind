// 总览页与图谱页。
import * as React from 'react'
import { Btn, Card, Chip, Empty, IconBtn, Progress, Segmented } from './ui'
import { GraphCanvas } from './graph'
import { Markdown } from './md'
import { FitIcon, RefreshIcon, SearchIcon, SparkIcon, VIEW_ICONS, CodeMindMark, KIND_COLORS } from './icons'
import type { Graph, State } from './bridge'
import type { Lang } from './i18n'

export type Actions = {
  scan: () => void
  setView: (view: string) => void
  activate: (root: string) => Promise<boolean> | void
  revoke?: () => void | Promise<void>
  refreshWorkspace?: () => void | Promise<void>
  selectNode: (id: string | null) => void
  interpret: (target: { view?: string; nodeId?: string }) => Promise<string | null>
  saveNote: (id: string, text: string) => void
  openFile: (file: string, line?: number) => void
  copy: (text: string) => void
  loadView: (view: string) => void
  retry?: () => void
  dismissError?: () => void
}

const KIND_KEYS: Record<string, string> = {
  route: 'kindRoute',
  entry: 'kindEntry',
  component: 'kindComponent',
  function: 'kindFunction',
  handler: 'kindHandler',
  event: 'kindEvent',
  module: 'kindModule',
  data: 'kindData',
  api: 'kindApi',
  db: 'kindDb',
  env: 'kindEnv',
  layer: 'kindLayer',
  placeholder: 'kindPlaceholder',
  note: 'kindNote',
}

export function kindLabel(tr: (k: string) => string, kind: string) {
  const key = KIND_KEYS[kind]
  return key ? tr(key) : kind
}

export function StatusPill(props: { status: any; tr: (k: string) => string }) {
  const phase = String(props.status?.phase || 'idle')
  const busy = !['idle', 'error', 'ready'].includes(phase)
  const tone = phase === 'error' ? 'error' : busy ? 'busy' : phase === 'ready' ? 'ok' : 'idle'
  const total = Number(props.status?.total || 0)
  const done = Number(props.status?.done || 0)
  const message = String(props.status?.message || '')
  const label = phase === 'error'
    ? props.tr('statusError')
    : busy
      ? `${props.tr('statusRunning')}${total ? ` ${done}/${total}` : ''}`
      : phase === 'ready'
        ? `${props.tr('statusDone')} · ${props.status?.memoryFiles || total || 0} ${props.tr('statusFiles')}`
        : props.tr('statusIdle')
  return (
    <span className="cm-pill" data-tone={tone} title={message || label}>
      <span className="cm-dot" data-pulse={busy ? '1' : '0'} />
      {label}
      {busy && total > 0 ? <Progress value={done / Math.max(1, total)} /> : null}
    </span>
  )
}

/**
 * 扫描区的项目切换。
 *
 * 交互要点（都是之前缺的）：
 *  - 有在途状态：按钮禁用并显示“切换中…”，防止连点反复重排
 *  - 失败就地显示原因，不清空输入，用户改一个字就能重试
 *  - 成功清空输入并回显当前项目
 */
export function ProjectPicker(props: {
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
  const target = sub.trim() ? `${workspace.replace(/[\\/]+$/, '')}/${sub.trim().replace(/^[\\/]+/, '')}` : workspace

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


function KindsLegend({ nodes, tr }: { nodes: any[]; tr: (k: string) => string }) {
  const counts = React.useMemo(() => {
    const map = new Map<string, number>()
    for (const node of nodes) {
      if (node.meta?.isLayer) continue
      map.set(node.kind, (map.get(node.kind) || 0) + 1)
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
  }, [nodes])
  if (counts.length === 0) return null
  return (
    <div className="cm-legend">
      {counts.map(([kind, count]) => (
        <span className="cm-legend-item" key={kind} style={{ color: KIND_COLORS[kind] || 'var(--cm-text-3)' }}>
          <span className="cm-legend-swatch" />
          <span style={{ color: 'var(--cm-text-3)' }}>{kindLabel(tr, kind)} · {count}</span>
        </span>
      ))}
    </div>
  )
}

/* ------------------------------ 总览 ------------------------------ */

export function OverviewPage(props: { state: State; actions: Actions; tr: (k: string) => string; lang: Lang; compact?: boolean }) {
  const { state, actions, tr } = props
  const snapshot = state.snapshot
  const graph = state.graphs.overview
  const aiText = state.aiText['view:overview'] || graph?.overviewText || graph?.viewSummary || ''
  const aiPersisted = Boolean(graph?.overviewText || graph?.viewSummary)
  const [busy, setBusy] = React.useState(false)

  const nodes = graph?.nodes || []
  const summary = snapshot?.summary
  const routes = nodes.filter((n) => n.kind === 'route' || n.kind === 'entry').slice(0, 7)
  const hubs = nodes
    .filter((n) => n.meta && (n.meta as any).inDegree !== undefined)
    .sort((a, b) => Number((b.meta as any).inDegree) - Number((a.meta as any).inDegree))
    .slice(0, 6)
  const dataNodes = nodes.filter((n) => ['api', 'db', 'data', 'env'].includes(n.kind)).slice(0, 5)

  // 所有 hook 必须在任何 return 之前：之前这里先 return 再调 useMemo，
  // 切换项目时数据由空变有，hook 数量变化 → React #310，必须刷新才能恢复。
  const reading = React.useMemo(() => {
    const steps: string[] = []
    if (routes.length) steps.push(`入口：${routes.slice(0, 3).map((r) => r.label).join('、')}`)
    const comps = nodes.filter((n) => n.kind === 'component').slice(0, 4)
    if (comps.length) steps.push(`界面：${comps.map((c) => c.label).join('、')}`)
    if (hubs.length) steps.push(`枢纽：${hubs.slice(0, 3).map((h) => h.label).join('、')}`)
    if (dataNodes.length) steps.push(`数据：${dataNodes.slice(0, 3).map((d) => d.label).join('、')}`)
    return steps
  }, [nodes.length])


  const onInterpret = async () => {
    setBusy(true)
    try {
      await actions.interpret({ view: 'overview' })
    } finally {
      setBusy(false)
    }
  }

  if (!snapshot)
    return (
      <div className="cm-scroll">
        <Empty title={tr('emptyNoProject')} hint={tr('emptyNoProjectHint')} />
      </div>
    )

  if (!snapshot.active) {
    return (
      <div className="cm-scroll">
        <Empty
          title={tr('emptyNoProject')}
          hint={tr('emptyNoProjectHint')}
          action={
            <ProjectPicker
              tr={tr}
              onPick={actions.activate}
              activeRoot={snapshot.active?.root}
              workspace={snapshot.workspaceRoot || snapshot.sessionCwd || snapshot.suggestedRoot} lastSwitch={state.lastSwitch}
            />
          }
        />
      </div>
    )
  }

  if (!graph) {
    return (
      <div className="cm-scroll">
        <Empty title={tr('statusRunning')} hint={tr('emptyNoFactsHint')} />
      </div>
    )
  }

  if (graph.empty) {
    return (
      <div className="cm-scroll">
        <Empty
          title={tr('emptyNoFacts')}
          hint={tr('emptyNoFactsHint')}
          action={<Btn variant="primary" icon={<RefreshIcon />} onClick={actions.scan}>{tr('scanNow')}</Btn>}
        />
      </div>
    )
  }

  const counts = summary?.counts || {}
  const stack = summary?.stack || []
  const metrics = graph.metrics || {}

  return (
    <div className="cm-scroll">
      <div className="cm-cards">
        <Card
          span={8}
          title={tr('projectCard')}
          sub={snapshot.active.name}
          actions={
            <>
              <Btn icon={<RefreshIcon />} onClick={actions.scan} title={tr('refresh')}>{tr('rescan')}</Btn>
            </>
          }
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <span className="cm-logo" style={{ width: 34, height: 34, borderRadius: 10 }}>
              <CodeMindMark size={20} active />
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{summary?.name || snapshot.active.name}</div>
              <div className="cm-mono" style={{ color: 'var(--cm-text-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={snapshot.active.root}>
                {snapshot.active.root}
              </div>
            </div>
          </div>
          <div className="cm-chips">
            {stack.length > 0
              ? stack.map((s) => <Chip key={s.name}>{s.name}</Chip>)
              : <Chip>未识别技术栈</Chip>}
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 11.5, color: 'var(--cm-text-3)' }}>
            <span>扫描于 {summary?.scannedAt ? new Date(summary.scannedAt).toLocaleString() : '—'}</span>
            <span>耗时 {summary?.durationMs ? `${(summary.durationMs / 1000).toFixed(1)}s` : '—'}</span>
            <span>引擎 TS · {(summary?.engine as any)?.py || 'off'}</span>
            {(summary?.engine as any)?.truncated ? <span style={{ color: 'var(--cm-k-db)' }}>已按规模上限裁剪</span> : null}
          </div>
        </Card>

        <Card span={4} title={tr('scaleCard')} sub={`${Object.keys(counts).length} 项指标`}>
          <div className="cm-metrics">
            <div className="cm-metric"><span className="cm-metric-num">{counts.files ?? 0}</span><span className="cm-metric-label">文件</span></div>
            <div className="cm-metric"><span className="cm-metric-num">{counts.loc ?? 0}</span><span className="cm-metric-label">行数</span></div>
            <div className="cm-metric"><span className="cm-metric-num">{counts.components ?? 0}</span><span className="cm-metric-label">组件</span></div>
            <div className="cm-metric"><span className="cm-metric-num">{counts.routes ?? 0}</span><span className="cm-metric-label">路由</span></div>
            <div className="cm-metric"><span className="cm-metric-num">{counts.functions ?? 0}</span><span className="cm-metric-label">函数</span></div>
            <div className="cm-metric"><span className="cm-metric-num">{counts.requests ?? 0}</span><span className="cm-metric-label">请求点</span></div>
          </div>
        </Card>

        <Card span={7} title={tr('entryCard')} sub={tr('entryHint')}>
          {routes.length > 0 ? (
            <div className="cm-list">
              {routes.map((node) => (
                <div className="cm-list-row" key={node.id} onClick={() => actions.selectNode(node.id)}>
                  <span className="cm-legend-swatch" style={{ color: KIND_COLORS[node.kind] || 'var(--cm-text-3)', width: 6, height: 6, borderRadius: 3 }} />
                  <div className="cm-list-main">
                    <span className="cm-list-title">{node.label}</span>
                    <span className="cm-list-sub cm-mono">{node.file}{node.line ? `:${node.line}` : ''}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : <Empty title={tr('emptyView')} hint={tr('emptyViewHint')} />}
        </Card>

        <Card span={5} title={tr('hubCard')} sub={tr('hubHint')}>
          {hubs.length > 0 ? (
            <div className="cm-list">
              {hubs.map((node) => (
                <div className="cm-list-row" key={node.id} onClick={() => actions.selectNode(node.id)}>
                  <div className="cm-list-main">
                    <span className="cm-list-title">{node.label}</span>
                    <span className="cm-list-sub cm-mono">{node.file}</span>
                  </div>
                  <span className="cm-num">被引 {String((node.meta as any)?.inDegree ?? 0)}</span>
                </div>
              ))}
            </div>
          ) : <Empty title={tr('emptyView')} hint={tr('emptyViewHint')} />}
        </Card>

        <Card
          span={12}
          title={tr('orderCard')}
          sub={aiPersisted ? tr('aiSaved') : (aiText ? '本次会话生成 · 未落盘' : '')}
          actions={<Btn icon={<SparkIcon />} disabled={busy} onClick={onInterpret}>{busy ? tr('interpreting') : tr('interpret')}</Btn>}
        >
          {aiText ? (
            <Markdown text={aiText} />
          ) : reading.length > 0 ? (
            <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, lineHeight: 1.6, color: 'var(--cm-text-2)' }}>
              {reading.map((step, index) => <li key={index}>{step}</li>)}
            </ol>
          ) : <Empty title={tr('emptyView')} hint={tr('emptyViewHint')} />}
        </Card>

        <Card span={12} title={tr('mapCard')} sub={tr('mapHint')} flat>
          <div style={{ height: props.compact ? 340 : 460, border: '0.5px solid var(--cm-border)', borderRadius: 12, overflow: 'hidden', background: 'var(--cm-bg)' }}>
            <GraphCanvas
              graph={graph}
              direction={state.snapshot?.settings?.layout?.direction || 'RIGHT'}
              density={state.snapshot?.settings?.layout?.density || 'comfortable'}
              animate={state.snapshot?.settings?.layout?.animate !== false}
              colorful={state.snapshot?.settings?.layout?.colorfulEdges !== false}
              edgeWidth={state.snapshot?.settings?.layout?.edgeWidth ?? 1.35}
              mode3d={state.snapshot?.settings?.layout?.mode === '3d'}
              selectedId={state.node?.id || null}
              highlight={new Set<string>()}
              highlightKey=""
              onSelect={(node) => actions.selectNode(node?.id || null)}
              compact={props.compact}
            />
          </div>
        </Card>
      </div>
    </div>
  )
}

/* ------------------------------ 图谱页 ------------------------------ */

export function GraphPage(props: {
  state: State
  actions: Actions
  tr: (k: string) => string
  view: string
  compact?: boolean
}) {
  const { state, actions, tr, view } = props
  const graph: Graph | undefined = state.graphs[view]
  const [query, setQuery] = React.useState('')
  const [fitToken, setFitToken] = React.useState(0)
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    if (!state.snapshot?.active) return
    const phase = String(state.snapshot.status?.phase || 'idle')
    // 扫描进行中不要反复拉图：等 ready 后一次性取回
    if (!['idle', 'ready', 'error'].includes(phase)) return
    actions.loadView(view)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, state.snapshot?.active?.root, state.snapshot?.revision, state.snapshot?.status?.phase])

  const hits = React.useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term || !graph) return [] as string[]
    const set = new Set<string>()
    for (const node of graph.nodes) {
      if (
        String(node.label).toLowerCase().includes(term) ||
        String(node.id).toLowerCase().includes(term) ||
        String(node.file || '').toLowerCase().includes(term)
      ) {
        set.add(node.id)
      }
    }
    for (const edge of graph.edges) {
      if (set.has(edge.source)) set.add(edge.target)
      else if (set.has(edge.target)) set.add(edge.source)
    }
    return [...set].sort()
  }, [query, graph])

  const highlightKey = hits.join('|')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const highlight = React.useMemo(() => new Set(hits), [highlightKey])

  const term = query.trim()
  const hitCount = term ? hits.length : 0
  const mode = state.snapshot?.settings?.layout?.mode || '2d'

  if (!graph) {
    const phase = String(state.snapshot?.status?.phase || 'idle')
    const running = !['idle', 'ready', 'error'].includes(phase)
    return (
      <div className="cm-scroll">
        <Empty
          title={running ? tr('statusRunning') : tr('emptyNoFacts')}
          hint={running ? String(state.snapshot?.status?.message || tr('emptyNoFactsHint')) : tr('emptyNoFactsHint')}
          action={running ? undefined : <Btn variant="primary" icon={<RefreshIcon />} onClick={actions.scan}>{tr('scanNow')}</Btn>}
        />
      </div>
    )
  }
  if (graph.empty) {
    return (
      <div className="cm-scroll">
        <Empty
          title={tr('emptyNoFacts')}
          hint={tr('emptyNoFactsHint')}
          action={<Btn variant="primary" icon={<RefreshIcon />} onClick={actions.scan}>{tr('scanNow')}</Btn>}
        />
      </div>
    )
  }
  if ((graph.nodes || []).length === 0) {
    return (
      <div className="cm-scroll">
        <Empty title={tr('emptyView')} hint={tr('emptyViewHint')} />
      </div>
    )
  }

  const aiText = state.aiText[`view:${view}`] || graph.viewSummary || ''
  const onInterpret = async () => {
    setBusy(true)
    try {
      await actions.interpret({ view })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="cm-graph">
      <div className="cm-graph-toolbar">
        <span className="cm-graph-sub" title={graph.subtitle}>
          {graph.subtitle || ''}
          {' · '}
          {(graph.nodes || []).length} {tr('nodesCount')} / {(graph.edges || []).length} {tr('edgesCount')}
        </span>
        <div className="cm-spacer" />
        {(graph.view === 'logic' || graph.view === 'flow') ? <KindsLegend nodes={graph.nodes} tr={tr} /> : null}
        <label className="cm-search">
          <SearchIcon />
          <input value={query} placeholder={tr('search')} onChange={(e) => setQuery(e.target.value)} />
          {term ? <span style={{ fontSize: 10.5, color: 'var(--cm-text-3)', whiteSpace: 'nowrap' }}>{hitCount > 0 ? `${hitCount} 命中` : '无匹配'}</span> : null}
        </label>
        {term ? (
          <button type="button" className="cm-btn" data-variant="ghost" onClick={() => setQuery('')}>{tr('cancel')}</button>
        ) : null}
        <IconBtn title={tr('fit')} onClick={() => setFitToken((n) => n + 1)}><FitIcon /></IconBtn>
        <Btn icon={<SparkIcon />} disabled={busy || state.snapshot?.settings?.ai?.enabled === false} onClick={onInterpret}>{busy ? tr('interpreting') : tr('interpret')}</Btn>
      </div>
      <div className="cm-canvas" data-split={mode === 'split' ? '1' : undefined}>
        <GraphCanvas
          key={`a-${fitToken}`}
          graph={graph}
          direction={state.snapshot?.settings?.layout?.direction || 'RIGHT'}
          density={state.snapshot?.settings?.layout?.density || 'comfortable'}
          animate={state.snapshot?.settings?.layout?.animate !== false}
          colorful={state.snapshot?.settings?.layout?.colorfulEdges !== false}
          edgeWidth={state.snapshot?.settings?.layout?.edgeWidth ?? 1.35}
          mode3d={mode === '3d'}
          selectedId={state.node?.id || null}
          highlight={highlight}
          highlightKey={highlightKey}
          onSelect={(node) => actions.selectNode(node?.id || null)}
          compact={props.compact}
        />
        {mode === 'split' ? (
          <>
            <div className="cm-split-divider" aria-hidden />
            <GraphCanvas
              key={`b-${fitToken}`}
              graph={graph}
              direction={state.snapshot?.settings?.layout?.direction || 'RIGHT'}
              density={state.snapshot?.settings?.layout?.density || 'comfortable'}
              animate={state.snapshot?.settings?.layout?.animate !== false}
              colorful={state.snapshot?.settings?.layout?.colorfulEdges !== false}
              edgeWidth={state.snapshot?.settings?.layout?.edgeWidth ?? 1.35}
              mode3d
              selectedId={state.node?.id || null}
              highlight={highlight}
              highlightKey={highlightKey}
              onSelect={(node) => actions.selectNode(node?.id || null)}
              compact={props.compact}
            />
          </>
        ) : null}
      </div>
      {busy ? (
        <div className="cm-ai-panel">
          <div className="cm-section-title">{tr('aiCard')}</div>
          <div className="cm-note-pending">
            <span className="cm-spinner" />
            {tr('interpreting')}（第一次会跳过不支持的模型，可能要十几秒）
          </div>
        </div>
      ) : aiText ? (
        <div className="cm-ai-panel">
          <div className="cm-section-title" style={{ display: 'flex', alignItems: 'center' }}>
            {tr('aiCard')}
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 10.5, color: 'var(--cm-text-3)', fontWeight: 400 }}>
              {graph.viewSummary ? '已保存到 overlay.json' : '本次会话生成 · 未保存'}
            </span>
          </div>
          <Markdown text={aiText} compact />
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------ 壳 ------------------------------ */

export function ViewTabs(props: {
  state: State
  tr: (k: string) => string
  onPick: (view: string) => void
  compact?: boolean
}) {
  const { state, tr } = props
  const catalog = state.snapshot?.catalog || []
  const order = state.snapshot?.views || ['overview', 'interaction', 'logic', 'flow', 'data']
  const titleOf = (id: string) => {
    const found = catalog.find((c) => c.id === id)
    const fallbackKey = `view${id.charAt(0).toUpperCase()}${id.slice(1)}`
    return found?.title || tr(fallbackKey)
  }
  return (
    <div className="cm-tabs" role="tablist">
      {order.map((id) => {
        const Icon = VIEW_ICONS[id] || VIEW_ICONS.overview
        const built = state.graphs[id]?.nodes?.length
        const count = built ?? catalog.find((c) => c.id === id)?.count
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={state.activeView === id}
            className="cm-tab"
            data-active={state.activeView === id ? '1' : '0'}
            onClick={() => props.onPick(id)}
          >
            <Icon size={14} />
            {titleOf(id)}
            {count ? <span className="cm-tab-badge">{count}</span> : null}
          </button>
        )
      })}
    </div>
  )
}

export { Segmented, IconBtn }
