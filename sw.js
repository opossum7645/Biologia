/* BIOLOGY MASTER service worker — generato in fase di build */
const VERSION = '2e2dc5cd1c'
const CACHE = 'bm-' + VERSION
const PRECACHE = [
 "./",
 "./index.html",
 "./assets/inter-greek-wght-normal-CkhJZR-_.woff2",
 "./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2",
 "./assets/inter-latin-wght-normal-Dx4kXJAl.woff2",
 "./assets/index-B4EeZ0Pe.css",
 "./assets/index-CIrlXWzx.js",
 "./icons/apple-touch-icon.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon.svg",
 "./icons/maskable-512.png",
 "./icons/maskable.svg",
 "./manifest.webmanifest"
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((k) => k.startsWith('bm-') && k !== CACHE).map((k) => caches.delete(k)))
    await self.clients.claim()
  })())
})

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  // Navigazione: rete prima (per gli aggiornamenti), poi cache
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req)
        const c = await caches.open(CACHE); c.put('./index.html', res.clone())
        return res
      } catch {
        return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error()
      }
    })())
    return
  }
  // Risorse statiche con hash: cache prima
  event.respondWith((async () => {
    const hit = await caches.match(req)
    if (hit) return hit
    try {
      const res = await fetch(req)
      if (res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()) }
      return res
    } catch {
      return Response.error()
    }
  })())
})
