// 文件与路径小工具：原子 JSON 读写、路径归一化、稳定哈希。
import fs from 'node:fs/promises'
import fsc from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import crypto from 'node:crypto'

export function dshHome() {
  const fromEnv = process.env.DSH_HOME
  if (typeof fromEnv === 'string' && fromEnv.trim() !== '') return path.resolve(fromEnv)
  return path.join(os.homedir(), '.dsh')
}

export function normalizePath(p) {
  if (typeof p !== 'string') return ''
  let out = p.trim().replace(/\\/g, '/')
  out = out.replace(/\/+$/, '')
  return out
}

export function isAbsolutePath(p) {
  return /^([a-zA-Z]:[\\/]|\/)/.test(String(p ?? ''))
}

/** 项目根 → 稳定短哈希（用于本机缓存目录）。 */
export function hashPath(root) {
  return crypto.createHash('sha1').update(normalizePath(root).toLowerCase()).digest('hex').slice(0, 16)
}

export function projectName(root) {
  const n = normalizePath(root)
  if (!n) return 'project'
  if (/^[a-zA-Z]:$/.test(n)) return n
  return n.split('/').filter(Boolean).pop() || 'project'
}

export function cacheDir(root) {
  return path.join(dshHome(), 'codemind', 'cache', hashPath(root))
}

export function settingsFile() {
  return path.join(dshHome(), 'codemind', 'settings.json')
}

export async function readJson(file, fallback = null) {
  try {
    const text = await fs.readFile(file, 'utf8')
    if (!text.trim()) return fallback
    return JSON.parse(text)
  } catch {
    return fallback
  }
}

export function readJsonSync(file, fallback = null) {
  try {
    const text = fsc.readFileSync(file, 'utf8')
    if (!text.trim()) return fallback
    return JSON.parse(text)
  } catch {
    return fallback
  }
}

/** 原子写：先写临时文件再 rename，避免读到半个 JSON。 */
export async function writeJson(file, value, { pretty = false } = {}) {
  const dir = path.dirname(file)
  await fs.mkdir(dir, { recursive: true })
  const tmp = path.join(dir, `.${path.basename(file)}.${process.pid}.${Date.now()}.tmp`)
  const text = pretty ? JSON.stringify(value, null, 2) + '\n' : JSON.stringify(value)
  await fs.writeFile(tmp, text, 'utf8')
  await fs.rename(tmp, file)
}

export async function exists(p) {
  try {
    await fs.access(p)
    return true
  } catch {
    return false
  }
}

export function existsSync(p) {
  try {
    fsc.accessSync(p)
    return true
  } catch {
    return false
  }
}

export async function statSafe(p) {
  try {
    return await fs.stat(p)
  } catch {
    return null
  }
}

/** 只保留文件的前 n 行（用于把代码片段喂给模型）。 */
export function headLines(text, n) {
  if (typeof text !== 'string') return ''
  const lines = text.split(/\r?\n/)
  if (lines.length <= n) return text
  return lines.slice(0, n).join('\n')
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

export function nowMs() {
  return Date.now()
}

/** 极简 glob → RegExp：支持 **、*、?、{a,b}；以 / 开头的按项目根锚定。 */
export function globToRegExp(glob) {
  const src = String(glob ?? '').trim()
  if (!src) return null
  let out = ''
  let i = 0
  const anchored = src.startsWith('/') || src.startsWith('./')
  let g = anchored ? src.replace(/^\.?\//, '') : src
  // 没有斜杠的模式在任何层级匹配
  if (!g.includes('/')) g = '**/' + g
  while (i < g.length) {
    const ch = g[i]
    if (ch === '*') {
      if (g[i + 1] === '*') {
        const next = g[i + 2]
        if (next === '/') {
          out += '(?:[^/]+/)*'
          i += 3
        } else {
          out += '.*'
          i += 2
        }
      } else {
        out += '[^/]*'
        i += 1
      }
      continue
    }
    if (ch === '?') {
      out += '[^/]'
      i += 1
      continue
    }
    if (ch === '{') {
      const end = g.indexOf('}', i)
      if (end > i) {
        const parts = g.slice(i + 1, end).split(',').map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        out += '(?:' + parts.join('|') + ')'
        i = end + 1
        continue
      }
    }
    if (ch === '\\') {
      out += '\\\\'
      i += 1
      continue
    }
    out += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    i += 1
  }
  try {
    return new RegExp('^' + out + '$', 'i')
  } catch {
    return null
  }
}

export function compileGlobs(list) {
  const out = []
  for (const g of Array.isArray(list) ? list : []) {
    const re = globToRegExp(g)
    if (re) out.push(re)
  }
  return out
}
