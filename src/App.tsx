import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Collections from './sections/Collections'
import Doors from './sections/Doors'
import Exclusive from './sections/Exclusive'
import Hero from './sections/Hero'
import House from './sections/House'
import NewArrivals from './sections/NewArrivals'
import Trending, { type Filter } from './sections/Trending'

export default function App() {
  const [filter, setFilter] = useState<Filter>('all')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <House />
        <NewArrivals />
        <Doors onChoose={setFilter} />
        <Collections />
        <Trending filter={filter} onFilter={setFilter} />
        <Exclusive />
      </main>
      <Footer />
    </>
  )
}
