// Schemi a flusso interattivi (tocca un passaggio per i dettagli). Ogni schema può avere corsie parallele che convergono.
export interface FNode { t: string; d: string }
export interface FLane { title: string; color: string; nodes: FNode[] }
export interface Flow { title: string; topic: string; lanes?: FLane[]; nodes?: FNode[]; merge?: { title: string; nodes: FNode[] }; note?: string }

const n = (t: string, d: string): FNode => ({ t, d })

export const FLOWS: Record<string, Flow> = {
  chromatin: {
    title: 'Livelli di compattazione della cromatina', topic: 'u2-cromatina',
    nodes: [
      n('Doppia elica (2 nm)', 'DNA B destrorso, ~10,5 bp per giro.'),
      n('Nucleosomi (10 nm)', 'Ottamero (H2A, H2B, H3, H4)₂ + ~147 bp; "collana di perle". Compattazione ~6×.'),
      n('Fibra di 30 nm', 'H1 sul DNA linker compatta i nucleosomi (modelli solenoide/zig-zag; dibattuta in vivo).'),
      n('Anse e domini (~300 nm)', 'Anse ancorate a un asse proteico; coesina e CTCF formano TAD per loop extrusion.'),
      n('Cromatina condensata', 'Eterocromatina: H3K9me3/HP1, H3K27me3, DNA metilato. Eucromatina: acetilazione, H3K4me3.'),
      n('Cromosoma mitotico', 'Condensine I e II attivate da Cdk1: ~10.000× rispetto al DNA disteso.'),
    ],
    note: 'Regolazione: HAT/HDAC, DNMT, rimodellatori SWI/SNF, varianti istoniche.',
  },
  replication: {
    title: 'La forcella replicativa', topic: 'u3-replicazione',
    nodes: [
      n('Licensing (G1)', 'ORC + Cdc6 + Cdt1 caricano l\'elicasi MCM2-7 sulle origini.'),
      n('Attivazione (S)', 'S-CDK e DDK attivano il complesso CMG: l\'elicasi apre il DNA.'),
      n('Stabilizzazione', 'RPA ricopre il singolo filamento; le topoisomerasi rilassano i superavvolgimenti positivi.'),
      n('Innesco', 'Pol α-primasi sintetizza primer di RNA (+ breve DNA).'),
    ],
    lanes: [
      { title: 'Filamento continuo', color: '#35B8AA', nodes: [n('Pol ε', 'Sintesi continua 5\'→3\' verso la forcella, con PCNA.'), n('Proofreading', 'Esonucleasi 3\'→5\' corregge gli errori.')] },
      { title: 'Filamento discontinuo', color: '#E9B96B', nodes: [n('Frammenti di Okazaki', '100-200 nt sintetizzati da Pol δ in direzione opposta alla forcella.'), n('Rimozione primer', 'RNasi H e FEN1 rimuovono l\'RNA; Pol δ riempie.'), n('DNA ligasi I', 'Sigilla i nick con ATP.')] },
    ],
    merge: { title: 'Completamento', nodes: [n('Mismatch repair', 'MSH2/MLH1 correggono gli errori residui sul filamento nuovo.'), n('Telomeri', 'La telomerasi allunga il 3\' nelle cellule che la esprimono.')] },
  },
  transcription: {
    title: 'Dalla cromatina all\'mRNA maturo', topic: 'u3-trascrizione-euc',
    nodes: [
      n('Attivatori sugli enhancer', 'Reclutano HAT (CBP/p300) e rimodellatori: cromatina accessibile.'),
      n('TFIID/TBP sulla TATA', 'Nucleazione del complesso di pre-inizio con TFIIA e TFIIB.'),
      n('Arrivo di Pol II', 'Con TFIIF; poi TFIIE e TFIIH. Il Mediatore collega gli attivatori.'),
      n('Inizio', 'TFIIH apre il DNA e fosforila Ser5 del CTD: rilascio dal promotore, capping.'),
      n('Allungamento', 'P-TEFb fosforila Ser2: splicing co-trascrizionale.'),
      n('Terminazione', 'Taglio dopo AAUAAA (CPSF/CstF), poli(A); XRN2 stacca Pol II (torpedo).'),
      n('Export', 'mRNP maturo esportato da NXF1 attraverso il poro nucleare.'),
    ],
  },
  translation: {
    title: 'La traduzione eucariotica', topic: 'u3-traduzione',
    nodes: [
      n('Caricamento dei tRNA', 'Aminoacil-tRNA sintetasi: amminoacido + ATP → aminoacil-AMP → aminoacil-tRNA.'),
      n('Complesso 43S', 'eIF2-GTP-Met-tRNAi + 40S + eIF1, 1A, 3.'),
      n('Reclutamento sul cap', 'eIF4F (4E lega il cap, 4G impalcatura, 4A elicasi) porta il 43S al 5\'.'),
      n('Scansione e AUG', 'Riconoscimento dell\'AUG in contesto Kozak; idrolisi del GTP di eIF2.'),
      n('80S', 'eIF5B unisce la 60S; Met-tRNAi nel sito P.'),
      n('Allungamento', 'eEF1A porta l\'aa-tRNA in A; peptidil-transferasi (rRNA 28S); eEF2 trasloca.'),
      n('Terminazione', 'eRF1 riconosce lo stop, eRF3-GTP; idrolisi e rilascio della catena.'),
    ],
  },
  secretory: {
    title: 'La via secretoria', topic: 'u5-re-golgi',
    nodes: [
      n('SRP', 'Lega il peptide segnale e arresta la traduzione.'),
      n('Traslocone Sec61', 'Il ribosoma si aggancia al recettore SRP; la catena entra nel lume del RE.'),
      n('Modifiche nel RE', 'Peptidasi del segnale, N-glicosilazione (OST), ponti S-S (PDI), BiP.'),
      n('Controllo di qualità', 'Ciclo calnexina/calreticulina con UGGT; errori → ERAD; accumulo → UPR.'),
      n('COPII → Golgi', 'Vescicole verso ERGIC e cis-Golgi; recupero KDEL con COPI.'),
      n('Golgi cis → trans', 'Maturazione dei glicani, O-glicosilazione, M6P agli enzimi lisosomiali.'),
      n('TGN: smistamento', 'Secrezione costitutiva, granuli regolati, endosomi/lisosomi.'),
    ],
  },
  vesicle: {
    title: 'Ciclo di una vescicola', topic: 'u5-traffico',
    nodes: [
      n('Rivestimento', 'Sar1/Arf1-GTP reclutano COPII/COPI; AP + clatrina in membrana e TGN.'),
      n('Selezione del carico', 'Adattatori riconoscono segnali nelle code citosoliche.'),
      n('Scissione', 'Dinamina strozza il collo delle vescicole di clatrina.'),
      n('Perdita del rivestimento', 'Idrolisi di GTP; Hsc70/auxilina per la clatrina.'),
      n('Attracco', 'Rab-GTP + proteine di tethering (EEA1, golgine, complessi multisubunità).'),
      n('Fusione', 'v-SNARE + t-SNARE: fascio di 4 eliche avvicina e fonde le membrane.'),
      n('Riciclo', 'NSF + α-SNAP (ATP) separano i complessi SNARE.'),
    ],
  },
  endocytosis: {
    title: 'Endocitosi mediata da recettori', topic: 'u5-endocitosi',
    nodes: [
      n('Legame', 'Ligando + recettore; AP2 riconosce la coda (NPXY, YXXΦ) e PI(4,5)P₂.'),
      n('Fossetta di clatrina', 'Invaginazione; dinamina stacca la vescicola.'),
      n('Endosoma precoce', 'Rab5, PI3P, pH ~6: molti ligandi si staccano.'),
    ],
    lanes: [
      { title: 'Riciclo', color: '#35B8AA', nodes: [n('Rab4/Rab11', 'Recettore LDL, recettore transferrina + apo-Tf tornano in superficie.')] },
      { title: 'Degradazione', color: '#E25C7A', nodes: [n('MVB (ESCRT)', 'Proteine ubiquitinate (EGFR) nelle vescicole intraluminali.'), n('Endosoma tardivo', 'Rab7, pH ~5,5; riceve enzimi via M6P.'), n('Lisosoma', 'pH 4,5-5, idrolasi acide.')] },
    ],
  },
  mitochondrion: {
    title: 'Il mitocondrio: compartimenti e import', topic: 'u5-mitocondri',
    nodes: [
      n('Membrana esterna', 'Porine/VDAC, TOM (ingresso generale), SAM (barili β), Drp1/MFN.'),
      n('Spazio intermembrana', 'Citocromo c, H⁺ pompati; MIA per proteine ricche di Cys.'),
      n('Membrana interna', 'Creste, cardiolipina, catena respiratoria, ATP sintasi, TIM23/TIM22, OXA, OPA1.'),
      n('Matrice', 'Ciclo di Krebs, β-ossidazione, mtDNA (13 proteine, 22 tRNA, 2 rRNA), mitoribosomi.'),
      n('Dinamiche', 'Fusione (MFN1/2, OPA1) e fissione (Drp1) → mitofagia PINK1/Parkina.'),
    ],
  },
  respiration: {
    title: 'Dal glucosio all\'ATP', topic: 'u5-energetica',
    nodes: [
      n('Glicolisi (citosol)', 'Glucosio → 2 piruvato; netto 2 ATP + 2 NADH. PFK-1 regolatrice.'),
      n('PDH (matrice)', 'Piruvato → acetil-CoA + CO₂ + NADH.'),
      n('Ciclo di Krebs', 'Per acetil-CoA: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂.'),
      n('Catena di trasporto', 'I, II, CoQ, III, cit c, IV → O₂ + H₂O; H⁺ pompati da I, III, IV.'),
      n('ATP sintasi', 'Rientro di H⁺ fa ruotare F₀/γ: sintesi di ATP in F₁. Totale ~30-32 ATP.'),
    ],
  },
  cytoskeleton: {
    title: 'I tre sistemi del citoscheletro', topic: 'u5-microtubuli',
    lanes: [
      { title: 'Microtubuli (25 nm)', color: '#35B8AA', nodes: [n('Tubulina α/β + GTP', '13 protofilamenti, polari; instabilità dinamica.'), n('γTuRC / centrosoma', 'Nucleazione all\'estremità −.'), n('Chinesine → +, dineine → −', 'Trasporto, fuso, ciglia 9+2.')] },
      { title: 'Actina (7 nm)', color: '#E9B96B', nodes: [n('G-actina + ATP', 'Filamenti polari, treadmilling.'), n('Arp2/3 e formine', 'Reti ramificate vs filamenti lineari; Rho, Rac, Cdc42.'), n('Miosine', 'Contrazione, citodieresi, migrazione.')] },
      { title: 'Filamenti intermedi (10 nm)', color: '#C77DDB', nodes: [n('Tetrameri apolari', 'Nessun nucleotide, nessun motore.'), n('Cheratine, vimentina, lamine', 'Tessuto-specifici.'), n('Resistenza meccanica', 'Desmosomi, emidesmosomi, LINC.')] },
    ],
  },
  signaling: {
    title: 'Le principali vie di trasduzione', topic: 'u6-segnalazione',
    lanes: [
      { title: 'GPCR – Gs', color: '#35B8AA', nodes: [n('Gαs-GTP', 'Attivata dal recettore (GEF).'), n('Adenilato ciclasi', 'ATP → cAMP.'), n('PKA', 'Glicogenolisi, CREB.')] },
      { title: 'GPCR – Gq', color: '#E9B96B', nodes: [n('Gαq-GTP', 'Attiva PLC-β.'), n('IP₃ + DAG', 'Ca²⁺ dal RE; PKC.'), n('Ca²⁺-calmodulina', 'CaMK, calcineurina, eNOS.')] },
      { title: 'RTK', color: '#E25C7A', nodes: [n('Dimerizzazione', 'Trans-autofosforilazione.'), n('Grb2-SOS-Ras', 'Raf → MEK → ERK.'), n('PI3K-Akt', 'Sopravvivenza, crescita, metabolismo.')] },
    ],
    merge: { title: 'Risposta', nodes: [n('Effettori', 'Enzimi, citoscheletro, canali (rapido) e fattori di trascrizione (lento).'), n('Spegnimento', 'GTPasi, fosfatasi, PDE, GRK + arrestina, endocitosi.')] },
  },
  mitosis: {
    title: 'Le fasi della mitosi', topic: 'u7-mitosi',
    nodes: [
      n('Profase', 'Condensazione (condensine), separazione dei centrosomi, formazione del fuso.'),
      n('Prometafase', 'Rottura dell\'involucro (lamine fosforilate), cattura ai cinetocori (NDC80).'),
      n('Metafase', 'Cromosomi biorientati sulla piastra; checkpoint del fuso attivo finché tutti sono attaccati.'),
      n('Anafase', 'APC/C-Cdc20 degrada securina e ciclina B; separasi taglia la coesina. A: cromatidi ai poli; B: poli si allontanano.'),
      n('Telofase', 'Decondensazione, riformazione dell\'involucro e del nucleolo.'),
      n('Citodieresi', 'RhoA → anello di actomiosina → solco → abscissione (ESCRT-III).'),
    ],
  },
  meiosis: {
    title: 'La meiosi', topic: 'u7-meiosi',
    nodes: [
      n('Fase S', 'Ogni cromosoma: due cromatidi fratelli (coesina REC8).'),
      n('Profase I', 'SPO11, sinapsi (complesso sinaptonemale), crossing over, chiasmi.'),
      n('Metafase I', 'Bivalenti all\'equatore; cinetocori fratelli mono-orientati.'),
      n('Anafase I', 'Separasi taglia la coesina dei bracci; shugoshina protegge i centromeri: si separano gli omologhi.'),
      n('Meiosi II', 'Biorientamento dei fratelli; taglio della coesina centromerica.'),
      n('4 cellule aploidi', 'Geneticamente diverse (crossing over + assortimento indipendente).'),
    ],
  },
  apoptosis: {
    title: 'Le vie dell\'apoptosi', topic: 'u7-apoptosi',
    lanes: [
      { title: 'Via estrinseca', color: '#5B8DEF', nodes: [n('FasL / TNF / TRAIL', 'Legano i recettori di morte (DD).'), n('FADD + procaspasi-8', 'Formazione del DISC (c-FLIP inibisce).'), n('Caspasi-8', 'Attiva caspasi-3/7; taglia BID → tBID.')] },
      { title: 'Via intrinseca', color: '#E25C7A', nodes: [n('Stress / danno al DNA', 'p53 → PUMA, NOXA; BIM; tBID.'), n('BAX/BAK → MOMP', 'Inibite da BCL-2, BCL-XL, MCL-1.'), n('Citocromo c + Apaf-1', 'Apoptosoma → caspasi-9; Smac inibisce le IAP.')] },
    ],
    merge: { title: 'Esecuzione', nodes: [n('Caspasi-3/6/7', 'Taglio di ICAD (CAD → ladder), lamine, PARP, citoscheletro.'), n('Corpi apoptotici', 'PS esposta → fagocitosi senza infiammazione.')] },
  },
  retrovirus: {
    title: 'Ciclo di HIV', topic: 'u1-virus',
    nodes: [
      n('Legame', 'gp120 – CD4 + CCR5/CXCR4.'), n('Fusione', 'gp41 fonde l\'involucro con la membrana.'),
      n('Retrotrascrizione', 'RNA (+) → dsDNA (trascrittasi inversa, RNasi H).'), n('Integrazione', 'Integrasi: provirus con LTR.'),
      n('Espressione', 'Pol II cellulare; Gag, Gag-Pol, Env.'), n('Gemmazione e maturazione', 'ESCRT; proteasi virale taglia le poliproteine.'),
    ],
  },
  nuclear: {
    title: 'Il ciclo di Ran', topic: 'u5-nucleo',
    lanes: [
      { title: 'Importazione', color: '#35B8AA', nodes: [n('Importina α/β + NLS', 'Nel citosol.'), n('Poro (FG-Nup)', 'Passaggio del complesso.'), n('Ran-GTP rilascia il carico', 'Nel nucleo.')] },
      { title: 'Esportazione', color: '#E9B96B', nodes: [n('Esportina + NES + Ran-GTP', 'Nel nucleo.'), n('Poro', 'Passaggio.'), n('RanGAP → Ran-GDP', 'Nel citosol: rilascio.')] },
    ],
    merge: { title: 'Gradiente', nodes: [n('RCC1 (RanGEF)', 'Sulla cromatina: Ran-GTP alto nel nucleo.'), n('NTF2', 'Riporta Ran-GDP nel nucleo.')] },
  },
  transport: {
    title: 'Trasporto di membrana', topic: 'u5-trasporto',
    lanes: [
      { title: 'Passivo', color: '#35B8AA', nodes: [n('Diffusione semplice', 'Gas, molecole idrofobe.'), n('Canali', 'Ioni, acqua (acquaporine); gated.'), n('Carrier (GLUT)', 'Saturabile.')] },
      { title: 'Attivo', color: '#E25C7A', nodes: [n('Primario (ATP)', 'Na⁺/K⁺-ATPasi 3:2, SERCA, V-ATPasi, ABC.'), n('Secondario', 'Gradiente di Na⁺: SGLT, scambiatori.'), n('Potenziali', 'Riposo −70 mV; azione: Na⁺ in, K⁺ out.')] },
    ],
  },
  junctions: {
    title: 'Il complesso giunzionale epiteliale', topic: 'u6-giunzioni',
    nodes: [
      n('Giunzioni occludenti', 'Claudine, occludina, ZO-1 → actina. Barriera e recinto.'),
      n('Giunzioni aderenti', 'E-caderine + catenine → actina. Cintura di adesione.'),
      n('Desmosomi', 'Desmogleine/desmocolline + placca → cheratine. Resistenza meccanica.'),
      n('Gap junction', 'Connessoni di 6 connessine: ioni e molecole < 1 kDa.'),
      n('Emidesmosomi', 'Integrina α6β4 + BP180 → laminina; plectina → cheratine.'),
    ],
  },
  pedigree: {
    title: 'Riconoscere le modalità di trasmissione', topic: 'u4-alberi',
    lanes: [
      { title: 'Autosomiche', color: '#35B8AA', nodes: [n('Dominante', 'Ogni generazione, M→M possibile, 50%.'), n('Recessiva', 'Genitori sani, 25%, consanguineità.')] },
      { title: 'Legate al sesso', color: '#E9B96B', nodes: [n('X recessiva', 'Maschi, via madri portatrici, no M→M.'), n('X dominante', 'Padre affetto → tutte le figlie.'), n('Y', 'Padre → tutti i figli maschi.')] },
      { title: 'Mitocondriale', color: '#E25C7A', nodes: [n('Solo materna', 'Madre → tutti i figli; padre → nessuno.'), n('Eteroplasmia', 'Soglia, collo di bottiglia.')] },
    ],
  },
  gpcr: {
    title: 'Ciclo di una proteina G trimerica', topic: 'u6-gpcr',
    nodes: [
      n('Riposo', 'Gα-GDP legata a Gβγ.'), n('Attivazione', 'Il GPCR con ligando funziona da GEF: GDP esce, entra GTP.'),
      n('Dissociazione', 'Gα-GTP e Gβγ regolano effettori (AC, PLC-β, canali).'), n('Secondi messaggeri', 'cAMP, IP₃, DAG, Ca²⁺: amplificazione.'),
      n('Spegnimento', 'GTPasi di Gα (RGS); PDE; GRK + arrestina.'),
    ],
  },
  rtk: {
    title: 'Vie dei recettori tirosin-chinasici', topic: 'u6-rtk',
    nodes: [n('Ligando e dimerizzazione', 'EGF, insulina (dimero preformato).'), n('Autofosforilazione', 'Fosfotirosine come siti SH2/PTB.')],
    lanes: [
      { title: 'Ras-MAPK', color: '#E25C7A', nodes: [n('Grb2-SOS', 'GEF per Ras.'), n('Raf-MEK-ERK', 'Elk-1, Myc, ciclina D: proliferazione.')] },
      { title: 'PI3K-Akt', color: '#35B8AA', nodes: [n('PIP₃', 'PTEN lo rimuove.'), n('Akt', 'BAD/FOXO inattivati, mTORC1, GLUT4.')] },
    ],
  },
  cellcycle: { title: 'Ciclo cellulare', topic: 'u7-ciclo', nodes: [] },
  cell: { title: 'Cellula eucariotica', topic: 'u1-eucarioti', nodes: [] },
  dna: { title: 'DNA', topic: 'u1-acidi-nucleici', nodes: [] },
}
