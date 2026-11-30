// Generatore del piano intensivo: tempo proporzionale ai CFU, con ripasso, flashcard, quiz, lacune e simulazioni.
import { TOPICS, UNITS, TOTAL_CFU } from '../content'
import type { AppState, Plan, PlanDay, PlanTask } from './store'
import { lessonFraction } from './stats'
import { todayKey } from './store'

const uid = () => Math.random().toString(36).slice(2, 9)

export interface PlanInput {
  examDate: string
  startDate: string
  hoursPerDay: number
  level: Plan['level']
}

export function generatePlan(input: PlanInput, state: AppState): Plan {
  const start = new Date(input.startDate + 'T00:00:00')
  const end = new Date(input.examDate + 'T00:00:00')
  // si studia fino al giorno prima dell'esame (il giorno dell'esame: solo ripasso leggero)
  let nDays = Math.round((end.getTime() - start.getTime()) / 86_400_000)
  nDays = Math.max(1, Math.min(nDays, 120))
  const dayMin = Math.round(input.hoursPerDay * 60)
  const mult = input.level === 'base' ? 1.3 : input.level === 'avanzato' ? 0.7 : 1

  // Quote del tempo giornaliero
  const simDays = nDays >= 4 ? Math.max(1, Math.round(nDays * 0.2)) : nDays >= 2 ? 1 : 0
  const studyDays = Math.max(1, nDays - simDays)

  const dates: string[] = []
  for (let i = 0; i < nDays; i++) { const d = new Date(start); d.setDate(d.getDate() + i); dates.push(todayKey(d)) }

  const days: PlanDay[] = dates.map((date) => ({ date, tasks: [] }))

  // Tempo per lo studio delle lezioni nei giorni di studio: ~65% (resto: flashcard, quiz, lacune)
  const studyBudgetPerDay = Math.round(dayMin * 0.65)
  const totalStudyBudget = studyBudgetPerDay * studyDays

  // Fabbisogno: argomenti non completati, minuti scalati per livello e per parte già fatta
  const todo = TOPICS.map((t) => ({ t, need: Math.round(t.minutes * mult * (1 - lessonFraction(state, t))) })).filter((x) => x.need > 3)
  const totalNeed = todo.reduce((a, x) => a + x.need, 0)

  // Se il tempo non basta, si comprime proporzionalmente ai CFU (Unità 5 mantiene la quota maggiore)
  const unitNeed = UNITS.map((u) => ({ u, need: todo.filter((x) => x.t.unit === u.n).reduce((a, x) => a + x.need, 0) }))
  const unitBudget = new Map<number, number>()
  if (totalNeed <= totalStudyBudget) {
    unitNeed.forEach(({ u, need }) => unitBudget.set(u.n, need))
  } else {
    unitNeed.forEach(({ u, need }) => unitBudget.set(u.n, Math.min(need, Math.round((totalStudyBudget * u.cfu) / TOTAL_CFU))))
  }

  // Lista ordinata dei blocchi di studio
  const blocks: PlanTask[] = []
  for (const u of UNITS) {
    const items = todo.filter((x) => x.t.unit === u.n)
    const need = items.reduce((a, x) => a + x.need, 0)
    const budget = unitBudget.get(u.n) ?? 0
    const ratio = need ? Math.min(1, budget / need) : 1
    for (const { t, need: n } of items) {
      const minutes = Math.max(10, Math.round(n * ratio))
      const quick = ratio < 0.7
      blocks.push({ id: uid(), type: 'studio', label: `${quick ? 'Studio rapido (introduzione, riassunto, errori frequenti): ' : 'Studia: '}${t.title}`, minutes, topicId: t.id, unit: u.n, done: false })
    }
  }

  // Distribuzione dei blocchi nei giorni di studio
  let di = 0, used = 0
  for (const b of blocks) {
    if (used + b.minutes > studyBudgetPerDay * 1.1 && used > 0 && di < studyDays - 1) { di++; used = 0 }
    days[di].tasks.push(b)
    used += b.minutes
  }

  // Attività giornaliere ricorrenti
  days.forEach((d, i) => {
    const isSim = i >= studyDays
    const studied = d.tasks.filter((t) => t.type === 'studio')
    const units = [...new Set(studied.map((t) => t.unit!))]
    const rest = Math.max(30, dayMin - studied.reduce((a, t) => a + t.minutes, 0))
    if (!isSim) {
      if (i > 0) d.tasks.unshift({ id: uid(), type: 'ripasso', label: 'Ripasso attivo degli argomenti del giorno precedente (riassunti + orale)', minutes: Math.round(rest * 0.25), done: false })
      d.tasks.push({ id: uid(), type: 'flashcard', label: 'Flashcard: ripassi in scadenza + nuove carte', minutes: Math.round(rest * 0.35), done: false })
      d.tasks.push({ id: uid(), type: 'quiz', label: units.length ? `Quiz sulle unità studiate oggi (${units.map((u) => 'U' + u).join(', ')})` : 'Quiz del giorno', minutes: Math.round(rest * 0.25), unit: units[0], done: false })
      d.tasks.push({ id: uid(), type: 'lacune', label: 'Recupero lacune: rivedi le domande sbagliate', minutes: Math.max(10, Math.round(rest * 0.15)), done: false })
    } else {
      const last = i === nDays - 1
      d.tasks.push({ id: uid(), type: 'simulazione', label: 'Simulazione d\'esame completa (distribuzione per CFU)', minutes: 60, done: false })
      d.tasks.push({ id: uid(), type: 'lacune', label: 'Analisi degli errori della simulazione e ripasso mirato', minutes: Math.round(dayMin * 0.3), done: false })
      d.tasks.push({ id: uid(), type: 'ripasso', label: last ? 'Ripasso leggero: riassunti delle 7 unità, priorità Unità 5' : 'Ripasso Unità 5 (1,75 CFU) e unità più deboli', minutes: Math.round(dayMin * 0.35), unit: 5, done: false })
      d.tasks.push({ id: uid(), type: 'flashcard', label: 'Flashcard in scadenza', minutes: Math.round(dayMin * 0.15), done: false })
    }
  })

  return { createdAt: Date.now(), examDate: input.examDate, hoursPerDay: input.hoursPerDay, level: input.level, days }
}

export const TASK_META: Record<PlanTask['type'], { label: string; color: string }> = {
  studio: { label: 'Studio', color: '#35B8AA' },
  ripasso: { label: 'Ripasso', color: '#5B8DEF' },
  flashcard: { label: 'Flashcard', color: '#C77DDB' },
  quiz: { label: 'Quiz', color: '#E9B96B' },
  lacune: { label: 'Lacune', color: '#EF7D5B' },
  simulazione: { label: 'Simulazione', color: '#E25C7A' },
  altro: { label: 'Altro', color: '#8A96A6' },
}
