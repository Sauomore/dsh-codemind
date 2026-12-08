// 项目文件发现：受控遍历 + 优先级裁剪。
// 大仓库的策略是“先给形状，再按需深挖”，因此这里不追求解析全部文件，
// 而是在上限内挑出最有信息量的那些（浅层、源码目录、非测试、非生成物）。
import fs from 'node:fs/promises'
import path from 'node:path'
import {
  CODE_EXTENSIONS,
  EXT_LANG,
  IGNORED_DIRECTORIES,
  LOW_PRIORITY_MARKERS,
} from './defaults.js'
import { compileGlobs, globToRegExp } from './fsx.js'

const HARD_SCAN_LIMIT = 60000

function relOf(root, file) {
  return path.relative(root, file).replace(/\\/g, '/')
}

function nameOf(file) {
  return path.basename(file).toLowerCase()
}

function looksMinified(file, size) {
  const n = nameOf(file)
  if (n.endsWith('.min.js') || n.endsWith('.min.mjs') || n.endsWith('.bundle.js')) return true
  if (n.endsWith('.d.ts')) return true
  if (size > 400 * 1024 && /\.(js|mjs|cjs)$/.test(n)) return true
  return false
}

function priority(rel, depth, size) {
  // 越小越优先
  let p = depth * 10
  const lower = rel.toLowerCase()
  if (!/(^|\/)(src|app|packages|lib|core|server|client|web|api)\//.test(lower) && depth > 0) p += 12
  for (const marker of LOW_PRIORITY_MARKERS) {
    if (lower.includes(marker)) {
      p += 60
      break
    }
  }
  if (lower.startsWith('scripts/') || lower.startsWith('docs/')) p += 40
  p += Math.min(20, Math.round(size / (64 * 1024)))
  return p
}

/**
 * @param {string} root 项目根（绝对路径）
 * @param {{maxFiles?:number,maxFileBytes?:number,include?:string[],exclude?:string[]}} opts
 * @returns {Promise<{files:Array<{rel:string,abs:string,size:number,lang:string,depth:number}>,skipped:number,truncated:boolean,total:number}>}
 */
export async function walkProject(root, opts = {}) {
  const maxFiles = Number(opts.maxFiles) > 0 ? Number(opts.maxFiles) : 4000
  const maxFileBytes = Number(opts.maxFileBytes) > 0 ? Number(opts.maxFileBytes) : 512 * 1024
  const includeRes = compileGlobs(opts.include)
  const excludeRes = compileGlobs(opts.exclude)
  const extSet = new Set(CODE_EXTENSIONS)

  const candidates = []
  let skipped = 0
  let visited = 0
  let truncated = false

  const queue = [{ dir: root, depth: 0 }]
  while (queue.length > 0) {
    const { dir, depth } = queue.shift()
    let entries
    try {
      entries = await fs.readdir(dir, { withFileTypes: true })
    } catch {
      skipped++
      continue
    }
    for (const entry of entries) {
      if (visited++ > HARD_SCAN_LIMIT) {
        truncated = true
        break
      }
      const name = entry.name
      const abs = path.join(dir, name)
      if (entry.isDirectory()) {
        if (IGNORED_DIRECTORIES.has(name)) {
          skipped++
          continue
        }
        if (name.startsWith('.') && name !== '.github') {
          skipped++
          continue
        }
        if (depth >= 14) {
          skipped++
          continue
        }
        queue.push({ dir: abs, depth: depth + 1 })
        continue
      }
      if (!entry.isFile()) {
        skipped++
        continue
      }
      const ext = path.extname(name).toLowerCase()
      if (!extSet.has(ext)) continue
      const rel = relOf(root, abs)
      if (excludeRes.length && excludeRes.some((re) => re.test(rel))) {
        skipped++
        continue
      }
      if (includeRes.length && !includeRes.some((re) => re.test(rel))) {
        skipped++
        continue
      }
      candidates.push({ rel, abs, depth, name })
    }
    if (truncated) break
  }

  const files = []
  for (const cand of candidates) {
    let stat
    try {
      stat = await fs.stat(cand.abs)
    } catch {
      skipped++
      continue
    }
    if (!stat.isFile() || stat.size === 0) {
      skipped++
      continue
    }
    if (stat.size > maxFileBytes || looksMinified(cand.name, stat.size)) {
      skipped++
      continue
    }
    files.push({
      rel: cand.rel,
      abs: cand.abs,
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      depth: cand.depth,
      lang: EXT_LANG[path.extname(cand.name).toLowerCase()] || 'js',
      priority: priority(cand.rel, cand.depth, stat.size),
    })
  }

  files.sort((a, b) => (a.priority - b.priority) || (a.rel.length - b.rel.length) || a.rel.localeCompare(b.rel))
  const kept = files.slice(0, maxFiles)
  kept.sort((a, b) => a.rel.localeCompare(b.rel))

  return {
    files: kept,
    total: candidates.length,
    skipped,
    truncated: truncated || files.length > maxFiles,
  }
}

/** 读取清单文件（package.json / pyproject.toml / requirements.txt）用于技术栈识别。
 *  单仓库 / monorepo 都要吃得下：根目录之外再下探两层。 */
export async function readManifests(root) {
  const out = {}
  const MANIFEST_NAMES = new Set([
    'package.json',
    'pnpm-workspace.yaml',
    'pyproject.toml',
    'requirements.txt',
    'manage.py',
    'next.config.js',
    'next.config.mjs',
    'next.config.ts',
    'vite.config.ts',
    'vite.config.js',
    'tsconfig.json',
  ])

  const readOne = async (abs, rel) => {
    try {
      const stat = await fs.stat(abs)
      if (!stat.isFile() || stat.size > 512 * 1024) return
      out[rel] = await fs.readFile(abs, 'utf8')
    } catch {
      /* 不存在 */
    }
  }

  for (const name of MANIFEST_NAMES) await readOne(path.join(root, name), name)

  const queue = [{ dir: root, depth: 0 }]
  while (queue.length > 0) {
    const { dir, depth } = queue.shift()
    if (depth >= 2) continue
    let entries
    try {
      entries = await fs.readdir(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      if (IGNORED_DIRECTORIES.has(entry.name)) continue
      if (entry.name.startsWith('.')) continue
      const abs = path.join(dir, entry.name)
      const rel = path.relative(root, abs).replace(/\\/g, '/')
      for (const name of MANIFEST_NAMES) {
        if (name === 'tsconfig.json' || name === 'package.json' || name === 'pyproject.toml' || name === 'requirements.txt') {
          await readOne(path.join(abs, name), `${rel}/${name}`)
        }
      }
      queue.push({ dir: abs, depth: depth + 1 })
    }
  }
  return out
}

export function matchAnyGlob(globs, rel) {
  const res = compileGlobs(globs)
  return res.some((re) => re.test(rel))
}

export { globToRegExp }
