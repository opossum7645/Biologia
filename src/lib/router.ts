import { useEffect, useState } from 'react'

// Router minimale basato sull'hash: funziona offline e su GitHub Pages senza configurazione.
export interface Route { path: string; parts: string[]; query: URLSearchParams }

function parse(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [p, q = ''] = raw.split('?')
  const path = p.startsWith('/') ? p : '/' + p
  return { path, parts: path.split('/').filter(Boolean), query: new URLSearchParams(q) }
}

export function useRoute(): Route {
  const [r, setR] = useState(parse)
  useEffect(() => {
    const on = () => setR(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  const h = '#' + (to.startsWith('/') ? to : '/' + to)
  if (opts.replace) history.replaceState(null, '', h)
  else if (window.location.hash !== h) window.location.hash = h
  if (opts.replace) window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export const href = (to: string) => '#' + (to.startsWith('/') ? to : '/' + to)
