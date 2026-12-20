import { useEffect, useState } from 'react'
export type Route = 'home' | 'shop' | 'stores'
const parse = (): Route => {
  const h = window.location.hash.replace('#/', '')
  return h === 'shop' || h === 'stores' ? h : 'home'
}
export const go = (r: Route) => {
  window.location.hash = r === 'home' ? '#/' : `#/${r}`
}
export function useRoute() {
  const [route, setRoute] = useState<Route>(parse)
  useEffect(() => {
    const onHash = () => {
      setRoute(parse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}
