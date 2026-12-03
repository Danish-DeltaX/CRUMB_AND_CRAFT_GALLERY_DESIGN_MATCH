# Homepage Newsletter — Sticker Redesign

Scope: homepage `#newsletter` only.

## Updated design
- Scalloped die-cut sticker surface is drawn by the existing inline SVG outline, with a thick ivory cut edge and stitched terracotta inset.
- Existing gingham bow and folded-corner accent retained.
- Cake image stays in its cloud-like white-cutout frame.
- Three existing feature compositions remain: croissant, strawberry cake slice, and gift box.
- Desktop uses the scalloped silhouette; mobile uses a compact rounded sticker fallback so content is not clipped.

## Motion
- Reuses the existing one-time IntersectionObserver reveal.
- Adds sequential content/feature entrance, a restrained cake zoom, food-sticker hover lift, and button-arrow movement.
- Respects `prefers-reduced-motion`.

## Files
- `index.html`: no markup changes in this refinement; the existing newsletter-only SVG/card/form/features remain in place.
- `styles.css`: appended overrides scoped to `body[data-page="home"] #newsletter` and its wrapper.
- `app.js`: no changes in this refinement; existing newsletter form handler and one-time reveal observer remain intact.

The newsletter form continues to use the existing client-side validation and toast confirmation; no backend integration was added.
