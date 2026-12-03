# Newsletter section repair

Only the homepage newsletter section was modified.

## Files changed
- `index.html`: switched the newsletter cake `<img>` to a dedicated transparent PNG asset.
- `styles.css`: replaced the conflicting newsletter sticker override stack with one scoped layout block for `body[data-page="home"] #newsletter` and its wrapper.
- `assets/newsletter-cake-transparent.png`: new independent cake/cupcake/macaron cut-out asset. The checkerboard backdrop was removed using edge-connected background segmentation; it is not a flattened webpage background.

## Main corrections
- Compact two-column newsletter header with a fixed, balanced visual height.
- Cake uses `object-fit: contain`, transparent background, and a cut-out shadow rather than an oval photo frame.
- Three benefit features have a consistent 94px image column, aligned text, and separators.
- Bottom row has reserved bottom clearance so the stitched outline does not cross the copy.
- Bow reduced and repositioned away from the heading.
- Mobile stacks content and features without changing other pages.
- Existing newsletter form markup and submit handler remain intact.

## Validation
- Confirmed one newsletter section and exactly three benefit cards.
- Confirmed the cake and three feature image assets exist; all four are RGBA PNGs.
- `node --check app.js` passed.
- CSS parser reported no top-level parse errors.
- Browser visual verification could not run because the environment blocks local browser navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`).
