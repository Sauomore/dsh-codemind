import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const esbuild = require('esbuild')
const r = await esbuild.build({ entryPoints: [path.join(process.cwd(), 'packages/dsh-codemind/client/src/layout.ts')], bundle: true, format: 'esm', write: false, platform: 'node', external: ['@dagrejs/dagre'], logLevel: 'silent' })
const t = path.join(process.cwd(), '.route-check/l-dump.mjs')
fs.writeFileSync(t, r.outputFiles[0].text)
const layout = await import(pathToFileURL(t).href)
const rpc = async (cmd, args) => (await (await fetch('http://127.0.0.1:65004/codemind/rpc', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cmd, ...args }) })).json()).data

const out = {}
for (const view of ['logic', 'interaction', 'flow', 'overview']) {
  for (const mode3d of [false, true]) {
    const g = await rpc('view', { view })
    const res = layout.computeLayout(g, { direction: 'RIGHT', density: 'comfortable', animate: false, mode3d })
    out[`${view}${mode3d ? '-3d' : ''}`] = {
      nodes: res.nodes.map(n => ({
        id: n.id, x: n.position.x, y: n.position.y,
        w: n.width || 208, h: n.height || 52,
        label: n.data?.node?.label || n.id,
        sub: n.data?.node?.sub || '',
        kind: n.data?.node?.kind || '',
        dark: typeof n.data?.far === 'number' ? n.data.far : 0,
      })),
      edges: res.edges.map(e => ({ id: e.id, path: e.data?.path || '', color: String(e.style?.stroke || '') })),
    }
  }
}
fs.writeFileSync('.route-check/layout-dump.json', JSON.stringify(out))
console.log('导出视图:', Object.keys(out).join(', '))
