# Gondolas G10–G14: Hardware, Automotive, Pet, Laundry, Cleaning, Paper/Plastics, Beverages

[← Master directory](../../STORE_LAYOUT_AND_MERCHANDISE.md) · [ID index](ID-INDEX.md)

**Image-generation rules for every target below.** Straight-on, merchandise-facing, orthographic-like view at shelf height; fill the frame edge to edge with product fronts only. Do **not** draw shelf edges, uprights, price rails, cooler door frames, floor or ceiling — the simulator already models them. Match the listed pixel size/aspect. Even, neutral store lighting, no people, no readable real prices. Facing counts are approximate visual guidance, not inventory. Use generic or recognizable product *types*; this is not an official Dollar General planogram.

## Fixtures in this file

- [`G10-ECN`](#fixture-g10-ecn) — endcap, 1 bay(s), 7 targets
- [`G10-ECS`](#fixture-g10-ecs) — endcap, 1 bay(s), 7 targets
- [`G11-ECN`](#fixture-g11-ecn) — endcap, 1 bay(s), 7 targets
- [`G11-ECS`](#fixture-g11-ecs) — endcap, 1 bay(s), 7 targets
- [`G12-ECN`](#fixture-g12-ecn) — endcap, 1 bay(s), 7 targets
- [`G12-ECS`](#fixture-g12-ecs) — endcap, 1 bay(s), 7 targets
- [`G13-ECN`](#fixture-g13-ecn) — endcap, 1 bay(s), 7 targets
- [`G13-ECS`](#fixture-g13-ecs) — endcap, 1 bay(s), 7 targets
- [`G14-ECN`](#fixture-g14-ecn) — endcap, 1 bay(s), 7 targets
- [`G14-ECS`](#fixture-g14-ecs) — endcap, 1 bay(s), 7 targets
- [`G10-W`](#fixture-g10-w) — gondola, 7 bay(s), 49 targets
- [`G10-E`](#fixture-g10-e) — gondola, 7 bay(s), 49 targets
- [`G11-W`](#fixture-g11-w) — gondola, 7 bay(s), 49 targets
- [`G11-E`](#fixture-g11-e) — gondola, 7 bay(s), 49 targets
- [`G12-W`](#fixture-g12-w) — gondola, 7 bay(s), 49 targets
- [`G12-E`](#fixture-g12-e) — gondola, 7 bay(s), 49 targets
- [`G13-W`](#fixture-g13-w) — gondola, 7 bay(s), 49 targets
- [`G13-E`](#fixture-g13-e) — gondola, 7 bay(s), 49 targets
- [`G14-W`](#fixture-g14-w) — gondola, 7 bay(s), 49 targets
- [`G14-E`](#fixture-g14-e) — gondola, 7 bay(s), 49 targets

<a id="fixture-g10-ecn"></a>
### Fixture `G10-ECN` — endcap
Location: G10 / side EC; faces north (+y, toward the back wall); spans x 68.4–68.4 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC CAT". **Confirmed**

#### Bay `G10-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-ECN-B01` |
| Fixture | `G10-ECN` — endcap (**Confirmed**) |
| Area / aisle | G10 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=68.4, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G9-ECN` (endcap, 6.7 ft), `G11-ECN` (endcap, 7.5 ft), `G8-ECN` (endcap, 13.4 ft), `Back_wall-` (wall shelving, 14.0 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-ECN-B01-S1` | `G10-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-ECN-B01-S1.jpg` |
| `G10-ECN-B01-S2` | `G10-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECN-B01-S2.jpg` |
| `G10-ECN-B01-S3` | `G10-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECN-B01-S3.jpg` |
| `G10-ECN-B01-S4` | `G10-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECN-B01-S4.jpg` |
| `G10-ECN-B01-S5` | `G10-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECN-B01-S5.jpg` |
| `G10-ECN-B01-S6` | `G10-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-ECN-B01-S6.jpg` |
| `G10-ECN-B01-ALL` | `G10-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-ECN-B01-ALL.jpg` |

<a id="fixture-g10-ecs"></a>
### Fixture `G10-ECS` — endcap
Location: G10 / side EC; faces south (−y, toward the front/registers); spans x 68.4–68.4 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 09". **Confirmed**

#### Bay `G10-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-ECS-B01` |
| Fixture | `G10-ECS` — endcap (**Confirmed**) |
| Area / aisle | G10 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=68.4, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hardware` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I1-ECE` (endcap, 6.4 ft), `G9-ECS` (endcap, 6.7 ft), `I4-ECW` (endcap, 7.4 ft), `G11-ECS` (endcap, 7.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-ECS-B01-S1` | `G10-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | paint trays, larger cords, utility bins (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-ECS-B01-S1.jpg` |
| `G10-ECS-B01-S2` | `G10-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECS-B01-S2.jpg` |
| `G10-ECS-B01-S3` | `G10-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECS-B01-S3.jpg` |
| `G10-ECS-B01-S4` | `G10-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECS-B01-S4.jpg` |
| `G10-ECS-B01-S5` | `G10-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-ECS-B01-S5.jpg` |
| `G10-ECS-B01-S6` | `G10-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | boxed tools and extension cords (**Inferred**) | blister cards, header bags, small boxes | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-ECS-B01-S6.jpg` |
| `G10-ECS-B01-ALL` | `G10-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) | blister cards, header bags, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-ECS-B01-ALL.jpg` |

<a id="fixture-g11-ecn"></a>
### Fixture `G11-ECN` — endcap
Location: G11 / side EC; faces north (+y, toward the back wall); spans x 75.9–75.9 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC LAUNDRY". **Confirmed**

#### Bay `G11-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-ECN-B01` |
| Fixture | `G11-ECN` — endcap (**Confirmed**) |
| Area / aisle | G11 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.9, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-ECN` (endcap, 7.5 ft), `G10-ECN` (endcap, 7.5 ft), `G13-ECN` (endcap, 14.2 ft), `G9-ECN` (endcap, 14.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-ECN-B01-S1` | `G11-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-ECN-B01-S1.jpg` |
| `G11-ECN-B01-S2` | `G11-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECN-B01-S2.jpg` |
| `G11-ECN-B01-S3` | `G11-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECN-B01-S3.jpg` |
| `G11-ECN-B01-S4` | `G11-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECN-B01-S4.jpg` |
| `G11-ECN-B01-S5` | `G11-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECN-B01-S5.jpg` |
| `G11-ECN-B01-S6` | `G11-ECN-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-ECN-B01-S6.jpg` |
| `G11-ECN-B01-ALL` | `G11-ECN-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-ECN-B01-ALL.jpg` |

<a id="fixture-g11-ecs"></a>
### Fixture `G11-ECS` — endcap
Location: G11 / side EC; faces south (−y, toward the front/registers); spans x 75.9–75.9 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC PET". **Confirmed**

#### Bay `G11-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-ECS-B01` |
| Fixture | `G11-ECS` — endcap (**Confirmed**) |
| Area / aisle | G11 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=75.9, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-ECW` (endcap, 7.3 ft), `G12-ECS` (endcap, 7.5 ft), `G10-ECS` (endcap, 7.5 ft), `I1-ECE` (endcap, 10.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-ECS-B01-S1` | `G11-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-ECS-B01-S1.jpg` |
| `G11-ECS-B01-S2` | `G11-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECS-B01-S2.jpg` |
| `G11-ECS-B01-S3` | `G11-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECS-B01-S3.jpg` |
| `G11-ECS-B01-S4` | `G11-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECS-B01-S4.jpg` |
| `G11-ECS-B01-S5` | `G11-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-ECS-B01-S5.jpg` |
| `G11-ECS-B01-S6` | `G11-ECS-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-ECS-B01-S6.jpg` |
| `G11-ECS-B01-ALL` | `G11-ECS-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-ECS-B01-ALL.jpg` |

<a id="fixture-g12-ecn"></a>
### Fixture `G12-ECN` — endcap
Location: G12 / side EC; faces north (+y, toward the back wall); spans x 83.3–83.3 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MC 01". **Confirmed**

#### Bay `G12-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-ECN-B01` |
| Fixture | `G12-ECN` — endcap (**Confirmed**) |
| Area / aisle | G12 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.3, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `air care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-ECN` (endcap, 6.7 ft), `G11-ECN` (endcap, 7.5 ft), `G14-ECN` (endcap, 14.2 ft), `G10-ECN` (endcap, 14.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-ECN-B01-S1` | `G12-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | multi-pack refills and value aerosols (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-ECN-B01-S1.jpg` |
| `G12-ECN-B01-S2` | `G12-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECN-B01-S2.jpg` |
| `G12-ECN-B01-S3` | `G12-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECN-B01-S3.jpg` |
| `G12-ECN-B01-S4` | `G12-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECN-B01-S4.jpg` |
| `G12-ECN-B01-S5` | `G12-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECN-B01-S5.jpg` |
| `G12-ECN-B01-S6` | `G12-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | plug-in starter kits in boxes (**Inferred**) | aerosol cans, blister packs, small boxes | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-ECN-B01-S6.jpg` |
| `G12-ECN-B01-ALL` | `G12-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) | aerosol cans, blister packs, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-ECN-B01-ALL.jpg` |

<a id="fixture-g12-ecs"></a>
### Fixture `G12-ECS` — endcap
Location: G12 / side EC; faces south (−y, toward the front/registers); spans x 83.3–83.3 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC HOUSE OF CLEAN". **Confirmed**

#### Bay `G12-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-ECS-B01` |
| Fixture | `G12-ECS` — endcap (**Confirmed**) |
| Area / aisle | G12 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=83.3, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `I4-N` (island, 5.5 ft), `G13-ECS` (endcap, 6.7 ft), `G11-ECS` (endcap, 7.5 ft), `I4-S` (island, 7.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-ECS-B01-S1` | `G12-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-ECS-B01-S1.jpg` |
| `G12-ECS-B01-S2` | `G12-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECS-B01-S2.jpg` |
| `G12-ECS-B01-S3` | `G12-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECS-B01-S3.jpg` |
| `G12-ECS-B01-S4` | `G12-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECS-B01-S4.jpg` |
| `G12-ECS-B01-S5` | `G12-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-ECS-B01-S5.jpg` |
| `G12-ECS-B01-S6` | `G12-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 6–8 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-ECS-B01-S6.jpg` |
| `G12-ECS-B01-ALL` | `G12-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-ECS-B01-ALL.jpg` |

<a id="fixture-g13-ecn"></a>
### Fixture `G13-ECN` — endcap
Location: G13 / side EC; faces north (+y, toward the back wall); spans x 90.0–90.0 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MC 02". **Confirmed**

#### Bay `G13-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-ECN-B01` |
| Fixture | `G13-ECN` — endcap (**Confirmed**) |
| Area / aisle | G13 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=90.0, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `trash bags/storage bags/foil` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-ECN` (endcap, 6.7 ft), `G14-ECN` (endcap, 7.5 ft), `G11-ECN` (endcap, 14.2 ft), `Cooler-R-D21` (freezer door (photo model), 14.5 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-ECN-B01-S1` | `G13-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | large contractor/kitchen trash bag boxes (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-ECN-B01-S1.jpg` |
| `G13-ECN-B01-S2` | `G13-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECN-B01-S2.jpg` |
| `G13-ECN-B01-S3` | `G13-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECN-B01-S3.jpg` |
| `G13-ECN-B01-S4` | `G13-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECN-B01-S4.jpg` |
| `G13-ECN-B01-S5` | `G13-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECN-B01-S5.jpg` |
| `G13-ECN-B01-S6` | `G13-ECN-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | sandwich/storage bag boxes (**Inferred**) | rectangular cartons of various lengths | 5–7 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-ECN-B01-S6.jpg` |
| `G13-ECN-B01-ALL` | `G13-ECN-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) | rectangular cartons of various lengths | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-ECN-B01-ALL.jpg` |

<a id="fixture-g13-ecs"></a>
### Fixture `G13-ECS` — endcap
Location: G13 / side EC; faces south (−y, toward the front/registers); spans x 90.0–90.0 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 08". **Confirmed**

#### Bay `G13-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-ECS-B01` |
| Fixture | `G13-ECS` — endcap (**Confirmed**) |
| Area / aisle | G13 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 2.40 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=90.0, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `pest control` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-ECS` (endcap, 6.7 ft), `I4-N` (island, 6.8 ft), `G14-ECS` (endcap, 7.5 ft), `I4-S` (island, 8.8 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Insect and rodent control: aerosol insect killers, roach baits, mouse traps and fly strips. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-ECS-B01-S1` | `G13-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 2.40×0.94 · 1024×401 · 2.553 | larger sprayer jugs and value packs (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-ECS-B01-S1.jpg` |
| `G13-ECS-B01-S2` | `G13-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECS-B01-S2.jpg` |
| `G13-ECS-B01-S3` | `G13-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECS-B01-S3.jpg` |
| `G13-ECS-B01-S4` | `G13-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECS-B01-S4.jpg` |
| `G13-ECS-B01-S5` | `G13-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 2.40×0.89 · 1024×380 · 2.697 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-ECS-B01-S5.jpg` |
| `G13-ECS-B01-S6` | `G13-ECS-B01` | top (S6, 5.82–6.29 ft) | 2.40×0.47 · 1024×201 · 5.106 | small bait stations and traps on pegs (**Inferred**) | aerosol cans, blister cards, jugs | 8–12 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-ECS-B01-S6.jpg` |
| `G13-ECS-B01-ALL` | `G13-ECS-B01` | whole bay (0.52–6.29 ft) | 2.40×5.77 · 426×1024 · 0.416 | Insect and rodent control: aerosol insect killers, roach baits, mouse traps and fly strips. (**Inferred**) | aerosol cans, blister cards, jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-ECS-B01-ALL.jpg` |

<a id="fixture-g14-ecn"></a>
### Fixture `G14-ECN` — endcap
Location: G14 / side EC; faces north (+y, toward the back wall); spans x 97.5–97.5 ft, y 61.3–61.3 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 05". **Confirmed**

#### Bay `G14-ECN-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-ECN-B01` |
| Fixture | `G14-ECN` — endcap (**Confirmed**) |
| Area / aisle | G14 · side EC (**Confirmed**) |
| Facing | north (+y, toward the back wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=97.5, y=61.3 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-ECN` (endcap, 7.5 ft), `Cooler-R-D21` (freezer door (photo model), 7.8 ft), `Cooler-R-D20` (freezer door (photo model), 9.5 ft), `Cooler-R-D19` (freezer door (photo model), 11.6 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-ECN-B01-S1` | `G14-ECN-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-ECN-B01-S1.jpg` |
| `G14-ECN-B01-S2` | `G14-ECN-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECN-B01-S2.jpg` |
| `G14-ECN-B01-S3` | `G14-ECN-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECN-B01-S3.jpg` |
| `G14-ECN-B01-S4` | `G14-ECN-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECN-B01-S4.jpg` |
| `G14-ECN-B01-S5` | `G14-ECN-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECN-B01-S5.jpg` |
| `G14-ECN-B01-S6` | `G14-ECN-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-ECN-B01-S6.jpg` |
| `G14-ECN-B01-ALL` | `G14-ECN-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-ECN-B01-ALL.jpg` |

<a id="fixture-g14-ecs"></a>
### Fixture `G14-ECS` — endcap
Location: G14 / side EC; faces south (−y, toward the front/registers); spans x 97.5–97.5 ft, y 30.8–30.8 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): "EC MAG 04". **Confirmed**

#### Bay `G14-ECS-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-ECS-B01` |
| Fixture | `G14-ECS` — endcap (**Confirmed**) |
| Area / aisle | G14 · side EC (**Confirmed**) |
| Facing | south (−y, toward the front/registers) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=97.5, y=30.8 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `Cooler-R-D11` (freezer door (photo model), 6.3 ft), `I4-ECE` (endcap, 6.4 ft), `Cooler-R-D10` (freezer door (photo model), 6.8 ft), `Cooler-R-D12` (freezer door (photo model), 6.9 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-ECS-B01-S1` | `G14-ECS-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-ECS-B01-S1.jpg` |
| `G14-ECS-B01-S2` | `G14-ECS-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECS-B01-S2.jpg` |
| `G14-ECS-B01-S3` | `G14-ECS-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECS-B01-S3.jpg` |
| `G14-ECS-B01-S4` | `G14-ECS-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECS-B01-S4.jpg` |
| `G14-ECS-B01-S5` | `G14-ECS-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-ECS-B01-S5.jpg` |
| `G14-ECS-B01-S6` | `G14-ECS-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-ECS-B01-S6.jpg` |
| `G14-ECS-B01-ALL` | `G14-ECS-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-ECS-B01-ALL.jpg` |

<a id="fixture-g10-w"></a>
### Fixture `G10-W` — gondola
Location: G10 / side W; faces west (−x, toward the left/HBA wall); spans x 67.1–67.1 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Hardware expanded (4 ft); Paint-fasteners-hardware-paint acc (8 ft); Auto accessories (4 ft); Automotive-windshield wash (12 ft). **Confirmed**

#### Bay `G10-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B01` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hardware` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B01-S1` | `G10-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paint trays, larger cords, utility bins (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B01-S1.jpg` |
| `G10-W-B01-S2` | `G10-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B01-S2.jpg` |
| `G10-W-B01-S3` | `G10-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B01-S3.jpg` |
| `G10-W-B01-S4` | `G10-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B01-S4.jpg` |
| `G10-W-B01-S5` | `G10-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B01-S5.jpg` |
| `G10-W-B01-S6` | `G10-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed tools and extension cords (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B01-S6.jpg` |
| `G10-W-B01-ALL` | `G10-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) | blister cards, header bags, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B01-ALL.jpg` |

#### Bay `G10-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B02` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hardware` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B02-S1` | `G10-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paint trays, larger cords, utility bins (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B02-S1.jpg` |
| `G10-W-B02-S2` | `G10-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B02-S2.jpg` |
| `G10-W-B02-S3` | `G10-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B02-S3.jpg` |
| `G10-W-B02-S4` | `G10-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B02-S4.jpg` |
| `G10-W-B02-S5` | `G10-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B02-S5.jpg` |
| `G10-W-B02-S6` | `G10-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed tools and extension cords (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B02-S6.jpg` |
| `G10-W-B02-ALL` | `G10-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) | blister cards, header bags, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B02-ALL.jpg` |

#### Bay `G10-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B03` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `hardware` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B03-S1` | `G10-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paint trays, larger cords, utility bins (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B03-S1.jpg` |
| `G10-W-B03-S2` | `G10-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B03-S2.jpg` |
| `G10-W-B03-S3` | `G10-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B03-S3.jpg` |
| `G10-W-B03-S4` | `G10-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B03-S4.jpg` |
| `G10-W-B03-S5` | `G10-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded tape, glue, hooks and small tools on pegs (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B03-S5.jpg` |
| `G10-W-B03-S6` | `G10-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | boxed tools and extension cords (**Inferred**) | blister cards, header bags, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B03-S6.jpg` |
| `G10-W-B03-ALL` | `G10-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Hardware: tape, glue, fasteners, tools, extension cords, paint supplies and light hardware on peg hooks. (**Inferred**) | blister cards, header bags, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B03-ALL.jpg` |

#### Bay `G10-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B04` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `automotive` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B04-S1` | `G10-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | gallon washer fluid jugs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B04-S1.jpg` |
| `G10-W-B04-S2` | `G10-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B04-S2.jpg` |
| `G10-W-B04-S3` | `G10-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B04-S3.jpg` |
| `G10-W-B04-S4` | `G10-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B04-S4.jpg` |
| `G10-W-B04-S5` | `G10-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B04-S5.jpg` |
| `G10-W-B04-S6` | `G10-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | car air fresheners on pegs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B04-S6.jpg` |
| `G10-W-B04-ALL` | `G10-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) | plastic quarts and gallon jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B04-ALL.jpg` |

#### Bay `G10-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B05` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `automotive` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B05-S1` | `G10-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | gallon washer fluid jugs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B05-S1.jpg` |
| `G10-W-B05-S2` | `G10-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B05-S2.jpg` |
| `G10-W-B05-S3` | `G10-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B05-S3.jpg` |
| `G10-W-B05-S4` | `G10-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B05-S4.jpg` |
| `G10-W-B05-S5` | `G10-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B05-S5.jpg` |
| `G10-W-B05-S6` | `G10-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | car air fresheners on pegs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B05-S6.jpg` |
| `G10-W-B05-ALL` | `G10-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) | plastic quarts and gallon jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B05-ALL.jpg` |

#### Bay `G10-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B06` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `automotive` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B06-S1` | `G10-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | gallon washer fluid jugs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B06-S1.jpg` |
| `G10-W-B06-S2` | `G10-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B06-S2.jpg` |
| `G10-W-B06-S3` | `G10-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B06-S3.jpg` |
| `G10-W-B06-S4` | `G10-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B06-S4.jpg` |
| `G10-W-B06-S5` | `G10-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B06-S5.jpg` |
| `G10-W-B06-S6` | `G10-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | car air fresheners on pegs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B06-S6.jpg` |
| `G10-W-B06-ALL` | `G10-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) | plastic quarts and gallon jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B06-ALL.jpg` |

#### Bay `G10-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-W-B07` |
| Fixture | `G10-W` — gondola (**Confirmed**) |
| Area / aisle | G10 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=67.1, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `automotive` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-E` (gondola, 2.5 ft), `G9-E` (gondola, 4.2 ft), `G9-W` (gondola, 6.7 ft), `G11-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-W-B07-S1` | `G10-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | gallon washer fluid jugs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-W-B07-S1.jpg` |
| `G10-W-B07-S2` | `G10-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B07-S2.jpg` |
| `G10-W-B07-S3` | `G10-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B07-S3.jpg` |
| `G10-W-B07-S4` | `G10-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B07-S4.jpg` |
| `G10-W-B07-S5` | `G10-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | motor oil and fluid quarts (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-W-B07-S5.jpg` |
| `G10-W-B07-S6` | `G10-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | car air fresheners on pegs (**Inferred**) | plastic quarts and gallon jugs | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-W-B07-S6.jpg` |
| `G10-W-B07-ALL` | `G10-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Automotive: motor oil quarts, windshield washer jugs, air fresheners and car-care. (**Inferred**) | plastic quarts and gallon jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-W-B07-ALL.jpg` |

<a id="fixture-g10-e"></a>
### Fixture `G10-E` — gondola
Location: G10 / side E; faces east (+x, toward the right/cooler wall); spans x 69.6–69.6 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Pet care/Pet toys (4 ft); Cat food (16 ft); Wet cat food (4 ft); Pet acc/Pet goods (4 ft). **Confirmed**

#### Bay `G10-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B01` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `pet supplies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Pet care: pet toys, leashes, bowls and grooming items on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B01-S1` | `G10-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bowls and litter boxes (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B01-S1.jpg` |
| `G10-E-B01-S2` | `G10-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B01-S2.jpg` |
| `G10-E-B01-S3` | `G10-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B01-S3.jpg` |
| `G10-E-B01-S4` | `G10-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B01-S4.jpg` |
| `G10-E-B01-S5` | `G10-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B01-S5.jpg` |
| `G10-E-B01-S6` | `G10-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pet toys (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B01-S6.jpg` |
| `G10-E-B01-ALL` | `G10-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Pet care: pet toys, leashes, bowls and grooming items on pegs. (**Inferred**) | header bags, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B01-ALL.jpg` |

#### Bay `G10-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B02` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B02-S1` | `G10-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B02-S1.jpg` |
| `G10-E-B02-S2` | `G10-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B02-S2.jpg` |
| `G10-E-B02-S3` | `G10-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B02-S3.jpg` |
| `G10-E-B02-S4` | `G10-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B02-S4.jpg` |
| `G10-E-B02-S5` | `G10-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B02-S5.jpg` |
| `G10-E-B02-S6` | `G10-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B02-S6.jpg` |
| `G10-E-B02-ALL` | `G10-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B02-ALL.jpg` |

#### Bay `G10-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B03` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B03-S1` | `G10-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B03-S1.jpg` |
| `G10-E-B03-S2` | `G10-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B03-S2.jpg` |
| `G10-E-B03-S3` | `G10-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B03-S3.jpg` |
| `G10-E-B03-S4` | `G10-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B03-S4.jpg` |
| `G10-E-B03-S5` | `G10-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B03-S5.jpg` |
| `G10-E-B03-S6` | `G10-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B03-S6.jpg` |
| `G10-E-B03-ALL` | `G10-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B03-ALL.jpg` |

#### Bay `G10-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B04` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B04-S1` | `G10-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B04-S1.jpg` |
| `G10-E-B04-S2` | `G10-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B04-S2.jpg` |
| `G10-E-B04-S3` | `G10-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B04-S3.jpg` |
| `G10-E-B04-S4` | `G10-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B04-S4.jpg` |
| `G10-E-B04-S5` | `G10-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B04-S5.jpg` |
| `G10-E-B04-S6` | `G10-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B04-S6.jpg` |
| `G10-E-B04-ALL` | `G10-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B04-ALL.jpg` |

#### Bay `G10-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B05` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B05-S1` | `G10-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B05-S1.jpg` |
| `G10-E-B05-S2` | `G10-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B05-S2.jpg` |
| `G10-E-B05-S3` | `G10-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B05-S3.jpg` |
| `G10-E-B05-S4` | `G10-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B05-S4.jpg` |
| `G10-E-B05-S5` | `G10-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B05-S5.jpg` |
| `G10-E-B05-S6` | `G10-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B05-S6.jpg` |
| `G10-E-B05-ALL` | `G10-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B05-ALL.jpg` |

#### Bay `G10-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B06` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cat food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B06-S1` | `G10-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | dry cat-food bags (3-16 lb) and litter (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B06-S1.jpg` |
| `G10-E-B06-S2` | `G10-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B06-S2.jpg` |
| `G10-E-B06-S3` | `G10-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B06-S3.jpg` |
| `G10-E-B06-S4` | `G10-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B06-S4.jpg` |
| `G10-E-B06-S5` | `G10-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 3 oz and 5.5 oz cans stacked two to three high, multi-flavor cases (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B06-S5.jpg` |
| `G10-E-B06-S6` | `G10-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | cat treats in pouches and canisters (**Inferred**) | short metal cans, foil pouches, printed poly bags | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B06-S6.jpg` |
| `G10-E-B06-ALL` | `G10-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Cat food: small canned cat-food varieties in tightly packed horizontal rows, pouches, dry kibble bags and cat litter jugs on lower shelving. (**Inferred**) | short metal cans, foil pouches, printed poly bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B06-ALL.jpg` |

#### Bay `G10-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G10-E-B07` |
| Fixture | `G10-E` — gondola (**Confirmed**) |
| Area / aisle | G10 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=69.6, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `pet supplies` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G10-W` (gondola, 2.5 ft), `G11-W` (gondola, 4.2 ft), `G9-E` (gondola, 6.7 ft), `G11-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Pet care: pet toys, leashes, bowls and grooming items on pegs. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G10-E-B07-S1` | `G10-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | bowls and litter boxes (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G10-E-B07-S1.jpg` |
| `G10-E-B07-S2` | `G10-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B07-S2.jpg` |
| `G10-E-B07-S3` | `G10-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B07-S3.jpg` |
| `G10-E-B07-S4` | `G10-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B07-S4.jpg` |
| `G10-E-B07-S5` | `G10-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | carded leashes and collars (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G10-E-B07-S5.jpg` |
| `G10-E-B07-S6` | `G10-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pet toys (**Inferred**) | header bags, blister cards | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G10-E-B07-S6.jpg` |
| `G10-E-B07-ALL` | `G10-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Pet care: pet toys, leashes, bowls and grooming items on pegs. (**Inferred**) | header bags, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G10-E-B07-ALL.jpg` |

<a id="fixture-g11-w"></a>
### Fixture `G11-W` — gondola
Location: G11 / side W; faces west (−x, toward the left/HBA wall); spans x 73.9–73.9 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Rawhide/Treats (8 ft); Dog food/Wet dog food (20 ft). **Confirmed**

#### Bay `G11-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B01` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog treats` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Rawhide and dog treats: rawhides, bones and treat bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B01-S1` | `G11-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger treat containers (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B01-S1.jpg` |
| `G11-W-B01-S2` | `G11-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B01-S2.jpg` |
| `G11-W-B01-S3` | `G11-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B01-S3.jpg` |
| `G11-W-B01-S4` | `G11-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B01-S4.jpg` |
| `G11-W-B01-S5` | `G11-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B01-S5.jpg` |
| `G11-W-B01-S6` | `G11-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small treat pouches (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B01-S6.jpg` |
| `G11-W-B01-ALL` | `G11-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Rawhide and dog treats: rawhides, bones and treat bags. (**Inferred**) | resealable pouches, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B01-ALL.jpg` |

#### Bay `G11-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B02` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog treats` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Rawhide and dog treats: rawhides, bones and treat bags. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B02-S1` | `G11-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger treat containers (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B02-S1.jpg` |
| `G11-W-B02-S2` | `G11-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B02-S2.jpg` |
| `G11-W-B02-S3` | `G11-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B02-S3.jpg` |
| `G11-W-B02-S4` | `G11-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B02-S4.jpg` |
| `G11-W-B02-S5` | `G11-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | rawhide bags (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B02-S5.jpg` |
| `G11-W-B02-S6` | `G11-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small treat pouches (**Inferred**) | resealable pouches, mesh bags | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B02-S6.jpg` |
| `G11-W-B02-ALL` | `G11-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Rawhide and dog treats: rawhides, bones and treat bags. (**Inferred**) | resealable pouches, mesh bags | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B02-ALL.jpg` |

#### Bay `G11-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B03` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B03-S1` | `G11-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B03-S1.jpg` |
| `G11-W-B03-S2` | `G11-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B03-S2.jpg` |
| `G11-W-B03-S3` | `G11-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B03-S3.jpg` |
| `G11-W-B03-S4` | `G11-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B03-S4.jpg` |
| `G11-W-B03-S5` | `G11-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B03-S5.jpg` |
| `G11-W-B03-S6` | `G11-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B03-S6.jpg` |
| `G11-W-B03-ALL` | `G11-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B03-ALL.jpg` |

#### Bay `G11-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B04` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B04-S1` | `G11-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B04-S1.jpg` |
| `G11-W-B04-S2` | `G11-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B04-S2.jpg` |
| `G11-W-B04-S3` | `G11-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B04-S3.jpg` |
| `G11-W-B04-S4` | `G11-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B04-S4.jpg` |
| `G11-W-B04-S5` | `G11-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B04-S5.jpg` |
| `G11-W-B04-S6` | `G11-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B04-S6.jpg` |
| `G11-W-B04-ALL` | `G11-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B04-ALL.jpg` |

#### Bay `G11-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B05` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B05-S1` | `G11-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B05-S1.jpg` |
| `G11-W-B05-S2` | `G11-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B05-S2.jpg` |
| `G11-W-B05-S3` | `G11-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B05-S3.jpg` |
| `G11-W-B05-S4` | `G11-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B05-S4.jpg` |
| `G11-W-B05-S5` | `G11-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B05-S5.jpg` |
| `G11-W-B05-S6` | `G11-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B05-S6.jpg` |
| `G11-W-B05-ALL` | `G11-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B05-ALL.jpg` |

#### Bay `G11-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B06` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B06-S1` | `G11-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B06-S1.jpg` |
| `G11-W-B06-S2` | `G11-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B06-S2.jpg` |
| `G11-W-B06-S3` | `G11-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B06-S3.jpg` |
| `G11-W-B06-S4` | `G11-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B06-S4.jpg` |
| `G11-W-B06-S5` | `G11-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B06-S5.jpg` |
| `G11-W-B06-S6` | `G11-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B06-S6.jpg` |
| `G11-W-B06-ALL` | `G11-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B06-ALL.jpg` |

#### Bay `G11-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-W-B07` |
| Fixture | `G11-W` — gondola (**Confirmed**) |
| Area / aisle | G11 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=73.9, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `dog food` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-E` (gondola, 4.0 ft), `G10-E` (gondola, 4.2 ft), `G10-W` (gondola, 6.7 ft), `G12-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-W-B07-S1` | `G11-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy dry dog-food bags laid flat or upright (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-W-B07-S1.jpg` |
| `G11-W-B07-S2` | `G11-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B07-S2.jpg` |
| `G11-W-B07-S3` | `G11-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B07-S3.jpg` |
| `G11-W-B07-S4` | `G11-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B07-S4.jpg` |
| `G11-W-B07-S5` | `G11-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | canned dog food and small kibble bags (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-W-B07-S5.jpg` |
| `G11-W-B07-S6` | `G11-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | dog treats, biscuits and chews (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-W-B07-S6.jpg` |
| `G11-W-B07-ALL` | `G11-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Dog food: canned dog food rows, bags of dry kibble stacked on bottom shelves, and dog treats in pouches above. (**Inferred**) | metal cans, printed woven/poly bags, resealable pouches | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-W-B07-ALL.jpg` |

<a id="fixture-g11-e"></a>
### Fixture `G11-E` — gondola
Location: G11 / side E; faces east (+x, toward the right/cooler wall); spans x 77.9–77.9 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Laundry detergent (24 ft); Bleach (4 ft). **Confirmed**

#### Bay `G11-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B01` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B01-S1` | `G11-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B01-S1.jpg` |
| `G11-E-B01-S2` | `G11-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B01-S2.jpg` |
| `G11-E-B01-S3` | `G11-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B01-S3.jpg` |
| `G11-E-B01-S4` | `G11-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B01-S4.jpg` |
| `G11-E-B01-S5` | `G11-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B01-S5.jpg` |
| `G11-E-B01-S6` | `G11-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B01-S6.jpg` |
| `G11-E-B01-ALL` | `G11-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B01-ALL.jpg` |

#### Bay `G11-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B02` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B02-S1` | `G11-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B02-S1.jpg` |
| `G11-E-B02-S2` | `G11-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B02-S2.jpg` |
| `G11-E-B02-S3` | `G11-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B02-S3.jpg` |
| `G11-E-B02-S4` | `G11-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B02-S4.jpg` |
| `G11-E-B02-S5` | `G11-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B02-S5.jpg` |
| `G11-E-B02-S6` | `G11-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B02-S6.jpg` |
| `G11-E-B02-ALL` | `G11-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B02-ALL.jpg` |

#### Bay `G11-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B03` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B03-S1` | `G11-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B03-S1.jpg` |
| `G11-E-B03-S2` | `G11-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B03-S2.jpg` |
| `G11-E-B03-S3` | `G11-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B03-S3.jpg` |
| `G11-E-B03-S4` | `G11-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B03-S4.jpg` |
| `G11-E-B03-S5` | `G11-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B03-S5.jpg` |
| `G11-E-B03-S6` | `G11-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B03-S6.jpg` |
| `G11-E-B03-ALL` | `G11-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B03-ALL.jpg` |

#### Bay `G11-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B04` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B04-S1` | `G11-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B04-S1.jpg` |
| `G11-E-B04-S2` | `G11-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B04-S2.jpg` |
| `G11-E-B04-S3` | `G11-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B04-S3.jpg` |
| `G11-E-B04-S4` | `G11-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B04-S4.jpg` |
| `G11-E-B04-S5` | `G11-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B04-S5.jpg` |
| `G11-E-B04-S6` | `G11-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B04-S6.jpg` |
| `G11-E-B04-ALL` | `G11-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B04-ALL.jpg` |

#### Bay `G11-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B05` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B05-S1` | `G11-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B05-S1.jpg` |
| `G11-E-B05-S2` | `G11-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B05-S2.jpg` |
| `G11-E-B05-S3` | `G11-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B05-S3.jpg` |
| `G11-E-B05-S4` | `G11-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B05-S4.jpg` |
| `G11-E-B05-S5` | `G11-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B05-S5.jpg` |
| `G11-E-B05-S6` | `G11-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B05-S6.jpg` |
| `G11-E-B05-ALL` | `G11-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B05-ALL.jpg` |

#### Bay `G11-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B06` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B06-S1` | `G11-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B06-S1.jpg` |
| `G11-E-B06-S2` | `G11-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B06-S2.jpg` |
| `G11-E-B06-S3` | `G11-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B06-S3.jpg` |
| `G11-E-B06-S4` | `G11-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B06-S4.jpg` |
| `G11-E-B06-S5` | `G11-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B06-S5.jpg` |
| `G11-E-B06-S6` | `G11-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B06-S6.jpg` |
| `G11-E-B06-ALL` | `G11-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B06-ALL.jpg` |

#### Bay `G11-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G11-E-B07` |
| Fixture | `G11-E` — gondola (**Confirmed**) |
| Area / aisle | G11 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=77.9, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G11-W` (gondola, 4.0 ft), `G12-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G10-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G11-E-B07-S1` | `G11-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G11-E-B07-S1.jpg` |
| `G11-E-B07-S2` | `G11-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B07-S2.jpg` |
| `G11-E-B07-S3` | `G11-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B07-S3.jpg` |
| `G11-E-B07-S4` | `G11-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B07-S4.jpg` |
| `G11-E-B07-S5` | `G11-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G11-E-B07-S5.jpg` |
| `G11-E-B07-S6` | `G11-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G11-E-B07-S6.jpg` |
| `G11-E-B07-ALL` | `G11-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G11-E-B07-ALL.jpg` |

<a id="fixture-g12-w"></a>
### Fixture `G12-W` — gondola
Location: G12 / side W; faces west (−x, toward the left/HBA wall); spans x 82.1–82.1 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Sponges (4 ft); Fabric enhancers (12 ft); Air care (12 ft). **Confirmed**

#### Bay `G12-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B01` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B01-S1` | `G12-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B01-S1.jpg` |
| `G12-W-B01-S2` | `G12-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B01-S2.jpg` |
| `G12-W-B01-S3` | `G12-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B01-S3.jpg` |
| `G12-W-B01-S4` | `G12-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B01-S4.jpg` |
| `G12-W-B01-S5` | `G12-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B01-S5.jpg` |
| `G12-W-B01-S6` | `G12-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B01-S6.jpg` |
| `G12-W-B01-ALL` | `G12-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B01-ALL.jpg` |

#### Bay `G12-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B02` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B02-S1` | `G12-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B02-S1.jpg` |
| `G12-W-B02-S2` | `G12-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B02-S2.jpg` |
| `G12-W-B02-S3` | `G12-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B02-S3.jpg` |
| `G12-W-B02-S4` | `G12-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B02-S4.jpg` |
| `G12-W-B02-S5` | `G12-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B02-S5.jpg` |
| `G12-W-B02-S6` | `G12-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B02-S6.jpg` |
| `G12-W-B02-ALL` | `G12-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B02-ALL.jpg` |

#### Bay `G12-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B03` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B03-S1` | `G12-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B03-S1.jpg` |
| `G12-W-B03-S2` | `G12-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B03-S2.jpg` |
| `G12-W-B03-S3` | `G12-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B03-S3.jpg` |
| `G12-W-B03-S4` | `G12-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B03-S4.jpg` |
| `G12-W-B03-S5` | `G12-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B03-S5.jpg` |
| `G12-W-B03-S6` | `G12-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B03-S6.jpg` |
| `G12-W-B03-ALL` | `G12-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B03-ALL.jpg` |

#### Bay `G12-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B04` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `laundry` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B04-S1` | `G12-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large heavy jugs and bleach gallons (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B04-S1.jpg` |
| `G12-W-B04-S2` | `G12-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B04-S2.jpg` |
| `G12-W-B04-S3` | `G12-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B04-S3.jpg` |
| `G12-W-B04-S4` | `G12-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B04-S4.jpg` |
| `G12-W-B04-S5` | `G12-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | mid-size liquid detergent bottles faced with handles forward (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B04-S5.jpg` |
| `G12-W-B04-S6` | `G12-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | pod tubs, stain sticks, scent boosters (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B04-S6.jpg` |
| `G12-W-B04-ALL` | `G12-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Laundry detergent: liquid jugs with handles (orange, blue, green), pod tubs, powder boxes and bleach bottles; heavy items low. (**Inferred**) | HDPE jugs with caps/handles, plastic tubs, cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B04-ALL.jpg` |

#### Bay `G12-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B05` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `air care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B05-S1` | `G12-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-pack refills and value aerosols (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B05-S1.jpg` |
| `G12-W-B05-S2` | `G12-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B05-S2.jpg` |
| `G12-W-B05-S3` | `G12-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B05-S3.jpg` |
| `G12-W-B05-S4` | `G12-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B05-S4.jpg` |
| `G12-W-B05-S5` | `G12-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B05-S5.jpg` |
| `G12-W-B05-S6` | `G12-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | plug-in starter kits in boxes (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B05-S6.jpg` |
| `G12-W-B05-ALL` | `G12-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) | aerosol cans, blister packs, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B05-ALL.jpg` |

#### Bay `G12-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B06` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `air care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B06-S1` | `G12-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-pack refills and value aerosols (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B06-S1.jpg` |
| `G12-W-B06-S2` | `G12-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B06-S2.jpg` |
| `G12-W-B06-S3` | `G12-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B06-S3.jpg` |
| `G12-W-B06-S4` | `G12-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B06-S4.jpg` |
| `G12-W-B06-S5` | `G12-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B06-S5.jpg` |
| `G12-W-B06-S6` | `G12-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | plug-in starter kits in boxes (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B06-S6.jpg` |
| `G12-W-B06-ALL` | `G12-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) | aerosol cans, blister packs, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B06-ALL.jpg` |

#### Bay `G12-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-W-B07` |
| Fixture | `G12-W` — gondola (**Confirmed**) |
| Area / aisle | G12 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=82.1, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `air care` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-E` (gondola, 2.5 ft), `G11-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `G11-W` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-W-B07-S1` | `G12-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multi-pack refills and value aerosols (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-W-B07-S1.jpg` |
| `G12-W-B07-S2` | `G12-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B07-S2.jpg` |
| `G12-W-B07-S3` | `G12-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B07-S3.jpg` |
| `G12-W-B07-S4` | `G12-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B07-S4.jpg` |
| `G12-W-B07-S5` | `G12-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol cans and refill blister packs (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-W-B07-S5.jpg` |
| `G12-W-B07-S6` | `G12-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | plug-in starter kits in boxes (**Inferred**) | aerosol cans, blister packs, small boxes | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-W-B07-S6.jpg` |
| `G12-W-B07-ALL` | `G12-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Air care: aerosol air fresheners, plug-in warmers and refills, gel and candle fresheners in colorful packaging. (**Inferred**) | aerosol cans, blister packs, small boxes | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-W-B07-ALL.jpg` |

<a id="fixture-g12-e"></a>
### Fixture `G12-E` — gondola
Location: G12 / side E; faces east (+x, toward the right/cooler wall); spans x 84.6–84.6 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Dish detergents (8 ft); Cleaning products (16 ft); Soft surface cleaners (4 ft). **Confirmed**

#### Bay `G12-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B01` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B01-S1` | `G12-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B01-S1.jpg` |
| `G12-E-B01-S2` | `G12-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B01-S2.jpg` |
| `G12-E-B01-S3` | `G12-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B01-S3.jpg` |
| `G12-E-B01-S4` | `G12-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B01-S4.jpg` |
| `G12-E-B01-S5` | `G12-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B01-S5.jpg` |
| `G12-E-B01-S6` | `G12-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B01-S6.jpg` |
| `G12-E-B01-ALL` | `G12-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B01-ALL.jpg` |

#### Bay `G12-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B02` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B02-S1` | `G12-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B02-S1.jpg` |
| `G12-E-B02-S2` | `G12-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B02-S2.jpg` |
| `G12-E-B02-S3` | `G12-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B02-S3.jpg` |
| `G12-E-B02-S4` | `G12-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B02-S4.jpg` |
| `G12-E-B02-S5` | `G12-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B02-S5.jpg` |
| `G12-E-B02-S6` | `G12-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B02-S6.jpg` |
| `G12-E-B02-ALL` | `G12-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B02-ALL.jpg` |

#### Bay `G12-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B03` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B03-S1` | `G12-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B03-S1.jpg` |
| `G12-E-B03-S2` | `G12-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B03-S2.jpg` |
| `G12-E-B03-S3` | `G12-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B03-S3.jpg` |
| `G12-E-B03-S4` | `G12-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B03-S4.jpg` |
| `G12-E-B03-S5` | `G12-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B03-S5.jpg` |
| `G12-E-B03-S6` | `G12-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B03-S6.jpg` |
| `G12-E-B03-ALL` | `G12-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B03-ALL.jpg` |

#### Bay `G12-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B04` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B04-S1` | `G12-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B04-S1.jpg` |
| `G12-E-B04-S2` | `G12-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B04-S2.jpg` |
| `G12-E-B04-S3` | `G12-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B04-S3.jpg` |
| `G12-E-B04-S4` | `G12-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B04-S4.jpg` |
| `G12-E-B04-S5` | `G12-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B04-S5.jpg` |
| `G12-E-B04-S6` | `G12-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B04-S6.jpg` |
| `G12-E-B04-ALL` | `G12-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B04-ALL.jpg` |

#### Bay `G12-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B05` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B05-S1` | `G12-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B05-S1.jpg` |
| `G12-E-B05-S2` | `G12-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B05-S2.jpg` |
| `G12-E-B05-S3` | `G12-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B05-S3.jpg` |
| `G12-E-B05-S4` | `G12-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B05-S4.jpg` |
| `G12-E-B05-S5` | `G12-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B05-S5.jpg` |
| `G12-E-B05-S6` | `G12-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B05-S6.jpg` |
| `G12-E-B05-ALL` | `G12-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B05-ALL.jpg` |

#### Bay `G12-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B06` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B06-S1` | `G12-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B06-S1.jpg` |
| `G12-E-B06-S2` | `G12-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B06-S2.jpg` |
| `G12-E-B06-S3` | `G12-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B06-S3.jpg` |
| `G12-E-B06-S4` | `G12-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B06-S4.jpg` |
| `G12-E-B06-S5` | `G12-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B06-S5.jpg` |
| `G12-E-B06-S6` | `G12-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B06-S6.jpg` |
| `G12-E-B06-ALL` | `G12-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B06-ALL.jpg` |

#### Bay `G12-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G12-E-B07` |
| Fixture | `G12-E` — gondola (**Confirmed**) |
| Area / aisle | G12 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=84.6, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G12-W` (gondola, 2.5 ft), `G13-W` (gondola, 4.2 ft), `G11-E` (gondola, 6.7 ft), `G13-E` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G12-E-B07-S1` | `G12-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G12-E-B07-S1.jpg` |
| `G12-E-B07-S2` | `G12-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B07-S2.jpg` |
| `G12-E-B07-S3` | `G12-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B07-S3.jpg` |
| `G12-E-B07-S4` | `G12-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B07-S4.jpg` |
| `G12-E-B07-S5` | `G12-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G12-E-B07-S5.jpg` |
| `G12-E-B07-S6` | `G12-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G12-E-B07-S6.jpg` |
| `G12-E-B07-ALL` | `G12-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G12-E-B07-ALL.jpg` |

<a id="fixture-g13-w"></a>
### Fixture `G13-W` — gondola
Location: G13 / side W; faces west (−x, toward the left/HBA wall); spans x 88.8–88.8 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Insect/Rodent control (4 ft); Mops-brooms/Quick clean (12 ft); Trash bags/Storage bags-foil (12 ft). **Confirmed**

#### Bay `G13-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B01` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `pest control` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Insect and rodent control: aerosol insect killers, roach baits, mouse traps and fly strips. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B01-S1` | `G13-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | larger sprayer jugs and value packs (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B01-S1.jpg` |
| `G13-W-B01-S2` | `G13-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B01-S2.jpg` |
| `G13-W-B01-S3` | `G13-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B01-S3.jpg` |
| `G13-W-B01-S4` | `G13-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B01-S4.jpg` |
| `G13-W-B01-S5` | `G13-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | aerosol insecticide cans (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B01-S5.jpg` |
| `G13-W-B01-S6` | `G13-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small bait stations and traps on pegs (**Inferred**) | aerosol cans, blister cards, jugs | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B01-S6.jpg` |
| `G13-W-B01-ALL` | `G13-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Insect and rodent control: aerosol insect killers, roach baits, mouse traps and fly strips. (**Inferred**) | aerosol cans, blister cards, jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B01-ALL.jpg` |

#### Bay `G13-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B02` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning tools` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B02-S1` | `G13-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | buckets and broom bases (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B02-S1.jpg` |
| `G13-W-B02-S2` | `G13-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B02-S2.jpg` |
| `G13-W-B02-S3` | `G13-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B02-S3.jpg` |
| `G13-W-B02-S4` | `G13-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B02-S4.jpg` |
| `G13-W-B02-S5` | `G13-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B02-S5.jpg` |
| `G13-W-B02-S6` | `G13-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | refill pads and sponges (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B02-S6.jpg` |
| `G13-W-B02-ALL` | `G13-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) | long-handled tools, cartons, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B02-ALL.jpg` |

#### Bay `G13-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B03` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning tools` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B03-S1` | `G13-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | buckets and broom bases (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B03-S1.jpg` |
| `G13-W-B03-S2` | `G13-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B03-S2.jpg` |
| `G13-W-B03-S3` | `G13-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B03-S3.jpg` |
| `G13-W-B03-S4` | `G13-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B03-S4.jpg` |
| `G13-W-B03-S5` | `G13-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B03-S5.jpg` |
| `G13-W-B03-S6` | `G13-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | refill pads and sponges (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B03-S6.jpg` |
| `G13-W-B03-ALL` | `G13-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) | long-handled tools, cartons, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B03-ALL.jpg` |

#### Bay `G13-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B04` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning tools` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B04-S1` | `G13-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | buckets and broom bases (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B04-S1.jpg` |
| `G13-W-B04-S2` | `G13-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B04-S2.jpg` |
| `G13-W-B04-S3` | `G13-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B04-S3.jpg` |
| `G13-W-B04-S4` | `G13-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B04-S4.jpg` |
| `G13-W-B04-S5` | `G13-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | spray mops and dusters (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B04-S5.jpg` |
| `G13-W-B04-S6` | `G13-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | refill pads and sponges (**Inferred**) | long-handled tools, cartons, blister cards | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B04-S6.jpg` |
| `G13-W-B04-ALL` | `G13-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Mops, brooms and quick clean: mops, broom heads, sponges and dusters, with long-handled tools upright. (**Inferred**) | long-handled tools, cartons, blister cards | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B04-ALL.jpg` |

#### Bay `G13-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B05` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `trash bags/storage bags/foil` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B05-S1` | `G13-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large contractor/kitchen trash bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B05-S1.jpg` |
| `G13-W-B05-S2` | `G13-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B05-S2.jpg` |
| `G13-W-B05-S3` | `G13-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B05-S3.jpg` |
| `G13-W-B05-S4` | `G13-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B05-S4.jpg` |
| `G13-W-B05-S5` | `G13-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B05-S5.jpg` |
| `G13-W-B05-S6` | `G13-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | sandwich/storage bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B05-S6.jpg` |
| `G13-W-B05-ALL` | `G13-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) | rectangular cartons of various lengths | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B05-ALL.jpg` |

#### Bay `G13-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B06` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `trash bags/storage bags/foil` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B06-S1` | `G13-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large contractor/kitchen trash bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B06-S1.jpg` |
| `G13-W-B06-S2` | `G13-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B06-S2.jpg` |
| `G13-W-B06-S3` | `G13-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B06-S3.jpg` |
| `G13-W-B06-S4` | `G13-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B06-S4.jpg` |
| `G13-W-B06-S5` | `G13-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B06-S5.jpg` |
| `G13-W-B06-S6` | `G13-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | sandwich/storage bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B06-S6.jpg` |
| `G13-W-B06-ALL` | `G13-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) | rectangular cartons of various lengths | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B06-ALL.jpg` |

#### Bay `G13-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-W-B07` |
| Fixture | `G13-W` — gondola (**Confirmed**) |
| Area / aisle | G13 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=88.8, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `trash bags/storage bags/foil` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-E` (gondola, 2.5 ft), `G12-E` (gondola, 4.2 ft), `G14-W` (gondola, 6.7 ft), `G12-W` (gondola, 6.7 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-W-B07-S1` | `G13-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large contractor/kitchen trash bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-W-B07-S1.jpg` |
| `G13-W-B07-S2` | `G13-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B07-S2.jpg` |
| `G13-W-B07-S3` | `G13-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B07-S3.jpg` |
| `G13-W-B07-S4` | `G13-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B07-S4.jpg` |
| `G13-W-B07-S5` | `G13-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | foil and plastic-wrap long boxes, mid-size trash bags (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-W-B07-S5.jpg` |
| `G13-W-B07-S6` | `G13-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | sandwich/storage bag boxes (**Inferred**) | rectangular cartons of various lengths | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-W-B07-S6.jpg` |
| `G13-W-B07-ALL` | `G13-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Trash bags, food-storage bags and foil: boxed trash bags, zipper bags, aluminum foil and plastic wrap rolls. (**Inferred**) | rectangular cartons of various lengths | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-W-B07-ALL.jpg` |

<a id="fixture-g13-e"></a>
### Fixture `G13-E` — gondola
Location: G13 / side E; faces east (+x, toward the right/cooler wall); spans x 91.3–91.3 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Value Valley (8 HBA, 4 paper, 12 cleaning) (24 ft); $1 Cleaning accessories (4 ft). **Confirmed**

#### Bay `G13-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B01` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B01-S1` | `G13-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B01-S1.jpg` |
| `G13-E-B01-S2` | `G13-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B01-S2.jpg` |
| `G13-E-B01-S3` | `G13-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B01-S3.jpg` |
| `G13-E-B01-S4` | `G13-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B01-S4.jpg` |
| `G13-E-B01-S5` | `G13-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B01-S5.jpg` |
| `G13-E-B01-S6` | `G13-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B01-S6.jpg` |
| `G13-E-B01-ALL` | `G13-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B01-ALL.jpg` |

#### Bay `G13-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B02` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B02-S1` | `G13-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B02-S1.jpg` |
| `G13-E-B02-S2` | `G13-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B02-S2.jpg` |
| `G13-E-B02-S3` | `G13-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B02-S3.jpg` |
| `G13-E-B02-S4` | `G13-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B02-S4.jpg` |
| `G13-E-B02-S5` | `G13-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B02-S5.jpg` |
| `G13-E-B02-S6` | `G13-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B02-S6.jpg` |
| `G13-E-B02-ALL` | `G13-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B02-ALL.jpg` |

#### Bay `G13-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B03` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B03-S1` | `G13-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B03-S1.jpg` |
| `G13-E-B03-S2` | `G13-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B03-S2.jpg` |
| `G13-E-B03-S3` | `G13-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B03-S3.jpg` |
| `G13-E-B03-S4` | `G13-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B03-S4.jpg` |
| `G13-E-B03-S5` | `G13-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B03-S5.jpg` |
| `G13-E-B03-S6` | `G13-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B03-S6.jpg` |
| `G13-E-B03-ALL` | `G13-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B03-ALL.jpg` |

#### Bay `G13-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B04` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B04-S1` | `G13-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B04-S1.jpg` |
| `G13-E-B04-S2` | `G13-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B04-S2.jpg` |
| `G13-E-B04-S3` | `G13-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B04-S3.jpg` |
| `G13-E-B04-S4` | `G13-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B04-S4.jpg` |
| `G13-E-B04-S5` | `G13-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B04-S5.jpg` |
| `G13-E-B04-S6` | `G13-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B04-S6.jpg` |
| `G13-E-B04-ALL` | `G13-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B04-ALL.jpg` |

#### Bay `G13-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B05` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B05-S1` | `G13-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B05-S1.jpg` |
| `G13-E-B05-S2` | `G13-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B05-S2.jpg` |
| `G13-E-B05-S3` | `G13-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B05-S3.jpg` |
| `G13-E-B05-S4` | `G13-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B05-S4.jpg` |
| `G13-E-B05-S5` | `G13-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B05-S5.jpg` |
| `G13-E-B05-S6` | `G13-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B05-S6.jpg` |
| `G13-E-B05-ALL` | `G13-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B05-ALL.jpg` |

#### Bay `G13-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B06` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `value HBA/paper/cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B06-S1` | `G13-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | paper multipacks (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B06-S1.jpg` |
| `G13-E-B06-S2` | `G13-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B06-S2.jpg` |
| `G13-E-B06-S3` | `G13-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B06-S3.jpg` |
| `G13-E-B06-S4` | `G13-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B06-S4.jpg` |
| `G13-E-B06-S5` | `G13-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | compact cleaning bottles (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B06-S5.jpg` |
| `G13-E-B06-S6` | `G13-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | small HBA items (**Inferred**) | small bottles, poly packs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B06-S6.jpg` |
| `G13-E-B06-ALL` | `G13-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Value Valley: low-price HBA, paper and cleaning items in compact sizes. (**Inferred**) | small bottles, poly packs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B06-ALL.jpg` |

#### Bay `G13-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G13-E-B07` |
| Fixture | `G13-E` — gondola (**Confirmed**) |
| Area / aisle | G13 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=91.3, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `cleaning` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G13-W` (gondola, 2.5 ft), `G14-W` (gondola, 4.2 ft), `G12-E` (gondola, 6.7 ft), `G14-E` (gondola, 8.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G13-E-B07-S1` | `G13-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | large refill jugs and multi-packs (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G13-E-B07-S1.jpg` |
| `G13-E-B07-S2` | `G13-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B07-S2.jpg` |
| `G13-E-B07-S3` | `G13-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B07-S3.jpg` |
| `G13-E-B07-S4` | `G13-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B07-S4.jpg` |
| `G13-E-B07-S5` | `G13-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | trigger-spray bottles faced in brand blocks (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G13-E-B07-S5.jpg` |
| `G13-E-B07-S6` | `G13-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | wipes canisters and small spray bottles (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | 10–14 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G13-E-B07-S6.jpg` |
| `G13-E-B07-ALL` | `G13-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Household cleaning: spray cleaners with trigger heads, disinfecting wipe canisters, bleach cleaners, dish soap and multipurpose cleaners. (**Inferred**) | trigger bottles, cylindrical wipe canisters, HDPE jugs | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G13-E-B07-ALL.jpg` |

<a id="fixture-g14-w"></a>
### Fixture `G14-W` — gondola
Location: G14 / side W; faces west (−x, toward the left/HBA wall); spans x 95.5–95.5 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Soda (28 ft). **Confirmed**

#### Bay `G14-W-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B01` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B01-S1` | `G14-W-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B01-S1.jpg` |
| `G14-W-B01-S2` | `G14-W-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B01-S2.jpg` |
| `G14-W-B01-S3` | `G14-W-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B01-S3.jpg` |
| `G14-W-B01-S4` | `G14-W-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B01-S4.jpg` |
| `G14-W-B01-S5` | `G14-W-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B01-S5.jpg` |
| `G14-W-B01-S6` | `G14-W-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B01-S6.jpg` |
| `G14-W-B01-ALL` | `G14-W-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B01-ALL.jpg` |

#### Bay `G14-W-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B02` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B02-S1` | `G14-W-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B02-S1.jpg` |
| `G14-W-B02-S2` | `G14-W-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B02-S2.jpg` |
| `G14-W-B02-S3` | `G14-W-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B02-S3.jpg` |
| `G14-W-B02-S4` | `G14-W-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B02-S4.jpg` |
| `G14-W-B02-S5` | `G14-W-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B02-S5.jpg` |
| `G14-W-B02-S6` | `G14-W-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B02-S6.jpg` |
| `G14-W-B02-ALL` | `G14-W-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B02-ALL.jpg` |

#### Bay `G14-W-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B03` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B03-S1` | `G14-W-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B03-S1.jpg` |
| `G14-W-B03-S2` | `G14-W-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B03-S2.jpg` |
| `G14-W-B03-S3` | `G14-W-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B03-S3.jpg` |
| `G14-W-B03-S4` | `G14-W-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B03-S4.jpg` |
| `G14-W-B03-S5` | `G14-W-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B03-S5.jpg` |
| `G14-W-B03-S6` | `G14-W-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B03-S6.jpg` |
| `G14-W-B03-ALL` | `G14-W-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B03-ALL.jpg` |

#### Bay `G14-W-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B04` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B04-S1` | `G14-W-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B04-S1.jpg` |
| `G14-W-B04-S2` | `G14-W-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B04-S2.jpg` |
| `G14-W-B04-S3` | `G14-W-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B04-S3.jpg` |
| `G14-W-B04-S4` | `G14-W-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B04-S4.jpg` |
| `G14-W-B04-S5` | `G14-W-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B04-S5.jpg` |
| `G14-W-B04-S6` | `G14-W-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B04-S6.jpg` |
| `G14-W-B04-ALL` | `G14-W-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B04-ALL.jpg` |

#### Bay `G14-W-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B05` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B05-S1` | `G14-W-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B05-S1.jpg` |
| `G14-W-B05-S2` | `G14-W-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B05-S2.jpg` |
| `G14-W-B05-S3` | `G14-W-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B05-S3.jpg` |
| `G14-W-B05-S4` | `G14-W-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B05-S4.jpg` |
| `G14-W-B05-S5` | `G14-W-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B05-S5.jpg` |
| `G14-W-B05-S6` | `G14-W-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B05-S6.jpg` |
| `G14-W-B05-ALL` | `G14-W-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B05-ALL.jpg` |

#### Bay `G14-W-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B06` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B06-S1` | `G14-W-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B06-S1.jpg` |
| `G14-W-B06-S2` | `G14-W-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B06-S2.jpg` |
| `G14-W-B06-S3` | `G14-W-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B06-S3.jpg` |
| `G14-W-B06-S4` | `G14-W-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B06-S4.jpg` |
| `G14-W-B06-S5` | `G14-W-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B06-S5.jpg` |
| `G14-W-B06-S6` | `G14-W-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B06-S6.jpg` |
| `G14-W-B06-ALL` | `G14-W-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B06-ALL.jpg` |

#### Bay `G14-W-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-W-B07` |
| Fixture | `G14-W` — gondola (**Confirmed**) |
| Area / aisle | G14 · side W (**Confirmed**) |
| Facing | west (−x, toward the left/HBA wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=95.5, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `soda` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-E` (gondola, 4.0 ft), `G13-E` (gondola, 4.2 ft), `G13-W` (gondola, 6.7 ft), `Cooler-R-D17` (freezer door (photo model), 8.3 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-W-B07-S1` | `G14-W-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 12-pack and 24-pack cartons stacked (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-W-B07-S1.jpg` |
| `G14-W-B07-S2` | `G14-W-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B07-S2.jpg` |
| `G14-W-B07-S3` | `G14-W-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B07-S3.jpg` |
| `G14-W-B07-S4` | `G14-W-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B07-S4.jpg` |
| `G14-W-B07-S5` | `G14-W-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | 2-liter bottles in rows (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-W-B07-S5.jpg` |
| `G14-W-B07-S6` | `G14-W-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | 20 oz single bottles and 6-packs (**Inferred**) | PET bottles with colored labels, paperboard cartons | 7–11 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-W-B07-S6.jpg` |
| `G14-W-B07-ALL` | `G14-W-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Soda: 2-liter bottles, 12-pack cartons and 20 oz bottles of colas and flavored sodas; heavy multipacks on the bottom. (**Inferred**) | PET bottles with colored labels, paperboard cartons | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-W-B07-ALL.jpg` |

<a id="fixture-g14-e"></a>
### Fixture `G14-E` — gondola
Location: G14 / side E; faces east (+x, toward the right/cooler wall); spans x 99.5–99.5 ft, y 34.0–58.0 ft (front wall y=0, back wall y≈66). **Confirmed**
Plan labels for this side (src/layout-23073.js): Energy drinks (8 ft); Isotonics (8 ft); Water (12 ft). **Confirmed**

#### Bay `G14-E-B01`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B01` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=34.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B01-S1` | `G14-E-B01` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B01-S1.jpg` |
| `G14-E-B01-S2` | `G14-E-B01` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B01-S2.jpg` |
| `G14-E-B01-S3` | `G14-E-B01` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B01-S3.jpg` |
| `G14-E-B01-S4` | `G14-E-B01` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B01-S4.jpg` |
| `G14-E-B01-S5` | `G14-E-B01` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B01-S5.jpg` |
| `G14-E-B01-S6` | `G14-E-B01` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | energy drink cans (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B01-S6.jpg` |
| `G14-E-B01-ALL` | `G14-E-B01` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) | cans, PET bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B01-ALL.jpg` |

#### Bay `G14-E-B02`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B02` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=38.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B02-S1` | `G14-E-B02` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B02-S1.jpg` |
| `G14-E-B02-S2` | `G14-E-B02` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B02-S2.jpg` |
| `G14-E-B02-S3` | `G14-E-B02` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B02-S3.jpg` |
| `G14-E-B02-S4` | `G14-E-B02` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B02-S4.jpg` |
| `G14-E-B02-S5` | `G14-E-B02` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B02-S5.jpg` |
| `G14-E-B02-S6` | `G14-E-B02` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | energy drink cans (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B02-S6.jpg` |
| `G14-E-B02-ALL` | `G14-E-B02` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) | cans, PET bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B02-ALL.jpg` |

#### Bay `G14-E-B03`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B03` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=42.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B03-S1` | `G14-E-B03` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B03-S1.jpg` |
| `G14-E-B03-S2` | `G14-E-B03` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B03-S2.jpg` |
| `G14-E-B03-S3` | `G14-E-B03` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B03-S3.jpg` |
| `G14-E-B03-S4` | `G14-E-B03` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B03-S4.jpg` |
| `G14-E-B03-S5` | `G14-E-B03` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B03-S5.jpg` |
| `G14-E-B03-S6` | `G14-E-B03` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | energy drink cans (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B03-S6.jpg` |
| `G14-E-B03-ALL` | `G14-E-B03` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) | cans, PET bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B03-ALL.jpg` |

#### Bay `G14-E-B04`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B04` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=46.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `drinks` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B04-S1` | `G14-E-B04` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | multipacks (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B04-S1.jpg` |
| `G14-E-B04-S2` | `G14-E-B04` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B04-S2.jpg` |
| `G14-E-B04-S3` | `G14-E-B04` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B04-S3.jpg` |
| `G14-E-B04-S4` | `G14-E-B04` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B04-S4.jpg` |
| `G14-E-B04-S5` | `G14-E-B04` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | sports-drink bottles (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B04-S5.jpg` |
| `G14-E-B04-S6` | `G14-E-B04` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | energy drink cans (**Inferred**) | cans, PET bottles | 13–19 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B04-S6.jpg` |
| `G14-E-B04-ALL` | `G14-E-B04` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled drinks (ambient): energy drinks, sports drinks and bottled teas in singles and multipacks. (**Inferred**) | cans, PET bottles | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B04-ALL.jpg` |

#### Bay `G14-E-B05`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B05` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=50.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bottled water` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B05-S1` | `G14-E-B05` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 24-pack cases (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B05-S1.jpg` |
| `G14-E-B05-S2` | `G14-E-B05` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B05-S2.jpg` |
| `G14-E-B05-S3` | `G14-E-B05` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B05-S3.jpg` |
| `G14-E-B05-S4` | `G14-E-B05` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B05-S4.jpg` |
| `G14-E-B05-S5` | `G14-E-B05` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B05-S5.jpg` |
| `G14-E-B05-S6` | `G14-E-B05` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single bottles (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B05-S6.jpg` |
| `G14-E-B05-ALL` | `G14-E-B05` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) | PET bottles, shrink-wrapped cases | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B05-ALL.jpg` |

#### Bay `G14-E-B06`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B06` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=54.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bottled water` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B06-S1` | `G14-E-B06` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 24-pack cases (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B06-S1.jpg` |
| `G14-E-B06-S2` | `G14-E-B06` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B06-S2.jpg` |
| `G14-E-B06-S3` | `G14-E-B06` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B06-S3.jpg` |
| `G14-E-B06-S4` | `G14-E-B06` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B06-S4.jpg` |
| `G14-E-B06-S5` | `G14-E-B06` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B06-S5.jpg` |
| `G14-E-B06-S6` | `G14-E-B06` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single bottles (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B06-S6.jpg` |
| `G14-E-B06-ALL` | `G14-E-B06` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) | PET bottles, shrink-wrapped cases | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B06-ALL.jpg` |

#### Bay `G14-E-B07`
| Field | Value |
|---|---|
| Permanent bay ID | `G14-E-B07` |
| Fixture | `G14-E` — gondola (**Confirmed**) |
| Area / aisle | G14 · side E (**Confirmed**) |
| Facing | east (+x, toward the right/cooler wall) (**Confirmed**, from target normal) |
| Bay face size | 3.90 ft wide × 5.77 ft merchandised height (0.52–6.29 ft above floor); bay center x=99.5, y=58.0 ft |
| Shelf targets | 6 (+ 1 whole-bay `-ALL` target) |
| Existing category | `bottled water` (**Confirmed**, simulator manifest) |
| Nearby fixtures | `G14-W` (gondola, 4.0 ft), `Cooler-R-D17` (freezer door (photo model), 4.3 ft), `Cooler-R-D16` (freezer door (photo model), 4.9 ft), `Cooler-R-D18` (freezer door (photo model), 5.2 ft) (**Confirmed**, geometry) |
| Realistic merchandise | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) |

Shelf targets (S1 = lowest shelf; tier placement is **Inferred** from discount-retail convention: heavy/bulky low, core sellers at eye level, small/light items high):

| Target ID | Parent bay | Position | Size ft (W×H) · px · aspect | Suggested merchandise | Shapes / packaging | Arrangement & image notes |
|---|---|---|---|---|---|---|
| `G14-E-B07-S1` | `G14-E-B07` | bottom (S1, 0.52–1.46 ft) | 3.90×0.94 · 1024×247 · 4.149 | 24-pack cases (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, stacked/heavier, packed tight to the deck; status: placeholder; file `G14-E-B07-S1.jpg` |
| `G14-E-B07-S2` | `G14-E-B07` | lower-middle (S2, 1.62–2.51 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B07-S2.jpg` |
| `G14-E-B07-S3` | `G14-E-B07` | lower-middle (S3, 2.67–3.56 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B07-S3.jpg` |
| `G14-E-B07-S4` | `G14-E-B07` | eye level (S4, 3.72–4.61 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B07-S4.jpg` |
| `G14-E-B07-S5` | `G14-E-B07` | eye level (S5, 4.77–5.66 ft) | 3.90×0.89 · 1024×234 · 4.382 | gallon jugs (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, dense brand blocks, labels facing out; status: placeholder; file `G14-E-B07-S5.jpg` |
| `G14-E-B07-S6` | `G14-E-B07` | top (S6, 5.82–6.29 ft) | 3.90×0.47 · 1024×128 · 8.298 | single bottles (**Inferred**) | PET bottles, shrink-wrapped cases | 6–10 front-facing facings across, lighter items, one row, slight gaps OK; status: placeholder; file `G14-E-B07-S6.jpg` |
| `G14-E-B07-ALL` | `G14-E-B07` | whole bay (0.52–6.29 ft) | 3.90×5.77 · 692×1024 · 0.676 | Bottled water: 24-pack cases, gallon jugs and single bottles. (**Inferred**) | PET bottles, shrink-wrapped cases | Full-bay straight-on composite of all 6 shelves; only used when one image should cover the bay.; status: placeholder; file `G14-E-B07-ALL.jpg` |

