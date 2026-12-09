// 正交布线：给每对相连的节点找一条“尽量不穿人、尽量不跟别人重叠”的折线。
//
// 做法是电路图那一套的简化版：
//   1. 先按相对位置选出入方向（左右 / 上下），直连不拐弯；
//   2. 挡路时换车道：在同一条水平/竖直走道上错开几个像素，多条线就平行不重叠；
//   3. 必须交叉时，后画的那条在交点处画一个小半圆「跨线桥」——
//      就像电路图里两条线不相连时的那个鼓包。
// 完全确定性：同样的输入永远得到同样的路径，不会出现“每次刷新图乱飞”。

export type Rect = { x: number; y: number; w: number; h: number }
export type Point = { x: number; y: number }
export type Side = 'l' | 'r' | 't' | 'b'

export type Route = {
  path: string
  sourceSide: Side
  targetSide: Side
  /** 这条线是不是绕了远路（用来在 UI 上区分“直连”和“洋红线”）。 */
  detour: boolean
}

const STUB = 16 // 离开节点的引线长度：保证线不贴着脸出去
const LANE = 7 // 每多一条线，错开这么多像素
const MAX_LANES = 9
const CLEAR = 5 // 线段与矩形之间至少留的空隙
const GAP = 10 // 绕行时离节点外框的距离

type Box = { id: string; rect: Rect }

/** 轴对齐连线：两点同 x 或同 y 就直接走，否则先水平后竖直。 */
function connect(a: Point, b: Point): string {
  if (Math.abs(a.x - b.x) < 0.5) return `L${r(b.x)} ${r(b.y)}`
  if (Math.abs(a.y - b.y) < 0.5) return `L${r(b.x)} ${r(b.y)}`
  return `L${r(b.x)} ${r(a.y)} L${r(b.x)} ${r(b.y)}`
}

function r(value: number): number {
  return Math.round(value * 10) / 10
}

function sidePoint(rect: Rect, side: Side): Point {
  switch (side) {
    case 'l': return { x: rect.x, y: rect.y + rect.h / 2 }
    case 'r': return { x: rect.x + rect.w, y: rect.y + rect.h / 2 }
    case 't': return { x: rect.x + rect.w / 2, y: rect.y }
    case 'b': return { x: rect.x + rect.w / 2, y: rect.y + rect.h }
  }
}

function stubPoint(p: Point, side: Side): Point {
  switch (side) {
    case 'l': return { x: p.x - STUB, y: p.y }
    case 'r': return { x: p.x + STUB, y: p.y }
    case 't': return { x: p.x, y: p.y - STUB }
    case 'b': return { x: p.x, y: p.y + STUB }
  }
}

/** 选出入方向：以两节点中心相对位置为准，保证“整体仍是左进右出/上进下出”。 */
export function pickSides(a: Rect, b: Rect): { source: Side; target: Side } {
  const ax = a.x + a.w / 2
  const ay = a.y + a.h / 2
  const bx = b.x + b.w / 2
  const by = b.y + b.h / 2
  const dx = bx - ax
  const dy = by - ay
  // 水平分离够大就走左右（分层的默认方向）
  if (Math.abs(dx) > (a.w + b.w) / 2) {
    return dx >= 0 ? { source: 'r', target: 'l' } : { source: 'l', target: 'r' }
  }
  if (Math.abs(dy) > (a.h + b.h) / 2) {
    return dy >= 0 ? { source: 'b', target: 't' } : { source: 't', target: 'b' }
  }
  // 有重叠：按离散程度退让
  return Math.abs(dx) >= Math.abs(dy)
    ? (dx >= 0 ? { source: 'r', target: 'l' } : { source: 'l', target: 'r' })
    : (dy >= 0 ? { source: 'b', target: 't' } : { source: 't', target: 'b' })
}

/** 线段是否穿过矩形内部（留出 CLEAR 的空隙）。 */
function hitsRect(p: Point, q: Point, rect: Rect, skipA: string, skipB: string, id: string): boolean {
  if (id === skipA || id === skipB) return false
  const x1 = Math.min(p.x, q.x)
  const x2 = Math.max(p.x, q.x)
  const y1 = Math.min(p.y, q.y)
  const y2 = Math.max(p.y, q.y)
  return !(
    x2 < rect.x + CLEAR ||
    x1 > rect.x + rect.w - CLEAR ||
    y2 < rect.y + CLEAR ||
    y1 > rect.y + rect.h - CLEAR
  )
}

function pathHits(points: Point[], boxes: Box[], skipA: string, skipB: string): number {
  let hits = 0
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i]
    const q = points[i + 1]
    // 只看轴对齐线段；斜线段按包围盒保守判断
    for (const box of boxes) {
      if (hitsRect(p, q, box.rect, skipA, skipB, box.id)) hits++
    }
  }
  return hits
}

/** 路径上第一处压到别的节点的位置（用来判断“是不是长直杆横穿整排”）。 */
function firstHit(points: Point[], boxes: Box[], skipA: string, skipB: string): { box: Box; index: number } | null {
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i]
    const q = points[i + 1]
    for (const box of boxes) {
      if (hitsRect(p, q, box.rect, skipA, skipB, box.id)) return { box, index: i }
    }
  }
  return null
}

/**
 * 长直杆的绕行：这条线从 A 一路横穿到 B，中间压到了别的节点。
 * 与其上下找一条边带绕过去（那会变成一根绕远的弧），不如在第一个挡路节点前面就“折”一下：
 * 先贴着挡路节点的边缘走，穿过那一列之后立刻折回 B 所在的水平位置。
 */
function routeFold(
  points: Point[],
  boxes: Box[],
  a: Rect,
  b: Rect,
  source: Side,
  target: Side,
  idA: string,
  idB: string,
): { points: Point[]; hits: number } | null {
  const ap = sidePoint(a, source)
  const bp = sidePoint(b, target)
  const as = stubPoint(ap, source)
  const bs = stubPoint(bp, target)
  const horizontal = source === 'r' || source === 'l'
  const hit = firstHit(points, boxes, idA, idB)
  const blockers = boxes.filter((box) => box.id !== idA && box.id !== idB)
  const candidates: Point[][] = []

  if (!hit) return null
  const guard = hit.box.rect
  if (horizontal) {
    // 贴着挡路节点的上沿或下沿走
    for (const laneY of [guard.y - GAP, guard.y + guard.h + GAP]) {
      candidates.push([ap, as, { x: as.x, y: laneY }, { x: bs.x, y: laneY }, bs, bp])
    }
  } else {
    for (const laneX of [guard.x - GAP, guard.x + guard.w + GAP]) {
      candidates.push([ap, as, { x: laneX, y: as.y }, { x: laneX, y: bs.y }, bs, bp])
    }
  }
  // 挡路节点贴边不行时，才退到全局外沿
  if (horizontal) {
    candidates.push([ap, as, { x: as.x, y: Math.min(...blockers.map((x) => x.rect.y)) - GAP }, { x: bs.x, y: Math.min(...blockers.map((x) => x.rect.y)) - GAP }, bs, bp])
    candidates.push([ap, as, { x: as.x, y: Math.max(...blockers.map((x) => x.rect.y + x.rect.h)) + GAP }, { x: bs.x, y: Math.max(...blockers.map((x) => x.rect.y + x.rect.h)) + GAP }, bs, bp])
  }
  let best: Point[] | null = null
  let bestHits = Number.POSITIVE_INFINITY
  let bestLen = Number.POSITIVE_INFINITY
  for (const candidate of candidates) {
    const hits = pathHits(candidate, boxes, idA, idB)
    const len = pathLength(candidate)
    if (hits < bestHits || (hits === bestHits && len < bestLen)) {
      best = candidate
      bestHits = hits
      bestLen = len
    }
  }
  return best ? { points: best, hits: bestHits } : null
}

/** 沿一条轴均匀取点，给“贴边扫描”用。 */
function rangeBy(from: number, to: number, step: number): number[] {
  const out: number[] = []
  const safe = Math.max(1, Math.min(600, Math.floor(Math.abs(to - from) / step) + 1))
  for (let i = 0; i < safe; i++) out.push(from + ((to - from) * i) / (safe - 1))
  return out
}

/**
 * 挡路时的“绕行”：绕到所有挡路盒子的外侧，再从另一端折回来。
 * 关键：绕行后的两段“折回”线段也可能压到别的节点，所以要选一条真正干净的绕行带；
 * 上下左右四个方向都试，取穿人最少、绕得最近的那条。
 */
function routeAround(
  a: Rect,
  b: Rect,
  boxes: Box[],
  source: Side,
  target: Side,
  lane: number,
  idA: string,
  idB: string,
): { points: Point[]; hits: number } {
  const ap = sidePoint(a, source)
  const bp = sidePoint(b, target)
  const as = stubPoint(ap, source)
  const bs = stubPoint(bp, target)
  const horizontal = source === 'r' || source === 'l'
  const sign = (s: Side) => (s === 'r' || s === 'b' ? 1 : -1)
  const blockers = boxes.filter((box) => box.id !== idA && box.id !== idB)
  const push = (lane - 1) * LANE

  const candidates: Point[][] = []
  if (horizontal) {
    // 候选竖直位置：所有节点的上下边缘外侧（贴边扫），外加全局最上/最下
    const ys = new Set<number>()
    for (const box of blockers) {
      ys.add(box.rect.y - GAP - push)
      ys.add(box.rect.y + box.rect.h + GAP + push)
    }
    ys.add(Math.min(a.y, b.y) - 30 - push)
    ys.add(Math.max(a.y + a.h, b.y + b.h) + 30 + push)
    // 绕行走道也要按序号错开：所有"绕到最上面"的线会共用 y=min-30，
    // 一条通道塞满长横线就成了最刺眼的重叠。
    for (const laneY of ys) {
      for (const step of [0, 1, 2]) {
        const y = laneY + (laneY < Math.min(a.y, b.y) ? -step : step) * LANE
        candidates.push([ap, as, { x: as.x, y }, { x: bs.x, y }, bs, bp])
      }
    }
    candidates.push([ap, as, { x: as.x, y: (as.y + bs.y) / 2 }, { x: bs.x, y: (as.y + bs.y) / 2 }, bs, bp])
  } else {
    const xs = new Set<number>()
    for (const box of blockers) {
      xs.add(box.rect.x - GAP - push)
      xs.add(box.rect.x + box.rect.w + GAP + push)
    }
    xs.add(Math.min(a.x, b.x) - 30 - push)
    xs.add(Math.max(a.x + a.w, b.x + b.w) + 30 + push)
    for (const laneX of xs) {
      for (const step of [0, 1, 2]) {
        const x = laneX + (laneX < Math.min(a.x, b.x) ? -step : step) * LANE
        candidates.push([ap, as, { x, y: as.y }, { x, y: bs.y }, bs, bp])
      }
    }
    candidates.push([ap, as, { x: (as.x + bs.x) / 2, y: as.y }, { x: (as.x + bs.x) / 2, y: bs.y }, bs, bp])
  }

  let best = candidates[0]
  let bestHits = Number.POSITIVE_INFINITY
  let bestLen = Number.POSITIVE_INFINITY
  for (const points of candidates) {
    const hits = pathHits(points, boxes, idA, idB)
    const len = pathLength(points)
    if (hits < bestHits || (hits === bestHits && len < bestLen)) {
      best = points
      bestHits = hits
      bestLen = len
    }
  }
  void sign
  return { points: best, hits: bestHits }
}

function pathLength(points: Point[]): number {
  let total = 0
  for (let i = 0; i < points.length - 1; i++) {
    total += Math.abs(points[i].x - points[i + 1].x) + Math.abs(points[i].y - points[i + 1].y)
  }
  return total
}

/** 两条轴对齐线段是否贴在一起（同一条线上重叠超过 6px）。 */
function segmentsOverlap(a1: Point, a2: Point, b1: Point, b2: Point, tol = 2): boolean {
  const ah = Math.abs(a1.y - a2.y) < 0.5
  const bh = Math.abs(b1.y - b2.y) < 0.5
  if (ah !== bh) return false
  if (ah) {
    if (Math.abs(a1.y - b1.y) > tol) return false
    return Math.min(Math.max(a1.x, a2.x), Math.max(b1.x, b2.x)) - Math.max(Math.min(a1.x, a2.x), Math.min(b1.x, b2.x)) > 6
  }
  if (Math.abs(a1.x - b1.x) > tol) return false
  return Math.min(Math.max(a1.y, a2.y), Math.max(b1.y, b2.y)) - Math.max(Math.min(a1.y, a2.y), Math.min(b1.y, b2.y)) > 6
}

/** 当前路径是否和任何已画路径重叠。 */
function overlapsAny(points: Point[], drawn: Point[][]): boolean {
  for (const other of drawn) {
    for (let i = 0; i < points.length - 1; i++) {
      for (let j = 0; j < other.length - 1; j++) {
        if (segmentsOverlap(points[i], points[i + 1], other[j], other[j + 1])) return true
      }
    }
  }
  return false
}

/**
 * 把"中间那一段走道"整体平移：只动轴线上的坐标，引线端点保持不变。
 * 用于在发现重叠后换一条走道。
 */
function shiftLane(points: Point[], horizontal: boolean, shift: number): Point[] {
  if (points.length < 5) return points
  const out = points.map((p) => ({ ...p }))
  // points = [p0, s0, turnA, turnB, s1, p1]（6 个点）
  // 平移中间两个拐点和与之相连的走道段
  if (horizontal) {
    // 走道是竖直的：把 vertical 段的 x 平移
    const turnA = out[2]
    const turnB = out[3]
    turnA.x += shift
    turnB.x += shift
  } else {
    const turnA = out[2]
    const turnB = out[3]
    turnA.y += shift
    turnB.y += shift
  }
  return out
}

function toPath(points: Point[]): string {
  const clean: Point[] = []
  for (const p of points) {
    const last = clean[clean.length - 1]
    if (last && Math.abs(last.x - p.x) < 0.6 && Math.abs(last.y - p.y) < 0.6) continue
    clean.push(p)
  }
  if (clean.length < 2) return ''
  let d = `M${r(clean[0].x)} ${r(clean[0].y)}`
  for (let i = 1; i < clean.length; i++) d += connect(clean[i - 1], clean[i])
  return d
}

/**
 * 给一批边找路径。
 * @param edges 至少含 id / source / target
 * @param rects 节点 id → 矩形
 */
export function routeEdges(
  edges: { id: string; source: string; target: string }[],
  rects: Map<string, Rect>,
): Map<string, Route> {
  const boxes: Box[] = [...rects.entries()].map(([id, rect]) => ({ id, rect }))
  // 车道计数：同一对出入方向的线错开，避免完全重叠
  const laneOf = new Map<string, number>()
  // 每条边的“局部序号”：同一对方向的第几条，用来错开车道
  const localOf = new Map<string, number>()
  for (const edge of edges) {
    const a = rects.get(edge.source)
    const b = rects.get(edge.target)
    if (!a || !b) continue
    const sides = pickSides(a, b)
    const key = `${sides.source}${sides.target}`
    const lane = (laneOf.get(key) || 0) + 1
    laneOf.set(key, lane)
    localOf.set(edge.id, ((lane - 1) % MAX_LANES) + 1)
  }
  const result = new Map<string, Route>()

  for (const edge of edges) {
    const a = rects.get(edge.source)
    const b = rects.get(edge.target)
    if (!a || !b) continue
    const sides = pickSides(a, b)
    const local = localOf.get(edge.id) || 1

    const fromSide: Side = sides.source
    const toSide: Side = sides.target
    const horizontal = fromSide === 'r' || fromSide === 'l'
    // 统一从两侧的锚点出发；左右方向按“谁在左边”决定从哪一面离开
    const leftRect = a.x + a.w / 2 <= b.x + b.w / 2 ? a : b
    const rightRect = leftRect === a ? b : a
    const topRect = a.y + a.h / 2 <= b.y + b.h / 2 ? a : b
    const bottomRect = topRect === a ? b : a

    let points: Point[]
    if (horizontal) {
      const src = fromSide === 'r' ? leftRect : rightRect
      const dst = src === a ? b : a
      const ap = sidePoint(src, fromSide)
      const bp = sidePoint(dst, toSide)
      const as = stubPoint(ap, fromSide)
      const bs = stubPoint(bp, toSide)
      let mx = (as.x + bs.x) / 2
      mx = fromSide === 'r' ? Math.max(mx, as.x + 8, bs.x + 8) : Math.min(mx, as.x - 8, bs.x - 8)
      mx += (local - 1) * LANE * (fromSide === 'r' ? 1 : -1)
      points = [ap, as, { x: mx, y: as.y }, { x: mx, y: bs.y }, bs, bp]
    } else {
      const src = fromSide === 'b' ? topRect : bottomRect
      const dst = src === a ? b : a
      const ap = sidePoint(src, fromSide)
      const bp = sidePoint(dst, toSide)
      const as = stubPoint(ap, fromSide)
      const bs = stubPoint(bp, toSide)
      let my = (as.y + bs.y) / 2
      my = fromSide === 'b' ? Math.max(my, as.y + 8, bs.y + 8) : Math.min(my, as.y - 8, bs.y - 8)
      my += (local - 1) * LANE * (fromSide === 'b' ? 1 : -1)
      points = [ap, as, { x: as.x, y: my }, { x: bs.x, y: my }, bs, bp]
    }

    let detour = false
    // 任何一段压到别的节点就试着绕行；只有真的更干净才换
    let bestHits = pathHits(points, boxes, edge.source, edge.target)
    if (bestHits > 0) {
      // 先试沿线贴边（针对长直杆）
      const fold = routeFold(points, boxes, a, b, sides.source, sides.target, edge.source, edge.target)
      if (fold && fold.hits < bestHits) {
        points = fold.points
        bestHits = fold.hits
        detour = true
      }
      // 再试整体绕行
      if (bestHits > 0) {
        const around = routeAround(a, b, boxes, sides.source, sides.target, local, edge.source, edge.target)
        if (around.hits < bestHits) {
          points = around.points
          bestHits = around.hits
          detour = true
        }
      }
    }
    const path = toPath(points)
    if (!path) continue
    result.set(edge.id, { path, sourceSide: sides.source, targetSide: sides.target, detour })
  }
  return result
}

/** 两条轴对齐线段的交点（用于画跨线桥）：端点相切不算交叉。 */
export function crossingOf(p1: Point, p2: Point, q1: Point, q2: Point, minGap = 4): Point | null {
  const h1 = Math.abs(p1.y - p2.y) < 0.5
  const h2 = Math.abs(q1.y - q2.y) < 0.5
  if (h1 === h2) return null
  const [hp1, hp2, vp1, vp2] = h1 ? [p1, p2, q1, q2] : [q1, q2, p1, p2]
  const y = hp1.y
  const x = vp1.x
  const within = (v: number, u: number, w: number) => v > Math.min(u, w) + minGap && v < Math.max(u, w) - minGap
  if (!within(x, hp1.x, hp2.x) || !within(y, vp1.y, vp2.y)) return null
  return { x, y }
}

/**
 * 在 path 上找所有与“之前画过的线”的交叉点，插入半圆拱桥。
 * React Flow 的边不支持“打断自己”，所以桥画在这里：把一段直线替换成 `A` 圆弧。
 * 只测试用；实际跨线桥在 ortho-edge.tsx 的 bridgeify 里画（那里是同一套几何）。
 */
export function withBridges(path: string, previous: string[], minGap = 4): string {
  const segments = pathToSegments(path)
  if (!segments.length) return path
  const crossings: Point[] = []
  for (const prev of previous) {
    for (const seg of pathToSegments(prev)) {
      for (const mine of segments) {
        const point = crossingOf(mine[0], mine[1], seg[0], seg[1])
        if (point) crossings.push(point)
      }
    }
  }
  if (!crossings.length) return path
  return insertBridges(path, crossings.slice(0, 40))
}

function pathToSegments(path: string): [Point, Point][] {
  const nums = path.match(/-?\d+(?:\.\d+)?/g)
  if (!nums) return []
  const points: Point[] = []
  for (let i = 0; i + 1 < nums.length; i += 2) points.push({ x: Number(nums[i]), y: Number(nums[i + 1]) })
  const out: [Point, Point][] = []
  for (let i = 0; i + 1 < points.length; i++) out.push([points[i], points[i + 1]])
  return out
}

/** 在一个水平线段中间插入一个朝上的小半圆（桥）。 */
function insertBridges(path: string, crossings: Point[]): string {
  // 只处理纯轴对齐路径：逐段判断，遇到交叉点就拆段
  const segments = pathToSegments(path)
  if (segments.length < 1) return path
  const radius = 6
  let d = `M${r(segments[0][0].x)} ${r(segments[0][0].y)}`
  for (const [p, q] of segments) {
    const horizontal = Math.abs(p.y - q.y) < 0.5
    const onThis: Point[] = []
    for (const c of crossings) {
      const within = (v: number, u: number, w: number) => v > Math.min(u, w) + radius + 2 && v < Math.max(u, w) - radius - 2
      if (horizontal ? Math.abs(c.y - p.y) < 0.5 && within(c.x, p.x, q.x) : Math.abs(c.x - p.x) < 0.5 && within(c.y, p.y, q.y)) {
        onThis.push(c)
      }
    }
    if (!onThis.length) {
      d += connect(p, q)
      continue
    }
    const dir = horizontal ? Math.sign(q.x - p.x) || 1 : Math.sign(q.y - p.y) || 1
    const sorted = onThis.sort((m, n) => (horizontal ? (m.x - n.x) * dir : (m.y - n.y) * dir))
    let cursor = p
    for (const c of sorted) {
      const before = horizontal ? { x: c.x - radius * dir, y: c.y } : { x: c.x, y: c.y - radius * dir }
      const after = horizontal ? { x: c.x + radius * dir, y: c.y } : { x: c.x, y: c.y + radius * dir }
      d += connect(cursor, before)
      // 朝上的半圆：A r r 0 0 1 终点
      const peakUp = horizontal
        ? `A${radius} ${radius} 0 0 1 ${r(after.x)} ${r(after.y)}`
        : `A${radius} ${radius} 0 0 1 ${r(after.x)} ${r(after.y)}`
      d += peakUp
      cursor = after
    }
    d += connect(cursor, q)
  }
  return d
}
