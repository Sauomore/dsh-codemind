// 扫描编排：发现文件 → 分语言解析 → 归一化成 facts。
// facts 是“可重复生成的事实层”，AI 的增删改放在 overlay 里叠加，两者分开存。
import fs from 'node:fs/promises'
import path from 'node:path'
import zlib from 'node:zlib'
import { readManifests, walkProject } from './walk.js'
import { parseTsFile, resolveImport, nextRouteOf } from './parse/ts.js'
import { parsePythonFiles, pythonStatus } from './parse/py.js'
import { cacheDir, normalizePath, projectName, writeJson } from './fsx.js'
import { VIEW_FALLBACK_TITLES } from './defaults.js'

const RESOLVE_EXTS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.py', '.json']

const FRAMEWORK_NAMES = {
  react: 'React',
  'react-dom': 'React DOM',
  next: 'Next.js',
  vue: 'Vue',
  nuxt: 'Nuxt',
  svelte: 'Svelte',
  '@sveltejs/kit': 'SvelteKit',
  angular: 'Angular',
  '@angular/core': 'Angular',
  express: 'Express',
  koa: 'Koa',
  fastify: 'Fastify',
  '@nestjs/core': 'NestJS',
  hono: 'Hono',
  'react-router': 'React Router',
  'react-router-dom': 'React Router',
  '@tanstack/react-router': 'TanStack Router',
  redux: 'Redux',
  '@reduxjs/toolkit': 'Redux Toolkit',
  zustand: 'Zustand',
  jotai: 'Jotai',
  recoil: 'Recoil',
  'mobx': 'MobX',
  'react-query': 'React Query',
  '@tanstack/react-query': 'TanStack Query',
  swr: 'SWR',
  axios: 'axios',
  prisma: 'Prisma',
  '@prisma/client': 'Prisma',
  mongoose: 'Mongoose',
  sequelize: 'Sequelize',
  typeorm: 'TypeORM',
  drizzle: 'Drizzle',
  'drizzle-orm': 'Drizzle',
  tailwindcss: 'Tailwind CSS',
  vite: 'Vite',
  webpack: 'Webpack',
  electron: 'Electron',
  typescript: 'TypeScript',
}

const PY_FRAMEWORKS = [
  [/fastapi/i, 'FastAPI'],
  [/flask/i, 'Flask'],
  [/django/i, 'Django'],
  [/sqlalchemy/i, 'SQLAlchemy'],
  [/pydantic/i, 'Pydantic'],
  [/celery/i, 'Celery'],
  [/pytest/i, 'pytest'],
  [/uvicorn/i, 'Uvicorn'],
]

function yieldToLoop() {
  return new Promise((resolve) => setImmediate(resolve))
}

function detectStack(manifests) {
  const stack = []
  const seen = new Set()
  const push = (name) => {
    if (!name || seen.has(name)) return
    seen.add(name)
    stack.push({ name })
  }
  let sawNode = false
  for (const [rel, text] of Object.entries(manifests)) {
    if (!rel.endsWith('package.json')) continue
    try {
      const pkg = JSON.parse(text)
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) }
      sawNode = true
      for (const dep of Object.keys(deps)) {
        const label = FRAMEWORK_NAMES[dep]
        if (label) push(label)
      }
    } catch {
      /* 忽略坏 package.json */
    }
  }
  if (sawNode) push('Node.js')
  const pyText = Object.entries(manifests)
    .filter(([rel]) => rel.endsWith('pyproject.toml') || rel.endsWith('requirements.txt'))
    .map(([, text]) => text)
    .join('\n')
  if (pyText.trim()) {
    for (const [re, label] of PY_FRAMEWORKS) if (re.test(pyText)) push(label)
    push('Python')
  }
  return stack.slice(0, 14)
}

function joinUrl(...parts) {
  const segments = []
  for (const part of parts) {
    if (!part) continue
    for (const segment of String(part).split('/')) if (segment) segments.push(segment)
  }
  return '/' + segments.join('/')
}

/** 把 FastAPI / Flask 的 router 前缀与 include_router 前缀拼回完整路径。 */
function applyPythonRoutePrefixes(modules) {
  for (const [, mod] of Object.entries(modules)) {
    if (!mod || mod.lang !== 'py') continue
    const prefixes = mod.router_prefixes || []
    for (const route of mod.routes || []) {
      const hit = prefixes.find((item) => item.var === route.router)
      if (hit && hit.prefix) route.path = joinUrl(hit.prefix, route.path)
    }
  }
  const byRel = new Set(Object.keys(modules))
  const pyByBase = new Map()
  for (const rel of Object.keys(modules)) {
    if (!rel.endsWith('.py')) continue
    const base = rel.split('/').pop().replace(/\.py$/, '')
    if (!pyByBase.has(base)) pyByBase.set(base, rel)
  }
  const applied = new Set()
  for (const [, mod] of Object.entries(modules)) {
    if (!mod || mod.lang !== 'py' || !mod.includes?.length) continue
    for (const include of mod.includes) {
      const target = String(include.target || '')
      const head = target.split('.')[0]
      if (!head || !include.prefix) continue
      let targetRel = null
      for (const imp of mod.imports || []) {
        if (!imp || !imp.from) continue
        const names = (imp.names || []).map((n) => n.name)
        if (names.includes(head)) {
          const candidate = String(imp.from).replace(/\./g, '/') + '/' + head + '.py'
          if (byRel.has(candidate)) {
            targetRel = candidate
            break
          }
        }
        if (!String(imp.from).startsWith('.') && String(imp.from).split('.').pop() === head) {
          const candidate = String(imp.from).replace(/\./g, '/') + '.py'
          if (byRel.has(candidate)) {
            targetRel = candidate
            break
          }
        }
      }
      if (!targetRel) targetRel = pyByBase.get(head) || null
      if (!targetRel || applied.has(targetRel)) continue
      const targetMod = modules[targetRel]
      if (!targetMod?.routes?.length) continue
      for (const route of targetMod.routes) route.path = joinUrl(include.prefix, route.path)
      applied.add(targetRel)
    }
  }
}

function buildResolver(root, files) {
  const byRel = new Set(files.map((f) => f.rel))
  return (fromRel, spec) => {
    if (!spec) return null
    if (spec.startsWith('.')) {
      const base = resolveImport(fromRel, spec)
      if (!base) return null
      const candidates = [base]
      for (const ext of RESOLVE_EXTS) candidates.push(base + ext)
      for (const ext of RESOLVE_EXTS) candidates.push(`${base}/index${ext}`)
      candidates.push(base.replace(/\.(js|mjs|cjs)$/, '.ts'))
      candidates.push(base.replace(/\.(js|mjs|cjs)$/, '.tsx'))
      for (const c of candidates) if (byRel.has(c)) return c
      return null
    }
    if (spec.startsWith('/')) {
      const c = spec.slice(1)
      if (byRel.has(c)) return c
      return null
    }
    // Python: 绝对模块名 → 文件
    if (spec.includes('.')) {
      const asPath = spec.replace(/\./g, '/')
      for (const ext of ['.py', '/__init__.py']) {
        if (byRel.has(asPath + ext)) return asPath + ext
      }
    } else {
      for (const ext of ['.py']) if (byRel.has(spec + ext)) return spec + ext
    }
    // tsconfig 路径别名（@/xxx）
    if (spec.startsWith('@/') || spec.startsWith('~/')) {
      const rest = spec.slice(2)
      for (const prefix of ['src/', 'app/', '']) {
        for (const ext of RESOLVE_EXTS) {
          const c = prefix + rest + ext
          if (byRel.has(c)) return c
        }
      }
    }
    return null
  }
}

const NON_ENTRY_DIRS = /(^|\/)(types?|typings|interfaces|utils?|helpers?|lib|constants?|hooks?|store|stores|assets?|styles?|mocks?|fixtures?|i18n|locales?)\//

function entrypointOf(rel, lang, parsed) {
  const lower = rel.toLowerCase()
  if (NON_ENTRY_DIRS.test(lower)) return null
  if (lang === 'py') {
    if (parsed?.entry) return 'main'
    if (/(^|\/)(main|app|server|manage|wsgi|asgi|cli)\.py$/.test(lower)) return 'entry'
    return null
  }
  if (/(^|\/)(index|main|app|server|cli|entry|bootstrap)\.(t|j)sx?$/.test(lower)) {
    const depth = lower.split('/').length - 1
    const name = lower.split('/').pop()
    if (depth <= 2 || /^(main|app|index|server)\.(t|j)sx?$/.test(name)) return 'entry'
  }
  if (/(^|\/)app\/(page|layout|route)\.(t|j)sx?$/.test(lower)) return 'page'
  if (/(^|\/)pages\/_(app|document)\.(t|j)sx?$/.test(lower)) return 'app-shell'
  return null
}

export async function scanProject({ root, settings, onProgress = () => {} }) {
  const startedAt = Date.now()
  const analysis = settings?.analysis || {}
  onProgress({ phase: 'discover', message: '扫描文件' })
  const walked = await walkProject(root, {
    maxFiles: analysis.maxFiles,
    maxFileBytes: analysis.maxFileBytes,
    include: analysis.include,
    exclude: analysis.exclude,
  })
  const manifests = await readManifests(root)
  const files = walked.files
  const pyEnabled = analysis.python !== false
  const tsFiles = files.filter((f) => f.lang !== 'py')
  const pyFiles = pyEnabled ? files.filter((f) => f.lang === 'py') : []

  const modules = {}
  let tsError = null
  let parsedCount = 0

  for (let i = 0; i < tsFiles.length; i++) {
    const file = tsFiles[i]
    if (i % 40 === 0) {
      onProgress({ phase: 'parse', done: parsedCount, total: files.length, file: file.rel, message: '解析 TypeScript / JavaScript' })
      await yieldToLoop()
    }
    try {
      const text = await fs.readFile(file.abs, 'utf8')
      const parsed = parseTsFile(file.rel, text, file.lang)
      modules[file.rel] = { ...parsed, size: file.size, depth: file.depth }
      parsedCount++
    } catch (error) {
      modules[file.rel] = { rel: file.rel, lang: file.lang, error: String(error?.message ?? error), imports: [], exports: [], symbols: [], routes: [], calls: [], data: [], components: [] }
    }
  }

  let pyEngine = { engine: 'off', python: null }
  if (pyFiles.length > 0) {
    onProgress({ phase: 'parse', done: parsedCount, total: files.length, message: '解析 Python' })
    await yieldToLoop()
    const status = pythonStatus()
    const parsedPy = await parsePythonFiles(pyFiles)
    pyEngine = { engine: parsedPy.engine, python: parsedPy.python || status.version || null, error: parsedPy.error || null }
    for (const parsed of parsedPy.files) {
      const src = pyFiles.find((f) => f.rel === parsed.rel)
      modules[parsed.rel] = { ...parsed, size: src?.size ?? 0, depth: src?.depth ?? 0 }
      parsedCount++
    }
  }

  onProgress({ phase: 'facts', message: '构建事实层', done: parsedCount, total: files.length })

  const resolve = buildResolver(root, files)
  const moduleImports = {}
  const reverseImports = {}
  const importBindings = {}
  const unresolved = new Set()
  for (const file of files) {
    const mod = modules[file.rel]
    if (!mod) continue
    const resolved = []
    const bindings = {}
    for (const imp of mod.imports || []) {
      if (!imp || typeof imp.from !== 'string') continue
      let target = null
      if (imp.from.startsWith('.') || imp.from.startsWith('@/') || imp.from.startsWith('~/') || (!file.lang.includes('py') && imp.from.includes('.') && /^[a-z0-9_]+(\.[a-z0-9_]+)+$/i.test(imp.from) && file.lang === 'py')) {
        target = resolve(file.rel, imp.from)
      } else if (file.lang === 'py') {
        target = resolve(file.rel, imp.from)
      }
      if (target) {
        if (!resolved.includes(target)) resolved.push(target)
        if (!reverseImports[target]) reverseImports[target] = []
        if (!reverseImports[target].includes(file.rel)) reverseImports[target].push(file.rel)
        for (const name of imp.names || []) {
          if (name && name.name) bindings[name.name] = target
        }
        if (imp.kind === 'require' || imp.kind === 'dynamic') bindings['*' + imp.from] = target
      } else if (imp.from.startsWith('.')) {
        unresolved.add(`${file.rel} -> ${imp.from}`)
      }
    }
    moduleImports[file.rel] = resolved
    importBindings[file.rel] = bindings
  }

  const stack = detectStack(manifests)
  const isNext = stack.some((item) => item.name === 'Next.js')

  const counts = {
    files: files.length,
    parsed: parsedCount,
    ts: tsFiles.length,
    py: pyFiles.length,
    loc: 0,
    modules: Object.keys(modules).length,
    functions: 0,
    components: 0,
    classes: 0,
    routes: 0,
    requests: 0,
    dataOps: 0,
  }
  applyPythonRoutePrefixes(modules)
  const entrypoints = []
  const routes = []
  for (const file of files) {
    const mod = modules[file.rel]
    if (!mod) continue
    counts.loc += mod.loc || 0
    // Next 的约定式路由只对 Next 项目生效，避免把随便一个 pages/ 目录当成路由
    if (isNext && !file.lang.includes('py')) {
      const nextRoute = nextRouteOf(file.rel)
      if (nextRoute) {
        mod.routes = [...(mod.routes || []), { ...nextRoute, component: null, line: 1, file: file.rel }]
      }
    }
    for (const sym of mod.symbols || []) {
      if (sym.kind === 'function' || sym.kind === 'method') counts.functions++
      else if (sym.kind === 'class') counts.classes++
      else if (sym.kind === 'component') counts.components++
    }
    for (const comp of mod.components || []) {
      if (!mod.symbols?.some((s) => s.kind === 'component' && s.name === comp.name)) counts.components++
    }
    for (const route of mod.routes || []) {
      counts.routes++
      routes.push({ ...route, file: file.rel, module: file.rel })
    }
    for (const d of mod.data || []) {
      if (d.kind === 'http' || d.kind === 'request') counts.requests++
      else counts.dataOps++
    }
    const entry = entrypointOf(file.rel, file.lang, mod)
    if (entry) entrypoints.push({ rel: file.rel, kind: entry, label: file.rel.split('/').pop() })
  }

  const facts = {
    version: 3,
    root: normalizePath(root),
    name: projectName(root),
    scannedAt: Date.now(),
    durationMs: Date.now() - startedAt,
    files: files.map((f) => ({ rel: f.rel, lang: f.lang, size: f.size, depth: f.depth, loc: modules[f.rel]?.loc || 0 })),
    modules,
    moduleImports,
    reverseImports,
    importBindings,
    unresolved: [...unresolved].slice(0, 200),
    manifests: Object.keys(manifests),
    stack,
    counts,
    entrypoints: entrypoints.slice(0, 60),
    routes,
    engine: {
      ts: 'typescript-syntax',
      py: pyEngine.engine,
      pyVersion: pyEngine.python,
      pyError: pyEngine.error,
      truncated: walked.truncated,
      skipped: walked.skipped,
      total: walked.total,
    },
    viewIds: Object.keys(VIEW_FALLBACK_TITLES),
  }

  await saveFacts(root, facts).catch(() => {})
  onProgress({ phase: 'done', message: '完成', done: files.length, total: files.length })
  return facts
}

export function factsFile(root) {
  return path.join(cacheDir(root), 'facts.json.gz')
}

export async function saveFacts(root, facts) {
  const gz = zlib.gzipSync(Buffer.from(JSON.stringify(facts), 'utf8'), { level: 6 })
  const file = factsFile(root)
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, gz)
  await writeJson(path.join(cacheDir(root), 'meta.json'), {
    root: facts.root,
    scannedAt: facts.scannedAt,
    durationMs: facts.durationMs,
    counts: facts.counts,
    stack: facts.stack,
    engine: facts.engine,
  })
}

export async function loadFacts(root) {
  try {
    const gz = await fs.readFile(factsFile(root))
    const json = zlib.gunzipSync(gz).toString('utf8')
    const facts = JSON.parse(json)
    if (!facts || facts.version !== 3) return null
    return facts
  } catch {
    return null
  }
}
