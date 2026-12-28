import Photo from '../components/Photo'
import './MenWomen.css'

const panels = [
  {
    id: 'men',
    title: 'Men',
    text: 'Refined tailoring. Timeless confidence.',
    button: 'EXPLORE MEN',
    alt: 'Man in a black suit, black shirt and dark glasses',
  },
  {
    id: 'women',
    title: 'Women',
    text: 'Modern femininity. Effortless elegance.',
    button: 'EXPLORE WOMEN',
    alt: 'Woman in a sheer black blouse against a dark grey backdrop',
  },
]

// Until the Men and Women pages exist, each button opens the Trending
// section already filtered to that group.
export default function MenWomen({ onExplore }) {
  return (
    <section className="panels" aria-label="Men and women">
      {panels.map((panel) => (
        <div className="panel" id={panel.id} key={panel.id}>
          <Photo name={panel.id} alt={panel.alt} focus="50% 25%" sizes="(min-width: 48rem) 50vw, 100vw" />

          <div className="panel-text">
            <h2>{panel.title}</h2>
            <p>{panel.text}</p>
            <a href="#trending" onClick={() => onExplore(panel.id)}>{panel.button}</a>
          </div>
        </div>
      ))}
    </section>
  )
}
