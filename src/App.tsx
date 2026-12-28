import { useState } from 'react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Collections from './sections/Collections'
import MenWomen from './sections/MenWomen'
import Exclusive from './sections/Exclusive'
import Hero from './sections/Hero'
import BrandStory from './sections/BrandStory'
import NewArrivals from './sections/NewArrivals'
import Trending, { type Filter } from './sections/Trending'

export default function App() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <BrandStory />
        <NewArrivals />
        <MenWomen onExplore={setFilter} />
        <Collections />
        <Trending filter={filter} onFilter={setFilter} />
        <Exclusive />
      </main>
      <Footer />
    </>
  )
}
