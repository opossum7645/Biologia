import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { CellDiagram } from './Cell'
import { DnaDiagram } from './Dna'
import { CellCycleDiagram } from './CellCycle'
import { FLOWS, type FNode, type Flow } from './flows'

export { FLOWS }

/** Diagrammi prioritari mostrati nella sezione Mappe (in ordine). */
export const PRIORITY = ['cell', 'dna', 'chromatin', 'replication', 'transcription', 'translation', 'secretory', 'vesicle', 'endocytosis', 'mitochondrion', 'respiration', 'cytoskeleton', 'signaling', 'gpcr', 'rtk', 'cellcycle', 'mitosis', 'meiosis', 'apoptosis', 'nuclear', 'transport', 'junctions', 'retrovirus', 'pedigree']

export function Diagram({ id }: { id: string }) {
  if (id === 'cell') return <CellDiagram />
  if (id === 'dna') return <DnaDiagram />
  if (id === 'cellcycle') return <CellCycleDiagram />
  const f = FLOWS[id]
  if (!f) return null
  return <FlowView flow={f} />
}

function Node({ node, open, onToggle, color }: { node: FNode; open: boolean; onToggle: () => void; color?: string }) {
  return (
    <button onClick={onToggle} aria-expanded={open}
      className={`w-full rounded-2xl border-2 bg-surface px-4 py-3 text-left transition ${open ? 'border-accent shadow-card' : 'border-line hover:border-accent/50'}`}
      style={color && !open ? { borderLeftColor: color, borderLeftWidth: 5 } : undefined}>
      <div className="font-semibold leading-snug">{node.t}</div>
      {open && <div className="fade-in mt-1 text-[0.95rem] leading-relaxed text-muted">{node.d}</div>}
    </button>
  )
}

const Arrow = () => <div className="flex justify-center py-1 text-muted" aria-hidden="true"><ArrowDown size={18} /></div>

export function FlowView({ flow }: { flow: Flow }) {
  const [open, setOpen] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  const key = (a: string, i: number) => `${a}-${i}`
  const isOpen = (k: string) => all || open === k
  const tog = (k: string) => setOpen((o) => (o === k ? null : k))
  return (
    <div className="rounded-2xl border border-line bg-surface2/40 p-3 sm:p-4" role="group" aria-label={flow.title}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="font-semibold">{flow.title}</div>
        <button className="min-h-[40px] rounded-full border border-line px-3 text-sm text-muted hover:text-ink" onClick={() => setAll((v) => !v)}>{all ? 'Comprimi tutto' : 'Espandi tutto'}</button>
      </div>
      {flow.nodes && flow.nodes.length > 0 && (
        <ol className="grid gap-0">
          {flow.nodes.map((nd, i) => (
            <li key={i}>
              <Node node={nd} open={isOpen(key('n', i))} onToggle={() => tog(key('n', i))} />
              {(i < flow.nodes!.length - 1 || flow.lanes) && <Arrow />}
            </li>
          ))}
        </ol>
      )}
      {flow.lanes && (
        <div className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {flow.lanes.map((ln, li) => (
            <div key={li} className="rounded-2xl p-2" style={{ background: `${ln.color}14` }}>
              <div className="mb-2 flex items-center gap-2 px-1 text-sm font-bold" style={{ color: ln.color }}><span className="h-2.5 w-2.5 rounded-full" style={{ background: ln.color }} />{ln.title}</div>
              <ol>
                {ln.nodes.map((nd, i) => (
                  <li key={i}>
                    <Node node={nd} color={ln.color} open={isOpen(key('l' + li, i))} onToggle={() => tog(key('l' + li, i))} />
                    {i < ln.nodes.length - 1 && <Arrow />}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
      {flow.merge && (
        <>
          <Arrow />
          <div className="label mb-2 px-1">{flow.merge.title}</div>
          <ol>
            {flow.merge.nodes.map((nd, i) => (
              <li key={i}>
                <Node node={nd} open={isOpen(key('m', i))} onToggle={() => tog(key('m', i))} />
                {i < flow.merge!.nodes.length - 1 && <Arrow />}
              </li>
            ))}
          </ol>
        </>
      )}
      {flow.note && <p className="mt-3 px-1 text-sm text-muted">{flow.note}</p>}
      <p className="mt-2 px-1 text-xs text-muted">Tocca un passaggio per vedere i dettagli.</p>
    </div>
  )
}
