import { useEffect, useRef, useState } from 'react'
import { houseLinks, shopLinks } from '../data/navigation'
import './Header.css'

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The menu button is hidden on wide screens, so don't leave its dialog open there.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 60rem)')
    const close = () => menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const closeMenu = () => menu.current?.close()

  return (
    <header className={scrolled ? 'header is-scrolled' : 'header'}>
      <nav className="header-nav" aria-label="Shop">
        {shopLinks.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>

      <a className="wordmark" href="#top">Corvessa</a>

      <nav className="header-nav header-nav-end" aria-label="House">
        {houseLinks.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>

      <button className="menu-button" onClick={() => menu.current?.showModal()}>Menu</button>

      <dialog className="menu" ref={menu} aria-label="Menu">
        <div className="menu-top">
          <span className="wordmark">Corvessa</span>
          <button className="menu-button" onClick={closeMenu}>Close</button>
        </div>
        <ul className="menu-shop">
          {shopLinks.map((link) => (
            <li key={link.href}><a href={link.href} onClick={closeMenu}>{link.label}</a></li>
          ))}
        </ul>
        <ul className="menu-house">
          {houseLinks.map((link) => (
            <li key={link.href}><a href={link.href} onClick={closeMenu}>{link.label}</a></li>
          ))}
        </ul>
      </dialog>
    </header>
  )
}
