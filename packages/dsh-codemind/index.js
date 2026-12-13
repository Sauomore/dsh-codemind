// dsh-codemind —— Host 侧入口。
// 职责：持有一份项目结构索引，向页面提供 HTTP 通道，向 agent 提供三个工具。
import path from 'node:path'
import fs from 'node:fs'
import { codemindApp } from './lib/app.js'
import { settingsFile } from './lib/fsx.js'
import { attachHttp } from './lib/http.js'
import { registerTools } from './lib/tools.js'

export const name = 'codemind'

export function apply(ctx) {
  const log = (message) => {
    try {
      ctx.logger?.info?.(`codemind: ${message}`)
    } catch {
      /* logger 不可用时静默 */
    }
  }

  const app = new codemindApp(ctx, log)
  ctx.effect(() => () => app.dispose(), 'codemind: dispose')

  // Web 通道：没有 webServer 的 composition（headless / CLI）里插件仍然能提供工具。
  // 必须把 sessions / workingDirectory 一起注入：工作区围栏要靠它们拿到
  // “调用会话授权的工作区”，否则只能退到宿主启动目录，导致正常项目被误拒。
  ctx.inject(['webServer', 'sessions', 'workingDirectory'], (scoped) => {
    const dispose = attachHttp(scoped, app, log)
    // 一次性记录宿主确认的调用方身份形态：用于核对“当前身份”字段，
    // 避免再靠猜 peer.principal 的结构。
    try {
      const connection = scoped.get?.('connection') ?? scoped.connection
      const principal = connection?.browserPeer?.principal ?? null
      const file = path.join(path.dirname(settingsFile()), 'rpc.log')
      fs.appendFile(file, `${new Date().toISOString()} boot principal=${JSON.stringify(principal)}\n`, () => {})
    } catch {
      /* 记录失败不影响插件 */
    }
    return () => {
      try {
        dispose?.()
      } catch {
        /* ignore */
      }
    }
  })

  // 自动识别“当前对话的工作区”：插件一加载就读现有会话，并跟随新会话创建。
  // 这样即使用户还没让 agent 调用过工具，围栏也能知道该放行哪个目录。
  ctx.inject(['sessions'], (scoped) => {
    const read = (session) => {
      try {
        const cwd = session?.header?.cwd || session?.cwd || session?.workspace?.root
        if (typeof cwd === 'string' && cwd.trim()) app.rememberSession(cwd.trim())
      } catch {
        /* 会话结构不可读 */
      }
    }
    const dump = () => {
      // 把宿主实际看到的会话工作区落盘一份，排查“目录被拒”时不用猜
      try {
        const list = (scoped.sessions?.list?.() || [])
          .map((session) => session?.header?.cwd || session?.cwd || session?.workspace?.root)
          .filter((cwd) => typeof cwd === 'string' && cwd.trim())
        const file = path.join(path.dirname(settingsFile()), 'workspaces.json')
        fs.writeFileSync(file, JSON.stringify({ at: Date.now(), sessions: list, active: app.sessionCwd }, null, 2))
        log(`session workspace: ${app.sessionCwd || '(none)'} (sessions=${list.length})`)
      } catch {
        /* 诊断落盘失败不影响主流程 */
      }
    }
    try {
      const list = scoped.sessions?.list?.() || []
      for (const session of list) read(session)
      dump()
    } catch {
      /* 列表不可用 */
    }
    const off = scoped.on?.('session/created', (session) => {
      read(session)
      dump()
    })
    return () => {
      try {
        off?.()
      } catch {
        /* ignore */
      }
    }
  })

  ctx.inject(['tools'], (scoped) => {
    const dispose = registerTools(scoped, app, log)
    return () => {
      try {
        dispose?.()
      } catch {
        /* ignore */
      }
    }
  })

  log('mounted')
}
