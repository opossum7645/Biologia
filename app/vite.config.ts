import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { createHash } from 'node:crypto'

// Genera sw.js con l'elenco completo dei file da mettere in cache (offline completo).
function serviceWorker(): Plugin {
  return {
    name: 'bm-service-worker',
    apply: 'build',
    generateBundle(_opts, bundle) {
      const pub = 'public'
      const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [relative(pub, p)] })
      const files = ['./', './index.html', ...Object.keys(bundle).filter((f) => !f.endsWith('.map')).map((f) => './' + f), ...walk(pub).map((f) => './' + f.split('\\').join('/'))]
      const unique = [...new Set(files)].filter((f) => f !== './index.html' || true)
      const version = createHash('sha1').update(unique.join('|') + Object.values(bundle).map((b) => ('code' in b ? b.code.length : 0)).join(',')).digest('hex').slice(0, 10)
      const src = readFileSync('sw-template.js', 'utf8').replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(unique, null, 1))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: src })
    },
  }
}

// base relativa: funziona su GitHub Pages (sottocartella) e in locale
export default defineConfig({
  base: './',
  plugins: [react(), serviceWorker()],
  build: { target: 'es2020', chunkSizeWarningLimit: 1600, assetsInlineLimit: 0 },
})
