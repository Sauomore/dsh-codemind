import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

const block = `/**
 * 取宿主确认的调用方身份。
 *
 * 维护者要求（#1055 第三轮）：客户端可以继续传 sessionId，
 * 但服务端必须先确认“当前身份有权访问这个会话”。
 *
 * 身份来自 handler 收到的 peer.principal（宿主认证后才有），
 * 形态在不同宿主里可能是字符串或对象，这里统一成 { kind, ... }。
 */
const principalOf = (peer) => {
  const value = peer?.principal
  if (value === undefined || value === null) return null
  if (typeof value === 'string') return { kind: value }
  if (typeof value === 'object') return value
  return null
}

/**
 * 当前身份能否访问该会话。
 *
 *  - owner：宿主主人，可访问所有存活会话
 *  - session / agent：只能访问自己，以及自己的祖先会话（子代理场景）
 *  - 其它身份：拒绝
 *
 * 会话必须真实存在，不能用伪造 id 命中。
 */
const canAccessSession = (ctx, peer, sessionId) => {
  const sessions = ctx?.sessions
  const session = typeof sessions?.get === 'function' ? sessions.get(sessionId) : null
  if (!session) return { ok: false, reason: '会话不存在' }

  const principal = principalOf(peer)
  const kind = principal?.kind
  if (kind === 'owner' || kind === 'user') return { ok: true, reason: 'owner' }

  if (kind === 'session' || kind === 'agent' || kind === 'subagent') {
    const ownId = principal?.sessionId ?? principal?.id ?? principal?.session?.id
    if (!ownId) return { ok: false, reason: '会话身份缺少 id' }
    if (ownId === sessionId) return { ok: true, reason: 'self' }
    // 允许访问自己的祖先会话（子代理读父会话）
    let cursor = session
    for (let depth = 0; cursor && depth < 16; depth++) {
      const parent = cursor.parentSession ?? cursor.header?.parentSessionId ?? cursor.header?.parent
      const parentId = typeof parent === 'string' ? parent : parent?.id
      if (!parentId) break
      if (parentId === ownId) return { ok: true, reason: 'ancestor' }
      cursor = typeof sessions.get === 'function' ? sessions.get(parentId) : null
    }
    return { ok: false, reason: '不是本会话' }
  }

  return { ok: false, reason: \`未知身份：\${kind ?? 'none'}\` }
}

`

// 插到 resolveWorkspace 之前
const anchor = '/**\n * 解析这次调用“属于哪一个工作区”。'
if (!t.includes(anchor)) { console.log('锚点未找到'); process.exit(1) }
t = t.replace(anchor, block + anchor)

// resolveWorkspace 里：拿到 sessionId 后先做身份校验
t = t.replace(
  `  // 1) 显式 sessionId
  try {
    if (typeof sessionId === 'string' && sessionId) {
      const hit = pick(sessions?.get?.(sessionId), 'sessionId')
      if (hit) return hit
    }
  } catch {
    /* 会话服务不可用 */
  }`,
  `  // 1) 显式 sessionId —— 必须先确认当前身份有权访问该会话
  try {
    if (typeof sessionId === 'string' && sessionId) {
      const verdict = canAccessSession(ctx, peer, sessionId)
      if (!verdict.ok) {
        return { denied: \`当前身份无权访问会话 \${sessionId}（\${verdict.reason}）\` }
      }
      const hit = pick(sessions?.get?.(sessionId), 'sessionId')
      if (hit) return hit
    }
  } catch {
    /* 会话服务不可用 */
  }`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('已加身份校验 canAccessSession')
