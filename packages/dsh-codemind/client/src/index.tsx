// codemind 的浏览器侧入口：注册五个扩展点 + 一份样式 + 一条 Host 通道。
import * as React from 'react'
import rfCss from '@xyflow/react/dist/style.css'
import ownCss from './styles.css'
import { codemindStore, rpc, type State } from './bridge'
import { MainPage, InlinePage, RightPane, SidebarIcon } from './shell'
import { SettingsSection } from './settings'
import { CodeMindMark } from './icons'
import { Btn } from './ui'
import { Markdown } from './md'
import { detectLang, makeT } from './i18n'

const NS = 'codemind'
const PANEL_ID = 'codemind'
const VIEW_TAB_ID = 'codemind'
const TAB_KIND = 'codemind-structure'
const TAB_TYPE_ID = 'dsh-codemind/structure'

const CSS_TEXT = `${String(rfCss)}\n${String(ownCss)}`

const LOCALE = {
  zh: {
    nav: 'CodeMind',
    viewTab: 'CM授权',
    settingsSection: 'CodeMind',
    settingsDescription: '项目结构图：交互层、代码逻辑、流程与数据流',
    rightTitle: '结构速览',
  },
  en: {
    nav: 'CodeMind',
    viewTab: 'CM Authorize',
    settingsSection: 'CodeMind',
    settingsDescription: 'Project structure graphs: interaction, logic, flow and data',
    rightTitle: 'Structure',
  },
}

export const inject = ['slots', 'locale']

function encodePath(p: string) {
  return p
    .replace(/\\/g, '/')
    .split('/')
    .filter((s) => s.length > 0)
    .map((segment) => encodeURIComponent(segment).replace(/%3A/gi, ':'))
    .join('/')
}

export function apply(ctx: any) {
  const store = new codemindStore()

  // 每一步都记账：某个扩展点注册失败时，页面仍然能用，但要把原因回报给 Host，
  // 否则插件会「静默消失」，排查只能靠猜。
  const report: { steps: string[]; errors: { step: string; message: string }[]; href?: string } = { steps: [], errors: [] }
  const track = <T,>(name: string, run: () => T, fallback: T): T => {
    try {
      const value = run()
      report.steps.push(name)
      return value
    } catch (error: any) {
      report.errors.push({ step: name, message: String(error?.message ?? error) })
      return fallback
    }
  }
  const sendReport = () => {
    try {
      report.href = typeof location !== 'undefined' ? `${location.origin}${location.pathname}` : ''
      rpc('client-report', { report, ua: typeof navigator !== 'undefined' ? navigator.userAgent : '' }).catch(() => {})
    } catch {
      /* 上报失败不影响功能 */
    }
  }
  const fx = (name: string, body: () => any, label: string) => track(name, () => ctx.effect(body, label), () => {})

  track('locale', () => ctx.effect(() => ctx.locale.register(NS, LOCALE), 'codemind: locale dictionaries'), () => {})
  const t = ctx.locale.bind(NS)

  // 样式：随插件卸载一起移除
  fx('styles', () => {
    const element = document.createElement('style')
    element.setAttribute('data-codemind-style', '1')
    element.textContent = CSS_TEXT
    document.head.appendChild(element)
    return () => {
      try {
        element.remove()
      } catch {
        /* 已被移除 */
      }
    }
  }, 'codemind: styles')

  // Host 通道（SSE + RPC）。页面本身不存业务状态。
  fx('bridge', () => {
    store.boot()
    return () => store.dispose()
  }, 'codemind: host bridge')

  const hostLanguage = (): string => {
    try {
      const locale = ctx.locale
      const candidates = [
        typeof locale.get === 'function' ? locale.get() : undefined,
        typeof locale.current === 'function' ? locale.current() : undefined,
        locale.language,
        locale.locale,
        locale.preference,
      ]
      for (const value of candidates) {
        if (typeof value === 'string' && value.trim()) return value
      }
    } catch {
      /* ignore */
    }
    return document.documentElement.lang || 'zh'
  }

  const openPanel = () => {
    try {
      ctx.layout?.selectPanel?.(PANEL_ID)
    } catch {
      /* 面板尚未注册 */
    }
  }

  const openRightTab = () => {
    try {
      ctx.get?.('sidebarRight')?.openTab?.(TAB_KIND)
    } catch {
      /* 右栏不可用 */
    }
  }

  const copy = (text: string) => {
    try {
      navigator.clipboard?.writeText(text)
      store.toast('已复制')
    } catch {
      /* 剪贴板不可用 */
    }
  }

  const api = {
    scan: () => store.scan(),
    setView: (view: string) => store.setView(view),
    activate: (root: string) => store.activate(root),
    selectNode: (id: string | null) => store.selectNode(id),
    interpret: (target: { view?: string; nodeId?: string }) => store.interpret(target),
    saveNote: (id: string, text: string) => store.saveNote(id, text),
    loadView: (view: string) => store.loadView(view),
    copy,
    openFile: (file: string, line?: number) => {
      const root = store.state.snapshot?.active?.root
      if (!root) return
      const abs = `${root.replace(/\\/g, '/')}/${file}`
      try {
        const address = `dsh-resource://file/absolute/${encodePath(abs)}`
        const opened = ctx.sidebarRight?.openResource?.(address, { params: { line } })
        if (opened !== undefined) return
      } catch {
        /* 回退到复制路径 */
      }
      copy(abs)
    },
    saveSettings: (patch: Record<string, unknown>) => store.saveSettings(patch),
    revoke: () => store.revoke(),
    refreshWorkspace: () => store.refreshWorkspace(),
    // 设置区调的键名是 save；这里必须提供，否则每个开关点了都会抛
    // “api.save is not a function”，表现就是「设置点不动」。
    save: (patch: Record<string, unknown>) => store.saveSettings(patch),
    models: () => store.models(),
    resetCache: async () => {
      try {
        await rpc('reset', { what: 'cache' })
        store.toast('已清空缓存')
        store.scan()
      } catch (error: any) {
        store.toast(String(error?.message ?? error))
      }
    },
    resetOverlay: async () => {
      try {
        const file = store.state.snapshot?.overlay?.file
        await rpc('reset', { what: 'overlay', file })
        store.toast('已删除 overlay.json')
        store.loadView(store.state.activeView)
      } catch (error: any) {
        store.toast(String(error?.message ?? error))
      }
    },
    toast: (text: string) => store.toast(text),
    probe: (provider?: string | null, model?: string | null) => store.probeModel(provider, model),
    retry: () => store.reload(),
    dismissError: () => store.clearError(),
    openPanel,
    openRightTab,
    hostLanguage,
  }

  fx('sidebar-entry', () => {
    const strong = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 32,
      // 用最保守的写法：纯字符串 label，不挂 locale 选项（和已装插件的可用写法一致）
      label: 'CodeMind',
    }, SidebarIcon))
    return () => {
      try {
        strong?.()
      } catch {
        /* ignore */
      }
    }
  }, 'codemind: sidebar entry')

  fx('main-panel', () => {
    const strong = ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: () => ({ codemind: api, hostLanguage, onOpenPanel: openPanel, hooks: { codemind: store }, codemindStore: store }),
    }, MainSlot))
    return () => {
      try {
        strong?.()
      } catch {
        /* ignore */
      }
    }
  }, 'codemind: main panel')

  fx('settings-section', () => {
    const disposers = []
    disposers.push(ctx.slots.inject('settings.section', () => ctx.slots.register({
      name: 'settings.section',
      id: 'codemind',
      order: 34,
      label: () => t('settingsSection'),
      locale: NS,
      inject: () => ({ codemind: api, hostLanguage, hooks: { codemind: store }, codemindStore: store }),
    }, SettingsSlot)))
    disposers.push(ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
      name: 'settings.section.icon',
      id: 'codemind',
    }, (props: any) => <CodeMindMark size={props?.size || 16} active={props?.active} />)))
    return () => {
      for (const dispose of disposers) {
        try {
          dispose?.()
        } catch {
          /* ignore */
        }
      }
    }
  }, 'codemind: settings section')

  fx('conversation-view', () => {
    const strong = ctx.slots.inject('conversation.view', () => ctx.slots.register({
      name: 'conversation.view',
      id: VIEW_TAB_ID,
      order: 30,
      locale: NS,
      label: () => t('viewTab'),
      inject: () => ({ codemind: api, hostLanguage, hooks: { codemind: store }, codemindStore: store, onOpenPanel: openPanel, onOpenRightTab: openRightTab }),
    }, InlineSlot))
    return () => {
      try {
        strong?.()
      } catch {
        /* ignore */
      }
    }
  }, 'codemind: conversation view')

  // 右侧栏：一种“页面型”标签，正文挂在 sidebar.right.pane.tab 上。
  fx('right-tab', () => {
    const tabs = ctx.get?.('sidebarRightTabs')
    if (!tabs?.register) return () => {}
    const disposeType = tabs.register({
      id: TAB_TYPE_ID,
      kind: TAB_KIND,
      priority: 'extension',
      title: () => t('rightTitle'),
      guide: [{
        id: 'structure',
        order: 30,
        title: () => t('rightTitle'),
        description: () => t('settingsDescription'),
        icon: (props: any) => <CodeMindMark size={props?.size || 20} active />,
      }],
      keepMounted: true,
    })
    const disposeBody = ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
      name: 'sidebar.right.pane.tab',
      key: TAB_TYPE_ID,
      locale: NS,
      inject: () => ({ codemind: api, hostLanguage, hooks: { codemind: store }, codemindStore: store, onOpenPanel: openPanel }),
    }, RightSlot))
    return () => {
      try {
        disposeBody?.()
      } catch {
        /* ignore */
      }
      try {
        disposeType?.()
      } catch {
        /* ignore */
      }
    }
  }, 'codemind: right sidebar tab')

  // AI 要求打开页面时，把主面板切过去。
  fx('focus-navigation', () => {
    let pending = false
    const unsubscribe = store.subscribe(() => {
      if (store.pendingOpen && !pending) {
        pending = true
        store.pendingOpen = false
        openPanel()
        setTimeout(() => {
          pending = false
        }, 400)
      }
    })
    return () => unsubscribe()
  }, 'codemind: focus navigation')

  setTimeout(sendReport, 400)
  setTimeout(sendReport, 2500)
}

/* ------------------------------ 组件包装 ------------------------------ */

function reportError(stage: string, error: unknown) {
  try {
    fetch('/codemind/rpc', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ cmd: 'client-error', stage, error: String((error as any)?.stack ?? error ?? '').slice(0, 4000) }),
    }).catch(() => {})
  } catch {
    /* 忽略上报失败 */
  }
}

class Boundary extends React.Component<
  { label: string; children?: React.ReactNode; resetKey?: unknown },
  { error: any }
> {
  constructor(props: any) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error: any) {
    return { error }
  }
  componentDidCatch(error: any) {
    reportError(`render:${this.props.label}`, error)
  }
  /**
   * 出错后如果外部状态变了（换项目、换视图、重扫），自动清掉错误再试一次。
   * 以前 fallback 会一直挂着，用户必须手动刷新窗口才能恢复。
   */
  componentDidUpdate(prev: any) {
    if (this.state.error && prev.resetKey !== this.props.resetKey) {
      this.setState({ error: null })
    }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="cm-root" style={{ padding: 24 }}>
          <div className="cm-error" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ flex: 1 }}>
              CodeMind 渲染失败：{String(this.state.error?.message ?? this.state.error)}
            </span>
            <Btn variant="ghost" onClick={() => this.setState({ error: null })}>
              重试
            </Btn>
          </div>
        </div>
      )
    }
    return this.props.children as any
  }
}

/**
 * 从槽位 props 里取我们注入的 api。
 * 关键：必须用命名空间键 `codemind`，不能叫 `api` —— 宿主自己也会注入一个 `api`，
 * 同名时我们的会被覆盖，于是设置区每个控件都调不到 save（0.0.2 的「点不动」）。
 */
function slotApi(props: any): any {
  return props?.codemind || props?.api || {}
}

/**
 * 从槽位 props 里取状态。
 *
 * 不再依赖宿主根据 hooks 键派生出来的 hook 名（`useCodeMind` / `useCodemind` / …）：
 * 名字怎么拼是宿主内部约定，改了名字就整片白屏。这里直接用我们自己注入的 store 订阅。
 */
function useSlotState(props: any): State | null {
  const store = props?.codemindStore
  const subscribe = React.useCallback(
    (onChange: () => void) => (typeof store?.subscribe === 'function' ? store.subscribe(onChange) : () => {}),
    [store],
  )
  const getSnapshot = React.useCallback(
    () => (typeof store?.getSnapshot === 'function' ? store.getSnapshot() : null),
    [store],
  )
  // 两条路径都必须在**同一次渲染里无条件调用**，否则 hook 数量会随数据变化，
  // React 抛 #300（整块面板崩掉、必须刷新才能恢复）。
  const derived = props?.useCodeMind || props?.useCodemind || props?.useCodemap || props?.useAriadne || null
  const storeState = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const derivedState = derived ? derived((snapshot: State) => snapshot) : null
  return storeState || derivedState
}

function MainSlot(props: any) {
  const state = useSlotState(props)
  React.useEffect(() => {
    reportError('main-props', new Error('keys=' + Object.keys(props).join(',') + ' hooks=' + (typeof props.useCodeMind) + ' api=' + (typeof props.api)))
  }, [])
  if (!state) return <div className="cm-root" style={{ padding: 24 }}><div className="cm-error">codemind: useCodeMind 未注入</div></div>
  return (
    <Boundary label="main" resetKey={`${state?.snapshot?.active?.root || ""}:${state?.snapshot?.revision || 0}:${state?.activeView || ""}`}>
      <MainPage state={state} actions={slotApi(props)} hostLanguage={props.hostLanguage} />
    </Boundary>
  )
}

function InlineSlot(props: any) {
  const state = useSlotState(props)
  if (!state) return <div className="cm-root cm-inline" style={{ padding: 24 }}><div className="cm-error">codemind: useCodeMind 未注入</div></div>
  return (
    <Boundary label="inline" resetKey={`${state?.snapshot?.active?.root || ""}:${state?.snapshot?.revision || 0}`}>
      <InlinePage
        state={state}
        actions={slotApi(props)}
        hostLanguage={props.hostLanguage}
        onOpenPanel={props.onOpenPanel}
      />
    </Boundary>
  )
}
function RightSlot(props: any) {
  const state = useSlotState(props)
  if (!state) return <div className="cm-root cm-right" style={{ padding: 16 }}><div className="cm-error">codemind: useCodeMind 未注入</div></div>
  return (
    <Boundary label="right" resetKey={`${state?.snapshot?.revision || 0}:${state?.node?.id || ""}`}>
      <RightPane state={state} actions={slotApi(props)} hostLanguage={props.hostLanguage} onOpenPanel={props.onOpenPanel} />
    </Boundary>
  )
}

function SettingsSlot(props: any) {
  const state = useSlotState(props)
  const lang = detectLang(state?.snapshot?.settings?.locale, typeof props.hostLanguage === 'function' ? props.hostLanguage() : 'zh')
  const tr = React.useMemo(() => makeT(lang), [lang])
  if (!state) return <div className="cm-settings"><div className="cm-error">codemind: useCodeMind 未注入</div></div>
  return (
    <Boundary label="settings" resetKey={state?.snapshot?.revision || 0}>
      <SettingsSection state={state} tr={tr} api={slotApi(props)} />
    </Boundary>
  )
}

/** 给离线冒烟测试用的内部句柄（浏览器里没人用）。 */
export const __internals = {
  Markdown,
  MainPage,
  InlinePage,
  RightPane,
  SettingsSection,
  SidebarIcon,
  MainSlot,
  InlineSlot,
  RightSlot,
  SettingsSlot,
  CodeMindMark,
  makeT,
  detectLang,
}
