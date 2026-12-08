// dsh-ariadne —— Host 侧入口。
// 职责：持有一份项目结构索引，向页面提供 HTTP 通道，向 agent 提供三个工具。
import { AriadneApp } from './lib/app.js'
import { attachHttp } from './lib/http.js'
import { registerTools } from './lib/tools.js'

export const name = 'ariadne'

export function apply(ctx) {
  const log = (message) => {
    try {
      ctx.logger?.info?.(`ariadne: ${message}`)
    } catch {
      /* logger 不可用时静默 */
    }
  }

  const app = new AriadneApp(ctx, log)
  ctx.effect(() => () => app.dispose(), 'ariadne: dispose')

  // Web 通道：没有 webServer 的 composition（headless / CLI）里插件仍然能提供工具。
  ctx.inject(['webServer'], (scoped) => {
    const dispose = attachHttp(scoped, app, log)
    return () => {
      try {
        dispose?.()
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
