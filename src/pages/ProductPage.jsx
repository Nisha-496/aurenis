import { useState } from 'react'
import Photo from '../components/Photo'
import ProductGrid from '../components/ProductGrid'
import { formatPrice, products } from '../data/products'
import './ProductPage.css'

export default function ProductPage({ product, onAdd }) {
  const [colour, setColour] = useState(product.colours[0].name)
  // With only one size there is nothing to choose, so it is picked already.
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')

  const [message, setMessage] = useState('')

  const addToBag = () => {
    if (!size) return setMessage('Please choose a size.')
    onAdd({ id: product.id, colour, size })
    setMessage('Added to your bag.')
  }

  const related = products
    .filter((other) => other.id !== product.id)
    .filter((other) => other.audience.some((group) => product.audience.includes(group)))
    .slice(0, 4)

  return (
    <article className="pdp">
      <div className="pdp-main">
        <div className="pdp-photos">
          <div>
            <Photo name={product.image} alt={product.alt} focus={product.focus} eager sizes="(min-width: 60rem) 30vw, 100vw" />
          </div>
          {/* A closer crop of the same photo, to look at the material. */}
          <div className="pdp-detail">
            <Photo name={product.image} alt={`Close view of ${product.name}`} focus={product.focus} sizes="(min-width: 60rem) 60vw, 200vw" />
          </div>
        </div>

        <div className="pdp-info">
          <h1>{product.name}</h1>
          <p className="pdp-price">{formatPrice(product.price)}</p>
          <p>{product.details}</p>

          <fieldset>
            <legend>Colour: {colour}</legend>
            {product.colours.map((option) => (
              <label key={option.name} className="pdp-swatch">
                <input type="radio" name="colour" checked={colour === option.name} onChange={() => setColour(option.name)} />
                <span style={{ background: option.hex }} />
                <span className="sr-only">{option.name}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Size</legend>
            {product.sizes.map((option) => (
              <label key={option} className="pdp-size">
                <input type="radio" name="size" checked={size === option} onChange={() => setSize(option)} />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>

          <button className="pdp-add" onClick={addToBag}>ADD TO BAG</button>
          <p className="pdp-message" role="status">
            {message} {message.startsWith('Added') && <a className="text-link" href="#/bag">View bag</a>}
          </p>
        </div>
      </div>

      <section className="pdp-related">
        <h2>You may also like</h2>
        <ProductGrid products={related} />
      </section>
    </article>
  )
}
