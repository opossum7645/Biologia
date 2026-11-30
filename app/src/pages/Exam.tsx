import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Flag, Grid3x3, Timer, X, XCircle } from 'lucide-react'
import { Md } from '../components/Md'
import { QuestionView } from '../components/QuestionView'
import { Page } from '../components/Shell'
import { Empty, PageHeader, ProgressBar, Segmented, Sheet } from '../components/ui'
import { TOPIC_BY_ID, UNITS } from '../content'
import { isCorrect, pickByCfu, Q_BY_ID } from '../lib/bank'
import { href, navigate } from '../lib/router'
import { pct } from '../lib/stats'
import { useStore, type ExamSession, type QuizRecord } from '../lib/store'

export function ExamSetup() {
  const { state, actions } = useStore()
  const [n, setN] = useState(31)
  const [min, setMin] = useState(45)
  if (state.exam) return <ExamRun />
  const start = () => {
    const ex: ExamSession = { id: Math.random().toString(36).slice(2, 10), startedAt: Date.now(), durationSec: min * 60, qids: pickByCfu(n, UNITS.map((u) => u.n)), answers: {}, flagged: [], current: 0 }
    actions.setExam(ex)
  }
  return (
    <Page>
      <PageHeader eyebrow="Modalità esame" title="Simulazione d'esame" subtitle="Domande a risposta chiusa estratte da tutte le unità in proporzione ai CFU. Nessun feedback fino alla consegna." />
      <div className="card grid gap-5 p-4 sm:p-6">
        <div><div className="label mb-2">Numero di domande</div><Segmented label="Numero di domande" value={n} onChange={setN} options={[15, 31, 45].map((x) => ({ value: x, label: String(x) }))} /></div>
        <div><div className="label mb-2">Durata</div><Segmented label="Durata" value={min} onChange={setMin} options={[20, 45, 60, 90].map((x) => ({ value: x, label: `${x} min` }))} /></div>
        <div className="rounded-2xl bg-surface2/60 p-4 text-sm leading-relaxed text-muted">
          <p>Formato e punteggio sono configurabili e servono per allenarti: verifica sul bando ufficiale numero di domande, tempo e criteri di valutazione dell'esame reale.</p>
          <p className="mt-2">Le risposte vengono salvate automaticamente: se ricarichi la pagina o chiudi l'app, la simulazione riprende da dove eri (il timer continua a scorrere).</p>
        </div>
        <div className="grid gap-1 text-sm">
          <div className="label mb-1">Distribuzione per CFU</div>
          {UNITS.map((u) => <div key={u.n} className="flex items-center gap-3"><span className="w-10 shrink-0 font-semibold">U{u.n}</span><ProgressBar value={u.cfu / 1.75} color={u.color} label={`Peso unità ${u.n}`} /><span className="w-16 shrink-0 text-right tabular-nums text-muted">{u.cfu.toLocaleString('it-IT')} CFU</span></div>)}
        </div>
        <button className="btn-primary !min-h-[56px] text-base" onClick={start}><Timer size={20} />Inizia la simulazione</button>
      </div>
    </Page>
  )
}

function fmt(s: number) { const m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` }

function ExamRun() {
  const { state, actions } = useStore()
  const ex = state.exam!
  const [now, setNow] = useState(Date.now())
  const [grid, setGrid] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const i = Math.min(ex.current, ex.qids.length - 1)
  const q = Q_BY_ID[ex.qids[i]]
  const left = Math.max(0, Math.round((ex.startedAt + ex.durationSec * 1000 - now) / 1000))
  const answeredN = ex.qids.filter((id) => ex.answers[id]?.length).length

  const submit = useCallback(() => {
    const e = state.exam
    if (!e) return
    let score = 0
    const wrong: string[] = []
    for (const id of e.qids) {
      const qq = Q_BY_ID[id]; if (!qq) continue
      const a = e.answers[id]
      const ok = isCorrect(qq, a)
      if (ok) score++; else wrong.push(id)
      if (a?.length) actions.recordAnswer(id, ok)
    }
    const rec: QuizRecord = { id: e.id, date: Date.now(), mode: 'exam', label: `Simulazione (${e.qids.length} domande)`, score, total: e.qids.length, durationSec: Math.min(e.durationSec, Math.round((Date.now() - e.startedAt) / 1000)), units: UNITS.map((u) => u.n), wrong, qids: e.qids, answers: e.answers, flagged: e.flagged }
    actions.addQuizRecord(rec)
    actions.setExam(null)
    navigate(`/esame/risultato/${e.id}`, { replace: true })
  }, [state.exam, actions])

  useEffect(() => {
    const iv = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(iv)
  }, [])
  useEffect(() => { if (left <= 0) submit() }, [left, submit])
  useEffect(() => {
    const iv = window.setInterval(() => { if (document.visibilityState === 'visible') actions.addStudySeconds(20) }, 20_000)
    return () => window.clearInterval(iv)
  }, [actions])

  const go = (k: number) => { actions.patchExam({ current: Math.max(0, Math.min(ex.qids.length - 1, k)) }); setGrid(false); window.scrollTo({ top: 0 }) }
  const flagged = ex.flagged.includes(ex.qids[i])
  const toggleFlag = () => actions.patchExam({ flagged: flagged ? ex.flagged.filter((x) => x !== ex.qids[i]) : [...ex.flagged, ex.qids[i]] })

  if (!q) return null

  const gridView = (
    <div>
      <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted"><span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-accent" />risposta data</span><span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded border border-line" />senza risposta</span><span className="inline-flex items-center gap-1"><Flag size={12} className="text-amber" />segnalata</span></div>
      <ol className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-5">
        {ex.qids.map((id, k) => {
          const a = ex.answers[id]?.length, f = ex.flagged.includes(id)
          return (
            <li key={id}>
              <button onClick={() => go(k)} aria-label={`Domanda ${k + 1}${a ? ', risposta data' : ''}${f ? ', segnalata' : ''}`} aria-current={k === i ? 'true' : undefined}
                className={`relative grid h-11 w-full place-items-center rounded-xl text-sm font-semibold tabular-nums ${a ? 'bg-accent text-accentInk' : 'border border-line'} ${k === i ? 'ring-2 ring-ink ring-offset-2 ring-offset-surface' : ''}`}>
                {k + 1}{f && <Flag size={11} className="absolute right-1 top-1 text-amber" fill="currentColor" />}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )

  return (
    <div className="min-h-[100dvh] bg-bg">
      <header className="glass sticky top-0 z-20 border-b border-line/70 safe-top">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 pl-safe pr-safe">
          <span className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 font-bold tabular-nums ${left < 300 ? 'bg-danger/15 text-danger' : 'bg-surface2'}`} role="timer" aria-label={`Tempo rimanente ${fmt(left)}`}><Timer size={18} />{fmt(left)}</span>
          <div className="min-w-0 flex-1 text-center text-sm text-muted"><span className="font-semibold text-ink">{i + 1}</span>/{ex.qids.length} · {answeredN} risposte</div>
          <button className="tap grid place-items-center rounded-full hover:bg-surface2 lg:hidden" onClick={() => setGrid(true)} aria-label="Mappa delle domande"><Grid3x3 size={20} /></button>
          <button className="btn-outline !min-h-[40px] !px-3 text-sm" onClick={() => setConfirm(true)}>Consegna</button>
        </div>
        <ProgressBar value={answeredN / ex.qids.length} className="!h-1 !rounded-none" label="Domande con risposta" />
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 pl-safe pr-safe pt-5 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 pb-28 lg:pb-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="chip">Domanda {i + 1}</span>
            <button onClick={toggleFlag} aria-pressed={flagged} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3 text-sm ${flagged ? 'border-amber bg-amber/12 text-amber' : 'border-line text-muted'}`}><Flag size={16} fill={flagged ? 'currentColor' : 'none'} />{flagged ? 'Segnalata' : 'Segnala'}</button>
          </div>
          <QuestionView key={q.id} q={q} exam revealed={false} value={ex.answers[q.id]} onChange={(v) => actions.patchExam({ answers: { ...ex.answers, [q.id]: v } })} />
          {ex.answers[q.id]?.length ? <button className="mt-3 text-sm text-muted underline" onClick={() => { const a = { ...ex.answers }; delete a[q.id]; actions.patchExam({ answers: a }) }}>Cancella la risposta</button> : null}
        </div>
        <aside className="hidden lg:block"><div className="card sticky top-20 p-4"><div className="label mb-3">Mappa delle domande</div>{gridView}</div></aside>
      </div>

      <div className="glass fixed inset-x-0 bottom-0 z-20 border-t border-line/70 lg:static lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 pl-safe pr-safe pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:max-w-[calc(72rem-300px)] lg:pb-8">
          <button className="btn-ghost" disabled={i === 0} onClick={() => go(i - 1)}><ArrowLeft size={18} />Precedente</button>
          {i < ex.qids.length - 1 ? <button className="btn-primary" onClick={() => go(i + 1)}>Successiva<ArrowRight size={18} /></button> : <button className="btn-primary" onClick={() => setConfirm(true)}><Check size={18} />Riepilogo</button>}
        </div>
      </div>

      <Sheet open={grid} onClose={() => setGrid(false)} title="Mappa delle domande">{gridView}</Sheet>
      <Sheet open={confirm} onClose={() => setConfirm(false)} title="Riepilogo prima della consegna">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-accent/10 p-3"><div className="text-2xl font-bold tabular-nums">{answeredN}</div><div className="text-xs text-muted">con risposta</div></div>
          <div className="rounded-2xl bg-surface2 p-3"><div className="text-2xl font-bold tabular-nums">{ex.qids.length - answeredN}</div><div className="text-xs text-muted">senza risposta</div></div>
          <div className="rounded-2xl bg-amber/12 p-3"><div className="text-2xl font-bold tabular-nums">{ex.flagged.length}</div><div className="text-xs text-muted">segnalate</div></div>
        </div>
        <div className="mt-4">{gridView}</div>
        <p className="mt-4 text-sm text-muted">Tempo rimanente: {fmt(left)}. Dopo la consegna vedrai punteggio, correzioni e spiegazioni.</p>
        <div className="mt-4 grid grid-cols-2 gap-2"><button className="btn-ghost" onClick={() => setConfirm(false)}>Continua</button><button className="btn-primary" onClick={submit}>Consegna</button></div>
      </Sheet>
    </div>
  )
}

export function ExamResult({ id }: { id: string }) {
  const { state } = useStore()
  const rec = state.quizHistory.find((h) => h.id === id)
  const [filter, setFilter] = useState<'all' | 'wrong' | 'flag'>('wrong')
  const perUnit = useMemo(() => {
    if (!rec?.qids) return []
    return UNITS.map((u) => {
      const ids = rec.qids!.filter((x) => Q_BY_ID[x]?.unit === u.n)
      const ok = ids.filter((x) => isCorrect(Q_BY_ID[x], rec.answers?.[x])).length
      return { u, ok, n: ids.length }
    }).filter((x) => x.n)
  }, [rec])
  if (!rec || !rec.qids) return <Page><Empty icon={<X size={26} />} title="Risultato non trovato" action={<a className="btn-primary" href={href('/quiz')}>Torna ai quiz</a>} /></Page>
  const blank = rec.qids.filter((x) => !rec.answers?.[x]?.length).length
  const list = rec.qids.filter((x) => filter === 'all' || (filter === 'wrong' ? !isCorrect(Q_BY_ID[x], rec.answers?.[x]) : rec.flagged?.includes(x)))
  return (
    <Page>
      <PageHeader eyebrow="Simulazione consegnata" title="Risultato" subtitle={new Date(rec.date).toLocaleString('it-IT', { dateStyle: 'long', timeStyle: 'short' })} />
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="card p-4 sm:col-span-1"><div className="text-xs text-muted">Punteggio</div><div className={`text-3xl font-bold tabular-nums ${rec.score / rec.total >= 0.7 ? 'text-ok' : rec.score / rec.total >= 0.5 ? 'text-amber' : 'text-danger'}`}>{pct(rec.score / rec.total)}</div></div>
        <div className="card p-4"><div className="text-xs text-muted">Corrette</div><div className="text-2xl font-bold tabular-nums">{rec.score}/{rec.total}</div></div>
        <div className="card p-4"><div className="text-xs text-muted">Senza risposta</div><div className="text-2xl font-bold tabular-nums">{blank}</div></div>
        <div className="card p-4"><div className="text-xs text-muted">Tempo</div><div className="text-2xl font-bold tabular-nums">{fmt(rec.durationSec)}</div></div>
      </div>
      <section className="card mt-4 p-4"><div className="label mb-3">Per unità</div>
        <div className="grid gap-2">{perUnit.map(({ u, ok, n }) => <div key={u.n} className="flex items-center gap-3 text-sm"><span className="w-10 shrink-0 font-semibold">U{u.n}</span><ProgressBar value={ok / n} color={u.color} label={`Unità ${u.n}`} /><span className="w-14 shrink-0 text-right tabular-nums text-muted">{ok}/{n}</span></div>)}</div>
      </section>
      <div className="mt-6 mb-3"><Segmented label="Filtro" value={filter} onChange={setFilter} options={[{ value: 'wrong', label: 'Errori e vuote' }, { value: 'flag', label: 'Segnalate' }, { value: 'all', label: 'Tutte' }]} /></div>
      <ol className="grid gap-3">
        {list.map((qid) => {
          const qq = Q_BY_ID[qid]; const a = rec.answers?.[qid] ?? []; const ok = isCorrect(qq, a)
          return (
            <li key={qid} className="card p-4">
              <div className="flex gap-2 font-medium">{ok ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-ok" /> : <XCircle size={18} className="mt-0.5 shrink-0 text-danger" />}<span>{rec.qids!.indexOf(qid) + 1}. {qq.q}</span></div>
              <ul className="mt-2 grid gap-1 text-sm">
                {qq.options!.map((o, k) => <li key={k} className={`rounded-lg px-2 py-1 ${qq.correct!.includes(k) ? 'bg-ok/12 font-medium text-ok' : a.includes(k) ? 'bg-danger/10 text-danger line-through' : 'text-muted'}`}>{o}</li>)}
              </ul>
              {!a.length && <div className="mt-1 text-xs text-muted">Nessuna risposta data.</div>}
              <Md text={qq.explanation} className="mt-2 !text-[0.95rem] text-muted" />
              <a className="mt-1 inline-block text-sm font-medium text-accent" href={href(`/lezione/${qq.topicId}`)}>{TOPIC_BY_ID[qq.topicId]?.title}</a>
            </li>
          )
        })}
        {!list.length && <li className="text-muted">Nessuna domanda in questo filtro.</li>}
      </ol>
      <div className="mt-6 grid gap-2 sm:grid-cols-2"><a className="btn-primary" href={href('/esame')}>Nuova simulazione</a><a className="btn-ghost" href={href('/quiz/sessione?mode=errors')}>Ripassa gli errori</a></div>
    </Page>
  )
}
