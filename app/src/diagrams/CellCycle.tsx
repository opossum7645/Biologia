import { useState } from 'react'
import { ZoomFrame } from './Frame'

const PH = [
  { id: 'G1', from: 0, to: 0.42, color: '#35B8AA', title: 'G1', text: 'Crescita e decisione di dividersi. Ciclina D-Cdk4/6 fosforila Rb; al punto di restrizione ciclina E-Cdk2 iperfosforila Rb e libera E2F. Checkpoint G1/S: p53 → p21 in caso di danno.' },
  { id: 'S', from: 0.42, to: 0.75, color: '#5B8DEF', title: 'Fase S', text: 'Replicazione del DNA (origini autorizzate in G1, attivate da S-CDK e DDK) e duplicazione del centrosoma. Ciclina A-Cdk2. Checkpoint intra-S (ATR-Chk1).' },
  { id: 'G2', from: 0.75, to: 0.92, color: '#E9B96B', title: 'G2', text: 'Preparazione alla mitosi. Ciclina B-Cdk1 è tenuta inattiva da Wee1; checkpoint G2/M: il danno inibisce Cdc25 tramite Chk1/Chk2.' },
  { id: 'M', from: 0.92, to: 1, color: '#E25C7A', title: 'Mitosi', text: 'Cdc25 attiva Cdk1: condensazione, rottura dell\'involucro, fuso. Checkpoint del fuso; APC/C-Cdc20 degrada securina e ciclina B → anafase e uscita dalla mitosi.' },
]

export function CellCycleDiagram() {
  const [sel, setSel] = useState('G1')
  const p = PH.find((x) => x.id === sel)!
  const cx = 200, cy = 200, R = 150, r = 95
  const arc = (a0: number, a1: number) => {
    const t0 = a0 * 2 * Math.PI - Math.PI / 2, t1 = a1 * 2 * Math.PI - Math.PI / 2
    const large = a1 - a0 > 0.5 ? 1 : 0
    const P = (rad: number, t: number) => `${cx + rad * Math.cos(t)} ${cy + rad * Math.sin(t)}`
    return `M${P(R, t0)} A${R} ${R} 0 ${large} 1 ${P(R, t1)} L${P(r, t1)} A${r} ${r} 0 ${large} 0 ${P(r, t0)} Z`
  }
  const lbl = (a: number, rad: number) => { const t = a * 2 * Math.PI - Math.PI / 2; return [cx + rad * Math.cos(t), cy + rad * Math.sin(t)] }
  const checkpoints = [{ a: 0.33, l: 'R' }, { a: 0.42, l: 'G1/S' }, { a: 0.92, l: 'G2/M' }, { a: 0.97, l: 'Fuso' }]
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
      <ZoomFrame title="Ciclo cellulare: tocca una fase">
        <svg viewBox="0 0 400 400" className="mx-auto block h-auto w-full max-w-[460px]" role="group" aria-label="Ciclo cellulare interattivo">
          {PH.map((x) => (
            <path key={x.id} d={arc(x.from, x.to)} fill={x.color} opacity={sel === x.id ? 1 : 0.55} stroke="rgb(var(--surface))" strokeWidth="3"
              onClick={() => setSel(x.id)} role="button" tabIndex={0} aria-label={x.title} style={{ cursor: 'pointer' }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(x.id) } }} />
          ))}
          {PH.map((x) => { const [lx, ly] = lbl((x.from + x.to) / 2, (R + r) / 2); return <text key={x.id} x={lx} y={ly + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill="#101B2D" pointerEvents="none">{x.id}</text> })}
          {checkpoints.map((c) => { const [x1, y1] = lbl(c.a, r - 6); const [x2, y2] = lbl(c.a, R + 6); const [tx, ty] = lbl(c.a, R + 24); return (
            <g key={c.l} pointerEvents="none"><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgb(var(--ink))" strokeWidth="3" /><text x={tx} y={ty + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgb(var(--ink))">{c.l}</text></g>
          ) })}
          <text x={cx} y={cy - 6} textAnchor="middle" fontSize="15" fontWeight="700" fill="rgb(var(--ink))">Interfase + M</text>
          <text x={cx} y={cy + 16} textAnchor="middle" fontSize="12" fill="rgb(var(--muted))">G0: uscita dal ciclo</text>
        </svg>
      </ZoomFrame>
      <div className="card p-4" aria-live="polite">
        <div className="label">Fase selezionata</div>
        <div className="mt-1 flex items-center gap-2 text-lg font-semibold"><span className="h-3 w-3 rounded-full" style={{ background: p.color }} />{p.title}</div>
        <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {[['Ciclina D-Cdk4/6', 'G1'], ['Ciclina E-Cdk2', 'G1/S'], ['Ciclina A-Cdk2', 'S'], ['Ciclina B-Cdk1', 'M']].map(([a, b]) => (
            <div key={a} className="rounded-xl bg-surface2 p-2"><div className="font-semibold">{a}</div><div className="text-muted">{b}</div></div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">R = punto di restrizione. Le barre indicano i principali punti di controllo.</p>
      </div>
    </div>
  )
}
