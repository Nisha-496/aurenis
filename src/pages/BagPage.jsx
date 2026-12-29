import Photo from '../components/Photo'
import { findProduct, formatPrice } from '../data/products'
import './BagPage.css'

export default function BagPage({ bag }) {
  const total = bag.items.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0)

  return (
    <section className="bag">
      <h1>Your Bag</h1>

      {bag.items.length === 0 ? (
        <>
          <p>Your bag is empty.</p>
          <a className="text-link" href="#new">SEE NEW ARRIVALS →</a>
        </>
      ) : (
        <>
          <ul>
            {bag.items.map((item) => {
              const product = findProduct(item.id)
              return (
                <li key={`${item.id}-${item.colour}-${item.size}`}>
                  <a className="bag-photo" href={`#/product/${item.id}`}>
                    <Photo name={product.image} alt={product.alt} focus={product.focus} sizes="6rem" />
                  </a>
                  <div>
                    <h2>{product.name}</h2>
                    <p>{item.colour} · {item.size}</p>
                    <div className="bag-quantity">
                      <button aria-label={`One less ${product.name}`} onClick={() => bag.setQuantity(item, item.quantity - 1)}>−</button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button aria-label={`One more ${product.name}`} onClick={() => bag.setQuantity(item, item.quantity + 1)}>+</button>
                      <button className="bag-remove" onClick={() => bag.setQuantity(item, 0)}>Remove</button>
                    </div>
                  </div>
                  <p className="bag-price">{formatPrice(product.price * item.quantity)}</p>
                </li>
              )
            })}
          </ul>
          <p className="bag-total">
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </p>
          <p className="bag-note">This is a demonstration shop, so there is no checkout or payment.</p>
        </>
      )}
    </section>
  )
}
