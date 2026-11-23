# Store Sim 3D — store 23073 walkthrough (working notes)

Separate from the 2D build (`../cashier-next`, untouched). This local source is authoritative for the existing Production simulator; see [LOCAL-FIRST-DEPLOYMENT.md](docs/LOCAL-FIRST-DEPLOYMENT.md) and the release log before changing or releasing it.

## What changed (2026-10-27)
`index.html` is now a walkable, plan-accurate recreation of store 23073's sales floor, generated from
`../dg-research/layout-23073.json` (read off the store's floor plan, plan 10/04/24, fixtures 11/13/24).
SKUs, shelf stickers and the stocking game are deliberately left out of this view; the store layout comes first.
The old stocking prototype (placeholder 76x140 ft shell, aisles A01-A10) still builds and works as `index.prev.html`.

## Live development preview

For edits while you play, run `python3 dev_server.py` from this folder and open <http://127.0.0.1:4173/>. To review on a phone on the same Wi-Fi, run `python3 dev_server.py --lan`; it prints the phone URL and accepts requests only from that Wi-Fi subnet with the expected host. The browser reloads when a source module changes and restores the current position, facing direction, and camera tilt. Details are in `DEV-WORKFLOW.md`.

## Open it
Double-click `index.html` (file:// is fine, ~1.3 MB incl. the plan-photo underlay, three.js r128 inlined, no network). Old game: `index.prev.html`.

## Changelog
- 2026-10-28 (shelf-tag locations): tags now render their own section, shelf-from-bottom, facings, price and variant instead of sharing the first SKU placement. Upper shelves therefore show their actual level (for example A-6), while the bottom is A-1. Verified codes remain tied to their photographed locations; the tag atlas grows instead of recycling tile zero, and freezer promo pricing no longer mutates the shared SKU record.
- 2026-10-27 (merchandise audit + fixes): **What was wrong:** stock was picked by loose keyword regexes with a silent fallback, so labels landed in the wrong family (e.g. I1 S "Meat snacks/Popcorn", "Nuts" and "Expanded snacks" all showed potato chips/pretzels/cheese puffs; generic EC MAG/EC MC endcaps rotated snack/soda/candy at random, putting chips at the back-right cleaning/laundry/pet end). The back wall and left wall were stocked but drawn *inside* a solid fixture box, so they looked empty. Labels were wrapped around every face of boxes (sideways/back labels), cylinders were tapered with the label on a UV seam (cut text "Air", "Di"), and boxes were placed without rotating to the fixture face. "NEW!"/"NET WT" badges on every package.
  **Changes:** new `src/merch.js` = explicit table of every exact plan label (166 labels: walls, G1-G14, I1-I6, endcaps, front wall, coolers) -> category, food flag, display mode (shelf / peg / card rack / hanging mops) and a product list. Unknown labels log `MERCH UNMAPPED` (console error) and show a grey UNMAPPED placeholder; tests fail on it. Stock is generated per *segment label* within that segment's own extent, so it changes exactly where the yellow sign changes. "Value Valley (8 HBA, 4 paper, 12 cleaning)" is split 8/4/12. Named endcaps use their own label (EC CAT, EC PET, EC LAUNDRY, EC HOUSE OF CLEAN, EC STARBUCKS W/ LIPTON...); generic EC MAG nn / EC MC nn / tier tables use the adjacent segment (gondola W face end, island S face end) - ASSUMPTION, listed in MERCH-AUDIT.md. Front-wall Deodorant, Electronics, Store supplies, Tobacco and the Sunglasses section are now stocked runs. Wall fixtures are drawn as back panel + base so their stock shows. Products: label only on the front face, every instance rotated so the front faces the aisle on every face (W/E, N/S, endcaps, coolers); cylinders are straight with a flat label panel centred toward the aisle; no badges; one product deep (keeps software-GL frame rate).
  **Tests:** `python3 tests/audit_merch.py` -> `MERCH-AUDIT.md` (215 segments/endcaps/doors: fixture, face, index, label, category, extents, products, label-normal dot) and `tests/audit-result.json`; asserts no unmapped labels/console errors, expected category for key labels, no empty segment, stock inside its segment/shelf depth/fixture height, segment lengths add up to each fixture, label normal . aisle normal > 0.9 and upright for every product, no food on non-food fixtures, back/left wall stock visible when standing in front. Screens `screens/20-37*.png` (I1 S, G7 W/E, G12 W/E, pet aisle, cat food, laundry, soda, back wall, back-right endcaps, coolers, island I4 N, left wall, front wall). Plan photos re-read at full res: all labels/orders/sides/endcaps matched (ambiguities listed at the end of MERCH-AUDIT.md).
- 2026-10-27 (real plan rebuild + stocked shelves): rebuilt from the wall floor-plan photos (`../dg-research/plan-photos/`, measurements and evidence in `../dg-research/PLAN-MEASUREMENTS.md`, data in `../dg-research/layout-23073-v2.json`).
  Sales floor is now the printed 107'-4" x 68'-6" (was a guessed 110 x 68.5). Origin moved to the sales-side face of the stockroom/office partition; staff side is x -21.9..0.
  Stockroom (with existing warehouse cooler + freezer boxes) now runs y 20.3-68.5 behind the left-wall fixture, with the STAFF ONLY double door at the back (y 60-66.2, walkable) and the rear exterior door; restrooms (2) at y 13.6-20.3; open staff hall y 8.3-13.6 entered from the sales floor; break room and office at the FRONT-left (y 0-8.3), office entered through the break room. (Old guess: restrooms at the front, break/office in the middle, stockroom door at y 16-20.)
  Left-wall fixture gains its 4' Shave section (44' = 4+12+12+12+4) at y 15.67-59.67. Back wall starts 3'-3" from the partition. Gondolas from G1 at 6'-8" with the drawn 4.22 ft aisles, backs on y 60. Islands, front items, registers 3-2-1, queue line, vestibule (8 ft deep bump-out, inner + outer double doors, carts inside), ATM/Nestle/hydration, ice and pool rack outside, coolers placed from the photo. EXIT door back-right.
  New **O** key / "Plan overlay" button: perspective-corrected plan photo on the floor (3D) and under the M plan view, plus magenta model outlines. `screens/compare-plan-vs-model.png` = photo vs model plan side by side.
  Shelves carry photo-mapped, category-matched products (cans, bottles, jugs, bags, boxes, packs, tubs, soft goods, pegged items and mops), with layered printed-pack artwork, shelf-edge price tags, and stocked cooler/freezer doors. Product names, shelf order and tag placement follow the available merchandising maps. Only the three sticker-photo-verified items have verified prices/codes; placeholders are marked EST. Mobile Auto retains pack art and tags, uses adaptive resolution and caps at 30 fps. Distance culling applies to stock cells without stripping close-up merchandise detail.
  `index.prev.html` is no longer rebuilt by default (frozen; `python3 build.py --prev` rebuilds it).
- 2026-10-27 (aisle comfort fix): aisles felt crammed. Causes: player collision radius 0.7 ft (left ~3.1 ft of usable width in a 4'-6" aisle), 70 deg FOV, 0.2 ft near plane (shelves clipped open when close), and island rows at 6 ft pitch = only 3.5 ft clear between 30" islands. Changes: collision radius 0.45 ft (~1 ft wide body), FOV 78 deg (**C** toggles 95 deg wide view), near plane 0.05 ft, walk 4.5 ft/s (**Shift** run 9 ft/s), sub-stepped per-axis sliding collision, brighter lighting, island rows moved to 7 ft pitch (4'-6" clear; island y positions remain GUESSES). Plan dimensions, gondola lengths/counts unchanged. Measured: clear width between adjacent gondola collision footprints (gondola depth + nothing else; stock sits inside the footprint at 87.5% of half-depth) = 4.50 ft for all 13 gondola aisles; island row clear = 4.50 ft. Smoke test now checks both and walks the full G9/G10 aisle. New screenshot `screens/09-island-aisle.png`.

### Phase 2 — checkout + cashier mode (2026-10-27)
- Front checkout rebuilt with low-poly fixtures at plan positions (src/checkout3d.js): register counters with POS monitor (live screen), bioptic scanner, PIN pad, printer, cash drawer, pole display, numbered lane lights, floor mats; bag racks, impulse racks, tobacco wall, glass-door coolers, stanchions with belts, small real signs.
- Cashier mode: walk up to a register and press **E**. The cashier simulator (copied verbatim from cashier-next into src/sim.html, plus src/sim-bridge.js) runs as an overlay; the 3D view shifts left. 3D customers spawn at the entrance, queue, step up to the counter and leave with a bag, mirroring the sim queue. **Esc** (or the "Leave register" button) returns to free roam. Low quality still works.
- Tests: tests/cashier_mode.py (enter, scan, complete a sale, leave, free roam, no console errors).

### Freezer wall from photos (2026-10-27)
- The 16 photographed right-wall freezer doors (door-01 = back-most) are generated from src/freezer-wall.js (written by tools/freezer_data.py; inventory in dg-research/FREEZER-WALL-INVENTORY.md): per-shelf brand text labels, yellow shelf tags/price strips, SNAP & EBT header per door, anti-theft decal and LOOSE CHANGE DEPOT label on doors 2 and 11, black frames, glass, white wire racks at the bottom.
- Door 4 is photographed as ice cream although the plan calls it Frozen food A; stocked as photographed.
- Tests: tests/freezer_wall.py (door order, product groups, per-shelf contents, plus compare images screens/52-compare-door-NN.png).

### Shelf photos (phase 3, 2026-10-27)
- 51 real shelf photos from the store (dg-research/group-chat-photos, EXIF stripped) were matched to plan sections (dg-research/SHELF-PHOTO-MAP.md). src/merch-photos.js gives those sections brand-level stock shelf by shelf (bottom→top), with red sale tags and orange clearance tags where the photos show them.
- Sections: Skin care, Textured hair, Hair care, Hair accessories (G1 W); Feminine hygiene, Nutritional (G2 W); Soap-shower/Handsoap, Dental, Cosmetics (left wall); Infants HBC, Wipes, Diapers, Large plastics, Cookware, Bath/Facial tissue (back wall); Giftwrap.
- Test: tests/photo_compare.py (every mapped section stocked, compare images screens/60-photo-*.png).
- Freezer letters follow the plan read front→back (door-01, back-most = Ice cream A); door 4 is kept as photographed (ice cream) and noted.

### SKUs and shelf tags (phase 3, 2026-10-27)
- src/sku.js gives every stocked product a SKU record shaped like a real discount-store shelf tag and case label (structure from the 6 sticker photos; see dg-research/STICKER-REFERENCE.md). 3 items are real (Friskies PF Chicken/Gravy 5.5oz, Depot Choice SpkWater Black Cherry 1L, Febreze Plug Refill Rainforest 2ct) and sit at their photographed slots (A-3 F2, B-5 F3, A-6); all other prices/codes are estimated placeholders and marked EST.
- Shelf-edge tags are real textures: name, price block (yellow; black for store Better For You; orange clearance; red sale), unit price, tag code, slot / facings, date.
- Look at a shelf item: the HUD shows its name, price, SKU, UPC, slot and whether it is verified or estimated.
- Cashier mode uses the same table: customers buy items from the 3D store's SKUs, so the scanned name/price/SKU matches the shelf tag.
- Test: tests/sku_check.py.

### Phase 4 (2026-10-28)
- Food, snack, drink, candy, cleaning, pet and endcap sets now carry typical discount-store brand names (src/merch-estimated.js), marked ESTIMATED in MERCH-AUDIT.md; their SKU records come from the same src/sku.js structure.
- Black pegboard backing on Hair accessories and Cosmetics (as in the photos); green $1 price strips on freezer door 11 (those items priced $1).
- Endcap header signs: smaller, show the category instead of raw plan codes (e.g. "EC MAG TIER TABLE 2").

### Phase 5 realism review (2026-10-28)
- Walked 42 first-person spots (every aisle both directions, action alley, back aisle, front end, registers, vestibule, all rooms).
- "Grey pole / dark overhead surface in G1": not a model bug. The old viewpoint x=8 is inside gondola G1 (its spine); the real aisle is x~3.3 (left wall-G1) / x~11.3 (G1-G2), which look correct.
- Rooms were empty boxes: now furnished (src/rooms3d.js, instanced): restrooms (toilet, sink, mirror, grab bar, dispensers), break room (table, chairs, fridge, counter + microwave, lockers, notice board), office (desk, CCTV + PC monitor, chair, safe, file cabinet, whiteboard), stockroom (2 rows of pallet racking with cases, 3 rolltainers, baler, time clock) kept clear of the plan's doors, warehouse cooler/freezer and the rear exit. Furniture positions are typical-layout guesses.
- Shelf section signs capped at 4 ft wide (long sections had 36 ft yellow ribbons); endcap headers show the category, not plan codes.

## Controls
- Click the view for pointer lock (**Esc** releases). Minecraft-style keys: **W A S D** move/strafe, **double-tap W** (within 300 ms, hold) sprint, **Shift** crouch (hold; eye 5.3 → 3.4 ft, slower), **Space** jump, **E** work a register, **C** wide view, mouse look, **wheel** zoom (FOV 78 → 20), **Z** or double-click resets zoom. **↑ ↓** move, **← →** turn.
- **M** (or "Plan view") = full-screen labelled 2D plan with your position; click it or press M to close. A minimap is always top-right.
- **P** (or "Bird's-eye") = 3D overhead view of the whole store: drag pans, **Shift+drag** orbits (horizontal = heading, vertical = tilt, clamped 17°-89°), wheel zooms, **R** or double-click resets.
- **O** (or "Plan overlay") = plan photo (perspective-corrected) on the floor and under the M plan, with model outlines.
- Buttons: Low quality (reduced desktop render resolution and stock draw distance; tags and pack artwork remain), Drag-look (no pointer lock), Touch pad (on-screen arrows), Head bob (on), Steps (WebAudio footsteps, off), Help (replays the tutorial).
- Radio opens an in-game console for playback, previous/next, seek, shuffle, repeat, mute, and an independent music-level slider. It starts quietly and fades as the player leaves the ceiling-speaker coverage. Twelve suspended speaker models are spread across the sales floor; footsteps, door tones and a very low room-tone bed use positional Web Audio. YouTube's embedded player supplies the playlist and follows its embed availability rules, so unavailable tracks are skipped automatically. The cross-origin music stream cannot be individually routed through the speakers by browser Web Audio; its field is represented by in-game volume attenuation, while room ambience is truly positional.
- Movement: eased acceleration and deceleration, frame-rate independent (dt capped at 0.1 s), sliding along walls, subtle head bob, a small FOV kick when sprinting, light look smoothing, eased camera moves between walk, bird's-eye and register.
- First visit: 3-step coach marks (move, look, buttons). Each step moves on when you try the control, after 12 s, or on Next; Skip closes them. They are stored once per browser (localStorage, else sessionStorage). `?tutorial=1` forces them.
- HUD (top-left) shows your position in feet and the fixture run you are facing, e.g. `G10 E side — 16 ft Cat food`.

## What is in the model
Coordinates: feet, x = left to right from the sales-side face of the stockroom/office partition (staff rooms at x<0), y = front (inside face of the front wall) to back. All positions: ../dg-research/PLAN-MEASUREMENTS.md. Plan "left/right" = facing the back wall.
- Back wall fixture 104 ft x 20" x 78", 26 sections, 9 labelled runs (Infants HBC ... Picnic/Disposable cups).
- Left wall fixture 44 ft x 20" x 78", 11 sections, runs Cosmetics / Soap / Dental / Infants pegged (front to back), ending at the back wall.
- Gondolas G1-G14 run front to back, 4'-6" aisles, plan lengths (36/36/36/32/36/24/28 x8 ft), depths (30", 48" for G11 and G14), heights (78"; 60" tables for G4 and G6). Back endcaps aligned on one line, front and back endcaps labelled with their plan names (EC HBA, EC BEAUTY, ...). W and E faces carry every segment with its length and label (yellow strip on top of the face). Hanging blue G# signs over both ends.
- Islands I1-I6 run left to right with N/S faces and W/E endcaps: I1-I3 (16/16/12 ft) centre column, I4-I6 (24 ft) right column, front right of the floor.
- Coolers: right wall front to back Deli 5 / Frozen 5 / Frozen 4 / Frozen 4 / Ice cream 3 doors (21 doors over the 54'-5" run), front wall run 38'-9 1/2" with 15 doors (Drink A-E | Drink F | Dairy H-E | Dairy D-A | Deli F). Door letters as on the plan.
- Front: helium tank, safe, 4' Electronics, 4' Store supplies, 4' Tobacco, 8' wall, pool rack, registers 3-2-1 (left to right) with 30" impulse candy, GDM-10 Coke cooler, reusable bags, queue line, M Frito rack, entry vestibule (double doors, cart corral, hand sanitizer), sweet goods/Entenmann's, Tastykake/Hostess, ECO ATM, Nestle single serve, hydration cooler, ice chest outside.
- Staff side (walkable, plan positions): stockroom with warehouse cooler/freezer, STAFF ONLY double door, 2 restrooms, staff hall, break room, office.
- Stock by exact plan label: see `src/merch.js` (label -> category + products) and the generated `MERCH-AUDIT.md` (every segment, endcap and cooler door with what it shows). No SKUs, no shelf stickers, generic/store-brand names only.

## Exterior (phase 6)
`src/exterior3d.js` (`buildExterior()`, inlined by build.py with the checkout/rooms code) adds the outside: gradient sky, compact two-row customer lot with an open center drive aisle, white stall lines, entrance crosswalk, two blue accessible stalls and hatch, a single west-side approach with a curved landscaped edge, storefront and road sidewalks, Delsea Dr markings, edge planting, a few light poles and optional parked-car props, cart corral, trash can and bollards. The site arrangement follows the owner's Google Earth street-level and aerial references: storefront faces Delsea Dr, parking sits directly in front, accessible spaces sit by the entry, and planted borders frame the lot. Exact curb radii, stall count and dimensions remain estimated because the photos are not a scaled civil/site plan. Facade: cream lap siding with white trim/corner boards, stone-look base, bronze awnings over paired white-framed windows, gabled grey-green entrance tower with white X truss and the yellow LOOSE CHANGE DEPOT sign, glass storefront and doors, grey metal roof (hidden in bird's-eye view). The distant landscape is intentionally open and local rather than a circular forest or extra east-side parking field. Everything is instanced (one InstancedMesh per colour/shape). Screens: `screens/95-exterior-*.png`.

## Phone / tablet
Touch devices are detected automatically; `?touch=1` forces the touch UI (`?touch=0` turns it off). Hold the phone in landscape; in portrait you get a rotate prompt. Entering the store asks for fullscreen plus a landscape lock where the browser allows it.
- Controls: left stick moves, dragging on the right side looks, and pinching on the right side zooms. Buttons: Crouch, Run (toggle), Jump, Zoom (resets), Use (E) at a register, plus Wide / Plan / Bird's-eye / Low Q / Help. In bird's-eye view, drag pans and pinch zooms.
- Phones start in Auto quality with product artwork and shelf tags enabled, adaptive resolution, and a 30 fps cap. Battery saver reduces render resolution while retaining merchandise detail.
- Cashier mode: the register UI fills 60% of the width, scaled to fit, and works by tapping. **Leave register** sits at the bottom left.
- To test on a phone, either copy `index.html` to the phone (AirDrop/Files on iPhone, or USB/Drive on Android) and open it in Safari or Chrome, or serve it on the local network with `python3 -m http.server 8000` in this folder and open `http://<computer-LAN-IP>:8000/` on the phone. It is a single self-contained file.

## Brand config
All in-game brand text/colours live in `src/brand.js` (`STORE_BRAND`): tower sign, register screen header. The published name is TBD; change it there and rebuild.

## Entrance / front end (phase 6 additions)
Vestibule: yellow cart corral on the WEST side (swapped from the plan photo per Jonathan + street photo), sanitizer/wipes station beside it, trash can + water and soda case stacks + bagged charcoal on the east side. Inside: bagged charcoal against the front wall between the ECO ATM and the Nestle cooler, soda cases west of the entrance. Source: `dg-research/tools/make_v2.py` (`inside_vestibule`, `front_end_adds`). The front wall east of the vestibule is the front cooler run on the plan, so nothing else fits there.

## Z-fight guard
`tests/zfight.py` scans the scene for coplanar, same-facing, overlapping box/plane faces with different colours (store + exterior) and fails if any exist. Fixed in this pass: vestibule glass vs rack backs (the flicker), glazing vs door headers, duplicate break table/desk and stockroom shelves, shelf decks, wall backs, curb/sidewalk. Fixtures are inset 0.015 ft when rendered. Vestibule storefront is now framed glass with glass doors. Camera near plane is 0.2.

Tests added in this phase: `tests/zfight.py`, `tests/motion_ftue.py` (acceleration curve, deceleration, fps independence, wall slide, FOV kick, view transition, double-tap-W sprint, Shift crouch, zoom limits, orbit limits, tutorial once/skip/forced), `tests/mobile_touch.py` (844x390 phone: touch UI, joystick + look multi-touch, pinch, crouch, cashier by touch, portrait overlay).

## Rebuild / test
- `python3 build.py` -> regenerates `src/layout-23073.js` from `../dg-research/layout-23073-v2.json` (made by `python3 ../dg-research/tools/make_v2.py`), writes `index.html` (src/shell3d.html + src/plan-underlay.jpg + src/layout-23073.js + src/store3d.js); `--prev` also rebuilds `index.prev.html` (old game: src/shell.html + store-model.js + catalog.js + main.js; model and catalog still re-copied read-only from `../cashier-next/src`).
- `python3 tests/smoke_layout.py` -> smoke test: no console errors; counts (14 gondolas, 6 islands, 26 back / 11 left wall sections, 21 + 15 cooler doors, 3 registers, 40 endcaps, 5 rooms); sales floor 107.33 x 68.5; partition solid + staff door walkable; rooms at x<0 in plan order; no overlaps; aisles, G14-to-cooler and island rows >= drawn 4.22 ft; every shelf run stocked + category mapping; walking, shelf collision, full-aisle walk, walk into stockroom; HUD finds 16 ft Cat food on G10 E. Result `tests/smoke-result.json`; screenshots `screens/01..13*.png`, `03b`/`08b` overlay views.
- `python3 tests/audit_merch.py` -> merchandise audit, writes `MERCH-AUDIT.md`, screens 20-37 (exit 1 on any failure).
- `python3 tests/e2e.py` -> the old stocking e2e, now pointed at `index.prev.html` (screens in `screens/prev/`).

## Plan facts vs guesses
See `../dg-research/PLAN-MEASUREMENTS.md` (CONFIRMED / MEASURED / GUESS per element). Sources: plan photos 01-05 (plan 10/04/24, fixtures 11/13/24) and `layout-23073.json` fixture/segment data. Still GUESS: ceiling height, room furniture, stockroom shelving, shelves per section, EXIT door width.

## Known gaps / caveats
- **G7 E and G8 W**: printed segment lengths (36 ft) exceed the 28 ft fixtures. They are scaled to fit and marked with `*` (red in plan view). Likely the giftwrap 16' is shared between G7 E and G8 W or is a module name; needs a photo.
- **Left/right flip risk**: sideways text on the plan photo means a W/E face could be swapped (low risk; lengths sum correctly elsewhere). Whole-plan mirror is also unverified against the real store.
- I3 "Frito Lay" runs have no printed length; split to fill 12 ft.
- Aisles: printed 4'-6" vs drawn 4.22 ft (PLAN-MEASUREMENTS.md, ambiguity A); the model follows the drawing.
- No stocking game in the new view (use `index.prev.html`). No customers, no ceiling signage beyond fixture signs, no seasonal G-1..G-40 per-section marks.
- Software GL (SwiftShader, 1280x760): ~5-13 fps in auto Low, ~10 fps full quality; a real GPU is much faster.

### Enclosure / floating / walkway guards
- `tests/enclosure_walkways.py`: about 10.9k rays from inside must hit the building (no sky over doors); the entrance centreline must be free of solids and walkable; no solid may sit in the action alley or the gondola aisles.
- `tests/floating.py`: every stock box must rest on something within 0.06 ft, and every shelf tag must touch a deck.
- `tests/flicker_freezer.py`: renders the freezer wall and storefront, nudges the camera 0.003 ft, and fails on solid diff blobs (z-fight).
