# Gondolas G6–G9: Home, Bedding, Cards, Giftwrap, Party, Crafts, Toys, Stationery

[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)

**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.

## Fixtures in this file

- [`G6-ECN`](#fixture-g6-ecn) — endcap, 1 bay(s), 5 targets
- [`G6-ECS`](#fixture-g6-ecs) — endcap, 1 bay(s), 5 targets
- [`G7-ECN`](#fixture-g7-ecn) — endcap, 1 bay(s), 7 targets
- [`G7-ECS`](#fixture-g7-ecs) — endcap, 1 bay(s), 7 targets
- [`G8-ECN`](#fixture-g8-ecn) — endcap, 1 bay(s), 7 targets
- [`G8-ECS`](#fixture-g8-ecs) — endcap, 1 bay(s), 7 targets
- [`G9-ECN`](#fixture-g9-ecn) — endcap, 1 bay(s), 7 targets
- [`G9-ECS`](#fixture-g9-ecs) — endcap, 1 bay(s), 7 targets
- [`G6-W`](#fixture-g6-w) — gondola, 6 bay(s), 30 targets
- [`G6-E`](#fixture-g6-e) — gondola, 6 bay(s), 30 targets
- [`G7-W`](#fixture-g7-w) — gondola, 7 bay(s), 49 targets
- [`G7-E`](#fixture-g7-e) — gondola, 7 bay(s), 49 targets
- [`G8-W`](#fixture-g8-w) — gondola, 7 bay(s), 49 targets
- [`G8-E`](#fixture-g8-e) — gondola, 7 bay(s), 49 targets
- [`G9-W`](#fixture-g9-w) — gondola, 7 bay(s), 49 targets
- [`G9-E`](#fixture-g9-e) — gondola, 7 bay(s), 49 targets

<a id="fixture-g6-ecn"></a>
### Fixture `G6-ECN` — endcap
Location: G6 / side EC; faces north (+y, toward the back wall); spans x 41.5–41.5 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 11". **Confirmed**

#### Bay `G6-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-ECN-B01` |
| Fixture | `G6-ECN` — endcap (**Confirmed**) |
| Area / aisle | G6 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=41.5, y=61.3 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `foil pans` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G5-ECN` (endcap, 6.7 ft), `G7-ECN` (endcap, 6.7 ft), `G6-W` (gondola, 13.3 ft), `G6-E` (gondola, 13.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Foil pans and bakeware disposables: aluminum roasting pans, cake pans, pie tins and lids in stacked shrink-wrapped packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-ECN-B01-S1` | `G6-ECN-B01` | bottom (S1, 0.52–1.51 ft) | 2.40×0.99 · 1024×422 · 2.424 | large roasting pans and value bundles (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-ECN-B01-S1.jpg` |
| `G6-ECN-B01-S2` | `G6-ECN-B01` | lower-middle (S2, 1.67–2.66 ft) | 2.40×0.99 · 1024×422 · 2.424 | medium baking pans with lids (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-ECN-B01-S2.jpg` |
| `G6-ECN-B01-S3` | `G6-ECN-B01` | lower-middle (S3, 2.82–3.76 ft) | 2.40×0.94 · 1024×401 · 2.553 | medium baking pans with lids (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-ECN-B01-S3.jpg` |
| `G6-ECN-B01-S4` | `G6-ECN-B01` | top (S4, 3.92–4.79 ft) | 2.40×0.87 · 1024×371 · 2.759 | small loaf/pie tins in packs (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-ECN-B01-S4.jpg` |
| `G6-ECN-B01-ALL` | `G6-ECN-B01` | whole bay (0.52–4.79 ft) | 2.40×4.27 · 576×1024 · 0.562 | Foil pans and bakeware disposables: aluminum roasting pans, cake pans, pie tins and lids in stacked shrink-wrapped packs. (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-ECN-B01-ALL.jpg` |

<a id="fixture-g6-ecs"></a>
### Fixture `G6-ECS` — endcap
Location: G6 / side EC; faces south (−y, toward the front/registers); spans x 41.5–41.5 ft, y 34.8–34.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG TIER TABLE 2". **Confirmed**

#### Bay `G6-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-ECS-B01` |
| Fixture | `G6-ECS` — endcap (**Confirmed**) |
| Area / aisle | G6 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=41.5, y=34.8 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `kitchen` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `DISPLAY-TIER2-T3` (tier table, 1.4 ft), `DISPLAY-TIER2-T2` (tier table, 2.8 ft), `DISPLAY-TIER2-T1` (tier table, 4.2 ft), `G7-ECS` (endcap, 7.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-ECS-B01-S1` | `G6-ECS-B01` | bottom (S1, 0.52–1.51 ft) | 2.40×0.99 · 1024×422 · 2.424 | mixing bowls, colanders and stacked plasticware (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-ECS-B01-S1.jpg` |
| `G6-ECS-B01-S2` | `G6-ECS-B01` | lower-middle (S2, 1.67–2.66 ft) | 2.40×0.99 · 1024×422 · 2.424 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-ECS-B01-S2.jpg` |
| `G6-ECS-B01-S3` | `G6-ECS-B01` | lower-middle (S3, 2.82–3.76 ft) | 2.40×0.94 · 1024×401 · 2.553 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-ECS-B01-S3.jpg` |
| `G6-ECS-B01-S4` | `G6-ECS-B01` | top (S4, 3.92–4.79 ft) | 2.40×0.87 · 1024×371 · 2.759 | boxed glassware and mugs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-ECS-B01-S4.jpg` |
| `G6-ECS-B01-ALL` | `G6-ECS-B01` | whole bay (0.52–4.79 ft) | 2.40×4.27 · 576×1024 · 0.562 | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-ECS-B01-ALL.jpg` |

<a id="fixture-g7-ecn"></a>
### Fixture `G7-ECN` — endcap
Location: G7 / side EC; faces north (+y, toward the back wall); spans x 48.2–48.2 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 12". **Confirmed**

#### Bay `G7-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-ECN-B01` |
| Fixture | `G7-ECN` — endcap (**Confirmed**) |
| Area / aisle | G7 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=48.2, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bath textiles` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-ECN` (endcap, 6.7 ft), `G8-ECN` (endcap, 6.7 ft), `Back_wall-` (wall shelving, 8.5 ft), `G5-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-ECN-B01-S1` | `G7-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | bath mats and towel bundles (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-ECN-B01-S1.jpg` |
| `G7-ECN-B01-S2` | `G7-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECN-B01-S2.jpg` |
| `G7-ECN-B01-S3` | `G7-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECN-B01-S3.jpg` |
| `G7-ECN-B01-S4` | `G7-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECN-B01-S4.jpg` |
| `G7-ECN-B01-S5` | `G7-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECN-B01-S5.jpg` |
| `G7-ECN-B01-S6` | `G7-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | shower curtains and liners in flat packages (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | ~2 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-ECN-B01-S6.jpg` |
| `G7-ECN-B01-ALL` | `G7-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-ECN-B01-ALL.jpg` |

<a id="fixture-g7-ecs"></a>
### Fixture `G7-ECS` — endcap
Location: G7 / side EC; faces south (−y, toward the front/registers); spans x 48.2–48.2 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 01". **Confirmed**

#### Bay `G7-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-ECS-B01` |
| Fixture | `G7-ECS` — endcap (**Confirmed**) |
| Area / aisle | G7 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=48.2, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bedding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-ECW` (endcap, 6.3 ft), `G8-ECS` (endcap, 6.7 ft), `DISPLAY-TIER2-T1` (tier table, 6.7 ft), `DISPLAY-TIER2-T2` (tier table, 6.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-ECS-B01-S1` | `G7-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | bed pillows and bagged comforters (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-ECS-B01-S1.jpg` |
| `G7-ECS-B01-S2` | `G7-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECS-B01-S2.jpg` |
| `G7-ECS-B01-S3` | `G7-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECS-B01-S3.jpg` |
| `G7-ECS-B01-S4` | `G7-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECS-B01-S4.jpg` |
| `G7-ECS-B01-S5` | `G7-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-ECS-B01-S5.jpg` |
| `G7-ECS-B01-S6` | `G7-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | decorative pillows and throws (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | ~2 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-ECS-B01-S6.jpg` |
| `G7-ECS-B01-ALL` | `G7-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-ECS-B01-ALL.jpg` |

<a id="fixture-g8-ecn"></a>
### Fixture `G8-ECN` — endcap
Location: G8 / side EC; faces north (+y, toward the back wall); spans x 55.0–55.0 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 13". **Confirmed**

#### Bay `G8-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-ECN-B01` |
| Fixture | `G8-ECN` — endcap (**Confirmed**) |
| Area / aisle | G8 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=55.0, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `Back_wall-` (wall shelving, 4.8 ft), `G9-ECN` (endcap, 6.7 ft), `G7-ECN` (endcap, 6.7 ft), `G10-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-ECN-B01-S1` | `G8-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-ECN-B01-S1.jpg` |
| `G8-ECN-B01-S2` | `G8-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECN-B01-S2.jpg` |
| `G8-ECN-B01-S3` | `G8-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECN-B01-S3.jpg` |
| `G8-ECN-B01-S4` | `G8-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECN-B01-S4.jpg` |
| `G8-ECN-B01-S5` | `G8-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECN-B01-S5.jpg` |
| `G8-ECN-B01-S6` | `G8-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-ECN-B01-S6.jpg` |
| `G8-ECN-B01-ALL` | `G8-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-ECN-B01-ALL.jpg` |

<a id="fixture-g8-ecs"></a>
### Fixture `G8-ECS` — endcap
Location: G8 / side EC; faces south (−y, toward the front/registers); spans x 55.0–55.0 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC GREETING CARDS". **Confirmed**

#### Bay `G8-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-ECS-B01` |
| Fixture | `G8-ECS` — endcap (**Confirmed**) |
| Area / aisle | G8 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=55.0, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `greeting cards` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 5.9 ft), `G9-ECS` (endcap, 6.7 ft), `G7-ECS` (endcap, 6.7 ft), `I1-S` (island, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-ECS-B01-S1` | `G8-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | boxed card assortments and mailing envelopes (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-ECS-B01-S1.jpg` |
| `G8-ECS-B01-S2` | `G8-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECS-B01-S2.jpg` |
| `G8-ECS-B01-S3` | `G8-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECS-B01-S3.jpg` |
| `G8-ECS-B01-S4` | `G8-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECS-B01-S4.jpg` |
| `G8-ECS-B01-S5` | `G8-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-ECS-B01-S5.jpg` |
| `G8-ECS-B01-S6` | `G8-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | occasion caption headers and boxed cards (**Inferred**) | folded cardstock in plastic pockets, envelopes | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-ECS-B01-S6.jpg` |
| `G8-ECS-B01-ALL` | `G8-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) | folded cardstock in plastic pockets, envelopes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-ECS-B01-ALL.jpg` |

<a id="fixture-g9-ecn"></a>
### Fixture `G9-ECN` — endcap
Location: G9 / side EC; faces north (+y, toward the back wall); spans x 61.7–61.7 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 14". **Confirmed**

#### Bay `G9-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-ECN-B01` |
| Fixture | `G9-ECN` — endcap (**Confirmed**) |
| Area / aisle | G9 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=61.7, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-ECN` (endcap, 6.7 ft), `G10-ECN` (endcap, 6.7 ft), `Back_wall-` (wall shelving, 8.0 ft), `G7-ECN` (endcap, 13.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-ECN-B01-S1` | `G9-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-ECN-B01-S1.jpg` |
| `G9-ECN-B01-S2` | `G9-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECN-B01-S2.jpg` |
| `G9-ECN-B01-S3` | `G9-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECN-B01-S3.jpg` |
| `G9-ECN-B01-S4` | `G9-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECN-B01-S4.jpg` |
| `G9-ECN-B01-S5` | `G9-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECN-B01-S5.jpg` |
| `G9-ECN-B01-S6` | `G9-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-ECN-B01-S6.jpg` |
| `G9-ECN-B01-ALL` | `G9-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-ECN-B01-ALL.jpg` |

<a id="fixture-g9-ecs"></a>
### Fixture `G9-ECS` — endcap
Location: G9 / side EC; faces south (−y, toward the front/registers); spans x 61.7–61.7 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC LEGO". **Confirmed**

#### Bay `G9-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-ECS-B01` |
| Fixture | `G9-ECS` — endcap (**Confirmed**) |
| Area / aisle | G9 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=61.7, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-N` (island, 6.3 ft), `G8-ECS` (endcap, 6.7 ft), `G10-ECS` (endcap, 6.7 ft), `I1-S` (island, 8.4 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-ECS-B01-S1` | `G9-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-ECS-B01-S1.jpg` |
| `G9-ECS-B01-S2` | `G9-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECS-B01-S2.jpg` |
| `G9-ECS-B01-S3` | `G9-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECS-B01-S3.jpg` |
| `G9-ECS-B01-S4` | `G9-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECS-B01-S4.jpg` |
| `G9-ECS-B01-S5` | `G9-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-ECS-B01-S5.jpg` |
| `G9-ECS-B01-S6` | `G9-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-ECS-B01-S6.jpg` |
| `G9-ECS-B01-ALL` | `G9-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-ECS-B01-ALL.jpg` |

<a id="fixture-g6-w"></a>
### Fixture `G6-W` — gondola
Location: G6 / side W; faces west (−x, toward the left/HBA wall); spans x 40.3–40.3 ft, y 38.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Z Dinnerware/Flatware (4 ft); Z Glassware/Hydration (4 ft); Z Pantry (4 ft); Food storage (8 ft); Foil pans (4 ft). **Confirmed**

#### Bay `G6-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B01` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=38.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `kitchen` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B01-S1` | `G6-W-B01` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | mixing bowls, colanders and stacked plasticware (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B01-S1.jpg` |
| `G6-W-B01-S2` | `G6-W-B01` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B01-S2.jpg` |
| `G6-W-B01-S3` | `G6-W-B01` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B01-S3.jpg` |
| `G6-W-B01-S4` | `G6-W-B01` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed glassware and mugs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B01-S4.jpg` |
| `G6-W-B01-ALL` | `G6-W-B01` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B01-ALL.jpg` |

#### Bay `G6-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B02` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=42.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `kitchen` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B02-S1` | `G6-W-B02` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | mixing bowls, colanders and stacked plasticware (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B02-S1.jpg` |
| `G6-W-B02-S2` | `G6-W-B02` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B02-S2.jpg` |
| `G6-W-B02-S3` | `G6-W-B02` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B02-S3.jpg` |
| `G6-W-B02-S4` | `G6-W-B02` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed glassware and mugs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B02-S4.jpg` |
| `G6-W-B02-ALL` | `G6-W-B02` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B02-ALL.jpg` |

#### Bay `G6-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B03` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=46.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `kitchen` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B03-S1` | `G6-W-B03` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | mixing bowls, colanders and stacked plasticware (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B03-S1.jpg` |
| `G6-W-B03-S2` | `G6-W-B03` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B03-S2.jpg` |
| `G6-W-B03-S3` | `G6-W-B03` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | carded utensils, gadgets and towels on pegs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B03-S3.jpg` |
| `G6-W-B03-S4` | `G6-W-B03` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | boxed glassware and mugs (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B03-S4.jpg` |
| `G6-W-B03-ALL` | `G6-W-B03` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Kitchen/tabletop domestics: kitchen gadgets, utensils, dish towels, measuring cups, storage containers and small dinnerware items. (**Inferred**) | blister cards, header bags, open stacked plastic and ceramic | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B03-ALL.jpg` |

#### Bay `G6-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B04` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=50.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `food storage` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Food storage: plastic containers with lids, storage sets and lunch kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B04-S1` | `G6-W-B04` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large containers (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B04-S1.jpg` |
| `G6-W-B04-S2` | `G6-W-B04` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | storage sets (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B04-S2.jpg` |
| `G6-W-B04-S3` | `G6-W-B04` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | storage sets (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B04-S3.jpg` |
| `G6-W-B04-S4` | `G6-W-B04` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small containers (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B04-S4.jpg` |
| `G6-W-B04-ALL` | `G6-W-B04` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Food storage: plastic containers with lids, storage sets and lunch kits. (**Inferred**) | clear plastic with paper labels | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B04-ALL.jpg` |

#### Bay `G6-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B05` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=54.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `food storage` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Food storage: plastic containers with lids, storage sets and lunch kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B05-S1` | `G6-W-B05` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large containers (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B05-S1.jpg` |
| `G6-W-B05-S2` | `G6-W-B05` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | storage sets (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B05-S2.jpg` |
| `G6-W-B05-S3` | `G6-W-B05` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | storage sets (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B05-S3.jpg` |
| `G6-W-B05-S4` | `G6-W-B05` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small containers (**Inferred**) | clear plastic with paper labels | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B05-S4.jpg` |
| `G6-W-B05-ALL` | `G6-W-B05` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Food storage: plastic containers with lids, storage sets and lunch kits. (**Inferred**) | clear plastic with paper labels | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B05-ALL.jpg` |

#### Bay `G6-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-W-B06` |
| Fixture | `G6-W` — gondola (**Confirmed**) |
| Area / aisle | G6 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=40.3, y=58.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `foil pans` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-E` (gondola, 2.5 ft), `G7-W` (gondola, 7.0 ft), `G5-E` (gondola, 7.3 ft), `G5-W` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Foil pans and bakeware disposables: aluminum roasting pans, cake pans, pie tins and lids in stacked shrink-wrapped packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-W-B06-S1` | `G6-W-B06` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large roasting pans and value bundles (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 4–6 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-W-B06-S1.jpg` |
| `G6-W-B06-S2` | `G6-W-B06` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | medium baking pans with lids (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B06-S2.jpg` |
| `G6-W-B06-S3` | `G6-W-B06` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | medium baking pans with lids (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 4–6 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-W-B06-S3.jpg` |
| `G6-W-B06-S4` | `G6-W-B06` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small loaf/pie tins in packs (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | 4–6 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-W-B06-S4.jpg` |
| `G6-W-B06-ALL` | `G6-W-B06` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Foil pans and bakeware disposables: aluminum roasting pans, cake pans, pie tins and lids in stacked shrink-wrapped packs. (**Inferred**) | shiny aluminum stacks with paper labels, shrink-wrap | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-W-B06-ALL.jpg` |

<a id="fixture-g6-e"></a>
### Fixture `G6-E` — gondola
Location: G6 / side E; faces east (+x, toward the right/cooler wall); spans x 42.8–42.8 ft, y 38.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Z Rugs (4 ft); Z Bath rugs (4 ft); Z Baskets (8 ft); Z Furniture (4 ft); Z Bath org (4 ft). **Confirmed**

#### Bay `G6-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B01` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=38.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `rugs` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Rugs and bath rugs: rolled and folded accent rugs and bath mats. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B01-S1` | `G6-E-B01` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | rolled rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B01-S1.jpg` |
| `G6-E-B01-S2` | `G6-E-B01` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | folded accent rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B01-S2.jpg` |
| `G6-E-B01-S3` | `G6-E-B01` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | folded accent rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B01-S3.jpg` |
| `G6-E-B01-S4` | `G6-E-B01` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small bath mats (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B01-S4.jpg` |
| `G6-E-B01-ALL` | `G6-E-B01` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Rugs and bath rugs: rolled and folded accent rugs and bath mats. (**Inferred**) | banded rolls, folded stacks | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B01-ALL.jpg` |

#### Bay `G6-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B02` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=42.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `rugs` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Rugs and bath rugs: rolled and folded accent rugs and bath mats. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B02-S1` | `G6-E-B02` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | rolled rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B02-S1.jpg` |
| `G6-E-B02-S2` | `G6-E-B02` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | folded accent rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B02-S2.jpg` |
| `G6-E-B02-S3` | `G6-E-B02` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | folded accent rugs (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B02-S3.jpg` |
| `G6-E-B02-S4` | `G6-E-B02` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small bath mats (**Inferred**) | banded rolls, folded stacks | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B02-S4.jpg` |
| `G6-E-B02-ALL` | `G6-E-B02` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Rugs and bath rugs: rolled and folded accent rugs and bath mats. (**Inferred**) | banded rolls, folded stacks | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B02-ALL.jpg` |

#### Bay `G6-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B03` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=46.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `storage` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Baskets and storage: woven baskets, fabric cubes and bins. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B03-S1` | `G6-E-B03` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large baskets (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B03-S1.jpg` |
| `G6-E-B03-S2` | `G6-E-B03` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | fabric bins (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B03-S2.jpg` |
| `G6-E-B03-S3` | `G6-E-B03` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | fabric bins (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B03-S3.jpg` |
| `G6-E-B03-S4` | `G6-E-B03` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small baskets (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B03-S4.jpg` |
| `G6-E-B03-ALL` | `G6-E-B03` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Baskets and storage: woven baskets, fabric cubes and bins. (**Inferred**) | woven and fabric open containers | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B03-ALL.jpg` |

#### Bay `G6-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B04` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=50.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `storage` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Baskets and storage: woven baskets, fabric cubes and bins. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B04-S1` | `G6-E-B04` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large baskets (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B04-S1.jpg` |
| `G6-E-B04-S2` | `G6-E-B04` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | fabric bins (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B04-S2.jpg` |
| `G6-E-B04-S3` | `G6-E-B04` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | fabric bins (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B04-S3.jpg` |
| `G6-E-B04-S4` | `G6-E-B04` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small baskets (**Inferred**) | woven and fabric open containers | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B04-S4.jpg` |
| `G6-E-B04-ALL` | `G6-E-B04` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Baskets and storage: woven baskets, fabric cubes and bins. (**Inferred**) | woven and fabric open containers | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B04-ALL.jpg` |

#### Bay `G6-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B05` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=54.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `furniture` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Furniture: boxed ready-to-assemble small furniture and folding seating. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B05-S1` | `G6-E-B05` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | large boxed furniture (**Inferred**) | corrugated boxes | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B05-S1.jpg` |
| `G6-E-B05-S2` | `G6-E-B05` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | boxed items (**Inferred**) | corrugated boxes | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B05-S2.jpg` |
| `G6-E-B05-S3` | `G6-E-B05` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed items (**Inferred**) | corrugated boxes | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B05-S3.jpg` |
| `G6-E-B05-S4` | `G6-E-B05` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small stools (**Inferred**) | corrugated boxes | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B05-S4.jpg` |
| `G6-E-B05-ALL` | `G6-E-B05` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Furniture: boxed ready-to-assemble small furniture and folding seating. (**Inferred**) | corrugated boxes | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B05-ALL.jpg` |

#### Bay `G6-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G6-E-B06` |
| Fixture | `G6-E` — gondola (**Confirmed**) |
| Area / aisle | G6 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 4.27 ft merchandised height (0.52–4.79 ft above floor); bay center x=42.8, y=58.0 ft |
| Shelf targets | 4 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bath organization` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G6-W` (gondola, 2.5 ft), `G7-W` (gondola, 4.7 ft), `G7-E` (gondola, 7.0 ft), `G5-E` (gondola, 9.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bath organization: shower caddies, bathroom accessories and storage bins. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G6-E-B06-S1` | `G6-E-B06` | bottom (S1, 0.52–1.51 ft) | 3.90×0.99 · 1024×260 · 3.939 | bins (**Inferred**) | boxed and open plastic/metal | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G6-E-B06-S1.jpg` |
| `G6-E-B06-S2` | `G6-E-B06` | lower-middle (S2, 1.67–2.66 ft) | 3.90×0.99 · 1024×260 · 3.939 | shower caddies (**Inferred**) | boxed and open plastic/metal | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B06-S2.jpg` |
| `G6-E-B06-S3` | `G6-E-B06` | lower-middle (S3, 2.82–3.76 ft) | 3.90×0.94 · 1024×247 · 4.149 | shower caddies (**Inferred**) | boxed and open plastic/metal | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G6-E-B06-S3.jpg` |
| `G6-E-B06-S4` | `G6-E-B06` | top (S4, 3.92–4.79 ft) | 3.90×0.87 · 1024×228 · 4.483 | small accessories (**Inferred**) | boxed and open plastic/metal | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G6-E-B06-S4.jpg` |
| `G6-E-B06-ALL` | `G6-E-B06` | whole bay (0.52–4.79 ft) | 3.90×4.27 · 935×1024 · 0.913 | Bath organization: shower caddies, bathroom accessories and storage bins. (**Inferred**) | boxed and open plastic/metal | Full-bay straight-on composite of all 4 shelves; only used when one image should cover the bay.; status: placeholder; file `G6-E-B06-ALL.jpg` |

<a id="fixture-g7-w"></a>
### Fixture `G7-W` — gondola
Location: G7 / side W; faces west (−x, toward the left/HBA wall); spans x 47.0–47.0 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Z Decorative pillows/Throws (8 ft); Z Sheets/Comforters (4 ft); Bedding (4 ft); Bath/Shower (12 ft). **Confirmed**

#### Bay `G7-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B01` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bedding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B01-S1` | `G7-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bed pillows and bagged comforters (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B01-S1.jpg` |
| `G7-W-B01-S2` | `G7-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B01-S2.jpg` |
| `G7-W-B01-S3` | `G7-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B01-S3.jpg` |
| `G7-W-B01-S4` | `G7-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B01-S4.jpg` |
| `G7-W-B01-S5` | `G7-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B01-S5.jpg` |
| `G7-W-B01-S6` | `G7-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | decorative pillows and throws (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B01-S6.jpg` |
| `G7-W-B01-ALL` | `G7-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B01-ALL.jpg` |

#### Bay `G7-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B02` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bedding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B02-S1` | `G7-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bed pillows and bagged comforters (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B02-S1.jpg` |
| `G7-W-B02-S2` | `G7-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B02-S2.jpg` |
| `G7-W-B02-S3` | `G7-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B02-S3.jpg` |
| `G7-W-B02-S4` | `G7-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B02-S4.jpg` |
| `G7-W-B02-S5` | `G7-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B02-S5.jpg` |
| `G7-W-B02-S6` | `G7-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | decorative pillows and throws (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B02-S6.jpg` |
| `G7-W-B02-ALL` | `G7-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B02-ALL.jpg` |

#### Bay `G7-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B03` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bedding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B03-S1` | `G7-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bed pillows and bagged comforters (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B03-S1.jpg` |
| `G7-W-B03-S2` | `G7-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B03-S2.jpg` |
| `G7-W-B03-S3` | `G7-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B03-S3.jpg` |
| `G7-W-B03-S4` | `G7-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B03-S4.jpg` |
| `G7-W-B03-S5` | `G7-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B03-S5.jpg` |
| `G7-W-B03-S6` | `G7-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | decorative pillows and throws (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B03-S6.jpg` |
| `G7-W-B03-ALL` | `G7-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B03-ALL.jpg` |

#### Bay `G7-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B04` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bedding` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B04-S1` | `G7-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bed pillows and bagged comforters (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B04-S1.jpg` |
| `G7-W-B04-S2` | `G7-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B04-S2.jpg` |
| `G7-W-B04-S3` | `G7-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B04-S3.jpg` |
| `G7-W-B04-S4` | `G7-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B04-S4.jpg` |
| `G7-W-B04-S5` | `G7-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sheet sets in printed packages (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B04-S5.jpg` |
| `G7-W-B04-S6` | `G7-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | decorative pillows and throws (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | 2–4 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B04-S6.jpg` |
| `G7-W-B04-ALL` | `G7-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bedding: sheet sets, pillows, throws and comforters in zippered vinyl bags or bands, stacked by size. (**Inferred**) | zippered vinyl bags, cardboard-banded sets, soft plush stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B04-ALL.jpg` |

#### Bay `G7-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B05` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bath textiles` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B05-S1` | `G7-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bath mats and towel bundles (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B05-S1.jpg` |
| `G7-W-B05-S2` | `G7-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B05-S2.jpg` |
| `G7-W-B05-S3` | `G7-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B05-S3.jpg` |
| `G7-W-B05-S4` | `G7-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B05-S4.jpg` |
| `G7-W-B05-S5` | `G7-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B05-S5.jpg` |
| `G7-W-B05-S6` | `G7-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | shower curtains and liners in flat packages (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B05-S6.jpg` |
| `G7-W-B05-ALL` | `G7-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B05-ALL.jpg` |

#### Bay `G7-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B06` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bath textiles` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B06-S1` | `G7-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bath mats and towel bundles (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B06-S1.jpg` |
| `G7-W-B06-S2` | `G7-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B06-S2.jpg` |
| `G7-W-B06-S3` | `G7-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B06-S3.jpg` |
| `G7-W-B06-S4` | `G7-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B06-S4.jpg` |
| `G7-W-B06-S5` | `G7-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B06-S5.jpg` |
| `G7-W-B06-S6` | `G7-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | shower curtains and liners in flat packages (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B06-S6.jpg` |
| `G7-W-B06-ALL` | `G7-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B06-ALL.jpg` |

#### Bay `G7-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-W-B07` |
| Fixture | `G7-W` — gondola (**Confirmed**) |
| Area / aisle | G7 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=47.0, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bath textiles` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-E` (gondola, 2.5 ft), `G6-E` (gondola, 4.7 ft), `G8-W` (gondola, 6.7 ft), `G6-W` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-W-B07-S1` | `G7-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bath mats and towel bundles (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-W-B07-S1.jpg` |
| `G7-W-B07-S2` | `G7-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B07-S2.jpg` |
| `G7-W-B07-S3` | `G7-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B07-S3.jpg` |
| `G7-W-B07-S4` | `G7-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B07-S4.jpg` |
| `G7-W-B07-S5` | `G7-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | neatly folded towels stacked in color blocks (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-W-B07-S5.jpg` |
| `G7-W-B07-S6` | `G7-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | shower curtains and liners in flat packages (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | 3–5 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-W-B07-S6.jpg` |
| `G7-W-B07-ALL` | `G7-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bath textiles: folded bath towels, hand towels and washcloths in solid colors, shower curtains and liners in flat packs. (**Inferred**) | folded fabric stacks with paper bands, flat poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-W-B07-ALL.jpg` |

<a id="fixture-g7-e"></a>
### Fixture `G7-E` — gondola
Location: G7 / side E; faces east (+x, toward the right/cooler wall); spans x 49.5–49.5 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Greeting cards (16 ft); Mailing (4 ft); Giftwrap (A/B) (16 ft). **Confirmed**

#### Bay `G7-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B01` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `greeting cards` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B01-S1` | `G7-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed card assortments and mailing envelopes (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B01-S1.jpg` |
| `G7-E-B01-S2` | `G7-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B01-S2.jpg` |
| `G7-E-B01-S3` | `G7-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B01-S3.jpg` |
| `G7-E-B01-S4` | `G7-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B01-S4.jpg` |
| `G7-E-B01-S5` | `G7-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B01-S5.jpg` |
| `G7-E-B01-S6` | `G7-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | occasion caption headers and boxed cards (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B01-S6.jpg` |
| `G7-E-B01-ALL` | `G7-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) | folded cardstock in plastic pockets, envelopes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B01-ALL.jpg` |

#### Bay `G7-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B02` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `greeting cards` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B02-S1` | `G7-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed card assortments and mailing envelopes (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B02-S1.jpg` |
| `G7-E-B02-S2` | `G7-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B02-S2.jpg` |
| `G7-E-B02-S3` | `G7-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B02-S3.jpg` |
| `G7-E-B02-S4` | `G7-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B02-S4.jpg` |
| `G7-E-B02-S5` | `G7-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B02-S5.jpg` |
| `G7-E-B02-S6` | `G7-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | occasion caption headers and boxed cards (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B02-S6.jpg` |
| `G7-E-B02-ALL` | `G7-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) | folded cardstock in plastic pockets, envelopes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B02-ALL.jpg` |

#### Bay `G7-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B03` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `greeting cards` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B03-S1` | `G7-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | boxed card assortments and mailing envelopes (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B03-S1.jpg` |
| `G7-E-B03-S2` | `G7-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B03-S2.jpg` |
| `G7-E-B03-S3` | `G7-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B03-S3.jpg` |
| `G7-E-B03-S4` | `G7-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B03-S4.jpg` |
| `G7-E-B03-S5` | `G7-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | single cards in tiered pockets, colorful fronts (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B03-S5.jpg` |
| `G7-E-B03-S6` | `G7-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | occasion caption headers and boxed cards (**Inferred**) | folded cardstock in plastic pockets, envelopes | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B03-S6.jpg` |
| `G7-E-B03-ALL` | `G7-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Greeting cards: card rack pockets by occasion (birthday, sympathy, anniversary) with envelopes, plus mailing supplies. (**Inferred**) | folded cardstock in plastic pockets, envelopes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B03-ALL.jpg` |

#### Bay `G7-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B04` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `mixed` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B04-S1` | `G7-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bulky items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B04-S1.jpg` |
| `G7-E-B04-S2` | `G7-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B04-S2.jpg` |
| `G7-E-B04-S3` | `G7-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B04-S3.jpg` |
| `G7-E-B04-S4` | `G7-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B04-S4.jpg` |
| `G7-E-B04-S5` | `G7-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B04-S5.jpg` |
| `G7-E-B04-S6` | `G7-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | smaller items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B04-S6.jpg` |
| `G7-E-B04-ALL` | `G7-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) | mixed | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B04-ALL.jpg` |

#### Bay `G7-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B05` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B05-S1` | `G7-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B05-S1.jpg` |
| `G7-E-B05-S2` | `G7-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B05-S2.jpg` |
| `G7-E-B05-S3` | `G7-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B05-S3.jpg` |
| `G7-E-B05-S4` | `G7-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B05-S4.jpg` |
| `G7-E-B05-S5` | `G7-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B05-S5.jpg` |
| `G7-E-B05-S6` | `G7-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B05-S6.jpg` |
| `G7-E-B05-ALL` | `G7-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B05-ALL.jpg` |

#### Bay `G7-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B06` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B06-S1` | `G7-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B06-S1.jpg` |
| `G7-E-B06-S2` | `G7-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B06-S2.jpg` |
| `G7-E-B06-S3` | `G7-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B06-S3.jpg` |
| `G7-E-B06-S4` | `G7-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B06-S4.jpg` |
| `G7-E-B06-S5` | `G7-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B06-S5.jpg` |
| `G7-E-B06-S6` | `G7-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B06-S6.jpg` |
| `G7-E-B06-ALL` | `G7-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B06-ALL.jpg` |

#### Bay `G7-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G7-E-B07` |
| Fixture | `G7-E` — gondola (**Confirmed**) |
| Area / aisle | G7 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=49.5, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G7-W` (gondola, 2.5 ft), `G8-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G6-E` (gondola, 7.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G7-E-B07-S1` | `G7-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G7-E-B07-S1.jpg` |
| `G7-E-B07-S2` | `G7-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B07-S2.jpg` |
| `G7-E-B07-S3` | `G7-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B07-S3.jpg` |
| `G7-E-B07-S4` | `G7-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B07-S4.jpg` |
| `G7-E-B07-S5` | `G7-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G7-E-B07-S5.jpg` |
| `G7-E-B07-S6` | `G7-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G7-E-B07-S6.jpg` |
| `G7-E-B07-ALL` | `G7-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G7-E-B07-ALL.jpg` |

<a id="fixture-g8-w"></a>
### Fixture `G8-W` — gondola
Location: G8 / side W; faces west (−x, toward the left/HBA wall); spans x 53.7–53.7 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Party goods/Party balloons (20 ft); Giftwrap (C/D) (16 ft). **Confirmed**

#### Bay `G8-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B01` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `party` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B01-S1` | `G8-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large party packs and tablecovers (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B01-S1.jpg` |
| `G8-W-B01-S2` | `G8-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B01-S2.jpg` |
| `G8-W-B01-S3` | `G8-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B01-S3.jpg` |
| `G8-W-B01-S4` | `G8-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B01-S4.jpg` |
| `G8-W-B01-S5` | `G8-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B01-S5.jpg` |
| `G8-W-B01-S6` | `G8-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | balloon packs and candles (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B01-S6.jpg` |
| `G8-W-B01-ALL` | `G8-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) | header bags, cello packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B01-ALL.jpg` |

#### Bay `G8-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B02` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `party` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B02-S1` | `G8-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large party packs and tablecovers (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B02-S1.jpg` |
| `G8-W-B02-S2` | `G8-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B02-S2.jpg` |
| `G8-W-B02-S3` | `G8-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B02-S3.jpg` |
| `G8-W-B02-S4` | `G8-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B02-S4.jpg` |
| `G8-W-B02-S5` | `G8-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B02-S5.jpg` |
| `G8-W-B02-S6` | `G8-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | balloon packs and candles (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B02-S6.jpg` |
| `G8-W-B02-ALL` | `G8-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) | header bags, cello packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B02-ALL.jpg` |

#### Bay `G8-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B03` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `party` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B03-S1` | `G8-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large party packs and tablecovers (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B03-S1.jpg` |
| `G8-W-B03-S2` | `G8-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B03-S2.jpg` |
| `G8-W-B03-S3` | `G8-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B03-S3.jpg` |
| `G8-W-B03-S4` | `G8-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B03-S4.jpg` |
| `G8-W-B03-S5` | `G8-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | themed plates/napkins (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B03-S5.jpg` |
| `G8-W-B03-S6` | `G8-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | balloon packs and candles (**Inferred**) | header bags, cello packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B03-S6.jpg` |
| `G8-W-B03-ALL` | `G8-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Party goods and balloons: party plates, napkins, banners, candles and balloon packs. (**Inferred**) | header bags, cello packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B03-ALL.jpg` |

#### Bay `G8-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B04` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `mixed` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B04-S1` | `G8-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bulky items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B04-S1.jpg` |
| `G8-W-B04-S2` | `G8-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B04-S2.jpg` |
| `G8-W-B04-S3` | `G8-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B04-S3.jpg` |
| `G8-W-B04-S4` | `G8-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B04-S4.jpg` |
| `G8-W-B04-S5` | `G8-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | core items of each adjacent category (**Proposed**) | mixed | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B04-S5.jpg` |
| `G8-W-B04-S6` | `G8-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | smaller items from adjacent categories (**Proposed**) | mixed | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B04-S6.jpg` |
| `G8-W-B04-ALL` | `G8-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mixed bay spanning two layout segments; merchandise transitions between the adjacent categories. (**Proposed**) | mixed | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B04-ALL.jpg` |

#### Bay `G8-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B05` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B05-S1` | `G8-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B05-S1.jpg` |
| `G8-W-B05-S2` | `G8-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B05-S2.jpg` |
| `G8-W-B05-S3` | `G8-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B05-S3.jpg` |
| `G8-W-B05-S4` | `G8-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B05-S4.jpg` |
| `G8-W-B05-S5` | `G8-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B05-S5.jpg` |
| `G8-W-B05-S6` | `G8-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B05-S6.jpg` |
| `G8-W-B05-ALL` | `G8-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B05-ALL.jpg` |

#### Bay `G8-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B06` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B06-S1` | `G8-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B06-S1.jpg` |
| `G8-W-B06-S2` | `G8-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B06-S2.jpg` |
| `G8-W-B06-S3` | `G8-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B06-S3.jpg` |
| `G8-W-B06-S4` | `G8-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B06-S4.jpg` |
| `G8-W-B06-S5` | `G8-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B06-S5.jpg` |
| `G8-W-B06-S6` | `G8-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B06-S6.jpg` |
| `G8-W-B06-ALL` | `G8-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B06-ALL.jpg` |

#### Bay `G8-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-W-B07` |
| Fixture | `G8-W` — gondola (**Confirmed**) |
| Area / aisle | G8 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=53.7, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `giftwrap` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-E` (gondola, 2.5 ft), `G7-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G7-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-W-B07-S1` | `G8-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | upright wrapping-paper rolls in bins (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-W-B07-S1.jpg` |
| `G8-W-B07-S2` | `G8-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B07-S2.jpg` |
| `G8-W-B07-S3` | `G8-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B07-S3.jpg` |
| `G8-W-B07-S4` | `G8-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B07-S4.jpg` |
| `G8-W-B07-S5` | `G8-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gift bags hung by size with printed patterns (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-W-B07-S5.jpg` |
| `G8-W-B07-S6` | `G8-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | bags of bows, ribbon spools and tissue packs (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-W-B07-S6.jpg` |
| `G8-W-B07-ALL` | `G8-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Gift wrap: rolls of wrapping paper in bins/rails, gift bags in assorted sizes on pegs, tissue paper, bows and ribbons. (**Inferred**) | paper tubes, printed paper gift bags, cello-wrapped tissue | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-W-B07-ALL.jpg` |

<a id="fixture-g8-e"></a>
### Fixture `G8-E` — gondola
Location: G8 / side E; faces east (+x, toward the right/cooler wall); spans x 56.2–56.2 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Paper crafts (4 ft); Crafts (16 ft); Poster (4 ft); Books (4 ft). **Confirmed**

#### Bay `G8-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B01` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crafts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B01-S1` | `G8-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins of yarn and foam (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B01-S1.jpg` |
| `G8-E-B01-S2` | `G8-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B01-S2.jpg` |
| `G8-E-B01-S3` | `G8-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B01-S3.jpg` |
| `G8-E-B01-S4` | `G8-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B01-S4.jpg` |
| `G8-E-B01-S5` | `G8-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B01-S5.jpg` |
| `G8-E-B01-S6` | `G8-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | craft kits (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B01-S6.jpg` |
| `G8-E-B01-ALL` | `G8-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) | blister cards, bags, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B01-ALL.jpg` |

#### Bay `G8-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B02` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crafts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B02-S1` | `G8-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins of yarn and foam (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B02-S1.jpg` |
| `G8-E-B02-S2` | `G8-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B02-S2.jpg` |
| `G8-E-B02-S3` | `G8-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B02-S3.jpg` |
| `G8-E-B02-S4` | `G8-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B02-S4.jpg` |
| `G8-E-B02-S5` | `G8-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B02-S5.jpg` |
| `G8-E-B02-S6` | `G8-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | craft kits (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B02-S6.jpg` |
| `G8-E-B02-ALL` | `G8-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) | blister cards, bags, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B02-ALL.jpg` |

#### Bay `G8-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B03` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crafts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B03-S1` | `G8-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins of yarn and foam (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B03-S1.jpg` |
| `G8-E-B03-S2` | `G8-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B03-S2.jpg` |
| `G8-E-B03-S3` | `G8-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B03-S3.jpg` |
| `G8-E-B03-S4` | `G8-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B03-S4.jpg` |
| `G8-E-B03-S5` | `G8-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B03-S5.jpg` |
| `G8-E-B03-S6` | `G8-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | craft kits (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B03-S6.jpg` |
| `G8-E-B03-ALL` | `G8-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) | blister cards, bags, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B03-ALL.jpg` |

#### Bay `G8-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B04` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crafts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B04-S1` | `G8-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins of yarn and foam (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B04-S1.jpg` |
| `G8-E-B04-S2` | `G8-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B04-S2.jpg` |
| `G8-E-B04-S3` | `G8-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B04-S3.jpg` |
| `G8-E-B04-S4` | `G8-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B04-S4.jpg` |
| `G8-E-B04-S5` | `G8-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B04-S5.jpg` |
| `G8-E-B04-S6` | `G8-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | craft kits (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B04-S6.jpg` |
| `G8-E-B04-ALL` | `G8-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) | blister cards, bags, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B04-ALL.jpg` |

#### Bay `G8-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B05` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `crafts` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B05-S1` | `G8-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bins of yarn and foam (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B05-S1.jpg` |
| `G8-E-B05-S2` | `G8-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B05-S2.jpg` |
| `G8-E-B05-S3` | `G8-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B05-S3.jpg` |
| `G8-E-B05-S4` | `G8-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B05-S4.jpg` |
| `G8-E-B05-S5` | `G8-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded craft supplies (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B05-S5.jpg` |
| `G8-E-B05-S6` | `G8-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | craft kits (**Inferred**) | blister cards, bags, boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B05-S6.jpg` |
| `G8-E-B05-ALL` | `G8-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Crafts: craft paint, glue, foam sheets, yarn and kids craft kits. (**Inferred**) | blister cards, bags, boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B05-ALL.jpg` |

#### Bay `G8-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B06` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `poster board` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Poster board and paper crafts: poster boards in sleeves, foam boards and construction paper. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B06-S1` | `G8-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | foam boards (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B06-S1.jpg` |
| `G8-E-B06-S2` | `G8-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | poster boards in vertical racks (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B06-S2.jpg` |
| `G8-E-B06-S3` | `G8-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | poster boards in vertical racks (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B06-S3.jpg` |
| `G8-E-B06-S4` | `G8-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | poster boards in vertical racks (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B06-S4.jpg` |
| `G8-E-B06-S5` | `G8-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | poster boards in vertical racks (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B06-S5.jpg` |
| `G8-E-B06-S6` | `G8-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | construction paper packs (**Inferred**) | large flat sheets in sleeves | ~2 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B06-S6.jpg` |
| `G8-E-B06-ALL` | `G8-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Poster board and paper crafts: poster boards in sleeves, foam boards and construction paper. (**Inferred**) | large flat sheets in sleeves | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B06-ALL.jpg` |

#### Bay `G8-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G8-E-B07` |
| Fixture | `G8-E` — gondola (**Confirmed**) |
| Area / aisle | G8 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=56.2, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `books` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G8-W` (gondola, 2.5 ft), `G9-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G7-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Books: children's books, coloring and activity books, puzzle books. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G8-E-B07-S1` | `G8-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger books (**Inferred**) | paperback covers | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G8-E-B07-S1.jpg` |
| `G8-E-B07-S2` | `G8-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | coloring books faced out (**Inferred**) | paperback covers | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B07-S2.jpg` |
| `G8-E-B07-S3` | `G8-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | coloring books faced out (**Inferred**) | paperback covers | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B07-S3.jpg` |
| `G8-E-B07-S4` | `G8-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | coloring books faced out (**Inferred**) | paperback covers | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B07-S4.jpg` |
| `G8-E-B07-S5` | `G8-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | coloring books faced out (**Inferred**) | paperback covers | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G8-E-B07-S5.jpg` |
| `G8-E-B07-S6` | `G8-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | activity books (**Inferred**) | paperback covers | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G8-E-B07-S6.jpg` |
| `G8-E-B07-ALL` | `G8-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Books: children's books, coloring and activity books, puzzle books. (**Inferred**) | paperback covers | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G8-E-B07-ALL.jpg` |

<a id="fixture-g9-w"></a>
### Fixture `G9-W` — gondola
Location: G9 / side W; faces west (−x, toward the left/HBA wall); spans x 60.4–60.4 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Building blocks (4 ft); Core toys (20 ft); Novelty toys (4 ft). **Confirmed**

#### Bay `G9-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B01` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B01-S1` | `G9-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B01-S1.jpg` |
| `G9-W-B01-S2` | `G9-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B01-S2.jpg` |
| `G9-W-B01-S3` | `G9-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B01-S3.jpg` |
| `G9-W-B01-S4` | `G9-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B01-S4.jpg` |
| `G9-W-B01-S5` | `G9-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B01-S5.jpg` |
| `G9-W-B01-S6` | `G9-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B01-S6.jpg` |
| `G9-W-B01-ALL` | `G9-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B01-ALL.jpg` |

#### Bay `G9-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B02` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B02-S1` | `G9-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B02-S1.jpg` |
| `G9-W-B02-S2` | `G9-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B02-S2.jpg` |
| `G9-W-B02-S3` | `G9-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B02-S3.jpg` |
| `G9-W-B02-S4` | `G9-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B02-S4.jpg` |
| `G9-W-B02-S5` | `G9-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B02-S5.jpg` |
| `G9-W-B02-S6` | `G9-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B02-S6.jpg` |
| `G9-W-B02-ALL` | `G9-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B02-ALL.jpg` |

#### Bay `G9-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B03` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B03-S1` | `G9-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B03-S1.jpg` |
| `G9-W-B03-S2` | `G9-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B03-S2.jpg` |
| `G9-W-B03-S3` | `G9-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B03-S3.jpg` |
| `G9-W-B03-S4` | `G9-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B03-S4.jpg` |
| `G9-W-B03-S5` | `G9-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B03-S5.jpg` |
| `G9-W-B03-S6` | `G9-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B03-S6.jpg` |
| `G9-W-B03-ALL` | `G9-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B03-ALL.jpg` |

#### Bay `G9-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B04` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B04-S1` | `G9-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B04-S1.jpg` |
| `G9-W-B04-S2` | `G9-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B04-S2.jpg` |
| `G9-W-B04-S3` | `G9-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B04-S3.jpg` |
| `G9-W-B04-S4` | `G9-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B04-S4.jpg` |
| `G9-W-B04-S5` | `G9-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B04-S5.jpg` |
| `G9-W-B04-S6` | `G9-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B04-S6.jpg` |
| `G9-W-B04-ALL` | `G9-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B04-ALL.jpg` |

#### Bay `G9-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B05` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B05-S1` | `G9-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B05-S1.jpg` |
| `G9-W-B05-S2` | `G9-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B05-S2.jpg` |
| `G9-W-B05-S3` | `G9-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B05-S3.jpg` |
| `G9-W-B05-S4` | `G9-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B05-S4.jpg` |
| `G9-W-B05-S5` | `G9-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B05-S5.jpg` |
| `G9-W-B05-S6` | `G9-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B05-S6.jpg` |
| `G9-W-B05-ALL` | `G9-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B05-ALL.jpg` |

#### Bay `G9-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B06` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B06-S1` | `G9-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B06-S1.jpg` |
| `G9-W-B06-S2` | `G9-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B06-S2.jpg` |
| `G9-W-B06-S3` | `G9-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B06-S3.jpg` |
| `G9-W-B06-S4` | `G9-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B06-S4.jpg` |
| `G9-W-B06-S5` | `G9-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B06-S5.jpg` |
| `G9-W-B06-S6` | `G9-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B06-S6.jpg` |
| `G9-W-B06-ALL` | `G9-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B06-ALL.jpg` |

#### Bay `G9-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-W-B07` |
| Fixture | `G9-W` — gondola (**Confirmed**) |
| Area / aisle | G9 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=60.4, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `toys` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-E` (gondola, 2.5 ft), `G8-E` (gondola, 4.2 ft), `G8-W` (gondola, 6.7 ft), `G10-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-W-B07-S1` | `G9-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed toys, balls in bins, building-block tubs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-W-B07-S1.jpg` |
| `G9-W-B07-S2` | `G9-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B07-S2.jpg` |
| `G9-W-B07-S3` | `G9-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B07-S3.jpg` |
| `G9-W-B07-S4` | `G9-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B07-S4.jpg` |
| `G9-W-B07-S5` | `G9-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded small toys, cars and figures on pegs (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-W-B07-S5.jpg` |
| `G9-W-B07-S6` | `G9-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed play sets and dolls in window boxes (**Inferred**) | window boxes, blister cards, mesh bags | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-W-B07-S6.jpg` |
| `G9-W-B07-ALL` | `G9-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Toys: building-block sets, dolls, action figures, cars, balls, slime and novelty toys in window boxes and blister cards. (**Inferred**) | window boxes, blister cards, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-W-B07-ALL.jpg` |

<a id="fixture-g9-e"></a>
### Fixture `G9-E` — gondola
Location: G9 / side E; faces east (+x, toward the right/cooler wall); spans x 62.9–62.9 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Pens (8 ft); Stationery (12 ft); As seen on TV (4 ft); Light bulbs (4 ft). **Confirmed**

#### Bay `G9-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B01` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `stationery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B01-S1` | `G9-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | printer paper reams (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B01-S1.jpg` |
| `G9-E-B01-S2` | `G9-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B01-S2.jpg` |
| `G9-E-B01-S3` | `G9-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B01-S3.jpg` |
| `G9-E-B01-S4` | `G9-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B01-S4.jpg` |
| `G9-E-B01-S5` | `G9-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B01-S5.jpg` |
| `G9-E-B01-S6` | `G9-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded pens and pencils (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B01-S6.jpg` |
| `G9-E-B01-ALL` | `G9-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) | blister cards, shrink-wrapped stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B01-ALL.jpg` |

#### Bay `G9-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B02` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `stationery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B02-S1` | `G9-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | printer paper reams (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B02-S1.jpg` |
| `G9-E-B02-S2` | `G9-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B02-S2.jpg` |
| `G9-E-B02-S3` | `G9-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B02-S3.jpg` |
| `G9-E-B02-S4` | `G9-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B02-S4.jpg` |
| `G9-E-B02-S5` | `G9-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B02-S5.jpg` |
| `G9-E-B02-S6` | `G9-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded pens and pencils (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B02-S6.jpg` |
| `G9-E-B02-ALL` | `G9-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) | blister cards, shrink-wrapped stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B02-ALL.jpg` |

#### Bay `G9-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B03` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `stationery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B03-S1` | `G9-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | printer paper reams (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B03-S1.jpg` |
| `G9-E-B03-S2` | `G9-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B03-S2.jpg` |
| `G9-E-B03-S3` | `G9-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B03-S3.jpg` |
| `G9-E-B03-S4` | `G9-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B03-S4.jpg` |
| `G9-E-B03-S5` | `G9-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B03-S5.jpg` |
| `G9-E-B03-S6` | `G9-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded pens and pencils (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B03-S6.jpg` |
| `G9-E-B03-ALL` | `G9-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) | blister cards, shrink-wrapped stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B03-ALL.jpg` |

#### Bay `G9-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B04` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `stationery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B04-S1` | `G9-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | printer paper reams (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B04-S1.jpg` |
| `G9-E-B04-S2` | `G9-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B04-S2.jpg` |
| `G9-E-B04-S3` | `G9-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B04-S3.jpg` |
| `G9-E-B04-S4` | `G9-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B04-S4.jpg` |
| `G9-E-B04-S5` | `G9-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B04-S5.jpg` |
| `G9-E-B04-S6` | `G9-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded pens and pencils (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B04-S6.jpg` |
| `G9-E-B04-ALL` | `G9-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) | blister cards, shrink-wrapped stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B04-ALL.jpg` |

#### Bay `G9-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B05` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `stationery` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B05-S1` | `G9-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | printer paper reams (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B05-S1.jpg` |
| `G9-E-B05-S2` | `G9-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B05-S2.jpg` |
| `G9-E-B05-S3` | `G9-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B05-S3.jpg` |
| `G9-E-B05-S4` | `G9-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B05-S4.jpg` |
| `G9-E-B05-S5` | `G9-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | notebooks and folders (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B05-S5.jpg` |
| `G9-E-B05-S6` | `G9-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | carded pens and pencils (**Inferred**) | blister cards, shrink-wrapped stacks | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B05-S6.jpg` |
| `G9-E-B05-ALL` | `G9-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Stationery and pens: pens, pencils, notebooks, folders and tape. (**Inferred**) | blister cards, shrink-wrapped stacks | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B05-ALL.jpg` |

#### Bay `G9-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B06` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `as seen on TV` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | As seen on TV: novelty gadgets in bright clamshells and boxes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B06-S1` | `G9-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger boxed items (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B06-S1.jpg` |
| `G9-E-B06-S2` | `G9-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed gadgets (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B06-S2.jpg` |
| `G9-E-B06-S3` | `G9-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed gadgets (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B06-S3.jpg` |
| `G9-E-B06-S4` | `G9-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed gadgets (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B06-S4.jpg` |
| `G9-E-B06-S5` | `G9-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | boxed gadgets (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B06-S5.jpg` |
| `G9-E-B06-S6` | `G9-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small gadgets (**Inferred**) | clamshells and boxes | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B06-S6.jpg` |
| `G9-E-B06-ALL` | `G9-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | As seen on TV: novelty gadgets in bright clamshells and boxes. (**Inferred**) | clamshells and boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B06-ALL.jpg` |

#### Bay `G9-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G9-E-B07` |
| Fixture | `G9-E` — gondola (**Confirmed**) |
| Area / aisle | G9 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=62.9, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `light bulbs` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-W` (gondola, 2.5 ft), `G10-W` (gondola, 4.2 ft), `G8-E` (gondola, 6.7 ft), `G10-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Light bulbs: LED and incandescent bulb boxes and multi-packs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G9-E-B07-S1` | `G9-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | value packs (**Inferred**) | small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G9-E-B07-S1.jpg` |
| `G9-E-B07-S2` | `G9-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard LED multipacks (**Inferred**) | small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B07-S2.jpg` |
| `G9-E-B07-S3` | `G9-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard LED multipacks (**Inferred**) | small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B07-S3.jpg` |
| `G9-E-B07-S4` | `G9-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard LED multipacks (**Inferred**) | small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B07-S4.jpg` |
| `G9-E-B07-S5` | `G9-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | standard LED multipacks (**Inferred**) | small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G9-E-B07-S5.jpg` |
| `G9-E-B07-S6` | `G9-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | specialty bulbs (**Inferred**) | small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G9-E-B07-S6.jpg` |
| `G9-E-B07-ALL` | `G9-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Light bulbs: LED and incandescent bulb boxes and multi-packs. (**Inferred**) | small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G9-E-B07-ALL.jpg` |

