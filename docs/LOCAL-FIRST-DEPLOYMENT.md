# Local-first simulator changes and releases

The checked-out source is the source of truth for the existing simulator. Change application code in this repository, review it in the local preview, and build releases from a committed checkout. Do not edit code in Vercel or patch a generated release folder to change the app.

## Make and review a local change

Run the preview from the source checkout:

```sh
python3 dev_server.py
```

Open <http://127.0.0.1:4173/>. The page is rebuilt from `src/` modules and reloads after source changes. For a phone on the same Wi-Fi, run `python3 dev_server.py --lan` and open the printed address. The local preview is a review environment; it does not publish changes. See [DEV-WORKFLOW.md](../DEV-WORKFLOW.md) for details.

## Build a reviewable release artifact

Commit all intended deployment inputs first. The exporter refuses a dirty release source across `src/`, `server/`, the Vercel entry point, build tools, and the store directory index. This keeps the artifact tied to a commit; unrelated untracked work outside the exported tree does not enter the artifact.

The shared simulator build also uses the existing local baseline at `~/Downloads/loose-change-depot-v11.html`. Keep that file available and review the baseline hash written to the manifest.

Choose a new, empty output folder outside this checkout, then run:

```sh
python3 tools/export_vercel.py ~/lcd-vercel-release-YYYYMMDD
```

The exporter builds the shared simulator, checks the release boundary and Vercel function size limit, and writes an adjacent `<release-folder>.manifest.json`. The manifest records the source commit, branch, baseline hash, file list, byte counts, per-file SHA-256 hashes, and a sorted tree hash. Verify it with the exact paths printed by the exporter:

```sh
python3 tools/verify_release_manifest.py \
  ~/lcd-vercel-release-YYYYMMDD \
  ~/lcd-vercel-release-YYYYMMDD.manifest.json
```

Review the manifest and the local preview before release. Keep the generated folder unchanged after review; if source changes, create a new folder and manifest from the new commit.

## Deploy the reviewed artifact

Deploy only when a Production release is requested. Before uploading, confirm the Vercel CLI is using the existing `loose-change-depot-play` project and Lanternline team, check that its project ID matches `prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy`, and record the current Production deployment ID for rollback. Do not create a replacement project or change Production environment settings as part of an app release.

From the exact reviewed artifact directory, use the Vercel CLI production deploy flow:

```sh
cd ~/lcd-vercel-release-YYYYMMDD
vercel deploy --prod
```

This uploads the local artifact. It does not edit source in the hosted site. After completion, verify the deployment is `READY`, targets Production, and its aliases include `play.loosechangedepot.getlanternline.com`. Compare its uploaded file inventory with the verified local manifest where Vercel exposes file hashes, then add the deployment ID, source commit, artifact path, and manifest tree hash to [PHASE2-RELEASE-READINESS.md](PHASE2-RELEASE-READINESS.md).

The manifest's `deployed` field records that it was a candidate at export time; deployment status and the resulting deployment ID belong in the release log. Do not modify the artifact to add deployment metadata.

## Reconcile a production-only change

If the live app contains a change absent from this checkout, inspect the current deployment and recover the relevant source behavior into the local modules. Do not patch Vercel or treat a minified/generated bundle as the new source. Rebuild locally and compare the resulting artifact with the deployment before updating the release log. Document any generated build-only differences, such as cache-version stamps.

Preview deployments remain gated on separate Preview database and Blob resources. Do not enable Preview by reusing Production storage; see [server/VERCEL.md](../server/VERCEL.md).
