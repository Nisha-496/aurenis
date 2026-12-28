import ProductCard from '../components/ProductCard'
import { newArrivals } from '../data/products'
import './NewArrivals.css'

export default function NewArrivals() {
  return (
    <section className="arrivals" id="new">
      <div className="arrivals-intro">
        <h2>New arrivals</h2>
        <p>Five pieces, just in. Open one to see what it is made of.</p>
      </div>
      {newArrivals.map((product) => (
        <ProductCard key={product.id} product={product} sizes="(min-width: 48rem) 45vw, 92vw" />
      ))}
    </section>
  )
}
