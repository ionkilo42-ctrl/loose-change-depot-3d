# Loose Change Depot — open-access Vercel app

Current runtime note (2026-11-17): application sign-in, account creation and account administration are disabled. Every visitor can use shared edits, photos, Photo Drop Box, history, layout publishing and settings without an account. The database, migration, Blob and release-boundary notes below still describe the hosting architecture; account/session tables are legacy storage and are not used to authorize requests.

## Phase 2 isolation gate (2026-11-14)

The historical Preview setup below connected Preview and Production to the same Neon database and Blob store. The current Vercel entry point now refuses to serve Preview until separately identified Preview resources are configured. It does not create resources or change hosted environment variables. Do not run the remote write smoke test against the old shared Preview.

To enable an isolated Preview after separate approval, configure these **Preview-only** variables: `LCD_PREVIEW_DATABASE_URL`, `LCD_PREVIEW_DATABASE_ID`, `LCD_PREVIEW_BLOB_STORE_ID`, `LCD_PREVIEW_BLOB_READ_WRITE_TOKEN`, `LCD_PRODUCTION_DATABASE_ID`, and `LCD_PRODUCTION_BLOB_STORE_ID`. Set each database ID to the exact lower-case `<hostname>/<database-name>` identity in its URL, omitting an endpoint's optional `-pooler` suffix so pooled and direct URLs compare as one database. The identities and Blob store IDs must differ; the Preview token must be scoped to the declared Preview store; and the Preview URL must not identify the shared Production database. Preview requests then receive `X-LCD-Preview-Isolation: verified`; the remote write smoke test requires that marker before reading the owner password or making changes.

Local server startup uses only local storage, ignores inherited Production credentials and secure-cookie/proxy settings, and rejects `LCD_STORE=postgres`. The authorized Vercel Production entry still uses the existing `LCD_STORE=postgres`, `DATABASE_URL`, and Blob OIDC configuration. No external resources or production settings were changed during Phase 2 preparation.

The local source checkout is authoritative. Never edit simulator code in the Vercel dashboard or hosted deployment. For local preview, artifact generation, manifest verification, and the CLI-only deployment steps, follow [`docs/LOCAL-FIRST-DEPLOYMENT.md`](../docs/LOCAL-FIRST-DEPLOYMENT.md). The exporter refuses uncommitted deployment inputs and writes an adjacent SHA-256 manifest; generating an artifact does not deploy it.

Before any eventual release, capture the then-current Production deployment ID from the Vercel project and verify the project/domain binding. Deployment IDs and project settings in the historical notes below are not current release instructions and must be re-verified. The Phase 2 release itself added no database migration; the new Photo Drop Box requires the additive `003_photo_inbox.sql` migration. Apply it to an isolated Preview database first, then to Production only as part of an approved release. Rolling back the application can leave this additive table and its inbox records in place; do not remove them while those photos are meant to be retained.

### Historical status summary — Nov 4 2026

This snapshot is evidence of the previously inspected state only; verify every item before relying on it. It is not an instruction to run the historic owner setup or rollback commands.

- At that time, the private app was reported live on `play.loosechangedepot.getlanternline.com`.
- Neon `lcd-db` (plan `free_v3`, iad1) was connected to Production and Preview, and migration `001_init` had been applied. The shared Preview arrangement is rejected by the Phase 2 runtime gate.
- Preview deployment `dpl_BQnrR6A5XuJMerXN1NB19UjDs81T` was reported to pass `server/test/remote-smoke.js` 51/51 over HTTPS; its test data and Blob objects were purged at that time.
- Production deployment `dpl_JBdYWt62BFMSwAS7QRBKNpDfS7yW` was reported promoted. The owner-account and Google OAuth states were not verified after that snapshot.
- The historic rollback target `dpl_3cmHVSzvY74djQ9VtPwDW2ckpMrz` would restore an older public site. Do not use it without a current access and release review.
- The export folder was linked to project `prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`; project bindings must be re-checked before any future operation.

## Historical deployment snapshot — Nov 4 2026

The following records a read-only inspection from Nov 4. It is retained for context, not as a current project inventory or an instruction to run old commands. Re-check the Vercel project, domain binding, deployment IDs, environment variables, and protection settings before any future release action.
| | |
|---|---|
| Project | `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team **Lanternline** (`team_hFC49z3y5h3ur7wytGH1MC4N`) |
| Domains | `play.loosechangedepot.getlanternline.com` (custom, on Vercel DNS for `getlanternline.com`), `loose-change-depot-play.vercel.app`, `loose-change-depot-play-lanternline.vercel.app` |
| Settings | Framework "Other", root `.`, no build command, output `public` if it exists else `.`, Node 24.x |
| How it deploys today | CLI deploy of a static release folder made by `tools/export_web.py` (each folder has `.vercel/project.json` linking this project) |
| Current production | `dpl_3cmHVSzvY74djQ9VtPwDW2ckpMrz` — https://loose-change-depot-play-58e0ely1j-lanternline.vercel.app (Nov 3 2026, 9:06 PM ET) |
| Exposure today | Fully public: e.g. `/assets/store3d.js` and `/assets/bay-imagery/manifest.json` return 200 to anyone |

## Architecture (implemented)
- **One function, all app routes.** `api/index.js` runs `server/app.js` — the same handler the local server uses.
  `vercel.json` rewrites every path to it, and the only static output folder (`public/`) contains just `robots.txt`.
  The store page, scripts, models, textures, layout and photos are returned by that function without sign-in checks.
  Static files are bundled into the function (`includeFiles`), not served by the CDN.
- **Data: Neon Postgres** (`server/lib/store-postgres.js`, schema `server/migrations/001_init.sql`, `node server/migrate.js`):
  legacy users/sessions, bays (rev + cursor), versions, photo-inbox index, audit log, OAuth state, settings, **rate limits**
  (shared by all function instances). Writes run in a transaction under an advisory lock; optimistic concurrency (409) unchanged.
- **Photos: private Vercel Blob** (`server/lib/blob-vercel.js`, `@vercel/blob` 2.8.2, `access: 'private'`). Blob URLs
  never reach the browser; `/api/images/<id>` streams image history without sign-in, `Cache-Control: private, no-cache`.
- **Private photo uploads:** bay edits and Photo Drop Box entries are re-encoded by sharp (orientation applied, all
  metadata/GPS stripped, ≤2048 px, WebP) and stored in private Blob. The browser sends each inbox image separately,
  prepares large originals to stay within the configured 4 MB body cap, and can queue hundreds without a batch-count
  limit. `photo_inbox` stores only the Blob key and sorting metadata; assigning an inbox photo to a bay reuses the same
  private object and leaves the previous bay version in history. Client-direct Blob uploads are not used.
- **Responses within 4.5 MB:** `bread-package-atlas.png` was converted 16-bit → 8-bit (5.7 MB → 3.0 MB, visually identical).
  `tools/export_vercel.py` refuses to build if any file is over 4.4 MB. Largest file now: `sheet-pan.glb` 3.9 MB.
- **Live updates:** `LCD_LIVE=poll` — clients poll `/api/bays?since=<cursor>` every 15 s (ETag/304) and on tab focus. No cron anywhere.
- **Sign-in:** disabled. `/signin` redirects to the simulator, `/api/auth/*` is retired, and all application features use open access. Existing account/session records are retained but ignored.
- **Retention:** open setting (default 20 versions per bay, min 5). Pruning only on publish (that bay) or "Clean up now"
  (exact previewed count must match). Current photo never removed; removed versions stay restorable for 7 days.

Build the deploy folder (does not deploy): `python3 tools/export_vercel.py ~/lcd-vercel-<date>` (~39 MB; function bundle
also contains `sharp` + drivers, well under the 250 MB limit).

Tested: `server/test/postgres-test.js` runs the real handler on the Postgres adapter using **PGlite** (embedded Postgres) and
an in-memory Blob stand-in — 31/31. **Not yet run against real Neon or a real private Blob store** (that happens in the
preview step below). The Vercel entry was smoke-tested locally with Node (gating verified), not with `vercel dev`.

## Services, credentials and costs
| Service | Why | Credentials | Cost (official docs; re-confirm on the install screen) |
|---|---|---|---|
| Neon Postgres via Vercel Marketplace, **Free** plan | accounts, sessions, history, rate limits | `DATABASE_URL` (added automatically when connected) | $0: 1 GB storage/project, 100 CU-hours/month, scales to zero; compute pauses at the limit, no charge (neon.com FAQ, Oct 2026). *Assumed:* the Marketplace install offers/defaults to Free. |
| Vercel Blob, **private** store | photos | `BLOB_STORE_ID` (added automatically; SDK uses Vercel OIDC — no long-lived token) | Hobby: 1 GB storage, 10 GB transfer, 2k advanced ops/month, then blocked (no bill). Pro: usage-based (~$0.023/GB-month). ~300 KB/photo → ~3,000 versions per GB. |
| Vercel Functions (existing project) | the app | none | Included allowances on the team's plan. *Assumed* fine for a handful of users: each store visit revalidates ~130 files through the function (mostly 304s after the first visit; first visit ≈35 MB). |
| Google OAuth client | "Continue with Google" | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Free |
| Facebook Login | not implemented (see AUTH-SETUP.md) | — | — |

Env vars (template: `deploy/vercel/.env.example`): `LCD_STORE=postgres`, `LCD_LIVE=poll`, `LCD_POLL_MS=15000`,
`LCD_COOKIE_SECURE=1`, `LCD_TRUST_PROXY=1`, `LCD_MAX_UPLOAD_MB=4`, `LCD_PUBLIC_URL=https://play.loosechangedepot.getlanternline.com`,
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, plus the automatic `DATABASE_URL`, `BLOB_STORE_ID`.

## Remaining release prerequisites

- Separate Preview Neon and private Blob resources must be provisioned and configured by an authorized operator before Preview can start. This creates external resources and needs separate approval. Do not reuse the shared resources recorded in the historical snapshot.
- Confirm current Vercel Preview/Production variable scopes and Deployment Protection in the dashboard. This code cannot prove that externally provisioned resources were honestly labeled; the Preview database identity must match the actual dedicated Neon URL and the Blob token must belong to its dedicated store.
- Google OAuth and password sign-in are disabled in the application; OAuth settings are not needed for an app release.
- Production promotion requires explicit release approval. Immediately before it, verify the project/domain mapping and record the current Production deployment ID for rollback. Use the Phase 2 release-readiness document for the proposed sequence.
- The Phase 2 release did not require a schema migration. A release that includes the Photo Drop Box must apply
  `003_photo_inbox.sql` to the target database before deploying the inbox-enabled server; keep the table and its data
  if application code is rolled back.
- Older deployment URLs and their access controls require a current access review. Do not delete deployments as part of this preparation.

## Risks / limits
- Snapshot-per-request adapter: fine for a small team (tens of users, a few thousand versions); would need targeted
  queries if it grows a lot.
- Neon cold start after 5 min idle adds a few hundred ms to the first request.
- Free-tier caps: Blob blocked / Neon paused for the rest of the period if exceeded (no surprise bills on Hobby/Free).
- Old deployment URLs (see step 7).
