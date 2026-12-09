// 打包浏览器侧 bundle：client/src/index.tsx → client/client.js
// 产物必须是 DSH 客户端模块系统认识的形态：window.__ModuleLoader__.load({id, factory})。
import { build, context } from 'esbuild'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const pkgRoot = path.resolve(here, '..')
const outFile = path.join(pkgRoot, 'client', 'client.js')
const watch = process.argv.includes('--watch') || process.argv.includes('-w')
const minify = !process.argv.includes('--no-minify')

const options = {
  entryPoints: [path.join(here, 'src', 'index.tsx')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome114'],
  // 宿主模块表里已有的包一律 external，避免出现第二份 React
  external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
  loader: { '.css': 'text' },
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  write: false,
  minify,
  legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
}

function wrap(code) {
  // 外层兜底：工厂函数一进来就 try，任何加载期/apply 期异常都会回传给 Host，
  // 这样「插件静默消失」时还能在 /codemind/health 里看到原因。
  return `window.__ModuleLoader__.load({id:"dsh-codemind",factory:function(require){
  var __report = function (stage, error) {
    try {
      var text = String((error && (error.stack || error.message)) || error || "");
      fetch("/codemind/rpc", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ cmd: "client-error", stage: stage, error: text.slice(0, 4000) }) }).catch(function () {});
    } catch (_) {}
  };
  __report("factory-enter", "");
  try {
    var module={exports:{}};var exports=module.exports;var React=require("react");
${code}
    var __apply = module.exports && module.exports.apply;
    if (typeof __apply === "function" && !__apply.__wrapped) {
      var __orig = __apply;
      var __wrapped = function (ctx) {
        __report("apply-enter", "");
        try { return __orig(ctx); } catch (error) { __report("apply", error); throw error; }
      };
      __wrapped.__wrapped = true;
      module.exports.apply = __wrapped;
    }
    return module.exports;
  } catch (error) {
    __report("factory", error);
    throw error;
  }
}});\n`
}

async function emit(result) {
  const file = result.outputFiles?.find((f) => f.path.endsWith('.js')) || result.outputFiles?.[0]
  if (!file) throw new Error('esbuild 没有产出 JS')
  await mkdir(path.dirname(outFile), { recursive: true })
  await writeFile(outFile, wrap(file.text), 'utf8')
  const kb = (Buffer.byteLength(file.text, 'utf8') / 1024).toFixed(0)
  console.log(`[codemind] client bundled → ${path.relative(process.cwd(), outFile)} (${kb} KB)`)
}

if (watch) {
  const ctxBuild = await context(options)
  await ctxBuild.watch()
  console.log('[codemind] watching client/src …')
} else {
  await emit(await build(options))
}
