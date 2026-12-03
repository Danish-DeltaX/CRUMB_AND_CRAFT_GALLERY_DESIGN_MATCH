# Newsletter Cake Frame Update

Only the homepage newsletter section was changed.

- Replaced `assets/newsletter-cake-transparent.png` with a newly generated chocolate-drip strawberry cake cut-out.
- Removed the generated checkerboard backdrop from the PNG and retained a transparent alpha channel.
- Added a separate organic SVG frame around the cake image inside `.newsletter-cloud-frame`.
- The frame has an ivory fill, white die-cut border, soft shadow, and restrained terracotta stitched inner line.
- The cake remains an independent HTML `<img>` element layered inside the frame.
- Updated only newsletter-scoped CSS selectors for frame sizing and responsive behavior.
- `app.js` was not modified.
