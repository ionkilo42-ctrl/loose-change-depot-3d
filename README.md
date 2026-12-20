# South Jersey Free Roam (SJFR)

**[▶ Play South Jersey Free Roam in your browser](https://play.loosechangedepot.getlanternline.com/)** · An independent 3D game by Jonathan Killough

[![Loose Change Depot storefront in morning sunlight](docs/sjfr/depot-day.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=depot)

**Start at Loose Change Depot** by clicking the screenshot above. Choose a player, press **Play**, then select **Depot** in the Travel Atlas. Press **T** to visit another location.

| Inside the Depot · Sales floor | Inside the Depot · Home goods aisle |
| :---: | :---: |
| [![Shoppers passing the Grab and Go display on the sales floor](docs/sjfr/depot-sales-floor.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=depot) | [![Walking between stocked shelves in the home goods aisle](docs/sjfr/depot-aisle.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=depot) |

**Williamstown Seventh-day Adventist Church · Afternoon**

[![Afternoon sunlight on the brick façade, circular window and covered entrance in Williamstown](docs/sjfr/williamstown-exterior.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=williamstown-sda)

For this view, search **Williamstown SDA** in the Travel Atlas and select **Teleport**. The **Church TV** shortcut takes you inside the sanctuary.

### Driving Route 42

[![Gold Runabout at 55 mph on NJ 42 with the North South Freeway label and GPS visible](docs/sjfr/nj42-freeway.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=solo)

| Behind the wheel · NJ 42 | Northbound exit · NJ 42 to NJ 168 |
| :---: | :---: |
| ![Front view of the player driving the gold Runabout in daytime traffic](docs/sjfr/nj42-driver.jpg) | ![Taking the ramp toward Route 168 as traffic continues on the freeway](docs/sjfr/nj42-ramp.jpg) |

In [Solo Free Roam](https://play.loosechangedepot.getlanternline.com/play?mode=solo), press **T**, open **Cars**, choose a parked car and select **Find car**. Press **E** to get in. Open **Travel Atlas** again and search **North South Freeway** under **Explore**. Select **Drive** to follow the route, then steer or brake to take over.

### Around South Jersey

| Deptford Mall | Black Horse Pike · Turnersville | Wawa · Delsea Drive |
| :---: | :---: | :---: |
| [![Daytime view of Deptford Mall](docs/sjfr/deptford-mall-day.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=deptford-mall) | [![Cars on Black Horse Pike in Turnersville](docs/sjfr/turnersville-day.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=turnersville) | [![Wawa on Delsea Drive in daylight](docs/sjfr/wawa-day.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=solo) |

*Morning in [Solo Free Roam](https://play.loosechangedepot.getlanternline.com/play?mode=solo). Press **V** and choose **Adjust** to change the time. To visit Wawa, open the Travel Atlas with **T** and choose **Wawa**.*

<details>
<summary>Night drive and Williamstown sanctuary · 4 screenshots</summary>

| Loose Change Depot | Deptford Mall |
| :---: | :---: |
| [![Player facing the illuminated Depot storefront under the constellation map](docs/sjfr/depot.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=depot) | [![Deptford Mall entrance at night](docs/sjfr/deptford-mall.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=deptford-mall) |
| **Black Horse Pike** | **Williamstown SDA** |
| [![Traffic under a starry sky in Turnersville](docs/sjfr/turnersville.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=turnersville) | [![The TV cart and platform inside the Williamstown sanctuary](docs/sjfr/williamstown-sda.jpg)](https://play.loosechangedepot.getlanternline.com/play?mode=explore&place=williamstown-sda) |

</details>

I started with a question from my retail job. Could I build a store you could walk through in a browser and use to learn the layout? That experiment became **Loose Change Depot**. Then I started building the roads outside.

Today, South Jersey Free Roam connects **Westville, Sicklerville and Williamstown** in a drivable world. You can explore on your own, meet up with other players or head back to the store for a round of After Hours.

> **What's in this repository?** This is the original playable Loose Change Depot store build. The regional map and multiplayer modes described below belong to the newer SJFR project. [Run the store locally](#run-locally) or [explore the source](src/).

## Explore South Jersey

| In the current SJFR build | What you can do |
| --- | --- |
| Roads and landmarks | Drive between towns, take the Route 42 ramps and look for the recreated exterior of Williamstown Seventh-day Adventist Church. |
| Solo play | Explore at your own pace or try After Hours in the store. |
| Multiplayer | Join a shared store, play cooperatively or compete in deathmatch. Sessions support up to 10 players. |
| Character design | See a custom player avatar modeled after the creator. |

## Building a place people recognize

A familiar drive is a useful playtest. A ramp can look right from above and still feel wrong when you take the turn. I've revisited the Route 42 ramps to fix how they connect, and I'm using the same approach at street level, down to the placement of a sign or a doorway.

**Know the area?** A specific correction helps. Tell me where you were, which direction you were facing and what you expected to see. A sketch or a photo you have permission to share can help explain the difference. Please leave out faces, license plates and private areas.

## From player feedback to a bug report

A report like “my shelf disappeared” raises a useful first question. Did it vanish while you were editing, or only after you reopened a saved draft? Here's an example of how I'd turn that distinction into a test.

| Example report · hypothetical | Details |
| --- | --- |
| Summary | A moved fixture returns to its original position after loading a draft. |
| Steps to reproduce | Open Creative Mode, move one fixture next to a checkout lane, save a new draft, then reopen that draft. |
| Expected | The fixture stays next to the checkout lane. |
| Observed in this example | The fixture appears back in its original aisle. |
| Follow-up | Check whether rotation also resets. Record the browser, build and how often the issue occurs. |

## Loose Change Depot · the original build

The store runs in a browser using [Three.js](https://threejs.org/). Try moving a fixture in Creative Mode, changing the sky or comparing shelf detail from across the aisle and up close.

- [World editor](world/README.md) — controls, fixture placement and versioned drafts
- [Shelf imagery](BAY-IMAGERY.md) — how photos map onto shelf faces
- [Rendering performance](src/perf3d.js) — graphics settings and detail levels
- [Shared server](server/README.md) — accounts, uploads and publishing world edits

## Features

- **3D store exploration.** Walk a plan-based retail interior (layout `store-23073` in this repo) with checkout, gondolas, coolers, rooms, and a freight area. The scene is assembled from modules under `src/` and served as a single page by the local preview server.
- **Open-air skies.** Settings and the in-store radio panel offer Day Clouds, Sunset, Storm, **Starry Sky Loop** (a looping video backdrop), and **Galaxy**. Galaxy is a visual profile: it changes the sky backdrop, fog, and lighting, and can show related architectural detail such as wall-top coping.
- **Creative Mode.** On desktop, Creative Mode is a world editor overlaid on the running store. You can select fixtures, signs, and surfaces, move or rotate them, edit materials, and save versioned drafts. Local drafts live under `work/lcd-world-editor-drafts/`. See `world/README.md` for the workflow and key bindings.
- **Image uploads onto the store.** A Photo Drop Box / Upload Kiosk in the scene, plus a bay-photo board, lets you place images on shelf bays. In the local preview, published bay images are stored in the browser; a local photo inbox can also be mirrored by the dev server. The shared Node server supports uploads for a hosted deployment.
- **Bay (shelf) images.** Fixture faces can show uploaded or generated shelf photos, with placeholders and a documented CC0 milk texture for some packaged examples. See `src/assets/bay-imagery/SOURCES.md` and `BAY-IMAGERY.md`.
- **Performance optimizations.** Far-away bay photos stay on a lower-resolution detail cap (1280px on desktop, 768px on mobile) after a 256px proxy load. A bay in front of the camera can use a full-resolution atlas tile up to 2048px so close-ups keep source pixels. Quality settings also control renderer and lighting detail; see `src/perf3d.js` and `src/bay-imagery.js`.

This repository also includes a Node server under `server/` for shared/live deployments (accounts, world edit publishing, and uploads), plus export tools under `tools/`.

## Run locally

### Requirements

- **Python 3** (the preview server uses the standard library only)
- A recent desktop or mobile browser
- **Node.js 20 or newer** is recommended. The preview uses Node to compile world modules when it is available (`LCD_NODE_BINARY` or `node` on your `PATH`). Node 20+ is required if you run the shared app in `server/` or compile the world with `node tools/world_compile.js`.

### Preview the store

From the project root:

```sh
python3 dev_server.py
```

Then open [http://localhost:4180](http://localhost:4180). The default port is `4180`. The server rebuilds the page from `src/` and reloads the browser when those files change.

Optional flags and environment variables:

- `--port` — preview port (default `4180`)
- `--lan` — also accept connections from your local Wi-Fi subnet so you can try the store on a phone
- `LCD_NODE_BINARY` — Node executable used to compile world modules
- `LCD_HOST` / `LCD_PORT` — used by the shared Node server; see `server/.env.example`
- `LCD_LOCAL_PHOTO_INBOX_DIR` — optional folder the preview can mirror as a local photo inbox

There is also `./scripts/start-local-preview.sh`, which refuses to start if port 4180 is already in use and prefers a Node 22 binary if one is installed via nvm.

To work on the shared server (accounts, live edits, uploads):

```sh
cd server
cp .env.example .env   # then edit; never commit real secrets
npm install
# see server/README.md and server/AUTH-SETUP.md
```

## Asset licenses and third-party artwork

Most materials are documented in `src/ASSET-SOURCES.md`. Physically based maps from [ambientCG](https://ambientcg.com/) are included under [CC0 1.0](https://docs.ambientcg.com/license/). A milk carton texture is from [Long Life Food on Poly Haven](https://polyhaven.com/a/long_life_food) (CC0). Three.js editor controls are vendored under their license in `src/editor-vendor/`.

Some package artwork in the simulator is third-party product imagery (for example an official Drumstick carton image in `babycare-package-atlas.jpg`). That artwork belongs to its rights holders; the notes in `src/ASSET-SOURCES.md` are provenance, not a license to reuse those images outside this project. Merch labels also mention real brand names as shelf categories.

## License

The original source in this repository is released under the [MIT License](LICENSE). Copyright (c) 2026 Jonathan. Third-party assets and vendor code keep the licenses described above and in their own files.
