# Loose Change Depot Phase 2 release readiness

Updated 2026-11-18. The current release record is at the top of this file. The Nov 14 Preview-only plan below is historical and superseded by the user's direction to work locally and deploy to the main Production site when ready. The local-first process is documented in [LOCAL-FIRST-DEPLOYMENT.md](LOCAL-FIRST-DEPLOYMENT.md).

## Current Production release (2026-11-18, live texture uploads)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_5bEUD3L23M7VFk7vz7Feskoct7pw`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-kgqbl736b-lanternline.vercel.app>.
- Uploaded from `<local-checkout>` with Vercel CLI 54.17.1 under Node 22.22.0. Source commit: `a0ab003ff1496902f55fafb2de522d412744bd3d` (`Enable shared live texture uploads`), branch `codex/update-app-button-20261117`; pushed to origin.
- The adjacent SHA-256 manifest verifies 193 files (45,218,963 bytes), tree SHA-256 `7fc853101d3b894ba7b550483f4c9da6658f1b3538f8ff08cac8f9aee50732eb`.
- Creative Mode accepts JPEG, PNG, and WebP uploads in the live material panel. The server normalizes files to WebP, stores the bytes in the existing private Blob store, and keeps catalog metadata in the existing `meta` table. No database migration or Vercel environment change was made. Uploads are capped at 4 MB source, 2 MB optimized, 250 shared textures, and 20 uploads per IP per hour.
- Vercel completed the build and reports `READY`; the custom main domain is among the deployment aliases. No browser, app-flow, automated, or physical-device test was run at the user's request. No texture was uploaded to Production during release.

### Rollback

Restore Production aliasing to the previous deployment, `dpl_AjTvUmzQE59sSyP1XhVmShUnKyfq` (`loose-change-depot-play-rf0qs7i7j-lanternline.vercel.app`). No database or environment rollback is needed.

## Current Production release (2026-11-17, app update button)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_E8M2Rca5Rz6owtr29ktjRMoc7qv7`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-9k953uyfb-lanternline.vercel.app>.
- Uploaded from `/private/tmp/lcd-update-button-release-20261117-r1` using Vercel CLI 54.17.1 under Node 22.22.0. Source commit: `439a3d654533cf1ef210b90d36b963fa48cd106b` (`Add app update button without cache clearing`), branch `codex/update-app-button-20261117`, based on live-source commit `dae5ef7`. Vercel reports this as a CLI deployment; no Git push was made.
- The adjacent SHA-256 manifest verifies 192 files (45,155,390 bytes), tree SHA-256 `93dfdb9d6d7d1e9ffd0a1efacd60d17a1d9024b4a69282f048719feaadbe963f`. Vercel's complete deployment file tree contains those same 192 source files with matching SHA-1 UIDs, plus its generated `out/api/index` function entry.
- Desktop Settings now offers **App updates → Update app**. The mobile Settings sheet and the service-worker update notice also provide an **Update app** action. Clicking it checks the service-worker registration and reloads the same-origin app to load the latest version. This action does not explicitly clear Cache Storage or browser data; the normal reload keeps the existing sign-in session and settings.
- The Settings control was reviewed in the local preview. The Production deployment reports `READY`, its aliases include the main custom domain, the main URL returns HTTP 200 with `Cache-Control: no-store`, and the served JavaScript contains the new controls. No automated test suite was run. No authentication, storage, environment, schema, or merchandise data changed.

### Rollback

Restore Production aliasing to the previous deployment, `dpl_7CAK5SL1Rrdx6CrsEkmv9sgMQZBB`. No database, Blob, or environment change needs rollback.

## Current Production release (2026-11-16, source reconciliation)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_DAbKLXauD5biyDDqf9VUCD4MVNgM`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-pq3mn65kr-lanternline.vercel.app>.
- Created 2026-11-16 at 08:15:43 America/New_York. Vercel reports the source as CLI and has no Git commit metadata for this deployment.
- Source reconciliation commit: `e99b302` (`Reconcile simulator source with production`), branch `phase1/mobile-ux-20261114`. Vercel's original CLI deployment has no Git commit metadata, so this is a locally reconstructed source mapping, not Vercel-supplied provenance.
- Local source modules `src/store3d.js` and `src/bay-imagery.js` were reconstructed from the deployed bundle. A clean export from the reconciled source reproduced production's `static/assets/store3d.js` exactly. The 184-file local artifact matches 183 files in the deployment inventory; the only source artifact difference is `static/sw.js`, whose generated build stamp changes to cache-bust the updated bundle. Vercel additionally lists its generated `out/api/index` entry.
- The recovered updates include the removal of aisle/endcap sign geometry and bay-photo stickers showing aisle, face, bay, and category details. The source also includes safer image cleanup/preparation and a lower mobile render-work cap.
- No new deployment was made during this reconciliation. The live deployment itself was uploaded through Vercel CLI; no hosted source edit was found. The previous recorded Production release is `dpl_AdLbz7hWE68BcposNScASfwB3eRH`; re-check its state before using it for rollback.

### Validation and limits

- A clean local export from workflow commit `b6671f9` produced 184 files (44,734,517 bytes), tree SHA-256 `1955db0510aa3c9d618d74e4a74b8faf52c08190892ef30c9bbcf5bba2672255`. Its `static/assets/store3d.js` SHA-1 is `fc9de86b6c5c3803656cb94293096061ad13d4c2`, identical to the deployed bundle. The local `static/sw.js` SHA-1 is `3a95a1289fdf32920b855cf45d1236959cb0381a`; Production's is `9c0ffd2bc8e80993f8234f41f3794fe6c3b2aeca`, reflecting the build-stamp cache refresh. The inventory comparison found no other source-file differences.
- The new adjacent SHA-256 manifest passed `tools/verify_release_manifest.py`. The exporter also refuses to build from the main checkout while the separate uploader work has uncommitted deployment inputs.
- This source reconciliation restores Production behavior locally; it does not deploy the pending local changes. See [LOCAL-FIRST-DEPLOYMENT.md](LOCAL-FIRST-DEPLOYMENT.md) for the committed-source, manifest, and CLI workflow.

## Current Production release (2026-11-15, photo-age tracking and bay sticker)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_AdLbz7hWE68BcposNScASfwB3eRH`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-bl8y2854h-lanternline.vercel.app>.
- Source checkout and branch: `<local-checkout>`, `phase1/mobile-ux-20261114`.
- Artifact source commit: `bc5d403134929e9382799f3309d0a19a4c4d2e7e` (`Document bay sticker and photo age tracking`). Related feature commits: `b126a086106813e8589557fdf1a4ae0fc7cdd1a7`, `c0fda18e3833ee8ef71c008619a2659b6af25a38`, `c9e89511530fd5c22733d1fc082d5d3795881ad6`, and `ac60f8d7a87065e3d07199ef8c764f3a31805f2e`.
- Exported from `/private/tmp/lcd-photo-age-release.d46E4Z` with Vercel CLI 54.17.1 under Node 22. The adjacent manifest maps the CLI upload to the local commit: 184 files, 44,731,513 bytes, tree SHA-256 `143a863e842c2e257417667ba26116c249d9500573964a2b49b9326a711df15c`. No Git push was made.
- Metadata confirms the main domain and both project aliases point to this deployment. SSO protection remains enabled for non-custom deployment domains. Previous Production deployment `dpl_EtcPZAxZ4bT6LbX2oqJKoxtmhAh7` remains `READY` and is the rollback candidate. No Preview deployment, environment/configuration change, storage change, schema migration, or Production merchandise-data write was part of this release.

### Changes in this release

- Approved signed-in accounts can use **Account → Photo age** to review current shared bay photos oldest first, with upload time, uploader, bay location, and a direct **Open bay** action. The view explains that upload time is not necessarily capture time; per-bay History retains earlier versions.
- The in-world bay sticker now gives the day and month a larger line, with the year and UTC upload time below. The date is easier to read without compressing the full date string across the sticker.
- Sign-in code and Production storage configuration are unchanged.

### Validation and limits

- `server/test/security-test.js`: 188/188 passed. `server/test/photo-age-test.js` passed with two synthetic accounts, separate uploads, oldest-first listing, and the responsive mobile photo-age view. Normal password sign-in worked locally with the isolated synthetic owner; no Production credentials or accounts were used.
- Node 22 syntax checks and `git diff --check` passed. The clean export and release-boundary checker passed; Vercel dry run found exactly 184 files (44,731,513 bytes), excluding private mirror data, credentials, and local test artifacts.
- One local mirrored bay was visually checked at 844×390 with `lite=1`: the new `10 NOV` line, year, and UTC time were visible on the physical sticker. Browser session closed afterward. This was simulated browser validation, not a physical-device check; normal-graphics full-scene testing remains for manual review.
- Vercel metadata independently reports `READY` and confirms the main aliases. No Production password was submitted. Opening the main app in the existing Chrome session may refresh `lastSeen` if the browser already holds an authenticated session; it does not create a new login or `auth.login` audit entry.

### Rollback

Restore Production aliasing to `dpl_EtcPZAxZ4bT6LbX2oqJKoxtmhAh7`. No database, Blob, or environment change needs rollback.

---

## Previous Production release (2026-11-15, stale-upload preflight)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_7rHy6MfagSzhd54SnuX6VLywnH8p`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-mu33vvblf-lanternline.vercel.app>.
- Source checkout: `<local-checkout>`.
- Source branch and commit: `phase1/mobile-ux-20261114`, `54dc04c88fdfcd5ba0d78013a6deb7771cabf6cb` (`Skip image work for stale bay uploads`).
- Uploaded from `/tmp/lcd-main-upload-opt.r7xNiO` with Vercel CLI 54.17.1 under Node 22. The clean export was not Git-pushed; this record maps it to the local commit.
- The previous Production deployment `dpl_BZ2phcVMCRgQ4mkAzkwfj2RZC5PL` remains the rollback target. Metadata confirms the custom main domain and both project aliases point to the new deployment. No Preview deployment, environment or storage changes, schema migration, or Production data writes were part of this release.

### Changes in this release

- Already-stale bay uploads now return `409` after the bounded body and image-header checks, before Sharp re-encoding or Blob writes.
- The final revision check remains inside the storage mutation to protect edits that race after preflight.
- Sign-in code and configuration are unchanged.

### Validation and limits

- `server/test/security-test.js`: 185/185 passed, including a distinct stale-revision image that returned `409` without creating a Blob file.
- `server/test/local-auth-smoke.js`: 13/13 passed with synthetic local accounts. The Production owner's password was not tested.
- Clean export and release-boundary check passed: 184 files. Vercel's remote build completed; deployment metadata reports `READY` and SSO protection remains enabled.
- No Production upload or password submission was made. The `/signin` page was opened in Chrome before deployment; its boot may refresh an already-active session's `lastSeen`. No application page was reloaded after this release. No 3D or physical-device test was performed. Build output included existing Node engine-range, npm `cache-dir`, and ignored `memory` setting warnings.

### Rollback

Restore Production aliasing to `dpl_BZ2phcVMCRgQ4mkAzkwfj2RZC5PL`. No schema migration or hosted storage/configuration change needs rollback.

---

## Previous Production release (2026-11-15, sign-in)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_BZ2phcVMCRgQ4mkAzkwfj2RZC5PL`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-ljwkf2bdp-lanternline.vercel.app>.
- Source checkout: `<local-checkout>`.
- Source branch and commit: `phase1/mobile-ux-20261114`, `f6a3759b35a94e521dc72d57748a760bd76b3a8e` (`Verify and isolate sign-in flows`).
- Uploaded from `/tmp/lcd-main-signin-f6a3759-20261115` with Vercel CLI 54.17.1 under Node 22. It was not Git-pushed; this record maps the CLI deployment to the local commit.
- The immediate prior Production deployment `dpl_F9Bpiz14P17fjWQNpNjhL1KgJKSH` remains `READY` and is the rollback target. The custom main alias points to this release. No Preview deployment, environment change, storage change, migration, or Production data import was part of this release.

### Changes in this release

- Password-only deployments now show an accurate “Need an account?” prompt instead of implying Google sign-in is available.
- Local Google OIDC testing now accepts only fixed synthetic credentials and loopback endpoints when explicitly enabled; Vercel Production and Preview strip those test settings.
- The sign-in, password, OAuth, and isolation tests were aligned with the app's current `/signin` redirects and public read-only simulator behavior.

### Validation and limits

- `server/test/isolation-test.js`: 14 checks passed; `server/test/local-auth-smoke.js`: 13/13 passed; `server/test/oidc-test.js`: 37/37 passed. All used synthetic accounts and temporary local data.
- The clean export and release-boundary check passed: 184 files. Vercel's dry run also found 184 upload files (45,589,485 bytes), with environment files, `.vercel` metadata, local mirror/backup paths, and dry-run reports excluded.
- Vercel's remote build completed and the deployment is `READY`; metadata confirms `play.loosechangedepot.getlanternline.com` points to it. Existing prior Production deployments remain `READY`.
- The main `/signin` URL was opened in the existing Chrome session for manual review. No password was entered or submitted. The page boot may refresh `lastSeen` if Chrome already has an app session; no new login session or `auth.login` audit entry was created by this handoff.
- Password verification remains scrypt N=32768, r=8, p=1 with a 64-byte key. The normal same-origin form post remains in place for mobile cookie reliability. No live password verification was performed, so the owner's specific password remains unconfirmed.
- No 3D or physical-device test was performed. The Production Neon project previously reported 4 GB of 5 GB monthly public network transfer; no additional production navigation or sign-in check was performed after opening `/signin`.

### Rollback

If this release causes a regression, restore Production aliasing to `dpl_F9Bpiz14P17fjWQNpNjhL1KgJKSH`. No schema migration or hosted storage/configuration change needs rollback.

---

## Previous Production release (2026-11-15, HUD)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_F9Bpiz14P17fjWQNpNjhL1KgJKSH`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Deployment URL: <https://loose-change-depot-play-43xh7msa8-lanternline.vercel.app>.
- Source checkout: `<local-checkout>`.
- Source branch and commit: `phase1/mobile-ux-20261114`, `d584c09320e7502caef47337af39ef50b304a384` (`Hide gameplay HUD by default`).
- The deployment was uploaded from `/tmp/lcd-main-release-hud-20261115` with Vercel CLI 54.17.1. It was not Git-pushed. The CLI deployment metadata does not include Git source metadata; this record maps the clean export to the local commit.
- The preceding Production deployment `dpl_3gfMzUEDQZsQXJiazWd1aPYNZtAq` remains `READY` and is listed as a rollback candidate. SSO protection remains enabled. No schema migration or hosted configuration change was made.

### Changes in this release

- Gameplay now starts with the HUD hidden unless the player has explicitly chosen “Show HUD.” The existing restore button and `H` shortcut remain available; mobile movement and action controls stay visible.
- First-run coach marks remain visible while the HUD is hidden.
- HUD preference is stored as `lcd_hud_preference` (`show` / `hide`). This separates explicit choices from the legacy `lcd_hud_hidden` value that settings navigation could change accidentally.
- Opening mobile controls or desktop settings no longer changes the saved HUD preference. When the HUD is hidden, desktop settings open directly.

### Validation and limits

- Node 22 syntax checks passed for `src/store3d.js`, `src/mobile3d.js`, and `src/app/lcd-shared.js`; `git diff --check` passed.
- The existing loopback simulator at <http://127.0.0.1:4173/> returned HTTP 200 and was opened in the existing Chrome session. This is the local mirror; no physical-device test was performed.
- The clean export contains 184 files (45,587,237 bytes). `tools/check_release_boundary.py` passed; local mirror data, backup material, and credentials were excluded. Deployed `store3d.js` and `store.css` SHA-1 identifiers match the export files.
- Vercel metadata confirmed `READY`, the custom main alias, and unchanged SSO protection. No Production application request was made after deployment due the recent Neon transfer alert. No database or Blob writes were made.
- The remote build succeeded. Vercel repeated existing warnings about the ignored `memory` setting, the open-ended `engines: >=20` range, and an npm `cache-dir` configuration.
- No gameplay-rendering or physical-device validation was performed. The user should review the local mirror and main URL manually.

### Rollback

If this HUD behavior causes a regression, restore Production aliasing to `dpl_3gfMzUEDQZsQXJiazWd1aPYNZtAq` using the Vercel dashboard rollback action, then verify the main alias points to it. This release has no schema migration or storage configuration change.

## Sign-in verification (2026-11-15)

- The local password flow passed 13/13 checks, the local mock Google OIDC flow passed 37/37, and the runtime/storage isolation suite passed 14 checks. All used synthetic accounts, temporary local data, and fixed mock OAuth settings; no Production credentials or accounts were used.
- The screenshot's protected `/api/admin/...` URL is an API endpoint, not the sign-in page. A signed-out `401 auth_required` response there is expected; open `/signin` to sign in.
- `http://127.0.0.1:4173/` is the Python static mirror and intentionally has no account backend. The auth-capable local server is `node server/server.js` on port 4180 with its local data directory.
- The Production runtime uses its existing database-backed password sign-in path. The earlier metadata-only environment review found no Google OAuth variable records, so Google sign-in is not configured for Production. No Production password was tested; no new Production login session or `auth.login` audit row was created. Opening `/signin` may refresh `lastSeen` on an already-authenticated session.
- Password verification remains at scrypt N=32768, r=8, p=1 with a 64-byte key. The normal same-origin form post is retained for reliable mobile cookie handling; rate limits, CSRF checks, approval requirements, and revocation behavior passed the isolated flows.

---

## Historical Production release (2026-11-15, pre-HUD)

- Project: `loose-change-depot-play` (`prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`), team `lanternline`.
- Deployment: `dpl_3gfMzUEDQZsQXJiazWd1aPYNZtAq`, state `READY`, target `production`, region `iad1`.
- Main URL: <https://play.loosechangedepot.getlanternline.com>.
- Vercel deployment URL: <https://loose-change-depot-play-bl1qokl9c-lanternline.vercel.app>.
- Source checkout: `<local-checkout>`.
- Source branch and commit: `phase1/mobile-ux-20261114`, `36e8387408e0149d19d65e03c06c67aea07a8530`.
- The deployment was uploaded from the clean local export at `<local-checkout>`; it was not Git-pushed. This document records the deployment-to-commit mapping because Vercel reports the source as CLI.
- The previous Production deployment `dpl_pAXTF5osjbhY7oa9QyWhhCMeLBZy` remains `READY` and is available as the rollback target. No database migration is part of this release.

### Changes in this release

- Neon polling now reads authentication state and the change cursor first; it reloads bay/version tables only when the cursor changes. Image requests read the requested version and its current bay, and static API assets no longer reload the full store.
- Local startup now passes the test-only upload-burst setting through its explicit local environment allowlist. Production configuration behavior is unchanged.
- The release exporter excludes all environment files, local mirror paths, Preview import plans, and backup files. The release boundary checker rejects environment files, including `.env.example`.

### Validation and limits

- `server/test/security-test.js`: 185/185 passed with temporary local data and an allowlisted test environment.
- `server/test/postgres-refresh-test.js`: passed idle polling, changed-cursor fallback, and targeted image metadata checks with a fake local pool; no Neon connection was used.
- Python syntax, Node syntax, and `git diff --check` passed.
- Release export and boundary check passed: 184 files, 45,586,463 bytes. Vercel's dry run also saw 184 files, zero environment files, zero mirror/backup paths, and no `.vercel` metadata.
- The local mirror reports snapshot `20261114T020640Z`: 233 bays, 105 active photos, 128 placeholders, 307 versions, and 425 image objects. The loopback simulator returned HTTP 200 and is open at <http://127.0.0.1:4173/>.
- Deployment state and aliases were verified through Vercel metadata. No production application request, database write, Blob write, migration, or post-deploy browser smoke test was made; the Neon project had reported 4 GB of 5 GB monthly public network transfer. The alert's full usage attribution is unverified.
- The build completed successfully. Vercel warned that `memory` is ignored under Active CPU billing and that `engines: >=20` can auto-advance major versions; the project currently reports Node `24.x`.
- No physical-device testing was performed. The user should manually review the main URL and localhost mirror.

### Rollback

If the release causes a regression, restore Production aliasing to `dpl_pAXTF5osjbhY7oa9QyWhhCMeLBZy` using the Vercel dashboard's rollback action. Verify `play.loosechangedepot.getlanternline.com` points back to that READY deployment. This release has no schema migration, so no database rollback is needed. Avoid changing environment variables or storage connections during rollback.

This release created only a Production deployment. Older protected Preview deployments remain untouched.

---

## Historical Nov 14 source and scope

## Source and scope

- Source checkout: <local-checkout>
- Branch: phase1/mobile-ux-20261114
- Candidate source commit: e6d510fa694ceff330f9855ff3bd2a231664f20f
- Production-matching baseline: d234cc47482ae45595840967dd701e68063118a6
- Phase 1, mirror, and Phase 2 commits remain in history. The world-editor worktree is unchanged.

## Isolation and private data

The local server only accepts LCD_STORE=local and drops inherited database, Blob, OAuth, Vercel stage, secure-cookie, and proxy values before creating the app. It refuses an explicit remote store before opening storage. Test subprocesses receive an allowlisted environment and a temporary data directory.

The Vercel entry resolves Production and Preview configuration separately. Production keeps the existing authorized Postgres and Blob path. Preview requires dedicated Neon and Blob identities, refuses missing or matching Production resources, and uses only the declared Preview Blob token. The Production and Preview selectors passed the focused isolation suite.

The Vercel environment template now labels generic database, Blob, OAuth, and production URL values as Production-only. Preview gets its own LCD_PREVIEW_* secrets and non-secret Production resource IDs. The runtime no longer needs a Production DATABASE_URL or write token in Preview.

The Vercel environment-variable metadata request returned 403. The explicit Vercel CLI metadata fallback also exited nonzero. No environment values were read or printed, and current hosted variable targets could not be independently verified. Vercel project access to environment-variable metadata is still required before Preview setup.

The production-to-local mirror remains outside Git and outside the release package. It is served only by the existing loopback development simulator. The exporter only includes reviewed tracked files; the release checker rejects local mirror state, data folders, credentials, database exports, archives, historical manifest backups, source notes, and unexpected public files.

The first Phase 2 candidate was found to include SOURCES.md and four historical manifest backup files under built-in imagery. They were not local mirror photos, but did not belong in the release. The exporter now excludes them and the checker rejects them. The final candidate contains neither.

## Historical Nov 14 Preview candidate package

Candidate folder: <local-checkout>

The adjacent manifest records all 185 files, per-file SHA-256 values, tree hash, source revision, and commits since baseline. The package is 45,585,213 bytes; the largest file is 3,853,352 bytes. Tree SHA-256: 406c8ba740bddce8a6ee0fa0d7cf7699dd0a93b59f85ac7ce3ba6b864c285f24. The tree hash is SHA-256 over records sorted by relative-path UTF-8 bytes: relative path, NUL, per-file SHA-256, and LF. Recheck with python3 tools/verify_release_manifest.py <candidate-folder> <manifest.json>.

A production-only root package-lock.json now pins the Vercel runtime dependency tree. The exporter refuses a stale lock or a lock containing development dependencies.

## Validation

- Python syntax and git diff whitespace checks passed.
- The release exporter and release-boundary checker passed. All 185 candidate file hashes and the tree hash were verified after packaging.
- npm ci completed offline from the candidate package's own package.json and package-lock.json.
- The packaged API ran independently of the source checkout with a minimal environment, no database or Blob credentials, and a fresh temporary local store. The page shell, sign-in page, and simulator asset returned HTTP 200; a synthetic owner could log in and read the account endpoint. The server and temporary files were closed and removed.
- server/test/isolation-test.js: 10/10.
- server/test/local-auth-smoke.js: 12/12. The earlier reported failure remains unreproduced; no original failing command or log was available, so its historic cause is not established.
- The existing local mirror simulator at http://127.0.0.1:4173/ returned HTTP 200. The app remains the right place to review the real uploaded merchandise; it is not part of the release package and has no shared-account sign-in.
- No browser-rendering session, full 3D load, or physical-device test was performed. The user will make the final visual and touch review.

Use http://127.0.0.1:4173/ for the local mirror. For simulated short-landscape controls, add ?local=1&touch=1&lite=1; remove lite=1 to inspect normal graphics. This is not physical-device validation.

## Historical Preview resource plan and estimated costs (superseded)

Preview must use a separate Neon project/database and a separate private Vercel Blob store. Do not branch or copy Production data. Create only a synthetic Preview owner and synthetic sample content. Do not copy Production accounts or private merchandise photos. The Preview will therefore use only the package's reviewed built-in assets; use the loopback mirror for real uploaded photography.

Set Preview-specific LCD_PREVIEW_DATABASE_URL, LCD_PREVIEW_DATABASE_ID, LCD_PREVIEW_BLOB_STORE_ID, and LCD_PREVIEW_BLOB_READ_WRITE_TOKEN, plus the non-secret LCD_PRODUCTION_DATABASE_ID and LCD_PRODUCTION_BLOB_STORE_ID markers. Set LCD_STORE=postgres, secure cookies, trusted proxy handling, and the Preview origin. Keep Production DATABASE_URL, write tokens, and Google OAuth secrets scoped to Production only. Do not weaken the existing Vercel SSO deployment protection. The exact resource region should match the current function region; the project configuration inspected here does not specify one.

Neon Free is $0/month within its current per-project allowances: 100 CU-hours, 1 GB storage, 5 GB egress, and scale-to-zero after five idle minutes. If using Launch, the published rates are $0.106 per CU-hour and $0.35 per GB-month of database storage. A small illustrative workload at 0.25 CU for 8 hours/day over 30 days plus 1 GB storage is about $6.71/month before any extra egress, snapshots, or history; actual use may be lower with scale-to-zero. See [Neon plans](https://neon.com/docs/introduction/plans) and [Neon pricing](https://neon.com/pricing).

A Blob store has no separate fixed monthly charge. Vercel's published Blob rates are $0.023 per GB-month, $0.40 per million simple operations, $5 per million advanced operations, and $0.05 per GB of transfer after applicable plan allowances. Hobby currently includes 1 GB storage, 10,000 simple operations, 2,000 advanced operations, and 10 GB transfer; paid-plan consumption depends on the team's existing plan and remaining usage credit. The current team plan was not verified. See [Vercel Blob usage and pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) and [Vercel plans](https://vercel.com/pricing).

## Production rollback target before the Nov 15 release

Read-only Vercel metadata identified project loose-change-depot-play (prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy). Its latest READY Production deployment was dpl_pAXTF5osjbhY7oa9QyWhhCMeLBZy at loose-change-depot-play-j4mosh1ap-lanternline.vercel.app. The deployment is marked as a rollback candidate and its aliases include play.loosechangedepot.getlanternline.com and loose-change-depot-play.vercel.app. This is the verified rollback target at the time of this check; verify it again immediately before any future Production promotion.

## Historical Preview release gate (superseded)

A Vercel Preview URL does not exist yet. Proceeding requires explicit authorization to create the dedicated Neon database and private Blob store, configure the hosted Preview/Production variable scopes, deploy this exact candidate to Preview only, run the initial schema setup on that new Preview database, and create synthetic Preview accounts/data. Production accounts, records, Blob files, and settings must remain untouched. Production promotion requires separate approval.
