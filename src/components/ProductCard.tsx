import { useState } from 'react'
import { formatPrice, type Product } from '../data/products'
import Photo from './Photo'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  sizes: string
}

export default function ProductCard({ product, sizes }: ProductCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <article className={open ? 'product is-open' : 'product'}>
      <div className="product-frame">
        <div className="product-lining">
          <p>{product.inside}</p>
          <ul className="swatches">
            {product.colours.map((colour) => (
              <li key={colour.name}>
                <span style={{ background: colour.hex }} />
                {colour.name}
              </li>
            ))}
          </ul>
          <p>{product.sizes.join('  ')}</p>
        </div>

        {/* Same photo twice, one half each, so it can part in the middle. */}
        <div className="product-half">
          <Photo name={product.image} alt={product.alt} focus={product.focus} sizes={sizes} />
        </div>
        <div className="product-half product-half-right">
          <Photo name={product.image} alt="" focus={product.focus} sizes={sizes} />
        </div>

        <button
          className="product-toggle"
          aria-expanded={open}
          aria-label={`Look inside ${product.name}`}
          onClick={() => setOpen(!open)}
        />
      </div>

      <div className="product-caption">
        <h3>{product.name}</h3>
        <p>{product.kind}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
