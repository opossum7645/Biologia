import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, RotateCcw, Undo2 } from 'lucide-react'
import { Md } from '../components/Md'
import { Empty, ProgressBar } from '../components/ui'
import { TOPIC_BY_ID, UNITS } from '../content'
import { CARDS, type BankCard } from '../lib/bank'
import { href } from '../lib/router'
import { GRADE_LABELS, isDue, nextIntervalLabel, type Grade } from '../lib/srs'
import { useStore } from '../lib/store'

function buildQueue(cards: Record<string, import('../lib/srs').CardState>, opts: { unit?: number; topic?: string; mode?: string; newLimit: number }): BankCard[] {
  const now = Date.now()
  let pool = CARDS
  if (opts.topic) pool = pool.filter((c) => c.topicId === opts.topic)
  else if (opts.unit) pool = pool.filter((c) => c.unit === opts.unit)
  if (opts.mode === 'hard') return pool.filter((c) => cards[c.id] && cards[c.id].grade <= 1).sort((a, b) => cards[a.id].due - cards[b.id].due)
  const due = pool.filter((c) => isDue(cards[c.id], now)).sort((a, b) => cards[a.id].due - cards[b.id].due)
  if (opts.mode === 'due' && due.length) return due
  const fresh = pool.filter((c) => !cards[c.id]).slice(0, opts.topic ? 999 : opts.newLimit)
  const q = [...due, ...fresh]
  if (!q.length && opts.topic) return pool // ripasso libero di un argomento già studiato
  return q
}

export default function Flashcards({ unit, topic, mode }: { unit?: number; topic?: string; mode?: string }) {
  const { state, actions, update } = useStore()
  const initial = useMemo(() => buildQueue(state.cards, { unit, topic, mode, newLimit: state.prefs.newCardsPerSession }),
    // la coda si calcola una sola volta all'avvio della sessione
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [unit, topic, mode])
  const [queue, setQueue] = useState<BankCard[]>(initial)
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [doneCount, setDoneCount] = useState(0)
  const [history, setHistory] = useState<{ queue: BankCard[]; pos: number; done: number; id: string; prev?: import('../lib/srs').CardState }[]>([])
  const total = useRef(initial.length)
  const card = queue[pos]
  const finished = !card

  const label = topic ? TOPIC_BY_ID[topic]?.title : unit ? `Unità ${unit} · ${UNITS.find((u) => u.n === unit)?.short}` : mode === 'hard' ? 'Carte difficili' : 'Tutte le unità'

  const grade = useCallback((g: Grade) => {
    if (!card) return
    setHistory((h) => [...h.slice(-20), { queue, pos, done: doneCount, id: card.id, prev: state.cards[card.id] }])
    actions.gradeCard(card.id, g)
    let nq = queue
    if (g === 0) { nq = [...queue]; nq.splice(Math.min(queue.length, pos + 4), 0, card) }
    else setDoneCount((d) => d + 1)
    setQueue(nq)
    setPos((p) => p + 1)
    setFlipped(false)
  }, [card, queue, pos, doneCount, actions, state.cards])

  const undo = () => {
    const last = history[history.length - 1]
    if (!last) return
    setHistory((h) => h.slice(0, -1))
    setQueue(last.queue); setPos(last.pos); setDoneCount(last.done); setFlipped(true)
    restoreCard(last.id, last.prev) // ripristina lo stato SRS precedente
  }
  const restoreCard = (id: string, prev?: import('../lib/srs').CardState) => update((s) => {
    const cards = { ...s.cards }
    if (prev) cards[id] = prev; else delete cards[id]
    return { ...s, cards }
  })

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (finished) return
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped((f) => !f) }
      if (flipped && ['1', '2', '3', '4'].includes(e.key)) grade((Number(e.key) - 1) as Grade)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [flipped, grade, finished])

  // tempo di studio
  useEffect(() => {
    const iv = window.setInterval(() => { if (document.visibilityState === 'visible') actions.addStudySeconds(20) }, 20_000)
    return () => window.clearInterval(iv)
  }, [actions])

  const remaining = Math.max(0, queue.length - pos)

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-2xl flex-col pl-safe pr-safe safe-top">
      <header className="flex h-14 items-center gap-2">
        <a href={href(topic ? `/lezione/${topic}` : '/ripeti')} className="tap -ml-2 grid place-items-center rounded-full hover:bg-surface2" aria-label="Esci dalla sessione"><ArrowLeft size={22} /></a>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{label}</div>
          <div className="text-xs text-muted">{remaining} {remaining === 1 ? 'carta rimanente' : 'carte rimanenti'} · {doneCount} completate</div>
        </div>
        <button className="tap grid place-items-center rounded-full hover:bg-surface2 disabled:opacity-40" onClick={undo} disabled={!history.length} aria-label="Annulla l'ultima valutazione"><Undo2 size={20} /></button>
      </header>
      <ProgressBar value={total.current ? doneCount / Math.max(total.current, doneCount + remaining) : 0} label="Progresso della sessione" />

      {finished ? (
        <div className="flex flex-1 items-center py-8">
          {initial.length === 0 ? (
            <Empty icon={<Check size={26} />} title="Niente da ripassare qui" text="Non ci sono carte in scadenza né carte nuove per questa selezione. Torna più tardi o scegli un'altra unità." action={<a className="btn-primary" href={href('/ripeti')}>Torna a Ripeti</a>} />
          ) : (
            <Empty icon={<Check size={26} />} title="Sessione completata" text={`Hai valutato ${doneCount} carte. Le prossime ripetizioni sono state programmate in base alle tue risposte.`}
              action={<div className="flex flex-wrap justify-center gap-2"><a className="btn-primary" href={href('/ripeti')}>Fine</a><button className="btn-ghost" onClick={() => window.location.reload()}><RotateCcw size={18} />Nuova sessione</button></div>} />
          )}
        </div>
      ) : (
        <>
          <div className="flip mt-5 flex-1">
            <div className={`flip-inner h-full min-h-[min(56dvh,460px)] ${flipped ? 'flipped' : ''}`}>
              <button className="flip-face card absolute inset-0 flex w-full flex-col p-5 text-left sm:p-7" onClick={() => setFlipped(true)} aria-label="Mostra la risposta" aria-hidden={flipped} tabIndex={flipped ? -1 : 0}>
                <div className="flex items-center justify-between gap-2"><span className="chip">U{card.unit}</span><span className="truncate text-xs text-muted">{TOPIC_BY_ID[card.topicId]?.title}</span></div>
                <div className="flex flex-1 items-center justify-center py-4 text-center">
                  <p className="break-words-safe text-[clamp(1.25rem,1.05rem+1.2vw,1.75rem)] font-semibold leading-snug">{card.q}</p>
                </div>
                <div className="text-center text-sm text-muted">Tocca per vedere la risposta</div>
              </button>
              <div className="flip-face flip-back card flex flex-col overflow-hidden p-5 sm:p-7" aria-hidden={!flipped}>
                <div className="label">Risposta</div>
                <div className="mt-1 text-sm text-muted">{card.q}</div>
                <div className="mt-3 flex-1 overflow-y-auto"><Md text={card.a} className="!text-[clamp(1.05rem,1rem+0.4vw,1.2rem)]" /></div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 mt-4 bg-bg/90 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
            {!flipped ? (
              <button className="btn-primary w-full !min-h-[56px] text-base" onClick={() => setFlipped(true)}>Mostra la risposta</button>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Quanto la sapevi?">
                {([0, 1, 2, 3] as Grade[]).map((g) => (
                  <button key={g} onClick={() => grade(g)}
                    className={`flex min-h-[64px] flex-col items-center justify-center rounded-2xl px-2 font-semibold transition active:scale-[.98] ${['bg-danger/15 text-danger', 'bg-amber/15 text-amber', 'bg-accent/15 text-accent', 'bg-ok/15 text-ok'][g]}`}>
                    <span className="text-[0.95rem] leading-tight">{GRADE_LABELS[g]}</span>
                    <span className="text-xs font-medium opacity-80">{g === 0 ? 'ripeti ora' : nextIntervalLabel(state.cards[card.id], g)}</span>
                  </button>
                ))}
              </div>
            )}
            <p className="mt-2 hidden text-center text-xs text-muted md:block">Tastiera: Spazio per girare · 1–4 per valutare</p>
          </div>
        </>
      )}
    </div>
  )
}
