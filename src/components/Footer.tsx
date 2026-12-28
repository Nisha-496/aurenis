import { houseLinks, shopLinks } from '../data/navigation'
import Mark from './Mark'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Mark size={64} />
        <p>You have reached the lining.</p>
        <nav aria-label="Footer">
          <ul>
            {shopLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
          <ul>
            {houseLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="footer-word" aria-hidden="true">Corvessa</p>
      <p className="footer-note">Corvessa is a fictional house, made as a design and development project.</p>
    </footer>
  )
}
