import { useMemo } from 'react'
import { AlertTriangle, BookOpen, CheckCircle2, Clock, Layers, Target } from 'lucide-react'
import { Page } from '../components/Shell'
import { PageHeader, ProgressBar, ProgressRing, Stat } from '../components/ui'
import { TOPICS, UNITS } from '../content'
import { CARDS, QUESTIONS } from '../lib/bank'
import { href } from '../lib/router'
import { isLearned } from '../lib/srs'
import { fmtDuration, lessonFraction, overall, pct, weakTopics } from '../lib/stats'
import { todayKey, useStore } from '../lib/store'

/** Grafico a barre semplice e leggibile (SVG responsivo). */
function Bars({ data, unit = '', max, color = 'rgb(var(--accent))', label }: { data: { k: string; v: number }[]; unit?: string; max?: number; color?: string; label: string }) {
  const m = max ?? Math.max(1, ...data.map((d) => d.v))
  return (
    <div role="img" aria-label={label} className="flex h-40 items-end gap-1.5">
      {data.map((d) => (
        <div key={d.k} className="flex min-w-0 flex-1 flex-col items-center gap-1">
          <div className="text-[10px] tabular-nums text-muted">{d.v ? Math.round(d.v) + unit : ''}</div>
          <div className="w-full rounded-t-md" style={{ height: `${Math.max(2, (d.v / m) * 110)}px`, background: d.v ? color : 'rgb(var(--line))' }} />
          <div className="w-full truncate text-center text-[10px] text-muted">{d.k}</div>
        </div>
      ))}
    </div>
  )
}

export default function Progress() {
  const { state } = useStore()
  const o = useMemo(() => overall(state), [state])
  const weak = useMemo(() => weakTopics(state, 6), [state])

  const days = useMemo(() => Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (13 - i))
    return { k: d.toLocaleDateString('it-IT', { weekday: 'narrow' }) + d.getDate(), v: (state.study[todayKey(d)] ?? 0) / 60 }
  }), [state.study])
  const quizTrend = useMemo(() => state.quizHistory.slice(-12).map((h, i) => ({ k: `#${i + 1}`, v: (h.score / Math.max(1, h.total)) * 100 })), [state.quizHistory])
  const toReview = TOPICS.filter((t) => { const f = lessonFraction(state, t); return f > 0 && f < 1 })

  return (
    <Page wide>
      <PageHeader eyebrow="Monitoraggio" title="Progressi" subtitle="Tutti i valori sono calcolati sui dati registrati su questo dispositivo." />

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <section className="card flex flex-col items-center gap-3 p-5 text-center">
          <ProgressRing value={o.readiness} size={150} stroke={13} label={<div><div className="text-3xl font-bold tabular-nums">{pct(o.readiness)}</div><div className="text-xs font-semibold uppercase tracking-wider text-muted">preparazione</div></div>} />
          <p className="text-sm text-muted">45% lezioni · 25% flashcard consolidate · 30% domande con ultima risposta corretta, pesate per CFU.</p>
        </section>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Stat icon={<CheckCircle2 size={20} />} label="Argomenti completati" value={`${o.topicsDone}/${TOPICS.length}`} />
          <Stat icon={<BookOpen size={20} />} label="Argomenti da finire" value={toReview.length} />
          <Stat icon={<Clock size={20} />} label="Tempo di studio" value={fmtDuration(o.studySec)} />
          <Stat icon={<Target size={20} />} label="Risposte corrette" value={o.accuracy === null ? '—' : pct(o.accuracy)} sub={`${o.attempts} risposte totali`} />
          <Stat icon={<Layers size={20} />} label="Flashcard consolidate" value={`${o.learned}/${CARDS.length}`} />
          <Stat icon={<AlertTriangle size={20} />} label="Domande da ripetere" value={QUESTIONS.filter((q) => state.qstats[q.id] && !state.qstats[q.id].lastCorrect).length} />
        </div>
      </div>

      <section className="card mt-4 p-4 sm:p-5" aria-labelledby="pu">
        <h2 id="pu" className="mb-4 font-semibold">Preparazione per unità</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {UNITS.map((u, i) => {
            const s = o.per[i]
            return (
              <li key={u.n} className="rounded-2xl border border-line p-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl font-bold text-white" style={{ background: u.color }}>{u.n}</span>
                  <div className="min-w-0 flex-1"><div className="truncate font-medium">{u.short}</div><div className="text-xs text-muted">{u.cfu.toLocaleString('it-IT')} CFU · {s.topicsDone}/{s.topicsTotal} lezioni</div></div>
                  <span className="text-lg font-bold tabular-nums">{pct(s.readiness)}</span>
                </div>
                <div className="mt-3 grid gap-1.5 text-xs">
                  {([['Lezioni', s.lessons], ['Flashcard', s.cards], ['Quiz', s.quiz]] as const).map(([l, v]) => (
                    <div key={l} className="flex items-center gap-2"><span className="w-16 shrink-0 text-muted">{l}</span><ProgressBar value={v} color={u.color} className="!h-1.5" label={`${l} unità ${u.n}`} /><span className="w-9 shrink-0 text-right tabular-nums text-muted">{pct(v)}</span></div>
                  ))}
                  <div className="text-muted">Accuratezza: {s.accuracy === null ? 'nessuna risposta' : `${pct(s.accuracy)} su ${s.attempts} risposte`}</div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card p-4 sm:p-5"><h2 className="mb-3 font-semibold">Tempo di studio (ultimi 14 giorni, minuti)</h2><Bars data={days} label="Minuti di studio negli ultimi 14 giorni" /></section>
        <section className="card p-4 sm:p-5"><h2 className="mb-3 font-semibold">Evoluzione dei risultati (ultimi quiz, %)</h2>{quizTrend.length ? <Bars data={quizTrend} max={100} unit="%" color="#E9B96B" label="Percentuale di risposte corrette negli ultimi quiz" /> : <p className="text-sm text-muted">Completa un quiz per vedere l'andamento.</p>}</section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card p-4 sm:p-5" aria-labelledby="err">
          <h2 id="err" className="mb-3 font-semibold">Errori ricorrenti</h2>
          {weak.length === 0 ? <p className="text-sm text-muted">Nessun errore registrato finora.</p> : (
            <ul className="grid gap-2">{weak.map((w) => (
              <li key={w.topic.id}><a href={href(`/lezione/${w.topic.id}`)} className="flex items-center gap-3 rounded-xl bg-danger/6 p-3 hover:bg-danger/10" style={{ background: 'rgb(var(--danger) / .06)' }}>
                <AlertTriangle size={18} className="shrink-0 text-danger" /><span className="min-w-0 flex-1 text-sm font-medium">{w.topic.title}</span><span className="shrink-0 text-xs text-muted">{w.wrong} errori</span></a></li>
            ))}</ul>
          )}
        </section>
        <section className="card p-4 sm:p-5" aria-labelledby="rip">
          <h2 id="rip" className="mb-3 font-semibold">Argomenti iniziati da completare</h2>
          {toReview.length === 0 ? <p className="text-sm text-muted">Nessun argomento lasciato a metà.</p> : (
            <ul className="grid gap-2">{toReview.slice(0, 8).map((t) => (
              <li key={t.id}><a href={href(`/lezione/${t.id}`)} className="flex items-center gap-3 rounded-xl bg-surface2/60 p-3"><span className="chip shrink-0">U{t.unit}</span><span className="min-w-0 flex-1 text-sm font-medium">{t.title}</span><span className="shrink-0 text-xs tabular-nums text-muted">{pct(lessonFraction(state, t))}</span></a></li>
            ))}</ul>
          )}
          <p className="mt-3 text-xs text-muted">Carte consolidate per unità: {UNITS.map((u) => `U${u.n} ${CARDS.filter((c) => c.unit === u.n && isLearned(state.cards[c.id])).length}`).join(' · ')}</p>
        </section>
      </div>
    </Page>
  )
}
