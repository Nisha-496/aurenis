# Technology and animation

Status: end of day 1. Updated as the project grows.

## Technology

| Tool | Used for |
| --- | --- |
| React 19 | Building the page from components |
| Vite 8 | Development server and production build |
| CSS | Layout, responsive design and all animation so far |
| JavaScript, with some TypeScript | Finished sections are JavaScript; the remaining draft sections are TypeScript |
| Fontsource | Cormorant Garamond and Inter, served with the site |
| Git and GitHub | Version control |

## Structure

- `src/components`: parts used around the page, such as the navbar and footer
- `src/sections`: the homepage sections, one file each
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
| Navbar and footer links | Thin gold line on hover | CSS transition |

Animation is switched off when the device asks for reduced motion.

## Responsive design

CSS Grid and media queries at 768px and 960px. Below 960px the navbar links move behind a Menu button.

## Still to come

- Day 2: product pages, shopping bag, remaining sections and scroll animation
- Day 3: a 3D feature with Three.js or React Three Fiber, final testing and deployment

## Run it

```
npm install
npm run dev
```
