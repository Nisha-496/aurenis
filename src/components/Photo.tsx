// The two widths each photo was exported at. Files live in public/images.
const widths: Record<string, [number, number]> = {
  gown: [800, 1600],
  duomo: [700, 1300],
  'plum-dress': [700, 1300],
  workroom: [700, 1300],
  men: [700, 1400],
  women: [700, 1400],
  'monk-strap': [1000, 2200],
}

interface PhotoProps {
  name: string
  alt: string
  sizes: string
  focus?: string
  eager?: boolean
}

export default function Photo({ name, alt, sizes, focus, eager }: PhotoProps) {
  const [small, large] = widths[name] ?? [600, 1200]

  return (
    <img
      src={`/images/${name}-${small}.webp`}
      srcSet={`/images/${name}-${small}.webp ${small}w, /images/${name}-${large}.webp ${large}w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      style={focus ? { objectPosition: focus } : undefined}
    />
  )
}
