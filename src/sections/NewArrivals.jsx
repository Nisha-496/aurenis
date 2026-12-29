import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'
import './NewArrivals.css'

export default function NewArrivals() {
  return (
    <section className="arrivals" id="new" data-reveal>
      <h2>New Arrivals</h2>
      <ProductGrid products={products.filter((product) => product.isNew)} />
    </section>
  )
}
