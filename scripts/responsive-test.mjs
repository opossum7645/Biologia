// Test responsive automatizzati (viewport simulati con Chromium/Playwright, NON dispositivi fisici).
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const BASE = process.env.BASE ?? 'http://localhost:4173/'
const VIEWPORTS = [
  [320, 568], [375, 667], [390, 844], [430, 932],
  [768, 1024], [820, 1180], [1024, 1366], [1194, 834],
  [1280, 800], [1440, 900], [1920, 1080],
  [600, 900], [900, 700], [1100, 800], // larghezze intermedie
]
const ROUTES = ['/', '/studia', '/studia/5', '/lezione/u5-re-golgi', '/lezione/u3-traduzione?focus=1', '/lezione/u7-apoptosi', '/ripeti', '/flashcard?unit=1', '/orale', '/quiz', '/quiz/sessione?mode=daily', '/esame', '/progressi', '/piano', '/mappe', '/mappe/cell', '/mappe/cellcycle', '/mappe/apoptosis', '/copertura', '/impostazioni', '/installa']
const SHOTS = new Set(['/', '/lezione/u5-re-golgi', '/flashcard?unit=1', '/quiz/sessione?mode=daily', '/mappe/cell', '/progressi'])
mkdirSync('screenshots', { recursive: true })

const b = await chromium.launch()
let fails = 0, warns = 0
const report = []
for (const [w, h] of VIEWPORTS) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: w % 2 ? 'dark' : 'light', hasTouch: w < 1100, isMobile: w < 800 })
  await ctx.addInitScript(() => { try { localStorage.setItem('bm-theme', 'system') } catch {} })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(String(e)))
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
  for (const r of ROUTES) {
    await p.goto(BASE + '#' + r)
    await p.waitForTimeout(350)
    const res = await p.evaluate(() => {
      const vw = window.innerWidth
      const overflowX = document.documentElement.scrollWidth - vw
      const isScrollable = (el) => { for (let e = el.parentElement; e; e = e.parentElement) { const s = getComputedStyle(e); if (/(auto|scroll|hidden)/.test(s.overflowX) && e !== document.body && e !== document.documentElement) return true } return false }
      const offscreen = []
      for (const el of document.querySelectorAll('main *, nav *, header *')) {
        const r = el.getBoundingClientRect()
        if (r.width && r.right > vw + 1 && !isScrollable(el) && getComputedStyle(el).position !== 'fixed') offscreen.push(el.tagName + '.' + (el.className?.baseVal ?? el.className).toString().slice(0, 40))
      }
      const small = []
      for (const el of document.querySelectorAll('button, a[href], input, select, textarea, [role=button]')) {
        const r = el.getBoundingClientRect(); const s = getComputedStyle(el)
        if (!r.width || s.visibility === 'hidden' || el.closest('[aria-hidden=true]') || el.closest('.sr-only') || el.classList.contains('sr-only')) continue
        if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') continue // link testuali nel testo
        if (el.tagName.toLowerCase() === 'g') continue // organelli SVG: alternative accessibili con pulsanti sotto il diagramma
        if (r.height < 40 || r.width < 40) small.push(`${el.tagName} ${Math.round(r.width)}x${Math.round(r.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`)
      }
      // testo tagliato: elementi con overflow nascosto il cui contenuto eccede (escluse troncature intenzionali)
      return { overflowX, offscreen: offscreen.slice(0, 5), small: small.slice(0, 6), smallN: small.length }
    })
    const key = `${w}x${h} ${r}`
    if (res.overflowX > 1 || res.offscreen.length) { fails++; report.push(`✗ ${key} overflow=${res.overflowX} ${res.offscreen.join(', ')}`) }
    if (res.smallN) { warns++; report.push(`! ${key} target piccoli (${res.smallN}): ${res.small.join(' | ')}`) }
    if (SHOTS.has(r) && [[390, 844], [820, 1180], [1194, 834], [1440, 900], [320, 568]].some(([a, c]) => a === w && c === h)) await p.screenshot({ path: `screenshots/${w}x${h}${r.replace(/[/?=&]/g, '_')}.png` })
  }
  if (errs.length) { fails++; report.push(`✗ ${w}x${h} errori JS: ${[...new Set(errs)].join(' | ').slice(0, 400)}`) }
  await ctx.close()
}
await b.close()
console.log(report.join('\n'))
console.log(`\n${VIEWPORTS.length} viewport × ${ROUTES.length} pagine: ${fails} errori, ${warns} avvisi (target < 40px)`)
process.exit(fails ? 1 : 0)
