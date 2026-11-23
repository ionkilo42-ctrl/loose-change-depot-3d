# Loose Change Depot

Loose Change Depot is a browser-based 3D store you can walk through. It is built with [Three.js](https://threejs.org/) and presents a full retail sales floor, an outdoor approach, shelf (bay) images, and tools for exploring and editing the scene.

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
