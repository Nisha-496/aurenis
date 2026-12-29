import { useEffect, useState } from 'react'

// Very small router based on the part of the address after "#".
// "#/product/abc" is a separate page; "#collections" is a place on the home page.
export function useRoute() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  // After the new page is on screen, scroll to the right place.
  useEffect(() => {
    const target = hash.startsWith('#/') ? null : document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash])

  const [page = '', id = ''] = hash.startsWith('#/') ? hash.slice(2).split('/') : []
  return { page, id }
}
