import { Fragment, type ReactNode } from 'react'

// Rendering di markdown minimo e sicuro (niente HTML): paragrafi, elenchi, **grassetto**.
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g
  let last = 0, m: RegExpExecArray | null, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(m[1] ? <strong key={`${key}-${i++}`}>{m[1]}</strong> : <em key={`${key}-${i++}`}>{m[2]}</em>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function Md({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null
  const blocks = text.split(/\n\s*\n/)
  return (
    <div className={`prose-bm break-words-safe ${className}`}>
      {blocks.map((b, bi) => {
        const lines = b.split('\n')
        if (lines.every((l) => /^\s*-\s+/.test(l) || /^\s{2,}-\s+/.test(l))) {
          // elenco (supporta un livello di annidamento)
          const items: { text: string; children: string[] }[] = []
          for (const l of lines) {
            if (/^\s{2,}-\s+/.test(l) && items.length) items[items.length - 1].children.push(l.replace(/^\s+-\s+/, ''))
            else items.push({ text: l.replace(/^\s*-\s+/, ''), children: [] })
          }
          return (
            <ul key={bi}>
              {items.map((it, ii) => (
                <li key={ii}>
                  {inline(it.text, `${bi}-${ii}`)}
                  {it.children.length > 0 && <ul className="mt-1">{it.children.map((c, ci) => <li key={ci}>{inline(c, `${bi}-${ii}-${ci}`)}</li>)}</ul>}
                </li>
              ))}
            </ul>
          )
        }
        // paragrafo seguito da elenco nello stesso blocco
        const firstList = lines.findIndex((l) => /^\s*-\s+/.test(l))
        if (firstList > 0) {
          return (
            <Fragment key={bi}>
              <p>{lines.slice(0, firstList).map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, `${bi}-p${li}`)}</Fragment>)}</p>
              <Md text={lines.slice(firstList).join('\n')} className="!text-[length:inherit]" />
            </Fragment>
          )
        }
        return <p key={bi}>{lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, `${bi}-${li}`)}</Fragment>)}</p>
      })}
    </div>
  )
}

export function Table({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <figure className="my-4">
      {caption && <figcaption className="label mb-2">{caption}</figcaption>}
      <div className="table-wrap rounded-2xl border border-line md:bg-surface">
        <table className="table-bm table-stack">
          <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>{r.map((c, ci) => <td key={ci} data-th={head[ci] || ' '}>{inline(c, `${ri}-${ci}`)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}
