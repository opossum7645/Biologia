import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, Check, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { Page } from '../components/Shell'
import { PageHeader, ProgressBar, Segmented, Sheet } from '../components/ui'
import { TOPIC_BY_ID, UNITS, TOTAL_CFU } from '../content'
import { generatePlan, TASK_META } from '../lib/planner'
import { href } from '../lib/router'
import { fmtDuration } from '../lib/stats'
import { todayKey, useStore, type Plan, type PlanTask } from '../lib/store'

export default function Planner() {
  const { state, actions } = useStore()
  const [editing, setEditing] = useState(!state.plan)
  if (!state.plan || editing) return <Setup onDone={() => setEditing(false)} hasPlan={!!state.plan} />
  return <PlanView plan={state.plan} onRegenerate={() => setEditing(true)} onClear={() => { if (confirm('Eliminare il piano?')) actions.setPlan(null) }} />
}

function Setup({ onDone, hasPlan }: { onDone: () => void; hasPlan: boolean }) {
  const { state, actions } = useStore()
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 7)
  const [examDate, setExamDate] = useState(state.prefs.examDate || todayKey(tomorrow))
  const [start, setStart] = useState(todayKey())
  const [hours, setHours] = useState(state.plan?.hoursPerDay ?? 6)
  const [level, setLevel] = useState<Plan['level']>(state.plan?.level ?? 'intermedio')
  const days = Math.max(0, Math.round((new Date(examDate + 'T00:00').getTime() - new Date(start + 'T00:00').getTime()) / 86_400_000))
  const valid = days >= 1
  return (
    <Page>
      <PageHeader eyebrow="Modalità intensiva" title="Esame tra pochi giorni" subtitle="Genera un piano giornaliero con studio, ripetizione, flashcard, quiz, recupero lacune e simulazioni. Il tempo è assegnato in proporzione ai CFU." />
      <form className="card grid gap-5 p-4 sm:p-6" onSubmit={(e) => { e.preventDefault(); if (!valid) return; actions.setPrefs({ examDate }); actions.setPlan(generatePlan({ examDate, startDate: start, hoursPerDay: hours, level }, state)); onDone() }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm"><span className="label">Data dell'esame</span><input className="input" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} required /></label>
          <label className="grid gap-1 text-sm"><span className="label">Inizio del piano</span><input className="input" type="date" value={start} onChange={(e) => setStart(e.target.value)} required /></label>
        </div>
        <div className="text-sm text-muted" aria-live="polite">{valid ? `Giorni disponibili: ${days}` : 'La data dell\'esame deve essere successiva all\'inizio del piano.'}</div>
        <div>
          <div className="label mb-2">Ore di studio al giorno: <span className="text-ink">{hours}</span></div>
          <input type="range" min={1} max={12} step={0.5} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="h-11 w-full accent-[rgb(var(--accent))]" aria-label="Ore di studio al giorno" />
        </div>
        <div><div className="label mb-2">Preparazione iniziale</div><Segmented label="Preparazione iniziale" value={level} onChange={setLevel} options={[{ value: 'base', label: 'Base' }, { value: 'intermedio', label: 'Intermedia' }, { value: 'avanzato', label: 'Buona' }]} /></div>
        <div className="rounded-2xl bg-surface2/60 p-4 text-sm text-muted">
          <div className="mb-2 font-medium text-ink">Quota di studio per unità</div>
          <div className="grid gap-1.5">{UNITS.map((u) => <div key={u.n} className="flex items-center gap-3"><span className="w-8 font-semibold">U{u.n}</span><ProgressBar value={u.cfu / TOTAL_CFU / 0.3} color={u.color} label={`Quota unità ${u.n}`} /><span className="w-12 text-right tabular-nums">{Math.round((u.cfu / TOTAL_CFU) * 100)}%</span></div>)}</div>
          <p className="mt-2">L'Unità 5 (1,75 CFU) riceve la quota maggiore. Gli argomenti già completati non vengono ripianificati.</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <button className="btn-primary" disabled={!valid} type="submit"><CalendarCheck size={18} />{hasPlan ? 'Rigenera il piano' : 'Genera il piano'}</button>
          {hasPlan && <button type="button" className="btn-ghost" onClick={onDone}>Annulla</button>}
        </div>
      </form>
    </Page>
  )
}

function PlanView({ plan, onRegenerate, onClear }: { plan: Plan; onRegenerate: () => void; onClear: () => void }) {
  const { actions } = useStore()
  const today = todayKey()
  const todayRef = useRef<HTMLLIElement>(null)
  const [edit, setEdit] = useState<{ day: number; task?: PlanTask } | null>(null)
  useEffect(() => { todayRef.current?.scrollIntoView({ block: 'start' }) }, [])
  const total = plan.days.reduce((a, d) => a + d.tasks.length, 0)
  const done = plan.days.reduce((a, d) => a + d.tasks.filter((t) => t.done).length, 0)

  const setDays = (fn: (days: Plan['days']) => Plan['days']) => actions.setPlan({ ...plan, days: fn(plan.days) })
  const toggle = (di: number, id: string) => setDays((ds) => ds.map((d, k) => (k !== di ? d : { ...d, tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })))
  const remove = (di: number, id: string) => setDays((ds) => ds.map((d, k) => (k !== di ? d : { ...d, tasks: d.tasks.filter((t) => t.id !== id) })))
  const save = (di: number, task: PlanTask) => setDays((ds) => ds.map((d, k) => (k !== di ? d : { ...d, tasks: d.tasks.some((t) => t.id === task.id) ? d.tasks.map((t) => (t.id === task.id ? task : t)) : [...d.tasks, task] })))

  const link = (t: PlanTask) => t.topicId ? href(`/lezione/${t.topicId}`) : t.type === 'flashcard' ? href('/flashcard?mode=due') : t.type === 'quiz' ? href(t.unit ? `/quiz/sessione?unit=${t.unit}` : '/quiz/sessione?mode=daily') : t.type === 'simulazione' ? href('/esame') : t.type === 'lacune' ? href('/quiz/sessione?mode=errors') : t.type === 'ripasso' ? href(t.unit ? `/orale?unit=${t.unit}` : '/orale') : undefined

  return (
    <Page wide>
      <PageHeader eyebrow="Piano intensivo" title="Il tuo piano di studio" subtitle={`Esame il ${new Date(plan.examDate + 'T00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })} · ${plan.hoursPerDay} h/giorno · ${plan.days.length} giorni`}
        right={<div className="flex gap-1"><button className="tap grid place-items-center rounded-full border border-line" onClick={onRegenerate} aria-label="Modifica o rigenera il piano"><RotateCcw size={18} /></button><button className="tap grid place-items-center rounded-full border border-line" onClick={onClear} aria-label="Elimina il piano"><Trash2 size={18} /></button></div>} />
      <div className="card mb-4 flex items-center gap-3 p-4"><div className="text-sm font-medium">Attività completate</div><ProgressBar value={total ? done / total : 0} label="Attività completate" /><div className="text-sm tabular-nums text-muted">{done}/{total}</div></div>

      <ol className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {plan.days.map((d, di) => {
          const isToday = d.date === today
          const mins = d.tasks.reduce((a, t) => a + t.minutes, 0)
          const dDone = d.tasks.filter((t) => t.done).length
          return (
            <li key={d.date} ref={isToday ? todayRef : undefined} className={`card scroll-mt-24 overflow-hidden ${isToday ? 'ring-2 ring-accent' : ''} ${d.date < today ? 'opacity-80' : ''}`}>
              <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
                <div><div className="font-semibold capitalize">{new Date(d.date + 'T00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'short' })}{isToday && <span className="chip ml-2 !bg-accent !text-accentInk">Oggi</span>}</div><div className="text-xs text-muted">Giorno {di + 1} · {fmtDuration(mins * 60)} · {dDone}/{d.tasks.length}</div></div>
                <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => setEdit({ day: di })} aria-label="Aggiungi attività"><Plus size={20} /></button>
              </div>
              <ul className="divide-y divide-line">
                {d.tasks.map((t) => (
                  <li key={t.id} className="flex items-start gap-2 px-2 py-1.5">
                    <button onClick={() => toggle(di, t.id)} aria-pressed={t.done} aria-label={t.done ? 'Segna come da fare' : 'Segna come completata'} className="tap grid shrink-0 place-items-center">
                      <span className={`grid h-6 w-6 place-items-center rounded-lg border-2 ${t.done ? 'border-ok bg-ok text-white' : 'border-line'}`}>{t.done && <Check size={14} strokeWidth={3} />}</span>
                    </button>
                    <div className="min-w-0 flex-1 py-2">
                      <a href={link(t)} className={`block break-words-safe text-sm leading-snug ${t.done ? 'text-muted line-through' : 'font-medium'}`}>{t.topicId ? t.label.replace(/^.*?: /, '') : t.label}</a>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted"><span className="rounded-full px-2 py-0.5 font-semibold" style={{ background: TASK_META[t.type].color + '22', color: TASK_META[t.type].color }}>{TASK_META[t.type].label}</span>{t.unit && <span>U{t.unit}</span>}<span>{t.minutes} min</span>{t.topicId && t.label.startsWith('Studio rapido') && <span>· rapido</span>}</div>
                    </div>
                    <button className="tap grid shrink-0 place-items-center rounded-full text-muted hover:bg-surface2" onClick={() => setEdit({ day: di, task: t })} aria-label="Modifica attività"><Pencil size={16} /></button>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
      <TaskEditor edit={edit} onClose={() => setEdit(null)} onSave={(di, t) => { save(di, t); setEdit(null) }} onDelete={(di, id) => { remove(di, id); setEdit(null) }} />
    </Page>
  )
}

function TaskEditor({ edit, onClose, onSave, onDelete }: { edit: { day: number; task?: PlanTask } | null; onClose: () => void; onSave: (d: number, t: PlanTask) => void; onDelete: (d: number, id: string) => void }) {
  const [label, setLabel] = useState('')
  const [minutes, setMinutes] = useState(30)
  const [type, setType] = useState<PlanTask['type']>('altro')
  useEffect(() => { if (edit) { setLabel(edit.task?.label ?? ''); setMinutes(edit.task?.minutes ?? 30); setType(edit.task?.type ?? 'altro') } }, [edit])
  if (!edit) return null
  return (
    <Sheet open onClose={onClose} title={edit.task ? 'Modifica attività' : 'Nuova attività'}>
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); if (!label.trim()) return; onSave(edit.day, { ...(edit.task ?? { id: Math.random().toString(36).slice(2, 9), done: false }), label: label.trim(), minutes, type }) }}>
        <label className="grid gap-1 text-sm"><span className="label">Descrizione</span><input className="input" value={label} onChange={(e) => setLabel(e.target.value)} required autoFocus /></label>
        {edit.task?.topicId && <a className="text-sm text-accent" href={href(`/lezione/${edit.task.topicId}`)}>Apri: {TOPIC_BY_ID[edit.task.topicId]?.title}</a>}
        <label className="grid gap-1 text-sm"><span className="label">Durata (minuti)</span><input className="input" type="number" min={5} max={600} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} /></label>
        <label className="grid gap-1 text-sm"><span className="label">Tipo</span>
          <select className="input" value={type} onChange={(e) => setType(e.target.value as PlanTask['type'])}>{Object.entries(TASK_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {edit.task ? <button type="button" className="btn-ghost !text-danger" onClick={() => onDelete(edit.day, edit.task!.id)}><Trash2 size={18} />Elimina</button> : <button type="button" className="btn-ghost" onClick={onClose}>Annulla</button>}
          <button className="btn-primary" type="submit">Salva</button>
        </div>
      </form>
    </Sheet>
  )
}
