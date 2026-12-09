import { Fragment, type ReactNode } from 'react'

/**
 * Minimal markdown renderer for project reports.
 * Supports: ## / ### headings, paragraphs, - / 1. lists, > quotes,
 * **bold**, _italic_ / *italic*, `code`, [links](url), ![images](src), and HTML comments (stripped).
 */
type ImageResolver = (ref: string) => string | null

const IMAGE_ONLY_LINE = /^(\s*!\[[^\]]*\]\([^)\s]+\)\s*)+$/
const IMAGE_PATTERN = /!\[([^\]]*)\]\(([^)\s]+)\)/g

function renderFigure(line: string, key: string, resolveImage?: ImageResolver) {
  const images = [...line.matchAll(IMAGE_PATTERN)]
    .map((m) => ({ alt: m[1], src: resolveImage ? resolveImage(m[2]) : m[2] }))
    .filter((img): img is { alt: string; src: string } => Boolean(img.src))
  if (!images.length) return null
  const captions = images.map((img) => img.alt).filter(Boolean)

  return (
    <figure key={key} className={`md-figure${images.length > 1 ? ' is-row' : ''}`}>
      <div className="md-figure-images">
        {images.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
        ))}
      </div>
      {captions.length ? <figcaption>{captions.join(' · ')}</figcaption> : null}
    </figure>
  )
}

function renderInline(text: string, keyPrefix: string, resolveImage?: ImageResolver): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern =
    /(!\[([^\]]*)\]\(([^)\s]+)\))|(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(`([^`]+)`)|(_([^_]+)_)|(\*([^*]+)\*)/g
  let last = 0
  let match: RegExpExecArray | null
  let i = 0

  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${i++}`

    if (match[1]) {
      const src = resolveImage ? resolveImage(match[3]) : match[3]
      if (src) nodes.push(<img key={key} src={src} alt={match[2]} loading="lazy" />)
    } else if (match[4]) {
      const href = match[6]
      const external = /^https?:\/\//.test(href)
      nodes.push(
        <a key={key} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {match[5]}
        </a>,
      )
    } else if (match[7]) {
      nodes.push(<strong key={key}>{match[8]}</strong>)
    } else if (match[9]) {
      nodes.push(<code key={key}>{match[10]}</code>)
    } else if (match[11]) {
      nodes.push(<em key={key}>{match[12]}</em>)
    } else if (match[13]) {
      nodes.push(<em key={key}>{match[14]}</em>)
    }
    last = pattern.lastIndex
  }

  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export function Markdown({ source, resolveImage }: { source: string; resolveImage?: ImageResolver }) {
  const lines = source.replace(/<!--[\s\S]*?-->/g, '').replace(/\r\n/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let paragraph: string[] = []
  let list: { ordered: boolean; items: string[] } | null = null
  let quote: string[] = []

  const flush = () => {
    const key = `b${blocks.length}`
    if (paragraph.length) {
      blocks.push(<p key={key}>{renderInline(paragraph.join(' '), key, resolveImage)}</p>)
      paragraph = []
    } else if (list) {
      const items = list.items.map((item, idx) => (
        <li key={idx}>{renderInline(item, `${key}-${idx}`, resolveImage)}</li>
      ))
      blocks.push(list.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>)
      list = null
    } else if (quote.length) {
      blocks.push(<blockquote key={key}>{renderInline(quote.join(' '), key, resolveImage)}</blockquote>)
      quote = []
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      flush()
      continue
    }

    const heading = /^(#{1,4})\s+(.*)$/.exec(line)
    const bullet = /^[-*]\s+(.*)$/.exec(line)
    const numbered = /^\d+[.)]\s+(.*)$/.exec(line)
    const quoted = /^>\s?(.*)$/.exec(line)

    if (IMAGE_ONLY_LINE.test(line)) {
      flush()
      const figure = renderFigure(line, `b${blocks.length}`, resolveImage)
      if (figure) blocks.push(figure)
    } else if (heading) {
      flush()
      const level = Math.min(Math.max(heading[1].length, 2), 4)
      const key = `b${blocks.length}`
      const Tag = `h${level + 1}` as 'h3' | 'h4' | 'h5'
      blocks.push(<Tag key={key}>{renderInline(heading[2], key, resolveImage)}</Tag>)
    } else if (bullet || numbered) {
      const ordered = Boolean(numbered)
      if (paragraph.length || quote.length || (list && list.ordered !== ordered)) flush()
      if (!list) list = { ordered, items: [] }
      list.items.push((bullet ?? numbered)![1])
    } else if (quoted) {
      if (paragraph.length || list) flush()
      quote.push(quoted[1])
    } else {
      if (list || quote.length) flush()
      paragraph.push(line)
    }
  }
  flush()

  return <Fragment>{blocks}</Fragment>
}
