import { formatPrice } from '../data/products'
import Photo from './Photo'
import './ProductCard.css'

// One product in any grid. The whole card opens the product page.
export default function ProductCard({ product }) {
  return (
    <a className="card" href={`#/product/${product.id}`}>
      <div className="card-photo">
        <Photo
          name={product.image}
          alt={product.alt}
          focus={product.focus}
          sizes="(min-width: 60rem) 25vw, 50vw"
        />
      </div>
      <h3>{product.name}</h3>
      <p>{formatPrice(product.price)}</p>
    </a>
  )
}
