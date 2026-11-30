import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function ProgressRing({ value, size = 64, stroke = 7, label, color = 'rgb(var(--accent))' }: { value: number; size?: number; stroke?: number; label?: ReactNode; color?: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(v * 100)} per cento`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--line))" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} style={{ transition: 'stroke-dashoffset .6s ease' }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center leading-tight">{label ?? <span className="font-bold tabular-nums" style={{ fontSize: size * 0.24 }}>{Math.round(v * 100)}%</span>}</div>
    </div>
  )
}

export function ProgressBar({ value, color, className = '', label }: { value: number; color?: string; className?: string; label?: string }) {
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-line/70 ${className}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} aria-label={label}>
      <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${v * 100}%`, background: color ?? 'rgb(var(--accent))' }} />
    </div>
  )
}

export function PageHeader({ title, subtitle, right, eyebrow }: { title: ReactNode; subtitle?: ReactNode; right?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="mb-5 flex items-start justify-between gap-3">
      <div className="min-w-0">
        {eyebrow && <div className="label mb-1">{eyebrow}</div>}
        <h1 className="break-words-safe text-[clamp(1.45rem,1.2rem+1.2vw,2rem)] font-bold leading-tight tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-[0.95rem] text-muted">{subtitle}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </header>
  )
}

export function Sheet({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const ov = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ov; prev?.focus?.() }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div ref={ref} tabIndex={-1} className={`fade-in relative flex max-h-[88dvh] w-full flex-col rounded-t-3xl bg-surface shadow-2xl outline-none md:rounded-3xl ${wide ? 'md:max-w-3xl' : 'md:max-w-lg'} md:m-6`}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={onClose} aria-label="Chiudi"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto px-5 py-4 safe-bottom">{children}</div>
      </div>
    </div>
  )
}

export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-8 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/12 text-accent">{icon}</div>
      <div className="text-lg font-semibold">{title}</div>
      {text && <p className="max-w-md text-muted">{text}</p>}
      {action}
    </div>
  )
}

export function Stat({ label, value, sub, icon }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="card flex min-w-0 flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:gap-3 sm:p-4">
      {icon && <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent sm:h-10 sm:w-10">{icon}</div>}
      <div className="min-w-0">
        <div className="text-xs font-medium leading-tight text-muted">{label}</div>
        <div className="text-xl font-bold tabular-nums leading-tight">{value}</div>
        {sub && <div className="text-xs leading-tight text-muted">{sub}</div>}
      </div>
    </div>
  )
}

export function Segmented<T extends string | number>({ options, value, onChange, label }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1 rounded-xl bg-surface2 p-1">
      {options.map((o) => (
        <button key={String(o.value)} role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}
          className={`min-h-[44px] flex-1 rounded-lg px-3 text-sm font-medium transition ${value === o.value ? 'bg-surface text-ink shadow' : 'text-muted hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
