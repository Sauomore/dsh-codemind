// React Flow 画布：自定义节点 + 布局 + 搜索/选中高亮。
// 性能要点：布局只在「图内容变化」时重算；SSE 进度更新不会重建节点数组。
import * as React from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  applyNodeChanges,
  useReactFlow,
} from '@xyflow/react'
import { KIND_COLORS } from './icons'
import { computeLayout, type FlowNode, type FlowEdge } from './layout'
import { routeEdges } from './route'
import { edgeTypes } from './ortho-edge'
import type { Graph } from './bridge'

const KindNode = React.memo(function KindNode(props: any) {
  const { data, selected } = props
  const node = data.node || {}
  const isLayer = !!(node.meta && node.meta.isLayer) || node.kind === 'layer'
  const color = KIND_COLORS[node.kind] || 'var(--ari-k-function)'
  // 3D：越远的节点越小、越暗，并投出更长的影子
  const scale = typeof data.scale === 'number' ? data.scale : 1
  const far = typeof data.far === 'number' ? data.far : 0
  return (
    <div
      className="ari-node"
      data-selected={selected ? '1' : '0'}
      data-dim={data.dim ? '1' : undefined}
      data-focus={data.focus ? '1' : undefined}
      data-layer={isLayer ? '1' : undefined}
      data-far={far > 0.05 ? String(Math.round(far * 100)) : undefined}
      style={{
        ['--ari-kind' as any]: color,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: 'left center',
        filter: far > 0.05 ? `brightness(${1 - far * 0.28})` : undefined,
      }}
      title={node.sub ? `${node.label}\n${node.sub}` : node.label}
    >
      <span className="ari-node-bar" />
      <div className="ari-node-body">
        <div className="ari-node-top">
          <span className="ari-node-label">{node.label}</span>
          {node.ai ? <span className="ari-node-ai">AI</span> : null}
        </div>
        {node.sub ? <span className="ari-node-sub">{node.sub}</span> : null}
      </div>
      {/*
        这四个 Handle 是必需的：React Flow 在 EdgeWrapper 里会取
        getEdgePosition(sourceNode, targetNode, sourceHandle, targetHandle)，
        找不到 handle 就把 sourceX 置为 null，然后 `return null` 整条边不渲染——
        而且不会报错，表现就是“线全没了”。
        我们自己的 path 覆盖了连线形状，所以它们只要存在、不可见、不可拖。
      */}
      <Handle id="l" type="target" position={Position.Left} className="ari-handle" style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="r" type="source" position={Position.Right} className="ari-handle" style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="t" type="target" position={Position.Top} className="ari-handle" style={HANDLE_STYLE} isConnectable={false} />
      <Handle id="b" type="source" position={Position.Bottom} className="ari-handle" style={HANDLE_STYLE} isConnectable={false} />
    </div>
  )
})

const nodeTypes = { ariKind: KindNode }
const defaultEdgeOptions = { type: 'ariOrtho' }

/** 隐藏锚点：必须保留真实尺寸，否则 React Flow 算不出边端点。 */
const HANDLE_STYLE: React.CSSProperties = {
  width: 1,
  height: 1,
  minWidth: 1,
  minHeight: 1,
  opacity: 0,
  border: 'none',
  background: 'transparent',
  pointerEvents: 'none',
}

/** 选中节点 + 一跳邻居：读大图时用它把无关部分压暗。 */
function neighborIds(nodes: FlowNode[], edges: FlowEdge[], id: string): Set<string> {
  const out = new Set<string>([id])
  for (const edge of edges) {
    if (edge.source === id) out.add(edge.target)
    else if (edge.target === id) out.add(edge.source)
  }
  return out
}

function Inner(props: {
  graph: Graph
  direction: 'RIGHT' | 'DOWN'
  density: 'compact' | 'comfortable'
  animate: boolean
  colorful: boolean
  edgeWidth: number
  mode3d: boolean
  selectedId: string | null
  highlight: Set<string>
  highlightKey: string
  onSelect: (node: any) => void
  compact?: boolean
}) {
  const { graph, direction, density, animate, colorful, edgeWidth, mode3d, selectedId, highlight, highlightKey, onSelect } = props
  const { fitView } = useReactFlow()
  const [nodes, setNodes] = React.useState<FlowNode[]>([])
  const [edges, setEdges] = React.useState<FlowEdge[]>([])

  // 只有“换了内容/换了布局参数”才重新布局；generatedAt 由 Host 在重建视图时刷新
  const layoutKey = `${graph.view}:${graph.generatedAt || 0}:${graph.nodes.length}:${graph.edges.length}:${direction}:${density}:${colorful}:${edgeWidth}:${mode3d}`

  React.useEffect(() => {
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now()
    const result = computeLayout(graph, { direction, density, animate, colorful, edgeWidth, mode3d, highlight: new Set<string>() })
    setNodes(result.nodes)
    setEdges(result.edges)
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt
    // 把布局耗时回报给 Host，排查“卡”时不用靠猜
    try {
      fetch('/ariadne/rpc', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          cmd: 'client-error',
          stage: 'perf:layout',
          error: `${graph.view} nodes=${result.nodes.length} edges=${result.edges.length} layout=${elapsed.toFixed(1)}ms`,
        }),
      }).catch(() => {})
    } catch {
      /* ignore */
    }
    const timer = setTimeout(() => {
      try {
        // 关键：依赖图常见的宽高比是 10:1 以上，fitView 若一路缩到 0.15，
        // 文字会小到没法读。这里给一个最小缩放，宁可让用户平移，也不要把图缩成一条线。
        fitView({ padding: 0.12, duration: animate ? 240 : 0, minZoom: 0.45, maxZoom: 1.05 })
      } catch {
        /* 容器还没量到尺寸 */
      }
    }, 50)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutKey])

  React.useEffect(() => {
    // 每轮新图都要清空“已画路径”登记表，否则桥会按上一版的线来算
    ;(globalThis as any).__ariEdgePaths = new Map<string, string>()
  }, [layoutKey])

  // 焦点：选中节点 → 一跳邻居（上游 + 下游）常亮，其余渐隐；
  // 搜索命中时同理。没有选中也没有搜索时全部正常显示。
  const focus = React.useMemo(() => {
    if (highlightKey) {
      return highlight.size ? { ids: highlight, key: `h:${highlightKey}` } : null
    }
    if (!selectedId) return null
    return { ids: neighborIds(nodes, edges, selectedId), key: `s:${selectedId}` }
  }, [selectedId, highlightKey, highlight, nodes, edges])

  // 装饰层只依赖 [布局结果, 焦点]；SSE 进度更新不会让它重算。
  // 关键：没有视觉变化的节点直接返回原对象，这样 memo 过的节点组件不会被拖拽帧带着重渲染。
  const decorated = React.useMemo(() => {
    return nodes.map((n) => {
      const inFocus = focus ? focus.ids.has(n.id) : true
      const dim = focus ? !inFocus : false
      const selected = n.id === selectedId
      const prevDim = !!(n.data as any)?.dim
      const prevFocus = !!(n.data as any)?.focus
      if (prevDim === dim && prevFocus === inFocus && Boolean(n.selected) === selected) return n
      return { ...n, selected, data: { ...n.data, dim, focus: inFocus } }
    })
  }, [nodes, selectedId, focus])

  // 边的虚化：直接改 zIndex + 透明度，让渐隐的线退到后面去，常亮的线浮在上面
  const decoratedEdges = React.useMemo(() => {
    if (!focus) {
      if (!edges.some((e) => (e as any).zIndex !== undefined)) return edges
      return edges.map((e) => {
        const next = { ...e }
        delete (next as any).zIndex
        return next
      })
    }
    return edges.map((e) => {
      const lit = focus.ids.has(e.source) && focus.ids.has(e.target)
      return {
        ...e,
        zIndex: lit ? 2 : 0,
        style: lit
          ? { ...(e.style || {}), opacity: 1, strokeWidth: 1.8 }
          : { ...(e.style || {}), opacity: 0.07 },
      }
    })
  }, [edges, focus])

  // 拖动节点时，与它相连的线必须跟着重算。
  // 我们的边是"预先算好的静态路径"，React Flow 挪节点不会动它，所以这里手动重路由
  // 被拖动节点的邻居边（只算这几条，不是全图重排，所以拖起来不卡）。
  const nodesRef = React.useRef<FlowNode[]>([])
  React.useEffect(() => {
    nodesRef.current = nodes
  }, [nodes])

  const followDrag = React.useCallback((nextNodes: FlowNode[], moved: string[]) => {
    if (!moved.length) return
    const movedSet = new Set(moved)
    const rects = new Map<string, { x: number; y: number; w: number; h: number }>()
    for (const n of nextNodes) {
      rects.set(n.id, {
        x: n.position.x,
        y: n.position.y,
        w: n.width || 208,
        h: n.height || 52,
      })
    }
    setEdges((prev) => {
      let changed = false
      const next = prev.map((edge) => {
        if (!movedSet.has(edge.source) && !movedSet.has(edge.target)) return edge
        const lane = routeEdges([edge], rects).get(edge.id)
        if (!lane || !lane.path) return edge
        if ((edge.data as any)?.path === lane.path) return edge
        changed = true
        return { ...edge, data: { ...(edge.data || {}), path: lane.path } }
      })
      return changed ? next : prev
    })
  }, [])

  const onNodesChange = React.useCallback(
    (changes: any) => {
      const current = nodesRef.current
      const next = applyNodeChanges(changes, current as any) as any as FlowNode[]
      nodesRef.current = next
      setNodes(next)
      const moved = changes
        .filter((c: any) => c.type === 'position' && c.position)
        .map((c: any) => c.id as string)
      if (moved.length) followDrag(next, moved)
    },
    [followDrag],
  )
  const onNodeClick = React.useCallback((_event: any, node: any) => onSelect((node.data as any)?.node), [onSelect])
  const onPaneClick = React.useCallback(() => onSelect(null), [onSelect])

  return (
    <ReactFlow
      className={mode3d ? 'ari-flow-3d' : undefined}
      nodes={decorated as any}
      edges={decoratedEdges as any}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      onNodesChange={onNodesChange}
      onNodeClick={onNodeClick}
      onPaneClick={onPaneClick}
      nodesDraggable
      nodesConnectable={false}
      elementsSelectable
      onlyRenderVisibleElements
      fitView
      fitViewOptions={{ padding: 0.12, minZoom: 0.45, maxZoom: 1.05 }}
      minZoom={0.1}
      maxZoom={1.8}
      proOptions={{ hideAttribution: true }}
      defaultEdgeOptions={defaultEdgeOptions as any}
    >
      <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="var(--ari-border)" />
      <Controls showInteractive={false} position="bottom-right" />
      <MiniMap
        pannable
        zoomable
        position="bottom-left"
        maskColor="color-mix(in srgb, var(--ari-bg) 72%, transparent)"
        style={{ width: 132, height: 88 }}
        nodeColor={(n: any) => {
          const node = n?.data?.node || {}
          return KIND_COLORS[node.kind] || 'var(--ari-text-3)'
        }}
      />
    </ReactFlow>
  )
}

const MemoInner = React.memo(Inner, (prev, next) => (
  prev.graph === next.graph &&
  prev.selectedId === next.selectedId &&
  prev.highlightKey === next.highlightKey &&
  prev.highlight === next.highlight &&
  prev.direction === next.direction &&
  prev.density === next.density &&
  prev.animate === next.animate &&
  // 这三项漏掉会让「2D/3D 切换」「彩色连线」「连线粗细」点了没反应：
  // memo 判定 props 没变 → 组件不重渲染 → 布局不重算
  prev.colorful === next.colorful &&
  prev.edgeWidth === next.edgeWidth &&
  prev.mode3d === next.mode3d &&
  prev.compact === next.compact
))

export function GraphCanvas(props: React.ComponentProps<typeof Inner>) {
  return (
    <ReactFlowProvider>
      <MemoInner {...props} />
    </ReactFlowProvider>
  )
}
