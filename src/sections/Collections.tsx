import { useState } from 'react'
import Photo from '../components/Photo'
import { collections } from '../data/collections'
import './Collections.css'

export default function Collections() {
  const [active, setActive] = useState(0)

  return (
    <section className="collections" id="collections">
      <div className="collections-list">
        <h2>Collections</h2>
        <ul>
          {collections.map((collection, i) => (
            <li key={collection.name}>
              <button
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              >
                {collection.name}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{collections[active].text}</p>
      </div>
      <div className="collections-photos">
        {collections.map((collection, i) => (
          <div key={collection.name} className={i === active ? 'is-active' : ''} aria-hidden={i !== active}>
            <Photo name={collection.image} alt={collection.alt} focus="50% 30%" sizes="(min-width: 48rem) 42vw, 92vw" />
          </div>
        ))}
      </div>
    </section>
  )
}
