import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, CheckCircle2, Download, Moon, MonitorSmartphone, Plus, Share, Smartphone, SquarePlus, Sun, Upload, XCircle } from 'lucide-react'
import { Page } from '../components/Shell'
import { PageHeader, ProgressBar, Segmented } from '../components/ui'
import { SYLLABUS, TOPIC_BY_ID, TOPICS, UNITS } from '../content'
import { Diagram, FLOWS, PRIORITY } from '../diagrams'
import { CARDS, ORALS, QUESTIONS } from '../lib/bank'
import { href } from '../lib/router'
import { lessonFraction } from '../lib/stats'
import { useStore, type ThemePref } from '../lib/store'

const DIAGRAM_NAMES: Record<string, string> = { cell: 'Cellula eucariotica', dna: 'DNA: doppia elica', cellcycle: 'Ciclo cellulare' }

export function Maps({ id }: { id?: string }) {
  if (id) {
    const f = FLOWS[id]
    const name = DIAGRAM_NAMES[id] ?? f?.title ?? id
    return (
      <Page wide>
        <a href={href('/mappe')} className="chip mb-3 !text-sm hover:text-ink"><ArrowLeft size={14} />Tutte le mappe</a>
        <PageHeader eyebrow="Mappa interattiva" title={name} right={f?.topic ? <a className="btn-outline !min-h-[44px] text-sm" href={href(`/lezione/${f.topic}`)}>Lezione</a> : undefined} />
        <Diagram id={id} />
      </Page>
    )
  }
  return (
    <Page wide>
      <PageHeader eyebrow="Ripeti" title="Mappe concettuali e diagrammi" subtitle="Schemi interattivi e responsivi: tocca gli elementi per esplorare i dettagli; usa lo zoom per gli schemi grafici." />
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {PRIORITY.map((k) => {
          const f = FLOWS[k]
          const t = f?.topic ? TOPIC_BY_ID[f.topic] : undefined
          return (
            <li key={k}><a href={href(`/mappe/${k}`)} className="card flex h-full items-center gap-3 p-4 hover:border-accent/50">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/12 text-sm font-bold text-accent">{t ? `U${t.unit}` : '•'}</span>
              <span className="min-w-0"><span className="block font-semibold leading-snug">{DIAGRAM_NAMES[k] ?? f?.title}</span>{t && <span className="block truncate text-xs text-muted">{t.title}</span>}</span>
            </a></li>
          )
        })}
      </ul>
    </Page>
  )
}

export function Coverage() {
  const { state } = useStore()
  const [unit, setUnit] = useState<number | 0>(0)
  const rows = useMemo(() => SYLLABUS.filter((s) => !unit || s.unit === unit).map((s) => {
    const ts = TOPICS.filter((t) => t.covers.includes(s.id))
    return { s, ts, fc: ts.reduce((a, t) => a + t.flashcards.length, 0), q: ts.reduce((a, t) => a + t.quiz.length, 0), o: ts.reduce((a, t) => a + t.oral.length, 0) }
  }), [unit])
  const covered = SYLLABUS.filter((s) => TOPICS.some((t) => t.covers.includes(s.id))).length
  return (
    <Page wide>
      <PageHeader eyebrow="Syllabus Biologia — Semestre Filtro 2026" title="Matrice di copertura" subtitle={`${covered}/${SYLLABUS.length} voci del syllabus coperte da ${TOPICS.length} lezioni, ${CARDS.length} flashcard, ${QUESTIONS.length} domande e ${ORALS.length} domande orali.`} />
      <div className="no-scrollbar -mx-4 mb-4 overflow-x-auto px-4"><Segmented label="Unità" value={unit} onChange={setUnit} options={[{ value: 0, label: 'Tutte' }, ...UNITS.map((u) => ({ value: u.n, label: `U${u.n}` }))]} /></div>
      <div className="table-wrap rounded-2xl border border-line bg-surface">
        <table className="table-bm table-stack">
          <thead><tr><th>U</th><th>Voce del syllabus</th><th>Lezione</th><th>Flashcard</th><th>Quiz</th><th>Orale</th><th>Stato</th></tr></thead>
          <tbody>
            {rows.map(({ s, ts, fc, q, o }) => {
              const prog = ts.length ? Math.max(...ts.map((t) => lessonFraction(state, t))) : 0
              return (
                <tr key={s.id}>
                  <td data-th="Unità" className="font-semibold">{s.unit}</td>
                  <td data-th="Voce">{s.text}</td>
                  <td data-th="Lezione">{ts.length ? ts.map((t) => <a key={t.id} className="block py-2.5 text-accent" href={href(`/lezione/${t.id}`)}>{t.title}</a>) : <span className="inline-flex items-center gap-1 text-danger"><XCircle size={14} />mancante</span>}</td>
                  <td data-th="Flashcard" className="tabular-nums">{fc}</td>
                  <td data-th="Quiz" className="tabular-nums">{q}</td>
                  <td data-th="Orale" className="tabular-nums">{o}</td>
                  <td data-th="Studiato"><div className="flex items-center gap-2">{ts.length ? <CheckCircle2 size={16} className="shrink-0 text-ok" aria-label="coperta" /> : null}<ProgressBar value={prog} className="!h-1.5 w-16" label="Studiato" /></div></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Page>
  )
}

export function Settings() {
  const { state, actions, exportData, importData, reset, saveStatus } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const p = state.prefs
  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `biology-master-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    setMsg('Backup esportato.')
  }
  return (
    <Page>
      <PageHeader eyebrow="Preferenze" title="Impostazioni" />
      <div className="grid gap-4">
        <section className="card grid gap-4 p-4 sm:p-5">
          <h2 className="font-semibold">Profilo</h2>
          <label className="grid gap-1 text-sm"><span className="label">Nome</span><input className="input" value={p.name} onChange={(e) => actions.setPrefs({ name: e.target.value })} autoComplete="given-name" /></label>
          <label className="grid gap-1 text-sm"><span className="label">Data dell'esame</span><input className="input" type="date" value={p.examDate} onChange={(e) => actions.setPrefs({ examDate: e.target.value })} /></label>
        </section>
        <section className="card grid gap-4 p-4 sm:p-5">
          <h2 className="font-semibold">Aspetto e comfort</h2>
          <div><div className="label mb-2">Tema</div>
            <Segmented<ThemePref> label="Tema" value={p.theme} onChange={(v) => actions.setPrefs({ theme: v })} options={[{ value: 'system', label: 'Automatico' }, { value: 'light', label: 'Chiaro' }, { value: 'dark', label: 'Scuro' }]} />
            <p className="mt-2 flex items-center gap-2 text-xs text-muted"><Sun size={14} /><Moon size={14} />"Automatico" segue l'impostazione del sistema operativo.</p>
          </div>
          <div><div className="label mb-2">Dimensione del testo</div>
            <Segmented label="Dimensione del testo" value={p.fontScale} onChange={(v) => actions.setPrefs({ fontScale: v })} options={[{ value: 0.94, label: 'A-' }, { value: 1, label: 'Normale' }, { value: 1.12, label: 'A+' }, { value: 1.25, label: 'A++' }]} />
          </div>
          <div><div className="label mb-2">Nuove flashcard per sessione</div>
            <Segmented label="Nuove flashcard per sessione" value={p.newCardsPerSession} onChange={(v) => actions.setPrefs({ newCardsPerSession: v })} options={[10, 20, 40].map((x) => ({ value: x, label: String(x) }))} />
          </div>
        </section>
        <section className="card grid gap-3 p-4 sm:p-5">
          <h2 className="font-semibold">Dati e salvataggio</h2>
          <p className="text-sm text-muted">I progressi sono salvati automaticamente su questo dispositivo (IndexedDB, con copia di riserva). Stato: <b>{saveStatus === 'ok' ? 'salvato' : saveStatus === 'saving' ? 'salvataggio in corso' : saveStatus === 'fallback' ? 'salvato nella memoria di riserva' : 'errore di salvataggio'}</b>. Per spostarli su un altro dispositivo usa esporta/importa.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <button className="btn-outline" onClick={download}><Download size={18} />Esporta backup</button>
            <button className="btn-outline" onClick={() => fileRef.current?.click()}><Upload size={18} />Importa backup</button>
          </div>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={async (e) => {
            const f = e.target.files?.[0]; if (!f) return
            try { importData(await f.text()); setMsg('Backup importato correttamente.') } catch { setMsg('File non valido.') }
            e.target.value = ''
          }} />
          <button className="btn-ghost !text-danger" onClick={() => { if (confirm('Cancellare tutti i progressi? L\'operazione non è reversibile (esporta prima un backup).')) { reset(); setMsg('Progressi azzerati.') } }}>Azzera tutti i progressi</button>
          {msg && <p className="text-sm text-accent" role="status">{msg}</p>}
        </section>
        <section className="card p-4 text-sm text-muted sm:p-5">
          <h2 className="mb-2 font-semibold text-ink">Informazioni</h2>
          <p>BIOLOGY MASTER · contenuti basati sul Syllabus di Biologia del Semestre Filtro 2026. Gli schemi e le spiegazioni sono strumenti di studio: confrontali sempre con i testi consigliati dal corso.</p>
          <a className="mt-1 inline-flex min-h-[44px] items-center font-medium text-accent" href={href('/copertura')}>Matrice di copertura del syllabus</a>
        </section>
      </div>
    </Page>
  )
}

export function Install({ canInstall, onInstall }: { canInstall: boolean; onInstall: () => void }) {
  const standalone = typeof window !== 'undefined' && (matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone)
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  return (
    <Page>
      <PageHeader eyebrow="App" title="Installa BIOLOGY MASTER" subtitle="Aggiungila alla schermata Home per usarla a schermo intero come un'app." />
      {standalone && <div className="card mb-4 flex items-center gap-3 border-ok/40 p-4"><CheckCircle2 className="text-ok" />L'app è già installata e in esecuzione a schermo intero.</div>}
      {canInstall && <button className="btn-primary mb-4 w-full" onClick={onInstall}><Plus size={18} />Installa ora</button>}
      <div className="grid gap-4 md:grid-cols-2">
        <section className={`card p-4 sm:p-5 ${ios ? 'ring-2 ring-accent' : ''}`}>
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><Smartphone size={18} />iPhone e iPad (Safari)</h2>
          <ol className="grid gap-3 text-[0.95rem]">
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">1</span><span>Apri questo sito in <b>Safari</b>.</span></li>
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">2</span><span>Tocca il pulsante <b>Condividi</b> <Share size={16} className="inline" /> (in basso su iPhone, in alto su iPad).</span></li>
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">3</span><span>Scorri e scegli <b>Aggiungi alla schermata Home</b> <SquarePlus size={16} className="inline" />.</span></li>
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">4</span><span>Conferma con <b>Aggiungi</b>. L'icona BIOLOGY MASTER comparirà nella Home.</span></li>
          </ol>
        </section>
        <section className="card p-4 sm:p-5">
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><MonitorSmartphone size={18} />Android e computer (Chrome, Edge)</h2>
          <ol className="grid gap-3 text-[0.95rem]">
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">1</span><span>Usa il pulsante <b>Installa ora</b> qui sopra, se disponibile.</span></li>
            <li className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accentInk">2</span><span>Altrimenti apri il menu ⋮ del browser e scegli <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.</span></li>
          </ol>
        </section>
      </div>
      <section className="card mt-4 p-4 text-sm text-muted sm:p-5">
        <h2 className="mb-2 font-semibold text-ink">Uso offline</h2>
        <p>Dopo la prima apertura con connessione, l'app e tutti i contenuti (lezioni, flashcard, quiz, schemi) vengono salvati sul dispositivo e funzionano anche senza internet. Il carattere tipografico è incluso nell'app. I progressi restano sul dispositivo: non c'è sincronizzazione tra dispositivi (usa esporta/importa nelle Impostazioni).</p>
        <p className="mt-2">La dettatura vocale nell'interrogazione orale usa il riconoscimento vocale del browser, che può richiedere connessione e non è disponibile su tutti i browser.</p>
      </section>
    </Page>
  )
}
