# Implementation Plan

## Stage 1: Structure And Planning

Status: complete

Deliverables:

- project folders
- site section map
- animation map
- build plan

## Stage 2: Visual Foundation

Status: partially complete

Completed:

- CSS reset
- global color tokens
- typography defaults
- button base style
- responsive header, hero, and category layout

Remaining:

- spacing scale
- responsive grid helpers
- swatch and icon styles

Decision:

- Use plain CSS first.
- No heavy animation library yet.
- Add GSAP only if sticky scroll animation becomes too complex for clean CSS/JS.

## Stage 3: Content And Assets

Need images for:

- hero model in men's outerwear
- category cards: jackets, hoodies, pants, essentials
- product cutouts or clean product photos
- promo lifestyle image
- technical feature image
- testimonial/editorial image

Asset options:

- user-provided images
- generated placeholder images
- curated free image references

For a professional result, product images should be consistent: similar lighting, background, crop, and color treatment.

## Stage 4: Static HTML Build

Status: partially complete

Completed:

- announcement bar
- header
- hero
- categories
- promise grid
- popular products
- promo split
- technical feature
- press/testimonials
- newsletter
- footer

Remaining:

- final responsive polish
- content tuning after visual review

The first full build should be usable on desktop before mobile polishing.

## Stage 5: Responsive Pass

Breakpoints:

- mobile: 360px+
- large mobile: 430px+
- tablet: 768px+
- laptop: 1024px+
- desktop: 1280px+
- wide: 1536px+

Check:

- no horizontal overflow
- no text overlaps
- buttons remain tap-friendly
- product grids become scrollable or stacked
- hero remains strong on mobile

## Stage 6: Motion Pass

Add:

- marquee
- entrance reveals
- hover effects
- product carousel scroll
- optional parallax
- reduced motion support

Remaining:

- final timing polish after visual review

## Stage 7: QA And Polish

Verify:

- desktop screenshot
- mobile screenshot
- keyboard navigation
- form states
- performance
- image loading behavior
- visual consistency

## Technical Choice

Start with:

- `index.html`
- `src/styles/*.css`
- `src/scripts/main.js`
- `src/data/products.js`

This is enough for a professional one-page e-commerce concept without installing packages.

Possible later upgrade:

- Vite + React
- Framer Motion
- GSAP
- real cart/product pages
