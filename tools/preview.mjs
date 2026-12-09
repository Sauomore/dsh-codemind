// 离线预览：把插件的真实组件（MainPage + GraphCanvas）在浏览器里渲染出来，方便截图自检。
// 用法：node tools/preview.mjs  → 生成 preview/preview.js，然后打开 preview/index.html
import * as esbuild from 'esbuild'
import path from 'node:path'
import fs from 'node:fs'

const root = path.resolve('packages/dsh-ariadne/client/src')
const outDir = path.resolve('preview')

const entry = `
import * as React from 'react'
import { createRoot } from 'react-dom/client'
import ownCss from ${JSON.stringify(path.join(root, 'styles.css'))}
import { computeLayout } from ${JSON.stringify(path.join(root, 'layout.ts'))}
import { GraphCanvas } from ${JSON.stringify(path.join(root, 'graph.tsx'))}

const style = document.createElement('style')
style.textContent = String(ownCss)
document.head.appendChild(style)

const graph = window.__ARI_GRAPH__
const snap = window.__ARI_SNAPSHOT__

function Panel({ mode3d, label }) {
  const [selected, setSelected] = React.useState(null)
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', height: '100%', minWidth: 0, flex: 1 } },
    React.createElement('div', {
      style: {
        padding: '6px 10px', fontSize: 11, color: 'var(--ari-text-3)',
        borderBottom: '0.5px solid var(--ari-border)', background: 'var(--ari-layer)',
      },
    }, label),
    React.createElement('div', { style: { flex: 1, minHeight: 0 } },
      React.createElement(GraphCanvas, {
        graph,
        direction: 'RIGHT',
        density: 'comfortable',
        animate: false,
        colorful: true,
        edgeWidth: 1.35,
        mode3d,
        selectedId: selected,
        highlight: new Set(),
        highlightKey: '',
        onSelect: (node) => setSelected(node ? node.id : null),
      }),
    ),
  )
}

function App() {
  const mode = (location.hash || '#split').slice(1)
  const one = mode === '2d' || mode === '3d'
  return React.createElement('div', { className: 'ari-root', style: { height: '100vh' } },
    React.createElement('div', { className: 'ari-topbar' },
      React.createElement('div', { className: 'ari-brand' },
        React.createElement('span', { className: 'ari-title' }, 'Ariadne · 预览 ' + mode),
      ),
      React.createElement('div', { className: 'ari-spacer' }),
      React.createElement('span', { className: 'ari-pill', 'data-tone': 'ok' },
        React.createElement('span', { className: 'ari-dot' }),
        snap.status.memoryFiles + ' 文件 / ' + graph.nodes.length + ' 节点 / ' + graph.edges.length + ' 边',
      ),
    ),
    React.createElement('div', { className: 'ari-body' },
      React.createElement('div', { className: 'ari-main' },
        one
          ? React.createElement('div', { className: 'ari-canvas' },
              React.createElement(Panel, { mode3d: mode === '3d', label: mode === '3d' ? '3D' : '2D' }),
            )
          : React.createElement('div', { className: 'ari-canvas', 'data-split': '1' },
              React.createElement(Panel, { mode3d: false, label: '2D' }),
              React.createElement('div', { className: 'ari-split-divider' }),
              React.createElement(Panel, { mode3d: true, label: '3D' }),
            ),
      ),
    ),
  )
}

createRoot(document.getElementById('app')).render(React.createElement(App))
`

const result = await esbuild.build({
  stdin: { contents: entry, resolveDir: process.cwd(), loader: 'tsx' },
  bundle: true,
  format: 'iife',
  write: false,
  target: ['chrome110'],
  loader: { '.css': 'text' },
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'silent',
})

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'preview.js'), result.outputFiles[0].text)
const kb = Math.round(result.outputFiles[0].text.length / 1024)
console.log(`preview/preview.js 已生成（${kb} KB）`)
