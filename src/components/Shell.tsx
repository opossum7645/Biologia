import { useState, type ReactNode } from 'react'
import { BarChart3, BookOpen, CalendarCheck, ClipboardCheck, Download, GraduationCap, Home, Layers, ListChecks, Map, Menu, Mic, Repeat2, Settings, Timer } from 'lucide-react'
import { href } from '../lib/router'
import { Sheet } from './ui'
import { useStore } from '../lib/store'

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg-bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35B8AA" /><stop offset="1" stopColor="#1C6F8F" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#101B2D" />
      <path d="M22 12c0 14 20 14 20 20s-20 6-20 20" stroke="url(#lg-bm)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M42 12c0 14-20 14-20 20s20 6 20 20" stroke="#E9B96B" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity=".95" />
      <g stroke="#F7F8F6" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round"><path d="M26 18h12M24.5 25h15M26 39h12M24.5 46h15" /></g>
    </svg>
  )
}

export const PRIMARY = [
  { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { to: '/studia', label: 'Studia', icon: BookOpen, match: (p: string) => p.startsWith('/studia') || p.startsWith('/lezione') },
  { to: '/ripeti', label: 'Ripeti', icon: Repeat2, match: (p: string) => p.startsWith('/ripeti') || p.startsWith('/flashcard') || p.startsWith('/orale') || p.startsWith('/mappe') },
  { to: '/quiz', label: 'Quiz', icon: ClipboardCheck, match: (p: string) => p.startsWith('/quiz') || p.startsWith('/esame') },
  { to: '/progressi', label: 'Progressi', icon: BarChart3, match: (p: string) => p.startsWith('/progressi') },
]

export const SECONDARY = [
  { to: '/piano', label: 'Piano intensivo', icon: CalendarCheck },
  { to: '/esame', label: 'Simulazione d\'esame', icon: Timer },
  { to: '/orale', label: 'Interrogazione orale', icon: Mic },
  { to: '/mappe', label: 'Mappe e diagrammi', icon: Map },
  { to: '/flashcard', label: 'Flashcard', icon: Layers },
  { to: '/copertura', label: 'Copertura del syllabus', icon: ListChecks },
  { to: '/installa', label: 'Installa l\'app', icon: Download },
  { to: '/impostazioni', label: 'Impostazioni', icon: Settings },
]

export function Shell({ path, children, focus }: { path: string; children: ReactNode; focus?: boolean }) {
  const [more, setMore] = useState(false)
  const { saveStatus } = useStore()

  return (
    <div className="bg-science min-h-[100dvh]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">Vai al contenuto</a>

      {/* Sidebar: rail su tablet, estesa su desktop */}
      {!focus && (
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[84px] flex-col border-r border-line bg-surface/85 backdrop-blur md:flex xl:w-[248px]" style={{ paddingLeft: 'env(safe-area-inset-left)' }} aria-label="Navigazione principale">
          <a href={href('/')} className="flex items-center gap-3 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] xl:px-5">
            <Logo size={40} />
            <div className="hidden leading-tight xl:block">
              <div className="text-[0.95rem] font-extrabold tracking-wide">BIOLOGY MASTER</div>
              <div className="text-xs text-muted">Semestre Filtro 2026</div>
            </div>
          </a>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 pb-4 xl:px-3">
            {PRIMARY.map((it) => {
              const active = it.match(path)
              return (
                <a key={it.to} href={href(it.to)} aria-current={active ? 'page' : undefined}
                  className={`group flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-[11px] font-medium transition xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-[0.95rem] ${active ? 'bg-accent/14 text-accent' : 'text-muted hover:bg-surface2 hover:text-ink'}`}>
                  <it.icon size={22} strokeWidth={active ? 2.4 : 2} />
                  <span>{it.label}</span>
                </a>
              )
            })}
            <div className="my-2 border-t border-line" />
            {SECONDARY.map((it) => {
              const active = path.startsWith(it.to)
              return (
                <a key={it.to} href={href(it.to)} aria-current={active ? 'page' : undefined} title={it.label}
                  className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-center text-[10px] leading-tight transition xl:flex-row xl:justify-start xl:gap-3 xl:px-3 xl:text-left xl:text-[0.9rem] ${active ? 'bg-accent/14 text-accent' : 'text-muted hover:bg-surface2 hover:text-ink'}`}>
                  <it.icon size={20} />
                  <span className="hidden xl:inline">{it.label}</span>
                  <span className="xl:hidden">{it.label.split(' ')[0]}</span>
                </a>
              )
            })}
          </nav>
          <div className="hidden px-5 pb-4 text-xs text-muted xl:block" aria-live="polite">
            {saveStatus === 'error' ? '⚠︎ Salvataggio non riuscito' : saveStatus === 'fallback' ? 'Salvato (memoria di riserva)' : saveStatus === 'saving' ? 'Salvataggio…' : 'Progressi salvati sul dispositivo'}
          </div>
        </aside>
      )}

      {/* Barra superiore mobile */}
      {!focus && (
        <header className="glass sticky top-0 z-30 border-b border-line/70 md:hidden safe-top">
          <div className="flex h-14 items-center justify-between pl-safe pr-safe">
            <a href={href('/')} className="flex min-h-[44px] items-center gap-2.5" aria-label="BIOLOGY MASTER, home">
              <Logo size={32} />
              <span className="text-[0.95rem] font-extrabold tracking-wide">BIOLOGY MASTER</span>
            </a>
            <button className="tap -mr-2 grid place-items-center rounded-full text-ink hover:bg-surface2" onClick={() => setMore(true)} aria-label="Altre funzioni">
              <Menu size={22} />
            </button>
          </div>
        </header>
      )}

      <main id="main" className={`${focus ? '' : 'md:pl-[84px] xl:pl-[248px] pb-nav'}`}>
        {children}
      </main>

      {/* Navigazione inferiore mobile */}
      {!focus && (
        <nav className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line/70 md:hidden safe-bottom" aria-label="Navigazione principale">
          <ul className="mx-auto grid h-[var(--nav-h)] max-w-xl grid-cols-5 px-1" style={{ paddingLeft: 'env(safe-area-inset-left)', paddingRight: 'env(safe-area-inset-right)' }}>
            {PRIMARY.map((it) => {
              const active = it.match(path)
              return (
                <li key={it.to} className="flex">
                  <a href={href(it.to)} aria-current={active ? 'page' : undefined}
                    className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition ${active ? 'text-accent' : 'text-muted'}`}>
                    <span className={`grid h-8 w-12 place-items-center rounded-full transition ${active ? 'bg-accent/15' : ''}`}><it.icon size={21} strokeWidth={active ? 2.4 : 2} /></span>
                    {it.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      <Sheet open={more} onClose={() => setMore(false)} title="Altre funzioni">
        <ul className="grid grid-cols-2 gap-2">
          {SECONDARY.map((it) => (
            <li key={it.to}>
              <a href={href(it.to)} onClick={() => setMore(false)} className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-line bg-surface2/50 px-3 py-2 text-sm font-medium hover:bg-surface2">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent"><it.icon size={19} /></span>
                <span className="leading-tight">{it.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-xs text-muted"><GraduationCap size={14} /> I progressi sono salvati solo su questo dispositivo. Puoi esportarli dalle Impostazioni.</p>
      </Sheet>
    </div>
  )
}

export function Page({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <div className={`fade-in mx-auto w-full pl-safe pr-safe pt-5 md:px-8 md:pt-8 ${wide ? 'max-w-[1400px]' : 'max-w-5xl'}`}>{children}</div>
}
