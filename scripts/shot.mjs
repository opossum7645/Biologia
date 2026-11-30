import { chromium } from 'playwright'
const [,, route = '/', w = '390', h = '844', out = '/tmp/shot.png', scheme = 'dark', full = '1'] = process.argv
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, colorScheme: scheme, hasTouch: +w < 1100, isMobile: +w < 800 })
const p = await ctx.newPage()
const errs = []
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
p.on('pageerror', (e) => errs.push(String(e)))
await p.goto('http://localhost:4173/#' + route)
await p.waitForTimeout(900)
await p.screenshot({ path: out, fullPage: full === '1' })
console.log('errors:', errs.join('\n') || 'none')
await b.close()
