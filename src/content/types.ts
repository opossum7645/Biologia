// Modello dati dei contenuti didattici.
// Il testo usa un markdown minimo: paragrafi separati da riga vuota,
// **grassetto** per i concetti chiave, righe che iniziano con "- " per gli elenchi.

export interface Definition {
  term: string
  def: string
}

export interface TableData {
  caption: string
  head: string[]
  rows: string[][]
}

export interface LessonSection {
  id: string
  title: string
  body: string
  definitions?: Definition[]
  table?: TableData
  keyPoint?: string
}

export interface Flashcard {
  q: string
  a: string
}

export type QuizKind = 'single' | 'multi' | 'open'

export interface QuizQuestion {
  kind: QuizKind
  /** categoria didattica (es. ragionamento, confronto, meccanismo) */
  tag?: 'ragionamento' | 'confronto' | 'meccanismo' | 'definizione'
  q: string
  options?: string[]
  /** indici delle risposte corrette (una per single, una o più per multi) */
  correct?: number[]
  /** per le domande aperte: risposta modello */
  model?: string
  explanation: string
}

export interface OralQuestion {
  q: string
  model: string
  must: string[]
  details: string[]
  avoid: string[]
}

export interface Topic {
  id: string
  unit: number
  title: string
  minutes: number
  /** id delle voci del syllabus coperte */
  covers: string[]
  intro: string
  sections: LessonSection[]
  steps?: { title: string; items: string[] }
  examples: string[]
  deepDive: string
  links: string[]
  mistakes: string[]
  summary: string[]
  diagram?: string
  flashcards: Flashcard[]
  quiz: QuizQuestion[]
  oral: OralQuestion[]
}

export interface Unit {
  n: number
  title: string
  short: string
  cfu: number
  color: string
}

export interface SyllabusItem {
  id: string
  unit: number
  text: string
}
