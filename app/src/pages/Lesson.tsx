import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpenCheck, Check, ChevronDown, Clock, Eye, EyeOff, Layers, Lightbulb, Link2, ListOrdered, Mic, Microscope, Network, PlayCircle, Sparkles, Target } from 'lucide-react'
import { Md, Table } from '../components/Md'
import { QuestionView } from '../components/QuestionView'
import { ProgressBar, Sheet } from '../components/ui'
import { TOPIC_BY_ID, TOPICS, UNITS } from '../content'
import type { Topic } from '../content/types'
import { Diagram } from '../diagrams'
import { isCorrect } from '../lib/bank'
import { href, navigate } from '../lib/router'
import { lessonFraction, lessonSectionIds, pct } from '../lib/stats'
import { useStore } from '../lib/store'

interface Sec { id: string; num: number | string; title: string; icon: ReactNode; node: ReactNode }

export default function Lesson({ id, focus }: { id: string; focus: boolean }) {
  const t = TOPIC_BY_ID[id]
  if (!t) return <div className="p-8">Lezione non trovata. <a className="text-accent" href={href('/studia')}>Torna all'indice</a></div>
  return <LessonInner key={t.id} t={t} focus={focus} />
}

function LessonInner({ t, focus }: { t: Topic; focus: boolean }) {
  const { state, actions } = useStore()
  const unit = UNITS.find((u) => u.n === t.unit)!
  const idx = TOPICS.findIndex((x) => x.id === t.id)
  const prev = TOPICS[idx - 1], next = TOPICS[idx + 1]
  const lp = state.lessons[t.id]
  const done = new Set(lp?.done ?? [])
  const allIds = lessonSectionIds(t)
  const frac = lessonFraction(state, t)
  const [toc, setToc] = useState(false)
  const [current, setCurrent] = useState<string>('intro')
  const resumeFrom = useRef(lp?.lastSection)

  // registra la visita e il tempo di studio
  useEffect(() => { actions.visitLesson(t.id) }, [t.id, actions])
  useEffect(() => {
    const iv = window.setInterval(() => { if (document.visibilityState === 'visible') actions.addStudySeconds(20) }, 20_000)
    return () => window.clearInterval(iv)
  }, [actions])

  const sections: Sec[] = useMemo(() => {
    const s: Sec[] = []
    s.push({ id: 'intro', num: 1, title: 'Introduzione intuitiva', icon: <Sparkles size={18} />, node: <Md text={t.intro} /> })
    t.sections.forEach((x, i) => s.push({
      id: x.id, num: `2.${i + 1}`, title: x.title, icon: <BookOpenCheck size={18} />,
      node: (
        <>
          {x.body && <Md text={x.body} />}
          {x.keyPoint && <div className="my-3 flex gap-3 rounded-2xl border border-accent/30 bg-accent/8 p-4"><Target size={20} className="mt-0.5 shrink-0 text-accent" /><div><div className="label !text-accent">Concetto chiave</div><div className="mt-0.5 font-medium leading-relaxed">{x.keyPoint}</div></div></div>}
          {x.definitions && <div className="my-3 grid gap-2 sm:grid-cols-2">{x.definitions.map((d) => <div key={d.term} className="rounded-2xl border border-line bg-surface2/50 p-3"><div className="label">Definizione</div><div className="font-semibold">{d.term}</div><div className="mt-1 text-[0.95rem] leading-relaxed text-muted">{d.def}</div></div>)}</div>}
          {x.table && <Table {...x.table} />}
          {i === 0 && t.diagram && <div className="my-4"><div className="label mb-2">Schema interattivo</div><Diagram id={t.diagram} /></div>}
        </>
      ),
    }))
    if (t.steps) s.push({ id: 'steps', num: 3, title: `Meccanismo passo per passo: ${t.steps.title}`, icon: <ListOrdered size={18} />, node: (
      <ol className="grid gap-2">{t.steps.items.map((it, i) => <li key={i} className="flex gap-3 rounded-2xl bg-surface2/60 p-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">{i + 1}</span><span className="pt-0.5 leading-relaxed">{it}</span></li>)}</ol>
    ) })
    s.push({ id: 'examples', num: 4, title: 'Esempi e analogie', icon: <Lightbulb size={18} />, node: <ul className="grid gap-2">{t.examples.map((e, i) => <li key={i} className="rounded-2xl border border-line p-3 leading-relaxed"><Md text={e} className="!text-[1rem] [&_p]:!mb-0" /></li>)}</ul> })
    s.push({ id: 'deep', num: 5, title: 'Approfondimento universitario', icon: <Microscope size={18} />, node: <Md text={t.deepDive} /> })
    s.push({ id: 'links', num: 6, title: 'Collegamenti con altri argomenti', icon: <Network size={18} />, node: (
      <ul className="flex flex-wrap gap-2">{t.links.map((l) => { const lt = TOPIC_BY_ID[l]; return lt ? <li key={l}><a href={href(`/lezione/${l}`)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-3 text-sm hover:border-accent hover:text-accent"><Link2 size={14} /><span className="chip !px-1.5 !py-0">U{lt.unit}</span>{lt.title}</a></li> : null })}</ul>
    ) })
    s.push({ id: 'mistakes', num: 7, title: 'Errori frequenti', icon: <AlertTriangle size={18} />, node: <ul className="grid gap-2">{t.mistakes.map((m, i) => <li key={i} className="flex gap-3 rounded-2xl border border-danger/25 bg-danger/5 p-3 leading-relaxed"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-danger" />{m}</li>)}</ul> })
    s.push({ id: 'summary', num: 8, title: 'Riassunto', icon: <Check size={18} />, node: <ul className="grid gap-2">{t.summary.map((m, i) => <li key={i} className="flex gap-3 leading-relaxed"><Check size={18} className="mt-1 shrink-0 text-accent" />{m}</li>)}</ul> })
    s.push({ id: 'verify', num: 9, title: 'Verifica finale', icon: <Target size={18} />, node: <Verify t={t} /> })
    return s
  }, [t])

  // traccia la sezione visibile
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(`sec-${s.id}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (vis) setCurrent(vis.target.id.replace('sec-', ''))
    }, { rootMargin: '-20% 0px -65% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [sections])
  const lastSaved = useRef<string>('')
  useEffect(() => {
    if (current && current !== lastSaved.current) {
      lastSaved.current = current
      const tm = window.setTimeout(() => actions.visitLesson(t.id, current), 1200)
      return () => window.clearTimeout(tm)
    }
  }, [current, t.id, actions])

  const jump = useCallback((sid: string) => {
    setToc(false)
    const el = document.getElementById(`sec-${sid}`)
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.querySelector<HTMLElement>('h2 button, h2')?.focus({ preventScroll: true }) }
  }, [])

  const tocList = (
    <ol className="grid gap-0.5">
      {sections.map((s) => (
        <li key={s.id}>
          <button onClick={() => jump(s.id)} aria-current={current === s.id ? 'true' : undefined}
            className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-sm transition ${current === s.id ? 'bg-accent/12 font-semibold text-accent' : 'text-muted hover:bg-surface2 hover:text-ink'}`}>
            <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${done.has(s.id) ? 'border-ok bg-ok text-white' : 'border-line'}`}>{done.has(s.id) && <Check size={12} strokeWidth={3} />}</span>
            <span className="w-7 shrink-0 tabular-nums text-xs">{s.num}</span>
            <span className="min-w-0 flex-1 leading-snug">{s.title}</span>
          </button>
        </li>
      ))}
    </ol>
  )

  const resume = resumeFrom.current && resumeFrom.current !== 'intro' ? sections.find((s) => s.id === resumeFrom.current) : undefined

  return (
    <div className={focus ? 'min-h-[100dvh] bg-bg' : ''}>
      {/* barra della lezione */}
      <div className={`glass sticky z-20 border-b border-line/70 ${focus ? 'top-0 safe-top' : 'top-[calc(3.5rem+env(safe-area-inset-top))] md:top-0'}`}>
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-1 pl-safe pr-safe md:px-6">
          <a href={href(`/studia/${t.unit}`)} className="tap grid place-items-center rounded-full hover:bg-surface2" aria-label="Torna all'indice dell'unità"><ArrowLeft size={20} /></a>
          <div className="min-w-0 flex-1 px-1">
            <div className="truncate text-sm font-semibold">{t.title}</div>
            <div className="flex items-center gap-2"><ProgressBar value={frac} className="!h-1 max-w-[160px]" label="Avanzamento lezione" /><span className="text-[11px] tabular-nums text-muted">{pct(frac)}</span></div>
          </div>
          <button className="tap grid place-items-center rounded-full hover:bg-surface2 lg:hidden" onClick={() => setToc(true)} aria-label="Indice della lezione"><ListOrdered size={20} /></button>
          <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => navigate(`/lezione/${t.id}${focus ? '' : '?focus=1'}`, { replace: true })} aria-label={focus ? 'Esci dalla lettura senza distrazioni' : 'Lettura senza distrazioni'} title={focus ? 'Esci dalla modalità lettura' : 'Lettura senza distrazioni'}>
            {focus ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-8 pl-safe pr-safe pt-5 md:px-6 lg:grid-cols-[290px_minmax(0,1fr)] xl:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto pb-6 scrollbar-thin">
            <div className="label mb-2 px-2">Indice della lezione</div>
            {tocList}
          </div>
        </aside>

        <article className={`fade-in mx-auto w-full min-w-0 measure ${focus ? 'pb-16' : ''}`}>
          <header className="mb-6">
            <a href={href(`/studia/${t.unit}`)} className="chip !text-xs" style={{ background: `${unit.color}22`, color: unit.color }}>Unità {unit.n} · {unit.short}</a>
            <h1 className="mt-3 break-words-safe text-[clamp(1.6rem,1.25rem+1.6vw,2.35rem)] font-bold leading-tight tracking-tight">{t.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1"><Clock size={15} />{t.minutes} min stimati</span>
              <span>·</span><span>{sections.length} sezioni</span>
              <span>·</span><span>{t.flashcards.length} flashcard</span>
            </div>
            {resume && !done.has(resume.id) && (
              <button className="btn-outline mt-4 w-full sm:w-auto" onClick={() => jump(resume.id)}><PlayCircle size={18} />Riprendi da: {resume.title}</button>
            )}
          </header>

          <div className="grid gap-4">
            {sections.map((s) => (
              <SectionCard key={s.id} s={s} done={done.has(s.id)} onToggle={() => actions.toggleSection(t.id, s.id, allIds.length)} />
            ))}
          </div>

          <div className="mt-6 grid gap-3">
            <button className={frac >= 1 ? 'btn-outline' : 'btn-primary'} onClick={() => actions.setLessonCompleted(t.id, frac < 1, allIds)}>
              <BookOpenCheck size={18} />{frac >= 1 ? 'Lezione completata · annulla' : 'Segna la lezione come completata'}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a className="btn-ghost" href={href(`/flashcard?topic=${t.id}`)}><Layers size={18} />Flashcard</a>
              <a className="btn-ghost" href={href(`/orale?topic=${t.id}`)}><Mic size={18} />Orale</a>
            </div>
          </div>

          <nav className="mt-6 grid grid-cols-2 gap-3" aria-label="Argomenti adiacenti">
            {prev ? <a href={href(`/lezione/${prev.id}${focus ? '?focus=1' : ''}`)} className="card flex min-h-[72px] items-center gap-2 p-3 hover:border-accent/50"><ArrowLeft size={18} className="shrink-0 text-muted" /><span className="min-w-0"><span className="block text-xs text-muted">Precedente</span><span className="line-clamp-2 text-sm font-medium leading-snug">{prev.title}</span></span></a> : <span />}
            {next ? <a href={href(`/lezione/${next.id}${focus ? '?focus=1' : ''}`)} className="card flex min-h-[72px] items-center justify-end gap-2 p-3 text-right hover:border-accent/50"><span className="min-w-0"><span className="block text-xs text-muted">Successivo</span><span className="line-clamp-2 text-sm font-medium leading-snug">{next.title}</span></span><ArrowRight size={18} className="shrink-0 text-muted" /></a> : <span />}
          </nav>
        </article>
      </div>

      <Sheet open={toc} onClose={() => setToc(false)} title="Indice della lezione">{tocList}</Sheet>
    </div>
  )
}

function SectionCard({ s, done, onToggle }: { s: Sec; done: boolean; onToggle: () => void }) {
  const [open, setOpen] = useState(true)
  return (
    <section id={`sec-${s.id}`} className="card scroll-mt-32 overflow-hidden" aria-labelledby={`h-${s.id}`}>
      <h2 id={`h-${s.id}`} className="m-0">
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-[56px] w-full items-center gap-3 px-4 py-3 text-left sm:px-5">
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${done ? 'bg-ok/15 text-ok' : 'bg-accent/12 text-accent'}`}>{s.icon}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold tabular-nums text-muted">{s.num}</span>
            <span className="block break-words-safe text-[1.05rem] font-semibold leading-snug">{s.title}</span>
          </span>
          <ChevronDown size={20} className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      {open && (
        <div className="border-t border-line px-4 pb-4 pt-4 sm:px-5">
          {s.node}
          <button onClick={onToggle} aria-pressed={done}
            className={`mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${done ? 'border-ok bg-ok/12 text-ok' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>
            <Check size={16} />{done ? 'Sezione completata' : 'Segna come completata'}
          </button>
        </div>
      )}
    </section>
  )
}

function Verify({ t }: { t: Topic }) {
  const { actions } = useStore()
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<Record<number, number[]>>({})
  const [rev, setRev] = useState<Record<number, boolean>>({})
  const [res, setRes] = useState<Record<number, boolean>>({})
  const q = t.quiz[i]
  const finished = Object.keys(res).length === t.quiz.length
  const score = Object.values(res).filter(Boolean).length

  const reveal = () => {
    setRev((r) => ({ ...r, [i]: true }))
    if (q.kind !== 'open') {
      const ok = isCorrect(q, ans[i])
      setRes((r) => ({ ...r, [i]: ok }))
      actions.recordAnswer(`${t.id}#q${i}`, ok)
    }
  }
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Domanda {i + 1} di {t.quiz.length}</span>
        <span className="tabular-nums">{score} corrette</span>
      </div>
      <QuestionView q={q} compact value={ans[i]} onChange={(v) => setAns((a) => ({ ...a, [i]: v }))} revealed={!!rev[i]} onReveal={reveal}
        onSelfGrade={(ok) => { setRes((r) => ({ ...r, [i]: ok })); actions.recordAnswer(`${t.id}#q${i}`, ok) }} />
      <div className="grid grid-cols-2 gap-2">
        <button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={18} />Precedente</button>
        <button className="btn-ghost" disabled={i === t.quiz.length - 1} onClick={() => setI(i + 1)}>Successiva<ArrowRight size={18} /></button>
      </div>
      {finished && <div className="rounded-2xl bg-accent/10 p-4 font-semibold">Verifica completata: {score}/{t.quiz.length} corrette. {score === t.quiz.length ? 'Ottimo lavoro!' : 'Rivedi le spiegazioni delle risposte sbagliate e ripeti con le flashcard.'}</div>}
    </div>
  )
}
