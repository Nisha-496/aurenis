import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero-image"
        src="/images/gown-1600.webp"
        srcSet="/images/gown-800.webp 800w, /images/gown-1600.webp 1600w, /images/gown-2600.webp 2600w"
        sizes="(max-aspect-ratio: 3/4) 145vw, 100vw"
        alt="Model in a strapless cherry tulle gown, its train lifted by the air"
        fetchPriority="high"
      />

      <div className="hero-text">
        <h1>Elegance Beyond Time</h1>
        <p>A timeless expression of modern luxury.</p>
        <a className="hero-button" href="#collections">EXPLORE THE COLLECTION</a>
      </div>
    </section>
  )
}
