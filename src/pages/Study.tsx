import { useMemo, useState } from 'react'
import { CheckCircle2, ChevronRight, Clock, ClipboardCheck, Layers, Mic, Search } from 'lucide-react'
import { Page } from '../components/Shell'
import { PageHeader, ProgressBar, ProgressRing } from '../components/ui'
import { TOPICS, UNITS, topicsOfUnit } from '../content'
import { href } from '../lib/router'
import { lessonFraction, pct, unitStats } from '../lib/stats'
import { useStore } from '../lib/store'

export default function Study({ unit }: { unit?: number }) {
  const { state } = useStore()
  const [q, setQ] = useState('')
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 2) return []
    return TOPICS.filter((t) => (t.title + ' ' + t.intro + ' ' + t.sections.map((x) => x.title).join(' ')).toLowerCase().includes(s)).slice(0, 12)
  }, [q])

  const selected = unit ? UNITS.find((u) => u.n === unit) : undefined

  return (
    <Page wide>
      <PageHeader eyebrow="Area studio" title={selected ? `Unità ${selected.n}` : 'Studia'} subtitle={selected ? selected.title : 'Le sette unità del syllabus di Biologia, lezione per lezione.'} />

      <label className="relative mb-5 block">
        <span className="sr-only">Cerca un argomento</span>
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input pl-10" placeholder="Cerca un argomento (es. telomerasi, SNARE, p53)…" value={q} onChange={(e) => setQ(e.target.value)} type="search" />
      </label>

      {results.length > 0 && (
        <ul className="card mb-6 divide-y divide-line overflow-hidden">
          {results.map((t) => (
            <li key={t.id}><a className="flex min-h-[56px] items-center gap-3 px-4 py-2 hover:bg-surface2" href={href(`/lezione/${t.id}`)}><span className="chip shrink-0">U{t.unit}</span><span className="min-w-0 flex-1 break-words-safe">{t.title}</span><ChevronRight size={18} className="text-muted" /></a></li>
          ))}
        </ul>
      )}
      {q.trim().length >= 2 && results.length === 0 && <p className="mb-6 text-muted">Nessun argomento trovato.</p>}

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        {/* elenco unità: orizzontale su mobile, colonna su desktop */}
        <nav aria-label="Unità" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          <a href={href('/studia')} aria-current={!unit ? 'page' : undefined} className={`shrink-0 rounded-2xl border px-4 py-3 text-sm font-semibold lg:shrink ${!unit ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-surface text-muted'}`}>Tutte le unità</a>
          {UNITS.map((u) => {
            const st = unitStats(state, u.n)
            const active = unit === u.n
            return (
              <a key={u.n} href={href(`/studia/${u.n}`)} aria-current={active ? 'page' : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-2xl border px-3 py-2.5 lg:shrink ${active ? 'border-accent bg-accent/10' : 'border-line bg-surface hover:bg-surface2'}`}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-white" style={{ background: u.color }}>{u.n}</span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">{u.short}</span>
                  <span className="block text-xs text-muted">{u.cfu.toLocaleString('it-IT')} CFU · {pct(st.lessons)}</span>
                </span>
              </a>
            )
          })}
        </nav>

        <div className="grid min-w-0 gap-5">
          {(selected ? [selected] : UNITS).map((u) => {
            const st = unitStats(state, u.n)
            return (
              <section key={u.n} className="card overflow-hidden" aria-labelledby={`u${u.n}`}>
                <div className="flex items-center gap-4 border-b border-line p-4 sm:p-5" style={{ background: `linear-gradient(90deg, ${u.color}1f, transparent)` }}>
                  <ProgressRing value={st.lessons} size={58} stroke={6} color={u.color} />
                  <div className="min-w-0 flex-1">
                    <div className="label">Unità {u.n} · {u.cfu.toLocaleString('it-IT')} CFU</div>
                    <h2 id={`u${u.n}`} className="break-words-safe font-semibold leading-snug">{u.title}</h2>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-line p-3">
                  <a className="btn-ghost !min-h-[44px] !px-2 text-xs sm:text-sm" href={href(`/flashcard?unit=${u.n}`)}><Layers size={16} />Flashcard</a>
                  <a className="btn-ghost !min-h-[44px] !px-2 text-xs sm:text-sm" href={href(`/quiz/sessione?unit=${u.n}`)}><ClipboardCheck size={16} />Quiz</a>
                  <a className="btn-ghost !min-h-[44px] !px-2 text-xs sm:text-sm" href={href(`/orale?unit=${u.n}`)}><Mic size={16} />Orale</a>
                </div>
                <ol className="divide-y divide-line">
                  {topicsOfUnit(u.n).map((t, i) => {
                    const f = lessonFraction(state, t)
                    return (
                      <li key={t.id}>
                        <a href={href(`/lezione/${t.id}`)} className="flex min-h-[64px] items-center gap-3 px-4 py-3 hover:bg-surface2 sm:px-5">
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${f >= 1 ? 'bg-ok/15 text-ok' : 'bg-surface2 text-muted'}`}>{f >= 1 ? <CheckCircle2 size={18} /> : i + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block break-words-safe font-medium leading-snug">{t.title}</span>
                            <span className="mt-1 flex items-center gap-3 text-xs text-muted"><span className="inline-flex items-center gap-1"><Clock size={12} />{t.minutes} min</span>{f > 0 && f < 1 && <ProgressBar value={f} className="!h-1.5 max-w-[120px]" label="Avanzamento" />}</span>
                          </span>
                          <ChevronRight size={18} className="shrink-0 text-muted" />
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )
          })}
        </div>
      </div>
    </Page>
  )
}
