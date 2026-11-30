import type { Topic } from './types'
import { fc, mq, oq, oral, sq } from './h'

export const unit4: Topic[] = [
  {
    id: 'u4-mutazioni',
    unit: 4,
    title: 'Mutazioni, espansione di ripetizioni e riparazione del DNA',
    minutes: 40,
    covers: ['4.mutazioni', '4.espansione', '4.riparazione'],
    intro:
      "Una **mutazione** è un cambiamento ereditabile della sequenza del DNA. Le mutazioni sono la materia prima dell'evoluzione e la causa delle malattie genetiche e dei tumori. Ogni giorno ogni cellula subisce decine di migliaia di lesioni al DNA: la sopravvivenza dipende dai sistemi di riparazione.",
    sections: [
      {
        id: 'tipi',
        title: 'Tipi di variazioni del genoma',
        body:
          "**Per estensione**:\n- **Mutazioni geniche (puntiformi)**: interessano uno o pochi nucleotidi.\n- **Mutazioni cromosomiche**: alterano la struttura dei cromosomi (delezioni, duplicazioni, inversioni, traslocazioni).\n- **Mutazioni genomiche**: alterano il numero dei cromosomi (aneuploidie, poliploidie).\n\n**Mutazioni puntiformi per tipo**:\n- **Sostituzioni**: **transizioni** (purina↔purina o pirimidina↔pirimidina, es. C→T, le più frequenti, spesso per deaminazione di 5-metilcitosina nei CpG) e **transversioni** (purina↔pirimidina).\n- **Inserzioni** e **delezioni** (indel): se non multiple di 3 nella regione codificante causano uno **spostamento della cornice di lettura (frameshift)**, che di solito porta a un codone di stop prematuro.\n\n**Effetti delle sostituzioni nella regione codificante**:\n- **Silente** (sinonima): il codone cambia ma l'amminoacido no (degenerazione del codice). Può comunque alterare lo splicing.\n- **Missenso**: cambia l'amminoacido; **conservativa** (simile) o **non conservativa** (es. anemia falciforme: GAG→GTG, Glu6Val nella β-globina).\n- **Nonsenso**: crea un codone di **stop** prematuro → proteina tronca o mRNA degradato per **NMD**.\n- Mutazioni di **splicing**, del **promotore**, delle **UTR**.\n\n**Per effetto funzionale**: **perdita di funzione** (di solito recessive; dominanti se c'è aploinsufficienza o effetto dominante negativo) e **guadagno di funzione** (di solito dominanti, es. oncogeni).\n\n**Cause**: errori di replicazione (slittamento, tautomeri), lesioni spontanee (**depurinazione**, **deaminazione**, ossidazione con 8-oxo-G), agenti fisici (**UV** → **dimeri di pirimidine**; **radiazioni ionizzanti** → rotture a doppio filamento), agenti chimici (alchilanti, intercalanti, analoghi delle basi).\n\nLe mutazioni **germinali** sono ereditabili; le **somatiche** riguardano solo il clone di cellule derivato (tumori, mosaicismi).",
      },
      {
        id: 'espansione',
        title: "L'espansione di sequenze ripetute",
        body:
          "Alcune malattie sono causate da **microsatelliti di triplette** che si **espandono** oltre una soglia passando da una generazione all'altra (**mutazioni dinamiche**). Meccanismo: durante la replicazione il filamento ripetuto può formare **forcine** e strutture secondarie e lo stampo **slitta**, aggiungendo ripetizioni.\n\nConseguenza clinica: **anticipazione** – la malattia compare **prima e in forma più grave** nelle generazioni successive, perché la ripetizione si allunga.",
        table: {
          caption: 'Esempi di malattie da espansione',
          head: ['Malattia', 'Ripetizione', 'Posizione', 'Meccanismo', 'Trasmissione'],
          rows: [
            ['Corea di Huntington', 'CAG (>36-40)', 'Esone (HTT)', 'Poliglutammina tossica (guadagno di funzione)', 'AD; espansione soprattutto per via paterna'],
            ['Sindrome dell\'X fragile', 'CGG (>200)', '5\'UTR (FMR1)', 'Ipermetilazione → silenziamento (perdita di funzione)', 'X-linked; espansione per via materna'],
            ['Distrofia miotonica tipo 1', 'CTG (>50)', '3\'UTR (DMPK)', 'RNA tossico che sequestra MBNL1', 'AD; forma congenita da madre'],
            ['Atassia di Friedreich', 'GAA', 'Introne 1 (FXN)', 'Riduzione della trascrizione (frataxina)', 'AR'],
          ],
        },
      },
      {
        id: 'riparazione',
        title: 'Riparazione del danno al DNA',
        body:
          "**Danni a singolo filamento** (lo stampo integro dell'altro filamento guida la riparazione):\n\n- **Riparazione diretta**: inversione chimica della lesione senza rimozione (es. **MGMT** rimuove gruppi metilici dalla O⁶-metilguanina; **fotoliasi** nei batteri per i dimeri).\n- **BER** (*Base Excision Repair*): per basi danneggiate piccole (uracile da deaminazione, 8-oxo-G, basi alchilate). Una **DNA glicosilasi** rimuove la base → sito **AP** (abasico) → **AP endonucleasi** (APE1) taglia → **Pol β** inserisce il nucleotide → **ligasi**.\n- **NER** (*Nucleotide Excision Repair*): per lesioni **voluminose che distorcono l'elica** (**dimeri di pirimidine da UV**, addotti chimici). Si riconosce la distorsione (XPC, o la RNA pol bloccata nella via accoppiata alla trascrizione), **TFIIH** apre il DNA, endonucleasi (**XPG** e **XPF-ERCC1**) tagliano ai due lati rimuovendo un oligonucleotide di ~24-32 nt, la polimerasi riempie e la ligasi sigilla. Difetti → **xeroderma pigmentoso** (ipersensibilità al sole, tumori cutanei).\n- **MMR** (*Mismatch Repair*): corregge gli **errori di replicazione** (basi appaiate male, piccole anse di inserzione/delezione). MutS/MSH2-MSH6 riconosce il mismatch, MutL/MLH1-PMS2 coordina; il filamento **nuovo** viene riconosciuto (nei batteri perché non ancora metilato su GATC; negli eucarioti grazie ai nick del filamento discontinuo e a PCNA). Difetti → **sindrome di Lynch** e **instabilità dei microsatelliti**.\n\n**Rotture a doppio filamento (DSB)** – le più pericolose:\n\n- **NHEJ** (*Non-Homologous End Joining*): **Ku70/Ku80** lega le estremità, **DNA-PKcs** le stabilizza, si processano e si uniscono con la **ligasi IV** (XRCC4). Attivo in tutto il ciclo, **rapido ma impreciso** (piccole delezioni/inserzioni). Usato anche nella ricombinazione V(D)J.\n- **HR** (*Homologous Recombination*): usa il **cromatidio fratello** come stampo → **preciso**, quindi attivo in **fase S e G2**. Le estremità vengono resecate (complesso MRN) a singoli filamenti 3', ricoperti da **RAD51** (caricato con l'aiuto di **BRCA2**, con **BRCA1** che promuove la resezione); il filamento invade il cromatidio omologo, viene esteso e si risolvono le strutture (giunzioni di Holliday). Difetti di **BRCA1/BRCA2** → predisposizione a tumori di mammella e ovaio (sensibili agli inibitori di **PARP**).\n\nIl rilevamento delle DSB attiva la chinasi **ATM**, che fosforila **H2AX** (γH2AX), **CHK2** e **p53**, coordinando riparazione e arresto del ciclo.",
        table: {
          caption: 'Vie di riparazione',
          head: ['Via', 'Lesione', 'Enzimi chiave', 'Malattia da difetto'],
          rows: [
            ['BER', 'Basi danneggiate/deaminate', 'Glicosilasi, APE1, Pol β', '(MUTYH: poliposi)'],
            ['NER', 'Dimeri di pirimidine, addotti', 'XPC, TFIIH, XPG, XPF', 'Xeroderma pigmentoso'],
            ['MMR', 'Errori di replicazione', 'MSH2/MSH6, MLH1/PMS2', 'Sindrome di Lynch'],
            ['NHEJ', 'Rotture doppio filamento', 'Ku70/80, DNA-PKcs, ligasi IV', 'Immunodeficienze'],
            ['HR', 'Rotture doppio filamento (S/G2)', 'MRN, BRCA1/2, RAD51', 'Tumori ereditari mammella/ovaio'],
          ],
        },
      },
    ],
    examples: [
      "Analogia: le mutazioni sono errori di battitura in un manuale di istruzioni: alcuni non cambiano il senso (silenti), altri cambiano una parola (missenso), altri mettono un punto a metà frase (nonsenso), altri spostano tutte le lettere successive (frameshift).",
      'Esempio di frameshift: IL CAN ERA BEL → togliendo una lettera: ILC ANE RAB EL...',
      'L\'esposizione cronica al sole senza protezione favorisce mutazioni C→T tipiche dei dimeri UV nei melanomi.',
    ],
    deepDive:
      "La **letalità sintetica** sfrutta i difetti di riparazione: le cellule tumorali BRCA-mutate non possono riparare per HR; inibendo **PARP** (coinvolto nella riparazione dei danni a singolo filamento) i danni si convertono in DSB durante la replicazione, e queste cellule muoiono, mentre le cellule normali (che hanno HR funzionante) sopravvivono. Gli inibitori di PARP (olaparib) sono usati nei tumori BRCA-mutati.",
    links: ['u3-replicazione', 'u2-genoma-umano', 'u7-restrizione', 'u3-maturazione-rna', 'u4-cariotipo'],
    mistakes: [
      'Confondere transizione (stessa classe di base) e transversione.',
      'Pensare che una mutazione silente non possa mai avere effetti (può alterare lo splicing).',
      'Dire che la NHEJ è precisa: è soggetta a errori; la HR è precisa.',
      'Confondere NER (lesioni voluminose, UV) e BER (singole basi).',
    ],
    summary: [
      'Mutazioni geniche, cromosomiche, genomiche; germinali vs somatiche.',
      'Sostituzioni (silenti, missenso, nonsenso), indel e frameshift.',
      'Espansioni di triplette (Huntington, X fragile, distrofia miotonica) → anticipazione.',
      'Singolo filamento: diretta, BER, NER, MMR. Doppio filamento: NHEJ (impreciso), HR (preciso, S/G2, BRCA).',
    ],
    flashcards: fc([
      ['Differenza tra transizione e transversione?', 'Transizione: purina↔purina o pirimidina↔pirimidina. Transversione: purina↔pirimidina.'],
      ['Che cos\'è una mutazione frameshift?', 'Inserzione o delezione non multipla di 3 che sposta la cornice di lettura.'],
      ['Che cos\'è l\'anticipazione?', 'Comparsa più precoce e grave della malattia nelle generazioni successive, dovuta all\'espansione progressiva delle ripetizioni.'],
      ['Ripetizione e gene della corea di Huntington?', 'CAG nell\'esone del gene HTT → tratto di poliglutammina.'],
      ['Quale via ripara i dimeri di timina?', 'NER (nucleotide excision repair); difetti → xeroderma pigmentoso.'],
      ['Differenza tra NHEJ e HR?', 'NHEJ unisce direttamente le estremità, è rapida e imprecisa, attiva in tutto il ciclo. HR usa il cromatidio fratello, è precisa, attiva in S/G2 (BRCA1/2, RAD51).'],
      ['Difetti del mismatch repair causano?', 'Sindrome di Lynch (cancro colorettale ereditario non poliposico) e instabilità dei microsatelliti.'],
      ['Che cos\'è una mutazione nonsenso?', 'Sostituzione che crea un codone di stop prematuro.'],
    ]),
    quiz: [
      sq('Una delezione di 3 nucleotidi in un esone causa tipicamente:', ['Frameshift', 'Perdita di un amminoacido senza frameshift', 'Mutazione silente', 'Aneuploidia'], 1, 'Multiplo di 3: la cornice è conservata (es. ΔF508 nel CFTR).', 'ragionamento'),
      sq('La sindrome dell\'X fragile è dovuta a:', ['Espansione CAG nell\'esone', 'Espansione CGG nella 5\'UTR con ipermetilazione', 'Delezione del cromosoma X', 'Espansione CTG nella 3\'UTR'], 1, 'L\'ipermetilazione silenzia FMR1.', 'definizione'),
      mq('Quali vie riparano lesioni su un singolo filamento usando l\'altro come stampo?', ['BER', 'NER', 'MMR', 'NHEJ'], [0, 1, 2], 'NHEJ ripara rotture a doppio filamento.'),
      sq('Perché la ricombinazione omologa è attiva soprattutto in S e G2?', ['Perché in G1 non c\'è ATP', 'Perché richiede il cromatidio fratello come stampo', 'Perché Ku è assente in G1', 'Perché p53 la blocca in G1'], 1, 'Il cromatidio fratello esiste solo dopo la replicazione.', 'ragionamento'),
      sq('Una mutazione GAG→GTG nel codone 6 della β-globina è:', ['Nonsenso', 'Missenso (Glu→Val)', 'Silente', 'Frameshift'], 1, 'È la mutazione dell\'anemia falciforme.', 'definizione'),
      oq('Perché le mutazioni con perdita di funzione sono spesso recessive, mentre quelle con guadagno di funzione sono spesso dominanti?', 'Perché per molti geni una sola copia funzionante produce abbastanza proteina (non c\'è aploinsufficienza): l\'eterozigote è normale. Una mutazione che conferisce una nuova attività o un\'attività eccessiva/costitutiva si manifesta invece anche in presenza dell\'allele normale. Eccezioni: aploinsufficienza ed effetto dominante negativo rendono dominanti alcune perdite di funzione.', 'Ragiona sulla quantità di prodotto genico.'),
    ],
    oral: [
      oral('Descrivi i meccanismi di riparazione delle rotture a doppio filamento.', "Le rotture a doppio filamento sono le lesioni più pericolose e sono riparate da due vie principali. Il non-homologous end joining è attivo in tutto il ciclo: l'eterodimero Ku70/Ku80 lega le estremità, recluta DNA-PKcs, le estremità vengono processate e unite dalla ligasi IV con XRCC4; è rapido ma impreciso, perché può introdurre piccole delezioni o inserzioni. La ricombinazione omologa è attiva in fase S e G2 perché usa come stampo il cromatidio fratello: il complesso MRN e altre nucleasi resecano le estremità producendo code 3' a singolo filamento, che vengono ricoperte da RAD51 grazie a BRCA2, con BRCA1 che favorisce la resezione; il filamento invade il duplex omologo, viene esteso e le giunzioni di Holliday risolte, con una riparazione fedele. Il rilevamento delle rotture attiva ATM, che fosforila H2AX, CHK2 e p53, coordinando riparazione e arresto del ciclo. Difetti di BRCA1/2 predispongono a tumori della mammella e dell'ovaio.", ['NHEJ: Ku, DNA-PKcs, ligasi IV, imprecisa', 'HR: resezione, RAD51, BRCA, cromatidio fratello', 'Fasi del ciclo', 'ATM'], ['γH2AX', 'Inibitori PARP', 'V(D)J'], ['Dire che la NHEJ è precisa']),
    ],
  },
  {
    id: 'u4-mendel',
    unit: 4,
    title: 'Alleli, leggi di Mendel e interazioni tra alleli e geni',
    minutes: 45,
    covers: ['4.alleli', '4.mendel', '4.codominanza', '4.ab0', '4.pleiotropia', '4.epistasi'],
    intro:
      "Gregor Mendel (1865), incrociando piante di pisello, scoprì che i caratteri sono determinati da \"fattori\" discreti che si trasmettono secondo regole precise. Oggi sappiamo che quei fattori sono **geni** localizzati sui cromosomi e che le sue leggi riflettono il comportamento dei cromosomi in **meiosi**.",
    sections: [
      {
        id: 'alleli',
        title: 'Alleli, genotipo e fenotipo',
        body:
          "- **Gene**: unità ereditaria in una posizione precisa (**locus**) su un cromosoma.\n- **Alleli**: forme alternative di uno stesso gene. Un individuo diploide ha **due alleli** per ogni gene autosomico.\n- **Omozigote**: due alleli uguali (AA o aa). **Eterozigote**: due alleli diversi (Aa).\n- **Eterozigote composto**: due **alleli mutati diversi** dello stesso gene (es. due mutazioni differenti del CFTR, ΔF508/G542X): comune nelle malattie recessive. Distinto dal **doppio eterozigote** (eterozigote per due geni diversi).\n- **Emizigote**: un solo allele (geni dell'X nel maschio).\n- **Genotipo**: costituzione allelica. **Fenotipo**: caratteristiche osservabili, risultato di genotipo + ambiente.\n- **Dominante**: l'allele che si manifesta nell'eterozigote. **Recessivo**: si manifesta solo in omozigosi (o emizigosi).\n- **Allele selvatico (wild-type)**: la forma più comune in natura; **allele mutato**: varianti rare.\n\nA livello molecolare la dominanza non è una proprietà dell'allele \"in sé\" ma dipende dalla relazione tra quantità/attività di prodotto genico e fenotipo.",
      },
      {
        id: 'leggi',
        title: 'Le leggi di Mendel',
        body:
          "**1. Legge della dominanza (uniformità della F1)**: incrociando due linee pure che differiscono per un carattere (AA × aa), tutta la F1 è uniforme (Aa) e mostra il carattere dominante.\n\n**2. Legge della segregazione**: i due alleli di un gene si **separano** durante la formazione dei gameti; ogni gamete riceve **un solo allele**. Incrociando F1 × F1 (Aa × Aa) la F2 mostra rapporto **genotipico 1:2:1** (AA:Aa:aa) e **fenotipico 3:1**. Base cellulare: separazione dei cromosomi omologhi in **anafase I**.\n\n**3. Legge dell'assortimento indipendente**: alleli di geni **diversi** si distribuiscono nei gameti **indipendentemente** l'uno dall'altro. Un diibrido AaBb produce 4 gameti in proporzioni uguali (AB, Ab, aB, ab); F2 di AaBb × AaBb: **9:3:3:1**. Base cellulare: orientamento casuale delle coppie di omologhi in metafase I. **Vale solo per geni su cromosomi diversi o molto lontani** sullo stesso cromosoma.\n\n**Testcross (reincrocio)**: incrocio con l'omozigote recessivo per scoprire se un individuo con fenotipo dominante è AA (tutta progenie dominante) o Aa (1:1).\n\nRegole di probabilità: **regola del prodotto** per eventi indipendenti (P(aa) da Aa × Aa = 1/2 × 1/2 = 1/4); **regola della somma** per eventi mutuamente esclusivi.",
        keyPoint: 'Monoibrido F2: 3:1 (1:2:1). Diibrido F2: 9:3:3:1. Testcross Aa × aa: 1:1.',
      },
      {
        id: 'codominanza',
        title: 'Dominanza incompleta e codominanza',
        body:
          "- **Dominanza incompleta**: l'eterozigote ha un fenotipo **intermedio**. Es. bocca di leone: rosso × bianco → F1 rosa; F2 1 rosso : 2 rosa : 1 bianco (il rapporto fenotipico coincide con il genotipico). Nell'uomo: **ipercolesterolemia familiare** (eterozigoti con colesterolo elevato, omozigoti molto più gravi).\n- **Codominanza**: l'eterozigote esprime **entrambi** i fenotipi in modo pieno e distinguibile. Es. **gruppo sanguigno AB** (antigeni A e B entrambi presenti), sistema **MN**, varianti di emoglobina all'elettroforesi (HbA/HbS).",
      },
      {
        id: 'ab0',
        title: 'Alleli multipli: il sistema AB0',
        body:
          "Un gene può avere **più di due alleli nella popolazione** (**poliallelia**), anche se ogni individuo ne porta al massimo due.\n\nIl gene **AB0** (cromosoma 9) codifica una **glicosiltransferasi** che modifica l'antigene H sui globuli rossi:\n- **Iᴬ**: aggiunge N-acetilgalattosammina → antigene **A**;\n- **Iᴮ**: aggiunge galattosio → antigene **B**;\n- **i (0)**: enzima non funzionale (delezione con frameshift) → nessuna modifica (solo antigene H).\n\nRelazioni: **Iᴬ e Iᴮ codominanti** tra loro, **entrambi dominanti su i**.",
        table: {
          caption: 'Gruppi sanguigni AB0',
          head: ['Fenotipo', 'Genotipi', 'Antigeni', 'Anticorpi nel plasma'],
          rows: [
            ['A', 'IᴬIᴬ, Iᴬi', 'A', 'anti-B'],
            ['B', 'IᴮIᴮ, Iᴮi', 'B', 'anti-A'],
            ['AB', 'IᴬIᴮ', 'A e B', 'nessuno (ricevente universale)'],
            ['0', 'ii', 'nessuno (H)', 'anti-A e anti-B (donatore universale di emazie)'],
          ],
        },
      },
      {
        id: 'pleiotropia',
        title: 'La pleiotropia',
        body:
          "Un **singolo gene influenza più caratteri fenotipici** apparentemente non correlati, perché il suo prodotto agisce in più tessuti o processi.\n\nEsempi:\n- **Sindrome di Marfan** (gene **FBN1**, fibrillina-1): alterazioni scheletriche (alta statura, arti lunghi, aracnodattilia), oculari (lussazione del cristallino) e cardiovascolari (dilatazione/dissezione aortica): la fibrillina è un componente delle fibre elastiche in tutti questi tessuti.\n- **Fenilchetonuria**: deficit di fenilalanina idrossilasi → ritardo mentale, ipopigmentazione.\n- **Anemia falciforme**: un'unica sostituzione → anemia, crisi vaso-occlusive, danno di milza, reni, polmoni, e resistenza alla malaria negli eterozigoti.\n- **Fibrosi cistica**: polmoni, pancreas, sudore salato, infertilità maschile.",
      },
      {
        id: 'epistasi',
        title: 'Epistasi e rapporti mendeliani atipici',
        body:
          "L'**epistasi** è l'interazione tra **geni diversi** in cui un gene (**epistatico**) **maschera o modifica** l'espressione di un altro gene (**ipostatico**). Altera il classico 9:3:3:1 in un diibrido.\n\n- **Epistasi recessiva (9:3:4)**: es. colore del mantello nei Labrador: gene B (nero B > marrone b) e gene E (deposizione del pigmento); **ee** è giallo indipendentemente da B. F2: 9 neri : 3 marroni : 4 gialli. Nell'uomo: **fenotipo Bombay** – gli individui **hh** non producono l'antigene H, quindi non possono formare A o B e risultano di \"gruppo 0\" anche se hanno alleli Iᴬ o Iᴮ.\n- **Epistasi dominante (12:3:1)**: l'allele dominante di un gene maschera l'altro (es. colore della zucca).\n- **Epistasi doppia recessiva / complementazione (9:7)**: servono almeno un allele dominante di ciascuno dei due geni per il fenotipo (es. due enzimi successivi di una via: sordità congenita da due geni diversi; due genitori sordi possono avere figli udenti).\n- **Geni duplicati (15:1)**: basta un allele dominante di uno qualsiasi dei due geni.\n\nAltri rapporti atipici: **alleli letali** (es. 2:1 quando l'omozigote dominante muore: gene giallo nei topi), dominanza incompleta (1:2:1), associazione genica (vedi dopo).",
        table: {
          caption: 'Rapporti in F2 di un diibrido',
          head: ['Interazione', 'Rapporto'],
          rows: [
            ['Assortimento indipendente, nessuna interazione', '9:3:3:1'],
            ['Epistasi recessiva', '9:3:4'],
            ['Epistasi dominante', '12:3:1'],
            ['Complementazione (doppia recessiva)', '9:7'],
            ['Geni duplicati', '15:1'],
          ],
        },
      },
    ],
    steps: {
      title: 'Come risolvere un problema di genetica mendeliana',
      items: ['Definire i simboli degli alleli e la relazione di dominanza', 'Scrivere i genotipi dei genitori', 'Elencare i gameti possibili (segregazione e assortimento)', 'Costruire il quadrato di Punnett o usare la regola del prodotto', 'Ricavare rapporti genotipici e fenotipici', 'Verificare se i dati osservati suggeriscono epistasi o associazione'],
    },
    examples: [
      'Due genitori Aa per la fibrosi cistica: ogni figlio ha 1/4 di probabilità di essere malato, 1/2 di essere portatore, 1/4 di essere omozigote sano. Il rischio è lo stesso per ogni gravidanza ("il caso non ha memoria").',
      'Madre di gruppo A (Iᴬi) e padre di gruppo B (Iᴮi) possono avere figli di tutti e quattro i gruppi, ciascuno con probabilità 1/4.',
      'Probabilità che da AaBb × AaBb nasca un aabb: 1/4 × 1/4 = 1/16.',
    ],
    deepDive:
      "Le leggi di Mendel furono \"riscoperte\" nel 1900 (de Vries, Correns, Tschermak) e la **teoria cromosomica dell'ereditarietà** (Sutton e Boveri, 1902-1903) ne fornì la base fisica: il comportamento dei geni rispecchia quello dei cromosomi in meiosi. Morgan, con Drosophila, dimostrò che specifici geni stanno su specifici cromosomi (il gene white sull'X).",
    links: ['u4-associazione', 'u4-alberi', 'u7-meiosi', 'u4-penetranza'],
    mistakes: [
      'Confondere eterozigote composto (due alleli mutati diversi dello stesso gene) e doppio eterozigote (due geni).',
      'Confondere dominanza incompleta (intermedio) e codominanza (entrambi espressi).',
      'Confondere epistasi (tra geni diversi) e dominanza (tra alleli dello stesso gene).',
      'Pensare che "dominante" significhi "più frequente".',
      'Applicare l\'assortimento indipendente a geni vicini sullo stesso cromosoma.',
    ],
    summary: [
      'Alleli, omo-/eterozigosi, eterozigosi composta; genotipo e fenotipo.',
      'Mendel: dominanza, segregazione (3:1), assortimento indipendente (9:3:3:1).',
      'Dominanza incompleta (intermedio) e codominanza (AB, MN).',
      'AB0: alleli multipli, Iᴬ = Iᴮ > i.',
      'Pleiotropia: un gene, più caratteri (Marfan).',
      'Epistasi: un gene maschera un altro (9:3:4, 12:3:1, 9:7, 15:1; Bombay).',
    ],
    flashcards: fc([
      ['Che cos\'è un eterozigote composto?', 'Individuo con due alleli mutati diversi dello stesso gene (es. due diverse mutazioni CFTR).'],
      ['Enuncia la legge della segregazione.', 'I due alleli di un gene si separano nella formazione dei gameti: ogni gamete riceve un solo allele.'],
      ['Rapporto F2 di un diibrido senza interazioni?', '9:3:3:1.'],
      ['Codominanza: esempio?', 'Gruppo sanguigno AB: antigeni A e B entrambi espressi.'],
      ['Che cos\'è la pleiotropia?', 'Un singolo gene influenza più caratteri fenotipici (es. FBN1 nella sindrome di Marfan).'],
      ['Che cos\'è il fenotipo Bombay?', 'Individui hh senza antigene H: non formano antigeni A o B e appaiono di gruppo 0 anche con alleli Iᴬ/Iᴮ (epistasi).'],
      ['Rapporto dell\'epistasi recessiva?', '9:3:4.'],
      ['A che cosa serve il testcross?', 'Incrocio con un omozigote recessivo per determinare se un individuo dominante è omozigote o eterozigote.'],
    ]),
    quiz: [
      sq('Da Aa × Aa, quale frazione dei figli con fenotipo dominante è eterozigote?', ['1/4', '1/2', '2/3', '3/4'], 2, 'Tra i 3/4 dominanti, 2 su 3 sono Aa.', 'ragionamento'),
      sq('Un uomo di gruppo AB e una donna di gruppo 0 possono avere figli di gruppo:', ['Solo AB', 'A o B', 'A, B, AB, 0', 'Solo 0'], 1, 'IᴬIᴮ × ii → Iᴬi (A) o Iᴮi (B).', 'ragionamento'),
      mq('Quali situazioni modificano il rapporto 9:3:3:1?', ['Epistasi', 'Associazione genica', 'Assortimento indipendente', 'Alleli letali'], [0, 1, 3], 'L\'assortimento indipendente produce proprio 9:3:3:1.'),
      sq('Due genitori sordi (per mutazioni in geni diversi) hanno tutti figli udenti. È un esempio di:', ['Codominanza', 'Complementazione', 'Pleiotropia', 'Penetranza incompleta'], 1, 'aaBB × AAbb → AaBb: ogni gene ha un allele funzionante.', 'ragionamento'),
      sq('L\'ipercolesterolemia familiare, con eterozigoti affetti in modo intermedio e omozigoti gravi, illustra:', ['Codominanza', 'Dominanza incompleta', 'Epistasi', 'Imprinting'], 1, 'Fenotipo intermedio nell\'eterozigote.', 'definizione'),
      oq('Qual è la probabilità che due genitori eterozigoti per un carattere recessivo abbiano 3 figli tutti sani (fenotipo)?', '(3/4)³ = 27/64 ≈ 42%: ogni figlio ha indipendentemente 3/4 di probabilità di non essere malato; si applica la regola del prodotto.', 'Regola del prodotto per eventi indipendenti.'),
    ],
    oral: [
      oral('Enuncia e spiega le leggi di Mendel.', "Mendel, incrociando linee pure di pisello, formulò tre leggi. La prima, dell'uniformità o dominanza, afferma che incrociando due linee pure per un carattere la F1 è uniforme e mostra il carattere dominante. La seconda, della segregazione, afferma che i due alleli di un gene si separano nei gameti, per cui ogni gamete ne riceve uno; dall'autofecondazione della F1 si ottiene in F2 un rapporto genotipico 1:2:1 e fenotipico 3:1; la base cellulare è la separazione degli omologhi in anafase I. La terza, dell'assortimento indipendente, afferma che alleli di geni diversi si distribuiscono indipendentemente, dando in un diibrido un rapporto 9:3:3:1; dipende dall'orientamento casuale degli omologhi in metafase I e vale per geni su cromosomi diversi o molto distanti. Il testcross permette di distinguere omozigoti dominanti ed eterozigoti. Eccezioni come epistasi, associazione e dominanza incompleta modificano questi rapporti.", ['Tre leggi', 'Rapporti 3:1 e 9:3:3:1', 'Base meiotica', 'Limiti (associazione)'], ['Testcross', 'Regole di probabilità'], ['Dimenticare che l\'assortimento indipendente non vale per geni associati']),
    ],
  },
  {
    id: 'u4-associazione',
    unit: 4,
    title: 'Associazione genica e mappe',
    minutes: 30,
    covers: ['4.associazione', '4.mappe'],
    intro:
      "Ogni cromosoma porta centinaia o migliaia di geni: quelli vicini sullo stesso cromosoma tendono a essere ereditati insieme, violando l'assortimento indipendente. Il **crossing over** può separarli: la sua frequenza permette di costruire **mappe genetiche**.",
    sections: [
      {
        id: 'associazione',
        title: 'Associazione completa e incompleta',
        body:
          "Geni sullo stesso cromosoma sono **associati** (linked) e formano un **gruppo di associazione**.\n\n- **Associazione completa**: geni così vicini che il crossing over tra loro è praticamente assente: il diibrido produce solo i **gameti parentali** (es. AB e ab). Un diibrido AB/ab in testcross dà solo 1:1 invece di 1:1:1:1.\n- **Associazione incompleta**: il **crossing over** in profase I tra cromatidi non fratelli di omologhi produce anche **gameti ricombinanti** (Ab, aB), ma in **frequenza inferiore al 50%**; i parentali sono più frequenti.\n\n**Fase**: in un doppio eterozigote gli alleli possono essere in **cis (accoppiamento)** AB/ab o in **trans (repulsione)** Ab/aB: cambia quali gameti sono parentali e quali ricombinanti.\n\n**Frequenza di ricombinazione (RF)** = ricombinanti / totale. **RF < 50%** → associazione; **RF = 50%** → comportamento indipendente (geni su cromosomi diversi o molto lontani, dove i crossing over multipli \"randomizzano\").\n\nStoricamente: **Morgan** (Drosophila, 1910-1911) osservò l'associazione dei caratteri e la spiegò con lo scambio fisico tra cromosomi; il suo studente **Sturtevant** costruì la prima mappa genetica (1913).",
      },
      {
        id: 'mappe',
        title: 'Mappe genetiche e fisiche',
        body:
          "**Mappe genetiche (di associazione)**: posizioni relative basate sulla **frequenza di ricombinazione**. **1% di ricombinazione = 1 centiMorgan (cM)** = 1 unità di mappa. Più due geni sono lontani, più è probabile un crossing over tra loro. Con i **testcross a tre punti** si determinano ordine dei geni e distanze (il doppio crossing over, il più raro, identifica il gene centrale). Le distanze genetiche non sono perfettamente additive a grandi distanze per i **crossing over multipli** (doppi crossing over non visibili) e per l'**interferenza**. La frequenza di ricombinazione varia lungo il genoma (*hot spots*) e tra i sessi (più alta nelle femmine nell'uomo). Nell'uomo, in media, **1 cM ≈ 1 Mb**.\n\n**Mappe fisiche**: distanze reali in **paia di basi**, ottenute con metodi molecolari: mappe di **restrizione**, **ibridazione in situ (FISH)**, cloni sovrapposti (contig), mappe di **STS**, e la mappa definitiva: la **sequenza completa** del genoma (Progetto Genoma Umano, 2001-2003; sequenza completa telomero-telomero, 2022).\n\nUtilità medica: l'**analisi di linkage** in famiglie con marcatori polimorfici (microsatelliti, SNP) ha permesso di localizzare geni di malattia (es. Huntington sul 4p, fibrosi cistica sul 7q) prima di conoscerne la funzione (**clonaggio posizionale**). Oggi si usano anche studi di associazione genome-wide (GWAS).",
        table: {
          caption: 'Mappa genetica vs fisica',
          head: ['', 'Genetica', 'Fisica'],
          rows: [
            ['Unità', 'centiMorgan (cM)', 'paia di basi (bp, kb, Mb)'],
            ['Base', 'Frequenza di ricombinazione', 'Distanza molecolare reale'],
            ['Metodo', 'Incroci, analisi di famiglie', 'Restrizione, FISH, sequenziamento'],
            ['Limite', 'Non lineare a grandi distanze, varia per regione', 'Non dice nulla sulla ricombinazione'],
          ],
        },
      },
    ],
    steps: {
      title: 'Calcolare una distanza di mappa da un testcross',
      items: ['Incrociare il doppio eterozigote con il doppio omozigote recessivo', 'Classificare la progenie in parentali (più frequenti) e ricombinanti (meno frequenti)', 'RF = ricombinanti / totale × 100', 'Distanza in cM = RF (per distanze brevi)', 'Con tre geni, il doppio ricombinante (classe più rara) indica il gene centrale'],
    },
    examples: [
      'Testcross AB/ab × ab/ab: 420 AB, 410 ab, 85 Ab, 85 aB → RF = 170/1000 = 17% → 17 cM.',
      'Analogia: due persone sedute vicine su un autobus scendono spesso insieme alla stessa fermata; più sono lontane, più è probabile che qualcosa (crossing over) le separi.',
    ],
    deepDive:
      "Il **linkage disequilibrium** (associazione preferenziale di alleli di loci vicini nella popolazione) permette di identificare aplotipi ancestrali e di usare SNP marcatori come \"proxy\" di varianti causali. L'aplotipo HLA è un esempio di regione con forte linkage, importante nei trapianti.",
    links: ['u4-mendel', 'u7-meiosi', 'u2-genoma-umano'],
    mistakes: [
      'Pensare che la RF possa superare il 50%.',
      'Confondere il centiMorgan (unità di ricombinazione) con una distanza fisica fissa.',
      'Dimenticare la fase cis/trans quando si identificano i parentali.',
    ],
    summary: [
      'Geni associati: sullo stesso cromosoma, ereditati insieme; associazione completa o incompleta.',
      'Crossing over → ricombinanti; RF < 50% indica associazione.',
      '1% RF = 1 cM; mappe genetiche da incroci a due e tre punti.',
      'Mappe fisiche in bp (restrizione, FISH, sequenza); nell\'uomo ~1 cM ≈ 1 Mb.',
    ],
    flashcards: fc([
      ['Che cosa indica una frequenza di ricombinazione del 50%?', 'Geni che si comportano come indipendenti: su cromosomi diversi o molto lontani.'],
      ['Che cos\'è il centiMorgan?', 'Distanza di mappa corrispondente all\'1% di ricombinazione.'],
      ['Differenza tra associazione completa e incompleta?', 'Completa: nessun ricombinante. Incompleta: ricombinanti presenti ma < 50%.'],
      ['Come si identifica il gene centrale in un incrocio a tre punti?', 'Confrontando i parentali con i doppi ricombinanti (classe più rara): il gene che "cambia posto" è quello centrale.'],
      ['Mappa fisica: unità e metodi?', 'Paia di basi; mappe di restrizione, FISH, contig, sequenziamento.'],
    ]),
    quiz: [
      sq('In un testcross di un doppio eterozigote si ottengono 45% AB, 45% ab, 5% Ab, 5% aB. La distanza tra i geni è:', ['5 cM', '10 cM', '45 cM', '90 cM'], 1, 'Ricombinanti = 10%.', 'ragionamento'),
      sq('Due geni con RF = 50%:', ['Sono sicuramente sullo stesso cromosoma', 'Sono necessariamente su cromosomi diversi', 'Si comportano come indipendenti', 'Sono completamente associati'], 2, 'Possono essere su cromosomi diversi o molto lontani sullo stesso.', 'ragionamento'),
      mq('Quali sono metodi per costruire mappe fisiche?', ['FISH', 'Sequenziamento', 'Frequenza di ricombinazione', 'Mappe di restrizione'], [0, 1, 3], 'La RF è la base delle mappe genetiche.'),
      oq('Perché le distanze genetiche tra geni molto lontani sottostimano la distanza reale?', 'Perché tra due geni lontani possono avvenire crossing over multipli: un numero pari di scambi riporta gli alleli nella configurazione parentale e non viene rilevato come ricombinazione. La RF non può superare il 50% anche se il numero medio di crossing over aumenta.', 'Pensa ai doppi crossing over.'),
    ],
    oral: [
      oral('Che cosa sono l\'associazione genica e le mappe genetiche?', "Due geni sono associati quando si trovano sullo stesso cromosoma e tendono a essere ereditati insieme, contraddicendo l'assortimento indipendente. Se sono molto vicini l'associazione è completa e un doppio eterozigote produce solo gameti parentali; altrimenti il crossing over in profase I tra cromatidi non fratelli genera gameti ricombinanti con frequenza inferiore al 50%. La frequenza di ricombinazione è proporzionale alla distanza: l'1% corrisponde a un centiMorgan; su questa base Sturtevant costruì la prima mappa genetica, e con gli incroci a tre punti si determina l'ordine dei geni. Le mappe fisiche misurano invece la distanza reale in paia di basi con metodi come mappe di restrizione, FISH e sequenziamento; nell'uomo in media 1 cM corrisponde a circa 1 Mb, ma il rapporto varia. L'analisi di linkage ha permesso di localizzare molti geni di malattia.", ['Definizione di associazione', 'Crossing over e ricombinanti', 'cM', 'Mappe fisiche'], ['Fase cis/trans', 'Incrocio a tre punti', 'Clonaggio posizionale'], ['Dire che RF > 50% è possibile']),
    ],
  },
  {
    id: 'u4-penetranza',
    unit: 4,
    title: "Penetranza, espressività, caratteri poligenici e imprinting",
    minutes: 30,
    covers: ['4.penetranza', '4.poligenici', '4.imprinting'],
    intro:
      "Il genotipo non determina il fenotipo in modo rigido: l'espressione dei geni è modulata da altri geni, dall'ambiente, dal caso e dall'origine parentale dell'allele. Questi concetti spiegano perché due persone con la stessa mutazione possono avere quadri clinici molto diversi.",
    sections: [
      {
        id: 'penetranza',
        title: 'Penetranza ed espressività',
        body:
          "- **Penetranza**: la **percentuale di individui** con un determinato genotipo che **manifesta il fenotipo** associato. È un concetto **tutto-o-nulla** riferito alla popolazione. **Completa** (100%) o **incompleta** (< 100%). Es.: mutazioni di **BRCA1** hanno penetranza per il cancro della mammella di ~60-70% entro i 70-80 anni; il **retinoblastoma** ereditario ~90%. La penetranza può essere **età-dipendente** (Huntington: quasi 100% ma esordio tipicamente adulto).\n- **Espressività**: il **grado o la gravità** con cui il fenotipo si manifesta **negli individui che lo esprimono**. **Variabile** quando portatori della stessa mutazione mostrano quadri diversi. Es.: **neurofibromatosi di tipo 1** (dalle sole macchie caffellatte a neurofibromi multipli e tumori), **sindrome di Marfan**, polidattilia.\n\nCause: **geni modificatori**, **ambiente** (dieta nella fenilchetonuria), **eventi casuali** (inattivazione dell'X, secondo colpo somatico), **mosaicismo**.\n\nIn un albero genealogico la penetranza incompleta può far \"**saltare una generazione**\" a un carattere dominante.",
        keyPoint: 'Penetranza = SE il fenotipo compare (% dei portatori). Espressività = QUANTO è grave.',
      },
      {
        id: 'poligenici',
        title: 'Caratteri poligenici ed eredità quantitativa',
        body:
          "Molti caratteri (statura, peso, pressione arteriosa, colore della pelle, intelligenza, glicemia) non hanno classi distinte ma una **variazione continua** con distribuzione **a campana (gaussiana)**. Sono **caratteri quantitativi**, determinati da:\n\n- **molti geni** (eredità **poligenica**), ciascuno con un **piccolo effetto additivo**;\n- **fattori ambientali**.\n\nModello: con un solo gene a due alleli additivi si hanno 3 classi; con 2 geni 5 classi; con n geni 2n+1 classi: aumentando i geni e aggiungendo l'effetto dell'ambiente la distribuzione diventa continua.\n\nL'**ereditabilità** (h²) è la frazione della variabilità fenotipica di una popolazione attribuibile alla variabilità genetica (stimata con studi sui gemelli monozigoti e dizigoti, e sulle adozioni). Non indica quanto di un carattere di un individuo è \"dovuto ai geni\".\n\nLe **malattie multifattoriali** (diabete di tipo 2, ipertensione, malformazioni come labiopalatoschisi, molte malattie psichiatriche) derivano dall'interazione di molte varianti genetiche e ambiente; spesso si usa il **modello a soglia**: la malattia compare quando la \"suscettibilità\" complessiva supera una soglia. Il rischio di ricorrenza nei familiari è più alto rispetto alla popolazione ma molto inferiore ai rapporti mendeliani.",
      },
      {
        id: 'imprinting',
        title: 'Imprinting genomico',
        body:
          "Per alcuni geni (~100-200 nell'uomo) si esprime **solo l'allele ereditato da uno specifico genitore**: l'altro è silenziato **epigeneticamente**. L'imprinting viola il presupposto mendeliano che alleli materni e paterni siano equivalenti.\n\n**Meccanismo**: **metilazione differenziale del DNA** in regioni di controllo (**ICR**, *imprinting control regions*) stabilita nella **linea germinale** in modo diverso nello spermatozoo e nell'oocita, mantenuta nelle cellule somatiche per tutta la vita (resistente alla riprogrammazione dopo la fecondazione), e **cancellata e reimpostata** nelle cellule germinali primordiali secondo il sesso dell'individuo. Coinvolge anche lncRNA (es. H19, Airn) e isolatori legati da CTCF.\n\n**Esempi**:\n- **IGF2** (fattore di crescita): espresso solo dall'allele **paterno**; **H19**: solo dal materno.\n- Regione **15q11-q13**:\n  - **Sindrome di Prader-Willi**: perdita dei geni espressi dal **paterno** (es. SNRPN) – per delezione paterna (~70%) o **disomia uniparentale materna** (~25%). Ipotonia neonatale, poi iperfagia e obesità, ipogonadismo, deficit cognitivo.\n  - **Sindrome di Angelman**: perdita del gene **UBE3A** espresso nei neuroni solo dal **materno** – delezione materna, disomia uniparentale paterna o mutazioni di UBE3A. Grave ritardo, assenza di linguaggio, atassia, risate frequenti, epilessia.\n- **Sindrome di Beckwith-Wiedemann** (11p15, eccesso di IGF2): iperaccrescimento.\n\nIpotesi evolutiva (**conflitto parentale**): i geni paterni favoriscono la crescita fetale (sfruttamento delle risorse materne), quelli materni la limitano.",
        table: {
          caption: 'Prader-Willi vs Angelman (15q11-q13)',
          head: ['', 'Prader-Willi', 'Angelman'],
          rows: [
            ['Contributo mancante', 'Paterno', 'Materno'],
            ['Gene chiave', 'SNRPN e altri', 'UBE3A'],
            ['Delezione', 'Sul 15 paterno', 'Sul 15 materno'],
            ['Disomia uniparentale', 'Materna', 'Paterna'],
          ],
        },
      },
    ],
    examples: [
      'Analogia: la penetranza è "quante lampadine si accendono" premendo l\'interruttore; l\'espressività è "quanto brilla" ciascuna lampadina accesa.',
      'Nella fenilchetonuria, un genotipo malato con dieta povera di fenilalanina dà un fenotipo quasi normale: l\'ambiente modula l\'espressione.',
      'La stessa delezione 15q11-q13 dà Prader-Willi se è sul cromosoma del padre, Angelman se è su quello della madre.',
    ],
    deepDive:
      "La **disomia uniparentale (UPD)** – due copie di un cromosoma (o di una regione) dallo stesso genitore – nasce spesso da \"**trisomy rescue**\": uno zigote trisomico perde uno dei tre cromosomi, e se perde quello dell'unico genitore che ne aveva fornito uno, il risultato è un'UPD. Ha conseguenze solo se il cromosoma contiene geni soggetti a imprinting o se svela mutazioni recessive (isodisomia).",
    links: ['u4-mendel', 'u2-cromatina', 'u4-alberi', 'u7-meiosi'],
    mistakes: [
      'Confondere penetranza (presenza del fenotipo) ed espressività (gravità).',
      'Pensare che l\'imprinting sia una mutazione: è un silenziamento epigenetico reversibile tra generazioni.',
      'Invertire Prader-Willi (manca il paterno) e Angelman (manca il materno).',
      'Interpretare l\'ereditabilità come proporzione individuale "dovuta ai geni".',
    ],
    summary: [
      'Penetranza: % di portatori che manifestano il fenotipo; espressività: grado di manifestazione.',
      'Caratteri quantitativi: poligenici + ambiente, distribuzione continua; modello a soglia per malattie multifattoriali.',
      'Imprinting: espressione monoallelica dipendente dal genitore di origine, metilazione delle ICR.',
      'Prader-Willi (perdita paterno) e Angelman (perdita materno, UBE3A).',
    ],
    flashcards: fc([
      ['Definisci penetranza.', 'Percentuale di individui con un genotipo che manifesta il fenotipo corrispondente.'],
      ['Definisci espressività.', 'Grado o gravità con cui il fenotipo si manifesta negli individui che lo esprimono.'],
      ['Caratteristiche dell\'eredità quantitativa?', 'Molti geni ad effetto additivo + ambiente → variazione continua a distribuzione gaussiana.'],
      ['Che cos\'è l\'imprinting genomico?', 'Espressione di un solo allele in base al genitore d\'origine, per silenziamento epigenetico (metilazione) stabilito nella linea germinale.'],
      ['Causa della sindrome di Angelman?', 'Perdita della funzione dell\'allele materno di UBE3A (15q11-q13): delezione materna, UPD paterna o mutazione.'],
      ['Causa della sindrome di Prader-Willi?', 'Perdita dei geni paterni di 15q11-q13: delezione paterna o UPD materna.'],
      ['Quale allele di IGF2 è espresso?', 'Il paterno.'],
    ]),
    quiz: [
      sq('Una mutazione dominante presente in 100 persone causa la malattia in 80 di esse. La penetranza è:', ['20%', '80%', '100%', 'Non calcolabile'], 1, '80/100.', 'definizione'),
      sq('Un bambino con disomia uniparentale materna del cromosoma 15 avrà probabilmente:', ['Angelman', 'Prader-Willi', 'Sindrome di Down', 'Nessun fenotipo'], 1, 'Manca il contributo paterno di 15q11-q13.', 'ragionamento'),
      mq('Quali sono caratteristiche dei caratteri quantitativi?', ['Variazione continua', 'Controllo poligenico', 'Influenza ambientale', 'Rapporti 3:1 netti'], [0, 1, 2], 'I rapporti 3:1 sono tipici dei caratteri monogenici.'),
      sq('Due fratelli con la stessa mutazione NF1 mostrano uno solo macchie caffellatte, l\'altro numerosi neurofibromi. Questo illustra:', ['Penetranza incompleta', 'Espressività variabile', 'Imprinting', 'Epistasi'], 1, 'Entrambi manifestano la malattia ma con gravità diversa.', 'confronto'),
      oq('Perché l\'imprinting deve essere cancellato e reimpostato nelle cellule germinali?', 'Perché un individuo trasmette ai figli cromosomi ricevuti sia dal padre sia dalla madre, ma come genitore deve marcarli tutti secondo il proprio sesso: un uomo deve trasmettere sempre un imprinting "paterno" anche sul cromosoma ereditato dalla madre. Nelle cellule germinali primordiali la metilazione delle ICR viene cancellata e ristabilita secondo il sesso.', 'L\'imprinting riflette il genitore che trasmette, non il nonno.'),
    ],
    oral: [
      oral("Spiega l'imprinting genomico con un esempio.", "L'imprinting genomico è un fenomeno epigenetico per cui alcuni geni sono espressi solo dall'allele di uno specifico genitore. Si basa sulla metilazione differenziale del DNA in regioni di controllo, stabilita durante la gametogenesi in modo diverso nello spermatozoo e nell'oocita, mantenuta nelle cellule somatiche e cancellata e reimpostata nelle cellule germinali secondo il sesso dell'individuo. Esempio: nella regione 15q11-q13, alcuni geni come SNRPN sono espressi solo dal cromosoma paterno, mentre UBE3A nei neuroni solo dal materno. La perdita del contributo paterno, per delezione o disomia uniparentale materna, causa la sindrome di Prader-Willi; la perdita del contributo materno, per delezione, disomia paterna o mutazione di UBE3A, causa la sindrome di Angelman. Altro esempio: IGF2 espresso solo dal padre e H19 solo dalla madre.", ['Definizione', 'Metilazione delle ICR', 'Reset nella linea germinale', 'Prader-Willi e Angelman'], ['IGF2/H19', 'Disomia uniparentale', 'Ipotesi del conflitto'], ['Invertire le due sindromi']),
    ],
  },
  {
    id: 'u4-cariotipo',
    unit: 4,
    title: 'Cariotipo umano e alterazioni cromosomiche',
    minutes: 35,
    covers: ['4.cariotipo', '4.bandeggio', '4.numeriche', '4.strutturali', '4.trisomia21'],
    intro:
      "Il **cariotipo** è l'insieme dei cromosomi di una cellula, ordinato per dimensione e forma. Analizzarlo permette di diagnosticare anomalie numeriche e strutturali responsabili di circa il 50% degli aborti spontanei del primo trimestre e di molte sindromi.",
    sections: [
      {
        id: 'cariotipo',
        title: 'Cromosomi umani e cariotipo',
        body:
          "L'uomo è **diploide (2n = 46)**: 23 coppie di **cromosomi omologhi**, uno di origine materna e uno paterna, con gli stessi geni nello stesso ordine (ma alleli eventualmente diversi). **22 coppie di autosomi** + **1 coppia di cromosomi sessuali** (XX femmina, XY maschio). I gameti sono **aploidi (n = 23)**.\n\n**Allestimento**: cellule in divisione (linfociti del sangue stimolati con fitoemoagglutinina, amniociti, villi coriali) → blocco in **metafase** con **colchicina** (inibisce i microtubuli) → shock ipotonico → fissazione → colorazione → fotografia → ordinamento in 7 gruppi (A-G) per dimensione e posizione del centromero.\n\nNomenclatura: **p** = braccio corto (*petit*), **q** = braccio lungo; es. 46,XX; 47,XY,+21; 46,XY,del(5p).",
      },
      {
        id: 'bandeggio',
        title: 'La tecnica del bandeggio',
        body:
          "Il **bandeggio** produce su ogni cromosoma un pattern caratteristico di bande chiare e scure, permettendo di identificarlo e di vederne le alterazioni strutturali.\n\n- **Bande G** (Giemsa, dopo digestione con tripsina): la tecnica standard. Le **bande scure** corrispondono a regioni **ricche in AT**, povere di geni, eterocromatiche e a replicazione tardiva; le **bande chiare** a regioni ricche in GC e geni.\n- **Bande Q** (quinacrina, fluorescenza): pattern simile alle G.\n- **Bande R** (reverse): inverse delle G.\n- **Bande C**: colorano l'eterocromatina costitutiva centromerica.\n\nRisoluzione: ~400-550 bande per genoma aploide (fino a 850 in prometafase); si vedono alterazioni ≥ 5-10 Mb. Per alterazioni più piccole si usano **FISH** (sonde fluorescenti specifiche) e **array-CGH**/SNP-array (variazioni del numero di copie).",
      },
      {
        id: 'numeriche',
        title: 'Anomalie numeriche: euploidia, aneuploidia, poliploidia',
        body:
          "- **Euploidia**: numero di cromosomi multiplo esatto del corredo aploide (n, 2n...). Il normale per l'uomo è 2n.\n- **Poliploidia**: corredi completi in più (3n = 69 **triploidia**, 4n tetraploidia). Nell'uomo incompatibile con la vita (triploidie: aborto, causate di solito da dispermia o gamete diploide); normale in alcuni tessuti (epatociti, megacariociti) e comune nelle piante.\n- **Aneuploidia**: presenza di uno o più cromosomi **in più o in meno** (non un intero corredo): **monosomia** (2n−1) o **trisomia** (2n+1). Causa principale: **non-disgiunzione** in meiosi (I o II) o in mitosi (mosaicismi). Il rischio aumenta con l'**età materna**.\n\nAneuploidie compatibili con la vita nell'uomo: trisomie **21** (Down), **18** (Edwards), **13** (Patau); aneuploidie dei sessuali: **45,X** (**Turner**), **47,XXY** (**Klinefelter**), 47,XXX, 47,XYY. Le monosomie autosomiche non sono vitali.",
      },
      {
        id: 'strutturali',
        title: 'Anomalie strutturali',
        body:
          "Derivano da **rotture** cromosomiche seguite da riunioni anomale (o da ricombinazione non allelica tra sequenze ripetute).\n\n- **Delezione**: perdita di un segmento (terminale o interstiziale). Es. **sindrome del cri-du-chat** (del 5p), **sindrome di DiGeorge/velocardiofacciale** (microdelezione 22q11.2), Williams (7q11.23).\n- **Duplicazione/inserzione**: un segmento è presente in più copie o inserito in un'altra posizione.\n- **Inversione**: un segmento ruota di 180°. **Paracentrica** (non include il centromero) o **pericentrica** (lo include). Bilanciata (nessuna perdita) ma in meiosi forma **anse di inversione** e il crossing over al suo interno genera gameti sbilanciati.\n- **Traslocazione**:\n  - **reciproca**: scambio di segmenti tra cromosomi non omologhi. Se bilanciata il portatore è di solito sano ma ha rischio di gameti sbilanciati (aborti, figli con anomalie). In meiosi forma una figura a **croce (quadrivalente)**. Es. oncologico: **t(9;22)** = cromosoma **Philadelphia** con il gene di fusione **BCR-ABL** (leucemia mieloide cronica).\n  - **robertsoniana**: fusione dei bracci lunghi di due **acrocentrici** (13, 14, 15, 21, 22) con perdita dei bracci corti (che contengono rDNA ripetuto, presente anche negli altri acrocentrici): il portatore ha 45 cromosomi ed è sano.\n- **Isocromosoma**: due bracci identici (es. i(Xq) in alcune Turner). **Cromosoma ad anello**.",
      },
      {
        id: 'down',
        title: "L'esempio della trisomia 21",
        body:
          "La **sindrome di Down** (≈ 1/700 nati) è l'aneuploidia autosomica vitale più comune.\n\n**Meccanismi citogenetici**:\n- **Trisomia libera (47,XX/XY,+21)**, ~95%: per **non-disgiunzione meiotica**, nell'**~90% di origine materna**, soprattutto in **meiosi I**. Il rischio cresce con l'**età materna** (circa 1/1500 a 20 anni, 1/350 a 35, 1/100 a 40, 1/30 a 45), legato al lungo arresto degli oociti in profase I (dalla vita fetale fino all'ovulazione) con deterioramento delle coesine e dei chiasmi. Rischio di ricorrenza basso (~1%).\n- **Traslocazione robertsoniana**, ~4%: es. 46,XX,der(14;21)(q10;q10),+21: tre copie di 21q pur con 46 cromosomi. Può essere ereditata da un genitore portatore bilanciato → **rischio di ricorrenza elevato** (~10-15% se la madre è portatrice, ~2-5% se il padre; 100% nel caso raro rob(21;21)). Indipendente dall'età. Richiede il cariotipo dei genitori.\n- **Mosaicismo**, ~1-2%: 46/47,+21 per non-disgiunzione **mitotica** post-zigotica: quadro spesso più lieve.\n\n**Quadro clinico**: disabilità intellettiva di grado variabile, ipotonia, dismorfismi (rime palpebrali oblique, plica epicantica, solco palmare unico), cardiopatie congenite (~40-50%, difetti del setto atrio-ventricolare), atresia duodenale, aumentato rischio di leucemie, ipotiroidismo e **Alzheimer precoce** (il gene **APP** è sul cromosoma 21 → effetto dosaggio).\n\n**Diagnosi prenatale**: screening (test combinato: translucenza nucale + biochimica; **DNA fetale libero nel sangue materno**, NIPT) e diagnosi (villocentesi, amniocentesi con cariotipo/FISH/QF-PCR).",
      },
    ],
    examples: [
      'Analogia: il cariotipo è come l\'indice di un\'enciclopedia in 23 volumi doppi: si controlla che non manchi un volume, che non ce ne sia uno in più e che le pagine non siano strappate o scambiate.',
      'Un portatore di traslocazione bilanciata è sano ma una coppia con aborti ripetuti dovrebbe fare il cariotipo.',
    ],
    deepDive:
      "La **non-disgiunzione in meiosi I** produce gameti che portano entrambi gli omologhi (uno materno e uno paterno del genitore), mentre in **meiosi II** produce gameti con due cromatidi fratelli identici (salvo ricombinazione). Con marcatori polimorfici (microsatelliti) del cromosoma 21 è possibile stabilire nel figlio trisomico il genitore e la divisione meiotica in cui è avvenuto l'errore.",
    links: ['u7-meiosi', 'u2-cromosomi', 'u4-mutazioni', 'u7-mitosi'],
    mistakes: [
      'Dire che la poliploidia è un\'aneuploidia: la poliploidia è euploide (corredi interi).',
      'Pensare che la Down da traslocazione dipenda dall\'età materna.',
      'Confondere inversione paracentrica (senza centromero) e pericentrica.',
      'Dire che il portatore di traslocazione robertsoniana bilanciata è malato: è fenotipicamente normale con 45 cromosomi.',
    ],
    summary: [
      '2n = 46: 22 coppie di autosomi + XX/XY; cariotipo in metafase (colchicina).',
      'Bande G: scure = ricche in AT, povere di geni; FISH e array per alterazioni piccole.',
      'Poliploidia (corredi interi) vs aneuploidia (singoli cromosomi; non-disgiunzione).',
      'Strutturali: delezioni, duplicazioni, inversioni, traslocazioni (reciproche, robertsoniane).',
      'Trisomia 21: libera (95%, età materna, meiosi I), traslocazione (4%, ereditabile), mosaico.',
    ],
    flashcards: fc([
      ['Che cosa sono i cromosomi omologhi?', 'Coppia di cromosomi (uno materno e uno paterno) con gli stessi geni nello stesso ordine.'],
      ['Che cosa rappresentano le bande G scure?', 'Regioni ricche in AT, povere di geni, eterocromatiche, a replicazione tardiva.'],
      ['Differenza tra aneuploidia e poliploidia?', 'Aneuploidia: cromosomi singoli in più/meno (2n±1). Poliploidia: corredi interi in più (3n, 4n).'],
      ['Che cos\'è una traslocazione robertsoniana?', 'Fusione dei bracci lunghi di due acrocentrici con perdita dei bracci corti; portatore con 45 cromosomi, sano.'],
      ['Meccanismi della sindrome di Down?', 'Trisomia libera (~95%), traslocazione robertsoniana (~4%), mosaicismo (~1-2%).'],
      ['Perché il rischio di trisomia 21 aumenta con l\'età materna?', 'Gli oociti restano arrestati in profase I per decenni; coesine e chiasmi si deteriorano, favorendo la non-disgiunzione.'],
      ['Che cos\'è il cromosoma Philadelphia?', 'Derivato della traslocazione t(9;22) con fusione BCR-ABL, tipico della leucemia mieloide cronica.'],
      ['Cariotipi di Turner e Klinefelter?', 'Turner 45,X; Klinefelter 47,XXY.'],
    ]),
    quiz: [
      sq('Un bambino con Down ha 46 cromosomi. La causa più probabile è:', ['Trisomia libera', 'Traslocazione robertsoniana', 'Triploidia', 'Monosomia 21'], 1, 'Il 21q in più è fuso con un altro acrocentrico: 46 cromosomi.', 'ragionamento'),
      sq('La triploidia (69 cromosomi) è un esempio di:', ['Aneuploidia', 'Poliploidia', 'Traslocazione', 'Delezione'], 1, 'Corredo intero in più.', 'definizione'),
      mq('Quali sono anomalie strutturali?', ['Inversione pericentrica', 'Trisomia 18', 'Delezione 5p', 'Traslocazione reciproca'], [0, 2, 3], 'La trisomia è numerica.'),
      sq('Per bloccare le cellule in metafase per il cariotipo si usa:', ['Tripsina', 'Colchicina', 'Giemsa', 'Fitoemoagglutinina'], 1, 'La colchicina impedisce la polimerizzazione dei microtubuli.', 'meccanismo'),
      oq('Perché è importante distinguere la trisomia 21 libera da quella da traslocazione per la consulenza genetica?', 'Perché nella trisomia libera l\'evento è sporadico (non-disgiunzione), legato all\'età materna, con rischio di ricorrenza basso (~1%); nella forma da traslocazione uno dei genitori può essere portatore bilanciato e il rischio di ricorrenza è molto più alto e indipendente dall\'età: va fatto il cariotipo dei genitori e informati anche altri familiari.', 'Collega citogenetica e rischio.'),
    ],
    oral: [
      oral('Descrivi la sindrome di Down dal punto di vista citogenetico.', "La sindrome di Down è dovuta alla presenza di tre copie, totali o della regione critica, del cromosoma 21. Nel 95% dei casi è una trisomia libera, 47,+21, dovuta a non-disgiunzione meiotica, per lo più materna e in meiosi I; il rischio aumenta con l'età materna per il lungo arresto degli oociti in profase I con deterioramento delle coesine, e il rischio di ricorrenza è basso. Circa il 4% è dovuto a traslocazione robertsoniana, ad esempio tra 14 e 21: il cariotipo ha 46 cromosomi ma tre copie di 21q; può essere ereditata da un genitore portatore bilanciato, con rischio di ricorrenza elevato e indipendente dall'età. L'1-2% è un mosaicismo da non-disgiunzione mitotica post-zigotica. Il quadro comprende disabilità intellettiva, ipotonia, dismorfismi, cardiopatie congenite e maggior rischio di leucemie e Alzheimer precoce per l'effetto dosaggio di APP. La diagnosi si basa su cariotipo, FISH o QF-PCR.", ['Tre forme e percentuali', 'Non-disgiunzione e età materna', 'Traslocazione robertsoniana e ricorrenza', 'Mosaicismo'], ['APP e Alzheimer', 'Diagnosi prenatale', 'Bandeggio'], ['Dire che tutte le Down hanno 47 cromosomi']),
    ],
  },
  {
    id: 'u4-alberi',
    unit: 4,
    title: 'Alberi genealogici e modalità di trasmissione',
    minutes: 35,
    covers: ['4.alberi', '4.autosomica', '4.x-linked', '4.mitocondriale'],
    diagram: 'pedigree',
    intro:
      "Nell'uomo non si possono fare incroci sperimentali: per capire come si trasmette un carattere si ricostruisce l'**albero genealogico** della famiglia. Riconoscere i pattern di trasmissione è una competenza di base per la consulenza genetica.",
    sections: [
      {
        id: 'simboli',
        title: 'Simboli e costruzione',
        body:
          "- **Quadrato** = maschio; **cerchio** = femmina; **rombo** = sesso non specificato.\n- Simbolo **pieno** = affetto; **vuoto** = non affetto; **punto centrale** o metà piena = portatore (eterozigote).\n- **Linea orizzontale** tra due individui = unione; **doppia linea** = **consanguineità**.\n- Linea verticale verso la generazione successiva; fratelli uniti da una linea orizzontale (in ordine di nascita).\n- Generazioni in numeri romani (I, II, III); individui in numeri arabi.\n- **Freccia** = **probando** (o propositus), l'individuo da cui è partita l'indagine.\n- Barra diagonale = deceduto.",
      },
      {
        id: 'autosomica',
        title: 'Ereditarietà autosomica dominante e recessiva',
        body:
          "**Autosomica dominante (AD)**:\n- il carattere compare in **ogni generazione** (trasmissione **verticale**);\n- un affetto ha di solito **un genitore affetto** (eccetto mutazioni de novo o penetranza incompleta);\n- **maschi e femmine** colpiti in egual misura e possono trasmettere entrambi; c'è trasmissione **maschio → maschio**;\n- figlio di un eterozigote affetto e di un non affetto: rischio **50%**;\n- due non affetti hanno figli non affetti (salvo penetranza incompleta).\nEsempi: **corea di Huntington**, **acondroplasia** (spesso de novo, età paterna), **neurofibromatosi 1**, **sindrome di Marfan**, **ipercolesterolemia familiare**, rene policistico dell'adulto, BRCA1/2.\n\n**Autosomica recessiva (AR)**:\n- il carattere può **saltare generazioni** (trasmissione **orizzontale**: più fratelli affetti, genitori sani);\n- gli affetti hanno di solito **genitori sani portatori**; rischio per ogni figlio di due portatori **25%** (e 2/3 dei figli sani sono portatori);\n- maschi e femmine colpiti in egual misura;\n- la **consanguineità** aumenta la probabilità;\n- frequenti gli **eterozigoti composti**.\nEsempi: **fibrosi cistica**, **anemia falciforme**, **β-talassemia**, **fenilchetonuria**, malattia di Tay-Sachs, atrofia muscolare spinale, la maggior parte delle malattie lisosomiali e metaboliche.",
      },
      {
        id: 'x',
        title: 'Ereditarietà legata all\'X e all\'Y',
        body:
          "I maschi sono **emizigoti** per l'X: un singolo allele recessivo sull'X si manifesta.\n\n**X-linked recessiva (XR)**:\n- colpisce **soprattutto i maschi**;\n- **nessuna trasmissione maschio → maschio** (il padre dà l'Y ai figli maschi);\n- un maschio affetto ha **tutte le figlie portatrici** e figli maschi sani;\n- una madre portatrice: **50% dei figli maschi affetti**, 50% delle figlie portatrici;\n- trasmissione \"a salto di generazione\" attraverso femmine portatrici (pattern a \"mossa del cavallo\");\n- le femmine possono essere affette se il padre è affetto e la madre portatrice, o per inattivazione sbilanciata dell'X.\nEsempi: **emofilia A e B**, **distrofia muscolare di Duchenne e Becker**, **daltonismo** rosso-verde, **deficit di G6PD**.\n\n**X-linked dominante (XD)**:\n- colpite sia femmine sia maschi, ma le **femmine circa il doppio** (e in forma spesso più lieve);\n- un **maschio affetto** trasmette il carattere a **tutte le figlie** e a **nessun figlio maschio**;\n- una femmina eterozigote affetta lo trasmette al 50% dei figli di entrambi i sessi.\nEsempi: **rachitismo ipofosfatemico**; **sindrome di Rett** e incontinentia pigmenti (letali nei maschi emizigoti).\n\n**Legata all'Y (oloandrica)**: solo maschi, trasmessa da padre a **tutti** i figli maschi. Pochi geni (SRY, geni della spermatogenesi: microdelezioni AZF → infertilità).",
        table: {
          caption: 'Riconoscere il pattern',
          head: ['Indizio', 'Suggerisce'],
          rows: [
            ['Affetti in ogni generazione, M→M possibile', 'AD'],
            ['Genitori sani con figli affetti, consanguineità', 'AR'],
            ['Quasi solo maschi, via madri sane, no M→M', 'XR'],
            ['Padre affetto → tutte le figlie affette, nessun figlio', 'XD'],
            ['Madre affetta → tutti i figli; padre affetto → nessuno', 'Mitocondriale'],
            ['Padre → tutti i figli maschi', 'Y'],
          ],
        },
      },
      {
        id: 'mito',
        title: 'Ereditarietà mitocondriale',
        body:
          "Il **DNA mitocondriale** è trasmesso **solo per via materna**: i mitocondri dello spermatozoo non entrano nello zigote o vengono eliminati (ubiquitinazione e autofagia).\n\nCaratteristiche:\n- una **madre affetta** trasmette la mutazione a **tutti i figli** (maschi e femmine);\n- un **padre affetto non la trasmette** a nessuno;\n- **eteroplasmia**: coesistenza di mtDNA normale e mutato nella stessa cellula/individuo. La gravità dipende dalla **proporzione** di mtDNA mutato e dall'**effetto soglia** (quando la frazione mutata supera una soglia la funzione si compromette, prima nei tessuti più dipendenti dalla fosforilazione ossidativa: cervello, muscolo, cuore, retina);\n- **effetto collo di bottiglia** nella linea germinale femminile: la proporzione di mtDNA mutato può variare molto tra i figli di una stessa madre → espressività variabile;\n- **omoplasmia**: tutto il mtDNA uguale.\nEsempi: **neuropatia ottica ereditaria di Leber (LHON)** (spesso omoplasmica), **MELAS**, **MERRF**, sindrome di Leigh (in parte).\n\nAttenzione: molte malattie mitocondriali sono dovute a geni **nucleari** (la maggior parte delle proteine mitocondriali è codificata nel nucleo) e seguono quindi un'eredità mendeliana.",
      },
    ],
    steps: {
      title: 'Strategia per analizzare un albero',
      items: ['Due genitori sani con un figlio affetto? → recessiva', 'C\'è trasmissione maschio → maschio? → esclude X-linked (e mitocondriale)', 'Colpiti soprattutto maschi, via madri sane? → XR', 'Affetti in ogni generazione? → probabile dominante', 'Solo le madri trasmettono, a tutti i figli? → mitocondriale', 'Calcolare i rischi con le probabilità condizionate (es. 2/3 portatore)'],
    },
    examples: [
      'L\'emofilia nelle famiglie reali europee (regina Vittoria portatrice) è l\'esempio storico di XR.',
      'Sorella sana di un malato di fibrosi cistica (genitori portatori): probabilità di essere portatrice = 2/3.',
      'Un uomo daltonico e una donna non portatrice: tutte le figlie portatrici, nessun figlio daltonico.',
    ],
    deepDive:
      "Il **mosaicismo germinale** (una mutazione presente in parte delle cellule germinali di un genitore fenotipicamente sano) spiega la nascita di più figli affetti da una malattia dominante o X-linked da genitori sani (es. osteogenesi imperfetta, Duchenne): per questo, anche dopo una mutazione apparentemente de novo, il rischio di ricorrenza non è zero.",
    links: ['u4-mendel', 'u4-penetranza', 'u5-mitocondri', 'u4-cariotipo'],
    mistakes: [
      'Ammettere trasmissione padre → figlio per un carattere X-linked.',
      'Dimenticare che la sorella sana di un affetto AR ha probabilità 2/3 (non 1/2) di essere portatrice.',
      'Attribuire tutte le malattie mitocondriali all\'eredità materna.',
      'Confondere XD (padre affetto → tutte le figlie) con AD.',
    ],
    summary: [
      'Simboli: quadrato/cerchio, pieno/vuoto, doppia linea = consanguineità, freccia = probando.',
      'AD: verticale, 50%, M→M possibile. AR: orizzontale, 25%, consanguineità.',
      'XR: maschi, no M→M, figlie di affetti portatrici. XD: padre → tutte le figlie.',
      'Y: padre → tutti i figli maschi.',
      'Mitocondriale: solo madre → tutti i figli; eteroplasmia, soglia, collo di bottiglia.',
    ],
    flashcards: fc([
      ['Caratteristiche dell\'eredità AD?', 'Ogni generazione, maschi e femmine, trasmissione M→M, rischio 50% per figlio di un eterozigote.'],
      ['Caratteristiche dell\'eredità AR?', 'Salta generazioni, genitori portatori sani, rischio 25%, consanguineità.'],
      ['Perché nella XR non c\'è trasmissione padre-figlio?', 'Perché il padre trasmette al figlio maschio il cromosoma Y, non l\'X.'],
      ['Che cos\'è l\'eteroplasmia?', 'Coesistenza di mtDNA normale e mutato nella stessa cellula o individuo.'],
      ['Esempi di malattie XR?', 'Emofilia A e B, distrofia di Duchenne, daltonismo, deficit di G6PD.'],
      ['Un padre affetto da malattia XD trasmette a...?', 'Tutte le figlie, nessun figlio maschio.'],
      ['Esempi di malattie mitocondriali da mtDNA?', 'LHON, MELAS, MERRF.'],
    ]),
    quiz: [
      sq('In un albero un padre affetto ha un figlio maschio affetto. Si può escludere:', ['AD', 'AR', 'XR', 'Multifattoriale'], 2, 'Nell\'XR non c\'è trasmissione maschio-maschio (il figlio riceve l\'Y).', 'ragionamento'),
      sq('Una donna portatrice di emofilia A e un uomo sano: probabilità che un figlio MASCHIO sia emofiliaco:', ['0', '25%', '50%', '100%'], 2, 'Ogni figlio maschio riceve una delle due X materne.', 'ragionamento'),
      sq('Una madre con LHON (mtDNA) e padre sano: i figli', ['Nessuno a rischio', 'Solo i maschi a rischio', 'Tutti ricevono il mtDNA mutato', 'Solo le femmine a rischio'], 2, 'Tutto il mtDNA viene dalla madre (la penetranza è però incompleta, maggiore nei maschi).', 'ragionamento'),
      mq('Indizi di eredità autosomica recessiva:', ['Genitori sani di figli affetti', 'Consanguineità', 'Trasmissione verticale in ogni generazione', 'Maschi e femmine colpiti ugualmente'], [0, 1, 3], 'La trasmissione verticale è tipica delle dominanti.'),
      oq('Due fratelli sani di un bambino con fibrosi cistica chiedono la probabilità di essere portatori. Che cosa rispondi?', 'I genitori sono entrambi portatori (Aa × Aa). Tra i figli sani (AA o Aa), le possibilità sono 1 AA e 2 Aa su 3: ciascun fratello sano ha probabilità 2/3 di essere portatore. Si tratta di una probabilità condizionata dal fatto che sono sani.', 'Escludi la classe aa, che sappiamo assente.'),
    ],
    oral: [
      oral("Confronta l'eredità X-linked recessiva e mitocondriale.", "Nell'eredità legata all'X recessiva il gene è sul cromosoma X; i maschi, emizigoti, manifestano il carattere con un solo allele, mentre le femmine sono di solito portatrici sane. Sono colpiti soprattutto maschi, la trasmissione avviene attraverso madri portatrici con rischio del 50% per ogni figlio maschio, non c'è mai trasmissione da padre a figlio maschio e tutte le figlie di un maschio affetto sono portatrici; esempi sono emofilia e distrofia di Duchenne. Nell'eredità mitocondriale la mutazione è nel DNA mitocondriale, trasmesso solo dalla madre: una madre affetta trasmette a tutti i figli, maschi e femmine, mentre un padre affetto non trasmette. L'espressione varia per eteroplasmia, effetto soglia e collo di bottiglia, con espressività variabile; esempi sono LHON e MELAS.", ['Emizigosi maschile', 'No M→M nell\'XR', 'Trasmissione solo materna', 'Eteroplasmia e soglia'], ['Collo di bottiglia', 'Malattie mitocondriali da geni nucleari'], ['Dire che il mtDNA si trasmette solo alle femmine']),
    ],
  },
]
