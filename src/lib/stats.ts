// Calcolo delle statistiche esclusivamente sui dati registrati.
import { TOPICS, UNITS, TOTAL_CFU } from '../content'
import type { Topic } from '../content/types'
import { CARDS, QUESTIONS } from './bank'
import { isDue, isLearned } from './srs'
import type { AppState } from './store'

export const lessonSectionIds = (t: Topic) => [
  'intro', ...t.sections.map((s) => s.id), ...(t.steps ? ['steps'] : []), 'examples', 'deep', 'links', 'mistakes', 'summary', 'verify',
]

export function lessonFraction(s: AppState, t: Topic) {
  const lp = s.lessons[t.id]
  if (!lp) return 0
  if (lp.completed) return 1
  const ids = lessonSectionIds(t)
  return Math.min(1, lp.done.filter((d) => ids.includes(d)).length / ids.length)
}

export interface UnitStats {
  unit: number
  lessons: number // 0..1
  cards: number // 0..1 imparate
  quiz: number // 0..1 domande la cui ultima risposta è corretta / totale
  accuracy: number | null // % risposte corrette sul totale tentativi
  readiness: number // 0..1
  topicsDone: number
  topicsTotal: number
  attempts: number
}

export function unitStats(s: AppState, n: number): UnitStats {
  const ts = TOPICS.filter((t) => t.unit === n)
  const lessons = ts.reduce((a, t) => a + lessonFraction(s, t), 0) / ts.length
  const cs = CARDS.filter((c) => c.unit === n)
  const cards = cs.filter((c) => isLearned(s.cards[c.id])).length / cs.length
  const qs = QUESTIONS.filter((q) => q.unit === n)
  const quiz = qs.filter((q) => s.qstats[q.id]?.lastCorrect).length / qs.length
  let seen = 0, correct = 0
  for (const q of qs) { const st = s.qstats[q.id]; if (st) { seen += st.seen; correct += st.correct } }
  const readiness = 0.45 * lessons + 0.25 * cards + 0.3 * quiz
  return {
    unit: n, lessons, cards, quiz, readiness,
    accuracy: seen ? correct / seen : null,
    topicsDone: ts.filter((t) => lessonFraction(s, t) >= 1).length,
    topicsTotal: ts.length,
    attempts: seen,
  }
}

export function overall(s: AppState) {
  const per = UNITS.map((u) => unitStats(s, u.n))
  const readiness = per.reduce((a, x, i) => a + x.readiness * UNITS[i].cfu, 0) / TOTAL_CFU
  const lessons = per.reduce((a, x, i) => a + x.lessons * UNITS[i].cfu, 0) / TOTAL_CFU
  const now = Date.now()
  const dueCards = CARDS.filter((c) => isDue(s.cards[c.id], now)).length
  const newCards = CARDS.filter((c) => !s.cards[c.id]).length
  const learned = CARDS.filter((c) => isLearned(s.cards[c.id])).length
  let seen = 0, correct = 0
  for (const v of Object.values(s.qstats)) { seen += v.seen; correct += v.correct }
  const studySec = Object.values(s.study).reduce((a, b) => a + b, 0)
  const topicsDone = TOPICS.filter((t) => lessonFraction(s, t) >= 1).length
  return { per, readiness, lessons, dueCards, newCards, learned, accuracy: seen ? correct / seen : null, attempts: seen, studySec, topicsDone }
}

/** Argomenti con più errori (dati reali). */
export function weakTopics(s: AppState, limit = 5) {
  const byTopic = new Map<string, { wrong: number; seen: number }>()
  for (const [qid, st] of Object.entries(s.qstats)) {
    const tid = qid.split('#')[0]
    const e = byTopic.get(tid) ?? { wrong: 0, seen: 0 }
    e.wrong += st.seen - st.correct
    e.seen += st.seen
    byTopic.set(tid, e)
  }
  for (const c of CARDS) {
    const st = s.cards[c.id]
    if (st && st.lapses > 0) {
      const e = byTopic.get(c.topicId) ?? { wrong: 0, seen: 0 }
      e.wrong += st.lapses
      e.seen += st.reps + st.lapses
      byTopic.set(c.topicId, e)
    }
  }
  return [...byTopic.entries()]
    .filter(([, v]) => v.wrong > 0)
    .map(([id, v]) => ({ topic: TOPICS.find((t) => t.id === id)!, wrong: v.wrong, rate: v.wrong / Math.max(1, v.seen) }))
    .filter((x) => x.topic)
    .sort((a, b) => b.wrong - a.wrong || b.rate - a.rate)
    .slice(0, limit)
}

export function nextRecommended(s: AppState): Topic {
  // Primo argomento non completato, privilegiando le unità con più CFU in ritardo
  const per = UNITS.map((u) => ({ u, st: unitStats(s, u.n) }))
  per.sort((a, b) => (a.st.lessons - b.st.lessons) - (b.u.cfu - a.u.cfu) * 0.05)
  for (const { u } of per) {
    const t = TOPICS.find((x) => x.unit === u.n && lessonFraction(s, x) < 1)
    if (t) return t
  }
  return TOPICS[0]
}

export function daysUntil(dateISO: string) {
  if (!dateISO) return null
  const d = new Date(dateISO + 'T00:00:00')
  const t = new Date(); t.setHours(0, 0, 0, 0)
  return Math.round((d.getTime() - t.getTime()) / 86_400_000)
}

export function streak(s: AppState) {
  let n = 0
  const d = new Date()
  for (;;) {
    const k = d.toISOString().slice(0, 10)
    const local = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    if ((s.study[local] ?? s.study[k] ?? 0) >= 60) { n++; d.setDate(d.getDate() - 1) } else break
  }
  return n
}

export const fmtDuration = (sec: number) => {
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60)
  return h ? `${h} h ${m} min` : `${m} min`
}
export const pct = (x: number) => `${Math.round(x * 100)}%`
