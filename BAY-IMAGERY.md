# Bay imagery

Run `python3 dev_server.py` from this project and open http://127.0.0.1:4173/. Enter the store, press B, or choose **Bay imagery** from the menu. On touch devices choose **View → Bay images**. Select an aisle/face and bay, then select either a shelf or **Entire bay**, choose an image, and select **Apply image**. The editor crops to fill by default without stretching; choose **Fit whole image** or change the horizontal/vertical crop position and apply again. **Go to bay** moves the view when an unobstructed position is available. Browser uploads are stored in that browser's IndexedDB, survive normal reloads, and are not shared with other devices. Browser storage can be cleared by the browser or user.

**Export manifest** downloads the IDs, categories and shelf dimensions. To import a batch for a shared build, place images in a folder named exactly like their IDs, for example `G1-W-B01-S1.jpg` for a shelf or `G1-W-B01-ALL.jpg` for a whole bay, then run:

```
python3 tools/import_bay_images.py --manifest /path/to/bay-manifest.json --images /path/to/images
```

The importer requires ImageMagick's `magick` executable, preserves aspect ratio, auto-orients, crops to the shelf dimensions, writes optimized WebP assets, and updates `src/assets/bay-imagery/manifest.json`. Use `--fit contain` to retain the entire picture. The source files are not deleted. Re-export the web build with `python3 tools/export_web.py /path/to/new-empty-release` to include the assignments. Importing files into the editor is local only; packaging and deploying the updated project is needed to share them.

IDs are generated from the current fixture, face, 4-foot bay interval and shelf geometry. They are stable while that geometry and run order remain unchanged; `R2` distinguishes repeated fixture faces. Categories come from the existing store map; unmatched categories use neutral placeholders. Some photo-matched freezer doors still use their existing models rather than bay-image slots.

The original inventory, freight, checkout and product renderer were checkpointed in Git before this pivot. In bay mode those workflows are not active, but the structural store and equipment remain.

## Permanent IDs and quick workflow (Nov 2026)

- **IDs** are `<fixture>-B<bay>-S<shelf>` (or `-ALL` for the whole bay). Fixture IDs are derived from layout data, never build order: gondolas/islands `G3-W`, endcaps `G1-ECN`/`G1-ECS` (islands `I2-ECW`/`I2-ECE`, by the side they face), front wall `FRONT-DEO`/`FRONT-TOB`/…, cooler doors `Cooler-F-D01`…`Cooler-R-D21` (door number along the wall), checkout racks/coolers `CHECKOUT-<ID>-<side>`, specialty displays `DISPLAY-<ID>-S` and tier tables `DISPLAY-TIER1-T1..T3`.
- Old IDs (`G1-EC`, `G1-EC-R2`, `Cooler-F-F-R2`, `Front_wall--R3`, …) are aliases: browser-saved images are migrated to the new ID on first load (originals kept in the IndexedDB `backup` store); batch filenames and the CLI accept old IDs and are case-insensitive.
- Targets marked *existing 3D merchandise* (photo-model freezer doors, checkout coolers, tier tables, pallets, ice, pool, umbrellas) keep their 3D model until you assign an image.
- **Pick a shelf**: face it and press **I** (or *Pick in store* then click). It is highlighted in yellow and the editor shows ID, fixture, location, category, suggested pixel size and image status. **Copy ID**, or type an ID into *Find*.
- **Replace image**: choose a file → *Apply image*. **Batch**: select many files named by target ID → *Import named files* (auto-fitted, saved in this browser).
- **Manifest**: *Export JSON* / *Export CSV* in the editor, or `NODE_PATH=<dir with playwright-core>/node_modules node tools/export_bay_manifest.js bay-targets` (dev server running) → `bay-targets/bay-manifest.{json,csv}`, `bay-coverage.json`, `bay-id-aliases.json`.
- **Build-packaged images**: `python3 tools/import_bay_images.py --manifest bay-targets/bay-manifest.csv --images <folder> [--dry-run] [--fit contain]`. Unknown names are skipped and listed; `manifest.json` is backed up before every write; earlier WebP files are never deleted. `tools/export_web.py` copies `src/assets/bay-imagery` into the build.
- Console: `BAY_IMAGERY.coverage()`, `.manifest()`, `.select(id)`, `.pick()`, `.resolve(oldId)`.

## Bay context and image prompts (Nov 4 2026)
Selecting a bay shows **What belongs here** (short description, Draft/Proposed badge), **Copy image prompt**, **Full notes**
(detailed merchandise notes, Copy bay context, the full prompt) and **More details** (target ID, size).
- Data: `src/assets/bay-imagery/bay-prompts.json`, one entry per whole-bay `-ALL` target (436), keyed by ID.
- Regenerate after changing the manifest, geometry, `src/layout-23073.js` or `tools/merch_library.js`:
  `node tools/build_bay_prompts.js && node server/test/bay-prompts-test.js`
- Sources: the same inputs as `STORE_LAYOUT_AND_MERCHANDISE.md` / `docs/store-directory/` (`tools/build_store_directory.js`).
  Confidence: `inferred` (specific category + library notes), `proposed` (broad category such as seasonal/HBA/clearance),
  `generated-fallback` (no library entry; drafted in `FALLBACK` inside the generator; shown as **Draft**).
- Served only to signed-in users at `/api/bay-prompts.json` (gzip, ETag); fetched on the first bay select, then cached.
  Local dev (`dev_server.py`) reads `/assets/bay-imagery/bay-prompts.json`.
- Tests: `server/test/bay-prompts-test.js` (data), `server/test/bay-card-test.js` (card fit at phone landscape sizes, copy, fallback, taps).

## Panel placement and tap-to-select (bay9)

Bay photo panels sit just in front of the fixture face (`BAY_FACE_GAP` = 0.04 ft, per-run `faceGap` override: 0 for wall cooler doors, 0.015 ft for checkout coolers so panels stay behind glass). This replaces the recessed offset so no deck, rail, post or cabinet edge can poke through on any fixture type. On mobile a quick single-finger tap (<10px, <300ms) on the look pad selects the bay under the finger, same as Select bay.

## Glass-fronted cases and photo editing (bay10)

- Published photos use `slot.photoMatrix`. On glass-fronted fixtures `r.photoGap` puts the photo in front of the glass, door rails and handles: 0.14 ft on wall cooler/freezer doors and 0.13 ft on checkout coolers. Free-standing displays get 0.08 ft to clear front lips and signs. The glass tint and reflections are never drawn over a photo. Placeholders and 3D stock keep the old position (`slot.matrix`, behind the glass), so doors without a photo look the same as before. Gondolas, endcaps, walls, islands and checkout racks keep the bay9 front-of-face gap (0.04 ft).
- **Edit photo** (bay card, shown when a bay has a shared, local or builtin photo) loads the current image into the existing editor. Tools: pan (drag), zoom (pinch, wheel or slider), crop (the yellow bay frame), independent Widen and Stretch-tall (50–200%), Flip, rotate, straighten, 4-corner perspective, brightness and contrast, and Reset. Preview, then Publish, goes through the normal authenticated upload, so it creates a new version and the previous one stays in History (Use = revert). No schema or metadata change. Edits start from the current published image; to edit from an earlier or original upload, restore it from History first.

## Photo editor tools (bay11)

The editor (used for new uploads and for Edit photo) has three tabs plus **Reset all**:
- **Crop:** Fill bay / Whole photo, a Zoom slider (0.3–5×), drag to pan, pinch or wheel to zoom. The yellow frame is the exact bay shape, and anything outside it is cropped.
- **Shape:** rotate 90° left/right, Flip, 4-corner perspective, and sliders for Straighten (±15°), Vertical and Horizontal perspective (−100..100; a trapezoid warp of up to 35% using `warpQuad`, 900 px for the live preview and 2400 px for output), Skew X/Y (−100..100, shear up to about ±27°), Widen and Stretch tall (50–200%).
- **Adjust:** brightness, contrast, align shelf lines.

Every slider has a ↺ button that resets it. The output is still rendered at the exact bay aspect and published through Preview → Publish, so each edit becomes a new version in History. Changes are client-side only.

## Original preserved + non-destructive re-edit (bay11)

- **Publish** sends the untouched original in the same request body: the first `X-LCD-Orig-Bytes` bytes are the original, the rest is the edited image. The client caps the original at 2400 px and steps down until original + edit fit under about 4.2 MB. The server validates the original, strips its metadata and re-encodes it like any photo (≤2048 px WebP, hash-keyed blob), then stores it on the version as `originalKey`.
- **Edit parameters** (rotate, straighten, zoom, pan, widen/stretch, perspective, skew, flip, fit, brightness/contrast, shelves, 4-corner quad plus the original's size) are sanitized server-side (`cleanEdit`) and stored as `edit`. Meta field `originalFrom` = a version of the same bay whose `originalKey` is reused, so re-edits don't upload the original again.
- **New route** `GET /api/images/<versionId>/original` uses the same session auth as `/api/images/<id>`. `versionView` adds `originalUrl` and `edit`.
- **Postgres:** the new fields live in the existing `data` JSON column, so there is no schema change. Retention keeps an original while any version references it and purges it with the last one.
- **Edit photo** loads the original and re-applies the saved `edit`. **Show original** toggles a comparison and **Reset to original** clears all adjustments. Older versions with no stored original use the published image as the original; it is saved as the original on the next publish.

- bay12: `el()` flattens array children. The bay11 tab row passed an array, which threw inside `buildEditor`, so the editor never opened and nothing could be uploaded on any device. buildEditor is now guarded with an error toast. Publish retries without the original after a 413 or network failure.

## Editor polish (bay13)

- **Shape tab:** essentials first (rotate 90° left/right, Flip, then Widen, Stretch, Straighten, Skew X, Skew Y). Vertical/Horizontal perspective is gone; it lagged because of a full trapezoid warp on every slider move. Its sliders only reappear under **More** for photos saved with those values. 4-corner perspective also moved under **More**.
- **Repaints** are coalesced to one per animation frame.
- **Touch devices** always get a portrait column (max 520 px wide). The editor also requests a portrait orientation lock, which browsers may ignore, and shows a "Turn your phone upright to edit" pill in landscape.
- **Sliders** use a fixed grid layout (label, slider, value, reset), so they never overlap. Desktop gets a roomier box.

## Four-corner default (bay14)

- The editor opens in **4-corner mode** for new uploads and Edit photo. Hint: "Drag the four dots to the corners of the bay." Dots are large (22 px, 90 px grab radius).
- A small **In the bay** preview (top right) shows the warped result. It is a low-res 520 px warp, rebuilt when a dot is released; dragging only repaints the dots, once per frame.
- **Preview on bay** warps straight onto the exact bay rectangle (fit `stretch`, saved in `edit.fit`) and opens Preview → Publish, with the original and edit settings stored as before. **Edit** in the preview returns to the dots.
- **Re-editing** places the saved dots back on the stored original.
- **More tools** opens the Crop/Shape/Adjust tabs (Crop adds "Stretch to bay"). **◳ Corners** goes back to the dots. **Reset dots** restores the default positions.

- bay15 loupe: while a corner dot is dragged, a 2.5x circular magnifier is drawn on the stage canvas. It shows the stored-resolution photo, a crosshair, a red centre point and the two quad edges meeting at that corner. It is offset away from the pointer: above-left of a finger, above-right of a mouse, flipped or clamped at the edges. The mouse cursor is hidden while dragging, and the In-the-bay preview is hidden during the drag so it never overlaps the loupe.

- **bay16:** four-corner / stretch-to-bay photos are never shelf-remapped. `bayShelfFit` used to re-map image rows onto the real shelf boards whenever a version had `fit: shelves`, which pushed the top of the photo off the panel. Now `makeOutput` sends no rails for corner results, and `bayShelfFit` skips any version whose `edit` has a quad or `fit: stretch`, so already-published corner photos are fixed without republishing. Corner output maps 1:1 to the panel, which is the exact bay aspect.

- **bay17:** the four-dot publish output is canonical. It is the warped quad stretched exactly onto the bay rectangle, identical to the In-the-bay preview. Zoom, pan, widen/stretch, rotate, straighten, skew, perspective and flip carried over from an older saved edit are reset before export; they used to be applied on top and crop the photo. Set `window.LCD_DEBUG_PHOTO = true` to log the export size, aspect and quad, and each panel's image and panel size, z range, fit and edit settings.
- **Cooler door geometry (R wall):** the panel covers z 0.62–6.79 ft and is drawn 0.14 ft in front of the door face. That is in front of the glass (x0+0.02..0.08), the SNAP sign (x0−0.02, z 6.89–7.21) and the frame rails (z 0.5–0.62 and 7.18–7.3), so nothing overlaps it.
