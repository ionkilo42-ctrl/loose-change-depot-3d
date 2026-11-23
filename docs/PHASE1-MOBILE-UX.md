# Phase 1 Mobile UX

Branch: `phase1/mobile-ux-20261114`

## Task 4: Overlay stacking and touch interactions

Status: implemented and locally checked on November 14, 2026.

- Added one fixed overlay layer scale and registered blocking UI: the shared menu, photo editor and preview, settings, pause, retail terms, legacy bay editor, and freight inventory.
- Opening a blocking panel releases movement, sprint, jump, flight, drag-look, and pointer-lock input, pauses the scene loop, and prevents pointer or keyboard input from reaching gameplay. Closing the final panel restores gameplay input and rendering.
- Escape closes the active panel, including a pending photo preview. A mobile drawer closes on a stationary scrim tap; a drag across the scrim does not count as a tap.
- Kept the mobile menu and settings content scrollable within short landscape viewports. Inventory and terms are included in the touch-scroll allowance.
- Added `?touch=1` and `?touch=0` overrides so local browser checks can select the shared touch UI consistently on hybrid devices and desktop emulation.
- Kept More Controls expanded by default and preserved the existing photo-mirror and bay metadata flows.

### Local validation

- `git diff --check` passed.
- JavaScript syntax checks passed with the installed Node 22 runtime.
- One low-detail local browser session at `?local=1&touch=1&lite=1`, resized to 844×390, confirmed the touch UI mode, expanded controls, drawer size, canvas input blocking, Escape close, scrim-tap close, and restored canvas input. Browser console reported no errors.
- Earlier focused checks in this task confirmed settings scrolling and closing, pause opening and resuming, and bay-card open/close behavior.
- This was simulated browser validation. No physical phone or tablet was tested.
- Checks used the local mirror only. No production database, Blob store, credentials, or deployment were touched.

## Short-landscape touch targets

Status: improved and locally checked on November 14, 2026.

- Raised the six primary mobile movement/action buttons to 52×44 px in short landscape layouts, including viewports below 360 px tall.
- Raised the sound button to 44×44 px and kept it 4 px below the measured HUD height, including when detail text wraps.
- Raised the alternate view/menu targets and touch controls inside the bay card, photo editor, settings, retail terms, and freight inventory to at least 44 px high.
- At 844×390, the More Controls panel remained 420×390 px with a 330 px scroll viewport and 658 px of content. Settings remained 422×374 px with its fixed header/footer; all visible segmented buttons measured 44 px high.
- Selected a locally mirrored bay and confirmed its image loaded at 1081×1600 from the loopback-only `/__lcd_local_mirror/images/` route. The bay card closed with Escape and restored canvas input.
- A later page reload in the automated browser logged autoplay-policy and fullscreen-without-user-gesture warnings, with no console errors. These are browser restrictions during automated startup, not failures in the overlay interactions.
- No physical device was tested.

## Contextual bay selection

Status: touch selection and snapshot-photo labeling checked on November 14, 2026.

- A simulated single-finger tap on the look pad selected the bay under the crosshair, opened its bay card, and displayed the expected mirrored production photo. Escape closed the card and restored canvas input.
- The card now labels mirror-served images “Production snapshot photo,” separately from photos saved by the user in browser storage.
- The browser bridge applied 231 of 233 snapshot bay records to renderer targets. Its two unresolved checkout-rack IDs are placeholders with no current photo version, so no active photo is missing from the 105 mapped image records. Those rows remain in the private mirror.
- Touch simulation used Playwright pointer events; this does not establish real-device behavior.

## Short-landscape bay card

Status: locally checked on November 14, 2026.

- At 568×320, a simulated touch tap opened Back wall B16. The local snapshot image loaded at 1081×1600; the card measured 390×312 px and its 319 px of content scrolled within a 204 px body.
- Escape closed the card. No image edit was saved.

## Short-landscape photo editor

Status: locally checked on November 14, 2026.

- Opened the mirrored Back wall B16 photo in the editor at 844×390. The image loaded locally at 1081×1600; no edit was saved.
- Expanding “More tools” kept the editor in one vertical stack. The header and 120 px photo stage stayed visible, while the 412 px tools content scrolled inside the 208 px viewport without document overflow.
- Repeated at 568×320: the 61 px header, 120 px stage, and 139 px tools viewport stayed within the screen. The 462 px Shape content and Adjust controls scrolled inside the tools pane with no document overflow.
- Crop, Shape, and Adjust tabs remained reachable. Shape controls now start at valid zero values instead of displaying `NaN`.
- Escape closed the editor and restored canvas input. The browser reported no console errors; automated startup still logged autoplay and fullscreen user-gesture warnings.
- This used simulated touch and browser resizing. No phone or tablet was tested.

## Mobile movement and settings

Status: locally checked on November 14, 2026.

- Settings scrolled to the Head bob controls at 568×320. Head bob toggled Off and back On; Escape closed Settings and restored canvas input.
- A short simulated joystick movement with Run enabled moved the player 1.14 coordinate units, then restored the starting position.
- Creative flight toggled on; holding Jump raised flight height by about 1.1 units. Holding Crouch descended back to near floor level, and Land restored the baseline camera height and normal controls.
- These were browser pointer-event simulations. No physical device was tested.

## Mobile HUD compaction

Status: locally checked on November 14, 2026.

- Kept the full HUD text while reducing its mobile brand mark to 30 px and the secondary detail line to 11 px. At 844×390 the HUD measured 430×57 px, and the full fixture/bay detail fit on one line.
- The sound target tracks the HUD's measured bottom edge with a 4 px gap. At 568×320, where the detail line wraps, it moved down with the taller HUD instead of overlapping it.
- Both viewports had no document overflow; More Controls remained expanded. Six mobile action buttons remained 52×44 px at 568×320.
- No physical device was tested.

## Mobile aim feedback

Status: physical sticker implementation locally checked on November 15, 2026.

- The uploaded bay ID and update time are printed on a matte paper-style label rendered as a canvas-textured 3D mesh attached directly to the targeted photo plane. The warm paper, printed type, edge, soft shadow, and folded corner make it read as an adhesive sticker rather than screen-space interface.
- The date is split across a large day-and-month line and a year line below, so it stays wide and legible without squeezing the full date into one row. The upload time remains in compact 24-hour UTC text beside the year. The bay ID is smaller above and shrinks only for unusually long values. The label follows the bay's perspective, stays in the upper-right area of the visible photo, and moves inward only as needed to keep its full surface on screen.
- A high-contrast center reticle remains separate from the sticker and shows the raycast selector point, including when the mobile HUD is hidden.
- At 844×390, the updated local Back Wall B16 photo showed `10 NOV` prominently, with `2026` and the UTC upload time beneath it. The paper label remained attached to the photo in perspective and visible with the reticle centered. The simulated browser reported no errors.
- This was simulated browser validation only. No physical phone or tablet was tested. Production deployment `dpl_EtcPZAxZ4bT6LbX2oqJKoxtmhAh7` was built from commit `7f38729` and is aliased to `play.loosechangedepot.getlanternline.com`. Previous Production deployment `dpl_4EMw1xoZx6cmwvApDnVxQuHb1Qgp` remains the rollback candidate. No database, Blob, account, or credential changes were made.

## Photo upload age tracking

Status: locally checked on November 15, 2026.

- Approved signed-in accounts can open **Account → Photo age** to review current shared bay photos oldest first, with the exact upload date, relative age, uploader, bay location, thumbnail, and an **Open bay** action.
- The page reports current assigned-photo coverage and tracked bays without a shared photo. It identifies dates as upload times, not capture dates or automatic replacement deadlines; earlier versions stay in each bay's History panel.
- No database migration was needed. The existing version records provide `uploadedBy` and `uploadedAt`, while the public manifest continues to omit uploader identity and history.
- `server/test/security-test.js`: 188/188 passed. `server/test/photo-age-test.js` passed with two synthetic accounts publishing separate photos and a mobile 844×390 browser check for uploader/date display, oldest-first sorting, scroll behavior, 44 px actions, and no page errors.
- The focused browser test used isolated local data and closed its temporary browser and server. No physical device or Production data write was involved.

## Desktop overlay and controls

Status: locally checked on November 14, 2026.

- At 1280×800 with `?touch=0`, the app stayed in `lcdMouse` mode and did not enable the mobile layout.
- The desktop Menu → Advanced settings → Views and movement settings path still opened the desktop options and Settings panel. Settings blocked canvas pointer input, and Escape closed it and restored canvas input.
- At 1024×600, simulated double-tap W activated sprint, advanced the player, and advanced the head-bob phase. Simulated mouse drag-look changed yaw and pitch; the test restored the original position and view.
- The browser reported no console errors. Desktop keyboard and pointer input were simulated; no physical desktop device was tested.

## Remaining Phase 1 work

- Review the local simulator on a physical phone or tablet; no real-device behavior is claimed by these browser checks.
- The November 14 validation above made no production or persistent-data changes; the later UI-only Production release is recorded under Mobile aim feedback.
