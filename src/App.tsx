import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { findProduct } from './data/products'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import { useRoute } from './useRoute'

export default function App() {
  const { page, id } = useRoute()
  const product = page === 'product' ? findProduct(id) : undefined

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {product ? <ProductPage key={product.id} product={product} /> : <Home />}
      </main>
      <Footer />
    </>
  )
}
