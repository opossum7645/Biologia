import { useState } from 'react'
import { href } from '../lib/router'
import { ZoomFrame } from './Frame'

interface Org { id: string; name: string; info: string; topic: string }
const ORGS: Org[] = [
  { id: 'nucleo', name: 'Nucleo', info: 'Doppia membrana con pori nucleari; contiene la cromatina e il nucleolo. Sede di replicazione, trascrizione e maturazione degli RNA.', topic: 'u5-nucleo' },
  { id: 'nucleolo', name: 'Nucleolo', info: 'Condensato senza membrana attorno ai geni dell\'rRNA: sintesi e assemblaggio delle subunità ribosomiali.', topic: 'u5-nucleo' },
  { id: 'rer', name: 'RE ruvido', info: 'Cisterne con ribosomi: sintesi co-traduzionale delle proteine di secrezione e di membrana, N-glicosilazione, controllo di qualità.', topic: 'u5-re-golgi' },
  { id: 'rel', name: 'RE liscio', info: 'Sintesi di lipidi e steroidi, detossificazione (P450), riserva di Ca²⁺.', topic: 'u5-re-golgi' },
  { id: 'golgi', name: 'Apparato di Golgi', info: 'Cisterne cis → trans e TGN: maturazione dei glicani, O-glicosilazione, M6P, smistamento.', topic: 'u5-re-golgi' },
  { id: 'mito', name: 'Mitocondrio', info: 'Doppia membrana, creste, matrice con mtDNA: ciclo di Krebs, fosforilazione ossidativa, apoptosi.', topic: 'u5-mitocondri' },
  { id: 'liso', name: 'Lisosoma', info: 'pH ~4,5-5 (V-ATPasi), idrolasi acide: degradazione da endocitosi, fagocitosi, autofagia.', topic: 'u5-endocitosi' },
  { id: 'perox', name: 'Perossisoma', info: 'Singola membrana, catalasi e ossidasi: β-ossidazione dei VLCFA, plasmalogeni, detossificazione.', topic: 'u5-perossisomi' },
  { id: 'endo', name: 'Endosoma', info: 'Smistamento del materiale endocitato: riciclo in membrana o invio ai lisosomi.', topic: 'u5-endocitosi' },
  { id: 'centro', name: 'Centrosoma', info: 'Due centrioli (9 triplette) e materiale pericentriolare con γTuRC: organizza i microtubuli.', topic: 'u5-microtubuli' },
  { id: 'membrana', name: 'Membrana plasmatica', info: 'Doppio strato fosfolipidico asimmetrico a mosaico fluido, con proteine e glicocalice.', topic: 'u5-membrane' },
  { id: 'citoscheletro', name: 'Citoscheletro', info: 'Microtubuli, actina e filamenti intermedi: forma, trasporto, movimento, divisione.', topic: 'u5-actina' },
]

export function CellDiagram() {
  const [sel, setSel] = useState<string>('nucleo')
  const o = ORGS.find((x) => x.id === sel)!
  const hl = (id: string) => (sel === id ? 'rgb(var(--accent))' : 'rgb(var(--ink) / .55)')
  const fillHl = (id: string, base: string) => (sel === id ? 'rgb(var(--accent) / .35)' : base)
  const tapProps = (id: string) => ({
    onClick: () => setSel(id), role: 'button', tabIndex: 0, 'aria-label': ORGS.find((x) => x.id === id)!.name,
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(id) } },
    style: { cursor: 'pointer' },
  })
  return (
    <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
      <ZoomFrame title="Cellula eucariotica animale (tocca un organello)">
        <svg viewBox="0 0 600 440" className="block h-auto w-full" role="group" aria-label="Schema interattivo della cellula eucariotica">
          <g {...tapProps('membrana')}>
            <path d="M300 18C455 14 585 90 582 220c-3 128-120 205-282 202C140 419 18 345 20 214 22 92 150 22 300 18Z" fill="rgb(var(--surface2))" stroke={hl('membrana')} strokeWidth="5" />
          </g>
          {/* citoscheletro */}
          <g {...tapProps('citoscheletro')} stroke={sel === 'citoscheletro' ? 'rgb(var(--accent))' : 'rgb(var(--muted) / .45)'} strokeWidth="2" fill="none">
            <path d="M330 120 L480 60M335 135 L560 210M320 300 L470 390M260 300 L120 380M250 140 L90 120M300 320 L300 410" />
            <rect x="60" y="250" width="40" height="40" fill="transparent" stroke="none" />
          </g>
          {/* RER */}
          <g {...tapProps('rer')}>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${165 - i * 14} ${150 - i * 6}q-30 70 0 140`} stroke={hl('rer')} strokeWidth="7" fill="none" strokeLinecap="round" />
            ))}
            {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={150 - (i % 4) * 14 - 12} cy={160 + Math.floor(i / 4) * 30} r="3.2" fill={sel === 'rer' ? 'rgb(var(--accent))' : '#E9B96B'} />)}
          </g>
          {/* REL */}
          <g {...tapProps('rel')}>
            <path d="M110 320c20-25 50 10 70-15s45 5 60-15" stroke={hl('rel')} strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M120 345c25-15 45 15 70-5" stroke={hl('rel')} strokeWidth="7" fill="none" strokeLinecap="round" />
          </g>
          {/* nucleo */}
          <g {...tapProps('nucleo')}>
            <ellipse cx="270" cy="215" rx="88" ry="78" fill={fillHl('nucleo', 'rgb(91 141 239 / .18)')} stroke={hl('nucleo')} strokeWidth="5" strokeDasharray="22 5" />
          </g>
          <g {...tapProps('nucleolo')}>
            <circle cx="292" cy="205" r="24" fill={fillHl('nucleolo', 'rgb(91 141 239 / .55)')} stroke={hl('nucleolo')} strokeWidth="2" />
          </g>
          {/* Golgi */}
          <g {...tapProps('golgi')}>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${400 + i * 11} ${135 + i * 2}q25 65 0 130`} stroke={sel === 'golgi' ? 'rgb(var(--accent))' : '#C77DDB'} strokeWidth="7" fill="none" strokeLinecap="round" />)}
            <circle cx="470" cy="150" r="7" fill="#C77DDB" /><circle cx="478" cy="270" r="6" fill="#C77DDB" />
          </g>
          {/* mitocondri */}
          {[[470, 330, 20], [180, 80, -15], [120, 230, 75]].map(([x, y, r], i) => (
            <g key={i} {...tapProps('mito')} transform={`rotate(${r} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx="44" ry="20" fill={fillHl('mito', 'rgb(239 125 91 / .22)')} stroke={sel === 'mito' ? 'rgb(var(--accent))' : '#EF7D5B'} strokeWidth="4" />
              <path d={`M${x - 32} ${y}c6-14 10 14 16 0s10 14 16 0 10 14 16 0 8 12 12 0`} stroke="#EF7D5B" strokeWidth="2.5" fill="none" />
            </g>
          ))}
          {/* lisosomi */}
          {[[360, 360], [230, 360]].map(([x, y], i) => (
            <g key={i} {...tapProps('liso')}><circle cx={x} cy={y} r="17" fill={fillHl('liso', 'rgb(226 92 122 / .3)')} stroke={sel === 'liso' ? 'rgb(var(--accent))' : '#E25C7A'} strokeWidth="3" /><circle cx={x - 5} cy={y - 3} r="3" fill="#E25C7A" /><circle cx={x + 6} cy={y + 4} r="2.5" fill="#E25C7A" /></g>
          ))}
          {/* perossisoma */}
          <g {...tapProps('perox')}><circle cx="520" cy="230" r="14" fill={fillHl('perox', 'rgb(63 179 127 / .3)')} stroke={sel === 'perox' ? 'rgb(var(--accent))' : '#3FB37F'} strokeWidth="3" /><rect x="514" y="224" width="12" height="12" fill="#3FB37F" transform="rotate(45 520 230)" /></g>
          {/* endosoma */}
          <g {...tapProps('endo')}><circle cx="420" cy="390" r="15" fill={fillHl('endo', 'rgb(233 185 107 / .25)')} stroke={sel === 'endo' ? 'rgb(var(--accent))' : '#E9B96B'} strokeWidth="3" /><circle cx="417" cy="388" r="4" fill="none" stroke="#E9B96B" strokeWidth="1.5" /><circle cx="425" cy="394" r="3.5" fill="none" stroke="#E9B96B" strokeWidth="1.5" /></g>
          {/* centrosoma */}
          <g {...tapProps('centro')}>
            <rect x="360" y="96" width="9" height="26" rx="2" fill={sel === 'centro' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / .7)'} />
            <rect x="366" y="114" width="26" height="9" rx="2" fill={sel === 'centro' ? 'rgb(var(--accent))' : 'rgb(var(--ink) / .7)'} />
            <circle cx="372" cy="114" r="24" fill="none" stroke="rgb(var(--muted) / .5)" strokeDasharray="3 4" />
          </g>
          {/* etichette */}
          <g fontSize="15" fontWeight="600" fill="rgb(var(--ink))" pointerEvents="none">
            <text x="245" y="300">Nucleo</text>
            <text x="30" y="140">RE ruvido</text>
            <text x="110" y="378">RE liscio</text>
            <text x="440" y="122">Golgi</text>
            <text x="440" y="368">Mitocondrio</text>
            <text x="320" y="398">Lisosoma</text>
            <text x="490" y="262">Perossisoma</text>
            <text x="330" y="86">Centrosoma</text>
          </g>
        </svg>
      </ZoomFrame>
      <div className="card p-4" aria-live="polite">
        <div className="label">Organello selezionato</div>
        <div className="mt-1 text-lg font-semibold">{o.name}</div>
        <p className="mt-2 leading-relaxed text-muted">{o.info}</p>
        <a className="btn-outline mt-3 w-full" href={href(`/lezione/${o.topic}`)}>Vai alla lezione</a>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {ORGS.map((x) => (
            <button key={x.id} onClick={() => setSel(x.id)} className={`min-h-[40px] rounded-full border px-3 text-sm ${sel === x.id ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-ink'}`}>{x.name}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
