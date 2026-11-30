// Persistenza locale: IndexedDB con fallback su localStorage.
const DB_NAME = 'biology-master'
const STORE = 'kv'
const VERSION = 1

let dbPromise: Promise<IDBDatabase> | null = null

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB non disponibile'))
    const req = indexedDB.open(DB_NAME, VERSION)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
    req.onblocked = () => reject(new Error('IndexedDB bloccato'))
  })
  dbPromise.catch(() => { dbPromise = null })
  return dbPromise
}

function lsKey(key: string) { return `bm:${key}` }

export async function kvGet<T>(key: string): Promise<T | undefined> {
  try {
    const db = await openDb()
    return await new Promise<T | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly')
      const r = tx.objectStore(STORE).get(key)
      r.onsuccess = () => resolve(r.result as T | undefined)
      r.onerror = () => reject(r.error)
    })
  } catch {
    try {
      const v = localStorage.getItem(lsKey(key))
      return v ? (JSON.parse(v) as T) : undefined
    } catch { return undefined }
  }
}

export async function kvSet<T>(key: string, value: T): Promise<'idb' | 'ls' | 'none'> {
  try {
    const db = await openDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).put(value, key)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
    // copia di sicurezza compatta su localStorage (recupero dati)
    try { localStorage.setItem(lsKey(key + ':backup'), JSON.stringify(value)) } catch { /* quota */ }
    return 'idb'
  } catch {
    try { localStorage.setItem(lsKey(key), JSON.stringify(value)); return 'ls' } catch { return 'none' }
  }
}

export function kvBackup<T>(key: string): T | undefined {
  try {
    const v = localStorage.getItem(lsKey(key + ':backup')) ?? localStorage.getItem(lsKey(key))
    return v ? (JSON.parse(v) as T) : undefined
  } catch { return undefined }
}

export async function requestPersistence() {
  try { if (navigator.storage?.persist) await navigator.storage.persist() } catch { /* ignore */ }
}
