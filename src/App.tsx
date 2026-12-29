import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { listings } from './data/pages'
import { findProduct } from './data/products'
import BagPage from './pages/BagPage'
import Home from './pages/Home'
import ListingPage from './pages/ListingPage'
import ProductPage from './pages/ProductPage'
import { useBag } from './useBag'
import { useRoute } from './useRoute'

export default function App() {
  const { page, id } = useRoute()
  const product = page === 'product' ? findProduct(id) : undefined
  const listing = listings[page as keyof typeof listings]
  const bag = useBag()

  let content = <Home />
  if (product) content = <ProductPage key={product.id} product={product} onAdd={bag.add} />
  else if (listing) content = <ListingPage key={page} {...listing} />
  else if (page === 'bag') content = <BagPage bag={bag} />

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar bagCount={bag.count} />
      <main id="main" tabIndex={-1}>
        {content}
      </main>
      <Footer />
    </>
  )
}
