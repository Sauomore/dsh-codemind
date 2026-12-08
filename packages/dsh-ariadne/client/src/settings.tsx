// 设置分区：在“设置”页左栏独立占一格。
import * as React from 'react'
import { Btn, Row, Segmented, SelectField, Switch, TextField, NumberField, Toast } from './ui'
import type { Settings, State } from './bridge'

export type SettingsApi = {
  save: (patch: Record<string, unknown>) => Promise<Settings | null>
  models: () => Promise<{ available: { id: string; name: string; models: { id: string; name: string }[] }[]; resolved: any }>
  resetCache: () => Promise<void>
  resetOverlay: () => Promise<void>
  scan: () => void
  toast: (text: string) => void
}

const VIEW_ORDER = ['overview', 'interaction', 'logic', 'flow', 'data']

function viewLabel(tr: (k: string) => string, id: string) {
  return tr(`view${id.charAt(0).toUpperCase()}${id.slice(1)}`)
}

export function SettingsSection(props: { state: State; tr: (k: string) => string; api: SettingsApi }) {
  const { state, tr, api } = props
  const settings = state.snapshot?.settings
  const [models, setModels] = React.useState<{ available: any[]; resolved: any } | null>(null)
  const [include, setInclude] = React.useState('')
  const [exclude, setExclude] = React.useState('')
  const [atlasDir, setAtlasDir] = React.useState('')

  React.useEffect(() => {
    api.models().then(setModels).catch(() => setModels({ available: [], resolved: null }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    if (settings) {
      setInclude((settings.analysis.include || []).join('\n'))
      setExclude((settings.analysis.exclude || []).join('\n'))
      setAtlasDir(settings.atlasDir)
    }
  }, [settings?.analysis.include?.join('|'), settings?.analysis.exclude?.join('|'), settings?.atlasDir])

  if (!settings) return <div className="ari-settings">…</div>

  const save = async (patch: Record<string, unknown>) => {
    const next = await api.save(patch)
    if (next) api.toast(tr('setSaved'))
    else api.toast(String(state.error || tr('failed')))
    return next
  }

  const confirmDanger = (text: string) => {
    try {
      return typeof window !== 'undefined' && window.confirm(text)
    } catch {
      return false
    }
  }

  const providers = models?.available || []
  const providerOptions = [{ id: '', label: '跟随 DSH 默认' }, ...providers.map((p) => ({ id: p.id, label: p.name || p.id }))]
  const selectedProvider = settings.ai.provider || ''
  const modelOptions = React.useMemo(() => {
    const provider = providers.find((p) => p.id === selectedProvider)
    const list = provider?.models || []
    return [{ id: '', label: '默认模型' }, ...list.map((m) => ({ id: m.id, label: m.name || m.id }))]
  }, [providers, selectedProvider])

  const python = state.snapshot?.status?.python

  return (
    <div className="ari-settings">
      {state.error ? <div className="ari-error" style={{ margin: 0 }}>{state.error}</div> : null}
      <div className="ari-group">
        <div className="ari-group-title">{tr('setView')}</div>
        <div className="ari-group-hint">{tr('setViewHint')}</div>
        <Row label={tr('setView')}>
          <Segmented
            value={settings.defaultView}
            options={VIEW_ORDER.map((id) => ({ id, label: viewLabel(tr, id) }))}
            onChange={(value) => save({ defaultView: value })}
          />
        </Row>
        <Row label={tr('setLang')}>
          <Segmented
            value={settings.locale}
            options={[
              { id: 'auto', label: tr('setLangAuto') },
              { id: 'zh', label: '中文' },
              { id: 'en', label: 'English' },
            ]}
            onChange={(value) => save({ locale: value })}
          />
        </Row>
      </div>

      <div className="ari-group">
        <div className="ari-group-title">{tr('setLayout')}</div>
        <Row label={tr('setDirection')}>
          <Segmented
            value={settings.layout.direction}
            options={[{ id: 'RIGHT', label: tr('setDirectionRight') }, { id: 'DOWN', label: tr('setDirectionDown') }]}
            onChange={(value) => save({ layout: { direction: value } })}
          />
        </Row>
        <Row label={tr('setDensity')}>
          <Segmented
            value={settings.layout.density}
            options={[{ id: 'compact', label: tr('setDensityCompact') }, { id: 'comfortable', label: tr('setDensityComfortable') }]}
            onChange={(value) => save({ layout: { density: value } })}
          />
        </Row>
        <Row label={tr('setAnimate')} hint={tr('setAnimateHint')}>
          <Switch checked={settings.layout.animate !== false} onChange={(value) => save({ layout: { animate: value } })} />
        </Row>
      </div>

      <div className="ari-group">
        <div className="ari-group-title">{tr('setAuto')}</div>
        <div className="ari-group-hint">{tr('setAutoHint')}</div>
        <Row label={tr('setAuto')}>
          <Segmented
            value={settings.autoAnalyze}
            options={[
              { id: 'onOpen', label: tr('setAutoOnOpen') },
              { id: 'manual', label: tr('setAutoManual') },
              { id: 'watch', label: `${tr('setAutoWatch')} · 未支持` },
            ]}
            onChange={(value) => {
              if (value === 'watch') {
                api.toast('文件变更增量还没实现，先按“手动”处理')
                return
              }
              save({ autoAnalyze: value })
            }}
          />
        </Row>
        <Row label={tr('setDepth')} hint={tr('setDepthHint')} stack>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5, color: 'var(--ari-text-3)' }}>
              {tr('setMaxFiles')}
              <NumberField
                value={settings.analysis.maxFiles}
                min={0}
                max={50000}
                step={200}
                onCommit={(value) => save({ analysis: { maxFiles: value } })}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5, color: 'var(--ari-text-3)' }}>
              {tr('setMaxBytes')} (KB)
              <NumberField
                value={Math.round(settings.analysis.maxFileBytes / 1024)}
                min={8}
                max={8192}
                step={64}
                onCommit={(value) => save({ analysis: { maxFileBytes: value * 1024 } })}
              />
            </label>
          </div>
        </Row>
        <Row label={tr('setInclude')} hint={tr('setIncludeHint')} stack>
          <textarea
            className="ari-textarea"
            value={include}
            rows={3}
            spellCheck={false}
            onChange={(e) => setInclude(e.target.value)}
            onBlur={() => save({ analysis: { include: include.split('\n').map((s) => s.trim()).filter(Boolean) } })}
          />
        </Row>
        <Row label={tr('setExclude')} hint={tr('setExcludeHint')} stack>
          <textarea
            className="ari-textarea"
            value={exclude}
            rows={3}
            spellCheck={false}
            onChange={(e) => setExclude(e.target.value)}
            onBlur={() => save({ analysis: { exclude: exclude.split('\n').map((s) => s.trim()).filter(Boolean) } })}
          />
        </Row>
        <Row label={tr('setPython')} hint={python?.available ? `${tr('setPythonFound')} · ${python.version}` : tr('setPythonMissing')}>
          <Switch checked={settings.analysis.python !== false} onChange={(value) => save({ analysis: { python: value } })} />
        </Row>
      </div>

      <div className="ari-group">
        <div className="ari-group-title">{tr('setAi')}</div>
        <Row label={tr('setAi')} hint={tr('setAiHint')}>
          <Switch checked={settings.ai.enabled !== false} onChange={(value) => save({ ai: { enabled: value } })} />
        </Row>
        <Row label={tr('setModel')} hint={models?.resolved ? `当前生效：${models.resolved.provider} / ${models.resolved.model}` : tr('setModelHint')}>
          <div style={{ display: 'flex', gap: 8 }}>
            <SelectField
              value={selectedProvider}
              width={150}
              options={providerOptions}
              onChange={(value) => save({ ai: { provider: value || null, model: null } })}
            />
            <SelectField
              value={settings.ai.model || ''}
              width={170}
              options={modelOptions}
              onChange={(value) => save({ ai: { model: value || null } })}
            />
          </div>
        </Row>
        <Row label={tr('setScope')} hint={tr('setModelHint')}>
          <Segmented
            value={settings.ai.scope}
            options={[{ id: 'view', label: tr('setScopeView') }, { id: 'module', label: tr('setScopeModule') }]}
            onChange={(value) => save({ ai: { scope: value } })}
          />
        </Row>
      </div>

      <div className="ari-group">
        <div className="ari-group-title">{tr('setStorage')}</div>
        <div className="ari-group-hint">{tr('setStorageHint')}</div>
        <Row label={tr('setAtlasDir')} stack>
          <TextField value={atlasDir} mono onCommit={(value) => save({ atlasDir: value })} />
        </Row>
        <Row label={tr('setCurrentProject')} stack>
          <div className="ari-mono" style={{ color: 'var(--ari-text-2)', wordBreak: 'break-all' }}>
            {state.snapshot?.active?.root || '—'}
          </div>
          {state.snapshot?.overlay ? (
            <div className="ari-mono" style={{ color: 'var(--ari-text-3)', fontSize: 11 }}>
              {state.snapshot.overlay.file}
            </div>
          ) : null}
        </Row>
      </div>

      <div className="ari-group">
        <div className="ari-group-title" style={{ color: 'var(--ari-k-entry)' }}>{tr('setDanger')}</div>
        <Row label={tr('setClearCache')} hint={tr('setClearCacheHint')}>
          <Btn onClick={() => { if (confirmDanger(tr('setClearCacheHint'))) api.resetCache() }}>{tr('setClearCache')}</Btn>
        </Row>
        <Row label={tr('setClearOverlay')} hint={tr('setClearOverlayHint')}>
          <Btn onClick={() => { if (confirmDanger(tr('setClearOverlayHint'))) api.resetOverlay() }}>{tr('setClearOverlay')}</Btn>
        </Row>
      </div>
      <Toast text={state.toast} />
    </div>
  )
}
