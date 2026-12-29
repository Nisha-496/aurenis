import { useState } from 'react'
import './Navbar.css'

const leftLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Men', href: '#/men' },
  { label: 'Women', href: '#/women' },
]

const rightLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#house' },
]

export default function Navbar({ bagCount }) {
  // Only used on phones and tablets, where the links sit behind the Menu button.
  const [open, setOpen] = useState(false)

  const renderLinks = (links) =>
    links.map((link) => (
      <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
        {link.label}
      </a>
    ))

  return (
    <header className="navbar">
      <a className="navbar-brand" href="#top">AURÉNIS</a>

      <a className="navbar-bag" href="#/bag" onClick={() => setOpen(false)}>
        Bag ({bagCount})
      </a>

      <button
        className="navbar-toggle"
        aria-expanded={open}
        aria-controls="navbar-links"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <nav id="navbar-links" className={open ? 'navbar-links is-open' : 'navbar-links'} aria-label="Main">
        <div>{renderLinks(leftLinks)}</div>
        <div>{renderLinks(rightLinks)}</div>
      </nav>
    </header>
  )
}
