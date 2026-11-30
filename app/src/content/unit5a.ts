import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit5a: Topic[] = [
  {
    id: 'u5-membrane',
    unit: 5,
    title: 'Le membrane biologiche: mosaico fluido, glicocalice e asimmetria',
    minutes: 30,
    covers: ['5.mosaico', '5.glicocalice'],
    intro:
      "Ogni cellula e ogni organello è delimitato da membrane: barriere selettive spesse circa **5-8 nm** che separano compartimenti, ospitano recettori, trasportatori ed enzimi, e consentono di creare gradienti di ioni (energia). Capire la loro struttura è il prerequisito per trasporto, traffico vescicolare e segnalazione.",
    sections: [
      {
        id: 'componenti',
        title: 'Componenti delle membrane',
        body:
          "**Lipidi** (~50% della massa nella membrana plasmatica):\n- **Glicerofosfolipidi**: fosfatidilcolina (PC), fosfatidiletanolammina (PE), fosfatidilserina (PS, carica −), fosfatidilinositolo (PI) e suoi derivati fosforilati (fosfoinositidi).\n- **Sfingolipidi**: sfingomielina, glicosfingolipidi (cerebrosidi, gangliosidi).\n- **Colesterolo**: si inserisce tra i fosfolipidi con l'OH verso la superficie; a temperatura fisiologica **riduce la fluidità** (irrigidisce le code) e la permeabilità; a bassa temperatura **impedisce il congelamento** (ostacola l'impaccamento): \"tampone della fluidità\".\n\n**Proteine** (~50%):\n- **Integrali (intrinseche)**: attraversano il doppio strato (transmembrana, spesso con **α-eliche idrofobiche** di ~20 aa, o **barili β** nelle membrane esterne di mitocondri e batteri), estraibili solo con **detergenti**. Possono essere a singolo o multiplo passaggio.\n- **Ancorate ai lipidi**: legate covalentemente a lipidi (prenilazione, miristoilazione, palmitoilazione sul versante citosolico; **ancora GPI** sul versante esterno).\n- **Periferiche (estrinseche)**: legate in modo non covalente alla superficie o ad altre proteine; estraibili con variazioni di pH o forza ionica.\n\n**Carboidrati**: legati a lipidi (**glicolipidi**) e proteine (**glicoproteine**, **proteoglicani**), **sempre sul versante non citosolico**.",
      },
      {
        id: 'mosaico',
        title: 'Il modello a mosaico fluido',
        body:
          "Proposto da **Singer e Nicolson (1972)**: la membrana è un **doppio strato lipidico fluido** in cui le proteine sono immerse o associate come le tessere di un mosaico, libere di muoversi lateralmente.\n\n**Movimenti dei lipidi**:\n- **diffusione laterale** nel piano del foglietto: rapidissima (~1 µm/s);\n- rotazione e flessione delle code;\n- **flip-flop** (passaggio da un foglietto all'altro): **rarissimo spontaneamente** (testa polare attraverso il core idrofobico), catalizzato da enzimi.\n\nProva sperimentale della mobilità delle proteine: **fusione di cellule umane e di topo** (Frye ed Edidin, 1970): le proteine marcate con fluorocromi diversi si mescolano in ~40 minuti a 37 °C. Tecnica **FRAP** (recupero della fluorescenza dopo fotodecolorazione).\n\n**Fluidità**: aumenta con code **corte** e **insature** (doppi legami cis), con la temperatura; il colesterolo la modula.\n\n**Limiti alla libertà**: molte proteine sono **ancorate al citoscheletro** (es. banda 3 dell'eritrocita, tramite anchirina e spettrina), alla matrice, o confinate da **giunzioni strette** (domini apicale e basolaterale). Esistono microdomini, le **zattere lipidiche (lipid rafts)**, ricchi di **colesterolo e sfingolipidi**, più ordinati, che concentrano proteine GPI e di segnalazione.",
      },
      {
        id: 'asimmetria',
        title: 'Asimmetria di membrana',
        body:
          "I due foglietti hanno **composizione diversa**:\n- **foglietto esterno**: ricco di **fosfatidilcolina**, **sfingomielina**, **glicolipidi** (carboidrati sempre verso l'esterno);\n- **foglietto interno (citosolico)**: ricco di **fosfatidiletanolammina**, **fosfatidilserina** e **fosfatidilinositolo** (e fosfoinositidi), quindi più carico negativamente.\n\nL'asimmetria nasce nella sintesi (i lipidi sono sintetizzati sul foglietto citosolico del RE; le **scramblasi** li distribuiscono; nel Golgi si aggiungono glicolipidi sul versante luminale) ed è mantenuta da enzimi ATP-dipendenti:\n- **flippasi** (P4-ATPasi): spostano PS e PE verso il foglietto **interno**;\n- **floppasi** (spesso trasportatori ABC): verso l'esterno;\n- **scramblasi**: rimescolano senza ATP, attivate dal Ca²⁺.\n\n**Significato**: la PS interna serve all'ancoraggio di proteine come la **PKC**; l'**esposizione della PS sul foglietto esterno** durante l'**apoptosi** (inattivazione delle flippasi e attivazione delle scramblasi da parte delle caspasi) è un segnale **\"mangiami\"** per i fagociti, ed è rilevata dall'**annessina V**. Nelle piastrine attivate la PS esterna favorisce la coagulazione.\n\nAnche le proteine sono orientate in modo asimmetrico: un orientamento stabilito al momento dell'inserzione nel RE e conservato nel traffico vescicolare (il lume degli organelli corrisponde all'esterno).",
      },
      {
        id: 'glicocalice',
        title: "L'importanza del glicocalice",
        body:
          "Il **glicocalice** è lo strato di **carboidrati** (oligosaccaridi di glicoproteine e glicolipidi, catene di **proteoglicani**) sulla superficie esterna della cellula.\n\nFunzioni:\n- **protezione** meccanica e chimica (es. epitelio intestinale, endotelio);\n- **riconoscimento cellulare** e adesione (es. **selectine** che legano carboidrati nel rotolamento dei leucociti sull'endotelio);\n- **antigeni** di superficie (gruppi sanguigni **AB0**: oligosaccaridi diversi);\n- **carica negativa** (acido sialico) che riduce le adesioni non specifiche (eritrociti);\n- legame di fattori di crescita (eparan solfato), lubrificazione;\n- recettore per patogeni (il virus dell'influenza lega l'acido sialico).",
      },
    ],
    examples: [
      'Analogia: la membrana è come un mare d\'olio in cui galleggiano iceberg (proteine): possono spostarsi lateralmente ma non capovolgersi.',
      'Nelle anemie emolitiche ereditarie (sferocitosi) difetti di spettrina o anchirina riducono l\'ancoraggio membrana-citoscheletro: gli eritrociti perdono membrana e diventano sferici e fragili.',
    ],
    deepDive:
      'I fosfoinositidi, pur rappresentando <1% dei lipidi, funzionano come **codici di identità** di membrana: PI(4,5)P₂ alla membrana plasmatica, PI4P nel Golgi, PI3P negli endosomi precoci, PI(3,5)P₂ negli endosomi tardivi. Proteine con domini PH, FYVE o PX li riconoscono e vengono così reclutate nel compartimento giusto.',
    links: ['u1-carbo-lipidi', 'u5-trasporto', 'u5-traffico', 'u7-apoptosi', 'u6-giunzioni'],
    mistakes: [
      'Dire che il flip-flop dei lipidi è frequente e spontaneo.',
      'Pensare che i carboidrati di membrana siano anche sul versante citosolico.',
      'Dire che il colesterolo aumenta sempre la fluidità: la riduce a 37 °C e impedisce il congelamento a basse temperature.',
      'Attribuire la PS al foglietto esterno nelle cellule sane.',
    ],
    summary: [
      'Membrana: fosfolipidi, sfingolipidi, colesterolo; proteine integrali, periferiche, ancorate a lipidi; carboidrati esterni.',
      'Mosaico fluido (Singer-Nicolson): diffusione laterale rapida, flip-flop raro; lipid rafts.',
      'Asimmetria: PC, SM, glicolipidi fuori; PE, PS, PI dentro; flippasi, floppasi, scramblasi.',
      'PS esterna = segnale di apoptosi (annessina V).',
      'Glicocalice: protezione, riconoscimento, antigeni, carica negativa.',
    ],
    flashcards: fc([
      ['Chi propose il modello a mosaico fluido?', 'Singer e Nicolson (1972).'],
      ['Quali lipidi prevalgono nel foglietto interno?', 'Fosfatidiletanolammina, fosfatidilserina, fosfatidilinositolo.'],
      ['Ruolo del colesterolo nella membrana?', 'Tampone della fluidità: la riduce a 37 °C e impedisce il congelamento a basse temperature; riduce la permeabilità.'],
      ['Che cosa fanno le flippasi?', 'Trasportano PS e PE dal foglietto esterno a quello interno usando ATP.'],
      ['Che cosa indica la PS sul foglietto esterno?', 'Apoptosi: segnale "eat me" per i fagociti (rilevabile con annessina V).'],
      ['Funzioni del glicocalice?', 'Protezione, riconoscimento e adesione cellulare, antigeni (AB0), carica negativa, legame di ligandi.'],
      ['Esperimento di Frye ed Edidin?', 'Fusione di cellule umane e di topo: le proteine di membrana marcate si mescolano, dimostrando la mobilità laterale.'],
    ]),
    quiz: [
      sq('Una proteina che si estrae dalla membrana solo con detergenti è:', ['Periferica', 'Integrale', 'Citosolica', 'Del glicocalice'], 1, 'Le integrali hanno domini idrofobici immersi nel doppio strato.', 'definizione'),
      sq('L\'annessina V marcata si lega alla superficie di cellule:', ['In mitosi', 'In apoptosi precoce', 'Sane quiescenti', 'Necrotiche solo'], 1, 'Lega la PS esposta sul foglietto esterno.', 'ragionamento'),
      mq('Quali fattori aumentano la fluidità di membrana?', ['Code insature cis', 'Code più corte', 'Aumento della temperatura', 'Aumento della sfingomielina'], [0, 1, 2], 'La sfingomielina, con code sature lunghe, aumenta l\'ordine.'),
      oq('Perché i carboidrati di una glicoproteina della membrana plasmatica sono sempre sul versante esterno?', 'Perché la glicosilazione avviene nel lume del RE e del Golgi; il lume è topologicamente equivalente all\'esterno: quando la vescicola si fonde con la membrana plasmatica, il versante luminale diventa quello extracellulare, conservando l\'orientamento.', 'Ragiona sulla topologia delle endomembrane.'),
    ],
    oral: [
      oral('Descrivi il modello a mosaico fluido e l\'asimmetria di membrana.', "Secondo il modello di Singer e Nicolson la membrana è un doppio strato fluido di lipidi anfipatici in cui le proteine integrali, periferiche e ancorate a lipidi sono distribuite come in un mosaico e possono diffondere lateralmente, come dimostrato dalla fusione di cellule umane e murine o dal FRAP. I lipidi diffondono rapidamente nel piano ma il flip-flop è raro senza enzimi. La fluidità dipende da lunghezza e saturazione delle code, temperatura e colesterolo, che fa da tampone. Le proteine possono essere limitate dal citoscheletro o dalle giunzioni strette, e i lipid raft creano microdomini. La membrana è asimmetrica: il foglietto esterno è ricco di fosfatidilcolina, sfingomielina e glicolipidi, quello interno di fosfatidiletanolammina, fosfatidilserina e fosfoinositidi. L'asimmetria è mantenuta da flippasi e floppasi ATP-dipendenti e può essere persa per opera delle scramblasi; l'esposizione della fosfatidilserina all'esterno segnala l'apoptosi ai fagociti. I carboidrati formano il glicocalice esterno.", ['Doppio strato e proteine', 'Movimenti dei lipidi', 'Fattori della fluidità', 'Asimmetria e enzimi', 'PS e apoptosi'], ['Lipid rafts', 'Glicocalice', 'Ancoraggio al citoscheletro'], ['Dire che il flip-flop è frequente']),
    ],
  },
  {
    id: 'u5-trasporto',
    unit: 5,
    title: 'Trasporto di membrana e potenziali elettrici',
    minutes: 45,
    covers: ['5.trasporto-passivo', '5.canali', '5.trasporto-attivo', '5.potenziale'],
    diagram: 'transport',
    intro:
      "Il doppio strato lipidico è permeabile a gas e piccole molecole idrofobiche, ma praticamente impermeabile a ioni e molecole polari cariche. La cellula controlla ciò che entra ed esce con **proteine di trasporto**, e sfrutta i gradienti ionici così creati per produrre ATP, trasportare nutrienti e generare segnali elettrici.",
    sections: [
      {
        id: 'passivo',
        title: 'Diffusione, osmosi e trasporto passivo',
        body:
          "**Diffusione semplice**: movimento netto di una sostanza **secondo gradiente** di concentrazione, direttamente attraverso il doppio strato. Permeabilità decrescente: gas (O₂, CO₂, N₂) e molecole idrofobiche (steroidi) > piccole polari non cariche (acqua, urea, etanolo) > grandi polari (glucosio) > **ioni** (praticamente impermeabili).\n\n**Osmosi**: diffusione dell'**acqua** attraverso una membrana semipermeabile dalla soluzione **meno concentrata** di soluti (ipotonica) a quella **più concentrata** (ipertonica). Una cellula animale in soluzione **ipotonica** si gonfia e può scoppiare (lisi; emolisi negli eritrociti); in **ipertonica** si raggrinzisce (crenazione); in **isotonica** (es. NaCl 0,9%) resta stabile. L'acqua passa in parte attraverso i lipidi, ma soprattutto attraverso le **acquaporine** (es. AQP2 nel dotto collettore, regolata dall'ADH).\n\n**Trasporto passivo (diffusione facilitata)**: secondo gradiente (elettro)chimico, **senza energia**, ma mediato da **proteine** di trasporto; è **specifico** e **saturabile** (cinetica tipo Michaelis-Menten, a differenza della diffusione semplice, lineare).",
      },
      {
        id: 'canali',
        title: 'Proteine canale e trasportatori',
        body:
          "**Proteine canale**: formano **pori acquosi** idrofilici attraverso cui passano ioni o acqua **secondo gradiente**, molto velocemente (fino a 10⁸ ioni/s). Sono **selettivi** (filtro di selettività: il canale del K⁺ fa passare K⁺ ma non il più piccolo Na⁺ perché ricostruisce esattamente il guscio di idratazione del K⁺) e **regolati** (gating):\n- **voltaggio-dipendenti** (canali Na⁺, K⁺, Ca²⁺ dei neuroni);\n- **ligando-dipendenti** (recettore nicotinico dell'acetilcolina, GABA-A);\n- **meccanosensibili** (cellule ciliate dell'orecchio, Piezo);\n- regolati da secondi messaggeri (canali CNG della visione).\nAlcuni canali non sono gated (canali di **perdita del K⁺**, *leak*).\n\n**Trasportatori (carrier, permeasi)**: legano specificamente il soluto e subiscono **cambi conformazionali** che lo espongono alternativamente ai due lati (*alternating access*). Più lenti (10²-10⁴ molecole/s), saturabili. Possono svolgere trasporto passivo o attivo.\n- **Uniporto**: un solo soluto (es. **GLUT** per il glucosio, passivo; GLUT4 traslocato in membrana dall'insulina).\n- **Simporto**: due soluti nella **stessa direzione** (es. **SGLT1**: Na⁺ + glucosio nell'intestino).\n- **Antiporto**: due soluti in **direzioni opposte** (es. **scambiatore Na⁺/Ca²⁺**, Na⁺/H⁺, Cl⁻/HCO₃⁻ banda 3).",
      },
      {
        id: 'attivo',
        title: 'Trasporto attivo: pompe ATPasi e trasportatori ABC',
        body:
          "**Trasporto attivo**: muove un soluto **contro gradiente**, quindi richiede energia.\n\n**Attivo primario** (energia dall'ATP):\n- **ATPasi di tipo P** (si **autofosforilano** su un aspartato durante il ciclo):\n  - **pompa Na⁺/K⁺-ATPasi**: per ogni ATP **espelle 3 Na⁺ e importa 2 K⁺**; è **elettrogenica** (sposta una carica netta positiva verso l'esterno); consuma ~25-30% dell'ATP a riposo (fino al 70% nei neuroni). Mantiene il Na⁺ basso e il K⁺ alto nel citosol, regola il volume cellulare e fornisce il gradiente per i trasporti secondari. Inibita dalla **ouabaina** e dalla **digossina** (usata nello scompenso cardiaco).\n  - **Ca²⁺-ATPasi**: **PMCA** (membrana plasmatica) e **SERCA** (RE/reticolo sarcoplasmatico) mantengono il Ca²⁺ citosolico ~100 nM (contro ~1-2 mM all'esterno).\n  - **H⁺/K⁺-ATPasi** gastrica (bersaglio degli inibitori di pompa protonica, omeprazolo).\n- **ATPasi di tipo V**: pompano **H⁺** nel lume di **lisosomi**, endosomi, vescicole (acidificazione).\n- **ATPasi di tipo F**: l'**ATP sintasi** mitocondriale, che normalmente funziona \"al contrario\" sintetizzando ATP sfruttando il gradiente di H⁺.\n- **Trasportatori ABC** (*ATP-Binding Cassette*): due domini transmembrana e due domini di legame per l'ATP (NBD). Trasportano un'ampia gamma di substrati (farmaci, lipidi, peptidi). Esempi: **MDR1/glicoproteina P**, che espelle i chemioterapici causando **resistenza multipla ai farmaci** nei tumori; **ABCA1** (efflusso di colesterolo verso HDL; difetto = malattia di Tangier); **CFTR** (ABCC7), che è un'eccezione: funziona come **canale del Cl⁻** regolato da PKA e ATP (mutato nella **fibrosi cistica**); TAP (trasporto di peptidi nel RE per l'MHC I).\n\n**Attivo secondario**: usa l'energia di un **gradiente ionico** creato da una pompa (di solito il gradiente del Na⁺). Es. **SGLT** (simporto Na⁺-glucosio) nell'epitelio intestinale e renale: il Na⁺ che entra secondo gradiente \"trascina\" il glucosio contro gradiente; il glucosio esce poi dal lato basolaterale tramite GLUT2 (passivo). La soluzione reidratante orale sfrutta questo meccanismo.",
        table: {
          caption: 'Tipi di trasporto',
          head: ['Tipo', 'Energia', 'Gradiente', 'Esempio'],
          rows: [
            ['Diffusione semplice', 'No', 'A favore', 'O₂, CO₂'],
            ['Canale', 'No', 'A favore', 'Canali K⁺, acquaporine'],
            ['Diffusione facilitata (carrier)', 'No', 'A favore', 'GLUT1'],
            ['Attivo primario', 'ATP', 'Contro', 'Na⁺/K⁺-ATPasi, ABC'],
            ['Attivo secondario', 'Gradiente ionico', 'Contro (per il soluto trasportato)', 'SGLT1, Na⁺/Ca²⁺'],
          ],
        },
      },
      {
        id: 'potenziale',
        title: "Potenziale di membrana e potenziale d'azione",
        body:
          "Il **potenziale di membrana a riposo** (≈ **−70 mV** nei neuroni, −90 mV nel muscolo; interno negativo) nasce da:\n1. **gradienti ionici** creati dalla Na⁺/K⁺-ATPasi (K⁺ alto dentro, Na⁺ alto fuori);\n2. **permeabilità selettiva** a riposo, molto maggiore per il **K⁺** (canali di perdita): il K⁺ tende a uscire secondo gradiente, lasciando dentro anioni non diffusibili (proteine, fosfati) → l'interno diventa negativo finché la forza elettrica bilancia quella chimica.\nIl potenziale di equilibrio di ciascuno ione è dato dall'**equazione di Nernst** (E_K ≈ −90 mV, E_Na ≈ +60 mV); il potenziale reale, che considera più ioni, dall'equazione di Goldman. La pompa contribuisce direttamente solo per pochi mV (elettrogenicità).\n\n**Potenziale d'azione** (neuroni, cellule muscolari):\n1. Uno stimolo **depolarizza** la membrana fino alla **soglia** (~−55 mV).\n2. Si aprono i **canali Na⁺ voltaggio-dipendenti** → ingresso rapido di Na⁺ → **depolarizzazione** fino a ~+30/+40 mV (feedback positivo; legge del **tutto o nulla**).\n3. I canali Na⁺ si **inattivano** (ingresso del \"tappo\" di inattivazione) e si aprono, più lentamente, i **canali K⁺ voltaggio-dipendenti** → uscita di K⁺ → **ripolarizzazione**.\n4. **Iperpolarizzazione postuma** (i canali K⁺ si chiudono lentamente), poi ritorno al riposo.\nDurante il **periodo refrattario** (assoluto: canali Na⁺ inattivati) non si può generare un nuovo potenziale: ciò rende **unidirezionale** la propagazione lungo l'assone. La **mielina** (oligodendrociti/cellule di Schwann) permette la **conduzione saltatoria** tra i **nodi di Ranvier**, molto più veloce.\n\nAl terminale sinaptico la depolarizzazione apre canali **Ca²⁺ voltaggio-dipendenti**: il Ca²⁺ innesca l'esocitosi regolata dei neurotrasmettitori (SNARE e sinaptotagmina).\n\nNota: la quantità di ioni che attraversa la membrana in un potenziale d'azione è minima; le concentrazioni globali cambiano pochissimo, e la pompa ristabilisce i gradienti nel lungo periodo.",
        keyPoint: 'Riposo: K⁺ leak + pompa Na⁺/K⁺ → −70 mV. Azione: Na⁺ entra (depolarizzazione), K⁺ esce (ripolarizzazione), refrattarietà.',
      },
    ],
    steps: {
      title: "Fasi del potenziale d'azione",
      items: ['Stimolo depolarizzante fino alla soglia (~−55 mV)', 'Apertura dei canali Na⁺ voltaggio-dipendenti: ingresso di Na⁺', 'Picco a ~+30 mV; inattivazione dei canali Na⁺', 'Apertura dei canali K⁺ voltaggio-dipendenti: uscita di K⁺', 'Ripolarizzazione e iperpolarizzazione postuma', 'Ritorno al potenziale di riposo; la pompa mantiene i gradienti'],
    },
    examples: [
      "Analogia: la pompa Na⁺/K⁺ è come chi pompa l'acqua in un serbatoio sul tetto (consumando energia); i trasporti secondari sono i rubinetti che usano la caduta dell'acqua per azionare turbine (spostare altri soluti).",
      'La tetrodotossina (pesce palla) blocca i canali Na⁺ voltaggio-dipendenti: paralisi. Gli anestetici locali (lidocaina) agiscono in modo simile.',
      'Nel colera, la tossina attiva il CFTR tramite cAMP: massiccia secrezione di Cl⁻ e acqua nell\'intestino.',
    ],
    deepDive:
      "Nella **fibrosi cistica** il difetto del canale CFTR riduce la secrezione di Cl⁻ e acqua e aumenta l'assorbimento di Na⁺ negli epiteli delle vie aeree: il muco diventa denso, la clearance mucociliare si blocca e si instaurano infezioni croniche (Pseudomonas). I **modulatori** del CFTR (correttori come elexacaftor/tezacaftor che migliorano il ripiegamento, e potenziatori come ivacaftor che aumentano l'apertura del canale) sono un esempio di terapia mirata al meccanismo molecolare.",
    links: ['u5-membrane', 'u5-energetica', 'u5-re-golgi', 'u6-segnalazione', 'u5-traffico'],
    mistakes: [
      'Dire che la pompa Na⁺/K⁺ porta 3 K⁺ dentro e 2 Na⁺ fuori: è il contrario (3 Na⁺ fuori, 2 K⁺ dentro).',
      'Pensare che il potenziale di riposo derivi principalmente dall\'elettrogenicità della pompa: deriva soprattutto dalla permeabilità al K⁺.',
      'Confondere osmosi (acqua) e diffusione (soluti).',
      'Dire che i trasporti secondari usano direttamente ATP.',
      'Considerare CFTR una pompa: è un canale del Cl⁻ della famiglia ABC.',
    ],
    summary: [
      'Diffusione semplice (gas, idrofobi), osmosi (acqua, acquaporine), diffusione facilitata (saturabile).',
      'Canali (rapidi, gated: voltaggio, ligando, meccanici) vs trasportatori (uniporto, simporto, antiporto).',
      'Attivo primario: ATPasi P (Na⁺/K⁺, Ca²⁺), V (H⁺), F (ATP sintasi), ABC (MDR1, CFTR).',
      'Attivo secondario: sfrutta il gradiente di Na⁺ (SGLT).',
      'Riposo −70 mV (K⁺ leak); potenziale d\'azione: Na⁺ in, K⁺ out, refrattarietà, conduzione saltatoria.',
    ],
    flashcards: fc([
      ['Stechiometria della pompa Na⁺/K⁺?', '3 Na⁺ fuori, 2 K⁺ dentro per ogni ATP; elettrogenica.'],
      ['Differenza tra canale e trasportatore?', 'Canale: poro, flusso rapido secondo gradiente. Trasportatore: lega il soluto e cambia conformazione, più lento, saturabile, può essere attivo.'],
      ['Che cos\'è un trasporto attivo secondario?', 'Trasporto contro gradiente alimentato dal gradiente di un altro ione (di solito Na⁺) creato da una pompa.'],
      ['Esempi di trasportatori ABC?', 'MDR1 (glicoproteina P), ABCA1, CFTR (canale Cl⁻), TAP.'],
      ['Perché il potenziale di riposo è negativo?', 'Perché la membrana a riposo è permeabile soprattutto al K⁺, che esce secondo gradiente lasciando cariche negative all\'interno.'],
      ['Che cosa causa la ripolarizzazione?', 'Inattivazione dei canali Na⁺ e apertura dei canali K⁺ voltaggio-dipendenti (uscita di K⁺).'],
      ['Che cosa succede a un eritrocita in soluzione ipotonica?', 'L\'acqua entra per osmosi, la cellula si gonfia e può andare incontro a lisi.'],
      ['Ruolo delle ATPasi di tipo V?', 'Pompano H⁺ nel lume di lisosomi, endosomi e vescicole, acidificandoli.'],
    ]),
    quiz: [
      sq('Un farmaco che inibisce la Na⁺/K⁺-ATPasi (ouabaina) ridurrà anche:', ['La diffusione dell\'O₂', 'L\'assorbimento del glucosio tramite SGLT', 'L\'attività delle acquaporine', 'La sintesi di ATP mitocondriale'], 1, 'Senza gradiente del Na⁺ il simporto Na⁺-glucosio si arresta.', 'ragionamento'),
      sq('Il trasporto del glucosio tramite GLUT1 è:', ['Attivo primario', 'Attivo secondario', 'Diffusione facilitata', 'Diffusione semplice'], 2, 'Uniporto passivo mediato da proteina.', 'definizione'),
      mq('Caratteristiche dei canali ionici:', ['Possono essere voltaggio-dipendenti', 'Trasportano contro gradiente', 'Sono selettivi', 'Sono molto più rapidi dei trasportatori'], [0, 2, 3], 'I canali mediano solo flussi secondo gradiente.'),
      sq('Durante la fase ascendente del potenziale d\'azione:', ['Esce K⁺', 'Entra Na⁺', 'Entra Cl⁻', 'Esce Ca²⁺'], 1, 'Apertura dei canali Na⁺ voltaggio-dipendenti.', 'meccanismo'),
      sq('La resistenza multipla ai farmaci di molti tumori è spesso dovuta a:', ['Acquaporine', 'Glicoproteina P (MDR1)', 'Canali K⁺ di perdita', 'Pompa Na⁺/K⁺'], 1, 'MDR1 è un trasportatore ABC che espelle i chemioterapici.', 'definizione'),
      oq('Perché il periodo refrattario rende unidirezionale la propagazione del potenziale d\'azione?', 'Perché i canali Na⁺ della zona appena depolarizzata sono inattivati e non possono riaprirsi subito: la corrente locale può depolarizzare solo la zona a valle, che è a riposo, e non quella a monte. Il potenziale quindi procede in un solo verso lungo l\'assone.', 'Inattivazione dei canali Na⁺.'),
    ],
    oral: [
      oral('Descrivi la pompa Na⁺/K⁺ e il suo ruolo.', "La Na⁺/K⁺-ATPasi è un'ATPasi di tipo P della membrana plasmatica che, idrolizzando una molecola di ATP e autofosforilandosi su un aspartato, espelle 3 ioni Na⁺ e importa 2 ioni K⁺, entrambi contro gradiente. È quindi un trasporto attivo primario ed è elettrogenica. Mantiene basso il Na⁺ e alto il K⁺ intracellulari, contribuendo al potenziale di membrana (che dipende soprattutto dalla permeabilità al K⁺ dei canali di perdita), regola il volume cellulare impedendo il rigonfiamento osmotico e fornisce il gradiente di Na⁺ usato dai trasporti attivi secondari come SGLT e lo scambiatore Na⁺/Ca²⁺. Consuma una grande frazione dell'ATP cellulare, soprattutto nei neuroni. È inibita dai glicosidi cardiaci come ouabaina e digossina, che, riducendo l'estrusione di Ca²⁺ tramite lo scambiatore, aumentano la contrattilità cardiaca.", ['Stechiometria 3:2', 'ATPasi di tipo P', 'Elettrogenicità', 'Funzioni', 'Trasporto secondario'], ['Digossina', 'Consumo energetico'], ['Invertire la stechiometria']),
      oral("Spiega il potenziale d'azione.", "Il potenziale d'azione è una rapida inversione del potenziale di membrana nei neuroni e nelle cellule muscolari. A riposo la membrana è a circa −70 mV per la permeabilità al K⁺ e i gradienti mantenuti dalla pompa. Uno stimolo che porta la membrana alla soglia, circa −55 mV, apre i canali Na⁺ voltaggio-dipendenti: il Na⁺ entra, la depolarizzazione apre altri canali in un feedback positivo e il potenziale raggiunge circa +30 mV, secondo la legge del tutto o nulla. I canali Na⁺ poi si inattivano e si aprono i canali K⁺ voltaggio-dipendenti: il K⁺ esce e la membrana si ripolarizza, con una breve iperpolarizzazione. Il periodo refrattario dovuto all'inattivazione dei canali Na⁺ rende la propagazione unidirezionale; la mielina consente la conduzione saltatoria tra i nodi di Ranvier. Al terminale, i canali Ca²⁺ voltaggio-dipendenti innescano l'esocitosi del neurotrasmettitore.", ['Potenziale di riposo', 'Soglia', 'Canali Na⁺ e K⁺ voltaggio-dipendenti', 'Refrattarietà', 'Conduzione saltatoria'], ['Nernst', 'Ca²⁺ e sinapsi'], ['Dire che la pompa genera il potenziale d\'azione']),
    ],
  },
  {
    id: 'u5-smistamento',
    unit: 5,
    title: 'Lo smistamento delle proteine: compartimenti e segnali',
    minutes: 25,
    covers: ['5.smistamento', '5.segnali'],
    intro:
      "Una cellula di mammifero sintetizza ~10.000 proteine diverse, quasi tutte su ribosomi citosolici, ma ognuna deve raggiungere un indirizzo preciso: nucleo, mitocondrio, RE, membrana plasmatica, esterno. Il sistema si basa su **etichette di indirizzamento** scritte nella sequenza stessa della proteina e su **recettori** che le leggono.",
    sections: [
      {
        id: 'compartimenti',
        title: 'Compartimenti e relazioni topologiche',
        body:
          "I compartimenti si possono raggruppare in **famiglie topologiche**:\n1. **Nucleo e citosol**: comunicano attraverso i **pori nucleari** (sono topologicamente continui).\n2. **Organelli della via secretoria ed endocitica** (RE, Golgi, endosomi, lisosomi, vescicole, membrana plasmatica): comunicano tramite **vescicole**; il loro lume equivale all'esterno.\n3. **Mitocondri** (e plastidi nelle piante).\n4. **Perossisomi**.\n\nTre meccanismi di trasporto delle proteine:\n- **Trasporto attraverso i pori (gated)**: tra citosol e nucleo; le proteine passano **ripiegate**.\n- **Trasporto transmembrana**: traslocatori proteici spostano la proteina, generalmente **non ripiegata**, attraverso una membrana: dal citosol al **RE** (traslocone Sec61), ai **mitocondri** (TOM/TIM); ai **perossisomi** passano invece proteine ripiegate.\n- **Trasporto vescicolare**: tra compartimenti della via secretoria/endocitica, che restano chiusi; le proteine viaggiano nel lume o nella membrana di vescicole.\n\nLe proteine **senza segnale** restano nel **citosol** (destinazione di default).",
      },
      {
        id: 'segnali',
        title: 'I segnali di indirizzamento',
        body:
          "I segnali sono in genere **brevi sequenze di amminoacidi** (sequenze segnale) oppure **regioni di superficie (signal patches)** formate dal ripiegamento, o modificazioni (mannosio-6-fosfato).",
        table: {
          caption: 'Principali segnali di indirizzamento',
          head: ['Destinazione', 'Segnale', 'Caratteristiche'],
          rows: [
            ['Reticolo endoplasmatico', 'Peptide segnale N-terminale', '~15-30 aa, core idrofobico di 6-12 aa; letto da SRP; tagliato dalla peptidasi del segnale'],
            ['Ritenzione nel lume del RE', 'KDEL (C-terminale)', 'Recuperato dal Golgi dal recettore KDEL (COPI)'],
            ['Membrana del RE (recupero)', 'KKXX (C-terminale citosolico)', 'Legato da COPI'],
            ['Mitocondri (matrice)', 'Presequenza N-terminale', 'α-elica anfipatica con residui + ; tagliata dalla MPP'],
            ['Nucleo', 'NLS', 'Tratti di Lys/Arg, es. PKKKRKV (SV40); non tagliato'],
            ['Uscita dal nucleo', 'NES', 'Ricco in leucine'],
            ['Perossisomi', 'PTS1 (SKL C-terminale) / PTS2 (N-terminale)', 'Recettori Pex5 / Pex7'],
            ['Lisosomi', 'Mannosio-6-fosfato (signal patch + modifica)', 'Aggiunto nel cis-Golgi'],
          ],
        },
        keyPoint: 'Senza segnale → citosol. Peptide segnale idrofobico → RE. Presequenza anfipatica + → mitocondrio. NLS basica → nucleo. SKL → perossisoma. KDEL → resta nel RE.',
      },
    ],
    examples: [
      'Analogia: ogni proteina nasce con un "codice di avviamento postale" nella sequenza; i recettori sono i postini che leggono il CAP e consegnano al giusto indirizzo.',
      'Esperimento classico: aggiungendo un peptide segnale per il RE a una proteina citosolica, questa viene importata nel RE e secreta. Togliendolo a una proteina secreta, questa resta nel citosol.',
    ],
    deepDive:
      "Alcune proteine hanno **più segnali** e il loro destino dipende da quale prevale o da come vengono mascherati: ad esempio i fattori di trascrizione regolati (NF-κB, recettori steroidei, SREBP) hanno l'NLS mascherata fino all'arrivo di un segnale. Altre fanno la spola continuamente tra nucleo e citoplasma (NLS + NES) e la loro localizzazione dipende dall'equilibrio tra import ed export.",
    links: ['u5-nucleo', 'u5-mitocondri', 'u5-perossisomi', 'u5-re-golgi', 'u5-endocitosi', 'u1-eucarioti'],
    mistakes: [
      'Pensare che le proteine mitocondriali siano tutte sintetizzate nel mitocondrio.',
      'Dire che la NLS viene tagliata dopo l\'import: rimane (serve a ogni nuovo ciclo dopo la mitosi).',
      'Confondere la presequenza mitocondriale (anfipatica, carica +) con il peptide segnale del RE (idrofobico).',
      'Dire che le proteine passano ripiegate nel RE: passano non ripiegate attraverso il traslocone.',
    ],
    summary: [
      'Famiglie topologiche: nucleo/citosol; via secretoria/endocitica; mitocondri; perossisomi.',
      'Tre modalità: gated (pori nucleari), transmembrana (RE, mitocondri, perossisomi), vescicolare.',
      'Segnali: peptide segnale (RE), KDEL (ritenzione), presequenza (mitocondri), NLS/NES, PTS1/PTS2, M6P.',
    ],
    flashcards: fc([
      ['Qual è la destinazione di default di una proteina senza segnali?', 'Il citosol.'],
      ['Caratteristiche del peptide segnale per il RE?', 'N-terminale, 15-30 aa con core idrofobico, riconosciuto da SRP, rimosso dalla peptidasi del segnale.'],
      ['Segnale di ritenzione nel lume del RE?', 'KDEL al C-terminale.'],
      ['Segnale per la matrice mitocondriale?', 'Presequenza N-terminale ad α-elica anfipatica con cariche positive.'],
      ['Segnale perossisomiale più comune?', 'PTS1: Ser-Lys-Leu (SKL) al C-terminale, letto da Pex5.'],
      ['Tre modalità di trasporto tra compartimenti?', 'Attraverso pori (gated), transmembrana (traslocatori), vescicolare.'],
    ]),
    quiz: [
      sq('Una proteina con peptide segnale N-terminale per il RE e KDEL al C-terminale si troverà:', ['Nel citosol', 'Secreta', 'Nel lume del RE', 'Nel nucleo'], 2, 'Entra nel RE grazie al peptide segnale e vi è trattenuta da KDEL.', 'ragionamento'),
      sq('Le proteine passano attraverso i pori nucleari:', ['Non ripiegate', 'Ripiegate', 'Solo se ubiquitinate', 'Dentro vescicole'], 1, 'Il trasporto gated permette il passaggio di proteine ripiegate e complessi.', 'confronto'),
      mq('Quali segnali vengono tipicamente rimossi dopo il trasporto?', ['Peptide segnale del RE', 'Presequenza mitocondriale', 'NLS', 'KDEL'], [0, 1], 'NLS e KDEL restano (servono ripetutamente).'),
      oq('Perché la NLS non viene rimossa, a differenza del peptide segnale del RE?', 'Perché a ogni mitosi l\'involucro nucleare si disassembla e le proteine nucleari si mescolano al citosol: devono essere reimportate dopo ogni divisione, e molte fanno la spola tra nucleo e citoplasma. Le proteine del RE invece, una volta traslocate, non tornano nel citosol: il segnale non serve più.', 'Pensa alla mitosi aperta.'),
    ],
    oral: [
      oral('Come vengono indirizzate le proteine ai diversi compartimenti?', "Quasi tutte le proteine vengono sintetizzate su ribosomi citosolici e il loro destino dipende da segnali di indirizzamento letti da recettori specifici. Senza segnali restano nel citosol. Un peptide segnale N-terminale idrofobico porta la proteina al RE in modo co-traduzionale tramite SRP e il traslocone, e viene tagliato; da lì le proteine seguono la via secretoria, a meno di segnali di ritenzione come KDEL. Una presequenza anfipatica con cariche positive porta ai mitocondri tramite TOM e TIM; una NLS basica al nucleo tramite importine; PTS1 o PTS2 ai perossisomi tramite Pex5 o Pex7; il mannosio-6-fosfato ai lisosomi. Esistono tre modalità di trasporto: attraverso i pori nucleari per proteine ripiegate, transmembrana con traslocatori per RE e mitocondri, e vescicolare tra i compartimenti della via secretoria ed endocitica, che sono topologicamente equivalenti all'esterno.", ['Default citosol', 'Principali segnali e recettori', 'Tre modalità di trasporto', 'Topologia'], ['Signal patch', 'Mascheramento dei segnali'], ['Confondere segnali RE e mitocondriali']),
    ],
  },
  {
    id: 'u5-nucleo',
    unit: 5,
    title: 'Il nucleo e il trasporto nucleo-citoplasmatico',
    minutes: 40,
    covers: ['5.involucro', '5.pori', '5.trasporto-nucl', '5.reg-import', '5.rna-export'],
    diagram: 'nuclear',
    intro:
      "Il nucleo custodisce il genoma ed è il luogo di replicazione, trascrizione e maturazione degli RNA. Il suo involucro non è un muro ma una frontiera con migliaia di \"dogane\" – i pori nucleari – attraverso cui passano ogni minuto milioni di molecole, con un traffico regolato dalla piccola GTPasi **Ran**.",
    sections: [
      {
        id: 'involucro',
        title: "L'involucro nucleare",
        body:
          "Formato da **due membrane concentriche**:\n- **membrana nucleare esterna**: in continuità con il **RE ruvido**, porta ribosomi;\n- **membrana nucleare interna**: contiene proteine specifiche (es. **LBR**, emerina, proteine SUN) che legano la **lamina nucleare** e la cromatina;\n- **spazio perinucleare**: continuo con il lume del RE.\n\nLe due membrane si fondono in corrispondenza dei **pori nucleari**. La **lamina nucleare**, rete di **lamine** (filamenti intermedi di tipo V: A/C, B1, B2) sotto la membrana interna, dà sostegno meccanico, ancora l'eterocromatina e i pori, e si disassembla in mitosi per fosforilazione da parte di Cdk1. Le mutazioni del gene LMNA causano **laminopatie** (es. **progeria di Hutchinson-Gilford**, alcune distrofie muscolari e cardiomiopatie).\n\nIl complesso **LINC** (proteine SUN nella membrana interna + nesprine KASH nella esterna) collega lamina e citoscheletro.",
      },
      {
        id: 'nucleolo',
        title: 'Il nucleolo e gli altri condensati nucleari',
        body:
          "Il **nucleolo** non ha membrana: è un **condensato** che si forma attorno ai geni dell'rRNA (regioni **NOR** dei cromosomi acrocentrici) ed è la \"fabbrica dei ribosomi\". Tre regioni: **centro fibrillare (FC)** con rDNA non trascritto, **componente fibrillare densa (DFC)** dove avviene la trascrizione da Pol I e la maturazione precoce (snoRNA, fibrillarina), **componente granulare (GC)** dove si assemblano le subunità ribosomiali. Scompare in mitosi e si riforma in telofase.\n\nAltri **condensati nucleari** (organelli senza membrana formati per **separazione di fase liquido-liquido**, grazie a proteine con regioni intrinsecamente disordinate e RNA): **corpi di Cajal** (maturazione di snRNP), **speckles** nucleari (deposito di fattori di splicing), **corpi PML** (risposta allo stress, SUMO), paraspeckles.",
      },
      {
        id: 'pori',
        title: 'Pori nucleari e nucleoporine',
        body:
          "Il **complesso del poro nucleare (NPC)** è una struttura enorme (~110-125 MDa nei vertebrati) con **simmetria ottagonale**, formata da **~30 nucleoporine (Nup)** diverse in copie multiple (~1000 proteine in totale). Struttura: anello citoplasmatico con **filamenti citoplasmatici**, anello centrale (canale), anello nucleare con un **canestro (basket) nucleare**.\n\nIl canale centrale è riempito da **FG-nucleoporine**: proteine con regioni disordinate ricche di ripetizioni **fenilalanina-glicina (FG)** che formano una **barriera a maglie idrofobiche** (gel). \n- **Molecole piccole** (< ~40-60 kDa) diffondono passivamente.\n- **Macromolecole** passano solo se legate a **recettori di trasporto** (carioferine: importine ed esportine) che interagiscono transitoriamente con le ripetizioni FG e \"si sciolgono\" nella barriera.\n\nUna cellula può avere 3000-5000 pori; ciascuno trasporta ~1000 molecole al secondo.",
      },
      {
        id: 'ran',
        title: 'Trasporto nucleare: importine, esportine e Ran',
        body:
          "**Ran** è una piccola GTPasi della famiglia Ras. La **direzionalità** del trasporto dipende da un **gradiente di Ran-GTP/Ran-GDP**:\n- **RanGEF** (**RCC1**), legato alla **cromatina**, nel **nucleo**: carica GTP → **Ran-GTP alto nel nucleo**.\n- **RanGAP**, nel **citosol** (legato ai filamenti citoplasmatici del poro, con RanBP1/2): stimola l'idrolisi → **Ran-GDP nel citosol**.\n\n**Importazione**:\n1. L'**importina α** riconosce la **NLS** del carico (es. NLS classica basica); l'**importina β** lega l'importina α (o direttamente alcuni carichi).\n2. Il complesso attraversa il poro interagendo con le FG-Nup.\n3. Nel nucleo **Ran-GTP lega l'importina β**, che cambia conformazione e **rilascia il carico**.\n4. Importina β-Ran-GTP torna nel citosol; lì RanGAP idrolizza il GTP e l'importina è libera per un nuovo ciclo (l'importina α viene riesportata dall'esportina CAS con Ran-GTP).\n\n**Esportazione**:\n1. Nel nucleo l'**esportina** (es. **CRM1/esportina 1**, che riconosce le **NES** ricche in leucina) lega il carico **insieme a Ran-GTP** (complesso ternario).\n2. Attraversa il poro.\n3. Nel citosol RanGAP fa idrolizzare il GTP → il complesso si dissocia e il carico è rilasciato.\n\nIl Ran-GDP torna nel nucleo grazie a **NTF2**, dove RCC1 lo ricarica con GTP. Il consumo energetico è l'idrolisi del GTP di Ran.",
        keyPoint: 'Ran-GTP nel nucleo (RCC1/RanGEF sulla cromatina), Ran-GDP nel citosol (RanGAP). Ran-GTP fa rilasciare il carico all\'importina e fa legare il carico all\'esportina.',
      },
      {
        id: 'regolazione',
        title: "Regolazione dell'importazione nucleare",
        body:
          "Molti fattori di trascrizione sono controllati **regolando il loro accesso al nucleo**:\n\n- **Recettori degli ormoni steroidei** (es. GR): nel citoplasma la NLS è mascherata dal legame con **Hsp90**; il legame dell'ormone causa il distacco di Hsp90 e l'esposizione della NLS → importazione.\n- **NF-κB**: dimero (p50/p65) trattenuto nel citoplasma dall'inibitore **IκB** che ne **maschera la NLS**. Segnali infiammatori (TNF-α, IL-1, LPS via TLR) attivano la chinasi **IKK**, che **fosforila IκB** → IκB viene **ubiquitinato** (E3 SCF-βTrCP) e **degradato dal proteasoma** → NLS esposta → NF-κB entra nel nucleo e attiva geni dell'infiammazione, della sopravvivenza e della risposta immunitaria.\n- **SREBP1/2** (*Sterol Regulatory Element-Binding Protein*): sintetizzata come proteina **transmembrana del RE**, associata a **SCAP** (sensore di colesterolo). Quando il **colesterolo è basso**, SCAP accompagna SREBP in vescicole **COPII** al **Golgi**, dove le proteasi **S1P e S2P** la tagliano (proteolisi intramembrana regolata) liberando il dominio N-terminale citosolico (bHLH), che entra nel nucleo e attiva i geni della sintesi del colesterolo e del **recettore delle LDL**. Con colesterolo alto, SCAP lega **Insig** e SREBP rimane nel RE. È il bersaglio indiretto delle **statine** (che abbassando il colesterolo intracellulare attivano SREBP e aumentano i recettori LDL).\n\nAltri meccanismi: fosforilazione vicino alla NLS (NFAT, defosforilato dalla calcineurina → import; bersaglio della ciclosporina), legame a proteine ancorate.",
      },
      {
        id: 'rna',
        title: 'Trasporto degli RNA dal nucleo al citosol',
        body:
          "- **mRNA**: esportati come particelle mRNP **mature** (cap, splicing completato, coda poli(A)) grazie al complesso **TREX** e al recettore **NXF1-NXT1** (TAP-p15), **indipendente da Ran**. L'energia e la direzionalità vengono dall'elicasi **Dbp5** (DDX19) sul lato citoplasmatico, che rimodella l'mRNP rilasciando le proteine nucleari. Gli mRNA non maturi (con introni) sono trattenuti e degradati (controllo di qualità).\n- **tRNA**: esportina-t (**Ran-dipendente**).\n- **Subunità ribosomiali**: CRM1 con adattatori (Ran-dipendente).\n- **pre-miRNA**: **esportina-5** (Ran-dipendente).\n- **snRNA**: esportati da CRM1 (con il cap), maturati nel citoplasma e **reimportati** come snRNP.",
      },
    ],
    steps: {
      title: 'Ciclo di importazione',
      items: ['Importina α lega la NLS del carico', 'Importina β lega importina α', 'Il complesso attraversa il poro (FG-Nup)', 'Ran-GTP lega importina β nel nucleo', 'Il carico viene rilasciato', 'Importina β-Ran-GTP torna nel citosol', 'RanGAP idrolizza il GTP: importina libera', 'NTF2 riporta Ran-GDP nel nucleo; RCC1 ricarica GTP'],
    },
    examples: [
      'Analogia: il poro nucleare è un tornello con un gel appiccicoso; solo chi ha un "badge" (importina/esportina) lo attraversa. Ran-GTP è il timbro "sei nel nucleo" che fa sganciare o agganciare il carico.',
      'La ciclosporina (immunosoppressore) inibisce la calcineurina: NFAT resta fosforilato e fuori dal nucleo, e i linfociti T non producono IL-2.',
    ],
    deepDive:
      "Nella **progeria di Hutchinson-Gilford** una mutazione silente di LMNA attiva un sito di splicing criptico producendo la **progerina**, una lamina A che conserva la farnesilazione (non viene tagliata da ZMPSTE24) e rimane legata alla membrana interna: il nucleo diventa deformato, l'eterocromatina si disorganizza e compaiono segni di invecchiamento precoce. Gli inibitori della farnesiltransferasi (lonafarnib) migliorano la sopravvivenza.",
    links: ['u5-smistamento', 'u3-trascrizione-euc', 'u3-maturazione-rna', 'u5-filamenti-intermedi', 'u6-gpcr'],
    mistakes: [
      'Dire che RanGEF è nel citosol: RCC1 è nel nucleo, legato alla cromatina.',
      'Pensare che l\'importina rilasci il carico quando lega Ran-GDP.',
      'Dire che l\'export degli mRNA dipende principalmente da Ran: usa NXF1 e Dbp5.',
      'Considerare il nucleolo un organello delimitato da membrana.',
    ],
    summary: [
      'Involucro: due membrane (esterna continua con RE), spazio perinucleare, lamina nucleare, LINC.',
      'Nucleolo: condensato sull\'rDNA (FC, DFC, GC); altri condensati: Cajal, speckles, PML.',
      'Poro: ~30 nucleoporine, ottagonale, FG-Nup come barriera selettiva.',
      'Ran-GTP nucleare (RCC1) / Ran-GDP citosolico (RanGAP) → direzionalità.',
      'Importina α/β + NLS; esportina (CRM1) + NES + Ran-GTP.',
      'Regolazione: GR/Hsp90, NF-κB/IκB, SREBP/SCAP; export degli mRNA via NXF1.',
    ],
    flashcards: fc([
      ['Dove si trovano RanGEF e RanGAP?', 'RanGEF (RCC1) nel nucleo sulla cromatina; RanGAP nel citosol.'],
      ['Che cosa fa Ran-GTP all\'importina β?', 'La lega nel nucleo causando il rilascio del carico.'],
      ['Che cosa sono le FG-nucleoporine?', 'Nucleoporine con ripetizioni fenilalanina-glicina disordinate che formano la barriera selettiva del poro.'],
      ['Come viene regolato NF-κB?', 'Trattenuto nel citoplasma da IκB; IKK fosforila IκB → ubiquitinazione e degradazione → NF-κB entra nel nucleo.'],
      ['Come si attiva SREBP?', 'Con colesterolo basso SCAP la porta al Golgi, dove S1P e S2P la tagliano liberando il dominio di trascrizione che entra nel nucleo.'],
      ['Come escono gli mRNA dal nucleo?', 'Come mRNP mature legate a NXF1-NXT1 (TREX), in modo Ran-indipendente, con Dbp5 sul lato citoplasmatico.'],
      ['Che cos\'è la lamina nucleare?', 'Rete di lamine (filamenti intermedi tipo V) sotto la membrana nucleare interna; sostegno, ancoraggio della cromatina; si disassembla in mitosi.'],
      ['Esempio di NES?', 'Sequenza ricca in leucina riconosciuta da CRM1 (esportina 1).'],
    ]),
    quiz: [
      sq('Se RCC1 fosse spostato nel citosol, si avrebbe:', ['Importazione più efficiente', 'Perdita della direzionalità del trasporto', 'Nessun effetto', 'Aumento di Ran-GDP nel nucleo solo'], 1, 'Il gradiente Ran-GTP nucleare/Ran-GDP citosolico verrebbe meno.', 'ragionamento'),
      sq('Un inibitore del proteasoma impedisce l\'attivazione di NF-κB perché:', ['Blocca IKK', 'IκB fosforilato non viene degradato e continua a mascherare la NLS', 'Degrada NF-κB', 'Blocca Ran'], 1, 'La degradazione di IκB è necessaria per liberare NF-κB.', 'ragionamento'),
      mq('Quali affermazioni sull\'involucro nucleare sono vere?', ['La membrana esterna è continua con il RE', 'Lo spazio perinucleare è continuo con il lume del RE', 'La lamina è sul lato citosolico della membrana esterna', 'Si disassembla in mitosi'], [0, 1, 3], 'La lamina è sotto la membrana interna, lato nucleoplasma.'),
      sq('L\'esportina lega il proprio carico nel nucleo:', ['Da sola', 'Insieme a Ran-GTP', 'Insieme a Ran-GDP', 'Solo se il carico è ubiquitinato'], 1, 'Complesso ternario esportina-carico-Ran-GTP.', 'meccanismo'),
      sq('SREBP viene attivata da:', ['Colesterolo alto', 'Colesterolo basso, con trasporto al Golgi e taglio proteolitico', 'Fosforilazione da PKA', 'Legame a Hsp90'], 1, 'Proteolisi intramembrana regolata da S1P/S2P.', 'meccanismo'),
      oq('Perché il trasporto nucleare richiede energia se le proteine attraversano il poro senza pompe?', 'Perché la direzionalità e l\'accumulo contro gradiente derivano dal gradiente di Ran-GTP/Ran-GDP, mantenuto dall\'idrolisi del GTP (stimolata da RanGAP nel citosol) e dalla ricarica nel nucleo da RCC1. Ogni ciclo di trasporto consuma un GTP: è l\'energia che permette di concentrare le proteine nel compartimento giusto.', 'Il motore è il ciclo di Ran.'),
    ],
    oral: [
      oral('Descrivi il trasporto nucleo-citoplasmatico.', "Il trasporto tra nucleo e citosol avviene attraverso i complessi del poro nucleare, strutture ottagonali formate da circa 30 nucleoporine; le FG-nucleoporine riempiono il canale e formano una barriera selettiva che lascia diffondere solo piccole molecole. Le macromolecole passano legate a carioferine. Per l'importazione, l'importina α riconosce la NLS basica del carico e l'importina β media il passaggio; nel nucleo Ran-GTP lega l'importina β causando il rilascio del carico, e il complesso torna nel citosol dove RanGAP idrolizza il GTP. Per l'esportazione, l'esportina come CRM1 lega il carico con NES insieme a Ran-GTP nel nucleo e lo rilascia nel citosol dopo l'idrolisi del GTP. La direzionalità dipende dal gradiente di Ran: RCC1, RanGEF legato alla cromatina, mantiene Ran-GTP nel nucleo; RanGAP mantiene Ran-GDP nel citosol; NTF2 riporta Ran-GDP nel nucleo. L'importazione può essere regolata mascherando la NLS, come per i recettori steroidei con Hsp90, NF-κB con IκB, o con proteolisi come SREBP. Gli mRNA escono invece con NXF1 in modo Ran-indipendente.", ['Struttura del poro', 'Importine e NLS', 'Esportine e NES', 'Gradiente di Ran (RCC1, RanGAP)', 'Esempi di regolazione'], ['NTF2', 'Export degli mRNA', 'FG-Nup'], ['Invertire la localizzazione di RanGEF e RanGAP']),
    ],
  },
  {
    id: 'u5-mitocondri',
    unit: 5,
    title: 'Mitocondri: struttura, genoma, dinamiche e importazione proteica',
    minutes: 40,
    covers: ['5.mito-strutt', '5.mtdna', '5.dinamiche', '5.tom-tim'],
    diagram: 'mitochondrion',
    intro:
      "I mitocondri sono molto più che \"centrali energetiche\": producono la maggior parte dell'ATP, ma partecipano anche al metabolismo di lipidi e amminoacidi, all'omeostasi del Ca²⁺, alla sintesi dell'eme e dei centri Fe-S, alla produzione di specie reattive dell'ossigeno e al controllo dell'**apoptosi**. Formano una **rete dinamica** che si fonde e si divide continuamente.",
    sections: [
      {
        id: 'struttura',
        title: 'Struttura e funzioni',
        body:
          "- **Membrana esterna**: liscia, permeabile a molecole fino a ~5 kDa grazie alle **porine (VDAC)**; contiene il complesso TOM ed enzimi del metabolismo lipidico.\n- **Spazio intermembrana**: composizione ionica simile al citosol per le piccole molecole; contiene il **citocromo c** e accumula **H⁺** pompati dalla catena respiratoria.\n- **Membrana interna**: **impermeabile** anche agli ioni (H⁺), ricca di proteine (~75%) e di **cardiolipina**; forma **creste** che aumentano la superficie. Contiene la **catena di trasporto degli elettroni**, l'**ATP sintasi**, trasportatori specifici (traslocasi ADP/ATP, trasportatore del fosfato, uniporto del Ca²⁺ MCU). Le creste sono mantenute dal complesso **MICOS**, da dimeri di ATP sintasi e da **OPA1**.\n- **Matrice**: contiene il **ciclo di Krebs**, la **β-ossidazione** degli acidi grassi, la piruvato deidrogenasi, parte del ciclo dell'urea, il **mtDNA** in più copie (nucleoidi), ribosomi mitocondriali (55S), tRNA.\n\nFunzioni: **fosforilazione ossidativa**, β-ossidazione, ciclo dell'urea e gluconeogenesi (in parte), sintesi di eme e steroidi, **tampone del Ca²⁺**, termogenesi (UCP1 nel tessuto adiposo bruno), produzione di **ROS** (segnale e danno), **apoptosi** (rilascio del citocromo c).",
      },
      {
        id: 'mtdna',
        title: "Il genoma mitocondriale e il flusso dell'informazione",
        body:
          "Il **mtDNA umano** è una molecola **circolare** a doppio filamento di **16.569 bp**, presente in **centinaia-migliaia di copie** per cellula. Codifica **37 geni**: **13 polipeptidi** (tutte subunità dei complessi **I, III, IV e V** della fosforilazione ossidativa; nessuna del complesso II), **22 tRNA** e **2 rRNA** (12S e 16S).\n\nCaratteristiche:\n- genoma **compatto**: quasi niente introni né regioni intergeniche; alcuni geni si sovrappongono;\n- due filamenti, **pesante (H)** e **leggero (L)**, entrambi codificanti; l'unica regione non codificante estesa è il **D-loop** (regione di controllo) con i promotori e l'origine di replicazione del filamento H;\n- **trascrizione** policistronica da pochi promotori da parte di una **RNA polimerasi mitocondriale** (POLRMT, simile a quella dei fagi T7) con TFAM e TFB2M; i lunghi trascritti vengono **tagliati** dove si trovano i tRNA (**modello della punteggiatura dei tRNA**);\n- alcuni codoni di stop vengono completati solo dopo la **poliadenilazione** (U o UA + poli(A) → UAA);\n- **codice genetico diverso**: **UGA = Trp**, AUA = Met, AGA/AGG = stop;\n- **traduzione** sui mitoribosomi (55S, sensibili ad alcuni antibiotici come cloramfenicolo e, ad alte dosi, aminoglicosidi);\n- **replicazione** da parte della **DNA polimerasi γ**, indipendente dal ciclo cellulare;\n- elevato tasso di mutazione (ROS, scarsa riparazione), **eredità materna**, **eteroplasmia**.\n\nTutte le altre ~1500 proteine mitocondriali (incluse POLRMT, Pol γ, proteine ribosomiali) sono **codificate nel nucleo** e importate: la biogenesi mitocondriale richiede la coordinazione dei due genomi (coattivatore **PGC-1α**, fattori NRF1/2).",
      },
      {
        id: 'dinamiche',
        title: 'Il network mitocondriale: fusione e fissione',
        body:
          "Nelle cellule vive i mitocondri formano una **rete tubulare dinamica** che cambia forma continuamente:\n\n**Fusione** (GTPasi della famiglia delle dinamine):\n- **membrana esterna**: **mitofusine MFN1 e MFN2**;\n- **membrana interna**: **OPA1** (che regola anche la struttura delle creste).\nFunzione: **mescolare contenuti** (mtDNA, proteine, metaboliti) per compensare i danni (*complementazione*), ottimizzare la produzione di ATP, risposta allo stress e alla fame.\n\n**Fissione**:\n- **Drp1** (*Dynamin-related protein 1*), citosolica, viene reclutata sulla membrana esterna da recettori (**Fis1, Mff, MiD49/51**) nei siti di contatto con il **RE**, che pre-costringe il tubulo; Drp1 forma spirali che strozzano il mitocondrio con idrolisi di GTP (con contributo di **dinamina 2**).\nFunzione: distribuire i mitocondri alle cellule figlie in **mitosi** (Drp1 è attivata da fosforilazione da Cdk1), trasportarli nelle zone distanti (sinapsi), **segregare porzioni danneggiate** per la **mitofagia**, apoptosi.\n\nI mitocondri sono anche **trasportati** lungo i microtubuli (chinesine e dineine, con gli adattatori Miro/TRAK).\n\nPatologia: mutazioni di **MFN2** → neuropatia di Charcot-Marie-Tooth tipo 2A; di **OPA1** → atrofia ottica autosomica dominante.",
      },
      {
        id: 'import',
        title: "L'importazione delle proteine mitocondriali: TOM, TIM, SAM, OXA",
        body:
          "Le proteine sono sintetizzate nel citosol come **precursori** e mantenute **non ripiegate** da chaperon citosoliche (Hsp70, Hsp90). L'importazione è **post-traduzionale** (in gran parte).\n\n- **TOM** (*Translocase of the Outer Membrane*): **porta d'ingresso comune** per quasi tutte le proteine. Recettori (Tom20, che riconosce la presequenza; Tom70, per proteine con segnali interni) e canale **Tom40**.\n- **TIM23** (membrana interna): importa le proteine con **presequenza** nella **matrice** (o le inserisce nella membrana interna se hanno un segnale di stop). Richiede il **potenziale di membrana (Δψ)** della membrana interna, che \"tira\" la presequenza carica positivamente. Il motore di importazione **PAM** con **mtHsp70** della matrice (che consuma **ATP**) trascina la catena all'interno. La **MPP** (*mitochondrial processing peptidase*) taglia la presequenza; chaperon (mtHsp70, Hsp60) ripiegano la proteina.\n- **TIM22**: inserisce nella membrana interna proteine multipasso con segnali interni, come i **trasportatori** (traslocasi ADP/ATP), accompagnate nello spazio intermembrana dalle piccole Tim (Tim9-Tim10).\n- **SAM** (*Sorting and Assembly Machinery*): inserisce nella **membrana esterna** le proteine a **barile β** (porine/VDAC, Tom40), che arrivano dallo spazio intermembrana dopo il passaggio in TOM. (Le proteine esterne a singola α-elica usano il complesso MIM.)\n- **OXA** (Oxa1): inserisce **dal lato della matrice** nella **membrana interna** le proteine codificate dal **mtDNA** (sintetizzate sui mitoribosomi) e alcune proteine nucleari importate che vengono reinserite \"dall'interno\".\n- **Spazio intermembrana**: proteine ricche di cisteine importate via TOM e trattenute dal sistema **MIA** (Mia40/Erv1) che forma ponti disolfuro (*folding trap*).\n\n**Energia**: ATP citosolico (rilascio dalle chaperon), **Δψ** della membrana interna, ATP della matrice (mtHsp70).",
        table: {
          caption: 'Traslocatori mitocondriali',
          head: ['Complesso', 'Membrana', 'Destinazione'],
          rows: [
            ['TOM', 'Esterna', 'Ingresso generale'],
            ['SAM', 'Esterna', 'Inserzione proteine a barile β nella membrana esterna'],
            ['TIM23 (+ PAM)', 'Interna', 'Matrice (presequenza) e alcune proteine della membrana interna'],
            ['TIM22', 'Interna', 'Proteine multipasso (trasportatori) nella membrana interna'],
            ['OXA', 'Interna', 'Inserzione dalla matrice (proteine codificate dal mtDNA)'],
            ['MIA', 'Spazio intermembrana', 'Proteine ricche di cisteine'],
          ],
        },
      },
    ],
    steps: {
      title: 'Importazione di una proteina della matrice',
      items: ['Sintesi nel citosol con presequenza; chaperon la tengono non ripiegata', 'Tom20 riconosce la presequenza; passaggio attraverso Tom40', 'TIM23 accoglie la presequenza, tirata dal potenziale Δψ', 'mtHsp70 (motore PAM) trascina la catena con ATP', 'MPP taglia la presequenza', 'Chaperon della matrice (Hsp60) ripiegano la proteina'],
    },
    examples: [
      "Analogia: il mitocondrio è una centrale elettrica con un piccolo ufficio tecnico proprio (mtDNA) che produce solo 13 pezzi, mentre tutti gli altri pezzi arrivano dal magazzino centrale (nucleo) e passano dal cancello principale (TOM).",
      'Il disaccoppiante 2,4-dinitrofenolo, usato un tempo come dimagrante, dissipa il gradiente protonico: ipertermia anche letale.',
    ],
    deepDive:
      "Il **contatto RE-mitocondri** (MAM, *mitochondria-associated membranes*) è una piattaforma per il passaggio di **Ca²⁺** (dai recettori IP₃ del RE al MCU mitocondriale, che stimola le deidrogenasi del ciclo di Krebs), lo scambio di **lipidi** (fosfatidilserina → fosfatidiletanolammina) e la definizione dei siti di **fissione**. Un eccesso di Ca²⁺ mitocondriale può aprire il poro di transizione di permeabilità e portare alla morte cellulare.",
    links: ['u5-energetica', 'u1-eucarioti', 'u4-alberi', 'u5-autofagia', 'u7-apoptosi', 'u5-smistamento'],
    mistakes: [
      'Dire che il mtDNA codifica tutte le proteine della catena respiratoria: solo 13, e nessuna del complesso II.',
      'Pensare che la membrana interna sia permeabile come l\'esterna.',
      'Confondere SAM (membrana esterna, barili β) e OXA (membrana interna, dalla matrice).',
      'Dimenticare che l\'importazione in matrice richiede il potenziale di membrana.',
    ],
    summary: [
      'Due membrane (esterna con porine; interna impermeabile con creste e cardiolipina), spazio intermembrana, matrice.',
      'mtDNA: 16.569 bp, 37 geni (13 proteine, 22 tRNA, 2 rRNA), codice diverso, Pol γ, eredità materna.',
      'Dinamiche: fusione (MFN1/2, OPA1) e fissione (Drp1, Fis1/Mff, contatti con il RE).',
      'Import: TOM → TIM23 (matrice, Δψ, mtHsp70, MPP), TIM22 (trasportatori), SAM (barili β), OXA (dalla matrice), MIA.',
    ],
    flashcards: fc([
      ['Che cosa codifica il mtDNA umano?', '13 proteine (subunità dei complessi I, III, IV, V), 22 tRNA, 2 rRNA.'],
      ['Quale complesso respiratorio è interamente codificato dal nucleo?', 'Il complesso II (succinato deidrogenasi).'],
      ['Proteine della fusione mitocondriale?', 'Mitofusine MFN1/MFN2 (membrana esterna) e OPA1 (membrana interna).'],
      ['Proteina principale della fissione?', 'Drp1, reclutata da Fis1/Mff sulla membrana esterna nei siti di contatto con il RE.'],
      ['Funzione di TIM23?', 'Importazione in matrice delle proteine con presequenza; richiede il potenziale di membrana e il motore mtHsp70.'],
      ['Funzione del complesso SAM?', 'Inserimento delle proteine a barile β (porine, Tom40) nella membrana esterna.'],
      ['Funzione di OXA?', 'Inserisce dalla matrice nella membrana interna le proteine codificate dal mtDNA.'],
      ['Eccezioni del codice mitocondriale umano?', 'UGA = Trp, AUA = Met, AGA/AGG = stop.'],
    ]),
    quiz: [
      sq('Un disaccoppiante che annulla il potenziale della membrana interna blocca l\'importazione di:', ['Porine nella membrana esterna', 'Proteine della matrice con presequenza', 'Proteine citosoliche', 'Proteine nucleari'], 1, 'TIM23 richiede il Δψ per tirare la presequenza positiva.', 'ragionamento'),
      sq('Le porine (VDAC) vengono inserite nella membrana esterna da:', ['TIM22', 'OXA', 'SAM', 'TIM23'], 2, 'Proteine a barile β → SAM.', 'definizione'),
      mq('Quali proteine partecipano alla fusione mitocondriale?', ['MFN1', 'MFN2', 'OPA1', 'Drp1'], [0, 1, 2], 'Drp1 media la fissione.'),
      sq('Il cloramfenicolo può causare tossicità midollare perché inibisce:', ['I ribosomi citosolici 80S', 'I ribosomi mitocondriali', 'La Pol γ', 'La traslocasi ADP/ATP'], 1, 'I mitoribosomi conservano somiglianze con i ribosomi batterici.', 'ragionamento'),
      oq('Perché la fissione mitocondriale è importante per il controllo di qualità?', 'Perché permette di separare dalla rete porzioni di mitocondri danneggiati, che perdono il potenziale di membrana e non possono rifondersi (OPA1 viene tagliata, le mitofusine degradate); questi frammenti vengono marcati da PINK1/Parkina ed eliminati per mitofagia, preservando i mitocondri sani.', 'Collega dinamiche e mitofagia.'),
    ],
    oral: [
      oral("Descrivi l'importazione delle proteine nei mitocondri.", "Quasi tutte le proteine mitocondriali sono codificate nel nucleo, sintetizzate nel citosol e mantenute non ripiegate da chaperon. Entrano attraverso il complesso TOM della membrana esterna, i cui recettori Tom20 e Tom70 riconoscono rispettivamente le presequenze e i segnali interni, con Tom40 come canale. Le proteine della matrice, con una presequenza N-terminale anfipatica e carica positivamente, passano poi attraverso TIM23 grazie al potenziale di membrana interna e al motore PAM con mtHsp70, che consuma ATP; la presequenza viene tagliata dalla MPP e la proteina ripiegata. Le proteine multipasso della membrana interna come i trasportatori usano TIM22, accompagnate dalle piccole Tim. Le proteine a barile β della membrana esterna, come le porine, passano per TOM e vengono inserite dal complesso SAM. Le proteine codificate dal mtDNA e alcune importate vengono inserite nella membrana interna dal lato della matrice da OXA1. Le proteine dello spazio intermembrana ricche di cisteine sono trattenute dal sistema MIA.", ['TOM', 'TIM23 e Δψ, mtHsp70, MPP', 'TIM22', 'SAM', 'OXA'], ['MIA', 'Chaperon citosoliche'], ['Dire che le proteine passano ripiegate']),
    ],
  },
  {
    id: 'u5-energetica',
    unit: 5,
    title: 'Bioenergetica: glicolisi, ciclo di Krebs e fosforilazione ossidativa',
    minutes: 45,
    covers: ['5.glicolisi', '5.respirazione'],
    diagram: 'respiration',
    intro:
      "La cellula estrae energia dal glucosio ossidandolo gradualmente a CO₂ e trasferendo gli elettroni all'O₂. L'energia liberata viene conservata come **ATP**, in parte direttamente (fosforilazione a livello del substrato) e soprattutto grazie a un **gradiente protonico** attraverso la membrana mitocondriale interna (teoria **chemiosmotica** di Mitchell).",
    sections: [
      {
        id: 'glicolisi',
        title: 'La glicolisi',
        body:
          "Avviene nel **citosol**, non richiede O₂, ed è presente in quasi tutti gli organismi. **Glucosio (6C) → 2 piruvato (3C)** in 10 reazioni.\n\n**Fase di investimento** (consumo di **2 ATP**): esochinasi (glucosio → glucosio-6-P; intrappola il glucosio nella cellula), isomerizzazione a fruttosio-6-P, **fosfofruttochinasi-1 (PFK-1)** → fruttosio-1,6-bisfosfato (passaggio **limitante e principale punto di regolazione**: inibita da ATP e citrato, attivata da AMP e fruttosio-2,6-bisfosfato), scissione in due triosi fosfato.\n\n**Fase di rendimento**: la **gliceraldeide-3-fosfato deidrogenasi** ossida la G3P riducendo **NAD⁺ a NADH**; la **fosfoglicerato chinasi** e la **piruvato chinasi** producono **ATP per fosforilazione a livello del substrato** (2 per ogni triosio).\n\n**Bilancio netto**: Glucosio + 2 NAD⁺ + 2 ADP + 2 Pi → 2 piruvato + **2 NADH + 2 ATP** + 2 H₂O.\n\n**Destino del piruvato**:\n- **in aerobiosi**: entra nel mitocondrio e la **piruvato deidrogenasi (PDH)** lo decarbossila ossidativamente ad **acetil-CoA** + CO₂ + NADH;\n- **in anaerobiosi** (muscolo sotto sforzo, eritrociti privi di mitocondri): **fermentazione lattica** con la **lattato deidrogenasi**, che riossida il NADH a NAD⁺ (necessario per far continuare la glicolisi); nel lievito fermentazione alcolica.\n\nNei tumori la glicolisi è aumentata anche in presenza di O₂ (**effetto Warburg**), base della PET con FDG.",
      },
      {
        id: 'krebs',
        title: 'Il ciclo degli acidi tricarbossilici (Krebs)',
        body:
          "Nella **matrice** mitocondriale. L'**acetil-CoA** (2C, da glucosio, acidi grassi, amminoacidi) si condensa con l'**ossalacetato** (4C) formando **citrato** (6C) (citrato sintasi). Seguono isomerizzazione (isocitrato), due **decarbossilazioni ossidative** (isocitrato deidrogenasi → α-chetoglutarato; complesso α-chetoglutarato deidrogenasi → succinil-CoA) che liberano **2 CO₂**, la formazione di **GTP/ATP** (succinil-CoA sintetasi), e la rigenerazione dell'ossalacetato (succinato → fumarato → malato → ossalacetato).\n\n**Per ogni acetil-CoA**: **3 NADH, 1 FADH₂, 1 GTP (ATP), 2 CO₂**. Per glucosio (2 acetil-CoA) il doppio.\n\nIl ciclo è **anfibolico**: oltre al catabolismo fornisce precursori per biosintesi (citrato per gli acidi grassi, α-chetoglutarato e ossalacetato per amminoacidi, succinil-CoA per l'eme). Regolazione: rapporto NADH/NAD⁺, ATP, **Ca²⁺** (attiva le deidrogenasi). Il ciclo non usa direttamente O₂ ma si ferma senza di esso, perché NAD⁺ e FAD non vengono rigenerati.",
      },
      {
        id: 'catena',
        title: 'La catena di trasporto degli elettroni',
        body:
          "Nella **membrana mitocondriale interna**. Gli elettroni ad alta energia di NADH e FADH₂ passano attraverso una serie di trasportatori con potenziale redox crescente fino all'**O₂**:\n\n- **Complesso I** (NADH deidrogenasi/NADH:ubichinone ossidoreduttasi): riceve elettroni dal **NADH**, li passa all'**ubichinone (CoQ)** e **pompa 4 H⁺**. Inibito da rotenone.\n- **Complesso II** (**succinato deidrogenasi**, che è anche enzima del ciclo di Krebs): riceve elettroni dal **FADH₂** e li passa al CoQ; **non pompa protoni** (per questo FADH₂ rende meno ATP).\n- **Ubichinone (CoQ)**: trasportatore lipofilo mobile nella membrana.\n- **Complesso III** (citocromo bc₁): dal CoQH₂ al **citocromo c**, pompa **4 H⁺** (ciclo Q). Inibito da antimicina A.\n- **Citocromo c**: piccola proteina solubile dello spazio intermembrana, trasportatore mobile (e mediatore dell'apoptosi!).\n- **Complesso IV** (**citocromo c ossidasi**): trasferisce gli elettroni all'**O₂**, che si riduce ad **H₂O**; pompa **2 H⁺** (per coppia di elettroni). Inibito da **cianuro, monossido di carbonio, azide**.\n\nRisultato: per ogni NADH ~**10 H⁺** pompati nello spazio intermembrana; per FADH₂ ~6. Si crea la **forza motrice protonica**: gradiente di pH (matrice più alcalina) + potenziale elettrico (Δψ ≈ 150-180 mV, matrice negativa).\n\nI complessi si organizzano in **supercomplessi** (respirasomi). Perdite di elettroni (soprattutto dai complessi I e III) formano **superossido** (ROS).",
      },
      {
        id: 'atp',
        title: 'La sintesi di ATP e il bilancio energetico',
        body:
          "L'**ATP sintasi** (complesso V, F₀F₁-ATPasi): \n- **F₀** nella membrana: un anello di subunità c che **ruota** quando gli H⁺ rientrano nella matrice secondo gradiente;\n- **F₁** nella matrice (α₃β₃γ): la rotazione della subunità **γ** (albero centrale) induce cambi conformazionali sequenziali nelle tre subunità **β** (**meccanismo di cambio di legame** di Boyer: stati aperto, lasco, stretto) che sintetizzano ATP da ADP + Pi. È un vero **motore rotatorio**.\n- Servono ~**8 H⁺ per giro** (anello di 8 subunità c nei mammiferi) → 3 ATP per giro, ~2,7 H⁺ per ATP + 1 H⁺ per importare il Pi → ~**3,7 H⁺ per ATP** nel citosol.\n\nL'ATP esce dalla matrice in cambio di ADP tramite la **traslocasi ADP/ATP** (ANT, antiporto elettrogenico) e il Pi entra con un H⁺ (simporto).\n\n**Accoppiamento**: il flusso di elettroni è accoppiato alla sintesi di ATP tramite il gradiente; i **disaccoppianti** (dinitrofenolo, proteina **UCP1/termogenina** nel grasso bruno) permettono agli H⁺ di rientrare senza ATP sintasi → energia dissipata come **calore**. L'**oligomicina** inibisce la F₀.\n\n**Bilancio** (stime moderne, P/O ≈ 2,5 per NADH e 1,5 per FADH₂):",
        table: {
          caption: 'Resa di ATP per molecola di glucosio',
          head: ['Fase', 'Prodotti diretti', 'ATP'],
          rows: [
            ['Glicolisi', '2 ATP + 2 NADH (citosolici)', '2 + 3-5*'],
            ['Piruvato → acetil-CoA', '2 NADH', '5'],
            ['Ciclo di Krebs', '2 GTP + 6 NADH + 2 FADH₂', '2 + 15 + 3'],
            ['Totale', '', '≈ 30-32 ATP'],
          ],
        },
        keyPoint: 'Glucosio + 6 O₂ → 6 CO₂ + 6 H₂O; ~30-32 ATP (libri più vecchi: 36-38). *Il NADH citosolico rende 1,5 o 2,5 ATP a seconda della navetta (glicerolo-fosfato o malato-aspartato).',
      },
    ],
    steps: {
      title: 'Dal glucosio all\'ATP',
      items: ['Glicolisi nel citosol: 2 piruvato, 2 ATP, 2 NADH', 'PDH nella matrice: 2 acetil-CoA, 2 NADH, 2 CO₂', 'Ciclo di Krebs: 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂', 'Catena respiratoria: elettroni a O₂, pompaggio di H⁺', 'Forza motrice protonica attraverso la membrana interna', 'ATP sintasi: rientro di H⁺ e sintesi di ATP', 'Traslocasi ADP/ATP: ATP esportato nel citosol'],
    },
    examples: [
      "Analogia: la catena respiratoria pompa acqua (protoni) in una diga (spazio intermembrana); l'ATP sintasi è la turbina che produce elettricità (ATP) quando l'acqua ridiscende.",
      'L\'avvelenamento da cianuro blocca il complesso IV: le cellule non usano O₂ anche se il sangue è ossigenato (sangue venoso "rosso vivo"), acidosi lattica.',
      'I neonati usano UCP1 del grasso bruno per produrre calore senza brividi.',
    ],
    deepDive:
      "Il **rapporto P/O** non è un numero intero perché l'accoppiamento chemiosmotico non è stechiometrico come una reazione chimica: dipende dal numero di subunità c dell'anello F₀ (che varia tra specie: 8 nei mammiferi, 10-15 in lieviti e batteri) e dal costo del trasporto di ADP, ATP e Pi. Per questo le stime moderne (~30-32 ATP/glucosio) sono inferiori ai vecchi 36-38.",
    links: ['u5-mitocondri', 'u1-carbo-lipidi', 'u5-trasporto', 'u7-apoptosi'],
    mistakes: [
      'Dire che il ciclo di Krebs avviene nel citosol.',
      'Dire che il complesso II pompa protoni.',
      'Pensare che la glicolisi richieda ossigeno.',
      'Confondere fosforilazione a livello del substrato (glicolisi, Krebs) e fosforilazione ossidativa (ATP sintasi).',
      'Dimenticare che il ciclo di Krebs si ferma senza O₂ (manca la rigenerazione di NAD⁺/FAD).',
    ],
    summary: [
      'Glicolisi (citosol): glucosio → 2 piruvato, netto 2 ATP + 2 NADH; PFK-1 regolatoria; fermentazione lattica in anaerobiosi.',
      'PDH: piruvato → acetil-CoA (matrice).',
      'Krebs: per acetil-CoA 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂; anfibolico.',
      'Catena: I, II, CoQ, III, cit c, IV → O₂; pompaggio di H⁺ (I, III, IV).',
      'ATP sintasi rotatoria (F₀F₁); disaccoppianti; ~30-32 ATP per glucosio.',
    ],
    flashcards: fc([
      ['Bilancio netto della glicolisi?', '2 piruvato, 2 ATP, 2 NADH per glucosio.'],
      ['Enzima limitante della glicolisi?', 'Fosfofruttochinasi-1 (PFK-1).'],
      ['Prodotti del ciclo di Krebs per acetil-CoA?', '3 NADH, 1 FADH₂, 1 GTP, 2 CO₂.'],
      ['Quali complessi pompano H⁺?', 'I, III, IV (non il II).'],
      ['Accettore finale degli elettroni?', 'L\'O₂, ridotto ad H₂O dal complesso IV.'],
      ['Come funziona l\'ATP sintasi?', 'Il flusso di H⁺ attraverso F₀ fa ruotare l\'anello c e la subunità γ, che induce cambi conformazionali nelle subunità β di F₁ (meccanismo di cambio di legame).'],
      ['Che cosa fa un disaccoppiante?', 'Permette agli H⁺ di rientrare nella matrice senza passare dall\'ATP sintasi: l\'energia si dissipa come calore (UCP1, DNP).'],
      ['Resa di ATP per glucosio (stima moderna)?', 'Circa 30-32 ATP.'],
      ['Perché in anaerobiosi si forma lattato?', 'Per riossidare il NADH a NAD⁺ e permettere alla glicolisi di continuare.'],
    ]),
    quiz: [
      sq('Il cianuro blocca:', ['Il complesso I', 'Il complesso IV', 'L\'ATP sintasi', 'La glicolisi'], 1, 'Inibisce la citocromo c ossidasi.', 'definizione'),
      sq('In presenza di oligomicina (inibitore di F₀), il consumo di O₂ dei mitocondri:', ['Aumenta', 'Diminuisce fortemente (controllo respiratorio)', 'Non cambia', 'Si azzera solo la glicolisi'], 1, 'Il gradiente non si dissipa, diventa massimo e frena la catena: respirazione e sintesi di ATP sono accoppiate.', 'ragionamento'),
      mq('Quali reazioni producono ATP (o GTP) per fosforilazione a livello del substrato?', ['Fosfoglicerato chinasi', 'Piruvato chinasi', 'Succinil-CoA sintetasi', 'Complesso IV'], [0, 1, 2], 'Il complesso IV pompa protoni, non produce ATP direttamente.'),
      sq('Perché FADH₂ rende meno ATP del NADH?', ['Perché non entra nella catena', 'Perché cede elettroni al complesso II, che non pompa protoni', 'Perché è citosolico', 'Perché riduce direttamente l\'O₂'], 1, 'Salta il complesso I.', 'meccanismo'),
      sq('Nel muscolo in intensa attività anaerobica il piruvato è convertito in:', ['Etanolo', 'Lattato', 'Acetil-CoA', 'Citrato'], 1, 'Lattato deidrogenasi.', 'definizione'),
      oq('Perché si dice che la membrana mitocondriale interna deve essere impermeabile agli ioni?', 'Perché la sintesi di ATP dipende dalla forza motrice protonica: se gli H⁺ potessero rientrare liberamente nella matrice senza passare dall\'ATP sintasi, il gradiente si dissiperebbe come calore (come con i disaccoppianti) e l\'energia della catena respiratoria non sarebbe convertita in ATP.', 'Teoria chemiosmotica.'),
    ],
    oral: [
      oral('Descrivi la fosforilazione ossidativa.', "La fosforilazione ossidativa avviene nella membrana mitocondriale interna e accoppia l'ossidazione di NADH e FADH₂ alla sintesi di ATP secondo la teoria chemiosmotica di Mitchell. Gli elettroni del NADH entrano nel complesso I, quelli del FADH₂ nel complesso II, e passano all'ubichinone, al complesso III, al citocromo c e al complesso IV, che li cede all'O₂ formando acqua. I complessi I, III e IV pompano protoni nello spazio intermembrana, circa 10 per NADH, generando una forza motrice protonica fatta di gradiente di pH e potenziale elettrico. I protoni rientrano attraverso l'ATP sintasi: il flusso nella porzione F₀ fa ruotare l'anello c e la subunità γ, che induce cambi conformazionali nelle subunità β di F₁ secondo il meccanismo di cambio di legame, sintetizzando ATP. La traslocasi ADP/ATP esporta l'ATP. I disaccoppianti come UCP1 dissipano il gradiente come calore; inibitori come cianuro e oligomicina bloccano il processo. Dal glucosio si ottengono complessivamente circa 30-32 ATP.", ['Complessi I-IV e trasportatori mobili', 'Pompaggio di H⁺', 'Forza motrice protonica', 'ATP sintasi rotatoria', 'Bilancio'], ['Disaccoppianti e UCP1', 'Inibitori', 'ROS'], ['Dire che il complesso II pompa H⁺']),
    ],
  },
  {
    id: 'u5-perossisomi',
    unit: 5,
    title: 'I perossisomi',
    minutes: 25,
    covers: ['5.perossisomi', '5.pex', '5.zellweger'],
    intro:
      "I perossisomi sono piccoli organelli (0,1-1 µm) delimitati da **una sola membrana**, privi di DNA e ribosomi. Il nome deriva dal **perossido di idrogeno (H₂O₂)**, che producono e degradano. Sono essenziali: la loro assenza causa gravi malattie neurologiche.",
    sections: [
      {
        id: 'funzioni',
        title: 'Struttura e funzioni',
        body:
          "Contengono enzimi ossidativi (spesso in un **core cristallino**, es. urato ossidasi in molti animali, non nell'uomo) e la **catalasi**.\n\n**Funzioni cataboliche**:\n- **β-ossidazione degli acidi grassi a catena molto lunga** (VLCFA, > C22) e ramificati, che i mitocondri non possono ossidare; le catene accorciate passano poi ai mitocondri. Il primo enzima (acil-CoA ossidasi) cede elettroni direttamente all'O₂ formando H₂O₂ (non produce ATP).\n- **α-ossidazione** dell'acido fitanico.\n- Ossidazione di D-amminoacidi, poliammine, purine (urato).\n\n**Funzioni biosintetiche**:\n- sintesi dei **plasmalogeni** (eterfosfolipidi abbondanti nella **mielina** e nel cuore) – le prime tappe avvengono nel perossisoma;\n- sintesi degli **acidi biliari** (accorciamento della catena laterale del colesterolo);\n- sintesi del **DHA** (acido docosaesaenoico).\n\n**Funzioni detossificanti**:\n- le ossidasi usano O₂ per ossidare substrati (RH₂ + O₂ → R + **H₂O₂**);\n- la **catalasi** degrada l'H₂O₂ (2 H₂O₂ → 2 H₂O + O₂) o lo usa per ossidare altri composti tossici (**perossidazione**: H₂O₂ + R'H₂ → R' + 2 H₂O), es. **etanolo** (in parte, nel fegato), fenoli, formaldeide. Abbondanti negli **epatociti** e nel rene.",
      },
      {
        id: 'import',
        title: 'Il trasporto ai perossisomi e la biogenesi',
        body:
          "Le proteine perossisomiali sono codificate nel nucleo, sintetizzate su ribosomi liberi e importate **post-traduzionalmente**. Peculiarità: il perossisoma può importare proteine **completamente ripiegate** e persino **oligomeri** (a differenza di mitocondri e RE).\n\n**Proteine della matrice**:\n- **PTS1**: tripeptide **C-terminale Ser-Lys-Leu (SKL)** o simili → riconosciuto dal recettore citosolico **Pex5**;\n- **PTS2**: nonapeptide N-terminale → riconosciuto da **Pex7** (con coreceptori).\nIl complesso recettore-carico si lega al **complesso di attracco** (Pex13, Pex14) e forma un poro transitorio; il carico viene rilasciato nella matrice; Pex5 viene **monoubiquitinato** ed estratto dalla membrana da ATPasi AAA (**Pex1, Pex6**) per essere riciclato.\n\n**Proteine di membrana**: segnali mPTS riconosciuti da **Pex19** (chaperon/recettore) e inseriti tramite **Pex3**.\n\n**Perossine (Pex)**: le proteine (oltre 30) necessarie alla biogenesi.\n\n**Biogenesi**: due vie:\n1. **crescita e divisione** di perossisomi preesistenti (fissione mediata da **Pex11**, Drp1, Fis1/Mff – condivisi con i mitocondri);\n2. **formazione de novo** da vescicole che gemmano dal **RE** (con Pex3 e Pex16) e che si fondono maturando per importazione di proteine. Le cellule prive di perossisomi possono riformarli se si reintroduce il Pex mancante.",
      },
      {
        id: 'zellweger',
        title: 'Patologie: la sindrome di Zellweger',
        body:
          "I **disordini della biogenesi dei perossisomi (PBD)**, spettro **Zellweger**, sono malattie **autosomiche recessive** dovute a mutazioni nei geni **PEX** (più spesso **PEX1**). Le proteine della matrice non vengono importate e restano nel citosol (dove vengono degradate): i perossisomi sono assenti o sono \"**fantasmi**\" di membrana vuoti.\n\nConseguenze biochimiche: **accumulo di VLCFA** e acido fitanico, **deficit di plasmalogeni** e acidi biliari maturi.\n\nQuadro (sindrome **cerebro-epato-renale**): ipotonia grave neonatale, dismorfismi cranio-facciali (fronte alta, fontanella ampia), convulsioni, alterazioni della migrazione neuronale e della mielinizzazione, epatomegalia con disfunzione, cisti renali, calcificazioni puntiformi delle cartilagini; morte di solito entro il primo anno. Forme più lievi: adrenoleucodistrofia neonatale, malattia di Refsum infantile.\n\nAltre malattie da deficit di **singolo enzima**: **adrenoleucodistrofia X-linked** (gene **ABCD1**, trasportatore ABC dei VLCFA nel perossisoma → accumulo di VLCFA, demielinizzazione e insufficienza surrenalica), **malattia di Refsum** dell'adulto (accumulo di acido fitanico), iperossaluria primaria di tipo 1.",
      },
    ],
    examples: [
      'Analogia: il perossisoma è un laboratorio chimico "a rischio" che maneggia candeggina (H₂O₂) e ha sempre a portata di mano il neutralizzatore (catalasi).',
      'Il film "L\'olio di Lorenzo" racconta la storia di un bambino con adrenoleucodistrofia X-linked.',
    ],
    deepDive:
      "Perossisomi e mitocondri collaborano strettamente: condividono le proteine di fissione (Drp1, Fis1, Mff), si scambiano metaboliti (acil-CoA accorciati, NADH tramite navette) e alcuni studi suggeriscono che vescicole derivate dai mitocondri contribuiscano alla formazione di nuovi perossisomi. Le malattie della fissione (mutazioni di DRP1) colpiscono entrambi gli organelli.",
    links: ['u5-smistamento', 'u5-mitocondri', 'u1-carbo-lipidi', 'u5-trasporto'],
    mistakes: [
      'Dire che i perossisomi hanno DNA proprio.',
      'Dire che importano proteine solo non ripiegate.',
      'Confondere la β-ossidazione perossisomiale (VLCFA, produce H₂O₂, no ATP diretto) con quella mitocondriale.',
      'Dire che i perossisomi originano solo per divisione: possono formarsi anche de novo dal RE.',
    ],
    summary: [
      'Singola membrana, niente DNA; ossidasi e catalasi.',
      'Catabolismo: β-ossidazione VLCFA, α-ossidazione; biosintesi: plasmalogeni, acidi biliari; detossificazione con catalasi.',
      'Import: PTS1 (SKL, Pex5), PTS2 (Pex7), proteine ripiegate; membrana: Pex19, Pex3.',
      'Biogenesi per divisione (Pex11) o de novo dal RE.',
      'Zellweger: mutazioni PEX, assenza di import, VLCFA ↑, plasmalogeni ↓.',
    ],
    flashcards: fc([
      ['Qual è il segnale PTS1?', 'Tripeptide C-terminale Ser-Lys-Leu (SKL), riconosciuto da Pex5.'],
      ['Ruolo della catalasi?', 'Degrada l\'H₂O₂ in H₂O e O₂ o lo usa per ossidare substrati tossici (perossidazione).'],
      ['Funzioni biosintetiche dei perossisomi?', 'Sintesi di plasmalogeni, acidi biliari, DHA.'],
      ['Che cosa sono le perossine?', 'Proteine Pex necessarie alla biogenesi e all\'import dei perossisomi.'],
      ['Causa della sindrome di Zellweger?', 'Mutazioni nei geni PEX (spesso PEX1) che impediscono l\'importazione delle proteine della matrice; AR.'],
      ['Particolarità dell\'import perossisomiale?', 'Può importare proteine già ripiegate e oligomeriche.'],
    ]),
    quiz: [
      sq('Nella sindrome di Zellweger si osserva:', ['Riduzione dei VLCFA', 'Accumulo di VLCFA e deficit di plasmalogeni', 'Assenza di mitocondri', 'Accumulo di glicogeno'], 1, 'Le vie perossisomiali non funzionano.', 'definizione'),
      sq('Una proteina con SKL al C-terminale ma priva di Pex5 funzionante si troverà:', ['Nel perossisoma', 'Nel citosol', 'Nei mitocondri', 'Nel RE'], 1, 'Senza recettore non viene importata.', 'ragionamento'),
      mq('Quali sono funzioni dei perossisomi?', ['β-ossidazione dei VLCFA', 'Sintesi di plasmalogeni', 'Sintesi di ATP tramite ATP sintasi', 'Detossificazione con catalasi'], [0, 1, 3], 'Non hanno ATP sintasi.'),
      oq('Perché le mutazioni di PEX colpiscono soprattutto il sistema nervoso?', 'Perché i perossisomi producono i plasmalogeni, essenziali per la mielina, e degradano i VLCFA, il cui accumulo è tossico per la mielina e per la migrazione neuronale durante lo sviluppo; inoltre sintetizzano il DHA, importante per le membrane neuronali.', 'Collega biochimica e quadro clinico.'),
    ],
    oral: [
      oral('Parla dei perossisomi e della loro biogenesi.', "I perossisomi sono organelli a singola membrana privi di DNA, che contengono ossidasi produttrici di H₂O₂ e la catalasi che lo degrada o lo usa per ossidare composti tossici come l'etanolo. Svolgono funzioni cataboliche, come la β-ossidazione degli acidi grassi a catena molto lunga e l'α-ossidazione dell'acido fitanico, e biosintetiche, come la sintesi di plasmalogeni e acidi biliari. Le loro proteine sono codificate nel nucleo e importate post-traduzionalmente anche ripiegate: le proteine della matrice con segnale PTS1, il tripeptide SKL C-terminale, sono riconosciute da Pex5, quelle con PTS2 da Pex7; i recettori si legano al complesso Pex13/Pex14 e vengono riciclati da Pex1 e Pex6. Le proteine di membrana usano Pex19 e Pex3. I perossisomi si formano per crescita e divisione, con Pex11 e Drp1, o de novo da vescicole del RE. Mutazioni nei geni PEX causano la sindrome di Zellweger, con accumulo di VLCFA, deficit di plasmalogeni e grave quadro cerebro-epato-renale.", ['Funzioni', 'PTS1/Pex5, PTS2/Pex7', 'Import di proteine ripiegate', 'Biogenesi', 'Zellweger'], ['Adrenoleucodistrofia X-linked', 'Catalasi e etanolo'], ['Attribuire DNA ai perossisomi']),
    ],
  },
]
