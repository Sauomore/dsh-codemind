// 从 facts 派生五个视图的图。
// 规则：确定性、可重复（同一份 facts 永远得到同一张图），AI 的改动放在 overlay 里叠加。
import { MAX_PAYLOAD_EDGES, MAX_PAYLOAD_NODES, VIEW_FALLBACK_TITLES } from './defaults.js'

const ROUTE_METHOD_ORDER = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS', 'WEBSOCKET']

function baseName(rel) {
  const parts = rel.split('/')
  return parts[parts.length - 1]
}

function dirOf(rel) {
  const i = rel.lastIndexOf('/')
  return i < 0 ? '' : rel.slice(0, i)
}

function topGroup(rel) {
  const parts = rel.split('/')
  if (parts.length === 1) return '(root)'
  if (parts[0] === 'src' && parts.length > 2) return 'src/' + parts[1]
  return parts[0]
}

function stripExt(name) {
  return name.replace(/\.(d\.ts|tsx?|jsx?|mjs|cjs|py)$/i, '')
}

/** 模块角色的启发式判定：入口 / 路由 / API / 组件 / 状态 / 工具 / 类型 / 数据。 */
const NON_ENTRY_DIRS = /(^|\/)(types?|typings|interfaces|utils?|helpers?|lib|constants?|hooks?|store|stores|assets?|styles?|mocks?|fixtures?|i18n|locales?)\//

export function moduleRole(rel, mod) {
  const lower = rel.toLowerCase()
  if (!NON_ENTRY_DIRS.test(lower)) {
    if (/(^|\/)(app|pages)\/.*(page|layout|route)\.(t|j)sx?$/.test(lower)) return 'entry'
    if (/(^|\/)(main|index|app|server|cli|bootstrap|entry)\.(t|j)sx?$/.test(lower) && lower.split('/').length - 1 <= 2) return 'entry'
    if (/(^|\/)(main|app|server|manage|wsgi|asgi|cli)\.py$/.test(lower)) return 'entry'
  }
  if ((mod.routes || []).length > 0) return 'route'
  if (/(^|\/)(api|routes?|controllers?|handlers?|endpoints?|views)\//.test(lower)) return 'api'
  if (/(^|\/)(components?|ui|widgets?)\//.test(lower)) return 'component'
  if (/(^|\/)(hooks?)\//.test(lower) || /^use[A-Z]/.test(stripExt(baseName(rel)))) return 'hook'
  if (/(^|\/)(store|stores|state|context|reducers?|slices?)\//.test(lower)) return 'state'
  if (/(^|\/)(types?|interfaces?|schemas?|models?)\//.test(lower)) return 'type'
  if (/(^|\/)(util|utils|helpers?|lib|shared|common)\//.test(lower)) return 'util'
  if (/(^|\/)(services?|server|backend|core|domain|usecases?)\//.test(lower)) return 'service'
  if (/(^|\/)(db|database|prisma|repositories?|dao)\//.test(lower)) return 'db'
  if (/(^|\/)tests?\//.test(lower) || /\.(test|spec)\./.test(lower)) return 'test'
  if ((mod.components || []).length > 0) return 'component'
  return 'module'
}

const ROLE_LABEL = {
  entry: '入口',
  route: '路由',
  api: '接口',
  component: '组件',
  hook: '钩子',
  state: '状态',
  service: '服务',
  db: '数据访问',
  util: '工具',
  type: '类型',
  test: '测试',
  module: '模块',
}

function nodeId(kind, rel, name) {
  return name ? `${kind}:${rel}#${name}` : `${kind}:${rel}`
}

function clip(arr, n) {
  return arr.length > n ? arr.slice(0, n) : arr
}

function makeIndex(facts) {
  const symbols = new Map() // name -> [{rel,line,kind,owner}]
  const components = new Map() // name -> [{rel,line,jsx,handlers}]
  const routes = []
  const modules = facts.modules || {}
  const bindings = facts.importBindings || {}
  for (const [rel, mod] of Object.entries(modules)) {
    if (!mod) continue
    for (const sym of mod.symbols || []) {
      if (!sym?.name) continue
      const list = symbols.get(sym.name) || []
      list.push({ rel, line: sym.line || 0, kind: sym.kind, owner: sym.owner })
      symbols.set(sym.name, list)
    }
    for (const comp of mod.components || []) {
      if (!comp?.name) continue
      const list = components.get(comp.name) || []
      list.push({ rel, line: comp.line || 0, ...comp })
      components.set(comp.name, list)
    }
    for (const r of mod.routes || []) {
      routes.push({ ...r, rel })
    }
  }
  return { symbols, components, routes, modules, bindings }
}

/**
 * 解析一次调用指向哪里：同文件 → 显式 import 的绑定 → 同目录同名。
 * 找不到就返回 null —— 宁可断链，也不要瞎连到别的模块的同名函数。
 */
function resolveCallee(index, name, fromRel, receiver) {
  const list = index.symbols.get(name)
  const sameFile = list?.find((s) => s.rel === fromRel)
  if (sameFile) return sameFile
  const bindings = index.bindings?.[fromRel] || {}
  if (receiver) {
    const head = String(receiver).split('.')[0]
    const target = bindings[head]
    if (target) {
      const hit = list?.find((s) => s.rel === target)
      if (hit) return hit
      // 目标是模块本身（Python 的 from x import service）→ 在那个模块里找同名符号
      const modSymbols = index.modules?.[target]?.symbols || []
      const sym = modSymbols.find((s) => s.name === name)
      if (sym) return { rel: target, line: sym.line || 1, kind: sym.kind }
    }
  }
  const target = bindings[name]
  if (target) {
    const hit = list?.find((s) => s.rel === target)
    if (hit) return hit
  }
  const sameDir = list?.find((s) => dirOf(s.rel) === dirOf(fromRel))
  if (sameDir) return sameDir
  return null
}

function componentUsages(facts, index) {
  const usage = new Map()
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const comp of mod?.components || []) {
      for (const child of comp.jsx || []) {
        usage.set(child, (usage.get(child) || 0) + 1)
      }
    }
  }
  return usage
}

const ROUTE_KIND_RANK = { 'next-app': 0, 'next-pages': 0, 'vue-router': 0, 'object-route': 1, 'react-router': 2, fastapi: 3, flask: 3 }

function routesOf(facts) {
  const byId = new Map()
  for (const r of facts.routes || []) {
    const methods = Array.isArray(r.methods) && r.methods.length ? r.methods : ['GET']
    for (const method of methods) {
      const path = r.path || '/'
      const id = `r:${method}:${path}`
      const route = {
        id,
        method: String(method).toUpperCase(),
        path,
        component: r.component || null,
        file: r.file || r.rel,
        line: r.line || 1,
        kind: r.kind || 'route',
      }
      const existing = byId.get(id)
      if (!existing) byId.set(id, route)
      else {
        // 同一条路由可能在多个地方声明（父级 Layout 路由 + 索引路由），合并最完整的一条
        if (!existing.component && route.component) existing.component = route.component
        if ((!existing.file || existing.line <= 1) && route.file) {
          existing.file = route.file
          existing.line = route.line
        }
      }
    }
  }
  const out = [...byId.values()]
  const rank = (route) => ROUTE_KIND_RANK[route.kind] ?? 4
  out.sort((a, b) => {
    const byRank = rank(a) - rank(b)
    if (byRank !== 0) return byRank
    if (a.path !== b.path) return a.path.localeCompare(b.path)
    return ROUTE_METHOD_ORDER.indexOf(a.method) - ROUTE_METHOD_ORDER.indexOf(b.method)
  })
  return out
}

/* ------------------------------------------------------------------ */
/* 总览：入口 / 交互 / 逻辑 / 数据 四层的“项目地图”                      */
/* ------------------------------------------------------------------ */
function buildOverview(facts, index, ctx) {
  const usage = ctx.usage
  const nodes = []
  const edges = []
  const push = (node) => {
    nodes.push(node)
    return node
  }

  const routeList = routesOf(facts).slice(0, 24)
  const pages = []
  const seenPage = new Set()
  for (const route of routeList) {
    if (route.component && !seenPage.has(route.component) && index.components.has(route.component)) {
      seenPage.add(route.component)
      pages.push(route.component)
    }
  }
  // 没有路由时用“被引用最多”的组件充当交互层
  if (pages.length === 0) {
    const ranked = [...usage.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name)
    for (const name of ranked.slice(0, 6)) pages.push(name)
  }

  const moduleScores = Object.entries(facts.modules || {})
    .map(([rel, mod]) => ({
      rel,
      score: (facts.reverseImports?.[rel]?.length || 0) * 3 + (mod?.symbols?.length || 0) + ((mod?.routes || []).length > 0 ? 6 : 0),
      role: moduleRole(rel, mod || {}),
      mod,
    }))
    .sort((a, b) => b.score - a.score)

  const core = moduleScores.filter((m) => m.role !== 'test').slice(0, 12)
  const dataNodes = collectDataNodes(facts, 10)

  const addLayerLabel = (id, label, sub, row) => {
    push({ id, label, kind: 'layer', sub, meta: { isLayer: true, row } })
  }

  addLayerLabel('layer:entry', '入口', `${routeList.length} 条路由 / ${facts.entrypoints?.length || 0} 个入口`, 'entry')
  const entryNodes = []
  for (const ep of clip(facts.entrypoints || [], 4)) {
    entryNodes.push(push({ id: `ep:${ep.rel}`, label: baseName(ep.rel), kind: 'entry', sub: ep.kind === 'page' ? '页面入口' : '启动入口', file: ep.rel, line: 1, meta: { row: 'entry' } }))
  }
  for (const route of routeList.slice(0, 6)) {
    entryNodes.push(push({ id: route.id, label: `${route.method} ${route.path}`, kind: 'route', sub: route.kind === 'next-app' ? 'Next 路由' : route.kind === 'next-pages' ? 'Pages 路由' : route.kind === 'fastapi' ? 'FastAPI' : route.kind === 'flask' ? 'Flask' : 'React Router', file: route.file, line: route.line, meta: { row: 'entry' } }))
  }
  if (entryNodes.length === 0) {
    entryNodes.push(push({ id: 'layer:entry:empty', label: '（未发现入口）', kind: 'placeholder', sub: '没有识别到路由或启动文件', meta: { row: 'entry' } }))
  }

  addLayerLabel('layer:ui', '交互层', `${pages.length} 个核心组件`, 'ui')
  const uiNodes = pages.slice(0, 6).map((name) => {
    const def = index.components.get(name)?.[0]
    return push({ id: nodeId('c', def?.rel || 'unknown', name), label: name, kind: 'component', sub: '组件', file: def?.rel, line: def?.line || 1, meta: { row: 'ui' } })
  })

  addLayerLabel('layer:logic', '逻辑层', `${moduleScores.length} 个模块`, 'logic')
  const logicNodes = core.slice(0, 8).map((m) => push({
    id: nodeId('m', m.rel),
    label: stripExt(baseName(m.rel)),
    kind: m.role === 'entry' ? 'entry' : m.role,
    sub: ROLE_LABEL[m.role] || '模块',
    file: m.rel,
    line: 1,
    meta: { row: 'logic', inDegree: facts.reverseImports?.[m.rel]?.length || 0, symbols: m.mod?.symbols?.length || 0 },
  }))

  addLayerLabel('layer:data', '数据层', `${dataNodes.length} 个数据点`, 'data')
  for (const d of dataNodes) push({ ...d, meta: { row: 'data' } })

  const connect = (from, to, kind) => {
    if (!from || !to) return
    edges.push({ id: `e:${from}->${to}`, source: from, target: to, kind })
  }

  // 入口 → 交互
  for (const route of routeList.slice(0, 6)) {
    const comp = route.component && index.components.get(route.component)?.[0]
    if (comp) connect(route.id, nodeId('c', comp.rel, route.component), 'route')
    else connect(route.id, 'layer:ui', 'route')
  }
  for (const ep of clip(facts.entrypoints || [], 4)) {
    const target = logicNodes.find((n) => n.file === ep.rel) || logicNodes[0]
    if (target) connect(`ep:${ep.rel}`, target.id, 'entry')
  }
  // 交互 → 逻辑（按组件里调用到的函数名匹配）
  for (const name of pages.slice(0, 6)) {
    const def = index.components.get(name)?.[0]
    if (!def) continue
    const mod = facts.modules?.[def.rel]
    const called = new Set()
    for (const c of mod?.calls || []) {
      if (c.owner && c.owner !== name) continue
      for (const call of c.calls || []) called.add(call.name)
    }
    let linked = 0
    for (const [rel, m] of Object.entries(facts.modules || {})) {
      if (linked >= 2) break
      const names = new Set((m.symbols || []).map((s) => s.name))
      for (const cn of called) {
        if (names.has(cn)) {
          const target = logicNodes.find((n) => n.file === rel)
          if (target) {
            connect(nodeId('c', def.rel, name), target.id, 'call')
            linked++
          }
          break
        }
      }
    }
    if (linked === 0) connect(nodeId('c', def.rel, name), 'layer:logic', 'call')
  }
  // 逻辑 → 数据
  for (const d of dataNodes) {
    const target = logicNodes.find((n) => n.file === d.file) || logicNodes[0]
    if (target) connect(target.id, d.id, 'data')
  }

  const metrics = {
    files: facts.counts?.files || 0,
    loc: facts.counts?.loc || 0,
    modules: facts.counts?.modules || 0,
    components: facts.counts?.components || 0,
    functions: facts.counts?.functions || 0,
    routes: facts.counts?.routes || 0,
    requests: facts.counts?.requests || 0,
    classes: facts.counts?.classes || 0,
  }

  return {
    view: 'overview',
    title: '总览',
    subtitle: '项目如何运转：从入口到界面，再到逻辑与数据',
    nodes,
    edges,
    metrics,
    summary: {
      name: facts.name,
      root: facts.root,
      stack: facts.stack || [],
      scannedAt: facts.scannedAt,
      durationMs: facts.durationMs,
      engine: facts.engine,
      counts: metrics,
    },
  }
}

/* ------------------------------------------------------------------ */
/* 交互层：路由 → 页面/组件 → 事件 → 处理函数                            */
/* ------------------------------------------------------------------ */
function buildInteraction(facts, index, ctx) {
  const nodes = []
  const edges = []
  const nodeSet = new Set()
  const addNode = (node) => {
    if (!node?.id || nodeSet.has(node.id)) return nodeSet.has(node.id) ? nodes.find((n) => n.id === node.id) : null
    if (nodes.length >= MAX_PAYLOAD_NODES) return null
    nodeSet.add(node.id)
    nodes.push(node)
    return node
  }
  const addEdge = (source, target, kind, label) => {
    if (!source || !target || source === target) return
    if (edges.length >= MAX_PAYLOAD_EDGES) return
    const id = `e:${kind}:${source}->${target}`
    if (edges.some((e) => e.id === id)) return
    edges.push({ id, source, target, kind, label })
  }

  const UI_ROUTE_KINDS = new Set(['react-router', 'object-route', 'next-app', 'next-pages', 'vue-router'])
  const routeList = routesOf(facts).filter((route) => UI_ROUTE_KINDS.has(String(route.kind))).slice(0, 60)
  for (const route of routeList) {
    addNode({
      id: route.id,
      label: `${route.method} ${route.path}`,
      kind: 'route',
      sub: route.path,
      file: route.file,
      line: route.line,
      meta: { method: route.method, path: route.path },
    })
  }

  // 组件节点 + 组件间渲染关系
  const componentDefs = new Map()
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const comp of mod?.components || []) {
      if (!comp?.name) continue
      const id = nodeId('c', rel, comp.name)
      componentDefs.set(comp.name, { rel, line: comp.line, id, handlers: comp.handlers || [], jsx: comp.jsx || [] })
      addNode({
        id,
        label: comp.name,
        kind: 'component',
        sub: '组件',
        file: rel,
        line: comp.line || 1,
        meta: { hooks: (comp.hooks || []).slice(0, 8) },
      })
    }
  }

  for (const [name, def] of componentDefs) {
    for (const child of def.jsx) {
      const childDef = componentDefs.get(child)
      if (childDef) addEdge(def.id, childDef.id, 'render', 'render')
    }
    for (const handler of def.handlers) {
      if (!handler?.handler || handler.handler === 'inline') {
        if (handler?.handler === 'inline') {
          const id = `h:${def.rel}#${name}#inline@${handler.line}`
          addNode({ id, label: handler.event, kind: 'event', sub: '内联事件', file: def.rel, line: handler.line })
          addEdge(def.id, id, 'event', handler.event)
        }
        continue
      }
      const target = resolveCallee(index, handler.handler, def.rel)
      const id = target ? nodeId('f', target.rel, handler.handler) : `h:${def.rel}#${handler.handler}`
      addNode({
        id,
        label: handler.handler,
        kind: target ? 'handler' : 'handler',
        sub: handler.event,
        file: target?.rel || def.rel,
        line: target?.line || handler.line,
      })
      addEdge(def.id, id, 'event', handler.event)
    }
  }

  // 路由 → 组件（含兜底：路由文件里第一个组件）
  for (const route of routeList) {
    let target = route.component ? componentDefs.get(route.component) : null
    if (!target) {
      const mod = facts.modules?.[route.file]
      const first = mod?.components?.[0]
      if (first) target = componentDefs.get(first.name)
    }
    if (target) addEdge(route.id, target.id, 'route', 'route')
  }

  // 处理函数 → 下游调用（最多两层）
  const handlerIds = nodes.filter((n) => n.kind === 'handler').slice(0, 80)
  for (const h of handlerIds) {
    const rel = h.file
    const mod = facts.modules?.[rel]
    if (!mod) continue
    const owner = String(h.id).split('#').pop()
    const callRec = (mod.calls || []).find((c) => c.owner === owner)
    if (!callRec) continue
    let linked = 0
    for (const call of callRec.calls || []) {
      if (linked >= 4) break
      const t = resolveCallee(index, call.name, rel, call.receiver)
      if (!t) continue
      const id = nodeId('f', t.rel, call.name)
      addNode({ id, label: call.name, kind: t.kind === 'component' ? 'component' : 'function', sub: ROLE_LABEL[moduleRole(t.rel, facts.modules?.[t.rel] || {})] || '函数', file: t.rel, line: t.line || 1 })
      addEdge(h.id, id, 'call', 'call')
      linked++
    }
  }

  // 没有路由时的兜底：显示所有组件（按被引用次数排序）
  if (routeList.length === 0) {
    const ranked = [...componentDefs.keys()].sort((a, b) => (ctx.usage.get(b) || 0) - (ctx.usage.get(a) || 0)).slice(0, 40)
    if (ranked.length === 0) {
      // 连组件都没有：展示入口文件与函数
      for (const ep of clip(facts.entrypoints || [], 12)) {
        addNode({ id: `ep:${ep.rel}`, label: baseName(ep.rel), kind: 'entry', sub: '入口', file: ep.rel, line: 1 })
      }
    }
  }

  return {
    view: 'interaction',
    title: '交互层',
    subtitle: '用户看到什么：路由、页面、组件树、事件与处理函数',
    nodes,
    edges,
    metrics: {
      routes: routeList.length,
      components: componentDefs.size,
      events: nodes.filter((n) => n.kind === 'event' || n.kind === 'handler').length,
    },
  }
}

/* ------------------------------------------------------------------ */
/* 代码逻辑：模块依赖图（聚合目录）                                      */
/* ------------------------------------------------------------------ */
function buildLogic(facts, index, ctx) {
  const nodes = []
  const edges = []
  const limit = facts.counts?.files > 1200 ? 380 : 520
  const scored = Object.entries(facts.modules || {})
    .map(([rel, mod]) => {
      const role = moduleRole(rel, mod || {})
      const inDeg = facts.reverseImports?.[rel]?.length || 0
      const outDeg = facts.moduleImports?.[rel]?.length || 0
      const score = inDeg * 4 + outDeg + (role === 'entry' ? 20 : 0) + (role === 'route' ? 14 : 0) + (role === 'test' ? -30 : 0)
      return { rel, mod, role, inDeg, outDeg, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  const included = new Set(scored.map((s) => s.rel))
  for (const item of scored) {
    nodes.push({
      id: nodeId('m', item.rel),
      label: stripExt(baseName(item.rel)),
      kind: item.role,
      sub: ROLE_LABEL[item.role] || '模块',
      file: item.rel,
      line: 1,
      group: topGroup(item.rel),
      meta: {
        in: item.inDeg,
        out: item.outDeg,
        loc: item.mod?.loc || 0,
        symbols: (item.mod?.symbols || []).length,
        exports: (item.mod?.exports || []).map((e) => e.name).slice(0, 12),
        dir: dirOf(item.rel),
      },
    })
  }
  for (const item of scored) {
    for (const target of facts.moduleImports?.[item.rel] || []) {
      if (!included.has(target)) continue
      const id = `e:import:${item.rel}->${target}`
      edges.push({ id, source: nodeId('m', item.rel), target: nodeId('m', target), kind: 'import' })
    }
  }

  const groups = new Map()
  for (const node of nodes) {
    const g = node.group || '(root)'
    groups.set(g, (groups.get(g) || 0) + 1)
  }

  return {
    view: 'logic',
    title: '代码逻辑',
    subtitle: '模块之间的依赖：谁引用了谁，哪里是枢纽',
    nodes,
    edges,
    groups: [...groups.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    metrics: {
      modules: nodes.length,
      totalModules: Object.keys(facts.modules || {}).length,
      edges: edges.length,
      truncated: Object.keys(facts.modules || {}).length > nodes.length,
    },
  }
}

/* ------------------------------------------------------------------ */
/* 流程：入口 → 处理 → 服务 → 数据 的时序链                              */
/* ------------------------------------------------------------------ */
function buildFlow(facts, index, ctx) {
  const nodes = []
  const edges = []
  const seen = new Set()
  const addNode = (node) => {
    if (!node?.id || seen.has(node.id)) return node?.id
    seen.add(node.id)
    if (nodes.length < MAX_PAYLOAD_NODES) nodes.push(node)
    return node.id
  }
  const addEdge = (s, t, label) => {
    if (!s || !t || s === t) return
    const id = `e:flow:${s}->${t}`
    if (edges.some((e) => e.id === id)) return
    if (edges.length < MAX_PAYLOAD_EDGES) edges.push({ id, source: s, target: t, kind: 'flow', label })
  }

  const chains = []
  const routeList = routesOf(facts).slice(0, 10)
  for (const route of routeList) {
    const steps = []
    steps.push({ id: route.id, label: `${route.method} ${route.path}`, kind: 'route', sub: '请求进入', file: route.file, line: route.line })
    let cursor = route.component ? resolveCallee(index, route.component, route.file) : null
    if (!cursor && route.component) {
      const comp = index.components.get(route.component)?.[0]
      if (comp) cursor = { rel: comp.rel, line: comp.line, kind: 'component' }
    }
    if (!cursor) {
      const mod = facts.modules?.[route.file]
      const fn = (mod?.symbols || []).find((s) => s.kind === 'function' || s.kind === 'component')
      if (fn && route.file) cursor = { rel: route.file, line: fn.line, kind: fn.kind }
    }
    let depth = 0
    while (cursor && depth < 6) {
      const mod = facts.modules?.[cursor.rel]
      const name = cursor.name || (mod?.symbols || []).find((s) => s.line === cursor.line)?.name || baseName(cursor.rel)
      const isData = (mod?.data || []).length > 0 && depth >= 2
      const stepId = `fl:${cursor.rel}#${name}@${depth}`
      steps.push({
        id: stepId,
        label: name,
        kind: isData ? 'data' : 'function',
        sub: ROLE_LABEL[moduleRole(cursor.rel, mod || {})] || '函数',
        file: cursor.rel,
        line: cursor.line || 1,
      })
      // 找下一个内部调用
      const callRec = (mod?.calls || []).find((c) => c.owner === name)
      let next = null
      for (const call of callRec?.calls || []) {
        const t = resolveCallee(index, call.name, cursor.rel, call.receiver)
        if (t && t.rel !== cursor.rel) {
          next = { ...t, name: call.name }
          break
        }
      }
      if (!next) {
        const firstData = (mod?.data || [])[0]
        if (firstData) {
          const d = dataNodeFrom(firstData, cursor.rel, 0)
          if (d) steps.push(d)
        }
        break
      }
      cursor = next
      depth++
    }
    if (steps.length >= 2) {
      chains.push({ title: `${route.method} ${route.path}`, steps })
    }
  }

  // 补：没有被路由覆盖的入口（脚本 / 服务启动）
  for (const ep of clip(facts.entrypoints || [], 6)) {
    const mod = facts.modules?.[ep.rel]
    if (!mod) continue
    if (routeList.some((r) => r.file === ep.rel)) continue
    const steps = []
    const entryFn = (mod.symbols || []).find((s) => s.kind === 'function') || (mod.symbols || [])[0]
    steps.push({ id: `fl:${ep.rel}#entry`, label: baseName(ep.rel), kind: 'entry', sub: '启动入口', file: ep.rel, line: 1 })
    if (entryFn) {
      steps.push({ id: `fl:${ep.rel}#${entryFn.name}@0`, label: entryFn.name, kind: 'function', sub: '入口函数', file: ep.rel, line: entryFn.line || 1 })
      const callRec = (mod.calls || []).find((c) => c.owner === entryFn.name)
      let added = 0
      for (const call of callRec?.calls || []) {
        const t = resolveCallee(index, call.name, ep.rel, call.receiver)
        if (!t || added >= 3) continue
        steps.push({ id: `fl:${t.rel}#${call.name}@1`, label: call.name, kind: 'function', sub: ROLE_LABEL[moduleRole(t.rel, facts.modules?.[t.rel] || {})] || '函数', file: t.rel, line: t.line || 1 })
        added++
      }
    }
    if (steps.length >= 2) chains.push({ title: ep.rel, steps })
  }

  for (const chain of chains) {
    let prev = null
    for (const step of chain.steps) {
      addNode({ ...step, chain: chain.title })
      if (prev) addEdge(prev, step.id, '→')
      prev = step.id
    }
  }

  return {
    view: 'flow',
    title: '流程',
    subtitle: '一次操作从进入到落地：路由 → 处理函数 → 服务 → 数据',
    nodes,
    edges,
    chains: chains.map((c) => ({ title: c.title, count: c.steps.length })),
    metrics: { chains: chains.length, steps: nodes.length },
  }
}

/* ------------------------------------------------------------------ */
/* 数据流：数据源 → 使用它的函数 → 依赖这些函数的界面                    */
/* ------------------------------------------------------------------ */
function dataNodeFrom(d, rel, index) {
  if (!d) return null
  const target = String(d.target || d.kind || 'data')
  const kind = d.kind === 'http' || d.kind === 'request' ? 'endpoint' : d.kind === 'db' ? 'db' : d.kind === 'env' ? 'env' : d.kind === 'storage' ? 'storage' : 'data'
  return {
    id: `d:${rel}#${target}@${d.line ?? index}`,
    label: target.length > 60 ? target.slice(0, 57) + '…' : target,
    kind,
    sub: kind === 'endpoint' ? 'HTTP 请求' : kind === 'db' ? '数据库' : kind === 'env' ? '环境变量' : kind === 'storage' ? '本地存储' : '数据',
    file: rel,
    line: d.line || 1,
  }
}

function collectDataNodes(facts, limit) {
  const out = []
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const d of mod?.data || []) {
      if (out.length >= limit) return out
      const node = dataNodeFrom(d, rel, out.length)
      if (node) out.push(node)
    }
  }
  return out
}

function buildData(facts, index, ctx) {
  const nodes = []
  const edges = []
  const seen = new Set()
  const addNode = (node) => {
    if (!node?.id) return null
    if (seen.has(node.id)) return node.id
    seen.add(node.id)
    if (nodes.length >= MAX_PAYLOAD_NODES) return null
    nodes.push(node)
    return node.id
  }
  const addEdge = (s, t, label) => {
    if (!s || !t || s === t) return
    const id = `e:data:${s}->${t}`
    if (edges.some((e) => e.id === id)) return
    if (edges.length < MAX_PAYLOAD_EDGES) edges.push({ id, source: s, target: t, kind: 'data', label })
  }

  // 1) 后端接口（有 methods 的路由）作为数据源
  const BACKEND_KINDS = new Set(['fastapi', 'flask', 'next-route', 'express', 'nest'])
  for (const route of routesOf(facts).slice(0, 60)) {
    if (!['POST', 'GET', 'PUT', 'PATCH', 'DELETE'].includes(route.method)) continue
    if (!BACKEND_KINDS.has(String(route.kind))) continue
    const id = addNode({
      id: `api:${route.method}:${route.path}`,
      label: `${route.method} ${route.path}`,
      kind: 'api',
      sub: '后端接口',
      file: route.file,
      line: route.line,
    })
    if (route.component) {
      const fn = resolveCallee(index, route.component, route.file)
      if (fn) {
        const fnId = addNode({ id: nodeId('f', fn.rel, route.component), label: route.component, kind: 'function', sub: '接口实现', file: fn.rel, line: fn.line || 1 })
        addEdge(id, fnId, 'serves')
      }
    }
  }

  // 2) 前端数据访问点
  const dataNodes = []
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const d of mod?.data || []) {
      if (dataNodes.length >= 160) break
      const node = dataNodeFrom(d, rel, dataNodes.length)
      if (!node) continue
      if (node.kind === 'api') continue
      dataNodes.push({ ...node, ownerName: null })
    }
  }
  for (const node of dataNodes) {
    addNode(node)
  }

  // 3) 使用数据点的函数 → 依赖这些函数的组件
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const rec of mod?.calls || []) {
      if (!rec?.owner) continue
      for (const call of rec.calls || []) {
        const matches = dataNodes.filter((d) => d.file === rel && (call.name === d.label || String(d.label).includes(call.name)))
        for (const m of matches.slice(0, 3)) {
          const fn = resolveCallee(index, rec.owner, rel)
          if (!fn) continue
          const fnId = addNode({ id: nodeId('f', fn.rel, rec.owner), label: rec.owner, kind: 'function', sub: ROLE_LABEL[moduleRole(fn.rel, facts.modules?.[fn.rel] || {})] || '函数', file: fn.rel, line: fn.line || 1 })
          addEdge(m.id, fnId, 'used by')
        }
      }
    }
  }

  // 4) 组件 → 它调用的数据函数
  for (const [rel, mod] of Object.entries(facts.modules || {})) {
    for (const comp of mod?.components || []) {
      const callRec = (mod.calls || []).find((c) => c.owner === comp.name)
      let linked = 0
      for (const call of callRec?.calls || []) {
        if (linked >= 3) break
        const t = resolveCallee(index, call.name, rel, call.receiver)
        if (!t) continue
        const tMod = facts.modules?.[t.rel] || {}
        if (!(tMod.data || []).length) continue
        const compId = addNode({ id: nodeId('c', rel, comp.name), label: comp.name, kind: 'component', sub: '组件', file: rel, line: comp.line || 1 })
        const fnId = addNode({ id: nodeId('f', t.rel, call.name), label: call.name, kind: 'function', sub: '数据读取', file: t.rel, line: t.line || 1 })
        addEdge(fnId, compId, 'feeds')
        linked++
      }
    }
  }

  // 5) 没有任何数据点时，给出明确说明而不是空图
  if (nodes.length === 0) {
    nodes.push({ id: 'd:empty', label: '未发现数据访问点', kind: 'placeholder', sub: '没有识别到 fetch / axios / 数据库 / 环境变量', file: '', line: 0 })
  }

  const kinds = nodes.reduce((acc, n) => {
    acc[n.kind] = (acc[n.kind] || 0) + 1
    return acc
  }, {})

  return {
    view: 'data',
    title: '数据流',
    subtitle: '数据从哪来、经过谁、最后出现在哪个界面',
    nodes,
    edges,
    metrics: { dataSources: dataNodes.length + (kinds.api || 0), users: kinds.function || 0, consumers: kinds.component || 0 },
  }
}

/* ------------------------------------------------------------------ */
/* overlay 叠加                                                         */
/* ------------------------------------------------------------------ */
export function applyOverlay(graph, overlay) {
  if (!overlay || typeof overlay !== 'object') return graph
  const target = overlay.views?.[graph.view]
  const notes = overlay.notes || {}
  const nodes = graph.nodes.slice()
  const edges = graph.edges.slice()
  const byId = new Map(nodes.map((n) => [n.id, n]))

  if (target && Array.isArray(target.removeNodes)) {
    const drop = new Set(target.removeNodes)
    for (let i = nodes.length - 1; i >= 0; i--) if (drop.has(nodes[i].id)) {
      byId.delete(nodes[i].id)
      nodes.splice(i, 1)
    }
  }
  if (target && Array.isArray(target.removeEdges)) {
    const drop = new Set(target.removeEdges)
    for (let i = edges.length - 1; i >= 0; i--) if (drop.has(edges[i].id)) edges.splice(i, 1)
  }
  if (target && Array.isArray(target.nodes)) {
    for (const raw of target.nodes) {
      if (!raw || typeof raw.id !== 'string') continue
      const prev = byId.get(raw.id)
      if (prev) Object.assign(prev, { ...raw, ai: true, base: { label: prev.label, kind: prev.kind } })
      else {
        const node = { ...raw, ai: true }
        nodes.push(node)
        byId.set(node.id, node)
      }
    }
  }
  if (target && Array.isArray(target.edges)) {
    const seen = new Set(edges.map((e) => e.id))
    for (const raw of target.edges) {
      if (!raw || typeof raw.source !== 'string' || typeof raw.target !== 'string') continue
      const id = raw.id || `e:ai:${raw.source}->${raw.target}`
      if (seen.has(id)) continue
      edges.push({ ...raw, id, ai: true })
      seen.add(id)
    }
  }
  for (const node of nodes) {
    const note = notes[node.id]
    if (note && typeof note.text === 'string') node.note = note.text
  }
  graph.nodes = nodes
  graph.edges = edges
  if (overlay.overview?.summary) graph.overviewText = overlay.overview.summary
  if (target && typeof target.summary === 'string' && target.summary.trim()) graph.viewSummary = target.summary
  return graph
}

const BUILDERS = {
  overview: buildOverview,
  interaction: buildInteraction,
  logic: buildLogic,
  flow: buildFlow,
  data: buildData,
}

export function buildView(facts, overlay, view) {
  const builder = BUILDERS[view] || BUILDERS.overview
  if (!facts) {
    return {
      view,
      title: VIEW_FALLBACK_TITLES[view] || view,
      subtitle: '还没有分析结果',
      nodes: [],
      edges: [],
      empty: true,
    }
  }
  const index = makeIndex(facts)
  const ctx = { usage: componentUsages(facts, index), index }
  const graph = builder(facts, index, ctx)
  graph.generatedAt = Date.now()
  return applyOverlay(graph, overlay)
}

export function viewCatalog(facts) {
  const counts = {}
  if (facts) {
    try {
      const index = makeIndex(facts)
      const ctx = { usage: componentUsages(facts, index), index }
      for (const [id, builder] of Object.entries(BUILDERS)) {
        const g = builder(facts, index, ctx)
        counts[id] = { nodes: g.nodes.length, edges: g.edges.length }
      }
    } catch {
      /* 图算不出来时只给空计数 */
    }
  }
  return [
    { id: 'overview', title: '总览', hint: '项目全貌与运转路径' },
    { id: 'interaction', title: '交互层', hint: '路由、组件、事件', count: counts.interaction },
    { id: 'logic', title: '代码逻辑', hint: '模块依赖与枢纽', count: counts.logic },
    { id: 'flow', title: '流程', hint: '一次操作的执行链', count: counts.flow },
    { id: 'data', title: '数据流', hint: '数据源到界面', count: counts.data },
  ]
}
