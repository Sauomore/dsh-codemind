// 通用探针：用假 __ModuleLoader__ 加载任意客户端 bundle，打印它导出了什么、inject 声明了什么。
// 用法：node tools/bundle-probe.mjs <bundle.js>
import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const file = process.argv[2]
if (!file) throw new Error('usage: node tools/bundle-probe.mjs <bundle.js>')

globalThis.window = { __ModuleLoader__: { load: (definition) => { globalThis.__captured = definition } }, addEventListener() {} }
globalThis.document = {
  head: { appendChild() {} },
  createElement: () => ({ setAttribute() {}, remove() {}, style: {} }),
  documentElement: { lang: 'zh' },
  body: { getAttribute: () => null },
  addEventListener() {},
  querySelector: () => null,
}
globalThis.EventSource = class { constructor() {} addEventListener() {} close() {} }
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} }
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async () => {} }, language: 'zh-CN' } })
globalThis.fetch = async () => { throw new TypeError('offline') }

const code = fs.readFileSync(file, 'utf8')
new Function(code)()
const captured = globalThis.__captured
if (!captured) throw new Error('bundle 没有调用 __ModuleLoader__.load')

let exportsObj
try {
  exportsObj = captured.factory((id) => {
    if (id.startsWith('react') || id.startsWith('@deepseek-ai/')) {
      // 只给一个足够宽的替身，便于观察导出结构
      return new Proxy({}, { get: () => () => null })
    }
    return {}
  })
} catch (error) {
  console.log('factory threw:', String(error?.message ?? error).slice(0, 800))
  process.exit(0)
}

console.log('id:', captured.id)
console.log('exports:', Object.keys(exportsObj || {}).join(', '))
if (exportsObj?.inject) console.log('inject:', JSON.stringify(exportsObj.inject))
if (exportsObj?.name) console.log('name:', exportsObj.name)
