import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit6: Topic[] = [
  {
    id: 'u6-matrice',
    unit: 6,
    title: 'La matrice extracellulare, le integrine e la meccanotrasduzione',
    minutes: 35,
    covers: ['6.mec', '6.integrine', '6.meccano'],
    intro:
      "Nei tessuti le cellule sono immerse in una rete di macromolecole secrete, la **matrice extracellulare (MEC)**. Non è solo un'impalcatura passiva: determina le proprietà meccaniche dei tessuti, immagazzina fattori di crescita e invia alle cellule segnali che ne controllano sopravvivenza, proliferazione, migrazione e differenziamento.",
    sections: [
      {
        id: 'struttura',
        title: 'Struttura e funzioni della MEC',
        body:
          "Componenti principali (secreti soprattutto da **fibroblasti**, condroblasti, osteoblasti, cellule epiteliali per la lamina basale):\n\n- **Collageni**: le proteine più abbondanti dei mammiferi (~25% delle proteine). Tripla elica di tre catene α con sequenza ripetuta **Gly-X-Y** (spesso **prolina** e **idrossiprolina**). Sintesi: nel RE idrossilazione di Pro e Lys (richiede **vitamina C** – scorbuto), glicosilazione, formazione della tripla elica di **procollagene**; secrezione; taglio dei propeptidi all'esterno; assemblaggio in **fibrille** stabilizzate da legami crociati (lisil ossidasi). Tipi: **I** (osso, tendini, pelle; difetti → **osteogenesi imperfetta**), II (cartilagine), III (fibre reticolari, vasi; Ehlers-Danlos vascolare), **IV** (reticolo della **lamina basale**; sindrome di Alport).\n- **Fibre elastiche**: **elastina** (con legami crociati di desmosina, si deforma e ritorna) su un'impalcatura di microfibrille di **fibrillina** (mutata nella **sindrome di Marfan**). Arterie, polmone, pelle.\n- **Glicosaminoglicani (GAG)** e **proteoglicani**: catene polisaccaridiche lineari di disaccaridi ripetuti, molto **cariche negativamente** (solfati, carbossili) che attirano Na⁺ e **acqua** formando **gel idratati** che resistono alla compressione (cartilagine). L'**acido ialuronico** è un GAG libero, enorme, non solfatato; gli altri (condroitin solfato, eparan solfato, cheratan solfato, dermatan solfato) sono legati a proteine core formando **proteoglicani** (es. **aggrecano** nella cartilagine; **perlecano** nella lamina basale; sindecani sulla membrana). Legano e concentrano fattori di crescita (FGF, VEGF).\n- **Glicoproteine adesive**: **fibronectina**, **laminine**, vitronectina, tenascina; collegano componenti della matrice e cellule.\n\n**Lamina basale (membrana basale)**: sottile strato specializzato (40-120 nm) sotto gli epiteli e attorno a muscoli, adipociti, cellule di Schwann: **collagene IV**, **laminina**, **nidogeno**, **perlecano**. Funzioni: supporto, filtro (glomerulo renale), polarità, barriera alla migrazione (superarla è il segno dell'invasività dei carcinomi).\n\nFunzioni generali della MEC: sostegno meccanico (trazione con collagene, compressione con proteoglicani), elasticità, riserva di segnali, binari per la migrazione, controllo del comportamento cellulare.",
      },
      {
        id: 'degradazione',
        title: 'La degradazione della matrice extracellulare',
        body:
          "La MEC è continuamente **rimodellata** (sviluppo, crescita, cicatrizzazione, ciclo mestruale, angiogenesi, migrazione dei leucociti).\n\n- **Metalloproteasi della matrice (MMP)**: famiglia di proteasi **zinco-dipendenti** (oltre 20), secrete come **zimogeni** inattivi (pro-MMP, con un \"interruttore cisteinico\" che blocca lo zinco) o ancorate alla membrana (MT-MMP). Attivate per taglio proteolitico. Es.: collagenasi (MMP-1, -8, -13) che tagliano il collagene fibrillare; **gelatinasi** (MMP-2, -9) che degradano il **collagene IV** della lamina basale.\n- **ADAM** e **ADAMTS** (metalloproteasi con domini disintegrinici; tagliano proteoglicani come l'aggrecano, liberano fattori di crescita legati alla membrana).\n- **Serin-proteasi**: **plasmina** (generata dal plasminogeno grazie all'**attivatore del plasminogeno tPA/uPA**), che degrada la fibrina e attiva le pro-MMP.\n\n**Controllo**: espressione genica, attivazione degli zimogeni, localizzazione (solo vicino alla cellula), e **inibitori**: **TIMP** (*Tissue Inhibitors of MetalloProteinases*) per le MMP, **PAI-1** per gli attivatori del plasminogeno.\n\nRilevanza: l'eccesso di attività proteolitica contribuisce a **invasione tumorale e metastasi**, artrite reumatoide, osteoartrosi, enfisema (elastasi), aneurismi; la sua carenza o l'eccesso di sintesi a **fibrosi**.",
      },
      {
        id: 'integrine',
        title: "L'ancoraggio alla matrice tramite integrine; la fibronectina",
        body:
          "Le **integrine** sono i principali recettori per la MEC. Sono **eterodimeri transmembrana** di una subunità **α** e una **β** (nell'uomo 18 α e 8 β → 24 combinazioni con specificità diverse). La porzione extracellulare lega proteine della matrice (spesso la sequenza **RGD**: Arg-Gly-Asp); la breve coda citoplasmatica (soprattutto della β) lega proteine adattatrici.\n\n**Legame bidirezionale con il citoscheletro**:\n- nelle **adesioni focali** (fibroblasti in coltura) e nei complessi di adesione, le integrine si legano all'**actina** tramite **talina**, **vinculina**, α-actinina, paxillina;\n- negli **emidesmosomi** (epiteli), l'integrina **α6β4** lega la **laminina** e, tramite **plectina** e BP180/BP230, i **filamenti intermedi di cheratina**.\n\n**Attivazione bidirezionale**:\n- **segnalazione \"inside-out\"**: segnali interni (es. chemiochine nei leucociti) fanno legare **talina** e **kindlina** alla coda β → le integrine passano da una conformazione **piegata a bassa affinità** a una **estesa ad alta affinità**. Fondamentale per l'adesione rapida dei leucociti all'endotelio (integrina LFA-1/ICAM-1).\n- **segnalazione \"outside-in\"**: il legame al ligando e il raggruppamento (**clustering**) delle integrine reclutano e attivano chinasi come **FAK** (*Focal Adhesion Kinase*) e **Src**, che attivano vie di sopravvivenza e proliferazione (PI3K-Akt, Ras-MAPK) e le Rho GTPasi. Le cellule epiteliali che perdono l'ancoraggio muoiono per **anoikis** (apoptosi da distacco); le cellule tumorali spesso vi sfuggono.\n\n**L'esempio della fibronectina**: grande glicoproteina **dimerica** (due catene unite da ponti disolfuro all'estremità C-terminale), composta da moduli ripetuti (tipi I, II, III). Ha **domini di legame** per **collagene**, **eparina/proteoglicani**, fibrina e, nel **modulo III-10**, la sequenza **RGD** riconosciuta dall'integrina **α5β1** (con un sito sinergico nel modulo III-9). Esiste in forma **plasmatica solubile** (dal fegato; coagulazione, guarigione delle ferite) e **cellulare** insolubile. L'assemblaggio in **fibrille** non è spontaneo: richiede le **integrine** e la **tensione dell'actomiosina**, che stira la fibronectina esponendo siti criptici di autoassociazione → esempio di **meccanosensibilità** della matrice stessa. Guida la migrazione delle cellule nell'embrione (cresta neurale) e nella guarigione delle ferite.",
      },
      {
        id: 'meccano',
        title: 'Le basi generali della meccanotrasduzione',
        body:
          "La **meccanotrasduzione** è la conversione di stimoli **meccanici** (stiramento, compressione, flusso, rigidità del substrato) in **segnali biochimici**.\n\nSensori e meccanismi:\n- **Integrine e adesioni focali**: sotto tensione, la **talina** si srotola esponendo siti criptici per la **vinculina**, che rinforza il legame con l'actina (**rinforzo dell'adesione** proporzionale alla forza); le integrine formano **catch bonds** (legami che si rafforzano sotto carico); p130Cas viene stirato e fosforilato.\n- **Canali ionici meccanosensibili** (Piezo1/2, nella sensazione tattile, nella regolazione della pressione e del volume degli eritrociti).\n- **Ciglia primarie** (flusso nei tubuli renali).\n- **Citoscheletro e nucleo**: le forze sono trasmesse da MEC → integrine → actina → **LINC** → lamina → cromatina; la deformazione del nucleo e l'apertura dei pori possono alterare la trascrizione.\n- **Vie di segnalazione**: Rho/ROCK (contrattilità), FAK/Src, e i coattivatori **YAP/TAZ**, che su substrati **rigidi** o in cellule distese entrano nel nucleo e promuovono proliferazione; su substrati morbidi o in cellule compatte restano citoplasmatici (via Hippo).\n\nEsempi: le cellule staminali mesenchimali differenziano in **neuroni** su substrati morbidi, in **muscolo** su substrati intermedi e in **osso** su substrati rigidi; l'endotelio si allinea al flusso sanguigno; l'osso si rimodella in risposta al carico; la rigidità aumentata della matrice nei tumori e nella fibrosi favorisce proliferazione e invasione.",
      },
    ],
    steps: {
      title: 'Dalla forza meccanica al gene',
      items: ['La cellula aderisce alla fibronectina tramite α5β1', 'La tensione dell\'actomiosina stira la talina', 'La vinculina si lega e rinforza l\'adesione', 'FAK/Src e Rho/ROCK vengono attivate', 'La forza è trasmessa al nucleo via LINC e lamina', 'YAP/TAZ entrano nel nucleo e modificano l\'espressione genica'],
    },
    examples: [
      'Analogia: la MEC è il cemento armato del tessuto: il collagene è il ferro (resiste alla trazione), i proteoglicani idratati sono il calcestruzzo (resistono alla compressione).',
      'Nell\'osteogenesi imperfetta mutazioni del collagene I (spesso sostituzioni di Gly) rendono le ossa fragili: effetto dominante negativo sulla tripla elica.',
      'Gli integrin-antagonisti (es. natalizumab contro α4) sono usati nella sclerosi multipla per bloccare l\'ingresso dei linfociti nel SNC.',
    ],
    deepDive:
      "La **transizione epitelio-mesenchimale (EMT)**, attivata da TGF-β e altri segnali, porta le cellule epiteliali a perdere E-caderina e polarità, a esprimere vimentina, MMP e integrine diverse, acquisendo capacità migratorie e invasive: è fisiologica nello sviluppo (gastrulazione, cresta neurale) e nella guarigione delle ferite, ma è sfruttata dalle cellule tumorali per metastatizzare e contribuisce alla fibrosi.",
    links: ['u6-giunzioni', 'u5-actina', 'u5-filamenti-intermedi', 'u5-re-golgi', 'u4-mendel'],
    mistakes: [
      'Dire che le integrine sono omodimeri: sono eterodimeri α/β.',
      'Confondere emidesmosomi (integrine + cheratine) e adesioni focali (integrine + actina).',
      'Dire che la fibronectina si assembla spontaneamente in fibrille: serve la trazione cellulare tramite integrine.',
      'Dimenticare che le MMP sono secrete come zimogeni e regolate dai TIMP.',
    ],
    summary: [
      'MEC: collageni (Gly-X-Y, I-IV), elastina e fibrillina, GAG e proteoglicani idratati, glicoproteine adesive; lamina basale (collagene IV, laminina).',
      'Degradazione: MMP (zinco, zimogeni, TIMP), ADAM, plasmina; rimodellamento, invasione tumorale.',
      'Integrine α/β: legano RGD; adesioni focali (actina via talina/vinculina), emidesmosomi (α6β4, cheratine).',
      'Segnalazione inside-out (talina, kindlina) e outside-in (FAK, Src); anoikis.',
      'Fibronectina: dimero, RGD (III-10) per α5β1, fibrillogenesi dipendente dalla tensione.',
      'Meccanotrasduzione: talina/vinculina, Piezo, LINC, YAP/TAZ; rigidità e differenziamento.',
    ],
    flashcards: fc([
      ['Sequenza tipica del collagene?', 'Gly-X-Y, con X e Y spesso prolina e idrossiprolina.'],
      ['Perché la vitamina C è necessaria per il collagene?', 'È cofattore delle prolil- e lisil-idrossilasi del RE; senza di essa la tripla elica è instabile (scorbuto).'],
      ['Componenti della lamina basale?', 'Collagene IV, laminina, nidogeno, perlecano.'],
      ['Che cosa sono le MMP?', 'Metalloproteasi zinco-dipendenti che degradano la matrice, secrete come zimogeni e inibite dai TIMP.'],
      ['Che cos\'è la sequenza RGD?', 'Arg-Gly-Asp, motivo della fibronectina (e altre) riconosciuto da molte integrine.'],
      ['Differenza tra segnalazione inside-out e outside-in delle integrine?', 'Inside-out: segnali interni (talina, kindlina) aumentano l\'affinità. Outside-in: il legame al ligando attiva FAK, Src e vie a valle.'],
      ['Che cos\'è l\'anoikis?', 'Apoptosi indotta dalla perdita di ancoraggio alla matrice.'],
      ['Che cos\'è la meccanotrasduzione?', 'Conversione di stimoli meccanici in segnali biochimici (integrine, talina/vinculina, Piezo, LINC, YAP/TAZ).'],
    ]),
    quiz: [
      sq('Un peptide RGD solubile aggiunto a fibroblasti in coltura:', ['Aumenta l\'adesione alla fibronectina', 'Compete con la fibronectina e riduce l\'adesione', 'Attiva le MMP', 'Non ha effetti'], 1, 'Occupa i siti di legame delle integrine.', 'ragionamento'),
      sq('L\'invasione di un carcinoma attraverso la lamina basale richiede soprattutto:', ['Collagenasi per il collagene I', 'Gelatinasi (MMP-2/9) che degradano il collagene IV', 'Elastina', 'Ialuronidasi'], 1, 'Il collagene IV è il principale componente della lamina basale.', 'ragionamento'),
      mq('Quali proteine collegano le integrine all\'actina?', ['Talina', 'Vinculina', 'Plectina', 'α-actinina'], [0, 1, 3], 'La plectina collega α6β4 ai filamenti intermedi negli emidesmosomi.'),
      sq('I proteoglicani resistono alla compressione perché:', ['Formano fibre rigide', 'Le cariche negative attirano acqua formando gel idratati', 'Sono legati al collagene IV', 'Hanno ponti disolfuro'], 1, 'Pressione di turgore del gel.', 'meccanismo'),
      oq('Perché si dice che la fibronectina è un esempio di matrice meccanosensibile?', 'Perché la sua polimerizzazione in fibrille richiede che le cellule la tirino tramite integrine e actomiosina: la tensione apre la molecola ed espone siti criptici di autoassociazione. Così la quantità e l\'organizzazione della matrice dipendono dalle forze generate dalle cellule, che a loro volta rispondono alla rigidità della matrice: un circuito reciproco.', 'La matrice "sente" la forza.'),
    ],
    oral: [
      oral('Descrivi le integrine e il loro ruolo nella segnalazione.', "Le integrine sono eterodimeri transmembrana di subunità α e β che legano componenti della matrice come fibronectina, laminina e collagene, spesso attraverso il motivo RGD. Le code citoplasmatiche si collegano al citoscheletro: nelle adesioni focali all'actina tramite talina, vinculina e α-actinina; negli emidesmosomi l'integrina α6β4 lega la laminina e, tramite plectina, i filamenti intermedi di cheratina. La segnalazione è bidirezionale: nella modalità inside-out segnali intracellulari portano talina e kindlina a legare la coda β, facendo passare l'integrina da una conformazione piegata a bassa affinità a una estesa ad alta affinità, come accade nei leucociti; nella modalità outside-in il legame al ligando e il clustering attivano FAK e Src, quindi vie come PI3K-Akt, Ras-MAPK e Rho, che promuovono sopravvivenza, proliferazione e migrazione. La perdita di ancoraggio causa anoikis. Le integrine sono anche meccanosensori: la tensione srotola la talina ed espone siti per la vinculina.", ['Eterodimeri α/β e RGD', 'Collegamento all\'actina e alle cheratine', 'Inside-out', 'Outside-in (FAK, Src)', 'Anoikis'], ['Meccanotrasduzione', 'Fibronectina e α5β1'], ['Dire che sono omodimeri']),
    ],
  },
  {
    id: 'u6-giunzioni',
    unit: 6,
    title: 'Adesione cellula-cellula e giunzioni cellulari',
    minutes: 35,
    covers: ['6.caderine', '6.giunzioni'],
    diagram: 'junctions',
    intro:
      "Per formare tessuti le cellule devono riconoscersi, aderire tra loro in modo selettivo e stabilire contatti specializzati che sigillano, ancorano o mettono in comunicazione cellule vicine. Gli epiteli ne sono l'esempio più chiaro.",
    sections: [
      {
        id: 'cam',
        title: 'Riconoscimento cellulare e formazione dei tessuti: caderine e CAM',
        body:
          "Le **molecole di adesione cellulare (CAM)** si dividono in famiglie:\n\n- **Caderine**: adesione **Ca²⁺-dipendente**, in genere **omofilica** (una caderina lega la stessa caderina sulla cellula vicina). Hanno 5 domini extracellulari ripetuti (EC) che diventano rigidi quando legano Ca²⁺ (senza Ca²⁺ si \"afflosciano\" e vengono degradate dalle proteasi: per questo per dissociare i tessuti si usa EDTA). Tipi: **E-caderina** (epiteli), **N-caderina** (neuroni, muscolo, fibroblasti), **P-caderina** (placenta, epidermide), **VE-caderina** (endotelio); caderine desmosomiali (**desmogleine** e **desmocolline**); protocaderine (neuroni).\n- **CAM della superfamiglia delle immunoglobuline (IgSF)**: adesione **Ca²⁺-indipendente**, omofilica o eterofilica. Es. **N-CAM** (neuroni; la sua polisialilazione riduce l'adesione e favorisce la plasticità), **ICAM** (endotelio, ligandi delle integrine leucocitarie), L1, PECAM.\n- **Selectine**: lectine **Ca²⁺-dipendenti** che legano **carboidrati** (sialil-Lewis X) in modo **eterofilico** e transitorio. **L-** (leucociti), **E-** (endotelio attivato), **P-selectina** (piastrine ed endotelio). Mediano il **rotolamento** dei leucociti sull'endotelio infiammato, prima dell'adesione stabile con integrine-ICAM e della diapedesi.\n- **Integrine** (alcune mediano adesioni cellula-cellula, es. LFA-1 con ICAM-1).\n\n**Formazione dei tessuti**: la **adesione selettiva** permette alle cellule di \"riconoscersi\" e **segregarsi** (esperimenti di Steinberg e Townes-Holtfreter: cellule embrionali dissociate si riorganizzano secondo il tipo e la quantità di caderine espresse – ipotesi dell'adesione differenziale). Durante lo sviluppo cambiano le caderine espresse (es. la cresta neurale passa da N- a caderina-7 per migrare). La **perdita di E-caderina** (EMT) favorisce l'invasività dei carcinomi; mutazioni germinali di CDH1 → carcinoma gastrico diffuso ereditario.",
      },
      {
        id: 'giunzioni',
        title: 'I tipi di giunzioni cellulari',
        body:
          "**1. Giunzioni occludenti (strette, tight junctions)** – zonula occludens:\n- la parte più **apicale** del complesso giunzionale degli epiteli;\n- fili di **claudine** e **occludina** (proteine a 4 passaggi transmembrana) che si saldano con quelle della cellula vicina come \"cuciture\" a rete;\n- collegate all'actina tramite **ZO-1, ZO-2, ZO-3**;\n- funzioni: **barriera** al passaggio paracellulare di soluti (la selettività dipende dalle claudine: alcune formano pori per specifici ioni, es. claudina-16 per Mg²⁺ nel rene) e **recinto (fence)** che separa i domini **apicale** e **basolaterale** della membrana, mantenendo la **polarità**;\n- esempi: barriera ematoencefalica, epitelio intestinale; la tossina di Clostridium perfringens e alcuni virus le sfruttano.\n\n**2. Giunzioni aderenti (zonula adherens)**:\n- **cintura** continua sotto le giunzioni strette;\n- **caderine classiche** (E-caderina) collegate all'**actina** tramite **β-catenina**, **α-catenina** (e vinculina), **p120-catenina** (che stabilizza la caderina in membrana);\n- funzioni: adesione meccanica, organizzazione dell'anello di actomiosina apicale (morfogenesi: piegamento degli epiteli, chiusura del tubo neurale), meccanosensibilità; la **β-catenina** è anche un effettore della via **Wnt** (fattore di trascrizione con TCF/LEF): un esempio di legame tra adesione e segnalazione.\n\n**3. Desmosomi (macula adherens)**:\n- giunzioni **a bottone** puntiformi;\n- caderine desmosomiali (**desmogleine** e **desmocolline**) collegate ai **filamenti intermedi** (cheratine; desmina nel cuore) tramite una **placca** di **placoglobina** (γ-catenina), **placofilline** e **desmoplachina**;\n- funzione: **resistenza meccanica** (abbondanti in epidermide e cuore);\n- patologia: **pemfigo volgare** (autoanticorpi contro la **desmogleina 3**/1 → bolle intraepidermiche per perdita di coesione, acantolisi); cardiomiopatia aritmogena (mutazioni di placofillina-2, desmoplachina).\n\n**4. Emidesmosomi**:\n- \"mezzi desmosomi\" che ancorano la cellula **alla lamina basale** (giunzione cellula-matrice);\n- **integrina α6β4** e **collagene XVII (BP180)** legano la **laminina-332**; all'interno **plectina** e **BP230** collegano le **cheratine**;\n- patologia: **pemfigoide bolloso** (autoanticorpi contro BP180/BP230 → bolle subepidermiche); epidermolisi bollosa giunzionale.\n\n**5. Giunzioni comunicanti (gap junctions)**:\n- canali che collegano **direttamente i citoplasmi** di cellule adiacenti;\n- ogni cellula contribuisce con un **connessone** (emicanale) formato da **6 connessine**; due connessoni si allineano formando un canale di ~1,5 nm;\n- passano **ioni** e **piccole molecole < ~1 kDa** (cAMP, IP₃, Ca²⁺, glucosio, ATP), non macromolecole;\n- funzioni: **accoppiamento elettrico** (propagazione sincrona del potenziale d'azione nel **cuore** e nella muscolatura liscia; sinapsi elettriche), coordinamento metabolico (cristallino, osso, follicolo ovarico);\n- regolate: si chiudono con **Ca²⁺ elevato** o pH basso (isolano le cellule danneggiate);\n- patologia: mutazioni di **connessina 26** (GJB2) → causa più comune di sordità congenita non sindromica; connessina 32 → Charcot-Marie-Tooth X-linked.\n\n(Nelle piante, i plasmodesmi svolgono funzioni analoghe.)",
        table: {
          caption: 'Giunzioni cellulari',
          head: ['Giunzione', 'Proteine transmembrana', 'Citoscheletro', 'Funzione'],
          rows: [
            ['Occludente', 'Claudine, occludina', 'Actina (ZO-1)', 'Barriera paracellulare, polarità'],
            ['Aderente', 'Caderine classiche', 'Actina (catenine)', 'Adesione, morfogenesi'],
            ['Desmosoma', 'Desmogleine, desmocolline', 'Filamenti intermedi', 'Resistenza meccanica'],
            ['Emidesmosoma', 'Integrina α6β4, BP180', 'Filamenti intermedi', 'Ancoraggio alla lamina basale'],
            ['Comunicante', 'Connessine', '—', 'Passaggio di ioni e piccole molecole'],
          ],
        },
        keyPoint: 'Dall\'apice alla base: occludente → aderente → desmosomi; emidesmosomi sulla lamina basale; gap junction lungo la membrana laterale.',
      },
    ],
    examples: [
      'Analogia: giunzioni strette = cerniera stagna; giunzioni aderenti = cintura; desmosomi = bottoni a pressione; emidesmosomi = chiodi nel pavimento; gap junction = finestre tra stanze.',
      'La diarrea da tossine che allentano le giunzioni strette dell\'intestino deriva dalla perdita della barriera paracellulare.',
      'La propagazione dell\'impulso nel miocardio dipende dalle gap junction dei dischi intercalari (connessina 43).',
    ],
    deepDive:
      "Il **complesso di polarità** (Par3/Par6/aPKC, Crumbs, Scribble/Dlg/Lgl) definisce i domini apicale e basolaterale e coordina la formazione delle giunzioni strette. La perdita di polarità epiteliale è un evento precoce nella trasformazione tumorale; alcuni oncogeni virali (E6 di HPV) degradano proteine di polarità come Dlg e Scribble.",
    links: ['u6-matrice', 'u5-filamenti-intermedi', 'u5-actina', 'u5-endocitosi', 'u5-membrane'],
    mistakes: [
      'Dire che le giunzioni aderenti si collegano ai filamenti intermedi: si collegano all\'actina (i desmosomi agli IF).',
      'Confondere desmosomi (cellula-cellula, caderine) ed emidesmosomi (cellula-matrice, integrine).',
      'Dire che le gap junction lasciano passare proteine.',
      'Dire che le caderine sono Ca²⁺-indipendenti.',
    ],
    summary: [
      'CAM: caderine (Ca²⁺, omofiliche), IgSF (N-CAM, ICAM; Ca²⁺-indipendenti), selectine (carboidrati), integrine.',
      'Adesione differenziale → segregazione e formazione dei tessuti; perdita di E-caderina → invasività.',
      'Occludenti (claudine, occludina): barriera e recinto. Aderenti (caderine-catenine-actina).',
      'Desmosomi (desmogleine/desmocolline-placca-IF): pemfigo. Emidesmosomi (α6β4-laminina-IF): pemfigoide.',
      'Gap junction: connessoni di 6 connessine, < 1 kDa, accoppiamento elettrico e metabolico.',
    ],
    flashcards: fc([
      ['Caratteristiche delle caderine?', 'Adesione Ca²⁺-dipendente, generalmente omofilica; collegate all\'actina tramite catenine.'],
      ['Ruolo delle selectine?', 'Legano carboidrati in modo Ca²⁺-dipendente, mediano il rotolamento dei leucociti sull\'endotelio.'],
      ['Proteine delle giunzioni strette?', 'Claudine e occludina, collegate all\'actina da ZO-1/2/3.'],
      ['Due funzioni delle giunzioni strette?', 'Barriera al passaggio paracellulare e recinto tra domini apicale e basolaterale.'],
      ['A quale citoscheletro si legano i desmosomi?', 'Filamenti intermedi (cheratine), tramite placoglobina e desmoplachina.'],
      ['Che cosa causa il pemfigo volgare?', 'Autoanticorpi contro la desmogleina 3 (e 1): perdita di coesione tra cheratinociti.'],
      ['Struttura delle gap junction?', 'Due connessoni (6 connessine ciascuno) allineati formano un canale per molecole < 1 kDa.'],
      ['Doppio ruolo della β-catenina?', 'Adesione (lega caderine e α-catenina) e trascrizione nella via Wnt.'],
    ]),
    quiz: [
      sq('Trattando un epitelio con EDTA (chelante del Ca²⁺) si indeboliscono soprattutto:', ['Gap junction', 'Adesioni mediate da caderine', 'Adesioni mediate da N-CAM', 'Legami collagene-fibronectina'], 1, 'Le caderine richiedono Ca²⁺.', 'ragionamento'),
      sq('Un paziente con bolle subepidermiche e anticorpi anti-BP180 ha un difetto di:', ['Desmosomi', 'Emidesmosomi', 'Giunzioni strette', 'Gap junction'], 1, 'Pemfigoide bolloso.', 'ragionamento'),
      mq('Quali molecole passano attraverso le gap junction?', ['Ca²⁺', 'cAMP', 'IP₃', 'mRNA'], [0, 1, 2], 'Le macromolecole non passano.'),
      sq('La funzione "recinto" delle giunzioni strette mantiene:', ['L\'adesione alla lamina basale', 'La polarità apicale-basolaterale delle proteine di membrana', 'L\'accoppiamento elettrico', 'La resistenza alla trazione'], 1, 'Impedisce la diffusione laterale tra i domini.', 'meccanismo'),
      oq('Perché le gap junction si chiudono quando il Ca²⁺ intracellulare aumenta molto?', 'Perché un forte aumento di Ca²⁺ (o calo di pH) indica danno o morte cellulare: chiudendo i canali la cellula danneggiata viene isolata, evitando che le cellule vicine perdano metaboliti o vengano invase da Ca²⁺ in eccesso, limitando la propagazione del danno.', 'Meccanismo di protezione del tessuto.'),
    ],
    oral: [
      oral('Descrivi i tipi di giunzioni cellulari di un epitelio.', "In un epitelio il complesso giunzionale comprende, dall'apice verso la base, le giunzioni occludenti, formate da fili di claudine e occludina collegati all'actina da ZO-1, che sigillano lo spazio paracellulare e separano i domini apicale e basolaterale; le giunzioni aderenti, una cintura di E-caderine Ca²⁺-dipendenti collegate all'actina tramite β- e α-catenina, importanti per adesione e morfogenesi; i desmosomi, giunzioni puntiformi di desmogleine e desmocolline collegate ai filamenti intermedi di cheratina tramite una placca di placoglobina e desmoplachina, che conferiscono resistenza meccanica e sono bersaglio degli autoanticorpi nel pemfigo. Gli emidesmosomi ancorano la cellula alla lamina basale tramite l'integrina α6β4 e BP180 che legano la laminina, collegandosi alle cheratine con la plectina. Le giunzioni comunicanti sono canali formati da connessoni di sei connessine che permettono il passaggio di ioni e piccole molecole e l'accoppiamento elettrico e metabolico.", ['Cinque tipi e posizione', 'Proteine transmembrana', 'Collegamento al citoscheletro', 'Funzioni', 'Malattie'], ['β-catenina e Wnt', 'Connessina 26'], ['Collegare le aderenti agli IF']),
    ],
  },
  {
    id: 'u6-segnalazione',
    unit: 6,
    title: 'Principi della segnalazione cellulare e recettori',
    minutes: 35,
    covers: ['6.tipi-segnale', '6.trasduzione', '6.recettori', '6.canali-ionici'],
    diagram: 'signaling',
    intro:
      "Le cellule di un organismo pluricellulare comunicano continuamente con segnali chimici. Una **molecola segnale** (ligando) viene riconosciuta da un **recettore** specifico; l'informazione viene poi **trasdotta** e amplificata attraverso cascate di proteine all'interno della cellula, fino a una **risposta** (variazione del metabolismo, dell'espressione genica, della forma, della divisione o della sopravvivenza).",
    sections: [
      {
        id: 'tipi',
        title: 'Tipi di segnalazione',
        body:
          "- **Da contatto (iuxtacrina)**: la molecola segnale resta legata alla membrana della cellula emittente e agisce sulla cellula a contatto. Esempio: **Notch-Delta** (inibizione laterale nello sviluppo neurale), presentazione dell'antigene ai linfociti T.\n- **Autocrina**: la cellula risponde a segnali che essa stessa secerne (es. IL-2 nei linfociti T attivati; frequente nelle cellule tumorali che producono i propri fattori di crescita).\n- **Paracrina**: segnali che agiscono su cellule **vicine**, diffondendo localmente (fattori di crescita, citochine, istamina, ossido nitrico). Rapidamente captati, degradati o immobilizzati nella matrice.\n- **Endocrina**: **ormoni** secreti da ghiandole endocrine nel **sangue** e trasportati a cellule bersaglio **distanti** (insulina, cortisolo, adrenalina, ormoni tiroidei). Lenta, a lungo raggio, a concentrazioni molto basse.\n- **Sinaptica (neuronale)**: il neurone trasmette il segnale elettrico lungo l'assone e rilascia un **neurotrasmettitore** in una **sinapsi**, a distanza brevissima (~20-40 nm) da una specifica cellula bersaglio: segnale rapido, preciso e localizzato.\n\nLa stessa molecola può agire in modi diversi (l'adrenalina è ormone e neurotrasmettitore) e lo stesso segnale può dare risposte diverse in cellule diverse (l'acetilcolina rallenta il cuore tramite recettori muscarinici, fa contrarre il muscolo scheletrico tramite recettori nicotinici, induce la secrezione nelle ghiandole salivari).",
      },
      {
        id: 'trasduzione',
        title: 'La trasduzione del segnale: elementi costitutivi e cascate',
        body:
          "Elementi di una via di segnalazione:\n1. **Molecola segnale** (primo messaggero).\n2. **Recettore**: proteina che lega il segnale con alta **specificità** e **affinità** (Kd spesso nanomolare) e cambia conformazione.\n3. **Proteine di trasduzione e amplificazione**: GTPasi (proteine G), **chinasi** e **fosfatasi**, proteine adattatrici e **impalcature (scaffold)** che organizzano i componenti, enzimi che generano **secondi messaggeri** (piccole molecole diffusibili: cAMP, cGMP, IP₃, DAG, Ca²⁺).\n4. **Proteine effettrici**: enzimi metabolici, fattori di trascrizione, proteine del citoscheletro, canali.\n5. Meccanismi di **terminazione** e **adattamento**.\n\n**Interruttori molecolari**: molte proteine di segnalazione oscillano tra uno stato **attivo** e uno **inattivo**:\n- tramite **fosforilazione/defosforilazione** (chinasi/fosfatasi);\n- tramite legame di **GTP/GDP** (proteine G: attive con GTP, inattive con GDP).\n\n**Cascate**: in una sequenza di chinasi ogni enzima ne attiva molti a valle → **amplificazione** enorme; inoltre le cascate permettono **integrazione** (più segnali convergono), **diramazione** (un segnale attiva più vie), **cross-talk**, e producono risposte graduate o a soglia (\"tutto o nulla\", con feedback positivi). I **feedback negativi** spengono il segnale e permettono adattamento.\n\nLe risposte possono essere **rapide** (secondi-minuti: modifiche di proteine esistenti, es. glicogenolisi, contrazione) o **lente** (ore: variazione dell'espressione genica, es. proliferazione, differenziamento).",
      },
      {
        id: 'recettori',
        title: 'Recettori di membrana e intracellulari; ossido nitrico e ormoni lipidici',
        body:
          "**Recettori intracellulari**: per segnali **piccoli e idrofobici** che **attraversano la membrana**.\n- **Ormoni lipidici** (steroidi: cortisolo, aldosterone, estrogeni, progesterone, testosterone; ormoni tiroidei; vitamina D; acido retinoico): viaggiano nel sangue legati a proteine di trasporto, diffondono nella cellula e legano **recettori nucleari** (citoplasmatici o nucleari) che sono **fattori di trascrizione** attivati dal ligando (vedi unità 3: Hsp90, HRE). Risposta lenta (ore) ma duratura; una risposta primaria (geni diretti) e una secondaria (geni attivati dai prodotti dei primi).\n- **Ossido nitrico (NO)**: gas che diffonde liberamente attraverso le membrane; ha **vita brevissima** (secondi) → agisce in modo **paracrino** locale. **Esempio della vasodilatazione**: l'acetilcolina (o lo stress di taglio del flusso) agisce sui GPCR delle **cellule endoteliali** → aumento di Ca²⁺ → Ca²⁺/calmodulina attiva la **NO sintasi endoteliale (eNOS)**, che produce NO dall'**arginina** → NO diffonde nelle **cellule muscolari lisce** vicine e lega l'**eme** della **guanilato ciclasi solubile** (recettore intracellulare con attività enzimatica) → aumento di **cGMP** → attivazione della **PKG** → riduzione del Ca²⁺ e **rilasciamento** del muscolo → **vasodilatazione**. La **nitroglicerina** (angina) libera NO; il **sildenafil** inibisce la PDE5 che degrada il cGMP. Il NO è anche neurotrasmettitore e mediatore dei macrofagi (iNOS).\n\n**Recettori di membrana** (di superficie): per segnali **idrofili** o troppo grandi (peptidi, proteine, neurotrasmettitori, amine). Tre classi principali:\n1. **Recettori accoppiati a canali ionici** (ionotropici);\n2. **Recettori accoppiati a proteine G (GPCR)**;\n3. **Recettori accoppiati a enzimi** (soprattutto **recettori tirosin-chinasici**; anche serin/treonin-chinasici come il recettore del TGF-β, recettori associati a chinasi come quelli delle citochine con JAK-STAT, guanilato ciclasi di membrana per il peptide natriuretico).\nAltre vie: Notch (proteolisi), Wnt, Hedgehog, NF-κB.",
        table: {
          caption: 'Classi di recettori',
          head: ['Recettore', 'Ligandi', 'Meccanismo', 'Velocità'],
          rows: [
            ['Intracellulare (nucleare)', 'Steroidi, tiroidei, vit. D', 'Fattore di trascrizione', 'Ore'],
            ['Guanilato ciclasi solubile', 'NO', 'Produce cGMP', 'Secondi'],
            ['Canale ionico', 'Acetilcolina (nicotinico), GABA, glutammato', 'Flusso di ioni', 'Millisecondi'],
            ['GPCR', 'Adrenalina, ormoni peptidici, odori, luce', 'Proteine G → secondi messaggeri', 'Secondi-minuti'],
            ['Recettore tirosin-chinasico', 'EGF, insulina, PDGF', 'Autofosforilazione → Ras, PI3K', 'Minuti-ore'],
          ],
        },
      },
      {
        id: 'canali',
        title: 'I recettori accoppiati a canali ionici',
        body:
          "Sono **canali ligando-dipendenti**: il legame del neurotrasmettitore apre direttamente il canale, convertendo un segnale chimico in un segnale **elettrico** in **millisecondi**. Tipici delle **sinapsi** chimiche rapide.\n\n**Esempio: recettore nicotinico dell'acetilcolina** della **giunzione neuromuscolare**: pentamero (2α, β, δ, ε/γ) con un poro centrale; il legame di **due molecole di acetilcolina** alle subunità α apre il canale, permeabile a cationi (soprattutto ingresso di **Na⁺**) → **depolarizzazione** della placca motrice (potenziale di placca) → potenziale d'azione nel muscolo. L'**acetilcolinesterasi** idrolizza rapidamente l'ACh, terminando il segnale (inibita dagli organofosfati e dai gas nervini). Il curaro blocca il recettore; nella **miastenia gravis** autoanticorpi contro il recettore nicotinico causano debolezza muscolare.\n\nAltri: recettori **GABA-A** e **glicina** (canali Cl⁻ → **iperpolarizzazione**, inibitori; potenziati da benzodiazepine e barbiturici), recettori ionotropici del **glutammato** (**AMPA**, **NMDA**, kainato; eccitatori; NMDA permeabile al Ca²⁺, importante per la plasticità sinaptica e la memoria), recettori **5-HT₃** della serotonina, P2X dell'ATP.",
      },
    ],
    steps: {
      title: 'Vasodilatazione da ossido nitrico',
      items: ['L\'acetilcolina lega GPCR sull\'endotelio', 'Aumenta il Ca²⁺ endoteliale; Ca²⁺-calmodulina attiva eNOS', 'eNOS produce NO dall\'arginina', 'NO diffonde nelle cellule muscolari lisce', 'NO attiva la guanilato ciclasi solubile: cGMP ↑', 'PKG riduce il Ca²⁺ citosolico: rilasciamento e vasodilatazione', 'La PDE5 degrada il cGMP e termina il segnale'],
    },
    examples: [
      'Analogia: la segnalazione endocrina è un annuncio alla radio (tutti possono sentirlo, solo chi ha il ricevitore risponde); la paracrina è parlare in una stanza; la sinaptica è una telefonata privata; quella da contatto è una stretta di mano.',
      'La nitroglicerina sotto la lingua dà sollievo all\'angina perché libera NO e dilata i vasi.',
      'Le benzodiazepine aumentano l\'apertura del canale GABA-A: effetto ansiolitico e sedativo.',
    ],
    deepDive:
      "La specificità della risposta dipende non solo dal recettore ma dal **contesto cellulare**: il corredo di proteine di trasduzione ed effettori presenti, l'organizzazione spaziale data da proteine **scaffold** (es. AKAP per la PKA) e dai microdomini di membrana. Le stesse vie (cAMP, MAPK) producono così risposte diverse in tessuti diversi, e la cellula integra più segnali contemporaneamente: molte cellule in coltura muoiono per apoptosi se non ricevono contemporaneamente segnali di sopravvivenza.",
    links: ['u6-gpcr', 'u6-rtk', 'u3-trascrizione-euc', 'u5-trasporto', 'u5-nucleo'],
    mistakes: [
      'Dire che gli ormoni steroidei usano recettori di membrana per agire sulla trascrizione: sono intracellulari.',
      'Confondere paracrina (cellule vicine) e autocrina (stessa cellula).',
      'Dire che il recettore dell\'NO è sulla membrana: è la guanilato ciclasi solubile.',
      'Dire che il recettore nicotinico è un GPCR: è un canale ionico (il muscarinico è un GPCR).',
    ],
    summary: [
      'Segnalazione da contatto, autocrina, paracrina, endocrina, sinaptica.',
      'Trasduzione: recettore → interruttori (chinasi, GTPasi) → secondi messaggeri → effettori; amplificazione e integrazione.',
      'Recettori intracellulari: ormoni lipidici (fattori di trascrizione); NO → guanilato ciclasi solubile → cGMP.',
      'Recettori di membrana: canali ionici, GPCR, recettori enzimatici.',
      'Canali ligando-dipendenti: nicotinico (Na⁺), GABA-A (Cl⁻), glutammato (AMPA, NMDA).',
    ],
    flashcards: fc([
      ['Cinque tipi di segnalazione?', 'Da contatto, autocrina, paracrina, endocrina, sinaptica.'],
      ['Come agisce l\'ossido nitrico?', 'Diffonde nelle cellule vicine, attiva la guanilato ciclasi solubile → cGMP → PKG → rilasciamento muscolare.'],
      ['Perché gli steroidi hanno recettori intracellulari?', 'Sono lipofili e attraversano la membrana plasmatica.'],
      ['Tre classi di recettori di membrana?', 'Accoppiati a canali ionici, accoppiati a proteine G, accoppiati a enzimi.'],
      ['Esempio di recettore canale?', 'Recettore nicotinico dell\'acetilcolina alla giunzione neuromuscolare (cationi, depolarizzazione).'],
      ['Che cosa sono gli interruttori molecolari?', 'Proteine che passano tra stato attivo/inattivo per fosforilazione o per legame GTP/GDP.'],
      ['Esempio di segnalazione da contatto?', 'Notch-Delta.'],
    ]),
    quiz: [
      sq('Il sildenafil potenzia la vasodilatazione perché:', ['Produce NO', 'Inibisce la PDE5 che degrada il cGMP', 'Attiva eNOS', 'Blocca i canali Ca²⁺'], 1, 'Più cGMP persiste più a lungo.', 'ragionamento'),
      sq('Il recettore GABA-A attivato causa:', ['Depolarizzazione per ingresso di Na⁺', 'Iperpolarizzazione per ingresso di Cl⁻', 'Aumento di cAMP', 'Fosforilazione di Ras'], 1, 'È un canale per il cloro, inibitorio.', 'meccanismo'),
      mq('Quali segnali usano recettori intracellulari?', ['Cortisolo', 'Ormone tiroideo', 'Insulina', 'Ossido nitrico'], [0, 1, 3], 'L\'insulina lega un recettore tirosin-chinasico di membrana.'),
      sq('Le cellule tumorali che producono fattori di crescita per i propri recettori usano una segnalazione:', ['Endocrina', 'Autocrina', 'Sinaptica', 'Da contatto'], 1, 'Stessa cellula che emette e riceve.', 'definizione'),
      oq('Perché la segnalazione sinaptica è più rapida e precisa di quella endocrina?', 'Perché il segnale viaggia elettricamente lungo l\'assone e il neurotrasmettitore è rilasciato a pochi nanometri da una cellula bersaglio specifica, ad alta concentrazione locale, agendo spesso su canali ionici (ms); viene poi rapidamente rimosso. Nella endocrina l\'ormone deve diffondere nel sangue, è diluito, raggiunge tutte le cellule e agisce solo su quelle con recettori, spesso attraverso cascate o trascrizione più lente.', 'Distanza, concentrazione e tipo di recettore.'),
    ],
    oral: [
      oral('Descrivi i tipi di recettori e un esempio di recettore intracellulare.', "I segnali idrofili o di grandi dimensioni non attraversano la membrana e agiscono su recettori di superficie: recettori canale, che aprono un poro per ioni come il recettore nicotinico; recettori accoppiati a proteine G, che attivano proteine G eterotrimeriche e la produzione di secondi messaggeri; recettori accoppiati a enzimi, come i recettori tirosin-chinasici. I segnali piccoli e idrofobici, come ormoni steroidei, tiroidei, vitamina D e il gas ossido nitrico, attraversano la membrana e agiscono su recettori intracellulari. Gli ormoni steroidei legano recettori nucleari che sono fattori di trascrizione. L'ossido nitrico, prodotto dall'eNOS endoteliale attivata da Ca²⁺-calmodulina in risposta all'acetilcolina, diffonde nelle cellule muscolari lisce e lega l'eme della guanilato ciclasi solubile, aumentando il cGMP; la PKG riduce il Ca²⁺ e causa rilasciamento e vasodilatazione. La breve vita del NO lo rende un segnale paracrino locale; nitroglicerina e sildenafil sfruttano questa via.", ['Classi di recettori di membrana', 'Recettori intracellulari', 'Via del NO', 'cGMP e PKG'], ['Nitroglicerina, sildenafil', 'Ormoni steroidei e HRE'], ['Dire che l\'NO agisce su un GPCR']),
    ],
  },
  {
    id: 'u6-gpcr',
    unit: 6,
    title: 'Recettori accoppiati a proteine G, secondi messaggeri e visione',
    minutes: 50,
    covers: ['6.gpcr', '6.gef-gap', '6.secondi', '6.desens'],
    diagram: 'gpcr',
    intro:
      "I **recettori accoppiati a proteine G (GPCR)** sono la più grande famiglia di recettori di membrana (~800 geni nell'uomo) e il bersaglio di circa un terzo dei farmaci. Rispondono a stimoli diversissimi: ormoni, neurotrasmettitori, odori, sapori, luce. Funzionano tutti con lo stesso principio: attivare una **proteina G** che regola enzimi o canali producendo **secondi messaggeri**.",
    sections: [
      {
        id: 'gpcr',
        title: 'Struttura dei GPCR e proteine G trimeriche',
        body:
          "**GPCR**: singola catena polipeptidica con **7 eliche transmembrana** (recettori a serpentina), N-terminale extracellulare e C-terminale citosolico. Il ligando lega una tasca extracellulare/transmembrana → cambio conformazionale delle eliche (soprattutto TM6) → esposizione di un sito citosolico per la proteina G. Il recettore attivato funziona da **GEF** per la proteina G.\n\n**Proteine G trimeriche (eterotrimeriche)**: tre subunità **α, β, γ**. La **Gα** lega GTP/GDP ed è una GTPasi; **β e γ** formano un dimero stabile (**Gβγ**). α e γ sono ancorate alla membrana tramite lipidi.\n\n**Ciclo di attivazione**:\n1. A riposo: **Gα-GDP** associata a **Gβγ** (trimero inattivo).\n2. Il recettore attivato lega il trimero e catalizza il **rilascio del GDP**; entra **GTP** (abbondante nel citosol).\n3. **Gα-GTP** si dissocia (o si riarrangia) da Gβγ: **entrambe** possono regolare effettori.\n4. **Gα idrolizza il GTP a GDP** (attività GTPasica intrinseca, accelerata dalle proteine **RGS**, che fungono da GAP) → si riassocia a Gβγ → spegnimento.\nUn recettore attivo può attivare **molte** proteine G (amplificazione).\n\n**Principali classi di Gα**:",
        table: {
          caption: 'Famiglie di proteine Gα',
          head: ['Gα', 'Effettore', 'Effetto', 'Esempi di recettori'],
          rows: [
            ['Gs', 'Adenilato ciclasi ↑', 'cAMP ↑ → PKA', 'β-adrenergici, glucagone, ADH (V2), TSH'],
            ['Gi', 'Adenilato ciclasi ↓; Gβγ apre canali K⁺', 'cAMP ↓', 'α2-adrenergici, muscarinici M2 (cuore), oppioidi'],
            ['Gq', 'Fosfolipasi C-β ↑', 'IP₃ (Ca²⁺) + DAG (PKC)', 'α1-adrenergici, muscarinici M1/M3, istamina H1, angiotensina II'],
            ['Gt (transducina)', 'PDE del cGMP ↑', 'cGMP ↓', 'Rodopsina'],
            ['G12/13', 'RhoGEF', 'Rho ↑, citoscheletro', 'Trombina, LPA'],
          ],
        },
      },
      {
        id: 'gef-gap',
        title: 'Proteine G monomeriche e proteine regolatorie GEF e GAP',
        body:
          "Le **proteine G monomeriche** (piccole GTPasi, ~20-25 kDa) sono simili alla sola subunità Gα. Superfamiglia **Ras**: famiglie **Ras** (proliferazione), **Rho** (Rho, Rac, Cdc42: citoscheletro), **Rab** (traffico vescicolare), **Arf/Sar** (rivestimenti), **Ran** (trasporto nucleare). Funzionano tutte da **interruttori binari**: **ON con GTP**, **OFF con GDP**.\n\nLa loro attività intrinseca è lenta sia nello scambio del nucleotide sia nell'idrolisi, quindi sono controllate da proteine regolatorie:\n- **GEF** (*Guanine nucleotide Exchange Factors*): favoriscono il **rilascio del GDP** e quindi il legame del GTP → **attivano**. Es. **SOS** per Ras; RCC1 per Ran; i GPCR stessi sono GEF per le G trimeriche.\n- **GAP** (*GTPase-Activating Proteins*): **stimolano l'idrolisi del GTP** (fornendo un residuo catalitico, \"dito di arginina\") → **inattivano**. Es. **NF1 (neurofibromina)** e p120-RasGAP per Ras; RanGAP; RGS per le Gα.\n- **GDI** (*GDP Dissociation Inhibitors*): mantengono Rho e Rab nella forma GDP e solubile nel citosol.\n\nRilevanza: le **mutazioni oncogeniche di Ras** (codoni 12, 13, 61) impediscono l'idrolisi del GTP anche in presenza di GAP → Ras **sempre attiva**. La perdita di **NF1** (GAP) causa neurofibromatosi di tipo 1 con aumentata attività di Ras. La **tossina colerica** ADP-ribosila **Gαs** bloccandone l'attività GTPasica → cAMP sempre elevato negli enterociti → secrezione di Cl⁻ (CFTR) e acqua → diarrea massiva. La **tossina della pertosse** ADP-ribosila **Gαi** impedendone l'attivazione → il recettore non riesce a inibire l'adenilato ciclasi.",
        keyPoint: 'GEF = accende (GDP fuori, GTP dentro). GAP = spegne (accelera l\'idrolisi del GTP).',
      },
      {
        id: 'secondi',
        title: 'Secondi messaggeri e amplificazione del segnale',
        body:
          "**cAMP (via Gs)**:\n- L'**adenilato ciclasi** (proteina di membrana) converte **ATP in cAMP**.\n- Il cAMP attiva la **proteina chinasi A (PKA)**: tetramero di 2 subunità regolatrici (R) e 2 catalitiche (C); 4 cAMP legano le R, che rilasciano le C attive.\n- La PKA fosforila Ser/Thr di molti bersagli. Es. nel fegato e nel muscolo (adrenalina, glucagone): attiva la **fosforilasi chinasi** → **glicogeno fosforilasi** → **glicogenolisi**, e inibisce la glicogeno sintasi. Nel nucleo fosforila **CREB** che attiva la trascrizione di geni con elementi CRE (es. enzimi della gluconeogenesi).\n- Il cAMP attiva anche **EPAC** (GEF per Rap) e canali CNG.\n- Viene degradato dalle **fosfodiesterasi (PDE)** a 5'-AMP (inibite da **caffeina** e teofillina).\n\n**Via dei fosfoinositidi (Gq)**:\n- La **fosfolipasi C-β (PLC-β)** idrolizza il **PI(4,5)P₂** della membrana in due messaggeri:\n  - **IP₃** (inositolo 1,4,5-trisfosfato), solubile, diffonde e apre il **recettore-canale dell'IP₃** sulla membrana del **RE** → **rilascio di Ca²⁺** nel citosol;\n  - **DAG** (diacilglicerolo), resta nella membrana e, insieme al Ca²⁺ e alla fosfatidilserina, attiva la **proteina chinasi C (PKC)**. (Gli esteri del forbolo, promotori tumorali, mimano il DAG.)\n\n**Ca²⁺** come secondo messaggero: concentrazione citosolica a riposo ~**100 nM** (contro ~1 mM extracellulare e nel RE), mantenuta da pompe (PMCA, SERCA) e scambiatori. Aumenta per apertura di canali di membrana (voltaggio-dipendenti) o del RE (recettori IP₃, recettori della **rianodina**). Agisce legando proteine come la **calmodulina** (4 siti per il Ca²⁺) → **Ca²⁺/calmodulina** attiva le **CaM-chinasi** (CaMKII, memoria), la fosfatasi **calcineurina**, la MLCK (muscolo liscio), l'eNOS, l'adenilato ciclasi in alcune cellule; e la troponina C nel muscolo striato. Spesso il segnale è codificato in **onde e oscillazioni** di Ca²⁺ la cui frequenza determina la risposta.\n\n**cGMP**: prodotto dalla guanilato ciclasi (solubile – NO – o di membrana – peptide natriuretico); attiva la PKG e canali CNG; degradato dalla PDE (PDE5, PDE6 nella retina).\n\n**Amplificazione** (es. adrenalina e glicogenolisi): 1 molecola di adrenalina → 1 recettore attiva ~10 Gs → ~10 adenilato ciclasi producono ~100 cAMP/s ciascuna → PKA → fosforilasi chinasi → glicogeno fosforilasi → **milioni** di molecole di glucosio-1-P in pochi secondi. Ogni passaggio enzimatico moltiplica il segnale.",
      },
      {
        id: 'desens',
        title: "Desensitizzazione recettoriale: l'esempio della visione",
        body:
          "**Desensitizzazione (adattamento)**: riduzione della risposta durante l'esposizione prolungata al segnale. Meccanismi per i GPCR:\n1. **Fosforilazione del recettore** attivato da parte delle **GRK** (*G protein-coupled Receptor Kinases*, es. GRK2 o βARK per il recettore β-adrenergico) o da parte di PKA/PKC (desensitizzazione eterologa).\n2. Legame delle **arrestine** al recettore fosforilato → **impediscono il legame della proteina G** (disaccoppiamento).\n3. Le arrestine fungono da adattatori per **AP2 e clatrina** → **internalizzazione** (sequestro negli endosomi): il recettore può essere **defosforilato e riciclato** (resensitizzazione) o **degradato** nei lisosomi (**down-regulation**, perdita di recettori). Le arrestine avviano anche segnali propri (MAPK).\nRilevanza: la **tolleranza** a farmaci come gli oppioidi e i β2-agonisti nell'asma.\n\n**La visione (fototrasduzione nei bastoncelli)**:\n- Il fotorecettore è la **rodopsina**: un GPCR (opsina) legato covalentemente al cromoforo **11-cis-retinale** (derivato dalla vitamina A), nei dischi del segmento esterno del bastoncello.\n- **Al buio**: alto **cGMP** tiene aperti i **canali CNG** (cationici cGMP-dipendenti) della membrana plasmatica → ingresso di Na⁺ e Ca²⁺ (\"**corrente al buio**\") → il bastoncello è **depolarizzato** (~−40 mV) e rilascia continuamente **glutammato**.\n- **Alla luce**: un fotone isomerizza l'11-cis-retinale in **tutto-trans-retinale** → la rodopsina si attiva (metarodopsina II) → attiva centinaia di **transducine (Gt)** → Gαt-GTP attiva la **fosfodiesterasi del cGMP (PDE6)** → **calo del cGMP** → **chiusura dei canali CNG** → **iperpolarizzazione** del bastoncello → **riduzione del rilascio di glutammato** → segnale alle cellule bipolari. Amplificazione: un fotone chiude centinaia di canali (il bastoncello può rispondere a un singolo fotone).\n- **Spegnimento e adattamento**: la **rodopsina chinasi (GRK1)** fosforila la rodopsina attivata e l'**arrestina** visiva vi si lega bloccando l'attivazione della transducina; la transducina idrolizza il GTP (accelerata da RGS9); la chiusura dei canali fa calare il **Ca²⁺** intracellulare, che **attiva la guanilato ciclasi** (tramite le proteine GCAP) → risintesi di cGMP → riapertura dei canali: **feedback negativo** che permette l'**adattamento alla luce** intensa. Il tutto-trans-retinale si stacca e viene rigenerato nell'epitelio pigmentato (ciclo visivo).\n- Il **buio** è dunque lo stato \"attivo\" del bastoncello e la luce lo inibisce: un esempio di GPCR che riduce un secondo messaggero.",
      },
    ],
    steps: {
      title: 'Via Gs-cAMP-PKA (adrenalina nel fegato)',
      items: ['L\'adrenalina lega il recettore β-adrenergico (GPCR)', 'Il recettore agisce da GEF: Gαs scambia GDP con GTP', 'Gαs-GTP attiva l\'adenilato ciclasi: ATP → cAMP', 'Il cAMP lega le subunità R della PKA liberando le C', 'PKA → fosforilasi chinasi → glicogeno fosforilasi', 'Glicogenolisi: glucosio rilasciato nel sangue', 'Spegnimento: GTPasi di Gα, PDE degrada il cAMP, GRK + arrestina desensitizzano'],
    },
    examples: [
      "Analogia: il GPCR è un campanello; la proteina G è il citofonista che, ricevuto lo squillo, accende la luce (adenilato ciclasi) e poi, dopo un po', la spegne da solo (GTPasi).",
      'La caffeina inibisce le fosfodiesterasi e mantiene più alto il cAMP: effetto stimolante.',
      'I β-bloccanti (propranololo) sono antagonisti dei recettori β-adrenergici: riducono frequenza e forza del cuore.',
    ],
    deepDive:
      "**Agonismo selettivo (biased agonism)**: alcuni ligandi dello stesso GPCR favoriscono la via della proteina G, altri quella dell'arrestina. Si cercano oppioidi che attivino la via G (analgesia) senza l'arrestina (associata a depressione respiratoria e tolleranza). La struttura cristallografica del complesso β2-adrenergico–Gs (Kobilka, Nobel 2012 con Lefkowitz) ha mostrato in dettaglio il meccanismo di attivazione.",
    links: ['u6-segnalazione', 'u6-rtk', 'u5-actina', 'u5-endocitosi', 'u5-traffico'],
    mistakes: [
      'Dire che la subunità che lega il GTP è la β: è la α.',
      'Dire che Gq attiva l\'adenilato ciclasi: attiva la fosfolipasi C-β.',
      'Confondere GEF (attivano) e GAP (inattivano).',
      'Pensare che la luce depolarizzi il bastoncello: lo iperpolarizza.',
      'Dire che la tossina colerica attiva Gi: modifica Gs bloccandone la GTPasi.',
    ],
    summary: [
      'GPCR: 7 TM, funzionano da GEF per G eterotrimeriche (α lega GTP; βγ).',
      'Gs (cAMP ↑), Gi (cAMP ↓), Gq (PLC-β → IP₃ + DAG), Gt (PDE6).',
      'Piccole GTPasi (Ras, Rho, Rab, Arf, Ran) regolate da GEF, GAP, GDI.',
      'Secondi messaggeri: cAMP-PKA, IP₃-Ca²⁺-calmodulina, DAG-PKC, cGMP-PKG; amplificazione.',
      'Desensitizzazione: GRK + arrestina + internalizzazione.',
      'Visione: rodopsina-11-cis-retinale, transducina, PDE6, cGMP ↓, canali CNG chiusi, iperpolarizzazione; adattamento via Ca²⁺.',
    ],
    flashcards: fc([
      ['Quante eliche transmembrana ha un GPCR?', 'Sette.'],
      ['Ciclo di una proteina G trimerica?', 'Il recettore (GEF) fa scambiare GDP→GTP su Gα; Gα-GTP e Gβγ regolano effettori; Gα idrolizza il GTP e si riassocia.'],
      ['Effettore di Gq?', 'Fosfolipasi C-β, che produce IP₃ e DAG da PI(4,5)P₂.'],
      ['Che cosa fa l\'IP₃?', 'Apre i recettori-canale dell\'IP₃ sul RE, rilasciando Ca²⁺ nel citosol.'],
      ['Come si attiva la PKA?', 'Il cAMP si lega alle subunità regolatrici, che liberano le subunità catalitiche attive.'],
      ['Differenza tra GEF e GAP?', 'GEF: favorisce lo scambio GDP→GTP (attiva). GAP: accelera l\'idrolisi del GTP (inattiva).'],
      ['Come agisce la tossina colerica?', 'ADP-ribosila Gαs bloccandone la GTPasi → cAMP sempre alto → secrezione di Cl⁻ e acqua.'],
      ['Meccanismo della desensitizzazione dei GPCR?', 'Fosforilazione da GRK, legame dell\'arrestina che blocca la proteina G e promuove l\'internalizzazione.'],
      ['Effetto della luce sul bastoncello?', 'Rodopsina → transducina → PDE6 → cGMP ↓ → chiusura dei canali CNG → iperpolarizzazione.'],
      ['Ruolo del Ca²⁺ nell\'adattamento alla luce?', 'Il calo del Ca²⁺ attiva la guanilato ciclasi (GCAP), che risintetizza cGMP.'],
    ]),
    quiz: [
      sq('Un mutante di Gαs privo di attività GTPasica causa:', ['cAMP sempre basso', 'cAMP costantemente elevato', 'Nessun effetto', 'Aumento di IP₃'], 1, 'Gαs resta attiva: come la tossina colerica.', 'ragionamento'),
      sq('La tossina della pertosse, ADP-ribosilando Gαi, causa:', ['Riduzione del cAMP', 'Aumento del cAMP per perdita dell\'inibizione dell\'adenilato ciclasi', 'Attivazione della PLC', 'Blocco della PKA'], 1, 'Gi non può più essere attivata dai suoi recettori.', 'ragionamento'),
      mq('Quali sono secondi messaggeri?', ['cAMP', 'IP₃', 'DAG', 'Adrenalina'], [0, 1, 2], 'L\'adrenalina è un primo messaggero.'),
      sq('Nel bastoncello al buio:', ['Il cGMP è basso e i canali chiusi', 'Il cGMP è alto, i canali CNG aperti, la cellula depolarizzata', 'La rodopsina è attiva', 'Non si rilascia glutammato'], 1, 'Corrente al buio.', 'meccanismo'),
      sq('Una proteina che accelera l\'idrolisi del GTP di Ras è:', ['SOS', 'NF1', 'Grb2', 'Raf'], 1, 'NF1 è una RasGAP.', 'definizione'),
      sq('L\'adrenalina può causare contrazione del muscolo liscio vasale tramite α1 e rilasciamento bronchiale tramite β2 perché:', ['La molecola cambia struttura', 'I recettori sono accoppiati a proteine G diverse (Gq vs Gs)', 'Agisce solo per via nervosa', 'Usa recettori intracellulari'], 1, 'Lo stesso ligando, recettori e vie diverse.', 'ragionamento'),
      oq('Spiega come una singola molecola di adrenalina può mobilitare milioni di molecole di glucosio.', 'Per amplificazione a cascata: un recettore attiva molte proteine Gs; ogni adenilato ciclasi produce molte molecole di cAMP; ogni PKA attiva fosforila molte molecole di fosforilasi chinasi, ognuna delle quali attiva molte glicogeno fosforilasi, ognuna delle quali libera molte molecole di glucosio-1-fosfato al secondo. I fattori moltiplicativi dei singoli passaggi si moltiplicano tra loro.', 'Ogni enzima attivato è un moltiplicatore.'),
    ],
    oral: [
      oral('Descrivi la via dei GPCR accoppiati a Gs e Gq.', "I GPCR sono recettori a sette eliche transmembrana che, legando il ligando, agiscono come GEF per le proteine G eterotrimeriche formate da Gα, che lega GDP o GTP, e dal dimero Gβγ. L'attivazione causa lo scambio di GDP con GTP sulla Gα, che si separa da Gβγ e regola effettori; l'idrolisi del GTP, accelerata dalle RGS, spegne il segnale. Con Gs, Gα-GTP attiva l'adenilato ciclasi che produce cAMP da ATP; il cAMP lega le subunità regolatrici della PKA liberando le catalitiche, che fosforilano bersagli come la fosforilasi chinasi nella glicogenolisi o CREB nel nucleo; le fosfodiesterasi degradano il cAMP. Con Gq, Gα attiva la fosfolipasi C-β, che idrolizza il PIP₂ in IP₃ e DAG: l'IP₃ apre i canali del RE rilasciando Ca²⁺, che con la calmodulina attiva CaM-chinasi e calcineurina; il DAG con il Ca²⁺ attiva la PKC. Le cascate amplificano enormemente il segnale. La risposta si spegne anche per desensitizzazione: le GRK fosforilano il recettore, le arrestine lo disaccoppiano e ne promuovono l'internalizzazione.", ['GPCR come GEF', 'Ciclo della proteina G', 'Gs-cAMP-PKA', 'Gq-PLC-IP₃-Ca²⁺-DAG-PKC', 'Spegnimento e desensitizzazione'], ['Tossine colerica e pertossica', 'Amplificazione', 'Calmodulina'], ['Invertire Gs e Gq']),
      oral('Spiega la fototrasduzione nei bastoncelli.', "Nei bastoncelli il fotorecettore è la rodopsina, un GPCR legato all'11-cis-retinale. Al buio il cGMP è alto e mantiene aperti i canali cationici CNG della membrana del segmento esterno: entrano Na⁺ e Ca²⁺, la cellula è depolarizzata a circa −40 mV e rilascia continuamente glutammato. Un fotone isomerizza il retinale a tutto-trans, la rodopsina si attiva e attiva centinaia di transducine; Gαt-GTP attiva la fosfodiesterasi PDE6, che idrolizza il cGMP. Il calo del cGMP chiude i canali, la cellula si iperpolarizza e riduce il rilascio di glutammato, segnalando la luce alle cellule bipolari. La risposta si spegne perché la rodopsina chinasi fosforila la rodopsina e l'arrestina vi si lega, la transducina idrolizza il GTP e il calo del Ca²⁺ attiva la guanilato ciclasi tramite le GCAP, ripristinando il cGMP: è l'adattamento alla luce. È un esempio di desensitizzazione recettoriale e di amplificazione, perché un fotone chiude centinaia di canali.", ['Rodopsina e retinale', 'Corrente al buio', 'Transducina e PDE6', 'Iperpolarizzazione', 'Spegnimento con GRK1 e arrestina', 'Adattamento via Ca²⁺'], ['Amplificazione', 'Ciclo visivo'], ['Dire che la luce depolarizza']),
    ],
  },
  {
    id: 'u6-rtk',
    unit: 6,
    title: 'Recettori tirosin-chinasici, Ras-MAPK, insulina, EGF e fosfoinositidi',
    minutes: 50,
    covers: ['6.rtk', '6.oncogeni', '6.insulina-egf', '6.pip'],
    diagram: 'rtk',
    intro:
      "I **recettori tirosin-chinasici (RTK)** rispondono a fattori di crescita e ormoni come EGF, PDGF, FGF, VEGF e insulina. Controllano proliferazione, sopravvivenza, differenziamento e metabolismo. Sono tra i bersagli più importanti della terapia antitumorale, perché le loro vie sono iperattive in moltissimi tumori.",
    sections: [
      {
        id: 'rtk',
        title: 'I recettori tirosin-chinasici',
        body:
          "**Struttura**: dominio extracellulare di legame al ligando, **una singola elica transmembrana**, dominio citosolico con **attività tirosin-chinasica** e regioni con tirosine regolatrici.\n\n**Attivazione**:\n1. Il ligando induce la **dimerizzazione** (o il riarrangiamento di dimeri preformati, come nel recettore dell'insulina).\n2. Le chinasi dei due recettori si avvicinano e si **trans-fosforilano** (**autofosforilazione** incrociata): la fosforilazione dell'**ansa di attivazione** aumenta l'attività chinasica; quella di altre tirosine crea **siti di attracco**.\n3. Le **fosfotirosine** vengono riconosciute da proteine con domini **SH2** (*Src Homology 2*) o **PTB** (legame alle fosfotirosine): proteine adattatrici (**Grb2**, Shc, IRS), enzimi (**PI3K**, **PLC-γ**, RasGAP, fosfatasi SHP2), fattori di trascrizione (**STAT**).\n4. Si formano **complessi di segnalazione** che attivano più vie contemporaneamente.\n\n**Spegnimento**: **tirosin-fosfatasi** (PTP1B), **endocitosi** e **degradazione** del recettore (ubiquitinazione da Cbl → lisosoma), feedback negativi.",
      },
      {
        id: 'ras',
        title: 'La via Ras-MAP chinasi',
        body:
          "1. Il recettore fosforilato lega la proteina adattatrice **Grb2** (con il suo **SH2**), che tramite i suoi domini **SH3** è legata a **SOS**, un **GEF** per Ras.\n2. SOS viene così portato alla membrana, dove si trova **Ras** (ancorata con un **farnesile**), e ne catalizza lo scambio **GDP → GTP**.\n3. **Ras-GTP** recluta alla membrana e attiva **Raf** (una **MAPKKK**, serin/treonin chinasi).\n4. Raf fosforila e attiva **MEK** (MAPKK, chinasi a doppia specificità).\n5. MEK fosforila **ERK** (MAPK) su una treonina e una tirosina del motivo TEY.\n6. **ERK** attiva entra nel **nucleo** e fosforila fattori di trascrizione (es. **Elk-1**, che con SRF induce i **geni precoci immediati** come **c-Fos**; **c-Myc**) → espressione di **ciclina D** e altri geni → **proliferazione** (superamento del punto di restrizione). ERK fosforila anche proteine citoplasmatiche (RSK).\n\n**Spegnimento**: l'attività GTPasica di Ras, stimolata dalle **GAP** (NF1, p120-RasGAP); fosfatasi delle MAPK (DUSP); feedback di ERK su SOS e Raf.\n\nIl modulo a tre chinasi (MAPKKK → MAPKK → MAPK) è conservato e usato anche da altre vie (JNK e p38 nello stress). Proteine **scaffold** (es. KSR) tengono insieme i componenti, migliorando efficienza e specificità.",
        keyPoint: 'RTK-P → Grb2 → SOS (GEF) → Ras-GTP → Raf → MEK → ERK → nucleo (Elk-1, Myc) → ciclina D.',
      },
      {
        id: 'oncogeni',
        title: 'Gli oncogeni e la trasduzione del segnale',
        body:
          "Molti **proto-oncogeni** codificano componenti delle vie di segnalazione proliferativa; mutazioni che li rendono **iperattivi** (guadagno di funzione, dominanti a livello cellulare) li trasformano in **oncogeni**. Esempi lungo la via:\n\n- **Fattori di crescita**: sovraproduzione autocrina (es. v-sis, omologo di PDGF-B).\n- **Recettori**: **amplificazione** di **HER2/ERBB2** (~20% dei carcinomi mammari; trattati con l'anticorpo **trastuzumab**); **mutazioni attivanti** o delezioni di EGFR (carcinoma polmonare; inibitori **gefitinib, erlotinib, osimertinib**; EGFRvIII nei glioblastomi senza dominio di legame, costitutivamente attivo); **traslocazioni** che creano chinasi di fusione (ALK nel polmone).\n- **Ras**: **mutazioni puntiformi** in **KRAS, NRAS, HRAS** ai codoni **12, 13, 61** (presenti in ~20-30% dei tumori umani: ~90% dei carcinomi pancreatici, ~40% dei colorettali, ~30% dei polmonari) → Ras resistente alle GAP, **bloccata nello stato GTP**. Primi inibitori diretti per KRAS G12C (sotorasib).\n- **Raf**: **BRAF V600E** (~50% dei melanomi; inibitori vemurafenib, dabrafenib, spesso in combinazione con inibitori di MEK).\n- **Tirosin-chinasi non recettoriali**: **BCR-ABL** (cromosoma Philadelphia, leucemia mieloide cronica; **imatinib**), Src.\n- **PI3K** (PIK3CA mutata) e **Akt**; perdita del soppressore **PTEN**.\n- **Fattori di trascrizione**: **MYC** (amplificato, traslocato nel linfoma di Burkitt), Fos, Jun.\n\nA questi si oppongono i **geni oncosoppressori** delle stesse vie (NF1, PTEN). Le terapie \"a bersaglio molecolare\" (anticorpi e inibitori di chinasi) sono nate dalla comprensione di queste vie, ma i tumori sviluppano spesso **resistenze** (mutazioni secondarie, attivazione di vie alternative).",
      },
      {
        id: 'insulina-egf',
        title: "Il recettore dell'insulina e il recettore dell'EGF",
        body:
          "**Recettore dell'EGF (EGFR, ErbB1/HER1)**:\n- famiglia ErbB (EGFR, HER2, HER3, HER4) che forma omo- ed eterodimeri (HER2 non lega ligandi ma è il partner preferito; HER3 ha chinasi debole);\n- monomero in assenza di ligando; l'EGF induce un cambio conformazionale che espone un **braccio di dimerizzazione**; il dimero si attiva in modo **asimmetrico** (il dominio chinasico di uno attiva l'altro);\n- autofosforilazione delle tirosine C-terminali → **Grb2/SOS-Ras-MAPK** (proliferazione), **PI3K-Akt** (sopravvivenza), **PLC-γ** (IP₃/DAG), **STAT**;\n- spegnimento: endocitosi mediata da **Cbl** (ubiquitinazione) e **degradazione lisosomiale** (down-regulation), vedi endocitosi;\n- importanza in proliferazione epiteliale e guarigione delle ferite; iperattivo in molti carcinomi.\n\n**Recettore dell'insulina (IR)**:\n- **dimero preformato** (α₂β₂ legati da ponti disolfuro): le subunità **α** extracellulari legano l'insulina; le **β** sono transmembrana con il dominio chinasico; l'insulina induce un riarrangiamento → **trans-autofosforilazione**;\n- il substrato principale è la proteina adattatrice **IRS-1/2** (*Insulin Receptor Substrate*), che viene fosforilata su molte tirosine e diventa una piattaforma per:\n  - **PI3K** (classe IA) → **PIP₃** → **PDK1** e **mTORC2** attivano **Akt (PKB)** → effetti metabolici:\n    - **traslocazione di GLUT4** dalle vescicole intracellulari alla membrana plasmatica (muscolo e tessuto adiposo) tramite fosforilazione di AS160 (una RabGAP) → **captazione del glucosio**;\n    - inibizione della **GSK3** → attivazione della **glicogeno sintasi** (sintesi di glicogeno);\n    - attivazione di **mTORC1** → sintesi proteica;\n    - inibizione dei fattori **FOXO** → riduzione della gluconeogenesi epatica;\n    - lipogenesi, inibizione della lipolisi (attivazione della PDE3B);\n  - **Grb2-SOS-Ras-MAPK** → effetti mitogenici e di crescita.\n- **Spegnimento e resistenza**: PTP1B defosforila IR; la fosforilazione di **IRS su serine** (da JNK, IKK, S6K, in condizioni di infiammazione e obesità) ne riduce la funzione → **insulino-resistenza** (diabete di tipo 2).\n\nIn sintesi: l'EGFR è soprattutto un recettore **mitogenico**; il recettore dell'insulina è soprattutto **metabolico** (via IRS-PI3K-Akt), pur condividendo le stesse cascate.",
        table: {
          caption: 'EGFR vs recettore dell\'insulina',
          head: ['', 'EGFR', 'Recettore insulina'],
          rows: [
            ['Struttura a riposo', 'Monomero', 'Dimero α₂β₂ preformato (ponti S-S)'],
            ['Attivazione', 'Dimerizzazione indotta dal ligando', 'Riarrangiamento conformazionale'],
            ['Adattatore principale', 'Grb2 diretto sul recettore', 'IRS-1/2'],
            ['Effetto prevalente', 'Proliferazione (Ras-MAPK)', 'Metabolismo (PI3K-Akt, GLUT4)'],
            ['Patologia', 'Tumori (mutazioni, amplificazioni)', 'Diabete, insulino-resistenza'],
          ],
        },
      },
      {
        id: 'pip',
        title: 'La segnalazione dei fosfoinositidi',
        body:
          "I fosfoinositidi di membrana sono anche substrati e mediatori della segnalazione:\n\n**1. Via della PLC**: la **PLC-β** (attivata da Gq) e la **PLC-γ** (attivata dagli RTK tramite il suo dominio SH2 e fosforilazione) idrolizzano il **PI(4,5)P₂** in **IP₃** (→ Ca²⁺ dal RE) e **DAG** (→ PKC). \n\n**2. Via della PI3K**:\n- La **fosfoinositide 3-chinasi di classe I** (subunità regolatrice p85 con domini SH2 + catalitica p110) viene reclutata da fosfotirosine (RTK, IRS) o da Gβγ e Ras e **fosforila il PI(4,5)P₂ in posizione 3** → **PI(3,4,5)P₃ (PIP₃)**.\n- Il PIP₃ è un **sito di attracco** in membrana per proteine con domini **PH** (*Pleckstrin Homology*): **Akt (PKB)**, **PDK1**, GEF per Rac e altri.\n- **Akt** viene fosforilata e attivata da **PDK1** (Thr308) e **mTORC2** (Ser473). Akt attiva fosforila molti bersagli:\n  - **sopravvivenza**: fosforila e inattiva **BAD** (proteina pro-apoptotica della famiglia BCL-2; fosforilata viene sequestrata da 14-3-3), inibisce i **FOXO** (che inducono geni pro-apoptotici), favorisce MDM2 (degradazione di p53);\n  - **crescita**: attiva **mTORC1** (inibendo TSC1/2, una GAP per Rheb) → sintesi proteica;\n  - **metabolismo**: GLUT4, GSK3;\n  - proliferazione: stabilizza ciclina D (inibendo GSK3).\n- **Spegnimento**: la fosfatasi **PTEN** rimuove il fosfato in 3 (PIP₃ → PIP₂); la **SHIP** lo rimuove in 5. **PTEN è un oncosoppressore** frequentemente perso nei tumori (glioblastoma, prostata, endometrio; sindrome di Cowden). Mutazioni attivanti di **PIK3CA** sono comuni nel carcinoma mammario.\n\n**3. Altri ruoli**: PI(4,5)P₂ regola canali ionici e il citoscheletro di actina; i fosfoinositidi definiscono l'identità delle membrane nel traffico (unità 5).",
        keyPoint: 'PI3K: PIP₂ → PIP₃ → Akt (via domini PH) → sopravvivenza, crescita, metabolismo. PTEN spegne (PIP₃ → PIP₂).',
      },
    ],
    steps: {
      title: 'Via PI3K-Akt',
      items: ['Il ligando attiva l\'RTK (o IRS nel caso dell\'insulina)', 'p85 (SH2) lega le fosfotirosine: PI3K reclutata in membrana', 'p110 fosforila PIP₂ → PIP₃', 'Akt e PDK1 legano il PIP₃ con i domini PH', 'PDK1 e mTORC2 fosforilano e attivano Akt', 'Akt fosforila BAD, FOXO, GSK3, TSC2: sopravvivenza, crescita, metabolismo', 'PTEN defosforila il PIP₃ e spegne il segnale'],
    },
    examples: [
      'Analogia: un RTK attivato è come una bacheca piena di post-it (fosfotirosine): ogni proteina con il "lettore" giusto (SH2) si attacca al proprio post-it e avvia un compito diverso.',
      'L\'imatinib ha trasformato la leucemia mieloide cronica da malattia letale a condizione cronica bloccando BCR-ABL.',
      'Nel diabete di tipo 2 il muscolo non trasloca GLUT4 in modo efficiente perché la via IRS-PI3K-Akt è attenuata.',
    ],
    deepDive:
      "La specificità delle risposte (proliferazione vs differenziamento) dipende anche dalla **cinetica** del segnale: nelle cellule PC12 l'EGF attiva ERK in modo **transitorio** e induce proliferazione, mentre l'NGF lo attiva in modo **prolungato** e induce differenziamento neuronale. I prodotti dei geni precoci immediati (come c-Fos) sono stabilizzati solo se ERK resta attivo abbastanza a lungo: la cellula \"legge\" la durata del segnale.",
    links: ['u6-gpcr', 'u6-segnalazione', 'u7-restrizione', 'u5-endocitosi', 'u7-apoptosi', 'u5-autofagia'],
    mistakes: [
      'Dire che Grb2 ha attività enzimatica: è un adattatore (SH2 + SH3).',
      'Dire che SOS è una GAP: è un GEF.',
      'Confondere PI3K (produce PIP₃) e PLC (scinde PIP₂ in IP₃ e DAG).',
      'Dire che PTEN è un oncogene: è un oncosoppressore (fosfatasi).',
      'Dire che il recettore dell\'insulina è un monomero che dimerizza: è un dimero preformato α₂β₂.',
    ],
    summary: [
      'RTK: dimerizzazione, trans-autofosforilazione, fosfotirosine lette da SH2/PTB.',
      'Ras-MAPK: Grb2-SOS → Ras-GTP → Raf → MEK → ERK → Elk-1, Myc, ciclina D.',
      'Oncogeni: HER2, EGFR, KRAS (12/13/61), BRAF V600E, BCR-ABL, PIK3CA, MYC; farmaci mirati.',
      'EGFR: mitogenico, monomero → dimero, down-regulation via Cbl.',
      'Recettore insulina: dimero α₂β₂, IRS → PI3K-Akt (GLUT4, glicogeno) e Ras-MAPK; insulino-resistenza.',
      'Fosfoinositidi: PLC (IP₃, DAG), PI3K (PIP₃ → Akt, domini PH), PTEN oncosoppressore.',
    ],
    flashcards: fc([
      ['Come si attiva un RTK?', 'Il ligando induce dimerizzazione; le chinasi si trans-fosforilano su tirosine che diventano siti di attracco per proteine con SH2/PTB.'],
      ['Sequenza della via Ras-MAPK?', 'RTK → Grb2 → SOS → Ras-GTP → Raf → MEK → ERK → fattori di trascrizione.'],
      ['Che cosa fa SOS?', 'È un GEF che fa scambiare GDP con GTP su Ras.'],
      ['Mutazioni oncogeniche di Ras?', 'Codoni 12, 13, 61: Ras insensibile alle GAP, sempre legata a GTP.'],
      ['Substrato principale del recettore dell\'insulina?', 'IRS-1/2, che recluta PI3K e Grb2.'],
      ['Come l\'insulina aumenta la captazione del glucosio?', 'Via IRS-PI3K-Akt: traslocazione di GLUT4 in membrana in muscolo e tessuto adiposo.'],
      ['Che cosa fa la PI3K?', 'Fosforila PI(4,5)P₂ in PI(3,4,5)P₃, che recluta Akt e PDK1 tramite domini PH.'],
      ['Ruolo di PTEN?', 'Fosfatasi che converte PIP₃ in PIP₂, spegnendo la via PI3K-Akt; oncosoppressore.'],
      ['Come Akt promuove la sopravvivenza?', 'Fosforila e inattiva BAD e FOXO; favorisce MDM2.'],
      ['Esempio di oncogene da amplificazione genica?', 'HER2/ERBB2 nel carcinoma mammario (trastuzumab).'],
    ]),
    quiz: [
      sq('Una mutazione inattivante di NF1 ha come effetto:', ['Ras sempre inattiva', 'Prolungata attività di Ras-GTP', 'Blocco di SOS', 'Aumento di PTEN'], 1, 'NF1 è una RasGAP.', 'ragionamento'),
      sq('In una cellula con KRAS G12D, un anticorpo anti-EGFR sarà probabilmente:', ['Molto efficace', 'Poco efficace perché la via è attiva a valle del recettore', 'Efficace solo con insulina', 'Tossico solo per le cellule sane'], 1, 'Ras mutata non dipende dal recettore: per questo i colorettali KRAS-mutati non rispondono a cetuximab.', 'ragionamento'),
      mq('Quali effetti ha Akt attivata?', ['Inattivazione di BAD', 'Traslocazione di GLUT4', 'Attivazione di mTORC1', 'Attivazione di PTEN'], [0, 1, 2], 'PTEN non è attivato da Akt; è il suo antagonista a monte.'),
      sq('Il dominio che riconosce le fosfotirosine è:', ['SH3', 'SH2', 'PH', 'FYVE'], 1, 'SH3 riconosce sequenze ricche in prolina; PH i fosfoinositidi.', 'definizione'),
      sq('L\'insulino-resistenza nell\'obesità è legata a:', ['Mutazioni di Ras', 'Fosforilazione di IRS su serine da chinasi dell\'infiammazione', 'Aumento di GLUT4', 'Perdita di PTEN'], 1, 'JNK, IKK, S6K fosforilano IRS su Ser riducendone la funzione.', 'meccanismo'),
      oq('Perché la perdita di PTEN e l\'attivazione di PIK3CA hanno effetti simili?', 'Perché entrambe aumentano i livelli di PIP₃ in membrana: PIK3CA attivata ne produce di più, l\'assenza di PTEN impedisce di rimuoverlo. Il risultato è l\'attivazione costitutiva di Akt, che promuove sopravvivenza (inibizione di BAD e FOXO), crescita (mTORC1) e proliferazione: due lesioni diverse sulla stessa via con lo stesso esito oncogenico.', 'Stesso nodo, interruttore acceso o freno rotto.'),
    ],
    oral: [
      oral('Descrivi la via Ras-MAP chinasi e il suo ruolo nei tumori.', "I recettori tirosin-chinasici, come l'EGFR, dimerizzano in seguito al legame del ligando e si trans-fosforilano su tirosine. La fosfotirosina viene riconosciuta dal dominio SH2 della proteina adattatrice Grb2, che con i suoi domini SH3 lega SOS, un GEF per Ras. SOS, portato in membrana, catalizza su Ras ancorata dal farnesile lo scambio di GDP con GTP. Ras-GTP recluta e attiva la chinasi Raf, che fosforila MEK, che a sua volta fosforila ERK su treonina e tirosina. ERK entra nel nucleo e fosforila fattori come Elk-1, inducendo geni precoci come c-Fos e geni come la ciclina D, promuovendo il superamento del punto di restrizione e la proliferazione. La via si spegne per l'attività GTPasica di Ras stimolata da GAP come NF1, per le fosfatasi e per l'endocitosi dei recettori. Nei tumori la via è spesso iperattiva per amplificazione di HER2, mutazioni di EGFR, mutazioni di Ras ai codoni 12, 13 e 61 che la bloccano in forma GTP, o BRAF V600E; le terapie mirate includono trastuzumab, inibitori di EGFR, di BRAF e di MEK.", ['Attivazione RTK', 'Grb2-SOS', 'Ras-GTP', 'Raf-MEK-ERK', 'Effetti nel nucleo', 'Oncogeni e farmaci'], ['NF1', 'Scaffold', 'Durata del segnale'], ['Dire che SOS è una GAP']),
      oral("Descrivi la segnalazione del recettore dell'insulina.", "Il recettore dell'insulina è un recettore tirosin-chinasico costituito da un dimero preformato α₂β₂ legato da ponti disolfuro: le subunità α legano l'insulina, le β contengono il dominio chinasico. Il legame dell'ormone causa un riarrangiamento che porta alla trans-autofosforilazione delle subunità β, che fosforilano le proteine IRS. IRS fosforilata recluta la PI3K tramite il dominio SH2 di p85; la PI3K converte il PIP₂ in PIP₃, che recluta Akt e PDK1 grazie ai domini PH; Akt viene attivata da PDK1 e mTORC2. Akt promuove la traslocazione di GLUT4 alla membrana nel muscolo e nel tessuto adiposo, aumentando la captazione del glucosio; inibisce la GSK3 attivando la glicogeno sintasi; attiva mTORC1 e la sintesi proteica; inibisce FOXO riducendo la gluconeogenesi. IRS attiva anche Grb2-SOS-Ras-MAPK con effetti mitogenici. Il segnale è spento da fosfatasi come PTP1B e PTEN; la fosforilazione di IRS su serine nell'infiammazione causa insulino-resistenza.", ['Struttura α₂β₂', 'IRS', 'PI3K-PIP₃-Akt', 'GLUT4 e glicogeno', 'Ras-MAPK', 'Insulino-resistenza'], ['Confronto con EGFR', 'PTEN'], ['Dire che il recettore dell\'insulina è un GPCR']),
    ],
  },
]
