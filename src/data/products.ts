export type Audience = 'women' | 'men'

export interface Product {
  id: string
  name: string
  kind: string
  price: number
  audience: Audience[]
  image: string
  alt: string
  focus?: string // object-position, when the centre isn't the interesting part
  inside: string
  colours: { name: string; hex: string }[]
  sizes: string[]
}

export const newArrivals: Product[] = [
  {
    id: 'brera-coat',
    name: 'Brera',
    kind: 'Belted wool coat',
    price: 2450,
    audience: ['women'],
    image: 'camel-coat',
    alt: 'Camel wool coat, belted at the waist, worn on stone steps',
    focus: '50% 20%',
    inside: 'Double-faced wool, half lined in silk twill',
    colours: [{ name: 'Camel', hex: '#b98142' }, { name: 'Ink', hex: '#24262d' }],
    sizes: ['38', '40', '42', '44', '46'],
  },
  {
    id: 'cipria-bag',
    name: 'Cipria',
    kind: 'Chain shoulder bag',
    price: 1690,
    audience: ['women'],
    image: 'chain-bag',
    alt: 'Powder pink shoulder bag with a yellow chevron and steel chain',
    focus: '58% 50%',
    inside: 'Smooth calfskin, suede interior',
    colours: [{ name: 'Powder', hex: '#e5a9b1' }, { name: 'Chalk', hex: '#efece6' }],
    sizes: ['One size'],
  },
  {
    id: 'navigli-jacket',
    name: 'Navigli',
    kind: 'Windowpane jacket',
    price: 1980,
    audience: ['men'],
    image: 'check-blazer',
    alt: 'Navy wool jacket with a fine windowpane check and patch pockets',
    inside: 'Unstructured wool, lined to the shoulder only',
    colours: [{ name: 'Navy', hex: '#2c2a45' }],
    sizes: ['46', '48', '50', '52', '54'],
  },
  {
    id: 'sera-skirt',
    name: 'Sera',
    kind: 'Wrap skirt in checked wool',
    price: 1120,
    audience: ['women'],
    image: 'black-knit',
    alt: 'Long black checked wool skirt worn with a black roll-neck',
    focus: '50% 40%',
    inside: 'Wool flannel, fully lined in cupro',
    colours: [{ name: 'Black', hex: '#1b1b1d' }, { name: 'Cherry', hex: '#74102b' }],
    sizes: ['38', '40', '42', '44'],
  },
  {
    id: 'lido-sunglasses',
    name: 'Lido',
    kind: 'Round sunglasses',
    price: 390,
    audience: ['women', 'men'],
    image: 'sunglasses',
    alt: 'Round sunglasses with thin gold frames and green lenses',
    inside: 'Mineral glass, steel frame, cherry leather case',
    colours: [{ name: 'Green', hex: '#2f4f4b' }, { name: 'Smoke', hex: '#55565b' }],
    sizes: ['One size'],
  },
]

export const trending: Product[] = [
  {
    id: 'ticinese-biker',
    name: 'Ticinese',
    kind: 'Leather biker jacket',
    price: 3200,
    audience: ['women', 'men'],
    image: 'biker',
    alt: 'Black leather biker jacket laid on white cloth',
    inside: 'Lambskin, quilted satin lining',
    colours: [{ name: 'Black', hex: '#1b1b1d' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'lilla-satchel',
    name: 'Lilla',
    kind: 'Buckled satchel',
    price: 1450,
    audience: ['women'],
    image: 'satchel',
    alt: 'Lilac grained leather satchel with two brass buckles',
    inside: 'Grained calfskin, two cotton-lined pockets',
    colours: [{ name: 'Lilac', hex: '#9b8b9b' }, { name: 'Tan', hex: '#a4683c' }],
    sizes: ['One size'],
  },
  {
    id: 'siena-blazer',
    name: 'Siena',
    kind: 'Soft cotton blazer',
    price: 1760,
    audience: ['men'],
    image: 'siena-blazer',
    alt: 'Sand-coloured cotton blazer worn over a white T-shirt',
    focus: '50% 22%',
    inside: 'Washed cotton, bound seams, no lining',
    colours: [{ name: 'Sand', hex: '#c08a5c' }, { name: 'Navy', hex: '#2b3044' }],
    sizes: ['46', '48', '50', '52', '54'],
  },
  {
    id: 'rosaspina-gown',
    name: 'Rosaspina',
    kind: 'Embroidered tulle gown',
    price: 6900,
    audience: ['women'],
    image: 'gown',
    alt: 'Strapless cherry tulle gown with hand-applied flowers',
    focus: '80% 50%',
    inside: 'Silk tulle over a boned cotton corset',
    colours: [{ name: 'Cherry', hex: '#74102b' }],
    sizes: ['38', '40', '42', '44'],
  },
  {
    id: 'cordusio-derby',
    name: 'Cordusio',
    kind: 'Punched derby shoe',
    price: 890,
    audience: ['men'],
    image: 'derby',
    alt: 'Pair of chestnut leather derby shoes with punched uppers',
    inside: 'Burnished calf, leather lined and soled',
    colours: [{ name: 'Chestnut', hex: '#8a4a24' }, { name: 'Black', hex: '#1b1b1d' }],
    sizes: ['40', '41', '42', '43', '44', '45'],
  },
  {
    id: 'mattina-shirt',
    name: 'Mattina',
    kind: 'Poplin shirt',
    price: 340,
    audience: ['men'],
    image: 'shirts',
    alt: 'Three folded poplin shirts in grey, white and plum',
    focus: '62% 50%',
    inside: 'Two-ply cotton poplin, shell buttons',
    colours: [
      { name: 'Slate', hex: '#555867' },
      { name: 'White', hex: '#f1efe9' },
      { name: 'Plum', hex: '#5a1f3f' },
    ],
    sizes: ['38', '39', '40', '41', '42', '43'],
  },
]

export const formatPrice = (euros: number) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(euros)
