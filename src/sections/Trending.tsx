import { useRef } from 'react'
import ProductCard from '../components/ProductCard'
import { trending, type Audience } from '../data/products'
import './Trending.css'

export type Filter = Audience | 'all'

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Everything' },
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
]

interface TrendingProps {
  filter: Filter
  onFilter: (filter: Filter) => void
}

export default function Trending({ filter, onFilter }: TrendingProps) {
  const strip = useRef<HTMLUListElement>(null)
  const products = trending.filter((p) => filter === 'all' || p.audience.includes(filter))

  const scroll = (direction: 1 | -1) => {
    const card = strip.current?.firstElementChild
    if (card) strip.current?.scrollBy({ left: direction * card.clientWidth, behavior: 'smooth' })
  }

  return (
    <section className="trending" id="trending">
      <div className="trending-head">
        <h2>Trending</h2>
        <div className="trending-filters" role="group" aria-label="Filter trending pieces">
          {filters.map(({ value, label }) => (
            <button key={value} aria-pressed={filter === value} onClick={() => onFilter(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="trending-arrows">
          <button aria-label="Previous pieces" onClick={() => scroll(-1)}>←</button>
          <button aria-label="More pieces" onClick={() => scroll(1)}>→</button>
        </div>
      </div>
      <ul className="trending-strip" ref={strip} key={filter}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} sizes="(min-width: 48rem) 28vw, 74vw" />
          </li>
        ))}
      </ul>
    </section>
  )
}
