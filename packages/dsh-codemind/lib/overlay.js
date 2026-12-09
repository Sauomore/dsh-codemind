// 项目内产物：<project>/.dsh/codemind/
//   overlay.json —— AI/人工的结构改动与注解（可提交、可分享）
//   README.md    —— 给同事看的说明（首次写入时生成）
// 事实层（facts）放本机缓存，不放项目里，避免一次分析就把仓库弄脏。
import fs from 'node:fs/promises'
import path from 'node:path'
import { readJson, writeJson } from './fsx.js'

export function atlasDirOf(root, settings) {
  return path.join(root, String(settings?.atlasDir || '.dsh/codemind'))
}

export function overlayFileOf(root, settings) {
  return path.join(atlasDirOf(root, settings), 'overlay.json')
}

export function emptyOverlay() {
  return {
    $schema: 'codemind/overlay@1',
    version: 1,
    updatedAt: 0,
    views: {},
    notes: {},
    overview: {},
  }
}

export function normalizeOverlay(raw) {
  const base = emptyOverlay()
  if (!raw || typeof raw !== 'object') return base
  const out = { ...base, ...raw }
  out.version = 1
  if (!out.views || typeof out.views !== 'object') out.views = {}
  if (!out.notes || typeof out.notes !== 'object') out.notes = {}
  if (!out.overview || typeof out.overview !== 'object') out.overview = {}
  for (const [key, view] of Object.entries(out.views)) {
    if (!view || typeof view !== 'object') {
      delete out.views[key]
      continue
    }
    view.nodes = Array.isArray(view.nodes) ? view.nodes.filter((n) => n && typeof n.id === 'string').slice(0, 800) : []
    view.edges = Array.isArray(view.edges) ? view.edges.filter((e) => e && typeof e.source === 'string' && typeof e.target === 'string').slice(0, 1600) : []
    view.removeNodes = Array.isArray(view.removeNodes) ? view.removeNodes.filter((x) => typeof x === 'string').slice(0, 1600) : []
    view.removeEdges = Array.isArray(view.removeEdges) ? view.removeEdges.filter((x) => typeof x === 'string').slice(0, 1600) : []
  }
  const notes = {}
  for (const [id, note] of Object.entries(out.notes).slice(0, 1000)) {
    if (!note) continue
    if (typeof note === 'string') notes[id] = { text: note, updatedAt: Date.now() }
    else if (typeof note.text === 'string') notes[id] = { text: note.text.slice(0, 4000), updatedAt: note.updatedAt || Date.now(), source: note.source || 'ai' }
  }
  out.notes = notes
  return out
}

export async function loadOverlay(root, settings) {
  const raw = await readJson(overlayFileOf(root, settings), null)
  return normalizeOverlay(raw)
}

export async function saveOverlay(root, settings, overlay) {
  const next = normalizeOverlay({ ...overlay, updatedAt: Date.now() })
  await writeJson(overlayFileOf(root, settings), next, { pretty: true })
  await ensureAtlasReadme(root, settings).catch(() => {})
  return next
}

let readmeWritten = new Set()

export async function ensureAtlasReadme(root, settings) {
  if (readmeWritten.has(root)) return
  const dir = atlasDirOf(root, settings)
  const file = path.join(dir, 'README.md')
  try {
    await fs.access(file)
    readmeWritten.add(root)
    return
  } catch {
    /* 不存在就写 */
  }
  const text = `# codemind 结构说明

这个目录由 DeepSeek Harness 的 \`codemind\` 插件生成，用来把仓库结构变成可以阅读、可以分享的图。

- \`overlay.json\`：AI 与人工对图表的增删改、注解与总览文字。**建议提交到版本库**，
  这样同事打开同一份结构说明时看到的是同一张图。
- 原始分析结果放在本机缓存（\`~/.dsh/codemind/cache/\`），不入库；
  换机器后重新扫描一次即可得到完全相同的事实层。

覆盖规则：\`overlay.json\` 里的节点/边按 id 覆盖自动生成的同名项，不会重复。
删掉某个文件里的 \`overlay.json\` 就等于恢复纯自动结果。
`
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(file, text, 'utf8')
  readmeWritten.add(root)
}

/** 串行化 overlay 写入，避免两个工具调用互相盖掉。 */
export class OverlayWriter {
  constructor() {
    this.chain = Promise.resolve()
  }

  run(task) {
    const next = this.chain.then(task, task)
    this.chain = next.catch(() => {})
    return next
  }
}
