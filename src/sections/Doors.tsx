import Photo from '../components/Photo'
import type { Audience } from '../data/products'
import './Doors.css'

const doors: { audience: Audience; title: string; text: string; alt: string }[] = [
  {
    audience: 'women',
    title: 'Women',
    text: 'Sheer over solid, soft over sharp.',
    alt: 'Woman in a sheer black blouse against a slate backdrop',
  },
  {
    audience: 'men',
    title: 'Men',
    text: 'Black on black, cut to move.',
    alt: 'Man in a black suit, black shirt and dark glasses',
  },
]

export default function Doors({ onChoose }: { onChoose: (audience: Audience) => void }) {
  return (
    <section className="doors" aria-label="Women and men">
      {doors.map((door) => (
        <a
          key={door.audience}
          id={door.audience}
          className="door"
          href="#trending"
          onClick={() => onChoose(door.audience)}
        >
          <Photo name={door.audience} alt={door.alt} focus="50% 25%" sizes="(min-width: 48rem) 62vw, 100vw" />
          <div className="door-text">
            <h2>{door.title}</h2>
            <p>{door.text}</p>
            <span>See what is trending</span>
          </div>
        </a>
      ))}
    </section>
  )
}
