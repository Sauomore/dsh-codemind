import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// isTrusted 去掉 peer 参数，只做同源判定
t = t.replace(
  '/** Fetch Request 版校验（resource 路由）：同源 + 宿主会话鉴权。 */\nfunction isTrusted(request, peer) {',
  '/** Fetch Request 版同源判定（身份由 admitRequest 负责）。 */\nfunction isTrusted(request) {',
)
t = t.replace('  return true\n}\n\n', '  return true\n}\n\n', 1)

// RPC handler
t = t.replace(
  `    handler: async (req, res, peer) => {
      const authed = isTrustedNode(req, peer)
      if (!authed) {
        const cookie = req.headers['cookie']
        res.writeHead(cookie ? 403 : 401, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: cookie ? 'forbidden' : 'unauthorized' }))
        return
      }`,
  `    handler: async (req, res, peer) => {
      if (!isSameOriginOnly(req)) {
        res.writeHead(403, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: 'forbidden' }))
        return
      }
      // 身份由宿主确认：WebServer 传入的 Peer，或官方 connection.authentication 的校验结果
      const admission = await admitRequest(ctx, { headers: req.headers, signal: req.signal }, peer)
      if (!admission.peer) {
        res.writeHead(admission.rejection ?? 401, JSON_HEADERS)
        res.end(JSON.stringify({ ok: false, error: 'unauthorized' }))
        return
      }`,
)

// RPC handler 里的 dispatch 用认证后的 peer
t = t.replace('        const data = await dispatch(body, peer)', '        const data = await dispatch(body, admission.peer)')

// SSE + health
t = t.replace(
  `    resource: async (request, peer) => {
      if (!isTrusted(request, peer)) {
        return new Response('unauthorized', { status: request.headers.get('cookie') ? 403 : 401 })
      }
      return sseStream(ctx, app, request)
    },`,
  `    resource: async (request, peer) => {
      if (!isTrusted(request)) return new Response('forbidden', { status: 403 })
      const admission = await admitRequest(ctx, request, peer)
      if (!admission.peer) return new Response('unauthorized', { status: admission.rejection ?? 401 })
      return sseStream(ctx, app, request)
    },`,
)

t = t.replace(
  `    resource: async (request, peer) => {
      if (!isTrusted(request, peer)) {
        return new Response('unauthorized', { status: request.headers.get('cookie') ? 403 : 401 })
      }
      return json({`,
  `    resource: async (request, peer) => {
      if (!isTrusted(request)) return new Response('forbidden', { status: 403 })
      const admission = await admitRequest(ctx, request, peer)
      if (!admission.peer) return new Response('unauthorized', { status: admission.rejection ?? 401 })
      return json({`,
)

fs.writeFileSync(f, t, 'utf8')
console.log('三个路由已改为官方鉴权')
