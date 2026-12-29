import { useEffect } from 'react'

// Two scroll effects for the homepage:
//   data-reveal   - the element rises and fades in the first time it is seen
//   data-parallax - the photo inside moves a little slower than the page
export function useScrollEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => observer.disconnect()
    }

    const frames = document.querySelectorAll('[data-parallax]')
    let waiting = 0

    const move = () => {
      waiting = 0
      for (const frame of frames) {
        const { top, height } = frame.getBoundingClientRect()
        // -1 when the frame is just below the screen, 1 when it has just left the top
        const progress = (window.innerHeight / 2 - (top + height / 2)) / ((window.innerHeight + height) / 2)
        const shift = Math.max(-1, Math.min(1, progress)) * height * 0.06
        frame.querySelector('img').style.translate = `0 ${shift}px`
      }
    }

    // At most one update per screen refresh.
    const onScroll = () => {
      if (!waiting) waiting = requestAnimationFrame(move)
    }

    move()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(waiting)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
