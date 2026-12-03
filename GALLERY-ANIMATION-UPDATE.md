# Fresh from our kitchen — animation-only update

Scope: homepage `#gallery` section only.

- Added one-time IntersectionObserver entrance reveal for the existing heading, CTA and four gallery tiles.
- Added gentle image zoom, caption lift, overlay darkening and soft tile shadow on hover/focus.
- Added a subtle lift and arrow movement to the existing gallery CTA.
- Preserved the existing gallery HTML, four image URLs, captions, ordering, lightbox handlers and link destination.
- No floating petals, particles, background effects, new gallery content or bottom feature strip.
- Respects `prefers-reduced-motion`.

Files changed: `styles.css`, `app.js`.
