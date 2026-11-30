import { useMemo } from 'react'
import { Brain, Layers, Map, Mic, Zap } from 'lucide-react'
import { Page } from '../components/Shell'
import { PageHeader, ProgressBar } from '../components/ui'
import { UNITS } from '../content'
import { CARDS, ORALS } from '../lib/bank'
import { href } from '../lib/router'
import { isDue, isLearned } from '../lib/srs'
import { useStore } from '../lib/store'

export default function Review() {
  const { state } = useStore()
  const now = Date.now()
  const per = useMemo(() => UNITS.map((u) => {
    const cs = CARDS.filter((c) => c.unit === u.n)
    return { u, total: cs.length, due: cs.filter((c) => isDue(state.cards[c.id], now)).length, learned: cs.filter((c) => isLearned(state.cards[c.id])).length, fresh: cs.filter((c) => !state.cards[c.id]).length }
  }), [state.cards, now])
  const due = per.reduce((a, x) => a + x.due, 0)
  const fresh = per.reduce((a, x) => a + x.fresh, 0)
  const learned = per.reduce((a, x) => a + x.learned, 0)

  return (
    <Page wide>
      <PageHeader eyebrow="Ripetizione attiva" title="Ripeti" subtitle="Flashcard con spaced repetition, interrogazione orale e mappe concettuali." />

      <div className="grid gap-4 md:grid-cols-3">
        <a href={href('/flashcard?mode=due')} className="relative overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-card md:col-span-2">
          <div className="pointer-events-none absolute -right-8 -top-10 h-44 w-44 rounded-full bg-teal/25 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal"><Zap size={16} />Sessione consigliata</div>
            <div className="mt-2 text-2xl font-bold">{due > 0 ? `${due} carte da ripassare` : 'Nessun ripasso in scadenza'}</div>
            <p className="mt-1 text-white/75">{due > 0 ? 'Prima i ripassi in scadenza, poi nuove carte.' : `Puoi imparare nuove carte (${fresh} disponibili).`}</p>
            <div className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal px-5 font-semibold text-navy">Inizia <Layers size={18} /></div>
          </div>
        </a>
        <div className="card grid content-start gap-3 p-5">
          <div className="label">Il tuo mazzo</div>
          <div className="text-3xl font-bold tabular-nums">{learned}<span className="text-lg text-muted">/{CARDS.length}</span></div>
          <div className="text-sm text-muted">carte consolidate (intervallo ≥ 3 giorni)</div>
          <ProgressBar value={learned / CARDS.length} label="Carte consolidate" />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <a href={href('/orale')} className="card flex items-center gap-3 p-4 hover:border-accent/50"><span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/12 text-accent"><Mic size={22} /></span><span><span className="block font-semibold">Interrogazione orale</span><span className="text-sm text-muted">{ORALS.length} domande aperte</span></span></a>
        <a href={href('/mappe')} className="card flex items-center gap-3 p-4 hover:border-accent/50"><span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/12 text-accent"><Map size={22} /></span><span><span className="block font-semibold">Mappe e diagrammi</span><span className="text-sm text-muted">Schemi interattivi</span></span></a>
        <a href={href('/flashcard?mode=hard')} className="card flex items-center gap-3 p-4 hover:border-accent/50"><span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/15 text-amber"><Brain size={22} /></span><span><span className="block font-semibold">Carte difficili</span><span className="text-sm text-muted">Valutate "Non lo so" o "Difficile"</span></span></a>
      </div>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Flashcard per unità</h2>
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {per.map(({ u, total, due, learned, fresh }) => (
          <li key={u.n} className="card p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-bold text-white" style={{ background: u.color }}>{u.n}</span>
              <div className="min-w-0 flex-1"><div className="truncate font-semibold">{u.short}</div><div className="text-xs text-muted">{total} carte · {learned} consolidate · {fresh} nuove</div></div>
            </div>
            <ProgressBar value={learned / total} color={u.color} className="mt-3" label={`Unità ${u.n}`} />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a className="btn-ghost !min-h-[44px] text-sm" href={href(`/flashcard?unit=${u.n}`)}>Studia</a>
              <a className={`btn-ghost !min-h-[44px] text-sm ${due ? '!bg-amber/15 !text-amber' : ''}`} href={href(`/flashcard?unit=${u.n}&mode=due`)}>Ripassi: {due}</a>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  )
}
