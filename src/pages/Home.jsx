import BrandStory from '../sections/BrandStory'
import Collections from '../sections/Collections'
import Exclusive from '../sections/Exclusive'
import Hero from '../sections/Hero'
import MenWomen from '../sections/MenWomen'
import NewArrivals from '../sections/NewArrivals'
import Trending from '../sections/Trending'
import { useScrollEffects } from '../useScrollEffects'
import SilkStudy from '../sections/SilkStudy'  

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
      <SilkStudy />
      <Exclusive />
    </>
  )
}
