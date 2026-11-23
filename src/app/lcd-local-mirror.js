/* Development-only bridge from the private local mirror into BAY_IMAGERY.
   This file is injected only by dev_server.py; production exports do not load it. */
(function () {
  'use strict';
  if (!window.LCD_LOCAL) return;

  var TOKEN = window.LCD_LOCAL_MIRROR_TOKEN || '';
  var MANIFEST_URL = '/__lcd_local_mirror/manifest.json';
  var OVERRIDES_URL = '/__lcd_local_mirror/overrides';
  var IMAGE_PREFIX = '/__lcd_local_mirror/images/';
  var HIDDEN_KEY = 'lcd_local_mirror_hidden_bays_v1';
  var POLL_MS = 200;
  var MAX_WAIT_MS = 30000;
  var MIN_STABLE_MS = 800;
  var APPLY_INTERVAL_MS = 70;
  var hooked = false;
  var recordsByBay = {};
  var placeholders = {};
  var mirrorState = window.LCD_LOCAL_MIRROR = { status: 'waiting', applied: 0, preservedLocalOverrides: [], hiddenOverrides: [], unresolvedBays: [] };

  function imagery() { return window.BAY_IMAGERY; }

  function isMirrorCustom(bi, id) {
    var record = recordsByBay[id];
    if (!record || !bi || !bi.info) return false;
    var info = bi.info(id);
    return !!(info && info.custom && info.custom.url === record.url);
  }

  function currentLocalOverrides() {
    var bi = imagery();
    if (!bi || !bi.slots || !bi.customKind) return [];
    return bi.slots().filter(function (slot) {
      try { return bi.customKind(slot.id) === 'local' && !isMirrorCustom(bi, slot.id); } catch (_) { return false; }
    }).map(function (slot) { return slot.id; }).sort();
  }

  function currentHiddenOverrides() {
    try {
      var ids = JSON.parse(localStorage.getItem(HIDDEN_KEY) || '[]');
      return Array.isArray(ids) ? ids.filter(function (id) { return typeof id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(id); }).sort() : [];
    } catch (_) { return []; }
  }

  function setHiddenOverride(id, hidden) {
    var bi = imagery(), canonicalId = bi && bi.resolve ? (bi.resolve(id) || id) : id;
    var ids = currentHiddenOverrides().filter(function (item) { return item !== canonicalId; });
    if (hidden) ids.push(canonicalId);
    ids.sort();
    try { localStorage.setItem(HIDDEN_KEY, JSON.stringify(ids)); } catch (_) { }
    mirrorState.hiddenOverrides = ids;
  }

  function sendOverrideInventory(ids, hiddenIds) {
    if (!TOKEN) return Promise.resolve(false);
    return fetch(OVERRIDES_URL, {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-LCD-Local-Mirror': TOKEN },
      body: JSON.stringify({ ids: ids, hiddenIds: hiddenIds || currentHiddenOverrides() })
    }).then(function (response) { return response.ok; }).catch(function () { return false; });
  }

  function refreshOverrideInventory() {
    return sendOverrideInventory(currentLocalOverrides(), currentHiddenOverrides());
  }

  function recordForBay(bay) {
    if (!bay || !bay.currentVersionId) return null;
    var version = mirrorState.versionsById && mirrorState.versionsById[bay.currentVersionId];
    if (!version || version.bayId !== bay.id || !version.render) return null;
    var asset = version.render;
    if (!/^[a-f0-9]{64}$/.test(asset.sha256 || '') || !/^(webp|jpg|png)$/.test(asset.extension || '')) return null;
    return {
      id: bay.id,
      url: IMAGE_PREFIX + asset.sha256 + '.' + asset.extension + '?t=' + encodeURIComponent(TOKEN),
      fit: version.fit === 'shelves' ? 'shelves' : 'cover',
      rails: Array.isArray(version.rails) ? version.rails : undefined,
      edit: version.edit && typeof version.edit === 'object' ? version.edit : undefined,
      filename: 'Production image ' + bay.id,
      shared: false,
      localMirror: true,
      versionId: version.id,
      revision: bay.revision,
      uploadedAt: version.uploadedAt
    };
  }

  function urlForAsset(asset) {
    if (!asset || !/^[a-f0-9]{64}$/.test(asset.sha256 || '') || !/^(webp|jpg|png)$/.test(asset.extension || '')) return null;
    return IMAGE_PREFIX + asset.sha256 + '.' + asset.extension + '?t=' + encodeURIComponent(TOKEN);
  }

  function restoreMirrorHistory(id, key) {
    var bi = imagery(), versionId = String(key).slice('mirror:'.length);
    var version = mirrorState.versionsById && mirrorState.versionsById[versionId];
    var canonicalId = bi && bi.resolve ? (bi.resolve(id) || id) : id;
    var versionBay = version && bi && bi.resolve ? (bi.resolve(version.bayId) || version.bayId) : version && version.bayId;
    var url = version && versionBay === canonicalId ? urlForAsset(version.render) : null;
    if (!url) return Promise.reject(new Error('That production history image is unavailable in the local mirror.'));
    return fetch(url, { credentials: 'same-origin', cache: 'force-cache' }).then(function (response) {
      if (!response.ok) throw new Error('Could not load the mirrored history image (' + response.status + ').');
      return response.blob();
    }).then(function (blob) {
      return bi.saveLocal(canonicalId, blob, { fit: version.fit, rails: version.rails });
    });
  }

  function validateManifest(manifest) {
    if (!manifest || manifest.format !== 'lcd-local-store-mirror' || manifest.schemaVersion !== 1 ||
        !manifest.source || !Array.isArray(manifest.bays) || !Array.isArray(manifest.versions) || !Array.isArray(manifest.assets)) return false;
    return true;
  }

  function applyManifest(manifest, localIds) {
    var bi = imagery();
    if (!bi || !bi.resolve || !bi.applyShared) throw new Error('Bay imagery hooks are unavailable.');
    mirrorState.status = 'applying';
    mirrorState.source = manifest.source;
    mirrorState.appliedAt = manifest.appliedAt || null;
    mirrorState.bayCount = manifest.bays.length;
    mirrorState.versionCount = manifest.versions.length;
    mirrorState.assetCount = manifest.assets.length;
    mirrorState.localOverrides = localIds.slice();
    mirrorState.hiddenOverrides = currentHiddenOverrides();
    var hiddenSet = {};
    mirrorState.hiddenOverrides.forEach(function (id) { hiddenSet[id] = true; });
    mirrorState.versionsById = {};
    mirrorState.versionsByBay = {};
    mirrorState.currentByBay = {};
    manifest.versions.forEach(function (version) {
      mirrorState.versionsById[version.id] = version;
      (mirrorState.versionsByBay[version.bayId] || (mirrorState.versionsByBay[version.bayId] = [])).push(version);
    });
    manifest.bays.forEach(function (bay) {
      var canonicalId = bi.resolve(bay.id) || bay.id;
      mirrorState.currentByBay[canonicalId] = bay.currentVersionId;
      mirrorState.versionsByBay[canonicalId] = (mirrorState.versionsByBay[bay.id] || []).slice();
    });
    var rows = [];
    manifest.bays.forEach(function (bay) {
      var canonicalId = bi.resolve(bay.id);
      if (!canonicalId) { mirrorState.unresolvedBays.push(bay.id); return; }
      var record = bay.currentVersionId ? recordForBay(bay) : null;
      if (bay.currentVersionId && !record) { mirrorState.unresolvedBays.push(bay.id); return; }
      recordsByBay[canonicalId] = record;
      if (!record) placeholders[canonicalId] = true;
      var kind = bi.customKind ? bi.customKind(canonicalId) : 'placeholder';
      if (kind === 'local' && !isMirrorCustom(bi, canonicalId)) {
        mirrorState.preservedLocalOverrides.push(canonicalId);
        return;
      }
      if (hiddenSet[canonicalId]) { placeholders[canonicalId] = true; rows.push({ id: canonicalId, record: null }); return; }
      rows.push({ id: canonicalId, record: record });
    });

    var index = 0;
    function applyNext() {
      if (index >= rows.length) {
        mirrorState.applied = rows.length;
        mirrorState.status = 'ready';
        mirrorState.unresolvedBays = Array.from(new Set(mirrorState.unresolvedBays)).sort();
        mirrorState.preservedLocalOverrides = Array.from(new Set(mirrorState.preservedLocalOverrides)).sort();
        console.info('[LCD local mirror] ready', {
          snapshotId: manifest.source.snapshotId,
          capturedAt: manifest.source.capturedAt,
          bays: manifest.bays.length,
          versions: manifest.versions.length,
          imageObjects: manifest.assets.length,
          rendered: rows.filter(function (row) { return !!row.record; }).length,
          localOverridesKept: mirrorState.preservedLocalOverrides.length,
          localPlaceholderOverrides: mirrorState.hiddenOverrides.length,
          unresolvedBays: mirrorState.unresolvedBays.length
        });
        return;
      }
      var row = rows[index++];
      try { bi.applyShared(row.id, row.record); } catch (error) { mirrorState.unresolvedBays.push(row.id); }
      setTimeout(applyNext, APPLY_INTERVAL_MS);
    }
    applyNext();
  }

  function loadMirror(localIds) {
    if (!TOKEN) { mirrorState.status = 'unavailable'; return; }
    refreshOverrideInventory().then(function () {
      return fetch(MANIFEST_URL, {
        credentials: 'same-origin', cache: 'no-store',
        headers: { 'X-LCD-Local-Mirror': TOKEN }
      });
    }).then(function (response) {
      if (response.status === 404) { mirrorState.status = 'not-installed'; return null; }
      if (!response.ok) throw new Error('The local mirror endpoint returned ' + response.status + '.');
      return response.json();
    }).then(function (manifest) {
      if (!manifest) return;
      if (!validateManifest(manifest)) throw new Error('The local mirror manifest has an unsupported format.');
      applyManifest(manifest, localIds);
    }).catch(function (error) {
      mirrorState.status = 'error';
      mirrorState.error = error.message;
      console.warn('[LCD local mirror] could not load the private mirror:', error.message);
    });
  }

  function restoreMirroredBase(id) {
    var bi = imagery();
    if (!bi || !bi.resolve || !bi.applyShared) return;
    var canonicalId = bi.resolve(id) || id;
    if (currentHiddenOverrides().indexOf(canonicalId) >= 0) { bi.applyShared(canonicalId, null); return; }
    if (bi.customKind && bi.customKind(canonicalId) === 'local' && !isMirrorCustom(bi, canonicalId)) return;
    var record = recordsByBay[canonicalId];
    if (record || placeholders[canonicalId]) bi.applyShared(canonicalId, record || null);
  }

  function restoreProductionBay(id) {
    setHiddenOverride(id, false);
    restoreMirroredBase(id);
    refreshOverrideInventory();
  }

  function hookLocalMutations() {
    var bi = imagery();
    if (!bi || hooked) return;
    hooked = true;
    ['saveLocal', 'applyPreset', 'restoreLocalVersion', 'removeLocal'].forEach(function (name) {
      var original = bi[name];
      if (typeof original !== 'function') return;
      bi[name] = function () {
        var args = Array.prototype.slice.call(arguments);
        var canonicalId = bi.resolve ? (bi.resolve(args[0]) || args[0]) : args[0];
        var hasMirrorPhoto = name === 'removeLocal' && !!recordsByBay[canonicalId];
        var result = name === 'restoreLocalVersion' && typeof args[1] === 'string' && args[1].indexOf('mirror:') === 0
          ? restoreMirrorHistory(args[0], args[1])
          : original.apply(bi, args);
        return Promise.resolve(result).then(function (value) {
          if (name === 'removeLocal' && hasMirrorPhoto) setHiddenOverride(args[0], true);
          else if (name === 'removeLocal') restoreMirroredBase(args[0]);
          else if (name === 'saveLocal' || name === 'applyPreset' || name === 'restoreLocalVersion') setHiddenOverride(args[0], false);
          refreshOverrideInventory();
          return value;
        });
      };
    });
    if (typeof bi.localHistory === 'function') {
      var originalHistory = bi.localHistory;
      bi.localHistory = function (id) {
        var canonicalId = bi.resolve ? (bi.resolve(id) || id) : id;
        return Promise.resolve(originalHistory.call(bi, id)).then(function (localRows) {
          var versions = mirrorState.versionsByBay && mirrorState.versionsByBay[canonicalId];
          if (!versions || !versions.length) return localRows;
          var currentId = mirrorState.currentByBay && mirrorState.currentByBay[canonicalId];
          var preserveActive = bi.customKind && bi.customKind(canonicalId) === 'local' && !isMirrorCustom(bi, canonicalId);
          var mirroredRows = versions.filter(function (version) { return preserveActive || version.id !== currentId; }).map(function (version) {
            return {
              key: 'mirror:' + version.id,
              id: canonicalId,
              historyBayId: canonicalId,
              filename: 'Production photo',
              updated: version.uploadedAt,
              archivedAt: version.uploadedAt,
              url: urlForAsset(version.render),
              fit: version.fit,
              rails: version.rails,
              edit: version.edit,
              mirrorVersionId: version.id
            };
          }).filter(function (row) { return !!row.url; });
          return localRows.concat(mirroredRows).sort(function (a, b) { return (b.archivedAt || b.updated || 0) - (a.archivedAt || a.updated || 0); });
        });
      };
    }
  }

  mirrorState.restoreProductionBay = restoreProductionBay;

  function waitForReady() {
    var started = Date.now(), readyAt = 0, previous = null, stable = 0;
    function check() {
      hookLocalMutations();
      var bi = imagery(), store = window.STORE3D, ready = false, slots = [];
      try {
        ready = !!store && (!store.ready || typeof store.ready !== 'function' || store.ready());
        slots = bi && bi.slots ? bi.slots() : [];
      } catch (_) { ready = false; }
      if (ready && slots.length) {
        if (!readyAt) readyAt = Date.now();
        var localIds = currentLocalOverrides();
        var signature = JSON.stringify(localIds);
        if (signature === previous) stable += 1; else stable = 0;
        previous = signature;
        if (Date.now() - readyAt >= MIN_STABLE_MS && stable >= 2) { loadMirror(localIds); return; }
      }
      if (Date.now() - started >= MAX_WAIT_MS) {
        mirrorState.status = 'timeout';
        console.warn('[LCD local mirror] store initialization did not finish; local mode remains available.');
        return;
      }
      setTimeout(check, POLL_MS);
    }
    check();
  }

  if (document.readyState === 'complete') waitForReady();
  else window.addEventListener('load', waitForReady, { once: true });
})();
