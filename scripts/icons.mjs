// Rasterizza le icone SVG in PNG con Chromium (Playwright).
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
const b = await chromium.launch()
const p = await b.newPage()
const jobs = [['icon.svg', 192, 'icon-192.png'], ['icon.svg', 512, 'icon-512.png'], ['maskable.svg', 512, 'maskable-512.png'], ['maskable.svg', 180, 'apple-touch-icon.png']]
for (const [src, size, out] of jobs) {
  const svg = readFileSync(`public/icons/${src}`, 'utf8')
  await p.setViewportSize({ width: size, height: size })
  await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`)
  await p.screenshot({ path: `public/icons/${out}`, omitBackground: src === 'icon.svg', clip: { x: 0, y: 0, width: size, height: size } })
}
await b.close()
console.log('icone generate')
