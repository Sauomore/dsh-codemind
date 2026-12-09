// 节点详情抽屉：结构、代码片段、注解（写回 overlay.json）。
import * as React from 'react'
import { Btn, Chip, IconBtn } from './ui'
import { CloseIcon, CopyIcon, EditIcon, OpenIcon, SparkIcon } from './icons'
import { Markdown } from './md'
import { kindLabel, type Actions } from './pages'
import type { NodeDetail } from './bridge'

export function DetailDrawer(props: {
  detail: NodeDetail | null
  loading: boolean
  tr: (k: string) => string
  actions: Actions
  onClose: () => void
}) {
  const { detail, loading, tr, actions } = props
  const [draft, setDraft] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [fromAi, setFromAi] = React.useState(false)
  const [editing, setEditing] = React.useState(false)

  React.useEffect(() => {
    setDraft(null)
    setFromAi(false)
    setEditing(false)
  }, [detail?.id])

  if (loading) {
    return (
      <aside className="ari-detail">
        <div className="ari-detail-head">
          <div className="ari-detail-title"><span className="ari-detail-name">{tr('statusRunning')}</span></div>
          <IconBtn title={tr('close')} onClick={props.onClose}><CloseIcon /></IconBtn>
        </div>
      </aside>
    )
  }
  if (!detail) return null

  const stats = detail.stats || {}
  const stored = detail.note?.text || ''
  const noteText = typeof draft === 'string' ? draft : stored
  const dirty = draft !== null && draft !== stored

  const onSaveNote = () => {
    actions.saveNote(detail.id, noteText)
    setDraft(null)
    setFromAi(false)
    setEditing(false)
  }
  const onCancel = () => {
    setDraft(null)
    setFromAi(false)
    setEditing(false)
  }

  const onInterpret = async () => {
    setBusy(true)
    try {
      const text = await actions.interpret({ nodeId: detail.id })
      if (text) {
        setDraft(text)
        setFromAi(true)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <aside className="ari-detail">
      <div className="ari-detail-head">
        <div className="ari-detail-title">
          <span className="ari-detail-name">{detail.name}</span>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <Chip>{kindLabel(tr, detail.kind)}</Chip>
            {detail.file ? <span className="ari-mono" style={{ color: 'var(--ari-text-3)', fontSize: 11 }}>{detail.file}:{detail.line}</span> : null}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {detail.file ? <IconBtn title={tr('openFile')} onClick={() => actions.openFile(detail.file!, detail.line)}><OpenIcon /></IconBtn> : null}
          {detail.file ? <IconBtn title={tr('copyPath')} onClick={() => actions.copy(`${detail.file}${detail.line ? ':' + detail.line : ''}`)}><CopyIcon /></IconBtn> : null}
          <IconBtn title={tr('close')} onClick={props.onClose}><CloseIcon /></IconBtn>
        </div>
      </div>

      <div className="ari-detail-body">
        {Object.keys(stats).length > 0 && (
          <section>
            <div className="ari-section-title">{tr('detailOverview')}</div>
            <dl className="ari-kv">
              {stats.loc ? <><dt>行数</dt><dd>{String(stats.loc)}</dd></> : null}
              {stats.symbols !== undefined ? <><dt>符号</dt><dd>{String(stats.symbols)}</dd></> : null}
              {stats.exports !== undefined ? <><dt>{tr('detailExports')}</dt><dd>{String(stats.exports)}</dd></> : null}
              {stats.in !== undefined ? <><dt>被引用</dt><dd>{String(stats.in)}</dd></> : null}
              {stats.out !== undefined ? <><dt>依赖</dt><dd>{String(stats.out)}</dd></> : null}
              {stats.role ? <><dt>角色</dt><dd>{String(stats.role)}</dd></> : null}
            </dl>
          </section>
        )}

        <section>
          <div className="ari-section-title" style={{ display: 'flex', alignItems: 'center' }}>
            {tr('detailNote')}
            <span style={{ flex: 1 }} />
            {!editing ? (
              <Btn variant="ghost" icon={<EditIcon size={13} />} onClick={() => { setDraft(noteText); setEditing(true) }}>
                {tr('edit')}
              </Btn>
            ) : null}
            <Btn variant="ghost" icon={<SparkIcon size={13} />} disabled={busy} onClick={onInterpret}>
              {busy ? tr('interpreting') : tr('interpret')}
            </Btn>
          </div>

          {editing ? (
            <>
              <textarea
                className="ari-textarea"
                value={noteText}
                placeholder={tr('detailNoteHint')}
                onChange={(e) => setDraft(e.target.value)}
                rows={8}
                autoFocus
              />
              <div style={{ display: 'flex', gap: 6, marginTop: 6, alignItems: 'center' }}>
                <Btn variant="primary" onClick={onSaveNote}>{tr('save')}</Btn>
                <Btn variant="ghost" onClick={onCancel}>{tr('cancel')}</Btn>
                <span style={{ fontSize: 11, color: 'var(--ari-text-3)' }}>支持 Markdown</span>
              </div>
            </>
          ) : busy ? (
            <div className="ari-note-pending">
              <span className="ari-spinner" />
              {tr('interpreting')}（第一次会跳过不支持的模型，可能要十几秒）
            </div>
          ) : (
            <>
              {noteText.trim()
                ? <Markdown text={noteText} compact />
                : <div className="ari-note-empty">{tr('detailNoteHint')}</div>}
              {dirty ? (
                <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Btn variant="primary" onClick={onSaveNote}>{tr('save')}</Btn>
                  <Btn variant="ghost" onClick={onCancel}>{tr('cancel')}</Btn>
                  {fromAi ? <span style={{ fontSize: 11, color: 'var(--ari-text-3)' }}>AI 建议 · 保存后才会写入 overlay.json</span> : null}
                </div>
              ) : null}
            </>
          )}
        </section>

        {detail.symbols.length > 0 && (
          <section>
            <div className="ari-section-title">{tr('detailSymbols')} · {detail.symbols.length}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {detail.symbols.slice(0, 40).map((symbol) => (
                <Chip key={`${symbol.kind}:${symbol.name}`} title={`${symbol.kind} · ${symbol.line}`}>{symbol.name}</Chip>
              ))}
            </div>
          </section>
        )}

        {detail.imports.length > 0 && (
          <section>
            <div className="ari-section-title">{tr('detailDeps')} · {detail.imports.length}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {detail.imports.slice(0, 24).map((spec) => (
                <Chip key={spec} onClick={() => actions.copy(spec)} title={spec}>{spec}</Chip>
              ))}
            </div>
          </section>
        )}

        {detail.importers.length > 0 && (
          <section>
            <div className="ari-section-title">{tr('detailImporters')} · {detail.importers.length}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {detail.importers.slice(0, 24).map((rel) => (
                <Chip key={rel} onClick={() => actions.copy(rel)} title={rel}>{rel.split('/').pop()}</Chip>
              ))}
            </div>
          </section>
        )}

        {detail.snippet && (
          <section>
            <div className="ari-section-title">{tr('detailSnippet')}</div>
            <pre className="ari-snippet">{detail.snippet}</pre>
          </section>
        )}
      </div>
    </aside>
  )
}
