# Batch status (mobile / perf / rebrand). Nothing deployed.
Updated: Oct 28 2026, 15:30 ET

| item | status | evidence |
|---|---|---|
| a mobile full-screen cashier | DONE | tests/mobile_cashier.py PASS (844x390, 915x412, 667x375: iframe covers 100%, 121/121 probe points on sim, canvas hidden, Exit visible, tap works, re-evaluates on resize; desktop 1280x800 side panel unchanged); screens/98-*.png |
| b right-side buttons overlap | DONE | View ▾ menu (2-col grid left of menu button), smaller buttons under 400 px height; tests/mobile_layout.py PASS at 667x375, 844x390, 915x412, 844x370, 844x340 (menu open + closed: 0 overlaps, 0 outside); screens/99-mobile-controls*.png |
| c help text off screen | DONE | start/help overlay scrolls (100dvh, sticky Enter button), touch-specific help text; mobile_layout.py checks scrollable + Enter visible |
| d optimisation | DONE | tests/perf_compare.py PASS vs baseline (tests/ref/baseline.html); tests/perf-result.json; perf_pixeldiff.py PASS (desktop visuals unchanged) |
| e startup freeze | DONE | generator-staged build yielding every 12/24 ms with progress bar; longest main-thread block 2759 -> 820 ms (mobile 4x throttle) |
| f startup recovery | DONE | watchdog 60 s, try/catch per stage, lite retry (no exterior, low quality), error panel with Retry/Reload, webglcontextlost/restored (reload at same spot) |
| g settings panel | DONE | src/settings3d.js, persisted in localStorage store23073_settings |
| h consistent UI | DONE | one theme (CSS vars) for start, HUD, buttons, help, settings, cashier exit, error panel |
| i audit leftovers | DONE | touch wording (no Esc/E on touch), HUD cashier text wraps, 100dvh, AudioContext resumed on Start tap, apple-mobile-web-app + manifest meta |
| j rebrand | DONE | tests/brand_check.py PASS (0 old-brand strings in index.html or the live sim) |
| k modular builds | DONE | /workspace/store-modular/out-v2 (split.py) and out-optimized-v2. optimize.py's init hook no longer matched the new staged init, so a patched copy was run from /tmp/optimize_v2.py; the originals and the existing out/ folders were not touched. Mobile + desktop load: 0 errors, cashier works (mobile cover 100%), no old brand |

## Follow-ups found during the run
- smoke_layout found the moved soda pallet overlapping front cooler door 21 (the front cooler run starts at x 64.94). There is no free wall space on plan, so the floor pallet was removed. Soda/water stay in the hydration and Nestle coolers, with a SODA & WATER wall sign above them. smoke_layout and front_end pass.
- smoke_layout walking checks now walk until the target is reached (frame-rate independent under software GL).
- zfight: instanced meshes with per-instance colour are keyed by colour; geometry tests use ?nomerge=1.
