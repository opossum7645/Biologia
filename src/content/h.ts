// Piccoli helper per scrivere i contenuti in modo compatto e leggibile.
import type { Flashcard, OralQuestion, QuizQuestion } from './types'

/** domanda a risposta singola; `c` = indice della risposta corretta */
export const sq = (q: string, options: string[], c: number, explanation: string, tag?: QuizQuestion['tag']): QuizQuestion => ({
  kind: 'single', q, options, correct: [c], explanation, tag,
})

/** domanda a risposta multipla; `c` = indici delle risposte corrette */
export const mq = (q: string, options: string[], c: number[], explanation: string, tag?: QuizQuestion['tag']): QuizQuestion => ({
  kind: 'multi', q, options, correct: c, explanation, tag,
})

/** domanda aperta di ragionamento con risposta modello */
export const oq = (q: string, model: string, explanation: string, tag: QuizQuestion['tag'] = 'ragionamento'): QuizQuestion => ({
  kind: 'open', q, model, explanation, tag,
})

export const fc = (pairs: [string, string][]): Flashcard[] => pairs.map(([q, a]) => ({ q, a }))

export const oral = (q: string, model: string, must: string[], details: string[], avoid: string[]): OralQuestion => ({
  q, model, must, details, avoid,
})
