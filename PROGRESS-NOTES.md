
## Phase 6 fixes (Oct 28)
- Sliding entrance/exit doors (src/doors3d.js): proximity open (player + customers), eased, solid only when closed.
- Entrance: removed the fixed centre post and the thick door-opening posts; storefront mullions thinned to 0.16 ft and kept out of the door opening; slim 0.2 ft jambs just outside the opening. The sliding panels' frames are the only members in the opening.
- Front end: soda/water pallet moved out of the action alley to the front-right corner (64.85..67.0, 0.2..3.3, beside the hydration cooler); now stacked by layer like real cases (water on the bottom, soda on top), 3 ft high. Lobby water rack now has decks (it was floating).
- Door headers: every door-sized gap between colinear walls gets solid wall from the head (7.2 ft; 9 ft at the checkout opening) to the 13 ft ceiling, generated automatically. Fixes the sky showing over the EXIT door and the stockroom rear door.
- Peg/rack runs: items now sit on the shelf decks with tags clipped to the lip (they were hanging at 0.85 ft steps between decks with tags floating in front).
- Z-fight #2: the flicker probe found no tearing; the lot arrows had a negative width (mirrored boxes), now normalised; the freezer sign now uses STORE_BRAND.name.
- New tests: flicker_freezer.py (two-frame blob diff), enclosure_walkways.py (sky-leak rays, doorway centreline walk, walkway blockers), floating.py (support check for every product and tag).
- ROOT CAUSE of the freezer box-top flicker: the photo-matched freezer doors got two sets of decks: the generic cooler decks (0.7/1.95/3.2/4.45/5.7 ft) plus their own (0.55/1.6/2.65/3.7/4.75/5.8 ft). The generic decks sliced through the products, so deck tops and box tops fought. Generic decks are now built only for non-photo doors. zfight.py is back to 0.
- Mop/broom bays: shelf decks above the bottom one are now cut around mop segments (10 tall items were pierced).
- floating.py also fails if a thin deck slices through a product.
- Full suite passes: floating, enclosure_walkways, zfight, flicker_freezer, front_end, freezer_wall, sku_check, smoke_layout, cashier_mode, motion_ftue (flaky once under load, passes alone), mobile_touch, photo_compare, audit_merch.

## Mobile/perf/rebrand batch (Oct 28 afternoon)
See BATCH-STATUS.md for per-item status and evidence. Perf numbers: tests/perf-result.json.
