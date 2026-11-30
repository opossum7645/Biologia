import { useState, type ReactNode } from 'react'
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react'
import { Sheet } from '../components/ui'

/** Contenitore con zoom per diagrammi SVG: larghezza adattiva, ingrandimento e vista a schermo intero. */
export function ZoomFrame({ children, title, minWidth = 0 }: { children: ReactNode; title: string; minWidth?: number }) {
  const [z, setZ] = useState(1)
  const [full, setFull] = useState(false)
  const controls = (
    <div className="flex items-center gap-1">
      <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => setZ((v) => Math.max(1, +(v - 0.25).toFixed(2)))} aria-label="Riduci"><Minus size={18} /></button>
      <span className="w-12 text-center text-xs tabular-nums text-muted">{Math.round(z * 100)}%</span>
      <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => setZ((v) => Math.min(3, +(v + 0.25).toFixed(2)))} aria-label="Ingrandisci"><Plus size={18} /></button>
      <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => setZ(1)} aria-label="Ripristina zoom"><RotateCcw size={16} /></button>
      <button className="tap grid place-items-center rounded-full hover:bg-surface2" onClick={() => setFull(true)} aria-label="Schermo intero"><Maximize2 size={16} /></button>
    </div>
  )
  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1">
          <span className="truncate text-sm font-semibold">{title}</span>
          {controls}
        </div>
        <div className="overflow-auto overscroll-contain" style={{ maxHeight: '75dvh' }}>
          <div style={{ width: `${z * 100}%`, minWidth: minWidth ? minWidth * z : undefined }}>{children}</div>
        </div>
      </div>
      <Sheet open={full} onClose={() => setFull(false)} title={title} wide>
        <div className="overflow-auto"><div style={{ width: `${Math.max(z, 1) * 100}%`, minWidth: minWidth || undefined }}>{children}</div></div>
      </Sheet>
    </>
  )
}
