# CRUMB & CRAFT — Promise Arch Display

Implemented only in the homepage `index.html` Promise section (`#promise`) and its uniquely scoped styles in `styles.css`.

- Three tall bakery-display arch panels with individual image assets.
- The centre panel is taller and subtly elevated.
- Circular illustrated medallions overlap the photo and lower text panel.
- Cream lower panels use a curved top silhouette; display bases use CSS gradients and shadows.
- Reveal animation reuses the existing `.reviews` IntersectionObserver hook.
- Hover zoom/lift and icon rotation are scoped to this section.
- Tablet and mobile breakpoints are scoped to this section.
- `prefers-reduced-motion` disables the new motion.

No JavaScript was changed. No other page, navbar, hero, shop, collections, custom cakes, story, gallery, footer, or global CSS rule was edited.
