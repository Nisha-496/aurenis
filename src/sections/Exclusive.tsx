import Photo from '../components/Photo'
import { formatPrice } from '../data/products'
import './Exclusive.css'

export default function Exclusive() {
  return (
    <section className="exclusive" id="exclusive">
      <div className="exclusive-photo">
        <Photo name="monk-strap" alt="Brown double monk-strap shoes on a dark wooden floor" sizes="(min-width: 48rem) 100vw, 170vw" />
      </div>
      <div className="exclusive-text">
        <h2>Twelve pairs a year</h2>
        <p>
          The Vigevano monk strap is made to order by one shoemaker, on a last carved to your foot.
          When the twelfth pair is spoken for, the book closes until January.
        </p>
      </div>
      <dl>
        <div><dt>Leather</dt><dd>Vegetable-tanned calf</dd></div>
        <div><dt>Wait</dt><dd>Fourteen weeks</dd></div>
        <div><dt>Price</dt><dd>{formatPrice(3800)}</dd></div>
      </dl>
    </section>
  )
}
