import fs from 'node:fs'

const f = 'packages/dsh-codemind/lib/http.js'
let t = fs.readFileSync(f, 'utf8')

// 顶部注释同步为官方鉴权
t = t.replace(
  /\/\/ 鉴权（2026-12 依 polang233 的要求加固）：[\s\S]*?\/\/ 这是未授权访问，已修掉。/,
  `// 鉴权（DSH 0.3.0+ 官方方式）：
//   1) 路由声明 auth: 'required'，由 WebServer 完成 Host/Origin 与凭据校验，
//      通过后把已准入的 Peer 作为第三个参数交给 handler；
//   2) 没有 Peer 时（非 WebServer 载体）调用 connection.authentication.authenticate()，
//      与宿主使用同一套凭据验证，插件不再自己读 cookie；
//   3) 身份用于会话访问控制：owner 可访问存活会话，会话身份仅限自身/祖先；
//   4) 任何读盘的命令都必须落在“调用会话的工作区”之内。`,
)

// 同源注释里提到 hasHostAuth，改掉
t = t.replace('// 由 hasHostAuth 判断；这里只决定“同源”这一维。', '// 身份由 admitRequest 判断；这里只决定“同源”这一维。')

fs.writeFileSync(f, t, 'utf8')
console.log('注释已同步')
