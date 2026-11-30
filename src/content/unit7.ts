import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit7: Topic[] = [
  {
    id: 'u7-ciclo',
    unit: 7,
    title: 'Il ciclo cellulare: fasi, checkpoint, cicline e CDK',
    minutes: 35,
    covers: ['7.fasi', '7.cdk'],
    diagram: 'cellcycle',
    intro:
      "Il **ciclo cellulare** è la sequenza ordinata di eventi con cui una cellula duplica il proprio contenuto e si divide in due. Deve garantire che il DNA sia replicato **una sola volta** e **completamente** prima della divisione e che ogni figlia riceva un corredo completo. Il \"motore\" del ciclo sono le **chinasi dipendenti da ciclina (CDK)**; i \"freni\" sono i **punti di controllo**.",
    sections: [
      {
        id: 'fasi',
        title: 'Le fasi del ciclo cellulare',
        body:
          "- **Interfase** (~95% del tempo):\n  - **G1** (*gap 1*): crescita, sintesi di proteine e organelli, \"decisione\" se dividersi in risposta a segnali esterni (fattori di crescita). Durata variabile.\n  - **S** (sintesi): **replicazione del DNA** (e degli istoni) e **duplicazione del centrosoma**. Al termine ogni cromosoma è formato da **due cromatidi fratelli**.\n  - **G2**: crescita, preparazione alla mitosi, controllo della replicazione completa e riparazione.\n- **Fase M**: **mitosi** (divisione del nucleo: profase, prometafase, metafase, anafase, telofase) e **citodieresi** (divisione del citoplasma).\n- **G0**: stato di **quiescenza** fuori dal ciclo, reversibile (fibroblasti, epatociti, linfociti a riposo, che rientrano in G1 se stimolati) o permanente nelle cellule terminalmente differenziate (neuroni, cardiomiociti adulti).\n\nIn una cellula umana in coltura il ciclo dura ~24 ore: G1 ~11 h, S ~8 h, G2 ~4 h, M ~1 h. Gli embrioni precoci hanno cicli rapidissimi con sole fasi S e M.\n\n**Contenuto di DNA**: G1 = 2C; S da 2C a 4C; G2 e M = 4C (misurabile con la citofluorimetria).",
      },
      {
        id: 'checkpoint',
        title: 'I punti di controllo (checkpoint)',
        body:
          "I **checkpoint** sono meccanismi di sorveglianza che **arrestano il ciclo** se una fase precedente non è stata completata correttamente o se c'è un danno, dando tempo per la riparazione.\n\n1. **Punto di restrizione / checkpoint G1/S** (\"START\" nel lievito): la cellula verifica dimensioni, nutrienti, **fattori di crescita** e integrità del DNA prima di impegnarsi a replicare; superato questo punto la cellula prosegue il ciclo anche se i mitogeni vengono rimossi. Danni al DNA in G1 → **p53 → p21** → arresto.\n2. **Checkpoint intra-S**: blocca l'attivazione di nuove origini e stabilizza le forcelle in caso di danno o stress replicativo (**ATR → Chk1**).\n3. **Checkpoint G2/M**: verifica che il DNA sia **completamente replicato e integro** prima della mitosi. Il danno attiva **ATM/ATR → Chk1/Chk2**, che inibiscono la fosfatasi **Cdc25** → Cdk1 resta fosforilata (inattiva) → arresto in G2.\n4. **Checkpoint del fuso (SAC, transizione metafase-anafase)**: impedisce l'anafase finché **tutti i cinetocori** non sono correttamente **attaccati** ai microtubuli di poli opposti e sotto tensione (proteine **Mad2, BubR1, Bub3, Mps1**; inibiscono **Cdc20-APC/C**). Difetti → **aneuploidia**.\n\nLa **perdita dei checkpoint** (es. mutazioni di p53) è una caratteristica comune delle cellule tumorali, che accumulano così danni genetici (instabilità genomica).",
      },
      {
        id: 'cdk',
        title: 'Cicline, CDK e loro modulazione',
        body:
          "Le **CDK** (*Cyclin-Dependent Kinases*) sono serin/treonin chinasi presenti a livelli **costanti** durante il ciclo, ma **inattive da sole**. Si attivano legando una **ciclina**, proteina regolatrice i cui livelli **oscillano** grazie a sintesi e **degradazione** programmata (ubiquitina-proteasoma). Ogni complesso ciclina-CDK fosforila bersagli specifici che innescano gli eventi della fase corrispondente.",
        table: {
          caption: 'Complessi ciclina-CDK nei vertebrati',
          head: ['Complesso', 'Fase', 'Funzione principale'],
          rows: [
            ['Ciclina D – Cdk4/6', 'G1', 'Risposta ai mitogeni; fosforilazione iniziale di Rb'],
            ['Ciclina E – Cdk2', 'G1/S', 'Superamento del punto di restrizione, inizio della replicazione, duplicazione del centrosoma'],
            ['Ciclina A – Cdk2 (e Cdk1)', 'S (e G2)', 'Replicazione, prevenzione della ri-replicazione'],
            ['Ciclina B – Cdk1 (MPF)', 'G2/M', 'Ingresso in mitosi'],
          ],
        },
        keyPoint: 'CDK costanti, cicline oscillanti: l\'attività CDK sale e scende perché le cicline vengono sintetizzate e degradate.',
      },
      {
        id: 'modulazione',
        title: 'Modulazione dell\'attività CDK',
        body:
          "L'attività dei complessi ciclina-CDK è regolata a più livelli:\n\n1. **Livelli di ciclina**: trascrizione (es. ciclina D indotta dai mitogeni via Ras-MAPK; ciclina E e A da E2F) e **degradazione** proteasomica: **SCF** (con la subunità F-box Skp2, attivo da G1 tardiva a inizio M: degrada ciclina E fosforilata e p27) e **APC/C** (attivo da metà M a G1: degrada cicline A e B, securina).\n2. **Fosforilazione attivante**: la **CAK** (*CDK-Activating Kinase*, Cdk7-ciclina H) fosforila la treonina dell'ansa T (Thr160/161), necessaria per la piena attività.\n3. **Fosforilazione inibitoria**: la chinasi **Wee1** (e Myt1) fosforila **Thr14/Tyr15** di Cdk1 mantenendo la ciclina B-Cdk1 **inattiva** durante G2; la fosfatasi **Cdc25** rimuove questi fosfati e **attiva** Cdk1 → ingresso in mitosi. Cdk1 attiva fosforila Cdc25 (attivandola) e Wee1 (inattivandola): **feedback positivo** che rende l'ingresso in mitosi brusco e irreversibile (\"interruttore\").\n4. **Inibitori delle CDK (CKI)**:\n   - famiglia **INK4** (**p16^INK4a**, p15, p18, p19): legano **Cdk4/6** e impediscono il legame con la **ciclina D**;\n   - famiglia **Cip/Kip** (**p21^Cip1**, **p27^Kip1**, p57): legano e inibiscono i complessi **ciclina E/A-Cdk2** (e altri). p21 è indotto da **p53**; p27 è alto nelle cellule quiescenti e degradato da SCF-Skp2.\n5. **Localizzazione**: la ciclina B-Cdk1 viene esportata dal nucleo in G2 e importata rapidamente all'inizio della mitosi.\n\nL'**MPF** (*Maturation/M-phase Promoting Factor*, ciclina B-Cdk1) fu scoperto negli oociti di rana: il citoplasma di un oocita in mitosi/meiosi iniettato in un oocita in G2 lo induceva a entrare in fase M. Hunt, Hartwell e Nurse (Nobel 2001) identificarono cicline e CDK.",
      },
    ],
    steps: {
      title: 'Ingresso in mitosi (G2/M)',
      items: ['La ciclina B si accumula in G2 e lega Cdk1', 'Wee1 fosforila Tyr15 di Cdk1: complesso inattivo', 'CAK fosforila Thr161 (necessaria ma non sufficiente)', 'Se il DNA è integro, Cdc25 rimuove il fosfato inibitorio', 'Cdk1 attiva fosforila Cdc25 (+) e Wee1 (−): feedback positivo', 'Cdk1 fosforila lamine, condensine, proteine del fuso: inizia la mitosi'],
    },
    examples: [
      'Analogia: le CDK sono il motore di un\'auto sempre montato; le cicline sono le marce che si inseriscono e si tolgono; i CKI sono il freno a mano; i checkpoint sono i semafori.',
      'Il palbociclib, inibitore di Cdk4/6, è usato nel carcinoma mammario ER+: blocca le cellule in G1.',
      'La radioterapia arresta le cellule in G1 e G2 tramite i checkpoint del danno al DNA.',
    ],
    deepDive:
      "Esperimenti di **fusione cellulare** (Johnson e Rao, 1970): fondendo una cellula in S con una in G1, il nucleo G1 inizia subito a replicare (fattore attivatore citoplasmatico); fondendo una cellula in S con una in G2, il nucleo G2 non replica di nuovo (blocco della ri-replicazione, oggi spiegato con il licensing); fondendo una cellula in M con una in interfase, il nucleo interfasico va incontro a condensazione prematura dei cromosomi (MPF).",
    links: ['u7-restrizione', 'u7-mitosi', 'u3-replicazione', 'u3-folding-degradazione'],
    mistakes: [
      'Dire che i livelli delle CDK oscillano: oscillano quelli delle cicline.',
      'Confondere Wee1 (fosforila e inibisce Cdk1) e Cdc25 (defosforila e attiva).',
      'Confondere i bersagli dei CKI: INK4 → Cdk4/6; Cip/Kip → Cdk2 (e altri).',
      'Dire che G0 è una fase della mitosi.',
    ],
    summary: [
      'Fasi: G1, S, G2, M (mitosi + citodieresi); G0 quiescenza.',
      'Checkpoint: G1/S (restrizione), intra-S, G2/M, fuso (SAC).',
      'Complessi: D-Cdk4/6 (G1), E-Cdk2 (G1/S), A-Cdk2 (S), B-Cdk1 (M).',
      'Regolazione: livelli di ciclina (SCF, APC/C), CAK, Wee1/Cdc25, CKI (INK4, Cip/Kip), localizzazione.',
    ],
    flashcards: fc([
      ['Fasi del ciclo cellulare?', 'G1, S, G2, M (mitosi + citodieresi); G0 è la quiescenza.'],
      ['Quale complesso guida l\'ingresso in mitosi?', 'Ciclina B-Cdk1 (MPF).'],
      ['Che cosa fa Wee1?', 'Fosforila Cdk1 su Thr14/Tyr15, inibendola.'],
      ['Che cosa fa Cdc25?', 'Rimuove i fosfati inibitori di Cdk1, attivandola.'],
      ['Inibitori INK4?', 'p16, p15, p18, p19: bloccano Cdk4/6 impedendo il legame della ciclina D.'],
      ['Inibitori Cip/Kip?', 'p21, p27, p57: inibiscono i complessi ciclina E/A-Cdk2.'],
      ['Elenca i checkpoint principali.', 'G1/S (restrizione), intra-S, G2/M, checkpoint del fuso (metafase/anafase).'],
      ['Perché le cicline oscillano?', 'Per sintesi regolata e degradazione ubiquitina-proteasoma (SCF, APC/C).'],
    ]),
    quiz: [
      sq('Una cellula con Cdc25 non funzionante si arresta in:', ['G1', 'S', 'G2', 'Anafase'], 2, 'Cdk1 resta fosforilata su Tyr15, inattiva.', 'ragionamento'),
      sq('Il contenuto di DNA di una cellula in G2 è:', ['1C', '2C', '4C', '8C'], 2, 'Il DNA è già stato replicato.', 'definizione'),
      mq('Quali eventi avvengono in fase S?', ['Replicazione del DNA', 'Duplicazione del centrosoma', 'Separazione dei cromatidi', 'Sintesi degli istoni'], [0, 1, 3], 'La separazione dei cromatidi avviene in anafase.'),
      sq('Il checkpoint del fuso impedisce:', ['L\'ingresso in S', 'L\'anafase finché tutti i cinetocori non sono attaccati', 'La condensazione dei cromosomi', 'La citodieresi'], 1, 'Mad2/BubR1 inibiscono Cdc20-APC/C.', 'meccanismo'),
      oq('Perché il feedback positivo tra Cdk1, Cdc25 e Wee1 è importante?', 'Perché trasforma un aumento graduale della ciclina B in un\'attivazione improvvisa e completa di Cdk1 (comportamento a interruttore, bistabile): la cellula entra in mitosi in modo netto e irreversibile, evitando stati intermedi pericolosi in cui solo alcuni eventi mitotici sarebbero avviati.', 'Interruttore tutto-o-nulla.'),
    ],
    oral: [
      oral('Come è regolata l\'attività delle CDK?', "Le CDK sono serin/treonin chinasi presenti a livelli costanti ma inattive da sole: si attivano legando cicline, i cui livelli oscillano durante il ciclo per sintesi e degradazione ubiquitina-dipendente mediata da SCF e APC/C. Nei vertebrati la ciclina D-Cdk4/6 agisce in G1, la ciclina E-Cdk2 alla transizione G1/S, la ciclina A-Cdk2 in S e la ciclina B-Cdk1 in mitosi. Oltre al legame con la ciclina, serve la fosforilazione attivante della treonina dell'ansa T da parte della CAK. La chinasi Wee1 fosforila Cdk1 su Thr14 e Tyr15 inibendola durante G2, mentre la fosfatasi Cdc25 rimuove questi fosfati e la attiva; Cdk1 attiva stimola Cdc25 e inibisce Wee1 in un feedback positivo che rende brusco l'ingresso in mitosi. Gli inibitori INK4, come p16, bloccano Cdk4/6; quelli Cip/Kip, come p21 e p27, inibiscono i complessi con Cdk2. I checkpoint, ad esempio tramite p53-p21 o Chk1-Cdc25, agiscono proprio su questi regolatori.", ['Cicline e CDK', 'Complessi per fase', 'CAK', 'Wee1/Cdc25', 'CKI'], ['Feedback positivo', 'Localizzazione', 'MPF'], ['Dire che le CDK oscillano']),
    ],
  },
  {
    id: 'u7-restrizione',
    unit: 7,
    title: 'Punto di restrizione, Rb/E2F, p53, oncogeni e oncosoppressori',
    minutes: 45,
    covers: ['7.restrizione', '7.rb', '7.p53', '7.oncogeni'],
    intro:
      "La decisione di dividersi è la più importante per una cellula di un organismo pluricellulare. Avviene in G1, al **punto di restrizione**, sotto il controllo dei **fattori di crescita** e della **proteina del retinoblastoma (Rb)**. Il **danno al DNA** può bloccarla tramite **p53**. Quando questi controlli si rompono nasce il cancro.",
    sections: [
      {
        id: 'restrizione',
        title: 'Il punto di restrizione e il ruolo dei fattori di crescita',
        body:
          "Il **punto di restrizione (R)**, a circa metà-fine G1, è il momento oltre il quale la cellula **non ha più bisogno di mitogeni** e completa il ciclo. Prima di R, se i fattori di crescita vengono rimossi, la cellula esce in G0.\n\n**Ruolo dei fattori di crescita** (es. PDGF, EGF):\n1. legano RTK → **Ras-MAPK** (e PI3K-Akt);\n2. inducono i **geni precoci immediati** (c-Fos, c-Jun, **c-Myc**) in pochi minuti, che a loro volta inducono i **geni a risposta ritardata**, tra cui la **ciclina D**;\n3. la via PI3K-Akt inibisce GSK3, che altrimenti fosforilerebbe la ciclina D marcandola per la degradazione: la **ciclina D** è quindi un **sensore** della presenza continua di mitogeni (ha vita breve e scompare se il segnale cessa);\n4. Myc aumenta inoltre la crescita cellulare (biogenesi dei ribosomi) e reprime p21/p27.",
      },
      {
        id: 'rb',
        title: 'Ciclina D-Cdk4/6, Rb ed E2F',
        body:
          "**E2F** è una famiglia di **fattori di trascrizione** (con il partner DP) che attivano i geni necessari per la fase S: **ciclina E**, **ciclina A**, **Cdc25A**, enzimi per la sintesi dei nucleotidi (timidina chinasi, ribonucleotide reduttasi, DHFR), **DNA polimerasi α**, componenti dell'origine (Cdc6, MCM), ed E2F stesso.\n\n**Rb** (*proteina del retinoblastoma*, \"proteina tasca\", come p107 e p130), **ipofosforilata** in G0/G1 iniziale, **lega E2F** e ne **blocca** il dominio di transattivazione; inoltre recluta **HDAC** e complessi di rimodellamento repressivi sui promotori → i geni della fase S sono silenziati.\n\n**Sequenza al punto di restrizione**:\n1. I mitogeni aumentano la **ciclina D**, che si lega a **Cdk4/6**.\n2. Ciclina D-Cdk4/6 **fosforila parzialmente Rb** (monofosforilazione).\n3. Si libera parte di E2F → trascrizione della **ciclina E**.\n4. **Ciclina E-Cdk2** **iperfosforila Rb** → rilascio completo di E2F → più ciclina E: **feedback positivo** che rende la transizione **irreversibile** (ora il ciclo è indipendente dai mitogeni).\n5. E2F attiva i geni della fase S; ciclina E-Cdk2 e poi ciclina A-Cdk2 avviano la replicazione.\nRb rimane fosforilata fino alla fine della mitosi, quando viene defosforilata (fosfatasi PP1) e torna a legare E2F.\n\n**Gli inibitori del complesso ciclina-CDK** frenano questo processo: **p16^INK4a** impedisce a ciclina D di legare Cdk4/6 (quindi mantiene Rb ipofosforilata); **p21** e **p27** inibiscono ciclina E-Cdk2. Il TGF-β arresta le cellule epiteliali inducendo p15 e p21. Nella quiescenza p27 è alto; i mitogeni ne favoriscono la degradazione (SCF-Skp2) e il sequestro da parte di ciclina D-Cdk4.\n\nLa via **p16 – ciclina D/Cdk4 – Rb – E2F** è alterata in quasi tutti i tumori umani (perdita di p16, amplificazione di ciclina D1 o CDK4, perdita di RB1).",
        keyPoint: 'Mitogeni → ciclina D-Cdk4/6 → Rb-P → E2F libero → ciclina E → Cdk2 → Rb iper-P (feedback) → fase S.',
      },
      {
        id: 'p53',
        title: 'Il danno al DNA e l\'attivazione di p53',
        body:
          "**p53**, \"guardiano del genoma\", è un **fattore di trascrizione** tetramerico. In condizioni normali ha **vita brevissima** (~20 minuti) perché viene legato dall'ubiquitina ligasi **MDM2**, che lo **ubiquitina** e lo porta alla **degradazione proteasomica** (MDM2 è a sua volta un gene bersaglio di p53: feedback negativo).\n\n**Attivazione**:\n- il **danno al DNA** (rotture a doppio filamento → **ATM**; danni a singolo filamento/stress replicativo → **ATR**) attiva le chinasi **ATM/ATR** e le chinasi a valle **Chk2/Chk1**, che **fosforilano p53** (es. Ser15, Ser20) e **MDM2**;\n- la fosforilazione impedisce il legame di MDM2 → **p53 si stabilizza** e si accumula; viene anche acetilata (p300/CBP), aumentando il legame al DNA;\n- altri stimoli: **attivazione di oncogeni** (Myc, Ras → **ARF/p14^ARF**, che **sequestra MDM2** nel nucleolo), ipossia, stress ribosomiale, accorciamento dei telomeri.\n\n**Risposte trascrizionali** (la scelta dipende dall'entità del danno e dal contesto):\n- **arresto del ciclo**: induzione di **p21** (inibitore di CDK → Rb resta ipofosforilata → arresto in **G1**; contribuisce anche all'arresto in G2), GADD45, 14-3-3σ (G2);\n- **riparazione del DNA**: geni di NER e altri;\n- **apoptosi**, se il danno è irreparabile: induzione di **PUMA**, **NOXA**, **BAX** (via intrinseca) e di **Fas** e DR5 (via estrinseca); p53 agisce anche direttamente sui mitocondri;\n- **senescenza** (arresto permanente).\n\n**Importanza**: **TP53** è il gene **più frequentemente mutato nei tumori umani** (~50%); mutazioni (spesso missenso nel dominio di legame al DNA, con effetto dominante negativo sul tetramero) permettono alle cellule con DNA danneggiato di proliferare. Mutazioni germinali → **sindrome di Li-Fraumeni** (tumori multipli a esordio precoce). Alcuni tumori hanno p53 normale ma **MDM2 amplificato**.",
        keyPoint: 'Danno → ATM/ATR → Chk1/2 → p53 fosforilata, libera da MDM2 → p21 (arresto), riparazione, PUMA/NOXA/BAX (apoptosi).',
      },
      {
        id: 'oncogeni',
        title: 'Proto-oncogeni, oncogeni e geni oncosoppressori; virus oncogeni',
        body:
          "Il cancro nasce da un **accumulo di mutazioni** in due classi di geni (modello multistep: es. sequenza adenoma-carcinoma del colon, APC → KRAS → TP53).\n\n**Proto-oncogeni**: geni normali che **promuovono** la proliferazione o la sopravvivenza (fattori di crescita, recettori, trasduttori, fattori di trascrizione, regolatori del ciclo, antiapoptotici). Diventano **oncogeni** per **guadagno di funzione**, sufficiente in **un solo allele** (dominanti a livello cellulare: \"acceleratore bloccato\"). Meccanismi:\n- **mutazioni puntiformi** (RAS);\n- **amplificazione genica** (MYC/MYCN nel neuroblastoma, HER2, ciclina D1);\n- **traslocazioni cromosomiche**: creazione di **proteine di fusione** (BCR-ABL) o posizionamento sotto un promotore forte (MYC accanto ai geni delle immunoglobuline nel **linfoma di Burkitt**, t(8;14); BCL2 nel linfoma follicolare, t(14;18));\n- inserzione di promotori virali (mutagenesi inserzionale).\n\n**Geni oncosoppressori**: **frenano** la proliferazione, riparano il DNA o promuovono l'apoptosi. Contribuiscono al cancro per **perdita di funzione** di **entrambi gli alleli** (recessivi a livello cellulare: \"freno rotto\"). **Ipotesi dei due colpi (Knudson, 1971)** dal **retinoblastoma**: nella forma **ereditaria** il primo colpo (mutazione di RB1) è **germinale** e basta un secondo colpo somatico (spesso per **perdita di eterozigosità**, LOH) → tumori **bilaterali**, multipli, precoci; nella forma **sporadica** servono due colpi somatici nella stessa cellula → tumori unilaterali, tardivi. Esempi: **RB1**, **TP53**, **APC** (poliposi adenomatosa familiare), **BRCA1/2**, **PTEN**, **NF1**, **p16/CDKN2A** (melanoma familiare), **VHL**, geni del mismatch repair. Alcuni oncosoppressori possono essere inattivati per **ipermetilazione** del promotore (epigenetica) o essere aploinsufficienti.\n\n**Virus oncogeni** (~10-15% dei tumori umani):\n- **Virus a DNA**: producono proteine che **inattivano gli oncosoppressori** per forzare la cellula in fase S (il virus ha bisogno del macchinario di replicazione):\n  - **HPV** ad alto rischio (16, 18) → carcinoma della **cervice uterina**, orofaringe: **E6** recluta l'E3 E6-AP e fa **degradare p53**; **E7** lega **Rb** liberando E2F. Prevenibile con il vaccino.\n  - **EBV** (Epstein-Barr) → linfoma di Burkitt, carcinoma nasofaringeo; **HHV-8** → sarcoma di Kaposi; **HBV** → epatocarcinoma (anche per infiammazione cronica e integrazione); poliomavirus a cellule di Merkel; SV40 e adenovirus negli animali (antigene T grande lega p53 e Rb).\n- **Retrovirus**:\n  - **trasduttori acuti** (animali): portano un **oncogene virale (v-onc)** derivato da un proto-oncogene cellulare (c-onc) catturato per errore; es. **v-src** del **virus del sarcoma di Rous** (il primo oncogene identificato) e v-ras, v-myc;\n  - **cis-attivanti** (a lenta trasformazione): l'integrazione del provirus vicino a un proto-oncogene ne aumenta l'espressione tramite le **LTR** (mutagenesi inserzionale);\n  - **trans-attivanti**: **HTLV-1** (proteina Tax) → leucemia/linfoma a cellule T dell'adulto.\n- **Virus a RNA non retrovirali**: **HCV** → epatocarcinoma (via infiammazione cronica).",
        table: {
          caption: 'Oncogeni vs oncosoppressori',
          head: ['', 'Oncogeni', 'Oncosoppressori'],
          rows: [
            ['Funzione normale', 'Promuovono crescita/sopravvivenza', 'Frenano proliferazione, riparano, apoptosi'],
            ['Mutazione', 'Guadagno di funzione', 'Perdita di funzione'],
            ['Alleli coinvolti', 'Uno (dominante cellulare)', 'Due (recessivo cellulare, due colpi)'],
            ['Ereditarietà germinale', 'Rara (es. RET in MEN2)', 'Frequente (RB1, BRCA, APC, TP53)'],
            ['Esempi', 'RAS, MYC, HER2, BCR-ABL, ciclina D1', 'RB1, TP53, APC, PTEN, BRCA1/2, p16'],
          ],
        },
      },
    ],
    steps: {
      title: 'Risposta di p53 al danno al DNA',
      items: ['Rottura a doppio filamento', 'Attivazione di ATM (e Chk2)', 'Fosforilazione di p53 e MDM2: p53 non viene degradata', 'p53 si accumula, tetramerizza e lega il DNA', 'Induzione di p21: Cdk2 inibita, Rb ipofosforilata, arresto in G1', 'Induzione di geni della riparazione', 'Se il danno è irreparabile: PUMA, NOXA, BAX → apoptosi'],
    },
    examples: [
      'Analogia: oncogene = acceleratore bloccato premuto; oncosoppressore inattivato = freno rotto. Per un incidente (tumore) di solito servono entrambi, e più guasti accumulati nel tempo.',
      'Il vaccino anti-HPV previene il carcinoma della cervice bloccando l\'infezione dei tipi oncogeni.',
      'Nei bambini con retinoblastoma ereditario il rischio di osteosarcoma in età successiva è aumentato perché tutte le cellule portano già il primo colpo.',
    ],
    deepDive:
      "Gli **\"hallmarks of cancer\"** (Hanahan e Weinberg) riassumono le capacità acquisite dalle cellule tumorali: autosufficienza nei segnali proliferativi, insensibilità ai segnali antiproliferativi, resistenza all'apoptosi, potenziale replicativo illimitato (telomerasi), angiogenesi, invasione e metastasi, riprogrammazione metabolica, evasione immunitaria; favoriti da instabilità genomica e infiammazione. Ogni hallmark corrisponde a vie studiate in questo corso.",
    links: ['u7-ciclo', 'u6-rtk', 'u4-mutazioni', 'u7-apoptosi', 'u3-telomeri', 'u1-virus'],
    mistakes: [
      'Dire che Rb fosforilata blocca E2F: Rb IPOfosforilata lo blocca; la fosforilazione lo libera.',
      'Dire che MDM2 attiva p53: lo ubiquitina e ne causa la degradazione.',
      'Dire che i virus oncogeni a DNA attivano Rb e p53: li inattivano.',
      'Confondere la dominanza degli oncogeni (un allele) con l\'ereditarietà dominante delle sindromi da oncosoppressore (la predisposizione si eredita come dominante, ma a livello cellulare servono due colpi).',
    ],
    summary: [
      'Punto di restrizione in G1: dopo, la cellula non richiede più mitogeni.',
      'Mitogeni → Ras-MAPK → Myc, ciclina D → Cdk4/6 → Rb-P → E2F → ciclina E-Cdk2 → iper-P Rb (feedback).',
      'CKI: p16 (INK4) su Cdk4/6; p21, p27 (Cip/Kip) su Cdk2.',
      'p53: degradato da MDM2; stabilizzato da ATM/ATR/Chk e ARF; induce p21, riparazione, PUMA/NOXA/BAX.',
      'Oncogeni (guadagno, un allele) vs oncosoppressori (perdita, due colpi di Knudson).',
      'Virus oncogeni: HPV (E6-p53, E7-Rb), EBV, HBV, HTLV-1, RSV (v-src).',
    ],
    flashcards: fc([
      ['Che cos\'è il punto di restrizione?', 'Punto in G1 oltre il quale la cellula completa il ciclo indipendentemente dai mitogeni.'],
      ['Come Rb controlla E2F?', 'Rb ipofosforilata lega E2F e ne reprime l\'attività; la fosforilazione da ciclina D-Cdk4/6 e ciclina E-Cdk2 libera E2F.'],
      ['Geni bersaglio di E2F?', 'Ciclina E, ciclina A, Cdc25A, enzimi della sintesi dei nucleotidi, DNA polimerasi, componenti delle origini.'],
      ['Come viene regolato p53 in condizioni normali?', 'MDM2 lo ubiquitina e lo fa degradare dal proteasoma (vita brevissima).'],
      ['Come si attiva p53 dopo un danno?', 'ATM/ATR e Chk1/2 fosforilano p53 e MDM2, impedendo il legame: p53 si stabilizza.'],
      ['Principali bersagli di p53?', 'p21 (arresto), geni della riparazione, PUMA, NOXA, BAX (apoptosi), MDM2 (feedback).'],
      ['Ipotesi dei due colpi?', 'Per inattivare un oncosoppressore servono mutazioni di entrambi gli alleli; nelle forme ereditarie il primo colpo è germinale (Knudson, retinoblastoma).'],
      ['Come HPV inattiva p53 e Rb?', 'E6 promuove la degradazione di p53 tramite E6-AP; E7 lega Rb liberando E2F.'],
      ['Meccanismi di attivazione degli oncogeni?', 'Mutazione puntiforme, amplificazione, traslocazione, mutagenesi inserzionale.'],
      ['Che cos\'è ARF?', 'Proteina p14^ARF indotta dagli oncogeni che sequestra MDM2, stabilizzando p53.'],
    ]),
    quiz: [
      sq('Una cellula priva di Rb funzionale:', ['Non entra mai in S', 'Ha E2F costitutivamente libero e ridotta dipendenza dai mitogeni', 'Ha p53 inattivo', 'Accumula ciclina B in G1'], 1, 'Senza il freno di Rb, i geni della fase S sono espressi.', 'ragionamento'),
      sq('Un farmaco che blocca l\'interazione MDM2-p53 (nutlina) nelle cellule con p53 normale causa:', ['Degradazione di p53', 'Accumulo di p53 e arresto/apoptosi', 'Attivazione di Ras', 'Nessun effetto'], 1, 'p53 non viene più degradato.', 'ragionamento'),
      mq('Quali sono geni oncosoppressori?', ['RB1', 'TP53', 'KRAS', 'APC'], [0, 1, 3], 'KRAS è un proto-oncogene.'),
      sq('Il retinoblastoma bilaterale in un bambino di 1 anno suggerisce:', ['Forma sporadica', 'Forma ereditaria con mutazione germinale di RB1', 'Infezione da HPV', 'Mutazione di RAS'], 1, 'Un solo colpo somatico in più cellule.', 'ragionamento'),
      sq('L\'inibitore p16 agisce su:', ['Ciclina B-Cdk1', 'Cdk4/6', 'Ciclina E-Cdk2', 'APC/C'], 1, 'Famiglia INK4.', 'definizione'),
      sq('Nel linfoma di Burkitt MYC è attivato per:', ['Mutazione puntiforme', 'Traslocazione vicino ai geni delle immunoglobuline', 'Delezione', 'Metilazione'], 1, 't(8;14).', 'definizione'),
      oq('Perché i virus oncogeni a DNA inattivano proprio Rb e p53?', 'Perché per replicare il proprio genoma hanno bisogno degli enzimi della fase S (nucleotidi, polimerasi) e infettano spesso cellule differenziate quiescenti. Inattivando Rb liberano E2F e spingono la cellula in S; ma l\'ingresso forzato in S è percepito come stress oncogenico e attiverebbe p53 (via ARF) con arresto o apoptosi: inattivando anche p53 il virus impedisce la morte della cellula ospite. L\'effetto collaterale è la proliferazione incontrollata e l\'accumulo di mutazioni.', 'Logica evolutiva del virus.'),
    ],
    oral: [
      oral('Descrivi il controllo del passaggio G1/S.', "Il passaggio G1/S è controllato dal punto di restrizione. I fattori di crescita attivano recettori tirosin-chinasici e la via Ras-MAPK, inducendo geni precoci come Myc e la ciclina D, mentre la via PI3K-Akt la stabilizza. La ciclina D si lega a Cdk4/6 e fosforila parzialmente Rb, che nella forma ipofosforilata lega e reprime i fattori E2F reclutando anche deacetilasi istoniche. La parziale liberazione di E2F induce la ciclina E, che con Cdk2 iperfosforila Rb, liberando completamente E2F in un feedback positivo che rende il passaggio irreversibile e indipendente dai mitogeni. E2F attiva i geni per la fase S, come ciclina A, enzimi per i nucleotidi e componenti della replicazione. Il processo è frenato dagli inibitori p16, che blocca Cdk4/6, e p21 e p27, che inibiscono Cdk2. Il danno al DNA attiva ATM/ATR, che stabilizzano p53 impedendo la sua degradazione da MDM2; p53 induce p21, bloccando la fosforilazione di Rb e arrestando la cellula in G1 per la riparazione o, se il danno è grave, inducendo apoptosi.", ['Fattori di crescita e ciclina D', 'Rb/E2F', 'Ciclina E-Cdk2 e feedback', 'CKI', 'p53-p21'], ['Myc', 'Akt e GSK3', 'Tumori'], ['Invertire lo stato di fosforilazione di Rb']),
      oral('Spiega la differenza tra oncogeni e geni oncosoppressori.', "I proto-oncogeni sono geni normali che promuovono la proliferazione o la sopravvivenza, come fattori di crescita, recettori, Ras, Myc e ciclina D. Diventano oncogeni per mutazioni con guadagno di funzione che bastano su un solo allele: mutazioni puntiformi come in RAS, amplificazioni come HER2 e MYC, traslocazioni come BCR-ABL o MYC nel linfoma di Burkitt, oppure inserzioni virali. I geni oncosoppressori invece frenano la proliferazione o mantengono l'integrità del genoma, come RB1, TP53, APC, PTEN e BRCA; contribuiscono al tumore quando sono persi entrambi gli alleli, secondo l'ipotesi dei due colpi di Knudson dedotta dal retinoblastoma: nella forma ereditaria il primo colpo è germinale e basta un secondo evento somatico, spesso perdita di eterozigosità, per cui i tumori sono precoci e bilaterali. Anche alcuni virus contribuiscono: HPV inattiva p53 e Rb con E6 ed E7, mentre i retrovirus possono portare oncogeni virali come v-src o attivare proto-oncogeni per mutagenesi inserzionale.", ['Definizioni', 'Guadagno vs perdita di funzione', 'Meccanismi di attivazione', 'Due colpi di Knudson', 'Esempi'], ['LOH', 'Virus oncogeni', 'Modello multistep'], ['Dire che basta un colpo per gli oncosoppressori']),
    ],
  },
  {
    id: 'u7-mitosi',
    unit: 7,
    title: 'La mitosi e la citodieresi',
    minutes: 45,
    covers: ['7.mitosi', '7.fuso', '7.lamina', '7.apc', '7.citodieresi'],
    diagram: 'mitosis',
    intro:
      "La **mitosi** separa i cromosomi duplicati in due nuclei identici; la **citodieresi** divide il citoplasma. È un processo spettacolare di riorganizzazione cellulare: il nucleo si dissolve, i cromosomi si compattano, si costruisce un **fuso** di microtubuli e, solo quando tutto è corretto, i cromatidi vengono separati in modo **irreversibile**.",
    sections: [
      {
        id: 'fasi',
        title: 'Le fasi della mitosi',
        body:
          "- **Profase**: i cromosomi **condensano** (visibili come due cromatidi fratelli uniti al centromero); i due centrosomi si separano e iniziano a formare il **fuso**; i microtubuli interfasici si smontano; il nucleolo scompare.\n- **Prometafase**: **rottura dell'involucro nucleare** (in mitosi \"aperta\" dei mammiferi); i microtubuli del fuso entrano nell'area nucleare e **catturano** i cromosomi ai **cinetocori**; i cromosomi si muovono.\n- **Metafase**: i cromosomi sono allineati sulla **piastra metafasica** (equatoriale), con i cinetocori fratelli attaccati a poli **opposti** (attacco **anfitelico/biorientato**) e sotto tensione. È la fase in cui si allestisce il cariotipo.\n- **Anafase**: separazione improvvisa dei cromatidi fratelli. **Anafase A**: i cromatidi si muovono verso i poli (accorciamento dei microtubuli del cinetocore). **Anafase B**: i poli si allontanano (scorrimento dei microtubuli interpolari e trazione dei microtubuli astrali).\n- **Telofase**: i cromosomi arrivano ai poli e si decondensano; l'**involucro nucleare** si riforma attorno a ciascun gruppo; ricompare il nucleolo.\n- **Citodieresi**: inizia in anafase e si completa dopo la telofase.",
      },
      {
        id: 'ingresso',
        title: "L'ingresso in mitosi e la condensazione dei cromosomi",
        body:
          "L'ingresso è innescato dall'attivazione di **ciclina B-Cdk1** (per opera di Cdc25 e del feedback su Wee1, vedi ciclo cellulare), coadiuvata dalle chinasi **Plk1** (Polo-like kinase 1; matura i centrosomi, attiva Cdc25) e **Aurora A** (centrosomi, assemblaggio del fuso). Cdk1 fosforila centinaia di proteine:\n\n- **condensine** → **condensazione dei cromosomi**: le condensine I e II organizzano ogni cromatidio in anse attorno a un asse e lo compattano (~10.000 volte rispetto al DNA disteso); la topoisomerasi II separa i cromatidi intrecciati;\n- **coesine**: in profase la maggior parte della coesina viene rimossa dai bracci (via della profase, con Plk1 e Wapl); quella **centromerica** è protetta dalla **shugoshina** (con PP2A) fino all'anafase;\n- **lamine** e **nucleoporine** → disassemblaggio della lamina e dell'involucro;\n- proteine associate ai microtubuli → aumento della dinamicità.",
      },
      {
        id: 'fuso',
        title: 'Il fuso mitotico e il complesso NDC80',
        body:
          "Il **fuso** è una struttura bipolare di microtubuli organizzata dai due **centrosomi**, con le estremità **−** ai poli e le **+** verso l'equatore o la periferia. Tre classi di microtubuli:\n\n- **Microtubuli astrali**: dal centrosoma verso la **corteccia** cellulare; posizionano e orientano il fuso (la dineina corticale li tira); contribuiscono all'anafase B.\n- **Microtubuli del cinetocore** (fibre K): si attaccano con l'estremità + ai **cinetocori**; muovono i cromosomi.\n- **Microtubuli interpolari** (polari): da poli opposti si **sovrappongono** antiparalleli nella zona centrale; spinti in senso opposto dalle **chinesine-5** (bipolari, **Eg5**) separano i poli; nella zona sovrapposta si forma il **fuso centrale** per la citodieresi.\n\n**Il cinetocore** è una struttura proteica multistrato assemblata sul centromero (CENP-A): uno strato **interno** legato alla cromatina centromerica (rete CCAN) e uno **esterno** che lega i microtubuli. Il principale sito di legame ai microtubuli è il **complesso NDC80** (Ndc80/Hec1, Nuf2, Spc24, Spc25), parte della rete **KMN** (Knl1, Mis12, Ndc80):\n- è un bastoncello lungo ~57 nm che lega la superficie dei microtubuli con le teste globulari (CH) di Ndc80/Nuf2 e la coda N-terminale positiva di Ndc80, mantenendo l'attacco **mentre l'estremità + del microtubulo si allunga o si accorcia** (\"attacco dinamico\");\n- la coda di Ndc80 viene **fosforilata da Aurora B** quando l'attacco è sbagliato e **privo di tensione** → l'affinità diminuisce → l'attacco errato si stacca e viene corretto (**correzione dell'errore**); quando il cromosoma è biorientato, la tensione allontana i substrati da Aurora B (localizzata al centromero interno, nel complesso passeggero cromosomico) e l'attacco si stabilizza;\n- i cinetocori non attaccati generano il segnale del **checkpoint del fuso** (Mps1, Mad1/Mad2, BubR1) che blocca l'APC/C.\n\n**Meccanoenzimi della mitosi**: **chinesina-5** (Eg5, separa i poli; inibita dal monastrol → fusi monopolari), **chinesina-14** (verso −, si oppone), **dineina** (alla corteccia per tirare gli astrali e posizionare il fuso; ai cinetocori per la cattura iniziale; ai poli per focalizzarli), **CENP-E** (chinesina-7 del cinetocore che porta i cromosomi verso l'equatore), **cromochinesine** (sui bracci, spingono i cromosomi lontano dai poli: \"vento polare\"), **chinesina-13/MCAK** (depolimerizza, corregge gli errori), **miosina II** nell'anello contrattile.\n\n**Movimento dei cromosomi**: in anafase A la forza principale deriva dalla **depolimerizzazione dei microtubuli** all'estremità + al cinetocore (il cinetocore \"insegue\" il microtubulo che si accorcia, mantenendo l'attacco grazie a NDC80 e al complesso Dam1/Ska) e dal **flusso** verso il polo (depolimerizzazione all'estremità −). In anafase B: scorrimento dei microtubuli interpolari (chinesina-5) e trazione degli astrali (dineina corticale).",
      },
      {
        id: 'organelli',
        title: 'Disassemblaggio della lamina e dinamica degli organelli',
        body:
          "- **Involucro nucleare**: la **fosforilazione delle lamine** da parte di **Cdk1** (e PKC) ne causa la depolimerizzazione; le nucleoporine fosforilate si disperdono; le membrane dell'involucro vengono assorbite nel **RE**; la dineina aiuta a \"strappare\" l'involucro. In telofase la **defosforilazione** (PP1, PP2A-B55) permette alle proteine della membrana interna di legarsi alla cromatina, al RE di avvolgerla e alla lamina di ripolimerizzare; il sistema **ESCRT-III** sigilla i fori residui; Ran-GTP generato da RCC1 sulla cromatina guida l'assemblaggio di pori e involucro.\n- **RE**: si riorganizza in una rete di cisterne/tubuli attorno al fuso e si divide tra le figlie.\n- **Golgi**: si **frammenta** (fosforilazione di golgine come GM130 e GRASP) in vescicole e piccoli elementi distribuiti nelle due cellule e riassemblati in telofase; la frammentazione è anche un checkpoint per l'ingresso in mitosi.\n- **Mitocondri**: aumentata **fissione** (Drp1 fosforilata da Cdk1/Aurora A) che facilita la distribuzione equa.\n- **Traffico vescicolare e traduzione** sono in gran parte ridotti durante la mitosi; la trascrizione è quasi spenta.",
      },
      {
        id: 'apc',
        title: 'Il completamento della mitosi: APC/C, cicline e securina',
        body:
          "La transizione **metafase → anafase** è controllata dall'**APC/C** (*Anaphase-Promoting Complex/Cyclosome*), una grande **ubiquitina ligasi E3** attivata dalla subunità **Cdc20** (all'inizio dell'anafase) e poi da **Cdh1** (fine M e G1).\n\n1. Finché anche un solo cinetocore non è correttamente attaccato, il **checkpoint del fuso** produce il **complesso MCC** (Mad2, BubR1, Bub3, Cdc20) che **inibisce Cdc20-APC/C**.\n2. Quando tutti i cromosomi sono biorientati, il segnale si spegne e **APC/C-Cdc20 si attiva**.\n3. APC/C **ubiquitina** (riconoscendo la sequenza **D-box**) due bersagli principali, che vengono degradati dal **proteasoma**:\n   - la **securina**, inibitore della **separasi**;\n   - la **ciclina B** (Cdk1 si inattiva).\n4. La **separasi**, liberata, **taglia la subunità Scc1/Rad21 della coesina** centromerica → i **cromatidi fratelli si separano** improvvisamente → **anafase**. (La ciclina B-Cdk1 inibisce anch'essa la separasi; la sua degradazione la libera completamente.)\n5. Il calo dell'attività di **Cdk1** (degradazione della ciclina B) + l'attività delle **fosfatasi** (PP1, PP2A-B55; Cdc14 nel lievito) permettono la **defosforilazione** dei substrati mitotici → **uscita dalla mitosi**: telofase, decondensazione, riformazione dell'involucro, citodieresi.\n6. **APC/C-Cdh1** mantiene basse le cicline mitotiche in G1, finché non viene inattivato da ciclina E/A-Cdk2 e dall'inibitore Emi1.\n\nIl processo è **irreversibile** perché si basa sulla **proteolisi**.",
        keyPoint: 'Tutti i cinetocori attaccati → SAC spento → APC/C-Cdc20 ubiquitina securina e ciclina B → separasi taglia la coesina → anafase; Cdk1 cala → uscita dalla mitosi.',
      },
      {
        id: 'citodieresi',
        title: 'La citodieresi e la mitosi asimmetrica',
        body:
          "**Citodieresi** nelle cellule animali:\n1. Il **piano di divisione** è definito dal **fuso centrale** (microtubuli interpolari sovrapposti) e dai microtubuli astrali: il complesso **centralspindlin** e il GEF **Ect2** attivano **RhoA** in una stretta banda della corteccia equatoriale.\n2. RhoA attiva le **formine** (filamenti di actina) e **ROCK** (attivazione della **miosina II**) → si forma un **anello contrattile di actina e miosina II** sotto la membrana.\n3. La contrazione dell'anello crea il **solco di divisione** che si approfondisce fino a formare un sottile ponte intercellulare con il **corpo intermedio** (*midbody*).\n4. **Abscissione**: il ponte viene tagliato dal complesso **ESCRT-III** (con la spastina che taglia i microtubuli).\nNelle **cellule vegetali** (con parete) si forma invece una **piastra cellulare** dal fragmoplasto, per fusione di vescicole del Golgi.\nUna citodieresi fallita produce cellule **tetraploidi** binucleate (possibile via verso l'aneuploidia tumorale).\n\n**Mitosi asimmetrica**: divisione che produce due cellule figlie **con destini diversi**, fondamentale nello sviluppo e nel mantenimento delle **cellule staminali** (una figlia resta staminale e l'altra si differenzia). Meccanismi:\n- **polarizzazione** della cellula madre, con segregazione asimmetrica di **determinanti di destino** (proteine o mRNA) in un dominio della corteccia (es. nei neuroblasti di Drosophila: complesso Par apicale, determinanti **Numb**, Prospero, Brat basali);\n- **orientamento del fuso** lungo l'asse di polarità (tramite i microtubuli astrali, la dineina e il complesso LGN/NuMA), così che i determinanti vadano in una sola figlia;\n- possibile **asimmetria di dimensione** (posizione del fuso) e di **nicchia** (una figlia resta a contatto con la nicchia che fornisce segnali di staminalità, l'altra se ne allontana);\n- segregazione asimmetrica di centrosomi (madre vs figlia), organelli o proteine danneggiate.\nEsempi: zigote di *C. elegans* (proteine PAR), neuroblasti, cellule staminali epidermiche (divisioni perpendicolari alla lamina basale producono stratificazione), cellule staminali germinali. Difetti → perdita delle staminali o loro espansione (tumori).",
      },
    ],
    steps: {
      title: 'Dalla metafase alla separazione',
      items: ['Cinetocori catturati dai microtubuli tramite NDC80', 'Aurora B corregge gli attacchi senza tensione', 'Tutti i cromosomi biorientati: il checkpoint del fuso si spegne', 'APC/C-Cdc20 ubiquitina securina e ciclina B', 'Il proteasoma degrada securina e ciclina B', 'La separasi taglia la coesina (Scc1)', 'Anafase A e B; poi telofase', 'RhoA → anello contrattile di actomiosina → citodieresi e abscissione'],
    },
    examples: [
      "Analogia: la metafase è una partenza di regata in cui la pistola (APC/C) spara solo quando tutte le barche (cromosomi) sono allineate e legate ai due moli opposti. La separasi è la forbice che taglia le corde (coesina).",
      'I farmaci antimitotici (taxani, alcaloidi della Vinca) attivano cronicamente il checkpoint del fuso: le cellule restano bloccate in mitosi e muoiono.',
      'Una cellula epatica binucleata è il risultato fisiologico di una citodieresi incompleta.',
    ],
    deepDive:
      "Il **checkpoint del fuso** è sensibile a **un solo cinetocore non attaccato**: esperimenti di microchirurgia laser (Rieder) hanno mostrato che distruggendo l'ultimo cinetocore non attaccato l'anafase inizia subito. Il segnale è amplificato da un meccanismo \"a template\" in cui Mad2 \"chiuso\" legato a Mad1 al cinetocore converte molte molecole di Mad2 \"aperto\" citosoliche in forme attive che sequestrano Cdc20.",
    links: ['u7-ciclo', 'u5-microtubuli', 'u5-actina', 'u2-cromatina', 'u7-meiosi', 'u4-cariotipo'],
    mistakes: [
      'Dire che la separasi degrada la securina: è APC/C a ubiquitinarla; la separasi taglia la coesina.',
      'Confondere condensine (compattano) e coesine (uniscono i cromatidi).',
      'Dire che l\'involucro si rompe in profase nei mammiferi: si rompe in prometafase (la profase termina con la sua rottura).',
      'Attribuire l\'anello contrattile ai microtubuli: è di actina e miosina II.',
      'Confondere anafase A (cromatidi verso i poli) e B (poli che si allontanano).',
    ],
    summary: [
      'Profase, prometafase, metafase, anafase (A e B), telofase, citodieresi.',
      'Ingresso: Cdk1, Plk1, Aurora A; condensine compattano; coesina dei bracci rimossa, centromerica protetta dalla shugoshina.',
      'Fuso: microtubuli astrali, del cinetocore, interpolari; NDC80 lega il microtubulo, Aurora B corregge.',
      'Motori: Eg5, dineina, CENP-E, cromochinesine, MCAK.',
      'Lamina fosforilata da Cdk1 → involucro smontato; Golgi frammentato; mitocondri in fissione.',
      'APC/C-Cdc20 → degradazione di securina e ciclina B → separasi taglia la coesina → anafase.',
      'Citodieresi: RhoA → anello di actomiosina → solco → abscissione (ESCRT-III). Mitosi asimmetrica: polarità + orientamento del fuso.',
    ],
    flashcards: fc([
      ['Che cosa avviene in prometafase?', 'Rottura dell\'involucro nucleare e cattura dei cromosomi da parte dei microtubuli ai cinetocori.'],
      ['Tre classi di microtubuli del fuso?', 'Astrali, del cinetocore, interpolari.'],
      ['Che cos\'è il complesso NDC80?', 'Complesso del cinetocore esterno (Ndc80, Nuf2, Spc24, Spc25) che lega i microtubuli mantenendo l\'attacco durante polimerizzazione/depolimerizzazione; regolato da Aurora B.'],
      ['Che cosa fa APC/C-Cdc20?', 'Ubiquitina securina e ciclina B, portandole alla degradazione proteasomica.'],
      ['Che cosa fa la separasi?', 'Taglia la subunità Scc1 della coesina, separando i cromatidi fratelli.'],
      ['Che cosa protegge la coesina centromerica fino all\'anafase?', 'La shugoshina (con PP2A).'],
      ['Come si forma l\'anello contrattile?', 'RhoA, attivata da Ect2 all\'equatore, attiva formine e ROCK: actina + miosina II.'],
      ['Differenza tra anafase A e B?', 'A: i cromatidi si spostano verso i poli. B: i poli si allontanano.'],
      ['Che cos\'è la mitosi asimmetrica?', 'Divisione che produce figlie con destini diversi per segregazione asimmetrica di determinanti e orientamento del fuso (es. staminali).'],
      ['Come si smonta la lamina nucleare in mitosi?', 'Per fosforilazione delle lamine da parte di Cdk1.'],
    ]),
    quiz: [
      sq('Una securina non degradabile (senza D-box) causa:', ['Anafase precoce', 'Blocco in metafase: la separasi resta inibita', 'Citodieresi senza mitosi', 'Mancata condensazione'], 1, 'La coesina non viene tagliata.', 'ragionamento'),
      sq('Una ciclina B non degradabile causa:', ['Arresto prima della metafase', 'Separazione dei cromatidi ma blocco dell\'uscita dalla mitosi (Cdk1 sempre attiva)', 'Ingresso in S', 'Nessun effetto'], 1, 'La separasi può essere attivata, ma la telofase richiede il calo di Cdk1.', 'ragionamento'),
      mq('Quali eventi dipendono da Cdk1?', ['Fosforilazione delle lamine', 'Attivazione delle condensine', 'Formazione dell\'anello contrattile', 'Frammentazione del Golgi'], [0, 1, 3], 'L\'anello si forma quando Cdk1 cala (anafase) tramite RhoA.'),
      sq('L\'inibitore di Eg5 (monastrol) produce:', ['Fusi multipolari', 'Fusi monopolari', 'Fusi normali', 'Citodieresi doppia'], 1, 'Senza chinesina-5 i poli non si separano.', 'meccanismo'),
      sq('La correzione degli attacchi errati ai cinetocori dipende da:', ['Plk1', 'Aurora B che fosforila NDC80', 'Separasi', 'Cdh1'], 1, 'Fosforilazione in assenza di tensione.', 'meccanismo'),
      oq('Perché la separazione dei cromatidi deve essere irreversibile e simultanea?', 'Perché se alcuni cromatidi si separassero prima degli altri o se il processo potesse invertirsi, i cromosomi verrebbero distribuiti in modo errato (aneuploidia). La degradazione proteolitica di securina (e il taglio della coesina) è irreversibile e, avvenendo contemporaneamente in tutta la cellula appena il checkpoint è soddisfatto, garantisce una separazione sincrona e definitiva.', 'La proteolisi è il "punto di non ritorno".'),
    ],
    oral: [
      oral('Descrivi il fuso mitotico e il movimento dei cromosomi.', "Il fuso mitotico è una struttura bipolare di microtubuli nucleati dai due centrosomi, con le estremità meno ai poli. I microtubuli astrali si irradiano verso la corteccia e, tirati dalla dineina corticale, posizionano il fuso; i microtubuli del cinetocore si legano con l'estremità più ai cinetocori; i microtubuli interpolari si sovrappongono all'equatore e, spinti dalla chinesina-5, separano i poli. Il cinetocore, assemblato sul centromero marcato da CENP-A, lega i microtubuli tramite il complesso NDC80, che mantiene l'attacco anche mentre l'estremità più si accorcia. Gli attacchi errati senza tensione sono destabilizzati dalla fosforilazione di NDC80 da parte di Aurora B; i cinetocori non attaccati attivano il checkpoint del fuso, che tramite Mad2 e BubR1 inibisce APC/C-Cdc20. Quando tutti i cromosomi sono biorientati, APC/C degrada securina e ciclina B, la separasi taglia la coesina e inizia l'anafase: in anafase A i cromatidi si muovono verso i poli grazie alla depolimerizzazione dei microtubuli del cinetocore e al flusso polare; in anafase B i poli si allontanano per lo scorrimento dei microtubuli interpolari e la trazione degli astrali.", ['Tre classi di microtubuli', 'Cinetocore e NDC80', 'Aurora B e correzione', 'Checkpoint del fuso', 'Anafase A e B'], ['Motori specifici', 'CENP-A'], ['Dire che i cromosomi sono tirati da miosina']),
      oral('Come avviene la transizione metafase-anafase?', "La transizione metafase-anafase è controllata dall'APC/C, un'ubiquitina ligasi E3 attivata da Cdc20. Finché anche un solo cinetocore non è attaccato correttamente, il checkpoint del fuso genera il complesso MCC, con Mad2, BubR1 e Bub3, che sequestra Cdc20 e inibisce l'APC/C. Quando tutti i cromosomi sono biorientati e sotto tensione, l'inibizione cessa e l'APC/C-Cdc20 ubiquitina la securina e la ciclina B, che vengono degradate dal proteasoma. La degradazione della securina libera la separasi, una proteasi che taglia la subunità Scc1 della coesina che univa i cromatidi fratelli al centromero, protetta fino a quel momento dalla shugoshina: i cromatidi si separano e migrano verso i poli. La degradazione della ciclina B inattiva Cdk1 e, insieme all'azione delle fosfatasi, permette la defosforilazione dei substrati mitotici e l'uscita dalla mitosi: decondensazione dei cromosomi, riformazione dell'involucro nucleare e citodieresi. Successivamente APC/C-Cdh1 mantiene basse le cicline in G1. La proteolisi rende il processo irreversibile.", ['APC/C-Cdc20', 'Checkpoint del fuso', 'Securina e separasi', 'Coesina', 'Ciclina B e uscita dalla mitosi'], ['Shugoshina', 'Cdh1', 'Irreversibilità'], ['Confondere separasi e securina']),
    ],
  },
  {
    id: 'u7-meiosi',
    unit: 7,
    title: 'La meiosi, la gametogenesi e le cellule staminali',
    minutes: 45,
    covers: ['7.meiosi', '7.mitosi-vs-meiosi', '7.gametogenesi', '7.staminali'],
    diagram: 'meiosis',
    intro:
      "La **meiosi** è la divisione speciale che produce i gameti: da una cellula **diploide** si ottengono **quattro cellule aploidi** geneticamente diverse. Dimezzando il numero dei cromosomi rende possibile la fecondazione senza raddoppiare il corredo a ogni generazione, e rimescolando gli alleli genera la **variabilità genetica** su cui agisce l'evoluzione.",
    sections: [
      {
        id: 'meccanismo',
        title: 'Meccanismo molecolare della meiosi',
        body:
          "Una sola fase S, seguita da **due divisioni** senza replicazione intermedia.\n\n**MEIOSI I (riduzionale)**: separa i **cromosomi omologhi**.\n- **Profase I** (lunga e complessa), con cinque stadi:\n  - **Leptotene**: i cromosomi iniziano a condensare; la proteina **SPO11** (simile a una topoisomerasi) introduce **rotture programmate a doppio filamento** nel DNA, che avviano la ricombinazione; i telomeri si attaccano all'involucro nucleare (collegati al citoscheletro tramite LINC: \"bouquet\").\n  - **Zigotene**: gli omologhi si cercano e si **appaiano** (sinapsi), guidati dalla ricombinazione; inizia a formarsi il **complesso sinaptonemale (SC)**, una struttura proteica a cerniera lampo con elementi laterali (sugli assi dei cromosomi, contenenti coesine meiotiche come **REC8**) e un elemento centrale (**SYCP1**).\n  - **Pachitene**: sinapsi completa: ogni coppia di omologhi forma un **bivalente** (o **tetrade**: 4 cromatidi); si completano i **crossing over**.\n  - **Diplotene**: il complesso sinaptonemale si dissolve, gli omologhi si allontanano ma restano uniti nei punti di scambio: i **chiasmi**. (Negli oociti umani la meiosi si arresta qui – **dictiotene** – per anni.)\n  - **Diacinesi**: massima condensazione, rottura dell'involucro nucleare.\n- **Metafase I**: i **bivalenti** si allineano all'equatore; i **due cinetocori fratelli** di ciascun omologo sono **co-orientati** verso lo **stesso polo** (attacco **mono-orientato**, grazie al complesso monopolina/MEIKIN), mentre gli omologhi vanno a poli opposti. I chiasmi, con la coesina dei bracci distale, forniscono la tensione.\n- **Anafase I**: la separasi taglia la **coesina dei bracci** (risolvendo i chiasmi) ma **non quella centromerica**, protetta dalla **shugoshina-PP2A**: si separano gli **omologhi**, mentre i cromatidi fratelli restano uniti.\n- **Telofase I** e citodieresi: due cellule **aploidi** (n), ciascuna con cromosomi ancora formati da due cromatidi (contenuto 2C).\n\n**MEIOSI II (equazionale)**: simile a una mitosi, senza replicazione; i cinetocori fratelli si **biorientano**, la separasi taglia la coesina **centromerica** residua e si separano i **cromatidi fratelli**. Risultato: **4 cellule aploidi** (n, contenuto 1C).",
      },
      {
        id: 'crossing',
        title: 'Il crossing over e le conseguenze genetiche',
        body:
          "Il **crossing over** è lo **scambio reciproco** di segmenti tra **cromatidi non fratelli** di cromosomi omologhi, in profase I. Meccanismo molecolare: rottura da **SPO11** → resezione delle estremità → invasione del cromatidio omologo da parte del filamento 3' (ricombinasi **DMC1** e RAD51) → formazione di **doppie giunzioni di Holliday** → risoluzione in **crossover** (MLH1-MLH3) o non-crossover. Ogni coppia di omologhi deve avere **almeno un crossing over** (\"crossover obbligatorio\"), necessario per tenere uniti gli omologhi (chiasmi) fino all'anafase I; i crossing over vicini si inibiscono (**interferenza**).\n\n**Conseguenze genetiche – fonti di variabilità**:\n1. **Ricombinazione intracromosomica** (crossing over): nuove combinazioni di alleli sullo stesso cromosoma (base delle mappe genetiche).\n2. **Assortimento indipendente** dei cromosomi omologhi in metafase I: ogni coppia si orienta in modo casuale → **2²³ ≈ 8,4 milioni** di combinazioni di cromosomi parentali possibili per gamete nell'uomo (senza contare il crossing over).\n3. **Fecondazione casuale**: unione di due gameti qualsiasi → ~7 × 10¹³ combinazioni (anche escludendo il crossing over).\n4. **Riduzione del numero cromosomico** (2n → n), ripristinato con la fecondazione.\nLe leggi di Mendel derivano direttamente dal comportamento dei cromosomi in meiosi (segregazione degli omologhi in anafase I; assortimento indipendente).",
      },
      {
        id: 'confronto',
        title: 'Differenze tra mitosi e meiosi',
        body: '',
        table: {
          caption: 'Mitosi vs meiosi',
          head: ['Carattere', 'Mitosi', 'Meiosi'],
          rows: [
            ['Cellule', 'Somatiche', 'Germinali (gametogenesi)'],
            ['Divisioni', 'Una', 'Due (I riduzionale, II equazionale)'],
            ['Prodotti', '2 cellule diploidi identiche', '4 cellule aploidi diverse'],
            ['Appaiamento degli omologhi', 'No', 'Sì (sinapsi, complesso sinaptonemale)'],
            ['Crossing over', 'Raro (accidentale)', 'Regolare, obbligatorio (≥1 per bivalente)'],
            ['Metafase', 'Cromosomi singoli allineati', 'Metafase I: bivalenti allineati'],
            ['Orientamento dei cinetocori fratelli', 'Opposto (bi-orientati)', 'Meiosi I: stesso polo (mono-orientati)'],
            ['Coesina', 'Tagliata tutta in anafase', 'Bracci in anafase I; centromerica in anafase II (shugoshina)'],
            ['Funzione', 'Crescita, riparazione, riproduzione asessuata', 'Gameti, variabilità genetica'],
          ],
        },
      },
      {
        id: 'aneuploidia',
        title: "Le cause di aneuploidia",
        body:
          "L'**aneuploidia** deriva soprattutto da **errori di segregazione meiotica** (e, nei mosaici, mitotica):\n\n- **Non-disgiunzione in meiosi I**: gli omologhi non si separano → due gameti con entrambi gli omologhi (n+1) e due senza (n−1).\n- **Non-disgiunzione in meiosi II**: i cromatidi fratelli non si separano → un gamete n+1, uno n−1 e due normali.\n- **Separazione prematura dei cromatidi fratelli** (*PSSC*) in meiosi I: per perdita della coesina centromerica, i cromatidi si separano troppo presto e segregano a caso. Oggi considerata la causa più frequente negli oociti umani.\n- **Assenza o cattiva posizione dei crossing over**: un bivalente senza chiasmi (achiasmatico) non è tenuto insieme e i suoi omologhi segregano a caso; crossover troppo vicini al centromero o al telomero aumentano il rischio.\n- **Difetti del checkpoint del fuso**, che negli oociti è meno stringente; attacchi merotelici (un cinetocore legato a entrambi i poli).\n- **Effetto dell'età materna**: gli oociti sono arrestati in profase I (diplotene) dalla **vita fetale** fino all'ovulazione (anche 40-50 anni); la **coesina**, caricata prima della nascita e non rinnovata, si **deteriora con il tempo** → chiasmi e coesione centromerica si indeboliscono → aumentano gli errori. Ecco perché la frequenza della trisomia 21 (e delle aneuploidie in genere) cresce con l'età materna.\n- Altri fattori: traslocazioni robertsoniane nei genitori, agenti tossici.\n\nNell'uomo circa il 10-30% degli zigoti è aneuploide; la maggior parte va incontro ad **aborto spontaneo** precoce. Le aneuploidie vitali coinvolgono i cromosomi 13, 18, 21 e i cromosomi sessuali.",
      },
      {
        id: 'gametogenesi',
        title: 'La meiosi nella gametogenesi umana maschile e femminile',
        body:
          "**Spermatogenesi** (nei tubuli seminiferi, dalla pubertà per tutta la vita, sostenuta dalle **cellule del Sertoli**):\n- **spermatogoni** (2n, staminali) si dividono per **mitosi** (rinnovo della riserva e produzione di spermatogoni destinati);\n- **spermatociti primari** (2n, 4C) → **meiosi I** → 2 **spermatociti secondari** (n, 2C) → **meiosi II** → 4 **spermatidi** (n, 1C) → **spermiogenesi** (differenziamento senza divisione: formazione dell'acrosoma dal Golgi, del flagello, condensazione del nucleo con **protamine** al posto degli istoni, eliminazione del citoplasma) → **4 spermatozoi** funzionali per spermatocita primario.\n- Durata ~64-74 giorni; produzione continua (~100 milioni/giorno); citodieresi incompleta (le cellule restano connesse da ponti citoplasmatici in un sincizio). Le molte divisioni mitotiche degli spermatogoni spiegano l'**aumento delle mutazioni puntiformi de novo con l'età paterna** (es. acondroplasia).\n\n**Oogenesi** (nell'ovaio):\n- gli **oogoni** proliferano per mitosi **solo durante la vita fetale** (picco ~7 milioni al 5° mese);\n- già prima della nascita entrano in meiosi come **oociti primari** e si **arrestano in profase I (diplotene/dictiotene)**, circondati da cellule follicolari (follicoli primordiali); alla nascita ~1-2 milioni, alla pubertà ~400.000, ne ovuleranno solo ~400-500;\n- a ogni ciclo, dopo la pubertà, il picco di **LH** fa riprendere la **meiosi I** a un oocita: divisione **asimmetrica** → **oocita secondario** (che conserva quasi tutto il citoplasma) + **primo globulo polare**;\n- l'oocita secondario inizia la meiosi II e si **arresta in metafase II** (per l'attività del CSF, *fattore citostatico*, Emi2 che inibisce APC/C); viene **ovulato** in questo stadio;\n- la meiosi II si completa **solo se avviene la fecondazione**: l'ingresso dello spermatozoo causa **onde di Ca²⁺** che attivano APC/C → degradazione di ciclina B e securina → **ovocita maturo** + **secondo globulo polare**; segue la formazione dei pronuclei maschile e femminile;\n- risultato: **1 solo gamete funzionale** (grande, ricco di riserve, mitocondri, mRNA materni) + 2-3 globuli polari che degenerano.\n- Il **lunghissimo arresto** spiega l'effetto dell'età materna sulle aneuploidie; l'assenza di rinnovo spiega la menopausa.",
        table: {
          caption: 'Spermatogenesi vs oogenesi',
          head: ['', 'Spermatogenesi', 'Oogenesi'],
          rows: [
            ['Inizio della meiosi', 'Pubertà, continua', 'Vita fetale'],
            ['Arresti', 'Nessuno', 'Profase I (anni), metafase II (fino alla fecondazione)'],
            ['Citodieresi', 'Simmetrica', 'Asimmetrica (globuli polari)'],
            ['Gameti per cellula', '4 spermatozoi', '1 oocita + 2-3 globuli polari'],
            ['Riserva', 'Staminali (spermatogoni) per tutta la vita', 'Pool finito di oociti'],
            ['Rischio legato all\'età', 'Mutazioni puntiformi de novo', 'Aneuploidie'],
          ],
        },
      },
      {
        id: 'staminali',
        title: 'Il concetto di cellula staminale',
        body:
          "Una **cellula staminale** è una cellula **non specializzata** con due proprietà fondamentali:\n1. **auto-rinnovamento**: capacità di dividersi producendo altre cellule staminali (mantenendo la riserva), spesso per **divisione asimmetrica** (una staminale + una progenitrice) o per divisioni simmetriche bilanciate a livello di popolazione;\n2. **potenzialità** (potenza): capacità di **differenziare** in uno o più tipi cellulari specializzati.\n\n**Gerarchia della potenza**:\n- **Totipotenti**: generano l'intero organismo **e** gli annessi embrionali (placenta): lo **zigote** e i blastomeri fino allo stadio di ~8 cellule.\n- **Pluripotenti**: generano tutti i tipi cellulari dei **tre foglietti** embrionali (e le germinali), ma non gli annessi extraembrionali da soli: cellule della **massa cellulare interna** della blastocisti → **cellule staminali embrionali (ES)**; **iPS**.\n- **Multipotenti**: generano più tipi cellulari di una famiglia/tessuto: **staminali ematopoietiche** (tutte le cellule del sangue), **mesenchimali** (osso, cartilagine, adipe), neurali.\n- **Oligopotenti / unipotenti**: pochi tipi o uno solo (es. staminali dell'epidermide basale, spermatogoni, cellule satelliti muscolari).\n\n**Staminali adulte (somatiche)**: risiedono in **nicchie** (microambienti che forniscono segnali di contatto, Wnt, Notch, citochine, MEC) e mantengono i tessuti ad alto ricambio: midollo osseo, cripte intestinali (**cellule Lgr5⁺**, rinnovano l'epitelio ogni 3-5 giorni), epidermide, follicolo pilifero. Spesso **quiescenti** o a divisione lenta, con telomerasi attiva.\n\n**Cellule staminali pluripotenti indotte (iPS)**: **Yamanaka** (Nobel 2012) ha dimostrato che cellule somatiche adulte (fibroblasti) possono essere **riprogrammate** a uno stato pluripotente esprimendo quattro fattori di trascrizione: **Oct4, Sox2, Klf4, c-Myc** (OSKM). Permettono modelli di malattia specifici del paziente e prospettive di terapia senza problemi etici legati agli embrioni (ma con rischi di tumori, es. teratomi).\n\n**Applicazioni**: **trapianto di cellule staminali ematopoietiche** (leucemie, talassemie, immunodeficienze) – la terapia con staminali più consolidata; innesti di epidermide coltivata (ustioni) e di cellule staminali limbari (cornea); terapia genica ex vivo; medicina rigenerativa sperimentale.\n\nIl concetto di **cellule staminali tumorali** propone che alcuni tumori siano sostenuti da una sottopopolazione con proprietà staminali, resistente alle terapie.",
      },
    ],
    steps: {
      title: 'La meiosi in sintesi',
      items: ['Fase S: ogni cromosoma ha due cromatidi', 'Profase I: SPO11 crea rotture, gli omologhi si appaiano (complesso sinaptonemale)', 'Crossing over tra cromatidi non fratelli → chiasmi', 'Metafase I: bivalenti all\'equatore, cinetocori fratelli mono-orientati', 'Anafase I: coesina dei bracci tagliata, omologhi separati (shugoshina protegge il centromero)', 'Meiosi II: cromatidi fratelli separati', '4 cellule aploidi geneticamente diverse'],
    },
    examples: [
      "Analogia: la meiosi è come mescolare due mazzi di carte (materno e paterno), scambiare alcune carte tra mazzi corrispondenti (crossing over), e poi distribuire a ogni giocatore (gamete) una carta per tipo scelta a caso tra i due mazzi.",
      'Una donna di 45 anni ha un rischio di trisomia 21 nel feto ~1/30, contro ~1/1500 a 20 anni.',
      'Le cellule staminali ematopoietiche vengono mobilizzate nel sangue periferico con G-CSF e raccolte per il trapianto.',
    ],
    deepDive:
      "La **ricombinazione meiotica** nei mammiferi è concentrata in **hotspot** definiti dalla proteina **PRDM9**, una metiltransferasi istonica a dita di zinco che deposita H3K4me3 su sequenze specifiche e indirizza le rotture di SPO11. PRDM9 evolve rapidissimamente; varianti diverse tra topi di sottospecie diverse causano sterilità degli ibridi, un possibile meccanismo di **speciazione**.",
    links: ['u7-mitosi', 'u4-mendel', 'u4-associazione', 'u4-cariotipo', 'u4-penetranza', 'u7-ciclo'],
    mistakes: [
      'Dire che la meiosi I separa i cromatidi fratelli: separa gli omologhi.',
      'Confondere chiasma (manifestazione citologica) e crossing over (evento molecolare).',
      'Dire che l\'oocita viene ovulato dopo aver completato la meiosi: è ovulato in metafase II.',
      'Dire che le cellule ES sono totipotenti: sono pluripotenti.',
      'Dire che dopo la meiosi I le cellule sono diploidi: sono aploidi (n) ma con cromatidi doppi (2C).',
    ],
    summary: [
      'Meiosi: una fase S + due divisioni → 4 cellule aploidi diverse.',
      'Profase I: SPO11, sinapsi, complesso sinaptonemale, crossing over, chiasmi.',
      'Meiosi I: mono-orientamento, coesina dei bracci tagliata, shugoshina protegge i centromeri → omologhi separati.',
      'Variabilità: crossing over, assortimento indipendente (2²³), fecondazione.',
      'Aneuploidia: non-disgiunzione (MI, MII), separazione prematura dei cromatidi, crossover assenti; età materna (coesina).',
      'Spermatogenesi continua, 4 gameti; oogenesi con arresti in profase I e metafase II, 1 gamete + globuli polari.',
      'Staminali: auto-rinnovamento + potenza (toti-, pluri-, multi-, unipotenti); nicchie; iPS (OSKM).',
    ],
    flashcards: fc([
      ['Che cosa separa la meiosi I?', 'I cromosomi omologhi (divisione riduzionale).'],
      ['Stadi della profase I?', 'Leptotene, zigotene, pachitene, diplotene, diacinesi.'],
      ['Che cos\'è il complesso sinaptonemale?', 'Struttura proteica che tiene appaiati gli omologhi lungo tutta la lunghezza durante zigotene-pachitene.'],
      ['Ruolo di SPO11?', 'Introduce rotture programmate a doppio filamento che avviano la ricombinazione meiotica.'],
      ['Ruolo della shugoshina in meiosi?', 'Protegge la coesina centromerica dal taglio della separasi in anafase I.'],
      ['Quante combinazioni dà l\'assortimento indipendente nell\'uomo?', '2²³ ≈ 8,4 milioni per gamete.'],
      ['In quali stadi è arrestato l\'oocita?', 'Profase I (dalla vita fetale all\'ovulazione) e metafase II (fino alla fecondazione).'],
      ['Perché l\'età materna aumenta le aneuploidie?', 'Il lunghissimo arresto in profase I deteriora le coesine che mantengono chiasmi e coesione centromerica.'],
      ['Definisci cellula staminale.', 'Cellula non specializzata capace di auto-rinnovamento e di differenziare in tipi cellulari specializzati.'],
      ['Fattori di Yamanaka?', 'Oct4, Sox2, Klf4, c-Myc.'],
      ['Totipotente vs pluripotente?', 'Totipotente: forma organismo + annessi (zigote). Pluripotente: tutti i tipi dei tre foglietti (ES, iPS).'],
    ]),
    quiz: [
      sq('Una cellula alla fine della meiosi I nell\'uomo ha:', ['46 cromosomi a un cromatidio', '23 cromosomi a due cromatidi', '23 cromosomi a un cromatidio', '46 cromosomi a due cromatidi'], 1, 'Aploide (n) ma 2C.', 'ragionamento'),
      sq('La non-disgiunzione in meiosi II produce:', ['4 gameti anomali', '2 gameti normali, 1 n+1, 1 n−1', 'Tutti gameti n+1', 'Solo gameti normali'], 1, 'Solo una delle due cellule della MII è coinvolta.', 'ragionamento'),
      mq('Quali eventi sono esclusivi della meiosi I?', ['Sinapsi degli omologhi', 'Crossing over regolare', 'Separazione dei cromatidi fratelli', 'Mono-orientamento dei cinetocori fratelli'], [0, 1, 3], 'I cromatidi fratelli si separano in meiosi II (e in mitosi).'),
      sq('L\'oocita umano ovulato si trova in:', ['Profase I', 'Metafase I', 'Metafase II', 'Telofase II'], 2, 'Completa la meiosi II solo dopo la fecondazione.', 'definizione'),
      sq('Le cellule staminali ematopoietiche sono:', ['Totipotenti', 'Pluripotenti', 'Multipotenti', 'Unipotenti'], 2, 'Generano tutte le cellule del sangue.', 'definizione'),
      sq('L\'aumento delle mutazioni de novo puntiformi con l\'età paterna si spiega con:', ['Arresto in profase I', 'Il numero crescente di divisioni mitotiche degli spermatogoni', 'Deterioramento delle coesine', 'Mancanza di crossing over'], 1, 'Più replicazioni = più errori.', 'ragionamento'),
      oq('Perché almeno un crossing over per bivalente è necessario per una corretta segregazione in meiosi I?', 'Perché i chiasmi, insieme alla coesina dei bracci distale, sono l\'unico legame fisico tra gli omologhi dopo il disassemblaggio del complesso sinaptonemale: permettono che i due omologhi si oppongano ai poli opposti generando tensione al fuso, condizione necessaria per stabilizzare gli attacchi e soddisfare il checkpoint. Un bivalente senza chiasmi si comporta come due univalenti che segregano a caso.', 'Il chiasma è una "corda" tra omologhi.'),
    ],
    oral: [
      oral('Confronta mitosi e meiosi.', "La mitosi avviene nelle cellule somatiche e, con una sola divisione dopo la fase S, produce due cellule diploidi geneticamente identiche alla madre; i cromosomi si allineano singolarmente in metafase, i cinetocori fratelli si orientano verso poli opposti e in anafase la separasi taglia tutta la coesina separando i cromatidi fratelli. La meiosi avviene nelle cellule germinali e consiste in due divisioni dopo una sola fase S, producendo quattro cellule aploidi geneticamente diverse. Nella profase I gli omologhi si appaiano tramite il complesso sinaptonemale e vanno incontro a crossing over avviato dalle rotture di SPO11, formando chiasmi; in metafase I si allineano i bivalenti e i cinetocori fratelli sono co-orientati allo stesso polo; in anafase I viene tagliata solo la coesina dei bracci, mentre quella centromerica è protetta dalla shugoshina, per cui si separano gli omologhi. La meiosi II è equazionale e separa i cromatidi fratelli. La meiosi genera variabilità con il crossing over e l'assortimento indipendente, e dimezza il numero cromosomico.", ['Numero di divisioni e prodotti', 'Sinapsi e crossing over', 'Orientamento dei cinetocori', 'Coesina e shugoshina', 'Variabilità genetica'], ['Errori di segregazione', 'Funzioni biologiche'], ['Dire che la meiosi I separa i cromatidi']),
      oral('Descrivi la gametogenesi maschile e femminile.', "Nella spermatogenesi, che inizia alla pubertà e prosegue per tutta la vita nei tubuli seminiferi, gli spermatogoni staminali si dividono per mitosi; gli spermatociti primari compiono la meiosi I producendo due spermatociti secondari aploidi, che con la meiosi II danno quattro spermatidi; questi si differenziano senza dividersi in spermatozoi con acrosoma, flagello e cromatina compattata dalle protamine. Nell'oogenesi gli oogoni proliferano solo nella vita fetale ed entrano in meiosi come oociti primari, arrestandosi in profase I fino alla pubertà. A ogni ciclo, il picco di LH fa completare la meiosi I a un oocita con una divisione asimmetrica che produce l'oocita secondario e il primo globulo polare; l'oocita secondario si arresta in metafase II e viene ovulato; completa la meiosi II, producendo il secondo globulo polare, solo dopo la fecondazione, grazie alle onde di calcio che attivano l'APC/C. Si ottiene quindi un solo gamete per oocita. Il lungo arresto degli oociti spiega l'aumento delle aneuploidie con l'età materna, mentre le numerose divisioni degli spermatogoni spiegano l'aumento di mutazioni de novo con l'età paterna.", ['Tappe della spermatogenesi', 'Tappe dell\'oogenesi', 'Arresti meiotici femminili', 'Asimmetria e globuli polari', 'Effetti dell\'età'], ['Spermiogenesi e protamine', 'CSF/Emi2'], ['Dire che l\'oocita completa la meiosi prima dell\'ovulazione']),
    ],
  },
  {
    id: 'u7-apoptosi',
    unit: 7,
    title: 'La morte cellulare: necrosi e apoptosi',
    minutes: 40,
    covers: ['7.necrosi', '7.vie-apopt', '7.momp', '7.bcl2', '7.recettori-morte'],
    diagram: 'apoptosis',
    intro:
      "La morte cellulare non è sempre un incidente. Ogni giorno nel corpo umano adulto muoiono per **apoptosi** decine di miliardi di cellule, in modo ordinato e programmato: è indispensabile per lo sviluppo (separazione delle dita), per l'omeostasi dei tessuti, per eliminare cellule danneggiate, infette o autoreattive. Una sua alterazione contribuisce al cancro, alle malattie autoimmuni e alla neurodegenerazione.",
    sections: [
      {
        id: 'necrosi',
        title: 'Necrosi e apoptosi',
        body: '',
        table: {
          caption: 'Necrosi vs apoptosi',
          head: ['Caratteristica', 'Necrosi', 'Apoptosi'],
          rows: [
            ['Causa', 'Danno acuto grave (ischemia, tossine, traumi, temperatura)', 'Segnali fisiologici o danno moderato; programma attivo'],
            ['Energia', 'Non richiede ATP (spesso per perdita di ATP)', 'Richiede ATP'],
            ['Cellule coinvolte', 'Gruppi di cellule contigue', 'Singole cellule'],
            ['Volume cellulare', 'Rigonfiamento (cellula e organelli)', 'Raggrinzimento (shrinkage)'],
            ['Membrana', 'Rottura, perdita del contenuto', 'Integra; formazione di bolle (blebbing), esposizione di PS'],
            ['Nucleo/DNA', 'Cariolisi; degradazione casuale', 'Condensazione della cromatina (picnosi), frammentazione internucleosomica (ladder ~180 bp), carioressi'],
            ['Destino', 'Rilascio di contenuti (DAMP) → infiammazione', 'Corpi apoptotici fagocitati senza infiammazione'],
            ['Esempi', 'Infarto, ustioni', 'Sviluppo, ricambio, linfociti autoreattivi, cellule con DNA danneggiato'],
          ],
        },
        keyPoint: 'Necrosi: rigonfiamento, rottura, infiammazione. Apoptosi: raggrinzimento, corpi apoptotici, fagocitosi silenziosa.',
      },
      {
        id: 'altre',
        title: 'Altre forme di morte regolata',
        body:
          "Oltre all'apoptosi esistono forme di **necrosi regolata**: **necroptosi** (chinasi RIPK1/RIPK3 e MLKL che perfora la membrana, quando le caspasi sono inibite), **piroptosi** (caspasi-1 infiammatorie e gasdermina D, nelle infezioni), **ferroptosi** (perossidazione lipidica ferro-dipendente, GPX4). L'**autofagia** è in genere un meccanismo di sopravvivenza, ma in alcuni contesti accompagna la morte.",
      },
      {
        id: 'caspasi',
        title: 'Le caspasi iniziatrici ed esecutrici',
        body:
          "Le **caspasi** (*cysteine-aspartic proteases*) sono **proteasi a cisteina** che tagliano i substrati **dopo un residuo di aspartato**. Sono sintetizzate come **zimogeni inattivi (procaspasi)**.\n\n- **Caspasi iniziatrici** (**caspasi-8**, -10 nella via estrinseca; **caspasi-9** nella via intrinseca; caspasi-2): hanno lunghi prodomini (DED o CARD) che le fanno reclutare in **piattaforme di attivazione** (DISC, apoptosoma), dove la vicinanza ne induce la **dimerizzazione e attivazione** (*induced proximity*).\n- **Caspasi esecutrici** (effettrici: **caspasi-3**, -6, -7): prodominio corto; vengono **attivate per taglio** dalle iniziatrici → **cascata proteolitica amplificata** (punto di non ritorno).\n\n**Substrati delle esecutrici** (centinaia) e conseguenze:\n- **ICAD** (inibitore della DNasi CAD) → la **CAD** liberata entra nel nucleo e taglia il DNA tra i nucleosomi (**ladder**);\n- **lamine** → condensazione e frammentazione del nucleo;\n- proteine del **citoscheletro** (actina, fodrina, gelsolina) e attivazione di ROCK1 → **blebbing**;\n- **PARP** (taglio = marcatore di apoptosi), proteine della riparazione;\n- inattivazione delle **flippasi** e attivazione della scramblasi **Xkr8** → **esposizione della fosfatidilserina** (segnale \"eat me\" per i fagociti); rilascio di segnali \"find me\" (ATP, lisofosfatidilcolina).\n\n**Regolazione**: le **IAP** (*Inhibitors of Apoptosis Proteins*, es. **XIAP**) legano e inibiscono le caspasi-3, -7, -9; sono a loro volta inibite da **Smac/DIABLO** rilasciata dai mitocondri. La caspasi-1 e altre caspasi \"infiammatorie\" non partecipano all'apoptosi ma all'infiammazione (piroptosi).",
      },
      {
        id: 'estrinseca',
        title: 'La via estrinseca: recettori di morte',
        body:
          "Attivata da **segnali esterni** che legano **recettori di morte** della superfamiglia del **recettore del TNF** (con un **dominio di morte, DD**, citoplasmatico):\n- **Fas (CD95)** – ligando **FasL**;\n- **TNFR1** – ligando **TNF-α**;\n- **DR4/DR5** – ligando **TRAIL**.\n\n**Meccanismo (Fas)**:\n1. **FasL** trimerico (es. sui linfociti T citotossici e NK) lega **Fas** sulla cellula bersaglio → trimerizzazione/aggregazione dei recettori.\n2. I domini di morte di Fas reclutano la proteina adattatrice **FADD** (che ha DD e **DED**, *death effector domain*).\n3. FADD recluta tramite i DED la **procaspasi-8** (e -10) → si forma il **DISC** (*Death-Inducing Signaling Complex*).\n4. La vicinanza induce l'**attivazione della caspasi-8** per dimerizzazione e autotaglio.\n5. La caspasi-8 attiva direttamente le **caspasi esecutrici** (3, 7) → apoptosi (cellule di **tipo I**).\n6. Nelle cellule di **tipo II** (es. epatociti) il segnale diretto è debole e va **amplificato tramite i mitocondri**: la caspasi-8 taglia **BID** in **tBID**, che va ai mitocondri e attiva BAX/BAK → MOMP (**ponte tra via estrinseca e intrinseca**).\n\n**Regolazione**: **c-FLIP** (simile alla caspasi-8 ma inattivo) compete nel DISC e blocca l'attivazione; recettori esca (*decoy*) per TRAIL.\n\n**TNFR1** è un caso particolare: il legame del TNF forma prima un complesso di membrana (TRADD, RIPK1, TRAF2, cIAP) che attiva **NF-κB** (sopravvivenza e infiammazione); solo se questo segnale è bloccato si forma un complesso citoplasmatico con FADD e caspasi-8 (apoptosi) o RIPK3 (necroptosi).\n\n**Funzioni**: eliminazione di cellule infette o tumorali da parte dei linfociti T citotossici e NK; **omeostasi del sistema immunitario** (morte indotta dall'attivazione dei linfociti; i difetti di Fas/FasL causano la **sindrome linfoproliferativa autoimmune, ALPS**); privilegio immunitario (FasL in occhio e testicolo). I linfociti T citotossici usano anche **perforina e granzima B** (che attiva direttamente le caspasi e taglia BID).",
      },
      {
        id: 'intrinseca',
        title: 'La via intrinseca: MOMP, citocromo c e apoptosoma',
        body:
          "Attivata da **stress interni**: danno al DNA (p53), stress del RE (UPR), deprivazione di fattori di crescita, stress ossidativo, ipossia, aumento di Ca²⁺, molti chemioterapici.\n\n**Meccanismo**:\n1. I segnali di stress attivano proteine **BH3-only** pro-apoptotiche (es. PUMA e NOXA indotte da p53; **BIM** dalla deprivazione di fattori di crescita; BAD defosforilato; tBID).\n2. Le BH3-only **neutralizzano** le proteine anti-apoptotiche (BCL-2, BCL-XL, MCL-1) e/o attivano direttamente **BAX e BAK**.\n3. **BAX** (citosolica) trasloca e si inserisce nella **membrana mitocondriale esterna**; BAX e **BAK** (già residente) **oligomerizzano** formando pori: **MOMP** (*Mitochondrial Outer Membrane Permeabilization*), considerata il **punto di non ritorno**.\n4. Dallo spazio intermembrana vengono rilasciati nel citosol:\n   - **citocromo c**;\n   - **Smac/DIABLO** e Omi/HtrA2 (inibiscono le IAP);\n   - **AIF** ed endonucleasi G (vie indipendenti dalle caspasi, frammentazione del DNA).\n5. Il **citocromo c** si lega alla proteina adattatrice **Apaf-1** (*Apoptotic protease-activating factor 1*), che con **dATP/ATP** cambia conformazione e **oligomerizza** in una struttura a ruota eptamerica: l'**apoptosoma**.\n6. L'apoptosoma recluta tramite i domini **CARD** la **procaspasi-9**, che si attiva.\n7. La **caspasi-9** attiva le **caspasi esecutrici 3 e 7** → apoptosi.\n\nLa perdita del citocromo c compromette anche la catena respiratoria e la produzione di ATP.",
        keyPoint: 'Stress → BH3-only → BAX/BAK → MOMP → citocromo c → Apaf-1 (apoptosoma) → caspasi-9 → caspasi-3/7.',
      },
      {
        id: 'bcl2',
        title: 'La famiglia di BCL-2',
        body:
          "Le proteine della famiglia **BCL-2** controllano la **MOMP**. Condividono domini di omologia **BH** (BH1-BH4) e si dividono in tre gruppi:\n\n1. **Anti-apoptotiche** (BH1-4): **BCL-2**, **BCL-XL**, **MCL-1**, BCL-W, A1. Localizzate sulla membrana mitocondriale esterna (e del RE); **sequestrano** BAX/BAK attivate e le BH3-only, impedendo la MOMP.\n2. **Pro-apoptotiche effettrici** (multidominio, BH1-3): **BAX** e **BAK** – formano i pori nella membrana esterna. Cellule prive di entrambe sono resistenti all'apoptosi intrinseca.\n3. **Pro-apoptotiche BH3-only** (solo il dominio BH3): **BID** (tBID), **BIM**, **BAD**, **PUMA**, **NOXA**, BMF, HRK, BIK. Sono i **sensori** dello stress: \n   - **attivatori** (BIM, tBID, PUMA) che attivano direttamente BAX/BAK;\n   - **sensibilizzatori** (BAD, NOXA) che legano e neutralizzano le anti-apoptotiche (con specificità: NOXA → MCL-1; BAD → BCL-2/BCL-XL).\n   Regolazione: trascrizionale (PUMA, NOXA da p53; BIM da FOXO), post-traduzionale (**BAD fosforilato da Akt** è sequestrato da 14-3-3; BID tagliato dalla caspasi-8).\n\nIl **destino della cellula** dipende dal **rapporto** tra proteine pro- e anti-apoptotiche (\"reostato\").\n\n**Rilevanza medica**: **BCL2** fu scoperto come oncogene nel **linfoma follicolare**, dove la traslocazione **t(14;18)** lo pone sotto il controllo dell'enhancer delle catene pesanti delle immunoglobuline → **sovraespressione** → le cellule **non muoiono** (primo oncogene che agisce bloccando la morte invece di stimolare la proliferazione). Il **venetoclax**, un **mimetico di BH3** che inibisce selettivamente BCL-2, è usato nella leucemia linfatica cronica e nella leucemia mieloide acuta. MCL-1 è spesso amplificato nei tumori.",
        table: {
          caption: 'Famiglia BCL-2',
          head: ['Gruppo', 'Membri', 'Funzione'],
          rows: [
            ['Anti-apoptotiche', 'BCL-2, BCL-XL, MCL-1', 'Inibiscono BAX/BAK e BH3-only'],
            ['Effettrici', 'BAX, BAK', 'Formano pori: MOMP'],
            ['BH3-only attivatrici', 'BIM, tBID, PUMA', 'Attivano BAX/BAK'],
            ['BH3-only sensibilizzatrici', 'BAD, NOXA', 'Neutralizzano le anti-apoptotiche'],
          ],
        },
      },
      {
        id: 'segnalazione',
        title: 'Recettori di morte, vie di segnalazione e integrazione',
        body:
          "Le vie di sopravvivenza e di morte sono strettamente integrate:\n- **Fattori di crescita** → PI3K-**Akt** → fosforilazione di **BAD** (inattivazione) e di **FOXO** (meno BIM), attivazione di NF-κB; **Ras-MAPK** (ERK) → fosforilazione e degradazione di BIM, aumento di MCL-1. La loro rimozione causa apoptosi (dipendenza dai fattori trofici: es. neuroni e NGF nello sviluppo).\n- **NF-κB** (attivato da TNFR1, TLR, IL-1) induce geni anti-apoptotici (c-FLIP, IAP, BCL-XL).\n- **p53** collega danno al DNA e via intrinseca (PUMA, NOXA, BAX) ed estrinseca (Fas, DR5).\n- **Stress del RE** → UPR → CHOP (riduce BCL-2, aumenta BIM), IRE1-JNK.\n- **Anoikis** (perdita di adesione alle integrine) → BIM, BMF.\n- **Ponte estrinseca-intrinseca**: caspasi-8 → tBID.\n\n**Eliminazione delle cellule apoptotiche (efferocitosi)**: segnali \"find me\" (ATP, LPC) richiamano i fagociti; la **fosfatidilserina** esposta è riconosciuta da recettori (TIM-4, BAI1, MerTK tramite Gas6) → fagocitosi rapida e produzione di citochine **anti-infiammatorie** (TGF-β, IL-10). Difetti dell'efferocitosi possono favorire l'autoimmunità (lupus).\n\n**Apoptosi e malattie**:\n- **troppo poca**: **cancro** (BCL-2 sovraespresso, p53 mutato, perdita di Fas, IAP elevate; resistenza alla chemioterapia), **autoimmunità** (ALPS), infezioni virali persistenti (molti virus codificano inibitori: omologhi virali di BCL-2, c-FLIP virali);\n- **troppa**: **neurodegenerazione** (Alzheimer, Parkinson, SLA), danno da ischemia-riperfusione, **AIDS** (morte dei linfociti T CD4⁺), epatiti fulminanti, insufficienza cardiaca.",
      },
    ],
    steps: {
      title: 'Via estrinseca (Fas) passo per passo',
      items: ['FasL trimerico lega Fas', 'I domini di morte reclutano FADD', 'FADD recluta la procaspasi-8 (DED): DISC', 'La caspasi-8 si attiva per prossimità', 'Tipo I: caspasi-8 attiva direttamente la caspasi-3', 'Tipo II: caspasi-8 taglia BID → tBID → MOMP (amplificazione mitocondriale)', 'Caspasi esecutrici: CAD, lamine, PARP, blebbing, PS esposta', 'Fagocitosi dei corpi apoptotici senza infiammazione'],
    },
    examples: [
      "Analogia: la necrosi è un'esplosione in una fabbrica che danneggia anche gli edifici vicini; l'apoptosi è una demolizione controllata, con l'edificio smontato in pezzi ordinati e portati via senza disturbare il quartiere.",
      'La separazione delle dita nell\'embrione avviene per apoptosi delle cellule interdigitali; nelle anatre questo processo è ridotto (membrane interdigitali).',
      'Nel timo, i linfociti T autoreattivi vengono eliminati per apoptosi (selezione negativa).',
    ],
    deepDive:
      "Il modello di **C. elegans** ha permesso di scoprire il programma apoptotico (Horvitz, Brenner, Sulston, Nobel 2002): durante lo sviluppo muoiono esattamente 131 cellule su 1090, grazie ai geni **egl-1** (BH3-only), **ced-9** (omologo di BCL-2), **ced-4** (omologo di Apaf-1) e **ced-3** (caspasi). La conservazione di questa via dai nematodi all'uomo dimostra quanto la morte programmata sia antica ed essenziale per la vita pluricellulare.",
    links: ['u5-mitocondri', 'u7-restrizione', 'u5-membrane', 'u6-rtk', 'u5-re-golgi', 'u5-energetica'],
    mistakes: [
      'Dire che l\'apoptosi causa infiammazione: è tipicamente silente; la necrosi causa infiammazione.',
      'Confondere caspasi-8 (estrinseca) e caspasi-9 (intrinseca).',
      'Dire che BCL-2 è pro-apoptotica: è anti-apoptotica.',
      'Pensare che il citocromo c attivi direttamente le caspasi: lo fa tramite Apaf-1/apoptosoma.',
      'Dire che BAD fosforilato da Akt è attivo: è sequestrato e inattivo.',
    ],
    summary: [
      'Necrosi (rigonfiamento, rottura, infiammazione) vs apoptosi (raggrinzimento, corpi apoptotici, ATP, niente infiammazione).',
      'Caspasi: iniziatrici (8, 9) e esecutrici (3, 6, 7); substrati: ICAD/CAD, lamine, PARP; PS esposta.',
      'Estrinseca: FasL/TNF/TRAIL → recettori con DD → FADD → caspasi-8 (DISC); c-FLIP; tBID come ponte.',
      'Intrinseca: BH3-only → BAX/BAK → MOMP → citocromo c + Apaf-1 → apoptosoma → caspasi-9; Smac contro IAP.',
      'BCL-2: anti (BCL-2, BCL-XL, MCL-1), effettrici (BAX, BAK), BH3-only (BIM, BID, BAD, PUMA, NOXA).',
      'Integrazione con Akt, NF-κB, p53, UPR; malattie da troppo poca o troppa apoptosi.',
    ],
    flashcards: fc([
      ['Tre differenze principali tra necrosi e apoptosi?', 'Necrosi: rigonfiamento, rottura della membrana, infiammazione. Apoptosi: raggrinzimento, membrana integra con blebbing, corpi apoptotici fagocitati senza infiammazione.'],
      ['Che cosa sono le caspasi?', 'Proteasi a cisteina che tagliano dopo l\'aspartato; iniziatrici (8, 9) ed esecutrici (3, 6, 7), sintetizzate come zimogeni.'],
      ['Che cos\'è il DISC?', 'Complesso recettore di morte (Fas) + FADD + procaspasi-8 che attiva la caspasi-8.'],
      ['Che cos\'è la MOMP?', 'Permeabilizzazione della membrana mitocondriale esterna da parte di BAX/BAK, con rilascio del citocromo c: punto di non ritorno.'],
      ['Che cos\'è l\'apoptosoma?', 'Complesso eptamerico di Apaf-1 + citocromo c + dATP che recluta e attiva la caspasi-9.'],
      ['Ruolo di tBID?', 'BID tagliato dalla caspasi-8: va ai mitocondri e attiva BAX/BAK, collegando via estrinseca e intrinseca.'],
      ['Tre gruppi della famiglia BCL-2?', 'Anti-apoptotiche (BCL-2, BCL-XL, MCL-1), effettrici (BAX, BAK), BH3-only (BIM, BID, BAD, PUMA, NOXA).'],
      ['Che cosa fanno le IAP e chi le inibisce?', 'Inibiscono le caspasi 3, 7, 9; sono inibite da Smac/DIABLO rilasciata dai mitocondri.'],
      ['Perché il DNA forma un "ladder" in apoptosi?', 'La CAD, liberata dal taglio di ICAD da parte della caspasi-3, taglia il DNA nei linker tra nucleosomi (multipli di ~180 bp).'],
      ['Traslocazione del linfoma follicolare?', 't(14;18): BCL2 sotto l\'enhancer IgH → sovraespressione di BCL-2.'],
    ]),
    quiz: [
      sq('Cellule prive di BAX e BAK:', ['Sono ipersensibili all\'apoptosi intrinseca', 'Sono resistenti all\'apoptosi intrinseca', 'Non hanno mitocondri', 'Muoiono per necrosi spontanea'], 1, 'Senza effettori non c\'è MOMP.', 'ragionamento'),
      sq('Il venetoclax uccide le cellule di leucemia linfatica cronica perché:', ['Attiva Fas', 'Inibisce BCL-2 liberando le proteine pro-apoptotiche', 'Blocca le caspasi', 'Danneggia il DNA'], 1, 'È un BH3-mimetico.', 'meccanismo'),
      mq('Quali sono caratteristiche dell\'apoptosi?', ['Esposizione di fosfatidilserina', 'Frammentazione internucleosomica del DNA', 'Rigonfiamento degli organelli', 'Necessità di ATP'], [0, 1, 3], 'Il rigonfiamento è tipico della necrosi.'),
      sq('La caspasi iniziatrice della via estrinseca è:', ['Caspasi-3', 'Caspasi-8', 'Caspasi-9', 'Caspasi-1'], 1, 'Reclutata da FADD nel DISC.', 'definizione'),
      sq('La sovraespressione di c-FLIP in una cellula tumorale la rende resistente a:', ['Via intrinseca da p53', 'Via estrinseca da FasL/TRAIL', 'Necrosi', 'Autofagia'], 1, 'c-FLIP compete con la procaspasi-8 nel DISC.', 'ragionamento'),
      sq('Akt promuove la sopravvivenza fosforilando:', ['BAX', 'BAD', 'Caspasi-3', 'Citocromo c'], 1, 'BAD fosforilato è sequestrato da 14-3-3.', 'meccanismo'),
      oq('Perché l\'apoptosi non causa infiammazione mentre la necrosi sì?', 'Perché nell\'apoptosi la membrana resta integra, il contenuto cellulare viene impacchettato in corpi apoptotici e la fosfatidilserina esposta induce una fagocitosi rapida da parte dei macrofagi, che producono citochine anti-infiammatorie (TGF-β, IL-10). Nella necrosi la membrana si rompe e rilascia nel tessuto molecole intracellulari (DAMP come HMGB1, ATP, acido urico) che attivano i recettori dell\'immunità innata e richiamano leucociti.', 'Contenuto trattenuto vs rilasciato.'),
    ],
    oral: [
      oral("Descrivi la via intrinseca dell'apoptosi.", "La via intrinseca o mitocondriale è attivata da stress interni come danno al DNA, stress del RE, deprivazione di fattori di crescita o stress ossidativo. Questi segnali attivano proteine BH3-only della famiglia BCL-2, come PUMA e NOXA indotte da p53, BIM o tBID, che neutralizzano le proteine anti-apoptotiche BCL-2, BCL-XL e MCL-1 e attivano le effettrici BAX e BAK. BAX trasloca sui mitocondri e, insieme a BAK, oligomerizza formando pori nella membrana esterna: è la MOMP, il punto di non ritorno. Vengono rilasciati il citocromo c, Smac/DIABLO e AIF. Il citocromo c si lega ad Apaf-1 che, in presenza di dATP, forma l'apoptosoma, una struttura eptamerica che recluta e attiva la caspasi-9 tramite i domini CARD. La caspasi-9 attiva le caspasi esecutrici 3 e 7, che tagliano centinaia di substrati: ICAD, liberando la DNasi CAD che frammenta il DNA, lamine, PARP, proteine del citoscheletro, e causano l'esposizione della fosfatidilserina. Smac neutralizza le IAP che inibirebbero le caspasi. La via è regolata dal rapporto tra membri pro- e anti-apoptotici della famiglia BCL-2 e da segnali di sopravvivenza come Akt che fosforila BAD.", ['Stimoli intrinseci', 'BH3-only e BCL-2', 'BAX/BAK e MOMP', 'Citocromo c, Apaf-1, apoptosoma', 'Caspasi-9 e esecutrici'], ['Smac e IAP', 'AIF', 'Venetoclax'], ['Dire che il citocromo c attiva direttamente la caspasi-3']),
      oral("Descrivi la via estrinseca dell'apoptosi.", "La via estrinseca è attivata da ligandi di morte della famiglia del TNF, come FasL, TNF-α e TRAIL, che legano recettori di morte come Fas, TNFR1 e DR4/DR5, dotati di un dominio di morte citoplasmatico. Il legame di FasL trimerico aggrega Fas, i cui domini di morte reclutano l'adattatore FADD; FADD tramite i domini DED recluta la procaspasi-8, formando il DISC, dove la vicinanza induce la dimerizzazione e l'attivazione della caspasi-8. Nelle cellule di tipo I la caspasi-8 attiva direttamente le caspasi esecutrici 3 e 7; nelle cellule di tipo II il segnale è amplificato attraverso i mitocondri, perché la caspasi-8 taglia BID in tBID che attiva BAX e BAK, collegando la via estrinseca a quella intrinseca. La proteina c-FLIP può bloccare l'attivazione della caspasi-8. TNFR1 normalmente attiva NF-κB e la sopravvivenza, e induce morte solo se questo segnale è inibito. La via estrinseca serve ai linfociti citotossici per eliminare cellule infette o tumorali e all'omeostasi del sistema immunitario; difetti di Fas causano la sindrome linfoproliferativa autoimmune.", ['Ligandi e recettori di morte', 'FADD e DISC', 'Caspasi-8', 'Tipo I vs tipo II e tBID', 'c-FLIP'], ['TNFR1 e NF-κB', 'ALPS', 'Perforina/granzima'], ['Confondere caspasi-8 e -9']),
    ],
  },
]
