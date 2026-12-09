// 网格布线质量检查：给一组节点 + 边，输出重叠/穿节点/绕行指标。
// 用法：node tools/route2-eval.mjs [项目绝对路径]
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

async function loadModule(file) {
  const result = await esbuild.build({
    entryPoints: [path.join(process.cwd(), 'packages/dsh-codemind/client/src', file)],
    bundle: true,
    format: 'esm',
    write: false,
    platform: 'node',
    external: ['@dagrejs/dagre', '@xyflow/react', 'react', 'react-dom'],
    logLevel: 'silent',
  })
  const target = path.join(process.cwd(), '.route-check', file.replace(/\.tsx?$/, '.mjs'))
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, result.outputFiles[0].text)
  return import(pathToFileURL(target).href)
}

const layout = await loadModule('layout.ts')
const BASE = process.env.CODEMIND_BASE || 'http://127.0.0.1:65004'
const project = process.argv[2] || 'D:\\codemind\\demo\\fullstack-sample'

async function rpc(cmd, args = {}) {
  const res = await fetch(`${BASE}/codemind/rpc`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ cmd, ...args }),
  })
  const payload = await res.json()
  if (!payload.ok) throw new Error(`${cmd}: ${payload.error}`)
  return payload.data
}

await rpc('activate', { root: project })

function segmentsOf(pathD) {
  const tokens = pathD.match(/[MLA][^MLA]*/g) || []
  const segs = []
  let cur = { x: 0, y: 0 }
  for (const token of tokens) {
    const v = (token.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
    if (token[0] === 'M') cur = { x: v[0], y: v[1] }
    else if (token[0] === 'L') {
      segs.push([cur, { x: v[0], y: v[1] }])
      cur = { x: v[0], y: v[1] }
    } else if (token[0] === 'A') cur = { x: v[5] ?? cur.x, y: v[6] ?? cur.y }
  }
  return segs
}

/** 两段直线是否"贴在一起"（同一条线，允许 2px 误差）。 */
function overlapping(a, b, tol = 2) {
  const [p, q] = a
  const [m, n] = b
  const ah = Math.abs(p.y - q.y) < 0.5
  const bh = Math.abs(m.y - n.y) < 0.5
  if (ah !== bh) return false
  if (ah) {
    if (Math.abs(p.y - m.y) > tol) return false
    const a1 = Math.min(p.x, q.x), a2 = Math.max(p.x, q.x)
    const b1 = Math.min(m.x, n.x), b2 = Math.max(m.x, n.x)
    const len = Math.min(a2, b2) - Math.max(a1, b1)
    return len > 6 // 重叠超过 6px 才算
  }
  if (Math.abs(p.x - m.x) > tol) return false
  const a1 = Math.min(p.y, q.y), a2 = Math.max(p.y, q.y)
  const b1 = Math.min(m.y, n.y), b2 = Math.max(m.y, n.y)
  const len = Math.min(a2, b2) - Math.max(a1, b1)
  return len > 6
}

function segHitsRect([p, q], rect) {
  const x1 = Math.min(p.x, q.x), x2 = Math.max(p.x, q.x)
  const y1 = Math.min(p.y, q.y), y2 = Math.max(p.y, q.y)
  return x2 > rect.x + 2 && x1 < rect.x + rect.w - 2 && y2 > rect.y + 2 && y1 < rect.y + rect.h - 2
}

let totalNodes = 0, totalEdges = 0, totalOverlap = 0, totalHit = 0, totalBends = 0

for (const view of ['overview', 'interaction', 'logic', 'flow', 'data']) {
  const graph = await rpc('view', { view })
  const result = layout.computeLayout(graph, { direction: 'RIGHT', density: 'comfortable', animate: false })
  const rects = new Map(result.nodes.map((n) => [n.id, { x: n.position.x, y: n.position.y, w: n.width || 208, h: n.height || 52 }]))
  const usable = result.edges.filter((e) => e.data?.path && e.data.path.startsWith('M'))

  // 收集所有线段
  const all = usable.map((e) => ({ id: e.id, segs: segmentsOf(e.data.path) }))

  let overlapPairs = 0
  let hitEdges = 0
  let bends = 0
  const seen = new Set()
  for (let i = 0; i < all.length; i++) {
    for (const seg of all[i].segs) {
      for (const [id, rect] of rects) {
        if (id === usable[i].source || id === usable[i].target) continue
        if (segHitsRect(seg, rect)) { hitEdges++; break }
      }
      for (let j = i + 1; j < all.length; j++) {
        for (const other of all[j].segs) {
          if (overlapping(seg, other)) {
            const key = `${i}:${j}`
            if (!seen.has(key)) { seen.add(key); overlapPairs++ }
          }
        }
      }
    }
    bends += Math.max(0, all[i].segs.length - 2)
  }

  totalNodes += result.nodes.length
  totalEdges += result.edges.length
  totalOverlap += overlapPairs
  totalHit += hitEdges
  totalBends += bends

  console.log(
    `${view.padEnd(11)} 节点 ${String(result.nodes.length).padStart(3)} 边 ${String(result.edges.length).padStart(3)}` +
    ` | 有路径 ${usable.length}` +
    ` | 重叠对 ${overlapPairs}` +
    ` | 穿节点 ${hitEdges}` +
    ` | 多余拐弯 ${bends}`,
  )
}

console.log(`\n合计 ${totalNodes} 节点 / ${totalEdges} 边；重叠对 ${totalOverlap}，穿节点 ${totalHit}，多余拐弯 ${totalBends}`)
