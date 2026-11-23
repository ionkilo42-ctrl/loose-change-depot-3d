# Galaxy Mode integration acceptance checklist

Run the after capture only after Agents 1–4's renderer changes are integrated into this checkout.

## Reproducible run

1. Keep the baseline folder produced by `python3 tests/galaxy_validation.py --phase baseline` intact.
2. Run `python3 tests/galaxy_validation.py --phase after --baseline work/galaxy-baseline/<baseline-run>`.
3. Confirm the after run reports the same six poses, browser viewport, quality settings, sky variants, and mobile throttle as the baseline.
4. Confirm `manifest.json` says `compilerExecuted: false`, `buildPyExecuted: false`, and `mutatingHttpMethodsBlocked: true`.
5. Confirm every baseline capture was compared; a filtered after run must fail the coverage check instead of passing partially.

## Automated thresholds

- Desktop frame-time p95 regression is at most 5% for each matched view/sky/quality pair.
- Steady-state PMREM count is zero during every profiled sample.
- Maximum renderer calls per browser frame do not exceed the matched baseline.
- Estimated desktop texture-memory growth is at most 16 MiB per matched mode and quality.
- Mobile frame-time p95 is no more than 10% slower than the matched baseline. This is the existing project performance-comparison allowance used as a numeric proxy for “no meaningful loss.”
- Normal/clouds Mode frame-time remains inside the desktop/mobile limits above.
- Regression checks pass for Normal/Galaxy switching and settled store-scene geometry; High, Advanced, Medium, and Low; failed sky loading; movement/collision; bay-photo card; HUD/minimap; editor open/exit without save; Bay Mode inventory sale/idempotency hooks; register open/return; and mobile battery-saving mode.

## Visual review

- Review all 24 matched desktop PNGs in the after run next to their baseline counterparts.
- Check the near-vertical Galaxy sky view, main aisles, front entrance, merchandise labels, floor/reflection surface, and distant architectural cutaway.
- Review `results.json` pixel MAE and changed-pixel percentage; these are evidence, not an automatic quality score.
- Confirm Normal/High and Normal/Advanced do not lose detail or introduce shader errors.
- Confirm Galaxy/High and Galaxy/Advanced load the intended sky while settled scene-graph mesh and unique-geometry counts remain unchanged from Normal; Three.js renderer memory counters can include PMREM internals.
- Review mobile screenshots manually if mobile-specific visual changes are part of the integration; the harness currently profiles the matched aisle pose on mobile.
- Confirm the six camera coordinates have been replaced with the approved Galaxy Mode Master Plan values; until then the pose suite remains provisional.

## Release decision

Accept only when automated thresholds pass, visual review has no unexplained regressions, and the exact approved Master Plan camera coordinates have replaced provisional test poses. Record any unsupported CPU/GPU timer or browser capability as unavailable, not zero.
