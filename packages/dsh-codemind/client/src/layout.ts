// 布局：dagre 只负责“谁在第几列、列内怎么排”，跨线怎么走交给 route.ts 的正交布线。
// 总览用固定的四行“系统分层”，流程用一条链一行，因为它们要表达的是运转路径而不是依赖网。
import dagre from '@dagrejs/dagre'
import { routeEdges, type Side } from './route'
import type { Graph } from './bridge'

export const NODE_W = 208
export const NODE_H = 52
export const LAYER_W = 156
export const LAYER_H = 36

type Dim = { w: number; h: number }
type Pt = { x: number; y: number }

function dimOf(node: any): Dim {
  if (node?.meta?.isLayer) return { w: LAYER_W, h: LAYER_H }
  if (node?.kind === 'layer') return { w: LAYER_W, h: LAYER_H }
  return { w: NODE_W, h: NODE_H }
}

export type FlowNode = {
  id: string
  type: string
  position: { x: number; y: number }
  data: Record<string, unknown>
  width?: number
  height?: number
  draggable?: boolean
  selected?: boolean
  zIndex?: number
}

export type FlowEdge = {
  id: string
  source: string
  target: string
  type?: string
  animated?: boolean
  /** 正交布线给出的 SVG 路径（D 属性）。 */
  path?: string
  sourceHandle?: Side
  targetHandle?: Side
  className?: string
  markerEnd?: unknown
  style?: Record<string, unknown>
  zIndex?: number
  data?: Record<string, unknown>
}

function toFlowNode(node: any, x: number, y: number, dim: Dim, opts: { draggable: boolean }): FlowNode {
  return {
    id: node.id,
    type: 'ariKind',
    position: { x, y },
    width: dim.w,
    height: dim.h,
    draggable: opts.draggable,
    data: { node },
  }
}

/** 关系颜色：让人能顺着一种关系读完一条线，而不是在一堆同色曲线里找。 */
const EDGE_COLORS: Record<string, string> = {
  import: 'var(--cm-border-strong)',
  render: 'var(--cm-k-component)',
  route: 'var(--cm-k-route)',
  event: 'var(--cm-k-route)',
  call: 'var(--cm-k-function)',
  data: 'var(--cm-k-data)',
  flow: 'var(--cm-k-component)',
  serves: 'var(--cm-k-data)',
  used: 'var(--cm-k-db)',
  feeds: 'var(--cm-k-data)',
}

/**
 * 同一个视图里往往只有一种关系（逻辑图全是 import、数据流全是 data）。
 * 这时"按关系上色"等于整个视图一个颜色，用户看到的就是「彩色没生效」。
 * 所以关系种类 ≥2 时按关系上色（有语义），否则按来源节点分色（有区分度）。
 */
const EDGE_PALETTE = [
  'var(--cm-edge-1, #6aa9ff)',
  'var(--cm-edge-2, #d77ae0)',
  'var(--cm-edge-3, #58c9a3)',
  'var(--cm-edge-4, #e0a35c)',
  'var(--cm-edge-5, #8f8ef0)',
  'var(--cm-edge-6, #4fc3d9)',
  'var(--cm-edge-7, #d98a9e)',
  'var(--cm-edge-8, #a9c05c)',
]

function paletteOf(key: string): string {
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) | 0
  return EDGE_PALETTE[Math.abs(hash) % EDGE_PALETTE.length]
}

function toFlowEdge(
  edge: any,
  opts: { animated: boolean; highlight: Set<string>; colorful?: boolean; edgeWidth?: number; kindsVary?: boolean },
): FlowEdge {
  const ai = !!edge.ai
  const dim = opts.highlight.size > 0 && !(opts.highlight.has(edge.source) && opts.highlight.has(edge.target))
  const neutral = 'var(--cm-border-strong)'
  // 关系有多样性时按关系上色；单一关系时按来源分色，否则整张图一个颜色
  const colored = opts.kindsVary
    ? EDGE_COLORS[String(edge.kind || '')] || neutral
    : paletteOf(String(edge.source || edge.id))
  const color = ai ? 'var(--cm-accent)' : (opts.colorful === false ? neutral : colored)
  const width = Math.min(3, Math.max(0.8, opts.edgeWidth ?? 1.35))
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: 'cmOrtho',
    animated: opts.animated && ai,
    // 箭头别比线粗太多，否则喧宾夺主
    markerEnd: { type: 'arrowclosed', width: 6.5, height: 6.5, color },
    style: { stroke: color, strokeWidth: width, opacity: dim ? 0.08 : 0.85 },
    data: { label: edge.label, kind: edge.kind },
  } as FlowEdge
}

/**
 * 强制正交：任何一段斜线都拆成"先水平后竖直"两个直角段。
 * 这是最后一道保险——不管上游（扇出、绕行、桥）怎么拼，到画布上都不会出现斜线。
 */
function orthogonalize(path: string): string {
  const tokens = path.match(/[MLA][^MLA]*/g) || []
  if (tokens.length < 2) return path
  const nums = (token: string) => (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
  const fmt = (v: number) => (Math.round(v * 10) / 10).toString()
  const out: string[] = []
  let cursor: Pt | null = null
  for (const token of tokens) {
    const v = nums(token)
    if (token[0] === 'M') {
      cursor = { x: v[0], y: v[1] }
      out.push(`M${fmt(cursor.x)} ${fmt(cursor.y)}`)
      continue
    }
    if (token[0] === 'A') {
      out.push(token)
      cursor = { x: v[5] ?? cursor?.x ?? 0, y: v[6] ?? cursor?.y ?? 0 }
      continue
    }
    const next = { x: v[0], y: v[1] }
    if (cursor && Math.abs(cursor.x - next.x) > 0.6 && Math.abs(cursor.y - next.y) > 0.6) {
      // 斜线：先走到 (next.x, cursor.y)，再下去
      out.push(`L${fmt(next.x)} ${fmt(cursor.y)}`)
    }
    out.push(`L${fmt(next.x)} ${fmt(next.y)}`)
    cursor = next
  }
  return out.join('')
}

/**
 * 扇出改写：同一个节点、同一侧出去的多条线，起点完全相同。
 * 原样画出来就是若干条完全重合的线（实测占水平重叠的 60%）。
 * 这里把每条线的第一段引线按顺序铺开成平行束——就是电路图里从同一引脚出来的总线。
 *
 * 关键：只在引线末端加一个"小台阶"，路径必须保持**全直角**。
 * 之前直接平移前两个点，会把直角变成斜线，看起来就是"莫名其妙弯折"。
 */
function fanOut(path: string, index: number, count: number, gap = 9): string {
  if (count <= 1 || index < 0) return path
  const tokens = path.match(/[MLA][^MLA]*/g) || []
  if (tokens.length < 3) return path
  const nums = (token: string) => (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
  const offset = (index - (count - 1) / 2) * gap
  if (!Math.abs(offset)) return path
  const fmt = (v: number) => (Math.round(v * 10) / 10).toString()

  const start = { x: nums(tokens[0])[0], y: nums(tokens[0])[1] }
  const stub = { x: nums(tokens[1])[0], y: nums(tokens[1])[1] }
  const third = { x: nums(tokens[2])[0], y: nums(tokens[2])[1] }
  const horizontal = Math.abs(start.y - stub.y) < 0.5

  const out: string[] = [`M${fmt(start.x)} ${fmt(start.y)}`, `L${fmt(stub.x)} ${fmt(stub.y)}`]
  if (horizontal) {
    // 台阶：竖直挪 offset，再沿新的 y 继续走；第三个点同步平移，保持直角
    out.push(`L${fmt(stub.x)} ${fmt(stub.y + offset)}`)
    out.push(`L${fmt(third.x)} ${fmt(third.y + offset)}`)
  } else {
    out.push(`L${fmt(stub.x + offset)} ${fmt(stub.y)}`)
    out.push(`L${fmt(third.x + offset)} ${fmt(third.y)}`)
  }
  for (let i = 3; i < tokens.length; i++) {
    const token = tokens[i]
    if (token[0] === 'A') {
      out.push(token)
      continue
    }
    const v = nums(token)
    out.push(`${token[0]}${fmt(v[0])} ${fmt(v[1])}`)
  }
  return out.join('')
}

function routeAll(
  graph: Graph,
  opts: { animated: boolean; highlight: Set<string>; colorful?: boolean; edgeWidth?: number },
  placements: Map<string, { x: number; y: number; w: number; h: number }>,
  edges: { id: string; source: string; target: string }[],
) {
  const rects = new Map<string, { x: number; y: number; w: number; h: number }>()
  for (const [id, box] of placements) rects.set(id, { x: box.x, y: box.y, w: box.w, h: box.h })
  const usable = edges.filter((e) => rects.has(e.source) && rects.has(e.target))
  // 这个视图里的关系是否真的有多种：只有一种时按关系上色等于没上色
  const kinds = new Set(usable.map((e: any) => String(e.kind || '')))
  const kindsVary = kinds.size > 1
  const routed = routeEdges(usable, rects)

  // 同源同侧的线扇出：先按目标位置排序，再依次铺开
  const bySource = new Map<string, { id: string; target: string; path: string }[]>()
  for (const e of usable) {
    const lane = routed.get(e.id)
    if (!lane) continue
    const key = `${e.source}`
    if (!bySource.has(key)) bySource.set(key, [])
    bySource.get(key)!.push({ id: e.id, target: e.target, path: lane.path })
  }
  const fanIndex = new Map<string, { index: number; count: number }>()
  for (const [, group] of bySource) {
    if (group.length < 2) continue
    // 用路径的第一个转折点排序，保证束的展开顺序与目标方向一致
    const key = (path: string) => {
      const nums = (path.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
      return nums.length >= 4 ? (Math.abs(nums[1] - nums[3]) < 0.5 ? nums[2] : nums[3]) : 0
    }
    group.sort((a, b) => key(a.path) - key(b.path))
    // 只有"出口方向一致"的线才能并成束：混合方向扇出会把线推得到处都是
    const axisOf = (path: string) => {
      const nums = (path.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
      if (nums.length < 4) return '?'
      const horizontal = Math.abs(nums[1] - nums[3]) < 0.5
      return horizontal ? (nums[2] > nums[0] ? 'r' : 'l') : (nums[3] > nums[1] ? 'b' : 't')
    }
    const buckets = new Map<string, { id: string; target: string; path: string }[]>()
    for (const item of group) {
      const axis = axisOf(item.path)
      if (!buckets.has(axis)) buckets.set(axis, [])
      buckets.get(axis)!.push(item)
    }
    for (const [, bucket] of buckets) {
      if (bucket.length < 2) continue
      bucket.forEach((item, index) => fanIndex.set(item.id, { index, count: bucket.length }))
    }
  }

  const byId = new Map(graph.edges.map((e) => [e.id, e]))
  const layoutKey = `${graph.view}:${graph.generatedAt || 0}`
  return usable.map((e) => {
    const flow = toFlowEdge(byId.get(e.id) || e, { ...opts, kindsVary })
    const route = routed.get(e.id)
    const fan = fanIndex.get(e.id)
    let path = route?.path || ''
    if (route && fan) {
      const fanned = fanOut(route.path, fan.index, fan.count)
      // 扇出可能把线推出安全区：变差了就退回原路径
      if (fanned && hitsOf(fanned, rects, e.source, e.target) <= hitsOf(path, rects, e.source, e.target)) {
        path = fanned
      }
    }
    // 路径必须放进 data.path：自定义边组件读的是 props.data，不是 props.path
    flow.data = { ...(flow.data || {}), path: path ? orthogonalize(path) : '', layoutKey }
    return flow
  })
}

/** 路径压到别的节点的次数。 */
function hitsOf(path: string, rects: Map<string, { x: number; y: number; w: number; h: number }>, skipA: string, skipB: string): number {
  const tokens = path.match(/[MLA][^MLA]*/g) || []
  let cursor = { x: 0, y: 0 }
  let hits = 0
  for (const token of tokens) {
    const v = (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
    if (token[0] === 'M') { cursor = { x: v[0], y: v[1] }; continue }
    if (token[0] === 'A') { cursor = { x: v[5] ?? cursor.x, y: v[6] ?? cursor.y }; continue }
    const next = { x: v[0], y: v[1] }
    const x1 = Math.min(cursor.x, next.x), x2 = Math.max(cursor.x, next.x)
    const y1 = Math.min(cursor.y, next.y), y2 = Math.max(cursor.y, next.y)
    for (const [id, rect] of rects) {
      if (id === skipA || id === skipB) continue
      if (x2 > rect.x + 3 && x1 < rect.x + rect.w - 3 && y2 > rect.y + 3 && y1 < rect.y + rect.h - 3) hits++
    }
    cursor = next
  }
  return hits
}

/** 按两个节点的相对位置挑连接点：同层走上下，跨层走左右，避免直线横穿同排的盒子。 */
function pickHandles(a?: { x: number; y: number }, b?: { x: number; y: number }, long = false) {
  if (long || !a || !b) return { sourceHandle: 'r', targetHandle: 'l' }
  const dx = b.x - a.x
  const dy = b.y - a.y
  if (Math.abs(dx) >= 40) return dx >= 0
    ? { sourceHandle: 'r', targetHandle: 'l' }
    : { sourceHandle: 'l', targetHandle: 'r' }
  if (Math.abs(dy) >= 24) return dy >= 0
    ? { sourceHandle: 'b', targetHandle: 't' }
    : { sourceHandle: 't', targetHandle: 'b' }
  return { sourceHandle: 'r', targetHandle: 'l' }
}


/** 总览：四行分层。 */
function layoutRows(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; compact: boolean; colorful?: boolean; edgeWidth?: number }) {
  const rows = ['entry', 'ui', 'logic', 'data']
  const byRow = new Map<string, any[]>()
  const labels = new Map<string, any>()
  for (const node of graph.nodes) {
    if (node.meta?.isLayer || node.kind === 'layer') {
      labels.set(String(node.meta?.row || ''), node)
      continue
    }
    const row = String(node.meta?.row || 'logic')
    if (!byRow.has(row)) byRow.set(row, [])
    byRow.get(row)!.push(node)
  }
  const nodes: FlowNode[] = []
  const placements = new Map<string, { x: number; y: number; w: number; h: number }>()
  const gapX = opts.compact ? 18 : 26
  const gapY = opts.compact ? 96 : 118
  let y = 8
  for (const row of rows) {
    const items = byRow.get(row) || []
    const label = labels.get(row)
    if (label) {
      const dim = dimOf(label)
      nodes.push(toFlowNode(label, 0, y + 8, dim, { draggable: opts.draggable }))
      placements.set(label.id, { x: 0, y: y + 8, w: dim.w, h: dim.h })
    }
    let x = LAYER_W + 34
    for (const item of items) {
      const dim = dimOf(item)
      nodes.push(toFlowNode(item, x, y, dim, { draggable: opts.draggable }))
      placements.set(item.id, { x, y, w: dim.w, h: dim.h })
      x += dim.w + gapX
    }
    y += gapY
  }
  const present = new Set(nodes.map((n) => n.id))
  const edges = routeAll(graph, opts, placements, graph.edges.filter((e) => present.has(e.source) && present.has(e.target)))
  return { nodes, edges, height: y }
}

/**
 * 其它视图：dagre 定列，然后“按列自由摆”。
 * 只要求“没有入边的节点先出现在左侧”（源头左置），出口节点可以落在上方、下方或右侧——
 * 强行全部左对齐会把出口挤成一长条，线就只好绕来绕去互相压住。
 */
function layoutDagre(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; direction: 'RIGHT' | 'DOWN'; density: 'compact' | 'comfortable'; colorful?: boolean; edgeWidth?: number }) {
  const g = new dagre.graphlib.Graph({ multigraph: true, compound: false })
  const compact = opts.density === 'compact'
  const horizontal = opts.direction === 'RIGHT'
  const ranksep = compact ? 74 : 112
  const nodesep = compact ? 26 : 40
  g.setGraph({
    rankdir: opts.direction,
    nodesep,
    ranksep,
    edgesep: 20,
    marginx: 24,
    marginy: 24,
    // tight-tree 比 network-simplex 少造“看起来像回绕”的长边；greedy 先打断环
    ranker: 'tight-tree',
    acyclicer: 'greedy',
    align: 'UL',
  } as any)
  g.setDefaultEdgeLabel(() => ({}))
  const dims = new Map<string, Dim>()
  for (const node of graph.nodes) {
    const dim = dimOf(node)
    dims.set(node.id, dim)
    g.setNode(node.id, { width: dim.w, height: dim.h })
  }
  for (const edge of graph.edges) {
    if (!dims.has(edge.source) || !dims.has(edge.target)) continue
    try {
      g.setEdge(edge.source, edge.target, {}, edge.id)
    } catch {
      /* 重复边忽略 */
    }
  }
  try {
    dagre.layout(g)
  } catch {
    /* 布局失败时退化为网格 */
  }

  // 先按 dagre 的“列”把节点分组；列 = 沿主轴的层级
  const columns = new Map<number, { node: any; dim: Dim; center: number }[]>()
  const fallback: any[] = []
  for (const node of graph.nodes) {
    const laid = g.node(node.id)
    const dim = dims.get(node.id) || { w: NODE_W, h: NODE_H }
    if (!laid || !Number.isFinite(laid.x)) {
      fallback.push({ node, dim })
      continue
    }
    const axis = horizontal ? laid.x : laid.y
    const col = Math.round(axis / 10)
    if (!columns.has(col)) columns.set(col, [])
    columns.get(col)!.push({ node, dim, center: horizontal ? laid.y : laid.x })
  }

  const placements = new Map<string, { x: number; y: number; w: number; h: number }>()
  const nodes: FlowNode[] = []
  const sortedCols = [...columns.keys()].sort((a, b) => a - b)
  const colGap = horizontal ? ranksep : nodesep
  const itemGap = horizontal ? nodesep : ranksep

  // 第一遍：求每列的尺寸与主轴上位置
  const sizes = sortedCols.map((col) => {
    const items = columns.get(col)!.sort((m, n) => m.center - n.center)
    const extent = items.reduce((sum, item) => sum + (horizontal ? item.dim.h : item.dim.w), 0) + itemGap * (items.length - 1)
    const depth = Math.max(...items.map((item) => (horizontal ? item.dim.w : item.dim.h)))
    return { col, items, extent, depth }
  })
  const maxExtent = Math.max(0, ...sizes.map((s) => s.extent))
  let along = 0
  for (const size of sizes) {
    // 每列在自己的轴上居中；出口列不再拉长，缩短的只是一点空白
    const offset = (maxExtent - size.extent) / 2
    let cross = offset
    for (const item of size.items) {
      const w = horizontal ? size.depth : item.dim.w
      const h = horizontal ? item.dim.h : size.depth
      const x = horizontal ? along : cross
      const y = horizontal ? cross : along
      const px = horizontal ? along : cross + (w - item.dim.w) / 2
      const py = horizontal ? cross + (h - item.dim.h) / 2 : along
      placements.set(item.node.id, { x: px, y: py, w: item.dim.w, h: item.dim.h })
      nodes.push(toFlowNode(item.node, px, py, item.dim, { draggable: opts.draggable }))
      cross += (horizontal ? item.dim.h : item.dim.w) + itemGap
    }
    along += size.depth + colGap
  }

  // dagre 没给出位置的节点（极少见）沿主轴尾部排开
  let tail = along
  for (const item of fallback) {
    placements.set(item.node.id, { x: horizontal ? tail : 0, y: horizontal ? 0 : tail, w: item.dim.w, h: item.dim.h })
    nodes.push(toFlowNode(item.node, horizontal ? tail : 0, horizontal ? 0 : tail, item.dim, { draggable: opts.draggable }))
    tail += (horizontal ? item.dim.w : item.dim.h) + itemGap
  }

  const edges = routeAll(graph, opts, placements, graph.edges)
  return { nodes, edges, height: 0 }
}

/**
 * 流程：每条链一行（车道布局）。
 * 流程本来就是“一条线走到底”，挤进同一张 dagre 会让不同链的节点交错、连线绕来绕去。
 */
function layoutLanes(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; compact: boolean; colorful?: boolean; edgeWidth?: number }) {
  const lanes = new Map<string, { node: any; step: number }[]>()
  for (const node of graph.nodes) {
    const key = String(node.chain || (node.meta as any)?.chain || '主流程')
    const match = /@(\d+)$/.exec(String(node.id))
    const step = match ? Number(match[1]) : Number.MAX_SAFE_INTEGER
    if (!lanes.has(key)) lanes.set(key, [])
    lanes.get(key)!.push({ node, step })
  }
  const nodes: FlowNode[] = []
  const placements = new Map<string, { x: number; y: number; w: number; h: number }>()
  const gapX = opts.compact ? 44 : 62
  const gapY = opts.compact ? 26 : 38
  let y = 8
  for (const [, items] of lanes) {
    items.sort((a, b) => a.step - b.step)
    let x = 0
    for (const item of items) {
      const dim = { w: NODE_W, h: NODE_H }
      nodes.push(toFlowNode(item.node, x, y, dim, { draggable: opts.draggable }))
      placements.set(item.node.id, { x, y, w: dim.w, h: dim.h })
      x += dim.w + gapX
    }
    y += NODE_H + gapY
  }
  const edges = routeAll(graph, opts, placements, graph.edges)
  return { nodes, edges, height: y }
}

/**
 * 3D 投影：按"列"给每个节点一个深度，越靠左越远，
 * 然后沿 45° 方向做等轴测位移 —— 越远的节点往左上缩（并压暗），近的更大更亮。
 * 投影之后重新布线，所以线仍然贴着节点，不会漂。
 */
function project3d(nodes: FlowNode[]) {
  const columns = [...new Set(nodes.map((n) => Math.round(n.position.x / 140)))].sort((a, b) => a - b)
  const depthOf = new Map(columns.map((value, index) => [value, columns.length - 1 - index]))
  const maxDepth = Math.max(1, columns.length - 1)
  for (const node of nodes) {
    const depth = depthOf.get(Math.round(node.position.x / 140)) ?? 0
    // 越远：越靠左上、稍微放大（近大远小）
    node.position = {
      x: node.position.x - depth * 26,
      y: node.position.y - depth * 17,
    }
    const t = depth / maxDepth
    node.data = { ...node.data, depth, scale: 1 + t * 0.06, far: t }
    node.zIndex = -depth
  }
  return nodes
}

function placementsOf(nodes: FlowNode[]) {
  const placements = new Map<string, { x: number; y: number; w: number; h: number }>()
  for (const node of nodes) {
    placements.set(node.id, {
      x: node.position.x,
      y: node.position.y,
      w: (node.width as number) || NODE_W,
      h: (node.height as number) || NODE_H,
    })
  }
  return placements
}

export function computeLayout(graph: Graph, opts: {
  direction: 'RIGHT' | 'DOWN'
  density: 'compact' | 'comfortable'
  animate: boolean
  highlight?: Set<string>
  compact?: boolean
  colorful?: boolean
  edgeWidth?: number
  mode3d?: boolean
}) {
  const highlight = opts.highlight ?? new Set<string>()
  const base = {
    draggable: true,
    animated: opts.animate,
    highlight,
    compact: !!opts.compact,
    colorful: opts.colorful !== false,
    edgeWidth: opts.edgeWidth ?? 1.35,
  }
  const build = () => {
    if (graph.view === 'overview') return layoutRows(graph, base)
    if (graph.view === 'flow') return layoutLanes(graph, base)
    return layoutDagre(graph, { ...base, direction: opts.direction, density: opts.density })
  }
  const result = build()
  if (!opts.mode3d) return result

  // 先投影，再按投影后的坐标重新布线（否则线还停在 2D 位置，会从节点上"漂开"）
  const nodes = project3d(result.nodes)
  const placements = placementsOf(nodes)
  const alive = new Set(nodes.map((n) => n.id))
  const usable = graph.edges.filter((e) => alive.has(e.source) && alive.has(e.target))
  return { nodes, edges: routeAll(graph, base, placements, usable), height: result.height }
}

/** 节点在分组里的颜色索引，供逻辑视图的图例使用。 */
export function groupColor(index: number): string {
  const hues = [346, 268, 210, 152, 38, 12, 190, 320]
  const hue = hues[index % hues.length]
  return `hsl(${hue} 62% 52%)`
}
