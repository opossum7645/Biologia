import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit2: Topic[] = [
  {
    id: 'u2-cromosomi',
    unit: 2,
    title: 'Il genoma eucariotico: cromosomi lineari, centromeri e telomeri',
    minutes: 25,
    covers: ['2.cromosomi-lineari', '2.org-minimale', '2.centro-telo'],
    intro:
      "Il genoma eucariotico è suddiviso in più **cromosomi lineari** contenuti nel nucleo. Essere lineari comporta due problemi che i batteri (con cromosoma circolare) non hanno: proteggere le estremità e replicarle completamente. Per essere replicato e trasmesso fedelmente, ogni cromosoma ha bisogno di tre elementi di sequenza fondamentali.",
    sections: [
      {
        id: 'lineari',
        title: 'Cromosomi lineari',
        body:
          "Ogni cromosoma eucariotico è **una singola molecola di DNA lineare a doppio filamento** associata a proteine (cromatina). L'uomo ha **46 cromosomi** nelle cellule somatiche (23 coppie: 22 coppie di autosomi + XX o XY), per circa **3,1 × 10⁹ paia di basi** per genoma aploide. Il cromosoma 1 è il più grande (~250 Mb).\n\nNella fase S ogni cromosoma viene duplicato in due **cromatidi fratelli** identici, uniti dalla **coesina** e a livello del **centromero**, fino all'anafase.",
      },
      {
        id: 'minimale',
        title: 'Organizzazione minimale di un cromosoma',
        body:
          "Esperimenti con i **cromosomi artificiali di lievito (YAC)** hanno mostrato che un cromosoma funzionale richiede solo tre tipi di sequenze:\n\n- **Origini di replicazione** multiple (nel lievito chiamate ARS, *autonomously replicating sequences*): siti di inizio della duplicazione. I cromosomi eucariotici ne hanno molte per completare la replicazione in tempi ragionevoli.\n- **Centromero**: necessario per la **segregazione** corretta durante mitosi e meiosi; su di esso si assembla il **cinetocore**, la struttura proteica che lega i microtubuli del fuso.\n- **Due telomeri**: proteggono le estremità e ne permettono la replicazione completa.\n\nSenza centromero il cromosoma si perde durante la divisione; senza telomeri viene degradato o fuso con altri cromosomi.",
        keyPoint: 'Cromosoma minimo = origini di replicazione + centromero + 2 telomeri.',
      },
      {
        id: 'centromero',
        title: 'Il DNA centromerico',
        body:
          "Nei mammiferi il centromero è costituito da lunghe regioni di **DNA α-satellite**: ripetizioni in tandem di un'unità di **171 bp**, organizzate in blocchi di migliaia di copie (eterocromatina costitutiva). Nel lievito *S. cerevisiae* invece il centromero è breve (~125 bp) e definito dalla sequenza.\n\nNei mammiferi l'identità del centromero è soprattutto **epigenetica**: è marcata da nucleosomi che contengono la variante istonica **CENP-A** (al posto dell'H3), su cui si costruisce il cinetocore. Ne sono prova i **neocentromeri**, che si formano su sequenze prive di α-satellite.\n\nLa posizione del centromero definisce la forma: **metacentrico** (al centro), **submetacentrico**, **acrocentrico** (vicino a un'estremità: cromosomi umani 13, 14, 15, 21, 22, che portano i geni degli rRNA sui bracci corti), **telocentrico** (all'estremità, assente nell'uomo).",
      },
      {
        id: 'telomeri',
        title: 'Il DNA telomerico',
        body:
          "I telomeri umani sono formati da **ripetizioni in tandem di TTAGGG** (migliaia di copie, 5-15 kb), con un'estremità 3' a **singolo filamento** ricca in G (overhang). Questa estremità si ripiega e invade la porzione a doppio filamento formando il **T-loop**, stabilizzato dal complesso proteico **shelterina** (TRF1, TRF2, POT1, TIN2, TPP1, RAP1).\n\nFunzioni:\n- **proteggere le estremità** dalla degradazione e impedire che vengano riconosciute come **rotture del DNA a doppio filamento** (evitando fusioni tra cromosomi e risposta al danno);\n- consentire la **replicazione completa** grazie alla telomerasi (vedi Unità 3).",
      },
    ],
    examples: [
      'Analogia: i telomeri sono come le punte di plastica dei lacci delle scarpe (aglets) che impediscono lo sfilacciamento.',
      'Un cromosoma con due centromeri (dicentrico) si spezza in anafase perché viene tirato verso poli opposti.',
    ],
    deepDive:
      'La sequenza TTAGGG è conservata in tutti i vertebrati. Nella **discheratosi congenita** mutazioni nei componenti della telomerasi o della shelterina causano telomeri corti, insufficienza midollare e invecchiamento precoce dei tessuti ad alto ricambio.',
    links: ['u2-cromatina', 'u3-telomeri', 'u7-mitosi', 'u4-cariotipo'],
    mistakes: [
      'Dire che il centromero umano è definito solo dalla sequenza: è largamente epigenetico (CENP-A).',
      'Confondere telomero e centromero.',
      'Pensare che i cromosomi eucariotici abbiano una sola origine di replicazione.',
    ],
    summary: [
      'Cromosomi eucariotici: DNA lineare, 46 nell\'uomo.',
      'Elementi minimi: origini, centromero, telomeri.',
      'Centromero: α-satellite (171 bp), CENP-A, cinetocore.',
      'Telomeri: TTAGGG, overhang 3\', T-loop, shelterina.',
    ],
    flashcards: fc([
      ['Quali sono i tre elementi minimi di un cromosoma eucariotico?', 'Origini di replicazione, centromero, due telomeri.'],
      ['Che cosa è il DNA α-satellite?', 'DNA centromerico dei mammiferi: ripetizioni in tandem di 171 bp.'],
      ['Quale variante istonica marca il centromero?', 'CENP-A (variante di H3).'],
      ['Sequenza dei telomeri umani?', 'Ripetizioni TTAGGG.'],
      ['Che cos\'è la shelterina?', 'Complesso proteico (TRF1, TRF2, POT1, TIN2, TPP1, RAP1) che protegge i telomeri e stabilizza il T-loop.'],
      ['Quali cromosomi umani sono acrocentrici?', '13, 14, 15, 21, 22 (portano geni rRNA sui bracci corti).'],
    ]),
    quiz: [
      sq('Un cromosoma artificiale privo di centromero:', ['Non si replica', 'Si replica ma viene perso durante la divisione', 'Viene degradato alle estremità', 'Si integra in un altro cromosoma'], 1, 'Le origini consentono la replicazione, ma senza cinetocore non c\'è segregazione corretta.', 'ragionamento'),
      sq('La funzione principale della shelterina è:', ['Allungare i telomeri', 'Impedire che le estremità siano riconosciute come rotture del DNA', 'Formare il cinetocore', 'Iniziare la replicazione'], 1, 'Protegge i telomeri dalla risposta al danno e dalle fusioni.', 'meccanismo'),
      mq('Quali affermazioni sui telomeri umani sono vere?', ['Contengono ripetizioni TTAGGG', 'Hanno un\'estremità 3\' sporgente', 'Contengono il cinetocore', 'Formano il T-loop'], [0, 1, 3], 'Il cinetocore si forma sul centromero.'),
      oq('Perché si dice che il centromero umano è definito epigeneticamente?', 'Perché la sua posizione non dipende rigidamente dalla sequenza: è determinata dalla presenza di nucleosomi con CENP-A, che vengono ereditati e mantenuti nella stessa posizione; infatti possono formarsi neocentromeri funzionali su DNA privo di α-satellite.', 'Epigenetico = ereditabile ma non scritto nella sequenza.'),
    ],
    oral: [
      oral("Descrivi l'organizzazione minimale di un cromosoma eucariotico.", "Un cromosoma eucariotico è una molecola di DNA lineare associata a proteine. Per essere mantenuto e trasmesso deve avere origini di replicazione multiple, un centromero e due telomeri. Il centromero, nei mammiferi formato da DNA α-satellite di 171 bp ripetuto in tandem e marcato epigeneticamente da CENP-A, è il sito di assemblaggio del cinetocore che aggancia i microtubuli del fuso. I telomeri, ripetizioni TTAGGG con un'estremità 3' sporgente che forma il T-loop protetto dalla shelterina, impediscono che le estremità siano riconosciute come rotture e consentono, tramite la telomerasi, la replicazione completa. Questi requisiti sono stati dimostrati con i cromosomi artificiali di lievito.", ['Origini', 'Centromero e cinetocore', 'Telomeri e shelterina'], ['α-satellite', 'CENP-A', 'YAC'], ['Dire che basta un\'origine']),
    ],
  },
  {
    id: 'u2-cromatina',
    unit: 2,
    title: 'La cromatina, i nucleosomi e l\'epigenetica',
    minutes: 45,
    covers: ['2.nucleosomi', '2.h1', '2.eu-etero', '2.metilazione', '2.rimodellamento', '2.istoni-ptm', '2.condensine'],
    diagram: 'chromatin',
    intro:
      "Circa **2 metri** di DNA devono entrare in un nucleo di ~6 µm. La cellula risolve il problema avvolgendo il DNA attorno a proteine (gli istoni) in modo **dinamico**: la cromatina non è solo un imballaggio, ma un sistema di regolazione che decide quali geni sono accessibili. Le modificazioni ereditabili della cromatina che non cambiano la sequenza costituiscono l'**epigenetica**.",
    sections: [
      {
        id: 'nucleosoma',
        title: 'Istoni e nucleosomi',
        body:
          "Gli **istoni** sono piccole proteine **basiche**, ricche di **lisina e arginina** (cariche +), che interagiscono con i fosfati del DNA (carichi −). Sono tra le proteine più conservate dell'evoluzione.\n\nIl **nucleosoma** è l'unità fondamentale della cromatina: un **ottamero istonico** (due copie ciascuno di **H2A, H2B, H3, H4**; un tetramero H3₂-H4₂ e due dimeri H2A-H2B) attorno a cui si avvolgono **~147 bp** di DNA per circa **1,65 giri** in senso sinistrorso. I nucleosomi sono separati da **DNA linker** (20-80 bp). Al microscopio elettronico appaiono come una \"**collana di perle**\" (fibra di 10-11 nm), che compatta il DNA di circa 6-7 volte.\n\nLe **code N-terminali** degli istoni sporgono dal nucleosoma e sono il bersaglio principale delle modificazioni post-traduzionali.",
      },
      {
        id: 'h1',
        title: "L'istone H1 e la fibra di 30 nm",
        body:
          "L'**istone H1** (istone **linker**) si lega al DNA nel punto in cui entra ed esce dal nucleosoma e al DNA linker, formando il **cromatosoma** (~166 bp). H1 favorisce un ulteriore compattamento dei nucleosomi nella cosiddetta **fibra di 30 nm**, descritta classicamente con modelli a **solenoide** (~6 nucleosomi per giro) o **zig-zag**.\n\nNota universitaria: studi recenti (cryo-EM in situ) indicano che in vivo la cromatina è soprattutto una fibra di 10 nm irregolare e dinamica, con domini compattati; la fibra di 30 nm regolare è ben visibile in vitro e in alcuni contesti. All'esame va conosciuto il modello classico, citando che la sua esistenza in vivo è dibattuta.",
      },
      {
        id: 'eu-etero',
        title: 'Eucromatina ed eterocromatina',
        body:
          "- **Eucromatina**: meno condensata durante l'interfase, ricca di geni, generalmente **trascrizionalmente attiva**, replicata all'inizio della fase S. Marcatori: istoni **acetilati**, H3K4me3.\n- **Eterocromatina**: molto condensata, povera di geni, **trascrizionalmente silente**, replicata tardi, spesso alla periferia nucleare. Marcatori: H3K9me3 (legata dalla proteina **HP1**), H3K27me3, DNA metilato, istoni ipoacetilati.\n  - **Costitutiva**: sempre condensata in tutte le cellule (centromeri, telomeri, sequenze satellite).\n  - **Facoltativa**: condensata solo in certi tipi cellulari o momenti; esempio classico il **corpo di Barr**, il cromosoma X inattivato nelle cellule femminili (mediato dal lncRNA **XIST**).\n\nL'eterocromatina può **diffondersi** lungo il cromosoma (effetto di posizione: un gene spostato vicino all'eterocromatina può essere silenziato, *position-effect variegation*).",
      },
      {
        id: 'metilazione',
        title: 'La metilazione del DNA',
        body:
          "Nei mammiferi la metilazione avviene sul **carbonio 5 della citosina** (5-metilcitosina) quasi esclusivamente nei dinucleotidi **CpG**. È catalizzata dalle **DNA metiltransferasi (DNMT)**, usando **S-adenosilmetionina** come donatore:\n\n- **DNMT3A/3B**: metilazione **de novo** (sviluppo embrionale);\n- **DNMT1**: metilazione **di mantenimento**: dopo la replicazione riconosce il DNA **emimetilato** e metila il nuovo filamento, rendendo il pattern **ereditabile** nelle divisioni cellulari.\n\nLe **isole CpG** (regioni ricche di CpG) si trovano in circa il 60% dei promotori umani e sono generalmente **non metilate** nei geni attivi. La metilazione dei promotori **silenzia** i geni: impedisce il legame di alcuni fattori di trascrizione e recluta proteine che legano i CpG metilati (**MeCP2**, proteine MBD), che a loro volta reclutano **HDAC** e complessi repressivi.\n\nLa demetilazione attiva è operata dagli enzimi **TET** (ossidano la 5mC). La metilazione è alla base dell'**imprinting genomico** e dell'inattivazione dell'X; la sua alterazione è frequente nei tumori (ipermetilazione di promotori di oncosoppressori).",
      },
      {
        id: 'ptm-istoni',
        title: 'Modificazioni degli istoni ed epigenetica',
        body:
          "Le code istoniche possono essere **acetilate, metilate, fosforilate, ubiquitinate, SUMOilate**. Le combinazioni costituiscono un \"**codice istonico**\" letto da proteine con domini specifici.\n\n**L'esempio dell'acetilazione**: le **istone acetiltransferasi (HAT)**, spesso reclutate dai coattivatori (es. **CBP/p300**), trasferiscono un acetile dall'**acetil-CoA** sulle lisine (es. H3K9, H3K27, H4K16). Effetti:\n\n1. **neutralizzazione della carica positiva** → minore affinità degli istoni per il DNA e tra nucleosomi adiacenti → cromatina più aperta;\n2. creazione di siti di legame per proteine con **bromodomini** (es. complessi di rimodellamento, TFIID), che favoriscono la trascrizione.\n\nLe **istone deacetilasi (HDAC)**, reclutate dai corepressori, rimuovono l'acetile e favoriscono la repressione. Gli inibitori di HDAC sono usati come farmaci antitumorali.\n\nLa **metilazione** degli istoni (su Lys e Arg, da istone metiltransferasi) non cambia la carica e ha effetti dipendenti dal residuo: **H3K4me3 → attivazione**; **H3K9me3 e H3K27me3 → repressione** (H3K27me3 depositata dal complesso Polycomb PRC2).\n\n**Epigenetica**: cambiamenti ereditabili (mitoticamente e talvolta meioticamente) dell'espressione genica che non dipendono da cambiamenti della sequenza del DNA.",
        table: {
          caption: 'Principali marcatori epigenetici',
          head: ['Marcatore', 'Effetto tipico'],
          rows: [
            ['Acetilazione H3/H4 (es. H3K27ac)', 'Attivazione'],
            ['H3K4me3 (promotori)', 'Attivazione'],
            ['H3K9me3 + HP1', 'Eterocromatina, repressione'],
            ['H3K27me3 (Polycomb)', 'Repressione facoltativa'],
            ['5mC nelle isole CpG del promotore', 'Silenziamento'],
          ],
        },
      },
      {
        id: 'rimodellamento',
        title: 'Rimodellamento della cromatina',
        body:
          "I **complessi di rimodellamento ATP-dipendenti** (famiglie **SWI/SNF**, ISWI, CHD, INO80) usano l'energia dell'ATP per:\n\n- **far scivolare** i nucleosomi lungo il DNA (sliding);\n- **espellere** o **riposizionare** gli ottameri;\n- **scambiare** istoni canonici con **varianti istoniche** (es. **H2A.Z** ai promotori, **H3.3** nei geni attivi, **CENP-A** al centromero, **H2A.X** nel danno al DNA: la sua forma fosforilata γH2AX marca le rotture).\n\nIn questo modo rendono accessibili o inaccessibili promotori ed enhancer ai fattori di trascrizione. Lavorano in sinergia con gli enzimi che modificano gli istoni: per esempio i bromodomini di SWI/SNF riconoscono le lisine acetilate.",
      },
      {
        id: 'condensine',
        title: 'Condensine e ripiegamento della cromatina',
        body:
          "Le **condensine** e le **coesine** appartengono alla famiglia **SMC** (*Structural Maintenance of Chromosomes*): complessi ad anello con attività ATPasica.\n\n- Le **condensine** (I e II) compattano i cromosomi in **mitosi**, organizzando la cromatina in **anse** (loop) attorno a un asse proteico e conferendo rigidità ai cromosomi mitotici (che sono ~10.000 volte più compatti del DNA disteso). La loro attività è attivata dalla fosforilazione da parte di **Cdk1**.\n- Le **coesine** tengono uniti i **cromatidi fratelli** dalla fase S all'anafase e in interfase, insieme alla proteina **CTCF**, organizzano il genoma in **anse** e **TAD** (*Topologically Associating Domains*) tramite il meccanismo di **loop extrusion**, mettendo in contatto enhancer e promotori.\n\nLivelli di organizzazione: DNA (2 nm) → nucleosomi (10 nm) → fibra di 30 nm → anse/domini (~300 nm) → cromosoma mitotico (~700 nm per cromatide, 1400 nm per l'intero cromosoma metafasico).",
      },
    ],
    steps: {
      title: 'Attivazione di un gene silenziato (sequenza tipica)',
      items: ['Un fattore di trascrizione pioniere lega il DNA anche nella cromatina chiusa', 'Recluta coattivatori con attività HAT (CBP/p300)', 'Le lisine istoniche vengono acetilate', 'Complessi SWI/SNF con bromodomini riconoscono gli acetili e spostano i nucleosomi', 'Il promotore diventa accessibile a TFIID e alla RNA polimerasi II', 'Inizia la trascrizione'],
    },
    examples: [
      "Analogia: il DNA è un filo lunghissimo avvolto su rocchetti (nucleosomi); i rocchetti si possono stringere o allentare. Acetilare gli istoni equivale ad allentare il filo per poter leggere la parte che serve.",
      'Le gemelle monozigoti hanno lo stesso genoma ma sviluppano differenze nei profili di metilazione nel corso della vita.',
      'Il colore a chiazze delle gatte calico/tartarugate deriva dall\'inattivazione casuale di uno dei due X in ciascun clone di cellule.',
    ],
    deepDive:
      "La **sindrome di Rett** è causata da mutazioni di **MECP2** (sul cromosoma X), la proteina che lega i CpG metilati: è un esempio di malattia da difetto di \"lettore\" epigenetico. Le mutazioni dei componenti SWI/SNF (es. ARID1A, SMARCB1) sono tra le più frequenti nei tumori umani, a dimostrazione del ruolo oncosoppressore del rimodellamento.",
    links: ['u2-cromosomi', 'u3-trascrizione-euc', 'u4-penetranza', 'u1-proteine', 'u7-mitosi'],
    mistakes: [
      'Dire che il nucleosoma contiene H1: l\'ottamero è H2A, H2B, H3, H4 (x2); H1 è esterno, sul linker.',
      'Pensare che qualsiasi metilazione degli istoni attivi o reprima: dipende dal residuo (H3K4me3 attiva, H3K9me3 reprime).',
      'Confondere metilazione del DNA (citosine in CpG) e metilazione degli istoni (Lys/Arg).',
      'Confondere coesine (tengono uniti i cromatidi) e condensine (compattano).',
    ],
    summary: [
      'Nucleosoma: ottamero (H2A, H2B, H3, H4)₂ + ~147 bp; fibra di 10 nm; H1 → fibra di 30 nm.',
      'Eucromatina attiva vs eterocromatina silente (costitutiva/facoltativa, es. corpo di Barr).',
      'Metilazione CpG: DNMT3 de novo, DNMT1 mantenimento; silenzia i promotori.',
      'Acetilazione istonica (HAT/HDAC) apre la cromatina; bromodomini la leggono.',
      'Rimodellamento ATP-dipendente (SWI/SNF) e varianti istoniche.',
      'Condensine compattano in mitosi; coesine tengono uniti i cromatidi e formano anse.',
    ],
    flashcards: fc([
      ['Composizione del nucleosoma?', 'Ottamero di istoni (2 × H2A, H2B, H3, H4) con ~147 bp di DNA avvolto per ~1,65 giri.'],
      ['Ruolo dell\'istone H1?', 'Istone linker: lega il DNA all\'entrata/uscita del nucleosoma, favorisce la fibra di 30 nm.'],
      ['Differenza tra eterocromatina costitutiva e facoltativa?', 'Costitutiva: sempre condensata (centromeri, telomeri). Facoltativa: condensata solo in alcune cellule/momenti (es. X inattivo).'],
      ['Quale enzima mantiene la metilazione dopo la replicazione?', 'DNMT1, che riconosce il DNA emimetilato.'],
      ['Effetto dell\'acetilazione istonica?', 'Neutralizza la carica + delle lisine, apre la cromatina, crea siti per bromodomini → attivazione.'],
      ['Che cosa fanno i complessi SWI/SNF?', 'Usano ATP per far scivolare, espellere o scambiare nucleosomi, rendendo accessibile il DNA.'],
      ['Che cosa sono le condensine?', 'Complessi SMC che compattano i cromosomi in mitosi formando anse; attivati da Cdk1.'],
      ['Marcatori di eterocromatina?', 'H3K9me3 legato da HP1, H3K27me3, DNA metilato, ipoacetilazione.'],
    ]),
    quiz: [
      sq('Un farmaco inibitore delle HDAC tende a:', ['Compattare la cromatina', 'Aumentare l\'acetilazione istonica e la trascrizione di geni silenziati', 'Aumentare la metilazione del DNA', 'Bloccare le condensine'], 1, 'Bloccando la deacetilazione restano più acetili → cromatina più aperta.', 'ragionamento'),
      sq('Il corpo di Barr è un esempio di:', ['Eucromatina', 'Eterocromatina costitutiva', 'Eterocromatina facoltativa', 'Fibra di 10 nm'], 2, 'L\'X inattivo è condensato solo nelle cellule femminili: eterocromatina facoltativa.', 'definizione'),
      mq('Quali marcatori sono associati a repressione?', ['H3K9me3', 'H3K27me3', 'H3K4me3', 'Metilazione delle isole CpG del promotore'], [0, 1, 3], 'H3K4me3 è associato ai promotori attivi.'),
      sq('La proteina che rende ereditabile il pattern di metilazione nelle divisioni è:', ['DNMT3A', 'DNMT1', 'TET', 'HP1'], 1, 'DNMT1 metila il filamento nuovo sui siti emimetilati.', 'meccanismo'),
      sq('Le coesine:', ['Compattano i cromosomi solo in mitosi', 'Tengono uniti i cromatidi fratelli e formano anse in interfase', 'Sono istoni', 'Metilano il DNA'], 1, 'Coesine: coesione dei cromatidi e loop extrusion con CTCF.', 'confronto'),
      oq('Spiega perché la metilazione del DNA e la deacetilazione degli istoni cooperano nel silenziamento.', 'I CpG metilati sono riconosciuti da proteine MBD come MeCP2, che reclutano complessi corepressori contenenti HDAC; le HDAC rimuovono gli acetili dagli istoni, ripristinando la carica positiva delle lisine e favorendo la compattazione. Inoltre gli istoni deacetilati possono essere metilati su H3K9, legato da HP1, consolidando l\'eterocromatina: si crea un circuito che si autorinforza.', 'Le marche epigenetiche si rinforzano a vicenda.'),
    ],
    oral: [
      oral("Parla dell'acetilazione degli istoni e del suo ruolo epigenetico.", "Gli istoni sono proteine basiche ricche di lisine e arginine; le loro code N-terminali sporgono dal nucleosoma e possono essere modificate. Le istone acetiltransferasi, spesso coattivatori come CBP/p300 reclutati dai fattori di trascrizione, trasferiscono un gruppo acetile dall'acetil-CoA alle lisine. Questo neutralizza la carica positiva, riducendo l'interazione con il DNA e tra nucleosomi, e crea siti di legame per proteine con bromodomini come i complessi di rimodellamento SWI/SNF e TFIID. Il risultato è una cromatina più aperta e trascrizionalmente attiva. Le istone deacetilasi, reclutate da corepressori, invertono il processo. L'acetilazione fa parte del codice istonico ed è un meccanismo epigenetico, cioè di regolazione ereditabile dell'espressione non dovuta a cambiamenti di sequenza.", ['HAT e acetil-CoA', 'Neutralizzazione della carica', 'Bromodomini', 'HDAC', 'Definizione di epigenetica'], ['CBP/p300', 'Inibitori HDAC in terapia', 'Interazione con metilazione del DNA'], ['Dire che l\'acetilazione aggiunge cariche positive']),
    ],
  },
  {
    id: 'u2-genoma-umano',
    unit: 2,
    title: 'Il genoma umano: sequenze uniche, famiglie geniche e DNA ripetuto',
    minutes: 30,
    covers: ['2.genoma-umano', '2.famiglie', '2.tandem', '2.intersperse', '2.mobili'],
    intro:
      "Il genoma umano contiene circa **20.000 geni codificanti proteine**, ma le sequenze codificanti (esoni) occupano solo **~1,5%** del DNA. Più della metà del genoma è costituita da **sequenze ripetute**, in gran parte derivate da elementi mobili. Questa architettura spiega fenomeni come le malattie da espansione di triplette e l'uso dei microsatelliti in medicina legale.",
    sections: [
      {
        id: 'organizzazione',
        title: 'Organizzazione generale',
        body:
          "Genoma nucleare aploide: **~3,1 Gb**, 23 cromosomi; genoma mitocondriale: **16.569 bp**, circolare, 37 geni.\n\nComposizione approssimativa:\n- **esoni codificanti**: ~1,5%;\n- **introni** e regioni regolative: ~25-30%;\n- **elementi trasponibili** (LINE, SINE, retrotrasposoni LTR, trasposoni a DNA): **~45%**;\n- **DNA ripetuto in tandem** (satelliti, mini- e microsatelliti) e duplicazioni segmentali: ~8-10%.\n\nIl **paradosso del valore C**: la dimensione del genoma non correla con la complessità dell'organismo (alcune amebe e piante hanno genomi molto più grandi del nostro), soprattutto a causa della quantità di DNA ripetuto.",
      },
      {
        id: 'famiglie',
        title: 'Sequenze singole e famiglie geniche',
        body:
          "La maggior parte dei geni codificanti è in **singola copia** (sequenze uniche). Molti però appartengono a **famiglie geniche**: gruppi di geni simili derivati per **duplicazione** di un gene ancestrale e successiva divergenza.\n\n- **Famiglie delle globine**: il cluster **α** (cromosoma 16: ζ, α2, α1, più pseudogeni) e il cluster **β** (cromosoma 11: ε, Gγ, Aγ, δ, β). I geni sono espressi in sequenza durante lo sviluppo (embrionale → fetale → adulto), nello stesso ordine in cui si trovano sul cromosoma. La famiglia contiene **pseudogeni**: copie non funzionali per mutazioni accumulate. Le varianti α e β derivano da un'antica duplicazione seguita da divergenza; anche la mioglobina appartiene alla superfamiglia.\n- **Geni degli RNA ribosomiali**: esempio di **famiglia multigenica a copie identiche** ripetute in tandem. Le unità di trascrizione 45S (che contengono 18S, 5,8S e 28S) sono presenti in centinaia di copie sui **bracci corti dei cromosomi acrocentrici** (13, 14, 15, 21, 22), le **regioni NOR** organizzatrici del nucleolo. Servono molte copie perché la cellula ha bisogno di enormi quantità di rRNA, e l'rRNA è il prodotto finale (non c'è amplificazione per traduzione). Anche i geni dell'rRNA 5S sono ripetuti in tandem (cromosoma 1).\n\nAltre famiglie: geni degli istoni (molte copie), immunoglobuline, recettori olfattivi (~400 geni funzionali), geni HOX.",
      },
      {
        id: 'tandem',
        title: 'Sequenze ripetute in tandem',
        body:
          "Unità ripetute una dopo l'altra (testa-coda). Si classificano per lunghezza dell'unità e del blocco:\n\n- **DNA satellite**: unità da 5 a >100 bp in blocchi enormi (fino a megabasi), nell'eterocromatina costitutiva di centromeri (α-satellite, 171 bp) e altre regioni.\n- **Minisatelliti** (VNTR, *Variable Number of Tandem Repeats*): unità di **10-100 bp**, blocchi da 0,5 a qualche decina di kb. Molto polimorfici nel numero di ripetizioni → usati da Jeffreys per il primo **DNA fingerprinting**. Anche il DNA telomerico è una forma di minisatellite.\n- **Microsatelliti** (STR, *Short Tandem Repeats*): unità di **1-6 bp** (es. (CA)n), blocchi brevi, distribuiti in tutto il genoma. Altamente polimorfici per **slittamento della polimerasi** durante la replicazione. Sono la base dei **test di paternità e dell'identificazione forense** (pannelli di STR).\n\nLe **espansioni di triplette** in microsatelliti all'interno o vicino a geni causano malattie (corea di Huntington – CAG; X fragile – CGG; distrofia miotonica – CTG): vedi Unità 4.",
      },
      {
        id: 'intersperse',
        title: 'Sequenze ripetute intersperse ed elementi mobili',
        body:
          "Sono copie sparse in tutto il genoma, derivate da **elementi trasponibili** (\"geni saltatori\", scoperti da **Barbara McClintock** nel mais).\n\n**Retrotrasposoni** (si muovono via un intermedio a RNA, meccanismo \"copia e incolla\"):\n- **LINE** (*Long Interspersed Nuclear Elements*), ~21% del genoma. **LINE-1** (L1) è lungo ~6 kb e codifica le proteine per la propria mobilità (ORF1 e ORF2 con **attività di endonucleasi e trascrittasi inversa**). È l'unico elemento ancora attivo autonomamente nell'uomo; la maggior parte delle copie è tronca e inattiva.\n- **SINE** (*Short Interspersed Nuclear Elements*), ~13%: brevi (~300 bp), non autonomi: usano gli enzimi delle LINE. Il principale è la sequenza **Alu** (~1 milione di copie, derivata dall'RNA 7SL dell'SRP).\n- **Retrovirus endogeni (ERV)** e retrotrasposoni con **LTR**: ~8%, residui di infezioni retrovirali nella linea germinale.\n\n**Trasposoni a DNA** (\"taglia e incolla\" tramite **trasposasi**), ~3%: tutti inattivi nell'uomo.\n\nConseguenze: le inserzioni possono **interrompere geni** (es. casi di emofilia A da inserzione di L1 nel gene del fattore VIII), creare nuovi siti di splicing o elementi regolativi, e favorire **ricombinazione non allelica** tra copie simili (delezioni e duplicazioni). Le cellule li tengono sotto controllo con metilazione del DNA, eterocromatina e **piRNA** nella linea germinale.",
        table: {
          caption: 'Elementi mobili nell\'uomo',
          head: ['Tipo', 'Meccanismo', '% genoma', 'Esempio'],
          rows: [
            ['LINE', 'Retrotrasposizione autonoma', '~21%', 'L1'],
            ['SINE', 'Retrotrasposizione non autonoma', '~13%', 'Alu'],
            ['Elementi LTR/ERV', 'Retrotrasposizione con LTR', '~8%', 'HERV-K'],
            ['Trasposoni a DNA', 'Taglia e incolla (trasposasi)', '~3%', 'MER, inattivi'],
          ],
        },
      },
    ],
    examples: [
      'Analogia: il genoma è una biblioteca in cui i libri utili (geni) sono sparsi tra migliaia di fotocopie di volantini (elementi ripetuti) accumulati nei millenni.',
      'Nel test di paternità si analizzano ~20 STR: ogni figlio eredita un allele per ciascun locus dalla madre e uno dal padre.',
      'Nella persistenza ereditaria dell\'emoglobina fetale i geni γ restano attivi nell\'adulto e attenuano la talassemia e l\'anemia falciforme.',
    ],
    deepDive:
      'Le **duplicazioni geniche** sono la principale fonte di nuovi geni: dopo la duplicazione una copia mantiene la funzione originale mentre l\'altra è libera di accumulare mutazioni e può acquisire una nuova funzione (**neofunzionalizzazione**), dividersi i compiti con l\'originale (**subfunzionalizzazione**) o degenerare in pseudogene. Le famiglie delle globine e dei geni HOX ne sono esempi classici.',
    links: ['u2-cromosomi', 'u1-virus', 'u4-mutazioni', 'u5-nucleo'],
    mistakes: [
      'Confondere minisatelliti (10-100 bp) e microsatelliti (1-6 bp).',
      'Dire che le Alu sono autonome: dipendono dagli enzimi di LINE-1.',
      'Pensare che il DNA ripetuto sia tutto "spazzatura": include centromeri, telomeri e elementi regolativi.',
      'Ritenere che i geni dell\'rRNA siano in copia singola.',
    ],
    summary: [
      '~20.000 geni codificanti; esoni ~1,5% del genoma; ~45% elementi trasponibili.',
      'Famiglie geniche da duplicazione: globine (cluster α e β, pseudogeni), rRNA (copie in tandem nelle NOR).',
      'Ripetizioni in tandem: satelliti, minisatelliti (VNTR), microsatelliti (STR).',
      'Ripetizioni intersperse: LINE (L1 autonomo), SINE (Alu), ERV; trasposoni a DNA inattivi.',
    ],
    flashcards: fc([
      ['Che percentuale del genoma umano è codificante?', 'Circa 1,5%.'],
      ['Dove si trovano i geni dell\'rRNA 45S?', 'In copie ripetute in tandem sui bracci corti dei cromosomi acrocentrici 13, 14, 15, 21, 22 (NOR).'],
      ['Che cos\'è uno pseudogene?', 'Copia di un gene resa non funzionale da mutazioni (es. nelle famiglie delle globine) o derivata da retrotrascrizione di un mRNA (pseudogene processato).'],
      ['Differenza tra mini- e microsatelliti?', 'Minisatelliti: unità 10-100 bp (VNTR). Microsatelliti: unità 1-6 bp (STR).'],
      ['Che cos\'è LINE-1?', 'Retrotrasposone autonomo di ~6 kb che codifica endonucleasi e trascrittasi inversa; ~17-21% del genoma.'],
      ['Che cosa sono le sequenze Alu?', 'SINE di ~300 bp, ~1 milione di copie, non autonome, derivate dall\'RNA 7SL.'],
      ['Chi scoprì gli elementi trasponibili?', 'Barbara McClintock, nel mais.'],
    ]),
    quiz: [
      sq('Quale classe di sequenze è usata nei test forensi di identificazione?', ['LINE', 'Microsatelliti (STR)', 'Geni dell\'rRNA', 'Esoni delle globine'], 1, 'Gli STR sono molto polimorfici nel numero di ripetizioni.', 'definizione'),
      sq('Le sequenze Alu si spostano grazie a:', ['Una propria trasposasi', 'La trascrittasi inversa codificata da LINE-1', 'La DNA polimerasi δ', 'Ricombinazione omologa'], 1, 'Le SINE sono non autonome.', 'meccanismo'),
      mq('Quali affermazioni sulla famiglia delle β-globine sono vere?', ['È sul cromosoma 11', 'I geni sono espressi in ordine durante lo sviluppo', 'Contiene i geni dell\'α-globina', 'Deriva da duplicazioni geniche'], [0, 1, 3], 'I geni α sono sul cromosoma 16.'),
      oq('Perché i geni dell\'rRNA sono presenti in centinaia di copie mentre quelli di molte proteine abbondanti sono in copia singola?', 'Perché il prodotto finale del gene rRNA è l\'RNA stesso: non c\'è l\'amplificazione data dalla traduzione, in cui un singolo mRNA viene tradotto molte volte. Per produrre i milioni di ribosomi necessari servono quindi molte copie del gene trascritte contemporaneamente.', 'Ragiona sull\'amplificazione traduzionale.'),
    ],
    oral: [
      oral('Descrivi le sequenze ripetute del genoma umano.', "Il genoma umano contiene sequenze ripetute in tandem e intersperse. Le ripetizioni in tandem comprendono il DNA satellite, presente in grandi blocchi nell'eterocromatina centromerica come l'α-satellite di 171 bp; i minisatelliti o VNTR con unità di 10-100 bp, usati per il DNA fingerprinting; e i microsatelliti o STR con unità di 1-6 bp, molto polimorfici per slittamento della polimerasi e usati in medicina forense; le loro espansioni causano malattie come Huntington. Le sequenze intersperse derivano da elementi trasponibili e costituiscono circa il 45% del genoma: LINE, come L1 che è autonomo e codifica trascrittasi inversa ed endonucleasi; SINE, come Alu, non autonome; retrovirus endogeni con LTR; e trasposoni a DNA ormai inattivi. Gli elementi mobili possono causare mutazioni per inserzione e favorire riarrangiamenti.", ['Tandem: satelliti, mini-, microsatelliti', 'Intersperse: LINE, SINE, ERV', 'Meccanismi di trasposizione', 'Rilevanza medica'], ['Percentuali', 'Alu e 7SL', 'piRNA'], ['Confondere STR e VNTR']),
    ],
  },
]
