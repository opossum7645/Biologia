import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit3: Topic[] = [
  {
    id: 'u3-replicazione',
    unit: 3,
    title: 'La replicazione del DNA',
    minutes: 50,
    covers: ['3.semiconservativa', '3.origini', '3.elicasi', '3.primasi', '3.polimerasi', '3.okazaki', '3.ligasi'],
    diagram: 'replication',
    intro:
      "Prima di ogni divisione la cellula deve copiare l'intero genoma – 6 miliardi di basi nella cellula diploide umana – in poche ore e con meno di **un errore ogni 10⁹-10¹⁰ nucleotidi**. Ci riesce grazie a una macchina molecolare coordinata, il **replisoma**.",
    sections: [
      {
        id: 'semi',
        title: 'Il meccanismo semiconservativo',
        body:
          "Ogni filamento parentale fa da **stampo** per un nuovo filamento complementare: ogni molecola figlia contiene **un filamento vecchio e uno nuovo**.\n\nDimostrazione: **esperimento di Meselson e Stahl (1958)**. Batteri cresciuti in ¹⁵N (azoto pesante) vengono trasferiti in ¹⁴N; il DNA è analizzato con **centrifugazione in gradiente di densità di CsCl**. Dopo una generazione si osserva una sola banda **intermedia** (ibrida ¹⁵N/¹⁴N) — esclude il modello conservativo; dopo due generazioni una banda intermedia e una leggera — esclude il modello dispersivo.\n\nRegole generali: la sintesi avviene **sempre in direzione 5'→3'** (si aggiunge il nucleotide al 3'-OH libero), usando **desossinucleosidi trifosfati (dNTP)**; l'energia viene dall'idrolisi del pirofosfato liberato. Le DNA polimerasi **non possono iniziare una catena da zero**: hanno bisogno di un **innesco (primer)** con un 3'-OH.",
      },
      {
        id: 'origini',
        title: "Origini, complesso d'inizio e forcella",
        body:
          "**Procarioti**: E. coli ha **una sola origine (oriC)**, ricca in AT. La proteina **DnaA** (legata ad ATP) la riconosce e apre la doppia elica; **DnaC** carica l'elicasi **DnaB**. La replicazione è **bidirezionale** e termina nella regione opposta (siti Ter).\n\n**Eucarioti**: **migliaia di origini** per genoma (molte per cromosoma), necessarie perché le forcelle eucariotiche sono più lente (~50 nt/s contro ~1000 nt/s nei batteri) e i genomi sono enormi. L'inizio è in due tempi, così ogni origine \"spara\" **una sola volta per ciclo** (licensing):\n\n1. **Licensing in G1** (bassa attività CDK): il complesso **ORC** (*Origin Recognition Complex*) lega l'origine e, con **Cdc6** e **Cdt1**, carica l'elicasi **MCM2-7** come doppio esamero inattivo → **complesso di pre-replicazione (pre-RC)**.\n2. **Attivazione in fase S**: le chinasi **S-CDK** e **DDK** (Cdc7-Dbf4) fosforilano i componenti e attivano l'elicasi (complesso **CMG**: Cdc45-MCM-GINS). Dopo l'attivazione, l'alta attività CDK impedisce un nuovo licensing (Cdt1 inibita da **geminina** e degradata, Cdc6 esportata/degradata) fino alla mitosi successiva.\n\nIn ogni origine si aprono **due forcelle replicative** che procedono in direzioni opposte formando una **bolla di replicazione**.",
        keyPoint: 'Licensing in G1 (ORC, Cdc6, Cdt1, MCM) e attivazione in S (CDK, DDK): ogni origine si attiva una sola volta per ciclo.',
      },
      {
        id: 'elicasi',
        title: 'Srotolamento: elicasi, SSB e topoisomerasi',
        body:
          "- **DNA elicasi**: separano i filamenti rompendo i legami idrogeno con l'energia dell'ATP (DnaB nei batteri, in direzione 5'→3' sul filamento lento; **MCM** negli eucarioti, in direzione 3'→5' sul filamento guida).\n- **Proteine SSB** (*single-strand binding*; negli eucarioti **RPA**): si legano al DNA a singolo filamento, impediscono il riappaiamento e la formazione di forcine e lo proteggono dalle nucleasi.\n- **Topoisomerasi**: l'apertura dell'elica genera **superavvolgimenti positivi** davanti alla forcella. Le topoisomerasi li rilassano:\n  - **Tipo I**: tagliano **un filamento**, lo fanno ruotare/passare e lo richiudono, **senza ATP**.\n  - **Tipo II**: tagliano **entrambi i filamenti**, fanno passare un'altra doppia elica attraverso il taglio e richiudono, **consumando ATP**; separano anche i cromosomi figli intrecciati (**decatenazione**). La **DNA girasi** batterica (tipo II) introduce superavvolgimenti negativi.\n\nInteresse medico: i **chinoloni** (ciprofloxacina) inibiscono la girasi batterica; **camptotecina/irinotecan** (topo I) ed **etoposide/doxorubicina** (topo II) sono antitumorali.",
      },
      {
        id: 'primasi',
        title: 'Primasi e innesco',
        body:
          "La **primasi** è una **RNA polimerasi** DNA-dipendente che sintetizza brevi **primer di RNA** (~10 nt) complementari allo stampo, fornendo il 3'-OH da cui le DNA polimerasi possono partire.\n\n- Batteri: **DnaG**, associata all'elicasi DnaB (**primosoma**).\n- Eucarioti: la primasi forma un complesso con la **DNA polimerasi α** (Pol α-primasi), che sintetizza ~10 nt di RNA e poi li estende con ~20 nt di DNA.\n\nSul filamento continuo basta (idealmente) un primer per origine; sul filamento discontinuo serve un primer per **ogni frammento di Okazaki**.",
      },
      {
        id: 'polimerasi',
        title: 'Le DNA polimerasi e la correzione degli errori',
        body:
          "**Procarioti (E. coli)**:\n- **Pol III**: la principale replicasi, molto processiva grazie alla **pinza scorrevole β** (*sliding clamp*) caricata dal *clamp loader*; ha attività **esonucleasica 3'→5'** di correzione.\n- **Pol I**: rimuove i primer di RNA con l'**esonucleasi 5'→3'** e li sostituisce con DNA; ha anche esonucleasi 3'→5'.\n- Pol II, IV, V: riparazione e sintesi translesione.\n\n**Eucarioti**:\n- **Pol α-primasi**: innesco.\n- **Pol ε**: sintetizza il filamento **continuo** (leading).\n- **Pol δ**: sintetizza il filamento **discontinuo** (lagging) e completa i frammenti.\n- La pinza scorrevole è **PCNA** (*Proliferating Cell Nuclear Antigen*), anello trimerico caricato da **RFC**; aumenta enormemente la processività.\n- **Pol γ**: replica il DNA **mitocondriale**.\n\n**Fedeltà** (tre livelli):\n1. **Selezione della base** nel sito attivo (geometria della coppia corretta): ~1 errore su 10⁴-10⁵.\n2. **Correzione di bozze (proofreading)**: l'**esonucleasi 3'→5'** rimuove un nucleotide appena inserito male (il 3' non appaiato non viene esteso bene): migliora di ~100 volte.\n3. **Riparazione dei mismatch (MMR)** dopo la replicazione (proteine MutS/MutL; negli eucarioti MSH/MLH): migliora di altre ~100-1000 volte. Difetti di MMR causano la **sindrome di Lynch** (cancro colorettale ereditario non poliposico).",
        table: {
          caption: 'DNA polimerasi a confronto',
          head: ['Funzione', 'E. coli', 'Eucarioti'],
          rows: [
            ['Innesco', 'DnaG (primasi)', 'Pol α-primasi'],
            ['Filamento continuo', 'Pol III', 'Pol ε'],
            ['Filamento discontinuo', 'Pol III', 'Pol δ'],
            ['Rimozione primer', 'Pol I (eso 5\'→3\')', 'RNasi H, FEN1 (+ Pol δ)'],
            ['Pinza scorrevole', 'β clamp', 'PCNA'],
            ['DNA mitocondriale', '—', 'Pol γ'],
          ],
        },
      },
      {
        id: 'okazaki',
        title: 'Filamento continuo, discontinuo e frammenti di Okazaki',
        body:
          "Poiché i due filamenti sono **antiparalleli** e la sintesi procede solo **5'→3'**:\n\n- il **filamento guida (leading)** viene sintetizzato **in modo continuo**, nella stessa direzione di avanzamento della forcella;\n- il **filamento lento (lagging)** viene sintetizzato **in modo discontinuo**, in direzione opposta all'avanzamento, come serie di brevi segmenti: i **frammenti di Okazaki** (1000-2000 nt nei batteri, **100-200 nt negli eucarioti**, all'incirca la lunghezza di un nucleosoma).\n\nNel **modello del trombone** il filamento lento forma un'ansa, così che le due polimerasi, legate tra loro nel replisoma, avanzino insieme con la forcella.",
      },
      {
        id: 'ligasi',
        title: "Rimozione dell'RNA e DNA ligasi",
        body:
          "I primer di RNA devono essere sostituiti con DNA:\n\n- **Batteri**: la **Pol I** rimuove l'RNA con l'esonucleasi 5'→3' e riempie il vuoto (nick translation).\n- **Eucarioti**: la **Pol δ**, procedendo, sposta il primer formando un lembo (*flap*) che viene tagliato dall'endonucleasi **FEN1**; la **RNasi H** degrada l'RNA appaiato al DNA.\n\nRimane una **interruzione (nick)** nello scheletro fosfodiestereo, sigillata dalla **DNA ligasi** (ligasi I negli eucarioti), che forma un legame fosfodiestereo tra il 3'-OH e il 5'-fosfato usando energia da **ATP** (eucarioti e T4) o **NAD⁺** (batteri).",
      },
    ],
    steps: {
      title: 'La forcella replicativa in ordine',
      items: ['ORC/MCM (o DnaA) definiscono l\'origine', 'L\'elicasi apre la doppia elica', 'SSB/RPA stabilizzano il DNA a singolo filamento', 'La topoisomerasi rilassa i superavvolgimenti davanti alla forcella', 'La primasi sintetizza i primer di RNA', 'Pol ε (continuo) e Pol δ (discontinuo) allungano, con PCNA', 'Le polimerasi correggono gli errori (esonucleasi 3\'→5\')', 'RNasi H e FEN1 rimuovono i primer; Pol δ riempie', 'La DNA ligasi sigilla i nick', 'MMR corregge gli appaiamenti errati residui'],
    },
    examples: [
      "Analogia: la forcella è come una cerniera lampo che si apre; da un lato si cuce in continuo seguendo il carrello, dall'altro si cuce a tratti tornando indietro ogni volta.",
      'La pinza PCNA è come l\'anello di un portachiavi infilato sul DNA: tiene la polimerasi agganciata e le impedisce di staccarsi.',
      'L\'aciclovir viene incorporato dalla DNA polimerasi dell\'herpesvirus e, privo di 3\'-OH, termina la catena.',
    ],
    deepDive:
      "La replicazione eucariotica è coordinata con la cromatina: davanti alla forcella i nucleosomi vengono smontati e dietro rimontati con istoni vecchi (che portano le marche epigenetiche) e nuovi, con l'aiuto di chaperoni come **CAF-1** (legato a PCNA). Le regioni di eterocromatina replicano tardi. Lo **stress replicativo** (forcelle bloccate) attiva la chinasi **ATR** e il checkpoint di fase S: è una delle cause principali di instabilità genomica nei tumori.",
    links: ['u3-telomeri', 'u1-acidi-nucleici', 'u4-mutazioni', 'u7-ciclo', 'u2-cromatina'],
    mistakes: [
      'Dire che la DNA polimerasi può iniziare una catena de novo: serve un primer.',
      'Dire che la sintesi avviene in direzione 3\'→5\'.',
      'Confondere esonucleasi 3\'→5\' (proofreading) e 5\'→3\' (rimozione primer, Pol I).',
      'Attribuire il filamento continuo a Pol δ e il discontinuo a Pol ε: è il contrario.',
      'Dire che le topoisomerasi di tipo I consumano ATP.',
    ],
    summary: [
      'Replicazione semiconservativa (Meselson-Stahl), sintesi 5\'→3\', serve un primer.',
      'Eucarioti: molte origini, licensing in G1 (ORC, Cdc6, Cdt1, MCM), attivazione in S (CDK, DDK).',
      'Elicasi, SSB/RPA, topoisomerasi I e II.',
      'Primasi (Pol α-primasi); Pol ε continuo, Pol δ discontinuo; PCNA.',
      'Frammenti di Okazaki; rimozione primer (RNasi H, FEN1, Pol I) e DNA ligasi.',
      'Fedeltà: selezione, proofreading 3\'→5\', mismatch repair.',
    ],
    flashcards: fc([
      ['Che cosa dimostrò l\'esperimento di Meselson e Stahl?', 'Che la replicazione è semiconservativa (banda ibrida dopo una generazione, ibrida + leggera dopo due).'],
      ['Perché esiste un filamento discontinuo?', 'Perché i filamenti sono antiparalleli e le polimerasi sintetizzano solo 5\'→3\'.'],
      ['Che cos\'è il licensing delle origini?', 'Caricamento in G1 dell\'elicasi MCM sulle origini (ORC, Cdc6, Cdt1); garantisce una sola replicazione per ciclo.'],
      ['Differenza tra topoisomerasi I e II?', 'I: taglia un filamento, senza ATP. II: taglia entrambi, usa ATP, decatena.'],
      ['Funzione di PCNA?', 'Pinza scorrevole trimerica che aumenta la processività delle DNA polimerasi eucariotiche.'],
      ['Quali polimerasi sintetizzano leading e lagging negli eucarioti?', 'Pol ε il leading (continuo), Pol δ il lagging (discontinuo).'],
      ['Come si rimuovono i primer negli eucarioti?', 'RNasi H e FEN1 (flap endonucleasi), con riempimento da Pol δ; poi ligasi I.'],
      ['Che cos\'è il proofreading?', 'Attività esonucleasica 3\'→5\' della polimerasi che rimuove il nucleotide appena inserito se errato.'],
      ['Lunghezza dei frammenti di Okazaki negli eucarioti?', '100-200 nucleotidi.'],
    ]),
    quiz: [
      sq('In un esperimento tipo Meselson-Stahl, dopo DUE generazioni in ¹⁴N si osservano:', ['Solo DNA pesante', 'Solo DNA ibrido', 'Metà ibrido e metà leggero', 'Solo DNA leggero'], 2, 'Le due molecole ibride generano ciascuna una ibrida e una leggera.', 'ragionamento'),
      sq('Una DNA polimerasi priva di attività esonucleasica 3\'→5\' avrà:', ['Velocità nulla', 'Fedeltà ridotta', 'Incapacità di rimuovere i primer', 'Impossibilità di sintetizzare il filamento continuo'], 1, 'Manca la correzione di bozze: aumentano gli errori.', 'ragionamento'),
      mq('Quali enzimi/proteine agiscono sul filamento discontinuo più volte per forcella?', ['Primasi', 'DNA ligasi', 'ORC', 'FEN1'], [0, 1, 3], 'ORC agisce sull\'origine, una volta.'),
      sq('Perché un\'origine eucariotica non viene riattivata in G2?', ['Perché ORC è degradato in G2', 'Perché l\'alta attività CDK e la geminina impediscono il caricamento di MCM', 'Perché le elicasi sono assenti', 'Perché il DNA è metilato'], 1, 'Il licensing può avvenire solo a bassa attività CDK (G1).', 'meccanismo'),
      sq('I chinoloni sono antibiotici che inibiscono:', ['La DNA girasi batterica', 'La primasi', 'La telomerasi', 'La Pol α'], 0, 'Bloccano la topoisomerasi II batterica (girasi) e la topo IV.', 'definizione'),
      oq('Perché la cellula usa primer di RNA e poi li sostituisce, invece di iniziare direttamente con DNA?', 'Perché le DNA polimerasi ad alta fedeltà richiedono un 3\'-OH appaiato e verificano la correttezza della coppia precedente (proofreading): non possono iniziare de novo. Le primasi possono iniziare de novo ma sono poco accurate; usando RNA, il tratto "a bassa fedeltà" è marcato come provvisorio e viene poi rimosso e sostituito con DNA sintetizzato con proofreading.', 'Il primer RNA è un innesco "etichettato come temporaneo".'),
    ],
    oral: [
      oral('Descrivi la forcella replicativa eucariotica.', "La replicazione inizia da molte origini che in G1 vengono autorizzate: ORC, Cdc6 e Cdt1 caricano l'elicasi MCM2-7; in fase S le chinasi CDK e DDK attivano l'elicasi CMG. L'elicasi apre il DNA, RPA stabilizza il singolo filamento e le topoisomerasi rilassano i superavvolgimenti positivi. La Pol α-primasi sintetizza primer di RNA-DNA. Poiché i filamenti sono antiparalleli e la sintesi procede 5'→3', il filamento guida è sintetizzato in continuo da Pol ε, mentre il filamento lento in modo discontinuo da Pol δ come frammenti di Okazaki di 100-200 nt; entrambe sono rese processive dalla pinza PCNA caricata da RFC. Le polimerasi correggono gli errori con l'esonucleasi 3'→5'. I primer vengono rimossi da RNasi H e FEN1, i vuoti riempiti da Pol δ e i nick sigillati dalla DNA ligasi I. Infine il mismatch repair corregge gli errori residui.", ['Licensing e attivazione', 'Elicasi, RPA, topoisomerasi', 'Primasi', 'Pol ε e Pol δ, PCNA', 'Okazaki, rimozione primer, ligasi', 'Proofreading'], ['Modello del trombone', 'Geminina', 'MMR e sindrome di Lynch'], ['Dire che la ligasi rimuove i primer']),
    ],
  },
  {
    id: 'u3-telomeri',
    unit: 3,
    title: 'Telomeri, telomerasi e senescenza replicativa',
    minutes: 20,
    covers: ['3.telomerasi'],
    intro:
      "I cromosomi lineari hanno un problema: le DNA polimerasi non riescono a copiare completamente le estremità. Senza una soluzione, i cromosomi si accorcerebbero a ogni divisione. La **telomerasi** è la soluzione; la sua assenza nelle cellule somatiche è un \"orologio\" che limita il numero di divisioni.",
    sections: [
      {
        id: 'problema',
        title: 'Il problema della replicazione delle estremità',
        body:
          "Sul filamento discontinuo, quando l'ultimo primer di RNA all'estremità del cromosoma viene rimosso, **non c'è un 3'-OH a monte** da cui una polimerasi possa riempire il vuoto. Inoltre l'elaborazione nucleolitica delle estremità genera l'overhang 3'. Risultato: a ogni ciclo i telomeri si accorciano di **50-200 bp**.",
      },
      {
        id: 'telomerasi',
        title: 'La telomerasi',
        body:
          "La telomerasi è una **ribonucleoproteina** con attività di **trascrittasi inversa**:\n\n- componente proteica catalitica **TERT** (*Telomerase Reverse Transcriptase*);\n- componente a RNA **TERC** (TR), che contiene una sequenza **stampo** complementare alla ripetizione telomerica (3'-CAAUCCCAAUC-5' nell'uomo).\n\nMeccanismo: la telomerasi si appaia con il suo RNA all'overhang 3' del telomero, **allunga il filamento 3' aggiungendo ripetizioni TTAGGG** usando il proprio RNA come stampo, poi trasloca e ripete. Il filamento complementare viene poi completato dal normale macchinario (Pol α-primasi e Pol δ).\n\n**Dove è attiva**: cellule della **linea germinale**, **cellule staminali**, alcune cellule del sistema immunitario attivate, e circa l'**85-90% dei tumori**. Nella maggior parte delle cellule somatiche differenziate è assente o molto bassa.",
        keyPoint: 'Telomerasi = TERT (trascrittasi inversa) + TERC (RNA stampo) → aggiunge TTAGGG al 3\'.',
      },
      {
        id: 'senescenza',
        title: 'Telomeri e senescenza replicativa',
        body:
          "Le cellule somatiche umane in coltura si dividono un numero limitato di volte (**limite di Hayflick**, ~40-60 divisioni). Quando i telomeri diventano criticamente corti, la shelterina non riesce più a proteggerli: le estremità vengono riconosciute come **rotture del DNA**, si attivano **ATM/ATR → p53 → p21**, e la cellula entra in **senescenza replicativa** (arresto permanente in G1, con cambiamenti morfologici e un fenotipo secretorio, SASP) o in apoptosi.\n\nSignificato: la senescenza è una **barriera antitumorale** (limita la proliferazione illimitata). Le cellule che superano questo blocco (es. con p53 inattivo) vanno incontro a **crisi** (fusioni cromosomiche, catastrofe genomica); le rare cellule che riattivano la telomerasi (o il meccanismo ALT, *Alternative Lengthening of Telomeres*, basato su ricombinazione) diventano **immortali**, una caratteristica dei tumori.",
      },
    ],
    steps: {
      title: 'Ciclo catalitico della telomerasi',
      items: ['L\'RNA stampo si appaia all\'overhang 3\'', 'TERT aggiunge nucleotidi copiando lo stampo (TTAGGG)', 'L\'enzima trasloca verso la nuova estremità', 'Ripete l\'allungamento più volte', 'Pol α-primasi e Pol δ sintetizzano il filamento complementare'],
    },
    examples: [
      'Analogia: i telomeri sono come i biglietti di un carnet; ogni divisione ne consuma uno. La telomerasi è la biglietteria che li ricarica, aperta solo per staminali, gameti e (purtroppo) cellule tumorali.',
      'La pecora Dolly, clonata da una cellula adulta, aveva telomeri più corti del normale.',
    ],
    deepDive:
      'Le cellule HeLa (da tumore della cervice uterina, 1951) sono immortali perché esprimono telomerasi e hanno p53 e Rb inattivati dalle proteine E6 ed E7 del papillomavirus HPV-18. Gli inibitori della telomerasi (es. imetelstat) sono studiati come antitumorali.',
    links: ['u2-cromosomi', 'u3-replicazione', 'u7-restrizione', 'u1-virus'],
    mistakes: [
      'Dire che la telomerasi usa DNA come stampo: usa il proprio RNA (è una trascrittasi inversa).',
      'Pensare che la telomerasi allunghi il filamento 5\': allunga il filamento 3\'.',
      'Credere che tutte le cellule somatiche esprimano telomerasi.',
    ],
    summary: [
      'Problema delle estremità: accorciamento a ogni replicazione.',
      'Telomerasi: TERT + RNA stampo TERC, aggiunge TTAGGG al 3\'.',
      'Attiva in germinali, staminali, ~85-90% dei tumori.',
      'Telomeri corti → risposta al danno → p53 → senescenza (limite di Hayflick).',
    ],
    flashcards: fc([
      ['Componenti della telomerasi?', 'TERT (trascrittasi inversa) e TERC (RNA con sequenza stampo).'],
      ['Perché i telomeri si accorciano?', 'Perché, rimosso l\'ultimo primer del filamento lento, non c\'è un 3\'-OH per riempire il vuoto (problema della replicazione delle estremità).'],
      ['Che cos\'è il limite di Hayflick?', 'Numero limitato di divisioni (~40-60) delle cellule somatiche umane in coltura, legato all\'accorciamento telomerico.'],
      ['Via attivata dai telomeri critici?', 'Risposta al danno: ATM/ATR → p53 → p21 → arresto (senescenza).'],
      ['Dove è attiva la telomerasi?', 'Linea germinale, cellule staminali, linfociti attivati, gran parte dei tumori.'],
    ]),
    quiz: [
      sq('La telomerasi è classificata come:', ['DNA polimerasi DNA-dipendente', 'RNA polimerasi', 'Trascrittasi inversa ribonucleoproteica', 'Esonucleasi'], 2, 'Sintetizza DNA usando un RNA come stampo.', 'definizione'),
      sq('Una cellula somatica in cui si inattiva p53 e i telomeri si accorciano criticamente tende a:', ['Andare in senescenza', 'Continuare a dividersi fino alla crisi con instabilità genomica', 'Riallungare i telomeri spontaneamente', 'Fermarsi in G2 per sempre'], 1, 'Senza p53 il blocco senescente è aggirato, fino alla crisi.', 'ragionamento'),
      mq('Quali sono vere?', ['La telomerasi allunga il filamento ricco in G al 3\'', 'La sequenza aggiunta è TTAGGG', 'La telomerasi è molto attiva nei neuroni adulti', 'La maggior parte dei tumori riattiva la telomerasi'], [0, 1, 3], 'I neuroni adulti non si dividono e non esprimono telomerasi significativa.'),
      oq('Perché la senescenza replicativa può essere considerata un meccanismo antitumorale?', 'Perché limita il numero di divisioni possibili di una cellula somatica: una cellula che accumula mutazioni oncogeniche esaurisce i telomeri prima di poter generare un tumore. Per diventare maligna deve inattivare i checkpoint (p53, Rb) e riattivare la telomerasi o ALT, eventi aggiuntivi che rendono la trasformazione più difficile.', 'Collega telomeri, p53 e immortalizzazione.'),
    ],
    oral: [
      oral('Che cos\'è la telomerasi e qual è il suo ruolo?', "La telomerasi è una ribonucleoproteina con attività di trascrittasi inversa composta dalla subunità TERT e dall'RNA TERC, che contiene la sequenza stampo. Risolve il problema della replicazione delle estremità dei cromosomi lineari: poiché sul filamento lento l'ultimo primer non può essere sostituito, i telomeri si accorcerebbero a ogni ciclo. La telomerasi si appaia all'overhang 3' ricco in G e lo allunga aggiungendo ripetizioni TTAGGG, poi il filamento complementare viene completato da Pol α-primasi e Pol δ. È attiva nella linea germinale, nelle staminali e nella maggior parte dei tumori. Nelle cellule somatiche, prive di telomerasi, l'accorciamento progressivo porta a telomeri critici riconosciuti come danno al DNA, attivazione di p53 e senescenza replicativa, il limite di Hayflick, che funge da barriera antitumorale.", ['TERT e TERC', 'Problema delle estremità', 'Meccanismo di allungamento', 'Distribuzione tissutale', 'Senescenza'], ['ALT', 'Shelterina', 'Crisi'], ['Dire che la telomerasi usa DNA come stampo']),
    ],
  },
  {
    id: 'u3-geni',
    unit: 3,
    title: 'Il gene: anatomia, promotori ed elementi in cis',
    minutes: 25,
    covers: ['3.gene', '3.cistronici', '3.promotori'],
    intro:
      "Che cos'è un gene? La definizione è cambiata nel tempo: da \"fattore ereditario\" di Mendel a \"un gene–un enzima\" (Beadle e Tatum), fino a quella attuale: **una sequenza di DNA che viene trascritta in un RNA funzionale** (mRNA codificante o RNA non codificante), comprese le regioni necessarie a regolarne la trascrizione.",
    sections: [
      {
        id: 'anatomia',
        title: 'Anatomia del gene procariotico ed eucariotico',
        body:
          "**Gene procariotico**:\n- **promotore** con le sequenze **−10** (TATAAT, box di Pribnow) e **−35** (TTGACA), riconosciute dal fattore **σ** della RNA polimerasi;\n- spesso un **operatore** (sito di legame per un repressore);\n- **regione codificante continua** (niente introni);\n- **sequenza di Shine-Dalgarno** nel mRNA, a monte del codone di inizio, che si appaia con l'rRNA 16S;\n- **terminatore** (forcina ricca in GC seguita da U, oppure dipendente dalla proteina Rho).\n\n**Gene eucariotico** (trascritto da RNA pol II):\n- **promotore core** (TATA box a ~−25/−30, Inr sul sito +1, DPE) e **promotore prossimale** (CAAT box, GC box);\n- **elementi regolativi distali**: enhancer e silencer, anche a decine di kb;\n- **unità di trascrizione** con **5'UTR**, **esoni** (sequenze presenti nel mRNA maturo) e **introni** (rimossi con lo splicing), **3'UTR** e segnale di poliadenilazione **AAUAAA**;\n- i geni eucariotici sono spesso molto più lunghi della sequenza codificante (es. distrofina: 2,2 Mb, 79 esoni).",
        table: {
          caption: 'Gene procariotico vs eucariotico',
          head: ['Carattere', 'Procarioti', 'Eucarioti'],
          rows: [
            ['Organizzazione', 'Spesso policistronici (operoni)', 'Monocistronici'],
            ['Introni', 'Assenti (quasi sempre)', 'Presenti nella maggior parte'],
            ['Promotore', '−10 e −35, σ', 'TATA box, Inr, elementi prossimali'],
            ['Regolazione a distanza', 'Limitata', 'Enhancer e silencer anche lontani'],
            ['Trascrizione/traduzione', 'Accoppiate', 'Separate (nucleo/citoplasma)'],
          ],
        },
      },
      {
        id: 'cistronici',
        title: 'Geni policistronici e monocistronici',
        body:
          "Un **cistrone** è l'unità funzionale che codifica una catena polipeptidica.\n\n- **mRNA policistronico**: un unico trascritto contiene **più regioni codificanti**, ciascuna con il proprio sito di inizio della traduzione (Shine-Dalgarno + AUG). Tipico dei **procarioti** (operoni, es. operone lac: lacZ, lacY, lacA) e dei mitocondri. Permette di coregolare geni della stessa via metabolica.\n- **mRNA monocistronico**: un trascritto, **una proteina**. Tipico degli **eucarioti**, dove il ribosoma si lega al cap al 5' e scansiona fino al primo AUG. Le eccezioni (es. IRES virali) permettono inizio interno.",
      },
      {
        id: 'cis',
        title: 'Promotori ed elementi regolativi in cis',
        body:
          "Gli **elementi in cis** sono **sequenze di DNA** che regolano un gene **sulla stessa molecola** di DNA (promotori, operatori, enhancer, silencer, insulators). I **fattori in trans** sono **molecole diffusibili** (proteine o RNA) codificate altrove che agiscono legandosi agli elementi in cis (fattori di trascrizione, repressori).\n\nTest genetico: una mutazione **cis** agisce solo sull'allele sulla stessa molecola di DNA; una mutazione **trans** può essere complementata da una copia funzionale su un'altra molecola.\n\nIl **promotore** è il sito dove si assembla l'apparato di trascrizione e definisce **punto di inizio** (+1) e **direzione** della trascrizione. Per convenzione le posizioni a monte (5') sono negative e quelle a valle positive; il filamento usato come stampo è il **filamento antisenso** (stampo), mentre il **filamento senso** (codificante) ha la stessa sequenza dell'RNA (con T al posto di U).",
        keyPoint: 'Cis = sequenza di DNA sulla stessa molecola; trans = fattore diffusibile che la lega.',
      },
    ],
    examples: [
      'Analogia: il promotore è il "binario di partenza" con la sua direzione; gli enhancer sono "segnali" anche lontani che dicono al treno quando partire.',
      'Mutazioni nella TATA box o nella CAAT box del gene della β-globina riducono la trascrizione e causano β-talassemia (β+).',
    ],
    deepDive:
      'Il gene può essere "interrotto" e "sovrapposto": per splicing alternativo un gene produce più proteine; alcuni geni sono contenuti negli introni di altri; molti loci producono trascritti antisenso. Per questo si parla oggi di "unità di trascrizione" più che di gene come entità discreta.',
    links: ['u3-operone-lac', 'u3-trascrizione-euc', 'u3-maturazione-rna'],
    mistakes: [
      'Dire che il filamento stampo ha la stessa sequenza dell\'mRNA: è il filamento codificante (senso) ad averla.',
      'Confondere elementi cis (DNA) con fattori trans (proteine/RNA).',
      'Dire che gli eucarioti hanno spesso mRNA policistronici.',
    ],
    summary: [
      'Gene = sequenza trascritta in RNA funzionale + regioni regolative.',
      'Procarioti: promotore −10/−35, operoni policistronici, niente introni.',
      'Eucarioti: TATA, elementi prossimali, enhancer/silencer, esoni e introni, monocistronici.',
      'Cis = sequenze; trans = fattori diffusibili.',
    ],
    flashcards: fc([
      ['Sequenze del promotore batterico?', '−10 (TATAAT, Pribnow) e −35 (TTGACA), riconosciute dal fattore σ.'],
      ['Che cos\'è un mRNA policistronico?', 'Un mRNA che codifica più proteine, ciascuna con il proprio sito di inizio (tipico degli operoni batterici).'],
      ['Elemento in cis vs fattore in trans?', 'Cis: sequenza di DNA sulla stessa molecola del gene. Trans: molecola diffusibile (proteina/RNA) che agisce su di essa.'],
      ['Quale filamento ha la stessa sequenza dell\'mRNA?', 'Il filamento codificante (senso), con T al posto di U.'],
      ['Elementi di un gene eucariotico?', 'Promotore core e prossimale, enhancer/silencer, 5\'UTR, esoni, introni, 3\'UTR, segnale di poliadenilazione.'],
    ]),
    quiz: [
      sq('Una mutazione nella TATA box di un allele riduce l\'espressione solo di quell\'allele. È una mutazione:', ['In trans', 'In cis', 'Silente', 'Epigenetica'], 1, 'Agisce sulla sequenza della stessa molecola di DNA.', 'ragionamento'),
      sq('Gli mRNA policistronici sono tipici di:', ['Geni nucleari umani', 'Operoni batterici', 'Geni dell\'istone H1', 'Geni dei tRNA'], 1, 'Gli operoni producono un unico mRNA per più proteine.', 'definizione'),
      mq('Quali sono elementi in cis?', ['Enhancer', 'Operatore', 'Repressore Lac', 'TATA box'], [0, 1, 3], 'Il repressore è una proteina: fattore in trans.'),
      oq('Perché un enhancer può agire a decine di kb e indipendentemente dall\'orientamento?', 'Perché agisce legando attivatori che, tramite ripiegamento del DNA in anse (favorite da coesina/Mediatore), entrano in contatto fisico con l\'apparato di trascrizione al promotore: conta la vicinanza tridimensionale, non la distanza lineare né l\'orientamento della sequenza.', 'Pensa al DNA come a un filo che si ripiega.'),
    ],
    oral: [
      oral('Confronta l\'anatomia di un gene procariotico ed eucariotico.', "Il gene procariotico ha un promotore con le sequenze −10 e −35 riconosciute dal fattore σ, spesso un operatore, una regione codificante continua e un terminatore; frequentemente più geni sono organizzati in operoni trascritti in un mRNA policistronico, con sequenze di Shine-Dalgarno per ogni cistrone. Il gene eucariotico trascritto dalla RNA pol II ha un promotore core con TATA box e Inr, elementi prossimali come CAAT e GC box, ed elementi distali come enhancer e silencer. L'unità di trascrizione comprende 5'UTR, esoni alternati a introni e 3'UTR con il segnale AAUAAA; l'mRNA è monocistronico e viene maturato prima dell'esportazione. Gli elementi in cis sono sequenze sulla stessa molecola, i fattori in trans proteine diffusibili.", ['Promotori −10/−35 vs TATA', 'Policistronico vs monocistronico', 'Introni ed esoni', 'Cis vs trans'], ['Shine-Dalgarno', 'Enhancer distali', 'Terminazione'], ['Dire che i procarioti hanno introni tipicamente']),
    ],
  },
  {
    id: 'u3-operone-lac',
    unit: 3,
    title: 'Trascrizione nei procarioti e operone Lac',
    minutes: 30,
    covers: ['3.trascr-proc', '3.lac'],
    intro:
      "I batteri devono adattarsi in fretta a ciò che trovano nell'ambiente. L'**operone lac** di E. coli, descritto da **Jacob e Monod** (Nobel 1965), è il modello classico di come un gene viene acceso solo quando serve: i geni per utilizzare il lattosio sono espressi **solo se c'è lattosio e manca il glucosio**.",
    sections: [
      {
        id: 'trascrizione',
        title: 'La trascrizione nei procarioti',
        body:
          "I batteri hanno **una sola RNA polimerasi** (oloenzima = core α₂ββ'ω + **fattore σ**).\n\n- **Inizio**: σ⁷⁰ riconosce le sequenze −35 e −10; la polimerasi forma un complesso chiuso, poi apre ~13 bp (**complesso aperto**) e inizia senza primer. Dopo i primi ~10 nucleotidi σ si stacca.\n- **Allungamento**: il core sintetizza RNA 5'→3' (~40 nt/s) leggendo lo stampo 3'→5'; la bolla di trascrizione si sposta.\n- **Terminazione**: **intrinseca (Rho-indipendente)**: l'RNA forma una **forcina** ricca in GC seguita da una serie di U, che destabilizza l'ibrido RNA-DNA; oppure **Rho-dipendente**: la elicasi Rho si lega all'RNA e raggiunge la polimerasi staccandola.\n\nNei batteri **trascrizione e traduzione sono accoppiate**: i ribosomi iniziano a tradurre l'mRNA mentre è ancora in sintesi.\n\nDiversi fattori σ alternativi (es. σ³² dello shock termico) permettono di riprogrammare l'espressione di gruppi di geni.",
      },
      {
        id: 'lac',
        title: "Struttura dell'operone lac",
        body:
          "Un **operone** è un gruppo di geni adiacenti trascritti da un unico promotore in un mRNA policistronico, con un operatore comune.\n\n- **lacI**: gene del **repressore**, con un proprio promotore, espresso costitutivamente (fuori dall'operone).\n- **Sito CAP** (legame di CAP-cAMP), **promotore** (P), **operatore** (O).\n- Geni strutturali: **lacZ** (**β-galattosidasi**: idrolizza il lattosio in glucosio e galattosio e lo converte in **allolattosio**, l'induttore), **lacY** (**permeasi**: trasporta il lattosio dentro la cellula), **lacA** (transacetilasi).",
      },
      {
        id: 'regolazione',
        title: 'Regolazione negativa e positiva',
        body:
          "**Controllo negativo (repressore)** – risponde al **lattosio**:\n- **Senza lattosio**: il repressore LacI (tetramero) si lega all'**operatore** e impedisce alla RNA polimerasi di trascrivere.\n- **Con lattosio**: l'**allolattosio** (induttore) si lega al repressore, ne cambia la conformazione (**allosteria**) e lo stacca dall'operatore: l'operone è **inducibile**. In laboratorio si usa l'IPTG, induttore non metabolizzabile.\n\n**Controllo positivo (CAP-cAMP)** – risponde al **glucosio**:\n- Il promotore lac è debole: serve un attivatore. Quando il **glucosio è basso**, aumenta l'**cAMP**, che si lega alla proteina **CAP** (o CRP); **CAP-cAMP** si lega al sito CAP a monte del promotore, piega il DNA e recluta la RNA polimerasi → **trascrizione forte**.\n- Quando il glucosio è alto, il cAMP è basso, CAP non lega e la trascrizione è minima anche se c'è lattosio (**repressione da catabolita**): il batterio preferisce il glucosio (crescita **diauxica**).",
        table: {
          caption: "Stato dell'operone lac",
          head: ['Glucosio', 'Lattosio', 'Repressore', 'CAP-cAMP', 'Trascrizione'],
          rows: [
            ['Presente', 'Assente', 'Legato', 'Non legato', 'Spenta'],
            ['Presente', 'Presente', 'Staccato', 'Non legato', 'Bassa'],
            ['Assente', 'Assente', 'Legato', 'Legato', 'Spenta'],
            ['Assente', 'Presente', 'Staccato', 'Legato', 'ALTA'],
          ],
        },
        keyPoint: "Massima trascrizione solo con lattosio presente (repressore staccato) E glucosio assente (CAP-cAMP legato).",
      },
      {
        id: 'mutanti',
        title: 'Mutanti e analisi cis/trans',
        body:
          "- **lacI⁻** (repressore non funzionale): espressione **costitutiva**; in un merodiploide con lacI⁺ su un plasmide (F') la regolazione è ripristinata → lacI agisce **in trans**.\n- **lacOᶜ** (operatore che non lega il repressore): espressione **costitutiva** solo dei geni **sulla stessa molecola** → l'operatore agisce **in cis**.\n- **lacIˢ** (super-repressore che non lega l'induttore): operone **non inducibile**, dominante anche in trans.\n\nQueste analisi permisero a Jacob e Monod di definire il concetto di gene regolatore e di elemento in cis.",
      },
    ],
    steps: {
      title: 'Che cosa succede quando arriva il lattosio (e manca glucosio)',
      items: ['Poco glucosio → l\'adenilato ciclasi produce cAMP', 'cAMP si lega a CAP; CAP-cAMP si lega al sito CAP', 'Il lattosio entra (poche permeasi basali) e viene convertito in allolattosio', 'L\'allolattosio lega il repressore che si stacca dall\'operatore', 'La RNA polimerasi trascrive lacZ-lacY-lacA', 'Più permeasi → più lattosio entra (feedback positivo)'],
    },
    examples: [
      'Analogia: l\'operone lac è un motore con un freno (repressore) e un acceleratore (CAP). Per andare veloce bisogna togliere il freno (lattosio) e premere l\'acceleratore (niente glucosio).',
      'Nel clonaggio molecolare la selezione blu/bianco usa lacZ: le colonie con inserto interrompono lacZ e restano bianche su X-gal.',
    ],
    deepDive:
      "L'**operone trp** è un esempio opposto: è **reprimibile**. Quando il triptofano è abbondante, si lega al repressore Trp (corepressore) che diventa attivo e blocca la trascrizione. In più l'operone trp usa l'**attenuazione**, un meccanismo che sfrutta l'accoppiamento trascrizione-traduzione: la velocità del ribosoma su una sequenza leader ricca di codoni Trp determina la formazione di una forcina terminatrice o antiterminatrice.",
    links: ['u3-geni', 'u3-trascrizione-euc', 'u6-gpcr', 'u1-procarioti'],
    mistakes: [
      'Dire che il lattosio stesso è l\'induttore: lo è l\'allolattosio (isomero).',
      'Dire che CAP-cAMP lega quando il glucosio è alto: lega quando il glucosio è BASSO.',
      'Confondere operone inducibile (lac) e reprimibile (trp).',
      'Pensare che il repressore sia codificato dentro l\'operone.',
    ],
    summary: [
      'Una RNA polimerasi batterica + σ; terminazione intrinseca o Rho-dipendente; trascrizione e traduzione accoppiate.',
      'Operone lac: lacI (repressore), CAP, P, O, lacZ-lacY-lacA.',
      'Controllo negativo: allolattosio stacca il repressore.',
      'Controllo positivo: CAP-cAMP con glucosio basso.',
      'lacOᶜ agisce in cis, lacI⁻ è recessivo e agisce in trans.',
    ],
    flashcards: fc([
      ['Che cos\'è un operone?', 'Gruppo di geni contigui trascritti da un promotore comune in un mRNA policistronico, regolati da un operatore.'],
      ['Qual è l\'induttore dell\'operone lac?', 'L\'allolattosio (o l\'analogo IPTG in laboratorio).'],
      ['Quando lega CAP-cAMP?', 'Quando il glucosio è basso e quindi il cAMP è alto.'],
      ['Funzioni di lacZ, lacY, lacA?', 'β-galattosidasi, permeasi, transacetilasi.'],
      ['Effetto di una mutazione lacOᶜ?', 'Espressione costitutiva dei geni in cis, non correggibile da un repressore normale in trans.'],
      ['Tipi di terminazione batterica?', 'Intrinseca (forcina GC + U) e Rho-dipendente.'],
    ]),
    quiz: [
      sq('In presenza di glucosio e lattosio, l\'operone lac è:', ['Spento', 'Trascritto a livello basso', 'Trascritto al massimo', 'Represso dal triptofano'], 1, 'Repressore staccato (lattosio), ma CAP non lega (glucosio alto): trascrizione bassa.', 'ragionamento'),
      sq('Un ceppo lacI⁻ / F\' lacI⁺ è:', ['Costitutivo', 'Inducibile', 'Non inducibile', 'Privo di β-galattosidasi'], 1, 'Il repressore funzionale prodotto dal plasmide agisce in trans su entrambi gli operatori.', 'ragionamento'),
      mq('Quali affermazioni sull\'operone lac sono vere?', ['È inducibile', 'Il repressore è un tetramero che lega l\'operatore', 'CAP è un repressore', 'lacY codifica la permeasi'], [0, 1, 3], 'CAP è un attivatore.'),
      sq('La terminazione intrinseca batterica dipende da:', ['La proteina Rho', 'Una forcina ricca in GC seguita da U', 'Il fattore σ', 'Il segnale AAUAAA'], 1, 'L\'ibrido U:A debole si dissocia dopo la forcina.', 'meccanismo'),
      oq('Perché per la cellula batterica è vantaggioso il doppio controllo (repressore + CAP)?', 'Perché integra due informazioni: la presenza del substrato (lattosio) e la disponibilità della fonte energetica preferita (glucosio). Si evitano così sia lo spreco di produrre enzimi inutili in assenza di lattosio, sia l\'uso di una fonte meno efficiente quando c\'è glucosio.', 'Logica AND: lattosio SÌ e glucosio NO.'),
    ],
    oral: [
      oral("Spiega la regolazione dell'operone lac.", "L'operone lac di E. coli comprende i geni lacZ, lacY e lacA, che codificano β-galattosidasi, permeasi e transacetilasi, trascritti da un unico promotore in un mRNA policistronico. A monte ci sono il sito CAP e l'operatore. Il gene lacI, esterno all'operone, produce costitutivamente un repressore tetramerico che, in assenza di lattosio, lega l'operatore e blocca la trascrizione: controllo negativo. Quando c'è lattosio, l'allolattosio lega allostericamente il repressore che si stacca: l'operone è inducibile. Esiste anche un controllo positivo: con glucosio basso aumenta il cAMP, che si lega a CAP; il complesso CAP-cAMP si lega al DNA, lo piega e recluta la RNA polimerasi. La trascrizione è quindi massima solo con lattosio presente e glucosio assente: è la repressione da catabolita. Le analisi dei mutanti lacI⁻ e lacOᶜ dimostrarono la distinzione tra fattori in trans ed elementi in cis.", ['Geni strutturali e regolatori', 'Repressore e allolattosio', 'CAP-cAMP', 'Tabella delle condizioni'], ['Mutanti cis/trans', 'Diauxia', 'IPTG'], ['Dire che il glucosio attiva CAP']),
    ],
  },
  {
    id: 'u3-trascrizione-euc',
    unit: 3,
    title: "Trascrizione eucariotica e controllo dell'espressione genica",
    minutes: 50,
    covers: ['3.controllo-livelli', '3.rna-pol', '3.gtf', '3.enhancer', '3.steroidi', '3.fasi-trascr'],
    diagram: 'transcription',
    intro:
      "Tutte le cellule di un individuo hanno lo stesso genoma, ma un neurone e un epatocita esprimono geni diversi. Il **controllo dell'espressione genica** decide quali geni sono attivi, quando e quanto. Negli eucarioti avviene a più livelli, ma il principale è la trascrizione.",
    sections: [
      {
        id: 'livelli',
        title: "I livelli di controllo dell'espressione genica",
        body:
          "1. **Trascrizionale** (il più importante): accessibilità della cromatina, fattori di trascrizione, enhancer/silencer, metilazione del DNA.\n2. **Post-trascrizionale**: capping, **splicing alternativo**, poliadenilazione alternativa, editing, **esportazione** dal nucleo, **stabilità** dell'mRNA (deadenilazione, miRNA, elementi ARE nella 3'UTR).\n3. **Traduzionale**: regolazione dell'inizio (fosforilazione di **eIF2** nello stress, proteine che legano la 5'UTR come IRP per la ferritina, miRNA, via mTOR-4E-BP).\n4. **Post-traduzionale**: ripiegamento, modificazioni (fosforilazione, ecc.), taglio proteolitico, localizzazione, **degradazione** (ubiquitina-proteasoma).\n\nOgni livello offre vantaggi diversi: il controllo trascrizionale è economico ma lento; quelli post-traduzionali sono rapidissimi ma costosi.",
      },
      {
        id: 'polimerasi',
        title: 'Le tre RNA polimerasi eucariotiche',
        body:
          "Gli eucarioti hanno tre RNA polimerasi nucleari, distinguibili anche per la sensibilità all'**α-amanitina** (tossina del fungo *Amanita phalloides*):",
        table: {
          caption: 'RNA polimerasi nucleari',
          head: ['Polimerasi', 'Localizzazione', 'Prodotti', 'α-amanitina'],
          rows: [
            ['RNA pol I', 'Nucleolo', 'rRNA 45S (precursore di 28S, 18S, 5,8S)', 'Resistente'],
            ['RNA pol II', 'Nucleoplasma', 'mRNA, gran parte di snRNA, miRNA, lncRNA', 'Molto sensibile'],
            ['RNA pol III', 'Nucleoplasma', 'tRNA, rRNA 5S, snRNA U6, 7SL', 'Moderatamente sensibile'],
          ],
        },
      },
      {
        id: 'gtf',
        title: 'Fattori di trascrizione generali e TATA box',
        body:
          "La RNA pol II **non riconosce da sola il promotore**: ha bisogno dei **fattori di trascrizione generali (GTF)** che formano il **complesso di pre-inizio (PIC)**:\n\n1. **TFIID** si lega alla **TATA box** (consenso TATAAA, a ~−25/−30) tramite la subunità **TBP** (*TATA-binding protein*), che piega il DNA di ~80°; le subunità TAF riconoscono altri elementi (Inr, DPE).\n2. **TFIIA** e **TFIIB** stabilizzano il complesso; TFIIB aiuta a definire il sito di inizio.\n3. **TFIIF** porta la **RNA pol II**.\n4. **TFIIE** e **TFIIH** completano il PIC. **TFIIH** ha attività **elicasica** (apre il DNA) e **chinasica** (CDK7): fosforila la **Ser5** del **CTD** (*C-Terminal Domain*) della RNA pol II, una coda di 52 ripetizioni dell'eptapeptide YSPTSPS.\n\nIl complesso **Mediatore** fa da ponte tra gli attivatori legati agli enhancer e il macchinario basale. Il TBP è usato da tutte e tre le polimerasi.",
      },
      {
        id: 'enhancer',
        title: 'Promotori prossimali e distali: enhancer e silencer',
        body:
          "- **Elementi prossimali** (entro ~200 bp dal sito +1): **CAAT box** (lega NF-Y), **GC box** (lega Sp1). Regolano l'efficienza basale.\n- **Enhancer**: sequenze che **aumentano** la trascrizione; possono trovarsi a monte, a valle, negli introni, anche a **decine o centinaia di kb**, e funzionano **indipendentemente dall'orientamento**. Legano **attivatori** che, grazie al **ripiegamento del DNA in anse** (looping, favorito da coesina e Mediatore), contattano il promotore.\n- **Silencer**: sequenze che **riducono** la trascrizione legando repressori.\n- **Insulator**: sequenze che limitano l'azione degli enhancer a un dominio (legano CTCF).\n\nI fattori di trascrizione specifici sono **modulari**: un **dominio di legame al DNA** (es. elica-giro-elica, dita di zinco, leucine zipper, elica-ansa-elica) e un **dominio di transattivazione** che recluta coattivatori (HAT come CBP/p300, rimodellatori SWI/SNF, Mediatore) o, nei repressori, corepressori (HDAC). L'espressione di un gene dipende dalla **combinazione** dei fattori presenti (controllo combinatorio).",
      },
      {
        id: 'steroidi',
        title: 'Fattori specifici: i recettori degli ormoni steroidei',
        body:
          "Gli ormoni steroidei (cortisolo, aldosterone, estrogeni, progesterone, testosterone) sono lipofili e **attraversano la membrana plasmatica**. I loro **recettori sono intracellulari** e sono essi stessi **fattori di trascrizione** della superfamiglia dei recettori nucleari, con tre domini: **dominio di legame al ligando**, **dominio di legame al DNA** con due **dita di zinco**, **dominio di transattivazione**.\n\n**Esempio del recettore dei glucocorticoidi (GR)**:\n1. In assenza di ormone il GR è nel **citoplasma**, legato alla chaperone **Hsp90** (che maschera il segnale di localizzazione nucleare).\n2. Il cortisolo diffonde nella cellula e si lega al GR → cambio conformazionale → **rilascio di Hsp90**.\n3. Il GR **dimerizza**, espone l'NLS ed entra nel **nucleo**.\n4. Si lega agli **elementi di risposta agli ormoni (HRE/GRE)** – sequenze palindromiche nel DNA – e recluta coattivatori (HAT) → attivazione della trascrizione dei geni bersaglio.\n\nI recettori per ormoni tiroidei, vitamina D e acido retinoico invece sono già nel nucleo, legati al DNA come eterodimeri con RXR, e funzionano da repressori in assenza di ligando.",
        keyPoint: 'Ormone steroideo → recettore citoplasmatico con Hsp90 → dimero nel nucleo → HRE → trascrizione.',
      },
      {
        id: 'fasi',
        title: 'Inizio, allungamento e terminazione',
        body:
          "**Inizio**: assemblaggio del PIC, apertura del DNA da parte di TFIIH, sintesi dei primi nucleotidi. La **fosforilazione della Ser5 del CTD** (TFIIH) permette alla polimerasi di **sfuggire al promotore** (*promoter clearance*) e recluta gli enzimi del **capping**. Molti geni hanno la polimerasi \"in pausa\" poco a valle del promotore.\n\n**Allungamento**: **P-TEFb** (CDK9) fosforila la **Ser2** del CTD e i fattori di pausa, rilasciando la polimerasi in allungamento produttivo. Il CTD fosforilato funge da **piattaforma** per i fattori di **splicing** e **poliadenilazione**: la maturazione è **co-trascrizionale**. I fattori di allungamento (es. FACT) smontano e rimontano i nucleosomi.\n\n**Terminazione** (Pol II): dopo la trascrizione del segnale **AAUAAA**, i complessi **CPSF** e **CstF** tagliano l'RNA ~10-30 nt a valle; la polimerasi continua a trascrivere, ma l'RNA che rimane attaccato viene degradato dall'esonucleasi 5'→3' **XRN2** che \"insegue\" la polimerasi e la stacca (**modello torpedo**). La Pol I termina con proteine che legano sequenze terminatrici; la Pol III riconosce una serie di T nello stampo.",
      },
    ],
    steps: {
      title: 'Dall\'enhancer all\'mRNA',
      items: ['Attivatori legano l\'enhancer', 'Reclutano HAT e rimodellatori: la cromatina si apre', 'TFIID (TBP) lega la TATA box', 'TFIIA, B, F-Pol II, E, H formano il PIC; il Mediatore collega gli attivatori', 'TFIIH apre il DNA e fosforila Ser5 del CTD', 'Capping co-trascrizionale', 'P-TEFb fosforila Ser2: allungamento produttivo e splicing', 'Taglio a valle di AAUAAA, poliadenilazione e terminazione (torpedo)'],
    },
    examples: [
      "Analogia: la RNA pol II è un'auto potente ma senza navigatore; i GTF sono il navigatore che la porta al punto di partenza, gli attivatori sugli enhancer sono chi preme l'acceleratore anche da lontano, grazie al DNA ripiegato.",
      'L\'avvelenamento da Amanita è letale perché l\'α-amanitina blocca la Pol II negli epatociti → necrosi epatica.',
      'I corticosteroidi usati come antinfiammatori agiscono attraverso il GR modificando la trascrizione di centinaia di geni.',
    ],
    deepDive:
      'Il **tamoxifene** è un modulatore selettivo del recettore degli estrogeni: nel tessuto mammario lega ER ma induce una conformazione che recluta corepressori invece che coattivatori, bloccando la proliferazione dei tumori ER+. Mostra come lo stesso recettore possa attivare o reprimere in base al ligando e ai cofattori disponibili.',
    links: ['u3-geni', 'u2-cromatina', 'u3-maturazione-rna', 'u5-nucleo', 'u6-segnalazione'],
    mistakes: [
      'Dire che la RNA pol II riconosce da sola il promotore.',
      'Confondere i prodotti delle polimerasi: Pol I = rRNA grandi; Pol III = tRNA e 5S.',
      'Pensare che gli enhancer funzionino solo a monte e vicino al gene.',
      'Dire che i recettori degli steroidi sono sulla membrana: sono intracellulari.',
    ],
    summary: [
      'Controllo a 4 livelli: trascrizionale, post-trascrizionale, traduzionale, post-traduzionale.',
      'Pol I (rRNA 45S), Pol II (mRNA), Pol III (tRNA, 5S); sensibilità all\'α-amanitina.',
      'GTF: TFIID/TBP sulla TATA, TFIIB, F, E, H (elicasi + chinasi CTD-Ser5); Mediatore.',
      'Enhancer e silencer a distanza tramite looping; fattori modulari.',
      'Recettori steroidei: intracellulari, Hsp90, dimerizzazione, HRE.',
      'CTD fosforilato coordina capping, splicing, poliadenilazione; terminazione torpedo.',
    ],
    flashcards: fc([
      ['Quali RNA produce la RNA pol III?', 'tRNA, rRNA 5S, snRNA U6, RNA 7SL (e altri piccoli RNA).'],
      ['Che cosa fa TBP?', 'Subunità di TFIID che lega la TATA box e piega il DNA, nucleando il complesso di pre-inizio.'],
      ['Doppia attività di TFIIH?', 'Elicasi (apre il DNA) e chinasi (CDK7, fosforila Ser5 del CTD).'],
      ['Che cos\'è il CTD della RNA pol II?', 'Coda C-terminale con ripetizioni YSPTSPS; la sua fosforilazione (Ser5, Ser2) coordina inizio, allungamento e maturazione dell\'RNA.'],
      ['Caratteristiche di un enhancer?', 'Aumenta la trascrizione, agisce a distanza e indipendentemente dall\'orientamento, lega attivatori; contatta il promotore tramite anse del DNA.'],
      ['Come si attiva il recettore dei glucocorticoidi?', 'Il cortisolo lo lega nel citoplasma, si libera da Hsp90, dimerizza, entra nel nucleo e lega gli HRE attivando i geni bersaglio.'],
      ['Elenca i 4 livelli di controllo dell\'espressione.', 'Trascrizionale, post-trascrizionale, traduzionale, post-traduzionale.'],
      ['Che cos\'è il modello torpedo?', 'Dopo il taglio al sito di poliadenilazione, l\'esonucleasi XRN2 degrada l\'RNA a valle e raggiunge la Pol II staccandola.'],
    ]),
    quiz: [
      sq('Trattando cellule con basse dosi di α-amanitina, quale sintesi si blocca per prima?', ['rRNA 28S', 'mRNA', 'tRNA', 'rRNA 5S'], 1, 'La Pol II è la più sensibile.', 'ragionamento'),
      sq('Il fattore generale che fosforila il CTD della Pol II all\'inizio è:', ['TFIIB', 'TFIID', 'TFIIH', 'TFIIA'], 2, 'TFIIH contiene CDK7.', 'meccanismo'),
      mq('Quali affermazioni sugli enhancer sono vere?', ['Possono trovarsi in un introne', 'Funzionano in entrambi gli orientamenti', 'Devono essere entro 50 bp dalla TATA', 'Legano proteine attivatrici'], [0, 1, 3], 'Possono essere anche a centinaia di kb.'),
      sq('Una mutazione che elimina il dominio di legame al ligando del GR, lasciando gli altri intatti, causa probabilmente:', ['Recettore sempre nel nucleo e attivo', 'Recettore incapace di rispondere al cortisolo', 'Recettore che lega l\'RNA', 'Degradazione del cortisolo'], 1, 'Senza dominio di legame al ligando l\'ormone non può attivarlo (il comportamento esatto dipende anche da Hsp90, ma la risposta all\'ormone è persa).', 'ragionamento'),
      sq('Lo splicing alternativo è un esempio di controllo:', ['Trascrizionale', 'Post-trascrizionale', 'Traduzionale', 'Post-traduzionale'], 1, 'Avviene sul pre-mRNA dopo/durante la trascrizione.', 'definizione'),
      oq('Perché il CTD della RNA pol II è definito una "piattaforma"?', 'Perché lo stato di fosforilazione delle sue ripetizioni cambia durante il ciclo di trascrizione (Ser5 all\'inizio, Ser2 nell\'allungamento) e recluta in sequenza i complessi necessari: enzimi del capping, fattori di splicing, fattori di taglio e poliadenilazione, modificatori della cromatina. Così maturazione dell\'RNA e trascrizione sono coordinate nel tempo e nello spazio.', 'Il CTD cambia "codice" durante la trascrizione.'),
    ],
    oral: [
      oral("Descrivi l'inizio della trascrizione da parte della RNA polimerasi II.", "La RNA polimerasi II trascrive i geni codificanti, ma non riconosce da sola il promotore. TFIID, tramite la subunità TBP, lega la TATA box a circa −25/−30 e piega il DNA; TFIIA e TFIIB stabilizzano il complesso e TFIIB contribuisce a definire il sito d'inizio; TFIIF porta la polimerasi; TFIIE e TFIIH completano il complesso di pre-inizio. TFIIH apre il DNA con la sua attività elicasica e fosforila la serina 5 del CTD con CDK7, permettendo il rilascio dal promotore e reclutando gli enzimi del capping. Il Mediatore collega gli attivatori legati agli enhancer, anche lontani grazie al ripiegamento del DNA, al macchinario basale; gli attivatori reclutano anche acetiltransferasi e rimodellatori che rendono accessibile la cromatina. Successivamente P-TEFb fosforila la Ser2 per l'allungamento produttivo.", ['TFIID/TBP e TATA', 'Ordine dei GTF', 'TFIIH e Ser5', 'Mediatore ed enhancer'], ['Pausa promotore-prossimale e P-TEFb', 'Cromatina e HAT'], ['Dire che la Pol II lega direttamente la TATA']),
      oral('Come agiscono i recettori degli ormoni steroidei?', "Gli ormoni steroidei sono lipofili e attraversano la membrana. I loro recettori sono intracellulari e appartengono alla superfamiglia dei recettori nucleari, con un dominio di legame al ligando, un dominio di legame al DNA a dita di zinco e un dominio di transattivazione. Il recettore dei glucocorticoidi in assenza di ormone è nel citoplasma legato a Hsp90. Il legame del cortisolo induce un cambio conformazionale, il distacco di Hsp90, la dimerizzazione e l'esposizione dell'NLS; il recettore viene importato nel nucleo, si lega agli elementi di risposta agli ormoni e recluta coattivatori con attività acetiltransferasica, attivando la trascrizione dei geni bersaglio. Sono fattori di trascrizione specifici regolati da un ligando ed esempio di regolazione dell'importazione nucleare.", ['Recettore intracellulare', 'Hsp90', 'Dimerizzazione e import nucleare', 'HRE e coattivatori'], ['Dita di zinco', 'Recettori già nucleari (tiroide)', 'Tamoxifene'], ['Confondere con i recettori di membrana']),
    ],
  },
  {
    id: 'u3-maturazione-rna',
    unit: 3,
    title: "Maturazione e stabilità degli RNA",
    minutes: 45,
    covers: ['3.capping', '3.splicing', '3.ribozimi', '3.editing', '3.stabilita', '3.rrna-trna'],
    intro:
      "Il trascritto primario eucariotico (pre-mRNA) non è pronto per la traduzione: deve essere **protetto alle estremità**, **liberato dagli introni** e talvolta **modificato**. Ogni passaggio è un'occasione di regolazione e, se sbagliato, una causa di malattia (circa il 15-30% delle mutazioni patogene altera lo splicing).",
    sections: [
      {
        id: 'cap',
        title: 'Capping e poliadenilazione',
        body:
          "**Capping** (all'estremità 5', quando l'RNA è lungo ~25-30 nt, co-trascrizionale):\n1. una **RNA trifosfatasi** rimuove il fosfato γ;\n2. la **guanililtransferasi** aggiunge un GMP con un insolito **legame 5'-5' trifosfato**;\n3. una **metiltransferasi** metila la guanina in N7 → **7-metilguanosina (m⁷G)**.\nFunzioni: protegge dalle esonucleasi 5'→3', favorisce lo splicing del primo introne e l'esportazione (complesso CBC), e soprattutto è riconosciuto da **eIF4E** per l'inizio della traduzione.\n\n**Poliadenilazione** (3'): **CPSF** riconosce il segnale **AAUAAA**, **CstF** una regione ricca in GU a valle; l'RNA viene **tagliato** e la **poli(A) polimerasi** aggiunge **~200 adenine** senza stampo. Le **PABP** legano la coda. Funzioni: stabilità, esportazione, efficienza di traduzione (PABP interagisce con eIF4G circolarizzando l'mRNA). Gli mRNA degli istoni replicazione-dipendenti non hanno coda poli(A) (hanno una forcina 3').",
      },
      {
        id: 'splicing',
        title: 'Splicing, spliceosoma e snRNA',
        body:
          "Gli **introni** sono rimossi e gli **esoni** uniti dallo **spliceosoma**, un complesso di 5 **snRNP** (U1, U2, U4, U5, U6: ciascuna = **snRNA** + proteine) e centinaia di proteine.\n\n**Sequenze dell'introne**: sito di splicing **5' (GU)**, **punto di ramificazione** con un'**A** (~20-50 nt a monte del 3'), **tratto di polipirimidine**, sito di splicing **3' (AG)** → regola **GU-AG**.\n\n**Meccanismo**:\n1. **U1** si appaia al sito 5'; **U2** al punto di ramificazione (con l'aiuto di U2AF sul tratto polipirimidinico), facendo sporgere l'A.\n2. Arriva il tri-snRNP **U4/U6·U5**; U4 si stacca, **U6 sostituisce U1** al sito 5' e si appaia con U2: si forma il **sito catalitico** (fatto di RNA!).\n3. **Prima transesterificazione**: il 2'-OH dell'**A** di ramificazione attacca il sito 5' → l'esone 1 viene liberato e l'introne forma un **cappio (lariat)**.\n4. **Seconda transesterificazione**: il 3'-OH dell'esone 1 attacca il sito 3' → gli **esoni si uniscono** e il lariat viene rilasciato e degradato. U5 mantiene allineati gli esoni.\n\nDopo lo splicing il complesso **EJC** (*exon junction complex*) viene depositato ~20-24 nt a monte di ogni giunzione: serve all'esportazione e al controllo di qualità (**NMD**, *nonsense-mediated decay*, che degrada gli mRNA con codoni di stop prematuri).",
      },
      {
        id: 'alternativo',
        title: 'Lo splicing alternativo',
        body:
          "Uno stesso pre-mRNA può essere processato in modi diversi, generando **più isoforme proteiche** da un gene: oltre il **95% dei geni umani multi-esone** è soggetto a splicing alternativo. Modalità: **salto di esone** (exon skipping), **esoni mutuamente esclusivi**, **siti 5' o 3' alternativi**, **ritenzione di introne**.\n\nRegolazione: proteine **SR** (ricche in serina-arginina) che legano **enhancer di splicing** esonici (ESE) e favoriscono l'uso di un esone; **hnRNP** che legano **silencer** e lo inibiscono. Il rapporto tra regolatori varia tra tessuti.\n\nEsempi: **calcitonina/CGRP** (tiroide vs neuroni), recettori di membrana vs forme solubili, la **Dscam** di Drosophila (decine di migliaia di isoforme). In medicina: l'**atrofia muscolare spinale** (SMN2 salta l'esone 7) è trattata con un oligonucleotide antisenso (nusinersen) che ne favorisce l'inclusione.",
      },
      {
        id: 'ribozimi',
        title: 'I ribozimi',
        body:
          "I **ribozimi** sono **RNA con attività catalitica**. Scoperti da **Thomas Cech** (introni autocatalitici di gruppo I in *Tetrahymena*) e **Sidney Altman** (RNasi P), Nobel 1989.\n\nEsempi: **introni self-splicing** di gruppo I e II (il gruppo II usa un meccanismo a lariat simile allo spliceosoma, suggerendone l'origine evolutiva); **RNasi P** (taglia il 5' dei pre-tRNA); il **ribosoma** (l'rRNA della subunità maggiore catalizza il legame peptidico); il nucleo catalitico dello **spliceosoma** (snRNA U2-U6); ribozimi a testa di martello (hammerhead) di viroidi.\n\nSono un argomento a favore dell'ipotesi del **mondo a RNA**.",
      },
      {
        id: 'editing',
        title: "Editing dell'RNA",
        body:
          "Modifica della **sequenza** dell'RNA dopo la trascrizione, per cui l'mRNA non corrisponde esattamente al gene.\n\n- **Deaminazione C→U** (enzima **APOBEC-1**): esempio classico l'**apolipoproteina B**. Nel **fegato** l'mRNA non editato produce **ApoB-100** (4536 aa, nelle VLDL/LDL); nell'**intestino** una C viene convertita in U, creando un codone di stop (CAA → **UAA**) e producendo la proteina tronca **ApoB-48** (nei chilomicroni).\n- **Deaminazione A→I** (inosina, letta come G) da parte degli enzimi **ADAR**: es. subunità GluA2 del recettore AMPA del glutammato (Q/R site), che controlla la permeabilità al Ca²⁺.\n\nNei mitocondri dei tripanosomi l'editing inserisce o elimina uracili guidati da RNA guida (gRNA).",
      },
      {
        id: 'stabilita',
        title: "Stabilità del messaggero, miRNA e RNA interference",
        body:
          "L'emivita degli mRNA varia da minuti (citochine, fattori di trascrizione come c-Fos) a giorni (globina). Vie di degradazione:\n\n- **Deadenilazione** (complessi CCR4-NOT, PAN2-PAN3): accorciamento della coda poli(A), di solito il passaggio limitante.\n- **Decapping** (enzima **DCP2**) seguito da degradazione **5'→3'** dall'esonucleasi **XRN1** (in *P-bodies*), oppure degradazione **3'→5'** dall'**esosoma**.\n- Gli **elementi ARE** (ricchi in AU) nella 3'UTR accelerano la deadenilazione degli mRNA instabili.\n- Controlli di qualità: **NMD**, *non-stop decay*, *no-go decay*.\n\n**miRNA**: geni trascritti da Pol II in **pri-miRNA** con forcina → tagliati nel nucleo da **Drosha** (con DGCR8) in **pre-miRNA** (~70 nt) → esportati da **esportina-5** → tagliati nel citoplasma da **Dicer** in un duplex di ~22 nt → un filamento è caricato su una proteina **Argonauta** formando il complesso **RISC**. Il miRNA si appaia **parzialmente** (regione \"seed\", nt 2-8) con la **3'UTR** dei bersagli → **repressione della traduzione** e **deadenilazione/degradazione**. Un miRNA regola centinaia di mRNA.\n\n**siRNA / RNA interference** (Fire e Mello, Nobel 2006): RNA a doppio filamento lunghi (virali, trasposoni o sperimentali) sono tagliati da Dicer in siRNA che, caricati su Argonauta 2, si appaiano **perfettamente** al bersaglio e ne provocano il **taglio** endonucleolitico (*slicer*). Usati in laboratorio e in terapia (patisiran per l'amiloidosi da transtiretina).",
        table: {
          caption: 'miRNA vs siRNA',
          head: ['', 'miRNA', 'siRNA'],
          rows: [
            ['Origine', 'Geni endogeni (forcina)', 'dsRNA lunghi (virus, trasposoni, sintetici)'],
            ['Appaiamento', 'Parziale (seed)', 'Perfetto'],
            ['Effetto principale', 'Blocco traduzione + deadenilazione', 'Taglio dell\'mRNA'],
            ['Bersagli', 'Centinaia', 'Uno specifico'],
          ],
        },
      },
      {
        id: 'rrna-trna',
        title: 'Maturazione di rRNA e tRNA',
        body:
          "**rRNA**: nel **nucleolo** la Pol I trascrive un precursore **45S** che contiene **18S, 5,8S e 28S**, separati da spaziatori. Il precursore viene **modificato** (2'-O-metilazione del ribosio e pseudouridinazione, guidate dagli **snoRNA** box C/D e box H/ACA) e **tagliato** da endo- ed esonucleasi. L'rRNA **5S**, trascritto da Pol III fuori dal nucleolo, viene importato. Le proteine ribosomiali, sintetizzate nel citoplasma, entrano nel nucleo e si assemblano con gli rRNA; le subunità **40S e 60S** vengono esportate separatamente. Una sola copia di 18S, 5,8S e 28S per trascritto garantisce **quantità equimolari**.\n\n**tRNA** (Pol III): il pre-tRNA subisce **rimozione della sequenza leader 5'** dalla **RNasi P** (ribozima), taglio della coda 3' e **aggiunta della sequenza CCA** al 3' (dove si legherà l'amminoacido) da parte della **tRNA nucleotidiltransferasi** (senza stampo), **rimozione di un piccolo introne** nell'ansa dell'anticodone (in alcuni tRNA, con un meccanismo enzimatico diverso dallo spliceosoma) e numerose **modificazioni delle basi** (pseudouridina, diidrouridina, inosina nell'anticodone, ribotimidina).",
      },
    ],
    steps: {
      title: 'Splicing passo per passo',
      items: ['U1 riconosce il sito 5\' (GU)', 'U2 si appaia al punto di ramificazione (A)', 'Arriva U4/U6·U5', 'U4 e U1 escono: U6 + U2 formano il sito catalitico', '1ª transesterificazione: A attacca il 5\' → lariat', '2ª transesterificazione: esone 1 attacca il 3\' (AG) → esoni uniti', 'Rilascio del lariat; deposizione dell\'EJC'],
    },
    examples: [
      "Analogia: lo splicing è come il montaggio di un film: si tagliano le scene inutili (introni) e si uniscono quelle buone (esoni). Lo splicing alternativo crea \"versioni diverse\" dello stesso film.",
      'Nelle β-talassemie alcune mutazioni creano un nuovo sito di splicing in un introne della β-globina, producendo mRNA anomali.',
      'Un miRNA è come un correttore che silenzia molti documenti contenenti una parola chiave; un siRNA è un trituratore per un documento specifico.',
    ],
    deepDive:
      'Le malattie dello splicing possono colpire sia elementi in cis (mutazioni dei siti GU/AG, creazione di siti criptici) sia fattori in trans (mutazioni di SF3B1 in mielodisplasie). La **distrofia miotonica** è causata da un\'espansione CTG nella 3\'UTR del gene DMPK: l\'RNA mutato sequestra la proteina MBNL1, alterando lo splicing di molti altri geni (patogenesi "da RNA tossico").',
    links: ['u3-trascrizione-euc', 'u3-traduzione', 'u5-nucleo', 'u1-acidi-nucleici', 'u4-mutazioni'],
    mistakes: [
      'Dire che il cap è legato con legame 3\'-5\': è un legame 5\'-5\' trifosfato.',
      'Pensare che la coda poli(A) sia codificata nel DNA: è aggiunta senza stampo.',
      'Confondere lariat (introne) con esoni.',
      'Confondere miRNA (appaiamento parziale) e siRNA (appaiamento perfetto, taglio).',
      'Dire che la RNasi P è una proteina: è un ribozima.',
    ],
    summary: [
      'Cap m⁷G (legame 5\'-5\') e coda poli(A) (~200 A, dopo AAUAAA): stabilità, export, traduzione.',
      'Splicing: GU-AG, punto di ramificazione A, snRNP U1, U2, U4, U5, U6, lariat; EJC e NMD.',
      'Splicing alternativo: molte isoforme per gene (SR e hnRNP).',
      'Ribozimi: introni gruppo I/II, RNasi P, ribosoma, spliceosoma.',
      'Editing: C→U in ApoB (APOBEC-1), A→I (ADAR).',
      'Degradazione: deadenilazione, decapping, XRN1, esosoma; miRNA (RISC, seed) e siRNA.',
      'rRNA 45S → 18S, 5,8S, 28S (snoRNA); tRNA: RNasi P, CCA, modificazioni.',
    ],
    flashcards: fc([
      ['Che cos\'è il cap al 5\'?', '7-metilguanosina legata con un ponte trifosfato 5\'-5\'; protegge l\'mRNA ed è riconosciuta da eIF4E.'],
      ['Segnale di poliadenilazione?', 'AAUAAA, riconosciuto da CPSF; il taglio avviene ~10-30 nt a valle.'],
      ['Regola dei siti di splicing?', 'GU al 5\' dell\'introne, AG al 3\', con un\'adenina di ramificazione a monte.'],
      ['Quali snRNP formano il centro catalitico dello spliceosoma?', 'U2 e U6 (gli snRNA).'],
      ['Esempio di editing C→U?', 'ApoB: nell\'intestino un CAA diventa UAA (stop) → ApoB-48; nel fegato ApoB-100.'],
      ['Biogenesi dei miRNA?', 'pri-miRNA (Pol II) → Drosha/DGCR8 → pre-miRNA → esportina-5 → Dicer → duplex → Argonauta (RISC).'],
      ['Che cos\'è l\'NMD?', 'Nonsense-mediated decay: degradazione degli mRNA con codoni di stop prematuri, rilevati grazie agli EJC a valle.'],
      ['Perché i geni rRNA producono un unico precursore 45S?', 'Per garantire quantità equimolari di 18S, 5,8S e 28S.'],
      ['Come viene aggiunto il CCA ai tRNA?', 'Dalla tRNA nucleotidiltransferasi, senza stampo, all\'estremità 3\'.'],
      ['Chi scoprì i ribozimi?', 'Thomas Cech (introni di gruppo I) e Sidney Altman (RNasi P).'],
    ]),
    quiz: [
      sq('Una mutazione che cambia il GU al 5\' dell\'introne 2 in AU probabilmente causa:', ['Nessun effetto', 'Salto dell\'esone o ritenzione dell\'introne', 'Aumento della poliadenilazione', 'Perdita del cap'], 1, 'Il sito 5\' non è più riconosciuto da U1: lo spliceosoma usa siti alternativi o salta l\'esone.', 'ragionamento'),
      sq('L\'ApoB-48 è prodotta nell\'intestino grazie a:', ['Splicing alternativo', 'Editing C→U che crea un codone di stop', 'Poliadenilazione alternativa', 'Proteolisi dell\'ApoB-100'], 1, 'APOBEC-1 converte una C in U: CAA → UAA.', 'meccanismo'),
      mq('Quali sono ribozimi?', ['RNasi P', 'Il centro peptidil-transferasico del ribosoma', 'Dicer', 'Introni di gruppo I'], [0, 1, 3], 'Dicer è una ribonucleasi proteica.'),
      sq('La differenza principale tra miRNA e siRNA nel meccanismo è:', ['I miRNA sono più lunghi', 'I siRNA si appaiano perfettamente e tagliano il bersaglio', 'I miRNA agiscono nel nucleo', 'I siRNA non usano Argonauta'], 1, 'Appaiamento perfetto → slicer di Ago2.', 'confronto'),
      sq('Il nucleotide che attacca il sito di splicing 5\' nella prima transesterificazione è:', ['La G del cap', 'L\'adenina del punto di ramificazione', 'L\'ultimo nucleotide dell\'esone 1', 'La U di U6'], 1, 'Il 2\'-OH dell\'adenina di ramificazione forma il lariat.', 'meccanismo'),
      oq('Perché lo splicing alternativo aiuta a spiegare come ~20.000 geni producano un proteoma molto più vasto?', 'Perché la maggior parte dei geni multi-esone produce più isoforme combinando esoni in modi diversi a seconda del tessuto e dello stadio di sviluppo; isoforme diverse possono differire per domini, localizzazione o regolazione. Si aggiungono poi promotori e siti di poliadenilazione alternativi, editing e PTM, che moltiplicano ulteriormente le varianti funzionali.', 'Un gene, molte proteine.'),
    ],
    oral: [
      oral('Descrivi il meccanismo dello splicing.', "Lo splicing rimuove gli introni dal pre-mRNA ed è catalizzato dallo spliceosoma, formato dalle snRNP U1, U2, U4, U5 e U6 e da molte proteine. L'introne ha un sito 5' GU, un punto di ramificazione con un'adenina, un tratto polipirimidinico e un sito 3' AG. U1 riconosce il sito 5' e U2 il punto di ramificazione; arriva il tri-snRNP U4/U6·U5, U4 e U1 si staccano e U6, appaiandosi con U2, forma il centro catalitico costituito da RNA. Nella prima transesterificazione il 2'-OH dell'adenina di ramificazione attacca il sito 5', liberando l'esone 1 e formando il lariat; nella seconda il 3'-OH dell'esone 1 attacca il sito 3', unendo gli esoni e rilasciando il lariat. Viene poi depositato l'EJC. Lo splicing è co-trascrizionale, coordinato dal CTD della Pol II, e può essere alternativo, regolato da proteine SR e hnRNP.", ['Sequenze consenso', 'snRNP e loro ruoli', 'Due transesterificazioni e lariat', 'Natura RNA del sito catalitico'], ['EJC e NMD', 'Splicing alternativo', 'Malattie'], ['Dire che lo splicing consuma il cap']),
      oral('Come si regola la stabilità di un mRNA?', "La stabilità dipende da cap e coda poli(A), protetti da CBC/eIF4E e PABP. La degradazione inizia generalmente con la deadenilazione ad opera di CCR4-NOT e PAN2-PAN3; segue il decapping da parte di DCP2 e la degradazione 5'→3' da XRN1, oppure la degradazione 3'→5' dall'esosoma. Elementi ricchi in AU nella 3'UTR accelerano la deadenilazione di mRNA a vita breve come quelli delle citochine. I miRNA, prodotti da Drosha e Dicer e caricati su Argonauta nel RISC, si appaiano parzialmente con la 3'UTR tramite la regione seed e inibiscono la traduzione promuovendo la deadenilazione; i siRNA si appaiano perfettamente e tagliano il bersaglio. Esistono inoltre controlli di qualità come il nonsense-mediated decay.", ['Deadenilazione', 'Decapping e XRN1/esosoma', 'ARE', 'miRNA e siRNA'], ['NMD', 'P-bodies'], ['Confondere miRNA e siRNA']),
    ],
  },
  {
    id: 'u3-traduzione',
    unit: 3,
    title: 'La sintesi delle proteine e il codice genetico',
    minutes: 50,
    covers: ['3.traduzione', '3.aminoacil', '3.ribosomi', '3.codice', '3.utr', '3.fattori-trad'],
    diagram: 'translation',
    intro:
      "La traduzione converte la sequenza di nucleotidi dell'mRNA nella sequenza di amminoacidi di una proteina. Richiede tre tipi di RNA (mRNA, tRNA, rRNA), enzimi che caricano i tRNA, fattori proteici ed energia sotto forma di GTP e ATP. È il processo più costoso della cellula.",
    sections: [
      {
        id: 'codice',
        title: 'Il codice genetico',
        body:
          "Il codice è a **triplette**: ogni **codone** di 3 nucleotidi specifica un amminoacido; ci sono **64 codoni**: **61 di senso** e **3 di stop** (**UAA, UAG, UGA**). **AUG** codifica la metionina ed è il **codone di inizio**.\n\nProprietà:\n- **Degenerato (ridondante)**: più codoni per lo stesso amminoacido (es. leucina e serina 6 codoni; solo Met e Trp hanno un solo codone). La degenerazione riguarda soprattutto la **terza base**.\n- **Non ambiguo**: ogni codone specifica **un solo** amminoacido.\n- **Non sovrapposto** e **senza punteggiatura**: letto in modo continuo da un punto di inizio, in una **cornice di lettura** (reading frame).\n- **Quasi universale**: lo stesso in quasi tutti gli organismi (eccezioni: nei mitocondri umani **UGA = Trp**, AUA = Met, AGA/AGG = stop).\n\n**Vacillamento (wobble)** (ipotesi di Crick): la **terza base del codone** (o prima dell'anticodone) può appaiarsi in modo non canonico (es. G-U; l'**inosina** nell'anticodone appaia con U, C o A). Per questo bastano meno di 61 tRNA diversi (~40-45 specie nell'uomo).",
        keyPoint: '64 codoni: 61 di senso + 3 stop (UAA, UAG, UGA). AUG = Met e inizio. Degenerato, non ambiguo, quasi universale.',
      },
      {
        id: 'trna',
        title: 'tRNA e formazione degli aminoacil-tRNA',
        body:
          "I **tRNA** (~76 nt) hanno una struttura secondaria a **trifoglio** (bracci D, dell'anticodone, TΨC, accettore) e una struttura terziaria a **L**. All'estremità 3' c'è la sequenza **CCA**, a cui si lega l'amminoacido; nell'ansa opposta c'è l'**anticodone**, che si appaia in modo antiparallelo con il codone.\n\nLe **aminoacil-tRNA sintetasi** (una per ciascun amminoacido, 20 nel citosol) caricano ogni tRNA con l'amminoacido corretto in due tappe:\n1. **attivazione**: amminoacido + **ATP** → **aminoacil-AMP** (aminoacil-adenilato) + PPi;\n2. **trasferimento** dell'amminoacido sul 2'- o 3'-OH dell'adenosina terminale del tRNA → **aminoacil-tRNA** + AMP.\n\nCosto: l'equivalente di **2 legami fosfato ad alta energia** (ATP → AMP). Il legame estereo formato è ad alta energia e fornirà l'energia per il legame peptidico.\n\nLe sintetasi sono il vero \"**secondo codice genetico**\": riconoscono sia l'amminoacido sia il tRNA giusto (anticodone e braccio accettore) e molte hanno un **sito di correzione** (editing) che idrolizza gli amminoacidi caricati per errore. Il ribosoma controlla solo l'appaiamento codone-anticodone, non l'amminoacido.",
      },
      {
        id: 'ribosomi',
        title: 'I ribosomi',
        body:
          "Il ribosoma è formato da due subunità di **rRNA e proteine**:",
        table: {
          caption: 'Ribosomi procariotici ed eucariotici',
          head: ['', 'Procarioti (70S)', 'Eucarioti citosolici (80S)'],
          rows: [
            ['Subunità minore', '30S: rRNA 16S + 21 proteine', '40S: rRNA 18S + ~33 proteine'],
            ['Subunità maggiore', '50S: rRNA 23S e 5S + ~31 proteine', '60S: rRNA 28S, 5,8S, 5S + ~47 proteine'],
          ],
        },
        definitions: [
          { term: 'Sito A (aminoacilico)', def: 'Accoglie il nuovo aminoacil-tRNA.' },
          { term: 'Sito P (peptidilico)', def: 'Contiene il tRNA che porta la catena nascente.' },
          { term: 'Sito E (exit)', def: 'Da cui esce il tRNA scarico.' },
          { term: 'Centro peptidil-transferasico', def: 'Nella subunità maggiore, fatto di rRNA (23S/28S): catalizza il legame peptidico.' },
        ],
        keyPoint: 'La subunità minore decodifica (codone-anticodone), la maggiore catalizza il legame peptidico (ribozima). Le unità S (Svedberg) non si sommano.',
      },
      {
        id: 'utr',
        title: "Le regioni non tradotte (UTR) e la loro funzione",
        body:
          "- **5'UTR**: tra il cap e il codone di inizio. Contiene la **sequenza di Kozak** (gccRccAUGG) che favorisce il riconoscimento dell'AUG; strutture secondarie stabili possono ostacolare la scansione; **uORF** (piccole ORF a monte) regolano la traduzione nello stress; elementi **IRES** permettono l'inizio cap-indipendente; elementi **IRE** legano proteine regolatrici.\n- **3'UTR**: dopo il codone di stop, fino alla coda poli(A). Contiene **siti per i miRNA**, **elementi ARE** (instabilità), segnali di **localizzazione** dell'mRNA (es. mRNA dell'actina β al fronte di migrazione) e il segnale di poliadenilazione.\n\n**Esempio del ferro**: il mRNA della **ferritina** ha un **IRE nella 5'UTR**: con poco ferro le proteine **IRP** lo legano e **bloccano la traduzione**. Il mRNA del **recettore della transferrina** ha IRE nella **3'UTR**: il legame delle IRP lo **stabilizza** → più recettori per captare ferro. Con ferro abbondante le IRP si staccano: si produce ferritina e il mRNA del recettore viene degradato.",
      },
      {
        id: 'meccanismo',
        title: 'Il meccanismo della traduzione e i suoi fattori',
        body:
          "**INIZIO (eucarioti)**:\n1. **eIF2-GTP** lega il **Met-tRNAi** (tRNA iniziatore) e insieme a eIF1, eIF1A, eIF3 e alla subunità **40S** forma il **complesso di pre-inizio 43S**.\n2. Il complesso **eIF4F** (**eIF4E** lega il cap, **eIF4G** fa da impalcatura e lega PABP, **eIF4A** è un'elicasi che srotola le strutture della 5'UTR) recluta il 43S al 5' dell'mRNA.\n3. Il complesso **scansiona** in direzione 5'→3' fino al primo **AUG** in un buon contesto Kozak; l'appaiamento con l'anticodone del Met-tRNAi fa idrolizzare il GTP di eIF2.\n4. I fattori si staccano, **eIF5B-GTP** favorisce l'unione della **60S** → ribosoma **80S** con il Met-tRNAi nel **sito P**.\n(eIF2-GDP viene riciclato dal GEF **eIF2B**; la fosforilazione di eIF2α nello stress blocca eIF2B e riduce la traduzione globale.)\n\n*Nei procarioti*: la 30S si appaia con la **sequenza di Shine-Dalgarno** tramite l'rRNA 16S; il tRNA iniziatore porta **N-formil-metionina** (fMet); fattori IF1, IF2-GTP, IF3.\n\n**ALLUNGAMENTO** (ciclo ripetuto):\n1. **eEF1A-GTP** (EF-Tu nei batteri) porta l'aminoacil-tRNA nel **sito A**; se l'appaiamento codone-anticodone è corretto, il GTP viene idrolizzato ed eEF1A esce (proofreading cinetico).\n2. Il **centro peptidil-transferasico** (rRNA 28S) trasferisce la catena dal tRNA nel sito P all'amminoacido nel sito A, formando il **legame peptidico**.\n3. **eEF2-GTP** (EF-G) promuove la **traslocazione** del ribosoma di un codone: il tRNA scarico passa in E (ed esce), il peptidil-tRNA in P, il sito A si libera.\nCosto: **2 GTP** per amminoacido (più i 2 ATP-equivalenti del caricamento) → ~4 legami ad alta energia per legame peptidico.\n\n**TERMINAZIONE**: un **codone di stop** nel sito A è riconosciuto da **fattori di rilascio** (**eRF1**, che mima un tRNA; **eRF3-GTP**; nei batteri RF1, RF2, RF3). eRF1 induce il centro peptidil-transferasico a **idrolizzare** il legame tra catena e tRNA: il polipeptide viene rilasciato. Le subunità vengono separate e riciclate (ABCE1 negli eucarioti, RRF + EF-G nei batteri).\n\nPiù ribosomi traducono contemporaneamente lo stesso mRNA formando un **poliribosoma** (polisoma).",
      },
    ],
    steps: {
      title: 'Ciclo di allungamento',
      items: ['eEF1A-GTP porta l\'aminoacil-tRNA nel sito A', 'Verifica codone-anticodone e idrolisi di GTP', 'Formazione del legame peptidico (rRNA 28S)', 'eEF2-GTP trasloca il ribosoma di 3 nucleotidi', 'Il tRNA scarico passa nel sito E ed esce', 'Il sito A è libero per il prossimo aminoacil-tRNA'],
    },
    examples: [
      "Analogia: l'mRNA è una ricetta scritta in parole di tre lettere; il ribosoma è il cuoco che legge una parola per volta; i tRNA sono i garzoni che portano l'ingrediente giusto solo se mostrano il cartellino (anticodone) corrispondente.",
      'Antibiotici: tetracicline bloccano l\'ingresso nel sito A (30S), cloramfenicolo la peptidil-transferasi (50S), eritromicina il canale di uscita (50S), streptomicina la lettura (30S).',
      'La tossina difterica ADP-ribosila eEF2 bloccando la traslocazione e quindi la sintesi proteica.',
    ],
    deepDive:
      "La **via mTOR** collega nutrienti e fattori di crescita alla traduzione: mTORC1 fosforila le **4E-BP**, che rilasciano eIF4E permettendo l'assemblaggio di eIF4F, e attiva S6K. La **rapamicina** (inibitore di mTORC1) è immunosoppressore e antitumorale. Nelle infezioni virali la chinasi **PKR**, attivata da dsRNA, fosforila eIF2α e spegne la traduzione cellulare (e virale).",
    links: ['u3-maturazione-rna', 'u3-folding-degradazione', 'u5-re-golgi', 'u1-acidi-nucleici', 'u4-mutazioni'],
    mistakes: [
      'Dire che il ribosoma riconosce l\'amminoacido: riconosce solo l\'appaiamento codone-anticodone; la scelta dell\'amminoacido la fanno le sintetasi.',
      'Sommare i coefficienti S (30S + 50S ≠ 80S).',
      'Dire che il primo tRNA entra nel sito A: il Met-tRNAi è posizionato direttamente nel sito P.',
      'Confondere degenerato (più codoni → 1 aa) e ambiguo (1 codone → più aa, NON vero).',
      'Pensare che i fattori di rilascio siano tRNA.',
    ],
    summary: [
      'Codice: triplette, 61 di senso + 3 stop, AUG inizio; degenerato, non ambiguo, quasi universale; wobble.',
      'Aminoacil-tRNA sintetasi: attivazione con ATP, caricamento su CCA, correzione.',
      'Ribosomi 70S (30S + 50S) e 80S (40S + 60S); siti A, P, E; rRNA catalitico.',
      'UTR: Kozak, IRES, IRE (ferritina/recettore transferrina), miRNA, ARE.',
      'Inizio: eIF2-GTP + Met-tRNAi, eIF4F sul cap, scansione, AUG, eIF5B.',
      'Allungamento: eEF1A, peptidil-transferasi, eEF2; terminazione con eRF1/eRF3.',
    ],
    flashcards: fc([
      ['Quali sono i codoni di stop?', 'UAA, UAG, UGA.'],
      ['Che cosa significa che il codice è degenerato?', 'Più codoni codificano lo stesso amminoacido (soprattutto variando la terza base).'],
      ['Che cos\'è il wobble?', 'Appaiamento non canonico tra la terza base del codone e la prima dell\'anticodone (es. G-U, inosina), che permette a un tRNA di leggere più codoni.'],
      ['Come funzionano le aminoacil-tRNA sintetasi?', 'Attivano l\'amminoacido con ATP (aminoacil-AMP) e lo trasferiscono all\'estremità 3\' CCA del tRNA corretto; correggono gli errori.'],
      ['Composizione del ribosoma 80S?', '40S (rRNA 18S) + 60S (rRNA 28S, 5,8S, 5S) con proteine.'],
      ['Ruolo di eIF4E?', 'Lega il cap 5\' dell\'mRNA come parte di eIF4F, avviando il reclutamento del 43S.'],
      ['Funzione di eEF2?', 'Traslocazione del ribosoma di un codone, con idrolisi di GTP (EF-G nei batteri).'],
      ['Cosa riconosce eRF1?', 'I tre codoni di stop nel sito A; induce l\'idrolisi del peptidil-tRNA.'],
      ['Regolazione della ferritina da parte del ferro?', 'Con poco ferro le IRP legano l\'IRE nella 5\'UTR del mRNA della ferritina e bloccano la traduzione.'],
      ['Qual è la sequenza di Kozak?', 'Contesto attorno all\'AUG (gccRccAUGG) che ne favorisce il riconoscimento negli eucarioti.'],
    ]),
    quiz: [
      sq('Quanti legami fosfato ad alta energia servono approssimativamente per ogni legame peptidico?', ['1', '2', '4', '10'], 2, '2 per il caricamento (ATP → AMP) + 1 GTP per eEF1A + 1 GTP per eEF2.', 'ragionamento'),
      sq('Una mutazione nell\'anticodone di un tRNA^Tyr che gli fa leggere UAG causa:', ['Nessun effetto', 'Inserimento di Tyr in corrispondenza di alcuni stop UAG (soppressione)', 'Blocco dell\'inizio', 'Perdita del legame con la sintetasi'], 1, 'È un tRNA soppressore: legge lo stop come senso.', 'ragionamento'),
      mq('Quali proprietà ha il codice genetico?', ['Degenerato', 'Ambiguo', 'Non sovrapposto', 'Quasi universale'], [0, 2, 3], 'Il codice NON è ambiguo.'),
      sq('Il centro peptidil-transferasico è costituito principalmente da:', ['Proteine della subunità minore', 'rRNA della subunità maggiore', 'eEF2', 'tRNA'], 1, 'Il ribosoma è un ribozima.', 'meccanismo'),
      sq('Il tRNA iniziatore eucariotico si posiziona:', ['Nel sito A', 'Nel sito P', 'Nel sito E', 'Fuori dal ribosoma'], 1, 'Il Met-tRNAi entra nel sito P con la 40S.', 'meccanismo'),
      sq('Con abbondante ferro intracellulare:', ['La ferritina non viene tradotta', 'Il mRNA del recettore della transferrina è stabilizzato', 'Le IRP si staccano dagli IRE: si traduce ferritina e il mRNA del recettore viene degradato', 'Le IRP legano più fortemente'], 2, 'Il ferro inattiva le IRP.', 'ragionamento'),
      oq('Perché la fedeltà della traduzione dipende soprattutto dalle aminoacil-tRNA sintetasi?', 'Perché il ribosoma verifica solo l\'appaiamento codone-anticodone e non l\'identità dell\'amminoacido: se un tRNA viene caricato con l\'amminoacido sbagliato, l\'amminoacido errato sarà inserito nella proteina. Le sintetasi riconoscono con alta specificità sia l\'amminoacido sia il tRNA e hanno siti di correzione che idrolizzano gli errori.', 'Esperimento classico: Cys-tRNA^Cys convertito chimicamente in Ala-tRNA^Cys inserisce Ala ai codoni Cys.'),
    ],
    oral: [
      oral('Descrivi le fasi della traduzione negli eucarioti.', "La traduzione inizia con la formazione del complesso ternario eIF2-GTP-Met-tRNAi, che con eIF1, eIF1A, eIF3 e la subunità 40S forma il complesso 43S. Il complesso eIF4F, con eIF4E che lega il cap, eIF4G che fa da impalcatura e interagisce con PABP, ed eIF4A che srotola la 5'UTR, recluta il 43S. Questo scansiona fino al primo AUG in contesto Kozak; dopo l'appaiamento con l'anticodone il GTP di eIF2 è idrolizzato, i fattori si staccano ed eIF5B favorisce l'unione della 60S formando l'80S con il Met-tRNAi nel sito P. Nell'allungamento eEF1A-GTP porta l'aminoacil-tRNA nel sito A; se l'appaiamento è corretto il GTP è idrolizzato; il centro peptidil-transferasico, fatto di rRNA 28S, forma il legame peptidico; eEF2-GTP trasloca il ribosoma, il tRNA scarico passa in E. Quando nel sito A arriva un codone di stop, eRF1 lo riconosce e, con eRF3-GTP, induce l'idrolisi del peptidil-tRNA e il rilascio della proteina; le subunità vengono riciclate.", ['Complesso ternario e 43S', 'eIF4F e scansione', 'Siti A, P, E', 'eEF1A ed eEF2 con GTP', 'Terminazione con eRF1'], ['Kozak', 'eIF2α e stress', 'Differenze procarioti (Shine-Dalgarno, fMet)'], ['Dire che il primo tRNA entra in A']),
      oral('Quali sono le proprietà del codice genetico?', "Il codice genetico è a triplette: 64 codoni, di cui 61 specificano amminoacidi e 3 sono di stop (UAA, UAG, UGA); AUG codifica la metionina e funge da inizio. È degenerato o ridondante, perché più codoni corrispondono allo stesso amminoacido, soprattutto per variazioni della terza base, il che riduce l'impatto delle mutazioni; è non ambiguo, perché ogni codone specifica un solo amminoacido; è letto senza sovrapposizioni né punteggiatura a partire da una cornice di lettura; ed è quasi universale, con eccezioni come il codice mitocondriale, dove UGA codifica triptofano. Il wobble, cioè l'appaiamento flessibile in terza posizione, permette a un tRNA di leggere più codoni.", ['Triplette e 64 codoni', 'Degenerazione', 'Non ambiguità', 'Universalità ed eccezioni', 'Wobble'], ['Inosina', 'Codice mitocondriale'], ['Confondere degenerato e ambiguo']),
    ],
  },
  {
    id: 'u3-folding-degradazione',
    unit: 3,
    title: 'Ripiegamento, chaperon e degradazione delle proteine',
    minutes: 35,
    covers: ['3.folding', '3.misfolding', '3.proteasoma', '3.ubl'],
    intro:
      "Una catena polipeptidica appena sintetizzata è inutile finché non assume la sua **conformazione nativa**. Nell'ambiente affollato del citoplasma (~300 mg/mL di proteine) il ripiegamento è rischioso: le regioni idrofobiche esposte tendono ad aggregare. La cellula dispone quindi di un sistema di **qualità**: chaperon che aiutano il ripiegamento e un sistema di **degradazione** che elimina proteine danneggiate o non più necessarie.",
    sections: [
      {
        id: 'chaperon',
        title: 'Il ripiegamento e le proteine chaperon',
        body:
          "Secondo **Anfinsen** l'informazione per la struttura 3D è nella sequenza primaria, e il ripiegamento è spontaneo (guidato dall'**effetto idrofobico**). Ma in vivo molte proteine hanno bisogno di **chaperon molecolari**, che **non contengono informazione strutturale** ma **prevengono interazioni sbagliate** e aggregazione.\n\n- **Hsp70** (DnaK nei batteri): lega brevi tratti **idrofobici** esposti delle catene nascenti (anche durante la traduzione) e li rilascia in cicli regolati dall'**ATP**; cochaperon **Hsp40** (stimola l'idrolisi di ATP) e fattori di scambio nucleotidico.\n- **Chaperonine** (**Hsp60**/GroEL con GroES nei batteri; **TRiC/CCT** negli eucarioti): grandi **camere a doppio anello** in cui la proteina si ripiega **isolata** dal citoplasma (\"gabbia di Anfinsen\"), in cicli ATP-dipendenti. Es.: actina e tubulina usano TRiC.\n- **Hsp90**: stabilizza proteine di segnalazione in conformazioni pronte all'attivazione (recettori steroidei, molte chinasi).\n- **Enzimi del ripiegamento**: **protein disolfuro isomerasi (PDI)** nel RE (forma/riarrangia i ponti S-S), **peptidil-prolil isomerasi** (isomerizzazione cis/trans della prolina).\n- **Chaperon del RE**: **BiP** (Hsp70 del RE), calnexina e calreticulina (vedi unità 5).\n\nMolte chaperon sono **proteine da shock termico (Hsp)**: la loro sintesi aumenta quando il calore o altri stress causano denaturazione, grazie al fattore di trascrizione **HSF1**.",
      },
      {
        id: 'misfolding',
        title: 'Errori di ripiegamento e malattie',
        body:
          "Una proteina mal ripiegata può: (a) essere **riconosciuta e degradata** (perdita di funzione); (b) **aggregare** in forme tossiche (guadagno di funzione tossica).\n\nGli **aggregati amiloidi** sono fibre insolubili con struttura a **foglietti β incrociati** (cross-β), resistenti alla proteolisi. Malattie:\n- **Alzheimer**: placche extracellulari di **β-amiloide** (Aβ) e grovigli intracellulari di **tau** iperfosforilata.\n- **Parkinson**: corpi di Lewy con **α-sinucleina**.\n- **Huntington**: aggregati di huntingtina con poliglutammina espansa (CAG).\n- **Malattie da prioni** (Creutzfeldt-Jakob, encefalopatia spongiforme bovina): la proteina prionica PrP^Sc, ricca in foglietti β, **converte** la forma normale PrP^C nella forma patologica, propagandosi in modo \"infettivo\" senza acido nucleico.\n- **Fibrosi cistica**: la mutazione **ΔF508** del CFTR causa ripiegamento difettoso, trattenimento nel RE e degradazione (vedi ERAD), con perdita di funzione.\n- Amiloidosi sistemiche (transtiretina, catene leggere).",
      },
      {
        id: 'ubiquitina',
        title: "Degradazione proteasomica ubiquitina-dipendente",
        body:
          "L'**ubiquitina** è una piccola proteina di **76 amminoacidi**, altamente conservata. Viene legata covalentemente (tramite la Gly C-terminale) alle **lisine** delle proteine bersaglio da una cascata di tre enzimi:\n\n1. **E1 (enzima attivante)**: attiva l'ubiquitina usando **ATP** e la lega con un legame tioestere a una sua cisteina.\n2. **E2 (enzima coniugante)**: riceve l'ubiquitina da E1.\n3. **E3 (ubiquitina ligasi)**: riconosce **specificamente il substrato** (sono centinaia: es. MDM2 per p53, APC/C e SCF nel ciclo cellulare, parkina) e catalizza il trasferimento dell'ubiquitina sulla lisina del bersaglio.\n\nLegando ubiquitine successive si forma una **catena di poliubiquitina**. Il tipo di legame tra ubiquitine determina il destino: catene legate sulla **Lys48** (≥4 ubiquitine) → **degradazione proteasomica**; catene su **Lys63** o **monoubiquitinazione** → segnali non degradativi (endocitosi e smistamento verso i lisosomi, riparazione del DNA, attivazione di NF-κB). Le **deubiquitinasi (DUB)** rimuovono e riciclano l'ubiquitina.\n\n**Il proteasoma 26S**:\n- **particella centrale 20S**: cilindro di 4 anelli eptamerici (α7β7β7α7); le subunità **β** interne contengono i siti proteolitici (attività tipo chimotripsina, tripsina, caspasi) con treonina catalitica;\n- **particelle regolatrici 19S** (una o due alle estremità): riconoscono la catena di poliubiquitina, rimuovono l'ubiquitina (DUB), **srotolano** il substrato con ATPasi e lo infilano nel canale del 20S.\nProdotti: peptidi di 3-25 aa, poi idrolizzati in amminoacidi (o presentati sull'MHC di classe I).\n\nFunzioni: eliminazione di proteine mal ripiegate (anche dal RE, via ERAD), controllo della quantità di proteine regolatrici a vita breve (cicline, p53, IκB), presentazione antigenica.",
        keyPoint: 'E1 (attiva, ATP) → E2 (coniuga) → E3 (specificità) → catena Lys48 → proteasoma 26S (19S + 20S).',
      },
      {
        id: 'ubl',
        title: "Proteine simili all'ubiquitina (UBL)",
        body:
          "Esistono proteine con struttura simile all'ubiquitina, coniugate da cascate analoghe (E1-E2-E3) ma con funzioni diverse, in genere **non degradative**:\n\n- **SUMO** (*Small Ubiquitin-like MOdifier*): modifica fattori di trascrizione e proteine nucleari; regola localizzazione, interazioni, trascrizione (spesso repressione), riparazione del DNA, trasporto nucleare (RanGAP1 sumoilata si lega al poro nucleare).\n- **NEDD8**: la **neddilazione** delle **culline** attiva le ubiquitina ligasi E3 della famiglia cullin-RING (es. SCF).\n- **ISG15**: indotta dagli interferoni, nella risposta antivirale.\n- **ATG8/LC3** e **ATG12**: coniugati nell'**autofagia** (LC3 è legata alla fosfatidiletanolammina sulla membrana del fagoforo).",
      },
    ],
    steps: {
      title: 'Dalla proteina danneggiata ai peptidi',
      items: ['La proteina mal ripiegata espone regioni idrofobiche', 'Le chaperon (Hsp70) tentano di ripiegarla', 'Se fallisce, una E3 (es. CHIP) la riconosce', 'E1 attiva l\'ubiquitina con ATP; E2 la riceve; E3 la trasferisce sulle lisine', 'Si forma una catena Lys48', 'La particella 19S lega la catena, rimuove l\'ubiquitina e srotola il substrato', 'Il 20S taglia la proteina in peptidi'],
    },
    examples: [
      'Analogia: le chaperon sono come insegnanti di sostegno che non dicono la risposta ma impediscono di distrarsi; il proteasoma è un trituratore di documenti che accetta solo fogli con l\'etichetta "da distruggere" (poliubiquitina Lys48).',
      'Il bortezomib, inibitore del proteasoma, è usato nel mieloma multiplo: le plasmacellule, che producono enormi quantità di immunoglobuline, sono particolarmente sensibili all\'accumulo di proteine non degradate.',
      'Il papillomavirus HPV usa la proteina E6 per reclutare una E3 (E6-AP) che ubiquitina p53 e ne causa la degradazione.',
    ],
    deepDive:
      "La **proteostasi** è l'equilibrio tra sintesi, ripiegamento e degradazione. Con l'invecchiamento la capacità del sistema di chaperon e del proteasoma diminuisce, il che contribuisce alle malattie neurodegenerative. Le cellule hanno risposte coordinate allo stress proteotossico: **heat shock response** nel citosol (HSF1), **UPR** nel RE, **UPRmt** nei mitocondri, e l'**autofagia** per eliminare aggregati troppo grandi per il proteasoma.",
    links: ['u1-proteine', 'u5-re-golgi', 'u5-autofagia', 'u7-mitosi', 'u7-restrizione'],
    mistakes: [
      'Dire che le chaperon contengono l\'informazione per la struttura: aiutano soltanto.',
      'Pensare che ogni ubiquitinazione porti alla degradazione: Lys63 e monoubiquitina hanno funzioni di segnale.',
      'Dire che l\'E1 dà la specificità di substrato: è l\'E3.',
      'Confondere proteasoma (complesso citosolico/nucleare) e lisosoma (organello).',
    ],
    summary: [
      'Ripiegamento guidato dalla sequenza (Anfinsen) ma aiutato da chaperon: Hsp70, chaperonine (TRiC), Hsp90, PDI.',
      'Misfolding → aggregati amiloidi (Alzheimer, Parkinson, Huntington, prioni) o degradazione (ΔF508 CFTR).',
      'Ubiquitinazione E1-E2-E3; catene Lys48 → proteasoma 26S (19S + 20S).',
      'UBL: SUMO, NEDD8, ISG15, ATG8/LC3.',
    ],
    flashcards: fc([
      ['Che cosa fanno le Hsp70?', 'Legano tratti idrofobici esposti delle proteine nascenti o denaturate in cicli ATP-dipendenti, prevenendo l\'aggregazione.'],
      ['Che cos\'è una chaperonina?', 'Complesso a doppio anello (GroEL/GroES, TRiC) che offre una camera isolata in cui la proteina si ripiega con consumo di ATP.'],
      ['Ruoli di E1, E2, E3?', 'E1 attiva l\'ubiquitina con ATP; E2 la coniuga; E3 riconosce il substrato e catalizza il trasferimento.'],
      ['Quale catena di ubiquitina porta al proteasoma?', 'Poliubiquitina legata tramite Lys48 (≥4 ubiquitine).'],
      ['Struttura del proteasoma 26S?', 'Core 20S (α7β7β7α7, siti proteolitici sulle β) + uno o due cappucci regolatori 19S (riconoscimento, deubiquitinazione, srotolamento ATP-dipendente).'],
      ['Che cos\'è SUMO?', 'Proteina simile all\'ubiquitina che modifica proteine (spesso nucleari) con effetti non degradativi su localizzazione e attività.'],
      ['Che cos\'è un prione?', 'Proteina (PrP^Sc) con conformazione anomala ricca in β che induce la stessa conformazione nella proteina normale PrP^C.'],
    ]),
    quiz: [
      sq('L\'enzima che conferisce specificità al sistema ubiquitina-proteasoma è:', ['E1', 'E2', 'E3', 'Il core 20S'], 2, 'Le centinaia di E3 riconoscono substrati diversi.', 'meccanismo'),
      sq('Una proteina monoubiquitinata sulla membrana plasmatica è tipicamente destinata a:', ['Degradazione nel proteasoma', 'Endocitosi e smistamento verso i lisosomi', 'Importazione nucleare', 'Secrezione'], 1, 'La monoubiquitinazione/Lys63 dei recettori ne guida l\'internalizzazione e l\'ingresso nei corpi multivescicolari.', 'ragionamento'),
      mq('Quali malattie sono associate ad aggregati proteici?', ['Alzheimer', 'Huntington', 'Malattia di Creutzfeldt-Jakob', 'Sindrome di Down'], [0, 1, 2], 'La sindrome di Down è un\'aneuploidia.'),
      sq('Le chaperonine eucariotiche che ripiegano actina e tubulina sono:', ['GroEL', 'TRiC/CCT', 'BiP', 'Calnexina'], 1, 'TRiC è la chaperonina citosolica eucariotica.', 'definizione'),
      oq('Perché inibire il proteasoma uccide preferenzialmente le cellule di mieloma?', 'Perché le plasmacellule tumorali sintetizzano enormi quantità di immunoglobuline e generano molte proteine mal ripiegate che devono essere eliminate via ERAD e proteasoma; bloccandolo si accumulano proteine danneggiate, si attiva in modo massiccio la UPR e lo stress porta ad apoptosi. Inoltre si stabilizzano proteine proapoptotiche e si blocca NF-κB (IκB non viene degradato).', 'Collega proteostasi, UPR e apoptosi.'),
    ],
    oral: [
      oral('Descrivi il sistema ubiquitina-proteasoma.', "Il sistema ubiquitina-proteasoma degrada in modo selettivo proteine mal ripiegate o regolatorie. L'ubiquitina, proteina di 76 amminoacidi, viene attivata dall'enzima E1 con consumo di ATP, trasferita all'enzima coniugante E2 e quindi, grazie all'ubiquitina ligasi E3 che riconosce specificamente il substrato, legata alle lisine della proteina bersaglio. La formazione di una catena di poliubiquitina legata tramite la lisina 48 costituisce il segnale di degradazione. Il proteasoma 26S è formato da un core 20S cilindrico, con quattro anelli α7β7β7α7 e i siti proteolitici sulle subunità β, e da particelle regolatrici 19S che riconoscono la catena, rimuovono e riciclano l'ubiquitina e srotolano il substrato con ATPasi, introducendolo nel canale catalitico. Le deubiquitinasi rendono reversibile il processo. Altre forme di ubiquitinazione, come la Lys63 o la monoubiquitinazione, hanno funzioni di segnalazione. Esistono anche proteine simili all'ubiquitina come SUMO e NEDD8.", ['E1-E2-E3', 'Catena Lys48', 'Struttura 26S', 'Specificità delle E3'], ['DUB', 'Lys63', 'Esempi: cicline, p53/MDM2', 'Bortezomib'], ['Attribuire la specificità all\'E1']),
    ],
  },
]
