import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 1) 删掉手写的 cookie 探测（官方已提供 connection.authentication）
t = t.replace(
  "const DSH_AUTH_COOKIE_RE = /(?:^|;\\s*)dsh-auth-[^=]+=/",
  "// 官方鉴权：DSH 0.3.0 起由 connection.authentication 统一验证凭据，\n// 插件自己的路由也走它，不再手写 cookie 探测。\nconst REJECTION_UNAUTHORIZED = 401\nconst REJECTION_UNAVAILABLE = 503",
)

// 2) 用官方 authenticate() 替换 hasHostAuth
const oldHas = t.slice(t.indexOf('function hasHostAuth(req, peer) {'), t.indexOf('/** Node 版同源校验'))
if (!oldHas) { console.log('hasHostAuth 未找到'); process.exit(1) }

const newHas = `/**
 * 走官方的连接鉴权（DSH 0.3.0+）。
 *
 * 路由声明 auth: 'required' 后，WebServer 已经完成准入并把 Peer 作为第三个参数传入，
 * 这时直接用它；没有 Peer 时（非 WebServer 载体、或更早的宿主）调用
 * ctx.connection.authentication.authenticate(request)，与宿主使用同一套凭据校验。
 *
 * 两层都拿不到身份就拒绝，绝不自己猜 cookie。
 */
async function admitRequest(ctx, request, peer) {
  if (peer !== undefined && peer !== null) return { peer, via: 'webserver' }

  const connection = ctx?.get?.('connection') ?? ctx?.connection
  const authentication = connection?.authentication
  if (typeof authentication?.authenticate === 'function') {
    try {
      const result = authentication.authenticate(request)
      if (result?.peer && !result.peer.signal?.aborted) return { peer: result.peer, via: 'authentication' }
      return { rejection: result?.rejection ?? REJECTION_UNAUTHORIZED }
    } catch {
      return { rejection: REJECTION_UNAVAILABLE }
    }
  }

  return { rejection: REJECTION_UNAUTHORIZED }
}

`

t = t.replace(oldHas, newHas)

// 3) 同源检查保留（Host/Origin 防护），但鉴权交给官方
t = t.replace(
  `/** 鉴权 + 同源一起判。 */
function isTrustedNode(req, peer) {
  return isSameOriginNode(req) && hasHostAuth(req, peer)
}`,
  `/** 同源判定；身份由 admitRequest 依据官方鉴权结果给出。 */
function isSameOriginOnly(req) {
  return isSameOriginNode(req)
}`,
)
t = t.replace(
  `  return hasHostAuth(request, peer)
}`,
  `  return true
}`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('hasHostAuth 已替换为 admitRequest；同源检查保留')
