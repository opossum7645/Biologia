# BIOLOGY MASTER

Piattaforma di studio **mobile-first** per l'esame di **Biologia del Semestre Filtro di Medicina 2026**, installabile come app (PWA) su iPhone, iPad, Android e computer.

## Cosa contiene

- **48 lezioni** che coprono tutte le **187 voci** del syllabus ufficiale (7 unità), ciascuna con: introduzione intuitiva, spiegazione completa, meccanismo passo per passo, esempi e analogie, approfondimento universitario, collegamenti, errori frequenti, riassunto e verifica finale.
- **373 flashcard** con spaced repetition (4 valutazioni: Non lo so / Difficile / Abbastanza bene / Perfettamente).
- **254 domande** (risposta singola, multipla, aperte di ragionamento, confronti, meccanismi) con spiegazione.
- **62 domande di interrogazione orale** con risposta modello, concetti indispensabili, dettagli, errori da evitare e dettatura vocale (se supportata dal browser).
- **Simulazione d'esame** con timer, segnalazione, mappa delle domande, riepilogo e salvataggio automatico (riprende dopo una ricarica).
- **Piano intensivo** "Esame tra pochi giorni": tempo proporzionale ai CFU (Unità 5 = 1,75 CFU), checklist giornaliere modificabili.
- **Mappe e diagrammi interattivi** (cellula, DNA, ciclo cellulare + 21 schemi a flusso).
- **Statistiche** calcolate solo sui dati registrati; **matrice di copertura** del syllabus (`#/copertura`).
- Tema chiaro/scuro/automatico, dimensione del testo regolabile, rispetto di `prefers-reduced-motion`, safe area Apple.

I dati restano sul dispositivo (IndexedDB con copia di riserva). Esportazione/importazione del backup dalle Impostazioni. Non c'è backend né sincronizzazione tra dispositivi.

## Sviluppo

Il codice sorgente è nella cartella `app/`; la radice del repository contiene il sito già compilato, pubblicato da GitHub Pages (branch `main`, cartella radice).

```bash
cd app
npm install
npm run dev            # server di sviluppo
npm run check:content  # verifica copertura del syllabus, link, quiz
npm run build          # build di produzione in dist/ (con service worker)
npm run preview        # anteprima su http://localhost:4173
npm run test:responsive  # test responsive (richiede Playwright + preview attivo)
npm run test:e2e         # test funzionali (richiede Playwright + preview attivo)
```

Stack: Vite, React 18, TypeScript, Tailwind CSS, Lucide Icons, Inter (inclusa offline). Routing via hash: funziona su GitHub Pages e offline senza configurazione. (Next.js era lo stack suggerito: è stato scelto Vite perché l'app è interamente statica e offline-first, con meno dipendenze.)

## Test eseguiti

Viewport **simulati** con Chromium/Playwright (non dispositivi fisici): 320×568, 375×667, 390×844, 430×932, 768×1024, 820×1180, 1024×1366, 1194×834, 1280×800, 1440×900, 1920×1080, più 600×900, 900×700, 1100×800 — 21 pagine ciascuno: nessun overflow orizzontale, nessun elemento fuori schermo, nessun errore JavaScript, controlli interattivi ≥ 40×40 px (principali ≥ 44 px). Test funzionali: persistenza, flashcard, quiz, simulazione con ricarica, piano, service worker e uso offline.

## Pubblicazione

GitHub Pages pubblica il branch `main` dalla radice. Per aggiornare il sito:

- automaticamente: a ogni push che modifica `app/`, il workflow `.github/workflows/deploy.yml` ricompila e aggiorna i file nella radice;
- manualmente: `./publish.sh` (compila `app/` e copia la build nella radice), poi commit e push.

## Struttura

```
app/src/content/    contenuti didattici (unità 1-7) e syllabus
app/src/lib/        store e persistenza, SRS, statistiche, pianificatore, router
app/src/pages/      schermate
app/src/diagrams/   diagrammi interattivi
app/scripts/        verifica contenuti, test responsive ed e2e, generazione icone
```

I contenuti sono uno strumento di studio: confrontali sempre con i testi consigliati dal corso e verifica sul bando ufficiale formato e criteri dell'esame.
