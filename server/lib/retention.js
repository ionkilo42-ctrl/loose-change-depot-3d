'use strict';
// Photo-version retention. Runs ONLY when someone publishes to a bay (that bay only) or when the owner presses
// "Clean up now" (all bays, after previewing the exact count). No cron.
// Never removes a bay's current photo. Removal is soft first: a removed version stays restorable for graceDays,
// then a later clean-up deletes the record and its image file (only if no other version uses the same file).
const RETENTION = { default: 20, min: 5, max: 500, graceDays: 7 };

function prune(st, { keep, bayId = null, dryRun = true, now = Date.now() }) {
  keep = Math.max(RETENTION.min, Math.min(RETENTION.max, Math.round(keep || RETENTION.default)));
  const byBay = {};
  for (const v of Object.values(st.versions)) if (!bayId || v.bayId === bayId) (byBay[v.bayId] = byBay[v.bayId] || []).push(v);
  let removed = 0, purged = 0; const toPurge = [];
  for (const [bay, list] of Object.entries(byBay)) {
    const current = st.bays[bay] && st.bays[bay].current;
    const live = list.filter((v) => !v.deletedAt).sort((a, b) => b.uploadedAt - a.uploadedAt);
    let kept = 0;
    for (const v of live) {
      if (v.id === current) continue;              // the current photo never counts against or gets removed
      if (kept < keep - 1) { kept++; continue; }   // keep-1 earlier versions + the current one = keep in total
      removed++; if (!dryRun) v.deletedAt = now;
    }
    for (const v of list) if (v.deletedAt && v.id !== current && now - v.deletedAt > RETENTION.graceDays * 864e5) { purged++; toPurge.push(v); }
  }
  const blobs = [];
  if (!dryRun) {
    for (const v of toPurge) delete st.versions[v.id];
    // originalKey (untouched upload kept for non-destructive re-editing) is shared by later edits of the same original: only purge unreferenced blobs.
    const used = new Set(); for (const v of Object.values(st.versions)) { used.add(v.blobKey); if (v.originalKey) used.add(v.originalKey); }
    for (const item of Object.values(st.photoInbox || {})) if (!item.deletedAt) used.add(item.blobKey);
    for (const v of toPurge) for (const k of [v.blobKey, v.originalKey]) if (k && !used.has(k) && !blobs.includes(k)) blobs.push(k);
  }
  return { removed, purged, blobs };
}
module.exports = { prune, RETENTION };
