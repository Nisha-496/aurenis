import ProductGrid from '../components/ProductGrid'
import './ListingPage.css'

// A heading plus a grid. Used for the Men and Women pages.
export default function ListingPage({ title, text, products }) {
  return (
    <section className="listing">
      <h1>{title}</h1>
      <p>{text}</p>
      <ProductGrid products={products} />
    </section>
  )
}
