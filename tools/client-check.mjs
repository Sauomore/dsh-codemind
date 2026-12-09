// 客户端 bundle 的离线冒烟测试：
//   1) 用假的 window.__ModuleLoader__ 接住 factory
//   2) 用真 React / react-dom 解析 external
//   3) 用假 ctx 跑一遍 apply()，确认 5 个扩展点都注册了、且没有抛错
//   4) 用 renderToStaticMarkup 渲染空态页面，确认组件树能挂载
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const here = path.dirname(fileURLToPath(import.meta.url))
const bundle = path.join(here, '..', 'packages', 'dsh-codemind', 'client', 'client.js')

/* ------------------------- 浏览器环境的最小替身 ------------------------- */
const styleNodes = []
const listeners = new Map()

class FakeElement {
  constructor(tag) {
    this.tagName = tag
    this.attributes = {}
    this.style = {}
    this.textContent = ''
  }
  setAttribute(name, value) { this.attributes[name] = value }
  remove() { const i = styleNodes.indexOf(this); if (i >= 0) styleNodes.splice(i, 1) }
}

globalThis.window = {
  __ModuleLoader__: { load: (definition) => { globalThis.__captured = definition } },
  addEventListener() {},
  removeEventListener() {},
}
globalThis.document = {
  head: { appendChild: (element) => styleNodes.push(element) },
  createElement: (tag) => new FakeElement(tag),
  documentElement: { lang: 'zh', getAttribute: () => null },
  body: { getAttribute: () => null, setAttribute() {}, appendChild() {} },
  addEventListener: (name, fn) => listeners.set(name, fn),
  removeEventListener() {},
  querySelector: () => null,
}
globalThis.EventSource = class {
  constructor() { this.listeners = new Map() }
  addEventListener(name, fn) { this.listeners.set(name, fn) }
  close() {}
}
Object.defineProperty(globalThis, 'navigator', {
  configurable: true,
  value: { clipboard: { writeText: async () => {} }, language: 'zh-CN' },
})
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} }
globalThis.setTimeout = globalThis.setTimeout
globalThis.fetch = async () => {
  throw new TypeError('offline test: fetch is disabled')
}

/* ------------------------------- 加载 bundle ------------------------------- */
const code = fs.readFileSync(bundle, 'utf8')
if (!code.includes('__ModuleLoader__.load')) throw new Error('bundle 不是 ModuleLoader 形态')
// eslint-disable-next-line no-new-func
new Function(code)()
const captured = globalThis.__captured
if (!captured) throw new Error('bundle 没有调用 __ModuleLoader__.load')
if (captured.id !== 'dsh-codemind') throw new Error(`模块 id 不对：${captured.id}`)

const moduleExports = captured.factory((id) => {
  switch (id) {
    case 'react': return require('react')
    case 'react-dom': return require('react-dom')
    case 'react/jsx-runtime': return require('react/jsx-runtime')
    case 'react-dom/client': return require('react-dom/client')
    default: throw new Error(`未预期的 external 模块：${id}`)
  }
})

if (typeof moduleExports.apply !== 'function') throw new Error('缺少 apply 导出')
if (!Array.isArray(moduleExports.inject)) throw new Error('缺少 inject 导出')

/* ------------------------------- 假 ctx ---------------------------------- */
const registrations = []
const effects = []
const injectFaces = []
const fakeCtx = {
  logger: { info: () => {}, warn: () => {} },
  effect(fn, label) {
    effects.push(label)
    const dispose = fn()
    return dispose
  },
  locale: {
    register: (ns, dict) => {
      registrations.push(`locale:${ns}:${Object.keys(dict).join('|')}`)
      return () => {}
    },
    bind: () => (key) => key,
  },
  slots: {
    inject(key, callback) {
      registrations.push(`inject:${key}`)
      const dispose = callback()
      return typeof dispose === 'function' ? dispose : () => {}
    },
    register(options) {
      registrations.push(`register:${options.name}${options.key ? ':' + options.key : ''}${options.id ? ':' + options.id : ''}`)
      // 把 inject 面暴露出来，后面要断言“设置区需要的键都在”
      if (typeof options.inject === 'function') {
        try {
          injectFaces.push({ name: options.name, face: options.inject() })
        } catch (error) {
          throw new Error(`${options.name} 的 inject() 抛错：${error?.message ?? error}`)
        }
      }
      return () => {}
    },
  },
  layout: { selectPanel: () => {} },
  sidebarRight: { openTab: () => {}, openResource: () => undefined },
  get(name) {
    if (name === 'sidebarRightTabs') return fakeCtx.sidebarRightTabs
    if (name === 'sidebarRight') return fakeCtx.sidebarRight
    if (name === 'layout') return fakeCtx.layout
    return undefined
  },
  sidebarRightTabs: {
    register: (definition) => {
      registrations.push(`tabtype:${definition.kind}`)
      return () => {}
    },
  },
}

moduleExports.apply(fakeCtx)

const expected = [
  'inject:sidebar.panellist',
  'inject:main',
  'inject:settings.section',
  'inject:settings.section.icon',
  'inject:conversation.view',
  'inject:sidebar.right.pane.tab',
  'tabtype:codemind-structure',
]
const missing = expected.filter((item) => !registrations.includes(item))
if (missing.length) throw new Error(`缺少注册：${missing.join(', ')}`)

/* --------------------------- 渲染冒烟（静态标记） --------------------------- */
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const internals = moduleExports.__internals
if (!internals) throw new Error('缺少 __internals')

const emptyState = {
  snapshot: null,
  activeView: 'overview',
  graphs: {},
  node: null,
  nodeLoading: false,
  busy: false,
  error: null,
  toast: null,
  connected: false,
  focusNonce: 0,
  aiText: {},
}
const noopActions = {
  scan: () => {}, setView: () => {}, activate: () => {}, selectNode: () => {},
  interpret: async () => null, saveNote: () => {}, openFile: () => {}, copy: () => {}, loadView: () => {},
}

const snapshot = {
  revision: 3,
  active: { root: 'D:/demo', name: 'demo', hash: 'abc' },
  recent: [],
  status: { phase: 'ready', done: 35, total: 35, memoryFiles: 35, python: { available: true, version: '3.12' } },
  settings: {
    defaultView: 'overview',
    analysis: { maxFiles: 4000, maxFileBytes: 524288, include: [], exclude: [], python: true },
    autoAnalyze: 'onOpen',
    ai: { enabled: true, provider: null, model: null, scope: 'view' },
    layout: { direction: 'RIGHT', density: 'comfortable', animate: true },
    locale: 'zh',
    atlasDir: '.dsh/codemind',
    lastProject: null,
  },
  summary: {
    name: 'demo', root: 'D:/demo', stack: [{ name: 'React' }],
    counts: { files: 35, loc: 1175, components: 11, routes: 7, functions: 51, requests: 14 },
    scannedAt: Date.now(), durationMs: 900,
    engine: { ts: 'typescript-syntax', py: 'ast' },
    entrypoints: [{ rel: 'src/main.tsx', kind: 'entry', label: 'main.tsx' }],
  },
  catalog: [{ id: 'overview', title: '总览', count: null }, { id: 'interaction', title: '交互层', count: 7 }],
  overlay: { dir: '.dsh/codemind', file: '.dsh/codemind/overlay.json', views: 0, notes: 0, updatedAt: 0 },
  focus: null,
  views: ['overview', 'interaction', 'logic', 'flow', 'data'],
}
const filledState = { ...emptyState, snapshot, graphs: { overview: { view: 'overview', title: '总览', nodes: [], edges: [], empty: true, metrics: {} } } }

const renders = []
for (const [label, element] of [
  ['main-empty', React.createElement(internals.MainPage, { state: emptyState, actions: noopActions, hostLanguage: () => 'zh' })],
  ['main-filled', React.createElement(internals.MainPage, { state: filledState, actions: noopActions, hostLanguage: () => 'zh' })],
  ['inline', React.createElement(internals.InlinePage, { state: filledState, actions: noopActions, hostLanguage: () => 'zh', onOpenPanel: () => {} })],
  ['right', React.createElement(internals.RightPane, { state: filledState, actions: noopActions, hostLanguage: () => 'en', onOpenPanel: () => {} })],
  ['settings', React.createElement(internals.SettingsSection, { state: filledState, tr: internals.makeT('zh'), api: { save: async () => null, models: async () => ({ available: [], resolved: null }), resetCache: async () => {}, resetOverlay: async () => {}, scan: () => {}, toast: () => {} } })],
  // 槽位包装层：模拟宿主真正注入的 props（注意故意不传 hostLanguage，验证兜底）
  ['slot-main', React.createElement(internals.MainSlot, { useCodeMind: (sel) => sel(filledState), api: noopActions, t: (key) => key })],
  ['slot-inline', React.createElement(internals.InlineSlot, { useCodeMind: (sel) => sel(filledState), api: noopActions, t: (key) => key })],
  ['slot-right', React.createElement(internals.RightSlot, { useCodeMind: (sel) => sel(filledState), api: noopActions, t: (key) => key })],
  ['slot-settings', React.createElement(internals.SettingsSlot, { useCodeMind: (sel) => sel(filledState), api: { save: async () => null, models: async () => ({ available: [], resolved: null }), resetCache: async () => {}, resetOverlay: async () => {}, scan: () => {}, toast: () => {} } })],
]) {
  const html = renderToStaticMarkup(element)
  if (/渲染失败|not a function|undefined is not/.test(html)) throw new Error(`${label} 渲染进了错误态：${html.slice(0, 200)}`)
  renders.push(`${label}:${html.length}`)
  if (!html || html.length < 40) throw new Error(`${label} 渲染结果为空`)
}

/* --------------------------- markdown 渲染 --------------------------- */
const mdSample = [
  '**定位**：前端 API 层的最底层模块，`axios` 单例就在这里。',
  '',
  '**结构要点**',
  '',
  '- `API_BASE` 从 `import.meta.env` 读取',
  '- 请求拦截器注入 `Authorization: Bearer`',
  '',
  '1. 先读 3–9 行',
  '2. 再读拦截器',
  '',
  '> 注意 `orbit.token` 这个键硬编码了两处',
  '',
  '---',
  '',
  '结尾有 **粗体** 和 *斜体*，还有 [文档](https://example.com)。',
].join('\n')
const mdHtml = renderToStaticMarkup(React.createElement(internals.Markdown, { text: mdSample }))
for (const token of ['<strong>', '<ul>', '<ol>', '<li>', '<code>', '<blockquote>', '<hr', '<a ']) {
  if (!mdHtml.includes(token)) throw new Error(`markdown 输出缺少 ${token}`)
}
if (mdHtml.includes('**')) throw new Error('markdown 残留了未解析的 **')
const escaped = renderToStaticMarkup(React.createElement(internals.Markdown, { text: '<img src=x onerror=alert(1)> **hi**' }))
if (escaped.includes('<img')) throw new Error('markdown 没有转义原始 HTML')

/* --------------------- 槽位注入面的契约（防 0.0.2 那类事故） --------------------- */
// 设置区每个控件都调 api.save；0.0.2 的 api 对象里只有 saveSettings，
// 于是所有开关点了都抛 “api.save is not a function”，界面表现是「点不动」。
const settingsFace = injectFaces.find((x) => x.name === 'settings.section')?.face
if (!settingsFace) throw new Error('没抓到 settings.section 的注入面')
// 注入面必须挂在 `codemind` 下：宿主自己也注入 `api`，同名会被覆盖
if (!settingsFace.codemind) throw new Error('settings.section 的注入面没有 codemind 命名空间（会被宿主的 api 覆盖）')
const SETTINGS_API_KEYS = ['save', 'models', 'probe', 'resetCache', 'resetOverlay', 'scan', 'toast']
const missingApi = SETTINGS_API_KEYS.filter((key) => typeof settingsFace.codemind[key] !== 'function')
if (missingApi.length) throw new Error(`设置区注入面缺少方法：${missingApi.join(', ')}（点了会没反应）`)

// 主面板/右栏/会话视图都靠 api 驱动，检查关键动作是否齐全
const ACTION_KEYS = ['scan', 'setView', 'activate', 'selectNode', 'interpret', 'saveNote', 'copy', 'loadView']
for (const name of ['main', 'conversation.view', 'sidebar.right.pane.tab']) {
  const face = injectFaces.find((x) => x.name === name)?.face
  if (!face) throw new Error(`没抓到 ${name} 的注入面`)
  if (!face.codemind) throw new Error(`${name} 的注入面没有 codemind 命名空间`)
  const missing = ACTION_KEYS.filter((key) => typeof face.codemind[key] !== 'function')
  if (missing.length) throw new Error(`${name} 缺少方法：${missing.join(', ')}`)
  // useCodeMind 由宿主从 hooks 派生，所以这里校验 hooks 里的 store 是否可订阅
  const store = face.hooks?.codemind
  if (!store || typeof store.getSnapshot !== 'function' || typeof store.subscribe !== 'function') {
    throw new Error(`${name} 的 hooks.codemind 不是可订阅的 store`)
  }
}

console.log('client bundle 检查通过')
console.log('  registrations:', registrations.join(', '))
console.log('  effects:', effects.join(', '))
console.log('  renders:', renders.join(' '))
console.log(`  markdown: ${mdHtml.length} 字节，标签齐全且已转义`)
console.log(`  style 节点: ${styleNodes.length}`)
