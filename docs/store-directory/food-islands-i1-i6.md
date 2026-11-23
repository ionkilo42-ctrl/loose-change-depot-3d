# Food Islands I1–I6: Snacks, Drinks, Coffee, Bread, Candy, Grocery, Breakfast

[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)

**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.

## Fixtures in this file

- [`I1-ECW`](#fixture-i1-ecw) — endcap, 1 bay(s), 7 targets
- [`I1-ECE`](#fixture-i1-ece) — endcap, 1 bay(s), 7 targets
- [`I2-ECW`](#fixture-i2-ecw) — endcap, 1 bay(s), 7 targets
- [`I2-ECE`](#fixture-i2-ece) — endcap, 1 bay(s), 7 targets
- [`I3-ECW`](#fixture-i3-ecw) — endcap, 1 bay(s), 7 targets
- [`I3-ECE`](#fixture-i3-ece) — endcap, 1 bay(s), 7 targets
- [`I4-ECW`](#fixture-i4-ecw) — endcap, 1 bay(s), 7 targets
- [`I4-ECE`](#fixture-i4-ece) — endcap, 1 bay(s), 7 targets
- [`I5-ECW`](#fixture-i5-ecw) — endcap, 1 bay(s), 7 targets
- [`I5-ECE`](#fixture-i5-ece) — endcap, 1 bay(s), 7 targets
- [`I6-ECW`](#fixture-i6-ecw) — endcap, 1 bay(s), 7 targets
- [`I6-ECE`](#fixture-i6-ece) — endcap, 1 bay(s), 7 targets
- [`I1-N`](#fixture-i1-n) — island, 4 bay(s), 28 targets
- [`I1-S`](#fixture-i1-s) — island, 4 bay(s), 28 targets
- [`I2-N`](#fixture-i2-n) — island, 4 bay(s), 28 targets
- [`I2-S`](#fixture-i2-s) — island, 4 bay(s), 28 targets
- [`I3-N`](#fixture-i3-n) — island, 3 bay(s), 21 targets
- [`I3-S`](#fixture-i3-s) — island, 3 bay(s), 21 targets
- [`I4-N`](#fixture-i4-n) — island, 6 bay(s), 42 targets
- [`I4-S`](#fixture-i4-s) — island, 6 bay(s), 42 targets
- [`I5-N`](#fixture-i5-n) — island, 6 bay(s), 42 targets
- [`I5-S`](#fixture-i5-s) — island, 6 bay(s), 42 targets
- [`I6-N`](#fixture-i6-n) — island, 6 bay(s), 42 targets
- [`I6-S`](#fixture-i6-s) — island, 6 bay(s), 42 targets

<a id="fixture-i1-ecw"></a>
### Fixture `I1-ECW` — endcap
Location: I1 / side EC; faces west (−x, toward the left/HBA wall); spans x 48.8–48.8 ft, y 24.4–24.4 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC STARBUCKS W/ LIPTON". **Confirmed**

#### Bay `I1-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-ECW-B01` |
| Fixture | `I1-ECW` — endcap (**Confirmed**) |
| Area / aisle | I1 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=48.8, y=24.4 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bottled coffee/tea` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-ECS` (endcap, 6.3 ft), `I2-ECW` (endcap, 6.7 ft), `CHECKOUT-HERSHEY-N` (checkout rack, 7.0 ft), `CHECKOUT-HERSHEY-S` (checkout rack, 7.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled coffee and tea endcap ("EC STARBUCKS W/ LIPTON" on I1 west): glass/plastic bottled iced coffee, iced tea jugs and multipacks (ambient). (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-ECW-B01-S1` | `I1-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | gallon tea jugs and multi-packs (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-ECW-B01-S1.jpg` |
| `I1-ECW-B01-S2` | `I1-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | iced tea bottles and 4-packs (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECW-B01-S2.jpg` |
| `I1-ECW-B01-S3` | `I1-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | iced tea bottles and 4-packs (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECW-B01-S3.jpg` |
| `I1-ECW-B01-S4` | `I1-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | iced tea bottles and 4-packs (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECW-B01-S4.jpg` |
| `I1-ECW-B01-S5` | `I1-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | iced tea bottles and 4-packs (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECW-B01-S5.jpg` |
| `I1-ECW-B01-S6` | `I1-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | single bottled coffee drinks (**Inferred**) | glass and PET bottles, shrink packs | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-ECW-B01-S6.jpg` |
| `I1-ECW-B01-ALL` | `I1-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Bottled coffee and tea endcap ("EC STARBUCKS W/ LIPTON" on I1 west): glass/plastic bottled iced coffee, iced tea jugs and multipacks (ambient). (**Inferred**) | glass and PET bottles, shrink packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-ECW-B01-ALL.jpg` |

<a id="fixture-i1-ece"></a>
### Fixture `I1-ECE` — endcap
Location: I1 / side EC; faces east (+x, toward the right/cooler wall); spans x 67.3–67.3 ft, y 24.4–24.4 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 06". **Confirmed**

#### Bay `I1-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-ECE-B01` |
| Fixture | `I1-ECE` — endcap (**Confirmed**) |
| Area / aisle | I1 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.3, y=24.4 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `expanded snacks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-ECW` (endcap, 5.0 ft), `G10-ECS` (endcap, 6.4 ft), `I2-ECE` (endcap, 6.7 ft), `I5-ECW` (endcap, 8.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-ECE-B01-S1` | `I1-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | party-size and multipack bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-ECE-B01-S1.jpg` |
| `I1-ECE-B01-S2` | `I1-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size pillow bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECE-B01-S2.jpg` |
| `I1-ECE-B01-S3` | `I1-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size pillow bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECE-B01-S3.jpg` |
| `I1-ECE-B01-S4` | `I1-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size pillow bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECE-B01-S4.jpg` |
| `I1-ECE-B01-S5` | `I1-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size pillow bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-ECE-B01-S5.jpg` |
| `I1-ECE-B01-S6` | `I1-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | smaller single-serve bags (**Inferred**) | metallized pillow bags | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-ECE-B01-S6.jpg` |
| `I1-ECE-B01-ALL` | `I1-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) | metallized pillow bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-ECE-B01-ALL.jpg` |

<a id="fixture-i2-ecw"></a>
### Fixture `I2-ECW` — endcap
Location: I2 / side EC; faces west (−x, toward the left/HBA wall); spans x 48.8–48.8 ft, y 17.7–17.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 02". **Confirmed**

#### Bay `I2-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-ECW-B01` |
| Fixture | `I2-ECW` — endcap (**Confirmed**) |
| Area / aisle | I2 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=48.8, y=17.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bread` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-ECW` (endcap, 6.7 ft), `I3-ECW` (endcap, 7.7 ft), `CHECKOUT-HERSHEY-S` (checkout rack, 8.6 ft), `I2-N` (island, 9.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-ECW-B01-S1` | `I2-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | buns and multi-pack items (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-ECW-B01-S1.jpg` |
| `I2-ECW-B01-S2` | `I2-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECW-B01-S2.jpg` |
| `I2-ECW-B01-S3` | `I2-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECW-B01-S3.jpg` |
| `I2-ECW-B01-S4` | `I2-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECW-B01-S4.jpg` |
| `I2-ECW-B01-S5` | `I2-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECW-B01-S5.jpg` |
| `I2-ECW-B01-S6` | `I2-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | packaged snack cakes and muffins (**Inferred**) | soft poly bags with twist ties, clamshells | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-ECW-B01-S6.jpg` |
| `I2-ECW-B01-ALL` | `I2-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) | soft poly bags with twist ties, clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-ECW-B01-ALL.jpg` |

<a id="fixture-i2-ece"></a>
### Fixture `I2-ECE` — endcap
Location: I2 / side EC; faces east (+x, toward the right/cooler wall); spans x 67.3–67.3 ft, y 17.7–17.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 03". **Confirmed**

#### Bay `I2-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-ECE-B01` |
| Fixture | `I2-ECE` — endcap (**Confirmed**) |
| Area / aisle | I2 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.3, y=17.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `spices` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-ECW` (endcap, 5.0 ft), `I1-ECE` (endcap, 6.7 ft), `I3-ECE` (endcap, 6.7 ft), `I6-ECW` (endcap, 8.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Spices and seasonings: small spice jars and bottles, seasoning packets on clips, salt and pepper. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-ECE-B01-S1` | `I2-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | larger salt canisters and value spices (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-ECE-B01-S1.jpg` |
| `I2-ECE-B01-S2` | `I2-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECE-B01-S2.jpg` |
| `I2-ECE-B01-S3` | `I2-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECE-B01-S3.jpg` |
| `I2-ECE-B01-S4` | `I2-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECE-B01-S4.jpg` |
| `I2-ECE-B01-S5` | `I2-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-ECE-B01-S5.jpg` |
| `I2-ECE-B01-S6` | `I2-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | small spice bottles in neat rows (**Inferred**) | small plastic/glass jars, paper packets | 11–17 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-ECE-B01-S6.jpg` |
| `I2-ECE-B01-ALL` | `I2-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Spices and seasonings: small spice jars and bottles, seasoning packets on clips, salt and pepper. (**Inferred**) | small plastic/glass jars, paper packets | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-ECE-B01-ALL.jpg` |

<a id="fixture-i3-ecw"></a>
### Fixture `I3-ECW` — endcap
Location: I3 / side EC; faces west (−x, toward the left/HBA wall); spans x 52.5–52.5 ft, y 11.0–11.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG FRITO". **Confirmed**

#### Bay `I3-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-ECW-B01` |
| Fixture | `I3-ECW` — endcap (**Confirmed**) |
| Area / aisle | I3 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=52.5, y=11.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-TASTY-N` (checkout rack, 5.4 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 5.5 ft), `CHECKOUT-SWEET-N` (checkout rack, 6.5 ft), `I3-N` (island, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-ECW-B01-S1` | `I3-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-ECW-B01-S1.jpg` |
| `I3-ECW-B01-S2` | `I3-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECW-B01-S2.jpg` |
| `I3-ECW-B01-S3` | `I3-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECW-B01-S3.jpg` |
| `I3-ECW-B01-S4` | `I3-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECW-B01-S4.jpg` |
| `I3-ECW-B01-S5` | `I3-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECW-B01-S5.jpg` |
| `I3-ECW-B01-S6` | `I3-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-ECW-B01-S6.jpg` |
| `I3-ECW-B01-ALL` | `I3-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-ECW-B01-ALL.jpg` |

<a id="fixture-i3-ece"></a>
### Fixture `I3-ECE` — endcap
Location: I3 / side EC; faces east (+x, toward the right/cooler wall); spans x 67.0–67.0 ft, y 11.0–11.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC FRITO RACK". **Confirmed**

#### Bay `I3-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-ECE-B01` |
| Fixture | `I3-ECE` — endcap (**Confirmed**) |
| Area / aisle | I3 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.0, y=11.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-ECW` (endcap, 5.3 ft), `I2-ECE` (endcap, 6.7 ft), `I3-N` (island, 7.4 ft), `I3-S` (island, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-ECE-B01-S1` | `I3-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-ECE-B01-S1.jpg` |
| `I3-ECE-B01-S2` | `I3-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECE-B01-S2.jpg` |
| `I3-ECE-B01-S3` | `I3-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECE-B01-S3.jpg` |
| `I3-ECE-B01-S4` | `I3-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECE-B01-S4.jpg` |
| `I3-ECE-B01-S5` | `I3-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-ECE-B01-S5.jpg` |
| `I3-ECE-B01-S6` | `I3-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-ECE-B01-S6.jpg` |
| `I3-ECE-B01-ALL` | `I3-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-ECE-B01-ALL.jpg` |

<a id="fixture-i4-ecw"></a>
### Fixture `I4-ECW` — endcap
Location: I4 / side EC; faces west (−x, toward the left/HBA wall); spans x 72.3–72.3 ft, y 24.4–24.4 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG COKE". **Confirmed**

#### Bay `I4-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-ECW-B01` |
| Fixture | `I4-ECW` — endcap (**Confirmed**) |
| Area / aisle | I4 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=72.3, y=24.4 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-ECE` (endcap, 5.0 ft), `I5-ECW` (endcap, 6.7 ft), `G11-ECS` (endcap, 7.3 ft), `G10-ECS` (endcap, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-ECW-B01-S1` | `I4-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-ECW-B01-S1.jpg` |
| `I4-ECW-B01-S2` | `I4-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECW-B01-S2.jpg` |
| `I4-ECW-B01-S3` | `I4-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECW-B01-S3.jpg` |
| `I4-ECW-B01-S4` | `I4-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECW-B01-S4.jpg` |
| `I4-ECW-B01-S5` | `I4-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECW-B01-S5.jpg` |
| `I4-ECW-B01-S6` | `I4-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-ECW-B01-S6.jpg` |
| `I4-ECW-B01-ALL` | `I4-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-ECW-B01-ALL.jpg` |

<a id="fixture-i4-ece"></a>
### Fixture `I4-ECE` — endcap
Location: I4 / side EC; faces east (+x, toward the right/cooler wall); spans x 98.8–98.8 ft, y 24.4–24.4 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG COFFEE". **Confirmed**

#### Bay `I4-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-ECE-B01` |
| Fixture | `I4-ECE` — endcap (**Confirmed**) |
| Area / aisle | I4 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=98.8, y=24.4 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `coffee/tea` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `Cooler-R-D09` (freezer door (photo model), 5.2 ft), `Cooler-R-D08` (freezer door (photo model), 5.3 ft), `Cooler-R-D10` (freezer door (photo model), 6.3 ft), `G14-ECS` (endcap, 6.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-ECE-B01-S1` | `I4-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | large coffee canisters and creamer bottles (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-ECE-B01-S1.jpg` |
| `I4-ECE-B01-S2` | `I4-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECE-B01-S2.jpg` |
| `I4-ECE-B01-S3` | `I4-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECE-B01-S3.jpg` |
| `I4-ECE-B01-S4` | `I4-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECE-B01-S4.jpg` |
| `I4-ECE-B01-S5` | `I4-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-ECE-B01-S5.jpg` |
| `I4-ECE-B01-S6` | `I4-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | tea boxes and instant coffee jars (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-ECE-B01-S6.jpg` |
| `I4-ECE-B01-ALL` | `I4-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) | plastic canisters, paperboard boxes, glass jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-ECE-B01-ALL.jpg` |

<a id="fixture-i5-ecw"></a>
### Fixture `I5-ECW` — endcap
Location: I5 / side EC; faces west (−x, toward the left/HBA wall); spans x 72.3–72.3 ft, y 17.7–17.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG MTN DEW". **Confirmed**

#### Bay `I5-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-ECW-B01` |
| Fixture | `I5-ECW` — endcap (**Confirmed**) |
| Area / aisle | I5 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=72.3, y=17.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-ECE` (endcap, 5.0 ft), `I6-ECW` (endcap, 6.7 ft), `I4-ECW` (endcap, 6.7 ft), `I1-ECE` (endcap, 8.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-ECW-B01-S1` | `I5-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-ECW-B01-S1.jpg` |
| `I5-ECW-B01-S2` | `I5-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECW-B01-S2.jpg` |
| `I5-ECW-B01-S3` | `I5-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECW-B01-S3.jpg` |
| `I5-ECW-B01-S4` | `I5-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECW-B01-S4.jpg` |
| `I5-ECW-B01-S5` | `I5-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECW-B01-S5.jpg` |
| `I5-ECW-B01-S6` | `I5-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-ECW-B01-S6.jpg` |
| `I5-ECW-B01-ALL` | `I5-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-ECW-B01-ALL.jpg` |

<a id="fixture-i5-ece"></a>
### Fixture `I5-ECE` — endcap
Location: I5 / side EC; faces east (+x, toward the right/cooler wall); spans x 98.8–98.8 ft, y 17.7–17.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG BREAKFAST". **Confirmed**

#### Bay `I5-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-ECE-B01` |
| Fixture | `I5-ECE` — endcap (**Confirmed**) |
| Area / aisle | I5 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=98.8, y=17.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hot breakfast` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `Cooler-R-D06` (freezer door (photo model), 5.1 ft), `Cooler-R-D05` (cooler/freezer door, 5.6 ft), `Cooler-R-D07` (freezer door (photo model), 5.8 ft), `I6-ECE` (endcap, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-ECE-B01-S1` | `I5-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | pancake mix and syrup bottles (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-ECE-B01-S1.jpg` |
| `I5-ECE-B01-S2` | `I5-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECE-B01-S2.jpg` |
| `I5-ECE-B01-S3` | `I5-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECE-B01-S3.jpg` |
| `I5-ECE-B01-S4` | `I5-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECE-B01-S4.jpg` |
| `I5-ECE-B01-S5` | `I5-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-ECE-B01-S5.jpg` |
| `I5-ECE-B01-S6` | `I5-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | cereal bar and pastry boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-ECE-B01-S6.jpg` |
| `I5-ECE-B01-ALL` | `I5-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-ECE-B01-ALL.jpg` |

<a id="fixture-i6-ecw"></a>
### Fixture `I6-ECW` — endcap
Location: I6 / side EC; faces west (−x, toward the left/HBA wall); spans x 72.3–72.3 ft, y 11.0–11.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG SWEET DEALS". **Confirmed**

#### Bay `I6-ECW-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-ECW-B01` |
| Fixture | `I6-ECW` — endcap (**Confirmed**) |
| Area / aisle | I6 · side EC (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=72.3, y=11.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sweet goods` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-ECE` (endcap, 5.3 ft), `I5-ECW` (endcap, 6.7 ft), `Cooler-F-D03` (cooler door, 7.5 ft), `Cooler-F-D04` (cooler door, 7.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Sweet goods: packaged snack cakes, donuts and pastries in boxes and clear-window packages. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-ECW-B01-S1` | `I6-ECW-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | multi-pack boxes (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-ECW-B01-S1.jpg` |
| `I6-ECW-B01-S2` | `I6-ECW-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECW-B01-S2.jpg` |
| `I6-ECW-B01-S3` | `I6-ECW-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECW-B01-S3.jpg` |
| `I6-ECW-B01-S4` | `I6-ECW-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECW-B01-S4.jpg` |
| `I6-ECW-B01-S5` | `I6-ECW-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECW-B01-S5.jpg` |
| `I6-ECW-B01-S6` | `I6-ECW-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | individual snack cakes (**Inferred**) | printed paperboard boxes, clear clamshells | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-ECW-B01-S6.jpg` |
| `I6-ECW-B01-ALL` | `I6-ECW-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Sweet goods: packaged snack cakes, donuts and pastries in boxes and clear-window packages. (**Inferred**) | printed paperboard boxes, clear clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-ECW-B01-ALL.jpg` |

<a id="fixture-i6-ece"></a>
### Fixture `I6-ECE` — endcap
Location: I6 / side EC; faces east (+x, toward the right/cooler wall); spans x 98.8–98.8 ft, y 11.0–11.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 07". **Confirmed**

#### Bay `I6-ECE-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-ECE-B01` |
| Fixture | `I6-ECE` — endcap (**Confirmed**) |
| Area / aisle | I6 · side EC (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=98.8, y=11.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hot breakfast` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `Cooler-R-D03` (cooler/freezer door, 5.2 ft), `Cooler-R-D04` (cooler/freezer door, 5.3 ft), `Cooler-R-D02` (cooler/freezer door, 6.2 ft), `Cooler-R-D05` (cooler/freezer door, 6.6 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-ECE-B01-S1` | `I6-ECE-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | pancake mix and syrup bottles (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-ECE-B01-S1.jpg` |
| `I6-ECE-B01-S2` | `I6-ECE-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECE-B01-S2.jpg` |
| `I6-ECE-B01-S3` | `I6-ECE-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECE-B01-S3.jpg` |
| `I6-ECE-B01-S4` | `I6-ECE-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECE-B01-S4.jpg` |
| `I6-ECE-B01-S5` | `I6-ECE-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-ECE-B01-S5.jpg` |
| `I6-ECE-B01-S6` | `I6-ECE-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | cereal bar and pastry boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-ECE-B01-S6.jpg` |
| `I6-ECE-B01-ALL` | `I6-ECE-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-ECE-B01-ALL.jpg` |

<a id="fixture-i1-n"></a>
### Fixture `I1-N` — island
Location: I1 / side N; faces north (+y, toward the back wall); spans x 52.0–64.0 ft, y 25.7–25.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Juice-drink mix (16 ft). **Confirmed**

#### Bay `I1-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-N-B01` |
| Fixture | `I1-N` — island (**Confirmed**) |
| Area / aisle | I1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=52.0, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `juice/drink mix` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-S` (island, 2.5 ft), `G8-ECS` (endcap, 5.9 ft), `G9-ECS` (endcap, 6.3 ft), `I2-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-N-B01-S1` | `I1-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large juice bottles (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-N-B01-S1.jpg` |
| `I1-N-B01-S2` | `I1-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B01-S2.jpg` |
| `I1-N-B01-S3` | `I1-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B01-S3.jpg` |
| `I1-N-B01-S4` | `I1-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B01-S4.jpg` |
| `I1-N-B01-S5` | `I1-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B01-S5.jpg` |
| `I1-N-B01-S6` | `I1-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | drink-mix packets and enhancers (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-N-B01-S6.jpg` |
| `I1-N-B01-ALL` | `I1-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) | PET bottles, canisters, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-N-B01-ALL.jpg` |

#### Bay `I1-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-N-B02` |
| Fixture | `I1-N` — island (**Confirmed**) |
| Area / aisle | I1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.0, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `juice/drink mix` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-S` (island, 2.5 ft), `G8-ECS` (endcap, 5.9 ft), `G9-ECS` (endcap, 6.3 ft), `I2-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-N-B02-S1` | `I1-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large juice bottles (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-N-B02-S1.jpg` |
| `I1-N-B02-S2` | `I1-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B02-S2.jpg` |
| `I1-N-B02-S3` | `I1-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B02-S3.jpg` |
| `I1-N-B02-S4` | `I1-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B02-S4.jpg` |
| `I1-N-B02-S5` | `I1-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B02-S5.jpg` |
| `I1-N-B02-S6` | `I1-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | drink-mix packets and enhancers (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-N-B02-S6.jpg` |
| `I1-N-B02-ALL` | `I1-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) | PET bottles, canisters, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-N-B02-ALL.jpg` |

#### Bay `I1-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-N-B03` |
| Fixture | `I1-N` — island (**Confirmed**) |
| Area / aisle | I1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.0, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `juice/drink mix` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-S` (island, 2.5 ft), `G8-ECS` (endcap, 5.9 ft), `G9-ECS` (endcap, 6.3 ft), `I2-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-N-B03-S1` | `I1-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large juice bottles (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-N-B03-S1.jpg` |
| `I1-N-B03-S2` | `I1-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B03-S2.jpg` |
| `I1-N-B03-S3` | `I1-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B03-S3.jpg` |
| `I1-N-B03-S4` | `I1-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B03-S4.jpg` |
| `I1-N-B03-S5` | `I1-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B03-S5.jpg` |
| `I1-N-B03-S6` | `I1-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | drink-mix packets and enhancers (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-N-B03-S6.jpg` |
| `I1-N-B03-ALL` | `I1-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) | PET bottles, canisters, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-N-B03-ALL.jpg` |

#### Bay `I1-N-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-N-B04` |
| Fixture | `I1-N` — island (**Confirmed**) |
| Area / aisle | I1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=64.0, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `juice/drink mix` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-S` (island, 2.5 ft), `G8-ECS` (endcap, 5.9 ft), `G9-ECS` (endcap, 6.3 ft), `I2-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-N-B04-S1` | `I1-N-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large juice bottles (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-N-B04-S1.jpg` |
| `I1-N-B04-S2` | `I1-N-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B04-S2.jpg` |
| `I1-N-B04-S3` | `I1-N-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B04-S3.jpg` |
| `I1-N-B04-S4` | `I1-N-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B04-S4.jpg` |
| `I1-N-B04-S5` | `I1-N-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | powdered drink canisters (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-N-B04-S5.jpg` |
| `I1-N-B04-S6` | `I1-N-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | drink-mix packets and enhancers (**Inferred**) | PET bottles, canisters, small boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-N-B04-S6.jpg` |
| `I1-N-B04-ALL` | `I1-N-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Juice and drink mix: ambient juice bottles, powdered drink mix canisters and liquid water enhancers. (**Inferred**) | PET bottles, canisters, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-N-B04-ALL.jpg` |

<a id="fixture-i1-s"></a>
### Fixture `I1-S` — island
Location: I1 / side S; faces south (−y, toward the front/registers); spans x 52.0–64.0 ft, y 23.2–23.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Meat snacks/Popcorn (4 ft); Nuts (4 ft); Expanded snacks (8 ft). **Confirmed**

#### Bay `I1-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-S-B01` |
| Fixture | `I1-S` — island (**Confirmed**) |
| Area / aisle | I1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=52.0, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `meat snacks/popcorn` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 2.5 ft), `I2-N` (island, 4.2 ft), `I2-S` (island, 6.7 ft), `G8-ECS` (endcap, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Meat snacks and popcorn: jerky bags and sticks, microwave popcorn boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-S-B01-S1` | `I1-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | popcorn multipacks (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-S-B01-S1.jpg` |
| `I1-S-B01-S2` | `I1-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | jerky bags (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B01-S2.jpg` |
| `I1-S-B01-S3` | `I1-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | jerky bags (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B01-S3.jpg` |
| `I1-S-B01-S4` | `I1-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | jerky bags (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B01-S4.jpg` |
| `I1-S-B01-S5` | `I1-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | jerky bags (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B01-S5.jpg` |
| `I1-S-B01-S6` | `I1-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | jerky sticks (**Inferred**) | resealable pouches, boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-S-B01-S6.jpg` |
| `I1-S-B01-ALL` | `I1-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Meat snacks and popcorn: jerky bags and sticks, microwave popcorn boxes. (**Inferred**) | resealable pouches, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-S-B01-ALL.jpg` |

#### Bay `I1-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-S-B02` |
| Fixture | `I1-S` — island (**Confirmed**) |
| Area / aisle | I1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.0, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `nuts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 2.5 ft), `I2-N` (island, 4.2 ft), `I2-S` (island, 6.7 ft), `G8-ECS` (endcap, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nuts and trail mix: canisters and bags of peanuts, mixed nuts and trail mix. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-S-B02-S1` | `I1-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bags (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-S-B02-S1.jpg` |
| `I1-S-B02-S2` | `I1-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canisters (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B02-S2.jpg` |
| `I1-S-B02-S3` | `I1-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canisters (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B02-S3.jpg` |
| `I1-S-B02-S4` | `I1-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canisters (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B02-S4.jpg` |
| `I1-S-B02-S5` | `I1-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canisters (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B02-S5.jpg` |
| `I1-S-B02-S6` | `I1-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bags (**Inferred**) | plastic canisters, pouches | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-S-B02-S6.jpg` |
| `I1-S-B02-ALL` | `I1-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Nuts and trail mix: canisters and bags of peanuts, mixed nuts and trail mix. (**Inferred**) | plastic canisters, pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-S-B02-ALL.jpg` |

#### Bay `I1-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-S-B03` |
| Fixture | `I1-S` — island (**Confirmed**) |
| Area / aisle | I1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.0, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `expanded snacks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 2.5 ft), `I2-N` (island, 4.2 ft), `I2-S` (island, 6.7 ft), `G8-ECS` (endcap, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-S-B03-S1` | `I1-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party-size and multipack bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-S-B03-S1.jpg` |
| `I1-S-B03-S2` | `I1-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B03-S2.jpg` |
| `I1-S-B03-S3` | `I1-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B03-S3.jpg` |
| `I1-S-B03-S4` | `I1-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B03-S4.jpg` |
| `I1-S-B03-S5` | `I1-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B03-S5.jpg` |
| `I1-S-B03-S6` | `I1-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | smaller single-serve bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-S-B03-S6.jpg` |
| `I1-S-B03-ALL` | `I1-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) | metallized pillow bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-S-B03-ALL.jpg` |

#### Bay `I1-S-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I1-S-B04` |
| Fixture | `I1-S` — island (**Confirmed**) |
| Area / aisle | I1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=64.0, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `expanded snacks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 2.5 ft), `I2-N` (island, 4.2 ft), `I2-S` (island, 6.7 ft), `G8-ECS` (endcap, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I1-S-B04-S1` | `I1-S-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party-size and multipack bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I1-S-B04-S1.jpg` |
| `I1-S-B04-S2` | `I1-S-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B04-S2.jpg` |
| `I1-S-B04-S3` | `I1-S-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B04-S3.jpg` |
| `I1-S-B04-S4` | `I1-S-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B04-S4.jpg` |
| `I1-S-B04-S5` | `I1-S-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size pillow bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I1-S-B04-S5.jpg` |
| `I1-S-B04-S6` | `I1-S-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | smaller single-serve bags (**Inferred**) | metallized pillow bags | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I1-S-B04-S6.jpg` |
| `I1-S-B04-ALL` | `I1-S-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Expanded snacks: cheese puffs, popcorn, pretzels and pork rinds in pillow bags, faced upright. (**Inferred**) | metallized pillow bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I1-S-B04-ALL.jpg` |

<a id="fixture-i2-n"></a>
### Fixture `I2-N` — island
Location: I2 / side N; faces north (+y, toward the back wall); spans x 52.0–64.0 ft, y 19.0–19.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Coffee/Tea (12 ft); Bottled tea & drinks (4 ft). **Confirmed**

#### Bay `I2-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-N-B01` |
| Fixture | `I2-N` — island (**Confirmed**) |
| Area / aisle | I2 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=52.0, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `coffee/tea` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-S` (island, 2.5 ft), `I1-S` (island, 4.2 ft), `I1-N` (island, 6.7 ft), `I3-N` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-N-B01-S1` | `I2-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large coffee canisters and creamer bottles (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-N-B01-S1.jpg` |
| `I2-N-B01-S2` | `I2-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B01-S2.jpg` |
| `I2-N-B01-S3` | `I2-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B01-S3.jpg` |
| `I2-N-B01-S4` | `I2-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B01-S4.jpg` |
| `I2-N-B01-S5` | `I2-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B01-S5.jpg` |
| `I2-N-B01-S6` | `I2-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | tea boxes and instant coffee jars (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-N-B01-S6.jpg` |
| `I2-N-B01-ALL` | `I2-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) | plastic canisters, paperboard boxes, glass jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-N-B01-ALL.jpg` |

#### Bay `I2-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-N-B02` |
| Fixture | `I2-N` — island (**Confirmed**) |
| Area / aisle | I2 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.0, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `coffee/tea` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-S` (island, 2.5 ft), `I1-S` (island, 4.2 ft), `I1-N` (island, 6.7 ft), `I3-N` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-N-B02-S1` | `I2-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large coffee canisters and creamer bottles (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-N-B02-S1.jpg` |
| `I2-N-B02-S2` | `I2-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B02-S2.jpg` |
| `I2-N-B02-S3` | `I2-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B02-S3.jpg` |
| `I2-N-B02-S4` | `I2-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B02-S4.jpg` |
| `I2-N-B02-S5` | `I2-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B02-S5.jpg` |
| `I2-N-B02-S6` | `I2-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | tea boxes and instant coffee jars (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-N-B02-S6.jpg` |
| `I2-N-B02-ALL` | `I2-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) | plastic canisters, paperboard boxes, glass jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-N-B02-ALL.jpg` |

#### Bay `I2-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-N-B03` |
| Fixture | `I2-N` — island (**Confirmed**) |
| Area / aisle | I2 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.0, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `coffee/tea` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-S` (island, 2.5 ft), `I1-S` (island, 4.2 ft), `I1-N` (island, 6.7 ft), `I3-N` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-N-B03-S1` | `I2-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large coffee canisters and creamer bottles (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-N-B03-S1.jpg` |
| `I2-N-B03-S2` | `I2-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B03-S2.jpg` |
| `I2-N-B03-S3` | `I2-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B03-S3.jpg` |
| `I2-N-B03-S4` | `I2-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B03-S4.jpg` |
| `I2-N-B03-S5` | `I2-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | ground coffee canisters and pod boxes (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B03-S5.jpg` |
| `I2-N-B03-S6` | `I2-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | tea boxes and instant coffee jars (**Inferred**) | plastic canisters, paperboard boxes, glass jars | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-N-B03-S6.jpg` |
| `I2-N-B03-ALL` | `I2-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Coffee and tea: ground coffee canisters and bags, single-serve pods, instant coffee jars, tea bag boxes and creamer. (**Inferred**) | plastic canisters, paperboard boxes, glass jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-N-B03-ALL.jpg` |

#### Bay `I2-N-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-N-B04` |
| Fixture | `I2-N` — island (**Confirmed**) |
| Area / aisle | I2 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=64.0, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-S` (island, 2.5 ft), `I1-S` (island, 4.2 ft), `I1-N` (island, 6.7 ft), `I3-N` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-N-B04-S1` | `I2-N-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-N-B04-S1.jpg` |
| `I2-N-B04-S2` | `I2-N-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B04-S2.jpg` |
| `I2-N-B04-S3` | `I2-N-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B04-S3.jpg` |
| `I2-N-B04-S4` | `I2-N-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B04-S4.jpg` |
| `I2-N-B04-S5` | `I2-N-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-N-B04-S5.jpg` |
| `I2-N-B04-S6` | `I2-N-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | energy drink cans (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-N-B04-S6.jpg` |
| `I2-N-B04-ALL` | `I2-N-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) | cans, PET bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-N-B04-ALL.jpg` |

<a id="fixture-i2-s"></a>
### Fixture `I2-S` — island
Location: I2 / side S; faces south (−y, toward the front/registers); spans x 52.0–64.0 ft, y 16.5–16.5 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Bread-baked goods (8 ft); Sweet goods (4 ft); Spices (4 ft). **Confirmed**

#### Bay `I2-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-S-B01` |
| Fixture | `I2-S` — island (**Confirmed**) |
| Area / aisle | I2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=52.0, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bread` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-N` (island, 2.5 ft), `I3-N` (island, 4.6 ft), `I1-S` (island, 6.7 ft), `I3-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-S-B01-S1` | `I2-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | buns and multi-pack items (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-S-B01-S1.jpg` |
| `I2-S-B01-S2` | `I2-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B01-S2.jpg` |
| `I2-S-B01-S3` | `I2-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B01-S3.jpg` |
| `I2-S-B01-S4` | `I2-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B01-S4.jpg` |
| `I2-S-B01-S5` | `I2-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B01-S5.jpg` |
| `I2-S-B01-S6` | `I2-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | packaged snack cakes and muffins (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-S-B01-S6.jpg` |
| `I2-S-B01-ALL` | `I2-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) | soft poly bags with twist ties, clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-S-B01-ALL.jpg` |

#### Bay `I2-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-S-B02` |
| Fixture | `I2-S` — island (**Confirmed**) |
| Area / aisle | I2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.0, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bread` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-N` (island, 2.5 ft), `I3-N` (island, 4.6 ft), `I1-S` (island, 6.7 ft), `I3-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-S-B02-S1` | `I2-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | buns and multi-pack items (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-S-B02-S1.jpg` |
| `I2-S-B02-S2` | `I2-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B02-S2.jpg` |
| `I2-S-B02-S3` | `I2-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B02-S3.jpg` |
| `I2-S-B02-S4` | `I2-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B02-S4.jpg` |
| `I2-S-B02-S5` | `I2-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sliced loaves in printed plastic bags (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B02-S5.jpg` |
| `I2-S-B02-S6` | `I2-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | packaged snack cakes and muffins (**Inferred**) | soft poly bags with twist ties, clamshells | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-S-B02-S6.jpg` |
| `I2-S-B02-ALL` | `I2-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bread and baked goods: sliced loaves, hamburger/hot-dog buns, tortillas and snack cakes on sloped shelves. (**Inferred**) | soft poly bags with twist ties, clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-S-B02-ALL.jpg` |

#### Bay `I2-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-S-B03` |
| Fixture | `I2-S` — island (**Confirmed**) |
| Area / aisle | I2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.0, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sweet goods` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-N` (island, 2.5 ft), `I3-N` (island, 4.6 ft), `I1-S` (island, 6.7 ft), `I3-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Sweet goods: packaged snack cakes, donuts and pastries in boxes and clear-window packages. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-S-B03-S1` | `I2-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-pack boxes (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-S-B03-S1.jpg` |
| `I2-S-B03-S2` | `I2-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B03-S2.jpg` |
| `I2-S-B03-S3` | `I2-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B03-S3.jpg` |
| `I2-S-B03-S4` | `I2-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B03-S4.jpg` |
| `I2-S-B03-S5` | `I2-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed donuts and pastries (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B03-S5.jpg` |
| `I2-S-B03-S6` | `I2-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | individual snack cakes (**Inferred**) | printed paperboard boxes, clear clamshells | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-S-B03-S6.jpg` |
| `I2-S-B03-ALL` | `I2-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Sweet goods: packaged snack cakes, donuts and pastries in boxes and clear-window packages. (**Inferred**) | printed paperboard boxes, clear clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-S-B03-ALL.jpg` |

#### Bay `I2-S-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I2-S-B04` |
| Fixture | `I2-S` — island (**Confirmed**) |
| Area / aisle | I2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=64.0, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `spices` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I2-N` (island, 2.5 ft), `I3-N` (island, 4.6 ft), `I1-S` (island, 6.7 ft), `I3-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Spices and seasonings: small spice jars and bottles, seasoning packets on clips, salt and pepper. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I2-S-B04-S1` | `I2-S-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger salt canisters and value spices (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I2-S-B04-S1.jpg` |
| `I2-S-B04-S2` | `I2-S-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B04-S2.jpg` |
| `I2-S-B04-S3` | `I2-S-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B04-S3.jpg` |
| `I2-S-B04-S4` | `I2-S-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B04-S4.jpg` |
| `I2-S-B04-S5` | `I2-S-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gravy/seasoning packets and shakers (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I2-S-B04-S5.jpg` |
| `I2-S-B04-S6` | `I2-S-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small spice bottles in neat rows (**Inferred**) | small plastic/glass jars, paper packets | 18–28 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I2-S-B04-S6.jpg` |
| `I2-S-B04-ALL` | `I2-S-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Spices and seasonings: small spice jars and bottles, seasoning packets on clips, salt and pepper. (**Inferred**) | small plastic/glass jars, paper packets | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I2-S-B04-ALL.jpg` |

<a id="fixture-i3-n"></a>
### Fixture `I3-N` — island
Location: I3 / side N; faces north (+y, toward the back wall); spans x 55.8–63.8 ft, y 12.3–12.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Chips (4 ft); Value chips (4 ft); Frito Lay (D). **Confirmed**

#### Bay `I3-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-N-B01` |
| Fixture | `I3-N` — island (**Confirmed**) |
| Area / aisle | I3 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=55.8, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-S` (island, 2.5 ft), `I2-S` (island, 4.6 ft), `I2-N` (island, 6.9 ft), `I3-ECW` (endcap, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-N-B01-S1` | `I3-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-N-B01-S1.jpg` |
| `I3-N-B01-S2` | `I3-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B01-S2.jpg` |
| `I3-N-B01-S3` | `I3-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B01-S3.jpg` |
| `I3-N-B01-S4` | `I3-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B01-S4.jpg` |
| `I3-N-B01-S5` | `I3-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B01-S5.jpg` |
| `I3-N-B01-S6` | `I3-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-N-B01-S6.jpg` |
| `I3-N-B01-ALL` | `I3-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-N-B01-ALL.jpg` |

#### Bay `I3-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-N-B02` |
| Fixture | `I3-N` — island (**Confirmed**) |
| Area / aisle | I3 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=59.8, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-S` (island, 2.5 ft), `I2-S` (island, 4.6 ft), `I2-N` (island, 6.9 ft), `I3-ECW` (endcap, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-N-B02-S1` | `I3-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-N-B02-S1.jpg` |
| `I3-N-B02-S2` | `I3-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B02-S2.jpg` |
| `I3-N-B02-S3` | `I3-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B02-S3.jpg` |
| `I3-N-B02-S4` | `I3-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B02-S4.jpg` |
| `I3-N-B02-S5` | `I3-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B02-S5.jpg` |
| `I3-N-B02-S6` | `I3-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-N-B02-S6.jpg` |
| `I3-N-B02-ALL` | `I3-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-N-B02-ALL.jpg` |

#### Bay `I3-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-N-B03` |
| Fixture | `I3-N` — island (**Confirmed**) |
| Area / aisle | I3 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=63.8, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-S` (island, 2.5 ft), `I2-S` (island, 4.6 ft), `I2-N` (island, 6.9 ft), `I3-ECW` (endcap, 7.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-N-B03-S1` | `I3-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-N-B03-S1.jpg` |
| `I3-N-B03-S2` | `I3-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B03-S2.jpg` |
| `I3-N-B03-S3` | `I3-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B03-S3.jpg` |
| `I3-N-B03-S4` | `I3-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B03-S4.jpg` |
| `I3-N-B03-S5` | `I3-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-N-B03-S5.jpg` |
| `I3-N-B03-S6` | `I3-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-N-B03-S6.jpg` |
| `I3-N-B03-ALL` | `I3-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-N-B03-ALL.jpg` |

<a id="fixture-i3-s"></a>
### Fixture `I3-S` — island
Location: I3 / side S; faces south (−y, toward the front/registers); spans x 55.8–63.8 ft, y 9.8–9.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Frito Lay (A-C). **Confirmed**

#### Bay `I3-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-S-B01` |
| Fixture | `I3-S` — island (**Confirmed**) |
| Area / aisle | I3 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=55.8, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-N` (island, 2.5 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 6.7 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 6.9 ft), `I2-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-S-B01-S1` | `I3-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-S-B01-S1.jpg` |
| `I3-S-B01-S2` | `I3-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B01-S2.jpg` |
| `I3-S-B01-S3` | `I3-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B01-S3.jpg` |
| `I3-S-B01-S4` | `I3-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B01-S4.jpg` |
| `I3-S-B01-S5` | `I3-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B01-S5.jpg` |
| `I3-S-B01-S6` | `I3-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-S-B01-S6.jpg` |
| `I3-S-B01-ALL` | `I3-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-S-B01-ALL.jpg` |

#### Bay `I3-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-S-B02` |
| Fixture | `I3-S` — island (**Confirmed**) |
| Area / aisle | I3 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=59.8, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-N` (island, 2.5 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 6.7 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 6.9 ft), `I2-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-S-B02-S1` | `I3-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-S-B02-S1.jpg` |
| `I3-S-B02-S2` | `I3-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B02-S2.jpg` |
| `I3-S-B02-S3` | `I3-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B02-S3.jpg` |
| `I3-S-B02-S4` | `I3-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B02-S4.jpg` |
| `I3-S-B02-S5` | `I3-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B02-S5.jpg` |
| `I3-S-B02-S6` | `I3-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-S-B02-S6.jpg` |
| `I3-S-B02-ALL` | `I3-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-S-B02-ALL.jpg` |

#### Bay `I3-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I3-S-B03` |
| Fixture | `I3-S` — island (**Confirmed**) |
| Area / aisle | I3 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=63.8, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `chips` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I3-N` (island, 2.5 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 6.7 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 6.9 ft), `I2-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I3-S-B03-S1` | `I3-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | party size and variety multipacks (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I3-S-B03-S1.jpg` |
| `I3-S-B03-S2` | `I3-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B03-S2.jpg` |
| `I3-S-B03-S3` | `I3-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B03-S3.jpg` |
| `I3-S-B03-S4` | `I3-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B03-S4.jpg` |
| `I3-S-B03-S5` | `I3-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size chip bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I3-S-B03-S5.jpg` |
| `I3-S-B03-S6` | `I3-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single-serve and small bags (**Inferred**) | metallized pillow bags in bright colors | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I3-S-B03-S6.jpg` |
| `I3-S-B03-ALL` | `I3-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Potato and tortilla chips: brand-blocked pillow bags of potato chips, tortilla chips and corn chips, faced upright. (**Inferred**) | metallized pillow bags in bright colors | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I3-S-B03-ALL.jpg` |

<a id="fixture-i4-n"></a>
### Fixture `I4-N` — island
Location: I4 / side N; faces north (+y, toward the back wall); spans x 75.5–95.5 ft, y 25.7–25.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Crackers (8 ft); Baking-desserts (12 ft); Global (4 ft). **Confirmed**

#### Bay `I4-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B01` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crackers` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crackers: saltines, butter crackers, graham crackers and snack crackers in boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B01-S1` | `I4-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | family-size boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B01-S1.jpg` |
| `I4-N-B01-S2` | `I4-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B01-S2.jpg` |
| `I4-N-B01-S3` | `I4-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B01-S3.jpg` |
| `I4-N-B01-S4` | `I4-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B01-S4.jpg` |
| `I4-N-B01-S5` | `I4-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B01-S5.jpg` |
| `I4-N-B01-S6` | `I4-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small snack crackers (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B01-S6.jpg` |
| `I4-N-B01-ALL` | `I4-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crackers: saltines, butter crackers, graham crackers and snack crackers in boxes. (**Inferred**) | paperboard boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B01-ALL.jpg` |

#### Bay `I4-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B02` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crackers` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crackers: saltines, butter crackers, graham crackers and snack crackers in boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B02-S1` | `I4-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | family-size boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B02-S1.jpg` |
| `I4-N-B02-S2` | `I4-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B02-S2.jpg` |
| `I4-N-B02-S3` | `I4-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B02-S3.jpg` |
| `I4-N-B02-S4` | `I4-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B02-S4.jpg` |
| `I4-N-B02-S5` | `I4-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cracker boxes (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B02-S5.jpg` |
| `I4-N-B02-S6` | `I4-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small snack crackers (**Inferred**) | paperboard boxes | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B02-S6.jpg` |
| `I4-N-B02-ALL` | `I4-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crackers: saltines, butter crackers, graham crackers and snack crackers in boxes. (**Inferred**) | paperboard boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B02-ALL.jpg` |

#### Bay `I4-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B03` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `baking/desserts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B03-S1` | `I4-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | flour and sugar bags (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B03-S1.jpg` |
| `I4-N-B03-S2` | `I4-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B03-S2.jpg` |
| `I4-N-B03-S3` | `I4-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B03-S3.jpg` |
| `I4-N-B03-S4` | `I4-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B03-S4.jpg` |
| `I4-N-B03-S5` | `I4-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B03-S5.jpg` |
| `I4-N-B03-S6` | `I4-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gelatin and pudding boxes (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B03-S6.jpg` |
| `I4-N-B03-ALL` | `I4-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) | boxes, tubs, paper bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B03-ALL.jpg` |

#### Bay `I4-N-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B04` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `baking/desserts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B04-S1` | `I4-N-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | flour and sugar bags (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B04-S1.jpg` |
| `I4-N-B04-S2` | `I4-N-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B04-S2.jpg` |
| `I4-N-B04-S3` | `I4-N-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B04-S3.jpg` |
| `I4-N-B04-S4` | `I4-N-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B04-S4.jpg` |
| `I4-N-B04-S5` | `I4-N-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B04-S5.jpg` |
| `I4-N-B04-S6` | `I4-N-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gelatin and pudding boxes (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B04-S6.jpg` |
| `I4-N-B04-ALL` | `I4-N-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) | boxes, tubs, paper bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B04-ALL.jpg` |

#### Bay `I4-N-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B05` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `baking/desserts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B05-S1` | `I4-N-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | flour and sugar bags (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B05-S1.jpg` |
| `I4-N-B05-S2` | `I4-N-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B05-S2.jpg` |
| `I4-N-B05-S3` | `I4-N-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B05-S3.jpg` |
| `I4-N-B05-S4` | `I4-N-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B05-S4.jpg` |
| `I4-N-B05-S5` | `I4-N-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cake mixes and frosting (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B05-S5.jpg` |
| `I4-N-B05-S6` | `I4-N-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gelatin and pudding boxes (**Inferred**) | boxes, tubs, paper bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B05-S6.jpg` |
| `I4-N-B05-ALL` | `I4-N-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Baking and desserts: cake mixes, frosting tubs, sugar, flour, baking chocolate and gelatin. (**Inferred**) | boxes, tubs, paper bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B05-ALL.jpg` |

#### Bay `I4-N-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-N-B06` |
| Fixture | `I4-N` — island (**Confirmed**) |
| Area / aisle | I4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=25.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `global foods` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-S` (island, 2.5 ft), `G12-ECS` (endcap, 5.5 ft), `I5-N` (island, 6.7 ft), `G13-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Global foods: Hispanic and Asian foods: ramen, salsas, beans and seasoning. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-N-B06-S1` | `I4-N-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger bags (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-N-B06-S1.jpg` |
| `I4-N-B06-S2` | `I4-N-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | jars and bags (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B06-S2.jpg` |
| `I4-N-B06-S3` | `I4-N-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | jars and bags (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B06-S3.jpg` |
| `I4-N-B06-S4` | `I4-N-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | jars and bags (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B06-S4.jpg` |
| `I4-N-B06-S5` | `I4-N-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | jars and bags (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-N-B06-S5.jpg` |
| `I4-N-B06-S6` | `I4-N-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | seasoning packets (**Inferred**) | jars, bags, cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-N-B06-S6.jpg` |
| `I4-N-B06-ALL` | `I4-N-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Global foods: Hispanic and Asian foods: ramen, salsas, beans and seasoning. (**Inferred**) | jars, bags, cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-N-B06-ALL.jpg` |

<a id="fixture-i4-s"></a>
### Fixture `I4-S` — island
Location: I4 / side S; faces south (−y, toward the front/registers); spans x 75.5–95.5 ft, y 23.2–23.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Candy (8 ft); Pegged candy (8 ft); Fruit/Pudding (4 ft); $1 Grocery (4 ft). **Confirmed**

#### Bay `I4-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B01` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B01-S1` | `I4-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B01-S1.jpg` |
| `I4-S-B01-S2` | `I4-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B01-S2.jpg` |
| `I4-S-B01-S3` | `I4-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B01-S3.jpg` |
| `I4-S-B01-S4` | `I4-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B01-S4.jpg` |
| `I4-S-B01-S5` | `I4-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B01-S5.jpg` |
| `I4-S-B01-S6` | `I4-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B01-S6.jpg` |
| `I4-S-B01-ALL` | `I4-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B01-ALL.jpg` |

#### Bay `I4-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B02` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B02-S1` | `I4-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B02-S1.jpg` |
| `I4-S-B02-S2` | `I4-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B02-S2.jpg` |
| `I4-S-B02-S3` | `I4-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B02-S3.jpg` |
| `I4-S-B02-S4` | `I4-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B02-S4.jpg` |
| `I4-S-B02-S5` | `I4-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B02-S5.jpg` |
| `I4-S-B02-S6` | `I4-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B02-S6.jpg` |
| `I4-S-B02-ALL` | `I4-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B02-ALL.jpg` |

#### Bay `I4-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B03` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B03-S1` | `I4-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B03-S1.jpg` |
| `I4-S-B03-S2` | `I4-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B03-S2.jpg` |
| `I4-S-B03-S3` | `I4-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B03-S3.jpg` |
| `I4-S-B03-S4` | `I4-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B03-S4.jpg` |
| `I4-S-B03-S5` | `I4-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B03-S5.jpg` |
| `I4-S-B03-S6` | `I4-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B03-S6.jpg` |
| `I4-S-B03-ALL` | `I4-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B03-ALL.jpg` |

#### Bay `I4-S-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B04` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B04-S1` | `I4-S-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B04-S1.jpg` |
| `I4-S-B04-S2` | `I4-S-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B04-S2.jpg` |
| `I4-S-B04-S3` | `I4-S-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B04-S3.jpg` |
| `I4-S-B04-S4` | `I4-S-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B04-S4.jpg` |
| `I4-S-B04-S5` | `I4-S-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B04-S5.jpg` |
| `I4-S-B04-S6` | `I4-S-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B04-S6.jpg` |
| `I4-S-B04-ALL` | `I4-S-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B04-ALL.jpg` |

#### Bay `I4-S-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B05` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `fruit/pudding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Fruit cups and pudding: canned fruit, fruit cups in 4-packs and pudding packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B05-S1` | `I4-S-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | canned fruit (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B05-S1.jpg` |
| `I4-S-B05-S2` | `I4-S-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | fruit cups (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B05-S2.jpg` |
| `I4-S-B05-S3` | `I4-S-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | fruit cups (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B05-S3.jpg` |
| `I4-S-B05-S4` | `I4-S-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | fruit cups (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B05-S4.jpg` |
| `I4-S-B05-S5` | `I4-S-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | fruit cups (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B05-S5.jpg` |
| `I4-S-B05-S6` | `I4-S-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pudding 4-packs (**Inferred**) | plastic cups in cardboard sleeves, cans | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B05-S6.jpg` |
| `I4-S-B05-ALL` | `I4-S-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Fruit cups and pudding: canned fruit, fruit cups in 4-packs and pudding packs. (**Inferred**) | plastic cups in cardboard sleeves, cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B05-ALL.jpg` |

#### Bay `I4-S-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I4-S-B06` |
| Fixture | `I4-S` — island (**Confirmed**) |
| Area / aisle | I4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=23.2 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `grocery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 2.5 ft), `I5-N` (island, 4.2 ft), `I5-S` (island, 6.7 ft), `G12-ECS` (endcap, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | $1 Grocery: assorted low-price grocery items such as pasta sides, canned goods and snacks. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I4-S-B06-S1` | `I4-S-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bags (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I4-S-B06-S1.jpg` |
| `I4-S-B06-S2` | `I4-S-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cans (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B06-S2.jpg` |
| `I4-S-B06-S3` | `I4-S-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cans (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B06-S3.jpg` |
| `I4-S-B06-S4` | `I4-S-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cans (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B06-S4.jpg` |
| `I4-S-B06-S5` | `I4-S-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cans (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I4-S-B06-S5.jpg` |
| `I4-S-B06-S6` | `I4-S-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxes (**Proposed**) | mixed grocery packaging | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I4-S-B06-S6.jpg` |
| `I4-S-B06-ALL` | `I4-S-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | $1 Grocery: assorted low-price grocery items such as pasta sides, canned goods and snacks. (**Proposed**) | mixed grocery packaging | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I4-S-B06-ALL.jpg` |

<a id="fixture-i5-n"></a>
### Fixture `I5-N` — island
Location: I5 / side N; faces north (+y, toward the back wall); spans x 75.5–95.5 ft, y 19.0–19.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Bagged candy (12 ft); Cookies (12 ft). **Confirmed**

#### Bay `I5-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B01` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B01-S1` | `I5-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B01-S1.jpg` |
| `I5-N-B01-S2` | `I5-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B01-S2.jpg` |
| `I5-N-B01-S3` | `I5-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B01-S3.jpg` |
| `I5-N-B01-S4` | `I5-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B01-S4.jpg` |
| `I5-N-B01-S5` | `I5-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B01-S5.jpg` |
| `I5-N-B01-S6` | `I5-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B01-S6.jpg` |
| `I5-N-B01-ALL` | `I5-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B01-ALL.jpg` |

#### Bay `I5-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B02` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B02-S1` | `I5-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B02-S1.jpg` |
| `I5-N-B02-S2` | `I5-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B02-S2.jpg` |
| `I5-N-B02-S3` | `I5-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B02-S3.jpg` |
| `I5-N-B02-S4` | `I5-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B02-S4.jpg` |
| `I5-N-B02-S5` | `I5-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B02-S5.jpg` |
| `I5-N-B02-S6` | `I5-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B02-S6.jpg` |
| `I5-N-B02-ALL` | `I5-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B02-ALL.jpg` |

#### Bay `I5-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B03` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B03-S1` | `I5-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B03-S1.jpg` |
| `I5-N-B03-S2` | `I5-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B03-S2.jpg` |
| `I5-N-B03-S3` | `I5-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B03-S3.jpg` |
| `I5-N-B03-S4` | `I5-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B03-S4.jpg` |
| `I5-N-B03-S5` | `I5-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B03-S5.jpg` |
| `I5-N-B03-S6` | `I5-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B03-S6.jpg` |
| `I5-N-B03-ALL` | `I5-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B03-ALL.jpg` |

#### Bay `I5-N-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B04` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cookies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B04-S1` | `I5-N-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B04-S1.jpg` |
| `I5-N-B04-S2` | `I5-N-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B04-S2.jpg` |
| `I5-N-B04-S3` | `I5-N-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B04-S3.jpg` |
| `I5-N-B04-S4` | `I5-N-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B04-S4.jpg` |
| `I5-N-B04-S5` | `I5-N-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B04-S5.jpg` |
| `I5-N-B04-S6` | `I5-N-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small packs (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B04-S6.jpg` |
| `I5-N-B04-ALL` | `I5-N-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) | plastic trays in sleeves, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B04-ALL.jpg` |

#### Bay `I5-N-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B05` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cookies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B05-S1` | `I5-N-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B05-S1.jpg` |
| `I5-N-B05-S2` | `I5-N-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B05-S2.jpg` |
| `I5-N-B05-S3` | `I5-N-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B05-S3.jpg` |
| `I5-N-B05-S4` | `I5-N-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B05-S4.jpg` |
| `I5-N-B05-S5` | `I5-N-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B05-S5.jpg` |
| `I5-N-B05-S6` | `I5-N-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small packs (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B05-S6.jpg` |
| `I5-N-B05-ALL` | `I5-N-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) | plastic trays in sleeves, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B05-ALL.jpg` |

#### Bay `I5-N-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-N-B06` |
| Fixture | `I5-N` — island (**Confirmed**) |
| Area / aisle | I5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=19.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cookies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-S` (island, 2.5 ft), `I4-S` (island, 4.2 ft), `I6-N` (island, 6.7 ft), `I4-N` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-N-B06-S1` | `I5-N-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-N-B06-S1.jpg` |
| `I5-N-B06-S2` | `I5-N-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B06-S2.jpg` |
| `I5-N-B06-S3` | `I5-N-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B06-S3.jpg` |
| `I5-N-B06-S4` | `I5-N-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B06-S4.jpg` |
| `I5-N-B06-S5` | `I5-N-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | family-size cookie packages (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-N-B06-S5.jpg` |
| `I5-N-B06-S6` | `I5-N-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small packs (**Inferred**) | plastic trays in sleeves, bags | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-N-B06-S6.jpg` |
| `I5-N-B06-ALL` | `I5-N-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cookies: sandwich cookies, chocolate chip and value cookies in trays and bags. (**Inferred**) | plastic trays in sleeves, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-N-B06-ALL.jpg` |

<a id="fixture-i5-s"></a>
### Fixture `I5-S` — island
Location: I5 / side S; faces south (−y, toward the front/registers); spans x 75.5–95.5 ft, y 16.5–16.5 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Prepared food/Canned meat (16 ft); Quick meals/Rice (4 ft); Pasta (4 ft). **Confirmed**

#### Bay `I5-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B01` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `canned meat` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B01-S1` | `I5-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B01-S1.jpg` |
| `I5-S-B01-S2` | `I5-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B01-S2.jpg` |
| `I5-S-B01-S3` | `I5-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B01-S3.jpg` |
| `I5-S-B01-S4` | `I5-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B01-S4.jpg` |
| `I5-S-B01-S5` | `I5-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B01-S5.jpg` |
| `I5-S-B01-S6` | `I5-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small tuna cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B01-S6.jpg` |
| `I5-S-B01-ALL` | `I5-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) | cylindrical cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B01-ALL.jpg` |

#### Bay `I5-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B02` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `canned meat` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B02-S1` | `I5-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B02-S1.jpg` |
| `I5-S-B02-S2` | `I5-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B02-S2.jpg` |
| `I5-S-B02-S3` | `I5-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B02-S3.jpg` |
| `I5-S-B02-S4` | `I5-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B02-S4.jpg` |
| `I5-S-B02-S5` | `I5-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B02-S5.jpg` |
| `I5-S-B02-S6` | `I5-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small tuna cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B02-S6.jpg` |
| `I5-S-B02-ALL` | `I5-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) | cylindrical cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B02-ALL.jpg` |

#### Bay `I5-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B03` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `canned meat` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B03-S1` | `I5-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B03-S1.jpg` |
| `I5-S-B03-S2` | `I5-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B03-S2.jpg` |
| `I5-S-B03-S3` | `I5-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B03-S3.jpg` |
| `I5-S-B03-S4` | `I5-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B03-S4.jpg` |
| `I5-S-B03-S5` | `I5-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B03-S5.jpg` |
| `I5-S-B03-S6` | `I5-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small tuna cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B03-S6.jpg` |
| `I5-S-B03-ALL` | `I5-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) | cylindrical cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B03-ALL.jpg` |

#### Bay `I5-S-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B04` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `canned meat` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B04-S1` | `I5-S-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B04-S1.jpg` |
| `I5-S-B04-S2` | `I5-S-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B04-S2.jpg` |
| `I5-S-B04-S3` | `I5-S-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B04-S3.jpg` |
| `I5-S-B04-S4` | `I5-S-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B04-S4.jpg` |
| `I5-S-B04-S5` | `I5-S-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned pasta and chili (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B04-S5.jpg` |
| `I5-S-B04-S6` | `I5-S-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small tuna cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B04-S6.jpg` |
| `I5-S-B04-ALL` | `I5-S-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Prepared food and canned meat: canned tuna, chicken, chili, ravioli and spam. (**Inferred**) | cylindrical cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B04-ALL.jpg` |

#### Bay `I5-S-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B05` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `quick meals` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Quick meals and rice: rice bags, mac and cheese boxes, instant meals. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B05-S1` | `I5-S-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large rice bags (**Inferred**) | boxes, bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B05-S1.jpg` |
| `I5-S-B05-S2` | `I5-S-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | rice sides (**Inferred**) | boxes, bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B05-S2.jpg` |
| `I5-S-B05-S3` | `I5-S-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | rice sides (**Inferred**) | boxes, bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B05-S3.jpg` |
| `I5-S-B05-S4` | `I5-S-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | rice sides (**Inferred**) | boxes, bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B05-S4.jpg` |
| `I5-S-B05-S5` | `I5-S-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | rice sides (**Inferred**) | boxes, bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B05-S5.jpg` |
| `I5-S-B05-S6` | `I5-S-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | mac and cheese boxes (**Inferred**) | boxes, bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B05-S6.jpg` |
| `I5-S-B05-ALL` | `I5-S-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Quick meals and rice: rice bags, mac and cheese boxes, instant meals. (**Inferred**) | boxes, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B05-ALL.jpg` |

#### Bay `I5-S-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I5-S-B06` |
| Fixture | `I5-S` — island (**Confirmed**) |
| Area / aisle | I5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=16.5 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `pasta` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I5-N` (island, 2.5 ft), `I6-N` (island, 4.2 ft), `I6-S` (island, 6.7 ft), `I4-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Pasta and sauces: boxed pasta, spaghetti and jars of sauce. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I5-S-B06-S1` | `I5-S-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large pasta bags (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I5-S-B06-S1.jpg` |
| `I5-S-B06-S2` | `I5-S-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sauce jars (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B06-S2.jpg` |
| `I5-S-B06-S3` | `I5-S-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sauce jars (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B06-S3.jpg` |
| `I5-S-B06-S4` | `I5-S-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sauce jars (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B06-S4.jpg` |
| `I5-S-B06-S5` | `I5-S-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sauce jars (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I5-S-B06-S5.jpg` |
| `I5-S-B06-S6` | `I5-S-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed pasta (**Inferred**) | boxes, glass jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I5-S-B06-S6.jpg` |
| `I5-S-B06-ALL` | `I5-S-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Pasta and sauces: boxed pasta, spaghetti and jars of sauce. (**Inferred**) | boxes, glass jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I5-S-B06-ALL.jpg` |

<a id="fixture-i6-n"></a>
### Fixture `I6-N` — island
Location: I6 / side N; faces north (+y, toward the back wall); spans x 75.5–95.5 ft, y 12.3–12.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Condiments (12 ft); Vegetables (4 ft); Dry soup/Soup (8 ft). **Confirmed**

#### Bay `I6-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B01` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `condiments` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B01-S1` | `I6-N-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large jars (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B01-S1.jpg` |
| `I6-N-B01-S2` | `I6-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B01-S2.jpg` |
| `I6-N-B01-S3` | `I6-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B01-S3.jpg` |
| `I6-N-B01-S4` | `I6-N-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B01-S4.jpg` |
| `I6-N-B01-S5` | `I6-N-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B01-S5.jpg` |
| `I6-N-B01-S6` | `I6-N-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B01-S6.jpg` |
| `I6-N-B01-ALL` | `I6-N-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) | squeeze bottles, jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B01-ALL.jpg` |

#### Bay `I6-N-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B02` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `condiments` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B02-S1` | `I6-N-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large jars (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B02-S1.jpg` |
| `I6-N-B02-S2` | `I6-N-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B02-S2.jpg` |
| `I6-N-B02-S3` | `I6-N-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B02-S3.jpg` |
| `I6-N-B02-S4` | `I6-N-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B02-S4.jpg` |
| `I6-N-B02-S5` | `I6-N-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B02-S5.jpg` |
| `I6-N-B02-S6` | `I6-N-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B02-S6.jpg` |
| `I6-N-B02-ALL` | `I6-N-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) | squeeze bottles, jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B02-ALL.jpg` |

#### Bay `I6-N-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B03` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `condiments` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B03-S1` | `I6-N-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large jars (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B03-S1.jpg` |
| `I6-N-B03-S2` | `I6-N-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B03-S2.jpg` |
| `I6-N-B03-S3` | `I6-N-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B03-S3.jpg` |
| `I6-N-B03-S4` | `I6-N-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B03-S4.jpg` |
| `I6-N-B03-S5` | `I6-N-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | squeeze bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B03-S5.jpg` |
| `I6-N-B03-S6` | `I6-N-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bottles (**Inferred**) | squeeze bottles, jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B03-S6.jpg` |
| `I6-N-B03-ALL` | `I6-N-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Condiments: ketchup, mustard, mayo, BBQ sauce and pickles. (**Inferred**) | squeeze bottles, jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B03-ALL.jpg` |

#### Bay `I6-N-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B04` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `canned vegetables` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Canned vegetables: green beans, corn, peas and carrots in short cylindrical cans in dense rows. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B04-S1` | `I6-N-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B04-S1.jpg` |
| `I6-N-B04-S2` | `I6-N-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: packaged custom image (/assets/bay-imagery/imported/I6-N-B04-S2-d260dd4aee28-cover.webp); file `I6-N-B04-S2.jpg` |
| `I6-N-B04-S3` | `I6-N-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B04-S3.jpg` |
| `I6-N-B04-S4` | `I6-N-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B04-S4.jpg` |
| `I6-N-B04-S5` | `I6-N-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B04-S5.jpg` |
| `I6-N-B04-S6` | `I6-N-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small cans (**Inferred**) | cylindrical cans | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B04-S6.jpg` |
| `I6-N-B04-ALL` | `I6-N-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Canned vegetables: green beans, corn, peas and carrots in short cylindrical cans in dense rows. (**Inferred**) | cylindrical cans | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B04-ALL.jpg` |

#### Bay `I6-N-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B05` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soup` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soup: condensed soup cans, ramen and dry soup packets. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B05-S1` | `I6-N-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B05-S1.jpg` |
| `I6-N-B05-S2` | `I6-N-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B05-S2.jpg` |
| `I6-N-B05-S3` | `I6-N-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B05-S3.jpg` |
| `I6-N-B05-S4` | `I6-N-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B05-S4.jpg` |
| `I6-N-B05-S5` | `I6-N-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B05-S5.jpg` |
| `I6-N-B05-S6` | `I6-N-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | ramen packs (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B05-S6.jpg` |
| `I6-N-B05-ALL` | `I6-N-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soup: condensed soup cans, ramen and dry soup packets. (**Inferred**) | cylindrical cans, cello packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B05-ALL.jpg` |

#### Bay `I6-N-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-N-B06` |
| Fixture | `I6-N` — island (**Confirmed**) |
| Area / aisle | I6 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=12.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soup` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-S` (island, 2.5 ft), `I5-S` (island, 4.2 ft), `I5-N` (island, 6.7 ft), `Cooler-F-D08` (cooler door, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soup: condensed soup cans, ramen and dry soup packets. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-N-B06-S1` | `I6-N-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-N-B06-S1.jpg` |
| `I6-N-B06-S2` | `I6-N-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B06-S2.jpg` |
| `I6-N-B06-S3` | `I6-N-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B06-S3.jpg` |
| `I6-N-B06-S4` | `I6-N-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B06-S4.jpg` |
| `I6-N-B06-S5` | `I6-N-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | soup cans (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-N-B06-S5.jpg` |
| `I6-N-B06-S6` | `I6-N-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | ramen packs (**Inferred**) | cylindrical cans, cello packs | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-N-B06-S6.jpg` |
| `I6-N-B06-ALL` | `I6-N-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soup: condensed soup cans, ramen and dry soup packets. (**Inferred**) | cylindrical cans, cello packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-N-B06-ALL.jpg` |

<a id="fixture-i6-s"></a>
### Fixture `I6-S` — island
Location: I6 / side S; faces south (−y, toward the front/registers); spans x 75.5–95.5 ft, y 9.8–9.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Cereal (16 ft); Hot breakfast/Cereal bars (8 ft). **Confirmed**

#### Bay `I6-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B01` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cereal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B01-S1` | `I6-S-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bags and family boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B01-S1.jpg` |
| `I6-S-B01-S2` | `I6-S-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B01-S2.jpg` |
| `I6-S-B01-S3` | `I6-S-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B01-S3.jpg` |
| `I6-S-B01-S4` | `I6-S-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B01-S4.jpg` |
| `I6-S-B01-S5` | `I6-S-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B01-S5.jpg` |
| `I6-S-B01-S6` | `I6-S-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B01-S6.jpg` |
| `I6-S-B01-ALL` | `I6-S-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) | tall paperboard boxes, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B01-ALL.jpg` |

#### Bay `I6-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B02` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=79.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cereal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B02-S1` | `I6-S-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bags and family boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B02-S1.jpg` |
| `I6-S-B02-S2` | `I6-S-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B02-S2.jpg` |
| `I6-S-B02-S3` | `I6-S-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B02-S3.jpg` |
| `I6-S-B02-S4` | `I6-S-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B02-S4.jpg` |
| `I6-S-B02-S5` | `I6-S-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B02-S5.jpg` |
| `I6-S-B02-S6` | `I6-S-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B02-S6.jpg` |
| `I6-S-B02-ALL` | `I6-S-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) | tall paperboard boxes, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B02-ALL.jpg` |

#### Bay `I6-S-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B03` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cereal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B03-S1` | `I6-S-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bags and family boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B03-S1.jpg` |
| `I6-S-B03-S2` | `I6-S-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B03-S2.jpg` |
| `I6-S-B03-S3` | `I6-S-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B03-S3.jpg` |
| `I6-S-B03-S4` | `I6-S-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B03-S4.jpg` |
| `I6-S-B03-S5` | `I6-S-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B03-S5.jpg` |
| `I6-S-B03-S6` | `I6-S-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B03-S6.jpg` |
| `I6-S-B03-ALL` | `I6-S-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) | tall paperboard boxes, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B03-ALL.jpg` |

#### Bay `I6-S-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B04` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=87.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cereal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B04-S1` | `I6-S-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bags and family boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B04-S1.jpg` |
| `I6-S-B04-S2` | `I6-S-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B04-S2.jpg` |
| `I6-S-B04-S3` | `I6-S-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B04-S3.jpg` |
| `I6-S-B04-S4` | `I6-S-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B04-S4.jpg` |
| `I6-S-B04-S5` | `I6-S-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | regular boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B04-S5.jpg` |
| `I6-S-B04-S6` | `I6-S-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxes (**Inferred**) | tall paperboard boxes, bags | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B04-S6.jpg` |
| `I6-S-B04-ALL` | `I6-S-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cereal: cereal boxes (family size and regular), bagged value cereal. (**Inferred**) | tall paperboard boxes, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B04-ALL.jpg` |

#### Bay `I6-S-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B05` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hot breakfast` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B05-S1` | `I6-S-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | pancake mix and syrup bottles (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B05-S1.jpg` |
| `I6-S-B05-S2` | `I6-S-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B05-S2.jpg` |
| `I6-S-B05-S3` | `I6-S-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B05-S3.jpg` |
| `I6-S-B05-S4` | `I6-S-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B05-S4.jpg` |
| `I6-S-B05-S5` | `I6-S-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B05-S5.jpg` |
| `I6-S-B05-S6` | `I6-S-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cereal bar and pastry boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B05-S6.jpg` |
| `I6-S-B05-ALL` | `I6-S-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B05-ALL.jpg` |

#### Bay `I6-S-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `I6-S-B06` |
| Fixture | `I6-S` — island (**Confirmed**) |
| Area / aisle | I6 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=9.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hot breakfast` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I6-N` (island, 2.5 ft), `Cooler-F-D08` (cooler door, 6.4 ft), `Cooler-F-D09` (cooler door, 6.4 ft), `I5-S` (island, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `I6-S-B06-S1` | `I6-S-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | pancake mix and syrup bottles (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `I6-S-B06-S1.jpg` |
| `I6-S-B06-S2` | `I6-S-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B06-S2.jpg` |
| `I6-S-B06-S3` | `I6-S-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B06-S3.jpg` |
| `I6-S-B06-S4` | `I6-S-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B06-S4.jpg` |
| `I6-S-B06-S5` | `I6-S-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | oatmeal canisters and instant packet boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `I6-S-B06-S5.jpg` |
| `I6-S-B06-S6` | `I6-S-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cereal bar and pastry boxes (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `I6-S-B06-S6.jpg` |
| `I6-S-B06-ALL` | `I6-S-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hot breakfast and cereal bars: oatmeal canisters and instant packets, grits, pancake mix and syrup, breakfast bar boxes. (**Inferred**) | cylindrical cardboard canisters, cartons, plastic bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `I6-S-B06-ALL.jpg` |

