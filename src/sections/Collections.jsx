import Photo from '../components/Photo'
import { collections } from '../data/collections'
import './Collections.css'

export default function Collections() {
  return (
    <section className="collections" id="collections">
      <h2 data-reveal>Collections</h2>
      <ul>
        {collections.map((collection) => (
          <li key={collection.key} data-reveal>
            <a href={`#/${collection.key}`}>
              <div className="collections-photo">
                <Photo name={collection.image} alt={collection.alt} focus="50% 30%" sizes="(min-width: 48rem) 33vw, 100vw" />
              </div>
              <h3>{collection.name}</h3>
              <p>{collection.text}</p>
              <span className="text-link">VIEW COLLECTION →</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
