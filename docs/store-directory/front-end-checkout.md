# Front End, Checkout, Front Wall & Specialty Displays

[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)

**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.

## Fixtures in this file

- [`FRONT-SUNG`](#fixture-front-sung) — wall shelving, 1 bay(s), 7 targets
- [`FRONT-DEO`](#fixture-front-deo) — wall shelving, 2 bay(s), 14 targets
- [`FRONT-ELEC`](#fixture-front-elec) — wall shelving, 1 bay(s), 7 targets
- [`FRONT-SUPP`](#fixture-front-supp) — wall shelving, 1 bay(s), 7 targets
- [`FRONT-TOB`](#fixture-front-tob) — wall shelving, 1 bay(s), 7 targets
- [`CHECKOUT-IMP1-N`](#fixture-checkout-imp1-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-IMP1-S`](#fixture-checkout-imp1-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-IMP3-N`](#fixture-checkout-imp3-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-IMP3-S`](#fixture-checkout-imp3-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-COKE-N`](#fixture-checkout-coke-n) — checkout cooler, 1 bay(s), 6 targets
- [`CHECKOUT-REDBULL-N`](#fixture-checkout-redbull-n) — checkout cooler, 1 bay(s), 4 targets
- [`CHECKOUT-HYD-N`](#fixture-checkout-hyd-n) — checkout cooler, 1 bay(s), 6 targets
- [`CHECKOUT-NESTLE-N`](#fixture-checkout-nestle-n) — checkout cooler, 1 bay(s), 4 targets
- [`CHECKOUT-SH1-E`](#fixture-checkout-sh1-e) — checkout cooler, 1 bay(s), 4 targets
- [`CHECKOUT-SH2-E`](#fixture-checkout-sh2-e) — checkout cooler, 1 bay(s), 4 targets
- [`DISPLAY-UMB-S`](#fixture-display-umb-s) — specialty display, 1 bay(s), 2 targets
- [`CHECKOUT-RACK-W`](#fixture-checkout-rack-w) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-RACK-E`](#fixture-checkout-rack-e) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-FRITO-N`](#fixture-checkout-frito-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-LOBBY-N`](#fixture-checkout-lobby-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-SWEET-N`](#fixture-checkout-sweet-n) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-TASTY-N`](#fixture-checkout-tasty-n) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-HOSTESS-N`](#fixture-checkout-hostess-n) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-HERSHEY-N`](#fixture-checkout-hershey-n) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-HERSHEY-S`](#fixture-checkout-hershey-s) — checkout rack, 1 bay(s), 6 targets
- [`DISPLAY-ICE-S`](#fixture-display-ice-s) — ice merchandiser, 2 bay(s), 4 targets
- [`DISPLAY-POOL-S`](#fixture-display-pool-s) — specialty display, 2 bay(s), 4 targets
- [`DISPLAY-GRILL-S`](#fixture-display-grill-s) — pallet display, 1 bay(s), 2 targets
- [`DISPLAY-CHARC-S`](#fixture-display-charc-s) — pallet display, 1 bay(s), 2 targets
- [`DISPLAY-FSODA-S`](#fixture-display-fsoda-s) — pallet display, 1 bay(s), 2 targets
- [`CHECKOUT-DVD1-E`](#fixture-checkout-dvd1-e) — checkout rack, 1 bay(s), 6 targets
- [`CHECKOUT-DVD2-E`](#fixture-checkout-dvd2-e) — checkout rack, 1 bay(s), 6 targets
- [`DISPLAY-HBACART-S`](#fixture-display-hbacart-s) — HBA cart, 1 bay(s), 4 targets
- [`DISPLAY-CLEAR-S`](#fixture-display-clear-s) — clearance cart, 1 bay(s), 4 targets
- [`DISPLAY-TIER1-T1`](#fixture-display-tier1-t1) — tier table, 1 bay(s), 2 targets
- [`DISPLAY-TIER1-T2`](#fixture-display-tier1-t2) — tier table, 1 bay(s), 2 targets
- [`DISPLAY-TIER1-T3`](#fixture-display-tier1-t3) — tier table, 1 bay(s), 2 targets
- [`DISPLAY-TIER2-T1`](#fixture-display-tier2-t1) — tier table, 1 bay(s), 2 targets
- [`DISPLAY-TIER2-T2`](#fixture-display-tier2-t2) — tier table, 1 bay(s), 2 targets
- [`DISPLAY-TIER2-T3`](#fixture-display-tier2-t3) — tier table, 1 bay(s), 2 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-1-N`](#fixture-checkout-queue-snack-gondola-1-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-1-S`](#fixture-checkout-queue-snack-gondola-1-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-2-N`](#fixture-checkout-queue-snack-gondola-2-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-2-S`](#fixture-checkout-queue-snack-gondola-2-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-3-N`](#fixture-checkout-queue-snack-gondola-3-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-3-S`](#fixture-checkout-queue-snack-gondola-3-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-4-N`](#fixture-checkout-queue-snack-gondola-4-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-4-S`](#fixture-checkout-queue-snack-gondola-4-s) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-5-N`](#fixture-checkout-queue-snack-gondola-5-n) — checkout rack, 1 bay(s), 5 targets
- [`CHECKOUT-QUEUE-SNACK-GONDOLA-5-S`](#fixture-checkout-queue-snack-gondola-5-s) — checkout rack, 1 bay(s), 5 targets

<a id="fixture-front-sung"></a>
### Fixture `FRONT-SUNG` — wall shelving
Location: Partition face; faces east (+x, toward the right/cooler wall); spans x 1.7–1.7 ft, y 3.6–3.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `FRONT-SUNG-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-SUNG-B01` |
| Fixture | `FRONT-SUNG` — wall shelving (**Confirmed**) |
| Area / aisle | Partition face (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.73 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=1.7, y=3.6 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sunglasses` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-DVD1-E` (checkout rack, 3.3 ft), `FRONT-DEO` (wall shelving, 5.4 ft), `DISPLAY-UMB-S` (specialty display, 10.7 ft), `CHECKOUT-DVD2-E` (checkout rack, 11.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Sunglasses: assorted sunglasses on a spinner-style section. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-SUNG-B01-S1` | `FRONT-SUNG-B01` | bottom (S1, 0.52–1.46 ft) | 3.73×0.94 · 1024×258 · 3.968 | kids sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-SUNG-B01-S1.jpg` |
| `FRONT-SUNG-B01-S2` | `FRONT-SUNG-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.73×0.89 · 1024×244 · 4.191 | adult sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUNG-B01-S2.jpg` |
| `FRONT-SUNG-B01-S3` | `FRONT-SUNG-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.73×0.89 · 1024×244 · 4.191 | adult sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUNG-B01-S3.jpg` |
| `FRONT-SUNG-B01-S4` | `FRONT-SUNG-B01` | eye level (S4, 3.72–4.61 ft) | 3.73×0.89 · 1024×244 · 4.191 | adult sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUNG-B01-S4.jpg` |
| `FRONT-SUNG-B01-S5` | `FRONT-SUNG-B01` | eye level (S5, 4.77–5.66 ft) | 3.73×0.89 · 1024×244 · 4.191 | adult sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUNG-B01-S5.jpg` |
| `FRONT-SUNG-B01-S6` | `FRONT-SUNG-B01` | top (S6, 5.82–6.29 ft) | 3.73×0.47 · 1024×129 · 7.936 | small sunglasses (**Inferred**) | hang tags | 14–22 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-SUNG-B01-S6.jpg` |
| `FRONT-SUNG-B01-ALL` | `FRONT-SUNG-B01` | whole bay (0.52–6.29 ft) | 3.73×5.77 · 662×1024 · 0.646 | Sunglasses: assorted sunglasses on a spinner-style section. (**Inferred**) | hang tags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-SUNG-B01-ALL.jpg` |

<a id="fixture-front-deo"></a>
### Fixture `FRONT-DEO` — wall shelving
Location: Front wall; faces north (+y, toward the back wall); spans x 4.7–8.7 ft, y 1.7–1.7 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `FRONT-DEO-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-DEO-B01` |
| Fixture | `FRONT-DEO` — wall shelving (**Confirmed**) |
| Area / aisle | Front wall (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=8.7, y=1.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `deodorant` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUNG` (wall shelving, 5.4 ft), `DISPLAY-UMB-S` (specialty display, 5.4 ft), `CHECKOUT-DVD1-E` (checkout rack, 7.2 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Deodorant: antiperspirant sticks and sprays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-DEO-B01-S1` | `FRONT-DEO-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-packs (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-DEO-B01-S1.jpg` |
| `FRONT-DEO-B01-S2` | `FRONT-DEO-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B01-S2.jpg` |
| `FRONT-DEO-B01-S3` | `FRONT-DEO-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B01-S3.jpg` |
| `FRONT-DEO-B01-S4` | `FRONT-DEO-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B01-S4.jpg` |
| `FRONT-DEO-B01-S5` | `FRONT-DEO-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B01-S5.jpg` |
| `FRONT-DEO-B01-S6` | `FRONT-DEO-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | travel sizes (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-DEO-B01-S6.jpg` |
| `FRONT-DEO-B01-ALL` | `FRONT-DEO-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Deodorant: antiperspirant sticks and sprays. (**Inferred**) | plastic sticks, aerosols | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-DEO-B01-ALL.jpg` |

#### Bay `FRONT-DEO-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-DEO-B02` |
| Fixture | `FRONT-DEO` — wall shelving (**Confirmed**) |
| Area / aisle | Front wall (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=4.7, y=1.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `deodorant` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUNG` (wall shelving, 5.4 ft), `DISPLAY-UMB-S` (specialty display, 5.4 ft), `CHECKOUT-DVD1-E` (checkout rack, 7.2 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Deodorant: antiperspirant sticks and sprays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-DEO-B02-S1` | `FRONT-DEO-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-packs (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-DEO-B02-S1.jpg` |
| `FRONT-DEO-B02-S2` | `FRONT-DEO-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B02-S2.jpg` |
| `FRONT-DEO-B02-S3` | `FRONT-DEO-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B02-S3.jpg` |
| `FRONT-DEO-B02-S4` | `FRONT-DEO-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B02-S4.jpg` |
| `FRONT-DEO-B02-S5` | `FRONT-DEO-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sticks (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-DEO-B02-S5.jpg` |
| `FRONT-DEO-B02-S6` | `FRONT-DEO-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | travel sizes (**Inferred**) | plastic sticks, aerosols | 18–28 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-DEO-B02-S6.jpg` |
| `FRONT-DEO-B02-ALL` | `FRONT-DEO-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Deodorant: antiperspirant sticks and sprays. (**Inferred**) | plastic sticks, aerosols | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-DEO-B02-ALL.jpg` |

<a id="fixture-front-elec"></a>
### Fixture `FRONT-ELEC` — wall shelving
Location: Front wall; faces north (+y, toward the back wall); spans x 19.6–19.6 ft, y 1.7–1.7 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `FRONT-ELEC-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-ELEC-B01` |
| Fixture | `FRONT-ELEC` — wall shelving (**Confirmed**) |
| Area / aisle | Front wall (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=19.6, y=1.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `electronics` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUPP` (wall shelving, 4.0 ft), `CHECKOUT-IMP3-S` (checkout rack, 5.9 ft), `CHECKOUT-IMP3-N` (checkout rack, 7.4 ft), `DISPLAY-POOL-S` (specialty display, 7.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-ELEC-B01-S1` | `FRONT-ELEC-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed speakers and accessories (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-ELEC-B01-S1.jpg` |
| `FRONT-ELEC-B01-S2` | `FRONT-ELEC-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-ELEC-B01-S2.jpg` |
| `FRONT-ELEC-B01-S3` | `FRONT-ELEC-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-ELEC-B01-S3.jpg` |
| `FRONT-ELEC-B01-S4` | `FRONT-ELEC-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-ELEC-B01-S4.jpg` |
| `FRONT-ELEC-B01-S5` | `FRONT-ELEC-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-ELEC-B01-S5.jpg` |
| `FRONT-ELEC-B01-S6` | `FRONT-ELEC-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | premium boxed headphones (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-ELEC-B01-S6.jpg` |
| `FRONT-ELEC-B01-ALL` | `FRONT-ELEC-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) | clamshells, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-ELEC-B01-ALL.jpg` |

<a id="fixture-front-supp"></a>
### Fixture `FRONT-SUPP` — wall shelving
Location: Front wall; faces north (+y, toward the back wall); spans x 23.6–23.6 ft, y 1.7–1.7 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `FRONT-SUPP-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-SUPP-B01` |
| Fixture | `FRONT-SUPP` — wall shelving (**Confirmed**) |
| Area / aisle | Front wall (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=23.6, y=1.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `store supplies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-ELEC` (wall shelving, 4.0 ft), `FRONT-TOB` (wall shelving, 4.0 ft), `DISPLAY-POOL-S` (specialty display, 6.2 ft), `CHECKOUT-IMP1-S` (checkout rack, 6.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Store supplies: register-area supplies such as bags and receipt paper (not customer merchandise). Treat as low-priority imagery. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-SUPP-B01-S1` | `FRONT-SUPP-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | cases (**Inferred**) | cardboard cases | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-SUPP-B01-S1.jpg` |
| `FRONT-SUPP-B01-S2` | `FRONT-SUPP-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed supplies (**Inferred**) | cardboard cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUPP-B01-S2.jpg` |
| `FRONT-SUPP-B01-S3` | `FRONT-SUPP-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed supplies (**Inferred**) | cardboard cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUPP-B01-S3.jpg` |
| `FRONT-SUPP-B01-S4` | `FRONT-SUPP-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed supplies (**Inferred**) | cardboard cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUPP-B01-S4.jpg` |
| `FRONT-SUPP-B01-S5` | `FRONT-SUPP-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed supplies (**Inferred**) | cardboard cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-SUPP-B01-S5.jpg` |
| `FRONT-SUPP-B01-S6` | `FRONT-SUPP-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxes of supplies (**Inferred**) | cardboard cases | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-SUPP-B01-S6.jpg` |
| `FRONT-SUPP-B01-ALL` | `FRONT-SUPP-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Store supplies: register-area supplies such as bags and receipt paper (not customer merchandise). Treat as low-priority imagery. (**Inferred**) | cardboard cases | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-SUPP-B01-ALL.jpg` |

<a id="fixture-front-tob"></a>
### Fixture `FRONT-TOB` — wall shelving
Location: Front wall; faces north (+y, toward the back wall); spans x 27.6–27.6 ft, y 1.7–1.7 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `FRONT-TOB-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `FRONT-TOB-B01` |
| Fixture | `FRONT-TOB` — wall shelving (**Confirmed**) |
| Area / aisle | Front wall (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=27.6, y=1.7 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `tobacco` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUPP` (wall shelving, 4.0 ft), `CHECKOUT-IMP1-S` (checkout rack, 5.7 ft), `DISPLAY-POOL-S` (specialty display, 7.2 ft), `CHECKOUT-IMP1-N` (checkout rack, 7.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Tobacco: behind-counter tobacco fixture with cigarette cartons and packs (age-restricted, behind-counter). (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `FRONT-TOB-B01-S1` | `FRONT-TOB-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | cigar/lighter displays (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `FRONT-TOB-B01-S1.jpg` |
| `FRONT-TOB-B01-S2` | `FRONT-TOB-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cartons (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-TOB-B01-S2.jpg` |
| `FRONT-TOB-B01-S3` | `FRONT-TOB-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cartons (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-TOB-B01-S3.jpg` |
| `FRONT-TOB-B01-S4` | `FRONT-TOB-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cartons (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-TOB-B01-S4.jpg` |
| `FRONT-TOB-B01-S5` | `FRONT-TOB-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cartons (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `FRONT-TOB-B01-S5.jpg` |
| `FRONT-TOB-B01-S6` | `FRONT-TOB-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cigarette packs (**Inferred**) | small paperboard packs and cartons | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `FRONT-TOB-B01-S6.jpg` |
| `FRONT-TOB-B01-ALL` | `FRONT-TOB-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Tobacco: behind-counter tobacco fixture with cigarette cartons and packs (age-restricted, behind-counter). (**Inferred**) | small paperboard packs and cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `FRONT-TOB-B01-ALL.jpg` |

<a id="fixture-checkout-imp1-n"></a>
### Fixture `CHECKOUT-IMP1-N` — checkout rack
Location: CHECKOUT-IMP1 / side N; faces north (+y, toward the back wall); spans x 26.5–26.5 ft, y 8.9–8.9 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "30" impulse candy". **Confirmed**

#### Bay `CHECKOUT-IMP1-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-IMP1-N-B01` |
| Fixture | `CHECKOUT-IMP1-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-IMP1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.47 ft wide × 3.17 ft merchandised height (0.62–3.79 ft above floor); bay center x=26.5, y=8.9 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP1-S` (checkout rack, 1.6 ft), `CHECKOUT-COKE-N` (checkout cooler, 2.3 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` (checkout rack, 6.8 ft), `FRONT-TOB` (wall shelving, 7.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-IMP1-N-B01-S1` | `CHECKOUT-IMP1-N-B01` | bottom (S1, 0.62–1.26 ft) | 2.47×0.64 · 1024×265 · 3.859 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-IMP1-N-B01-S1.jpg` |
| `CHECKOUT-IMP1-N-B01-S2` | `CHECKOUT-IMP1-N-B01` | lower-middle (S2, 1.42–2.06 ft) | 2.47×0.64 · 1024×265 · 3.859 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP1-N-B01-S2.jpg` |
| `CHECKOUT-IMP1-N-B01-S3` | `CHECKOUT-IMP1-N-B01` | lower-middle (S3, 2.22–2.86 ft) | 2.47×0.64 · 1024×265 · 3.859 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP1-N-B01-S3.jpg` |
| `CHECKOUT-IMP1-N-B01-S4` | `CHECKOUT-IMP1-N-B01` | top (S4, 3.02–3.61 ft) | 2.47×0.59 · 1024×245 · 4.186 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-IMP1-N-B01-S4.jpg` |
| `CHECKOUT-IMP1-N-B01-ALL` | `CHECKOUT-IMP1-N-B01` | whole bay (0.62–3.79 ft) | 2.47×3.17 · 798×1024 · 0.779 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-IMP1-N-B01-ALL.jpg` |

<a id="fixture-checkout-imp1-s"></a>
### Fixture `CHECKOUT-IMP1-S` — checkout rack
Location: CHECKOUT-IMP1 / side S; faces south (−y, toward the front/registers); spans x 26.5–26.5 ft, y 7.3–7.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "30" impulse candy". **Confirmed**

#### Bay `CHECKOUT-IMP1-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-IMP1-S-B01` |
| Fixture | `CHECKOUT-IMP1-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-IMP1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.47 ft wide × 3.17 ft merchandised height (0.62–3.79 ft above floor); bay center x=26.5, y=7.3 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP1-N` (checkout rack, 1.6 ft), `CHECKOUT-COKE-N` (checkout cooler, 3.0 ft), `FRONT-TOB` (wall shelving, 5.7 ft), `FRONT-SUPP` (wall shelving, 6.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-IMP1-S-B01-S1` | `CHECKOUT-IMP1-S-B01` | bottom (S1, 0.62–1.26 ft) | 2.47×0.64 · 1024×265 · 3.859 | single snacks (**Inferred**) | small packs | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-IMP1-S-B01-S1.jpg` |
| `CHECKOUT-IMP1-S-B01-S2` | `CHECKOUT-IMP1-S-B01` | lower-middle (S2, 1.42–2.06 ft) | 2.47×0.64 · 1024×265 · 3.859 | small candy and lip balm (**Inferred**) | small packs | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP1-S-B01-S2.jpg` |
| `CHECKOUT-IMP1-S-B01-S3` | `CHECKOUT-IMP1-S-B01` | lower-middle (S3, 2.22–2.86 ft) | 2.47×0.64 · 1024×265 · 3.859 | small candy and lip balm (**Inferred**) | small packs | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP1-S-B01-S3.jpg` |
| `CHECKOUT-IMP1-S-B01-S4` | `CHECKOUT-IMP1-S-B01` | top (S4, 3.02–3.61 ft) | 2.47×0.59 · 1024×245 · 4.186 | gum and mints (**Inferred**) | small packs | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-IMP1-S-B01-S4.jpg` |
| `CHECKOUT-IMP1-S-B01-ALL` | `CHECKOUT-IMP1-S-B01` | whole bay (0.62–3.79 ft) | 2.47×3.17 · 798×1024 · 0.779 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-IMP1-S-B01-ALL.jpg` |

<a id="fixture-checkout-imp3-n"></a>
### Fixture `CHECKOUT-IMP3-N` — checkout rack
Location: CHECKOUT-IMP3 / side N; faces north (+y, toward the back wall); spans x 17.8–17.8 ft, y 8.9–8.9 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "30" impulse candy". **Confirmed**

#### Bay `CHECKOUT-IMP3-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-IMP3-N-B01` |
| Fixture | `CHECKOUT-IMP3-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-IMP3 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.47 ft wide × 3.17 ft merchandised height (0.62–3.79 ft above floor); bay center x=17.8, y=8.9 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP3-S` (checkout rack, 1.6 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 6.2 ft), `CHECKOUT-COKE-N` (checkout cooler, 6.4 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` (checkout rack, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-IMP3-N-B01-S1` | `CHECKOUT-IMP3-N-B01` | bottom (S1, 0.62–1.26 ft) | 2.47×0.64 · 1024×265 · 3.859 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-IMP3-N-B01-S1.jpg` |
| `CHECKOUT-IMP3-N-B01-S2` | `CHECKOUT-IMP3-N-B01` | lower-middle (S2, 1.42–2.06 ft) | 2.47×0.64 · 1024×265 · 3.859 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP3-N-B01-S2.jpg` |
| `CHECKOUT-IMP3-N-B01-S3` | `CHECKOUT-IMP3-N-B01` | lower-middle (S3, 2.22–2.86 ft) | 2.47×0.64 · 1024×265 · 3.859 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP3-N-B01-S3.jpg` |
| `CHECKOUT-IMP3-N-B01-S4` | `CHECKOUT-IMP3-N-B01` | top (S4, 3.02–3.61 ft) | 2.47×0.59 · 1024×245 · 4.186 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-IMP3-N-B01-S4.jpg` |
| `CHECKOUT-IMP3-N-B01-ALL` | `CHECKOUT-IMP3-N-B01` | whole bay (0.62–3.79 ft) | 2.47×3.17 · 798×1024 · 0.779 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-IMP3-N-B01-ALL.jpg` |

<a id="fixture-checkout-imp3-s"></a>
### Fixture `CHECKOUT-IMP3-S` — checkout rack
Location: CHECKOUT-IMP3 / side S; faces south (−y, toward the front/registers); spans x 17.8–17.8 ft, y 7.3–7.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "30" impulse candy". **Confirmed**

#### Bay `CHECKOUT-IMP3-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-IMP3-S-B01` |
| Fixture | `CHECKOUT-IMP3-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-IMP3 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.47 ft wide × 3.17 ft merchandised height (0.62–3.79 ft above floor); bay center x=17.8, y=7.3 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP3-N` (checkout rack, 1.6 ft), `FRONT-ELEC` (wall shelving, 5.9 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 6.5 ft), `CHECKOUT-COKE-N` (checkout cooler, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-IMP3-S-B01-S1` | `CHECKOUT-IMP3-S-B01` | bottom (S1, 0.62–1.26 ft) | 2.47×0.64 · 1024×265 · 3.859 | single snacks (**Inferred**) | small packs | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-IMP3-S-B01-S1.jpg` |
| `CHECKOUT-IMP3-S-B01-S2` | `CHECKOUT-IMP3-S-B01` | lower-middle (S2, 1.42–2.06 ft) | 2.47×0.64 · 1024×265 · 3.859 | small candy and lip balm (**Inferred**) | small packs | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP3-S-B01-S2.jpg` |
| `CHECKOUT-IMP3-S-B01-S3` | `CHECKOUT-IMP3-S-B01` | lower-middle (S3, 2.22–2.86 ft) | 2.47×0.64 · 1024×265 · 3.859 | small candy and lip balm (**Inferred**) | small packs | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-IMP3-S-B01-S3.jpg` |
| `CHECKOUT-IMP3-S-B01-S4` | `CHECKOUT-IMP3-S-B01` | top (S4, 3.02–3.61 ft) | 2.47×0.59 · 1024×245 · 4.186 | gum and mints (**Inferred**) | small packs | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-IMP3-S-B01-S4.jpg` |
| `CHECKOUT-IMP3-S-B01-ALL` | `CHECKOUT-IMP3-S-B01` | whole bay (0.62–3.79 ft) | 2.47×3.17 · 798×1024 · 0.779 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-IMP3-S-B01-ALL.jpg` |

<a id="fixture-checkout-coke-n"></a>
### Fixture `CHECKOUT-COKE-N` — checkout cooler
Location: CHECKOUT-COKE / side N; faces north (+y, toward the back wall); spans x 24.2–24.2 ft, y 9.2–9.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "GDM-10 Coke". **Confirmed**

#### Bay `CHECKOUT-COKE-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-COKE-N-B01` |
| Fixture | `CHECKOUT-COKE-N` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-COKE · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 1.63 ft wide × 4.82 ft merchandised height (0.67–5.49 ft above floor); bay center x=24.2, y=9.2 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cokecool` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP1-N` (checkout rack, 2.3 ft), `CHECKOUT-IMP1-S` (checkout rack, 3.0 ft), `CHECKOUT-IMP3-N` (checkout rack, 6.4 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 6.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Coca-Cola branded checkout cooler (GDM-10): chilled 20 oz Coke products. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-COKE-N-B01-S1` | `CHECKOUT-COKE-N-B01` | bottom (S1, 0.67–1.53 ft) | 1.63×0.86 · 1024×540 · 1.895 | larger bottles (**Inferred**) | PET bottles and cans | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-S1.jpg` |
| `CHECKOUT-COKE-N-B01-S2` | `CHECKOUT-COKE-N-B01` | lower-middle (S2, 1.69–2.55 ft) | 1.63×0.86 · 1024×540 · 1.895 | 20 oz bottles (**Inferred**) | PET bottles and cans | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-S2.jpg` |
| `CHECKOUT-COKE-N-B01-S3` | `CHECKOUT-COKE-N-B01` | lower-middle (S3, 2.71–3.57 ft) | 1.63×0.86 · 1024×540 · 1.895 | 20 oz bottles (**Inferred**) | PET bottles and cans | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-S3.jpg` |
| `CHECKOUT-COKE-N-B01-S4` | `CHECKOUT-COKE-N-B01` | eye level (S4, 3.73–4.59 ft) | 1.63×0.86 · 1024×540 · 1.895 | 20 oz bottles (**Inferred**) | PET bottles and cans | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-S4.jpg` |
| `CHECKOUT-COKE-N-B01-S5` | `CHECKOUT-COKE-N-B01` | top (S5, 4.75–5.49 ft) | 1.63×0.74 · 1024×465 · 2.203 | small cans (**Inferred**) | PET bottles and cans | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-S5.jpg` |
| `CHECKOUT-COKE-N-B01-ALL` | `CHECKOUT-COKE-N-B01` | whole bay (0.67–5.49 ft) | 1.63×4.82 · 346×1024 · 0.338 | Coca-Cola branded checkout cooler (GDM-10): chilled 20 oz Coke products. (**Inferred**) | PET bottles and cans | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-COKE-N-B01-ALL.jpg` |

<a id="fixture-checkout-redbull-n"></a>
### Fixture `CHECKOUT-REDBULL-N` — checkout cooler
Location: CHECKOUT-REDBULL / side N; faces north (+y, toward the back wall); spans x 11.6–11.6 ft, y 9.2–9.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Imbera Red Bull cooler". **Confirmed**

#### Bay `CHECKOUT-REDBULL-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-REDBULL-N-B01` |
| Fixture | `CHECKOUT-REDBULL-N` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-REDBULL · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 1.23 ft wide × 2.32 ft merchandised height (0.67–2.99 ft above floor); bay center x=11.6, y=9.2 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `energy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-IMP3-N` (checkout rack, 6.2 ft), `CHECKOUT-IMP3-S` (checkout rack, 6.5 ft), `CHECKOUT-SH1-E` (checkout cooler, 6.7 ft), `CHECKOUT-SH2-E` (checkout cooler, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Red Bull branded cooler: chilled energy-drink cans. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-REDBULL-N-B01-S1` | `CHECKOUT-REDBULL-N-B01` | bottom (S1, 0.67–1.38 ft) | 1.23×0.71 · 1024×588 · 1.741 | 4-packs (**Inferred**) | slim aluminum cans | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-REDBULL-N-B01-S1.jpg` |
| `CHECKOUT-REDBULL-N-B01-S2` | `CHECKOUT-REDBULL-N-B01` | lower-middle (S2, 1.54–2.24 ft) | 1.23×0.71 · 1024×588 · 1.741 | cans (**Inferred**) | slim aluminum cans | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-REDBULL-N-B01-S2.jpg` |
| `CHECKOUT-REDBULL-N-B01-S3` | `CHECKOUT-REDBULL-N-B01` | top (S3, 2.40–2.99 ft) | 1.23×0.59 · 1024×488 · 2.097 | small cans (**Inferred**) | slim aluminum cans | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-REDBULL-N-B01-S3.jpg` |
| `CHECKOUT-REDBULL-N-B01-ALL` | `CHECKOUT-REDBULL-N-B01` | whole bay (0.67–2.99 ft) | 1.23×2.32 · 543×1024 · 0.53 | Red Bull branded cooler: chilled energy-drink cans. (**Inferred**) | slim aluminum cans | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-REDBULL-N-B01-ALL.jpg` |

<a id="fixture-checkout-hyd-n"></a>
### Fixture `CHECKOUT-HYD-N` — checkout cooler
Location: CHECKOUT-HYD / side N; faces north (+y, toward the back wall); spans x 63.4–63.4 ft, y 3.3–3.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Hydration cooler". **Confirmed**

#### Bay `CHECKOUT-HYD-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-HYD-N-B01` |
| Fixture | `CHECKOUT-HYD-N` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-HYD · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.23 ft wide × 4.65 ft merchandised height (0.67–5.32 ft above floor); bay center x=63.4, y=3.3 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `iso` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-NESTLE-N` (checkout cooler, 2.0 ft), `Cooler-F-D01` (cooler door, 2.8 ft), `DISPLAY-FSODA-S` (pallet display, 3.2 ft), `DISPLAY-CHARC-S` (pallet display, 4.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hydration cooler: chilled sports drinks and water. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-HYD-N-B01-S1` | `CHECKOUT-HYD-N-B01` | bottom (S1, 0.67–1.50 ft) | 2.23×0.83 · 1024×380 · 2.698 | water (**Inferred**) | PET bottles | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-S1.jpg` |
| `CHECKOUT-HYD-N-B01-S2` | `CHECKOUT-HYD-N-B01` | lower-middle (S2, 1.66–2.48 ft) | 2.23×0.83 · 1024×380 · 2.698 | sports drinks (**Inferred**) | PET bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-S2.jpg` |
| `CHECKOUT-HYD-N-B01-S3` | `CHECKOUT-HYD-N-B01` | lower-middle (S3, 2.64–3.47 ft) | 2.23×0.83 · 1024×380 · 2.698 | sports drinks (**Inferred**) | PET bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-S3.jpg` |
| `CHECKOUT-HYD-N-B01-S4` | `CHECKOUT-HYD-N-B01` | eye level (S4, 3.63–4.46 ft) | 2.23×0.83 · 1024×380 · 2.698 | sports drinks (**Inferred**) | PET bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-S4.jpg` |
| `CHECKOUT-HYD-N-B01-S5` | `CHECKOUT-HYD-N-B01` | top (S5, 4.62–5.32 ft) | 2.23×0.71 · 1024×324 · 3.156 | small bottles (**Inferred**) | PET bottles | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-S5.jpg` |
| `CHECKOUT-HYD-N-B01-ALL` | `CHECKOUT-HYD-N-B01` | whole bay (0.67–5.32 ft) | 2.23×4.65 · 491×1024 · 0.479 | Hydration cooler: chilled sports drinks and water. (**Inferred**) | PET bottles | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-HYD-N-B01-ALL.jpg` |

<a id="fixture-checkout-nestle-n"></a>
### Fixture `CHECKOUT-NESTLE-N` — checkout cooler
Location: CHECKOUT-NESTLE / side N; faces north (+y, toward the back wall); spans x 61.4–61.4 ft, y 3.3–3.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Frozen single serve Nestle". **Confirmed**

#### Bay `CHECKOUT-NESTLE-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-NESTLE-N-B01` |
| Fixture | `CHECKOUT-NESTLE-N` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-NESTLE · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 1.13 ft wide × 2.49 ft merchandised height (0.67–3.16 ft above floor); bay center x=61.4, y=3.3 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `icecream` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-HYD-N` (checkout cooler, 2.0 ft), `DISPLAY-CHARC-S` (pallet display, 3.5 ft), `DISPLAY-FSODA-S` (pallet display, 3.8 ft), `Cooler-F-D01` (cooler door, 4.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nestle single-serve frozen: ice-cream bars and cones in individual wrappers. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-NESTLE-N-B01-S1` | `CHECKOUT-NESTLE-N-B01` | bottom (S1, 0.67–1.43 ft) | 1.13×0.76 · 1024×691 · 1.483 | cups (**Inferred**) | individual wrappers | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-NESTLE-N-B01-S1.jpg` |
| `CHECKOUT-NESTLE-N-B01-S2` | `CHECKOUT-NESTLE-N-B01` | lower-middle (S2, 1.59–2.35 ft) | 1.13×0.76 · 1024×691 · 1.483 | cones (**Inferred**) | individual wrappers | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-NESTLE-N-B01-S2.jpg` |
| `CHECKOUT-NESTLE-N-B01-S3` | `CHECKOUT-NESTLE-N-B01` | top (S3, 2.51–3.16 ft) | 1.13×0.64 · 1024×582 · 1.76 | bars (**Inferred**) | individual wrappers | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-NESTLE-N-B01-S3.jpg` |
| `CHECKOUT-NESTLE-N-B01-ALL` | `CHECKOUT-NESTLE-N-B01` | whole bay (0.67–3.16 ft) | 1.13×2.49 · 465×1024 · 0.454 | Nestle single-serve frozen: ice-cream bars and cones in individual wrappers. (**Inferred**) | individual wrappers | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-NESTLE-N-B01-ALL.jpg` |

<a id="fixture-checkout-sh1-e"></a>
### Fixture `CHECKOUT-SH1-E` — checkout cooler
Location: CHECKOUT-SH1 / side E; faces east (+x, toward the right/cooler wall); spans x 10.0–10.0 ft, y 15.7–15.7 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "S&H / GDM-10 KDP + Pepsi". **Confirmed**

#### Bay `CHECKOUT-SH1-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-SH1-E-B01` |
| Fixture | `CHECKOUT-SH1-E` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-SH1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 1.65 ft wide × 3.32 ft merchandised height (0.67–3.99 ft above floor); bay center x=10.0, y=15.7 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinkcool` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-SH2-E` (checkout cooler, 2.1 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 6.7 ft), `G1-ECS` (endcap, 7.3 ft), `CHECKOUT-DVD2-E` (checkout rack, 8.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | S&H / GDM-10 KDP + Pepsi drink coolers: chilled Keurig Dr Pepper and Pepsi bottles. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-SH1-E-B01-S1` | `CHECKOUT-SH1-E-B01` | bottom (S1, 0.67–1.71 ft) | 1.65×1.04 · 1024×647 · 1.582 | large bottles (**Inferred**) | PET bottles | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-SH1-E-B01-S1.jpg` |
| `CHECKOUT-SH1-E-B01-S2` | `CHECKOUT-SH1-E-B01` | lower-middle (S2, 1.87–2.91 ft) | 1.65×1.04 · 1024×647 · 1.582 | bottles (**Inferred**) | PET bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-SH1-E-B01-S2.jpg` |
| `CHECKOUT-SH1-E-B01-S3` | `CHECKOUT-SH1-E-B01` | top (S3, 3.07–3.99 ft) | 1.65×0.92 · 1024×573 · 1.788 | cans (**Inferred**) | PET bottles | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-SH1-E-B01-S3.jpg` |
| `CHECKOUT-SH1-E-B01-ALL` | `CHECKOUT-SH1-E-B01` | whole bay (0.67–3.99 ft) | 1.65×3.32 · 507×1024 · 0.495 | S&H / GDM-10 KDP + Pepsi drink coolers: chilled Keurig Dr Pepper and Pepsi bottles. (**Inferred**) | PET bottles | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-SH1-E-B01-ALL.jpg` |

<a id="fixture-checkout-sh2-e"></a>
### Fixture `CHECKOUT-SH2-E` — checkout cooler
Location: CHECKOUT-SH2 / side E; faces east (+x, toward the right/cooler wall); spans x 10.0–10.0 ft, y 17.8–17.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "S&H / GDM-10 KDP + Pepsi". **Confirmed**

#### Bay `CHECKOUT-SH2-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-SH2-E-B01` |
| Fixture | `CHECKOUT-SH2-E` — checkout cooler (**Confirmed**) |
| Area / aisle | CHECKOUT-SH2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 1.65 ft wide × 3.32 ft merchandised height (0.67–3.99 ft above floor); bay center x=10.0, y=17.8 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinkcool` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-SH1-E` (checkout cooler, 2.1 ft), `G1-ECS` (endcap, 5.4 ft), `G2-ECS` (endcap, 6.8 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | S&H / GDM-10 KDP + Pepsi drink coolers: chilled Keurig Dr Pepper and Pepsi bottles. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-SH2-E-B01-S1` | `CHECKOUT-SH2-E-B01` | bottom (S1, 0.67–1.71 ft) | 1.65×1.04 · 1024×647 · 1.582 | large bottles (**Inferred**) | PET bottles | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `CHECKOUT-SH2-E-B01-S1.jpg` |
| `CHECKOUT-SH2-E-B01-S2` | `CHECKOUT-SH2-E-B01` | lower-middle (S2, 1.87–2.91 ft) | 1.65×1.04 · 1024×647 · 1.582 | bottles (**Inferred**) | PET bottles | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: existing 3D merchandise (no image); file `CHECKOUT-SH2-E-B01-S2.jpg` |
| `CHECKOUT-SH2-E-B01-S3` | `CHECKOUT-SH2-E-B01` | top (S3, 3.07–3.99 ft) | 1.65×0.92 · 1024×573 · 1.788 | cans (**Inferred**) | PET bottles | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: existing 3D merchandise (no image); file `CHECKOUT-SH2-E-B01-S3.jpg` |
| `CHECKOUT-SH2-E-B01-ALL` | `CHECKOUT-SH2-E-B01` | whole bay (0.67–3.99 ft) | 1.65×3.32 · 507×1024 · 0.495 | S&H / GDM-10 KDP + Pepsi drink coolers: chilled Keurig Dr Pepper and Pepsi bottles. (**Inferred**) | PET bottles | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `CHECKOUT-SH2-E-B01-ALL.jpg` |

<a id="fixture-display-umb-s"></a>
### Fixture `DISPLAY-UMB-S` — specialty display
Location: DISPLAY-UMB / side S; faces south (−y, toward the front/registers); spans x 11.8–11.8 ft, y 0.0–0.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Umbrellas". **Confirmed**

#### Bay `DISPLAY-UMB-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-UMB-S-B01` |
| Fixture | `DISPLAY-UMB-S` — specialty display (**Confirmed**) |
| Area / aisle | DISPLAY-UMB · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.10 ft wide × 3.42 ft merchandised height (0.37–3.79 ft above floor); bay center x=11.8, y=0.0 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `umbrellas` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-DEO` (wall shelving, 5.4 ft), `FRONT-ELEC` (wall shelving, 8.0 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 9.2 ft), `CHECKOUT-IMP3-S` (checkout rack, 9.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Umbrellas: compact and stick umbrellas in a stand by the front. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-UMB-S-B01-S1` | `DISPLAY-UMB-S-B01` | bottom (S1, 0.37–3.79 ft) | 2.10×3.42 · 630×1024 · 0.615 | umbrellas in bucket (**Inferred**) | sleeve-wrapped umbrellas | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-UMB-S-B01-S1.jpg` |
| `DISPLAY-UMB-S-B01-ALL` | `DISPLAY-UMB-S-B01` | whole bay (0.37–3.79 ft) | 2.10×3.42 · 630×1024 · 0.615 | Umbrellas: compact and stick umbrellas in a stand by the front. (**Inferred**) | sleeve-wrapped umbrellas | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-UMB-S-B01-ALL.jpg` |

<a id="fixture-checkout-rack-w"></a>
### Fixture `CHECKOUT-RACK-W` — checkout rack
Location: CHECKOUT-RACK / side W; faces west (−x, toward the left/HBA wall); spans x 37.7–37.7 ft, y 13.2–13.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Rack (queue end)". **Confirmed**

#### Bay `CHECKOUT-RACK-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-RACK-W-B01` |
| Fixture | `CHECKOUT-RACK-W` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-RACK · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 1.47 ft wide × 4.22 ft merchandised height (0.57–4.79 ft above floor); bay center x=37.7, y=13.2 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-RACK-E` (checkout rack, 1.7 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` (checkout rack, 3.5 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 4.7 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` (checkout rack, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-RACK-W-B01-S1` | `CHECKOUT-RACK-W-B01` | bottom (S1, 0.57–1.31 ft) | 1.47×0.74 · 1024×515 · 1.986 | single snacks (**Inferred**) | small packs | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-RACK-W-B01-S1.jpg` |
| `CHECKOUT-RACK-W-B01-S2` | `CHECKOUT-RACK-W-B01` | lower-middle (S2, 1.47–2.21 ft) | 1.47×0.74 · 1024×515 · 1.986 | small candy and lip balm (**Inferred**) | small packs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-W-B01-S2.jpg` |
| `CHECKOUT-RACK-W-B01-S3` | `CHECKOUT-RACK-W-B01` | lower-middle (S3, 2.37–3.11 ft) | 1.47×0.74 · 1024×515 · 1.986 | small candy and lip balm (**Inferred**) | small packs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-W-B01-S3.jpg` |
| `CHECKOUT-RACK-W-B01-S4` | `CHECKOUT-RACK-W-B01` | eye level (S4, 3.27–4.01 ft) | 1.47×0.74 · 1024×515 · 1.986 | small candy and lip balm (**Inferred**) | small packs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-W-B01-S4.jpg` |
| `CHECKOUT-RACK-W-B01-S5` | `CHECKOUT-RACK-W-B01` | top (S5, 4.17–4.79 ft) | 1.47×0.62 · 1024×432 · 2.371 | gum and mints (**Inferred**) | small packs | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-RACK-W-B01-S5.jpg` |
| `CHECKOUT-RACK-W-B01-ALL` | `CHECKOUT-RACK-W-B01` | whole bay (0.57–4.79 ft) | 1.47×4.22 · 357×1024 · 0.348 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-RACK-W-B01-ALL.jpg` |

<a id="fixture-checkout-rack-e"></a>
### Fixture `CHECKOUT-RACK-E` — checkout rack
Location: CHECKOUT-RACK / side E; faces east (+x, toward the right/cooler wall); spans x 39.4–39.4 ft, y 13.2–13.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Rack (queue end)". **Confirmed**

#### Bay `CHECKOUT-RACK-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-RACK-E-B01` |
| Fixture | `CHECKOUT-RACK-E` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-RACK · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 1.47 ft wide × 4.22 ft merchandised height (0.57–4.79 ft above floor); bay center x=39.4, y=13.2 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `meatsnk` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-RACK-W` (checkout rack, 1.7 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` (checkout rack, 4.8 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 5.8 ft), `CHECKOUT-FRITO-N` (checkout rack, 7.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Queue-end rack: meat snacks and jerky sticks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-RACK-E-B01-S1` | `CHECKOUT-RACK-E-B01` | bottom (S1, 0.57–1.31 ft) | 1.47×0.74 · 1024×515 · 1.986 | bulk tubs (**Inferred**) | pouches | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-RACK-E-B01-S1.jpg` |
| `CHECKOUT-RACK-E-B01-S2` | `CHECKOUT-RACK-E-B01` | lower-middle (S2, 1.47–2.21 ft) | 1.47×0.74 · 1024×515 · 1.986 | jerky bags (**Inferred**) | pouches | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-E-B01-S2.jpg` |
| `CHECKOUT-RACK-E-B01-S3` | `CHECKOUT-RACK-E-B01` | lower-middle (S3, 2.37–3.11 ft) | 1.47×0.74 · 1024×515 · 1.986 | jerky bags (**Inferred**) | pouches | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-E-B01-S3.jpg` |
| `CHECKOUT-RACK-E-B01-S4` | `CHECKOUT-RACK-E-B01` | eye level (S4, 3.27–4.01 ft) | 1.47×0.74 · 1024×515 · 1.986 | jerky bags (**Inferred**) | pouches | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-RACK-E-B01-S4.jpg` |
| `CHECKOUT-RACK-E-B01-S5` | `CHECKOUT-RACK-E-B01` | top (S5, 4.17–4.79 ft) | 1.47×0.62 · 1024×432 · 2.371 | jerky sticks (**Inferred**) | pouches | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-RACK-E-B01-S5.jpg` |
| `CHECKOUT-RACK-E-B01-ALL` | `CHECKOUT-RACK-E-B01` | whole bay (0.57–4.79 ft) | 1.47×4.22 · 357×1024 · 0.348 | Queue-end rack: meat snacks and jerky sticks. (**Inferred**) | pouches | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-RACK-E-B01-ALL.jpg` |

<a id="fixture-checkout-frito-n"></a>
### Fixture `CHECKOUT-FRITO-N` — checkout rack
Location: CHECKOUT-FRITO / side N; faces north (+y, toward the back wall); spans x 39.0–39.0 ft, y 6.0–6.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "M Frito rack". **Confirmed**

#### Bay `CHECKOUT-FRITO-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-FRITO-N-B01` |
| Fixture | `CHECKOUT-FRITO-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-FRITO · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.37 ft wide × 4.22 ft merchandised height (0.57–4.79 ft above floor); bay center x=39.0, y=6.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `frito` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-LOBBY-N` (checkout rack, 2.3 ft), `CHECKOUT-RACK-E` (checkout rack, 7.2 ft), `CHECKOUT-RACK-W` (checkout rack, 7.3 ft), `CHECKOUT-SWEET-N` (checkout rack, 9.6 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Frito-Lay rack: chips in small and medium bags clipped to rack. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-FRITO-N-B01-S1` | `CHECKOUT-FRITO-N-B01` | bottom (S1, 0.57–1.46 ft) | 2.37×0.89 · 1024×385 · 2.663 | large bags (**Inferred**) | pillow bags | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-FRITO-N-B01-S1.jpg` |
| `CHECKOUT-FRITO-N-B01-S2` | `CHECKOUT-FRITO-N-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.37×0.89 · 1024×385 · 2.663 | medium bags (**Inferred**) | pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-FRITO-N-B01-S2.jpg` |
| `CHECKOUT-FRITO-N-B01-S3` | `CHECKOUT-FRITO-N-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.37×0.89 · 1024×385 · 2.663 | medium bags (**Inferred**) | pillow bags | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-FRITO-N-B01-S3.jpg` |
| `CHECKOUT-FRITO-N-B01-S4` | `CHECKOUT-FRITO-N-B01` | top (S4, 3.72–4.79 ft) | 2.37×1.07 · 1024×462 · 2.215 | small bags (**Inferred**) | pillow bags | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-FRITO-N-B01-S4.jpg` |
| `CHECKOUT-FRITO-N-B01-ALL` | `CHECKOUT-FRITO-N-B01` | whole bay (0.57–4.79 ft) | 2.37×4.22 · 575×1024 · 0.562 | Frito-Lay rack: chips in small and medium bags clipped to rack. (**Inferred**) | pillow bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-FRITO-N-B01-ALL.jpg` |

<a id="fixture-checkout-lobby-n"></a>
### Fixture `CHECKOUT-LOBBY-N` — checkout rack
Location: CHECKOUT-LOBBY / side N; faces north (+y, toward the back wall); spans x 36.8–36.8 ft, y 5.6–5.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Load the lobby 24"". **Confirmed**

#### Bay `CHECKOUT-LOBBY-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-LOBBY-N-B01` |
| Fixture | `CHECKOUT-LOBBY-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-LOBBY · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 1.87 ft wide × 3.00 ft merchandised height (0.09–3.09 ft above floor); bay center x=36.8, y=5.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `water` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-FRITO-N` (checkout rack, 2.3 ft), `CHECKOUT-RACK-W` (checkout rack, 7.7 ft), `CHECKOUT-RACK-E` (checkout rack, 8.0 ft), `FRONT-TOB` (wall shelving, 10.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | "Load the lobby" rack: water and drinks multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-LOBBY-N-B01-S1` | `CHECKOUT-LOBBY-N-B01` | bottom (S1, 0.09–0.71 ft) | 1.87×0.62 · 1024×340 · 3.016 | larger cases (**Inferred**) | shrink-wrapped cases | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-LOBBY-N-B01-S1.jpg` |
| `CHECKOUT-LOBBY-N-B01-S2` | `CHECKOUT-LOBBY-N-B01` | lower-middle (S2, 0.87–1.49 ft) | 1.87×0.62 · 1024×340 · 3.016 | cases (**Inferred**) | shrink-wrapped cases | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-LOBBY-N-B01-S2.jpg` |
| `CHECKOUT-LOBBY-N-B01-S3` | `CHECKOUT-LOBBY-N-B01` | lower-middle (S3, 1.65–2.27 ft) | 1.87×0.62 · 1024×340 · 3.016 | cases (**Inferred**) | shrink-wrapped cases | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-LOBBY-N-B01-S3.jpg` |
| `CHECKOUT-LOBBY-N-B01-S4` | `CHECKOUT-LOBBY-N-B01` | top (S4, 2.43–3.09 ft) | 1.87×0.66 · 1024×361 · 2.833 | small bottle packs (**Inferred**) | shrink-wrapped cases | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-LOBBY-N-B01-S4.jpg` |
| `CHECKOUT-LOBBY-N-B01-ALL` | `CHECKOUT-LOBBY-N-B01` | whole bay (0.09–3.09 ft) | 1.87×3.00 · 638×1024 · 0.623 | "Load the lobby" rack: water and drinks multipacks. (**Inferred**) | shrink-wrapped cases | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-LOBBY-N-B01-ALL.jpg` |

<a id="fixture-checkout-sweet-n"></a>
### Fixture `CHECKOUT-SWEET-N` — checkout rack
Location: CHECKOUT-SWEET / side N; faces north (+y, toward the back wall); spans x 48.6–48.6 ft, y 5.8–5.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Sweet goods / Entenmann's". **Confirmed**

#### Bay `CHECKOUT-SWEET-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-SWEET-N-B01` |
| Fixture | `CHECKOUT-SWEET-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-SWEET · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 1.87 ft wide × 4.32 ft merchandised height (0.47–4.79 ft above floor); bay center x=48.6, y=5.8 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sweet` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-TASTY-N` (checkout rack, 2.4 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 5.5 ft), `I3-ECW` (endcap, 6.5 ft), `CHECKOUT-FRITO-N` (checkout rack, 9.6 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Sweet goods / Entenmann's / Tastykake rack: snack cakes, donuts and pies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-SWEET-N-B01-S1` | `CHECKOUT-SWEET-N-B01` | bottom (S1, 0.47–1.21 ft) | 1.87×0.74 · 1024×405 · 2.527 | multi-packs (**Inferred**) | boxes, wrappers | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-SWEET-N-B01-S1.jpg` |
| `CHECKOUT-SWEET-N-B01-S2` | `CHECKOUT-SWEET-N-B01` | lower-middle (S2, 1.37–2.11 ft) | 1.87×0.74 · 1024×405 · 2.527 | boxed donuts (**Inferred**) | boxes, wrappers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-SWEET-N-B01-S2.jpg` |
| `CHECKOUT-SWEET-N-B01-S3` | `CHECKOUT-SWEET-N-B01` | lower-middle (S3, 2.27–3.01 ft) | 1.87×0.74 · 1024×405 · 2.527 | boxed donuts (**Inferred**) | boxes, wrappers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-SWEET-N-B01-S3.jpg` |
| `CHECKOUT-SWEET-N-B01-S4` | `CHECKOUT-SWEET-N-B01` | eye level (S4, 3.17–3.91 ft) | 1.87×0.74 · 1024×405 · 2.527 | boxed donuts (**Inferred**) | boxes, wrappers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-SWEET-N-B01-S4.jpg` |
| `CHECKOUT-SWEET-N-B01-S5` | `CHECKOUT-SWEET-N-B01` | top (S5, 4.07–4.79 ft) | 1.87×0.72 · 1024×394 · 2.597 | single cakes (**Inferred**) | boxes, wrappers | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-SWEET-N-B01-S5.jpg` |
| `CHECKOUT-SWEET-N-B01-ALL` | `CHECKOUT-SWEET-N-B01` | whole bay (0.47–4.79 ft) | 1.87×4.32 · 443×1024 · 0.433 | Sweet goods / Entenmann's / Tastykake rack: snack cakes, donuts and pies. (**Inferred**) | boxes, wrappers | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-SWEET-N-B01-ALL.jpg` |

<a id="fixture-checkout-tasty-n"></a>
### Fixture `CHECKOUT-TASTY-N` — checkout rack
Location: CHECKOUT-TASTY / side N; faces north (+y, toward the back wall); spans x 51.0–51.0 ft, y 5.8–5.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Tastykake". **Confirmed**

#### Bay `CHECKOUT-TASTY-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-TASTY-N-B01` |
| Fixture | `CHECKOUT-TASTY-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-TASTY · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.77 ft wide × 4.32 ft merchandised height (0.47–4.79 ft above floor); bay center x=51.0, y=5.8 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sweet` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-SWEET-N` (checkout rack, 2.4 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 3.1 ft), `I3-ECW` (endcap, 5.4 ft), `DISPLAY-GRILL-S` (pallet display, 9.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Sweet goods / Entenmann's / Tastykake rack: snack cakes, donuts and pies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-TASTY-N-B01-S1` | `CHECKOUT-TASTY-N-B01` | bottom (S1, 0.47–1.21 ft) | 2.77×0.74 · 1024×274 · 3.743 | multi-packs (**Inferred**) | boxes, wrappers | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-TASTY-N-B01-S1.jpg` |
| `CHECKOUT-TASTY-N-B01-S2` | `CHECKOUT-TASTY-N-B01` | lower-middle (S2, 1.37–2.11 ft) | 2.77×0.74 · 1024×274 · 3.743 | boxed donuts (**Inferred**) | boxes, wrappers | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-TASTY-N-B01-S2.jpg` |
| `CHECKOUT-TASTY-N-B01-S3` | `CHECKOUT-TASTY-N-B01` | lower-middle (S3, 2.27–3.01 ft) | 2.77×0.74 · 1024×274 · 3.743 | boxed donuts (**Inferred**) | boxes, wrappers | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-TASTY-N-B01-S3.jpg` |
| `CHECKOUT-TASTY-N-B01-S4` | `CHECKOUT-TASTY-N-B01` | eye level (S4, 3.17–3.91 ft) | 2.77×0.74 · 1024×274 · 3.743 | boxed donuts (**Inferred**) | boxes, wrappers | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-TASTY-N-B01-S4.jpg` |
| `CHECKOUT-TASTY-N-B01-S5` | `CHECKOUT-TASTY-N-B01` | top (S5, 4.07–4.79 ft) | 2.77×0.72 · 1024×266 · 3.847 | single cakes (**Inferred**) | boxes, wrappers | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-TASTY-N-B01-S5.jpg` |
| `CHECKOUT-TASTY-N-B01-ALL` | `CHECKOUT-TASTY-N-B01` | whole bay (0.47–4.79 ft) | 2.77×4.32 · 657×1024 · 0.641 | Sweet goods / Entenmann's / Tastykake rack: snack cakes, donuts and pies. (**Inferred**) | boxes, wrappers | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-TASTY-N-B01-ALL.jpg` |

<a id="fixture-checkout-hostess-n"></a>
### Fixture `CHECKOUT-HOSTESS-N` — checkout rack
Location: CHECKOUT-HOSTESS / side N; faces north (+y, toward the back wall); spans x 54.1–54.1 ft, y 5.8–5.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Hostess snacks". **Confirmed**

#### Bay `CHECKOUT-HOSTESS-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-HOSTESS-N-B01` |
| Fixture | `CHECKOUT-HOSTESS-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-HOSTESS · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.12 ft wide × 4.32 ft merchandised height (0.47–4.79 ft above floor); bay center x=54.1, y=5.8 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `sweetdeals` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-TASTY-N` (checkout rack, 3.1 ft), `I3-ECW` (endcap, 5.5 ft), `CHECKOUT-SWEET-N` (checkout rack, 5.5 ft), `I3-S` (island, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hostess snacks rack: cupcakes, Twinkies-type snack cakes in boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-HOSTESS-N-B01-S1` | `CHECKOUT-HOSTESS-N-B01` | bottom (S1, 0.47–1.21 ft) | 3.12×0.74 · 1024×243 · 4.216 | multipacks (**Inferred**) | printed boxes | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-S1.jpg` |
| `CHECKOUT-HOSTESS-N-B01-S2` | `CHECKOUT-HOSTESS-N-B01` | lower-middle (S2, 1.37–2.11 ft) | 3.12×0.74 · 1024×243 · 4.216 | boxes (**Inferred**) | printed boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-S2.jpg` |
| `CHECKOUT-HOSTESS-N-B01-S3` | `CHECKOUT-HOSTESS-N-B01` | lower-middle (S3, 2.27–3.01 ft) | 3.12×0.74 · 1024×243 · 4.216 | boxes (**Inferred**) | printed boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-S3.jpg` |
| `CHECKOUT-HOSTESS-N-B01-S4` | `CHECKOUT-HOSTESS-N-B01` | eye level (S4, 3.17–3.91 ft) | 3.12×0.74 · 1024×243 · 4.216 | boxes (**Inferred**) | printed boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-S4.jpg` |
| `CHECKOUT-HOSTESS-N-B01-S5` | `CHECKOUT-HOSTESS-N-B01` | top (S5, 4.07–4.79 ft) | 3.12×0.72 · 1024×236 · 4.333 | singles (**Inferred**) | printed boxes | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-S5.jpg` |
| `CHECKOUT-HOSTESS-N-B01-ALL` | `CHECKOUT-HOSTESS-N-B01` | whole bay (0.47–4.79 ft) | 3.12×4.32 · 740×1024 · 0.722 | Hostess snacks rack: cupcakes, Twinkies-type snack cakes in boxes. (**Inferred**) | printed boxes | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-HOSTESS-N-B01-ALL.jpg` |

<a id="fixture-checkout-hershey-n"></a>
### Fixture `CHECKOUT-HERSHEY-N` — checkout rack
Location: CHECKOUT-HERSHEY / side N; faces north (+y, toward the back wall); spans x 41.9–41.9 ft, y 25.5–25.5 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Hershey rack". **Confirmed**

#### Bay `CHECKOUT-HERSHEY-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-HERSHEY-N-B01` |
| Fixture | `CHECKOUT-HERSHEY-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-HERSHEY · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.97 ft wide × 3.82 ft merchandised height (0.57–4.39 ft above floor); bay center x=41.9, y=25.5 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-HERSHEY-S` (checkout rack, 2.7 ft), `DISPLAY-TIER2-T1` (tier table, 5.1 ft), `DISPLAY-TIER2-T2` (tier table, 6.4 ft), `I1-ECW` (endcap, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-HERSHEY-N-B01-S1` | `CHECKOUT-HERSHEY-N-B01` | bottom (S1, 0.57–1.21 ft) | 2.97×0.64 · 1024×221 · 4.641 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-S1.jpg` |
| `CHECKOUT-HERSHEY-N-B01-S2` | `CHECKOUT-HERSHEY-N-B01` | lower-middle (S2, 1.37–2.01 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-S2.jpg` |
| `CHECKOUT-HERSHEY-N-B01-S3` | `CHECKOUT-HERSHEY-N-B01` | lower-middle (S3, 2.17–2.81 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-S3.jpg` |
| `CHECKOUT-HERSHEY-N-B01-S4` | `CHECKOUT-HERSHEY-N-B01` | lower-middle (S4, 2.97–3.61 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-S4.jpg` |
| `CHECKOUT-HERSHEY-N-B01-S5` | `CHECKOUT-HERSHEY-N-B01` | top (S5, 3.77–4.39 ft) | 2.97×0.62 · 1024×214 · 4.79 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-S5.jpg` |
| `CHECKOUT-HERSHEY-N-B01-ALL` | `CHECKOUT-HERSHEY-N-B01` | whole bay (0.57–4.39 ft) | 2.97×3.82 · 796×1024 · 0.777 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-HERSHEY-N-B01-ALL.jpg` |

<a id="fixture-checkout-hershey-s"></a>
### Fixture `CHECKOUT-HERSHEY-S` — checkout rack
Location: CHECKOUT-HERSHEY / side S; faces south (−y, toward the front/registers); spans x 41.9–41.9 ft, y 22.8–22.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Hershey rack". **Confirmed**

#### Bay `CHECKOUT-HERSHEY-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-HERSHEY-S-B01` |
| Fixture | `CHECKOUT-HERSHEY-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-HERSHEY · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.97 ft wide × 3.82 ft merchandised height (0.57–4.39 ft above floor); bay center x=41.9, y=22.8 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-HERSHEY-N` (checkout rack, 2.7 ft), `G5-ECS` (endcap, 7.1 ft), `I1-ECW` (endcap, 7.1 ft), `DISPLAY-TIER2-T1` (tier table, 7.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-HERSHEY-S-B01-S1` | `CHECKOUT-HERSHEY-S-B01` | bottom (S1, 0.57–1.21 ft) | 2.97×0.64 · 1024×221 · 4.641 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-S1.jpg` |
| `CHECKOUT-HERSHEY-S-B01-S2` | `CHECKOUT-HERSHEY-S-B01` | lower-middle (S2, 1.37–2.01 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-S2.jpg` |
| `CHECKOUT-HERSHEY-S-B01-S3` | `CHECKOUT-HERSHEY-S-B01` | lower-middle (S3, 2.17–2.81 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-S3.jpg` |
| `CHECKOUT-HERSHEY-S-B01-S4` | `CHECKOUT-HERSHEY-S-B01` | lower-middle (S4, 2.97–3.61 ft) | 2.97×0.64 · 1024×221 · 4.641 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-S4.jpg` |
| `CHECKOUT-HERSHEY-S-B01-S5` | `CHECKOUT-HERSHEY-S-B01` | top (S5, 3.77–4.39 ft) | 2.97×0.62 · 1024×214 · 4.79 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-S5.jpg` |
| `CHECKOUT-HERSHEY-S-B01-ALL` | `CHECKOUT-HERSHEY-S-B01` | whole bay (0.57–4.39 ft) | 2.97×3.82 · 796×1024 · 0.777 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-HERSHEY-S-B01-ALL.jpg` |

<a id="fixture-display-ice-s"></a>
### Fixture `DISPLAY-ICE-S` — ice merchandiser
Location: DISPLAY-ICE / side S; faces south (−y, toward the front/registers); spans x 59.9–62.7 ft, y -3.5–-3.5 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `DISPLAY-ICE-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-ICE-S-B01` |
| Fixture | `DISPLAY-ICE-S` — ice merchandiser (**Confirmed**) |
| Area / aisle | DISPLAY-ICE · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 3.42 ft merchandised height (0.37–3.79 ft above floor); bay center x=62.7, y=-3.5 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `ice` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-CHARC-S` (pallet display, 4.0 ft), `DISPLAY-FSODA-S` (pallet display, 4.1 ft), `DISPLAY-GRILL-S` (pallet display, 6.6 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Ice merchandiser: bagged ice (7-20 lb) in clear printed bags. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-ICE-S-B01-S1` | `DISPLAY-ICE-S-B01` | bottom (S1, 0.37–3.79 ft) | 3.90×3.42 · 1024×898 · 1.14 | large bags (**Inferred**) | clear printed poly bags | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-ICE-S-B01-S1.jpg` |
| `DISPLAY-ICE-S-B01-ALL` | `DISPLAY-ICE-S-B01` | whole bay (0.37–3.79 ft) | 3.90×3.42 · 1024×898 · 1.14 | Ice merchandiser: bagged ice (7-20 lb) in clear printed bags. (**Inferred**) | clear printed poly bags | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-ICE-S-B01-ALL.jpg` |

#### Bay `DISPLAY-ICE-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-ICE-S-B02` |
| Fixture | `DISPLAY-ICE-S` — ice merchandiser (**Confirmed**) |
| Area / aisle | DISPLAY-ICE · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 1.57 ft wide × 3.42 ft merchandised height (0.37–3.79 ft above floor); bay center x=59.9, y=-3.5 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `ice` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-CHARC-S` (pallet display, 4.0 ft), `DISPLAY-FSODA-S` (pallet display, 4.1 ft), `DISPLAY-GRILL-S` (pallet display, 6.6 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Ice merchandiser: bagged ice (7-20 lb) in clear printed bags. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-ICE-S-B02-S1` | `DISPLAY-ICE-S-B02` | bottom (S1, 0.37–3.79 ft) | 1.57×3.42 · 470×1024 · 0.459 | large bags (**Inferred**) | clear printed poly bags | ~2 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-ICE-S-B02-S1.jpg` |
| `DISPLAY-ICE-S-B02-ALL` | `DISPLAY-ICE-S-B02` | whole bay (0.37–3.79 ft) | 1.57×3.42 · 470×1024 · 0.459 | Ice merchandiser: bagged ice (7-20 lb) in clear printed bags. (**Inferred**) | clear printed poly bags | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-ICE-S-B02-ALL.jpg` |

<a id="fixture-display-pool-s"></a>
### Fixture `DISPLAY-POOL-S` — specialty display
Location: DISPLAY-POOL / side S; faces south (−y, toward the front/registers); spans x 22.6–25.0 ft, y -4.5–-4.5 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `DISPLAY-POOL-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-POOL-S-B01` |
| Fixture | `DISPLAY-POOL-S` — specialty display (**Confirmed**) |
| Area / aisle | DISPLAY-POOL · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.42 ft merchandised height (0.37–4.79 ft above floor); bay center x=25.0, y=-4.5 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal pool` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUPP` (wall shelving, 6.2 ft), `FRONT-TOB` (wall shelving, 7.2 ft), `FRONT-ELEC` (wall shelving, 7.5 ft), `CHECKOUT-IMP1-S` (checkout rack, 12.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Pool rack: pool floats, noodles and water toys (seasonal). (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-POOL-S-B01-S1` | `DISPLAY-POOL-S-B01` | bottom (S1, 0.37–4.79 ft) | 3.90×4.42 · 904×1024 · 0.882 | noodles (**Inferred**) | mesh bags, cello packs | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-POOL-S-B01-S1.jpg` |
| `DISPLAY-POOL-S-B01-ALL` | `DISPLAY-POOL-S-B01` | whole bay (0.37–4.79 ft) | 3.90×4.42 · 904×1024 · 0.882 | Pool rack: pool floats, noodles and water toys (seasonal). (**Inferred**) | mesh bags, cello packs | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-POOL-S-B01-ALL.jpg` |

#### Bay `DISPLAY-POOL-S-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-POOL-S-B02` |
| Fixture | `DISPLAY-POOL-S` — specialty display (**Confirmed**) |
| Area / aisle | DISPLAY-POOL · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 0.57 ft wide × 4.42 ft merchandised height (0.37–4.79 ft above floor); bay center x=22.6, y=-4.5 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal pool` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUPP` (wall shelving, 6.2 ft), `FRONT-TOB` (wall shelving, 7.2 ft), `FRONT-ELEC` (wall shelving, 7.5 ft), `CHECKOUT-IMP1-S` (checkout rack, 12.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Pool rack: pool floats, noodles and water toys (seasonal). (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-POOL-S-B02-S1` | `DISPLAY-POOL-S-B02` | bottom (S1, 0.37–4.79 ft) | 0.57×4.42 · 256×1024 · 0.129 | noodles (**Inferred**) | mesh bags, cello packs | ~1 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-POOL-S-B02-S1.jpg` |
| `DISPLAY-POOL-S-B02-ALL` | `DISPLAY-POOL-S-B02` | whole bay (0.37–4.79 ft) | 0.57×4.42 · 256×1024 · 0.129 | Pool rack: pool floats, noodles and water toys (seasonal). (**Inferred**) | mesh bags, cello packs | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-POOL-S-B02-ALL.jpg` |

<a id="fixture-display-grill-s"></a>
### Fixture `DISPLAY-GRILL-S` — pallet display
Location: DISPLAY-GRILL / side S; faces south (−y, toward the front/registers); spans x 54.7–54.7 ft, y -2.6–-2.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Charcoal / grilling (bagged charcoal)". **Confirmed**

#### Bay `DISPLAY-GRILL-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-GRILL-S-B01` |
| Fixture | `DISPLAY-GRILL-S` — pallet display (**Confirmed**) |
| Area / aisle | DISPLAY-GRILL · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 1.47 ft wide × 2.72 ft merchandised height (0.37–3.09 ft above floor); bay center x=54.7, y=-2.6 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `charcoal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-CHARC-S` (pallet display, 5.8 ft), `DISPLAY-ICE-S` (ice merchandiser, 6.6 ft), `CHECKOUT-HOSTESS-N` (checkout rack, 8.4 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 8.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bagged charcoal and lighter fluid: stacked charcoal bags with fluid bottles. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-GRILL-S-B01-S1` | `DISPLAY-GRILL-S-B01` | bottom (S1, 0.37–3.09 ft) | 1.47×2.72 · 553×1024 · 0.54 | large bags (**Inferred**) | paper bags, bottles | ~1 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-GRILL-S-B01-S1.jpg` |
| `DISPLAY-GRILL-S-B01-ALL` | `DISPLAY-GRILL-S-B01` | whole bay (0.37–3.09 ft) | 1.47×2.72 · 553×1024 · 0.54 | Bagged charcoal and lighter fluid: stacked charcoal bags with fluid bottles. (**Inferred**) | paper bags, bottles | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-GRILL-S-B01-ALL.jpg` |

<a id="fixture-display-charc-s"></a>
### Fixture `DISPLAY-CHARC-S` — pallet display
Location: DISPLAY-CHARC / side S; faces south (−y, toward the front/registers); spans x 59.8–59.8 ft, y 0.2–0.2 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Bagged charcoal stacked against the front wall inside (gap between ECO ATM and Nestle cooler, east of the entrance)". **Confirmed**

#### Bay `DISPLAY-CHARC-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-CHARC-S-B01` |
| Fixture | `DISPLAY-CHARC-S` — pallet display (**Confirmed**) |
| Area / aisle | DISPLAY-CHARC · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 1.47 ft wide × 2.72 ft merchandised height (0.37–3.09 ft above floor); bay center x=59.8, y=0.2 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `charcoal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-NESTLE-N` (checkout cooler, 3.5 ft), `DISPLAY-FSODA-S` (pallet display, 3.7 ft), `DISPLAY-ICE-S` (ice merchandiser, 4.0 ft), `CHECKOUT-HYD-N` (checkout cooler, 4.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bagged charcoal and lighter fluid: stacked charcoal bags with fluid bottles. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-CHARC-S-B01-S1` | `DISPLAY-CHARC-S-B01` | bottom (S1, 0.37–3.09 ft) | 1.47×2.72 · 553×1024 · 0.54 | large bags (**Inferred**) | paper bags, bottles | ~1 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-CHARC-S-B01-S1.jpg` |
| `DISPLAY-CHARC-S-B01-ALL` | `DISPLAY-CHARC-S-B01` | whole bay (0.37–3.09 ft) | 1.47×2.72 · 553×1024 · 0.54 | Bagged charcoal and lighter fluid: stacked charcoal bags with fluid bottles. (**Inferred**) | paper bags, bottles | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-CHARC-S-B01-ALL.jpg` |

<a id="fixture-display-fsoda-s"></a>
### Fixture `DISPLAY-FSODA-S` — pallet display
Location: DISPLAY-FSODA / side S; faces south (−y, toward the front/registers); spans x 63.4–63.4 ft, y 0.0–0.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "SODA & WATER: no floor pallet (no free wall space on plan; a pallet would block a walkway or cooler doors). Soda and water stay in the hydration and Nestle coolers along the front wall; this entry is the wall sign above them". **Confirmed**

#### Bay `DISPLAY-FSODA-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-FSODA-S-B01` |
| Fixture | `DISPLAY-FSODA-S` — pallet display (**Confirmed**) |
| Area / aisle | DISPLAY-FSODA · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.47 ft wide × 2.42 ft merchandised height (0.37–2.79 ft above floor); bay center x=63.4, y=0.0 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-HYD-N` (checkout cooler, 3.2 ft), `DISPLAY-CHARC-S` (pallet display, 3.7 ft), `CHECKOUT-NESTLE-N` (checkout cooler, 3.8 ft), `DISPLAY-ICE-S` (ice merchandiser, 4.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-FSODA-S-B01-S1` | `DISPLAY-FSODA-S-B01` | bottom (S1, 0.37–2.79 ft) | 2.47×2.42 · 1024×1003 · 1.021 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-FSODA-S-B01-S1.jpg` |
| `DISPLAY-FSODA-S-B01-ALL` | `DISPLAY-FSODA-S-B01` | whole bay (0.37–2.79 ft) | 2.47×2.42 · 1024×1003 · 1.021 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-FSODA-S-B01-ALL.jpg` |

<a id="fixture-checkout-dvd1-e"></a>
### Fixture `CHECKOUT-DVD1-E` — checkout rack
Location: CHECKOUT-DVD1 / side E; faces east (+x, toward the right/cooler wall); spans x 1.6–1.6 ft, y 6.9–6.9 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "DVD MUB". **Confirmed**

#### Bay `CHECKOUT-DVD1-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-DVD1-E-B01` |
| Fixture | `CHECKOUT-DVD1-E` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-DVD1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 2.67 ft wide × 4.12 ft merchandised height (0.67–4.79 ft above floor); bay center x=1.6, y=6.9 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dvd` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `FRONT-SUNG` (wall shelving, 3.3 ft), `FRONT-DEO` (wall shelving, 7.2 ft), `CHECKOUT-DVD2-E` (checkout rack, 7.7 ft), `CHECKOUT-REDBULL-N` (checkout cooler, 10.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | DVD MUB: movie DVDs and Blu-rays in cases. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-DVD1-E-B01-S1` | `CHECKOUT-DVD1-E-B01` | bottom (S1, 0.67–1.41 ft) | 2.67×0.74 · 1024×284 · 3.608 | bundles (**Inferred**) | plastic DVD cases | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-DVD1-E-B01-S1.jpg` |
| `CHECKOUT-DVD1-E-B01-S2` | `CHECKOUT-DVD1-E-B01` | lower-middle (S2, 1.57–2.31 ft) | 2.67×0.74 · 1024×284 · 3.608 | DVD cases (**Inferred**) | plastic DVD cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD1-E-B01-S2.jpg` |
| `CHECKOUT-DVD1-E-B01-S3` | `CHECKOUT-DVD1-E-B01` | lower-middle (S3, 2.47–3.21 ft) | 2.67×0.74 · 1024×284 · 3.608 | DVD cases (**Inferred**) | plastic DVD cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD1-E-B01-S3.jpg` |
| `CHECKOUT-DVD1-E-B01-S4` | `CHECKOUT-DVD1-E-B01` | eye level (S4, 3.37–4.11 ft) | 2.67×0.74 · 1024×284 · 3.608 | DVD cases (**Inferred**) | plastic DVD cases | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD1-E-B01-S4.jpg` |
| `CHECKOUT-DVD1-E-B01-S5` | `CHECKOUT-DVD1-E-B01` | top (S5, 4.27–4.79 ft) | 2.67×0.52 · 1024×199 · 5.135 | new releases (**Inferred**) | plastic DVD cases | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-DVD1-E-B01-S5.jpg` |
| `CHECKOUT-DVD1-E-B01-ALL` | `CHECKOUT-DVD1-E-B01` | whole bay (0.67–4.79 ft) | 2.67×4.12 · 664×1024 · 0.648 | DVD MUB: movie DVDs and Blu-rays in cases. (**Inferred**) | plastic DVD cases | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-DVD1-E-B01-ALL.jpg` |

<a id="fixture-checkout-dvd2-e"></a>
### Fixture `CHECKOUT-DVD2-E` — checkout rack
Location: CHECKOUT-DVD2 / side E; faces east (+x, toward the right/cooler wall); spans x 1.6–1.6 ft, y 14.6–14.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "DVD MUB". **Confirmed**

#### Bay `CHECKOUT-DVD2-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-DVD2-E-B01` |
| Fixture | `CHECKOUT-DVD2-E` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-DVD2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 1.94 ft wide × 4.12 ft merchandised height (0.67–4.79 ft above floor); bay center x=1.6, y=14.6 ft |
| Shelf targets | 5 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dvd` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-DVD1-E` (checkout rack, 7.7 ft), `CHECKOUT-SH1-E` (checkout cooler, 8.4 ft), `CHECKOUT-SH2-E` (checkout cooler, 8.9 ft), `G1-ECS` (endcap, 10.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | DVD MUB: movie DVDs and Blu-rays in cases. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-DVD2-E-B01-S1` | `CHECKOUT-DVD2-E-B01` | bottom (S1, 0.67–1.41 ft) | 1.94×0.74 · 1024×391 · 2.622 | bundles (**Inferred**) | plastic DVD cases | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-DVD2-E-B01-S1.jpg` |
| `CHECKOUT-DVD2-E-B01-S2` | `CHECKOUT-DVD2-E-B01` | lower-middle (S2, 1.57–2.31 ft) | 1.94×0.74 · 1024×391 · 2.622 | DVD cases (**Inferred**) | plastic DVD cases | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD2-E-B01-S2.jpg` |
| `CHECKOUT-DVD2-E-B01-S3` | `CHECKOUT-DVD2-E-B01` | lower-middle (S3, 2.47–3.21 ft) | 1.94×0.74 · 1024×391 · 2.622 | DVD cases (**Inferred**) | plastic DVD cases | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD2-E-B01-S3.jpg` |
| `CHECKOUT-DVD2-E-B01-S4` | `CHECKOUT-DVD2-E-B01` | eye level (S4, 3.37–4.11 ft) | 1.94×0.74 · 1024×391 · 2.622 | DVD cases (**Inferred**) | plastic DVD cases | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-DVD2-E-B01-S4.jpg` |
| `CHECKOUT-DVD2-E-B01-S5` | `CHECKOUT-DVD2-E-B01` | top (S5, 4.27–4.79 ft) | 1.94×0.52 · 1024×274 · 3.731 | new releases (**Inferred**) | plastic DVD cases | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-DVD2-E-B01-S5.jpg` |
| `CHECKOUT-DVD2-E-B01-ALL` | `CHECKOUT-DVD2-E-B01` | whole bay (0.67–4.79 ft) | 1.94×4.12 · 482×1024 · 0.471 | DVD MUB: movie DVDs and Blu-rays in cases. (**Inferred**) | plastic DVD cases | Full-bay straight-on composite of all 5 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-DVD2-E-B01-ALL.jpg` |

<a id="fixture-display-hbacart-s"></a>
### Fixture `DISPLAY-HBACART-S` — HBA cart
Location: DISPLAY-HBACART / side S; faces south (−y, toward the front/registers); spans x 0.5–0.5 ft, y 66.6–66.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "HBA cart / 34 gal SO". **Confirmed**

#### Bay `DISPLAY-HBACART-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-HBACART-S-B01` |
| Fixture | `DISPLAY-HBACART-S` — HBA cart (**Confirmed**) |
| Area / aisle | DISPLAY-HBACART · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 0.87 ft wide × 2.72 ft merchandised height (0.47–3.19 ft above floor); bay center x=0.5, y=66.6 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `health` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-CLEAR-S` (clearance cart, 1.9 ft), `G1-ECN` (endcap, 9.2 ft), `G2-ECN` (endcap, 15.1 ft), `G3-ECN` (endcap, 21.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | HBA cart (overstock/SO): mixed HBA items for restock or special order. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-HBACART-S-B01-S1` | `DISPLAY-HBACART-S-B01` | bottom (S1, 0.47–1.51 ft) | 0.87×1.04 · 857×1024 · 0.837 | cases (**Proposed**) | mixed HBA packaging | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `DISPLAY-HBACART-S-B01-S1.jpg` |
| `DISPLAY-HBACART-S-B01-S2` | `DISPLAY-HBACART-S-B01` | lower-middle (S2, 1.67–2.71 ft) | 0.87×1.04 · 857×1024 · 0.837 | bottles (**Proposed**) | mixed HBA packaging | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `DISPLAY-HBACART-S-B01-S2.jpg` |
| `DISPLAY-HBACART-S-B01-S3` | `DISPLAY-HBACART-S-B01` | top (S3, 2.87–3.19 ft) | 0.87×0.32 · 1024×377 · 2.719 | small boxes (**Proposed**) | mixed HBA packaging | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `DISPLAY-HBACART-S-B01-S3.jpg` |
| `DISPLAY-HBACART-S-B01-ALL` | `DISPLAY-HBACART-S-B01` | whole bay (0.47–3.19 ft) | 0.87×2.72 · 328×1024 · 0.32 | HBA cart (overstock/SO): mixed HBA items for restock or special order. (**Proposed**) | mixed HBA packaging | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: placeholder; file `DISPLAY-HBACART-S-B01-ALL.jpg` |

<a id="fixture-display-clear-s"></a>
### Fixture `DISPLAY-CLEAR-S` — clearance cart
Location: DISPLAY-CLEAR / side S; faces south (−y, toward the front/registers); spans x 2.4–2.4 ft, y 66.6–66.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "Clearance cart". **Confirmed**

#### Bay `DISPLAY-CLEAR-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-CLEAR-S-B01` |
| Fixture | `DISPLAY-CLEAR-S` — clearance cart (**Confirmed**) |
| Area / aisle | DISPLAY-CLEAR · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 1.47 ft wide × 2.72 ft merchandised height (0.47–3.19 ft above floor); bay center x=2.4, y=66.6 ft |
| Shelf targets | 3 (+ 1 whole-bay `-ALL` target) |
| Existing category | `clearance` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-HBACART-S` (HBA cart, 1.9 ft), `G1-ECN` (endcap, 7.7 ft), `G2-ECN` (endcap, 13.4 ft), `G3-ECN` (endcap, 19.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-CLEAR-S-B01-S1` | `DISPLAY-CLEAR-S-B01` | bottom (S1, 0.47–1.51 ft) | 1.47×1.04 · 1024×724 · 1.413 | bulky leftover items (**Proposed**) | mixed packaging with clearance stickers | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `DISPLAY-CLEAR-S-B01-S1.jpg` |
| `DISPLAY-CLEAR-S-B01-S2` | `DISPLAY-CLEAR-S-B01` | lower-middle (S2, 1.67–2.71 ft) | 1.47×1.04 · 1024×724 · 1.413 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `DISPLAY-CLEAR-S-B01-S2.jpg` |
| `DISPLAY-CLEAR-S-B01-S3` | `DISPLAY-CLEAR-S-B01` | top (S3, 2.87–3.19 ft) | 1.47×0.32 · 1024×223 · 4.594 | small boxed items (**Proposed**) | mixed packaging with clearance stickers | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `DISPLAY-CLEAR-S-B01-S3.jpg` |
| `DISPLAY-CLEAR-S-B01-ALL` | `DISPLAY-CLEAR-S-B01` | whole bay (0.47–3.19 ft) | 1.47×2.72 · 553×1024 · 0.54 | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) | mixed packaging with clearance stickers | Full-bay straight-on composite of all 3 shelves; only used when one image should cover the bay.; status: placeholder; file `DISPLAY-CLEAR-S-B01-ALL.jpg` |

<a id="fixture-display-tier1-t1"></a>
### Fixture `DISPLAY-TIER1-T1` — tier table
Location: DISPLAY-TIER1 / side S; faces south (−y, toward the front/registers); spans x 28.1–28.1 ft, y 22.6–22.6 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 1". **Confirmed**

#### Bay `DISPLAY-TIER1-T1-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER1-T1-B01` |
| Fixture | `DISPLAY-TIER1-T1` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (1.08–1.69 ft above floor); bay center x=28.1, y=22.6 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER1-T2` (tier table, 1.4 ft), `DISPLAY-TIER1-T3` (tier table, 2.7 ft), `G4-ECS` (endcap, 4.1 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` (checkout rack, 5.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER1-T1-B01-S1` | `DISPLAY-TIER1-T1-B01` | bottom (S1, 1.08–1.69 ft) | 3.87×0.61 · 1024×161 · 6.344 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T1-B01-S1.jpg` |
| `DISPLAY-TIER1-T1-B01-ALL` | `DISPLAY-TIER1-T1-B01` | whole bay (1.08–1.69 ft) | 3.87×0.61 · 1024×161 · 6.344 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T1-B01-ALL.jpg` |

<a id="fixture-display-tier1-t2"></a>
### Fixture `DISPLAY-TIER1-T2` — tier table
Location: DISPLAY-TIER1 / side S; faces south (−y, toward the front/registers); spans x 28.1–28.1 ft, y 24.0–24.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 1". **Confirmed**

#### Bay `DISPLAY-TIER1-T2-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER1-T2-B01` |
| Fixture | `DISPLAY-TIER1-T2` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (1.83–2.44 ft above floor); bay center x=28.1, y=24.0 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER1-T1` (tier table, 1.4 ft), `DISPLAY-TIER1-T3` (tier table, 1.4 ft), `G4-ECS` (endcap, 2.8 ft), `G3-ECS` (endcap, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER1-T2-B01-S1` | `DISPLAY-TIER1-T2-B01` | bottom (S1, 1.83–2.44 ft) | 3.87×0.61 · 1024×161 · 6.344 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T2-B01-S1.jpg` |
| `DISPLAY-TIER1-T2-B01-ALL` | `DISPLAY-TIER1-T2-B01` | whole bay (1.83–2.44 ft) | 3.87×0.61 · 1024×161 · 6.344 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T2-B01-ALL.jpg` |

<a id="fixture-display-tier1-t3"></a>
### Fixture `DISPLAY-TIER1-T3` — tier table
Location: DISPLAY-TIER1 / side S; faces south (−y, toward the front/registers); spans x 28.1–28.1 ft, y 25.4–25.4 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 1". **Confirmed**

#### Bay `DISPLAY-TIER1-T3-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER1-T3-B01` |
| Fixture | `DISPLAY-TIER1-T3` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (2.58–3.19 ft above floor); bay center x=28.1, y=25.4 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER1-T2` (tier table, 1.4 ft), `G4-ECS` (endcap, 1.4 ft), `DISPLAY-TIER1-T1` (tier table, 2.7 ft), `G3-ECS` (endcap, 7.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER1-T3-B01-S1` | `DISPLAY-TIER1-T3-B01` | bottom (S1, 2.58–3.19 ft) | 3.87×0.61 · 1024×161 · 6.344 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T3-B01-S1.jpg` |
| `DISPLAY-TIER1-T3-B01-ALL` | `DISPLAY-TIER1-T3-B01` | whole bay (2.58–3.19 ft) | 3.87×0.61 · 1024×161 · 6.344 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER1-T3-B01-ALL.jpg` |

<a id="fixture-display-tier2-t1"></a>
### Fixture `DISPLAY-TIER2-T1` — tier table
Location: DISPLAY-TIER2 / side S; faces south (−y, toward the front/registers); spans x 41.5–41.5 ft, y 30.5–30.5 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 2". **Confirmed**

#### Bay `DISPLAY-TIER2-T1-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER2-T1-B01` |
| Fixture | `DISPLAY-TIER2-T1` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (1.08–1.69 ft above floor); bay center x=41.5, y=30.5 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dinner` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER2-T2` (tier table, 1.4 ft), `DISPLAY-TIER2-T3` (tier table, 2.8 ft), `G6-ECS` (endcap, 4.2 ft), `CHECKOUT-HERSHEY-N` (checkout rack, 5.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER2-T1-B01-S1` | `DISPLAY-TIER2-T1-B01` | bottom (S1, 1.08–1.69 ft) | 3.87×0.61 · 1024×161 · 6.344 | large packs (**Proposed**) | boxes | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T1-B01-S1.jpg` |
| `DISPLAY-TIER2-T1-B01-ALL` | `DISPLAY-TIER2-T1-B01` | whole bay (1.08–1.69 ft) | 3.87×0.61 · 1024×161 · 6.344 | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) | boxes | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T1-B01-ALL.jpg` |

<a id="fixture-display-tier2-t2"></a>
### Fixture `DISPLAY-TIER2-T2` — tier table
Location: DISPLAY-TIER2 / side S; faces south (−y, toward the front/registers); spans x 41.5–41.5 ft, y 31.9–31.9 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 2". **Confirmed**

#### Bay `DISPLAY-TIER2-T2-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER2-T2-B01` |
| Fixture | `DISPLAY-TIER2-T2` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (1.83–2.44 ft above floor); bay center x=41.5, y=31.9 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dinner` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER2-T1` (tier table, 1.4 ft), `DISPLAY-TIER2-T3` (tier table, 1.4 ft), `G6-ECS` (endcap, 2.8 ft), `CHECKOUT-HERSHEY-N` (checkout rack, 6.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER2-T2-B01-S1` | `DISPLAY-TIER2-T2-B01` | bottom (S1, 1.83–2.44 ft) | 3.87×0.61 · 1024×161 · 6.344 | large packs (**Proposed**) | boxes | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T2-B01-S1.jpg` |
| `DISPLAY-TIER2-T2-B01-ALL` | `DISPLAY-TIER2-T2-B01` | whole bay (1.83–2.44 ft) | 3.87×0.61 · 1024×161 · 6.344 | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) | boxes | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T2-B01-ALL.jpg` |

<a id="fixture-display-tier2-t3"></a>
### Fixture `DISPLAY-TIER2-T3` — tier table
Location: DISPLAY-TIER2 / side S; faces south (−y, toward the front/registers); spans x 41.5–41.5 ft, y 33.3–33.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan item label: "EC MAG TIER TABLE 2". **Confirmed**

#### Bay `DISPLAY-TIER2-T3-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `DISPLAY-TIER2-T3-B01` |
| Fixture | `DISPLAY-TIER2-T3` — tier table (**Confirmed**) |
| Area / aisle | DISPLAY-TIER2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.87 ft wide × 0.61 ft merchandised height (2.58–3.19 ft above floor); bay center x=41.5, y=33.3 ft |
| Shelf targets | 1 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dinner` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER2-T2` (tier table, 1.4 ft), `G6-ECS` (endcap, 1.4 ft), `DISPLAY-TIER2-T1` (tier table, 2.8 ft), `G7-ECS` (endcap, 7.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) |
| Note | This fixture already shows modeled 3D merchandise; its image targets are hidden until a custom image is assigned. |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `DISPLAY-TIER2-T3-B01-S1` | `DISPLAY-TIER2-T3-B01` | bottom (S1, 2.58–3.19 ft) | 3.87×0.61 · 1024×161 · 6.344 | large packs (**Proposed**) | boxes | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T3-B01-S1.jpg` |
| `DISPLAY-TIER2-T3-B01-ALL` | `DISPLAY-TIER2-T3-B01` | whole bay (2.58–3.19 ft) | 3.87×0.61 · 1024×161 · 6.344 | Tier table 2 ("EC MAG TIER TABLE 2"): dinner-related promo items. (**Proposed**) | boxes | Full-bay straight-on composite of all 1 shelves; only used when one image should cover the bay.; status: existing 3D merchandise (no image); file `DISPLAY-TIER2-T3-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-1-n"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-1 / side N; faces north (+y, toward the back wall); spans x 19.1–19.1 ft, y 17.2–17.2 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-1 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=19.1, y=17.2 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 4.3 ft), `G3-ECS` (endcap, 6.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | single snacks (**Inferred**) | small packs | 18–26 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | small packs | 18–26 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-1-s"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-1 / side S; faces south (−y, toward the front/registers); spans x 19.1–19.1 ft, y 15.6–15.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-1 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=19.1, y=15.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 4.3 ft), `CHECKOUT-IMP3-N` (checkout rack, 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-2-n"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-2 / side N; faces north (+y, toward the back wall); spans x 23.1–23.1 ft, y 17.2–17.2 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-2 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=23.1, y=17.2 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-2-s"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-2 / side S; faces south (−y, toward the front/registers); spans x 23.1–23.1 ft, y 15.6–15.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-2 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=23.1, y=15.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | single snacks (**Inferred**) | small packs | 18–26 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | small packs | 18–26 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-3-n"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-3 / side N; faces north (+y, toward the back wall); spans x 27.1–27.1 ft, y 17.2–17.2 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-3 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=27.1, y=17.2 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | single snacks (**Inferred**) | small packs | 18–26 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | small packs | 18–26 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-3-s"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-3 / side S; faces south (−y, toward the front/registers); spans x 27.1–27.1 ft, y 15.6–15.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-3 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=27.1, y=15.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-4-n"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-4 / side N; faces north (+y, toward the back wall); spans x 31.2–31.2 ft, y 17.2–17.2 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-4 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=31.2, y=17.2 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-4-s"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-4 / side S; faces south (−y, toward the front/registers); spans x 31.2–31.2 ft, y 15.6–15.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-4 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=31.2, y=15.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-3-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | single snacks (**Inferred**) | small packs | 18–26 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | small packs | 18–26 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-5-n"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-5 / side N; faces north (+y, toward the back wall); spans x 35.2–35.2 ft, y 17.2–17.2 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-5 · side N (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=35.2, y=17.2 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `impulse` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` (checkout rack, 1.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` (checkout rack, 4.3 ft), `CHECKOUT-RACK-W` (checkout rack, 4.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | single snacks (**Inferred**) | small packs | 18–26 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | small candy and lip balm (**Inferred**) | small packs | 18–26 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | small packs | 18–26 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Checkout impulse: gum, mints, lip balm, lighters and small snacks at register height. (**Inferred**) | small packs | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N-B01-ALL.jpg` |

<a id="fixture-checkout-queue-snack-gondola-5-s"></a>
### Fixture `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` — checkout rack
Location: CHECKOUT-QUEUE-SNACK-GONDOLA-5 / side S; faces south (−y, toward the front/registers); spans x 35.2–35.2 ft, y 15.6–15.6 ft (front wall y=0, back wall y≈66). **Confirmed**

#### Bay `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` |
| Fixture | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S` — checkout rack (**Confirmed**) |
| Area / aisle | CHECKOUT-QUEUE-SNACK-GONDOLA-5 · side S (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.72 ft wide × 3.62 ft merchandised height (0.52–4.14 ft above floor); bay center x=35.2, y=15.6 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candy` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 1.6 ft), `CHECKOUT-RACK-W` (checkout rack, 3.5 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-S` (checkout rack, 4.0 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` (checkout rack, 4.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S1` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` | bottom (S1, 0.52–1.26 ft) | 3.72×0.74 · 1024×204 · 5.027 | bagged sharing-size candy (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S1.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S2` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` | lower-middle (S2, 1.42–2.16 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S2.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S3` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` | lower-middle (S3, 2.32–3.06 ft) | 3.72×0.74 · 1024×204 · 5.027 | peg candy bags and chocolate bars (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S3.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S4` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` | top (S4, 3.22–4.14 ft) | 3.72×0.92 · 1024×253 · 4.043 | gum and mints (**Inferred**) | flow-wrapped bars, peg bags | 12–18 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-S4.jpg` |
| `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-ALL` | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01` | whole bay (0.52–4.14 ft) | 3.72×3.62 · 1024×996 · 1.028 | Candy: chocolate bars, peg-hung candy bags, gum and mints. (**Inferred**) | flow-wrapped bars, peg bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `CHECKOUT-QUEUE-SNACK-GONDOLA-5-S-B01-ALL.jpg` |

