// 一组最小控件。样式对齐宿主设置页的行式布局：左文案、右控件、细分隔线。
import * as React from 'react'

export function Btn(props: {
  children?: React.ReactNode
  onClick?: () => void
  variant?: 'default' | 'primary' | 'ghost'
  disabled?: boolean
  title?: string
  icon?: React.ReactNode
}) {
  const { children, onClick, variant = 'default', disabled, title, icon } = props
  return (
    <button type="button" className="ari-btn" data-variant={variant} onClick={onClick} disabled={disabled} title={title}>
      {icon}
      {children}
    </button>
  )
}

export function IconBtn(props: { children: React.ReactNode; onClick?: () => void; title?: string }) {
  return (
    <button type="button" className="ari-icon-btn" onClick={props.onClick} title={props.title} aria-label={props.title}>
      {props.children}
    </button>
  )
}

export function Chip(props: { children: React.ReactNode; tone?: 'accent' | 'ai'; onClick?: () => void; title?: string }) {
  const { children, tone, onClick, title } = props
  return (
    <span
      className="ari-chip"
      data-tone={tone}
      data-clickable={onClick ? '1' : undefined}
      onClick={onClick}
      title={title}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined}
    >
      {children}
    </span>
  )
}

export function Card(props: {
  title?: React.ReactNode
  sub?: React.ReactNode
  actions?: React.ReactNode
  span?: number
  flat?: boolean
  children?: React.ReactNode
}) {
  return (
    <section className="ari-card" data-span={props.span ?? 12} data-flat={props.flat ? '1' : undefined}>
      {(props.title || props.actions) && (
        <header className="ari-card-head">
          {props.title && <span className="ari-card-title">{props.title}</span>}
          {props.sub && <span className="ari-card-sub">{props.sub}</span>}
          {props.actions && <div className="ari-card-actions">{props.actions}</div>}
        </header>
      )}
      {props.children}
    </section>
  )
}

export function Row(props: { label: React.ReactNode; hint?: React.ReactNode; children?: React.ReactNode; stack?: boolean; wide?: boolean }) {
  return (
    <div className="ari-row" data-stack={props.stack ? '1' : undefined}>
      <div className="ari-row-text">
        <div className="ari-row-label">{props.label}</div>
        {props.hint && <div className="ari-row-hint">{props.hint}</div>}
      </div>
      <div className="ari-row-ctl" data-wide={(props.stack || props.wide) ? '1' : undefined}>
        {props.children}
      </div>
    </div>
  )
}

export function Segmented<T extends string>(props: {
  value: T
  options: { id: T; label: string }[]
  onChange: (value: T) => void
  disabled?: boolean
}) {
  return (
    <div className="ari-seg" role="group">
      {props.options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="ari-seg-btn"
          data-on={props.value === option.id ? '1' : '0'}
          disabled={props.disabled}
          onClick={() => props.onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function Switch(props: { checked: boolean; onChange: (next: boolean) => void; disabled?: boolean; title?: string }) {
  return (
    <button
      type="button"
      className="ari-switch"
      data-on={props.checked ? '1' : '0'}
      disabled={props.disabled}
      title={props.title}
      role="switch"
      aria-checked={props.checked}
      onClick={() => props.onChange(!props.checked)}
    />
  )
}

export function TextField(props: {
  value: string
  onCommit: (value: string) => void
  placeholder?: string
  mono?: boolean
  disabled?: boolean
}) {
  const [draft, setDraft] = React.useState(props.value)
  const [focused, setFocused] = React.useState(false)
  React.useEffect(() => {
    if (!focused) setDraft(props.value)
  }, [props.value, focused])
  const commit = () => {
    const next = draft.trim()
    if (next !== props.value) props.onCommit(next)
  }
  return (
    <input
      className="ari-input"
      style={props.mono ? { fontFamily: 'var(--dsh-font-family-mono, ui-monospace, monospace)', fontSize: 11.5 } : undefined}
      value={draft}
      placeholder={props.placeholder}
      disabled={props.disabled}
      onChange={(e) => setDraft(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => { setFocused(false); commit() }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.currentTarget.blur()
        }
      }}
    />
  )
}

export function NumberField(props: { value: number; onCommit: (value: number) => void; min?: number; max?: number; step?: number }) {
  const [draft, setDraft] = React.useState(String(props.value))
  React.useEffect(() => setDraft(String(props.value)), [props.value])
  return (
    <input
      className="ari-input"
      type="number"
      style={{ width: 110 }}
      value={draft}
      min={props.min}
      max={props.max}
      step={props.step ?? 1}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        const n = Number(draft)
        if (Number.isFinite(n)) props.onCommit(n)
        else setDraft(String(props.value))
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur()
      }}
    />
  )
}

export function SelectField<T extends string>(props: {
  value: T
  options: { id: T; label: string }[]
  onChange: (value: T) => void
  disabled?: boolean
  width?: number
}) {
  return (
    <select
      className="ari-select"
      style={props.width ? { width: props.width } : { width: 190 }}
      value={props.value}
      disabled={props.disabled}
      onChange={(e) => props.onChange(e.target.value as T)}
    >
      {props.options.map((option) => (
        <option key={option.id} value={option.id}>{option.label}</option>
      ))}
    </select>
  )
}

export function Empty(props: { title: string; hint?: string; action?: React.ReactNode }) {
  return (
    <div className="ari-empty">
      <div className="ari-empty-title">{props.title}</div>
      {props.hint && <div className="ari-empty-hint">{props.hint}</div>}
      {props.action}
    </div>
  )
}

export function Progress(props: { value: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(props.value * 100)))
  return (
    <div className="ari-progress" role="progressbar" aria-valuenow={pct}>
      <i style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Toast(props: { text: string | null }) {
  if (!props.text) return null
  return <div className="ari-toast">{props.text}</div>
}
