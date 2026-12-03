- Preserve the original full-page illustrated bakery background; do not replace it with a plain cream background or duplicate it inside the hero.
- Preserve the original cream / blush / cocoa / chocolate / terracotta brand direction.
- Preserve the editorial hero composition, large cake image, floating ingredient card, decorative seal/ribbons/orbits, carousel arrows and the Chocolate / Strawberry / Pastries slide tabs.
- Preserve the swipe-capable / timed hero carousel, desktop pointer parallax and reduced-motion behavior.
- Preserve the V5 atmospheric background canvas and particle/sparkle animation already present in the stylesheet.
- Preserve the newsletter block, email/consent controls and four-item bakery benefits strip.
- Preserve shared header/navigation, search panel, cart count, wishlist, product browsing, filters/sorting and gallery lightbox.
- Restore the full Custom Cake Studio page and its local cake-brief preview form.
- Use the photorealistic cake artwork as footer art while keeping the logo, social links, Explore, Help, Say Hello and legal links as real HTML.
- Add a one-time vanilla icing SVG reveal when the footer enters the viewport.
- Darken foreground hero labels, descriptions, tabs and feature text without changing the original background artwork or hero layout.

### Hero background refinement (Dec 2026)
- Removed the homepage-only dotted texture overlay.
- Let the existing shared V5 bakery background show through the hero without duplicating its whisk, cocoa, piping bag, rolling pin, wheat and floral artwork.
- Preserved the global background and animated particle layers.
- No HTML or JavaScript changes.


## Decorative accent refinement
- Restored a subtle peach/terracotta satin ribbon accent along the lower-right hero edge.
- Restored one small outlined four-point star on the right side.
- Did not restore heavy brown diagonal stripes, large chocolate swoosh, or crowded decoration.
- Added two lightweight SVG assets: `cc-hero-ribbon-accent.svg` and `cc-hero-small-star.svg`.


## 2026-12-01 — Premium collection cards
- Updated homepage category card markup and visual styling.
- Added category icon medallions and the three-item collection promise strip.
- Fixed Cakes card filter mapping and synchronized accessible pressed states.
- Preserved global bakery background, all other page content, and shared interactions.


## 2026-12-01 — Homepage collection section reference match
- Updated `index.html`: refined the collection heading, added the reference-style supporting line, replaced generic category glyphs with individual inline SVG category icons, and simplified the three promise labels to match the reference composition.
- Updated `styles.css`: added a home-page-scoped reference-matched card and feature-strip treatment; retained the shared illustrated background and existing responsive/reduced-motion behavior.
- Updated `app.js`: category selection now updates `aria-pressed` consistently when a card is clicked.
- Left the homepage hero, navbar, other HTML pages, product inventory and shared background assets unchanged.


## Premium product-card visual update
- Updated the existing product grid cards with warm cream/peach surfaces, terracotta borders, curved image-to-content transitions, softer shadows and refined typography.
- Restyled filter chips and sort control to match the premium collection-card art direction.
- Preserved existing product markup generation, images, prices, wishlist, quick view, cart and filtering logic.
- Added tablet/mobile grid adaptations and reduced-motion handling.
- Modified only `styles.css` for this update.


## Seasonal Collection editorial banner redesign
- Rebuilt the existing single Seasonal Collection section as a chocolate-brown editorial campaign panel with an asymmetric curved boundary.
- Added editable seasonal copy, cream collection CTA linking to `collections.html`, seasonal wax-seal badge and three feature points.
- Added a dedicated locally stored generated chocolate cake photograph at `assets/seasonal-chocolate-cake.png`.
- Kept the shared global illustrated bakery background and all unrelated page sections unchanged.
- Added responsive stacked layout, scroll reveal (using the existing reveal observer), gentle image zoom, floating seal and reduced-motion handling.
- Modified `index.html` and `styles.css`; added one image asset. `app.js` unchanged.


## Custom Cakes hero redesign
- Rebuilt the existing `#ai-studio` section on `custom-cakes.html` as the Custom Cakes editorial hero.
- Added a dedicated local cupcake photograph at `assets/custom-cake-cupcake-hero.png`.
- Added an arched photo frame, custom-made seal, floating personalisation card, feature list and decorative heart accent.
- Reused the existing `#openStudio` trigger and left `app.js` unchanged so the existing Cake Studio enquiry modal continues to open.
- Added responsive desktop/tablet/mobile layouts and reduced-motion fallbacks.
- Preserved the shared V5 global background and `body::after` flour/sparkle layer.
- Modified only `custom-cakes.html`, `styles.css`, and this changelog; no unrelated page markup was changed.

## Homepage Custom Cakes anchor correction
- Updated the actual homepage `index.html#ai-studio` section because the main navigation points to this anchor.
- Applied the Custom Cakes hero styling to both homepage and standalone Custom Cakes page.
- Reused the same local cupcake image asset and kept the existing `openStudio` button ID for the original modal handler.

## Multi-page design restoration and route isolation
- Restored the premium collection-card treatment on the Home and Collections routes.
- Kept the seasonal editorial campaign banner on the Home experience.
- Kept the Crowd Favourites / product-grid experience on the Shop route.
- Isolated the custom cupcake hero styling to `custom-cakes.html` only.
- Corrected route identifiers: `shop.html` uses `data-page="shop"`, `collections.html` uses `data-page="collections"`, and `custom-cakes.html` uses `data-page="custom-cakes"`.
- Kept the existing `app.js` interactions, product filtering, wishlist, cart and Cake Studio trigger.


## Homepage hero layout repair — 2026-12-01
- Removed motion-layer rules that overrode positioning on existing direct hero children.
- Removed the helper class that forced positioned hero elements into relative positioning.
- Kept decorative motion scenes absolutely positioned and non-interactive.
- No homepage HTML, page structure, images, copy, or commerce behavior changed.


## Homepage scroll Our Story section redesign — 2026-12-01
- Reworked only the homepage #story hero composition: baker image left, editorial copy right.
- Added three compact brand-value cards and a crafted-with-care image note.
- Added content-only reveal and hover interactions; no moving background elements.
- Preserved the existing CTA destination (#story-journey), following homepage sections, and all other page markup.
