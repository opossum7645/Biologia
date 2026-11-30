import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, CalendarClock, CheckCircle2, ClipboardCheck, Clock, Flame, Layers, Settings, Sparkles, Timer, Zap } from 'lucide-react'
import { Page } from '../components/Shell'
import { ProgressBar, ProgressRing, Stat } from '../components/ui'
import { TOPIC_BY_ID, TOPICS, UNITS } from '../content'
import { href } from '../lib/router'
import { daysUntil, fmtDuration, lessonFraction, nextRecommended, overall, pct, streak, weakTopics } from '../lib/stats'
import { todayKey, useStore } from '../lib/store'

function greeting() {
  const h = new Date().getHours()
  return h < 5 ? 'Buonanotte' : h < 13 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera'
}

export default function Home() {
  const { state, actions } = useStore()
  const o = useMemo(() => overall(state), [state])
  const dleft = daysUntil(state.prefs.examDate)
  const last = state.lastTopic ? TOPIC_BY_ID[state.lastTopic.id] : undefined
  const rec = useMemo(() => nextRecommended(state), [state])
  const weak = useMemo(() => weakTopics(state, 3), [state])
  const todaySec = state.study[todayKey()] ?? 0
  const st = streak(state)
  const examActive = !!state.exam

  const continueTopic = last ?? rec
  const continueFrac = lessonFraction(state, continueTopic)

  return (
    <Page wide>
      {/* intestazione */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="label">BIOLOGY MASTER</div>
          <h1 className="mt-1 text-[clamp(1.5rem,1.2rem+1.4vw,2.2rem)] font-bold leading-tight tracking-tight">
            {greeting()}{state.prefs.name ? `, ${state.prefs.name}` : ''}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {dleft !== null ? (
              <span className={`chip !text-sm ${dleft <= 7 ? '!bg-amber/15 !text-amber' : ''}`}><CalendarClock size={15} />{dleft > 0 ? `${dleft} giorni all'esame` : dleft === 0 ? 'Esame oggi' : 'Esame passato'}</span>
            ) : (
              <a href={href('/impostazioni')} className="chip !text-sm hover:text-ink"><CalendarClock size={15} />Imposta la data dell'esame</a>
            )}
            {st > 0 && <span className="chip !text-sm"><Flame size={15} />{st} {st === 1 ? 'giorno' : 'giorni'} di fila</span>}
          </div>
        </div>
        <a href={href('/impostazioni')} className="tap grid shrink-0 place-items-center rounded-full border border-line bg-surface text-muted hover:text-ink" aria-label="Impostazioni"><Settings size={20} /></a>
      </div>

      {!state.onboarded && <Onboarding onDone={(name, date) => { actions.setPrefs({ name, examDate: date }); actions.setOnboarded() }} />}

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="grid min-w-0 gap-4">
          {/* preparazione */}
          <section className="card flex items-center gap-4 p-4 sm:gap-6 sm:p-6" aria-label="Preparazione complessiva">
            <ProgressRing value={o.readiness} size={104} stroke={10} label={<div><div className="text-2xl font-bold tabular-nums">{pct(o.readiness)}</div><div className="text-[10px] font-semibold uppercase tracking-wider text-muted">pronto</div></div>} />
            <div className="min-w-0 flex-1">
              <div className="text-base font-semibold">Preparazione all'esame</div>
              <p className="mt-0.5 text-sm text-muted">Calcolata su lezioni completate, flashcard imparate e risposte corrette, pesate per CFU.</p>
              <div className="mt-3 grid gap-1.5">
                <div className="flex items-center justify-between text-xs text-muted"><span>Progresso lezioni</span><span className="tabular-nums">{pct(o.lessons)}</span></div>
                <ProgressBar value={o.lessons} label="Progresso lezioni" />
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat icon={<Clock size={20} />} label="Tempo studiato" value={fmtDuration(o.studySec)} sub={`oggi ${fmtDuration(todaySec)}`} />
            <Stat icon={<CheckCircle2 size={20} />} label="Argomenti completati" value={`${o.topicsDone}/${TOPICS.length}`} />
            <Stat icon={<Layers size={20} />} label="Ripassi in sospeso" value={o.dueCards} sub={`${o.newCards} carte nuove`} />
            <Stat icon={<ClipboardCheck size={20} />} label="Risposte corrette" value={o.accuracy === null ? '—' : pct(o.accuracy)} sub={`${o.attempts} risposte`} />
          </div>

          {/* continua a studiare */}
          <a href={href(`/lezione/${continueTopic.id}`)} className="group relative overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-card sm:p-6">
            <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-teal/25 blur-3xl" />
            <div className="relative flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal text-navy"><BookOpen size={24} /></div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-teal">{last ? 'Continua a studiare' : 'Inizia a studiare'}</div>
                <div className="mt-1 break-words-safe text-lg font-semibold leading-snug sm:text-xl">{continueTopic.title}</div>
                <div className="mt-1 text-sm text-white/70">Unità {continueTopic.unit} · {continueTopic.minutes} min stimati</div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-teal" style={{ width: pct(continueFrac) }} /></div>
                  <span className="text-sm tabular-nums text-white/80">{pct(continueFrac)}</span>
                </div>
              </div>
              <ArrowRight className="mt-3 hidden shrink-0 transition group-hover:translate-x-1 sm:block" />
            </div>
          </a>

          <div className="grid gap-3 md:grid-cols-2">
            <ActionCard to={`/lezione/${rec.id}`} icon={<Sparkles size={20} />} title="Prossimo argomento consigliato" text={rec.title} meta={`Unità ${rec.unit}`} />
            <ActionCard to="/flashcard?mode=due" icon={<Zap size={20} />} title="Ripasso urgente" text={o.dueCards ? `${o.dueCards} flashcard da ripassare ora` : 'Nessun ripasso in scadenza: impara nuove carte'} meta={weak[0] ? `Punto debole: ${weak[0].topic.title}` : 'Spaced repetition'} tone={o.dueCards ? 'amber' : undefined} />
            <ActionCard to="/quiz/sessione?mode=daily" icon={<ClipboardCheck size={20} />} title="Quiz del giorno" text="10 domande scelte tra argomenti nuovi e punti deboli" meta="~10 minuti" />
            <ActionCard to="/esame" icon={<Timer size={20} />} title={examActive ? 'Simulazione in corso' : 'Simulazione d\'esame'} text={examActive ? 'Riprendi da dove avevi interrotto' : 'Domande distribuite per CFU, con timer'} meta={examActive ? 'Risposte salvate' : 'Modalità senza distrazioni'} tone={examActive ? 'amber' : undefined} />
          </div>
        </div>

        {/* stato unità */}
        <section className="card h-fit p-4 sm:p-5" aria-labelledby="units-h">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="units-h" className="text-base font-semibold">Stato delle sette unità</h2>
            <a href={href('/progressi')} className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-accent">Dettagli</a>
          </div>
          <ul className="grid gap-1">
            {UNITS.map((u, i) => {
              const s = o.per[i]
              return (
                <li key={u.n}>
                  <a href={href(`/studia/${u.n}`)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface2">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-white" style={{ background: u.color }}>{u.n}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-sm font-medium">{u.short}</span>
                        <span className="shrink-0 text-xs tabular-nums text-muted">{pct(s.readiness)}</span>
                      </div>
                      <ProgressBar value={s.readiness} color={u.color} className="mt-1.5 !h-1.5" label={`Unità ${u.n}`} />
                      <div className="mt-1 text-[11px] text-muted">{s.topicsDone}/{s.topicsTotal} lezioni · {u.cfu.toLocaleString('it-IT')} CFU</div>
                    </div>
                  </a>
                </li>
              )
            })}
          </ul>
          {state.plan && <a href={href('/piano')} className="btn-outline mt-3 w-full"><CalendarClock size={18} />Apri il piano di studio</a>}
          {!state.plan && <a href={href('/piano')} className="btn-outline mt-3 w-full"><CalendarClock size={18} />Esame tra pochi giorni? Crea un piano</a>}
        </section>
      </div>
    </Page>
  )
}

function ActionCard({ to, icon, title, text, meta, tone }: { to: string; icon: React.ReactNode; title: string; text: string; meta?: string; tone?: 'amber' }) {
  return (
    <a href={href(to)} className="card group flex items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:border-accent/40">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone === 'amber' ? 'bg-amber/15 text-amber' : 'bg-accent/12 text-accent'}`}>{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted">{title}</div>
        <div className="mt-0.5 break-words-safe font-semibold leading-snug">{text}</div>
        {meta && <div className="mt-1 truncate text-xs text-muted">{meta}</div>}
      </div>
      <ArrowRight size={18} className="mt-1 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
    </a>
  )
}

function Onboarding({ onDone }: { onDone: (name: string, date: string) => void }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  return (
    <section className="card mb-4 border-accent/40 p-4 sm:p-5" aria-label="Configurazione iniziale">
      <div className="text-base font-semibold">Benvenuto in BIOLOGY MASTER</div>
      <p className="mt-1 text-sm text-muted">Due informazioni per personalizzare la dashboard (puoi cambiarle in qualsiasi momento).</p>
      <form className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); onDone(name.trim(), date) }}>
        <label className="grid gap-1 text-sm"><span className="text-muted">Come ti chiami?</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" autoComplete="given-name" /></label>
        <label className="grid gap-1 text-sm"><span className="text-muted">Data dell'esame</span><input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button className="btn-primary self-end" type="submit">Inizia</button>
      </form>
    </section>
  )
}
