# Loose Change Depot — shared server (open access)

Node 20+. `sharp` re-encodes photos; `@neondatabase/serverless` + `@vercel/blob` are only used by the configured Vercel runtime. Local startup is forced to `LCD_STORE=local`, drops inherited database/Blob/OAuth variables, and refuses an explicit remote store. Production plan and Preview isolation requirements: `server/VERCEL.md`. The shared app is open access; sign-in and account creation are disabled.

The request handling is `server/app.js`; `server/server.js` (local) and `deploy/vercel/api/index.js` (Vercel) both run it.

## Run locally
```sh
(cd server && npm ci)               # once: installs sharp
node server/server.js               # builds `tools/export_web.py --shared` and serves http://127.0.0.1:4180/
```
`python3 dev_server.py` (port 4173): same app UI (bay card, editor, preview) with no sign-in; photos you save are kept in that browser (IndexedDB). The old B/I editor panel is retired; for import/export dev work open `http://127.0.0.1:4173/?legacyEditor=1` (or Menu → Advanced settings). `tools/import_bay_images.py` and the packaged manifest are unchanged.

Phone on the same Wi-Fi (trusted network only): `LCD_HOST=0.0.0.0 node server/server.js`, then open `http://<Mac-LAN-IP>:4180/`.
On plain HTTP (including a phone connecting over Wi-Fi), browser camera access may be blocked; use **Choose photos in order** from the camera fallback. Direct aisle-camera capture, install and the service worker work over HTTPS.

## Access model
- The simulator, current and previous bay photos, original uploads, Photo Drop Box, history, shared edits, world layout and settings are available without an account.
- `/signin` redirects to the simulator. Account sign-up, password login, Google login and account administration are disabled. Existing account rows remain in storage but are not used for access.
- The app uses same-origin checks and an anonymous CSRF token for writes. Upload limits, image validation, revision checks, retention and store-directory validation remain active.
- The service worker caches styling and brand files; API and simulator data remain network-only.
- Uploads are decoded and re-encoded by the server (sharp): EXIF orientation applied, all metadata (EXIF, GPS, XMP, ICC,
  comments) dropped, max 2048 px long side, WebP. Request limits are 12 MB, 8192 px/side and 40 MP; there is no per-user photo-count quota, so a full aisle pass can publish without waiting for a time window.
- The Photo Drop Box accepts large batches one image per request, stores each privately until staff sort it into a bay, and keeps capture time plus optional notes. The local server's default per-image request limit is 12 MB; the hosted Vercel configuration uses a 4 MB limit, so the browser prepares large originals before upload. There is no arbitrary batch-count cap.
- Anyone can choose Menu → Capture an aisle face. The camera assigns each shot to the next bay and publishes the pass when the face is complete; the bay image board remains available for manual placement and drag-and-drop.
- Live updates: SSE locally; `LCD_LIVE=poll` switches to polling `/api/bays?since=` with ETag/304 (what Vercel will use).
- One editor everywhere (the bay card). Tapping/clicking a shelf always selects its whole bay (`-ALL`); target/shelf IDs only under Menu → Advanced settings.

## Tests
Local server tests build a fresh environment with a temporary local data directory. They do not inherit database URLs, Blob tokens, Vercel stage values, or Production cookie/proxy settings. `node server/test/isolation-test.js` checks the fail-closed selectors; `node server/test/postgres-test.js` uses embedded PGlite with a memory Blob stand-in. The account-flow scripts (`local-auth-smoke.js`, `security-test.js`, and `oidc-test.js`) are legacy references and do not describe the current open-access app. The Playwright tests (`mobile-smoke.js`, `tap-test.js`, `bay-card-test.js`, `hud-matrix.js`) remain opt-in and should run one at a time. `remote-smoke.js` refuses to write unless the target confirms isolated Preview storage.
Bay prompts: `node server/test/bay-prompts-test.js`; card + copy UI: `NODE_PATH=~/lcd-pw/node_modules node server/test/bay-card-test.js [shots]`. Regenerate prompts with `node tools/build_bay_prompts.js` (see BAY-IMAGERY.md).

## What it does
- Access: everyone uses the same shared workspace without signing in. Bay edits and history are attributed to “Depot visitor.”
- CSRF: anonymous token header on writes + same-origin check.
- Images: whole-bay IDs only (validated against `docs/store-directory/ID-INDEX.md`); JPEG/PNG/WebP, magic-byte + dimension check, then server re-encode (see above);
  stored content-addressed; served through `/api/images/<version>` to every visitor. Built-in images are served via `/api/builtin/…`.
- Versions: every upload is an immutable version (uploader, time, size, hash, note). Restore any earlier version; optimistic concurrency (409 on stale edits).
- Live updates: Server-Sent Events `/api/events` + polling `/api/bays?since=<cursor>` fallback.
- History: the audit log preserves older account actions; everyone can open Menu → Change history.

## Env vars
See `server/.env.example` (local) and `deploy/vercel/.env.example` (production). Data lives in `server/data/` (git-ignored, mode 0700).

## Going to production
The current Production release, commit mapping, validation and rollback record are in `docs/PHASE2-RELEASE-READINESS.md`. Project/runtime setup notes remain in `server/VERCEL.md`.
