import { collections } from './collections'
import { findProduct, products } from './products'

const forGroup = (group) => products.filter((product) => product.audience.includes(group))

const pick = (ids) => ids.map(findProduct)

// Pages that are a heading and a list of products. The key is the address: "#/men".
export const listings = {
  men: {
    title: 'Men',
    text: 'Refined tailoring. Timeless confidence.',
    products: forGroup('men'),
  },
  women: {
    title: 'Women',
    text: 'Modern femininity. Effortless elegance.',
    products: forGroup('women'),
  },
  exclusive: {
    title: 'The Signature Edit',
    text: 'A distinctive expression of craftsmanship, confidence and timeless sophistication.',
    products: pick(['rosaspina-gown', 'ticinese-biker', 'tailored-wool-coat', 'cordusio-derby']),
  },
  ...Object.fromEntries(
    collections.map(({ key, name, text, productIds }) => [key, { title: name, text, products: pick(productIds) }]),
  ),
}
