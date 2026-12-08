// 布局：默认走 dagre 分层；总览页用固定的四行“系统分层”布局，
// 因为它要表达的是一条运转路径，而不是一张依赖网。
import dagre from '@dagrejs/dagre'
import type { Graph } from './bridge'

export const NODE_W = 208
export const NODE_H = 52
export const LAYER_W = 156
export const LAYER_H = 36

type Dim = { w: number; h: number }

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
}

export type FlowEdge = {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  type?: string
  animated?: boolean
  className?: string
  markerEnd?: unknown
  pathOptions?: Record<string, unknown>
  style?: Record<string, unknown>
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
  import: 'var(--ari-border-strong)',
  render: 'var(--ari-k-component)',
  route: 'var(--ari-k-route)',
  event: 'var(--ari-k-route)',
  call: 'var(--ari-k-function)',
  data: 'var(--ari-k-data)',
  flow: 'var(--ari-k-component)',
  serves: 'var(--ari-k-data)',
  used: 'var(--ari-k-db)',
  feeds: 'var(--ari-k-data)',
}

function toFlowEdge(
  edge: any,
  opts: { animated: boolean; highlight: Set<string> },
  long = false,
  sourceHandle = 'r',
  targetHandle = 'l',
): FlowEdge {
  const ai = !!edge.ai
  const dim = opts.highlight.size > 0 && !(opts.highlight.has(edge.source) && opts.highlight.has(edge.target))
  const color = ai ? 'var(--ari-accent)' : (EDGE_COLORS[String(edge.kind || '')] || 'var(--ari-border-strong)')
  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    sourceHandle,
    targetHandle,
    // 相邻层：正交折线最好读；跨层长边：用弧线从节点上方/下方绕过去，
    // 否则它会水平直穿中间那一排节点。
    type: long ? 'default' : 'smoothstep',
    ...(long
      ? { pathOptions: { curvature: 0.42 } }
      : { pathOptions: { borderRadius: 10, offset: 14 } }),
    animated: opts.animated && ai,
    markerEnd: { type: 'arrowclosed', width: 9, height: 9, color },
    style: { stroke: color, strokeWidth: 1.35, opacity: dim ? 0.1 : 0.72 },
    data: { label: edge.label, kind: edge.kind },
  } as FlowEdge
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
function layoutRows(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; compact: boolean }) {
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
  const gapX = opts.compact ? 18 : 26
  const gapY = opts.compact ? 96 : 118
  let y = 8
  for (const row of rows) {
    const items = byRow.get(row) || []
    const label = labels.get(row)
    if (label) {
      nodes.push(toFlowNode(label, 0, y + 8, dimOf(label), { draggable: opts.draggable }))
    }
    let x = LAYER_W + 34
    for (const item of items) {
      const dim = dimOf(item)
      nodes.push(toFlowNode(item, x, y, dim, { draggable: opts.draggable }))
      x += dim.w + gapX
    }
    y += gapY
  }
  const present = new Set(nodes.map((n) => n.id))
  const edges = graph.edges.filter((e) => present.has(e.source) && present.has(e.target)).map((e) => toFlowEdge(e, opts))
  return { nodes, edges, height: y }
}

/** 其它视图：dagre 分层。 */
function layoutDagre(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; direction: 'RIGHT' | 'DOWN'; density: 'compact' | 'comfortable' }) {
  const g = new dagre.graphlib.Graph({ multigraph: true, compound: false })
  const compact = opts.density === 'compact'
  g.setGraph({
    rankdir: opts.direction,
    nodesep: compact ? 22 : 34,
    ranksep: compact ? 60 : 96,
    edgesep: 18,
    marginx: 16,
    marginy: 16,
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
  const nodes: FlowNode[] = []
  let fallbackX = 0
  const centers = new Map<string, { x: number; y: number }>()
  for (const node of graph.nodes) {
    const dim = dims.get(node.id) || { w: NODE_W, h: NODE_H }
    const laid = g.node(node.id)
    if (laid && Number.isFinite(laid.x)) {
      centers.set(node.id, { x: laid.x, y: laid.y })
      nodes.push(toFlowNode(node, laid.x - dim.w / 2, laid.y - dim.h / 2, dim, { draggable: opts.draggable }))
    } else {
      nodes.push(toFlowNode(node, fallbackX, 0, dim, { draggable: opts.draggable }))
      fallbackX += dim.w + 24
    }
  }
  // 跨层的边（rank 相差超过一层）改用弧线，避免水平直穿中间那排节点
  const layerGap = (compact ? 60 : 96) + NODE_W
  const edges = graph.edges.map((edge) => {
    const a = centers.get(edge.source)
    const b = centers.get(edge.target)
    const long = !!a && !!b && Math.abs(b.x - a.x) > layerGap * 1.35
    const handles = pickHandles(a, b, long)
    return toFlowEdge(edge, opts, long, handles.sourceHandle, handles.targetHandle)
  })
  return { nodes, edges, height: 0 }
}

/**
 * 流程：每条链一行（车道布局）。
 * 流程本来就是“一条线走到底”，挤进同一张 dagre 会让不同链的节点交错、连线绕来绕去。
 */
function layoutLanes(graph: Graph, opts: { draggable: boolean; animated: boolean; highlight: Set<string>; compact: boolean }) {
  const lanes = new Map<string, { node: any; step: number }[]>()
  for (const node of graph.nodes) {
    const key = String(node.chain || (node.meta as any)?.chain || '主流程')
    const match = /@(\d+)$/.exec(String(node.id))
    const step = match ? Number(match[1]) : Number.MAX_SAFE_INTEGER
    if (!lanes.has(key)) lanes.set(key, [])
    lanes.get(key)!.push({ node, step })
  }
  const nodes: FlowNode[] = []
  const gapX = opts.compact ? 44 : 62
  const gapY = opts.compact ? 26 : 38
  let y = 8
  for (const [, items] of lanes) {
    items.sort((a, b) => a.step - b.step)
    let x = 0
    for (const item of items) {
      const dim = { w: NODE_W, h: NODE_H }
      nodes.push(toFlowNode(item.node, x, y, dim, { draggable: opts.draggable }))
      x += dim.w + gapX
    }
    y += NODE_H + gapY
  }
  const present = new Set(nodes.map((n) => n.id))
  const edges = graph.edges.filter((e) => present.has(e.source) && present.has(e.target)).map((e) => toFlowEdge(e, opts))
  return { nodes, edges, height: y }
}

export function computeLayout(graph: Graph, opts: {
  direction: 'RIGHT' | 'DOWN'
  density: 'compact' | 'comfortable'
  animate: boolean
  highlight?: Set<string>
  compact?: boolean
}) {
  const highlight = opts.highlight ?? new Set<string>()
  const base = {
    draggable: true,
    animated: opts.animate,
    highlight,
    compact: !!opts.compact,
  }
  if (graph.view === 'overview') {
    return layoutRows(graph, base)
  }
  if (graph.view === 'flow') {
    return layoutLanes(graph, base)
  }
  return layoutDagre(graph, { ...base, direction: opts.direction, density: opts.density })
}

/** 节点在分组里的颜色索引，供逻辑视图的图例使用。 */
export function groupColor(index: number): string {
  const hues = [346, 268, 210, 152, 38, 12, 190, 320]
  const hue = hues[index % hues.length]
  return `hsl(${hue} 62% 52%)`
}
