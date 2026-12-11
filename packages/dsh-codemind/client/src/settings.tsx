// 设置分区：在“设置”页左栏独立占一格。
import * as React from 'react'
import { Btn, Row, Segmented, SelectField, Switch, TextField, NumberField, Toast } from './ui'
import type { Settings, State } from './bridge'

export type SettingsApi = {
  save: (patch: Record<string, unknown>) => Promise<Settings | null>
  models: () => Promise<{ available: { id: string; name: string; models: { id: string; name: string }[] }[]; resolved: any }>
  probe: (provider?: string | null, model?: string | null) => Promise<{
    ok: boolean
    model?: { provider: string; model: string }
    ms?: number
    textChars?: number
    reasoningChars?: number
    textHead?: string
    counts?: Record<string, number>
    error?: string
  }>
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
  const [probing, setProbing] = React.useState(false)
  const [probe, setProbe] = React.useState<{
    ok: boolean
    model?: { provider: string; model: string }
    ms?: number
    textChars?: number
    reasoningChars?: number
    textHead?: string
    counts?: Record<string, number>
    error?: string
  } | null>(null)
  const [manualModel, setManualModel] = React.useState('')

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

  // hook 必须在任何 return 之前：这里先算好模型列表，再决定渲染什么。
  // 之前是 `if (!settings) return` 之后才调 useMemo，设置数据一到位就抛 #310。
  const providers = models?.available || []
  const selectedProvider = settings?.ai?.provider || ''
  const modelOptions = React.useMemo(() => {
    const provider = providers.find((p) => p.id === selectedProvider)
    const list = provider?.models || []
    return [{ id: '', label: '默认模型' }, ...list.map((m) => ({ id: m.id, label: m.name || m.id }))]
  }, [providers, selectedProvider])

  if (!settings) return <div className="cm-settings">…</div>

  const save = async (patch: Record<string, unknown>) => {
    if (typeof api.save !== 'function') {
      // 兜底：api 少键时给出可读提示，而不是静默失败（0.0.2 就是这样挂的）
      api.toast('设置通道未就绪，请重载窗口后重试')
      return null
    }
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

  const providerOptions = [{ id: '', label: '跟随 DSH 默认' }, ...providers.map((p) => ({ id: p.id, label: p.name || p.id }))]

  const python = state.snapshot?.status?.python

  return (
    <div className="cm-settings">
      {state.error ? <div className="cm-error" style={{ margin: 0 }}>{state.error}</div> : null}
      <div className="cm-group">
        <div className="cm-group-title">{tr('setView')}</div>
        <div className="cm-group-hint">{tr('setViewHint')}</div>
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

      <div className="cm-group">
        <div className="cm-group-title">{tr('setLayout')}</div>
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
        <Row label={tr('setColorful')} hint={tr('setColorfulHint')}>
          <Switch
            checked={settings.layout.colorfulEdges !== false}
            onChange={(value) => save({ layout: { colorfulEdges: value } })}
          />
        </Row>
        <Row label={tr('setMode')} hint={tr('setModeHint')}>
          <Segmented
            value={settings.layout.mode || '2d'}
            options={[
              { id: '2d', label: tr('setMode2d') },
              { id: '3d', label: tr('setMode3d') },
              { id: 'split', label: tr('setModeSplit') },
            ]}
            onChange={(value) => save({ layout: { mode: value } })}
          />
        </Row>
        <Row label={tr('setEdgeWidth')} hint={tr('setEdgeWidthHint')}>
          <Segmented
            value={String(settings.layout.edgeWidth ?? 1.35)}
            options={[
              { id: '1', label: tr('setThin') },
              { id: '1.35', label: tr('setNormal') },
              { id: '2', label: tr('setThick') },
            ]}
            onChange={(value) => save({ layout: { edgeWidth: Number(value) } })}
          />
        </Row>
      </div>

      <div className="cm-group">
        <div className="cm-group-title">{tr('setAuto')}</div>
        <div className="cm-group-hint">{tr('setAutoHint')}</div>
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
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5, color: 'var(--cm-text-3)' }}>
              {tr('setMaxFiles')}
              <NumberField
                value={settings.analysis.maxFiles}
                min={0}
                max={50000}
                step={200}
                onCommit={(value) => save({ analysis: { maxFiles: value } })}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5, color: 'var(--cm-text-3)' }}>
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
            className="cm-textarea"
            value={include}
            rows={3}
            spellCheck={false}
            onChange={(e) => setInclude(e.target.value)}
            onBlur={() => save({ analysis: { include: include.split('\n').map((s) => s.trim()).filter(Boolean) } })}
          />
        </Row>
        <Row label={tr('setExclude')} hint={tr('setExcludeHint')} stack>
          <textarea
            className="cm-textarea"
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

      <div className="cm-group">
        <div className="cm-group-title">{tr('setAi')}</div>
        <Row label={tr('setAi')} hint={tr('setAiHint')}>
          <Switch checked={settings.ai.enabled !== false} onChange={(value) => save({ ai: { enabled: value } })} />
        </Row>
        <Row
          label={tr('setModel')}
          hint={models?.resolved
            ? `当前生效：${models.resolved.provider} / ${models.resolved.model}`
            : tr('setModelHint')}
          stack
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <SelectField
              value={selectedProvider}
              width={170}
              options={providerOptions}
              onChange={(value) => save({ ai: { provider: value || null, model: null } })}
            />
            <SelectField
              value={settings.ai.model || ''}
              width={190}
              options={modelOptions}
              onChange={(value) => save({ ai: { model: value || null } })}
            />
            <Btn
              disabled={probing}
              onClick={async () => {
                setProbing(true)
                try {
                  const result = await api.probe(settings.ai.provider || null, settings.ai.model || null)
                  setProbe(result)
                  if (result?.ok && (result.textChars || 0) > 0) api.toast(`模型可用 · ${result.textChars} 字`)
                  else api.toast(result?.error || '这个模型没有返回正文，换一个试试')
                } catch (error: any) {
                  setProbe({ ok: false, error: String(error?.message ?? error) })
                  api.toast(String(error?.message ?? error))
                } finally {
                  setProbing(false)
                }
              }}
            >
              {probing ? tr('setTesting') : tr('setTestModel')}
            </Btn>
          </div>

          {/* provider 没有给出模型列表时，允许直接填 model id —— 有些自定义 provider 只有裸 id */}
          <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
            <TextField
              value={manualModel || (settings.ai.model || '')}
              placeholder="或直接填模型 id，例如 deepseek-flash"
              mono
              onCommit={(value) => {
                setManualModel(value)
                save({ ai: { model: value || null } })
              }}
            />
          </div>

          {probe ? (
            <div className="cm-probe" data-ok={probe.ok && (probe.textChars || 0) > 0 ? '1' : '0'}>
              {probe.ok && (probe.textChars || 0) > 0 ? (
                <>
                  <strong>可用</strong>
                  {' · '}
                  {probe.model?.provider}/{probe.model?.model}
                  {' · '}
                  {probe.textChars} 字正文
                  {probe.reasoningChars ? `（另有 ${probe.reasoningChars} 字推理）` : ''}
                  {' · '}
                  {probe.ms} ms
                  {probe.textHead ? <div className="cm-probe-head">{probe.textHead}</div> : null}
                </>
              ) : (
                <>
                  <strong>不可用</strong>
                  {' · '}
                  {probe.error || `只收到 ${JSON.stringify(probe.counts || {})}，没有正文`}
                  <div className="cm-probe-head">这类 provider 通常是工具调用专用通道，换一个再试。</div>
                </>
              )}
            </div>
          ) : null}
        </Row>
        <Row label={tr('setScope')} hint={tr('setModelHint')}>
          <Segmented
            value={settings.ai.scope}
            options={[{ id: 'view', label: tr('setScopeView') }, { id: 'module', label: tr('setScopeModule') }]}
            onChange={(value) => save({ ai: { scope: value } })}
          />
        </Row>
      </div>

      <div className="cm-group">
        <div className="cm-group-title">{tr('setStorage')}</div>
        <div className="cm-group-hint">{tr('setStorageHint')}</div>
        <Row label={tr('setAtlasDir')} stack>
          <TextField value={atlasDir} mono onCommit={(value) => save({ atlasDir: value })} />
        </Row>
        <Row label={tr('setCurrentProject')} stack>
          <div className="cm-mono" style={{ color: 'var(--cm-text-2)', wordBreak: 'break-all' }}>
            {state.snapshot?.active?.root || '—'}
          </div>
          {state.snapshot?.overlay ? (
            <div className="cm-mono" style={{ color: 'var(--cm-text-3)', fontSize: 11 }}>
              {state.snapshot.overlay.file}
            </div>
          ) : null}
        </Row>
      </div>

      <div className="cm-group">
        <div className="cm-group-title" style={{ color: 'var(--cm-k-entry)' }}>{tr('setDanger')}</div>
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
