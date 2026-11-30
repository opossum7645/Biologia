import { useEffect, useState } from 'react'
import { RefreshCw, WifiOff } from 'lucide-react'
import { Shell } from './components/Shell'
import { useRoute } from './lib/router'
import { useStore } from './lib/store'
import Home from './pages/Home'
import Study from './pages/Study'
import Lesson from './pages/Lesson'
import Review from './pages/Review'
import Flashcards from './pages/Flashcards'
import Oral from './pages/Oral'
import { QuizHub, QuizSession } from './pages/Quiz'
import { ExamResult, ExamSetup } from './pages/Exam'
import Progress from './pages/Progress'
import Planner from './pages/Planner'
import { Coverage, Install, Maps, Settings } from './pages/Misc'

interface BIPEvent extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

export default function App() {
  const route = useRoute()
  const { ready, state } = useStore()
  const [bip, setBip] = useState<BIPEvent | null>(null)
  const [update, setUpdate] = useState<ServiceWorker | null>(null)
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const onBip = (e: Event) => { e.preventDefault(); setBip(e as BIPEvent) }
    const onUpd = (e: Event) => setUpdate((e as CustomEvent<ServiceWorker>).detail)
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('beforeinstallprompt', onBip)
    window.addEventListener('bm:update', onUpd)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    return () => { window.removeEventListener('beforeinstallprompt', onBip); window.removeEventListener('bm:update', onUpd); window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])

  useEffect(() => { window.scrollTo({ top: 0 }) }, [route.path])

  const { parts, query, path } = route
  const [a, b, c] = parts
  let focus = false
  let page: JSX.Element

  if (!ready) page = <div className="grid min-h-[60dvh] place-items-center text-muted" role="status">Caricamento…</div>
  else switch (a) {
    case undefined: page = <Home />; break
    case 'studia': page = <Study unit={b ? Number(b) : undefined} />; break
    case 'lezione': focus = query.get('focus') === '1'; page = <Lesson id={b ?? ''} focus={focus} />; break
    case 'ripeti': page = <Review />; break
    case 'flashcard': focus = true; page = <Flashcards key={route.query.toString()} unit={query.get('unit') ? Number(query.get('unit')) : undefined} topic={query.get('topic') ?? undefined} mode={query.get('mode') ?? undefined} />; break
    case 'orale': page = <Oral unit={query.get('unit') ? Number(query.get('unit')) : undefined} topic={query.get('topic') ?? undefined} />; break
    case 'quiz': if (b === 'sessione') { focus = true; page = <QuizSession key={query.toString()} query={query} /> } else page = <QuizHub />; break
    case 'esame': if (b === 'risultato' && c) page = <ExamResult id={c} />; else { focus = !!state.exam; page = <ExamSetup /> } break
    case 'progressi': page = <Progress />; break
    case 'piano': page = <Planner />; break
    case 'mappe': page = <Maps id={b} />; break
    case 'copertura': page = <Coverage />; break
    case 'impostazioni': page = <Settings />; break
    case 'installa': page = <Install canInstall={!!bip} onInstall={async () => { await bip?.prompt(); setBip(null) }} />; break
    default: page = <div className="p-8">Pagina non trovata. <a className="text-accent" href="#/">Torna alla Home</a></div>
  }

  return (
    <>
      <Shell path={path} focus={focus}>{page}</Shell>
      <div className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+0.5rem)] z-[70] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {!online && <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm text-white shadow-card"><WifiOff size={16} />Sei offline: i contenuti salvati restano disponibili</div>}
        {update && (
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-navy px-4 py-2 text-sm text-white shadow-card">
            Nuova versione disponibile
            <button className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-teal px-3 font-semibold text-navy" onClick={() => update.postMessage({ type: 'SKIP_WAITING' })}><RefreshCw size={15} />Aggiorna</button>
          </div>
        )}
      </div>
    </>
  )
}
