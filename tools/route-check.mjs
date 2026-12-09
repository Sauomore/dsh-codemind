// 布线算法自检：直接对 route.ts 跑真实图，统计「线穿节点」「线被节点挡」「重复路径」。
// 用法：node tools/route-check.mjs [项目绝对路径]
import { register } from 'node:module'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
// route.ts 是 TS：先用 esbuild 就地转成 JS 再 import
const esbuild = require('esbuild')
const root = path.resolve('packages/dsh-codemind/client/src')
const outDir = path.join(require('os').tmpdir(), 'codemind-route-check')

async function loadModule(file) {
  const result = await esbuild.build({
    entryPoints: [path.join(root, file)],
    bundle: true,
    format: 'esm',
    write: false,
    platform: 'node',
    external: ['@dagrejs/dagre', '@xyflow/react'],
    logLevel: 'silent',
  })
  // 产物放在项目根目录下，才能解析到 node_modules 里的 dagre
  const target = path.join(process.cwd(), '.route-check', file.replace(/\.tsx?$/, '.mjs'))
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, result.outputFiles[0].text)
  return import(pathToFileURL(target).href)
}

const layout = await loadModule('layout.ts')
const route = await loadModule('route.ts')

const BASE = process.env.CODEMIND_BASE || 'http://127.0.0.1:58039'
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
  const nums = (pathD.match(/-?\d+(?:\.\d+)?/g) || []).map(Number)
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
  void nums
  return segs
}

function segHitsRect([p, q], rect, pad = 2) {
  const x1 = Math.min(p.x, q.x), x2 = Math.max(p.x, q.x)
  const y1 = Math.min(p.y, q.y), y2 = Math.max(p.y, q.y)
  return x2 > rect.x + pad && x1 < rect.x + rect.w - pad && y2 > rect.y + pad && y1 < rect.y + rect.h - pad
}

let totalNodes = 0
let totalEdges = 0
let totalHits = 0
let totalDup = 0

for (const view of ['overview', 'interaction', 'logic', 'flow', 'data']) {
  const graph = await rpc('view', { view })
  const result = layout.computeLayout(graph, { direction: 'RIGHT', density: 'comfortable', animate: false })
  const rects = new Map(result.nodes.map((n) => [n.id, { x: n.position.x, y: n.position.y, w: n.width || 208, h: n.height || 52 }]))
  const edgePaths = result.edges.filter((e) => e.path)
  const noPath = result.edges.length - edgePaths.length
  const dupCount = new Map()
  let hits = 0
  let hitEdges = 0
  for (const edge of edgePaths) {
    const segs = segmentsOf(edge.path)
    let hit = 0
    for (const seg of segs) {
      for (const [id, rect] of rects) {
        if (id === edge.source || id === edge.target) continue
        if (segHitsRect(seg, rect)) hit++
      }
    }
    if (hit > 0) { hitEdges++; hits += hit }
    const key = edge.path
    dupCount.set(key, (dupCount.get(key) || 0) + 1)
  }
  const dups = [...dupCount.values()].filter((n) => n > 1).reduce((a, b) => a + b, 0)
  totalNodes += result.nodes.length
  totalEdges += result.edges.length
  totalHits += hitEdges
  totalDup += dups
  console.log(
    `${view.padEnd(11)} 节点 ${String(result.nodes.length).padStart(3)} 边 ${String(result.edges.length).padStart(3)}` +
    ` | 无路径 ${noPath} | 穿节点 ${hitEdges} 条(${hits} 处) | 完全重叠 ${dups} 条`,
  )
}

console.log(`\n合计：${totalNodes} 节点 / ${totalEdges} 边；穿节点 ${totalHits} 条；完全重叠 ${totalDup} 条`)
