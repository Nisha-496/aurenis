import Photo from '../components/Photo'
import { newArrivals } from '../data/newArrivals'
import { formatPrice } from '../data/products'
import './NewArrivals.css'

export default function NewArrivals() {
  return (
    <section className="arrivals" id="new">
      <h2>New Arrivals</h2>

      <ul className="arrivals-grid">
        {newArrivals.map((product) => (
          <li key={product.id}>
            <div className="arrivals-photo">
              <Photo
                name={product.image}
                alt={product.alt}
                focus={product.focus}
                sizes="(min-width: 60rem) 30vw, 60vw"
              />
            </div>
            <h3>{product.name}</h3>
            <p>{formatPrice(product.price)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
