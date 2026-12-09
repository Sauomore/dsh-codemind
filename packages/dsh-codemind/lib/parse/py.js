// Python 解析的调度层：优先用真实 CPython 的 ast 模块（准确），
// 找不到解释器时退化为正则近似解析（仍能给出导入/定义/路由）。
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { dshHome } from '../fsx.js'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const SCRIPT = path.join(HERE, 'py_ast.py')

let cachedPython = undefined

function candidatePaths() {
  const out = []
  const env = process.env
  for (const key of ['DSH_PYTHON', 'CODEMIND_PYTHON', 'PYTHON', 'PYTHON3']) {
    if (env[key] && env[key].trim()) out.push(env[key].trim())
  }
  // DSH 自带运行时（若存在）
  try {
    const root = path.join(dshHome(), 'dsh-runtimes')
    for (const name of fs.readdirSync(root)) {
      const base = path.join(root, name, 'dependencies', 'python')
      const candidates = [
        path.join(base, 'python.exe'),
        path.join(base, 'bin', 'python3'),
        path.join(base, 'bin', 'python'),
        path.join(base, 'python3.exe'),
      ]
      for (const c of candidates) if (fs.existsSync(c)) out.push(c)
    }
  } catch {
    /* 常用位置不存在 */
  }
  out.push('python3', 'python')
  return [...new Set(out)]
}

function probe(cmd) {
  try {
    const r = spawnSync(cmd, ['-c', 'import sys,ast,json;sys.stdout.write(sys.version.split()[0])'], {
      timeout: 8000,
      windowsHide: true,
      encoding: 'utf8',
    })
    if (r.status === 0 && /\d+\.\d+/.test(String(r.stdout))) return String(r.stdout).trim()
  } catch {
    /* 继续 */
  }
  return null
}

export function findPython() {
  if (cachedPython !== undefined) return cachedPython
  for (const cmd of candidatePaths()) {
    const version = probe(cmd)
    if (version) {
      cachedPython = { cmd, version }
      return cachedPython
    }
  }
  cachedPython = null
  return null
}

function runPython(python, files, timeoutMs) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ files: files.map((f) => ({ abs: f.abs, rel: f.rel })) })
    const child = spawn(python.cmd, [SCRIPT], { windowsHide: true })
    let out = ''
    let err = ''
    const timer = setTimeout(() => {
      try {
        child.kill()
      } catch {
        /* already gone */
      }
      reject(new Error('python parser timed out'))
    }, timeoutMs)
    child.stdout.setEncoding('utf8')
    child.stderr.setEncoding('utf8')
    child.stdout.on('data', (d) => {
      out += d
    })
    child.stderr.on('data', (d) => {
      err += d
    })
    child.on('error', (e) => {
      clearTimeout(timer)
      reject(e)
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      if (code !== 0) {
        reject(new Error(`python parser exited ${code}: ${err.slice(0, 400)}`))
        return
      }
      try {
        const parsed = JSON.parse(out)
        resolve(parsed.files || [])
      } catch (e) {
        reject(new Error(`python parser output unreadable: ${e.message}`))
      }
    })
    child.stdin.on('error', () => {})
    child.stdin.end(payload, 'utf8')
  })
}

/** 正则兜底：没有解释器时也能给出 imports / def / class / 路由。 */
export function parsePythonRegex(rel, text) {
  const lines = text.split(/\r?\n/)
  const out = {
    rel,
    lang: 'py',
    loc: lines.length,
    imports: [],
    exports: [],
    symbols: [],
    components: [],
    routes: [],
    calls: [],
    handlers: [],
    data: [],
    jsxRefs: [],
    hooks: [],
    doc: '',
    approx: true,
  }
  let currentOwner = '__module__'
  let decorators = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const lineNo = i + 1
    let m = /^\s*(?:from\s+([\w.]+)\s+import\s+(.+))$/.exec(line)
    if (m && !/^\)$/.test(m[2].trim())) {
      out.imports.push({ from: m[1], names: [], line: lineNo, kind: 'from' })
      continue
    }
    m = /^\s*import\s+([\w.]+)/.exec(line)
    if (m) {
      out.imports.push({ from: m[1], names: [], line: lineNo, kind: 'import' })
      continue
    }
    m = /^\s*@(\w+)\.(get|post|put|patch|delete|route)\(\s*["']([^"']+)["']/.exec(line)
    if (m) {
      out.routes.push({ path: m[3], kind: m[1] === 'app' || m[1] === 'router' || m[1] === 'api' ? 'fastapi' : m[1], line: lineNo, file: rel, methods: [m[2].toUpperCase()] })
      continue
    }
    m = /^\s*@(\w[\w.]*)\s*$/.exec(line)
    if (m) {
      decorators.push(m[1])
      continue
    }
    m = /^\s*(async\s+)?def\s+(\w+)\s*\(/.exec(line)
    if (m) {
      currentOwner = m[2]
      const exported = !m[2].startsWith('_')
      out.symbols.push({ name: m[2], kind: 'function', line: lineNo, exported, async: !!m[1] })
      if (exported) out.exports.push({ name: m[2], kind: 'function', line: lineNo })
      if (decorators.length) out.symbols[out.symbols.length - 1].decorators = decorators.slice()
      decorators = []
      const calls = []
      out.calls.push({ owner: currentOwner, line: lineNo, calls })
      continue
    }
    m = /^\s*class\s+(\w+)/.exec(line)
    if (m) {
      currentOwner = m[1]
      out.symbols.push({ name: m[1], kind: 'class', line: lineNo, exported: !m[1].startsWith('_') })
      continue
    }
    const callRe = /(\w[\w.]*)\s*\(/g
    let cm
    while ((cm = callRe.exec(line))) {
      const name = cm[1].split('.').pop()
      if (['if', 'for', 'while', 'return', 'def', 'class', 'with', 'elif', 'assert', 'print'].includes(name)) continue
      const owner = out.calls.find((c) => c.owner === currentOwner)
      if (owner && owner.calls.length < 400) owner.calls.push({ name, receiver: '', line: lineNo })
      if (name === 'getenv' || /\benviron\b/.test(cm[1])) out.data.push({ kind: 'env', target: cm[1], line: lineNo })
      if (['requests', 'httpx', 'aiohttp'].some((h) => cm[1].startsWith(h))) out.data.push({ kind: 'http', target: cm[1], line: lineNo })
    }
  }
  return out
}

/**
 * 批量解析 Python 文件。
 * @returns {Promise<{files:object[], engine:'ast'|'regex', python?:string, error?:string}>}
 */
export async function parsePythonFiles(files) {
  if (!files.length) return { files: [], engine: 'ast' }
  const python = findPython()
  if (!python) {
    return {
      files: files.map((f) => {
        try {
          return parsePythonRegex(f.rel, fs.readFileSync(f.abs, 'utf8'))
        } catch (e) {
          return { rel: f.rel, lang: 'py', error: String(e?.message ?? e) }
        }
      }),
      engine: 'regex',
      error: 'no python interpreter found',
    }
  }
  try {
    const parsed = await runPython(python, files, 120000)
    return { files: parsed, engine: 'ast', python: python.version }
  } catch (error) {
    return {
      files: files.map((f) => {
        try {
          return parsePythonRegex(f.rel, fs.readFileSync(f.abs, 'utf8'))
        } catch (e) {
          return { rel: f.rel, lang: 'py', error: String(e?.message ?? e) }
        }
      }),
      engine: 'regex',
      error: String(error?.message ?? error),
    }
  }
}

export function pythonStatus() {
  const p = findPython()
  return p ? { available: true, version: p.version, cmd: p.cmd } : { available: false }
}

export { SCRIPT as PY_SCRIPT }
