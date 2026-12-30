# Technology and animation

Live website: https://aurenis-zeta.vercel.app

## Technology

| Tool | Used for |
| --- | --- |
| React 19 | Building the page from components |
| Vite 8 | Development server and production build |
| CSS | Layout, responsive design and animation |
| JavaScript, with some TypeScript | Sections and pages are JavaScript; the app entry and photo component are TypeScript |
| Three.js | The 3D gown |
| Fontsource | Cormorant Garamond and Inter, served with the site |
| Git and GitHub | Version control |

## Structure

- `src/components`: parts used around the page, such as the navbar and footer
- `src/sections`: the homepage sections, one file each
- `src/pages`: product, listing and bag pages
- `src/data`: product and collection details
- `src/styles`: colours, fonts and shared styles
- `public/images`: photos, each in two or three sizes so phones download smaller files

## Animation

| Where | What happens | How |
| --- | --- | --- |
| Hero photo | Settles from slightly zoomed in | CSS keyframes |
| Hero text | Heading, line and button fade up one after another | CSS keyframes with delays |
| Brand Story | Text and photo rise and fade in on scroll | IntersectionObserver adds a class, CSS transition does the rest |
| New Arrivals | Photo zooms to 104% on hover | CSS transform |
| Men and Women, Exclusive | Photo zooms to 103% on hover | CSS transform |
| Sections below the hero | Rise and fade in on scroll | IntersectionObserver, CSS transition |
| Brand Story and Exclusive photos | Move slightly slower than the page (parallax) | Scroll listener with requestAnimationFrame |
| Collections | Photo zooms to 104% on hover | CSS transform |
| Navbar and footer links | Thin gold line on hover | CSS transition |

Animation is switched off when the device asks for reduced motion.

## Responsive design

CSS Grid and media queries at 768px and 960px. Below 960px the navbar links move behind a Menu button.

## Pages and bag

Addresses after `#/` open separate pages (product, Men, Women, each collection, The Signature Edit and the bag), so no router library is needed. The bag is saved in the browser with localStorage. There is no checkout or payment.

Product pages show the photo and a closer crop of it. Choosing a colour does not change the photo, because there is one photo per product.

## 3D

The Gown Study is a gown on a mannequin made with Three.js. The dress is a side outline turned into a round shape, with pleats added to the skirt and lit by two lights. It turns slowly, can be turned by dragging and has four colours.

## Run it

```
npm install
npm run dev
```
