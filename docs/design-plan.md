# Design plan

## What the reference houses have in common

Gucci, Prada, Valentino and Dolce & Gabbana look nothing alike, but their stores share some habits:

- The photograph does the selling. Interface text stays small and gets out of the way.
- Each house owns a colour or a shape you could recognise without the logo: Valentino red, the Prada triangle.
- Navigation is short: new, women, men, then the house's own stories.
- Prices are stated plainly. No badges, countdowns or crossed-out numbers.

What we avoid: black and gold everywhere, marble textures, and a serif logo on a cream page. They say "luxury" without saying whose.

## The idea: the lining

Good tailoring hides its best fabric on the inside. Corvessa is quiet outside and cherry red inside, and the site behaves the same way.

- Product photos part down the middle, like a coat being opened, and show the cloth, colours and sizes behind.
- The hero opens from two cherry panels.
- The page finishes on a cherry footer: the lining of the site.

That red is kept for those moments. If it turns up as decoration, it stops meaning anything.

## Colour

| Name | Hex | Use |
| --- | --- | --- |
| Marmo | `#E6E7E9` | Page. A cool grey taken from the studio backdrop in the hero photo |
| Inchiostro | `#17181C` | Text, dark sections |
| Amarena | `#74102B` | The lining: opened products, hero panels, footer |
| Cipria | `#E9C9C6` | Text on Amarena |
| Fumo | `#5C5F67` | Secondary text |

## Type

- **Bodoni Moda** for headlines and the wordmark. Bodoni cut the original in Parma, so it is the right Italian serif. Set large only; the thin strokes break up at small sizes.
- **Instrument Sans** for everything you need to read or press.

## Homepage, top to bottom

1. **Hero**: the tulle gown, its train crossing the headline
2. **The house**: brand story, with the workroom
3. **New arrivals**: five pieces at different sizes, not an even grid
4. **Women / Men**: two doors, the one you point at gets wider
5. **Collections**: three names in large type, each swaps the photograph
6. **Trending**: a strip that scrolls sideways, filtered by women or men
7. **Exclusive**: one made-to-order shoe, full width
8. **Footer**: the lining

## Rules

- Works from 360px up. Anything that happens on hover also happens on tap and keyboard focus.
- `prefers-reduced-motion` switches the movement off.
- No button without a function. Search and bag appear on day 2, when they work.

## Photography

All photos are from Unsplash under the Unsplash licence and are stand-ins for a real campaign shoot. Sources are listed in [image-sources.md](image-sources.md).

## Next

- **Day 2**: routing, product pages (gallery, size, colour), category pages, bag, GSAP scroll work.
- **Day 3**: a length of lining silk in Three.js that moves with the pointer, then testing and optimisation.
