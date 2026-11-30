import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ClipboardCheck, History, RotateCcw, Timer, X, XCircle } from 'lucide-react'
import { Md } from '../components/Md'
import { QuestionView } from '../components/QuestionView'
import { Page } from '../components/Shell'
import { Empty, PageHeader, ProgressBar, Segmented } from '../components/ui'
import { TOPIC_BY_ID, UNITS } from '../content'
import { hashStr, isClosed, isCorrect, pickByCfu, Q_BY_ID, QUESTIONS, seeded, shuffle, type BankQ } from '../lib/bank'
import { href, navigate } from '../lib/router'
import { pct } from '../lib/stats'
import { todayKey, useStore, type QuizRecord } from '../lib/store'

export function QuizHub() {
  const { state } = useStore()
  const [units, setUnits] = useState<number[]>(UNITS.map((u) => u.n))
  const [n, setN] = useState(10)
  const [open, setOpen] = useState(false)
  const errors = QUESTIONS.filter((q) => state.qstats[q.id] && !state.qstats[q.id].lastCorrect).length
  const hist = [...state.quizHistory].reverse().slice(0, 8)
  const toggleU = (u: number) => setUnits((xs) => (xs.includes(u) ? (xs.length > 1 ? xs.filter((x) => x !== u) : xs) : [...xs, u].sort()))

  return (
    <Page wide>
      <PageHeader eyebrow="Verifica" title="Quiz e simulazioni" subtitle={`${QUESTIONS.length} domande: risposta singola, multipla, aperte di ragionamento, confronti e meccanismi.`} />
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="grid content-start gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={href('/quiz/sessione?mode=daily')} className="card flex items-start gap-3 p-4 hover:border-accent/50">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent"><CalendarDays size={22} /></span>
              <span><span className="block font-semibold">Quiz del giorno</span><span className="text-sm text-muted">10 domande, tra argomenti mai visti e punti deboli. Cambia ogni giorno.</span></span>
            </a>
            <a href={errors ? href('/quiz/sessione?mode=errors') : undefined} aria-disabled={!errors} className={`card flex items-start gap-3 p-4 ${errors ? 'hover:border-accent/50' : 'opacity-60'}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-danger/12 text-danger"><RotateCcw size={22} /></span>
              <span><span className="block font-semibold">Ripasso degli errori</span><span className="text-sm text-muted">{errors ? `${errors} domande sbagliate l'ultima volta` : 'Nessun errore da ripassare'}</span></span>
            </a>
          </div>

          <section className="card p-4 sm:p-5" aria-labelledby="custom-q">
            <h2 id="custom-q" className="font-semibold">Quiz personalizzato</h2>
            <div className="label mb-2 mt-4">Unità</div>
            <div className="flex flex-wrap gap-2">
              {UNITS.map((u) => (
                <button key={u.n} onClick={() => toggleU(u.n)} aria-pressed={units.includes(u.n)}
                  className={`min-h-[44px] rounded-full border px-4 text-sm font-medium ${units.includes(u.n) ? 'border-transparent text-white' : 'border-line text-muted'}`} style={units.includes(u.n) ? { background: u.color } : undefined}>
                  U{u.n} <span className="hidden sm:inline">· {u.short}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div><div className="label mb-2">Numero di domande</div><Segmented label="Numero di domande" value={n} onChange={setN} options={[10, 20, 30].map((x) => ({ value: x, label: String(x) }))} /></div>
              <div><div className="label mb-2">Domande aperte</div><Segmented label="Domande aperte" value={open ? 'si' : 'no'} onChange={(v) => setOpen(v === 'si')} options={[{ value: 'no', label: 'Solo chiuse' }, { value: 'si', label: 'Includi' }]} /></div>
            </div>
            <a className="btn-primary mt-5 w-full" href={href(`/quiz/sessione?mode=mix&units=${units.join(',')}&n=${n}${open ? '&open=1' : ''}`)}>Inizia il quiz <ArrowRight size={18} /></a>
          </section>

          <a href={href('/esame')} className="relative overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-card">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber2/20 blur-3xl" style={{ background: 'rgb(233 185 107 / .25)' }} />
            <div className="relative flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#E9B96B] text-navy"><Timer size={24} /></span>
              <div className="min-w-0 flex-1"><div className="text-lg font-semibold">{state.exam ? 'Riprendi la simulazione' : 'Simulazione d\'esame'}</div><div className="text-sm text-white/75">Timer, domande distribuite per CFU, schermata senza distrazioni.</div></div>
              <ArrowRight className="shrink-0" />
            </div>
          </a>
        </div>

        <section className="card h-fit p-4 sm:p-5" aria-labelledby="hist-h">
          <h2 id="hist-h" className="mb-3 flex items-center gap-2 font-semibold"><History size={18} />Ultimi risultati</h2>
          {hist.length === 0 ? <p className="text-sm text-muted">Nessun quiz completato finora.</p> : (
            <ul className="grid gap-2">
              {hist.map((h) => (
                <li key={h.id}>
                  <a href={h.mode === 'exam' ? href(`/esame/risultato/${h.id}`) : undefined} className="flex items-center gap-3 rounded-xl bg-surface2/60 p-3">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${h.score / h.total >= 0.7 ? 'bg-ok/15 text-ok' : h.score / h.total >= 0.5 ? 'bg-amber/15 text-amber' : 'bg-danger/15 text-danger'}`}>{Math.round((h.score / Math.max(1, h.total)) * 100)}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{h.label}</span><span className="text-xs text-muted">{new Date(h.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {h.score}/{h.total}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Page>
  )
}

function buildSession(mode: string, q: URLSearchParams, state: ReturnType<typeof useStore>['state']): { ids: string[]; label: string; units: number[] } {
  if (mode === 'daily') {
    const rnd = seeded(hashStr(todayKey()))
    const closed = QUESTIONS.filter(isClosed)
    const weak = closed.filter((x) => state.qstats[x.id] && !state.qstats[x.id].lastCorrect)
    const unseen = closed.filter((x) => !state.qstats[x.id])
    const pick = [...shuffle(weak, rnd).slice(0, 4)]
    const rest = pickByCfu(10, UNITS.map((u) => u.n), rnd, unseen.length > 20 ? unseen : closed).filter((id) => !pick.find((p) => p.id === id))
    return { ids: shuffle([...pick.map((p) => p.id), ...rest].slice(0, 10), rnd), label: 'Quiz del giorno', units: UNITS.map((u) => u.n) }
  }
  if (mode === 'errors') {
    const ids = QUESTIONS.filter((x) => state.qstats[x.id] && !state.qstats[x.id].lastCorrect).map((x) => x.id)
    return { ids: shuffle(ids).slice(0, 30), label: 'Ripasso degli errori', units: [] }
  }
  if (mode === 'topic') {
    const t = q.get('topic') ?? ''
    return { ids: QUESTIONS.filter((x) => x.topicId === t).map((x) => x.id), label: TOPIC_BY_ID[t]?.title ?? 'Argomento', units: [TOPIC_BY_ID[t]?.unit ?? 0] }
  }
  const units = (q.get('units') ?? q.get('unit') ?? UNITS.map((u) => u.n).join(',')).split(',').map(Number).filter(Boolean)
  const n = Number(q.get('n') ?? 10)
  const withOpen = q.get('open') === '1'
  const pool: BankQ[] = QUESTIONS.filter((x) => units.includes(x.unit) && (withOpen || isClosed(x)))
  const ids = units.length === 1 ? shuffle(pool).slice(0, n).map((x) => x.id) : pickByCfu(n, units, Math.random, pool)
  return { ids, label: units.length === 1 ? `Quiz Unità ${units[0]}` : units.length === 7 ? 'Quiz su tutte le unità' : `Quiz Unità ${units.join(', ')}`, units }
}

export function QuizSession({ query }: { query: URLSearchParams }) {
  const { state, actions } = useStore()
  const mode = query.get('mode') ?? (query.get('unit') ? 'mix' : 'mix')
  const session = useMemo(() => buildSession(mode, query, state), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<Record<string, number[]>>({})
  const [rev, setRev] = useState<Record<string, boolean>>({})
  const [res, setRes] = useState<Record<string, boolean>>({})
  const [done, setDone] = useState(false)
  const start = useRef(Date.now())
  const qs = session.ids.map((id) => Q_BY_ID[id]).filter(Boolean)
  const q = qs[i]

  useEffect(() => {
    const iv = window.setInterval(() => { if (document.visibilityState === 'visible') actions.addStudySeconds(20) }, 20_000)
    return () => window.clearInterval(iv)
  }, [actions])

  if (!qs.length) return <Page><Empty icon={<ClipboardCheck size={26} />} title="Nessuna domanda disponibile" text="Per questa selezione non ci sono domande. Prova un'altra modalità." action={<a className="btn-primary" href={href('/quiz')}>Torna ai quiz</a>} /></Page>

  const reveal = () => {
    setRev((r) => ({ ...r, [q.id]: true }))
    if (q.kind !== 'open') { const ok = isCorrect(q, ans[q.id]); setRes((r) => ({ ...r, [q.id]: ok })); actions.recordAnswer(q.id, ok) }
  }
  const finish = () => {
    const score = Object.values(res).filter(Boolean).length
    const rec: QuizRecord = { id: Math.random().toString(36).slice(2, 10), date: Date.now(), mode: mode as QuizRecord['mode'], label: session.label, score, total: qs.length, durationSec: Math.round((Date.now() - start.current) / 1000), units: session.units, wrong: qs.filter((x) => res[x.id] === false).map((x) => x.id) }
    actions.addQuizRecord(rec)
    setDone(true)
    window.scrollTo({ top: 0 })
  }

  if (done) {
    const score = Object.values(res).filter(Boolean).length
    const wrong = qs.filter((x) => res[x.id] === false)
    return (
      <Page>
        <PageHeader eyebrow="Risultato" title={session.label} />
        <div className="card mb-4 flex items-center gap-5 p-5">
          <div className={`text-5xl font-bold tabular-nums ${score / qs.length >= 0.7 ? 'text-ok' : score / qs.length >= 0.5 ? 'text-amber' : 'text-danger'}`}>{pct(score / qs.length)}</div>
          <div><div className="text-lg font-semibold">{score} su {qs.length} corrette</div><div className="text-sm text-muted">Le risposte sono state registrate nelle statistiche.</div></div>
        </div>
        {wrong.length > 0 && (
          <section className="grid gap-3">
            <h2 className="font-semibold">Da rivedere</h2>
            {wrong.map((w) => (
              <div key={w.id} className="card p-4">
                <div className="flex gap-2 font-medium"><XCircle size={18} className="mt-0.5 shrink-0 text-danger" />{w.q}</div>
                {w.options && <div className="mt-2 text-sm"><span className="text-muted">Corretta: </span><span className="font-medium text-ok">{w.correct!.map((c) => w.options![c]).join(' · ')}</span></div>}
                <Md text={w.explanation} className="mt-2 !text-[0.95rem] text-muted" />
                <a className="mt-2 inline-block text-sm font-medium text-accent" href={href(`/lezione/${w.topicId}`)}>Rivedi la lezione</a>
              </div>
            ))}
          </section>
        )}
        <div className="mt-5 grid gap-2 sm:grid-cols-2"><a className="btn-primary" href={href('/quiz')}>Torna ai quiz</a><button className="btn-ghost" onClick={() => window.location.reload()}><RotateCcw size={18} />Ripeti con nuove domande</button></div>
      </Page>
    )
  }

  const answered = Object.keys(res).length
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-3xl flex-col pl-safe pr-safe safe-top">
      <header className="flex h-14 items-center gap-2">
        <button className="tap -ml-2 grid place-items-center rounded-full hover:bg-surface2" onClick={() => navigate('/quiz')} aria-label="Esci dal quiz"><X size={22} /></button>
        <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{session.label}</div><div className="text-xs text-muted">Domanda {i + 1} di {qs.length} · {Object.values(res).filter(Boolean).length} corrette</div></div>
      </header>
      <ProgressBar value={answered / qs.length} label="Avanzamento del quiz" />
      <div className="mt-2 flex items-center gap-2 text-xs text-muted"><span className="chip">U{q.unit}</span><span className="truncate">{TOPIC_BY_ID[q.topicId]?.title}</span></div>
      <div className="flex-1 py-4" key={q.id}>
        <QuestionView q={q} value={ans[q.id]} onChange={(v) => setAns((a) => ({ ...a, [q.id]: v }))} revealed={!!rev[q.id]} onReveal={reveal}
          onSelfGrade={(ok) => { setRes((r) => ({ ...r, [q.id]: ok })); actions.recordAnswer(q.id, ok) }} />
      </div>
      <div className="sticky bottom-0 grid grid-cols-2 gap-2 bg-bg/90 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
        <button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Precedente</button>
        {i < qs.length - 1
          ? <button className="btn-primary" onClick={() => setI(i + 1)} disabled={!rev[q.id]}>Successiva<ArrowRight size={18} /></button>
          : <button className="btn-primary" onClick={finish} disabled={!rev[q.id]}><Check size={18} />Termina</button>}
      </div>
    </div>
  )
}
