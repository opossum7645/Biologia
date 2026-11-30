import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Circle, Info, Mic, MicOff, Shuffle } from 'lucide-react'
import { Md } from '../components/Md'
import { Page } from '../components/Shell'
import { PageHeader, Segmented } from '../components/ui'
import { TOPIC_BY_ID, UNITS } from '../content'
import { ORALS, shuffle } from '../lib/bank'
import { href, navigate } from '../lib/router'
import { useStore } from '../lib/store'

// Riconoscimento vocale del browser (se disponibile)
type SR = { lang: string; continuous: boolean; interimResults: boolean; start: () => void; stop: () => void; onresult: ((e: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null }
const getSR = (): (new () => SR) | undefined => (window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const STOP = new Set(['della', 'delle', 'degli', 'dello', 'nella', 'nelle', 'sono', 'come', 'anche', 'quando', 'tramite', 'quindi', 'verso', 'dalla', 'dalle', 'alla', 'alle', 'sulla', 'questo', 'questa', 'perche'])
function keywordHit(concept: string, answer: string) {
  const a = norm(answer)
  const words = norm(concept).split(/[^a-z0-9αβγκ²⁺]+/i).filter((w) => w.length >= 4 && !STOP.has(w))
  if (!words.length) return false
  const hits = words.filter((w) => a.includes(w.slice(0, Math.max(4, w.length - 2))))
  return hits.length >= Math.ceil(words.length / 2)
}

export default function Oral({ unit, topic }: { unit?: number; topic?: string }) {
  const { state, actions } = useStore()
  const pool = useMemo(() => ORALS.filter((o) => (topic ? o.topicId === topic : unit ? o.unit === unit : true)), [unit, topic])
  const [order, setOrder] = useState(pool)
  useEffect(() => setOrder(pool), [pool])
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [shown, setShown] = useState(false)
  const [checked, setChecked] = useState<Record<number, boolean>>({})
  const [listening, setListening] = useState(false)
  const recRef = useRef<SR | null>(null)
  const taRef = useRef<HTMLTextAreaElement>(null)
  const SRC = getSR()
  const o = order[Math.min(i, order.length - 1)]

  useEffect(() => { setText(''); setShown(false); setChecked({}); stopRec() }, [i, order]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopRec(), []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const ta = taRef.current; if (ta) { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 420) + 'px' } }, [text])

  function stopRec() { try { recRef.current?.stop() } catch { /* */ } recRef.current = null; setListening(false) }
  function startRec() {
    if (!SRC) return
    const r = new SRC()
    r.lang = 'it-IT'; r.continuous = true; r.interimResults = false
    r.onresult = (e) => {
      let add = ''
      for (let k = e.resultIndex; k < e.results.length; k++) if (e.results[k].isFinal) add += e.results[k][0].transcript
      if (add) setText((t) => (t ? t.trimEnd() + ' ' : '') + add.trim())
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    try { r.start(); recRef.current = r; setListening(true) } catch { setListening(false) }
  }

  const filterVal = topic ? 'topic' : unit ? String(unit) : 'all'

  if (!o) return <Page><PageHeader title="Interrogazione orale" /><p className="text-muted">Nessuna domanda disponibile.</p></Page>
  const g = state.oral[o.id]?.grade

  return (
    <Page>
      <PageHeader eyebrow="Ripetizione orale" title="Interrogazione orale" subtitle="Rispondi come all'esame, poi confronta con la risposta modello." />

      {!topic && (
        <div className="no-scrollbar -mx-4 mb-4 overflow-x-auto px-4">
          <Segmented label="Filtra per unità" value={filterVal} onChange={(v) => { setI(0); navigate(v === 'all' ? '/orale' : `/orale?unit=${v}`) }}
            options={[{ value: 'all', label: 'Tutte' }, ...UNITS.map((u) => ({ value: String(u.n), label: `U${u.n}` }))]} />
        </div>
      )}
      {topic && <a href={href(`/lezione/${topic}`)} className="chip mb-4 !text-sm hover:text-ink"><ArrowLeft size={14} />{TOPIC_BY_ID[topic]?.title}</a>}

      <div className="mb-3 flex items-center justify-between gap-2 text-sm text-muted">
        <span>Domanda {i + 1} di {order.length}{g !== undefined && <span className="ml-2 chip">ultima valutazione: {['da ripassare', 'parziale', 'solida'][g]}</span>}</span>
        <button className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 hover:bg-surface2" onClick={() => { setOrder(shuffle(pool)); setI(0) }}><Shuffle size={16} />Mescola</button>
      </div>

      <section className="card p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2"><span className="chip">U{o.unit}</span><span className="text-xs text-muted">{TOPIC_BY_ID[o.topicId]?.title}</span></div>
        <h2 className="mt-3 break-words-safe text-[clamp(1.2rem,1.05rem+0.8vw,1.5rem)] font-semibold leading-snug">{o.q}</h2>

        <label htmlFor="oral-ans" className="mt-4 block text-sm text-muted">La tua risposta {SRC ? '(scrivi o detta a voce)' : '(scrivi o ripeti ad alta voce)'}</label>
        <textarea id="oral-ans" ref={taRef} className="input mt-1 min-h-[140px] py-3 leading-relaxed" value={text} onChange={(e) => setText(e.target.value)} disabled={shown} placeholder="Formula la risposta completa, con definizioni, meccanismi ed esempi…" />
        {listening && <p className="mt-2 flex items-center gap-2 text-sm text-danger" role="status"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-danger" />Sto ascoltando…</p>}
      </section>

      <div className="sticky bottom-[calc(var(--nav-h)+env(safe-area-inset-bottom))] z-10 -mx-4 mt-3 bg-bg/90 px-4 py-2 backdrop-blur md:bottom-0">
        <div className="grid grid-cols-[auto_1fr] gap-2">
          {SRC ? (
            <button className={`btn-ghost ${listening ? '!bg-danger/15 !text-danger' : ''}`} onClick={() => (listening ? stopRec() : startRec())} disabled={shown} aria-label={listening ? 'Ferma la dettatura' : 'Avvia la dettatura vocale'}>
              {listening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          ) : <span />}
          {!shown ? <button className="btn-primary" onClick={() => { stopRec(); setShown(true) }}>Mostra la risposta modello</button>
            : <div className="grid grid-cols-2 gap-2"><button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={18} />Prec.</button><button className="btn-primary" disabled={i >= order.length - 1} onClick={() => setI(i + 1)}>Succ.<ArrowRight size={18} /></button></div>}
        </div>
      </div>

      {shown && (
        <section className="fade-in mt-4 grid gap-4">
          <div className="card p-4 sm:p-6">
            <div className="label">Risposta modello</div>
            <Md text={o.model} className="mt-2" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-4">
              <div className="label mb-2">Concetti indispensabili</div>
              <p className="mb-2 flex gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" />Spunta quelli che hai citato. Il pallino pieno è solo un'indicazione automatica basata su parole chiave, non una valutazione.</p>
              <ul className="grid gap-1.5">
                {o.must.map((m, k) => {
                  const auto = text.length > 10 && keywordHit(m, text)
                  return (
                    <li key={k}>
                      <button className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-3 text-left text-sm ${checked[k] ? 'border-ok bg-ok/10' : 'border-line'}`} onClick={() => setChecked((c) => ({ ...c, [k]: !c[k] }))} aria-pressed={!!checked[k]}>
                        {checked[k] ? <CheckCircle2 size={18} className="shrink-0 text-ok" /> : <Circle size={18} className="shrink-0 text-muted" />}
                        <span className="flex-1">{m}</span>
                        {auto && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" title="Parole chiave trovate nella tua risposta" />}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="grid content-start gap-4">
              <div className="card p-4"><div className="label mb-2">Dettagli importanti</div><ul className="grid gap-1.5 text-[0.95rem]">{o.details.map((d, k) => <li key={k}>• {d}</li>)}</ul></div>
              <div className="card border-danger/30 p-4"><div className="label mb-2 !text-danger">Errori da evitare</div><ul className="grid gap-1.5 text-[0.95rem]">{o.avoid.map((d, k) => <li key={k} className="flex gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" />{d}</li>)}</ul></div>
            </div>
          </div>
          <div className="card p-4">
            <div className="label mb-1">Valutazione della preparazione (autovalutazione)</div>
            <p className="mb-3 text-sm text-muted">Concetti spuntati: {Object.values(checked).filter(Boolean).length}/{o.must.length}. Come è andata?</p>
            <div className="grid grid-cols-3 gap-2">
              {['Da ripassare', 'Parziale', 'Solida'].map((l, k) => (
                <button key={l} onClick={() => actions.gradeOral(o.id, k)} className={`min-h-[52px] rounded-xl border-2 text-sm font-semibold ${g === k ? ['border-danger bg-danger/10 text-danger', 'border-amber bg-amber/10 text-amber', 'border-ok bg-ok/10 text-ok'][k] : 'border-line'}`}>{l}</button>
              ))}
            </div>
          </div>
        </section>
      )}
    </Page>
  )
}
