// Spaced repetition: variante semplificata di SM-2 con 4 valutazioni.
// 0 = Non lo so, 1 = Difficile, 2 = Abbastanza bene, 3 = Perfettamente

export type Grade = 0 | 1 | 2 | 3

export interface CardState {
  due: number // timestamp ms
  interval: number // giorni
  ease: number
  reps: number
  lapses: number
  last: number
  grade: Grade
}

const DAY = 86_400_000
const MIN = 60_000

export const GRADE_LABELS: Record<Grade, string> = {
  0: 'Non lo so',
  1: 'Difficile',
  2: 'Abbastanza bene',
  3: 'Perfettamente',
}

export function reviewCard(prev: CardState | undefined, grade: Grade, now = Date.now()): CardState {
  const c: CardState = prev ? { ...prev } : { due: now, interval: 0, ease: 2.5, reps: 0, lapses: 0, last: now, grade }
  c.last = now
  c.grade = grade
  if (grade === 0) {
    c.lapses += prev ? 1 : 0
    c.reps = 0
    c.ease = Math.max(1.3, c.ease - 0.2)
    c.interval = 0
    c.due = now + 1 * MIN
    return c
  }
  if (grade === 1) {
    c.ease = Math.max(1.3, c.ease - 0.15)
    c.interval = c.reps === 0 ? 0 : Math.max(1, c.interval * 1.2)
    c.due = c.interval === 0 ? now + 10 * MIN : now + c.interval * DAY
    c.reps += 1
    return c
  }
  if (grade === 2) {
    c.interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.interval * c.ease)
  } else {
    c.ease = Math.min(3.2, c.ease + 0.15)
    c.interval = c.reps === 0 ? 3 : c.reps === 1 ? 6 : Math.round(c.interval * c.ease * 1.3)
  }
  c.interval = Math.min(c.interval, 180)
  c.reps += 1
  c.due = now + c.interval * DAY
  return c
}

export const isLearned = (c?: CardState) => !!c && c.interval >= 3
export const isDue = (c: CardState | undefined, now = Date.now()) => !!c && c.due <= now

export function nextIntervalLabel(prev: CardState | undefined, grade: Grade) {
  const n = reviewCard(prev, grade, 0)
  const ms = n.due
  if (ms < 60 * MIN) return `${Math.max(1, Math.round(ms / MIN))} min`
  if (ms < DAY) return `${Math.round(ms / (60 * MIN))} h`
  const d = Math.round(ms / DAY)
  return d >= 30 ? `${Math.round(d / 30)} mesi` : `${d} g`
}
