// Banca di domande, flashcard e orali con id stabili.
import { TOPICS, UNITS } from '../content'
import type { Flashcard, OralQuestion, QuizQuestion, Topic } from '../content/types'

export interface BankQ extends QuizQuestion { id: string; topicId: string; unit: number }
export interface BankCard extends Flashcard { id: string; topicId: string; unit: number }
export interface BankOral extends OralQuestion { id: string; topicId: string; unit: number }

export const QUESTIONS: BankQ[] = TOPICS.flatMap((t) => t.quiz.map((q, i) => ({ ...q, id: `${t.id}#q${i}`, topicId: t.id, unit: t.unit })))
export const CARDS: BankCard[] = TOPICS.flatMap((t) => t.flashcards.map((c, i) => ({ ...c, id: `${t.id}#f${i}`, topicId: t.id, unit: t.unit })))
export const ORALS: BankOral[] = TOPICS.flatMap((t) => t.oral.map((o, i) => ({ ...o, id: `${t.id}#o${i}`, topicId: t.id, unit: t.unit })))

export const Q_BY_ID: Record<string, BankQ> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]))
export const CARD_BY_ID: Record<string, BankCard> = Object.fromEntries(CARDS.map((c) => [c.id, c]))

export const isClosed = (q: QuizQuestion) => q.kind !== 'open'

export function isCorrect(q: QuizQuestion, answer: number[] | undefined) {
  if (!answer || !q.correct) return false
  const a = [...answer].sort().join(','), c = [...q.correct].sort().join(',')
  return a === c
}

// PRNG deterministico (per il quiz del giorno)
export function seeded(seed: number) {
  let s = seed >>> 0 || 1
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1_000_000) / 1_000_000 }
}
export function shuffle<T>(arr: T[], rnd = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
export const hashStr = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }

/** Seleziona n domande chiuse distribuite in proporzione ai CFU delle unità richieste. */
export function pickByCfu(n: number, units: number[], rnd = Math.random, pool: BankQ[] = QUESTIONS.filter(isClosed)): string[] {
  const us = UNITS.filter((u) => units.includes(u.n))
  const tot = us.reduce((a, u) => a + u.cfu, 0)
  const out: string[] = []
  const quotas = us.map((u) => ({ u: u.n, q: Math.max(1, Math.round((n * u.cfu) / tot)) }))
  let diff = n - quotas.reduce((a, x) => a + x.q, 0)
  quotas.sort((a, b) => b.q - a.q)
  for (let i = 0; diff !== 0 && i < 50; i++) { const k = quotas[i % quotas.length]; if (diff > 0) { k.q++; diff-- } else if (k.q > 1) { k.q--; diff++ } }
  for (const { u, q } of quotas) out.push(...shuffle(pool.filter((x) => x.unit === u), rnd).slice(0, q).map((x) => x.id))
  return shuffle(out, rnd)
}

export const topicOf = (id: string): Topic | undefined => TOPICS.find((t) => t.id === id.split('#')[0])
