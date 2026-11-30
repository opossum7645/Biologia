import { useState } from 'react'
import { ZoomFrame } from './Frame'

const SEQ = 'ATGCGTACCGAT'
const COMP: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }
const COL: Record<string, string> = { A: '#35B8AA', T: '#E9B96B', G: '#5B8DEF', C: '#E25C7A' }

export function DnaDiagram() {
  const [i, setI] = useState(2)
  const b = SEQ[i], c = COMP[b]
  const gc = b === 'G' || b === 'C'
  const W = 640, rowH = 34
  return (
    <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
      <ZoomFrame title="Doppia elica: tocca una coppia di basi">
        <svg viewBox={`0 0 ${W} ${SEQ.length * rowH + 70}`} className="block h-auto w-full" role="group" aria-label="Schema delle coppie di basi del DNA">
          <text x="70" y="24" fontSize="15" fontWeight="700" fill="rgb(var(--ink))">5'</text>
          <text x={W - 90} y="24" fontSize="15" fontWeight="700" fill="rgb(var(--ink))">3'</text>
          <text x="70" y={SEQ.length * rowH + 62} fontSize="15" fontWeight="700" fill="rgb(var(--ink))">3'</text>
          <text x={W - 90} y={SEQ.length * rowH + 62} fontSize="15" fontWeight="700" fill="rgb(var(--ink))">5'</text>
          {SEQ.split('').map((x, k) => {
            const y = 44 + k * rowH
            const off = Math.sin(k / 1.6) * 70
            const xl = 150 + off, xr = W - 150 - off
            const active = k === i
            return (
              <g key={k} onClick={() => setI(k)} role="button" tabIndex={0} aria-label={`Coppia ${x}-${COMP[x]}`} style={{ cursor: 'pointer' }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setI(k) } }}>
                <rect x={Math.min(xl, xr) - 30} y={y - 15} width={Math.abs(xr - xl) + 60} height={30} fill={active ? 'rgb(var(--accent) / .12)' : 'transparent'} rx="10" />
                <line x1={xl} y1={y} x2={(xl + xr) / 2 - 3} y2={y} stroke={COL[x]} strokeWidth="9" strokeLinecap="round" />
                <line x1={(xl + xr) / 2 + 3} y1={y} x2={xr} y2={y} stroke={COL[COMP[x]]} strokeWidth="9" strokeLinecap="round" />
                <circle cx={xl} cy={y} r="9" fill="rgb(var(--surface))" stroke="rgb(var(--ink) / .6)" strokeWidth="3" />
                <circle cx={xr} cy={y} r="9" fill="rgb(var(--surface))" stroke="rgb(var(--ink) / .6)" strokeWidth="3" />
                <text x={xl - 34} y={y + 5} fontSize="15" fontWeight="700" fill={COL[x]}>{x}</text>
                <text x={xr + 22} y={y + 5} fontSize="15" fontWeight="700" fill={COL[COMP[x]]}>{COMP[x]}</text>
              </g>
            )
          })}
        </svg>
      </ZoomFrame>
      <div className="card p-4" aria-live="polite">
        <div className="label">Coppia selezionata</div>
        <div className="mt-2 flex items-center gap-3 text-2xl font-bold">
          <span style={{ color: COL[b] }}>{b}</span><span className="text-muted">{gc ? '≡' : '='}</span><span style={{ color: COL[c] }}>{c}</span>
        </div>
        <p className="mt-2 leading-relaxed text-muted">
          {gc ? 'Guanina–citosina: 3 legami idrogeno. Più coppie GC aumentano la temperatura di melting.' : 'Adenina–timina: 2 legami idrogeno.'} {['A', 'G'].includes(b) ? `${b} è una purina (due anelli), ${c} una pirimidina (un anello).` : `${b} è una pirimidina, ${c} una purina.`}
        </p>
        <ul className="mt-3 grid gap-1.5 text-sm">
          <li>• Filamenti <b>antiparalleli</b> (5'→3' e 3'→5')</li>
          <li>• Scheletro zucchero-fosfato all'esterno, basi all'interno</li>
          <li>• Elica destrorsa (forma B): ~10,5 bp per giro, diametro 2 nm</li>
          <li>• Solco maggiore e minore: siti di lettura delle proteine</li>
        </ul>
      </div>
    </div>
  )
}
