// Verifica integrità dei contenuti: copertura del syllabus, link, quiz validi.
import { TOPICS, SYLLABUS, TOPIC_BY_ID } from '../src/content/index.ts'

let errors = 0
const err = (m: string) => { errors++; console.error('✗ ' + m) }

const ids = new Set<string>()
for (const t of TOPICS) {
  if (ids.has(t.id)) err(`id duplicato ${t.id}`)
  ids.add(t.id)
  for (const c of t.covers) if (!SYLLABUS.find((s) => s.id === c)) err(`${t.id}: voce syllabus inesistente ${c}`)
  for (const l of t.links) if (!TOPIC_BY_ID[l]) err(`${t.id}: link a topic inesistente ${l}`)
  if (t.flashcards.length < 4) err(`${t.id}: poche flashcard`)
  if (t.quiz.length < 3) err(`${t.id}: pochi quiz`)
  if (!t.oral.length) err(`${t.id}: nessuna domanda orale`)
  t.quiz.forEach((q, i) => {
    if (q.kind !== 'open') {
      if (!q.options || q.options.length < 2) err(`${t.id} q${i}: opzioni mancanti`)
      if (!q.correct?.length) err(`${t.id} q${i}: corretta mancante`)
      q.correct?.forEach((c) => { if (c < 0 || c >= (q.options?.length ?? 0)) err(`${t.id} q${i}: indice fuori range`) })
      if (q.kind === 'single' && q.correct?.length !== 1) err(`${t.id} q${i}: single con più corrette`)
    } else if (!q.model) err(`${t.id} q${i}: open senza modello`)
  })
}
const covered = new Set(TOPICS.flatMap((t) => t.covers))
for (const s of SYLLABUS) if (!covered.has(s.id)) err(`voce syllabus NON coperta: ${s.id} — ${s.text}`)

const fcN = TOPICS.reduce((a, t) => a + t.flashcards.length, 0)
const qN = TOPICS.reduce((a, t) => a + t.quiz.length, 0)
const oN = TOPICS.reduce((a, t) => a + t.oral.length, 0)
const words = TOPICS.reduce((a, t) => a + JSON.stringify(t).split(/\s+/).length, 0)
console.log(`Topic: ${TOPICS.length} | voci syllabus: ${SYLLABUS.length} (coperte ${covered.size}) | flashcard: ${fcN} | quiz: ${qN} | orali: ${oN} | ~parole: ${words}`)
if (errors) { console.error(`${errors} errori`); process.exit(1) } else console.log('✓ contenuti OK')
