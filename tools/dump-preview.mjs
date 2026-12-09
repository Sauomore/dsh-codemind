import fs from 'node:fs'
const call = async (cmd, args = {}) => (await (await fetch('http://127.0.0.1:65004/codemind/rpc', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cmd, ...args }) })).json())
const st = await call('state')
const g = await call('view', { view: 'logic' })
fs.mkdirSync('preview', { recursive: true })
fs.writeFileSync('preview/data.js', 'window.__ARI_GRAPH__ = ' + JSON.stringify(g.data) + ';\nwindow.__ARI_SNAPSHOT__ = ' + JSON.stringify(st.data) + ';\n')
console.log('preview/data.js', Math.round(fs.statSync('preview/data.js').size / 1024) + 'KB', '| nodes', g.data.nodes.length, 'edges', g.data.edges.length)
