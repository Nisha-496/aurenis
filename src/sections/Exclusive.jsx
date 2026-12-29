import Photo from '../components/Photo'
import './Exclusive.css'

export default function Exclusive() {
  return (
    <section className="exclusive" id="exclusive">
      <div className="exclusive-photo">
        <Photo
          name="couture"
          alt="Model in a long black evening gown on a garden staircase"
          focus="50% 30%"
          sizes="(min-width: 48rem) 50vw, 100vw"
        />
      </div>

      <div className="exclusive-text">
        <h2>The Signature Edit</h2>
        <p>A distinctive expression of craftsmanship, confidence and timeless sophistication.</p>
        {/* Goes to Collections until the exclusive products page is built. */}
        <a className="text-link" href="#collections">DISCOVER THE EXCLUSIVE EDIT →</a>
      </div>
    </section>
  )
}
