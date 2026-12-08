// 极简 markdown → React。
// AI 的解读只会用到标题 / 加粗 / 斜体 / 行内代码 / 列表 / 引用 / 分隔线 / 段落，
// 与其拉一个几百 KB 的解析器，不如把这一小撮规则写死：不依赖第三方、不走 innerHTML、
// 文本一律走 React 的自动转义。
import * as React from 'react'

type Block =
  | { kind: 'h'; level: number; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'code'; text: string; lang: string }
  | { kind: 'hr' }

const RE_HEADING = /^(#{1,6})\s+(.*)$/
const RE_UL = /^[-*+]\s+(.*)$/
const RE_OL = /^(\d+)[.)]\s+(.*)$/
const RE_QUOTE = /^>\s?(.*)$/
const RE_HR = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/
const RE_FENCE = /^\s*```(\w*)\s*$/

function parseBlocks(source: string): Block[] {
  const lines = String(source ?? '').replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let paragraph: string[] = []

  const flush = () => {
    if (paragraph.length) {
      blocks.push({ kind: 'p', text: paragraph.join('\n') })
      paragraph = []
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const fence = RE_FENCE.exec(line)
    if (fence) {
      flush()
      const body: string[] = []
      i++
      while (i < lines.length && !RE_FENCE.test(lines[i])) body.push(lines[i++])
      blocks.push({ kind: 'code', text: body.join('\n'), lang: fence[1] || '' })
      continue
    }
    if (!line.trim()) {
      flush()
      continue
    }
    if (RE_HR.test(line)) {
      flush()
      blocks.push({ kind: 'hr' })
      continue
    }
    const heading = RE_HEADING.exec(line)
    if (heading) {
      flush()
      blocks.push({ kind: 'h', level: heading[1].length, text: heading[2] })
      continue
    }
    const quote = RE_QUOTE.exec(line)
    if (quote) {
      flush()
      blocks.push({ kind: 'quote', text: quote[1] })
      continue
    }
    if (RE_UL.test(line)) {
      flush()
      const items: string[] = []
      let j = i
      while (j < lines.length && RE_UL.test(lines[j])) {
        items.push(RE_UL.exec(lines[j])![1])
        j++
      }
      i = j - 1
      blocks.push({ kind: 'ul', items })
      continue
    }
    if (RE_OL.test(line)) {
      flush()
      const items: string[] = []
      let j = i
      while (j < lines.length && RE_OL.test(lines[j])) {
        items.push(RE_OL.exec(lines[j])![2])
        j++
      }
      i = j - 1
      blocks.push({ kind: 'ol', items })
      continue
    }
    paragraph.push(line)
  }
  flush()
  return blocks
}

const RE_INLINE = /(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g

/** 行内：代码 > 加粗 > 斜体 > 链接，其余原样。 */
function renderInline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let last = 0
  let match: RegExpExecArray | null
  RE_INLINE.lastIndex = 0
  while ((match = RE_INLINE.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index))
    const token = match[0]
    const id = `${key}:${match.index}`
    if (token.startsWith('`')) {
      out.push(<code key={id}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('**') || token.startsWith('__')) {
      out.push(<strong key={id}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('*') || token.startsWith('_')) {
      out.push(<em key={id}>{token.slice(1, -1)}</em>)
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token)
      if (link) {
        out.push(
          <a key={id} href={link[2]} target="_blank" rel="noreferrer noopener">{link[1]}</a>,
        )
      } else {
        out.push(token)
      }
    }
    last = match.index + token.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Markdown(props: { text?: string | null; className?: string; compact?: boolean }) {
  const text = String(props.text ?? '')
  const blocks = React.useMemo(() => parseBlocks(text), [text])
  if (!text.trim()) return null
  return (
    <div className={`ari-md${props.compact ? ' ari-md-compact' : ''}${props.className ? ` ${props.className}` : ''}`}>
      {blocks.map((block, index) => {
        const key = `b${index}`
        if (block.kind === 'h') {
          const Tag = (`h${Math.min(6, Math.max(3, block.level + 1))}` as unknown) as 'h3'
          return <Tag key={key}>{renderInline(block.text, key)}</Tag>
        }
        if (block.kind === 'hr') return <hr key={key} />
        if (block.kind === 'code') {
          return (
            <pre key={key} className="ari-md-code">
              <code>{block.text}</code>
            </pre>
          )
        }
        if (block.kind === 'quote') return <blockquote key={key}>{renderInline(block.text, key)}</blockquote>
        if (block.kind === 'ul') {
          return (
            <ul key={key}>
              {block.items.map((item, i) => <li key={`${key}:${i}`}>{renderInline(item, `${key}:${i}`)}</li>)}
            </ul>
          )
        }
        if (block.kind === 'ol') {
          return (
            <ol key={key}>
              {block.items.map((item, i) => <li key={`${key}:${i}`}>{renderInline(item, `${key}:${i}`)}</li>)}
            </ol>
          )
        }
        return <p key={key}>{renderInline(block.text, key)}</p>
      })}
    </div>
  )
}

/** 只要一行纯文本（标题、按钮说明这类地方用）。 */
export function markdownToPlain(text?: string | null): string {
  return String(text ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[*_]([^*_]+)[*_]/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+[.)]\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export { parseBlocks, renderInline }
