import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit1: Topic[] = [
  {
    id: 'u1-vita',
    unit: 1,
    title: "L'albero della vita, la teoria cellulare e le proprietà del vivente",
    minutes: 25,
    covers: ['1.vita', '1.teoria', '1.proprieta'],
    intro:
      "Prima di studiare le singole molecole serve una mappa: che cosa distingue un essere vivente da un sistema non vivente, e come sono imparentati tutti gli organismi. La risposta moderna combina due idee: **tutti i viventi sono fatti di cellule** e **tutti discendono da un antenato comune** (LUCA, Last Universal Common Ancestor).",
    sections: [
      {
        id: 'albero',
        title: "L'albero della vita: tre domini",
        body:
          "Confrontando le sequenze dell'**rRNA 16S/18S** (la piccola subunità ribosomiale, presente in tutti i viventi e molto conservata), Carl Woese negli anni '70 propose di dividere i viventi in **tre domini**: **Bacteria** (eubatteri), **Archaea** (archeobatteri) ed **Eukarya** (eucarioti).\n\nBacteria e Archaea sono entrambi **procarioti** (senza nucleo), ma molecolarmente gli Archaea sono più vicini agli eucarioti per vari aspetti: RNA polimerasi complessa, istoni, fattori di trascrizione simili alla TBP, inizio della traduzione con metionina non formilata. Gli eucarioti sono nati, secondo il modello oggi più accreditato, dalla fusione tra una cellula di tipo archeale e un batterio (che divenne il mitocondrio).\n\nI **virus** non compaiono nell'albero: non hanno ribosomi né metabolismo proprio e non sono considerati organismi cellulari.",
        definitions: [
          { term: 'LUCA', def: "Ultimo antenato comune universale: popolazione di cellule da cui discendono tutti i viventi attuali; aveva già DNA, RNA, ribosomi e codice genetico." },
          { term: 'Dominio', def: 'Il livello tassonomico più alto: Bacteria, Archaea, Eukarya.' },
        ],
      },
      {
        id: 'teoria',
        title: 'La teoria cellulare',
        body:
          "Formulata nel XIX secolo (Schleiden e Schwann, 1838-39; Virchow, 1855), afferma che:\n\n- **tutti gli organismi sono costituiti da una o più cellule**;\n- **la cellula è l'unità strutturale e funzionale** della vita;\n- **ogni cellula deriva da una cellula preesistente** (*omnis cellula e cellula*).\n\nLa versione moderna aggiunge che le cellule contengono l'informazione ereditaria (DNA) trasmessa durante la divisione e che le reazioni metaboliche della vita avvengono all'interno delle cellule. La conseguenza medica è enorme: le malattie sono alterazioni di cellule (patologia cellulare di Virchow).",
        keyPoint: "Omnis cellula e cellula: nessuna cellula nasce dal nulla; nasce sempre dalla divisione di un'altra cellula.",
      },
      {
        id: 'proprieta',
        title: 'Le proprietà fondamentali della materia vivente',
        body:
          "Un sistema è vivo quando possiede insieme queste proprietà:\n\n- **Organizzazione e compartimentazione**: una membrana separa l'interno dall'ambiente.\n- **Metabolismo**: trasformazione di materia ed energia (catabolismo e anabolismo).\n- **Omeostasi**: mantenimento di condizioni interne costanti.\n- **Riproduzione** con trasmissione di **informazione ereditaria** (DNA).\n- **Crescita e sviluppo** secondo un programma genetico.\n- **Risposta agli stimoli** (irritabilità) e adattamento.\n- **Evoluzione**: le popolazioni cambiano nel tempo per selezione naturale.\n\nLa vita è un sistema **lontano dall'equilibrio termodinamico**: per mantenere l'ordine interno la cellula consuma continuamente energia, aumentando l'entropia dell'ambiente.",
      },
    ],
    steps: {
      title: 'Come si costruisce un albero filogenetico molecolare',
      items: [
        'Si sceglie un gene presente in tutti gli organismi e lentamente variabile (es. rRNA della piccola subunità).',
        'Si sequenzia il gene in molte specie.',
        'Si allineano le sequenze e si contano le differenze.',
        'Più differenze = maggiore distanza evolutiva; si ricostruiscono i rami.',
        'Si radica l\'albero usando geni duplicati prima della divergenza dei domini.',
      ],
    },
    examples: [
      "Analogia: l'rRNA è come un \"orologio molecolare\" che ticchetta lentamente; contando le mutazioni si stima da quanto tempo due linee si sono separate.",
      "Un globulo rosso maturo umano non ha nucleo e non si divide, ma è comunque una cellula: deriva da una cellula precursore (eritroblasto) – conferma di omnis cellula e cellula.",
      "Un cristallo cresce e si \"riproduce\", ma non ha metabolismo né informazione ereditaria: non è vivo.",
    ],
    deepDive:
      "L'ipotesi dell'**eocita** (o Asgard) sostiene che gli eucarioti siano emersi dall'interno degli Archaea: nel 2015-2020 sono stati scoperti gli **archei di Asgard** (es. Lokiarchaeota), che possiedono geni per proteine simili ad actina, ESCRT e piccole GTPasi, tipiche degli eucarioti. In questo modello l'albero ha due domini primari (Bacteria e Archaea) e gli eucarioti sono una ramificazione chimerica derivata dall'unione di un archeo di Asgard e di un alfa-proteobatterio.",
    links: ['u1-procarioti', 'u1-eucarioti', 'u1-virus'],
    mistakes: [
      'Considerare i virus organismi viventi del tutto equivalenti alle cellule: non hanno metabolismo né ribosomi.',
      'Pensare che gli Archaea siano "batteri primitivi": sono un dominio distinto, più vicino agli eucarioti per trascrizione e traduzione.',
      'Attribuire la frase omnis cellula e cellula a Schwann: è di Virchow.',
    ],
    summary: [
      'Tre domini: Bacteria, Archaea, Eukarya, definiti dall\'rRNA.',
      'Teoria cellulare: tutti i viventi sono cellule, la cellula è l\'unità vitale, ogni cellula da cellula.',
      'Proprietà del vivente: organizzazione, metabolismo, omeostasi, riproduzione, ereditarietà, risposta, evoluzione.',
    ],
    flashcards: fc([
      ['Quali sono i tre domini della vita?', 'Bacteria (eubatteri), Archaea (archeobatteri), Eukarya (eucarioti).'],
      ['Quale molecola usò Woese per costruire l\'albero della vita?', "L'rRNA della piccola subunità ribosomiale (16S nei procarioti, 18S negli eucarioti)."],
      ['Enuncia i tre principi della teoria cellulare.', "1) Tutti gli organismi sono fatti di cellule; 2) la cellula è l'unità strutturale e funzionale della vita; 3) ogni cellula deriva da una cellula preesistente."],
      ['Chi formulò "omnis cellula e cellula"?', 'Rudolf Virchow (1855).'],
      ['Elenca le proprietà del vivente.', 'Organizzazione, metabolismo, omeostasi, riproduzione con ereditarietà, crescita, risposta agli stimoli, evoluzione.'],
      ['Perché i virus non sono nell\'albero dei tre domini?', 'Non sono cellule: non hanno ribosomi, né metabolismo proprio; si replicano solo dentro una cellula ospite.'],
    ]),
    quiz: [
      sq("Quale caratteristica avvicina gli Archaea agli eucarioti più che ai Bacteria?", ['Assenza di nucleo', 'Presenza di istoni e RNA polimerasi complessa', 'Presenza di peptidoglicano', 'DNA circolare'], 1, "Gli Archaea possiedono istoni e un'RNA polimerasi simile alla Pol II eucariotica; l'assenza di nucleo e il DNA circolare li accomunano invece ai batteri; il peptidoglicano è dei Bacteria.", 'confronto'),
      sq('Il principio "omnis cellula e cellula" significa che:', ['Ogni cellula contiene tutte le altre', 'Ogni cellula deriva da una cellula preesistente', 'Tutte le cellule sono uguali', 'Le cellule nascono dalla materia inorganica'], 1, 'Virchow: le cellule nascono solo dalla divisione di cellule preesistenti, negando la generazione spontanea.', 'definizione'),
      mq('Quali sono proprietà necessarie della materia vivente?', ['Metabolismo', 'Informazione ereditaria', 'Presenza di nucleo', 'Omeostasi'], [0, 1, 3], 'Il nucleo è assente nei procarioti, che sono perfettamente vivi.'),
      oq("Un cristallo di sale cresce in soluzione satura. Perché non lo consideriamo vivo?", "Perché la sua crescita è un semplice processo fisico di deposizione, senza metabolismo (non trasforma energia per mantenere l'ordine interno), senza informazione ereditaria codificata in acidi nucleici, senza omeostasi né capacità di evolvere per selezione.", 'La crescita da sola non basta: servono contemporaneamente tutte le proprietà del vivente.'),
    ],
    oral: [
      oral("Descrivi l'albero della vita e la teoria cellulare.", "L'albero della vita moderno, basato sul confronto dell'rRNA della piccola subunità ribosomiale (Woese), divide i viventi in tre domini: Bacteria, Archaea ed Eukarya. Bacteria e Archaea sono procarioti, ma gli Archaea condividono con gli eucarioti istoni, RNA polimerasi complessa e fattori di trascrizione simili. Tutti derivano da LUCA. La teoria cellulare (Schleiden, Schwann, Virchow) afferma che tutti gli organismi sono fatti di cellule, che la cellula è l'unità strutturale e funzionale della vita e che ogni cellula deriva da una cellula preesistente.", ['Tre domini', 'rRNA come marcatore', 'Tre principi della teoria cellulare', 'Omnis cellula e cellula'], ['Archaea più vicini agli eucarioti', 'LUCA', 'Virus fuori dall\'albero'], ['Dire che gli Archaea sono batteri', 'Confondere procariote con dominio']),
    ],
  },
  {
    id: 'u1-virus',
    unit: 1,
    title: 'I virus: struttura, classi e cicli replicativi',
    minutes: 40,
    covers: ['1.virus-gen', '1.virus-strutt', '1.virus-classi', '1.virus-litico', '1.virus-animale', '1.retrovirus', '1.virus-entrata'],
    diagram: 'retrovirus',
    intro:
      "Un virus è un **parassita endocellulare obbligato**: un pacchetto di informazione genetica (DNA **oppure** RNA) protetto da un rivestimento proteico, che può replicarsi solo sfruttando ribosomi, energia e enzimi di una cellula ospite. Capirli è fondamentale in medicina (infezioni, vaccini, terapia genica, oncogenesi).",
    sections: [
      {
        id: 'struttura',
        title: 'Struttura del virione',
        body:
          "Il **virione** (particella virale completa) è formato da:\n\n- **Acido nucleico**: DNA o RNA (mai entrambi), a singolo o doppio filamento, lineare o circolare, intero o segmentato (es. influenza: 8 segmenti di RNA).\n- **Capside**: involucro proteico formato da subunità ripetute (**capsomeri**). Simmetria **icosaedrica** (es. adenovirus) o **elicoidale** (es. virus del mosaico del tabacco). Capside + acido nucleico = **nucleocapside**.\n- **Involucro (envelope)**: presente solo nei virus **rivestiti**; è un doppio strato lipidico **derivato dalla membrana della cellula ospite**, in cui sono inserite glicoproteine virali (le \"spike\") che riconoscono il recettore cellulare.\n\nI virus rivestiti sono sensibili a detergenti, alcol e disidratazione (l'involucro si distrugge); i virus nudi sono più resistenti nell'ambiente (es. norovirus).",
        definitions: [
          { term: 'Virione', def: 'Particella virale completa e infettante, al di fuori della cellula.' },
          { term: 'Tropismo', def: 'Specificità di un virus per determinate cellule/tessuti, dovuta soprattutto alla presenza del recettore.' },
        ],
      },
      {
        id: 'classi',
        title: 'Classi di virus animali (classificazione di Baltimore)',
        body:
          "La classificazione di Baltimore raggruppa i virus in base a **come producono l'mRNA**, perché ogni virus deve generare un mRNA leggibile dai ribosomi dell'ospite.",
        table: {
          caption: 'Le 7 classi di Baltimore',
          head: ['Classe', 'Genoma', 'Come fa l\'mRNA', 'Esempi'],
          rows: [
            ['I', 'dsDNA', 'Trascrizione con RNA pol (spesso dell\'ospite)', 'Herpesvirus, adenovirus, papillomavirus'],
            ['II', 'ssDNA', 'Sintesi del filamento complementare → dsDNA → mRNA', 'Parvovirus'],
            ['III', 'dsRNA', 'RNA polimerasi RNA-dipendente virale', 'Rotavirus'],
            ['IV', 'ssRNA (+)', 'Il genoma È già mRNA', 'Poliovirus, coronavirus (SARS-CoV-2), HCV'],
            ['V', 'ssRNA (−)', 'RNA pol RNA-dip. portata nel virione', 'Influenza, morbillo, rabbia, Ebola'],
            ['VI', 'ssRNA (+) con DNA intermedio', 'Trascrittasi inversa → DNA integrato', 'Retrovirus (HIV)'],
            ['VII', 'dsDNA gapped con RNA intermedio', 'Trascrittasi inversa durante la replicazione', 'HBV (epatite B)'],
          ],
        },
      },
      {
        id: 'fagi',
        title: 'Batteriofagi: ciclo litico e lisogenico',
        body:
          "I **batteriofagi** (fagi) infettano i batteri. Il fago T4 o il fago λ (lambda) sono i modelli classici.\n\n**Ciclo litico**: adsorbimento alla parete → iniezione del DNA → presa del controllo del metabolismo (spesso degradazione del DNA batterico) → replicazione del genoma e sintesi delle proteine del capside → assemblaggio → **lisi** della cellula (enzimi come il lisozima fagico) con rilascio di centinaia di nuovi fagi.\n\n**Ciclo lisogenico** (fagi temperati come λ): il DNA fagico si **integra nel cromosoma batterico** come **profago** e viene replicato insieme a esso a ogni divisione, senza produrre virioni. Un repressore (cI in λ) mantiene silenti i geni litici. In condizioni di stress (es. danno al DNA da UV, che attiva RecA e porta alla degradazione del repressore) il profago si **induce**: si escinde e avvia il ciclo litico.\n\nLa lisogenia ha rilevanza medica: alcuni profagi portano geni di tossine (**conversione lisogenica**), es. la tossina difterica (*Corynebacterium diphtheriae*) e la tossina colerica.",
      },
      {
        id: 'animale',
        title: 'Il ciclo di un virus animale; entrata e uscita',
        body:
          "Fasi generali:\n\n- **Adsorbimento**: le proteine virali legano recettori specifici (es. gp120 di HIV con CD4 e corecettore CCR5/CXCR4; spike di SARS-CoV-2 con ACE2).\n- **Penetrazione**: (a) **fusione diretta** dell'involucro con la membrana plasmatica a pH neutro (HIV); (b) **endocitosi mediata da recettore**, spesso clatrina-dipendente, seguita da fusione o rottura dell'endosoma quando il pH acido cambia la conformazione delle proteine virali (influenza: emoagglutinina).\n- **Scapsidazione** (uncoating): liberazione del genoma.\n- **Sintesi** di mRNA, proteine e genomi (DNA virali in genere nel nucleo, RNA virali in genere nel citoplasma, con eccezioni come influenza).\n- **Assemblaggio** e **maturazione**.\n- **Uscita**: i virus nudi escono per **lisi** cellulare; i virus rivestiti per **gemmazione** (budding) dalla membrana plasmatica (o da membrane interne come RE/Golgi), acquisendo l'involucro, spesso con l'aiuto del sistema **ESCRT** della cellula. La gemmazione può non uccidere subito la cellula.",
      },
      {
        id: 'retro',
        title: 'Il ciclo di un retrovirus (HIV)',
        body:
          "I retrovirus hanno **due copie di RNA a singolo filamento (+)** e portano nel virione la **trascrittasi inversa** (DNA polimerasi RNA-dipendente), l'**integrasi** e la **proteasi**.\n\n1. gp120 lega CD4 + corecettore; gp41 media la fusione.\n2. Nel citoplasma la trascrittasi inversa copia l'RNA in **cDNA a doppio filamento** (ha anche attività RNasi H che degrada l'RNA stampo).\n3. Il DNA entra nel nucleo e l'**integrasi** lo inserisce nel genoma: **provirus**, fiancheggiato dalle **LTR** (Long Terminal Repeats), che contengono promotore/enhancer.\n4. La RNA polimerasi II dell'ospite trascrive il provirus; gli mRNA vengono tradotti in poliproteine (Gag, Pol, Env).\n5. Assemblaggio alla membrana, gemmazione, e **maturazione** grazie alla proteasi virale che taglia le poliproteine.\n\nLa trascrittasi inversa **non ha attività correttrice** → altissimo tasso di mutazione → variabilità e resistenza ai farmaci. Il provirus integrato rende l'infezione **permanente** (serbatoi latenti).",
        keyPoint: 'Retrovirus = RNA → DNA (trascrittasi inversa) → integrazione (integrasi) → provirus trascritto dalla RNA pol II.',
      },
    ],
    steps: {
      title: 'Ciclo di HIV passo per passo',
      items: ['Legame gp120–CD4 e corecettore', 'Fusione mediata da gp41', 'Retrotrascrizione RNA → dsDNA', 'Import nucleare e integrazione (provirus)', 'Trascrizione da LTR con RNA pol II', 'Traduzione di Gag, Gag-Pol, Env', 'Assemblaggio e gemmazione', 'Maturazione con la proteasi virale'],
    },
    examples: [
      "Analogia: un virus è come una chiavetta USB con un programma che, inserita in un computer, ordina alla stampante di stampare altre chiavette. Senza computer (cellula) la chiavetta non fa nulla.",
      "L'igiene delle mani con gel alcolico è molto efficace contro i virus rivestiti (influenza, coronavirus) ma meno contro i virus nudi (norovirus).",
      'Farmaci anti-HIV colpiscono ogni tappa: inibitori della trascrittasi inversa (zidovudina), dell\'integrasi (raltegravir), della proteasi, della fusione, antagonisti di CCR5 (maraviroc).',
    ],
    deepDive:
      "I **retrovirus endogeni** (HERV) costituiscono circa l'8% del genoma umano: sono provirus di antiche infezioni della linea germinale, oggi quasi tutti inattivi. Alcuni sono stati \"addomesticati\": la **sincitina**, essenziale per la formazione del sinciziotrofoblasto placentare, deriva da un gene env retrovirale. La trascrittasi inversa ha inoltre reso possibile la biologia molecolare moderna (cDNA, RT-PCR).",
    links: ['u2-genoma-umano', 'u5-endocitosi', 'u7-restrizione', 'u1-procarioti'],
    mistakes: [
      'Dire che un virus ha sia DNA sia RNA: ne ha uno solo (anche se i retrovirus passano per un intermedio a DNA nella cellula).',
      "Pensare che l'involucro sia prodotto dal virus: è membrana dell'ospite con glicoproteine virali.",
      'Confondere lisogenia (fagi, profago) con latenza dei virus animali (es. herpes nel ganglio, episoma non integrato).',
      'Credere che tutti i virus a RNA si replichino nel nucleo: la maggior parte (+ e −) replica nel citoplasma.',
    ],
    summary: [
      'Virus = acido nucleico (DNA o RNA) + capside ± involucro lipidico derivato dall\'ospite.',
      'Baltimore: 7 classi in base alla strategia per produrre mRNA.',
      'Fagi: ciclo litico (lisi) o lisogenico (profago integrato, inducibile).',
      'Entrata per fusione o endocitosi; uscita per lisi (nudi) o gemmazione (rivestiti).',
      'Retrovirus: trascrittasi inversa, integrasi, provirus con LTR, alta mutabilità.',
    ],
    flashcards: fc([
      ['Che cos\'è il capside?', 'Rivestimento proteico del genoma virale, formato da capsomeri, a simmetria icosaedrica o elicoidale.'],
      ['Da dove deriva l\'involucro dei virus rivestiti?', 'Dalle membrane della cellula ospite (plasmatica o interne), arricchite di glicoproteine virali, acquisite durante la gemmazione.'],
      ['Differenza tra ciclo litico e lisogenico?', 'Litico: replicazione e lisi della cellula. Lisogenico: genoma integrato come profago, replicato con il cromosoma, senza produzione di virioni finché non viene indotto.'],
      ['Quali enzimi porta HIV nel virione?', 'Trascrittasi inversa, integrasi, proteasi.'],
      ['Che cosa sono le LTR?', 'Long Terminal Repeats: sequenze ripetute alle estremità del provirus retrovirale, contengono promotore/enhancer e segnali per l\'integrazione.'],
      ['Recettore e corecettori di HIV?', 'CD4; corecettori CCR5 o CXCR4.'],
      ['Che cos\'è la conversione lisogenica?', 'Acquisizione di nuove caratteristiche (es. tossine) da parte di un batterio grazie ai geni di un profago (es. tossina difterica).'],
      ['Classe di Baltimore di SARS-CoV-2?', 'Classe IV: ssRNA a polarità positiva.'],
    ]),
    quiz: [
      sq('Un virus a RNA a polarità negativa deve necessariamente:', ['Integrarsi nel genoma ospite', 'Portare nel virione una RNA polimerasi RNA-dipendente', 'Usare la RNA polimerasi II dell\'ospite', 'Possedere trascrittasi inversa'], 1, 'Il genoma (−) non è traducibile e la cellula non possiede RNA pol RNA-dipendenti: il virus deve portarsene una per produrre gli mRNA (+).', 'ragionamento'),
      sq('Quale enzima retrovirale inserisce il DNA virale nel cromosoma?', ['Trascrittasi inversa', 'Proteasi', 'Integrasi', 'RNasi H'], 2, "L'integrasi catalizza l'inserzione del cDNA virale formando il provirus.", 'meccanismo'),
      mq('Quali affermazioni sui virus rivestiti sono corrette?', ['L\'involucro deriva dalle membrane dell\'ospite', 'Escono tipicamente per gemmazione', 'Sono più resistenti all\'alcol dei virus nudi', 'Possiedono glicoproteine virali sull\'involucro'], [0, 1, 3], "Sono MENO resistenti all'alcol e ai detergenti, che dissolvono il doppio strato lipidico."),
      sq('L\'induzione di un profago λ è tipicamente scatenata da:', ['Abbondanza di nutrienti', 'Danno al DNA (es. UV) che porta alla degradazione del repressore', 'Coniugazione', 'Aumento della temperatura a 20 °C'], 1, 'Il danno al DNA attiva RecA, che stimola l\'autoclivaggio del repressore cI: i geni litici vengono espressi.', 'meccanismo'),
      oq('Perché i farmaci antiretrovirali vengono usati in combinazione?', 'Perché la trascrittasi inversa non ha attività di correzione di bozze: il tasso di mutazione è altissimo e in ogni paziente compaiono rapidamente varianti resistenti a un singolo farmaco. Colpire contemporaneamente più bersagli (trascrittasi inversa, integrasi, proteasi) rende statisticamente improbabile che un virus abbia tutte le mutazioni di resistenza insieme.', 'Collega la biologia dell\'enzima alla terapia.'),
    ],
    oral: [
      oral('Descrivi il ciclo replicativo di un retrovirus.', "I retrovirus come HIV hanno un genoma di due copie di RNA (+) e un involucro con le glicoproteine gp120/gp41. gp120 lega CD4 e un corecettore (CCR5 o CXCR4) e gp41 media la fusione delle membrane. Nel citoplasma la trascrittasi inversa, con attività DNA polimerasica RNA- e DNA-dipendente e RNasi H, produce un DNA a doppio filamento. Questo entra nel nucleo e viene integrato dall'integrasi formando il provirus, fiancheggiato da LTR che contengono promotore e enhancer. La RNA polimerasi II cellulare trascrive il provirus; gli mRNA, spliced e non spliced, producono le poliproteine Gag, Gag-Pol ed Env. Le particelle si assemblano alla membrana, gemmano acquisendo l'involucro e maturano grazie alla proteasi virale. L'assenza di proofreading della trascrittasi inversa genera grande variabilità.", ['Genoma RNA (+) diploide', 'Trascrittasi inversa', 'Integrasi e provirus', 'Trascrizione con RNA pol II', 'Gemmazione e maturazione con proteasi'], ['LTR', 'gp120/CD4/CCR5', 'RNasi H', 'Alta mutabilità'], ['Dire che il virus porta la RNA polimerasi II', 'Confondere integrazione con lisogenia batterica']),
    ],
  },
  {
    id: 'u1-procarioti',
    unit: 1,
    title: 'La cellula procariotica e il trasferimento genico orizzontale',
    minutes: 35,
    covers: ['1.proc-strutt', '1.gram', '1.archei', '1.hgt'],
    intro:
      "I procarioti sono cellule **senza nucleo** e senza organelli delimitati da membrana. Sono piccoli (1-5 µm), si dividono per **scissione binaria** e hanno un genoma generalmente costituito da un cromosoma **circolare** (nucleoide), spesso accompagnato da **plasmidi**. Conoscere la loro parete spiega il funzionamento di molti antibiotici.",
    sections: [
      {
        id: 'strutture',
        title: 'Strutture della cellula batterica',
        body:
          "- **Membrana plasmatica**: doppio strato fosfolipidico; nei batteri svolge anche funzioni che negli eucarioti spettano ai mitocondri (catena respiratoria, sintesi di ATP).\n- **Parete cellulare**: di **peptidoglicano** (mureina), polimero di N-acetilglucosammina (NAG) e acido N-acetilmuramico (NAM) uniti da legami β(1→4) e reticolati da corti peptidi. Conferisce forma e resistenza alla pressione osmotica. Bersaglio di **penicilline** (inibiscono la transpeptidazione) e del **lisozima** (taglia i legami NAG–NAM).\n- **Membrana esterna** (solo Gram−): doppio strato asimmetrico con **lipopolisaccaride (LPS)** nel foglietto esterno; il lipide A è un'**endotossina**. Contiene **porine**.\n- **Capsula**: strato polisaccaridico esterno; protegge dalla fagocitosi (fattore di virulenza, es. pneumococco).\n- **Fimbrie** (pili comuni): corte, numerose, per l'adesione alle superfici e alle cellule ospiti.\n- **Pilo sessuale** (pilo F): per la coniugazione.\n- **Flagelli**: strutture proteiche (flagellina) che **ruotano** grazie a un motore alimentato dal **gradiente protonico** – completamente diversi dai flagelli eucariotici (microtubuli 9+2, battito con dineina e ATP).\n- **Ribosomi 70S** (30S + 50S), bersaglio di molti antibiotici (tetracicline, aminoglicosidi, macrolidi).",
      },
      {
        id: 'gram',
        title: 'Gram positivi e Gram negativi',
        body:
          "La **colorazione di Gram** (Christian Gram, 1884): 1) cristal-violetto; 2) **liquido di Lugol** (iodio, fissa il colorante formando complessi); 3) **decolorazione** con alcol/acetone; 4) **safranina** (contrasto).\n\nI **Gram+** hanno una parete di peptidoglicano **spessa** (20-80 nm) che trattiene il complesso cristal-violetto–iodio: appaiono **viola**. I **Gram−** hanno un peptidoglicano **sottile** nello spazio periplasmatico, sotto una membrana esterna che l'alcol danneggia: perdono il colorante e appaiono **rosa/rossi** per la safranina.",
        table: {
          caption: 'Confronto Gram+ / Gram−',
          head: ['Carattere', 'Gram+', 'Gram−'],
          rows: [
            ['Peptidoglicano', 'Spesso, molti strati', 'Sottile'],
            ['Membrana esterna', 'Assente', 'Presente, con LPS'],
            ['Acidi teicoici', 'Presenti', 'Assenti'],
            ['Spazio periplasmatico', 'Ridotto/assente', 'Presente'],
            ['Colore', 'Viola', 'Rosa'],
            ['Esempi', 'Staphylococcus, Streptococcus', 'E. coli, Salmonella, Neisseria'],
          ],
        },
      },
      {
        id: 'archei',
        title: 'Eubatteri e archeobatteri',
        body:
          "Gli **archei** sono procarioti ma hanno caratteristiche uniche:\n\n- lipidi di membrana con legami **etere** (non estere) tra glicerolo e catene **isoprenoidi** ramificate, talvolta formanti un **monostrato** (tetraeteri) resistentissimo al calore;\n- glicerolo in configurazione L (sn-glicerolo-1-fosfato), opposta a quella di batteri ed eucarioti;\n- **assenza di peptidoglicano** (alcuni hanno pseudopeptidoglicano o strati S proteici);\n- apparato di trascrizione e traduzione simile agli eucarioti.\n\nMolti sono **estremofili** (termofili, alofili, metanogeni), ma sono presenti anche in ambienti comuni e nell'intestino umano. Nessun archeo è un patogeno umano accertato.",
      },
      {
        id: 'hgt',
        title: 'Trasferimento genico orizzontale',
        body:
          "I batteri si riproducono asessualmente, ma possono **scambiarsi DNA tra cellule** (trasferimento orizzontale, non verticale da madre a figlia). Tre meccanismi:\n\n- **Trasformazione**: captazione di **DNA nudo** dall'ambiente da parte di cellule **competenti**, con integrazione per ricombinazione omologa. Scoperta da **Griffith** (1928) con lo pneumococco (ceppi S capsulati virulenti e R non capsulati); Avery, MacLeod e McCarty (1944) dimostrarono che il \"principio trasformante\" è il DNA.\n- **Coniugazione**: trasferimento di DNA tramite **contatto diretto** e **pilo sessuale**, da una cellula **F+** (con plasmide F) a una F−. Il plasmide F viene trasferito come singolo filamento e replicato in entrambe. Se F è integrato nel cromosoma (ceppi **Hfr**), può trasferire anche geni cromosomici.\n- **Trasduzione**: trasferimento mediato da un **batteriofago**. **Generalizzata**: per errore un fago impacchetta un frammento qualunque di DNA batterico. **Specializzata**: un profago escindendosi in modo impreciso porta con sé i geni adiacenti al suo sito d'integrazione.\n\n**Importanza biologica**: rapida diffusione di **resistenza agli antibiotici** (plasmidi R), di fattori di virulenza e di tossine; motore dell'evoluzione batterica.",
        keyPoint: 'Trasformazione = DNA libero; coniugazione = contatto e pilo; trasduzione = fago.',
      },
    ],
    steps: {
      title: 'Colorazione di Gram',
      items: ['Cristal-violetto: tutte le cellule si colorano di viola', 'Lugol: si forma il complesso cristal-violetto–iodio', 'Alcol/acetone: i Gram− perdono il colorante, i Gram+ lo trattengono', 'Safranina: i Gram− si colorano di rosa'],
    },
    examples: [
      "Analogia: la parete di peptidoglicano è come la rete di un pallone: senza la rete (penicillina), la camera d'aria (membrana) scoppia per la pressione osmotica.",
      'Lo shock settico da Gram− è legato al lipide A del LPS, riconosciuto dal recettore TLR4 dei macrofagi.',
      'Ceppi di Staphylococcus aureus resistenti alla meticillina (MRSA) acquisiscono il gene mecA per trasferimento orizzontale.',
    ],
    deepDive:
      "La **resistenza antibiotica** è un problema di sanità pubblica: plasmidi coniugativi possono portare più geni di resistenza su **trasposoni** e **integroni**, che li accumulano in cassette. Un singolo evento di coniugazione può quindi trasferire resistenza a più classi di antibiotici. Inoltre la ricombinazione batterica è sfruttata in laboratorio: la trasformazione di E. coli con plasmidi è la base del clonaggio molecolare e della produzione di insulina ricombinante.",
    links: ['u1-vita', 'u1-virus', 'u1-eucarioti', 'u3-operone-lac'],
    mistakes: [
      'Confondere fimbrie (adesione) e pili sessuali (coniugazione).',
      'Dire che i Gram− non hanno peptidoglicano: lo hanno, ma sottile.',
      'Pensare che il flagello batterico funzioni come quello eucariotico: ruota grazie al gradiente di H+, non batte con dineina e ATP.',
      'Chiamare la coniugazione "riproduzione sessuata": non produce nuovi individui.',
    ],
    summary: [
      'Procariote: niente nucleo, nucleoide circolare, ribosomi 70S, scissione binaria.',
      'Parete di peptidoglicano; Gram+ spessa (viola), Gram− sottile + membrana esterna con LPS (rosa).',
      'Archei: lipidi a legame etere, niente peptidoglicano, trascrizione simile agli eucarioti.',
      'Trasferimento orizzontale: trasformazione, coniugazione, trasduzione → diffusione delle resistenze.',
    ],
    flashcards: fc([
      ['Di che cosa è fatto il peptidoglicano?', 'Catene alternate di NAG e NAM legate β(1→4), reticolate da corti peptidi.'],
      ['Che cos\'è il LPS e dove si trova?', 'Lipopolisaccaride del foglietto esterno della membrana esterna dei Gram−; il lipide A è un\'endotossina.'],
      ['Perché i Gram+ restano viola?', 'Il peptidoglicano spesso trattiene il complesso cristal-violetto–iodio anche dopo la decolorazione.'],
      ['Che cosa sono le cellule Hfr?', 'Batteri con il plasmide F integrato nel cromosoma; durante la coniugazione trasferiscono anche geni cromosomici.'],
      ['Differenza tra trasduzione generalizzata e specializzata?', 'Generalizzata: qualsiasi frammento batterico impacchettato per errore (fago litico). Specializzata: solo geni adiacenti al sito d\'integrazione del profago (escissione imprecisa).'],
      ['Esperimento di Griffith?', 'Pneumococchi R vivi + S uccisi al calore → topo muore e si recuperano S vivi: trasformazione.'],
      ['Particolarità dei lipidi degli archei?', 'Legami etere, catene isoprenoidi, glicerolo L; a volte monostrati di tetraeteri.'],
    ]),
    quiz: [
      sq('Un antibiotico che inibisce la sintesi del peptidoglicano non agisce sulle cellule umane perché:', ['Le cellule umane hanno ribosomi 80S', 'Le cellule umane non hanno parete di peptidoglicano', 'Le cellule umane hanno la membrana esterna', 'Le cellule umane sono Gram+'], 1, 'Il bersaglio è assente negli eucarioti animali: tossicità selettiva.', 'ragionamento'),
      sq('Quale meccanismo richiede un contatto diretto tra due batteri?', ['Trasformazione', 'Trasduzione', 'Coniugazione', 'Scissione binaria'], 2, 'La coniugazione avviene tramite pilo sessuale e ponte di coniugazione.', 'confronto'),
      mq('Caratteristiche dei Gram negativi:', ['Membrana esterna con LPS', 'Spazio periplasmatico', 'Acidi teicoici abbondanti', 'Colorazione rosa al Gram'], [0, 1, 3], 'Gli acidi teicoici sono tipici della parete dei Gram+.'),
      sq('Il flagello batterico è azionato da:', ['Idrolisi di ATP da dineina', 'Gradiente protonico attraverso la membrana', 'Polimerizzazione di actina', 'GTP della tubulina'], 1, 'Il motore del flagello batterico usa la forza motrice protonica.', 'meccanismo'),
      oq('Perché il trasferimento genico orizzontale accelera la diffusione della resistenza agli antibiotici più delle sole mutazioni?', 'Perché permette di acquisire in un solo evento geni di resistenza già "collaudati" (spesso più geni insieme su plasmidi, trasposoni e integroni), anche da specie diverse, invece di attendere mutazioni casuali rare in ciascun lignaggio.', 'Il trasferimento orizzontale condivide innovazioni tra lignaggi.'),
    ],
    oral: [
      oral('Descrivi la parete batterica e la colorazione di Gram.', "La parete batterica è costituita da peptidoglicano, un polimero di NAG e NAM legati β(1→4) e reticolati da peptidi, che conferisce forma e resistenza osmotica. Nei Gram+ è spessa e contiene acidi teicoici; nei Gram− è sottile, nello spazio periplasmatico, ed è circondata da una membrana esterna asimmetrica con LPS e porine. Nella colorazione di Gram si usa cristal-violetto, poi Lugol che forma un complesso, quindi decolorazione con alcol: i Gram+ trattengono il complesso e appaiono viola, i Gram− lo perdono e si colorano di rosa con la safranina. La distinzione ha valore clinico per la scelta degli antibiotici e perché il lipide A dei Gram− è un'endotossina.", ['Composizione del peptidoglicano', 'Differenze Gram+/Gram−', 'Passaggi della colorazione', 'Membrana esterna e LPS'], ['Lisozima e penicilline', 'Acidi teicoici', 'Endotossina e shock settico'], ['Dire che i Gram− non hanno peptidoglicano', 'Invertire i colori']),
    ],
  },
  {
    id: 'u1-eucarioti',
    unit: 1,
    title: 'La cellula eucariotica: endomembrane, nucleo ed endosimbiosi',
    minutes: 30,
    covers: ['1.endomembrane', '1.nucleo-orig', '1.endosimbiosi', '1.pluricell'],
    diagram: 'cell',
    intro:
      "La cellula eucariotica è in media 10 volte più grande di una procariotica e circa 1000 volte più voluminosa. Per funzionare a queste dimensioni ha sviluppato la **compartimentazione**: membrane interne che creano ambienti chimici diversi (pH, enzimi, ioni) dove avvengono reazioni incompatibili tra loro.",
    sections: [
      {
        id: 'endomembrane',
        title: 'Il sistema delle endomembrane',
        body:
          "Comprende organelli **collegati tra loro direttamente o tramite vescicole**: **involucro nucleare**, **reticolo endoplasmatico** (RE ruvido e liscio), **apparato di Golgi**, **endosomi**, **lisosomi**, **vescicole** di secrezione e **membrana plasmatica**.\n\nIl lume di questi compartimenti è **topologicamente equivalente all'esterno della cellula**: una proteina nel lume del RE può raggiungere lo spazio extracellulare senza attraversare membrane, solo per gemmazione e fusione di vescicole.\n\n**Mitocondri** e **perossisomi** non fanno parte del sistema delle endomembrane in senso stretto: i mitocondri hanno origine endosimbiotica e ricevono proteine direttamente dal citosol; i perossisomi importano proteine dal citosol (anche se possono originarsi in parte dal RE).",
        keyPoint: 'Lume di RE, Golgi, endosomi e lisosomi = topologicamente "esterno" della cellula.',
      },
      {
        id: 'nucleo',
        title: 'Origine del nucleo',
        body:
          "Il modello più diffuso propone che l'involucro nucleare e il RE derivino da **invaginazioni della membrana plasmatica** di un procariote ancestrale, che avvolsero il cromosoma. A favore: l'involucro nucleare è una **doppia membrana in continuità con il RE**, con lo spazio perinucleare continuo con il lume del RE.\n\nVantaggi della separazione nucleo/citoplasma: separazione di **trascrizione** e **traduzione** nello spazio e nel tempo (possibile maturazione dell'mRNA, splicing), protezione del DNA, regolazione dell'accesso dei fattori al genoma tramite i pori nucleari.",
      },
      {
        id: 'endosimbiosi',
        title: "La teoria endosimbiotica (Lynn Margulis)",
        body:
          "I **mitocondri** derivano da un **alfa-proteobatterio** aerobio inglobato da una cellula ospite (di tipo archeale); i **cloroplasti** da un **cianobatterio** fotosintetico. Prove:\n\n- **doppia membrana** (l'interna deriva dal batterio, l'esterna ha porine come la membrana esterna dei Gram−);\n- **DNA circolare** proprio, non associato a istoni classici;\n- **ribosomi di tipo procariotico** (sensibili ad alcuni antibiotici, es. cloramfenicolo);\n- **divisione per scissione** simile alla scissione binaria (il mitocondrio non si forma ex novo);\n- la membrana interna contiene **cardiolipina**, lipide tipico dei batteri;\n- l'inizio della traduzione usa **N-formil-metionina**;\n- sequenze geniche filogeneticamente vicine agli alfa-proteobatteri.\n\nNel tempo, gran parte dei geni dell'endosimbionte è stata **trasferita al nucleo**: oggi il DNA mitocondriale umano codifica solo 13 proteine (della catena respiratoria), 22 tRNA e 2 rRNA.",
      },
      {
        id: 'pluri',
        title: 'Dagli unicellulari ai pluricellulari',
        body:
          "La pluricellularità è comparsa indipendentemente più volte. Nei metazoi richiede:\n\n- **adesione** stabile tra cellule (caderine) e con la **matrice extracellulare** (integrine, collagene);\n- **comunicazione** (segnali, recettori, giunzioni comunicanti);\n- **differenziamento**: cellule geneticamente identiche esprimono geni diversi grazie a regolazione genica ed epigenetica;\n- **divisione del lavoro** tra tessuti, con controllo della proliferazione e **morte cellulare programmata** (apoptosi) per eliminare cellule superflue o dannose.\n\nIl cancro può essere visto come una \"ribellione\" di cellule che perdono questi vincoli cooperativi.",
      },
    ],
    examples: [
      "Analogia: la cellula eucariotica è una fabbrica con reparti separati (nucleo = archivio progetti, RE = linea di montaggio, Golgi = reparto spedizioni, lisosomi = inceneritore, mitocondri = centrale elettrica).",
      "Le malattie mitocondriali si trasmettono per via materna perché i mitocondri dello zigote derivano dall'oocita: è un'eredità dell'antico endosimbionte.",
    ],
    deepDive:
      "Il costo energetico della complessità: secondo l'ipotesi di Lane e Martin, la disponibilità di molti mitocondri (ciascuno con il proprio piccolo genoma locale per controllare la catena respiratoria) ha permesso agli eucarioti di disporre di molta più energia per gene, rendendo sostenibili genomi grandi, proteine regolatrici complesse e quindi la complessità eucariotica. Senza endosimbiosi, probabilmente non ci sarebbe stata cellula eucariotica.",
    links: ['u5-smistamento', 'u5-mitocondri', 'u5-nucleo', 'u1-procarioti', 'u6-giunzioni'],
    mistakes: [
      'Includere mitocondri e perossisomi nel sistema delle endomembrane.',
      'Dire che il mitocondrio ha tutti i geni per le proprie proteine: la grande maggioranza è codificata nel nucleo e importata.',
      "Dire che il lume del RE è topologicamente equivalente al citosol: equivale all'esterno.",
    ],
    summary: [
      'Endomembrane: involucro nucleare, RE, Golgi, endosomi, lisosomi, vescicole, membrana plasmatica.',
      'Il nucleo deriva probabilmente da invaginazioni di membrana; doppia membrana continua con il RE.',
      'Mitocondri da alfa-proteobatteri (endosimbiosi): doppia membrana, DNA circolare, ribosomi procariotici, scissione.',
      'Pluricellularità: adesione, comunicazione, differenziamento, apoptosi.',
    ],
    flashcards: fc([
      ['Quali organelli fanno parte del sistema delle endomembrane?', 'Involucro nucleare, RE, Golgi, endosomi, lisosomi, vescicole, membrana plasmatica.'],
      ['Elenca 4 prove della teoria endosimbiotica.', 'Doppia membrana, DNA circolare proprio, ribosomi di tipo procariotico, divisione per scissione (anche cardiolipina, fMet).'],
      ['Da quale batterio derivano i mitocondri?', 'Da un alfa-proteobatterio aerobio.'],
      ['Che cosa codifica il DNA mitocondriale umano?', '13 proteine della fosforilazione ossidativa, 22 tRNA, 2 rRNA.'],
      ['Perché il lume del RE equivale all\'esterno della cellula?', 'Perché, per gemmazione e fusione di vescicole, il contenuto del lume raggiunge l\'esterno senza attraversare membrane.'],
    ]),
    quiz: [
      sq('Quale organello NON appartiene al sistema delle endomembrane?', ['Apparato di Golgi', 'Lisosoma', 'Mitocondrio', 'Reticolo endoplasmatico'], 2, 'Il mitocondrio ha origine endosimbiotica e importa proteine direttamente dal citosol.', 'definizione'),
      mq('Quali sono prove a favore dell\'origine endosimbiotica dei mitocondri?', ['Presenza di un genoma circolare', 'Ribosomi simili a quelli batterici', 'Presenza di una sola membrana', 'Divisione per scissione'], [0, 1, 3], 'I mitocondri hanno due membrane, non una.'),
      sq('La continuità tra spazio perinucleare e lume del RE suggerisce che:', ['Il nucleo derivi dall\'endosimbiosi', "L'involucro nucleare e il RE siano un unico sistema membranoso", 'I pori nucleari siano assenti', 'Il nucleo sia privo di membrana'], 1, "La membrana nucleare esterna è in continuità con il RE ruvido.", 'ragionamento'),
      oq('Perché la separazione tra nucleo e citoplasma è considerata un vantaggio per la regolazione genica?', "Perché separa trascrizione e traduzione: l'mRNA può essere maturato (capping, splicing, poliadenilazione, splicing alternativo) e controllato prima di essere esportato e tradotto; inoltre l'accesso dei fattori di trascrizione al DNA può essere regolato tramite il trasporto attraverso i pori nucleari.", 'Collega compartimentazione e controllo dell\'espressione genica.'),
    ],
    oral: [
      oral("Esponi la teoria endosimbiotica.", "La teoria endosimbiotica, sviluppata da Lynn Margulis, propone che mitocondri e cloroplasti derivino da procarioti inglobati da una cellula ospite: un alfa-proteobatterio aerobio per i mitocondri e un cianobatterio per i cloroplasti. Le prove sono la doppia membrana, il DNA circolare proprio, ribosomi di tipo procariotico sensibili ad antibiotici, la divisione per scissione, la presenza di cardiolipina nella membrana interna e la vicinanza filogenetica delle sequenze. Nel tempo, la maggior parte dei geni dell'endosimbionte è stata trasferita al nucleo: il DNA mitocondriale umano codifica 13 proteine, 22 tRNA e 2 rRNA, e il resto delle proteine mitocondriali è importato dal citosol tramite i traslocatori TOM e TIM.", ['Origine da alfa-proteobatterio', 'Prove principali', 'Trasferimento genico al nucleo'], ['Cardiolipina', 'Importazione TOM/TIM', 'Eredità materna'], ['Dire che il mitocondrio è autonomo geneticamente']),
    ],
  },
  {
    id: 'u1-carbo-lipidi',
    unit: 1,
    title: 'Carboidrati, lipidi e basi del metabolismo',
    minutes: 35,
    covers: ['1.carboidrati', '1.lipidi', '1.metabolismo'],
    intro:
      "Le macromolecole biologiche si costruiscono unendo monomeri con **reazioni di condensazione** (che liberano acqua) e si demoliscono con **reazioni di idrolisi** (che consumano acqua). Carboidrati e lipidi sono le principali riserve energetiche, ma hanno anche ruoli strutturali e di segnalazione.",
    sections: [
      {
        id: 'carbo',
        title: 'Zuccheri e carboidrati',
        body:
          "I **monosaccaridi** hanno formula (CH₂O)n, un gruppo carbonilico (aldeide → **aldosi**, chetone → **chetosi**) e più gruppi ossidrilici. Esempi: **glucosio** (aldoesoso), **fruttosio** (chetoesoso), **ribosio** e **desossiribosio** (aldopentosi degli acidi nucleici). In soluzione si ciclizzano formando anelli con anomeri **α** e **β**.\n\nIl **legame glicosidico** unisce due monosaccaridi per condensazione: **disaccaridi** (saccarosio = glucosio + fruttosio; lattosio = galattosio + glucosio, β1→4; maltosio = glucosio + glucosio, α1→4).\n\n**Polisaccaridi**:\n- **Glicogeno** (animali, fegato e muscolo): glucosio α1→4 con ramificazioni α1→6 molto frequenti.\n- **Amido** (piante): amilosio lineare α1→4 e amilopectina ramificata.\n- **Cellulosa**: glucosio **β1→4**, catene lineari che formano fibre rigide; l'uomo non ha enzimi per idrolizzarla.\n- **Chitina**: N-acetilglucosammina β1→4 (esoscheletro artropodi, parete dei funghi).\n- **Glicosaminoglicani** (GAG): unità disaccaridiche ripetute, cariche negativamente, nella matrice extracellulare (acido ialuronico).\n\nGli oligosaccaridi legati a proteine e lipidi formano il **glicocalice** e partecipano al riconoscimento cellulare (es. antigeni del sistema AB0).",
      },
      {
        id: 'lipidi',
        title: 'I lipidi',
        body:
          "Molecole **idrofobiche** o **anfipatiche**, insolubili in acqua.\n\n- **Acidi grassi**: catena idrocarburica + gruppo carbossilico. **Saturi** (nessun doppio legame, catene diritte, solidi a temperatura ambiente) o **insaturi** (doppi legami cis che piegano la catena e aumentano la fluidità).\n- **Triacilgliceroli** (trigliceridi): glicerolo esterificato con 3 acidi grassi; riserva energetica principale (≈ 9 kcal/g, contro ≈ 4 per carboidrati e proteine) negli adipociti.\n- **Fosfolipidi** (glicerofosfolipidi): glicerolo + 2 acidi grassi + gruppo fosfato legato a una testa polare (colina, etanolammina, serina, inositolo). Sono **anfipatici**: in acqua formano spontaneamente **doppi strati** → base delle membrane.\n- **Sfingolipidi**: basati sulla sfingosina (sfingomielina, glicolipidi come cerebrosidi e gangliosidi).\n- **Steroidi**: quattro anelli fusi. Il **colesterolo** modula la fluidità di membrana ed è precursore di ormoni steroidei (cortisolo, estrogeni, testosterone), acidi biliari e vitamina D.\n- **Isoprenoidi**: derivati dell'isoprene (farnesile e geranilgeranile, che ancorano proteine alle membrane).\n- **Eicosanoidi** (prostaglandine, leucotrieni) derivati dall'acido arachidonico: molecole segnale.",
      },
      {
        id: 'metabolismo',
        title: 'Basi del metabolismo',
        body:
          "Il **metabolismo** è l'insieme delle reazioni chimiche cellulari, organizzate in **vie metaboliche** catalizzate da enzimi.\n\n- **Catabolismo**: demolizione di molecole complesse in molecole semplici, con **rilascio di energia** (esoergonico), in parte conservata come **ATP** e come potere riducente (NADH, FADH₂). Es.: glicolisi, ossidazione degli acidi grassi.\n- **Anabolismo**: sintesi di molecole complesse da precursori semplici, **richiede energia** (endoergonico) e potere riducente (NADPH). Es.: sintesi proteica, gluconeogenesi, sintesi degli acidi grassi.\n\nLe reazioni endoergoniche avvengono perché sono **accoppiate** all'idrolisi dell'ATP (ΔG° ≈ −30,5 kJ/mol per ATP → ADP + Pi).\n\n**Condensazione** (o disidratazione): unione di due monomeri con eliminazione di una molecola d'acqua (legame glicosidico, peptidico, fosfodiestereo, estereo). **Idrolisi**: rottura di un legame con l'aggiunta di una molecola d'acqua (digestione, degradazione lisosomiale).",
        keyPoint: 'Condensazione costruisce (− H₂O); idrolisi demolisce (+ H₂O).',
      },
    ],
    examples: [
      "Analogia: il glicogeno è un albero con moltissimi rami: ogni estremità è un punto da cui la glicogeno fosforilasi può staccare glucosio, quindi l'energia si mobilita velocemente.",
      'L\'intolleranza al lattosio deriva dal calo dell\'enzima lattasi, che idrolizza il legame β1→4 tra galattosio e glucosio.',
      'Le margarine idrogenate contengono grassi trans, che si impacchettano come i saturi e aumentano il rischio cardiovascolare.',
    ],
    deepDive:
      "I **fosfoinositidi** (fosfatidilinositolo fosforilato in posizione 3, 4 e/o 5 dell'anello) sono pochi in quantità ma fondamentali come \"etichette\" di identità delle membrane (PI4P nel Golgi, PI3P negli endosomi precoci, PI(4,5)P₂ nella membrana plasmatica) e come precursori di secondi messaggeri (IP₃ e DAG). Li ritroverai nel traffico vescicolare e nella segnalazione.",
    links: ['u5-membrane', 'u1-proteine', 'u5-energetica', 'u6-gpcr'],
    mistakes: [
      'Confondere legami α (amido, glicogeno, digeribili) e β (cellulosa, non digeribile dall\'uomo).',
      'Dire che i fosfolipidi sono completamente idrofobici: sono anfipatici.',
      'Pensare che l\'idrolisi costruisca polimeri: li demolisce.',
    ],
    summary: [
      'Monosaccaridi → disaccaridi e polisaccaridi via legame glicosidico (condensazione).',
      'Glicogeno e amido (α) per riserva; cellulosa e chitina (β) strutturali.',
      'Lipidi: acidi grassi, trigliceridi (riserva), fosfolipidi e sfingolipidi (membrane), steroidi (colesterolo), isoprenoidi.',
      'Catabolismo libera energia (ATP, NADH); anabolismo la consuma (ATP, NADPH).',
    ],
    flashcards: fc([
      ['Differenza tra condensazione e idrolisi?', 'Condensazione: unisce monomeri liberando H₂O. Idrolisi: rompe un legame consumando H₂O.'],
      ['Che legame ha la cellulosa?', 'β(1→4) tra unità di glucosio.'],
      ['Struttura del glicogeno?', 'Glucosio α1→4 con ramificazioni α1→6 frequenti.'],
      ['Perché i fosfolipidi formano doppi strati?', 'Sono anfipatici: teste polari verso l\'acqua, code idrofobiche nascoste all\'interno.'],
      ['Funzioni del colesterolo?', 'Modula la fluidità di membrana; precursore di ormoni steroidei, acidi biliari, vitamina D.'],
      ['Catabolismo vs anabolismo?', 'Catabolismo: demolizione, libera energia. Anabolismo: sintesi, consuma energia (ATP, NADPH).'],
    ]),
    quiz: [
      sq('La sintesi di un polisaccaride da monomeri di glucosio è un esempio di:', ['Idrolisi e catabolismo', 'Condensazione e anabolismo', 'Idrolisi e anabolismo', 'Condensazione e catabolismo'], 1, 'Si formano legami liberando acqua (condensazione) e si costruiscono molecole complesse (anabolismo).', 'definizione'),
      sq('Gli acidi grassi insaturi cis aumentano la fluidità delle membrane perché:', ['Sono più corti', 'I doppi legami creano pieghe che ostacolano l\'impaccamento', 'Sono carichi', 'Formano legami idrogeno con l\'acqua'], 1, 'Le pieghe impediscono l\'impaccamento stretto delle code.', 'meccanismo'),
      mq('Quali molecole derivano dal colesterolo?', ['Cortisolo', 'Acidi biliari', 'Vitamina D', 'Prostaglandine'], [0, 1, 2], 'Le prostaglandine derivano dall\'acido arachidonico (eicosanoidi).'),
      oq('Perché l\'organismo conserva energia soprattutto come trigliceridi e non come glicogeno?', 'I trigliceridi sono più ridotti (≈ 9 kcal/g contro ≈ 4) e sono anidri, mentre il glicogeno è idratato (lega circa 2-3 g di acqua per g): a parità di energia, i grassi pesano molto meno. Il glicogeno resta utile come riserva a mobilizzazione rapida.', 'Ragiona su densità energetica e idratazione.'),
    ],
    oral: [
      oral('Classifica i lipidi e descrivine le funzioni.', "I lipidi sono molecole idrofobiche o anfipatiche. Gli acidi grassi possono essere saturi o insaturi; i trigliceridi, esteri di glicerolo con tre acidi grassi, sono la riserva energetica principale. I fosfolipidi, con glicerolo, due acidi grassi e una testa fosfato polare, sono anfipatici e formano il doppio strato delle membrane; gli sfingolipidi derivano dalla sfingosina. Gli steroidi come il colesterolo regolano la fluidità di membrana e sono precursori di ormoni, acidi biliari e vitamina D. Gli isoprenoidi ancorano proteine alle membrane e gli eicosanoidi sono molecole segnale.", ['Acidi grassi saturi/insaturi', 'Trigliceridi come riserva', 'Fosfolipidi anfipatici e membrane', 'Colesterolo e derivati'], ['Sfingolipidi', 'Isoprenilazione', 'Eicosanoidi'], ['Dire che i lipidi sono polimeri di monomeri ripetuti come le proteine']),
    ],
  },
  {
    id: 'u1-proteine',
    unit: 1,
    title: 'Proteine, enzimi e modificazioni post-traduzionali',
    minutes: 45,
    covers: ['1.amminoacidi', '1.struttura-prot', '1.enzimi', '1.ptm'],
    intro:
      "Le proteine sono le macchine della cellula: catalizzano reazioni, trasportano molecole, costituiscono strutture, ricevono e trasmettono segnali. La loro funzione dipende dalla **forma tridimensionale**, determinata dalla sequenza di amminoacidi e regolata da modificazioni chimiche reversibili.",
    sections: [
      {
        id: 'aa',
        title: 'Amminoacidi e legame peptidico',
        body:
          "Un **α-amminoacido** ha un carbonio α legato a un gruppo **amminico**, un gruppo **carbossilico**, un idrogeno e una **catena laterale (R)**. Le proteine usano **20 amminoacidi standard** (forma L), classificati per la catena R: **apolari** (Gly, Ala, Val, Leu, Ile, Met, Phe, Trp, Pro), **polari non carichi** (Ser, Thr, Cys, Asn, Gln, Tyr), **basici** (+: Lys, Arg, His) e **acidi** (−: Asp, Glu). A pH fisiologico sono **zwitterioni**.\n\nIl **legame peptidico** si forma per **condensazione** tra il carbossile di un amminoacido e l'ammino del successivo. È **planare e rigido** (carattere parziale di doppio legame per risonanza), in configurazione **trans**; la rotazione è possibile solo attorno ai legami del Cα (angoli φ e ψ). Una catena ha un'estremità **N-terminale** e una **C-terminale**.",
      },
      {
        id: 'struttura',
        title: 'I livelli di struttura, domini e siti attivi',
        body:
          "- **Primaria**: sequenza lineare di amminoacidi (determinata dal gene).\n- **Secondaria**: ripiegamenti locali stabilizzati da **legami idrogeno tra atomi dello scheletro** (C=O e N–H): **α-elica** e **foglietto β** (paralleli o antiparalleli), più anse e ripiegamenti.\n- **Terziaria**: struttura 3D di una catena, stabilizzata dalle interazioni tra catene laterali: **effetto idrofobico**, legami idrogeno, ponti salini, forze di van der Waals e **ponti disolfuro** (Cys–Cys, soprattutto in proteine extracellulari).\n- **Quaternaria**: associazione di più subunità (es. emoglobina α₂β₂).\n\nUn **dominio** è una porzione della proteina che si ripiega autonomamente in una struttura compatta e spesso ha una funzione propria (es. dominio SH2, che lega fosfotirosine; dominio chinasico; dominio di legame al DNA a dita di zinco). Le proteine sono spesso **modulari**: combinazioni diverse degli stessi domini generano funzioni nuove.\n\nIl **sito attivo** (negli enzimi) o **sito di legame** è una tasca formata da residui anche lontani nella sequenza primaria ma vicini nella struttura terziaria, complementare al substrato/ligando. Il principio di **Anfinsen**: la sequenza primaria contiene l'informazione per il ripiegamento.",
      },
      {
        id: 'enzimi',
        title: 'Gli enzimi',
        body:
          "Gli enzimi sono catalizzatori (per lo più proteici; esistono anche RNA catalitici, i ribozimi) che **abbassano l'energia di attivazione** senza modificare il ΔG né l'equilibrio della reazione, e senza essere consumati. Sono **specifici** per il substrato (modello dell'**adattamento indotto**: il sito attivo cambia forma legando il substrato).\n\nConcetti cinetici: la velocità aumenta con [S] fino a **Vmax** (saturazione); **Km** = [S] alla quale v = Vmax/2 (indice inverso dell'affinità). Gli enzimi sono regolati da **inibitori** (competitivi, non competitivi), **regolazione allosterica**, **modificazioni covalenti** e quantità (sintesi/degradazione). Molti richiedono **cofattori** (ioni metallici) o **coenzimi** (derivati vitaminici: NAD⁺, FAD, CoA).\n\n**Classi di enzimi \"che scrivono e cancellano\" segnali** (coppie antagoniste):\n\n- **Chinasi / fosfatasi**: le chinasi trasferiscono un fosfato dall'ATP a Ser, Thr o Tyr; le fosfatasi lo rimuovono per idrolisi.\n- **Ubiquitina ligasi (E3) / deubiquitinasi (DUB)**: aggiungono/rimuovono ubiquitina sulle lisine.\n- **Acetiltransferasi (HAT, KAT) / deacetilasi (HDAC, sirtuine)**: aggiungono/rimuovono gruppi acetile sulle lisine (es. istoni).\n\nLe sei classi IUBMB: ossidoreduttasi, transferasi (es. chinasi), idrolasi (es. fosfatasi, proteasi), liasi, isomerasi, ligasi.",
        table: {
          caption: 'Coppie enzimatiche antagoniste',
          head: ['Scrittore', 'Cancellatore', 'Modifica', 'Residuo'],
          rows: [
            ['Chinasi', 'Fosfatasi', 'Fosfato', 'Ser, Thr, Tyr'],
            ['E1-E2-E3 ubiquitina ligasi', 'Deubiquitinasi (DUB)', 'Ubiquitina', 'Lys'],
            ['Acetiltransferasi (HAT/KAT)', 'Deacetilasi (HDAC, sirtuine)', 'Acetile', 'Lys'],
          ],
        },
      },
      {
        id: 'ptm',
        title: 'Modificazioni post-traduzionali (PTM)',
        body:
          "Le PTM ampliano enormemente la diversità funzionale del proteoma:\n\n- **Fosforilazione** (Ser/Thr/Tyr): aggiunge due cariche negative; cambia conformazione, attività, interazioni (domini SH2 riconoscono pTyr) e localizzazione. Reversibile e rapidissima: la PTM di segnalazione per eccellenza.\n- **Acetilazione** (Lys, e N-terminale): **neutralizza la carica positiva** della lisina. Sugli istoni allenta l'interazione con il DNA → cromatina più aperta → trascrizione favorita. Modifica anche proteine non istoniche (p53, tubulina).\n- **Glicosilazione**: aggiunta di oligosaccaridi. **N-glicosilazione** sull'azoto di **Asn** (nella sequenza Asn-X-Ser/Thr), inizia co-traduzionalmente nel **RE**; **O-glicosilazione** su Ser/Thr, prevalentemente nel **Golgi**. Funzioni: ripiegamento e controllo di qualità, stabilità, riconoscimento, smistamento (mannosio-6-fosfato).\n- **Aggiunta di lipidi** (lipidazione): **miristoilazione** (acido miristico C14 su Gly N-terminale), **palmitoilazione** (C16 su Cys, reversibile), **prenilazione** (farnesile C15 o geranilgeranile C20 su Cys C-terminale, es. Ras, Rab), **ancora GPI** (glicosilfosfatidilinositolo, sul versante extracellulare). Ancorano le proteine alle membrane.\n- Altre: **ubiquitinazione** (degradazione o segnalazione), **SUMOilazione**, **metilazione**, **taglio proteolitico** (zimogeni, es. pro-insulina → insulina).",
      },
    ],
    steps: {
      title: 'Catalisi enzimatica',
      items: ['Il substrato si lega al sito attivo (adattamento indotto)', 'Si forma il complesso enzima-substrato', 'Lo stato di transizione è stabilizzato: si abbassa l\'energia di attivazione', 'Si forma il prodotto', 'Il prodotto si stacca e l\'enzima torna libero'],
    },
    examples: [
      'Analogia: chinasi e fosfatasi sono come un interruttore della luce: una accende (aggiunge fosfato), l\'altra spegne. La cellula regola la stanza modulando entrambe.',
      'Nell\'anemia falciforme la sostituzione Glu → Val in posizione 6 della β-globina (struttura primaria) crea una zona idrofobica che fa polimerizzare l\'emoglobina deossigenata.',
      'Il farmaco imatinib inibisce la chinasi BCR-ABL nella leucemia mieloide cronica occupando il sito di legame dell\'ATP.',
    ],
    deepDive:
      "Il concetto di \"**codice delle PTM**\": combinazioni di modificazioni su una stessa proteina (es. coda di p53 o degli istoni) vengono lette da **domini lettori** specifici: i **bromodomini** leggono le lisine acetilate, i **cromodomini** le lisine metilate, i domini **SH2** e **PTB** le fosfotirosine, i domini **14-3-3** le fosfoserine. Scrittori, cancellatori e lettori sono un paradigma che ritroverai in epigenetica e segnalazione.",
    links: ['u3-folding-degradazione', 'u2-cromatina', 'u6-rtk', 'u5-re-golgi'],
    mistakes: [
      'Dire che la struttura secondaria è stabilizzata dalle catene laterali: è stabilizzata da legami H dello scheletro.',
      'Pensare che un enzima sposti l\'equilibrio di una reazione: aumenta solo la velocità.',
      "Confondere N-glicosilazione (Asn, RE) e O-glicosilazione (Ser/Thr, Golgi).",
      'Ritenere che l\'acetilazione aggiunga cariche: neutralizza la carica positiva della lisina.',
    ],
    summary: [
      '20 amminoacidi L, uniti da legami peptidici planari (condensazione).',
      'Strutture: primaria, secondaria (α-elica, β), terziaria, quaternaria; domini modulari; siti attivi.',
      'Enzimi abbassano l\'energia di attivazione; Km e Vmax; regolazione allosterica e covalente.',
      'Coppie scrittore/cancellatore: chinasi/fosfatasi, E3/DUB, HAT/HDAC.',
      'PTM: fosforilazione, acetilazione, glicosilazione (N nel RE, O nel Golgi), lipidazione.',
    ],
    flashcards: fc([
      ['Che cosa stabilizza la struttura secondaria?', 'Legami idrogeno tra C=O e N–H dello scheletro peptidico.'],
      ['Che cos\'è un dominio proteico?', 'Regione che si ripiega autonomamente in una struttura compatta, spesso con funzione propria.'],
      ['Che cosa fanno chinasi e fosfatasi?', 'Le chinasi trasferiscono il fosfato γ dell\'ATP su Ser/Thr/Tyr; le fosfatasi lo rimuovono per idrolisi.'],
      ['Effetto dell\'acetilazione degli istoni?', 'Neutralizza la carica + delle lisine, riduce l\'affinità per il DNA e favorisce una cromatina aperta e trascrivibile.'],
      ['Dove inizia la N-glicosilazione e su quale residuo?', 'Nel RE, co-traduzionalmente, sull\'Asn della sequenza Asn-X-Ser/Thr.'],
      ['Tipi di lipidazione?', 'Miristoilazione (Gly N-term), palmitoilazione (Cys, reversibile), prenilazione (farnesile/geranilgeranile su Cys C-term), ancora GPI.'],
      ['Che cosa indica la Km?', 'La concentrazione di substrato a cui v = Vmax/2; Km bassa = alta affinità.'],
      ['Coppia enzimatica per l\'ubiquitina?', 'Ubiquitina ligasi (sistema E1-E2-E3) e deubiquitinasi (DUB).'],
    ]),
    quiz: [
      sq('Il legame peptidico è planare perché:', ['Contiene un ponte disolfuro', 'Ha parziale carattere di doppio legame per risonanza', 'È un legame ionico', 'È stabilizzato dalle catene laterali'], 1, 'La risonanza tra C=O e C–N impedisce la rotazione.', 'meccanismo'),
      sq('Un enzima:', ['Aumenta il ΔG della reazione', 'Sposta l\'equilibrio verso i prodotti', 'Abbassa l\'energia di attivazione', 'Viene consumato nella reazione'], 2, 'L\'enzima accelera la reazione senza modificarne termodinamica ed equilibrio.', 'definizione'),
      mq('Quali sono modificazioni post-traduzionali che ancorano proteine alle membrane?', ['Prenilazione', 'Palmitoilazione', 'Fosforilazione', 'Ancora GPI'], [0, 1, 3], 'La fosforilazione modifica la carica, non ancora a membrana.'),
      sq('Una mutazione che sostituisce la Ser bersaglio di una chinasi con un Asp (carico −) può:', ['Rendere la proteina sempre "come defosforilata"', 'Mimare la fosforilazione costitutiva', 'Impedire la glicosilazione', 'Aumentare l\'acetilazione'], 1, 'L\'Asp/Glu introduce una carica negativa simile al fosfato: mutazione "fosfomimetica".', 'ragionamento'),
      oq("Perché le cellule usano coppie di enzimi antagonisti (chinasi/fosfatasi, HAT/HDAC) invece di modificazioni irreversibili?", "Perché la reversibilità permette di accendere e spegnere rapidamente un segnale, di regolarne l'ampiezza e la durata, e di integrare informazioni diverse: lo stato della proteina è il bilancio dinamico tra scrittura e cancellazione, regolabile agendo su uno solo dei due enzimi.", 'Pensa a un interruttore e a un termostato.'),
    ],
    oral: [
      oral('Descrivi le modificazioni post-traduzionali delle proteine.', "Le modificazioni post-traduzionali sono aggiunte chimiche o tagli che modificano una proteina dopo (o durante) la sintesi. La fosforilazione, catalizzata da chinasi e rimossa da fosfatasi, aggiunge fosfato a Ser, Thr o Tyr e regola attività e interazioni: è centrale nella segnalazione. L'acetilazione delle lisine, ad opera di acetiltransferasi e rimossa da deacetilasi, neutralizza la carica positiva: sugli istoni apre la cromatina. La glicosilazione può essere N-legata sull'Asn, iniziata nel RE e importante per il ripiegamento con calnexina e calreticulina, oppure O-legata su Ser/Thr nel Golgi. L'aggiunta di lipidi, come miristoilazione, palmitoilazione, prenilazione e ancore GPI, ancora le proteine alle membrane. Altre PTM sono l'ubiquitinazione, che marca le proteine per il proteasoma, la SUMOilazione e i tagli proteolitici.", ['Fosforilazione', 'Acetilazione', 'Glicosilazione N e O', 'Lipidazione', 'Reversibilità e coppie enzimatiche'], ['Domini lettori (SH2, bromodomini)', 'Ubiquitinazione', 'Zimogeni'], ['Dire che la glicosilazione avviene nel citosol (per la N-glicosilazione classica)']),
    ],
  },
  {
    id: 'u1-acidi-nucleici',
    unit: 1,
    title: 'Nucleotidi, DNA e RNA',
    minutes: 35,
    covers: ['1.nucleotidi', '1.watson-crick', '1.rna'],
    diagram: 'dna',
    intro:
      "Gli acidi nucleici custodiscono e trasmettono l'informazione genetica. Il DNA è l'archivio stabile; gli RNA sono copie di lavoro, adattatori, componenti catalitici e regolatori.",
    sections: [
      {
        id: 'nucleotidi',
        title: 'I nucleotidi',
        body:
          "Un **nucleotide** = **base azotata** + **zucchero pentoso** + uno o più **gruppi fosfato**. Senza fosfato si parla di **nucleoside**.\n\n- Basi **puriniche** (due anelli): **adenina (A)** e **guanina (G)**.\n- Basi **pirimidiniche** (un anello): **citosina (C)**, **timina (T, solo DNA)**, **uracile (U, solo RNA)**.\n- Zucchero: **desossiribosio** nel DNA (manca l'OH in 2'), **ribosio** nel RNA (OH in 2', che rende l'RNA più reattivo e soggetto a idrolisi).\n\nI nucleotidi sono legati da **legami fosfodiesterei** tra il 3'-OH di uno zucchero e il fosfato in 5' del successivo: la catena ha quindi una **polarità 5'→3'**.\n\nI nucleotidi hanno anche altri ruoli: **ATP/GTP** (energia), **cAMP/cGMP** (secondi messaggeri), coenzimi (**NAD⁺, FAD, CoA**).",
      },
      {
        id: 'dna',
        title: 'Il modello di Watson e Crick',
        body:
          "Nel 1953 Watson e Crick, usando i dati di diffrazione a raggi X di **Rosalind Franklin** e Wilkins e le regole di **Chargaff** (A = T, G = C), proposero la **doppia elica**:\n\n- due filamenti **antiparalleli** (uno 5'→3', l'altro 3'→5') avvolti in un'elica **destrorsa** (forma B);\n- scheletro zucchero-fosfato all'**esterno**, basi all'**interno**;\n- appaiamento **complementare**: **A=T con 2 legami idrogeno**, **G≡C con 3 legami idrogeno** (le coppie GC sono più stabili);\n- diametro ≈ **2 nm**, ≈ **10,5 coppie di basi per giro**, passo ≈ 3,4 nm;\n- presenza di un **solco maggiore** e un **solco minore**: le proteine che leggono la sequenza (es. fattori di trascrizione) interagiscono soprattutto con il solco maggiore.\n\nLa stabilità deriva dai legami H e soprattutto dalle **interazioni di impilamento (stacking)** tra basi. La complementarità suggerì subito il meccanismo di **replicazione semiconservativa**. Il riscaldamento separa i filamenti (**denaturazione**, temperatura di melting più alta se più GC); raffreddando si riappaiano (**rinaturazione/ibridazione**).",
        keyPoint: 'Antiparallela, complementare (A-T 2 legami H, G-C 3 legami H), destrorsa, basi all\'interno.',
      },
      {
        id: 'rna',
        title: 'Gli RNA: struttura e funzioni',
        body:
          "L'RNA è generalmente a **singolo filamento**, ma si ripiega su se stesso formando regioni a doppia elica (forcine, anse) con strutture 3D complesse. Contiene **uracile** al posto della timina e **ribosio**.\n\n**RNA codificanti**: gli **mRNA** (messaggeri), che portano l'informazione per le proteine (in realtà solo ≈ 1-2% del genoma è codificante).\n\n**RNA non codificanti** (ncRNA):\n- **rRNA**: componenti strutturali e **catalitici** del ribosoma (l'rRNA 28S/23S catalizza il legame peptidico: il ribosoma è un ribozima);\n- **tRNA**: adattatori che portano gli amminoacidi e leggono i codoni con l'anticodone;\n- **snRNA**: componenti dello spliceosoma;\n- **snoRNA**: guidano le modificazioni di rRNA nel nucleolo;\n- **miRNA** e **siRNA**: piccoli RNA (~21-23 nt) che silenziano mRNA bersaglio (RNA interference);\n- **piRNA**: silenziano i trasposoni nella linea germinale;\n- **lncRNA** (long non-coding, > 200 nt): regolano cromatina e trascrizione (es. **XIST**, che inattiva un cromosoma X nelle femmine);\n- componente RNA della **telomerasi**, RNA dell'SRP (7SL).",
        table: {
          caption: 'DNA e RNA a confronto',
          head: ['', 'DNA', 'RNA'],
          rows: [
            ['Zucchero', 'Desossiribosio', 'Ribosio'],
            ['Basi', 'A, G, C, T', 'A, G, C, U'],
            ['Struttura', 'Doppia elica', 'Singolo filamento ripiegato'],
            ['Stabilità', 'Alta', 'Minore (2\'-OH)'],
            ['Funzione', 'Archivio dell\'informazione', 'Messaggero, adattatore, catalisi, regolazione'],
          ],
        },
      },
    ],
    examples: [
      'Analogia: il DNA è il libro originale custodito in biblioteca (nucleo); l\'mRNA è una fotocopia di un capitolo portata in officina (citoplasma); il tRNA è il traduttore bilingue.',
      'Nella PCR si sfrutta la denaturazione a ~95 °C e l\'ibridazione dei primer per complementarità.',
      'I vaccini a mRNA usano un RNA codificante modificato (con pseudouridina) per renderlo più stabile e meno immunogeno.',
    ],
    deepDive:
      "L'ipotesi del **mondo a RNA** sostiene che le prime forme di vita usassero l'RNA sia come materiale genetico sia come catalizzatore, prima della comparsa di DNA e proteine. Prove: i **ribozimi** (ribosoma, spliceosoma, RNasi P), la natura nucleotidica di molti coenzimi (\"fossili\" di un metabolismo a RNA) e il fatto che i desossiribonucleotidi si sintetizzano a partire dai ribonucleotidi (ribonucleotide reduttasi).",
    links: ['u3-replicazione', 'u3-traduzione', 'u3-maturazione-rna', 'u2-cromatina'],
    mistakes: [
      'Dire che A-T ha 3 legami idrogeno: ne ha 2; G-C ne ha 3.',
      'Confondere nucleoside (senza fosfato) e nucleotide.',
      'Pensare che i filamenti del DNA siano paralleli: sono antiparalleli.',
      'Considerare "non codificante" sinonimo di "inutile".',
    ],
    summary: [
      'Nucleotide = base + pentoso + fosfato; legami fosfodiesterei 3\'→5\', polarità 5\'→3\'.',
      'DNA: doppia elica antiparallela destrorsa, A=T (2 H), G≡C (3 H), solchi maggiore e minore.',
      'RNA: ribosio, uracile, singolo filamento ripiegato; più reattivo.',
      'mRNA codificante; ncRNA: rRNA, tRNA, snRNA, snoRNA, miRNA, siRNA, piRNA, lncRNA.',
    ],
    flashcards: fc([
      ['Quali sono le basi puriniche e pirimidiniche?', 'Purine: A, G (due anelli). Pirimidine: C, T, U (un anello).'],
      ['Quanti legami H tra A-T e G-C?', 'A-T: 2; G-C: 3.'],
      ['Che cosa significa che i filamenti sono antiparalleli?', 'Corrono in direzioni opposte: uno 5\'→3\', l\'altro 3\'→5\'.'],
      ['Che differenza chimica rende l\'RNA meno stabile?', 'Il gruppo 2\'-OH del ribosio, che può attaccare il legame fosfodiestereo adiacente.'],
      ['Cita 5 tipi di RNA non codificanti.', 'rRNA, tRNA, snRNA, snoRNA, miRNA (anche siRNA, piRNA, lncRNA come XIST).'],
      ['Regole di Chargaff?', 'Nel DNA a doppio filamento A = T e G = C, quindi purine = pirimidine.'],
    ]),
    quiz: [
      sq('Un DNA con alto contenuto in GC ha:', ['Temperatura di melting più bassa', 'Temperatura di melting più alta', 'Più uracile', 'Filamenti paralleli'], 1, 'Le coppie GC hanno 3 legami H e stacking più forte: serve più energia per separarle.', 'ragionamento'),
      sq('Se un filamento di DNA è 5\'-ATGCC-3\', il complementare è:', ["5'-TACGG-3'", "5'-GGCAT-3'", "3'-GGCAT-5'", "5'-CCGTA-3'"], 1, 'Il complementare antiparallelo letto 5\'→3\' è GGCAT.', 'ragionamento'),
      mq('Quali RNA sono non codificanti?', ['tRNA', 'mRNA', 'snRNA', 'miRNA'], [0, 2, 3], 'L\'mRNA è codificante.'),
      sq('Quale RNA è responsabile della catalisi del legame peptidico?', ['mRNA', 'tRNA', 'rRNA della subunità maggiore', 'snRNA'], 2, 'Il centro peptidil-transferasico è formato da rRNA: il ribosoma è un ribozima.', 'meccanismo'),
      oq('Perché la complementarità delle basi è centrale sia per la replicazione sia per la regolazione da miRNA?', 'Perché in entrambi i casi l\'informazione è riconosciuta tramite appaiamento specifico di basi: nella replicazione ogni filamento fa da stampo per il nuovo; nei miRNA, una breve sequenza "seme" si appaia con la 3\'UTR dell\'mRNA bersaglio guidando il complesso RISC.', 'L\'appaiamento di basi è il linguaggio comune degli acidi nucleici.'),
    ],
    oral: [
      oral('Descrivi la struttura del DNA secondo Watson e Crick.', "Il DNA è una doppia elica destrorsa formata da due filamenti antiparalleli di desossiribonucleotidi uniti da legami fosfodiesterei 3'-5'. Lo scheletro zucchero-fosfato è all'esterno, le basi all'interno, appaiate in modo complementare: adenina con timina tramite due legami idrogeno, guanina con citosina tramite tre. La doppia elica B ha diametro di circa 2 nm, circa 10,5 paia di basi per giro e presenta un solco maggiore e uno minore attraverso cui le proteine leggono la sequenza. La stabilità deriva dai legami idrogeno e soprattutto dallo stacking delle basi. Il modello si basò sui dati di diffrazione di Rosalind Franklin e sulle regole di Chargaff e suggerì il meccanismo di replicazione semiconservativa.", ['Antiparallelismo', 'Complementarità e legami H', 'Elica destrorsa, dimensioni', 'Solchi'], ['Stacking', 'Franklin e Chargaff', 'Denaturazione'], ['Invertire il numero di legami H']),
    ],
  },
]
