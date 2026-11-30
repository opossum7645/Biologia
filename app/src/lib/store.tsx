import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { kvBackup, kvGet, kvSet, requestPersistence } from './db'
import { reviewCard, type CardState, type Grade } from './srs'

export type ThemePref = 'system' | 'light' | 'dark'

export interface LessonProgress {
  done: string[]
  completed?: boolean
  lastSection?: string
  visitedAt?: number
}

export interface QStat { seen: number; correct: number; lastCorrect: boolean; last: number }

export interface QuizRecord {
  id: string
  date: number
  mode: 'topic' | 'unit' | 'daily' | 'errors' | 'exam' | 'mix'
  label: string
  score: number
  total: number
  durationSec: number
  units: number[]
  wrong: string[]
  qids?: string[]
  answers?: Record<string, number[]>
  flagged?: string[]
}

export interface ExamSession {
  id: string
  startedAt: number
  durationSec: number
  qids: string[]
  answers: Record<string, number[]>
  flagged: string[]
  current: number
}

export type PlanTaskType = 'studio' | 'ripasso' | 'flashcard' | 'quiz' | 'lacune' | 'simulazione' | 'altro'
export interface PlanTask { id: string; type: PlanTaskType; label: string; minutes: number; topicId?: string; unit?: number; done: boolean }
export interface PlanDay { date: string; tasks: PlanTask[] }
export interface Plan { createdAt: number; examDate: string; hoursPerDay: number; level: 'base' | 'intermedio' | 'avanzato'; days: PlanDay[] }

export interface Prefs {
  name: string
  examDate: string
  theme: ThemePref
  fontScale: number
  dailyGoalMin: number
  newCardsPerSession: number
}

export interface AppState {
  v: 1
  prefs: Prefs
  lessons: Record<string, LessonProgress>
  lastTopic?: { id: string; section?: string; at: number }
  study: Record<string, number>
  cards: Record<string, CardState>
  qstats: Record<string, QStat>
  quizHistory: QuizRecord[]
  exam: ExamSession | null
  plan: Plan | null
  oral: Record<string, { grade: number; at: number }>
  onboarded: boolean
}

export const defaultState = (): AppState => ({
  v: 1,
  prefs: { name: '', examDate: '', theme: 'system', fontScale: 1, dailyGoalMin: 120, newCardsPerSession: 20 },
  lessons: {},
  study: {},
  cards: {},
  qstats: {},
  quizHistory: [],
  exam: null,
  plan: null,
  oral: {},
  onboarded: false,
})

export const todayKey = (d = new Date()) => {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function migrate(raw: unknown): AppState {
  const base = defaultState()
  if (!raw || typeof raw !== 'object') return base
  const r = raw as Partial<AppState>
  return {
    ...base,
    ...r,
    prefs: { ...base.prefs, ...(r.prefs ?? {}) },
    lessons: r.lessons ?? {},
    study: r.study ?? {},
    cards: r.cards ?? {},
    qstats: r.qstats ?? {},
    quizHistory: Array.isArray(r.quizHistory) ? r.quizHistory : [],
    oral: r.oral ?? {},
    exam: r.exam ?? null,
    plan: r.plan ?? null,
    v: 1,
  }
}

type Updater = (s: AppState) => AppState

interface Ctx {
  state: AppState
  ready: boolean
  saveStatus: 'ok' | 'saving' | 'error' | 'fallback'
  update: (fn: Updater) => void
  actions: ReturnType<typeof makeActions>
  exportData: () => string
  importData: (json: string) => void
  reset: () => void
}

const StoreCtx = createContext<Ctx | null>(null)

function makeActions(update: (fn: Updater) => void) {
  return {
    toggleSection(topicId: string, sectionId: string, total: number) {
      update((s) => {
        const lp = s.lessons[topicId] ?? { done: [] }
        const has = lp.done.includes(sectionId)
        const done = has ? lp.done.filter((d) => d !== sectionId) : [...lp.done, sectionId]
        return { ...s, lessons: { ...s.lessons, [topicId]: { ...lp, done, completed: done.length >= total ? true : lp.completed && !has } } }
      })
    },
    setLessonCompleted(topicId: string, completed: boolean, allSections: string[]) {
      update((s) => {
        const lp = s.lessons[topicId] ?? { done: [] }
        return { ...s, lessons: { ...s.lessons, [topicId]: { ...lp, completed, done: completed ? allSections : lp.done } } }
      })
    },
    visitLesson(topicId: string, section?: string) {
      update((s) => {
        const lp = s.lessons[topicId] ?? { done: [] }
        return { ...s, lastTopic: { id: topicId, section, at: Date.now() }, lessons: { ...s.lessons, [topicId]: { ...lp, visitedAt: Date.now(), lastSection: section ?? lp.lastSection } } }
      })
    },
    addStudySeconds(sec: number) {
      const k = todayKey()
      update((s) => ({ ...s, study: { ...s.study, [k]: (s.study[k] ?? 0) + sec } }))
    },
    gradeCard(cardId: string, grade: Grade) {
      update((s) => ({ ...s, cards: { ...s.cards, [cardId]: reviewCard(s.cards[cardId], grade) } }))
    },
    recordAnswer(qid: string, correct: boolean) {
      update((s) => {
        const q = s.qstats[qid] ?? { seen: 0, correct: 0, lastCorrect: false, last: 0 }
        return { ...s, qstats: { ...s.qstats, [qid]: { seen: q.seen + 1, correct: q.correct + (correct ? 1 : 0), lastCorrect: correct, last: Date.now() } } }
      })
    },
    addQuizRecord(rec: QuizRecord) {
      update((s) => ({ ...s, quizHistory: [...s.quizHistory, rec].slice(-300) }))
    },
    setExam(exam: ExamSession | null) {
      update((s) => ({ ...s, exam }))
    },
    patchExam(patch: Partial<ExamSession>) {
      update((s) => (s.exam ? { ...s, exam: { ...s.exam, ...patch } } : s))
    },
    setPlan(plan: Plan | null) {
      update((s) => ({ ...s, plan }))
    },
    setPrefs(p: Partial<Prefs>) {
      update((s) => ({ ...s, prefs: { ...s.prefs, ...p } }))
    },
    gradeOral(id: string, grade: number) {
      update((s) => ({ ...s, oral: { ...s.oral, [id]: { grade, at: Date.now() } } }))
    },
    setOnboarded() {
      update((s) => ({ ...s, onboarded: true }))
    },
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState)
  const [ready, setReady] = useState(false)
  const [saveStatus, setSaveStatus] = useState<Ctx['saveStatus']>('ok')
  const stateRef = useRef(state)
  const timer = useRef<number | undefined>(undefined)
  const dirty = useRef(false)

  const flush = useCallback(async () => {
    if (!dirty.current) return
    dirty.current = false
    setSaveStatus('saving')
    const r = await kvSet('state', stateRef.current)
    setSaveStatus(r === 'idb' ? 'ok' : r === 'ls' ? 'fallback' : 'error')
  }, [])

  useEffect(() => {
    let alive = true
    ;(async () => {
      let raw = await kvGet<AppState>('state')
      if (!raw) raw = kvBackup<AppState>('state')
      if (!alive) return
      const s = migrate(raw)
      stateRef.current = s
      setState(s)
      setReady(true)
      requestPersistence()
    })()
    const onHide = () => { if (document.visibilityState === 'hidden') void flush() }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', onHide)
    return () => { alive = false; document.removeEventListener('visibilitychange', onHide); window.removeEventListener('pagehide', onHide) }
  }, [flush])

  const update = useCallback((fn: Updater) => {
    const next = fn(stateRef.current)
    if (next === stateRef.current) return
    stateRef.current = next
    setState(next)
    dirty.current = true
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => void flush(), 350)
  }, [flush])

  const actions = useMemo(() => makeActions(update), [update])

  // tema
  useEffect(() => {
    const apply = () => {
      const t = state.prefs.theme
      const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
      document.documentElement.classList.toggle('dark', dark)
      try { localStorage.setItem('bm-theme', t) } catch { /* */ }
      document.querySelector('meta[name="theme-color"]:not([media])')?.setAttribute('content', dark ? '#0B1422' : '#F7F8F6')
    }
    apply()
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [state.prefs.theme])

  useEffect(() => {
    document.documentElement.style.fontSize = `${Math.round(100 * state.prefs.fontScale)}%`
  }, [state.prefs.fontScale])

  const exportData = useCallback(() => JSON.stringify({ app: 'biology-master', exportedAt: new Date().toISOString(), state: stateRef.current }, null, 1), [])
  const importData = useCallback((json: string) => {
    const parsed = JSON.parse(json)
    const s = migrate(parsed?.state ?? parsed)
    update(() => s)
  }, [update])
  const reset = useCallback(() => update(() => ({ ...defaultState(), onboarded: true })), [update])

  const value = useMemo(() => ({ state, ready, saveStatus, update, actions, exportData, importData, reset }), [state, ready, saveStatus, update, actions, exportData, importData, reset])
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const c = useContext(StoreCtx)
  if (!c) throw new Error('StoreProvider mancante')
  return c
}
