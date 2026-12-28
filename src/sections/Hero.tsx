import Photo from '../components/Photo'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <h1>
        Look <span>inside.</span>
      </h1>
      <div className="hero-photo">
        <Photo
          name="gown"
          alt="Model in a strapless cherry tulle gown, its train lifted by the air"
          sizes="(min-width: 60rem) 65vw, 110vw"
          eager
        />
      </div>
      <div className="hero-copy">
        <p>Coats, tailoring and eveningwear, finished as carefully inside as out.</p>
        <a className="text-link" href="#new">See the new arrivals</a>
      </div>
      <div className="hero-curtain" aria-hidden="true" />
    </section>
  )
}
