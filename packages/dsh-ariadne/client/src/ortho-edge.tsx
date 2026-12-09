// 正交布线边：路径由 layout/route.ts 算好，这里只负责画 + 跨线桥。
//
// 为什么不用 React Flow 自带的 smoothstep：
//   1. 它只按两个节点按钮的相对位置生成固定形状，不避让、不重叠；
//   2. 它不支持“两条线交叉时打断自己”，没法画电路图那种跨线桥。
// 自己接管 path 之后，交叉点可以在渲染时统一处理：先画的线直走，后画的线在交点处鼓起一个小半圆。
import * as React from 'react'
import { BaseEdge, EdgeLabelRenderer } from '@xyflow/react'

type Point = { x: number; y: number }

type Segment = [Point, Point]

/** 从 `M…L…A…` 里拆出轴对齐线段。只支持本插件自己生成的路径（不含 C/Q）。 */
function pathSegments(path: string): Segment[] {
  const nums = path.match(/-?\d+(?:\.\d+)?/g)
  if (!nums) return []
  const tokens = path.match(/[MLA][^MLA]*/g) || []
  const segments: Segment[] = []
  let cursor: Point = { x: 0, y: 0 }
  for (const token of tokens) {
    const values = (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
    const command = token[0]
    if (command === 'M' || command === 'L') {
      const next = { x: values[0], y: values[1] }
      if (command === 'L') segments.push([cursor, next])
      cursor = next
    } else if (command === 'A') {
      // 弧线只出现在桥的位置：起点忽略，终点是 values[5], values[6]
      const next = { x: values[5] ?? cursor.x, y: values[6] ?? cursor.y }
      cursor = next
    }
  }
  return segments.filter(([a, b]) => Math.abs(a.x - b.x) < 0.5 || Math.abs(a.y - b.y) < 0.5)
}

/** 两条轴对齐线段的交点；一条水平一条竖直时才算交叉。 */
function cross(p: Segment, q: Segment, minLen: number): Point | null {
  const [a, b] = p
  const [c, d] = q
  const h1 = Math.abs(a.y - b.y) < 0.5
  const h2 = Math.abs(c.y - d.y) < 0.5
  if (h1 === h2) return null
  const [hp, vp] = h1 ? [p, q] : [q, p]
  const y = hp[0].y
  const x = vp[0].x
  const within = (v: number, u: number, w: number) => v > Math.min(u, w) + minLen && v < Math.max(u, w) - minLen
  if (!within(x, hp[0].x, hp[1].x) || !within(y, vp[0].y, vp[1].y)) return null
  return { x, y }
}

/**
 * 在水平线段上插入朝上的小拱桥。
 * 竖直线上不画桥（竖直穿过水平线时，把水平线抬起即可），这样桥永远只有一种朝向，读起来统一。
 */
function bridgeify(path: string, bridges: Point[]): string {
  if (!bridges.length) return path
  const segments = pathSegments(path)
  if (!segments.length) return path
  const radius = 5.5
  const tokens = path.match(/[MLA][^MLA]*/g) || []
  const nums = (token: string) => (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)

  // 重建：只处理 M/L，遇到水平段时切进去插桥
  let out = ''
  let cursor: Point = { x: 0, y: 0 }
  const fmt = (v: number) => (Math.round(v * 10) / 10).toString()
  for (const token of tokens) {
    const values = nums(token)
    const command = token[0]
    if (command === 'M') {
      cursor = { x: values[0], y: values[1] }
      out += `M${fmt(cursor.x)} ${fmt(cursor.y)}`
      continue
    }
    if (command === 'A') {
      // 原路径里不该有弧线；有就原样保留
      out += token
      cursor = { x: values[5] ?? cursor.x, y: values[6] ?? cursor.y }
      continue
    }
    const next = { x: values[0], y: values[1] }
    const horizontal = Math.abs(cursor.y - next.y) < 0.5
    const onThis = horizontal
      ? bridges
          .filter((b) => Math.abs(b.y - cursor.y) < 0.5 && b.x > Math.min(cursor.x, next.x) + radius + 2 && b.x < Math.max(cursor.x, next.x) - radius - 2)
          .sort((m, n) => (m.x - n.x) * Math.sign(next.x - cursor.x))
      : []
    if (!onThis.length) {
      out += `L${fmt(next.x)} ${fmt(next.y)}`
      cursor = next
      continue
    }
    let at = cursor
    for (const b of onThis) {
      const dir = Math.sign(next.x - cursor.x) || 1
      const before = { x: b.x - radius * dir, y: b.y }
      const after = { x: b.x + radius * dir, y: b.y }
      out += `L${fmt(before.x)} ${fmt(before.y)}`
      out += `A${radius} ${radius} 0 0 1 ${fmt(after.x)} ${fmt(after.y)}`
      at = after
    }
    out += `L${fmt(next.x)} ${fmt(next.y)}`
    cursor = next
    void at
  }
  return out
}

export function OrthoEdge(props: any) {
  const { id, data, style, markerEnd, label } = props
  // 路径来自布局器；两处都读一遍，避免字段搬家时整条线消失
  const raw: string = data?.path || props.path || ''
  // 交叉点按“同一次布局”缓存：布局一变，路径集合就换 key
  const layoutKey = data?.layoutKey || ''
  const [bridgeKey, setBridgeKey] = React.useState('')
  const [bridges, setBridges] = React.useState<Point[]>([])

  React.useEffect(() => {
    if (!raw) return
    const registry: Map<string, string> = ((globalThis as any).__ariEdgePaths ||= new Map())
    // 新布局：登记表清空重来
    if ((globalThis as any).__ariEdgeKey !== layoutKey) {
      registry.clear()
      ;(globalThis as any).__ariEdgeKey = layoutKey
    }
    registry.set(id, raw)
    const ids = [...registry.keys()].sort()
    const prev: string[] = []
    for (const key of ids) {
      if (key === id) break
      const value = registry.get(key)
      if (value) prev.push(value)
    }
    const mine = pathSegments(raw)
    const found: Point[] = []
    for (const other of prev) {
      for (const seg of pathSegments(other)) {
        for (const my of mine) {
          const point = cross(my, seg, 7)
          if (point) found.push(point)
        }
      }
    }
    const unique: Point[] = []
    for (const p of found) {
      if (!unique.some((q) => Math.abs(q.x - p.x) < 3 && Math.abs(q.y - p.y) < 3)) unique.push(p)
    }
    if (unique.length > 20) unique.length = 20
    const nextKey = `${layoutKey}|${unique.map((b) => `${Math.round(b.x)},${Math.round(b.y)}`).join('|')}`
    if (nextKey !== bridgeKey) {
      setBridgeKey(nextKey)
      setBridges(unique)
    }
  }, [raw, id, layoutKey, bridgeKey])

  if (!raw) {
    // 没拿到路径时退回一条直线：宁可显示得不完美，也不能整条消失且不报错
    const sx = props.sourceX ?? 0
    const sy = props.sourceY ?? 0
    const tx = props.targetX ?? sx + 40
    const ty = props.targetY ?? sy
    return <BaseEdge id={id} path={`M${sx} ${sy} L${tx} ${ty}`} style={style as any} markerEnd={markerEnd} interactionWidth={14} />
  }
  const path = bridgeify(raw, bridges)
  return (
    <>
      <BaseEdge id={id} path={path} style={style as any} markerEnd={markerEnd} interactionWidth={14} />
      {label ? (
        <EdgeLabelRenderer>
          <div className="ari-edge-label" style={{ transform: `translate(-50%, -50%) translate(${data?.labelX ?? 0}px, ${data?.labelY ?? 0}px)` }}>
            {label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  )
}

export const edgeTypes = { ariOrtho: OrthoEdge }
