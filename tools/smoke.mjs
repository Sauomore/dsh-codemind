// 端到端冒烟测试：不依赖浏览器，直接走 /codemind/rpc。
// 用法：node tools/smoke.mjs [projectRoot]
//
// 注意：0.1.3 起 RPC 要求宿主会话鉴权（A 方案），裸调会被 401 拒绝。
// 本机自检时用 DSH_COOKIE 提供一个有效的 dsh-auth-* cookie。
const BASE = process.env.CODEMIND_BASE || 'http://127.0.0.1:51983'
const COOKIE = process.env.DSH_COOKIE || ''

async function rpc(cmd, args = {}) {
  const headers = { 'content-type': 'application/json' }
  if (COOKIE) headers.cookie = COOKIE
  const res = await fetch(`${BASE}/codemind/rpc`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ cmd, ...args }),
  })
  const text = await res.text()
  if (res.status === 401 || res.status === 403) {
    throw new Error(`${cmd}: HTTP ${res.status} —— RPC 需要宿主会话鉴权，请用 DSH_COOKIE 提供 dsh-auth-* cookie`)
  }
  const payload = JSON.parse(text)
  if (!payload.ok) throw new Error(`${cmd}: ${payload.error}`)
  return payload.data
}

const root = process.argv[2] || 'D:\\codemind\\demo\\fullstack-sample'
const started = Date.now()

const snap = await rpc('activate', { root })
console.log(`activate → ${snap.active?.name} (${snap.active?.root})`)
console.log(`status  → ${snap.status.phase} ${snap.status.message || ''}`)
console.log(`catalog → ${snap.catalog.map((c) => `${c.id}:${c.count ?? '-'}`).join(' ')}`)

const scan = await rpc('scan', { force: true })
console.log(`scan    → ${JSON.stringify(scan)}`)

// 等扫描结束
let waited = 0
let status
while (waited < 120000) {
  const state = await rpc('state')
  status = state.status
  if (status.phase === 'ready' || status.phase === 'error') break
  await new Promise((r) => setTimeout(r, 500))
  waited += 500
}
console.log(`scan status → ${status.phase} (${status.durationMs}ms, ${status.memoryFiles} files)`)
if (status.phase === 'error') {
  console.error('scan failed:', status.message)
  process.exit(1)
}

for (const view of ['overview', 'interaction', 'logic', 'flow', 'data']) {
  const graph = await rpc('view', { view })
  const nodes = graph.nodes || []
  const edges = graph.edges || []
  console.log(`\n[${view}] ${graph.title} — ${nodes.length} nodes / ${edges.length} edges  ${graph.empty ? '(empty)' : ''}`)
  console.log(`  metrics: ${JSON.stringify(graph.metrics || {})}`)
  const byKind = {}
  for (const n of nodes) byKind[n.kind] = (byKind[n.kind] || 0) + 1
  console.log(`  kinds: ${JSON.stringify(byKind)}`)
  for (const n of nodes.slice(0, 6)) console.log(`   · ${n.kind.padEnd(9)} ${n.id}  ${n.label}`)
  const sample = nodes.find((n) => n.file)
  if (sample) {
    const detail = await rpc('node', { id: sample.id })
    console.log(`  node detail(${sample.id}) → ${detail.name} ${detail.file}:${detail.line} symbols=${detail.symbols.length} snippet=${detail.snippet ? detail.snippet.split('\n').length + ' lines' : 'none'}`)
  }
}

const summary = (await rpc('state')).summary
console.log(`\nsummary → ${JSON.stringify(summary?.counts)}`)
console.log(`engine  → ${JSON.stringify(summary?.engine)}`)
console.log(`stack   → ${(summary?.stack || []).map((s) => s.name).join(', ')}`)
console.log(`\ntotal ${Date.now() - started}ms`)
