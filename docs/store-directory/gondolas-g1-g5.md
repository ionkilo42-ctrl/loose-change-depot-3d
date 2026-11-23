# Gondolas G1–G5: Health, Beauty, Apparel, Electronics, Seasonal, Home Decor

[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)

**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.

## Fixtures in this file

- [`G1-ECN`](#fixture-g1-ecn) — endcap, 1 bay(s), 7 targets
- [`G1-ECS`](#fixture-g1-ecs) — endcap, 1 bay(s), 7 targets
- [`G2-ECN`](#fixture-g2-ecn) — endcap, 1 bay(s), 7 targets
- [`G2-ECS`](#fixture-g2-ecs) — endcap, 1 bay(s), 7 targets
- [`G3-ECN`](#fixture-g3-ecn) — endcap, 1 bay(s), 7 targets
- [`G3-ECS`](#fixture-g3-ecs) — endcap, 1 bay(s), 7 targets
- [`G4-ECN`](#fixture-g4-ecn) — endcap, 1 bay(s), 5 targets
- [`G4-ECS`](#fixture-g4-ecs) — endcap, 1 bay(s), 5 targets
- [`G5-ECN`](#fixture-g5-ecn) — endcap, 1 bay(s), 7 targets
- [`G5-ECS`](#fixture-g5-ecs) — endcap, 1 bay(s), 7 targets
- [`G1-W`](#fixture-g1-w) — gondola, 9 bay(s), 63 targets
- [`G1-E`](#fixture-g1-e) — gondola, 9 bay(s), 63 targets
- [`G2-W`](#fixture-g2-w) — gondola, 9 bay(s), 63 targets
- [`G2-E`](#fixture-g2-e) — gondola, 9 bay(s), 63 targets
- [`G3-W`](#fixture-g3-w) — gondola, 9 bay(s), 63 targets
- [`G3-E`](#fixture-g3-e) — gondola, 9 bay(s), 63 targets
- [`G4-W`](#fixture-g4-w) — gondola, 8 bay(s), 40 targets
- [`G4-E`](#fixture-g4-e) — gondola, 8 bay(s), 40 targets
- [`G5-W`](#fixture-g5-w) — gondola, 9 bay(s), 63 targets
- [`G5-E`](#fixture-g5-e) — gondola, 9 bay(s), 63 targets

<a id="fixture-g1-ecn"></a>
### Fixture `G1-ECN` — endcap
Location: G1 / side EC; faces north (+y, toward the back wall); spans x 7.9–7.9 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC HBA". **Confirmed**

#### Bay `G1-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-ECN-B01` |
| Fixture | `G1-ECN` — endcap (**Confirmed**) |
| Area / aisle | G1 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=7.9, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `HBA` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-ECN` (endcap, 6.7 ft), `DISPLAY-CLEAR-S` (clearance cart, 7.7 ft), `DISPLAY-HBACART-S` (HBA cart, 9.2 ft), `G3-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Health & beauty promotional endcap: featured personal-care items such as body wash, lotion, travel sizes and value multipacks, facing out in blocks by brand. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-ECN-B01-S1` | `G1-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | value multipacks and larger pump bottles (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-ECN-B01-S1.jpg` |
| `G1-ECN-B01-S2` | `G1-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | featured body wash, lotion and shampoo bottles in colorful brand blocks (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECN-B01-S2.jpg` |
| `G1-ECN-B01-S3` | `G1-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | featured body wash, lotion and shampoo bottles in colorful brand blocks (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECN-B01-S3.jpg` |
| `G1-ECN-B01-S4` | `G1-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | featured body wash, lotion and shampoo bottles in colorful brand blocks (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECN-B01-S4.jpg` |
| `G1-ECN-B01-S5` | `G1-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | featured body wash, lotion and shampoo bottles in colorful brand blocks (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECN-B01-S5.jpg` |
| `G1-ECN-B01-S6` | `G1-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | travel-size toiletries and small boxed items (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-ECN-B01-S6.jpg` |
| `G1-ECN-B01-ALL` | `G1-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Health & beauty promotional endcap: featured personal-care items such as body wash, lotion, travel sizes and value multipacks, facing out in blocks by brand. (**Proposed**) | plastic bottles (round and oval), pump dispensers, small cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-ECN-B01-ALL.jpg` |

<a id="fixture-g1-ecs"></a>
### Fixture `G1-ECS` — endcap
Location: G1 / side EC; faces south (−y, toward the front/registers); spans x 7.9–7.9 ft, y 22.8–22.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC BEAUTY". **Confirmed**

#### Bay `G1-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-ECS-B01` |
| Fixture | `G1-ECS` — endcap (**Confirmed**) |
| Area / aisle | G1 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=7.9, y=22.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `beauty` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-SH2-E` (checkout cooler, 5.4 ft), `G2-ECS` (endcap, 6.7 ft), `CHECKOUT-SH1-E` (checkout cooler, 7.3 ft), `CHECKOUT-DVD2-E` (checkout rack, 10.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Beauty endcap ("EC BEAUTY"): nail polish, lip products, makeup sponges, cosmetic bags and seasonal beauty gift sets, mostly on peg hooks and small trays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-ECS-B01-S1` | `G1-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | bagged cotton rounds, larger gift sets in clear clamshells (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-ECS-B01-S1.jpg` |
| `G1-ECS-B01-S2` | `G1-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded nail polish, lip balm and makeup tools on pegs (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECS-B01-S2.jpg` |
| `G1-ECS-B01-S3` | `G1-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded nail polish, lip balm and makeup tools on pegs (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECS-B01-S3.jpg` |
| `G1-ECS-B01-S4` | `G1-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded nail polish, lip balm and makeup tools on pegs (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECS-B01-S4.jpg` |
| `G1-ECS-B01-S5` | `G1-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded nail polish, lip balm and makeup tools on pegs (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-ECS-B01-S5.jpg` |
| `G1-ECS-B01-S6` | `G1-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed beauty gift sets and cosmetic bags (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | 11–17 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-ECS-B01-S6.jpg` |
| `G1-ECS-B01-ALL` | `G1-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Beauty endcap ("EC BEAUTY"): nail polish, lip products, makeup sponges, cosmetic bags and seasonal beauty gift sets, mostly on peg hooks and small trays. (**Inferred**) | blister cards, small glass/plastic bottles, clamshells | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-ECS-B01-ALL.jpg` |

<a id="fixture-g2-ecn"></a>
### Fixture `G2-ECN` — endcap
Location: G2 / side EC; faces north (+y, toward the back wall); spans x 14.6–14.6 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC COTTON". **Confirmed**

#### Bay `G2-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-ECN-B01` |
| Fixture | `G2-ECN` — endcap (**Confirmed**) |
| Area / aisle | G2 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=14.6, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cotton` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-ECN` (endcap, 6.7 ft), `G1-ECN` (endcap, 6.7 ft), `DISPLAY-CLEAR-S` (clearance cart, 13.4 ft), `G4-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cotton endcap ("EC COTTON"): cotton swabs, cotton balls and rounds in clear bags and cylinder tubs, white-and-blue packaging, densely faced. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-ECN-B01-S1` | `G2-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | large value-size bags and multi-packs (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-ECN-B01-S1.jpg` |
| `G2-ECN-B01-S2` | `G2-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | cotton balls and rounds in clear bags (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECN-B01-S2.jpg` |
| `G2-ECN-B01-S3` | `G2-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | cotton balls and rounds in clear bags (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECN-B01-S3.jpg` |
| `G2-ECN-B01-S4` | `G2-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | cotton balls and rounds in clear bags (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECN-B01-S4.jpg` |
| `G2-ECN-B01-S5` | `G2-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | cotton balls and rounds in clear bags (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECN-B01-S5.jpg` |
| `G2-ECN-B01-S6` | `G2-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | cotton swab boxes and small tubs (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-ECN-B01-S6.jpg` |
| `G2-ECN-B01-ALL` | `G2-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Cotton endcap ("EC COTTON"): cotton swabs, cotton balls and rounds in clear bags and cylinder tubs, white-and-blue packaging, densely faced. (**Inferred**) | clear poly bags, plastic tubs, paperboard swab boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-ECN-B01-ALL.jpg` |

<a id="fixture-g2-ecs"></a>
### Fixture `G2-ECS` — endcap
Location: G2 / side EC; faces south (−y, toward the front/registers); spans x 14.6–14.6 ft, y 22.8–22.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG WELL BEING". **Confirmed**

#### Bay `G2-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-ECS-B01` |
| Fixture | `G2-ECS` — endcap (**Confirmed**) |
| Area / aisle | G2 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=14.6, y=22.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `nutritional` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-ECS` (endcap, 6.7 ft), `G1-ECS` (endcap, 6.7 ft), `CHECKOUT-SH2-E` (checkout cooler, 6.8 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` (checkout rack, 7.1 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-ECS-B01-S1` | `G2-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | larger multi-pack cases of nutrition shakes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-ECS-B01-S1.jpg` |
| `G2-ECS-B01-S2` | `G2-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECS-B01-S2.jpg` |
| `G2-ECS-B01-S3` | `G2-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECS-B01-S3.jpg` |
| `G2-ECS-B01-S4` | `G2-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECS-B01-S4.jpg` |
| `G2-ECS-B01-S5` | `G2-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-ECS-B01-S5.jpg` |
| `G2-ECS-B01-S6` | `G2-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | vitamin and supplement bottles in white/amber plastic (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-ECS-B01-S6.jpg` |
| `G2-ECS-B01-ALL` | `G2-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-ECS-B01-ALL.jpg` |

<a id="fixture-g3-ecn"></a>
### Fixture `G3-ECN` — endcap
Location: G3 / side EC; faces north (+y, toward the back wall); spans x 21.4–21.4 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC READERS". **Confirmed**

#### Bay `G3-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-ECN-B01` |
| Fixture | `G3-ECN` — endcap (**Confirmed**) |
| Area / aisle | G3 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=21.4, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `reading glasses` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-ECN` (endcap, 6.7 ft), `G2-ECN` (endcap, 6.7 ft), `G5-ECN` (endcap, 13.4 ft), `G1-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Reading-glasses spinner/endcap ("EC READERS"): readers hung on peg strips by diopter strength, with a mirror strip and small cases. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-ECN-B01-S1` | `G3-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | multi-pack readers and eyeglass cases (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-ECN-B01-S1.jpg` |
| `G3-ECN-B01-S2` | `G3-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | single readers on clear plastic hangers in vertical strength columns (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECN-B01-S2.jpg` |
| `G3-ECN-B01-S3` | `G3-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | single readers on clear plastic hangers in vertical strength columns (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECN-B01-S3.jpg` |
| `G3-ECN-B01-S4` | `G3-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | single readers on clear plastic hangers in vertical strength columns (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECN-B01-S4.jpg` |
| `G3-ECN-B01-S5` | `G3-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | single readers on clear plastic hangers in vertical strength columns (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECN-B01-S5.jpg` |
| `G3-ECN-B01-S6` | `G3-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed blue-light and premium readers (**Inferred**) | clear hang tags, small soft cases | 11–17 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-ECN-B01-S6.jpg` |
| `G3-ECN-B01-ALL` | `G3-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Reading-glasses spinner/endcap ("EC READERS"): readers hung on peg strips by diopter strength, with a mirror strip and small cases. (**Inferred**) | clear hang tags, small soft cases | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-ECN-B01-ALL.jpg` |

<a id="fixture-g3-ecs"></a>
### Fixture `G3-ECS` — endcap
Location: G3 / side EC; faces south (−y, toward the front/registers); spans x 21.4–21.4 ft, y 22.8–22.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC PREPAID CARDS". **Confirmed**

#### Bay `G3-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-ECS-B01` |
| Fixture | `G3-ECS` — endcap (**Confirmed**) |
| Area / aisle | G3 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=21.4, y=22.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `prepaid cards` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-2-N` (checkout rack, 5.8 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-1-N` (checkout rack, 6.0 ft), `DISPLAY-TIER1-T1` (tier table, 6.7 ft), `G2-ECS` (endcap, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Prepaid/gift card endcap ("EC PREPAID CARDS"): hanging gift cards for retailers, restaurants, streaming and prepaid debit/phone cards in columns. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-ECS-B01-S1` | `G3-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | prepaid wireless and debit card packs (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-ECS-B01-S1.jpg` |
| `G3-ECS-B01-S2` | `G3-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift cards on pegs in tight vertical columns (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECS-B01-S2.jpg` |
| `G3-ECS-B01-S3` | `G3-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift cards on pegs in tight vertical columns (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECS-B01-S3.jpg` |
| `G3-ECS-B01-S4` | `G3-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift cards on pegs in tight vertical columns (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECS-B01-S4.jpg` |
| `G3-ECS-B01-S5` | `G3-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift cards on pegs in tight vertical columns (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-ECS-B01-S5.jpg` |
| `G3-ECS-B01-S6` | `G3-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | brand header strips and phone-card packs (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | 11–17 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-ECS-B01-S6.jpg` |
| `G3-ECS-B01-ALL` | `G3-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Prepaid/gift card endcap ("EC PREPAID CARDS"): hanging gift cards for retailers, restaurants, streaming and prepaid debit/phone cards in columns. (**Inferred**) | credit-card-size cards on cardboard carriers with hang holes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-ECS-B01-ALL.jpg` |

<a id="fixture-g4-ecn"></a>
### Fixture `G4-ECN` — endcap
Location: G4 / side EC; faces north (+y, toward the back wall); spans x 28.1–28.1 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 10". **Confirmed**

#### Bay `G4-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-ECN-B01` |
| Fixture | `G4-ECN` — endcap (**Confirmed**) |
| Area / aisle | G4 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=28.1, y=61.3 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-ECN` (endcap, 6.7 ft), `G5-ECN` (endcap, 6.7 ft), `G2-ECN` (endcap, 13.4 ft), `G6-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-ECN-B01-S1` | `G4-ECN-B01` | bottom (S1, 0.52–1.51 ft) | 2.40×0.99 · 1024×422 · 2.424 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-ECN-B01-S1.jpg` |
| `G4-ECN-B01-S2` | `G4-ECN-B01` | lower-middle (S2, 1.67–2.66 ft) | 2.40×0.99 · 1024×422 · 2.424 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-ECN-B01-S2.jpg` |
| `G4-ECN-B01-S3` | `G4-ECN-B01` | lower-middle (S3, 2.82–3.76 ft) | 2.40×0.94 · 1024×401 · 2.553 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-ECN-B01-S3.jpg` |
| `G4-ECN-B01-S4` | `G4-ECN-B01` | top (S4, 3.92–4.79 ft) | 2.40×0.87 · 1024×371 · 2.759 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-ECN-B01-S4.jpg` |
| `G4-ECN-B01-ALL` | `G4-ECN-B01` | whole bay (0.52–4.79 ft) | 2.40×4.27 · 576×1024 · 0.562 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-ECN-B01-ALL.jpg` |

<a id="fixture-g4-ecs"></a>
### Fixture `G4-ECS` — endcap
Location: G4 / side EC; faces south (−y, toward the front/registers); spans x 28.1–28.1 ft, y 26.8–26.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG TIER TABLE 1". **Confirmed**

#### Bay `G4-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-ECS-B01` |
| Fixture | `G4-ECS` — endcap (**Confirmed**) |
| Area / aisle | G4 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=28.1, y=26.8 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER1-T3` (tier table, 1.4 ft), `DISPLAY-TIER1-T2` (tier table, 2.8 ft), `DISPLAY-TIER1-T1` (tier table, 4.1 ft), `G3-ECS` (endcap, 7.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-ECS-B01-S1` | `G4-ECS-B01` | bottom (S1, 0.52–1.51 ft) | 2.40×0.99 · 1024×422 · 2.424 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-ECS-B01-S1.jpg` |
| `G4-ECS-B01-S2` | `G4-ECS-B01` | lower-middle (S2, 1.67–2.66 ft) | 2.40×0.99 · 1024×422 · 2.424 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-ECS-B01-S2.jpg` |
| `G4-ECS-B01-S3` | `G4-ECS-B01` | lower-middle (S3, 2.82–3.76 ft) | 2.40×0.94 · 1024×401 · 2.553 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-ECS-B01-S3.jpg` |
| `G4-ECS-B01-S4` | `G4-ECS-B01` | top (S4, 3.92–4.79 ft) | 2.40×0.87 · 1024×371 · 2.759 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-ECS-B01-S4.jpg` |
| `G4-ECS-B01-ALL` | `G4-ECS-B01` | whole bay (0.52–4.79 ft) | 2.40×4.27 · 576×1024 · 0.562 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-ECS-B01-ALL.jpg` |

<a id="fixture-g5-ecn"></a>
### Fixture `G5-ECN` — endcap
Location: G5 / side EC; faces north (+y, toward the back wall); spans x 34.8–34.8 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC TABLETOP/KITCHEN DOMESTICS". **Confirmed**

#### Bay `G5-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-ECN-B01` |
| Fixture | `G5-ECN` — endcap (**Confirmed**) |
| Area / aisle | G5 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=34.8, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `kitchen` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-ECN` (endcap, 6.7 ft), `G6-ECN` (endcap, 6.7 ft), `G3-ECN` (endcap, 13.4 ft), `G7-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-ECN-B01-S1` | `G5-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | mixing bowls, colanders and stacked plasticware (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-ECN-B01-S1.jpg` |
| `G5-ECN-B01-S2` | `G5-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECN-B01-S2.jpg` |
| `G5-ECN-B01-S3` | `G5-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECN-B01-S3.jpg` |
| `G5-ECN-B01-S4` | `G5-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECN-B01-S4.jpg` |
| `G5-ECN-B01-S5` | `G5-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECN-B01-S5.jpg` |
| `G5-ECN-B01-S6` | `G5-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed glassware and mugs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-ECN-B01-S6.jpg` |
| `G5-ECN-B01-ALL` | `G5-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-ECN-B01-ALL.jpg` |

<a id="fixture-g5-ecs"></a>
### Fixture `G5-ECS` — endcap
Location: G5 / side EC; faces south (−y, toward the front/registers); spans x 34.8–34.8 ft, y 22.8–22.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC BATTERIES/PHONE ACC". **Confirmed**

#### Bay `G5-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-ECS-B01` |
| Fixture | `G5-ECS` — endcap (**Confirmed**) |
| Area / aisle | G5 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=34.8, y=22.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `batteries/phone` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `CHECKOUT-QUEUE-SNACK-GONDOLA-5-N` (checkout rack, 5.6 ft), `CHECKOUT-QUEUE-SNACK-GONDOLA-4-N` (checkout rack, 6.6 ft), `DISPLAY-TIER1-T1` (tier table, 6.7 ft), `DISPLAY-TIER1-T2` (tier table, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Batteries and phone accessories endcap ("EC BATTERIES/PHONE ACC"): alkaline battery packs (copper/black and silver/blue packaging), chargers, cables and earbuds on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-ECS-B01-S1` | `G5-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | bulk battery packs and power banks (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-ECS-B01-S1.jpg` |
| `G5-ECS-B01-S2` | `G5-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | AA/AAA battery carded packs in dense pegged rows (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECS-B01-S2.jpg` |
| `G5-ECS-B01-S3` | `G5-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | AA/AAA battery carded packs in dense pegged rows (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECS-B01-S3.jpg` |
| `G5-ECS-B01-S4` | `G5-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | AA/AAA battery carded packs in dense pegged rows (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECS-B01-S4.jpg` |
| `G5-ECS-B01-S5` | `G5-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | AA/AAA battery carded packs in dense pegged rows (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-ECS-B01-S5.jpg` |
| `G5-ECS-B01-S6` | `G5-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | phone cases, wall chargers in clamshells (**Inferred**) | blister cards, clamshells, small boxes | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-ECS-B01-S6.jpg` |
| `G5-ECS-B01-ALL` | `G5-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Batteries and phone accessories endcap ("EC BATTERIES/PHONE ACC"): alkaline battery packs (copper/black and silver/blue packaging), chargers, cables and earbuds on pegs. (**Inferred**) | blister cards, clamshells, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-ECS-B01-ALL.jpg` |

<a id="fixture-g1-w"></a>
### Fixture `G1-W` — gondola
Location: G1 / side W; faces west (−x, toward the left/HBA wall); spans x 6.7–6.7 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Skin care (8 ft); Textured hair (8 ft); Hair care/Hair color (12 ft); Hair appliance/Travel (4 ft); Hair accessories (4 ft). **Confirmed**

#### Bay `G1-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B01` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `skin care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Skin care: lotions, facial cleansers, moisturizers and sunscreen. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B01-S1` | `G1-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large family-size lotion (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B01-S1.jpg` |
| `G1-W-B01-S2` | `G1-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B01-S2.jpg` |
| `G1-W-B01-S3` | `G1-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B01-S3.jpg` |
| `G1-W-B01-S4` | `G1-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B01-S4.jpg` |
| `G1-W-B01-S5` | `G1-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B01-S5.jpg` |
| `G1-W-B01-S6` | `G1-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small facial-care tubes and jars (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B01-S6.jpg` |
| `G1-W-B01-ALL` | `G1-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Skin care: lotions, facial cleansers, moisturizers and sunscreen. (**Inferred**) | tubes, pumps, jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B01-ALL.jpg` |

#### Bay `G1-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B02` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `skin care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Skin care: lotions, facial cleansers, moisturizers and sunscreen. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B02-S1` | `G1-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large family-size lotion (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B02-S1.jpg` |
| `G1-W-B02-S2` | `G1-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B02-S2.jpg` |
| `G1-W-B02-S3` | `G1-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B02-S3.jpg` |
| `G1-W-B02-S4` | `G1-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B02-S4.jpg` |
| `G1-W-B02-S5` | `G1-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | lotion bottles with pumps (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B02-S5.jpg` |
| `G1-W-B02-S6` | `G1-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small facial-care tubes and jars (**Inferred**) | tubes, pumps, jars | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B02-S6.jpg` |
| `G1-W-B02-ALL` | `G1-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Skin care: lotions, facial cleansers, moisturizers and sunscreen. (**Inferred**) | tubes, pumps, jars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B02-ALL.jpg` |

#### Bay `G1-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B03` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `textured hair` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Textured hair care: curl creams, edge controls, hair oils, relaxer kits and leave-in conditioners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B03-S1` | `G1-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | relaxer kits and big conditioner tubs (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B03-S1.jpg` |
| `G1-W-B03-S2` | `G1-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B03-S2.jpg` |
| `G1-W-B03-S3` | `G1-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B03-S3.jpg` |
| `G1-W-B03-S4` | `G1-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B03-S4.jpg` |
| `G1-W-B03-S5` | `G1-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B03-S5.jpg` |
| `G1-W-B03-S6` | `G1-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small jars of edge control and gels (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B03-S6.jpg` |
| `G1-W-B03-ALL` | `G1-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Textured hair care: curl creams, edge controls, hair oils, relaxer kits and leave-in conditioners. (**Inferred**) | jars, tubs, bottles, boxed kits | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B03-ALL.jpg` |

#### Bay `G1-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B04` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `textured hair` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Textured hair care: curl creams, edge controls, hair oils, relaxer kits and leave-in conditioners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B04-S1` | `G1-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | relaxer kits and big conditioner tubs (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B04-S1.jpg` |
| `G1-W-B04-S2` | `G1-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B04-S2.jpg` |
| `G1-W-B04-S3` | `G1-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B04-S3.jpg` |
| `G1-W-B04-S4` | `G1-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B04-S4.jpg` |
| `G1-W-B04-S5` | `G1-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | curl cream tubs and oil bottles (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B04-S5.jpg` |
| `G1-W-B04-S6` | `G1-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small jars of edge control and gels (**Inferred**) | jars, tubs, bottles, boxed kits | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B04-S6.jpg` |
| `G1-W-B04-ALL` | `G1-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Textured hair care: curl creams, edge controls, hair oils, relaxer kits and leave-in conditioners. (**Inferred**) | jars, tubs, bottles, boxed kits | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B04-ALL.jpg` |

#### Bay `G1-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B05` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hair care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B05-S1` | `G1-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large value-size bottles (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B05-S1.jpg` |
| `G1-W-B05-S2` | `G1-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B05-S2.jpg` |
| `G1-W-B05-S3` | `G1-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B05-S3.jpg` |
| `G1-W-B05-S4` | `G1-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B05-S4.jpg` |
| `G1-W-B05-S5` | `G1-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B05-S5.jpg` |
| `G1-W-B05-S6` | `G1-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed hair color kits (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B05-S6.jpg` |
| `G1-W-B05-ALL` | `G1-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) | tall plastic bottles, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B05-ALL.jpg` |

#### Bay `G1-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B06` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hair care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B06-S1` | `G1-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large value-size bottles (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B06-S1.jpg` |
| `G1-W-B06-S2` | `G1-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B06-S2.jpg` |
| `G1-W-B06-S3` | `G1-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B06-S3.jpg` |
| `G1-W-B06-S4` | `G1-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B06-S4.jpg` |
| `G1-W-B06-S5` | `G1-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B06-S5.jpg` |
| `G1-W-B06-S6` | `G1-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed hair color kits (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B06-S6.jpg` |
| `G1-W-B06-ALL` | `G1-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) | tall plastic bottles, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B06-ALL.jpg` |

#### Bay `G1-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B07` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hair care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B07-S1` | `G1-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large value-size bottles (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B07-S1.jpg` |
| `G1-W-B07-S2` | `G1-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B07-S2.jpg` |
| `G1-W-B07-S3` | `G1-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B07-S3.jpg` |
| `G1-W-B07-S4` | `G1-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B07-S4.jpg` |
| `G1-W-B07-S5` | `G1-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | shampoo and conditioner bottles in brand blocks (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B07-S5.jpg` |
| `G1-W-B07-S6` | `G1-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed hair color kits (**Inferred**) | tall plastic bottles, cartons | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B07-S6.jpg` |
| `G1-W-B07-ALL` | `G1-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hair care and hair color: shampoo and conditioner bottles, styling products and boxed hair color. (**Inferred**) | tall plastic bottles, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B07-ALL.jpg` |

#### Bay `G1-W-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B08` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hair appliances` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hair appliances and travel: hair dryers, flat irons and travel-size toiletries. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B08-S1` | `G1-W-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed hair dryers (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B08-S1.jpg` |
| `G1-W-B08-S2` | `G1-W-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed curling irons and flat irons (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B08-S2.jpg` |
| `G1-W-B08-S3` | `G1-W-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed curling irons and flat irons (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B08-S3.jpg` |
| `G1-W-B08-S4` | `G1-W-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed curling irons and flat irons (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B08-S4.jpg` |
| `G1-W-B08-S5` | `G1-W-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed curling irons and flat irons (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B08-S5.jpg` |
| `G1-W-B08-S6` | `G1-W-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | travel-size bottles (**Inferred**) | printed boxes, tiny bottles | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B08-S6.jpg` |
| `G1-W-B08-ALL` | `G1-W-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hair appliances and travel: hair dryers, flat irons and travel-size toiletries. (**Inferred**) | printed boxes, tiny bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B08-ALL.jpg` |

#### Bay `G1-W-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-W-B09` |
| Fixture | `G1-W` — gondola (**Confirmed**) |
| Area / aisle | G1 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=6.7, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hair accessories` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-E` (gondola, 2.5 ft), `Left_wall-` (wall shelving, 6.6 ft), `G2-W` (gondola, 6.7 ft), `G2-E` (gondola, 9.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hair accessories: elastics, clips, headbands and brushes on peg hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-W-B09-S1` | `G1-W-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger brush sets (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-W-B09-S1.jpg` |
| `G1-W-B09-S2` | `G1-W-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded elastics and clips (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B09-S2.jpg` |
| `G1-W-B09-S3` | `G1-W-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded elastics and clips (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B09-S3.jpg` |
| `G1-W-B09-S4` | `G1-W-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded elastics and clips (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B09-S4.jpg` |
| `G1-W-B09-S5` | `G1-W-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded elastics and clips (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-W-B09-S5.jpg` |
| `G1-W-B09-S6` | `G1-W-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | brushes and combs (**Inferred**) | blister cards, small header bags | 18–28 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-W-B09-S6.jpg` |
| `G1-W-B09-ALL` | `G1-W-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hair accessories: elastics, clips, headbands and brushes on peg hooks. (**Inferred**) | blister cards, small header bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-W-B09-ALL.jpg` |

<a id="fixture-g1-e"></a>
### Fixture `G1-E` — gondola
Location: G1 / side E; faces east (+x, toward the right/cooler wall); spans x 9.2–9.2 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Medicines/Medicine accessories (16 ft); Cough-cold (12 ft); First aid (8 ft). **Confirmed**

#### Bay `G1-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B01` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `medicine` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B01-S1` | `G1-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bottles of liquid antacid and value-size medicine (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B01-S1.jpg` |
| `G1-E-B01-S2` | `G1-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B01-S2.jpg` |
| `G1-E-B01-S3` | `G1-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B01-S3.jpg` |
| `G1-E-B01-S4` | `G1-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B01-S4.jpg` |
| `G1-E-B01-S5` | `G1-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B01-S5.jpg` |
| `G1-E-B01-S6` | `G1-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small blister-packed accessories (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B01-S6.jpg` |
| `G1-E-B01-ALL` | `G1-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) | small cartons, white bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B01-ALL.jpg` |

#### Bay `G1-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B02` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `medicine` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B02-S1` | `G1-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bottles of liquid antacid and value-size medicine (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B02-S1.jpg` |
| `G1-E-B02-S2` | `G1-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B02-S2.jpg` |
| `G1-E-B02-S3` | `G1-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B02-S3.jpg` |
| `G1-E-B02-S4` | `G1-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B02-S4.jpg` |
| `G1-E-B02-S5` | `G1-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B02-S5.jpg` |
| `G1-E-B02-S6` | `G1-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small blister-packed accessories (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B02-S6.jpg` |
| `G1-E-B02-ALL` | `G1-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) | small cartons, white bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B02-ALL.jpg` |

#### Bay `G1-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B03` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `medicine` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B03-S1` | `G1-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bottles of liquid antacid and value-size medicine (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B03-S1.jpg` |
| `G1-E-B03-S2` | `G1-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B03-S2.jpg` |
| `G1-E-B03-S3` | `G1-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B03-S3.jpg` |
| `G1-E-B03-S4` | `G1-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B03-S4.jpg` |
| `G1-E-B03-S5` | `G1-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B03-S5.jpg` |
| `G1-E-B03-S6` | `G1-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small blister-packed accessories (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B03-S6.jpg` |
| `G1-E-B03-ALL` | `G1-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) | small cartons, white bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B03-ALL.jpg` |

#### Bay `G1-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B04` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `medicine` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B04-S1` | `G1-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bottles of liquid antacid and value-size medicine (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B04-S1.jpg` |
| `G1-E-B04-S2` | `G1-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B04-S2.jpg` |
| `G1-E-B04-S3` | `G1-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B04-S3.jpg` |
| `G1-E-B04-S4` | `G1-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B04-S4.jpg` |
| `G1-E-B04-S5` | `G1-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pain reliever and allergy boxes faced in tight rows (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B04-S5.jpg` |
| `G1-E-B04-S6` | `G1-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small blister-packed accessories (**Inferred**) | small cartons, white bottles | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B04-S6.jpg` |
| `G1-E-B04-ALL` | `G1-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Medicines and medicine accessories: pain reliever bottles, antacids, allergy tablets, sleep aids and pill organizers. (**Inferred**) | small cartons, white bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B04-ALL.jpg` |

#### Bay `G1-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B05` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cough-cold` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B05-S1` | `G1-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value bottles and multi-symptom kits (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B05-S1.jpg` |
| `G1-E-B05-S2` | `G1-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B05-S2.jpg` |
| `G1-E-B05-S3` | `G1-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B05-S3.jpg` |
| `G1-E-B05-S4` | `G1-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B05-S4.jpg` |
| `G1-E-B05-S5` | `G1-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B05-S5.jpg` |
| `G1-E-B05-S6` | `G1-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cough-drop bags and nasal sprays (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B05-S6.jpg` |
| `G1-E-B05-ALL` | `G1-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) | small cartons, amber bottles, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B05-ALL.jpg` |

#### Bay `G1-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B06` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cough-cold` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B06-S1` | `G1-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value bottles and multi-symptom kits (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B06-S1.jpg` |
| `G1-E-B06-S2` | `G1-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B06-S2.jpg` |
| `G1-E-B06-S3` | `G1-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B06-S3.jpg` |
| `G1-E-B06-S4` | `G1-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B06-S4.jpg` |
| `G1-E-B06-S5` | `G1-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B06-S5.jpg` |
| `G1-E-B06-S6` | `G1-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cough-drop bags and nasal sprays (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B06-S6.jpg` |
| `G1-E-B06-ALL` | `G1-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) | small cartons, amber bottles, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B06-ALL.jpg` |

#### Bay `G1-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B07` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cough-cold` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B07-S1` | `G1-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value bottles and multi-symptom kits (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B07-S1.jpg` |
| `G1-E-B07-S2` | `G1-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B07-S2.jpg` |
| `G1-E-B07-S3` | `G1-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B07-S3.jpg` |
| `G1-E-B07-S4` | `G1-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B07-S4.jpg` |
| `G1-E-B07-S5` | `G1-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | cold-medicine boxes and syrup bottles (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B07-S5.jpg` |
| `G1-E-B07-S6` | `G1-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cough-drop bags and nasal sprays (**Inferred**) | small cartons, amber bottles, bags | 15–23 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B07-S6.jpg` |
| `G1-E-B07-ALL` | `G1-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cough and cold: cold-medicine boxes, cough syrup bottles, cough drops and nasal sprays. (**Inferred**) | small cartons, amber bottles, bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B07-ALL.jpg` |

#### Bay `G1-E-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B08` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `first aid` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | First aid: adhesive bandage boxes, gauze, antiseptic, hydrogen peroxide and wraps. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B08-S1` | `G1-E-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | peroxide and alcohol bottles (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B08-S1.jpg` |
| `G1-E-B08-S2` | `G1-E-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B08-S2.jpg` |
| `G1-E-B08-S3` | `G1-E-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B08-S3.jpg` |
| `G1-E-B08-S4` | `G1-E-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B08-S4.jpg` |
| `G1-E-B08-S5` | `G1-E-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B08-S5.jpg` |
| `G1-E-B08-S6` | `G1-E-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bandage boxes and ointments (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B08-S6.jpg` |
| `G1-E-B08-ALL` | `G1-E-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | First aid: adhesive bandage boxes, gauze, antiseptic, hydrogen peroxide and wraps. (**Inferred**) | cartons, brown/clear bottles, tubes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B08-ALL.jpg` |

#### Bay `G1-E-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G1-E-B09` |
| Fixture | `G1-E` — gondola (**Confirmed**) |
| Area / aisle | G1 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=9.2, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `first aid` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G1-W` (gondola, 2.5 ft), `G2-W` (gondola, 4.2 ft), `G2-E` (gondola, 6.7 ft), `Left_wall-` (wall shelving, 8.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | First aid: adhesive bandage boxes, gauze, antiseptic, hydrogen peroxide and wraps. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G1-E-B09-S1` | `G1-E-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | peroxide and alcohol bottles (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G1-E-B09-S1.jpg` |
| `G1-E-B09-S2` | `G1-E-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B09-S2.jpg` |
| `G1-E-B09-S3` | `G1-E-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B09-S3.jpg` |
| `G1-E-B09-S4` | `G1-E-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B09-S4.jpg` |
| `G1-E-B09-S5` | `G1-E-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | larger bandage boxes and gauze (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G1-E-B09-S5.jpg` |
| `G1-E-B09-S6` | `G1-E-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bandage boxes and ointments (**Inferred**) | cartons, brown/clear bottles, tubes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G1-E-B09-S6.jpg` |
| `G1-E-B09-ALL` | `G1-E-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | First aid: adhesive bandage boxes, gauze, antiseptic, hydrogen peroxide and wraps. (**Inferred**) | cartons, brown/clear bottles, tubes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G1-E-B09-ALL.jpg` |

<a id="fixture-g2-w"></a>
### Fixture `G2-W` — gondola
Location: G2 / side W; faces west (−x, toward the left/HBA wall); spans x 13.4–13.4 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Nutritional (12 ft); Foot care (4 ft); Adult incontinence (12 ft); Feminine hygiene (8 ft). **Confirmed**

#### Bay `G2-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B01` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `nutritional` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B01-S1` | `G2-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-pack cases of nutrition shakes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B01-S1.jpg` |
| `G2-W-B01-S2` | `G2-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B01-S2.jpg` |
| `G2-W-B01-S3` | `G2-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B01-S3.jpg` |
| `G2-W-B01-S4` | `G2-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B01-S4.jpg` |
| `G2-W-B01-S5` | `G2-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B01-S5.jpg` |
| `G2-W-B01-S6` | `G2-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | vitamin and supplement bottles in white/amber plastic (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B01-S6.jpg` |
| `G2-W-B01-ALL` | `G2-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B01-ALL.jpg` |

#### Bay `G2-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B02` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `nutritional` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B02-S1` | `G2-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-pack cases of nutrition shakes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B02-S1.jpg` |
| `G2-W-B02-S2` | `G2-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B02-S2.jpg` |
| `G2-W-B02-S3` | `G2-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B02-S3.jpg` |
| `G2-W-B02-S4` | `G2-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B02-S4.jpg` |
| `G2-W-B02-S5` | `G2-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B02-S5.jpg` |
| `G2-W-B02-S6` | `G2-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | vitamin and supplement bottles in white/amber plastic (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B02-S6.jpg` |
| `G2-W-B02-ALL` | `G2-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B02-ALL.jpg` |

#### Bay `G2-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B03` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `nutritional` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B03-S1` | `G2-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-pack cases of nutrition shakes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B03-S1.jpg` |
| `G2-W-B03-S2` | `G2-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B03-S2.jpg` |
| `G2-W-B03-S3` | `G2-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B03-S3.jpg` |
| `G2-W-B03-S4` | `G2-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B03-S4.jpg` |
| `G2-W-B03-S5` | `G2-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | protein shake 4-6 packs in shrink-wrapped cartons, nutrition bar boxes (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B03-S5.jpg` |
| `G2-W-B03-S6` | `G2-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | vitamin and supplement bottles in white/amber plastic (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B03-S6.jpg` |
| `G2-W-B03-ALL` | `G2-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Nutritional drinks and supplements (G2 West "Nutritional"; endcap "EC MAG WELL BEING"): bottled meal-replacement shakes in 6-packs, protein bars, vitamin bottles, plus diabetic-care items. (**Inferred**) | plastic bottles, shrink-wrapped multi-packs, small cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B03-ALL.jpg` |

#### Bay `G2-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B04` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `foot care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Foot care: insoles, corn pads, foot powders and creams. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B04-S1` | `G2-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | powders and soaks (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B04-S1.jpg` |
| `G2-W-B04-S2` | `G2-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | insoles in clamshells (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B04-S2.jpg` |
| `G2-W-B04-S3` | `G2-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | insoles in clamshells (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B04-S3.jpg` |
| `G2-W-B04-S4` | `G2-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | insoles in clamshells (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B04-S4.jpg` |
| `G2-W-B04-S5` | `G2-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | insoles in clamshells (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B04-S5.jpg` |
| `G2-W-B04-S6` | `G2-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded foot pads (**Inferred**) | blister cards, cylinders | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B04-S6.jpg` |
| `G2-W-B04-ALL` | `G2-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Foot care: insoles, corn pads, foot powders and creams. (**Inferred**) | blister cards, cylinders | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B04-ALL.jpg` |

#### Bay `G2-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B05` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `incontinence` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B05-S1` | `G2-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bulky value packs (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B05-S1.jpg` |
| `G2-W-B05-S2` | `G2-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B05-S2.jpg` |
| `G2-W-B05-S3` | `G2-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B05-S3.jpg` |
| `G2-W-B05-S4` | `G2-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B05-S4.jpg` |
| `G2-W-B05-S5` | `G2-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B05-S5.jpg` |
| `G2-W-B05-S6` | `G2-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | liners and pads (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B05-S6.jpg` |
| `G2-W-B05-ALL` | `G2-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) | poly bags with handles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B05-ALL.jpg` |

#### Bay `G2-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B06` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `incontinence` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B06-S1` | `G2-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bulky value packs (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B06-S1.jpg` |
| `G2-W-B06-S2` | `G2-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B06-S2.jpg` |
| `G2-W-B06-S3` | `G2-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B06-S3.jpg` |
| `G2-W-B06-S4` | `G2-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B06-S4.jpg` |
| `G2-W-B06-S5` | `G2-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B06-S5.jpg` |
| `G2-W-B06-S6` | `G2-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | liners and pads (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B06-S6.jpg` |
| `G2-W-B06-ALL` | `G2-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) | poly bags with handles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B06-ALL.jpg` |

#### Bay `G2-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B07` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `incontinence` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B07-S1` | `G2-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large bulky value packs (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B07-S1.jpg` |
| `G2-W-B07-S2` | `G2-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B07-S2.jpg` |
| `G2-W-B07-S3` | `G2-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B07-S3.jpg` |
| `G2-W-B07-S4` | `G2-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B07-S4.jpg` |
| `G2-W-B07-S5` | `G2-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid packs of underwear (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B07-S5.jpg` |
| `G2-W-B07-S6` | `G2-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | liners and pads (**Inferred**) | poly bags with handles | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B07-S6.jpg` |
| `G2-W-B07-ALL` | `G2-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Adult incontinence: protective underwear and pads in large packages. (**Inferred**) | poly bags with handles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B07-ALL.jpg` |

#### Bay `G2-W-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B08` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `feminine hygiene` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Feminine hygiene: pad and tampon boxes and soft packs in pastel packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B08-S1` | `G2-W-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value-size packs (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B08-S1.jpg` |
| `G2-W-B08-S2` | `G2-W-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B08-S2.jpg` |
| `G2-W-B08-S3` | `G2-W-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B08-S3.jpg` |
| `G2-W-B08-S4` | `G2-W-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B08-S4.jpg` |
| `G2-W-B08-S5` | `G2-W-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B08-S5.jpg` |
| `G2-W-B08-S6` | `G2-W-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | liners and small packs (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B08-S6.jpg` |
| `G2-W-B08-ALL` | `G2-W-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Feminine hygiene: pad and tampon boxes and soft packs in pastel packaging. (**Inferred**) | soft poly packs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B08-ALL.jpg` |

#### Bay `G2-W-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-W-B09` |
| Fixture | `G2-W` — gondola (**Confirmed**) |
| Area / aisle | G2 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=13.4, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `feminine hygiene` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-E` (gondola, 2.5 ft), `G1-E` (gondola, 4.2 ft), `G3-W` (gondola, 6.7 ft), `G1-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Feminine hygiene: pad and tampon boxes and soft packs in pastel packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-W-B09-S1` | `G2-W-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value-size packs (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-W-B09-S1.jpg` |
| `G2-W-B09-S2` | `G2-W-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B09-S2.jpg` |
| `G2-W-B09-S3` | `G2-W-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B09-S3.jpg` |
| `G2-W-B09-S4` | `G2-W-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B09-S4.jpg` |
| `G2-W-B09-S5` | `G2-W-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | pads and tampon boxes (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-W-B09-S5.jpg` |
| `G2-W-B09-S6` | `G2-W-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | liners and small packs (**Inferred**) | soft poly packs, cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-W-B09-S6.jpg` |
| `G2-W-B09-ALL` | `G2-W-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Feminine hygiene: pad and tampon boxes and soft packs in pastel packaging. (**Inferred**) | soft poly packs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-W-B09-ALL.jpg` |

<a id="fixture-g2-e"></a>
### Fixture `G2-E` — gondola
Location: G2 / side E; faces east (+x, toward the right/cooler wall); spans x 15.9–15.9 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Ladies everyday (4 ft); Undergarments & apparel (16 ft); Mens acc & tees (4 ft); Closet organization (4 ft); Laundry acc (4 ft); Laundry plastics (4 ft). **Confirmed**

#### Bay `G2-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B01` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B01-S1` | `G2-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B01-S1.jpg` |
| `G2-E-B01-S2` | `G2-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B01-S2.jpg` |
| `G2-E-B01-S3` | `G2-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B01-S3.jpg` |
| `G2-E-B01-S4` | `G2-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B01-S4.jpg` |
| `G2-E-B01-S5` | `G2-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B01-S5.jpg` |
| `G2-E-B01-S6` | `G2-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B01-S6.jpg` |
| `G2-E-B01-ALL` | `G2-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B01-ALL.jpg` |

#### Bay `G2-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B02` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B02-S1` | `G2-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B02-S1.jpg` |
| `G2-E-B02-S2` | `G2-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B02-S2.jpg` |
| `G2-E-B02-S3` | `G2-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B02-S3.jpg` |
| `G2-E-B02-S4` | `G2-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B02-S4.jpg` |
| `G2-E-B02-S5` | `G2-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B02-S5.jpg` |
| `G2-E-B02-S6` | `G2-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B02-S6.jpg` |
| `G2-E-B02-ALL` | `G2-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B02-ALL.jpg` |

#### Bay `G2-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B03` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B03-S1` | `G2-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B03-S1.jpg` |
| `G2-E-B03-S2` | `G2-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B03-S2.jpg` |
| `G2-E-B03-S3` | `G2-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B03-S3.jpg` |
| `G2-E-B03-S4` | `G2-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B03-S4.jpg` |
| `G2-E-B03-S5` | `G2-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B03-S5.jpg` |
| `G2-E-B03-S6` | `G2-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B03-S6.jpg` |
| `G2-E-B03-ALL` | `G2-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B03-ALL.jpg` |

#### Bay `G2-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B04` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B04-S1` | `G2-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B04-S1.jpg` |
| `G2-E-B04-S2` | `G2-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B04-S2.jpg` |
| `G2-E-B04-S3` | `G2-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B04-S3.jpg` |
| `G2-E-B04-S4` | `G2-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B04-S4.jpg` |
| `G2-E-B04-S5` | `G2-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B04-S5.jpg` |
| `G2-E-B04-S6` | `G2-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B04-S6.jpg` |
| `G2-E-B04-ALL` | `G2-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B04-ALL.jpg` |

#### Bay `G2-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B05` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B05-S1` | `G2-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B05-S1.jpg` |
| `G2-E-B05-S2` | `G2-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B05-S2.jpg` |
| `G2-E-B05-S3` | `G2-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B05-S3.jpg` |
| `G2-E-B05-S4` | `G2-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B05-S4.jpg` |
| `G2-E-B05-S5` | `G2-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B05-S5.jpg` |
| `G2-E-B05-S6` | `G2-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B05-S6.jpg` |
| `G2-E-B05-ALL` | `G2-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B05-ALL.jpg` |

#### Bay `G2-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B06` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `apparel` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B06-S1` | `G2-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger multi-packs and bins (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B06-S1.jpg` |
| `G2-E-B06-S2` | `G2-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B06-S2.jpg` |
| `G2-E-B06-S3` | `G2-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B06-S3.jpg` |
| `G2-E-B06-S4` | `G2-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B06-S4.jpg` |
| `G2-E-B06-S5` | `G2-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | packaged tees and undergarments (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B06-S5.jpg` |
| `G2-E-B06-S6` | `G2-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hanging packaged socks and underwear (**Inferred**) | poly bags with hang tags, folded packs | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B06-S6.jpg` |
| `G2-E-B06-ALL` | `G2-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Apparel: ladies everyday basics, undergarments, socks and men's tees in hanging packs and folded multi-packs. (**Inferred**) | poly bags with hang tags, folded packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B06-ALL.jpg` |

#### Bay `G2-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B07` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `closet` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Closet organization: hangers, shoe racks, storage bins and hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B07-S1` | `G2-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins and shoe racks (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B07-S1.jpg` |
| `G2-E-B07-S2` | `G2-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | hanger bundles (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B07-S2.jpg` |
| `G2-E-B07-S3` | `G2-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | hanger bundles (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B07-S3.jpg` |
| `G2-E-B07-S4` | `G2-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | hanger bundles (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B07-S4.jpg` |
| `G2-E-B07-S5` | `G2-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | hanger bundles (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B07-S5.jpg` |
| `G2-E-B07-S6` | `G2-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | hooks and small organizers (**Inferred**) | bundled plastic, boxes | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B07-S6.jpg` |
| `G2-E-B07-ALL` | `G2-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Closet organization: hangers, shoe racks, storage bins and hooks. (**Inferred**) | bundled plastic, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B07-ALL.jpg` |

#### Bay `G2-E-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B08` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry accessories` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry accessories: clothespins, lint rollers, drying racks and mesh bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B08-S1` | `G2-E-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed drying racks (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B08-S1.jpg` |
| `G2-E-B08-S2` | `G2-E-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | lint rollers and pins (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B08-S2.jpg` |
| `G2-E-B08-S3` | `G2-E-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | lint rollers and pins (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B08-S3.jpg` |
| `G2-E-B08-S4` | `G2-E-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | lint rollers and pins (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B08-S4.jpg` |
| `G2-E-B08-S5` | `G2-E-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | lint rollers and pins (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B08-S5.jpg` |
| `G2-E-B08-S6` | `G2-E-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded small items (**Inferred**) | blister cards, header bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B08-S6.jpg` |
| `G2-E-B08-ALL` | `G2-E-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry accessories: clothespins, lint rollers, drying racks and mesh bags. (**Inferred**) | blister cards, header bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B08-ALL.jpg` |

#### Bay `G2-E-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G2-E-B09` |
| Fixture | `G2-E` — gondola (**Confirmed**) |
| Area / aisle | G2 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=15.9, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry plastics` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G2-W` (gondola, 2.5 ft), `G3-W` (gondola, 4.2 ft), `G3-E` (gondola, 6.7 ft), `G1-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry plastics: laundry baskets, hampers and drying racks nested. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G2-E-B09-S1` | `G2-E-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | hampers (**Inferred**) | molded plastic | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G2-E-B09-S1.jpg` |
| `G2-E-B09-S2` | `G2-E-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | nested laundry baskets (**Inferred**) | molded plastic | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B09-S2.jpg` |
| `G2-E-B09-S3` | `G2-E-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | nested laundry baskets (**Inferred**) | molded plastic | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B09-S3.jpg` |
| `G2-E-B09-S4` | `G2-E-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | nested laundry baskets (**Inferred**) | molded plastic | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B09-S4.jpg` |
| `G2-E-B09-S5` | `G2-E-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | nested laundry baskets (**Inferred**) | molded plastic | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G2-E-B09-S5.jpg` |
| `G2-E-B09-S6` | `G2-E-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small baskets (**Inferred**) | molded plastic | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G2-E-B09-S6.jpg` |
| `G2-E-B09-ALL` | `G2-E-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry plastics: laundry baskets, hampers and drying racks nested. (**Inferred**) | molded plastic | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G2-E-B09-ALL.jpg` |

<a id="fixture-g3-w"></a>
### Fixture `G3-W` — gondola
Location: G3 / side W; faces west (−x, toward the left/HBA wall); spans x 20.1–20.1 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Headphones/Handsets; Seasonal G-40..G-35; Clearance (8 ft). **Confirmed**

#### Bay `G3-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B01` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `electronics` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B01-S1` | `G3-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed speakers and accessories (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B01-S1.jpg` |
| `G3-W-B01-S2` | `G3-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B01-S2.jpg` |
| `G3-W-B01-S3` | `G3-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B01-S3.jpg` |
| `G3-W-B01-S4` | `G3-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B01-S4.jpg` |
| `G3-W-B01-S5` | `G3-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B01-S5.jpg` |
| `G3-W-B01-S6` | `G3-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | premium boxed headphones (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B01-S6.jpg` |
| `G3-W-B01-ALL` | `G3-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) | clamshells, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B01-ALL.jpg` |

#### Bay `G3-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B02` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `electronics` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B02-S1` | `G3-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed speakers and accessories (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B02-S1.jpg` |
| `G3-W-B02-S2` | `G3-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B02-S2.jpg` |
| `G3-W-B02-S3` | `G3-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B02-S3.jpg` |
| `G3-W-B02-S4` | `G3-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B02-S4.jpg` |
| `G3-W-B02-S5` | `G3-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B02-S5.jpg` |
| `G3-W-B02-S6` | `G3-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | premium boxed headphones (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B02-S6.jpg` |
| `G3-W-B02-ALL` | `G3-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) | clamshells, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B02-ALL.jpg` |

#### Bay `G3-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B03` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `electronics` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B03-S1` | `G3-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed speakers and accessories (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B03-S1.jpg` |
| `G3-W-B03-S2` | `G3-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B03-S2.jpg` |
| `G3-W-B03-S3` | `G3-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B03-S3.jpg` |
| `G3-W-B03-S4` | `G3-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B03-S4.jpg` |
| `G3-W-B03-S5` | `G3-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded cables and earbuds (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B03-S5.jpg` |
| `G3-W-B03-S6` | `G3-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | premium boxed headphones (**Inferred**) | clamshells, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B03-S6.jpg` |
| `G3-W-B03-ALL` | `G3-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Electronics: headphones, earbuds, chargers, cables and phone accessories in clamshells on pegs. (**Inferred**) | clamshells, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B03-ALL.jpg` |

#### Bay `G3-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B04` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `mixed` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B04-S1` | `G3-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bulky items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B04-S1.jpg` |
| `G3-W-B04-S2` | `G3-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B04-S2.jpg` |
| `G3-W-B04-S3` | `G3-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B04-S3.jpg` |
| `G3-W-B04-S4` | `G3-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B04-S4.jpg` |
| `G3-W-B04-S5` | `G3-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B04-S5.jpg` |
| `G3-W-B04-S6` | `G3-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | smaller items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B04-S6.jpg` |
| `G3-W-B04-ALL` | `G3-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) | mixed | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B04-ALL.jpg` |

#### Bay `G3-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B05` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B05-S1` | `G3-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B05-S1.jpg` |
| `G3-W-B05-S2` | `G3-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B05-S2.jpg` |
| `G3-W-B05-S3` | `G3-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B05-S3.jpg` |
| `G3-W-B05-S4` | `G3-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B05-S4.jpg` |
| `G3-W-B05-S5` | `G3-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B05-S5.jpg` |
| `G3-W-B05-S6` | `G3-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B05-S6.jpg` |
| `G3-W-B05-ALL` | `G3-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B05-ALL.jpg` |

#### Bay `G3-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B06` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B06-S1` | `G3-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B06-S1.jpg` |
| `G3-W-B06-S2` | `G3-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B06-S2.jpg` |
| `G3-W-B06-S3` | `G3-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B06-S3.jpg` |
| `G3-W-B06-S4` | `G3-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B06-S4.jpg` |
| `G3-W-B06-S5` | `G3-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B06-S5.jpg` |
| `G3-W-B06-S6` | `G3-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B06-S6.jpg` |
| `G3-W-B06-ALL` | `G3-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B06-ALL.jpg` |

#### Bay `G3-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B07` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B07-S1` | `G3-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B07-S1.jpg` |
| `G3-W-B07-S2` | `G3-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B07-S2.jpg` |
| `G3-W-B07-S3` | `G3-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B07-S3.jpg` |
| `G3-W-B07-S4` | `G3-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B07-S4.jpg` |
| `G3-W-B07-S5` | `G3-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B07-S5.jpg` |
| `G3-W-B07-S6` | `G3-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B07-S6.jpg` |
| `G3-W-B07-ALL` | `G3-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B07-ALL.jpg` |

#### Bay `G3-W-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B08` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `clearance` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B08-S1` | `G3-W-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bulky leftover items (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B08-S1.jpg` |
| `G3-W-B08-S2` | `G3-W-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B08-S2.jpg` |
| `G3-W-B08-S3` | `G3-W-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B08-S3.jpg` |
| `G3-W-B08-S4` | `G3-W-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B08-S4.jpg` |
| `G3-W-B08-S5` | `G3-W-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B08-S5.jpg` |
| `G3-W-B08-S6` | `G3-W-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxed items (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B08-S6.jpg` |
| `G3-W-B08-ALL` | `G3-W-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) | mixed packaging with clearance stickers | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B08-ALL.jpg` |

#### Bay `G3-W-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-W-B09` |
| Fixture | `G3-W` — gondola (**Confirmed**) |
| Area / aisle | G3 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=20.1, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `clearance` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-E` (gondola, 2.5 ft), `G2-E` (gondola, 4.2 ft), `G2-W` (gondola, 6.7 ft), `G4-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-W-B09-S1` | `G3-W-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bulky leftover items (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-W-B09-S1.jpg` |
| `G3-W-B09-S2` | `G3-W-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B09-S2.jpg` |
| `G3-W-B09-S3` | `G3-W-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B09-S3.jpg` |
| `G3-W-B09-S4` | `G3-W-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B09-S4.jpg` |
| `G3-W-B09-S5` | `G3-W-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | assorted carded goods (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-W-B09-S5.jpg` |
| `G3-W-B09-S6` | `G3-W-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small boxed items (**Proposed**) | mixed packaging with clearance stickers | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-W-B09-S6.jpg` |
| `G3-W-B09-ALL` | `G3-W-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Clearance: mixed marked-down merchandise from across the store, grouped loosely by type. (**Proposed**) | mixed packaging with clearance stickers | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-W-B09-ALL.jpg` |

<a id="fixture-g3-e"></a>
### Fixture `G3-E` — gondola
Location: G3 / side E; faces east (+x, toward the right/cooler wall); spans x 22.6–22.6 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Seasonal G-26..G-34. **Confirmed**

#### Bay `G3-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B01` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B01-S1` | `G3-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B01-S1.jpg` |
| `G3-E-B01-S2` | `G3-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B01-S2.jpg` |
| `G3-E-B01-S3` | `G3-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B01-S3.jpg` |
| `G3-E-B01-S4` | `G3-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B01-S4.jpg` |
| `G3-E-B01-S5` | `G3-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B01-S5.jpg` |
| `G3-E-B01-S6` | `G3-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B01-S6.jpg` |
| `G3-E-B01-ALL` | `G3-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B01-ALL.jpg` |

#### Bay `G3-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B02` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B02-S1` | `G3-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B02-S1.jpg` |
| `G3-E-B02-S2` | `G3-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B02-S2.jpg` |
| `G3-E-B02-S3` | `G3-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B02-S3.jpg` |
| `G3-E-B02-S4` | `G3-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B02-S4.jpg` |
| `G3-E-B02-S5` | `G3-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B02-S5.jpg` |
| `G3-E-B02-S6` | `G3-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B02-S6.jpg` |
| `G3-E-B02-ALL` | `G3-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B02-ALL.jpg` |

#### Bay `G3-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B03` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B03-S1` | `G3-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B03-S1.jpg` |
| `G3-E-B03-S2` | `G3-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B03-S2.jpg` |
| `G3-E-B03-S3` | `G3-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B03-S3.jpg` |
| `G3-E-B03-S4` | `G3-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B03-S4.jpg` |
| `G3-E-B03-S5` | `G3-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B03-S5.jpg` |
| `G3-E-B03-S6` | `G3-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B03-S6.jpg` |
| `G3-E-B03-ALL` | `G3-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B03-ALL.jpg` |

#### Bay `G3-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B04` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B04-S1` | `G3-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B04-S1.jpg` |
| `G3-E-B04-S2` | `G3-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B04-S2.jpg` |
| `G3-E-B04-S3` | `G3-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B04-S3.jpg` |
| `G3-E-B04-S4` | `G3-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B04-S4.jpg` |
| `G3-E-B04-S5` | `G3-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B04-S5.jpg` |
| `G3-E-B04-S6` | `G3-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B04-S6.jpg` |
| `G3-E-B04-ALL` | `G3-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B04-ALL.jpg` |

#### Bay `G3-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B05` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B05-S1` | `G3-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B05-S1.jpg` |
| `G3-E-B05-S2` | `G3-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B05-S2.jpg` |
| `G3-E-B05-S3` | `G3-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B05-S3.jpg` |
| `G3-E-B05-S4` | `G3-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B05-S4.jpg` |
| `G3-E-B05-S5` | `G3-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B05-S5.jpg` |
| `G3-E-B05-S6` | `G3-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B05-S6.jpg` |
| `G3-E-B05-ALL` | `G3-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B05-ALL.jpg` |

#### Bay `G3-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B06` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B06-S1` | `G3-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B06-S1.jpg` |
| `G3-E-B06-S2` | `G3-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B06-S2.jpg` |
| `G3-E-B06-S3` | `G3-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B06-S3.jpg` |
| `G3-E-B06-S4` | `G3-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B06-S4.jpg` |
| `G3-E-B06-S5` | `G3-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B06-S5.jpg` |
| `G3-E-B06-S6` | `G3-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B06-S6.jpg` |
| `G3-E-B06-ALL` | `G3-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B06-ALL.jpg` |

#### Bay `G3-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B07` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B07-S1` | `G3-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B07-S1.jpg` |
| `G3-E-B07-S2` | `G3-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B07-S2.jpg` |
| `G3-E-B07-S3` | `G3-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B07-S3.jpg` |
| `G3-E-B07-S4` | `G3-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B07-S4.jpg` |
| `G3-E-B07-S5` | `G3-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B07-S5.jpg` |
| `G3-E-B07-S6` | `G3-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B07-S6.jpg` |
| `G3-E-B07-ALL` | `G3-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B07-ALL.jpg` |

#### Bay `G3-E-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B08` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B08-S1` | `G3-E-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B08-S1.jpg` |
| `G3-E-B08-S2` | `G3-E-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B08-S2.jpg` |
| `G3-E-B08-S3` | `G3-E-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B08-S3.jpg` |
| `G3-E-B08-S4` | `G3-E-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B08-S4.jpg` |
| `G3-E-B08-S5` | `G3-E-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B08-S5.jpg` |
| `G3-E-B08-S6` | `G3-E-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B08-S6.jpg` |
| `G3-E-B08-ALL` | `G3-E-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B08-ALL.jpg` |

#### Bay `G3-E-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G3-E-B09` |
| Fixture | `G3-E` — gondola (**Confirmed**) |
| Area / aisle | G3 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=22.6, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G3-W` (gondola, 2.5 ft), `G4-W` (gondola, 4.7 ft), `G2-E` (gondola, 6.7 ft), `G4-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G3-E-B09-S1` | `G3-E-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G3-E-B09-S1.jpg` |
| `G3-E-B09-S2` | `G3-E-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B09-S2.jpg` |
| `G3-E-B09-S3` | `G3-E-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B09-S3.jpg` |
| `G3-E-B09-S4` | `G3-E-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B09-S4.jpg` |
| `G3-E-B09-S5` | `G3-E-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G3-E-B09-S5.jpg` |
| `G3-E-B09-S6` | `G3-E-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G3-E-B09-S6.jpg` |
| `G3-E-B09-ALL` | `G3-E-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G3-E-B09-ALL.jpg` |

<a id="fixture-g4-w"></a>
### Fixture `G4-W` — gondola
Location: G4 / side W; faces west (−x, toward the left/HBA wall); spans x 26.8–26.8 ft, y 30.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Seasonal G-25..G-18. **Confirmed**

#### Bay `G4-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B01` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=30.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B01-S1` | `G4-W-B01` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B01-S1.jpg` |
| `G4-W-B01-S2` | `G4-W-B01` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B01-S2.jpg` |
| `G4-W-B01-S3` | `G4-W-B01` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B01-S3.jpg` |
| `G4-W-B01-S4` | `G4-W-B01` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B01-S4.jpg` |
| `G4-W-B01-ALL` | `G4-W-B01` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B01-ALL.jpg` |

#### Bay `G4-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B02` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=34.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B02-S1` | `G4-W-B02` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B02-S1.jpg` |
| `G4-W-B02-S2` | `G4-W-B02` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B02-S2.jpg` |
| `G4-W-B02-S3` | `G4-W-B02` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B02-S3.jpg` |
| `G4-W-B02-S4` | `G4-W-B02` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B02-S4.jpg` |
| `G4-W-B02-ALL` | `G4-W-B02` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B02-ALL.jpg` |

#### Bay `G4-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B03` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=38.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B03-S1` | `G4-W-B03` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B03-S1.jpg` |
| `G4-W-B03-S2` | `G4-W-B03` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B03-S2.jpg` |
| `G4-W-B03-S3` | `G4-W-B03` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B03-S3.jpg` |
| `G4-W-B03-S4` | `G4-W-B03` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B03-S4.jpg` |
| `G4-W-B03-ALL` | `G4-W-B03` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B03-ALL.jpg` |

#### Bay `G4-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B04` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=42.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B04-S1` | `G4-W-B04` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B04-S1.jpg` |
| `G4-W-B04-S2` | `G4-W-B04` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B04-S2.jpg` |
| `G4-W-B04-S3` | `G4-W-B04` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B04-S3.jpg` |
| `G4-W-B04-S4` | `G4-W-B04` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B04-S4.jpg` |
| `G4-W-B04-ALL` | `G4-W-B04` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B04-ALL.jpg` |

#### Bay `G4-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B05` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=46.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B05-S1` | `G4-W-B05` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B05-S1.jpg` |
| `G4-W-B05-S2` | `G4-W-B05` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B05-S2.jpg` |
| `G4-W-B05-S3` | `G4-W-B05` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B05-S3.jpg` |
| `G4-W-B05-S4` | `G4-W-B05` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B05-S4.jpg` |
| `G4-W-B05-ALL` | `G4-W-B05` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B05-ALL.jpg` |

#### Bay `G4-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B06` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=50.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B06-S1` | `G4-W-B06` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B06-S1.jpg` |
| `G4-W-B06-S2` | `G4-W-B06` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B06-S2.jpg` |
| `G4-W-B06-S3` | `G4-W-B06` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B06-S3.jpg` |
| `G4-W-B06-S4` | `G4-W-B06` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B06-S4.jpg` |
| `G4-W-B06-ALL` | `G4-W-B06` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B06-ALL.jpg` |

#### Bay `G4-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B07` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=54.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B07-S1` | `G4-W-B07` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B07-S1.jpg` |
| `G4-W-B07-S2` | `G4-W-B07` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B07-S2.jpg` |
| `G4-W-B07-S3` | `G4-W-B07` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B07-S3.jpg` |
| `G4-W-B07-S4` | `G4-W-B07` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B07-S4.jpg` |
| `G4-W-B07-ALL` | `G4-W-B07` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B07-ALL.jpg` |

#### Bay `G4-W-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-W-B08` |
| Fixture | `G4-W` — gondola (**Confirmed**) |
| Area / aisle | G4 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=26.8, y=58.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-E` (gondola, 2.5 ft), `G3-E` (gondola, 4.7 ft), `G3-W` (gondola, 7.0 ft), `G5-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-W-B08-S1` | `G4-W-B08` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-W-B08-S1.jpg` |
| `G4-W-B08-S2` | `G4-W-B08` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B08-S2.jpg` |
| `G4-W-B08-S3` | `G4-W-B08` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-W-B08-S3.jpg` |
| `G4-W-B08-S4` | `G4-W-B08` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-W-B08-S4.jpg` |
| `G4-W-B08-ALL` | `G4-W-B08` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-W-B08-ALL.jpg` |

<a id="fixture-g4-e"></a>
### Fixture `G4-E` — gondola
Location: G4 / side E; faces east (+x, toward the right/cooler wall); spans x 29.3–29.3 ft, y 30.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Seasonal G-10..G-17. **Confirmed**

#### Bay `G4-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B01` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=30.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B01-S1` | `G4-E-B01` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B01-S1.jpg` |
| `G4-E-B01-S2` | `G4-E-B01` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B01-S2.jpg` |
| `G4-E-B01-S3` | `G4-E-B01` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B01-S3.jpg` |
| `G4-E-B01-S4` | `G4-E-B01` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B01-S4.jpg` |
| `G4-E-B01-ALL` | `G4-E-B01` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B01-ALL.jpg` |

#### Bay `G4-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B02` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=34.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B02-S1` | `G4-E-B02` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B02-S1.jpg` |
| `G4-E-B02-S2` | `G4-E-B02` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B02-S2.jpg` |
| `G4-E-B02-S3` | `G4-E-B02` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B02-S3.jpg` |
| `G4-E-B02-S4` | `G4-E-B02` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B02-S4.jpg` |
| `G4-E-B02-ALL` | `G4-E-B02` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B02-ALL.jpg` |

#### Bay `G4-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B03` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=38.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B03-S1` | `G4-E-B03` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B03-S1.jpg` |
| `G4-E-B03-S2` | `G4-E-B03` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B03-S2.jpg` |
| `G4-E-B03-S3` | `G4-E-B03` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B03-S3.jpg` |
| `G4-E-B03-S4` | `G4-E-B03` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B03-S4.jpg` |
| `G4-E-B03-ALL` | `G4-E-B03` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B03-ALL.jpg` |

#### Bay `G4-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B04` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=42.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B04-S1` | `G4-E-B04` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B04-S1.jpg` |
| `G4-E-B04-S2` | `G4-E-B04` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B04-S2.jpg` |
| `G4-E-B04-S3` | `G4-E-B04` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B04-S3.jpg` |
| `G4-E-B04-S4` | `G4-E-B04` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B04-S4.jpg` |
| `G4-E-B04-ALL` | `G4-E-B04` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B04-ALL.jpg` |

#### Bay `G4-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B05` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=46.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B05-S1` | `G4-E-B05` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B05-S1.jpg` |
| `G4-E-B05-S2` | `G4-E-B05` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B05-S2.jpg` |
| `G4-E-B05-S3` | `G4-E-B05` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B05-S3.jpg` |
| `G4-E-B05-S4` | `G4-E-B05` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B05-S4.jpg` |
| `G4-E-B05-ALL` | `G4-E-B05` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B05-ALL.jpg` |

#### Bay `G4-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B06` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=50.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B06-S1` | `G4-E-B06` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B06-S1.jpg` |
| `G4-E-B06-S2` | `G4-E-B06` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B06-S2.jpg` |
| `G4-E-B06-S3` | `G4-E-B06` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B06-S3.jpg` |
| `G4-E-B06-S4` | `G4-E-B06` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B06-S4.jpg` |
| `G4-E-B06-ALL` | `G4-E-B06` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B06-ALL.jpg` |

#### Bay `G4-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B07` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=54.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B07-S1` | `G4-E-B07` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B07-S1.jpg` |
| `G4-E-B07-S2` | `G4-E-B07` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B07-S2.jpg` |
| `G4-E-B07-S3` | `G4-E-B07` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B07-S3.jpg` |
| `G4-E-B07-S4` | `G4-E-B07` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B07-S4.jpg` |
| `G4-E-B07-ALL` | `G4-E-B07` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B07-ALL.jpg` |

#### Bay `G4-E-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G4-E-B08` |
| Fixture | `G4-E` — gondola (**Confirmed**) |
| Area / aisle | G4 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=29.3, y=58.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G4-W` (gondola, 2.5 ft), `G5-W` (gondola, 4.7 ft), `G3-E` (gondola, 7.0 ft), `G5-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G4-E-B08-S1` | `G4-E-B08` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G4-E-B08-S1.jpg` |
| `G4-E-B08-S2` | `G4-E-B08` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B08-S2.jpg` |
| `G4-E-B08-S3` | `G4-E-B08` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G4-E-B08-S3.jpg` |
| `G4-E-B08-S4` | `G4-E-B08` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G4-E-B08-S4.jpg` |
| `G4-E-B08-ALL` | `G4-E-B08` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G4-E-B08-ALL.jpg` |

<a id="fixture-g5-w"></a>
### Fixture `G5-W` — gondola
Location: G5 / side W; faces west (−x, toward the left/HBA wall); spans x 33.5–33.5 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Seasonal G-9..G-1. **Confirmed**

#### Bay `G5-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B01` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B01-S1` | `G5-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B01-S1.jpg` |
| `G5-W-B01-S2` | `G5-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B01-S2.jpg` |
| `G5-W-B01-S3` | `G5-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B01-S3.jpg` |
| `G5-W-B01-S4` | `G5-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B01-S4.jpg` |
| `G5-W-B01-S5` | `G5-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B01-S5.jpg` |
| `G5-W-B01-S6` | `G5-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B01-S6.jpg` |
| `G5-W-B01-ALL` | `G5-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B01-ALL.jpg` |

#### Bay `G5-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B02` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B02-S1` | `G5-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B02-S1.jpg` |
| `G5-W-B02-S2` | `G5-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B02-S2.jpg` |
| `G5-W-B02-S3` | `G5-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B02-S3.jpg` |
| `G5-W-B02-S4` | `G5-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B02-S4.jpg` |
| `G5-W-B02-S5` | `G5-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B02-S5.jpg` |
| `G5-W-B02-S6` | `G5-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B02-S6.jpg` |
| `G5-W-B02-ALL` | `G5-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B02-ALL.jpg` |

#### Bay `G5-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B03` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B03-S1` | `G5-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B03-S1.jpg` |
| `G5-W-B03-S2` | `G5-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B03-S2.jpg` |
| `G5-W-B03-S3` | `G5-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B03-S3.jpg` |
| `G5-W-B03-S4` | `G5-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B03-S4.jpg` |
| `G5-W-B03-S5` | `G5-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B03-S5.jpg` |
| `G5-W-B03-S6` | `G5-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B03-S6.jpg` |
| `G5-W-B03-ALL` | `G5-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B03-ALL.jpg` |

#### Bay `G5-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B04` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B04-S1` | `G5-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B04-S1.jpg` |
| `G5-W-B04-S2` | `G5-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B04-S2.jpg` |
| `G5-W-B04-S3` | `G5-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B04-S3.jpg` |
| `G5-W-B04-S4` | `G5-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B04-S4.jpg` |
| `G5-W-B04-S5` | `G5-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B04-S5.jpg` |
| `G5-W-B04-S6` | `G5-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B04-S6.jpg` |
| `G5-W-B04-ALL` | `G5-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B04-ALL.jpg` |

#### Bay `G5-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B05` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B05-S1` | `G5-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B05-S1.jpg` |
| `G5-W-B05-S2` | `G5-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B05-S2.jpg` |
| `G5-W-B05-S3` | `G5-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B05-S3.jpg` |
| `G5-W-B05-S4` | `G5-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B05-S4.jpg` |
| `G5-W-B05-S5` | `G5-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B05-S5.jpg` |
| `G5-W-B05-S6` | `G5-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B05-S6.jpg` |
| `G5-W-B05-ALL` | `G5-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B05-ALL.jpg` |

#### Bay `G5-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B06` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B06-S1` | `G5-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B06-S1.jpg` |
| `G5-W-B06-S2` | `G5-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B06-S2.jpg` |
| `G5-W-B06-S3` | `G5-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B06-S3.jpg` |
| `G5-W-B06-S4` | `G5-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B06-S4.jpg` |
| `G5-W-B06-S5` | `G5-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B06-S5.jpg` |
| `G5-W-B06-S6` | `G5-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B06-S6.jpg` |
| `G5-W-B06-ALL` | `G5-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B06-ALL.jpg` |

#### Bay `G5-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B07` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B07-S1` | `G5-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B07-S1.jpg` |
| `G5-W-B07-S2` | `G5-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B07-S2.jpg` |
| `G5-W-B07-S3` | `G5-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B07-S3.jpg` |
| `G5-W-B07-S4` | `G5-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B07-S4.jpg` |
| `G5-W-B07-S5` | `G5-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B07-S5.jpg` |
| `G5-W-B07-S6` | `G5-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B07-S6.jpg` |
| `G5-W-B07-ALL` | `G5-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B07-ALL.jpg` |

#### Bay `G5-W-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B08` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B08-S1` | `G5-W-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B08-S1.jpg` |
| `G5-W-B08-S2` | `G5-W-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B08-S2.jpg` |
| `G5-W-B08-S3` | `G5-W-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B08-S3.jpg` |
| `G5-W-B08-S4` | `G5-W-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B08-S4.jpg` |
| `G5-W-B08-S5` | `G5-W-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B08-S5.jpg` |
| `G5-W-B08-S6` | `G5-W-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B08-S6.jpg` |
| `G5-W-B08-ALL` | `G5-W-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B08-ALL.jpg` |

#### Bay `G5-W-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-W-B09` |
| Fixture | `G5-W` — gondola (**Confirmed**) |
| Area / aisle | G5 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=33.5, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `seasonal` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-E` (gondola, 2.5 ft), `G4-E` (gondola, 4.7 ft), `G4-W` (gondola, 7.0 ft), `G6-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-W-B09-S1` | `G5-W-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lights, larger decor, bulky gift packs (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-W-B09-S1.jpg` |
| `G5-W-B09-S2` | `G5-W-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B09-S2.jpg` |
| `G5-W-B09-S3` | `G5-W-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B09-S3.jpg` |
| `G5-W-B09-S4` | `G5-W-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B09-S4.jpg` |
| `G5-W-B09-S5` | `G5-W-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift sets, decorative items, holiday candy (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-W-B09-S5.jpg` |
| `G5-W-B09-S6` | `G5-W-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed ornaments, small decor and gift items (**Proposed**) | boxes, window cartons, gift bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-W-B09-S6.jpg` |
| `G5-W-B09-ALL` | `G5-W-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Seasonal: Unknown which season is set; proposed for early November: Christmas/holiday merchandise (lights, ornaments, gift sets, decor) transitioning from fall harvest decor. (**Proposed**) | boxes, window cartons, gift bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-W-B09-ALL.jpg` |

<a id="fixture-g5-e"></a>
### Fixture `G5-E` — gondola
Location: G5 / side E; faces east (+x, toward the right/cooler wall); spans x 36.0–36.0 ft, y 26.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Candles (4 ft); Z Framed art (4 ft); Z Picture frames (4 ft); Z Trend wall (8 ft); Z Clocks (4 ft); Z Lamps (4 ft); Window treatments (4 ft); Flowers (4 ft). **Confirmed**

#### Bay `G5-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B01` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=26.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `candles` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Candles: jar candles and pillars in seasonal and fresh scents. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B01-S1` | `G5-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large three-wick jars (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B01-S1.jpg` |
| `G5-E-B01-S2` | `G5-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | jar candles in color groups (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B01-S2.jpg` |
| `G5-E-B01-S3` | `G5-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | jar candles in color groups (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B01-S3.jpg` |
| `G5-E-B01-S4` | `G5-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | jar candles in color groups (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B01-S4.jpg` |
| `G5-E-B01-S5` | `G5-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | jar candles in color groups (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B01-S5.jpg` |
| `G5-E-B01-S6` | `G5-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | tea lights and small jars (**Inferred**) | glass jars with lids, shrink-wrapped pillars | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B01-S6.jpg` |
| `G5-E-B01-ALL` | `G5-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Candles: jar candles and pillars in seasonal and fresh scents. (**Inferred**) | glass jars with lids, shrink-wrapped pillars | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B01-ALL.jpg` |

#### Bay `G5-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B02` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=30.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B02-S1` | `G5-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B02-S1.jpg` |
| `G5-E-B02-S2` | `G5-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B02-S2.jpg` |
| `G5-E-B02-S3` | `G5-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B02-S3.jpg` |
| `G5-E-B02-S4` | `G5-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B02-S4.jpg` |
| `G5-E-B02-S5` | `G5-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B02-S5.jpg` |
| `G5-E-B02-S6` | `G5-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B02-S6.jpg` |
| `G5-E-B02-ALL` | `G5-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B02-ALL.jpg` |

#### Bay `G5-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B03` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B03-S1` | `G5-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B03-S1.jpg` |
| `G5-E-B03-S2` | `G5-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B03-S2.jpg` |
| `G5-E-B03-S3` | `G5-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B03-S3.jpg` |
| `G5-E-B03-S4` | `G5-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B03-S4.jpg` |
| `G5-E-B03-S5` | `G5-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B03-S5.jpg` |
| `G5-E-B03-S6` | `G5-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B03-S6.jpg` |
| `G5-E-B03-ALL` | `G5-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B03-ALL.jpg` |

#### Bay `G5-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B04` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B04-S1` | `G5-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B04-S1.jpg` |
| `G5-E-B04-S2` | `G5-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B04-S2.jpg` |
| `G5-E-B04-S3` | `G5-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B04-S3.jpg` |
| `G5-E-B04-S4` | `G5-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B04-S4.jpg` |
| `G5-E-B04-S5` | `G5-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B04-S5.jpg` |
| `G5-E-B04-S6` | `G5-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B04-S6.jpg` |
| `G5-E-B04-ALL` | `G5-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B04-ALL.jpg` |

#### Bay `G5-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B05` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B05-S1` | `G5-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B05-S1.jpg` |
| `G5-E-B05-S2` | `G5-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B05-S2.jpg` |
| `G5-E-B05-S3` | `G5-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B05-S3.jpg` |
| `G5-E-B05-S4` | `G5-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B05-S4.jpg` |
| `G5-E-B05-S5` | `G5-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B05-S5.jpg` |
| `G5-E-B05-S6` | `G5-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B05-S6.jpg` |
| `G5-E-B05-ALL` | `G5-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B05-ALL.jpg` |

#### Bay `G5-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B06` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B06-S1` | `G5-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B06-S1.jpg` |
| `G5-E-B06-S2` | `G5-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B06-S2.jpg` |
| `G5-E-B06-S3` | `G5-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B06-S3.jpg` |
| `G5-E-B06-S4` | `G5-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B06-S4.jpg` |
| `G5-E-B06-S5` | `G5-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B06-S5.jpg` |
| `G5-E-B06-S6` | `G5-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B06-S6.jpg` |
| `G5-E-B06-ALL` | `G5-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B06-ALL.jpg` |

#### Bay `G5-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B07` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `home decor` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B07-S1` | `G5-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed lamps (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B07-S1.jpg` |
| `G5-E-B07-S2` | `G5-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B07-S2.jpg` |
| `G5-E-B07-S3` | `G5-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B07-S3.jpg` |
| `G5-E-B07-S4` | `G5-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B07-S4.jpg` |
| `G5-E-B07-S5` | `G5-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | framed art and wall decor (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B07-S5.jpg` |
| `G5-E-B07-S6` | `G5-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small frames and clocks (**Inferred**) | frames with cardboard backers, boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B07-S6.jpg` |
| `G5-E-B07-ALL` | `G5-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Home decor: picture frames, framed art, clocks, lamps and trend wall decor. (**Inferred**) | frames with cardboard backers, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B07-ALL.jpg` |

#### Bay `G5-E-B08`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B08` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `window treatments` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Window treatments: curtain panels, rods and blinds in flat packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B08-S1` | `G5-E-B08` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | blinds boxes (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B08-S1.jpg` |
| `G5-E-B08-S2` | `G5-E-B08` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | curtain panels in flat packs (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B08-S2.jpg` |
| `G5-E-B08-S3` | `G5-E-B08` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | curtain panels in flat packs (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B08-S3.jpg` |
| `G5-E-B08-S4` | `G5-E-B08` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | curtain panels in flat packs (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B08-S4.jpg` |
| `G5-E-B08-S5` | `G5-E-B08` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | curtain panels in flat packs (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B08-S5.jpg` |
| `G5-E-B08-S6` | `G5-E-B08` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | curtain rods (**Inferred**) | flat poly packs, long boxes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B08-S6.jpg` |
| `G5-E-B08-ALL` | `G5-E-B08` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Window treatments: curtain panels, rods and blinds in flat packs. (**Inferred**) | flat poly packs, long boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B08-ALL.jpg` |

#### Bay `G5-E-B09`
| Field | Value |
|---|---|
| Permanent bay ID | `G5-E-B09` |
| Fixture | `G5-E` — gondola (**Confirmed**) |
| Area / aisle | G5 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=36.0, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `faux flowers` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-W` (gondola, 2.5 ft), `G4-E` (gondola, 7.0 ft), `G6-W` (gondola, 7.3 ft), `G6-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Faux flowers: artificial stems and bouquets in buckets and sleeves. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G5-E-B09-S1` | `G5-E-B09` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger arrangements and vases (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G5-E-B09-S1.jpg` |
| `G5-E-B09-S2` | `G5-E-B09` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | bouquets in sleeves (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B09-S2.jpg` |
| `G5-E-B09-S3` | `G5-E-B09` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | bouquets in sleeves (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B09-S3.jpg` |
| `G5-E-B09-S4` | `G5-E-B09` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | bouquets in sleeves (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B09-S4.jpg` |
| `G5-E-B09-S5` | `G5-E-B09` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | bouquets in sleeves (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G5-E-B09-S5.jpg` |
| `G5-E-B09-S6` | `G5-E-B09` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small stems (**Inferred**) | cellophane sleeves, bucket bins | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G5-E-B09-S6.jpg` |
| `G5-E-B09-ALL` | `G5-E-B09` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Faux flowers: artificial stems and bouquets in buckets and sleeves. (**Inferred**) | cellophane sleeves, bucket bins | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G5-E-B09-ALL.jpg` |

