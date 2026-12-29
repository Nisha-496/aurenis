import { useState } from 'react'
import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'
import './Trending.css'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
]

export default function Trending() {
  const [filter, setFilter] = useState('all')

  const visible = products.filter(
    (product) => product.isTrending && (filter === 'all' || product.audience.includes(filter)),
  )

  return (
    <section className="trending" id="trending" data-reveal>
      <h2>Trending</h2>

      <div className="trending-filters" role="group" aria-label="Filter trending pieces">
        {filters.map(({ value, label }) => (
          <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>

      <ProductGrid products={visible} />
    </section>
  )
}
