import './Footer.css'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'Men', href: '#/men' },
  { label: 'Women', href: '#/women' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#house' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-brand">AURÉNIS</p>
      <p className="footer-descriptor">ITALIAN LUXURY FASHION</p>

      <nav className="footer-links" aria-label="Footer">
        {links.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>

      <p className="footer-tagline">Elegance Beyond Time</p>
      <p className="footer-copyright">© 2026 AURÉNIS. All rights reserved.</p>
    </footer>
  )
}
