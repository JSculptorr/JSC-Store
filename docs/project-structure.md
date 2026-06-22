# Project Structure

```text
JSC/
  index.html
  README.md
  docs/
    animation-map.md
    implementation-plan.md
    project-structure.md
    site-structure.md
  src/
    assets/
      images/
    data/
      products.js
    scripts/
      main.js
    styles/
      animations.css
      base.css
      layout.css
  tools/
    extract-video-frames.ps1
  video_frames/
    frame_*.jpg
```

## File Roles

- `index.html` is the single-page storefront shell.
- `src/styles/base.css` holds reset, tokens, typography, and global defaults.
- `src/styles/layout.css` holds section layout and responsive structure.
- `src/styles/animations.css` holds reusable motion classes and keyframes.
- `src/scripts/main.js` holds interaction logic: reveal on scroll, carousel, menu, testimonials.
- `src/data/products.js` holds product card data before a real backend exists.
- `src/assets/images/` is for site images and product visuals.
- `docs/` keeps planning documents for the build.

## Next Code Step

The next implementation step is to turn the empty HTML shell into real markup:

1. announcement bar
2. header
3. hero
4. category grid
5. product cards

