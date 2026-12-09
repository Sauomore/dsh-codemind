const call = async (cmd, args = {}) => (await (await fetch('http://127.0.0.1:65004/codemind/rpc', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cmd, ...args }) })).json())
const tests = [
  ['defaultView', { defaultView: 'flow' }],
  ['layout.direction', { layout: { direction: 'DOWN' } }],
  ['layout.mode', { layout: { mode: '3d' } }],
  ['layout.colorfulEdges', { layout: { colorfulEdges: false } }],
  ['layout.edgeWidth', { layout: { edgeWidth: 2 } }],
  ['analysis.maxFiles', { analysis: { maxFiles: 1200 } }],
  ['ai.enabled', { ai: { enabled: false } }],
  ['locale', { locale: 'en' }],
]
for (const [name, patch] of tests) {
  const r = await call('settings', { patch })
  if (!r.ok) { console.log(`${name.padEnd(24)} → 失败: ${r.error}`); continue }
  const s = r.data
  const read = name === 'defaultView' ? s.defaultView
    : name.startsWith('layout.') ? s.layout[name.split('.')[1]]
    : name.startsWith('analysis.') ? s.analysis[name.split('.')[1]]
    : name.startsWith('ai.') ? s.ai[name.split('.')[1]]
    : s.locale
  const want = Object.values(patch).map(v => (typeof v === 'object' ? Object.values(v)[0] : v))[0]
  console.log(`${name.padEnd(24)} → 写入 ${JSON.stringify(want)} / 读回 ${JSON.stringify(read)} ${String(read) === String(want) ? '✔' : '✘'}`)
}
