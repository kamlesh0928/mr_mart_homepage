import { useCallback, useMemo, useState } from 'react'
import { STORES, type Store } from './data'
export interface Pos {
  lat: number
  lng: number
}
export type Status = 'idle' | 'loading' | 'denied' | 'unsupported'
const KEY = 'mrmart-store'
const read = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
export const km = (a: Pos, b: Pos) => {
  const r = (d: number) => (d * Math.PI) / 180
  const h =
    Math.sin(r(b.lat - a.lat) / 2) ** 2 +
    Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}
export function useStore() {
  const saved = read()
  const [storeId, setStoreId] = useState(
    saved && STORES.some((s) => s.id === saved) ? saved : STORES[0].id,
  )
  const [pos, setPos] = useState<Pos | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [promptOpen, setPromptOpen] = useState(!STORES.some((s) => s.id === saved))
  const choose = useCallback((id: string) => {
    setStoreId(id)
    setPromptOpen(false)
    try {
      localStorage.setItem(KEY, id)
    } catch {
      /* storage unavailable */
    }
  }, [])
  const detect = useCallback(() => {
    if (!navigator.geolocation) return setStatus('unsupported')
    setStatus('loading')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const p = { lat: coords.latitude, lng: coords.longitude }
        setPos(p)
        setStatus('idle')
        choose([...STORES].sort((a, b) => km(p, a) - km(p, b))[0].id)
      },
      () => setStatus('denied'),
      { timeout: 10000, maximumAge: 300000 },
    )
  }, [choose])
  const store = STORES.find((s) => s.id === storeId) as Store
  const distance = useCallback((s: Store) => (pos ? km(pos, s) : null), [pos])
  return useMemo(
    () => ({ store, pos, status, promptOpen, setPromptOpen, choose, detect, distance }),
    [store, pos, status, promptOpen, choose, detect, distance],
  )
}
export type StoreCtx = ReturnType<typeof useStore>
