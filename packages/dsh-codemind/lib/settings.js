// 全局设置：~/.dsh/codemind/settings.json
// 不用 DSH 的 settings 文档：插件的可调项自成一份，写入不受 profile 层条目约束。
import { DEFAULT_SETTINGS } from './defaults.js'
import { readJsonSync, writeJson, settingsFile, clamp } from './fsx.js'
import { VIEW_IDS } from './defaults.js'

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

export function deepMerge(base, patch) {
  if (!isPlainObject(patch)) return clone(base)
  const out = clone(base)
  for (const [k, v] of Object.entries(patch)) {
    if (isPlainObject(v) && isPlainObject(out[k])) out[k] = deepMerge(out[k], v)
    else out[k] = v
  }
  return out
}

export function clone(v) {
  if (v === null || typeof v !== 'object') return v
  return JSON.parse(JSON.stringify(v))
}

/** 归一化并夹紧设置值，保证 UI 与引擎拿到的一定可用。 */
export function sanitize(input) {
  const s = deepMerge(DEFAULT_SETTINGS, isPlainObject(input) ? input : {})
  if (!VIEW_IDS.includes(s.defaultView)) s.defaultView = DEFAULT_SETTINGS.defaultView
  if (!['onOpen', 'manual', 'watch'].includes(s.autoAnalyze)) s.autoAnalyze = 'onOpen'
  if (!['RIGHT', 'DOWN'].includes(s.layout?.direction)) s.layout.direction = 'RIGHT'
  if (!['compact', 'comfortable'].includes(s.layout?.density)) s.layout.density = 'comfortable'
  s.layout.animate = s.layout.animate !== false
  s.layout.colorfulEdges = s.layout.colorfulEdges !== false
  s.layout.edgeWidth = clamp(Number(s.layout.edgeWidth) || DEFAULT_SETTINGS.layout.edgeWidth, 0.8, 3)
  if (!['2d', '3d', 'split'].includes(s.layout.mode)) s.layout.mode = '2d'
  if (!['auto', 'zh', 'en'].includes(s.locale)) s.locale = 'auto'
  if (!['view', 'module'].includes(s.ai?.scope)) s.ai.scope = 'view'
  s.ai.enabled = s.ai.enabled !== false
  s.analysis.maxFiles = clamp(Number(s.analysis.maxFiles) || DEFAULT_SETTINGS.analysis.maxFiles, 0, 50000)
  s.analysis.maxFileBytes = clamp(Number(s.analysis.maxFileBytes) || DEFAULT_SETTINGS.analysis.maxFileBytes, 32 * 1024, 8 * 1024 * 1024)
  s.analysis.python = s.analysis.python !== false
  if (!Array.isArray(s.analysis.include)) s.analysis.include = []
  if (!Array.isArray(s.analysis.exclude)) s.analysis.exclude = []
  s.analysis.include = s.analysis.include.filter((x) => typeof x === 'string').slice(0, 64)
  s.analysis.exclude = s.analysis.exclude.filter((x) => typeof x === 'string').slice(0, 64)
  s.atlasDir = String(s.atlasDir || '.dsh/codemind').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '')
  if (!s.atlasDir) s.atlasDir = '.dsh/codemind'
  return s
}

export class SettingsStore {
  constructor(log = () => {}) {
    this.log = log
    this.file = settingsFile()
    this.state = sanitize(readJsonSync(this.file, {}))
  }

  get() {
    return clone(this.state)
  }

  /** 局部更新并落盘；返回更新后的完整设置。 */
  async patch(patch) {
    this.state = sanitize(deepMerge(this.state, patch))
    try {
      await writeJson(this.file, this.state, { pretty: true })
    } catch (error) {
      this.log(`settings write failed: ${error?.message ?? error}`)
    }
    return this.get()
  }
}
