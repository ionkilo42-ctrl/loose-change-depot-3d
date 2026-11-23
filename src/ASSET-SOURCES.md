# Asset sources

## Frozen package photo atlas

`babycare-package-atlas.jpg` combines the existing baby-care and frozen-package photo tiles used by the instanced stock renderer. The last atlas row (tile 20) contains the Drumstick We Love Peanut Butter Sundae Cones Variety Pack carton front.

- Product: [Drumstick We Love Peanut Butter Sundae Cones Variety Pack](https://www.icecream.com/us/en/brands/drumstick/products/we-love-peanut-butter-sundae-cones-variety-pack)
- Image source: Official product image served from icecream.com; the image is embedded in the local atlas for this simulator and is not fetched at runtime.
- Source image format: transparent 658 × 500 PNG; fitted into one atlas tile without changing the package artwork.

The product artwork belongs to its respective rights holder. This attribution records provenance; it does not imply an open reuse license.

## CC0 physically based material maps

These material sets were downloaded from ambientCG and are included locally so the game does not fetch them at runtime. ambientCG states that its downloadable assets are released under CC0 1.0 Universal; the sets below are also credited here for provenance.

- [Concrete009](https://ambientcg.com/a/Concrete009): retained locally, but not assigned to the floor because its color map repeats as visible square seams.
- [Concrete042A](https://ambientcg.com/view?id=Concrete042A): 1K OpenGL normal and roughness maps supplement the seamless, Blender-authored sealed-concrete color map on the sales floor, stockroom, and vestibule. The bright color map was evaluated and intentionally not used. The detail maps use a restrained normal intensity to avoid over-scaled concrete relief.
- [PaintedPlaster017](https://ambientcg.com/a/PaintedPlaster017): painted wall color, normal, and roughness maps.
- [OfficeCeiling001](https://ambientcg.com/a/OfficeCeiling001): acoustic ceiling color, normal, and roughness maps.
- [Metal010](https://ambientcg.com/a/Metal010): full color, normal, and roughness maps on shelf decks; world-scaled normal and roughness detail on uprights, brackets, shelf lips, label channels, painted frame rails, and dark kickplates. Painted base colors stay component-specific, and the black/yellow endcap panels stay clean and solid. Perforated backing uses its dedicated local peg pattern.
- [Cardboard002](https://ambientcg.com/a/Cardboard002): freight-case color, normal, and roughness maps.
- [Asphalt001](https://ambientcg.com/view?id=Asphalt001): 1K color, OpenGL normal, and roughness maps on exterior parking and roadway surfaces, world-scaled at 8 ft per texture repeat. Evaluated as a cleaner, finer-grain exterior finish than the previous flat asphalt tint.
- License: [ambientCG license terms](https://docs.ambientcg.com/license/) (CC0 1.0 Universal).

All selected maps are loaded from `/assets/materials/` and copied by both modular and shared/standalone exporters for offline use.

## Locally authored lighting assets

- `../models/lighting/retail-troffer.glb`: low-poly 8 ft commercial LED troffer modeled and exported in Blender 5.2.3 for instanced reuse in the store.
- `retail-environment.jpg`: neutral sales-floor reflection probe rendered from a small aisle scene authored in Blender 5.2.3.

## Open-air store visual reference

- `materials/open-air-sky.jpg`: generated panoramic daytime sky based on the supplied Loose Change Depot reference image; used for the open-roof environment and desktop reflections.
- `materials/loose-change-marble/color.jpg`: generated polished gray marble floor texture based on the supplied reference; repeated at store scale.
- `materials/loose-change-kiosk/color.jpg`: generated black stone with fine gold veins based on the supplied reference; used on the Photo Drop Box / Upload Kiosk and every gondola end-cap fascia, retaining the same polished, reflective black stone finish.
- These three textures were generated for this project from the user's supplied visual reference and are stored locally; no runtime network fetch is needed.
