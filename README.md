# CRUMB & CRAFT — Complete Merged Project

This folder consolidates the usable CRUMB & CRAFT work found in the supplied project archive and earlier project versions. It keeps one canonical HTML/CSS/JS set and removes nested project copies and numbered duplicate stylesheets.

## Pages
- `index.html` — Home page with the original illustrated bakery canvas, hero carousel and thumbnails, newsletter, benefits strip and shared footer.
- `shop.html` — Product catalogue with category/search/sort controls, product cards, cart and wishlist interactions.
- `collections.html` — Collection browsing page.
- `custom-cakes.html` — Full Custom Cake Studio page restored from the earlier working V5 project (the latest archive had mistakenly replaced this page with README text).
- `our-story.html` — Brand story and gallery page.

## Shared files
- `styles.css` — One shared stylesheet.
- `app.js` — Shared interactions and local demo state.
- `assets/` — Original bakery backgrounds, newsletter artwork, references and photorealistic cake footer artwork.

## Consolidated features and design decisions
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

## Important functionality limits
- Cart and wishlist use browser localStorage; this is a frontend demo, not a connected checkout backend.
- Custom Cake Studio creates a local brief preview; it does not call a real AI image-generation service or send an enquiry to a bakery backend.
- Newsletter form behavior is local/demo behavior; no mailing platform is connected.
- Product imagery includes remote Unsplash image URLs and therefore needs an internet connection.

## Run locally (Windows)
1. Extract this folder.
2. Open `CRUMB_AND_CRAFT_COMPLETE_MERGED` in VS Code.
3. Run `start-server.bat`, or open a terminal and run `py -m http.server 5500`.
4. Visit `http://localhost:5500`.

## Cleanup / safety
- One `styles.css` and one `app.js` are kept at project root.
- Nested duplicate project folders and numbered stylesheet/README copies were not copied.
- The malformed `custom-cakes.html` from the latest archive was replaced with the full Custom Cake Studio page from the earlier V5 project; its original Markdown notes are retained in `CUSTOM-CAKES-PAGE-NOTES.md`.
- The source archive is not modified. Keep it until you have checked the merged project in your browser.


## Hero background refinement
- Removed the homepage-only dotted texture overlay so the existing shared illustrated bakery canvas is visible cleanly behind the hero.
- Reused the existing `assets/cc-artisan-bakery-bg-v5.webp`, which already contains the whisk, cocoa, piping bag, rolling pin, wheat, flowers and flour details.
- No duplicate illustration asset was added; this avoids doubling the whisk, piping bag or rolling pin.
- The global `body::before` background image and `body::after` animated flour/sparkle layer remain unchanged.
- Existing hero HTML, product imagery, typography, buttons, carousel, arrows, tabs, feature bar and all other pages remain unchanged.


## Collections card redesign (1 Dec 2026)
- Refined the five homepage category cards with translucent cream/peach surfaces, terracotta borders, image curves, overlapping category medallions, and hover/reveal motion.
- Added a three-item bakery promise strip: Small Batches, Premium Ingredients, and Freshly Baked Daily.
- Corrected the Cakes card filter so it selects only Cakes; selecting All in the product filters keeps Cakes as the visual default card.
- Preserved the shared V5 bakery background asset and global background layers.


## Latest update — Reference-matched homepage collection section

The homepage collection section has been refined to match the supplied CRUMB & CRAFT reference:
- Centered editorial eyebrow, headline and supporting line.
- Five equal-width category cards with warm cream/peach surfaces, rounded photography, centered category-specific line icons, and centered titles/descriptions/links.
- A slim centered promise strip with three icon-led promises.
- Responsive 5/3/2-column layouts and a stacked promise strip on small screens.
- Reduced-motion handling is retained.

The shared illustrated bakery background, navbar, hero, other pages, product data and existing site structure are preserved. The category section styles are scoped to `body[data-page="home"]`.

Run `start-server.bat` on Windows or use the existing `start-server.ps1` script.


### Seasonal campaign artwork
The homepage Seasonal Collection banner uses the local `assets/seasonal-chocolate-cake.png` image asset. The global V5 bakery background remains shared across the site.

### Custom Cakes page
The Custom Cakes page now has an editorial cupcake hero. The separate cupcake photograph is stored locally at `assets/custom-cake-cupcake-hero.png`. The “Enter the Cake Studio” button opens the existing local cake-brief modal; no backend submission is claimed.


### Homepage hero layout repair
This repair removes motion-layer positioning overrides that interfered with the original homepage hero composition. The floating decorative scene remains isolated and pointer-events are disabled. All original page markup and assets are retained.
