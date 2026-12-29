import { useEffect, useRef, useState } from 'react'
import Photo from '../components/Photo'
import './BrandStory.css'

export default function BrandStory() {
  const section = useRef(null)
  const [visible, setVisible] = useState(false)

  // Show the section once, the first time a part of it scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={visible ? 'story is-visible' : 'story'} id="house" ref={section}>
      <div className="story-text">
        <h2>Our Philosophy</h2>
        <p>
          AURÉNIS was born from the blend of Aura and Nisha, bringing together individuality and
          timeless elegance.
        </p>
        <p>
          Inspired by Italian sophistication, we believe true luxury is not about being noticed, but
          about being remembered.
        </p>
        <p>
          Every detail reflects our appreciation for refined design, confidence and effortless
          style.
        </p>
      </div>

      <div className="story-image" data-parallax>
        <Photo
          name="workroom"
          alt="Grey checked dinner jacket with a black bow tie on a tailor's stand"
          focus="70% 8%"
          sizes="(min-width: 48rem) 42vw, 92vw"
        />
      </div>
    </section>
  )
}
