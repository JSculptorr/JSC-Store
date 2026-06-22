# Animation Map

This map is based on the screenshots and the 22-second reference video.

## Global Motion Style

The reference uses calm, premium motion:

- slow marquee
- smooth hover transitions
- gentle reveal on scroll
- subtle image scaling
- product carousel movement
- no loud bouncing or playful effects

Target feel: clean, controlled, confident.

## Animations By Section

### Announcement Marquee

- Infinite horizontal movement from right to left.
- Linear speed.
- Text repeats enough times to avoid gaps.
- Pause is optional on hover, but default should continue.

Implementation: CSS keyframes.

### Header

- Desktop header stays visually stable.
- Links use underline/opacity transition on hover.
- Mobile menu slides in from right with overlay fade.

Implementation: CSS transitions + small JavaScript for mobile state.

### Hero

- On initial load:
  - headline fades in and moves up slightly
  - paragraph follows with a small delay
  - CTA follows after paragraph
- Hero image can have a very subtle scale-in.
- Optional scroll parallax on the large image.

Implementation: CSS for initial reveal, JavaScript for parallax if needed.

### Category Panels

- Images start slightly darkened.
- On hover:
  - image scales up around 1.04
  - overlay becomes lighter
  - CTA moves up 2-4px or brightens
- On mobile, hover behavior becomes active/focus only.

Implementation: CSS transitions.

### Promise Grid

- Blocks reveal as they enter viewport.
- Movement: opacity 0 to 1, translateY 24px to 0.
- Stagger delay by grid position.

Implementation: IntersectionObserver + CSS classes.

### Product Cards

- Image zooms subtly on hover.
- Quick add button changes background/contrast.
- Product image swap can be added later if alternate images exist.
- Carousel arrow scrolls one card group at a time.

Implementation: CSS hover + JavaScript scroll controls.

### Promo Split

- Text block reveals on scroll.
- Image can move slower than scroll for premium parallax.

Implementation: IntersectionObserver first; optional JavaScript parallax later.

### Built To Outlast

- Main product/model remains visually dominant in the center.
- Spec blocks scroll around it.
- If possible, use sticky positioning on desktop.
- Mobile should become a simple stacked spec list with image between groups.

Implementation: CSS sticky + responsive layout. JavaScript only if scroll progress animation is needed.

### Press / Testimonial

- Logos can fade in as a group.
- Testimonial slider uses fade/slide transition.
- Arrows switch quote content.

Implementation: JavaScript state + CSS transitions.

### Newsletter / Footer

- Form panel fades in on scroll.
- Footer wordmark stays static and oversized.

Implementation: IntersectionObserver + CSS reveal.

## Reduced Motion

Respect `prefers-reduced-motion`.

When enabled:

- marquee stops
- parallax is disabled
- reveals become instant
- carousel still works but without smooth scroll

