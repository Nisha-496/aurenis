import { lazy, Suspense } from 'react'
import BrandStory from '../sections/BrandStory'
import Collections from '../sections/Collections'
import Exclusive from '../sections/Exclusive'
import Hero from '../sections/Hero'
import MenWomen from '../sections/MenWomen'
import NewArrivals from '../sections/NewArrivals'
import Trending from '../sections/Trending'
import { useScrollEffects } from '../useScrollEffects'

// Three.js is large, so load it separately
const SilkStudy = lazy(() => import('../sections/SilkStudy'))

export default function Home() {
  useScrollEffects()

  return (
    <>
      <Hero />
      <BrandStory />
      <NewArrivals />
      <MenWomen />
      <Collections />
      <Trending />
      <Suspense fallback={null}>
        <SilkStudy />
      </Suspense>
      <Exclusive />
    </>
  )
}
