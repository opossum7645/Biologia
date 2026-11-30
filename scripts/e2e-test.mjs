// Test funzionali end-to-end: persistenza, flashcard, quiz, simulazione con ricarica, piano, offline.
import { chromium } from 'playwright'
const BASE = process.env.BASE ?? 'http://localhost:4173/'
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
const p = await ctx.newPage()
const errs = []; p.on('pageerror', (e) => errs.push(String(e)))
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1 }
const go = async (r) => { await p.goto(BASE + '#' + r); await p.waitForTimeout(400) }

await go('/')
await p.fill('input[placeholder="Nome"]', 'Giulia')
await p.click('text=Inizia')
await go('/')
ok(await p.isVisible('text=Giulia'), 'onboarding salvato')

// lezione: segna sezione completata
await go('/lezione/u1-vita')
await p.click('button:has-text("Segna come completata") >> nth=0')
await p.waitForTimeout(600)
await p.reload(); await p.waitForTimeout(600)
ok(await p.isVisible('text=Sezione completata'), 'sezione completata persiste dopo ricarica')

// flashcard
await go('/flashcard?unit=1')
await p.click('text=Mostra la risposta')
await p.click('button:has-text("Perfettamente")')
await p.waitForTimeout(500)
ok(await p.isVisible('text=1 completate'), 'flashcard valutata')

// quiz verifica
await go('/quiz/sessione?mode=daily')
await p.click('[role=radiogroup] button >> nth=0').catch(() => p.click('[role=group] button >> nth=0'))
await p.click('button:has-text("Verifica")')
ok(await p.isVisible('text=/Risposta (corretta|non corretta)/'), 'quiz: feedback e spiegazione')

// simulazione: risposta, segnalazione, ricarica, ripresa
await go('/esame')
await p.click('button:has-text("15")')
await p.click('text=Inizia la simulazione')
await p.waitForTimeout(300)
await p.click('[role=radiogroup] button >> nth=1').catch(() => p.click('[role=group] button >> nth=1'))
await p.click('button:has-text("Segnala")')
await p.click('button:has-text("Successiva")')
await p.waitForTimeout(800)
await p.reload(); await p.waitForTimeout(800)
ok(await p.isVisible('text=1 risposte'), 'simulazione: risposte salvate dopo ricarica')
ok((await p.textContent('header'))?.includes('2'), 'simulazione: riprende dalla domanda corrente')
await p.click('button:has-text("Consegna") >> nth=0')
await p.click('[role=dialog] button:has-text("Consegna")')
await p.waitForTimeout(600)
ok(await p.isVisible('text=Risultato'), 'simulazione: risultato con correzioni')

// piano
await go('/piano')
await p.click('button:has-text("Genera il piano")')
await p.waitForTimeout(400)
ok(await p.isVisible('text=Il tuo piano di studio'), 'piano generato')
await p.click('button[aria-label="Segna come completata"] >> nth=0')
await p.waitForTimeout(500); await p.reload(); await p.waitForTimeout(600)
ok(await p.locator('button[aria-pressed=true][aria-label="Segna come da fare"]').count() >= 1, 'piano: attività completata persiste')

// progressi
await go('/progressi')
ok(await p.isVisible('text=Preparazione per unità'), 'progressi visualizzati')

// offline: service worker
await go('/'); await p.waitForTimeout(1500)
await p.reload(); await p.waitForTimeout(1000)
const sw = await p.evaluate(async () => !!(await navigator.serviceWorker.getRegistration()))
ok(sw, 'service worker registrato')
await ctx.setOffline(true)
await go('/lezione/u7-apoptosi')
ok(await p.isVisible('text=La morte cellulare'), 'offline: lezione disponibile')
await ctx.setOffline(false)
ok(errs.length === 0, 'nessun errore JS ' + errs.join(' | '))
await b.close()
