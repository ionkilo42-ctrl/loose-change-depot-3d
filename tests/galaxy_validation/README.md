# Galaxy visual and performance validation

`tests/galaxy_validation.py` captures matched Normal (`clouds`) and Galaxy sky views in High and Advanced quality, samples STORE3D's profiler, and runs the Galaxy Mode regression paths. It starts a temporary local preview server in-process with `refresh_world()` replaced by a no-op and all POST/PUT/DELETE requests blocked. It does not invoke `build.py` or `tools/world_compile.js`.

## Run

The script uses Python Playwright and Pillow for screenshot comparison. Install those into an isolated environment:

```sh
python3 -m venv /tmp/lcd-galaxy-validation-venv
/tmp/lcd-galaxy-validation-venv/bin/python -m pip install -r tests/galaxy_validation/requirements.txt
/tmp/lcd-galaxy-validation-venv/bin/python tests/galaxy_validation.py --phase baseline
```

After Agents 1–4 integrate their rendering changes, capture a separate after run and compare it to the baseline:

```sh
/tmp/lcd-galaxy-validation-venv/bin/python tests/galaxy_validation.py --phase after --baseline work/galaxy-baseline/<baseline-run>
```

Each invocation creates a unique folder under `work/galaxy-baseline/`; it never reuses or overwrites an existing run. The after report includes pixel-difference summaries and threshold checks. `--chrome /path/to/chrome` selects another Chromium executable. Use `--skip-regressions` only for a capture-only run.

## Captures and measurements

Desktop output contains six views × two sky modes × two quality settings. Mobile output samples the main aisle at the same pose with High and Advanced settings under 4× CPU throttling, then checks battery-saving mode. Each sample records FPS, frame-time percentiles, CPU update/render/callback percentiles, GPU timer percentiles when the WebGL timer extension is available, draw calls, triangles, texture counts, an estimated texture-memory footprint, canvas/render resolution, active quality, shader compile/link errors, per-frame renderer call counts, and PMREM work observed during the sample.

The texture estimate walks texture objects reachable from scene materials, background, and environment, applies channel count and mip overhead, and labels unknown dimensions. It complements `renderer.info.memory.textures`; it is not a driver-reported VRAM measurement. CPU and GPU timer fields are null when the browser or WebGL extension cannot provide them. The browser records its WebGL renderer string for each sample.

The test page injects a transparent call counter around the renderer's existing `render()` method before the STORE3D script initializes. It does not edit the project renderer or change render arguments, state, or return values. STORE3D's existing `profileStart()` and `profileStop()` hooks provide frame, update, render, and GPU timings.

In the current Bay Mode build, the freight inventory overlay is intentionally omitted unless `?stock3d=1` is enabled. The default-mode regression therefore checks the live inventory catalog and sale hook in an isolated browser context, including duplicate-transaction idempotency; it does not turn on the alternate freight scene.

## Camera poses

The current approved Galaxy Mode Master Plan could not be located during harness creation. `poses.json` therefore records provisional positions adapted from project visual tests, with the exact source for every pose. Replace these with the approved coordinates and update the provenance when the plan is supplied. The yaw/pitch convention follows `STORE3D.teleport(x, y, yaw, pitch)` and is written in the JSON.

## Read the report

- `manifest.json` records the source revision, whether the checkout was dirty, browser, and the world-refresh guard.
- `results.json` stores raw measurements and regression outcomes.
- `report.md` summarizes baseline or after acceptance.
- `captures/` stores PNG evidence.

An after run must compare every baseline capture and checks desktop frame-time p95 within 5%, mobile frame-time p95 within 10% (the project's existing performance-comparison allowance), no extra renderer calls per frame relative to baseline, zero PMREM operations during steady-state samples, and estimated desktop persistent texture growth within 16 MiB. Pixel differences are measured and require human visual review because the approved plan does not set a pixel threshold. Mobile testing uses 844×390 Chromium device emulation at 2× DPR with 4× CPU throttling; confirm meaningful mobile behavior on a physical device before release.
