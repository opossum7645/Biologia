import { useEffect, useState } from 'react'
import { Check, CheckCircle2, Circle, Square, SquareCheck, X, XCircle } from 'lucide-react'
import type { QuizQuestion } from '../content/types'
import { isCorrect } from '../lib/bank'
import { Md } from './Md'

const TAGS: Record<string, string> = { ragionamento: 'Ragionamento', confronto: 'Confronto', meccanismo: 'Meccanismo', definizione: 'Definizione' }

/** Domanda con selezione, verifica e spiegazione. In modalità esame (`exam`) non mostra il feedback. */
export function QuestionView({ q, value, onChange, revealed, onReveal, exam, onSelfGrade, compact }: {
  q: QuizQuestion
  value: number[] | undefined
  onChange: (v: number[]) => void
  revealed: boolean
  onReveal?: () => void
  exam?: boolean
  onSelfGrade?: (correct: boolean) => void
  compact?: boolean
}) {
  const multi = q.kind === 'multi'
  const sel = value ?? []
  const [text, setText] = useState('')
  const [self, setSelf] = useState<null | boolean>(null)
  useEffect(() => { setText(''); setSelf(null) }, [q])

  const toggle = (i: number) => {
    if (revealed) return
    if (multi) onChange(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i].sort())
    else onChange([i])
  }

  // scorciatoie da tastiera: 1-6 per selezionare
  useEffect(() => {
    if (q.kind === 'open') return
    const on = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const n = Number(e.key)
      if (n >= 1 && n <= (q.options?.length ?? 0)) { e.preventDefault(); toggle(n - 1) }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })

  const correct = q.kind !== 'open' && revealed ? isCorrect(q, sel) : null

  return (
    <div className="grid gap-4">
      <div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          <span className="chip">{q.kind === 'single' ? 'Risposta singola' : q.kind === 'multi' ? 'Risposta multipla' : 'Domanda aperta'}</span>
          {q.tag && <span className="chip">{TAGS[q.tag]}</span>}
        </div>
        <p className={`break-words-safe font-semibold leading-snug ${compact ? 'text-[1.02rem]' : 'text-[clamp(1.08rem,1rem+0.4vw,1.25rem)]'}`}>{q.q}</p>
        {multi && !revealed && <p className="mt-1 text-sm text-muted">Seleziona tutte le risposte corrette.</p>}
      </div>

      {q.kind !== 'open' && (
        <ul className="grid gap-2.5" role={multi ? 'group' : 'radiogroup'} aria-label="Alternative">
          {q.options!.map((opt, i) => {
            const chosen = sel.includes(i)
            const isRight = q.correct!.includes(i)
            let cls = 'border-line bg-surface hover:border-accent/50'
            if (!revealed && chosen) cls = 'border-accent bg-accent/10'
            if (revealed && isRight) cls = 'border-ok bg-ok/10'
            if (revealed && chosen && !isRight) cls = 'border-danger bg-danger/10'
            const Icon = revealed ? (isRight ? CheckCircle2 : chosen ? XCircle : multi ? Square : Circle) : multi ? (chosen ? SquareCheck : Square) : chosen ? CheckCircle2 : Circle
            return (
              <li key={i}>
                <button type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={chosen} disabled={revealed && !exam}
                  onClick={() => toggle(i)}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${cls} disabled:cursor-default`}>
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center text-xs font-bold text-muted">
                    <Icon size={22} className={revealed && isRight ? 'text-ok' : revealed && chosen ? 'text-danger' : chosen ? 'text-accent' : 'text-muted'} />
                  </span>
                  <span className="min-w-0 flex-1 break-words-safe leading-snug"><span className="sr-only">{i + 1}. </span>{opt}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {q.kind === 'open' && (
        <div className="grid gap-2">
          <label className="text-sm text-muted" htmlFor="open-ans">Scrivi (o ragiona a voce) la tua risposta, poi confrontala con la risposta modello.</label>
          <textarea id="open-ans" value={text} onChange={(e) => setText(e.target.value)} rows={4} disabled={revealed}
            className="input min-h-[120px] py-3 leading-relaxed" placeholder="La tua risposta…" />
        </div>
      )}

      {!exam && !revealed && (
        <button className="btn-primary" disabled={q.kind !== 'open' && sel.length === 0} onClick={onReveal}>
          {q.kind === 'open' ? 'Mostra la risposta modello' : 'Verifica'}
        </button>
      )}

      {!exam && revealed && (
        <div className={`fade-in rounded-2xl border p-4 ${q.kind === 'open' ? 'border-line bg-surface2/60' : correct ? 'border-ok/40 bg-ok/8' : 'border-danger/40 bg-danger/8'}`} role="status">
          {q.kind !== 'open' && (
            <div className={`mb-2 flex items-center gap-2 font-semibold ${correct ? 'text-ok' : 'text-danger'}`}>
              {correct ? <Check size={18} /> : <X size={18} />}{correct ? 'Risposta corretta' : 'Risposta non corretta'}
            </div>
          )}
          {q.kind === 'open' && (
            <>
              <div className="label mb-1">Risposta modello</div>
              <Md text={q.model!} className="!text-[0.98rem]" />
            </>
          )}
          <div className="label mb-1 mt-2">Spiegazione</div>
          <Md text={q.explanation} className="!text-[0.98rem]" />
          {q.kind === 'open' && onSelfGrade && (
            <div className="mt-3">
              <div className="mb-2 text-sm text-muted">Autovalutazione (l'app non corregge automaticamente le risposte libere):</div>
              <div className="grid grid-cols-2 gap-2">
                <button className={`btn-outline ${self === true ? '!border-ok !bg-ok/10' : ''}`} onClick={() => { setSelf(true); onSelfGrade(true) }}>Ho risposto bene</button>
                <button className={`btn-outline ${self === false ? '!border-danger !bg-danger/10' : ''}`} onClick={() => { setSelf(false); onSelfGrade(false) }}>Da ripassare</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
