import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit5b: Topic[] = [
  {
    id: 'u5-re-golgi',
    unit: 5,
    title: 'La via secretoria: RE, Golgi, controllo di qualità e secrezione',
    minutes: 50,
    covers: ['5.re-golgi', '5.srp', '5.modif-re', '5.qc-re', '5.upr', '5.secrezione'],
    diagram: 'secretory',
    intro:
      "Circa un terzo delle proteine umane – quelle secrete, di membrana plasmatica, di RE, Golgi, endosomi e lisosomi – viene sintetizzato sul **reticolo endoplasmatico ruvido** e prosegue lungo la **via secretoria**. Qui le proteine vengono ripiegate, modificate, controllate e smistate. Gli errori in questo percorso spiegano malattie come la fibrosi cistica.",
    sections: [
      {
        id: 'organelli',
        title: 'Gli organelli della via secretoria',
        body:
          "- **RE ruvido (RER)**: cisterne appiattite con **ribosomi legati** sul versante citosolico; sintesi di proteine di membrana e secrete, ripiegamento, N-glicosilazione, ponti disolfuro, assemblaggio di oligomeri, controllo di qualità. Abbondante in plasmacellule, cellule acinose pancreatiche.\n- **RE liscio (REL)**: tubuli senza ribosomi; **sintesi di lipidi** (fosfolipidi, colesterolo, ormoni steroidei nelle cellule surrenali e gonadiche), **detossificazione** (citocromi P450 nel fegato; il fenobarbitale ne induce la proliferazione), **riserva di Ca²⁺** (reticolo sarcoplasmatico nel muscolo), glucosio-6-fosfatasi epatica. Esistono anche **siti di uscita (ERES)** dove si formano le vescicole COPII.\n- **ERGIC** (compartimento intermedio RE-Golgi): cluster vescicolo-tubulari.\n- **Apparato di Golgi**: pila di 4-8 **cisterne** polarizzate: **cis-Golgi network (CGN)** di ingresso, cisterne **cis, mediali, trans**, e **trans-Golgi network (TGN)** di uscita, dove le proteine vengono smistate verso membrana plasmatica, granuli di secrezione o endosomi/lisosomi. Il Golgi completa la glicosilazione (maturazione degli N-glicani, O-glicosilazione), sintetizza sfingomielina e glicolipidi, solfata proteoglicani, fosforila gli enzimi lisosomiali (M6P), opera tagli proteolitici (furine nel TGN). Il trasporto attraverso le cisterne avviene in gran parte per **maturazione delle cisterne** (le cisterne avanzano cis→trans mentre gli enzimi residenti vengono riportati indietro con COPI).",
      },
      {
        id: 'srp',
        title: 'Il trasporto al RE: peptide segnale, SRP, traslocone',
        body:
          "Le proteine destinate alla via secretoria entrano nel RE in modo **co-traduzionale**:\n\n1. La traduzione inizia su un **ribosoma libero** nel citosol.\n2. Appena il **peptide segnale** N-terminale (core idrofobico) emerge dal tunnel del ribosoma, viene legato dalla **SRP** (*Signal Recognition Particle*), una ribonucleoproteina (**RNA 7SL** + 6 proteine). La SRP **rallenta/arresta l'allungamento** (evita che la proteina si ripieghi nel citosol).\n3. Il complesso ribosoma-SRP si lega al **recettore della SRP** sulla membrana del RE. Entrambe le proteine (SRP54 e il recettore SRα) sono GTPasi.\n4. Il ribosoma viene trasferito al **traslocone** (**Sec61**, canale acquoso); idrolisi del **GTP** → distacco e riciclo di SRP e recettore.\n5. Riprende la traduzione e la catena nascente passa **non ripiegata** attraverso Sec61 nel lume.\n6. La **peptidasi del segnale** (sul versante luminale) **taglia** il peptide segnale.\n7. La proteina viene ripiegata nel lume con l'aiuto di **BiP** e altre chaperon.\n\n**Proteine transmembrana**: segmenti idrofobici che funzionano da **sequenze di stop del trasferimento** vengono rilasciati **lateralmente** dal traslocone nel doppio strato; sequenze **segnale-ancora interne** (non tagliate) e l'alternanza di segnali di inizio e stop generano proteine **multipasso**. L'orientamento è determinato dalle cariche che fiancheggiano il segmento (regola \"positive-inside\"). Le proteine **tail-anchored** (con un'unica elica al C-terminale) vengono inserite post-traduzionalmente dalla via **GET**. Molte proteine di membrana plasmatica sono poi ancorate con **GPI** nel RE.",
      },
      {
        id: 'modifiche',
        title: 'Modificazioni nel RE e glicosilazione',
        body:
          "- **Ponti disolfuro**: formati dalla **PDI** (protein disolfuro isomerasi) nel lume ossidante del RE (il citosol è riducente).\n- **N-glicosilazione**: l'**oligosaccaril transferasi (OST)**, associata al traslocone, trasferisce **in blocco** un **oligosaccaride preformato** (**Glc₃Man₉GlcNAc₂**, 14 zuccheri) dal trasportatore lipidico **dolicolo-pirofosfato** all'azoto di **Asn** nella sequenza **Asn-X-Ser/Thr** (X ≠ Pro), co-traduzionalmente. Poi le **glucosidasi I e II** rimuovono i glucosi (rimodellamento), una mannosidasi del RE rimuove un mannosio; nel Golgi gli N-glicani vengono ulteriormente rifiniti (forme **ad alto mannosio**, **complesse** con acido sialico, galattosio, fucosio, o **ibride**). La tunicamicina blocca la sintesi del precursore.\n- **Ancore GPI**, assemblaggio di **oligomeri** (es. anticorpi: catene pesanti e leggere), idrossilazione di prolina e lisina nel procollagene (richiede vitamina C).\n\n**Ruolo della glicosilazione nel ripiegamento – ciclo calnexina/calreticulina**:\n1. Dopo la rimozione dei primi due glucosi, la glicoproteina con **un solo glucosio terminale (Glc₁Man₉GlcNAc₂)** viene legata dalle **lectine chaperon calnexina** (di membrana) e **calreticulina** (solubile), che, insieme alla tiolo-ossidoreduttasi **ERp57**, ne favoriscono il ripiegamento e ne impediscono l'aggregazione e l'uscita prematura.\n2. La **glucosidasi II** rimuove l'ultimo glucosio → la proteina si stacca.\n3. Se è ripiegata correttamente, prosegue verso il Golgi.\n4. Se non è ripiegata, l'enzima **UGGT** (UDP-glucosio:glicoproteina glucosiltransferasi), che funziona da **sensore di ripiegamento** (riconosce regioni idrofobiche esposte), **riaggiunge un glucosio** → la proteina rientra nel ciclo con la calnexina.\n5. Dopo molti cicli inutili, la rimozione di mannosi (**EDEM**, mannosidasi I) la marca per l'**ERAD**.",
        keyPoint: 'Glc₁ → legame a calnexina/calreticulina; glucosidasi II toglie il glucosio; UGGT lo rimette se la proteina è ancora mal ripiegata (sensore).',
      },
      {
        id: 'qc',
        title: 'Il controllo di qualità del RE',
        body:
          "Solo le proteine **correttamente ripiegate e assemblate** possono lasciare il RE. Esempi:\n\n- **Calnexina**: trattiene le glicoproteine finché non sono ripiegate (ciclo sopra). Trattiene anche le subunità di complessi multimerici non ancora assemblati (es. catene del recettore dei linfociti T, MHC di classe I fino al caricamento del peptide).\n- **Immunoglobuline**: le **catene pesanti** sono trattenute nel RE dalla chaperon **BiP** (legata al dominio CH1) finché non si associano alle **catene leggere**; solo l'anticorpo completo H₂L₂ viene secreto. Nelle plasmacellule che non producono catene leggere le catene pesanti vengono degradate.\n- **BiP** (Hsp70 del RE) lega le regioni idrofobiche esposte, aiuta la traslocazione e trattiene le proteine non ripiegate.\n\n**Ruolo delle chaperon durante la traduzione e il trasporto agli organelli**: nel citosol le Hsp70 (e il complesso **NAC**) legano le catene nascenti durante la traduzione; le chaperon citosoliche mantengono **non ripiegati** i precursori destinati ai mitocondri (Hsp70/Hsp90) perché possano attraversare TOM/TIM; nel RE, BiP sul versante luminale lega la catena entrante e funziona come \"cricchetto\" per la traslocazione post-traduzionale; nella matrice mitocondriale **mtHsp70** trascina la catena e **Hsp60** la ripiega.",
      },
      {
        id: 'upr',
        title: 'UPR ed ERAD; la fibrosi cistica',
        body:
          "**ERAD** (*ER-Associated Degradation*): le proteine definitivamente mal ripiegate vengono riconosciute (lectine come OS-9, EDEM), **retrotraslocate** nel citosol attraverso un canale (complesso **Hrd1**, un'ubiquitina ligasi E3 transmembrana), **ubiquitinate**, estratte dall'ATPasi **p97/VCP** e **degradate dal proteasoma**.\n\n**UPR** (*Unfolded Protein Response*): risposta allo **stress del RE** (accumulo di proteine mal ripiegate). BiP, che in condizioni normali tiene inattivi tre sensori, viene \"sequestrata\" dalle proteine non ripiegate, liberandoli:\n- **IRE1**: chinasi/endoribonucleasi; effettua lo **splicing non convenzionale** nel citosol del mRNA di **XBP1** → fattore di trascrizione XBP1s che attiva geni per chaperon, ERAD, espansione del RE.\n- **PERK**: chinasi che **fosforila eIF2α** → **riduzione globale della traduzione** (meno carico per il RE), ma traduzione preferenziale di **ATF4** (geni adattativi, e CHOP).\n- **ATF6**: viaggia al **Golgi**, dove viene **tagliato da S1P e S2P** (come SREBP) → il frammento citosolico va nel nucleo e attiva geni delle chaperon.\nObiettivi: ridurre l'ingresso di nuove proteine, aumentare la capacità di ripiegamento e di degradazione. Se lo stress persiste, l'UPR induce **apoptosi** (via CHOP, IRE1-JNK). Rilevante in diabete (cellule β), neurodegenerazione, mieloma.\n\n**L'esempio della fibrosi cistica**: la mutazione più comune, **ΔF508** (delezione della fenilalanina 508 nel CFTR), produce una proteina che è in parte funzionale ma **non si ripiega correttamente**: viene trattenuta dal controllo di qualità del RE (calnexina, Hsp70) e degradata via **ERAD** → quasi nessun canale raggiunge la membrana apicale. È quindi una malattia da **difetto di traffico**: i farmaci \"**correttori**\" aiutano il ripiegamento e l'uscita dal RE.",
      },
      {
        id: 'secrezione',
        title: 'Secrezione costitutiva e regolata',
        body:
          "Dal **TGN** partono tre vie principali: verso gli endosomi/lisosomi (M6P), e due vie verso la membrana plasmatica:\n\n- **Secrezione costitutiva**: presente in **tutte le cellule**, **continua e non regolata**. Vescicole che si fondono continuamente con la membrana plasmatica, fornendo lipidi e proteine di membrana e secernendo componenti della matrice extracellulare (collagene da parte dei fibroblasti), albumina e lipoproteine dagli epatociti, anticorpi dalle plasmacellule. È la via **di default**.\n- **Secrezione regolata**: solo in **cellule specializzate** (endocrine, esocrine, neuroni, mastociti). Le proteine vengono **concentrate** (per aggregazione in ambiente acido e ricco di Ca²⁺ del TGN) in **granuli di secrezione** densi, che si accumulano nel citoplasma e si **fondono con la membrana solo in risposta a un segnale**, tipicamente un aumento del **Ca²⁺** citosolico. Esempi: **insulina** dalle cellule β (la pro-insulina viene tagliata in insulina e peptide C nei granuli dalle convertasi PC1/3 e PC2), enzimi digestivi pancreatici (zimogeni), **neurotrasmettitori** nelle vescicole sinaptiche, istamina dei mastociti.\n\nNelle cellule polarizzate (epiteli) esistono vie separate verso la membrana **apicale** e **basolaterale**.",
        table: {
          caption: 'Secrezione costitutiva vs regolata',
          head: ['', 'Costitutiva', 'Regolata'],
          rows: [
            ['Cellule', 'Tutte', 'Specializzate'],
            ['Segnale', 'Non serve', 'Necessario (↑ Ca²⁺)'],
            ['Accumulo', 'No', 'Sì, in granuli concentrati'],
            ['Esempi', 'Collagene, albumina, proteine di membrana', 'Insulina, neurotrasmettitori, enzimi pancreatici'],
          ],
        },
      },
    ],
    steps: {
      title: 'Viaggio di una proteina secreta',
      items: ['Inizio della traduzione su ribosoma libero', 'SRP lega il peptide segnale e arresta la traduzione', 'Legame al recettore SRP e trasferimento a Sec61 (GTP)', 'Traslocazione co-traduzionale nel lume del RE', 'Peptidasi del segnale taglia; OST aggiunge l\'N-glicano', 'Ripiegamento con BiP, PDI, calnexina/calreticulina', 'Controllo di qualità: uscita in vescicole COPII', 'Golgi cis → trans: maturazione dei glicani, O-glicosilazione', 'TGN: smistamento in vescicole costitutive o granuli regolati', 'Esocitosi (fusione SNARE)'],
    },
    examples: [
      'Analogia: il RE è la catena di montaggio con il controllo qualità; il Golgi è il reparto di finitura e spedizione; il TGN è lo smistamento postale finale.',
      'Nel diabete di tipo 2 la richiesta cronica di insulina causa stress del RE nelle cellule β, che a lungo andare attiva l\'UPR pro-apoptotica.',
      'Lo scorbuto: senza vitamina C le prolil-idrossilasi del RE non idrossilano il procollagene, che forma tripla elica instabile.',
    ],
    deepDive:
      "Molte proteine importanti, come il **procollagene** (fibre rigide di 300 nm), sono troppo grandi per le classiche vescicole COPII di 60-90 nm: la proteina **TANGO1** ai siti di uscita del RE crea **tunnel o vescicole più grandi** per esportarle. Mutazioni del sistema COPII (SEC23A) causano displasie scheletriche (displasia cranio-lenticolo-suturale), mostrando l'importanza del traffico per la secrezione della matrice.",
    links: ['u5-smistamento', 'u5-traffico', 'u3-folding-degradazione', 'u5-trasporto', 'u5-endocitosi', 'u1-proteine'],
    mistakes: [
      'Dire che la SRP taglia il peptide segnale: lo fa la peptidasi del segnale.',
      'Pensare che la N-glicosilazione aggiunga uno zucchero alla volta nel RE: trasferisce in blocco un oligosaccaride di 14 zuccheri.',
      'Confondere calnexina (di membrana) e calreticulina (solubile).',
      'Dire che l\'ERAD degrada le proteine nel lume del RE: le retrotrasloca al proteasoma citosolico.',
      'Dire che la secrezione costitutiva richiede Ca²⁺.',
    ],
    summary: [
      'RER (sintesi proteine secretorie), REL (lipidi, detossificazione, Ca²⁺), Golgi (cis, mediale, trans, TGN).',
      'SRP lega il peptide segnale → recettore SRP → Sec61 → peptidasi del segnale.',
      'N-glicosilazione in blocco (dolicolo, Asn-X-Ser/Thr); ciclo calnexina/calreticulina con UGGT come sensore.',
      'QC: BiP e immunoglobuline; ERAD retrotraslocazione + proteasoma; UPR (IRE1/XBP1, PERK/eIF2α, ATF6).',
      'Fibrosi cistica ΔF508: CFTR trattenuto e degradato.',
      'Secrezione costitutiva (tutte le cellule) vs regolata (granuli, Ca²⁺).',
    ],
    flashcards: fc([
      ['Che cos\'è la SRP?', 'Signal Recognition Particle: ribonucleoproteina (RNA 7SL + proteine) che lega il peptide segnale, arresta la traduzione e porta il ribosoma al RE.'],
      ['Che cosa fa la peptidasi del segnale?', 'Taglia il peptide segnale N-terminale sul versante luminale del RE.'],
      ['Precursore della N-glicosilazione?', 'Glc₃Man₉GlcNAc₂ legato al dolicolo pirofosfato, trasferito in blocco dall\'OST su Asn-X-Ser/Thr.'],
      ['Che cosa fa la UGGT?', 'Riconosce le glicoproteine mal ripiegate e riaggiunge un glucosio, facendole rientrare nel ciclo della calnexina.'],
      ['Tre sensori dell\'UPR?', 'IRE1 (splicing di XBP1), PERK (fosforila eIF2α), ATF6 (taglio nel Golgi).'],
      ['Che cos\'è l\'ERAD?', 'Degradazione associata al RE: retrotraslocazione delle proteine mal ripiegate nel citosol, ubiquitinazione e degradazione proteasomica.'],
      ['Perché il CFTR ΔF508 non arriva in membrana?', 'È mal ripiegato, trattenuto dal controllo di qualità del RE e degradato via ERAD.'],
      ['Come sono trattenute le catene pesanti delle Ig nel RE?', 'Da BiP, finché non si associano alle catene leggere.'],
      ['Differenza tra secrezione costitutiva e regolata?', 'Costitutiva: continua, in tutte le cellule. Regolata: granuli accumulati e rilasciati su segnale (↑Ca²⁺) in cellule specializzate.'],
    ]),
    quiz: [
      sq('Se si aggiunge SRP a un sistema di traduzione in vitro privo di membrane del RE, la sintesi di una proteina secreta:', ['Procede normalmente', 'Si arresta dopo la sintesi del peptide segnale', 'Produce una proteina glicosilata', 'Produce una proteina più corta per taglio del segnale'], 1, 'SRP blocca l\'allungamento finché non incontra il suo recettore.', 'ragionamento'),
      sq('Una cellula trattata con tunicamicina accumula proteine non ripiegate nel RE. Quale risposta si attiva?', ['Heat shock citosolico', 'UPR', 'Mitofagia', 'Apoptosi estrinseca'], 1, 'La tunicamicina blocca la N-glicosilazione: stress del RE.', 'ragionamento'),
      mq('Quali effetti ha l\'attivazione di PERK?', ['Fosforilazione di eIF2α', 'Riduzione della sintesi proteica globale', 'Traduzione preferenziale di ATF4', 'Splicing di XBP1'], [0, 1, 2], 'Lo splicing di XBP1 è opera di IRE1.'),
      sq('Il ciclo calnexina/calreticulina riconosce glicoproteine con:', ['Tre glucosi terminali', 'Un solo glucosio terminale', 'Mannosio-6-fosfato', 'Acido sialico'], 1, 'Glc₁Man₉GlcNAc₂.', 'meccanismo'),
      sq('Il rilascio di insulina dalle cellule β è un esempio di:', ['Secrezione costitutiva', 'Secrezione regolata', 'Transcitosi', 'Autofagia'], 1, 'Granuli rilasciati su segnale (glucosio → Ca²⁺).', 'definizione'),
      oq('Perché il RE deve essere un ambiente ossidante mentre il citosol è riducente?', 'Perché nel lume del RE si formano i ponti disolfuro (con PDI ed Ero1), che stabilizzano le proteine secrete e di membrana destinate all\'ambiente extracellulare ossidante; nel citosol, ricco di glutatione ridotto, i ponti disolfuro sarebbero ridotti e quindi non si formano, mantenendo le cisteine libere per le proteine citosoliche.', 'Collega la funzione delle proteine al loro ambiente finale.'),
    ],
    oral: [
      oral('Descrivi l\'ingresso delle proteine nel RE.', "Le proteine della via secretoria iniziano la sintesi su ribosomi liberi. Quando il peptide segnale N-terminale, con un core idrofobico, emerge dal ribosoma, la SRP, ribonucleoproteina con RNA 7SL, lo lega e arresta l'allungamento. Il complesso si lega al recettore della SRP sulla membrana del RE; il ribosoma viene trasferito al traslocone Sec61 e l'idrolisi di GTP da parte di SRP e recettore ne permette il distacco e il riciclo. La traduzione riprende e la catena passa non ripiegata nel lume, dove la peptidasi del segnale taglia il peptide segnale. Le proteine transmembrana hanno sequenze di stop del trasferimento o segnali interni che vengono rilasciati lateralmente nel doppio strato, generando proteine a singolo o multiplo passaggio. Nel lume l'oligosaccaril transferasi aggiunge in blocco l'N-glicano sulle Asn in Asn-X-Ser/Thr, la PDI forma ponti disolfuro e BiP, calnexina e calreticulina assistono il ripiegamento.", ['Peptide segnale e SRP', 'Arresto della traduzione', 'Recettore SRP e GTP', 'Sec61', 'Peptidasi del segnale'], ['Proteine multipasso', 'N-glicosilazione co-traduzionale'], ['Dire che SRP taglia il segnale']),
      oral('Che cosa sono l\'UPR e l\'ERAD?', "L'ERAD è la via di degradazione delle proteine definitivamente mal ripiegate nel RE: vengono riconosciute da lectine come EDEM e OS-9 dopo la rimozione di mannosi, retrotraslocate nel citosol attraverso il complesso Hrd1, ubiquitinate, estratte da p97 e degradate dal proteasoma. L'UPR è la risposta all'accumulo di proteine mal ripiegate: BiP, sequestrata dalle proteine non ripiegate, libera tre sensori. IRE1 effettua lo splicing del mRNA di XBP1, che diventa un fattore di trascrizione per chaperon ed ERAD; PERK fosforila eIF2α, riducendo la sintesi proteica globale ma favorendo ATF4; ATF6 migra al Golgi, dove è tagliato da S1P e S2P e il suo frammento attiva geni delle chaperon nel nucleo. Se lo stress persiste, l'UPR induce apoptosi, per esempio tramite CHOP. Un esempio è la fibrosi cistica ΔF508, in cui il CFTR mal ripiegato viene degradato via ERAD.", ['ERAD: riconoscimento, retrotraslocazione, proteasoma', 'Tre sensori UPR', 'Effetti di ciascuno', 'Esito apoptotico'], ['Fibrosi cistica', 'Diabete e mieloma'], ['Dire che l\'ERAD avviene nel lume']),
    ],
  },
  {
    id: 'u5-traffico',
    unit: 5,
    title: 'Il traffico vescicolare: rivestimenti, RAB, SNARE e fosfoinositidi',
    minutes: 35,
    covers: ['5.vescicole', '5.fusione', '5.fosfoinositidi'],
    diagram: 'vesicle',
    intro:
      "Le vescicole sono \"navette\" che trasportano proteine e lipidi tra i compartimenti della via secretoria ed endocitica. Ogni trasporto richiede quattro operazioni: **selezionare il carico**, **deformare la membrana** in una vescicola, **indirizzarla** verso il bersaglio corretto e **fonderla**. Ogni tappa ha macchinari molecolari specifici.",
    sections: [
      {
        id: 'coat',
        title: 'Formazione delle vescicole e proteine di rivestimento',
        body:
          "Le **proteine di rivestimento (coat)** hanno due funzioni: **concentrare il carico** (tramite proteine adattatrici che riconoscono segnali nelle code citosoliche delle proteine di membrana o recettori del carico) e **deformare la membrana** in una gemma.\n\nTre rivestimenti principali:\n- **COPII**: dal **RE al Golgi** (trasporto anterogrado). Assemblato dalla GTPasi **Sar1** (attivata dal GEF Sec12 nella membrana del RE) che recluta **Sec23/Sec24** (Sec24 lega il carico, es. segnali diacidici DXE) e **Sec13/Sec31** (gabbia esterna).\n- **COPI**: **dal Golgi al RE** (trasporto retrogrado, recupero delle proteine residenti del RE come quelle con KDEL e KKXX) e tra cisterne del Golgi. Assemblato dalla GTPasi **Arf1** che recluta il **coatomero**.\n- **Clatrina**: dalla **membrana plasmatica** (endocitosi) e dal **TGN** verso gli endosomi. La clatrina è un **trischeletro** (3 catene pesanti + 3 leggere) che forma gabbie poliedriche. Non lega direttamente il carico: usa **proteine adattatrici** (**AP2** alla membrana plasmatica, che lega PI(4,5)P₂ e segnali YXXΦ e dileucinici; **AP1** e **GGA** al TGN, per i recettori del M6P). Il distacco della vescicola richiede la **dinamina**, una GTPasi che forma un anello attorno al collo della gemma e lo strozza idrolizzando GTP.\n\nLe **GTPasi di assemblaggio** (Sar1, Arf1) funzionano da interruttori: legate a GTP inseriscono un'elica anfipatica nella membrana e reclutano il rivestimento; l'idrolisi del GTP provoca il **disassemblaggio** del rivestimento, che deve avvenire prima della fusione (le vescicole di clatrina vengono \"spogliate\" da **Hsc70** e **auxilina**).",
        table: {
          caption: 'Rivestimenti vescicolari',
          head: ['Rivestimento', 'GTPasi', 'Percorso'],
          rows: [
            ['COPII', 'Sar1', 'RE → Golgi (anterogrado)'],
            ['COPI', 'Arf1', 'Golgi → RE (retrogrado), intra-Golgi'],
            ['Clatrina + AP2', 'Dinamina (scissione)', 'Membrana plasmatica → endosomi'],
            ['Clatrina + AP1/GGA', 'Arf1', 'TGN → endosomi'],
          ],
        },
      },
      {
        id: 'fusione',
        title: 'Attracco, ormeggio e fusione: RAB, SNARE, NSF e SNAP',
        body:
          "**1. Indirizzamento e attracco (tethering)** – proteine **RAB**: piccole GTPasi (oltre 60 nell'uomo), ognuna associata a un compartimento specifico (**Rab5** endosomi precoci, **Rab7** endosomi tardivi, **Rab11** endosomi di riciclo, **Rab1** RE-Golgi, **Rab3/27** secrezione regolata). Ancorate alla membrana tramite **geranilgeranile**; nella forma **Rab-GTP** (attivata da un **GEF** specifico) reclutano **effettori**: **proteine di attracco** (tethering) a lunghi filamenti (es. **EEA1** per Rab5, golgine) o grandi complessi multisubunità (es. HOPS, exocyst) che \"catturano\" la vescicola a distanza; motori. Le **GAP** ne stimolano l'idrolisi del GTP; il **GDI** estrae Rab-GDP dalla membrana per riciclarla. Le Rab sono \"codici d'identità\" delle membrane.\n\n**2. Ormeggio (docking) e fusione** – proteine **SNARE**:\n- **v-SNARE** sulla **vescicola** (es. **VAMP/sinaptobrevina**);\n- **t-SNARE** sulla membrana **bersaglio** (es. **sintaxina** e **SNAP-25** nella membrana presinaptica).\nLe loro eliche si avvolgono formando un **fascio di quattro eliche** (complesso *trans*-SNARE, molto stabile) che **avvicina le membrane** come una cerniera lampo, espellendo l'acqua e fornendo l'energia per la **fusione**. Le combinazioni v/t-SNARE contribuiscono alla **specificità**. Nell'esocitosi regolata la **sinaptotagmina** (sensore del Ca²⁺) e la **complessina** controllano il momento della fusione.\n\n**3. Disassemblaggio e riciclo** – **NSF e SNAP**: dopo la fusione i complessi SNARE si trovano nella stessa membrana (*cis*-SNARE) e sono inattivi. L'ATPasi **NSF** (*N-ethylmaleimide-Sensitive Factor*), reclutata dalle proteine adattatrici **α-SNAP** (*Soluble NSF Attachment Proteins*, da non confondere con SNAP-25), usa **ATP** per **separare i complessi SNARE**, che possono essere riutilizzati. Le v-SNARE tornano al compartimento d'origine tramite trasporto retrogrado.\n\n**Tossine**: le **neurotossine botulinica** e **tetanica** sono proteasi che **tagliano le SNARE** (VAMP, SNAP-25, sintaxina) bloccando il rilascio dei neurotrasmettitori (paralisi flaccida nel botulismo; spastica nel tetano perché colpisce gli interneuroni inibitori).",
        keyPoint: 'COAT seleziona e piega → RAB-GTP indirizza e aggancia (tethering) → SNARE v + t fondono → NSF + SNAP con ATP riciclano.',
      },
      {
        id: 'pip',
        title: 'Il ruolo dei fosfoinositidi',
        body:
          "Il **fosfatidilinositolo (PI)** può essere fosforilato in posizione 3, 4 e 5 dell'inositolo da **chinasi lipidiche** specifiche e defosforilato da **fosfatasi**, generando 7 fosfoinositidi diversi con **distribuzione specifica per compartimento**:\n\n- **PI4P**: Golgi (e membrana plasmatica);\n- **PI(4,5)P₂**: **membrana plasmatica** (recluta AP2 e dinamina per l'endocitosi, regola canali e actina; substrato della PLC e della PI3K);\n- **PI3P**: **endosomi precoci** (prodotto da Vps34; riconosciuto da domini **FYVE** come EEA1 e da domini PX); anche autofagosomi;\n- **PI(3,5)P₂**: endosomi tardivi/lisosomi;\n- **PI(3,4,5)P₃**: membrana plasmatica dopo attivazione di recettori (segnalazione).\n\nI fosfoinositidi agiscono come **\"etichette\" di identità** di membrana insieme alle Rab: reclutano proteine con domini di legame specifici (**PH, FYVE, PX, ENTH**), regolano formazione delle vescicole e fusione. La conversione di un fosfoinositide in un altro (es. PI(4,5)P₂ → PI4P per opera della fosfatasi **sinaptojanina** durante il distacco della vescicola, PI3P → PI(3,5)P₂ con la maturazione dell'endosoma) accompagna il **cambiamento di identità** delle membrane nel traffico.\n\nPatologie: mutazioni della fosfatasi OCRL (sindrome di Lowe), della miotubularina (miopatia miotubulare).",
      },
    ],
    steps: {
      title: 'Ciclo di una vescicola',
      items: ['Una GTPasi (Sar1/Arf1) recluta il rivestimento sulla membrana donatrice', 'Adattatori selezionano il carico; la membrana si incurva', 'Scissione (dinamina per le vescicole di clatrina)', 'Perdita del rivestimento (idrolisi di GTP / Hsc70)', 'Rab-GTP e proteine di attracco catturano la vescicola al bersaglio', 'v-SNARE e t-SNARE formano il complesso trans e fondono le membrane', 'NSF + α-SNAP (ATP) separano i complessi SNARE per il riciclo'],
    },
    examples: [
      'Analogia: il rivestimento è l\'imballaggio con l\'etichetta del contenuto; la Rab è l\'indirizzo sul pacco; le proteine di attracco sono le mani che prendono il pacco alla porta; le SNARE sono la serratura e la chiave che aprono la porta; NSF è chi rimette in ordine le chiavi.',
      'Il Botox (tossina botulinica di tipo A) taglia SNAP-25 e blocca il rilascio di acetilcolina: usato in estetica e per distonie, spasticità, emicrania.',
    ],
    deepDive:
      "La specificità del traffico non dipende da un solo elemento ma dalla **combinazione** di Rab, fosfoinositidi, proteine di attracco e SNARE (\"codice combinatorio\"). Le **Rab cascade** (es. la conversione Rab5 → Rab7 durante la maturazione degli endosomi, in cui un effettore di Rab5 recluta il GEF di Rab7) permettono a un compartimento di cambiare identità in modo ordinato.",
    links: ['u5-re-golgi', 'u5-endocitosi', 'u5-membrane', 'u6-gpcr', 'u5-trasporto'],
    mistakes: [
      'Confondere COPII (RE → Golgi) e COPI (Golgi → RE).',
      'Dire che NSF media la fusione: separa le SNARE dopo la fusione (riciclo).',
      'Confondere α-SNAP (adattatore di NSF) e SNAP-25 (t-SNARE).',
      'Dire che la clatrina lega direttamente il carico: lo fanno gli adattatori (AP).',
    ],
    summary: [
      'Rivestimenti: COPII (Sar1, RE→Golgi), COPI (Arf1, retrogrado), clatrina + AP (dinamina).',
      'Rab-GTP: identità del compartimento, reclutano proteine di attracco.',
      'SNARE v/t: complesso a 4 eliche che fonde le membrane; sinaptotagmina per il Ca²⁺.',
      'NSF + α-SNAP con ATP disassemblano le SNARE.',
      'Fosfoinositidi: PI4P Golgi, PI(4,5)P₂ membrana, PI3P endosomi precoci; domini PH, FYVE, PX.',
    ],
    flashcards: fc([
      ['Quale rivestimento media il trasporto RE → Golgi?', 'COPII (GTPasi Sar1).'],
      ['Quale rivestimento riporta le proteine KDEL al RE?', 'COPI (GTPasi Arf1).'],
      ['Ruolo della dinamina?', 'GTPasi che strozza il collo delle vescicole di clatrina (scissione).'],
      ['Che cosa fanno le proteine Rab?', 'GTPasi specifiche dei compartimenti che, attive con GTP, reclutano effettori di attracco e motori: identità e indirizzamento.'],
      ['Differenza tra v-SNARE e t-SNARE?', 'v-SNARE sulla vescicola (VAMP), t-SNARE sulla membrana bersaglio (sintaxina, SNAP-25).'],
      ['Funzione di NSF?', 'ATPasi che, con α-SNAP, separa i complessi cis-SNARE dopo la fusione.'],
      ['Quale fosfoinositide marca gli endosomi precoci?', 'PI3P, riconosciuto da domini FYVE (EEA1).'],
      ['Come agisce la tossina botulinica?', 'Proteasi che taglia le SNARE neuronali (es. SNAP-25), bloccando il rilascio di acetilcolina.'],
    ]),
    quiz: [
      sq('Un mutante di Sar1 bloccato nella forma legata a GTP causa:', ['Blocco dell\'endocitosi', 'Vescicole COPII che non perdono il rivestimento e non si fondono', 'Aumento della secrezione', 'Distacco del Golgi'], 1, 'Il disassemblaggio del rivestimento richiede idrolisi del GTP.', 'ragionamento'),
      sq('In cellule trattate con N-etilmaleimide (inibitore di NSF), la fusione delle vescicole progressivamente:', ['Aumenta', 'Si blocca perché le SNARE restano in complessi cis inattivi', 'Diventa indipendente da Rab', 'Non cambia'], 1, 'Senza riciclo, le SNARE libere si esauriscono.', 'ragionamento'),
      mq('Quali sono t-SNARE neuronali?', ['Sintaxina', 'SNAP-25', 'VAMP/sinaptobrevina', 'Sinaptotagmina'], [0, 1], 'VAMP è v-SNARE; sinaptotagmina è sensore del Ca²⁺.'),
      sq('Il PI(4,5)P₂ della membrana plasmatica è importante per:', ['Il reclutamento di AP2 e l\'endocitosi', 'La formazione di COPII', 'L\'identità degli endosomi tardivi', 'L\'import nucleare'], 0, 'AP2 lega PI(4,5)P₂.', 'meccanismo'),
      oq('Perché le cellule hanno bisogno di un trasporto retrogrado Golgi → RE?', 'Perché il trasporto anterogrado porta via dal RE anche proteine residenti (chaperon come BiP, sfuggite) e i componenti della macchina di trasporto (v-SNARE, recettori del carico, recettori KDEL). Senza recupero il RE perderebbe le sue proteine e il Golgi accumulerebbe membrane: COPI riporta indietro le proteine con KDEL (tramite il recettore KDEL) o KKXX, mantenendo l\'identità dei compartimenti.', 'Il traffico è bidirezionale per mantenere l\'equilibrio.'),
    ],
    oral: [
      oral('Descrivi la fusione delle vescicole con il compartimento bersaglio.', "La fusione di una vescicola richiede tre fasi. Nell'attracco, le Rab, piccole GTPasi specifiche di ciascun compartimento ancorate alla membrana con un gruppo geranilgeranile, nella forma legata a GTP reclutano effettori come proteine di attracco filamentose o complessi multisubunità che catturano la vescicola. Nell'ormeggio e nella fusione, le v-SNARE della vescicola, come VAMP, si associano alle t-SNARE del bersaglio, come sintaxina e SNAP-25, formando un fascio di quattro eliche che avvicina le membrane e fornisce l'energia per la fusione; nell'esocitosi regolata la sinaptotagmina rende il processo dipendente dal Ca²⁺. Dopo la fusione i complessi SNARE sono nella stessa membrana e vengono separati dall'ATPasi NSF con le proteine adattatrici α-SNAP, consumando ATP, per essere riciclati. La specificità deriva dalla combinazione di Rab, proteine di attracco, fosfoinositidi e SNARE. Le tossine botulinica e tetanica tagliano le SNARE.", ['Rab e tethering', 'SNARE v e t', 'Fascio a quattro eliche', 'NSF e SNAP'], ['Sinaptotagmina', 'Fosfoinositidi', 'Tossine'], ['Dire che NSF fonde le membrane']),
    ],
  },
  {
    id: 'u5-endocitosi',
    unit: 5,
    title: 'Endocitosi, endosomi, lisosomi e fagocitosi',
    minutes: 45,
    covers: ['5.endocitosi', '5.tf-ldl-egf', '5.endosomi', '5.m6p', '5.polarizzate', '5.fagocitosi'],
    diagram: 'endocytosis',
    intro:
      "Con l'**endocitosi** la cellula internalizza porzioni di membrana plasmatica, fluidi, nutrienti, recettori con i loro ligandi, e persino patogeni interi. Il materiale viene smistato negli **endosomi**: alcune molecole vengono riciclate in superficie, altre degradate nei **lisosomi**. La stessa via controlla la durata dei segnali dei recettori.",
    sections: [
      {
        id: 'tipi',
        title: 'Endocitosi in fase fluida e mediata da recettori',
        body:
          "- **Pinocitosi / endocitosi in fase fluida**: internalizzazione non selettiva di fluido extracellulare e soluti in piccole vescicole; continua in quasi tutte le cellule. La **macropinocitosi** forma grandi vescicole (> 0,2 µm) tramite protrusioni di membrana guidate dall'actina.\n- **Endocitosi mediata da recettori** (soprattutto **clatrina-dipendente**): **selettiva** e molto efficiente (concentra i ligandi fino a 1000 volte). I recettori, con segnali di internalizzazione nelle code citosoliche (es. **NPXY**, **YXXΦ**, dileucinici), si concentrano nelle **fossette rivestite di clatrina** grazie ad **AP2**; la fossetta si invagina, la **dinamina** la stacca, il rivestimento si perde e la vescicola si fonde con gli **endosomi precoci**.\n- Altre vie clatrina-indipendenti: **caveole** (invaginazioni a fiasco ricche di colesterolo, **caveolina**), vie dipendenti da actina.\n- **Fagocitosi**: internalizzazione di particelle grandi (> 0,5 µm) da parte di cellule specializzate.",
      },
      {
        id: 'esempi',
        title: 'Transferrina, LDL ed EGF: tre destini diversi',
        body:
          "**LDL – il recettore viene riciclato, il ligando degradato**:\nLe **LDL** (colesterolo esterificato + **ApoB-100**) si legano al **recettore delle LDL** (segnale NPXY). Dopo l'endocitosi, il **pH acido (~6) dell'endosoma precoce** fa **staccare le LDL** dal recettore. Il **recettore** torna in membrana (endosomi di riciclo), mentre le **LDL** proseguono verso i **lisosomi**, dove gli esteri del colesterolo vengono idrolizzati e il **colesterolo libero** esce (proteine NPC1/NPC2). Il colesterolo intracellulare inibisce SREBP → meno recettori LDL e meno sintesi. Difetti del recettore → **ipercolesterolemia familiare** (Brown e Goldstein, Nobel 1985); difetti di NPC1 → malattia di Niemann-Pick C.\n\n**Transferrina – sia recettore sia ligando vengono riciclati**:\nLa **transferrina con 2 Fe³⁺ (olo-transferrina)** si lega al recettore TfR1 a pH neutro. Nell'endosoma acido il **ferro si stacca** dalla transferrina (viene ridotto e trasportato nel citosol da DMT1), ma l'**apo-transferrina** (senza ferro) a pH acido **resta legata al recettore**. Il complesso viene **riciclato** in superficie, dove a pH neutro l'apo-transferrina si stacca e torna in circolo.\n\n**EGF – recettore e ligando vengono degradati (down-regulation)**:\nIl legame dell'**EGF** attiva il recettore tirosin-chinasico **EGFR**, che viene **ubiquitinato** (dall'E3 **Cbl**) e internalizzato. Nell'endosoma l'EGF **resta legato** e il recettore, riconosciuto dall'ubiquitina tramite i complessi **ESCRT**, viene incorporato nelle vescicole intraluminali dei **corpi multivescicolari** → **lisosomi**, dove viene degradato. Così il segnale proliferativo viene **spento** (down-regulation): un meccanismo di attenuazione; difetti di Cbl o mutazioni di EGFR che sfuggono alla degradazione contribuiscono a tumori. Prima della degradazione, il recettore può continuare a segnalare dagli endosomi.",
        table: {
          caption: 'Destini dopo l\'endocitosi',
          head: ['Sistema', 'Ligando', 'Recettore'],
          rows: [
            ['LDL', 'Degradato nei lisosomi', 'Riciclato'],
            ['Transferrina', 'Riciclato (apo-Tf) dopo cessione del ferro', 'Riciclato'],
            ['EGF', 'Degradato', 'Degradato (down-regulation)'],
          ],
        },
        keyPoint: 'LDL: ricicla il recettore. Transferrina: ricicla entrambi. EGF: degrada entrambi.',
      },
      {
        id: 'endosomi',
        title: 'Endosomi precoci, di riciclo, tardivi, MVB e lisosomi',
        body:
          "- **Endosomi precoci (di smistamento)**: vicino alla membrana plasmatica; **Rab5**, **PI3P**, **EEA1**; pH ~**6,0-6,5** (pompe V-ATPasi). Morfologia tubulo-vescicolare: i **tubuli** portano recettori da riciclare, la parte **vacuolare** il materiale destinato alla degradazione.\n- **Endosomi di riciclo**: **Rab11** (riciclo lento, zona perinucleare) e Rab4 (riciclo rapido); riportano recettori e membrana in superficie.\n- **Endosomi tardivi** e **corpi multivescicolari (MVB)**: perinucleari, **Rab7**, PI(3,5)P₂, pH ~**5,5**. Le proteine di membrana **ubiquitinate** vengono riconosciute dai complessi **ESCRT** (0, I, II, III) e incorporate in **vescicole intraluminali (ILV)** gemmando verso l'interno, così da essere poi esposte alle idrolasi lisosomiali. (Gli MVB possono anche fondersi con la membrana plasmatica rilasciando gli **esosomi**.) Gli endosomi tardivi ricevono gli enzimi lisosomiali dal TGN.\n- **Lisosomi**: organelli con **pH ~4,5-5**, mantenuto dalla **V-ATPasi**, contenenti **~50-60 idrolasi acide** (proteasi come catepsine, nucleasi, lipasi, glicosidasi, fosfatasi, solfatasi), attive solo a pH acido (protezione per la cellula in caso di rottura). La membrana è protetta dall'autodigestione da glicoproteine molto glicosilate (**LAMP**). Degradano materiale da **endocitosi**, **fagocitosi** e **autofagia** e rilasciano i prodotti tramite trasportatori. Sono anche un centro di segnalazione nutrizionale (mTORC1 sulla loro superficie, TFEB).\n\nLa maturazione da endosoma precoce a tardivo avviene per **conversione Rab5 → Rab7** e progressiva acidificazione.",
      },
      {
        id: 'm6p',
        title: 'Il trasporto ai lisosomi: il mannosio-6-fosfato; le malattie da accumulo',
        body:
          "Le idrolasi lisosomiali sono sintetizzate nel RER come glicoproteine solubili. Nel **cis-Golgi** vengono riconosciute (grazie a un *signal patch* di superficie) dalla **GlcNAc-fosfotransferasi**, che aggiunge un GlcNAc-fosfato al mannosio; un secondo enzima rimuove il GlcNAc esponendo il **mannosio-6-fosfato (M6P)**.\n\nNel **TGN** i **recettori del M6P** (MPR) legano gli enzimi a pH ~6,5-7 e li concentrano in vescicole di **clatrina** (adattatori **AP1** e **GGA**), che si fondono con gli **endosomi tardivi**. Al pH acido dell'endosoma gli enzimi **si staccano** dal recettore, il fosfato viene rimosso e il **recettore torna al TGN** (retromero). Gli enzimi sfuggiti alla via vengono secreti e possono essere recuperati per endocitosi tramite i recettori M6P della membrana plasmatica (base della **terapia enzimatica sostitutiva**).\n\n**Malattie da accumulo lisosomiale (LSD)**: ~70 malattie, per lo più **autosomiche recessive**, in cui la mancanza di un enzima causa **accumulo** del substrato non degradato nei lisosomi, che si ingrandiscono:\n- **Malattia delle cellule I (mucolipidosi II)**: difetto della **GlcNAc-fosfotransferasi** → nessun M6P → **tutti gli enzimi lisosomiali vengono secreti** (alti livelli nel plasma) e mancano nei lisosomi dei fibroblasti, che si riempiono di inclusioni.\n- **Tay-Sachs**: deficit di **esosaminidasi A** → accumulo di gangliosidi GM2 nei neuroni (macchia rosso ciliegia, neurodegenerazione).\n- **Gaucher**: deficit di **glucocerebrosidasi** → accumulo nei macrofagi (epatosplenomegalia, lesioni ossee); trattata con enzima ricombinante.\n- **Pompe** (glicogenosi II): deficit di α-glucosidasi acida.\n- **Mucopolisaccaridosi** (Hurler, Hunter X-linked): accumulo di glicosaminoglicani.\n- **Fabry** (X-linked): α-galattosidasi A.\n- **Niemann-Pick** A/B (sfingomielinasi) e C (NPC1, trasporto del colesterolo).",
      },
      {
        id: 'polarizzate',
        title: "Endocitosi nelle cellule polarizzate e transcitosi",
        body:
          "Negli **epiteli** la membrana plasmatica ha due domini separati dalle **giunzioni strette**: **apicale** (verso il lume) e **basolaterale**. Ogni dominio ha i suoi endosomi precoci, che convergono in un **endosoma di riciclo comune**, dove le proteine vengono nuovamente smistate grazie a segnali di smistamento (es. segnali basolaterali con tirosina riconosciuti da AP1B; segnali apicali come ancore GPI e glicani).\n\n**Transcitosi**: trasporto di macromolecole **attraverso** la cellula epiteliale, da un dominio all'altro, tramite endocitosi su un lato ed esocitosi sull'altro.\n\n**Esempio delle immunoglobuline**:\n- **IgA secretorie**: il **recettore polimerico delle immunoglobuline (pIgR)** sul lato **basolaterale** delle cellule epiteliali (intestino, ghiandole) lega le IgA dimeriche prodotte dalle plasmacellule della lamina propria; il complesso viene endocitato e trasportato al lato **apicale**, dove il recettore viene **tagliato**: il suo frammento extracellulare (**componente secretoria**) resta legato alle IgA e le protegge dalle proteasi nel lume (IgA secretorie del latte, della saliva, del muco intestinale).\n- **IgG materne**: nel neonato (intestino dei roditori) e nella **placenta** (sinciziotrofoblasto) il recettore **FcRn** lega le IgG a pH acido negli endosomi e le trasporta al versante fetale, dove a pH neutro le rilascia → **immunità passiva** del feto. FcRn prolunga anche l'emivita delle IgG nell'adulto proteggendole dalla degradazione lisosomiale.",
      },
      {
        id: 'fagocitosi',
        title: 'La fagocitosi e le sue funzioni',
        body:
          "Internalizzazione di **particelle grandi** (batteri, cellule apoptotiche, detriti) da parte di **fagociti professionali**: **macrofagi**, **neutrofili**, cellule dendritiche. È un processo **attivo, mediato da recettori** e **dipendente dall'actina** (non dalla clatrina).\n\nFasi:\n1. **Riconoscimento** tramite recettori: **recettori Fc** (particelle opsonizzate da IgG), **recettori del complemento** (C3b), recettori **scavenger**, recettori per mannosio, **TLR** (segnali di pericolo); per le cellule apoptotiche, recettori per la **fosfatidilserina** esposta.\n2. **Formazione di pseudopodi** guidata dall'**actina** (Rac, Cdc42, Arp2/3, PI3K) che avvolgono la particella in modo \"a cerniera\".\n3. Chiusura del **fagosoma**.\n4. **Maturazione** e fusione con endosomi tardivi e **lisosomi** → **fagolisosoma**, acidificazione e digestione; nei neutrofili e macrofagi la **NADPH ossidasi** produce specie reattive dell'ossigeno (**burst respiratorio**) per uccidere i microbi (difetto → malattia granulomatosa cronica).\n\n**Funzioni**: difesa contro i patogeni (immunità innata), **presentazione dell'antigene** ai linfociti T (cellule dendritiche, macrofagi), **eliminazione delle cellule apoptotiche** (*efferocitosi*, senza infiammazione) e dei globuli rossi senescenti (macrofagi della milza), rimodellamento dei tessuti. Nei protozoi (amebe) è un modo per nutrirsi.\n\nAlcuni patogeni sfuggono: *Mycobacterium tuberculosis* impedisce la fusione del fagosoma con i lisosomi.",
      },
    ],
    steps: {
      title: 'Endocitosi mediata da recettori',
      items: ['Il ligando lega il recettore', 'AP2 riconosce la coda del recettore e PI(4,5)P₂; la clatrina forma la fossetta', 'La dinamina stacca la vescicola', 'Il rivestimento si perde', 'Fusione con l\'endosoma precoce (Rab5, pH ~6)', 'Smistamento: riciclo (Rab4/Rab11) o degradazione', 'Maturazione a endosoma tardivo/MVB (Rab7, ESCRT)', 'Fusione con il lisosoma e digestione'],
    },
    examples: [
      "Analogia: l'endosoma precoce è un ufficio smistamento: i \"camion\" (recettori) tornano al deposito per un nuovo carico, mentre la merce (ligandi) va al magazzino di riciclaggio (lisosoma) — salvo eccezioni come la transferrina.",
      'Le statine abbassano il colesterolo intracellulare → attivano SREBP → più recettori LDL → maggior captazione di LDL dal sangue.',
      'Nella malattia di Gaucher si somministra glucocerebrosidasi ricombinante modificata per esporre mannosio, così da essere captata dai macrofagi.',
    ],
    deepDive:
      "I lisosomi non sono solo \"inceneritori\": il fattore di trascrizione **TFEB**, che in condizioni di nutrienti abbondanti è fosforilato da mTORC1 sulla superficie lisosomiale e trattenuto nel citoplasma, quando i nutrienti scarseggiano entra nel nucleo e attiva il programma **CLEAR**, aumentando la biogenesi dei lisosomi e l'autofagia. È un bersaglio terapeutico per le malattie da accumulo e neurodegenerative.",
    links: ['u5-traffico', 'u5-autofagia', 'u6-rtk', 'u5-nucleo', 'u6-giunzioni', 'u3-folding-degradazione'],
    mistakes: [
      'Dire che il recettore delle LDL viene degradato: viene riciclato; le LDL sono degradate.',
      'Dire che l\'apo-transferrina si stacca nell\'endosoma: resta legata al recettore a pH acido.',
      'Confondere la malattia delle cellule I (difetto del M6P: tutti gli enzimi secreti) con una singola LSD.',
      'Dire che la fagocitosi dipende dalla clatrina: dipende dall\'actina.',
      'Dire che il pIgR torna indietro: viene tagliato e il frammento diventa componente secretoria.',
    ],
    summary: [
      'Pinocitosi, macropinocitosi, endocitosi mediata da recettori (clatrina, AP2, dinamina), caveole, fagocitosi.',
      'LDL (recettore riciclato), transferrina (entrambi riciclati), EGF (entrambi degradati).',
      'Endosomi precoci (Rab5, pH 6), di riciclo (Rab11), tardivi/MVB (Rab7, ESCRT), lisosomi (pH 4,5-5).',
      'M6P aggiunto nel cis-Golgi, recettori M6P nel TGN; malattie da accumulo (cellule I, Tay-Sachs, Gaucher).',
      'Cellule polarizzate e transcitosi: pIgR (IgA secretorie), FcRn (IgG materne).',
      'Fagocitosi: actina, fagolisosoma, burst respiratorio; difesa, presentazione antigenica, apoptotiche.',
    ],
    flashcards: fc([
      ['Che cosa succede al recettore delle LDL dopo l\'endocitosi?', 'Le LDL si staccano a pH acido e vanno ai lisosomi; il recettore viene riciclato in membrana.'],
      ['Perché la transferrina viene riciclata?', 'Al pH acido dell\'endosoma il ferro si stacca ma l\'apo-transferrina resta legata al recettore e torna in superficie, dove si stacca a pH neutro.'],
      ['Che cos\'è la down-regulation dell\'EGFR?', 'Dopo il legame dell\'EGF, il recettore viene ubiquitinato, internalizzato e degradato nei lisosomi con il ligando, spegnendo il segnale.'],
      ['Dove e come si aggiunge il M6P?', 'Nel cis-Golgi: la GlcNAc-fosfotransferasi aggiunge GlcNAc-P al mannosio, poi il GlcNAc viene rimosso.'],
      ['Che cos\'è la malattia delle cellule I?', 'Difetto della GlcNAc-fosfotransferasi: gli enzimi lisosomiali non ricevono il M6P e vengono secreti.'],
      ['Ruolo degli ESCRT?', 'Riconoscono proteine di membrana ubiquitinate e le incorporano nelle vescicole intraluminali dei corpi multivescicolari.'],
      ['Che cos\'è la transcitosi? Esempio?', 'Trasporto di macromolecole attraverso una cellula polarizzata; es. IgA tramite pIgR (basolaterale → apicale).'],
      ['Marcatori Rab di endosomi precoci, tardivi, di riciclo?', 'Rab5, Rab7, Rab11 (e Rab4 per il riciclo rapido).'],
      ['pH dei lisosomi e come è mantenuto?', 'Circa 4,5-5; dalla V-ATPasi che pompa H⁺.'],
    ]),
    quiz: [
      sq('Un paziente con ipercolesterolemia familiare omozigote ha recettori LDL privi del segnale NPXY. Le LDL:', ['Non legano il recettore', 'Legano il recettore ma non vengono internalizzate', 'Vengono internalizzate e non degradate', 'Vengono degradate più rapidamente'], 1, 'Il recettore non si concentra nelle fossette rivestite.', 'ragionamento'),
      sq('Nella malattia delle cellule I, gli enzimi lisosomiali nel plasma sono:', ['Bassi', 'Elevati', 'Normali', 'Assenti'], 1, 'Senza M6P vengono secreti.', 'ragionamento'),
      mq('Quali affermazioni sulla fagocitosi sono vere?', ['Dipende dall\'actina', 'Richiede recettori specifici', 'Porta alla formazione del fagolisosoma', 'È mediata da COPII'], [0, 1, 2], 'COPII è del trasporto RE-Golgi.'),
      sq('L\'EGF e il suo recettore dopo l\'internalizzazione:', ['Sono riciclati entrambi', 'Il recettore è riciclato, l\'EGF degradato', 'Sono degradati entrambi nei lisosomi', 'Restano negli endosomi precoci'], 2, 'Down-regulation.', 'confronto'),
      sq('L\'IgA secretoria contiene un frammento:', ['Del recettore LDL', 'Del pIgR (componente secretoria)', 'Della transferrina', 'Di FcRn'], 1, 'Il pIgR viene tagliato al lato apicale.', 'definizione'),
      oq('Perché la terapia enzimatica sostitutiva funziona per alcune malattie lisosomiali?', 'Perché l\'enzima ricombinante, se porta M6P (o mannosio per i macrofagi), viene captato dalle cellule tramite i recettori M6P (o del mannosio) della membrana plasmatica, internalizzato per endocitosi e consegnato agli endosomi tardivi/lisosomi, dove sostituisce l\'enzima mancante. Il limite è il passaggio della barriera ematoencefalica per le forme neurologiche.', 'Sfrutta la via di recupero endocitico.'),
    ],
    oral: [
      oral('Confronta l\'endocitosi di LDL, transferrina ed EGF.', "Tutti e tre i ligandi vengono internalizzati per endocitosi mediata da recettori in vescicole di clatrina con AP2 e dinamina e arrivano agli endosomi precoci, a pH circa 6. Le LDL, legate al recettore LDL tramite ApoB-100, si staccano a pH acido: il recettore viene riciclato in membrana, mentre le LDL raggiungono i lisosomi dove gli esteri del colesterolo sono idrolizzati e il colesterolo libero regola SREBP. La transferrina carica di ferro si lega al suo recettore; nell'endosoma il ferro si libera, ma l'apo-transferrina resta legata al recettore a pH acido e viene riciclata con esso, staccandosi in superficie a pH neutro. L'EGF attiva l'EGFR, che viene ubiquitinato da Cbl, internalizzato e, tramite ESCRT, inserito nelle vescicole intraluminali dei corpi multivescicolari e degradato nei lisosomi insieme al ligando: è la down-regulation, che spegne il segnale proliferativo.", ['Via comune clatrina-dipendente', 'LDL: recettore riciclato', 'Transferrina: entrambi riciclati', 'EGF: entrambi degradati', 'Ruolo del pH'], ['Ubiquitina ed ESCRT', 'SREBP e statine', 'Ipercolesterolemia familiare'], ['Invertire i destini']),
      oral('Come vengono indirizzati gli enzimi ai lisosomi?', "Gli enzimi lisosomiali sono glicoproteine sintetizzate nel RER e N-glicosilate. Nel cis-Golgi la GlcNAc-fosfotransferasi riconosce un signal patch della loro superficie e aggiunge GlcNAc-fosfato a residui di mannosio; un secondo enzima rimuove il GlcNAc esponendo il mannosio-6-fosfato. Nel TGN i recettori del M6P legano gli enzimi e li concentrano in vescicole di clatrina con adattatori AP1 e GGA, che li portano agli endosomi tardivi. Il pH acido fa staccare gli enzimi, il fosfato viene rimosso e i recettori tornano al TGN. Gli enzimi secreti per errore possono essere recuperati dai recettori M6P di membrana. Nella malattia delle cellule I il difetto della fosfotransferasi fa secernere tutti gli enzimi; i difetti di singoli enzimi causano malattie da accumulo come Tay-Sachs e Gaucher.", ['Aggiunta di M6P nel cis-Golgi', 'Recettori M6P nel TGN', 'Rilascio a pH acido e riciclo', 'Malattie'], ['Recupero dalla membrana', 'Terapia enzimatica'], ['Dire che il M6P si aggiunge nel RE']),
    ],
  },
  {
    id: 'u5-autofagia',
    unit: 5,
    title: "L'autofagia",
    minutes: 25,
    covers: ['5.autofagia', '5.mitofagia'],
    intro:
      "L'**autofagia** (\"mangiare se stessi\") è la via con cui la cellula degrada nei lisosomi **componenti propri**: proteine a lunga vita, aggregati, organelli danneggiati, patogeni intracellulari. Serve a riciclare nutrienti durante il digiuno e a mantenere la qualità del citoplasma. Yoshinori Ohsumi ha ricevuto il Nobel nel 2016 per averne chiarito i meccanismi (geni **ATG**).",
    sections: [
      {
        id: 'tipi',
        title: 'Tre tipi di autofagia',
        body:
          "**1. Macroautofagia** (la più studiata, spesso chiamata semplicemente \"autofagia\"):\n- **Induzione**: con nutrienti scarsi o stress, **mTORC1 viene inibito** (e l'**AMPK** attivata dal basso ATP) → si attiva il complesso chinasico **ULK1** (Atg1).\n- **Nucleazione**: il complesso **PI3K di classe III (Vps34-Beclina 1)** produce **PI3P** su domini del RE (omegasomi) → si forma il **fagoforo** (membrana di isolamento a forma di coppa).\n- **Allungamento**: due sistemi di coniugazione simili all'ubiquitina: **ATG12-ATG5-ATG16L1** e **LC3 (ATG8)**, che viene coniugata alla **fosfatidiletanolammina** (LC3-I → **LC3-II**, marcatore dell'autofagosoma). Il fagoforo si espande e avvolge porzioni di citoplasma.\n- **Chiusura**: si forma l'**autofagosoma**, vescicola a **doppia membrana**.\n- **Fusione** con i lisosomi (SNARE come sintaxina 17) → **autolisosoma** → degradazione e rilascio di amminoacidi, lipidi e zuccheri nel citosol tramite trasportatori.\nPuò essere **non selettiva** (in massa, nel digiuno) o **selettiva**, grazie a **recettori** (p62/SQSTM1, NBR1, optineurina, NDP52) che riconoscono carichi ubiquitinati e legano LC3 tramite motivi **LIR**: mitofagia, aggrefagia, xenofagia (batteri), ERfagia, pexofagia, lipofagia.\n\n**2. Microautofagia**: il **lisosoma (o endosoma tardivo)** stesso **invagina** la propria membrana e ingloba direttamente piccole porzioni di citoplasma (meccanismo ESCRT-dipendente nei mammiferi).\n\n**3. Autofagia mediata da chaperon (CMA)**: **selettiva per singole proteine** solubili che contengono un motivo **KFERQ**. La chaperon **Hsc70** le riconosce e le porta al recettore lisosomiale **LAMP-2A**, che oligomerizza e le **trasloca una per una, non ripiegate**, attraverso la membrana del lisosoma (con Hsc70 luminale). Non coinvolge vescicole. Attivata dal digiuno prolungato e dallo stress ossidativo.",
        table: {
          caption: 'Confronto dei tipi di autofagia',
          head: ['', 'Macroautofagia', 'Microautofagia', 'CMA'],
          rows: [
            ['Vescicola', 'Autofagosoma (doppia membrana)', 'Invaginazione del lisosoma', 'Nessuna'],
            ['Carico', 'Organelli, aggregati, citoplasma', 'Piccole porzioni di citosol', 'Proteine con KFERQ'],
            ['Molecole chiave', 'ULK1, Beclina 1/Vps34, ATG5, LC3', 'ESCRT', 'Hsc70, LAMP-2A'],
          ],
        },
      },
      {
        id: 'mitofagia',
        title: "L'esempio della mitofagia",
        body:
          "Eliminazione selettiva dei **mitocondri danneggiati o in eccesso**.\n\n**Via PINK1-Parkina**:\n1. In un mitocondrio **sano**, la chinasi **PINK1** viene importata (via TOM/TIM23, grazie al potenziale di membrana) e **degradata** continuamente → livelli bassi.\n2. In un mitocondrio **danneggiato** che **perde il potenziale di membrana**, PINK1 non può essere importata e si **accumula sulla membrana esterna**, dove si autofosforila e **fosforila l'ubiquitina** (Ser65) e la **Parkina**.\n3. La **Parkina** (ubiquitina ligasi E3 citosolica) viene così reclutata e attivata: **ubiquitina** molte proteine della membrana esterna (es. **mitofusine**, che vengono degradate impedendo la rifusione con la rete, e VDAC).\n4. Le catene di ubiquitina (fosforilate) vengono riconosciute da **recettori autofagici** (optineurina, NDP52, p62) che legano **LC3**: il mitocondrio viene avvolto da un autofagosoma e degradato.\nLa **fissione** (Drp1) è un passaggio preparatorio che isola la porzione danneggiata.\n\nAltre vie: recettori sulla membrana mitocondriale esterna come **NIX/BNIP3** (eliminazione dei mitocondri durante la maturazione dei **reticolociti**) e FUNDC1 (ipossia).\n\nMutazioni di **PINK1** e **PRKN** (Parkina) causano forme **autosomiche recessive** di **malattia di Parkinson** a esordio precoce: i neuroni dopaminergici accumulano mitocondri disfunzionali.",
      },
      {
        id: 'alterazioni',
        title: 'Conseguenze delle alterazioni della via autofagica',
        body:
          "- **Neurodegenerazione**: i neuroni, che non si dividono, dipendono dall'autofagia per eliminare aggregati. Topi senza Atg5 o Atg7 nei neuroni sviluppano inclusioni ubiquitinate e degenerazione. Alterazioni in **Parkinson** (PINK1, Parkina, LRRK2), **Huntington**, **Alzheimer**, **SLA** (optineurina, p62, TBK1, C9orf72).\n- **Cancro**: ruolo **duplice**. Come **oncosoppressore** nelle fasi iniziali (elimina mitocondri danneggiati e ROS, limita l'instabilità genomica: **BECN1** è deleto in molti tumori mammari e ovarici); come **promotore** nei tumori avanzati, perché aiuta le cellule tumorali a sopravvivere a ipossia e carenza di nutrienti e alla chemioterapia.\n- **Infezioni**: la **xenofagia** elimina batteri intracellulari (Salmonella, Mycobacterium); alcuni patogeni la bloccano o la sfruttano.\n- **Malattie infiammatorie**: varianti di **ATG16L1** e IRGM predispongono al **morbo di Crohn**.\n- **Malattie muscolari e cardiache**: malattia di Danon (LAMP-2), miopatie vacuolari.\n- **Metabolismo e invecchiamento**: l'autofagia declina con l'età; la **restrizione calorica** e la **rapamicina** (inibitore di mTORC1) la stimolano e allungano la vita in molti modelli.",
      },
    ],
    steps: {
      title: 'Le tappe della macroautofagia',
      items: ['Digiuno/stress: mTORC1 inibito, AMPK attiva', 'Attivazione del complesso ULK1', 'Vps34-Beclina 1 produce PI3P: nucleazione del fagoforo', 'Coniugazione ATG12-ATG5-ATG16L1 e lipidazione di LC3', 'Allungamento e chiusura: autofagosoma a doppia membrana', 'Fusione con il lisosoma (autolisosoma)', 'Degradazione e riciclo dei nutrienti'],
    },
    examples: [
      'Analogia: la macroautofagia è un camion della raccolta rifiuti che carica interi mobili rotti (organelli); la CMA è un portiere che fa entrare uno alla volta solo i pacchi con il codice giusto (KFERQ).',
      'Durante il digiuno notturno il fegato attiva l\'autofagia per fornire amminoacidi alla gluconeogenesi.',
    ],
    deepDive:
      "**mTORC1** è il principale integratore: con abbondanza di amminoacidi (sensori lisosomiali), fattori di crescita (via PI3K-Akt) ed energia, mTORC1 è attivo sulla superficie lisosomiale, fosforila ULK1 (inibendolo) e TFEB (trattenendolo nel citoplasma). In assenza di nutrienti mTORC1 si spegne: ULK1 si attiva e TFEB entra nel nucleo aumentando i geni autofagici e lisosomiali. Crescita e autofagia sono quindi controllate in modo opposto dallo stesso interruttore.",
    links: ['u5-endocitosi', 'u5-mitocondri', 'u3-folding-degradazione', 'u7-apoptosi', 'u6-rtk'],
    mistakes: [
      'Dire che l\'autofagosoma ha una sola membrana: ne ha due.',
      'Confondere autofagia (componenti propri) con fagocitosi (materiale esterno).',
      'Dire che la CMA usa vescicole: trasloca proteine singole attraverso LAMP-2A.',
      'Pensare che PINK1 si accumuli sui mitocondri sani.',
      'Considerare l\'autofagia solo come "morte cellulare": è soprattutto un meccanismo di sopravvivenza.',
    ],
    summary: [
      'Macroautofagia: ULK1, Vps34-Beclina 1 (PI3P), ATG5-ATG12, LC3-II, autofagosoma a doppia membrana.',
      'Microautofagia: invaginazione del lisosoma.',
      'CMA: KFERQ, Hsc70, LAMP-2A, traslocazione diretta.',
      'Mitofagia: PINK1 si accumula sui mitocondri depolarizzati, recluta Parkina; recettori legano LC3.',
      'Alterazioni: neurodegenerazione (Parkinson), cancro (ruolo duplice), Crohn, infezioni.',
    ],
    flashcards: fc([
      ['Tre tipi di autofagia?', 'Macroautofagia, microautofagia, autofagia mediata da chaperon (CMA).'],
      ['Marcatore dell\'autofagosoma?', 'LC3-II (LC3 coniugata alla fosfatidiletanolammina).'],
      ['Chi inibisce l\'autofagia in presenza di nutrienti?', 'mTORC1, fosforilando ULK1.'],
      ['Come funziona la CMA?', 'Hsc70 riconosce proteine con motivo KFERQ e le porta a LAMP-2A, che le trasloca nel lisosoma.'],
      ['Ruolo di PINK1 e Parkina?', 'PINK1 si accumula sui mitocondri depolarizzati, fosforila ubiquitina e Parkina; Parkina ubiquitina le proteine della membrana esterna marcandoli per la mitofagia.'],
      ['Mutazioni di PINK1/Parkina causano?', 'Forme autosomiche recessive di Parkinson a esordio precoce.'],
      ['Doppio ruolo dell\'autofagia nel cancro?', 'Oncosoppressore nelle fasi iniziali; promuove la sopravvivenza dei tumori avanzati.'],
    ]),
    quiz: [
      sq('In cellule trattate con rapamicina, l\'autofagia:', ['Si riduce', 'Aumenta', 'Non cambia', 'Si sposta nel nucleo'], 1, 'La rapamicina inibisce mTORC1, che sopprime l\'autofagia.', 'ragionamento'),
      sq('PINK1 si accumula sulla membrana esterna dei mitocondri:', ['Sani con alto potenziale', 'Depolarizzati/danneggiati', 'In mitosi', 'Durante la fusione'], 1, 'Senza potenziale non viene importata e degradata.', 'meccanismo'),
      mq('Quali molecole partecipano alla macroautofagia?', ['ULK1', 'Beclina 1', 'LC3', 'LAMP-2A come traslocatore'], [0, 1, 2], 'LAMP-2A media la CMA.'),
      sq('Un autofagosoma si distingue da un endosoma perché:', ['Ha pH più acido', 'Ha una doppia membrana', 'Contiene M6P', 'Ha la clatrina'], 1, 'Deriva dal fagoforo che avvolge il carico.', 'confronto'),
      oq('Perché i neuroni sono particolarmente vulnerabili ai difetti di autofagia?', 'Perché sono cellule post-mitotiche e a lunga vita: non possono "diluire" aggregati e organelli danneggiati con la divisione cellulare. Inoltre hanno lunghi assoni con mitocondri lontani dal corpo cellulare e un alto fabbisogno energetico; per mantenere la proteostasi e la qualità mitocondriale dipendono dall\'autofagia (e dalla mitofagia).', 'Ragiona su divisione e longevità cellulare.'),
    ],
    oral: [
      oral("Descrivi l'autofagia e i suoi tipi.", "L'autofagia è la degradazione lisosomiale di componenti cellulari. La macroautofagia è indotta da carenza di nutrienti o stress: l'inibizione di mTORC1 e l'attivazione di AMPK attivano il complesso ULK1; il complesso Vps34-Beclina 1 produce PI3P e nuclea il fagoforo su domini del RE; i sistemi di coniugazione ATG12-ATG5-ATG16L1 e LC3, lipidata con fosfatidiletanolammina, ne consentono l'espansione. Il fagoforo si chiude in un autofagosoma a doppia membrana che si fonde con il lisosoma, dove il contenuto viene degradato e i nutrienti riciclati. Può essere selettiva grazie a recettori come p62 che legano carichi ubiquitinati e LC3. La microautofagia consiste nell'invaginazione diretta della membrana lisosomiale. L'autofagia mediata da chaperon riconosce, tramite Hsc70, proteine con motivo KFERQ e le trasloca attraverso LAMP-2A. Un esempio selettivo è la mitofagia mediata da PINK1 e Parkina. Alterazioni dell'autofagia sono legate a Parkinson, cancro, Crohn e infezioni.", ['mTORC1 e ULK1', 'Fagoforo e PI3P', 'LC3 e autofagosoma', 'Micro e CMA', 'Mitofagia'], ['Recettori selettivi', 'Patologie', 'TFEB'], ['Confondere con la fagocitosi']),
    ],
  },
  {
    id: 'u5-microtubuli',
    unit: 5,
    title: 'Microtubuli, centrosoma, motori, ciglia e flagelli',
    minutes: 45,
    covers: ['5.microtubuli', '5.centrosoma', '5.map', '5.ciglia'],
    diagram: 'cytoskeleton',
    intro:
      "Il **citoscheletro** è una rete di filamenti proteici che dà forma alla cellula, organizza il citoplasma, permette il movimento e la divisione. Ha tre componenti: **microtubuli**, **microfilamenti di actina** e **filamenti intermedi**. I microtubuli sono i più spessi e funzionano come **binari** per il trasporto e come **fuso** per separare i cromosomi.",
    sections: [
      {
        id: 'struttura',
        title: 'Struttura dei microtubuli',
        body:
          "Cilindri cavi di **~25 nm** di diametro, formati da eterodimeri di **α-tubulina e β-tubulina**. I dimeri si associano testa-coda formando **protofilamenti**; **13 protofilamenti** affiancati formano la parete del tubulo.\n\nSono **polarizzati**:\n- estremità **più (+)**, con la **β-tubulina** esposta: cresce e si accorcia rapidamente; di solito verso la periferia cellulare;\n- estremità **meno (−)**, con l'**α-tubulina** esposta: più lenta; di solito ancorata al **centrosoma**.\n\nEntrambe le tubuline legano **GTP**: il GTP dell'α-tubulina non viene mai idrolizzato (sito non scambiabile); quello della **β-tubulina** viene **idrolizzato a GDP** poco dopo l'aggiunta del dimero al polimero.\n\nFunzioni: trasporto intracellulare di vescicole e organelli, posizionamento degli organelli (Golgi vicino al centrosoma, RE esteso), **fuso mitotico**, ciglia e flagelli, forma e polarità cellulare (assoni).",
      },
      {
        id: 'dinamica',
        title: 'Formazione, allungamento e accorciamento: il ruolo del GTP',
        body:
          "**Nucleazione**: la formazione di un nuovo microtubulo è lenta e sfavorita; in vivo avviene sui **complessi γTuRC** (vedi sotto).\n\n**Instabilità dinamica** (Mitchison e Kirschner): ogni microtubulo alterna fasi di **crescita** lenta e **accorciamento** rapido, con transizioni improvvise: **catastrofe** (crescita → depolimerizzazione) e **salvataggio** (rescue).\n\n**Ruolo del GTP – il cappuccio di GTP**:\n- i dimeri legati a **GTP** hanno conformazione **diritta** e si legano bene al polimero;\n- dopo l'incorporazione, la β-tubulina **idrolizza il GTP a GDP**; la tubulina-GDP tende ad assumere una conformazione **curva** e il reticolo accumula tensione;\n- finché la crescita è più veloce dell'idrolisi, all'estremità + rimane un **cappuccio di tubulina-GTP** che stabilizza il tubulo;\n- se l'aggiunta rallenta e l'idrolisi \"raggiunge\" l'estremità, il cappuccio si perde: i protofilamenti di tubulina-GDP si **incurvano verso l'esterno** (\"a corna di montone\") e il microtubulo si **depolimerizza rapidamente** (catastrofe).\n\nL'instabilità dinamica permette ai microtubuli di **\"esplorare\"** il citoplasma e di essere **stabilizzati selettivamente** quando incontrano strutture specifiche (es. cinetocori in mitosi, corteccia cellulare).\n\n**Treadmilling**: aggiunta all'estremità + e perdita all'estremità − a velocità uguali (più tipico dell'actina).\n\n**Farmaci**: **colchicina** (lega i dimeri e impedisce la polimerizzazione; usata nella gotta), **vinblastina/vincristina** (alcaloidi della Vinca, depolimerizzanti), **taxolo/paclitaxel** (**stabilizza** i microtubuli impedendo la depolimerizzazione). Tutti bloccano la mitosi e sono usati come chemioterapici.",
        keyPoint: 'Tubulina-GTP = stabile (cappuccio); tubulina-GDP = instabile. Perdita del cappuccio → catastrofe.',
      },
      {
        id: 'centrosoma',
        title: 'Il centrosoma e il complesso γTuRC',
        body:
          "Il **centrosoma** è il principale **centro organizzatore dei microtubuli (MTOC)** nelle cellule animali, vicino al nucleo. È formato da **due centrioli** disposti **ortogonalmente**, immersi nel **materiale pericentriolare (PCM)**.\n\n- Ogni **centriolo** è un cilindro di **9 triplette di microtubuli** (struttura \"9 × 3 + 0\"), lungo ~0,5 µm. Il centriolo \"madre\" ha appendici distali che gli permettono di ancorarsi alla membrana e diventare **corpo basale** di un ciglio primario.\n- Il **PCM** contiene i **complessi ad anello della γ-tubulina (γTuRC)**: la **γ-tubulina** e proteine accessorie (GCP2-6) formano un **anello a 13 subunità** che funge da **stampo** (template) per i 13 protofilamenti e **nuclea** i microtubuli, **coprendo l'estremità −**. Le estremità + crescono verso la periferia.\n- Il centrosoma si **duplica** una sola volta per ciclo, a partire dalla **fase S** (chinasi PLK4), così che in mitosi ci siano due centrosomi che organizzano i due poli del fuso.\n\nNelle cellule vegetali e in molti oociti non ci sono centrioli: i microtubuli sono nucleati da γTuRC in altri siti. Esistono anche MTOC non centrosomiali (Golgi, cromatina mitotica tramite Ran-GTP, microtubuli preesistenti tramite augmina).\n\nAnomalie del numero di centrosomi (amplificazione) sono frequenti nei tumori e causano fusi multipolari e aneuploidia.",
      },
      {
        id: 'map',
        title: 'Proteine associate ai microtubuli (MAP): motrici e non motrici',
        body:
          "**MAP non motrici** (strutturali e regolatrici):\n- **stabilizzanti**: **MAP2** (dendriti), **tau** (assoni) – legano la superficie, favoriscono l'assemblaggio e formano fasci; la **tau iperfosforilata** si stacca e forma grovigli neurofibrillari nell'**Alzheimer**; MAP4 in tessuti non neuronali;\n- **+TIP** (proteine dell'estremità +, es. **EB1**, CLIP-170) che seguono l'estremità in crescita e la collegano a strutture cellulari;\n- **destabilizzanti**: **catastrofina** (chinesina-13/MCAK, che curva i protofilamenti all'estremità), **stathmina** (sequestra dimeri), **katanina** (taglia i microtubuli);\n- **XMAP215** (polimerasi che accelera la crescita).\n\n**MAP motrici** – convertono l'energia dell'**ATP** in movimento lungo i microtubuli:\n- **Chinesine**: la maggior parte si muove verso l'estremità **più (+)**, cioè dal centro alla **periferia** (**trasporto anterogrado** negli assoni). La chinesina-1 convenzionale ha **due teste motrici** che \"camminano\" alternandosi (*hand-over-hand*, passi di 8 nm, uno per ATP), un collo, e una **coda** che lega il carico (tramite catene leggere o adattatori). Eccezioni: chinesina-14 verso −; chinesina-13 depolimerizzante; chinesine mitotiche (chinesina-5/Eg5 che separa i poli del fuso).\n- **Dineine**: si muovono verso l'estremità **meno (−)**, cioè verso il **centro/centrosoma** (**trasporto retrogrado**). Enormi complessi (~1,5 MDa) con domini motori AAA+ ad anello. La **dineina citoplasmatica** trasporta vescicole, endosomi, lisosomi, virus verso il nucleo, posiziona il Golgi e il fuso; ha bisogno del complesso adattatore **dinattina** (e di adattatori come BICD2). La **dineina assonemale** muove ciglia e flagelli.\n\n**Esempi di alterazioni delle dineine citoplasmatiche**:\n- mutazioni di **LIS1** (regolatore della dineina) → **lissencefalia** (cervello liscio per difetto della migrazione neuronale);\n- mutazioni di **DYNC1H1** (catena pesante) → **atrofia muscolare spinale a predominanza degli arti inferiori (SMA-LED)**, neuropatia di Charcot-Marie-Tooth 2O, malformazioni corticali;\n- mutazioni di **DCTN1** (p150Glued della dinattina) → malattia del motoneurone, sindrome di Perry (parkinsonismo);\n- difetti del trasporto retrogrado assonale contribuiscono alla SLA.",
        table: {
          caption: 'Chinesine vs dineine',
          head: ['', 'Chinesine (la maggior parte)', 'Dineine'],
          rows: [
            ['Direzione', 'Verso + (periferia)', 'Verso − (centro)'],
            ['Trasporto assonale', 'Anterogrado', 'Retrogrado'],
            ['Dimensioni', 'Relativamente piccole', 'Enormi complessi'],
            ['Adattatori', 'Catene leggere, adattatori vari', 'Dinattina, BICD2'],
            ['Esempi', 'Vescicole verso le sinapsi, RE', 'Endosomi verso i lisosomi, Golgi, virus verso il nucleo, ciglia (assonemali)'],
          ],
        },
      },
      {
        id: 'ciglia',
        title: 'Ciglia e flagelli',
        body:
          "Estensioni della membrana plasmatica sostenute da un **assonema** di microtubuli, che si origina da un **corpo basale** (centriolo modificato, 9 triplette).\n\n**Assonema mobile \"9 + 2\"**: **9 doppiette** periferiche (un tubulo A completo di 13 protofilamenti + un tubulo B incompleto di 10-11) attorno a **2 microtubuli centrali** singoli. Le doppiette portano **bracci di dineina assonemale** (interni ed esterni) e sono collegate da **nexina** (complesso regolatore nexina-dineina) e da **raggi radiali** verso la coppia centrale.\n\n**Meccanismo del movimento**: le dineine di una doppietta \"camminano\" sulla doppietta adiacente consumando ATP; poiché le doppiette sono **unite dalla nexina** e ancorate alla base, lo **scorrimento** si converte in **piegamento** (*sliding-to-bending*). L'attivazione asimmetrica coordinata genera il battito.\n\n- **Ciglia mobili**: corte e numerose, battito a frusta coordinato (onde metacronali): epitelio respiratorio (clearance mucociliare), tube uterine, ependima.\n- **Flagelli**: lunghi, di solito uno per cellula, movimento ondulatorio: **spermatozoo**.\n- **Ciglia primarie (\"9 + 0\")**: una per cellula, **immobili**, prive della coppia centrale e delle dineine; funzionano da **antenne sensoriali** (via di segnalazione **Hedgehog**, flusso nei tubuli renali tramite policistine, fotorecettori, recettori olfattivi). Sono costruite e mantenute dal **trasporto intraflagellare (IFT)** con chinesina-2 (verso la punta) e dineina-2 (verso la base).\n\n**Ciliopatie**:\n- **Discinesia ciliare primaria** (**sindrome di Kartagener** quando con situs inversus): difetti delle **dineine assonemali** (es. DNAH5, DNAI1) → ciglia immobili → bronchiectasie, sinusiti, otiti ricorrenti, **infertilità maschile** (spermatozoi immobili) e ridotta fertilità femminile; nel ~50% **situs inversus**, perché le ciglia rotanti del **nodo embrionale** generano il flusso sinistrorso che stabilisce l'asimmetria destra-sinistra.\n- Ciliopatie delle ciglia primarie: **rene policistico**, sindrome di Bardet-Biedl, nefronoftisi.\n\nNota: il flagello batterico è completamente diverso (flagellina, rotazione da gradiente di H⁺).",
      },
    ],
    steps: {
      title: 'Instabilità dinamica',
      items: ['γTuRC nuclea il microtubulo all\'estremità −', 'Dimeri di tubulina-GTP si aggiungono all\'estremità +', 'La β-tubulina idrolizza il GTP dopo l\'incorporazione', 'Cappuccio di GTP all\'estremità: crescita stabile', 'Se il cappuccio si perde: catastrofe, i protofilamenti si curvano e il tubulo si accorcia', 'Se si ricostituisce il cappuccio: salvataggio e nuova crescita'],
    },
    examples: [
      'Analogia: i microtubuli sono binari ferroviari che vengono costruiti e smontati continuamente; chinesine e dineine sono locomotive che viaggiano in direzioni opposte trasportando vagoni (vescicole).',
      'Il paclitaxel (taxolo), usato nei tumori di mammella e ovaio, "congela" i microtubuli: il fuso non funziona e la cellula si arresta in mitosi.',
      'Il fumo di sigaretta danneggia le ciglia respiratorie: il muco ristagna (tosse del fumatore).',
    ],
    deepDive:
      "I microtubuli subiscono **modificazioni post-traduzionali** (acetilazione della Lys40 dell'α-tubulina nel lume, detirosinazione, poliglutamilazione) che formano un **\"codice della tubulina\"**: marcano microtubuli stabili e regolano la preferenza dei motori (es. la chinesina-1 preferisce i microtubuli acetilati/detirosinati). Il ciglio primario è un compartimento con composizione propria, separato dal citoplasma da una **zona di transizione** che funziona da barriera.",
    links: ['u5-actina', 'u5-filamenti-intermedi', 'u7-mitosi', 'u5-traffico', 'u1-procarioti'],
    mistakes: [
      'Dire che il GTP dell\'α-tubulina viene idrolizzato: si idrolizza quello della β-tubulina.',
      'Invertire la direzione dei motori: chinesine verso + (periferia), dineine verso − (centro).',
      'Dire che i centrioli hanno struttura 9 + 2: sono 9 triplette (9 × 3 + 0); l\'assonema mobile è 9 + 2.',
      'Dire che le ciglia primarie sono mobili.',
      'Confondere colchicina (depolimerizza) e taxolo (stabilizza).',
    ],
    summary: [
      'Microtubuli: dimeri α/β, 13 protofilamenti, 25 nm, estremità + (β) e − (α).',
      'Instabilità dinamica; cappuccio di GTP sulla β-tubulina; catastrofe e salvataggio.',
      'Centrosoma: 2 centrioli (9 triplette) + PCM con γTuRC che nuclea e copre l\'estremità −.',
      'MAP non motrici (tau, MAP2, +TIP, catastrofine) e motrici (chinesine →+, dineine →−).',
      'Alterazioni delle dineine: lissencefalia (LIS1), SMA-LED, Perry.',
      'Ciglia/flagelli 9 + 2 con dineina assonemale e nexina; ciglia primarie 9 + 0; Kartagener.',
    ],
    flashcards: fc([
      ['Struttura di un microtubulo?', 'Cilindro cavo di 25 nm con 13 protofilamenti di dimeri α/β-tubulina, polarizzato (+ e −).'],
      ['Che cos\'è l\'instabilità dinamica?', 'Alternanza stocastica di crescita e rapido accorciamento delle estremità dei microtubuli (catastrofe e salvataggio).'],
      ['Che cos\'è il cappuccio di GTP?', 'Zona all\'estremità + con β-tubulina ancora legata a GTP che stabilizza il microtubulo.'],
      ['Che cos\'è il γTuRC?', 'Complesso ad anello della γ-tubulina che fa da stampo per nucleare i microtubuli e ne copre l\'estremità −.'],
      ['Direzione di chinesine e dineine?', 'Chinesine (per lo più) verso +, periferia; dineine verso −, centro.'],
      ['Struttura dell\'assonema mobile?', '9 doppiette periferiche + 2 microtubuli centrali, bracci di dineina, nexina, raggi radiali.'],
      ['Sindrome di Kartagener?', 'Discinesia ciliare primaria (difetti di dineina assonemale) con situs inversus: infezioni respiratorie, infertilità.'],
      ['Effetto del taxolo?', 'Stabilizza i microtubuli impedendone la depolimerizzazione: blocca la mitosi.'],
      ['Alterazione di LIS1 causa?', 'Lissencefalia, per difetto della migrazione neuronale dipendente dalla dineina.'],
    ]),
    quiz: [
      sq('Un analogo del GTP non idrolizzabile legato alla β-tubulina rende i microtubuli:', ['Più instabili', 'Molto stabili (nessuna catastrofe)', 'Incapaci di nucleare', 'Privi di polarità'], 1, 'Senza idrolisi il reticolo resta "diritto": niente perdita del cappuccio.', 'ragionamento'),
      sq('Il trasporto retrogrado di endosomi dalla sinapsi al corpo cellulare è mediato da:', ['Chinesina-1', 'Dineina citoplasmatica', 'Miosina II', 'Dineina assonemale'], 1, 'Nell\'assone le estremità + sono verso la sinapsi: il trasporto verso il corpo cellulare è verso −.', 'ragionamento'),
      mq('Quali sono caratteristiche delle ciglia primarie?', ['Struttura 9 + 0', 'Funzione sensoriale', 'Battito coordinato', 'Ruolo nella via Hedgehog'], [0, 1, 3], 'Sono immobili.'),
      sq('Nella sindrome di Kartagener il situs inversus deriva da:', ['Difetto dei centrioli', 'Ciglia nodali immobili che non generano il flusso sinistrorso', 'Mutazioni dell\'actina', 'Difetto della tau'], 1, 'Il flusso nodale determina la lateralità; senza flusso è casuale.', 'meccanismo'),
      sq('Il centriolo ha struttura:', ['9 doppiette + 2 centrali', '9 triplette, senza centrali', '13 protofilamenti', '9 + 0 doppiette'], 1, '9 × 3 + 0.', 'definizione'),
      oq('Perché l\'instabilità dinamica è utile in mitosi?', 'Perché permette ai microtubuli di esplorare rapidamente lo spazio crescendo e accorciandosi in direzioni casuali ("search and capture"), finché incontrano un cinetocore che li cattura e li stabilizza; consente anche di generare forza con la depolimerizzazione per spostare i cromosomi e di riorganizzare velocemente l\'intera rete all\'inizio della mitosi.', 'Esplorazione e cattura.'),
    ],
    oral: [
      oral('Descrivi la struttura e la dinamica dei microtubuli.', "I microtubuli sono cilindri cavi di circa 25 nm formati da eterodimeri di α- e β-tubulina che si associano in 13 protofilamenti. Sono polarizzati: l'estremità più, con la β-tubulina esposta, cresce rapidamente ed è di solito periferica; l'estremità meno, con l'α-tubulina, è ancorata al centrosoma, dove il complesso γTuRC funge da stampo per la nucleazione. Le tubuline legano GTP; quello della β-tubulina viene idrolizzato dopo l'incorporazione. Finché l'aggiunta è più rapida dell'idrolisi, l'estremità più mantiene un cappuccio di tubulina-GTP che stabilizza il polimero; se il cappuccio si perde, la tubulina-GDP assume una conformazione curva e il microtubulo depolimerizza rapidamente: è la catastrofe, che può essere seguita da un salvataggio. Questa instabilità dinamica permette ai microtubuli di esplorare il citoplasma ed è regolata da MAP stabilizzanti come tau e MAP2 e destabilizzanti come le catastrofine e la stathmina. Farmaci come colchicina e vinblastina impediscono la polimerizzazione, il taxolo la stabilizza.", ['Struttura α/β, 13 protofilamenti', 'Polarità', 'γTuRC', 'Cappuccio di GTP e catastrofe', 'MAP e farmaci'], ['+TIP', 'Codice della tubulina'], ['Dire che si idrolizza il GTP dell\'α-tubulina']),
      oral('Come funzionano ciglia e flagelli?', "Ciglia e flagelli mobili sono sostenuti da un assonema 9 + 2, con nove doppiette periferiche di microtubuli attorno a due microtubuli centrali, che origina da un corpo basale con nove triplette. Le doppiette portano bracci di dineina assonemale e sono collegate tra loro dalla nexina e alla coppia centrale dai raggi radiali. Le dineine di una doppietta, idrolizzando ATP, camminano verso l'estremità meno della doppietta adiacente; poiché le doppiette sono vincolate dalla nexina e dalla base, lo scorrimento si trasforma in piegamento, generando il battito. Le ciglia, numerose e corte, spostano fluidi come il muco respiratorio; il flagello dello spermatozoo produce un movimento ondulatorio. Le ciglia primarie, 9 + 0 e immobili, sono antenne sensoriali. Difetti delle dineine assonemali causano la discinesia ciliare primaria e, con situs inversus, la sindrome di Kartagener.", ['Assonema 9 + 2', 'Dineina assonemale e ATP', 'Nexina: scorrimento → piegamento', 'Corpo basale', 'Kartagener'], ['Ciglia primarie e Hedgehog', 'IFT'], ['Confondere con il flagello batterico']),
    ],
  },
  {
    id: 'u5-actina',
    unit: 5,
    title: "Microfilamenti di actina, miosine e migrazione cellulare",
    minutes: 45,
    covers: ['5.actina', '5.miosine', '5.rho', '5.migrazione'],
    intro:
      "L'**actina** è una delle proteine più abbondanti delle cellule eucariotiche (fino al 10-20% delle proteine in alcune cellule). I suoi filamenti, sottili e flessibili, formano la **corteccia** sotto la membrana, guidano la **migrazione**, la **contrazione** muscolare, la **citodieresi** e la fagocitosi.",
    sections: [
      {
        id: 'struttura',
        title: 'Struttura e polimerizzazione: ruolo dell\'ATP',
        body:
          "I **microfilamenti** (F-actina) hanno diametro di **~7 nm** e sono formati da monomeri di **actina globulare (G-actina)** che si polimerizzano in un **filamento a doppia elica**. Sono **polarizzati**: l'estremità **più** (*barbed end*, \"spinata\") cresce rapidamente; l'estremità **meno** (*pointed end*, \"appuntita\") lentamente (nomi derivati dall'aspetto a punte di freccia quando decorati con teste di miosina).\n\n**Ruolo dell'ATP** (analogo al GTP della tubulina):\n- la G-actina lega **ATP** (con Mg²⁺) e in questa forma si aggiunge preferenzialmente all'estremità +;\n- dopo l'incorporazione l'ATP viene **idrolizzato ad ADP + Pi**, poi il Pi viene rilasciato: l'**ADP-actina** nel filamento è meno stabile e si stacca più facilmente;\n- la **concentrazione critica** è più bassa all'estremità + che alla −: a concentrazioni intermedie di monomero si osserva il **treadmilling** (aggiunta all'estremità +, perdita all'estremità −, con lunghezza costante e \"scorrimento\" delle subunità).\n\n**Fasi della polimerizzazione in vitro**: **nucleazione** (fase di latenza: formare un trimero è sfavorito), **allungamento**, **stato stazionario**. In vivo la nucleazione è controllata da **nucleatori**.\n\n**Farmaci/tossine**: **citocalasine** (coprono l'estremità +, bloccano la polimerizzazione), **latrunculina** (sequestra i monomeri), **falloidina** (dell'*Amanita*, **stabilizza** i filamenti; marcata con fluorocromi per visualizzarli).",
      },
      {
        id: 'nucleatori',
        title: 'Il complesso Arp2/3 e le proteine accessorie dell\'actina',
        body:
          "**Nucleatori**:\n- **Complesso Arp2/3** (*Actin-Related Proteins* 2 e 3 + 5 subunità): si lega al **lato di un filamento preesistente** e nuclea un nuovo filamento con un angolo di **~70°**, generando **reti ramificate** (dendritiche). È attivato da **NPF** (*Nucleation Promoting Factors*) come **WASP/N-WASP** (attivato da **Cdc42**) e **WAVE** (attivato da **Rac**). Forma la rete del **lamellipodio** e le code di actina nell'endocitosi; sfruttato da batteri come *Listeria* per muoversi nel citoplasma (proteina ActA).\n- **Formine**: nucleano e allungano **filamenti lineari non ramificati**, restando associate all'estremità + (proteine processive), con l'aiuto della profilina; formano filopodi, fibre da stress e l'anello contrattile (attivate da **Rho**).\n\n**Proteine accessorie (ABP)**:\n- **legano i monomeri**: **profilina** (favorisce lo scambio ADP→ATP e consegna la G-actina all'estremità +), **timosina β4** (sequestra i monomeri, mantenendo una riserva);\n- **tagliano e depolimerizzano**: **cofilina** (lega l'ADP-actina, taglia i filamenti vecchi e ne accelera lo smontaggio), **gelsolina** (taglia e copre, attivata dal Ca²⁺);\n- **coprono le estremità (capping)**: CapZ (+), tropomodulina (−);\n- **organizzano in fasci**: **fimbrina** e villina (fasci paralleli stretti nei microvilli e filopodi), **α-actinina** (fasci contrattili larghi);\n- **formano reti**: **filamina** (reti a gel ortogonali), **spettrina** (rete corticale dell'eritrocita);\n- **stabilizzano**: **tropomiosina**;\n- **proteine di collegamento** con la membrana e le adesioni: **ERM** (ezrina-radixina-moesina), **talina**, **vinculina**, catenine, **distrofina**.",
      },
      {
        id: 'miosine',
        title: 'Le miosine, la distrofina e il sarcomero',
        body:
          "Le **miosine** sono motori che si muovono lungo l'actina idrolizzando **ATP**, quasi tutte verso l'estremità **+** (eccezione: miosina VI verso −). Hanno un **dominio di testa** (motore, lega actina e ATP), un **collo** (braccio di leva con catene leggere) e una **coda** variabile.\n- **Miosina II**: dimerica, code a spirale avvolta che si assemblano in **filamenti bipolari spessi**; contrazione muscolare, anello contrattile della citodieresi, fibre da stress e retrazione del retro nelle cellule migranti. Nelle cellule non muscolari è attivata dalla fosforilazione della catena leggera regolatrice (da MLCK e **ROCK**).\n- **Miosina I**: monomerica, collega actina e membrana (microvilli, endocitosi).\n- **Miosina V**: trasporto di vescicole e organelli (melanosomi) lungo l'actina; passi di 36 nm.\n- **Miosina VI** (verso −): endocitosi; **miosina VII** e XV: stereociglia (sordità nella sindrome di Usher).\n\n**Ciclo dei ponti trasversali** (miosina II): (1) la testa senza nucleotide è legata all'actina (stato **rigor**); (2) il legame di **ATP** la stacca; (3) l'idrolisi in ADP + Pi \"carica\" la testa (cambio conformazionale, *recovery stroke*); (4) la testa si lega debolmente a una nuova subunità di actina; (5) il rilascio di **Pi** innesca il **colpo di forza** (*power stroke*) che sposta il filamento di actina; (6) rilascio di ADP → ritorno allo stato rigor. Senza ATP le teste restano legate: **rigor mortis**.\n\n**Il sarcomero** (unità contrattile del muscolo striato, ~2-3 µm):\n- delimitato dalle **linee Z** (α-actinina), dove si ancorano i **filamenti sottili** di **actina** (con **tropomiosina** e **troponina**, capped da CapZ e tropomodulina);\n- al centro i **filamenti spessi** di **miosina II**, ancorati alla **linea M**;\n- **banda A** (lunghezza dei filamenti spessi, non cambia), **banda I** (solo filamenti sottili, si accorcia), **zona H** (solo spessi, si accorcia);\n- **titina** (proteina gigante elastica, dalla linea Z alla M) e **nebulina** (regola la lunghezza dei filamenti sottili).\n**Meccanismo dello scorrimento dei filamenti** (Huxley): durante la contrazione i filamenti **non si accorciano**, ma **scorrono** gli uni sugli altri; le linee Z si avvicinano. **Regolazione**: a riposo la **tropomiosina** copre i siti di legame per la miosina sull'actina; il potenziale d'azione porta al rilascio di **Ca²⁺** dal reticolo sarcoplasmatico; il Ca²⁺ si lega alla **troponina C**, che sposta la tropomiosina scoprendo i siti → contrazione. La **SERCA** ripompa il Ca²⁺ → rilasciamento.\n\n**La distrofina**: enorme proteina (427 kDa, gene di 2,2 Mb sull'X) a forma di bastoncello che **collega l'actina corticale** delle fibre muscolari al **complesso distrofina-glicoproteine (DGC)** nel sarcolemma (distroglicani, sarcoglicani), a sua volta legato alla **laminina** della lamina basale. Trasmette la forza e **protegge la membrana** dalle lesioni durante la contrazione. Mutazioni (spesso delezioni) che causano **frameshift** → assenza di distrofina → **distrofia muscolare di Duchenne** (XR; debolezza progressiva dall'infanzia, segno di Gowers, CK elevate, cardiomiopatia); delezioni **in frame** → distrofina tronca ma parzialmente funzionale → **distrofia di Becker**, più lieve (regola della cornice di lettura). Terapie: exon skipping con oligonucleotidi antisenso.",
      },
      {
        id: 'rho',
        title: 'Regolazione: le GTPasi Rho, Rac e Cdc42',
        body:
          "Le piccole GTPasi della famiglia **Rho** sono gli interruttori principali del citoscheletro di actina. Come tutte le GTPasi sono attive legate a **GTP** (attivate da **GEF**, inattivate da **GAP**, mantenute nel citosol dai **GDI**) e sono regolate da recettori (integrine, RTK, GPCR).\n\n- **Rho (RhoA)** → **fibre da stress** e **adesioni focali**, **contrattilità**: attiva la chinasi **ROCK** (fosforila la catena leggera della miosina II e inibisce la sua fosfatasi → contrazione; attiva LIMK che inibisce la cofilina) e la formina **mDia** (filamenti lineari). Importante anche nella citodieresi (anello contrattile).\n- **Rac** → **lamellipodi** (protrusioni appiattite a rete ramificata) e increspature di membrana (ruffles): attiva **WAVE → Arp2/3**. Nei fagociti attiva anche la NADPH ossidasi.\n- **Cdc42** → **filopodi** (protrusioni sottili a dita, con fasci paralleli) e **polarità cellulare**: attiva **N-WASP → Arp2/3**, formine, e il complesso di polarità Par6/aPKC; orienta il centrosoma e il Golgi verso il fronte.\n\nEsperimenti classici (Hall, Ridley): microiniezione di forme attive in fibroblasti → Rho fibre da stress, Rac lamellipodi, Cdc42 filopodi.",
        table: {
          caption: 'GTPasi Rho',
          head: ['GTPasi', 'Struttura indotta', 'Effettori chiave'],
          rows: [
            ['Rho', 'Fibre da stress, adesioni focali, contrazione', 'ROCK, mDia'],
            ['Rac', 'Lamellipodi, ruffles', 'WAVE → Arp2/3'],
            ['Cdc42', 'Filopodi, polarità', 'N-WASP → Arp2/3, Par6'],
          ],
        },
      },
      {
        id: 'migrazione',
        title: 'La migrazione cellulare: polarizzazione e chemiotassi dei neutrofili',
        body:
          "La migrazione su un substrato (es. fibroblasti, neutrofili, cellule tumorali metastatiche) è un ciclo di quattro fasi:\n1. **Protrusione** del fronte (lamellipodi e filopodi) per polimerizzazione dell'actina (Rac/Cdc42 → Arp2/3): la polimerizzazione \"spinge\" la membrana (modello a cricchetto browniano).\n2. **Adesione** del fronte al substrato tramite **integrine** che formano **complessi di adesione** (adesioni focali) collegati all'actina.\n3. **Traslocazione** del corpo cellulare grazie alla **contrazione** dell'actomiosina (Rho-ROCK-miosina II).\n4. **De-adesione e retrazione** della coda (rilascio delle integrine, contrazione posteriore).\n\n**Chemiotassi dei neutrofili** (esempio classico):\n- I neutrofili percepiscono **gradienti** di chemioattrattanti anche molto deboli (differenze dell'1% tra fronte e retro): peptidi batterici **fMLP** (N-formil-metionil-leucil-fenilalanina, perché i batteri iniziano la traduzione con fMet), **IL-8**, **C5a**, leucotriene B4.\n- I recettori sono **GPCR** distribuiti uniformemente sulla superficie, ma la cellula **polarizza** la risposta: al **fronte** (verso la concentrazione maggiore) si attivano la **PI3K** (proteine Gβγ) → accumulo di **PIP₃** → **Rac** e Cdc42 → **Arp2/3** → lamellipodio; al **retro** si concentra **PTEN** (che degrada il PIP₃) e si attiva **Rho → ROCK → miosina II** → contrazione e retrazione della coda.\n- Meccanismi di **feedback positivo** (PIP₃ → Rac → più PI3K al fronte) e di **inibizione reciproca** fronte/retro amplificano piccole differenze in una polarità netta.\n- La cellula migra in direzione della sorgente (infezione) attraverso l'endotelio (diapedesi, dopo rotolamento con selectine e adesione con integrine).\n\nDifetti: **deficit di adesione leucocitaria** (mutazioni dell'integrina β2): infezioni gravi senza pus. La migrazione è anche alla base della **metastasi** e della guarigione delle ferite.",
      },
    ],
    steps: {
      title: 'Ciclo della migrazione cellulare',
      items: ['Polarizzazione: PIP₃ e Rac/Cdc42 al fronte, Rho e PTEN al retro', 'Protrusione del lamellipodio (Arp2/3)', 'Nuove adesioni integrine-matrice al fronte', 'Contrazione dell\'actomiosina (Rho-ROCK-miosina II)', 'Distacco delle adesioni posteriori e retrazione della coda'],
    },
    examples: [
      'Analogia: un neutrofilo che insegue un batterio è come una persona che cammina su un tapis roulant di actina: costruisce il pavimento davanti (lamellipodio), si aggrappa (integrine) e tira il resto del corpo (miosina).',
      'Nel rigor mortis l\'assenza di ATP lascia le teste di miosina legate all\'actina.',
      'La Listeria polimerizza "code a cometa" di actina con Arp2/3 per spingersi da una cellula all\'altra.',
    ],
    deepDive:
      "Rho, Rac e Cdc42 si **inibiscono reciprocamente** (Rac ↔ Rho): così il fronte e il retro della cellula diventano domini con identità molecolare diversa. Questo circuito è sfruttato dalle cellule tumorali che possono passare da una migrazione \"mesenchimale\" (Rac, protrusioni, degradazione della matrice) a una \"ameboide\" (Rho/ROCK, blebs, contrattilità), rendendo difficile bloccare la metastasi con un solo farmaco.",
    links: ['u5-microtubuli', 'u5-filamenti-intermedi', 'u6-matrice', 'u6-gpcr', 'u7-mitosi', 'u4-alberi'],
    mistakes: [
      'Dire che l\'actina idrolizza GTP: idrolizza ATP.',
      'Pensare che i filamenti si accorcino nella contrazione: scorrono.',
      'Confondere Rac (lamellipodi) e Cdc42 (filopodi).',
      'Dire che Arp2/3 forma filamenti lineari: forma reti ramificate (le formine fanno filamenti lineari).',
      'Dire che la banda A si accorcia nella contrazione.',
    ],
    summary: [
      'F-actina: doppia elica di G-actina, 7 nm, polarizzata; ATP-actina si aggiunge, ADP-actina si stacca; treadmilling.',
      'Nucleatori: Arp2/3 (ramificato, WASP/WAVE) e formine (lineare).',
      'ABP: profilina, timosina, cofilina, gelsolina, fimbrina, α-actinina, filamina, tropomiosina, ERM.',
      'Miosine: II (contrazione), I, V, VI; ciclo dei ponti trasversali.',
      'Sarcomero: Z, A, I, H, M; titina; Ca²⁺-troponina-tropomiosina.',
      'Distrofina collega actina e DGC: Duchenne (frameshift) vs Becker (in frame).',
      'Rho (fibre da stress), Rac (lamellipodi), Cdc42 (filopodi, polarità).',
      'Chemiotassi dei neutrofili: GPCR, PI3K/PIP₃/Rac al fronte; PTEN/Rho/miosina al retro.',
    ],
    flashcards: fc([
      ['Quale nucleotide lega l\'actina?', 'ATP (idrolizzato ad ADP dopo l\'incorporazione).'],
      ['Che cosa fa il complesso Arp2/3?', 'Nuclea nuovi filamenti di actina sul lato di filamenti esistenti a ~70°, formando reti ramificate (lamellipodi).'],
      ['Funzione della cofilina?', 'Lega l\'ADP-actina e taglia/depolimerizza i filamenti vecchi.'],
      ['Funzione della profilina?', 'Favorisce lo scambio ADP→ATP sulla G-actina e la consegna all\'estremità + (anche alle formine).'],
      ['Strutture indotte da Rho, Rac, Cdc42?', 'Rho: fibre da stress; Rac: lamellipodi; Cdc42: filopodi e polarità.'],
      ['Che cosa fa la distrofina?', 'Collega l\'actina corticale al complesso distrofina-glicoproteine e alla laminina; protegge il sarcolemma.'],
      ['Duchenne vs Becker?', 'Duchenne: mutazioni frameshift, assenza di distrofina, grave. Becker: delezioni in frame, distrofina tronca, più lieve.'],
      ['Come regola il Ca²⁺ la contrazione?', 'Si lega alla troponina C, che sposta la tropomiosina scoprendo i siti dell\'actina per la miosina.'],
      ['Chemioattrattanti dei neutrofili?', 'fMLP, IL-8, C5a, leucotriene B4.'],
      ['Ruolo della PI3K nella chemiotassi?', 'Al fronte produce PIP₃ che attiva Rac/Cdc42 → Arp2/3 e protrusione.'],
    ]),
    quiz: [
      sq('Durante la contrazione muscolare, quale banda NON cambia lunghezza?', ['Banda I', 'Zona H', 'Banda A', 'Sarcomero'], 2, 'La banda A corrisponde alla lunghezza dei filamenti spessi.', 'ragionamento'),
      sq('Una forma costitutivamente attiva di Rac microiniettata in fibroblasti induce:', ['Fibre da stress', 'Lamellipodi', 'Filopodi', 'Depolimerizzazione totale'], 1, 'Rac → WAVE → Arp2/3.', 'definizione'),
      mq('Quali eventi avvengono al fronte di un neutrofilo in chemiotassi?', ['Accumulo di PIP₃', 'Attivazione di Rac', 'Accumulo di PTEN', 'Polimerizzazione dell\'actina'], [0, 1, 3], 'PTEN si concentra al retro.'),
      sq('Il rigor mortis è dovuto a:', ['Eccesso di Ca²⁺ senza troponina', 'Mancanza di ATP che impedisce il distacco della miosina dall\'actina', 'Depolimerizzazione dell\'actina', 'Rottura della titina'], 1, 'Il legame dell\'ATP stacca la testa di miosina.', 'meccanismo'),
      sq('Una delezione di un esone del gene della distrofina che mantiene la cornice di lettura causa tipicamente:', ['Duchenne', 'Becker', 'Nessuna malattia', 'Distrofia miotonica'], 1, 'Regola della cornice di lettura.', 'ragionamento'),
      oq('Perché la falloidina fluorescente blocca la motilità delle cellule vive pur "stabilizzando" l\'actina?', 'Perché la motilità richiede un continuo ricambio dei filamenti: polimerizzazione al fronte e depolimerizzazione (cofilina) dei filamenti vecchi per riciclare i monomeri. Stabilizzando i filamenti si esaurisce la riserva di G-actina e si blocca il treadmilling: la cellula non può più protrudere. Per questo si usa sulle cellule fissate.', 'Il citoscheletro funziona perché è dinamico.'),
    ],
    oral: [
      oral("Descrivi la polimerizzazione dell'actina e la sua regolazione.", "L'actina globulare lega ATP e polimerizza in filamenti a doppia elica di circa 7 nm, polarizzati con un'estremità più a crescita rapida e un'estremità meno lenta. Dopo l'incorporazione l'ATP viene idrolizzato e il fosfato rilasciato: l'ADP-actina è meno stabile e si stacca più facilmente; poiché la concentrazione critica è diversa alle due estremità si osserva il treadmilling. La nucleazione è il passaggio limitante ed è controllata in vivo dal complesso Arp2/3, che nuclea filamenti ramificati a 70° su filamenti esistenti quando è attivato da WASP o WAVE, e dalle formine, che formano filamenti lineari. Molte proteine accessorie regolano la dinamica: la profilina favorisce l'aggiunta all'estremità più, la timosina sequestra i monomeri, la cofilina taglia i filamenti vecchi, proteine di capping bloccano le estremità, e fimbrina, α-actinina e filamina organizzano fasci e reti. Il tutto è controllato dalle GTPasi Rho: Rho induce fibre da stress e contrazione tramite ROCK e mDia, Rac lamellipodi tramite WAVE-Arp2/3, Cdc42 filopodi e polarità tramite N-WASP.", ['G- e F-actina, polarità', 'ATP e treadmilling', 'Arp2/3 e formine', 'Proteine accessorie', 'Rho, Rac, Cdc42'], ['Farmaci', 'Listeria'], ['Dire che l\'actina usa GTP']),
      oral('Descrivi la chemiotassi dei neutrofili.', "I neutrofili migrano verso i siti di infezione seguendo gradienti di chemioattrattanti come i peptidi formilati batterici fMLP, IL-8 e C5a, riconosciuti da recettori accoppiati a proteine G distribuiti su tutta la superficie. Pur in presenza di differenze minime di concentrazione, la cellula si polarizza: al fronte le subunità Gβγ attivano la PI3K, che produce PIP₃; il PIP₃ recluta GEF che attivano Rac e Cdc42, che tramite WAVE e N-WASP attivano Arp2/3, generando la polimerizzazione dell'actina e il lamellipodio. Un feedback positivo amplifica il segnale al fronte. Al retro si concentrano PTEN, che degrada il PIP₃, e l'attività di Rho, che tramite ROCK attiva la miosina II e la contrazione per retrarre la coda. Le integrine formano nuove adesioni al fronte e si staccano dietro. Il ciclo di protrusione, adesione, contrazione e retrazione porta la cellula verso la sorgente.", ['Chemioattrattanti e GPCR', 'Polarizzazione PI3K/PIP₃/Rac', 'PTEN e Rho al retro', 'Ciclo di migrazione'], ['Feedback positivo', 'Integrine e diapedesi', 'Deficit di adesione leucocitaria'], ['Dire che i recettori sono solo al fronte']),
    ],
  },
  {
    id: 'u5-filamenti-intermedi',
    unit: 5,
    title: 'Filamenti intermedi e connessioni del citoscheletro',
    minutes: 30,
    covers: ['5.if', '5.connessioni'],
    intro:
      "I **filamenti intermedi** (IF, ~10 nm, \"intermedi\" tra actina e microtubuli) sono le \"funi\" del citoscheletro: non hanno polarità né motori, ma conferiscono **resistenza meccanica** alle cellule e ai tessuti. Il citoscheletro funziona come un sistema integrato, collegato anche al nucleo.",
    sections: [
      {
        id: 'struttura',
        title: 'Polimerizzazione, struttura e funzioni',
        body:
          "**Struttura gerarchica**:\n1. **Monomero**: dominio centrale ad **α-elica** (~310 aa) fiancheggiato da una **testa N-terminale** e una **coda C-terminale** non elicoidali (variabili).\n2. **Dimero**: due monomeri si avvolgono **in parallelo** formando una **spirale avvolta** (*coiled coil*).\n3. **Tetramero**: due dimeri si associano in modo **antiparallelo e sfalsato** → il tetramero è **simmetrico, quindi privo di polarità**.\n4. **Unità di lunghezza (ULF)**: 8 tetrameri affiancati formano un cilindro corto;\n5. **Filamento** maturo (~10 nm) per associazione testa-coda delle ULF e compattazione: **32 monomeri in sezione**, avvolti come una corda.\n\n**Caratteristiche**: **nessuna polarità** (quindi nessun motore li percorre), **nessun nucleotide** necessario per la polimerizzazione; molto **resistenti alla trazione** ed estensibili (fino a 3 volte), insolubili. Sono dinamici, ma il loro assemblaggio/disassemblaggio è regolato soprattutto dalla **fosforilazione** delle teste (es. lamine in mitosi da Cdk1, vimentina).\n\n**Funzioni**: resistenza meccanica a stiramento e compressione, distribuzione delle forze nei tessuti tramite desmosomi ed emidesmosomi, ancoraggio del nucleo e degli organelli, struttura dell'involucro nucleare.",
      },
      {
        id: 'classi',
        title: 'Classi di filamenti intermedi; cheratine e lamina nucleare',
        body:
          "Sono codificati da ~70 geni, con espressione **tessuto-specifica** (utile in **anatomia patologica** per identificare l'origine di un tumore):",
        table: {
          caption: 'Tipi di filamenti intermedi',
          head: ['Tipo', 'Proteine', 'Localizzazione'],
          rows: [
            ['I e II', 'Cheratine acide (I) e basiche/neutre (II)', 'Epiteli, capelli, unghie'],
            ['III', 'Vimentina', 'Cellule mesenchimali (fibroblasti, endotelio, leucociti)'],
            ['III', 'Desmina', 'Muscolo (dischi Z, attorno ai sarcomeri)'],
            ['III', 'GFAP', 'Astrociti, glia'],
            ['III', 'Periferina', 'Neuroni periferici'],
            ['IV', 'Neurofilamenti (NF-L, NF-M, NF-H)', 'Assoni dei neuroni'],
            ['V', 'Lamine A/C, B1, B2', 'Nucleo (lamina nucleare) – tutte le cellule'],
            ['VI', 'Nestina', 'Cellule staminali neurali'],
          ],
        },
        keyPoint: 'Tutti citoplasmatici tranne le lamine (tipo V, nucleari).',
      },
      {
        id: 'cheratine-lamina',
        title: 'Cheratine e lamina nucleare',
        body:
          "**Cheratine**: la famiglia più ampia (~54 geni). Formano **eterodimeri obbligati** di una cheratina di **tipo I** (acida) e una di **tipo II** (basica). Coppie diverse in epiteli diversi (es. **K5/K14** nello strato basale dell'epidermide, **K1/K10** negli strati soprabasali, K8/K18 negli epiteli semplici). Si ancorano ai **desmosomi** (tramite **placoglobina, desmoplachina**) e agli **emidesmosomi** (tramite **plectina**), formando una rete continua tra le cellule di un epitelio che distribuisce le forze meccaniche.\n- Mutazioni di **K5 o K14** → **epidermolisi bollosa simplex**: le cellule basali dell'epidermide si rompono anche per traumi minimi → bolle.\n- Mutazioni di K1/K10 → ipercheratosi epidermolitica.\n- Le cheratine dure (capelli, unghie) sono ricche di ponti disolfuro.\n\n**Lamina nucleare**: rete bidimensionale di **lamine A/C** (stesso gene LMNA, splicing alternativo) e **B1, B2**, che riveste la superficie interna della **membrana nucleare interna**.\n- Funzioni: forma e rigidità del nucleo, ancoraggio dei **pori nucleari** e dell'**eterocromatina** (domini associati alla lamina, LAD), regolazione della trascrizione e della replicazione, collegamento al citoscheletro tramite LINC.\n- Le lamine B sono **farnesilate** in modo permanente (ancoraggio alla membrana); la prelamina A viene farnesilata e poi tagliata da **ZMPSTE24**.\n- In mitosi la **fosforilazione da Cdk1** depolimerizza la lamina, permettendo il disassemblaggio dell'involucro nucleare; la defosforilazione in telofase ne permette il riassemblaggio.\n- **Laminopatie** (mutazioni di LMNA): progeria di Hutchinson-Gilford, distrofia muscolare di Emery-Dreifuss (anche per emerina, X-linked), cardiomiopatia dilatativa, lipodistrofie.",
      },
      {
        id: 'connessioni',
        title: 'Legami tra gli elementi del citoscheletro e tra nucleoscheletro e citoscheletro',
        body:
          "I tre sistemi di filamenti non lavorano isolati ma sono **interconnessi**:\n\n- **Plachine (plakine)**: proteine giganti di collegamento. La **plectina** collega **filamenti intermedi** a **microtubuli**, **actina**, emidesmosomi e membrane (mutazioni → epidermolisi bollosa con distrofia muscolare). La **distonina/BPAG1** collega i tre sistemi nei neuroni e negli epiteli. La **desmoplachina** collega gli IF ai desmosomi.\n- **Spettraplachine** (es. **MACF1/ACF7**) collegano actina e microtubuli, guidando la crescita dei microtubuli lungo i fasci di actina verso le adesioni focali.\n- **+TIP** (es. CLIP-170, EB1 con formine) coordinano estremità dei microtubuli e actina corticale.\n- I motori (es. miosina V e chinesine) possono trasferire carichi tra binari diversi.\n- Le Rho GTPasi sono regolate anche dai microtubuli (es. GEF-H1, rilasciato quando i microtubuli depolimerizzano, attiva Rho).\n\n**Connessione nucleo-citoscheletro: il complesso LINC** (*LInker of Nucleoskeleton and Cytoskeleton*):\n- **proteine SUN** (SUN1/2) nella **membrana nucleare interna**, legate alla **lamina** e alla cromatina;\n- **nesprine** (proteine con dominio **KASH**) nella **membrana nucleare esterna**, i cui domini KASH si legano alle SUN nello spazio perinucleare;\n- le nesprine legano nel citoplasma l'**actina** (nesprina-1/2 giganti), i **microtubuli** tramite motori (chinesina, dineina) e i **filamenti intermedi** tramite plectina (nesprina-3).\nFunzioni: **posizionamento e movimento del nucleo** (migrazione neuronale, fibre muscolari), trasmissione delle **forze meccaniche** dalla matrice al nucleo (**meccanotrasduzione**: la deformazione nucleare può modificare l'espressione genica), ancoraggio dei centrosomi, movimenti dei cromosomi in meiosi.\nMutazioni delle nesprine e delle SUN causano distrofie muscolari tipo Emery-Dreifuss e atassie.",
      },
    ],
    examples: [
      'Analogia: actina e microtubuli sono come cavi elettrici e binari che si costruiscono e smontano in continuazione; i filamenti intermedi sono le funi d\'acciaio che tengono insieme la struttura quando qualcuno tira.',
      'In anatomia patologica la positività per citocheratine indica un carcinoma (origine epiteliale), per vimentina un sarcoma, per GFAP un glioma, per desmina un tumore muscolare.',
      'Nella SLA si osservano accumuli di neurofilamenti negli assoni dei motoneuroni; i neurofilamenti nel siero sono un biomarcatore di danno neuronale.',
    ],
    deepDive:
      "La **meccanotrasduzione** collega matrice extracellulare, integrine, actina, LINC e lamina: substrati rigidi aumentano la tensione dell'actomiosina, appiattiscono il nucleo e favoriscono l'ingresso nel nucleo di cofattori come **YAP/TAZ**, che promuovono proliferazione e differenziamento osteogenico. La lamina A/C aumenta con la rigidità del tessuto (bassa nel cervello, alta nell'osso), adattando la rigidità del nucleo al contesto meccanico.",
    links: ['u5-microtubuli', 'u5-actina', 'u5-nucleo', 'u6-giunzioni', 'u6-matrice', 'u7-mitosi'],
    mistakes: [
      'Attribuire polarità e motori ai filamenti intermedi.',
      'Dire che i filamenti intermedi richiedono ATP o GTP per polimerizzare.',
      'Dire che le lamine sono citoplasmatiche.',
      'Confondere desmosomi (cheratine, IF) e giunzioni aderenti (actina).',
    ],
    summary: [
      'IF: ~10 nm, monomero α-elica → dimero parallelo → tetramero antiparallelo (apolare) → filamento.',
      'Nessuna polarità, nessun nucleotide, nessun motore; resistenza meccanica; regolati da fosforilazione.',
      'Classi: cheratine (I/II), vimentina, desmina, GFAP (III), neurofilamenti (IV), lamine (V), nestina.',
      'Cheratine: eterodimeri, desmosomi/emidesmosomi; K5/K14 → epidermolisi bollosa simplex.',
      'Lamina nucleare: lamine A/C, B; fosforilata da Cdk1 in mitosi; laminopatie.',
      'Plachine (plectina) e spettraplachine collegano i filamenti; LINC (SUN + nesprine KASH) collega nucleo e citoscheletro.',
    ],
    flashcards: fc([
      ['Perché i filamenti intermedi non hanno polarità?', 'Perché il tetramero si forma da due dimeri antiparalleli e sfalsati, risultando simmetrico.'],
      ['Esempi di filamenti intermedi di tipo III?', 'Vimentina, desmina, GFAP, periferina.'],
      ['Che cosa causa mutazioni di K5/K14?', 'Epidermolisi bollosa simplex: fragilità delle cellule basali dell\'epidermide con bolle.'],
      ['Come viene smontata la lamina in mitosi?', 'Per fosforilazione delle lamine da parte di Cdk1.'],
      ['Che cos\'è il complesso LINC?', 'Proteine SUN (membrana nucleare interna) legate a nesprine KASH (membrana esterna) che collegano lamina e citoscheletro.'],
      ['Ruolo della plectina?', 'Plachina che collega filamenti intermedi a microtubuli, actina ed emidesmosomi.'],
      ['Struttura del monomero di IF?', 'Dominio centrale ad α-elica con testa N-terminale e coda C-terminale variabili.'],
    ]),
    quiz: [
      sq('Un tumore positivo per GFAP origina probabilmente da:', ['Epitelio', 'Muscolo', 'Astrociti/glia', 'Fibroblasti'], 2, 'GFAP è il filamento intermedio della glia.', 'ragionamento'),
      sq('I filamenti intermedi non sono percorsi da motori perché:', ['Sono troppo sottili', 'Sono privi di polarità', 'Sono solo nucleari', 'Non legano proteine'], 1, 'I motori richiedono un binario polarizzato.', 'meccanismo'),
      mq('Quali proteine partecipano alla connessione nucleo-citoscheletro?', ['SUN1/2', 'Nesprine', 'Lamine', 'Clatrina'], [0, 1, 2], 'La clatrina è un rivestimento vescicolare.'),
      sq('L\'epidermolisi bollosa simplex mostra che le cheratine servono soprattutto a:', ['Trasporto di vescicole', 'Resistenza meccanica', 'Divisione cellulare', 'Migrazione'], 1, 'Senza rete di cheratine le cellule si rompono sotto stress.', 'ragionamento'),
      oq('Confronta i tre sistemi del citoscheletro per diametro, subunità, nucleotide e polarità.', 'Microfilamenti: ~7 nm, actina, ATP, polarizzati (motori miosine). Microtubuli: ~25 nm, tubulina α/β, GTP, polarizzati (chinesine e dineine). Filamenti intermedi: ~10 nm, proteine fibrose tessuto-specifiche (cheratine, vimentina, lamine…), nessun nucleotide, non polarizzati e senza motori; funzione meccanica.', 'Tabella comparativa classica d\'esame.', 'confronto'),
    ],
    oral: [
      oral('Descrivi i filamenti intermedi e le loro funzioni.', "I filamenti intermedi hanno un diametro di circa 10 nm e sono formati da proteine fibrose tessuto-specifiche con un dominio centrale ad α-elica fiancheggiato da teste e code variabili. Due monomeri formano un dimero parallelo a spirale avvolta; due dimeri si associano in modo antiparallelo e sfalsato formando un tetramero simmetrico, per cui il filamento non ha polarità; otto tetrameri formano unità che si allungano e si compattano in filamenti maturi. Non richiedono nucleotidi, non sono percorsi da motori e sono regolati soprattutto dalla fosforilazione. Si distinguono cheratine di tipo I e II negli epiteli, vimentina, desmina e GFAP di tipo III, neurofilamenti di tipo IV, lamine di tipo V nel nucleo e nestina. La loro funzione principale è conferire resistenza meccanica: le cheratine si collegano a desmosomi ed emidesmosomi, e mutazioni di K5/K14 causano epidermolisi bollosa simplex. Le lamine formano la lamina nucleare, che sostiene il nucleo, ancora la cromatina e si disassembla in mitosi per fosforilazione da Cdk1. Plachine come la plectina li collegano agli altri sistemi e il complesso LINC collega la lamina al citoscheletro.", ['Struttura gerarchica e apolarità', 'Classi tessuto-specifiche', 'Funzione meccanica', 'Cheratine e malattie', 'Lamina nucleare'], ['Plectina', 'LINC', 'Uso diagnostico'], ['Attribuire polarità']),
    ],
  },
]
