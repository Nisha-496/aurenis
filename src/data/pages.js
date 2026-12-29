import { products } from './products'

const forGroup = (group) => products.filter((product) => product.audience.includes(group))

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
}
