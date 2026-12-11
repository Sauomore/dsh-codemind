// 三个 agent 工具：读结构、改结构、把页面打开到某个位置。
// 用 registry-ready 的普通对象注册（不依赖 @deepseek-ai/dsh-tools 的内部 helper）。
import path from 'node:path'
import { buildView } from './graphs.js'
import { VIEW_IDS } from './defaults.js'

const TEXT_OUTPUT = {
  schema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      text: { type: 'string' },
      ok: { type: 'boolean' },
    },
    required: ['text'],
  },
  render: (_args, value) => [{ type: 'text', text: String(value?.text ?? '') }],
}

function projectFrom(app, exec, explicit) {
  if (typeof explicit === 'string' && explicit.trim()) return explicit.trim()
  const candidates = [
    exec?.cwd,
    exec?.agent?.cwd,
    exec?.agent?.session?.cwd,
    exec?.agent?.session?.header?.cwd,
    exec?.agent?.session?.workspace?.root,
    exec?.agent?.session?.workingDirectory,
    exec?.agent?.workspace?.root,
    exec?.workspace?.root,
  ]
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) {
      // 自动识别当前对话所在的工作区：记到 app 上，供围栏与“自动打开”使用
      app.rememberSession?.(c.trim())
      return c.trim()
    }
  }
  return app.activeRoot || app.settings.get().lastProject || ''
}

async function ensureProject(app, exec, explicit) {
  const root = projectFrom(app, exec, explicit)
  if (!root) throw new Error('无法确定项目路径：请传 project 参数（绝对路径）')
  const norm = await app.validateRoot(root)
  if (app.activeRoot !== norm) {
    await app.activate(norm)
  }
  return app.active()
}

function summarizeGraph(graph, limit = 40) {
  const nodes = (graph.nodes || []).slice(0, limit)
  const lines = nodes.map((n) => `  ${n.id}  ${n.kind.padEnd(9)} ${n.label}${n.file ? `  (${n.file}${n.line ? ':' + n.line : ''})` : ''}`)
  const edges = (graph.edges || []).slice(0, limit).map((e) => `  ${e.source} -> ${e.target}${e.label ? ` [${e.label}]` : ''}`)
  return [
    `${graph.title}（${graph.view}）：${(graph.nodes || []).length} 节点 / ${(graph.edges || []).length} 边`,
    graph.metrics ? `指标：${JSON.stringify(graph.metrics)}` : '',
    '节点：',
    ...lines,
    (graph.edges || []).length ? '连线：' : '',
    ...edges,
  ].filter(Boolean).join('\n')
}

function digestOverview(snapshot) {
  const s = snapshot?.summary
  if (!s) return '还没有分析结果。先调用 codemind_read { op: "scan" }。'
  const c = s.counts || {}
  return [
    `项目：${s.name}（${s.root}）`,
    `技术栈：${(s.stack || []).map((x) => x.name).join('、') || '未识别'}`,
    `规模：${c.files || 0} 文件 / ${c.loc || 0} 行 / ${c.modules || 0} 模块 / ${c.components || 0} 组件 / ${c.routes || 0} 路由`,
    `引擎：TS=${s.engine?.ts || 'unknown'}，Python=${s.engine?.py || 'off'}${s.engine?.pyVersion ? ` (${s.engine.pyVersion})` : ''}`,
    s.entrypoints?.length ? `入口：${s.entrypoints.map((e) => e.rel).join('、')}` : '',
  ].filter(Boolean).join('\n')
}

export function registerTools(ctx, app, log = () => {}) {
  const disposers = []

  disposers.push(ctx.tools.register({
    name: 'codemind_read',
    description:
      'Read the structure of the project the user is working on (codemind plugin). ' +
      'ops: status (current analysis state), overview (one-screen project summary), ' +
      'scan (run a fresh static analysis; slow but authoritative), graph (nodes and edges of one view: ' +
      'overview/interaction/logic/flow/data), node (detail of one node id), find (search node labels). ' +
      'Use ids from graph/node results when calling codemind_edit or codemind_open.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        op: { type: 'string', enum: ['status', 'overview', 'scan', 'graph', 'node', 'find'], description: 'Which read operation to perform.' },
        view: { type: 'string', enum: VIEW_IDS, description: 'View id for op=graph (default: the user default view).' },
        id: { type: 'string', description: 'Node id for op=node, exactly as returned by graph.' },
        query: { type: 'string', description: 'Substring to search for op=find (case-insensitive).' },
        limit: { type: 'integer', description: 'Max rows to return (default 40, max 200).' },
        project: { type: 'string', description: 'Absolute project root; omit to follow the session working directory.' },
      },
      required: ['op'],
    },
    output: TEXT_OUTPUT,
    timeoutMs: 180000,
    async execute(args, exec) {
      const op = String(args.op || 'status')
      const limit = Math.min(200, Math.max(5, Number(args.limit) || 40))
      if (op === 'status') {
        const snapshot = app.snapshot()
        const p = app.active()
        return {
          ok: true,
          text: [
            `激活项目：${p?.root || '（无）'}`,
            `阶段：${snapshot.status?.phase || 'idle'} ${snapshot.status?.message || ''}`,
            summaryLine(_summaryFor(app, p)),
            `最近分析：${p?.facts?.scannedAt ? new Date(p.facts.scannedAt).toLocaleString() : '从未'}`,
            `产物：${snapshot.overlay?.file || '（无）'}`,
          ].join('\n'),
        }
      }
      if (op === 'scan') {
        const p = await ensureProject(app, exec, args.project)
        const result = await app.scan({ force: true })
        if (result?.alreadyRunning) return { ok: false, text: '已有扫描在进行中，请稍后再读 status。' }
        const done = app.active()
        return { ok: true, text: `扫描完成。\n${digestOverview({ summary: _summaryFor(app, done) })}` }
      }
      const p = await ensureProject(app, exec, args.project)
      if (op === 'overview') {
        const snapshot = app.snapshot()
        return { ok: true, text: digestOverview(snapshot) }
      }
      if (op === 'graph') {
        const viewId = VIEW_IDS.includes(args.view) ? args.view : app.settings.get().defaultView
        let graph = await app.view(viewId)
        if (graph?.empty) {
          await app.scan({ force: true })
          graph = await app.view(viewId)
        }
        return { ok: true, text: summarizeGraph(graph, limit) }
      }
      if (op === 'node') {
        if (!args.id) throw new Error('op=node 需要 id')
        const detail = await app.nodeDetail(String(args.id))
        return {
          ok: true,
          text: [
            `${detail.name}（${detail.kind}）`,
            detail.file ? `${detail.file}:${detail.line}` : '',
            detail.stats ? `规模：${JSON.stringify(detail.stats)}` : '',
            detail.symbols?.length ? `符号：${detail.symbols.map((s) => s.name).join('、')}` : '',
            detail.imports?.length ? `依赖：${detail.imports.join('、')}` : '',
            detail.importers?.length ? `被引用：${detail.importers.join('、')}` : '',
            detail.note?.text ? `已有注解：${detail.note.text}` : '',
            detail.snippet ? `\n${detail.snippet}` : '',
          ].filter(Boolean).join('\n'),
        }
      }
      if (op === 'find') {
        const query = String(args.query || '').toLowerCase()
        if (!query) throw new Error('op=find 需要 query')
        const hits = []
        for (const viewId of VIEW_IDS) {
          if (hits.length >= limit) break
          const graph = await app.view(viewId)
          for (const node of graph.nodes || []) {
            if (hits.length >= limit) break
            if (String(node.label).toLowerCase().includes(query) || String(node.id).toLowerCase().includes(query)) {
              hits.push(`${viewId}\t${node.id}\t${node.kind}\t${node.label}`)
            }
          }
        }
        return { ok: true, text: hits.length ? hits.join('\n') : `没有找到包含 “${args.query}” 的节点。` }
      }
      throw new Error(`未知 op：${op}`)
    },
  }))

  disposers.push(ctx.tools.register({
    name: 'codemind_edit',
    description:
      'Edit the codemind graphs for this project: add, relabel, annotate or remove nodes and edges, ' +
      'and write the overview text. Changes go to <project>/.dsh/codemind/overlay.json and survive rescans; ' +
      'they are merged on top of the automatically derived graph. Prefer editing over regenerating: ' +
      'give nodes stable ids such as "ai:login-flow" so later calls update the same cell. ' +
      'After editing, call codemind_open so the user sees the result.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        ops: {
          type: 'array',
          description: 'Ordered list of operations. All applied in one write (one revision).',
          items: {
            type: 'object',
            additionalProperties: true,
            properties: {
              type: { type: 'string', enum: ['add_node', 'update_node', 'remove_node', 'add_edge', 'remove_edge', 'note', 'overview', 'default_view'] },
              view: { type: 'string', enum: VIEW_IDS },
              id: { type: 'string', description: 'Node or edge id (prefix ai: for new items).' },
              label: { type: 'string' },
              kind: { type: 'string', description: 'Node kind: route/component/function/data/api/db/env/handler/module/entry/step/note.' },
              sub: { type: 'string', description: 'Small secondary line under the label.' },
              file: { type: 'string', description: 'Repo-relative file path for click-through.' },
              line: { type: 'integer' },
              source: { type: 'string', description: 'Edge source node id.' },
              target: { type: 'string', description: 'Edge target node id.' },
              text: { type: 'string', description: 'Note body or overview text.' },
            },
            required: ['type'],
          },
        },
        project: { type: 'string', description: 'Absolute project root; omit to follow the session working directory.' },
      },
      required: ['ops'],
    },
    output: TEXT_OUTPUT,
    timeoutMs: 60000,
    async execute(args, exec) {
      const ops = Array.isArray(args.ops) ? args.ops.slice(0, 200) : []
      if (ops.length === 0) throw new Error('ops 不能为空')
      await ensureProject(app, exec, args.project)
      const applied = []
      const skipped = []
      let pendingDefaultView = null
      await app.mutateOverlay((overlay) => {
        for (const op of ops) {
          const type = String(op?.type || '')
          const view = VIEW_IDS.includes(op?.view) ? op.view : app.settings.get().defaultView
          const bucket = (overlay.views[view] ||= { nodes: [], edges: [], removeNodes: [], removeEdges: [] })
          if (type === 'add_node' || type === 'update_node') {
            if (!op.id) {
              skipped.push(`${type}: 缺 id`)
              continue
            }
            const node = { id: String(op.id) }
            const idx = bucket.nodes.findIndex((n) => n.id === node.id)
            if (op.label) node.label = String(op.label).slice(0, 160)
            // 只在“新节点且没给 label”时用 id 兜底；已有节点不能因为补个注解就把标题冲掉
            else if (type === 'add_node' && idx < 0) node.label = String(op.id).replace(/^ai:/, '').slice(0, 160)
            if (op.kind) node.kind = String(op.kind)
            if (op.sub) node.sub = String(op.sub).slice(0, 160)
            if (op.file) node.file = String(op.file)
            if (op.line) node.line = Number(op.line) || 1
            if (idx >= 0) bucket.nodes[idx] = { ...bucket.nodes[idx], ...node }
            else bucket.nodes.push(node)
            // text = 这条节点的注解正文（和 note 操作同一个存储：overlay.notes[id]）
            if (typeof op.text === 'string' && op.text.trim()) {
              overlay.notes[node.id] = { text: op.text.slice(0, 4000), updatedAt: Date.now(), source: 'ai' }
            }
            applied.push(`${type} ${view} ${node.id}`)
            continue
          }
          if (type === 'remove_node') {
            if (!op.id) {
              skipped.push('remove_node: 缺 id')
              continue
            }
            if (!bucket.removeNodes.includes(op.id)) bucket.removeNodes.push(String(op.id))
            applied.push(`remove_node ${view} ${op.id}`)
            continue
          }
          if (type === 'add_edge') {
            if (!op.source || !op.target) {
              skipped.push('add_edge: 缺 source/target')
              continue
            }
            const edge = { id: op.id ? String(op.id) : `ai:e:${op.source}->${op.target}`, source: String(op.source), target: String(op.target) }
            if (op.label) edge.label = String(op.label).slice(0, 80)
            if (op.kind) edge.kind = String(op.kind)
            const idx = bucket.edges.findIndex((e) => e.id === edge.id)
            if (idx >= 0) bucket.edges[idx] = { ...bucket.edges[idx], ...edge }
            else bucket.edges.push(edge)
            applied.push(`add_edge ${view} ${edge.id}`)
            continue
          }
          if (type === 'remove_edge') {
            if (!op.id) {
              skipped.push('remove_edge: 缺 id')
              continue
            }
            if (!bucket.removeEdges.includes(op.id)) bucket.removeEdges.push(String(op.id))
            applied.push(`remove_edge ${view} ${op.id}`)
            continue
          }
          if (type === 'note') {
            if (!op.id) {
              skipped.push('note: 缺 id')
              continue
            }
            overlay.notes[String(op.id)] = { text: String(op.text || '').slice(0, 4000), updatedAt: Date.now(), source: 'ai' }
            applied.push(`note ${op.id}`)
            continue
          }
          if (type === 'overview') {
            overlay.overview.summary = String(op.text || '').slice(0, 4000)
            applied.push('overview')
            continue
          }
          if (type === 'default_view') {
            if (!op.view) {
              skipped.push('default_view: 缺 view')
              continue
            }
            pendingDefaultView = op.view
            applied.push(`default_view ${op.view}`)
            continue
          }
          skipped.push(`未知 op：${type}`)
        }
        return true
      }, 'tool-edit')
      if (pendingDefaultView) {
        await app.settings.patch({ defaultView: pendingDefaultView }).catch(() => {})
        app.revision++
        app.emit({ type: 'state', reason: 'default-view' })
      }
      return {
        ok: true,
        text: [
          `已写入 ${app.snapshot().overlay?.file || 'overlay.json'}`,
          applied.length ? `应用：\n${applied.map((x) => '  - ' + x).join('\n')}` : '',
          skipped.length ? `跳过：\n${skipped.map((x) => '  - ' + x).join('\n')}` : '',
        ].filter(Boolean).join('\n'),
      }
    },
  }))

  disposers.push(ctx.tools.register({
    name: 'codemind_open',
    description:
      'Open the codemind page in the user interface and focus a view or a node, so the user can see ' +
      'the structure being discussed. Optionally pass id to highlight that node.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        view: { type: 'string', enum: VIEW_IDS, description: 'View to show.' },
        id: { type: 'string', description: 'Optional node id to highlight and scroll to.' },
        project: { type: 'string', description: 'Absolute project root; omit to follow the session working directory.' },
      },
      required: [],
    },
    output: TEXT_OUTPUT,
    timeoutMs: 20000,
    async execute(args, exec) {
      const p = await ensureProject(app, exec, args.project)
      const focus = app.setFocus({ view: VIEW_IDS.includes(args.view) ? args.view : null, nodeId: args.id ? String(args.id) : null, open: true })
      return { ok: true, text: `已请求打开 codemind（${p.root}），视图=${focus.view || '当前'}，节点=${focus.nodeId || '无'}` }
    },
  }))

  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.()
      } catch {
        /* ignore */
      }
    }
  }
}

function _summaryFor(app, p) {
  if (!p?.facts) return null
  return {
    name: p.facts.name,
    root: p.facts.root,
    stack: p.facts.stack,
    counts: p.facts.counts,
    scannedAt: p.facts.scannedAt,
    durationMs: p.facts.durationMs,
    engine: p.facts.engine,
    entrypoints: p.facts.entrypoints,
  }
}

function summaryLine(summary) {
  if (!summary) return '规模：（尚未分析）'
  const c = summary.counts || {}
  const stack = (summary.stack || []).map((s) => s.name).join('、') || '未识别'
  return `规模：${c.files || 0} 文件 / ${c.modules || 0} 模块 / ${c.components || 0} 组件 / ${c.routes || 0} 路由｜技术栈：${stack}`
}

export { buildView, path }
