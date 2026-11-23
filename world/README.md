# Loose Change Depot: bay photos and Creative Mode

## Mobile bay-photo workflow

The **Bay photos** button beside the store mark opens the photo board from the simulator. Multi-bay fixture faces also have contextual shortcuts at either end when they are visible. The board groups bays by fixture and face, so gondolas, back-wall runs, coolers and similar rows can be handled as one assignment while each bay keeps its own image.

On desktop, add a batch of files and drag each thumbnail onto its bay, or use **Place unassigned in order**. On a phone, use **Walk capture**: the blueprint sets the number and order of shots, the camera assigns each shot to the next bay, and the completed pass publishes as one batch. Camera shots stay in the app instead of going into the camera roll. A pass can be stopped between fixture faces; skipped assignment bays can be resumed later. The account menu also includes staff and team assignment views for splitting a store across employees.

In the local preview, bay images and interrupted capture drafts are stored in that browser. In the shared simulator, published images go through the existing bay-image service and photo history. The printed upload sticker keeps the New York date and time prominent while drawing its paper at 50% opacity.

## Desktop Creative Mode

Creative Mode is available from **Menu → Creative Mode** on the desktop simulator. It overlays the editor on the running store scene. Click a fixture, sign or surface to select it; use the move/rotate tools, numeric inspector, undo/redo, surface and fixture material controls, or the fly camera. `F2` enters or exits; `W` moves, `E` rotates, `G` toggles snapping, `F` switches camera, and `Ctrl/Cmd+S` saves in local preview or publishes in the shared live simulator.

In local preview, saves create versioned drafts under `work/lcd-world-editor-drafts/`; they do not update the shared store. **Apply edits to local store** writes the selected draft to this checkout's `world/store-23073/world.edits.json` for local review. **Export handoff** downloads a ZIP containing the selected edits, any custom textures they use, and review instructions. The ZIP does not publish by itself; apply and review it in source before creating a production release. On the shared live simulator, the save button is **Publish** and writes the layout overlay through `/api/world/edits` for all visitors. Local drafts do not sync to that live editor, so either recreate the changes on the live site and publish them there, or use the reviewed handoff/release path.

Custom material images are saved under `world/store-23073/textures/`. They are included in the handoff package only when referenced by the selected draft.

## World source

The store layout is data. Edit these reviewed files rather than generated JavaScript:

| File | Role |
|---|---|
| `store-23073/world.base.json` | `lcd.world/1` source for store geometry, fixtures, shelf levels, freight anchors and catalog. |
| `store-23073/world.edits.json` | Reviewed `lcd.world.edits/1` overlay. Paths address fixtures by stable id, such as `['fixtures','G3','pos','x0']`. |

`node tools/world_compile.js` compiles those files to `src/layout-23073.js` and `src/world-23073.js`. The local preview and export workflows compile them before use. `dev_server.py` injects the editor into local preview; `tools/export_web.py --shared` includes the editor and live world overlay in shared builds.

The world editor currently supports gondola and island placement and rotation, movable misc fixtures, signs, fixture-part materials, walls and surface materials. Misc fixture rotation and several store details remain code-defined. The retail photo board handles bay images separately from these 3D layout edits.
