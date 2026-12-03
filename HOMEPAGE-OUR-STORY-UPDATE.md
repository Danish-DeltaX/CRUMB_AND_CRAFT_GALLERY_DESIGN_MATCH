# Homepage Our Story Section Update

This update places the premium Our Story composition directly inside `index.html` as a section of the Home page. The navbar's Our Story link now scrolls to `#story` on the homepage.

## Files changed
- `index.html`: replaced the old compact story teaser with the full editorial story hero, brand-values strip, journey collage, brand-value list, and closing statement. Changed the navbar Our Story destination to `#story`.
- `styles.css`: added the story design CSS with selectors scoped under `body[data-page="home"] .story-homepage`.
- `app.js`: added IntersectionObserver reveal behavior scoped only to the homepage story wrapper and respecting reduced motion.

## Asset
- `assets/our-story-baker.png`: existing generated baker image in the project package, reused by the homepage story hero.

The separate `our-story.html` page and all other HTML pages remain in the project and were not edited. No global navbar styling, global background, or shared design tokens were changed.

## Checks
- `index.html` parsed with Python's HTML parser.
- `app.js` passed `node --check`.
- CSS brace balance is zero.
- Visual browser testing has not been performed in this environment.
