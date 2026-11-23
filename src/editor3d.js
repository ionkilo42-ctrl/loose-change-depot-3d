/* World editor = Creative Mode (milestones M1 + M1b + live). Inlined into store3d.js's scope by dev_server.py AND export_web.py (desktop only).
   Toggle: K (walk mode <-> Creative Mode, in place: the edit camera starts exactly where the walk camera is). Off by default; never on mobile.
   Local dev (window.LCD_LOCAL): save review drafts or apply changes to world/store-23073/world.edits.json through /__world/apply.
   Live site (window.LCD_WORLD_BASE from the export): the scene is base + the published layout (/api/world/edits.js, see world-live.js).
   Leaving Creative Mode with changes publishes them (PUT /api/world/edits; open access, CSRF-checked) and reloads
   into walk mode at the same spot, so the store rebuilds with collision, stocking spots and freight from the new layout.
   Delete / Backspace (or the Delete button) removes the selected fixture; Undo (Ctrl/Cmd+Z) restores it.
   Edit mode: orbit camera, click-select a gondola / island / loose misc fixture by stable id, move + free-rotate it with a gizmo or
   numeric fields, undo/redo, Save -> world/store-23073/world.edits.json (dev-server endpoint). The page reloads on Save and the
   simulator rebuilds from the edited world (same data path as play mode). Plan coordinates: x right, y up (back wall); three.js
   uses (x, z = -y); plan yaw CCW degrees == three rotation.y. Keys: K enter/leave, Delete/Backspace remove, W move, E rotate, G snap, Esc deselect,
   Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z redo, Ctrl/Cmd+S save.
   M1b adds: header/section signs and named wall signs as selectable objects (move incl. height, rotate, text/colour/size; they follow their
   parent fixture), a material panel (colour / texture / tile / roughness) for fixture parts and for floors, walls and ceiling (selectable
   surfaces), a creative-mode fly camera (F; WASD + Space/Shift, RMB-look or L for pointer lock), all persisted as `overrides` ops. */
(function () {
  'use strict';
  var DEGR = Math.PI / 180, SNAP_POS = 1 / 12, SNAP_ROT = 15, EDITS_SCHEMA = 'lcd.world.edits/1';
  var MISC_NO = { deo: 1, sung: 1, elec: 1, supp: 1, tob: 1, chimes: 1 }; // front-wall/partition fixtures are built as wall runs: not movable here
  var ROLES = [['shelf', 'Shelves'], ['upright', 'Uprights (posts)'], ['body', 'Body / base'], ['endcap', 'End caps'], ['header', 'Header hardware (rods)']];
  var SIGN_KEYS = ['text', 'bg', 'fg', 'w', 'hh', 'dx', 'dy', 'dz', 'yaw_deg', 'hide'];
  var E = { on: false, mode: 'translate', snap: true, pickSurfaces: true, texturePick: false, cam: 'orbit', ov: {}, ov0: {}, sceneOv: {}, draftBaseOv: {}, all: {}, signs: [], surfaces: [], textures: [], drafts: [], sel: null, undo: [], redo: [], doc: null, ready: false, need: true, warm: 0, items: [], byId: {}, status: '', mismatch: [], draftId: null, draftRevision: 0, draftHeadRevision: 0, draftTitle: '', draftSavedTitle: '', sourceEdits: null };
  ED_HOOK = E; window.LCD_EDITOR = E;
  var UP = new THREE.Vector3(0, 1, 0), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), qTmp = new THREE.Quaternion(), vA = new THREE.Vector3(), vB = new THREE.Vector3();
  var fly = { yaw: 0, pitch: -0.5, speed: 14 }, keys = {}, flyLook = null, lastT = 0, lastCamSave = 0, camSig = '', plates = {}, plateGroup, plateGeo, signGhostMat;
  var ecam, ctrl, tc, view, ui_, proxy, selFill, selEdge, ghosts, gUnit, edgeGeo, root, saved = null, dragStart = null, down = null, prev = null, hidden = null;

  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function normDeg(d) { d = ((d % 360) + 360) % 360; return d > 180 ? d - 360 : d; }
  function same(a, b) { return Math.abs(a.cx - b.cx) < 5e-5 && Math.abs(a.cy - b.cy) < 5e-5 && Math.abs(normDeg(a.yaw - b.yaw)) < 5e-4; }
  function copy(p) { return { cx: p.cx, cy: p.cy, yaw: p.yaw }; }
  function $e(id) { return document.getElementById(id); }
  function el(tag, props, kids) {
    var n = document.createElement(tag), k;
    for (k in props || {}) { if (k === 'text') n.textContent = props[k]; else if (k === 'style') n.style.cssText = props[k]; else if (k.indexOf('on') === 0) n[k] = props[k]; else n.setAttribute(k, props[k]); }
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function canon(v) { if (Array.isArray(v)) return v.map(canon); if (v && typeof v === 'object') { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = canon(v[k]); }); return o; } return v; }
  function jeq(a, b) { return JSON.stringify(canon(a == null ? null : a)) === JSON.stringify(canon(b == null ? null : b)); } // key order never matters
  function clampv(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  var TOGGLE_KEY = 'k';
  function live() { return !window.LCD_LOCAL && !!(window.LCD_WORLD_BASE && window.LCD_WORLD_BASE.base && window.WorldDoc); }
  function available() { return !!window.LCD_LOCAL || live(); }
  function tokenHeaders(extra) { var h = { 'X-LCD-Local-Mirror': window.LCD_LOCAL_MIRROR_TOKEN || '' }; for (var k in extra || {}) h[k] = extra[k]; return h; }

  /* ---------------- items (selectable fixtures) ---------------- */
  function buildItems() {
    var doc = E.doc, base = doc.base, shell = base.shell, EC = G.endcap_depth, items = [], byId = {}, mism = [];
    var docFix = {}; base.fixtures.forEach(function (f) { docFix[f.id] = f; });
    var docMisc = {}; base.misc.forEach(function (m) { docMisc[m.id] = m; });
    function add(it) { it.type = 'fixture'; items.push(it); byId[it.id] = it; it.built = { cx: it.cx0, cy: it.cy0, yaw: it.yaw0 }; it.sceneBuilt = copy(it.built); it.draftSaved = copy(it.built); it.cur = copy(it.built); it.base.yaw = 0; }
    FIX.forEach(function (f) {
      if ((f.kind !== 'gondola' && f.kind !== 'island') || !docFix[f.id]) return;
      var d = docFix[f.id], w = f.x1 - f.x0, l = f.y1 - f.y0, it = {
        id: f.id, kind: f.kind, label: f.label || f.id, w: w, l: l, h: f.h, doc: d,
        hx: w / 2 + (f.kind === 'island' ? EC : 0), hy: l / 2 + (f.kind === 'gondola' ? EC : 0),
        cx0: (f.x0 + f.x1) / 2, cy0: (f.y0 + f.y1) / 2, yaw0: normDeg((f.yaw || 0) / DEGR), base: {}
      };
      if (f.kind === 'gondola') { var by1 = d.pos.y1 !== undefined ? d.pos.y1 : shell.gondola_y1; it.base.cx = d.pos.x0 + w / 2; it.base.cy = by1 - l / 2; it.by1 = by1; }
      else { it.base.cx = d.pos.x0 + w / 2; it.base.cy = d.pos.y0 + l / 2; }
      add(it);
    });
    MISC.forEach(function (m) {
      var d = docMisc[m.id];
      if (!d || d.group !== 'misc' || MISC_NO[m.id] || byId[m.id]) return;
      var w = m.x1 - m.x0, l = m.y1 - m.y0;
      add({ id: m.id, kind: 'misc', label: m.label || m.id, w: w, l: l, h: m.h, doc: d, hx: w / 2, hy: l / 2, cx0: (m.x0 + m.x1) / 2, cy0: (m.y0 + m.y1) / 2, yaw0: 0,
        base: { cx: (d.box[0] + d.box[2]) / 2, cy: (d.box[1] + d.box[3]) / 2 } });
    });
    /* A locally deleted misc fixture is absent from MISC. Rebuild its edit handle from the source document so it can be selected and restored. */
    var sourceOps = (E.sourceEdits && E.sourceEdits.ops) || doc.edits.ops || [];
    sourceOps.forEach(function (op) {
      var p = op && op.path, d = p && p.length === 2 && p[0] === 'misc' && op.op === 'delete' ? docMisc[p[1]] : null;
      if (!d || d.group !== 'misc' || MISC_NO[d.id] || byId[d.id]) return;
      var box = d.box, w = box[2] - box[0], l = box[3] - box[1];
      add({ id: d.id, kind: 'misc', label: d.label || d.id, w: w, l: l, h: d.height_in * IN, doc: d, hx: w / 2, hy: l / 2,
        cx0: (box[0] + box[2]) / 2, cy0: (box[1] + box[3]) / 2, yaw0: 0, sceneBuiltDeleted: true,
        base: { cx: (box[0] + box[2]) / 2, cy: (box[1] + box[3]) / 2 } });
    });
    items.forEach(function (it) {
      if (Math.abs(it.base.cx - it.cx0) > 1e-3 && !hasSavedOps(it) || Math.abs(it.base.cy - it.cy0) > 1e-3 && !hasSavedOps(it)) mism.push(it.id);
    });
    E.items = items; E.byId = byId; E.mismatch = mism;
    buildOverrideItems();
  }
  /* M1b: signs + surfaces (built from what store3d registered), working copy of the overrides */
  function buildOverrideItems() {
    var S3 = window.STORE3D; E.sceneOv = clone((S3 && S3.overrides && S3.overrides()) || {}); E.ov0 = clone(E.sceneOv); E.draftBaseOv = clone(E.sceneOv); E.ov = clone(E.sceneOv); E.all = {};
    E.items.forEach(function (it) { E.all[it.id] = it; });
    E.signs = ((S3 && S3.signs && S3.signs()) || []).filter(function (e) { return e.def; }).map(function (e) {
      return { type: 'sign', id: e.id, kind: 'sign', sub: e.kind, parent: e.parent, def: e.def, dbl: e.dbl, label: e.def.lines.join(' / '), ghost: null, wp: null };
    });
    E.signs.forEach(function (s) { E.all[s.id] = s; });
    E.surfaces = ((S3 && S3.surfaces && S3.surfaces()) || []).map(function (u) { return { type: 'surface', id: u.id, kind: u.kind, label: u.label, rect: u }; });
    E.surfaces.forEach(function (u) { E.all[u.id] = u; });
    E.kids = {}; E.signs.forEach(function (s) { if (s.parent && E.byId[s.parent]) (E.kids[s.parent] = E.kids[s.parent] || []).push(s); });
  }
  function hasSavedOps(it) { return E.doc.edits.ops.some(function (o) { return (o.path[0] === 'fixtures' || o.path[0] === 'misc') && o.path[1] === it.id; }); }
  function isPending(it) { return !!it.deleted !== !!it.delSaved || !same(it.cur, it.draftSaved || it.built); }
  function scenePending(it) { return !!it.deleted !== !!it.sceneBuiltDeleted || !same(it.cur, it.sceneBuilt || it.built); }
  function ovIds() { var m = {}; Object.keys(E.ov).concat(Object.keys(E.ov0), Object.keys(E.draftBaseOv)).forEach(function (k) { m[k] = 1; }); return Object.keys(m); }
  function ovPendingIds() { return ovIds().filter(function (id) { return !jeq(E.ov[id], E.draftBaseOv[id]); }); }
  function pendingCount() { var n = 0; E.items.forEach(function (it) { if (isPending(it)) n++; }); return n + ovPendingIds().length + (E.draftId && E.draftTitle !== E.draftSavedTitle ? 1 : 0); }
  function localApplyPending() { return pendingCount() > 0 || !!(E.doc && E.sourceEdits && !jeq(E.doc.edits, E.sourceEdits)); }
  function localDraftDiffersFromSource() { return !!(E.doc && E.sourceEdits && !jeq(E.doc.edits, E.sourceEdits)); }

  /* ops for world.edits.json: preserves foreign ops, regenerates the ones this editor owns (position + yaw of editable items) */
  function managed(o) {
    var p = o.path, id = p[1], it = E.byId[id];
    if (p[0] === 'overrides') return true; // the editor regenerates every overrides op from its working copy
    if (!it || !it.doc) return false;
    if (o.op === 'delete' && p.length === 2) return (p[0] === 'misc' && it.kind === 'misc') || (p[0] === 'fixtures' && it.kind !== 'misc');
    if (p[0] === 'fixtures' && it.kind !== 'misc') return p[2] === 'yaw_deg' || (p[2] === 'pos' && (p[3] === 'x0' || p[3] === 'y0' || p[3] === 'y1'));
    return p[0] === 'misc' && it.kind === 'misc' && p[2] === 'box';
  }
  function buildOps() {
    var ops = E.doc.edits.ops.filter(function (o) { return !managed(o); });
    E.items.forEach(function (it) {
      var c = it.cur, d = it.doc;
      if (it.deleted) { ops.push({ op: 'delete', path: [it.kind === 'misc' ? 'misc' : 'fixtures', it.id] }); return; }
      if (it.kind === 'misc') {
        var box = [r4(c.cx - it.w / 2), r4(c.cy - it.l / 2), r4(c.cx + it.w / 2), r4(c.cy + it.l / 2)];
        if (box.some(function (v, i) { return v !== r4(d.box[i]); })) ops.push({ op: 'set', path: ['misc', it.id, 'box'], value: box });
        return;
      }
      var x0 = r4(c.cx - it.w / 2);
      if (x0 !== r4(d.pos.x0)) ops.push({ op: 'set', path: ['fixtures', it.id, 'pos', 'x0'], value: x0 });
      if (it.kind === 'gondola') { var y1 = r4(c.cy + it.l / 2); if (y1 !== r4(it.by1)) ops.push({ op: 'set', path: ['fixtures', it.id, 'pos', 'y1'], value: y1 }); }
      else { var y0 = r4(c.cy - it.l / 2); if (y0 !== r4(d.pos.y0)) ops.push({ op: 'set', path: ['fixtures', it.id, 'pos', 'y0'], value: y0 }); }
      var yw = r3(normDeg(c.yaw)); if (yw !== 0) ops.push({ op: 'set', path: ['fixtures', it.id, 'yaw_deg'], value: yw });
    });
    Object.keys(E.ov).sort().forEach(function (id) { var o = E.ov[id]; Object.keys(o).sort().forEach(function (k) { ops.push({ op: 'set', path: ['overrides', id, k], value: clone(o[k]) }); }); });
    return ops;
  }

  function applySavedEdits(edits) {
    E.doc.edits = clone(edits || { schema: EDITS_SCHEMA, baseRevision: E.doc.base.revision, ops: [] });
    E.items.forEach(function (it) { it.cur = copy(it.sceneBuilt || it.built); it.deleted = !!it.sceneBuiltDeleted; });
    E.ov = clone(E.sceneOv);
    (E.doc.edits.ops || []).forEach(function (op) {
      var p = op && op.path, value = op && op.value;
      if (!Array.isArray(p)) return;
      if (op.op === 'delete') { var dit = E.byId[p[1]]; if (dit) dit.deleted = true; return; }
      if (p[0] === 'fixtures') {
        var it = E.byId[p[1]];
        if (!it || it.kind === 'misc') return;
        if (p[2] === 'yaw_deg') it.cur.yaw = +value;
        else if (p[2] === 'pos' && p[3] === 'x0') it.cur.cx = +value + it.w / 2;
        else if (p[2] === 'pos' && p[3] === 'y1' && it.kind === 'gondola') it.cur.cy = +value - it.l / 2;
        else if (p[2] === 'pos' && p[3] === 'y0' && it.kind === 'island') it.cur.cy = +value + it.l / 2;
      } else if (p[0] === 'misc' && p[2] === 'box') {
        var misc = E.byId[p[1]];
        if (misc && misc.kind === 'misc' && Array.isArray(value) && value.length === 4) misc.cur = { cx: (+value[0] + +value[2]) / 2, cy: (+value[1] + +value[3]) / 2, yaw: 0 };
      } else if (p[0] === 'overrides' && p.length === 3) {
        var id = p[1], key = p[2];
        if (value == null) { if (E.ov[id]) { delete E.ov[id][key]; if (!Object.keys(E.ov[id]).length) delete E.ov[id]; } }
        else { E.ov[id] = E.ov[id] || {}; E.ov[id][key] = clone(value); }
      }
    });
    E.items.forEach(function (it) { it.cur.yaw = normDeg(it.cur.yaw); it.draftSaved = copy(it.cur); it.delSaved = !!it.deleted; syncGhost(it); syncDel(it); });
    E.draftBaseOv = clone(E.ov);
    ovIds().forEach(afterOv);
    E.signs.forEach(function (s) { syncSign(s); });
    E.need = true;
  }

  /* ---------------- commands ---------------- */
  function applyPose(it, p, fromGizmo) {
    it.cur = copy(p); it.cur.yaw = normDeg(it.cur.yaw);
    if (E.sel === it && !fromGizmo) syncProxy();
    syncGhost(it); syncKids(it); refreshUi(); E.need = true;
  }
  function exec(cmd) { cmd.redo(); E.undo.push(cmd); E.redo.length = 0; refreshUi(); }
  function poseCmd(it, from, to, label) {
    from = copy(from); to = copy(to);
    return { label: label, redo: function () { applyPose(it, to); }, undo: function () { applyPose(it, from); }, it: it };
  }
  /* delete / restore a fixture: preview = red block over it; the real removal happens when the layout is saved/published and rebuilt */
  var delGeo = null, delMat = null;
  function syncDel(it) {
    if (!it || it.type !== 'fixture' || !ghosts) return;
    if (it.deleted && !it.delMesh) {
      if (!delGeo) { delGeo = new THREE.BoxGeometry(1, 1, 1); delMat = new THREE.MeshBasicMaterial({ color: 0xff2d2d, transparent: true, opacity: 0.55, depthWrite: false }); }
      it.delMesh = new THREE.Mesh(delGeo, delMat); it.delMesh.renderOrder = 995; it.delMesh.frustumCulled = false;
    }
    if (it.delMesh) {
      if (it.deleted && it.delMesh.parent !== ghosts) ghosts.add(it.delMesh);
      it.delMesh.visible = !!it.deleted;
      var b = it.sceneBuilt || it.built, c = it.deleted ? b : it.cur;
      it.delMesh.position.set(c.cx, it.h / 2 + 0.02, -c.cy); it.delMesh.quaternion.setFromAxisAngle(UP, c.yaw * DEGR); it.delMesh.scale.set(it.hx * 2 + 0.1, it.h + 0.08, it.hy * 2 + 0.1);
    }
    (E.kids[it.id] || []).forEach(function (s) { var pl = plates[s.id]; if (pl && it.deleted) pl.mesh.visible = false; });
    E.need = true;
  }
  function setDeleted(it, v) {
    it.deleted = !!v; if (it.deleted) it.cur = copy(it.sceneBuilt || it.built);
    syncDel(it); syncGhost(it); if (!it.deleted) syncKids(it);
    if (E.sel === it) E.select(it.id); else refreshUi();
    E.need = true;
  }
  function delCmd(it, v) { return { label: (v ? 'Delete ' : 'Restore ') + it.id, redo: function () { setDeleted(it, v); }, undo: function () { setDeleted(it, !v); }, it: it }; }
  E.deleteFixture = function (id, restore) {
    var it = id ? E.byId[id] : null; if (!it) return false;
    var v = restore == null ? !it.deleted : !restore; if (!!it.deleted === v) return false;
    exec(delCmd(it, v));
    E.say(v ? 'Removed ' + it.label + ' (' + it.id + '). Undo (Ctrl/Cmd+Z) brings it back' + (live() ? '; press K to publish and return to walking.' : '; Save to keep it.') : 'Restored ' + it.label + '.', v ? 'ok' : 'dim');
    return true;
  };
  E.deleteSel = function () {
    var it = E.sel; if (!it) { E.say('Select a fixture first, then press Delete.', 'warn'); return false; }
    if (it.type === 'fixture') return E.deleteFixture(it.id);
    if (it.type === 'sign') { signPatch({ hide: (E.ov[it.id] && E.ov[it.id].hide) ? null : true }, 'Toggle sign'); return true; }
    E.say('Walls, floors and ceilings cannot be deleted.', 'warn'); return false;
  };
  E.deleted = function () { return E.items.filter(function (it) { return it.deleted; }).map(function (it) { return it.id; }); };
  E.undoCmd = function () { var c = E.undo.pop(); if (!c) return false; c.undo(); E.redo.push(c); refreshUi(); return true; };
  E.redoCmd = function () { var c = E.redo.pop(); if (!c) return false; c.redo(); E.undo.push(c); refreshUi(); return true; };
  E.setPose = function (id, p, label) {
    var it = E.byId[id]; if (!it) throw new Error('unknown fixture ' + id);
    var to = { cx: p.cx != null ? +p.cx : it.cur.cx, cy: p.cy != null ? +p.cy : it.cur.cy, yaw: p.yaw != null ? +p.yaw : it.cur.yaw };
    if (it.kind === 'misc') to.yaw = 0;
    if (![to.cx, to.cy, to.yaw].every(isFinite) || Math.abs(to.cx) > 900 || Math.abs(to.cy) > 900) throw new Error('invalid pose');
    to.yaw = normDeg(to.yaw);
    if (same(it.cur, to)) return false;
    exec(poseCmd(it, it.cur, to, label || 'Set ' + it.id)); return true;
  };

  /* ---------------- M1b: overrides (signs, materials) ---------------- */
  function setOvKey(id, key, val) {
    var o = E.ov[id];
    if (val == null) { if (o) { delete o[key]; if (!Object.keys(o).length) delete E.ov[id]; } return; }
    if (!o) o = E.ov[id] = {}; o[key] = clone(val);
  }
  function ovCmd(label, id, patch) {
    var keys = Object.keys(patch), prev = {}; keys.forEach(function (k) { prev[k] = clone(E.ov[id] && E.ov[id][k]); });
    var next = clone(patch);
    function put(v) { keys.forEach(function (k) { setOvKey(id, k, v[k]); }); afterOv(id); }
    return { label: label, redo: function () { put(next); }, undo: function () { put(prev); }, id: id };
  }
  E.setOv = function (id, patch, label) {
    if (!E.all[id]) throw new Error('unknown object ' + id);
    var cur = E.ov[id] || {}, changed = Object.keys(patch).some(function (k) { return !jeq(cur[k], patch[k]); });
    if (!changed) return false; exec(ovCmd(label || 'Edit ' + id, id, patch)); return true;
  };
  function afterOv(id) {
    var it = E.all[id]; if (!it) return;
    if (it.type === 'sign') syncSign(it);
    else if (it.type === 'surface' && window.STORE3D && STORE3D.setSurfaceMat && (it.id === 'ceiling' || it.id.indexOf('floor') === 0)) STORE3D.setSurfaceMat(id, E.ov[id] && E.ov[id].mat || null);
    if (isCoolerFixture(it) && window.STORE3D && STORE3D.previewCoolerMaterial) { var o = E.ov[id]; STORE3D.previewCoolerMaterial(id, o && o.mats && o.mats.body || null); }
    E.need = true; refreshUi();
  }
  function ovPending(id) { return !jeq(E.ov[id], E.draftBaseOv[id]); }
  function dropOv(id) { // restore one id to its built state (revert)
    if (E.draftBaseOv[id]) E.ov[id] = clone(E.draftBaseOv[id]); else delete E.ov[id]; afterOv(id);
  }

  /* sign geometry. def = default sign in its fixture's unrotated frame; ov adds dx/dy/dz/yaw_deg (also in that frame, so it follows the parent). */
  function signLocal(s, ov) {
    ov = ov || {}; var d = s.def;
    return { x: d.x + (ov.dx || 0), y: d.y + (ov.dy || 0), h: d.h + (ov.dz || 0), ry: d.ry / DEGR + (ov.yaw_deg || 0), w: ov.w || d.w, hh: ov.hh || d.hh };
  }
  function signWorld(s, ov, useBuilt) {
    var L = signLocal(s, ov), P = s.parent && E.byId[s.parent];
    if (!P) return { x: L.x, y: L.y, h: L.h, yaw: L.ry, w: L.w, hh: L.hh };
    var pose = useBuilt ? P.built : P.cur, a = pose.yaw * DEGR, c = Math.cos(a), sn = Math.sin(a), rx = L.x - P.built.cx, ry = L.y - P.built.cy;
    return { x: pose.cx + rx * c - ry * sn, y: pose.cy + rx * sn + ry * c, h: L.h, yaw: L.ry + pose.yaw, w: L.w, hh: L.hh };
  }
  function ovFromWorld(s, wp) { // inverse of signWorld for the position/yaw keys
    var P = s.parent && E.byId[s.parent], lx = wp.x, ly = wp.y, lyaw = wp.yaw, d = s.def;
    if (P) {
      var a = -P.cur.yaw * DEGR, c = Math.cos(a), sn = Math.sin(a), ddx = wp.x - P.cur.cx, ddy = wp.y - P.cur.cy;
      lx = P.built.cx + ddx * c - ddy * sn; ly = P.built.cy + ddx * sn + ddy * c; lyaw = wp.yaw - P.cur.yaw;
    }
    function z(v) { return Math.abs(v) < 5e-5 ? null : v; }
    return { dx: z(r4(clampv(lx - d.x, -200, 200))), dy: z(r4(clampv(ly - d.y, -200, 200))), dz: z(r4(clampv(wp.h - d.h, -30, 60))), yaw_deg: z(r3(clampv(normDeg(lyaw - d.ry / DEGR), -720, 720))) };
  }
  function signPending(s) { var a = E.ov[s.id] || {}, b = E.sceneOv[s.id] || {}; return SIGN_KEYS.some(function (k) { return !jeq(a[k], b[k]); }); }
  function parentPending(s) { var P = s.parent && E.byId[s.parent]; return !!P && scenePending(P); }
  function signText(s) { var o = E.ov[s.id]; return o && o.text ? o.text : s.def.lines; }
  function signCol(s, k) { var o = E.ov[s.id]; return (o && o[k]) || s.def[k]; }
  /* preview plate: the built sign is merged static geometry, so edits are previewed with a text plate until Save rebuilds the store */
  function plateOf(s) {
    var pl = plates[s.id];
    if (!pl) {
      var cv = document.createElement('canvas'), tex = new THREE.CanvasTexture(cv); tex.encoding = THREE.sRGBEncoding;
      var m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false }), mesh = new THREE.Mesh(plateGeo, m); mesh.renderOrder = 996; mesh.frustumCulled = false;
      pl = plates[s.id] = { mesh: mesh, cv: cv, tex: tex, sig: '' }; plateGroup.add(mesh);
    }
    return pl;
  }
  function drawPlate(pl, s, wp) {
    var lines = signText(s), bg = signCol(s, 'bg'), fg = signCol(s, 'fg'), sig = JSON.stringify([lines, bg, fg, r3(wp.w / wp.hh)]); if (pl.sig === sig) return; pl.sig = sig;
    var W = 512, H = Math.max(48, Math.min(512, Math.round(512 * wp.hh / wp.w))), cv = pl.cv; cv.width = W; cv.height = H;
    var g = cv.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; g.strokeRect(2, 2, W - 4, H - 4);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    var n = Math.max(1, lines.length), sz = Math.min(H / n * 0.7, 120);
    lines.forEach(function (t) { while (sz > 8 && (g.font = 'bold ' + sz + 'px Arial,Helvetica,sans-serif', g.measureText(t).width > W - 24)) sz -= 2; });
    g.font = 'bold ' + sz + 'px Arial,Helvetica,sans-serif';
    lines.forEach(function (t, i) { g.fillText(t, W / 2, H * (i + 0.5) / n); });
    pl.tex.needsUpdate = true;
  }
  function syncSign(s, wpOverride) {
    var ov = E.ov[s.id] || {}, wp = wpOverride || signWorld(s, ov, false); if (!wpOverride) s.wp = wp;
    var pend = signPending(s) || parentPending(s) || !!wpOverride, pl = plates[s.id];
    if (pend && !ov.hide) {
      pl = plateOf(s); pl.mesh.visible = true; drawPlate(pl, s, wp);
      pl.mesh.position.set(wp.x, wp.h, -wp.y); pl.mesh.rotation.set(0, wp.yaw * DEGR, 0); pl.mesh.scale.set(wp.w, wp.hh, 1);
    } else if (pl) pl.mesh.visible = false;
    syncGhost(s); if (E.sel === s && !wpOverride) syncProxy(); E.need = true;
  }
  function syncKids(P) { (E.kids[P.id] || []).forEach(function (s) { syncSign(s); }); }

  /* ---------------- selection + gizmo ---------------- */
  function syncProxy() {
    var it = E.sel; if (!it) return;
    if (it.type === 'sign') { var w = it.wp || signWorld(it, E.ov[it.id], false); proxy.position.set(w.x, w.h, -w.y); proxy.quaternion.setFromAxisAngle(UP, w.yaw * DEGR); proxy.updateMatrixWorld(true); return; }
    if (it.type !== 'fixture') return;
    proxy.position.set(it.cur.cx, 0, -it.cur.cy); proxy.quaternion.setFromAxisAngle(UP, it.cur.yaw * DEGR); proxy.updateMatrixWorld(true);
  }
  function syncGhost(it) {
    var g = it.ghost; if (!g) { g = it.ghost = new THREE.LineSegments(edgeGeo, it.type === 'sign' ? signGhostMat : ghosts.mat); g.renderOrder = 998; g.frustumCulled = false; ghosts.add(g); }
    if (it.type === 'sign') {
      var b = signWorld(it, E.ov0[it.id], true); g.visible = (signPending(it) || parentPending(it)) && E.sel !== it;
      g.position.set(b.x, b.h, -b.y); g.quaternion.setFromAxisAngle(UP, b.yaw * DEGR); g.scale.set(b.w, b.hh, 0.12); return;
    }
    g.visible = scenePending(it) && !it.deleted && E.sel !== it;
    g.position.set(it.cur.cx, it.h / 2, -it.cur.cy); g.quaternion.setFromAxisAngle(UP, it.cur.yaw * DEGR); g.scale.set(it.hx * 2, it.h, it.hy * 2);
  }
  E.select = function (id) {
    var it = id ? E.all[id] : null, old = E.sel; E.sel = it;
    if (old) { if (old.type === 'sign') syncSign(old); else if (old.type === 'fixture') syncGhost(old); }
    if (E.statusKind === 'warn') { E.status = ''; E.statusKind = ''; }
    if (!it) { tc.detach(); proxy.visible = false; refreshUi(); E.need = true; return null; }
    if (it.type === 'fixture') {
      syncGhost(it); proxy.visible = true;
      selFill.scale.set(it.hx * 2, it.h, it.hy * 2); selFill.position.y = it.h / 2; selEdge.scale.copy(selFill.scale); selEdge.position.y = it.h / 2;
      syncProxy(); if (it.deleted) tc.detach(); else tc.attach(proxy);
    } else if (it.type === 'sign') {
      syncSign(it); var w = it.wp; proxy.visible = true;
      selFill.scale.set(w.w, w.hh, 0.25); selFill.position.y = 0; selEdge.scale.copy(selFill.scale); selEdge.position.y = 0;
      syncProxy(); tc.attach(proxy);
    } else { // surface: highlight only
      var r = it.rect, th = it.kind === 'floor' ? 0.2 : it.kind === 'ceiling' ? 0.2 : r.h || WH, y = it.kind === 'ceiling' ? WH : it.kind === 'floor' ? 0.1 : th / 2;
      tc.detach(); proxy.visible = true; proxy.position.set((r.x0 + r.x1) / 2, 0, -(r.y0 + r.y1) / 2); proxy.quaternion.identity(); proxy.updateMatrixWorld(true);
      selFill.scale.set(Math.max(0.1, r.x1 - r.x0), th, Math.max(0.1, r.y1 - r.y0)); selFill.position.y = y; selEdge.scale.copy(selFill.scale); selEdge.position.y = y;
    }
    applyMode(); refreshUi(); E.need = true; return it;
  };
  function focusMaterialControls() {
    if (!F.secMat) return;
    F.secMat.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (F.matRole) F.matRole.focus({ preventScroll: true });
  }
  function finishTexturePick(it) {
    if (!it || it.type !== 'fixture' || (it.kind !== 'gondola' && it.kind !== 'island' && it.kind !== 'misc') || it.deleted) return false;
    E.texturePick = false; E.select(it.id); focusMaterialControls();
    E.say('Selected ' + it.label + '. ' + (it.kind === 'misc' ? 'Choose a texture for its body.' : 'Choose a part and texture.'), 'ok');
    return true;
  }
  function cancelTexturePick() {
    if (!E.texturePick) return;
    E.texturePick = false; refreshUi(); E.say('Texture picking canceled.', 'dim');
  }
  E.textureAction = function () {
    if (E.texturePick) { cancelTexturePick(); return; }
    var it = E.sel;
    if (it && it.type === 'fixture' && !it.deleted) {
      focusMaterialControls(); E.say(it.kind === 'misc' ? 'Choose a texture for this fixture body.' : 'Choose a fixture part and texture.', 'dim'); return;
    }
    E.texturePick = true; E.select(null);
    E.say('Click a fixture to open its texture controls. Press Esc or Cancel texture pick to cancel.', 'ok');
  };
  E.selectNearby = function () {
    var p = E.walkPoint, best = null, bestDistance = Infinity;
    if (!p || !isFinite(p[0]) || !isFinite(p[1])) { E.say('Enter Creative Mode from walking to select a nearby fixture.', 'warn'); return null; }
    E.items.forEach(function (it) {
      var dx = p[0] - it.cur.cx, dy = p[1] - it.cur.cy, a = (it.cur.yaw || 0) * DEGR;
      var lx = dx * Math.cos(a) + dy * Math.sin(a), ly = -dx * Math.sin(a) + dy * Math.cos(a);
      var ox = Math.max(0, Math.abs(lx) - it.hx), oy = Math.max(0, Math.abs(ly) - it.hy), distance = Math.hypot(ox, oy);
      if (distance < bestDistance) { bestDistance = distance; best = it; }
    });
    if (!best || bestDistance > 12) { E.say('No fixture is within 12 ft of where you entered Creative Mode.', 'warn'); return null; }
    E.select(best.id); E.say('Selected nearby fixture: ' + best.label + ' (' + best.id + ').', 'ok'); return best;
  };
  function applyMode() {
    var it = E.sel, rot = E.mode === 'rotate' && it && it.kind !== 'misc' && it.type !== 'surface', sign = it && it.type === 'sign';
    tc.setMode(rot ? 'rotate' : 'translate');
    tc.showX = !rot; tc.showY = rot || (!rot && !!sign); tc.showZ = !rot;
    E.need = true;
  }
  E.setMode = function (m) { E.mode = m === 'rotate' ? 'rotate' : 'translate'; applyMode(); refreshUi(); };
  E.setSnap = function (on) { E.snap = !!on; refreshUi(); };
  function q2deg(q) { return normDeg(2 * Math.atan2(q.y, q.w) / DEGR); }
  function onObjectChange() { // gizmo is dragging proxy: snap in absolute terms, restrict to plan x/y (+height for signs) + yaw, mirror into the item
    var it = E.sel; if (!it || it.type === 'surface') return;
    var yaw = q2deg(proxy.quaternion), cx = proxy.position.x, cy = -proxy.position.z, hz = proxy.position.y;
    if (E.snap) { cx = Math.round(cx / SNAP_POS) * SNAP_POS; cy = Math.round(cy / SNAP_POS) * SNAP_POS; hz = Math.round(hz / SNAP_POS) * SNAP_POS; yaw = Math.round(yaw / SNAP_ROT) * SNAP_ROT; }
    if (!isFinite(cx) || !isFinite(cy) || !isFinite(hz) || !isFinite(yaw)) { syncProxy(); return; }
    cx = clampv(cx, -900, 900); cy = clampv(cy, -900, 900); // never hand an out-of-range pose to the document
    if (it.type === 'sign') {
      hz = clampv(hz, 0.5, 40); var wp = { x: cx, y: cy, h: hz, yaw: normDeg(yaw), w: it.wp.w, hh: it.wp.hh };
      proxy.position.set(cx, hz, -cy); proxy.quaternion.setFromAxisAngle(UP, wp.yaw * DEGR); it.wp = wp; syncSign(it, wp); refreshFields(); return;
    }
    if (it.kind === 'misc') yaw = 0;
    proxy.position.set(cx, 0, -cy); proxy.quaternion.setFromAxisAngle(UP, yaw * DEGR);
    it.cur = { cx: cx, cy: cy, yaw: normDeg(yaw) }; syncKids(it); refreshFields(); E.need = true;
  }
  function onDragging(ev) {
    ctrl.enabled = !ev.value && E.cam === 'orbit';
    var it = E.sel; if (!it || it.type === 'surface') return;
    if (ev.value) { E.status = ''; E.statusKind = ''; dragStart = it.type === 'sign' ? { wp: clone(it.wp), ov: clone(E.ov[it.id]) } : copy(it.cur); refreshUi(); }
    else if (dragStart) {
      if (it.type === 'sign') {
        var wp = it.wp, patch = ovFromWorld(it, wp), cur = E.ov[it.id] || {}, d0 = dragStart; dragStart = null;
        var moved = ['dx', 'dy', 'dz', 'yaw_deg'].some(function (k) { return !jeq(cur[k], patch[k]); });
        if (moved) exec(ovCmd((E.mode === 'rotate' ? 'Rotate ' : 'Move ') + it.id, it.id, patch)); else { it.wp = d0.wp; syncSign(it); }
        return;
      }
      var to = copy(it.cur); it.cur = copy(dragStart); // record as one command; redo() re-applies the drop pose
      if (!same(dragStart, to)) exec(poseCmd(it, dragStart, to, (E.mode === 'rotate' ? 'Rotate ' : 'Move ') + it.id)); else { applyPose(it, dragStart); }
      dragStart = null;
    }
  }

  /* analytic ray vs oriented box picking (no allocations per item); fixtures, signs and (optionally) walls / floors compete by nearest hit */
  function rayObb(ox, oy, oz, dx, dy, dz, cx, cy, cz, yaw, hx, hy, hz) {
    var a = yaw * DEGR, c = Math.cos(a), s = Math.sin(a), px = ox - cx, pz = oz - cz;
    var lx = px * c - pz * s, lz = px * s + pz * c, ldx = dx * c - dz * s, ldz = dx * s + dz * c;
    var t0 = 0, t1 = 1e30, o3 = [lx, oy - cy, lz], d3 = [ldx, dy, ldz], h3 = [hx, hy, hz];
    for (var k = 0; k < 3; k++) {
      if (Math.abs(d3[k]) < 1e-9) { if (o3[k] < -h3[k] || o3[k] > h3[k]) return -1; }
      else { var ta = (-h3[k] - o3[k]) / d3[k], tb = (h3[k] - o3[k]) / d3[k]; if (ta > tb) { var tt = ta; ta = tb; tb = tt; } if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) return -1; }
    }
    return t0;
  }
  function pickAt(clientX, clientY) {
    var r = view.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, ecam);
    var best = null, bt = 1e30, o = ray.ray.origin, d = ray.ray.direction, t, i;
    for (i = 0; i < E.items.length; i++) { var it = E.items[i], p = it.cur; t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, p.cx, it.h / 2, -p.cy, p.yaw, it.hx, it.h / 2, it.hy); if (t >= 0 && t < bt) { bt = t; best = it; } }
    for (i = 0; i < E.signs.length; i++) {
      var sg = E.signs[i], ov = E.ov[sg.id]; if (ov && ov.hide && !signPending(sg)) continue;
      var w = sg.wp || (sg.wp = signWorld(sg, ov, false)); t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, w.x, w.h, -w.y, w.yaw, w.w / 2, w.hh / 2, 0.22); if (t >= 0 && t < bt) { bt = t; best = sg; }
    }
    if (E.pickSurfaces) for (i = 0; i < E.surfaces.length; i++) {
      var u = E.surfaces[i], q = u.rect; if (u.kind === 'ceiling') continue;
      var hh = u.kind === 'floor' ? 0.1 : q.h || WH, cy2 = u.kind === 'floor' ? -0.05 : hh / 2;
      t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, (q.x0 + q.x1) / 2, cy2, -(q.y0 + q.y1) / 2, 0, Math.max(0.05, (q.x1 - q.x0) / 2), hh / 2, Math.max(0.05, (q.y1 - q.y0) / 2));
      if (t >= 0 && t < bt) { bt = t; best = u; }
    }
    lastHit = best ? (lastHit || new THREE.Vector3()).set(o.x + d.x * bt, o.y + d.y * bt, o.z + d.z * bt) : null;
    return best;
  }
  function pickTextureFixtureAt(clientX, clientY) {
    var r = view.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, ecam);
    var best = null, bt = 1e30, o = ray.ray.origin, d = ray.ray.direction;
    for (var i = 0; i < E.items.length; i++) {
      var it = E.items[i]; if (it.deleted) continue;
      var p = it.cur, t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, p.cx, it.h / 2, -p.cy, p.yaw, it.hx, it.h / 2, it.hy);
      if (t >= 0 && t < bt) { bt = t; best = it; }
    }
    return best;
  }
  function selectAt(clientX, clientY) {
    if (E.texturePick) {
      var fixture = pickTextureFixtureAt(clientX, clientY);
      if (!finishTexturePick(fixture)) E.say('No fixture at that point. Click a fixture or press Esc to cancel.', 'warn');
      return;
    }
    var it = pickAt(clientX, clientY); E.select(it ? it.id : null);
  }
  function obbOverlap(a, b) { // plan-space SAT between two oriented boxes
    var A = a.cur, B = b.cur, ax = A.yaw * DEGR, bx = B.yaw * DEGR, dx = B.cx - A.cx, dy = B.cy - A.cy, axes = [ax, ax + Math.PI / 2, bx, bx + Math.PI / 2];
    for (var i = 0; i < 4; i++) {
      var ux = Math.cos(axes[i]), uy = Math.sin(axes[i]);
      var ra = Math.abs(Math.cos(ax) * ux + Math.sin(ax) * uy) * a.hx + Math.abs(-Math.sin(ax) * ux + Math.cos(ax) * uy) * a.hy;
      var rb = Math.abs(Math.cos(bx) * ux + Math.sin(bx) * uy) * b.hx + Math.abs(-Math.sin(bx) * ux + Math.cos(bx) * uy) * b.hy;
      if (Math.abs(dx * ux + dy * uy) > ra + rb - 1e-6) return false;
    }
    return true;
  }
  E.overlaps = function (id) { var it = E.byId[id], out = []; E.items.forEach(function (o) { if (o !== it && obbOverlap(it, o)) out.push(o.id); }); return out; };

  /* ---------------- UI ---------------- */
  var CSS = '#lcdEd{position:fixed;inset:0;z-index:90;pointer-events:none;font:12px/1.35 system-ui,Arial,sans-serif;color:#eee}' +
    '#lcdEd .v{position:absolute;inset:0;pointer-events:auto;touch-action:none;cursor:default}' +
    '#lcdEd .bar,#lcdEd .insp,#lcdEd .stat{position:absolute;pointer-events:auto;background:rgba(12,12,12,.92);border:1px solid rgba(253,222,7,.34);border-radius:8px;padding:6px 8px}' +
    '#lcdEd .bar{left:8px;top:8px;display:flex;gap:4px;flex-wrap:wrap;align-items:center;max-width:calc(100vw - 360px)}' +
    '#lcdEd .insp{right:8px;top:8px;width:312px;max-height:calc(100vh - 64px);overflow:auto}#lcdEd .stat{left:8px;bottom:8px;max-width:60vw}' +
    '#lcdEd .draftBox{background:rgba(253,222,7,.06);border:1px solid rgba(253,222,7,.24);border-radius:6px;padding:6px;margin-bottom:6px}#lcdEd .draftActions button{flex:1}#lcdEd .draftHelp{line-height:1.35;margin:3px 0 0}' +
    '#lcdEd button{font:inherit;color:#fff;background:#252525;border:1px solid #555;border-radius:5px;padding:3px 8px;cursor:pointer}' +
    '#lcdEd button.on{background:#FDDE07;color:#000;border-color:#FDDE07}#lcdEd button:disabled{opacity:.4;cursor:default}' +
    '#lcdEd input,#lcdEd select,#lcdEd textarea{font:inherit;color:#fff;background:#1c1c1c;border:1px solid #555;border-radius:4px;padding:2px 4px;width:100%;box-sizing:border-box}' +
    '#lcdEd input[type=color]{padding:0;height:22px;width:44px}#lcdEd input[type=file]{padding:1px}#lcdEd textarea{resize:vertical;min-height:48px}' +
    '#lcdEd label{display:grid;grid-template-columns:76px 1fr;gap:6px;align-items:center;margin:3px 0}#lcdEd h4{margin:0 0 4px;color:#FDDE07;font-size:13px}' +
    '#lcdEd .sec{border-top:1px solid #3a3a3a;margin-top:7px;padding-top:5px}#lcdEd .row{display:flex;gap:4px;align-items:center;margin:3px 0}' +
    '#lcdEd .dim{color:#bbb}#lcdEd .warn{color:#ff8a65}#lcdEd .ok{color:#8bc34a}' +
    '#lcdEd .xhair{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;pointer-events:none;display:none}' +
    '#lcdEd .xhair:before,#lcdEd .xhair:after{content:"";position:absolute;background:#FDDE07;box-shadow:0 0 2px #000}#lcdEd .xhair:before{left:8px;top:0;width:2px;height:18px}#lcdEd .xhair:after{top:8px;left:0;height:2px;width:18px}' +
    'body.lcdEd #hud,body.lcdEd #look,body.lcdEd #mini,body.lcdEd #opts,body.lcdEd #xh,body.lcdEd #bayAimInfo,body.lcdEd #hudRestore,body.lcdEd #touch,body.lcdEd #start,body.lcdEd #lcdDock,body.lcdEd #lcdCard,body.lcdEd #lcdPanel,body.lcdEd #coach{display:none!important}';
  var F = {};
  function show(n, on) { if (n) n.style.display = on ? '' : 'none'; }
  function buildUi() {
    var st = el('style', { text: CSS }); document.head.appendChild(st);
    view = el('div', { class: 'v', id: 'lcdEdView' });
    function btn(id, text, fn, title) { var b = el('button', { id: id, text: text, title: title || '' }); b.onclick = fn; F[id] = b; return b; }
    var bar = el('div', { class: 'bar' }, [
      el('b', { text: 'Creative Mode', style: 'color:#FDDE07;margin-right:4px' }),
      btn('edMove', 'Move (1)', function () { E.setMode('translate'); }, 'Move gizmo (W also works in the orbit view)'), btn('edRot', 'Rotate (2)', function () { E.setMode('rotate'); }, 'Rotate gizmo (E also works)'),
      btn('edTexture', 'Texture fixture', function () { E.textureAction(); }, 'Select a fixture and jump to its material controls.'),
      btn('edSnap', 'Snap (G)', function () { E.setSnap(!E.snap); }, 'Snap to 1 in / 15 deg'),
      btn('edTop', 'Top view', function () { E.topView(); }), btn('edNorth', 'North (N)', function () { E.northReset(); }, 'North-up (N); U = top-down; R = reset view'),
      btn('edInvTilt', 'Invert tilt', function () { camOpt.invTilt = !camOpt.invTilt; saveOpt(); refreshUi(); }, 'Flip the tilt direction of Shift/right/middle-drag and Ctrl/Cmd look-around (Google Earth: drag up = more top-down)'),
      btn('edInvRot', 'Invert rotate', function () { camOpt.invRot = !camOpt.invRot; saveOpt(); refreshUi(); }, 'Flip the rotate direction of Shift/right/middle-drag and Ctrl/Cmd look-around'),
      btn('edFly', 'Fly cam (F)', function () { E.setCam(E.cam === 'fly' ? 'orbit' : 'fly'); }, 'Creative-mode camera: WASD, Space up, Shift/C/Q down, Ctrl/Alt sprint, right-mouse look, L pointer lock, wheel or [ ] speed'),
      btn('edLock', 'Lock mouse (L)', function () { E.toggleLock(); }, 'Pointer-lock mouse look (Esc releases)'),
      btn('edSurf', 'Pick surfaces (P)', function () { E.pickSurfaces = !E.pickSurfaces; refreshUi(); }, 'Click walls and floors to select them'),
      btn('edCeil', 'Ceiling (H)', function () { E.setCeiling(!E.ceilOn); }, 'Show/hide the ceiling and roof in edit mode'),
      btn('edDelete', 'Delete (Del)', function () { E.deleteSel(); }, 'Remove the selected fixture (Delete / Backspace). Undo brings it back.'),
      btn('edUndo', 'Undo', function () { E.undoCmd(); }), btn('edRedo', 'Redo', function () { E.redoCmd(); }),
      btn('edRevert', 'Revert', function () { E.revert(); }, 'Revert to the selected saved draft version'),
      btn('edSave', 'Save draft', function () { E.save(); }, 'Save a new local draft version; this does not publish or change the simulator'), btn('edExit', 'Exit (K)', function () { E.exit(); })
    ]);
    var sel = el('select', { id: 'edPick' }); sel.onchange = function () {
      var id = sel.value || null;
      if (E.texturePick) {
        var target = id && E.all[id];
        if (finishTexturePick(target)) return;
        E.select(null); E.say('Choose a fixture from the Fixtures list to edit its texture.', 'warn'); return;
      }
      E.select(id);
    }; F.pick = sel;
    var draftSel = el('select', { id: 'edDraftVersion', 'aria-label': 'Select a Creative Mode draft version' });
    draftSel.onchange = function () { var value = draftSel.value || 'source'; if (value === 'source') E.loadDraft('source'); else { var split = value.lastIndexOf('@'); E.loadDraft(value.slice(0, split), +value.slice(split + 1)); } };
    var draftName = el('input', { id: 'edDraftName', type: 'text', maxlength: '80', placeholder: 'Name this draft', 'aria-label': 'Creative Mode draft name' });
    draftName.oninput = function () { E.draftTitle = draftName.value; };
    var secDraft = el('div', { class: 'sec draftBox' }, [
      el('h4', { text: 'Local design drafts' }),
      el('label', {}, [el('span', { text: 'Version' }), draftSel]),
      el('label', {}, [el('span', { text: 'Draft name' }), draftName]),
      el('div', { class: 'row draftActions' }, [btn('edNewDraft', 'Start from scene', function () { E.loadDraft('source'); }, 'Start a separate draft from the current published scene'), btn('edExport', 'Export handoff', function () { E.exportDraft(); }, 'Download the saved edits and any custom textures as a review package')]),
      el('div', { class: 'row draftActions' }, [btn('edApplyLocal', 'Apply edits to local store', function () { E.applyLocal(); }, 'Apply the selected draft or unsaved edits to this local checkout and reload the store. Official updates require a reviewed production release.')]),
      el('p', { class: 'dim draftHelp', text: 'Drafts stay on this computer. Apply a saved draft to update this local store. To update the official store, export the handoff for review, then apply it to the source and deploy a reviewed release.' })
    ]);
    function num(id, step) { var i = el('input', { id: id, type: 'number', step: step }); i.onchange = function () { commitField(); }; F[id] = i; return i; }
    function fld(id, type, fn, extra) { var i = el('input', Object.assign({ id: id, type: type }, extra || {})); i.onchange = fn; F[id] = i; return i; }
    var roleSel = el('select', { id: 'edMatRole' }); ROLES.forEach(function (r) { roleSel.appendChild(el('option', { value: r[0], text: r[1] })); }); roleSel.onchange = function () { refreshMat(); }; F.matRole = roleSel;
    var texSel = el('select', { id: 'edMatTex' }); texSel.onchange = function () { matTexChange(); }; F.matTex = texSel;
    var file = el('input', { id: 'edMatFile', type: 'file', accept: 'image/png,image/jpeg,image/webp' }); file.onchange = function () { matUpload(file.files && file.files[0]); }; F.matFile = file;
    var txt = el('textarea', { id: 'edSignText', rows: '3', spellcheck: 'false', title: 'One line per row (max 3 lines of 80 characters)' }); txt.onchange = function () { signTextChange(); }; F.signText = txt;
    var secFix = el('div', { class: 'sec', id: 'edSecFix' }, [
      el('label', {}, [el('span', { text: 'X (ft)' }), num('edX', '0.0833')]), el('label', {}, [el('span', { text: 'Y (ft)' }), num('edY', '0.0833')]),
      el('label', { id: 'edHRow' }, [el('span', { text: 'Height (ft)' }), num('edH', '0.0833')]),
      el('label', {}, [el('span', { text: 'Yaw (deg)' }), num('edYaw', '1')]),
      el('div', { class: 'row' }, [btn('edM15', '-15\u00b0', function () { nudgeYaw(-15); }), btn('edP15', '+15\u00b0', function () { nudgeYaw(15); }), btn('edZero', 'Yaw 0', function () { resetYaw(); })]),
      el('div', { class: 'row' }, [btn('edDelFix', 'Delete fixture', function () { E.deleteSel(); }, 'Remove this fixture from the store (Delete / Backspace). Undo brings it back.')])
    ]);
    var secSign = el('div', { class: 'sec', id: 'edSecSign' }, [
      el('div', { class: 'dim', id: 'edSignInfo' }),
      el('label', {}, [el('span', { text: 'Text' }), txt]),
      el('label', {}, [el('span', { text: 'Colours' }), el('div', { class: 'row' }, [el('span', { text: 'bg', class: 'dim' }), fld('edSignBg', 'color', function () { signPatch({ bg: F.edSignBg.value }, 'Sign colour'); }), el('span', { text: 'text', class: 'dim' }), fld('edSignFg', 'color', function () { signPatch({ fg: F.edSignFg.value }, 'Sign text colour'); })])]),
      el('label', {}, [el('span', { text: 'Width (ft)' }), fld('edSignW', 'number', function () { signNum('w', F.edSignW, 0.2, 12); }, { step: '0.1' })]),
      el('label', {}, [el('span', { text: 'Height (ft)' }), fld('edSignHH', 'number', function () { signNum('hh', F.edSignHH, 0.2, 12); }, { step: '0.05' })]),
      el('div', { class: 'row' }, [btn('edSignHide', 'Hide sign', function () { var s = E.sel; if (s && s.type === 'sign') signPatch({ hide: (E.ov[s.id] && E.ov[s.id].hide) ? null : true }, 'Toggle sign'); }), btn('edSignReset', 'Reset sign', function () { var s = E.sel; if (s && s.type === 'sign') { var p = {}; SIGN_KEYS.forEach(function (k) { p[k] = null; }); E.setOv(s.id, p, 'Reset ' + s.id); } })])
    ]);
    var secMat = el('div', { class: 'sec', id: 'edSecMat' }, [
      el('b', { text: 'Material', style: 'color:#FDDE07' }),
      el('label', { id: 'edRoleRow' }, [el('span', { text: 'Part' }), roleSel]),
      el('label', {}, [el('span', { text: 'Colour' }), el('div', { class: 'row' }, [fld('edMatColor', 'color', function () { matPatch({ color: F.edMatColor.value }, 'Material colour'); }), btn('edMatNoColor', 'clear', function () { matPatch({ color: null }, 'Clear colour'); })])]),
      el('label', {}, [el('span', { text: 'Texture' }), texSel]),
      el('label', {}, [el('span', { text: 'Upload' }), file]),
      el('label', {}, [el('span', { text: 'Tile (ft)' }), fld('edMatTile', 'number', function () { matNum('tile', F.edMatTile, 0.25, 100); }, { step: '0.25', title: 'Feet covered by one texture repeat' })]),
      el('label', {}, [el('span', { text: 'Roughness' }), fld('edMatRough', 'number', function () { matNum('rough', F.edMatRough, 0, 1); }, { step: '0.05', min: '0', max: '1' })]),
      el('label', {}, [el('span', { text: 'Metalness' }), fld('edMatMetal', 'number', function () { matNum('metal', F.edMatMetal, 0, 1); }, { step: '0.05', min: '0', max: '1' })]),
      el('div', { class: 'row' }, [btn('edMatClear', 'Remove material', function () { matSet(null, 'Remove material'); })]),
      el('div', { class: 'dim', id: 'edMatNote' })
    ]);
    var insp = el('div', { class: 'insp' }, [
      secDraft, el('h4', { id: 'edTitle', text: 'No selection' }), el('label', {}, [el('span', { text: 'Object' }), sel]),
      el('div', { id: 'edInfo', class: 'dim', style: 'margin:2px 0 4px' }),
      el('div', { class: 'row' }, [btn('edNear', 'Select nearby (walk)', function () { E.selectNearby(); }, 'Select the nearest fixture within 12 ft of where you entered Creative Mode.')]),
      secFix, secSign, secMat,
      el('div', { id: 'edHint', class: 'dim', style: 'margin-top:6px' })
    ]);
    var stat = el('div', { class: 'stat', id: 'edStat' });
    root = el('div', { id: 'lcdEd' }, [view, bar, insp, stat, el('div', { class: 'xhair', id: 'edXhair' })]); root.style.display = 'none';
    document.body.appendChild(root); F.stat = stat; F.title = insp.querySelector('#edTitle'); F.info = insp.querySelector('#edInfo'); F.hint = insp.querySelector('#edHint');
    if (live()) { secDraft.style.display = 'none'; F.edSave.textContent = 'Publish'; F.edSave.title = 'Publish the layout to the live store for everyone; the store reloads at your spot'; F.edRevert.title = 'Discard the unsaved changes'; }
    F.secFix = secFix; F.secSign = secSign; F.secMat = secMat; F.draftSelect = draftSel; F.draftName = draftName; F.secDraft = secDraft; F.xhair = root.querySelector('#edXhair'); F.matHeading = secMat.querySelector('b'); F.matNote = secMat.querySelector('#edMatNote'); F.signInfo = secSign.querySelector('#edSignInfo');
    fillPicker();
    refreshDraftPicker(E.draftId ? E.draftId + '@' + E.draftRevision : 'source');
  }
  function refreshDraftPicker(selected) {
    if (!F.draftSelect) return;
    var select = F.draftSelect, wanted = selected || select.value || 'source'; select.innerHTML = '';
    select.appendChild(el('option', { value: 'source', text: 'Current published scene' }));
    E.drafts.forEach(function (draft) {
      var group = el('optgroup', { label: draft.title || 'Untitled draft' });
      (draft.versions || []).forEach(function (version) {
        group.appendChild(el('option', { value: draft.id + '@' + version.revision, text: 'Version ' + version.revision + ' · ' + new Date(version.savedAt).toLocaleString() }));
      });
      select.appendChild(group);
    });
    select.value = wanted;
    if (select.value !== wanted) select.value = 'source';
    if (F.draftName && document.activeElement !== F.draftName) F.draftName.value = E.draftTitle || '';
  }
  function fillPicker() {
    var sel = F.pick; if (!sel) return; sel.innerHTML = '';
    sel.appendChild(el('option', { value: '', text: '(none)' }));
    function grp(name, list, lab) {
      var g = el('optgroup', { label: name }); list.forEach(function (it) { g.appendChild(el('option', { value: it.id, text: lab(it) })); }); sel.appendChild(g);
    }
    var natural = function (a, b) { return a.id.localeCompare(b.id, undefined, { numeric: true }); };
    grp('Fixtures', E.items.slice().sort(natural), function (it) { return it.id + ' \u2013 ' + it.kind; });
    grp('Surfaces', E.surfaces, function (u) { return u.label; });
    grp('Signs (' + E.signs.length + ')', E.signs.slice().sort(natural), function (s) { return s.id + ' \u2013 ' + s.label.slice(0, 28); });
  }
  function nudgeYaw(d) { var it = E.sel; if (!it) return; if (it.type === 'sign') setSignWorld(it, { yaw: it.wp.yaw + d }, 'Rotate ' + it.id); else if (it.type === 'fixture' && it.kind !== 'misc') E.setPose(it.id, { yaw: it.cur.yaw + d }, 'Rotate ' + it.id); }
  function resetYaw() { var it = E.sel; if (!it) return; if (it.type === 'sign') setSignWorld(it, { yaw: (it.parent && E.byId[it.parent] ? E.byId[it.parent].cur.yaw : 0) + it.def.ry / DEGR }, 'Reset yaw ' + it.id); else if (it.type === 'fixture') E.setPose(it.id, { yaw: 0 }, 'Reset yaw ' + it.id); }
  function setSignWorld(s, p, label) {
    var w = s.wp || signWorld(s, E.ov[s.id], false), n = { x: p.x != null ? p.x : w.x, y: p.y != null ? p.y : w.y, h: p.h != null ? p.h : w.h, yaw: p.yaw != null ? normDeg(p.yaw) : w.yaw };
    if (![n.x, n.y, n.h, n.yaw].every(isFinite)) return false;
    var patch = ovFromWorld(s, n); return E.setOv(s.id, patch, label || 'Edit ' + s.id);
  }
  E.setSignWorld = function (id, p, label) { var s = E.all[id]; if (!s || s.type !== 'sign') throw new Error('unknown sign ' + id); return setSignWorld(s, p, label); };
  function signPatch(p, label) { var s = E.sel; if (s && s.type === 'sign') E.setOv(s.id, p, label + ' ' + s.id); }
  function signNum(key, input, lo, hi) {
    var s = E.sel; if (!s || s.type !== 'sign') return; var v = parseFloat(input.value);
    if (!isFinite(v)) { refreshFields(); return; }
    v = clampv(v, lo, hi); E.setOv(s.id, (function () { var o = {}; o[key] = Math.abs(v - s.def[key]) < 1e-4 ? null : r3(v); return o; })(), 'Sign ' + key + ' ' + s.id); refreshFields();
  }
  function signTextChange() {
    var s = E.sel; if (!s || s.type !== 'sign') return;
    var lines = F.signText.value.split(/\r?\n/).map(function (t) { return t.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 80); }).filter(function (t) { return t.trim(); }).slice(0, 3);
    if (!lines.length) { refreshFields(); return; }
    E.setOv(s.id, { text: jeq(lines, s.def.lines) ? null : lines }, 'Edit text ' + s.id); refreshFields();
  }
  function commitField() {
    var it = E.sel; if (!it || tc.dragging || it.type === 'surface') return; // a field change that lands mid-drag is stale: ignore it
    var x = parseFloat(F.edX.value), y = parseFloat(F.edY.value), w = parseFloat(F.edYaw.value), h = parseFloat(F.edH.value);
    if (it.type === 'sign') {
      if (![x, y, h, w].every(isFinite)) { refreshFields(); return; }
      if (Math.abs(x) > 900 || Math.abs(y) > 900 || h < 0.5 || h > 40) { E.say('Out of range: X/Y must be within \u00b1900 ft and height 0.5\u201340 ft.', 'warn'); refreshFields(); return; }
      setSignWorld(it, { x: x, y: y, h: h, yaw: w }, 'Edit ' + it.id); refreshFields(); return;
    }
    if (![x, y].every(isFinite) || (it.kind !== 'misc' && !isFinite(w))) { refreshFields(); return; } // blank / non-numeric: put the old value back, no warning
    if (Math.abs(x) > 900 || Math.abs(y) > 900) { E.say('Out of range: X and Y must be within \u00b1900 ft.', 'warn'); refreshFields(); return; }
    try { E.setPose(it.id, { cx: x, cy: y, yaw: it.kind === 'misc' ? 0 : w }, 'Edit ' + it.id); } catch (e) { E.say('Could not apply: ' + e.message, 'warn'); }
    refreshFields();
  }
  function refreshFields() {
    var it = E.sel, ae = document.activeElement;
    if (!it || it.type === 'surface') { F.edX.value = F.edY.value = F.edYaw.value = F.edH.value = ''; return; }
    function put(i, v) { if (ae !== i) i.value = v; }
    if (it.type === 'sign') {
      var w = it.wp || signWorld(it, E.ov[it.id], false); put(F.edX, r4(w.x)); put(F.edY, r4(w.y)); put(F.edH, r4(w.h)); put(F.edYaw, r3(normDeg(w.yaw)));
      put(F.signText, signText(it).join('\n')); put(F.edSignBg, signCol(it, 'bg')); put(F.edSignFg, signCol(it, 'fg'));
      var L = signLocal(it, E.ov[it.id]); put(F.edSignW, r3(L.w)); put(F.edSignHH, r3(L.hh)); return;
    }
    put(F.edX, r4(it.cur.cx)); put(F.edY, r4(it.cur.cy)); put(F.edYaw, r3(it.cur.yaw));
  }
  function refreshUi() {
    if (!F.stat) return;
    var it = E.sel, n = pendingCount(), fx = it && it.type === 'fixture', sg = it && it.type === 'sign', su = it && it.type === 'surface', cooler = isCoolerFixture(it);
    F.edMove.className = E.mode === 'translate' ? 'on' : ''; F.edRot.className = E.mode === 'rotate' ? 'on' : ''; F.edTexture.className = E.texturePick ? 'on' : ''; F.edTexture.textContent = E.texturePick ? 'Cancel texture pick' : 'Texture fixture'; F.edSnap.className = E.snap ? 'on' : '';
    if (view) view.style.cursor = E.texturePick ? 'crosshair' : 'default';
    F.edFly.className = E.cam === 'fly' ? 'on' : ''; F.edLock.className = E.locked ? 'on' : ''; F.edSurf.className = E.pickSurfaces ? 'on' : ''; F.edCeil.className = E.ceilOn ? 'on' : ''; F.edInvTilt.className = camOpt.invTilt ? 'on' : ''; F.edInvRot.className = camOpt.invRot ? 'on' : '';
    F.edUndo.disabled = !E.undo.length; F.edRedo.disabled = !E.redo.length; F.edRevert.disabled = !n; F.edSave.disabled = !n && !E.forceSave;
    F.edExport.disabled = !E.draftId || !E.draftRevision || !!n;
    if (F.edApplyLocal) { F.edApplyLocal.disabled = live() || !E.doc || !E.doc.editsRevision || !localApplyPending() || !!E.applyingLocal; F.edApplyLocal.textContent = E.applyingLocal ? 'Applying…' : localDraftDiffersFromSource() && !n ? 'Apply saved draft to local store' : 'Apply edits to local store'; }
    var gone = !!(fx && it.deleted); F.edDelete.disabled = !it || su; F.edDelete.textContent = gone ? 'Restore (Del)' : sg ? 'Hide/show sign (Del)' : 'Delete (Del)';
    F.edDelFix.textContent = gone ? 'Restore fixture' : 'Delete fixture'; F.edDelFix.disabled = !fx;
    F.edRot.disabled = !!(it && (it.kind === 'misc' || su));
    var yawOk = !!it && !su && !(fx && it.kind === 'misc'); F.edYaw.disabled = F.edM15.disabled = F.edP15.disabled = F.edZero.disabled = !yawOk;
    F.edX.disabled = F.edY.disabled = !it || su; F.edH.disabled = !sg; show(F.secFix, !!it && !su); show($e('edHRow'), !!sg); show(F.secSign, !!sg);
    var matOk = !!it && (su || fx); show(F.secMat, matOk); show($e('edRoleRow'), !!fx && it.kind !== 'misc'); if (F.matHeading) F.matHeading.textContent = cooler ? 'Cooler casing' : 'Material';
    F.pick.value = it ? it.id : '';
    var pend = it && (fx ? isPending(it) || ovPending(it.id) : ovPending(it.id));
    F.title.textContent = it ? it.id + ' \u00b7 ' + (sg ? 'sign' : su ? it.kind + ' surface' : it.kind) + (gone ? ' \u00b7 REMOVED' : '') + (pend ? ' \u25cf unsaved' : '') : 'No selection';
    if (gone) { F.edX.disabled = F.edY.disabled = F.edYaw.disabled = F.edM15.disabled = F.edP15.disabled = F.edZero.disabled = true; }
    F.info.innerHTML = '';
    if (fx) {
      var d = it.doc, extra = it.kind === 'gondola' ? 'doc pos.x0=' + r4(it.cur.cx - it.w / 2) + ' pos.y1=' + r4(it.cur.cy + it.l / 2) : it.kind === 'island' ? 'doc pos.x0=' + r4(it.cur.cx - it.w / 2) + ' pos.y0=' + r4(it.cur.cy - it.l / 2) : 'box [' + [r4(it.cur.cx - it.w / 2), r4(it.cur.cy - it.l / 2), r4(it.cur.cx + it.w / 2), r4(it.cur.cy + it.l / 2)].join(', ') + ']';
      var ov = E.overlaps(it.id);
      F.info.appendChild(document.createTextNode(it.label + ' \u00b7 ' + r3(it.w) + ' x ' + r3(it.l) + ' ft \u00b7 ' + extra));
      if (ov.length) { F.info.appendChild(document.createElement('br')); F.info.appendChild(el('span', { class: 'warn', text: 'Overlaps: ' + ov.join(', ') })); }
      if (gone) F.hint.textContent = 'This fixture will be removed (with its shelves, stock and signs) when the layout is ' + (live() ? 'published (press K)' : 'saved') + '. Press Delete again or Undo to restore it.'; else
      F.hint.textContent = it.kind === 'misc' ? 'Misc items move only (no rotation yet). Drag the arrows; fields are the box centre in plan feet.' : 'Position = fixture centre (plan feet, y up). Yaw rotates about the centre, counter-clockwise from above. Its header signs follow it.';
    } else if (sg) {
      var o = E.ov[it.id] || {}, P = it.parent && E.byId[it.parent];
      F.signInfo.textContent = (P ? 'Attached to ' + P.id + ' (follows it)' : 'Wall sign (not attached to a fixture)') + ' \u00b7 offset dx ' + r3(o.dx || 0) + ' dy ' + r3(o.dy || 0) + ' dz ' + r3(o.dz || 0) + ' ft' + (o.yaw_deg ? ' \u00b7 yaw ' + r3(o.yaw_deg) + '\u00b0' : '') + (o.hide ? ' \u00b7 HIDDEN' : '');
      F.edSignHide.textContent = o.hide ? 'Show sign' : 'Hide sign';
      F.hint.textContent = 'Drag the arrows (X / Y plan, green = height) or use the fields. A text plate previews the edit; Save rebuilds the store with the real sign.';
    } else if (su) {
      F.info.appendChild(document.createTextNode(it.label + (it.kind === 'wall' ? ' \u00b7 ' + r3(it.rect.x1 - it.rect.x0) + ' x ' + r3(it.rect.y1 - it.rect.y0) + ' ft footprint, ' + r3(it.rect.h) + ' ft high' : '')));
      F.hint.textContent = it.kind === 'wall' ? 'Walls are baked into merged meshes: the material applies when you Save (the store rebuilds).' : 'Floor and ceiling materials preview live.';
    } else if (E.texturePick) F.hint.textContent = 'Texture picking is active. Click a fixture to select it and open its material controls, or press Esc to cancel.';
    else F.hint.textContent = 'Click a fixture, sign, wall or floor to select it. Drag: pan \u00b7 wheel / pinch: zoom to cursor \u00b7 Shift- / right- / middle-drag: tilt + rotate \u00b7 Ctrl/Cmd-drag: look around \u00b7 arrows pan, Shift+arrows rotate/tilt, + / - zoom \u00b7 double-click: fly there \u00b7 N north \u00b7 U top-down \u00b7 R reset \u00b7 F: fly camera.';
    if (matOk) refreshMat();
    refreshFields();
    E.say(E.status, E.statusKind, true);
  }
  E.say = function (msg, kind, quiet) {
    if (!quiet) { E.status = msg; E.statusKind = kind; }
    if (!F.stat) return;
    var n = pendingCount(); F.stat.innerHTML = '';
    F.stat.appendChild(el('span', { class: E.statusKind || 'dim', text: E.status || 'Ready' }));
    F.stat.appendChild(el('span', { class: 'dim', text: '  \u00b7  ' + (n ? n + ' unsaved change(s)' : live() ? 'matches the live store' : 'draft is saved') + '  \u00b7  ' + (live() ? 'live layout' + (window.LCD_WORLD_LIVE && window.LCD_WORLD_LIVE.rev ? ' r' + window.LCD_WORLD_LIVE.rev : '') : E.draftId ? 'draft r' + E.draftRevision + ' · head r' + E.draftHeadRevision : 'published scene') + '  \u00b7  base r' + (E.doc ? E.doc.base.revision : '?') + ' · ' + (E.doc ? E.doc.edits.ops.length : 0) + ' op(s)' + (E.cam === 'fly' ? '  \u00b7  fly ' + Math.round(fly.speed) + ' ft/s' : '') }));
  };

  /* ---------------- materials ---------------- */
  function isCoolerFixture(it) { return !!(it && it.type === 'fixture' && it.kind === 'misc' && /^(coke|redbull|hyd|nestle|sh)$/.test(it.id)); }
  function restoreCoolerPreviews() {
    if (!window.STORE3D || !STORE3D.previewCoolerMaterial) return;
    ['coke', 'redbull', 'hyd', 'nestle', 'sh'].forEach(function (id) { var o = E.sceneOv[id]; STORE3D.previewCoolerMaterial(id, o && o.mats && o.mats.body || null); });
  }
  function matTarget() { var it = E.sel; if (!it) return null; if (it.type === 'surface') return { id: it.id, role: null, it: it }; if (it.type === 'fixture' && it.kind !== 'misc') return { id: it.id, role: F.matRole.value, it: it }; if (it && it.type === 'fixture' && it.kind === 'misc') return { id: it.id, role: 'body', it: it, cooler: isCoolerFixture(it) }; return null; }
  function getMat(t) { var o = E.ov[t.id]; if (!o) return null; return t.role ? (o.mats && o.mats[t.role]) || null : o.mat || null; }
  function matSetTarget(t, spec, label) { // spec null removes the material
    if (!t) return false;
    if (spec && !Object.keys(spec).length) spec = null;
    var o = E.ov[t.id] || {}, patch = {};
    if (t.role) { var m = clone(o.mats) || {}; if (spec) m[t.role] = spec; else delete m[t.role]; patch.mats = Object.keys(m).length ? m : null; } else patch.mat = spec;
    return E.setOv(t.id, patch, label + ' ' + t.id + (t.role ? ' ' + t.role : ''));
  }
  function matSet(spec, label) { return matSetTarget(matTarget(), spec, label); }
  function matPatch(p, label) { var t = matTarget(); if (!t) return; var cur = clone(getMat(t)) || {}; Object.keys(p).forEach(function (k) { if (p[k] == null) delete cur[k]; else cur[k] = p[k]; }); matSet(cur, label); }
  function matNum(key, input, lo, hi) { var v = parseFloat(input.value), t = matTarget(); if (!t) return; if (input.value.trim() === '' ) { matPatch((function () { var o = {}; o[key] = null; return o; })(), 'Clear ' + key); return; } if (!isFinite(v)) { refreshMat(); return; } var o2 = {}; o2[key] = r3(clampv(v, lo, hi)); matPatch(o2, 'Set ' + key); }
  function texByMap(url) { for (var i = 0; i < E.textures.length; i++) if (E.textures[i].map === url) return E.textures[i]; return null; }
  function matTexChange() {
    var v = F.matTex.value, t = E.textures.filter(function (x) { return x.map === v; })[0];
    if (!v) { matPatch({ map: null, normal: null, rmap: null }, 'Clear texture'); return; }
    if (t) matPatch({ map: t.map, normal: t.normal || null, rmap: t.rmap || null, tile: (getMat(matTarget()) || {}).tile || null }, 'Texture');
  }
  function fillTextures() {
    var sel = F.matTex; if (!sel) return; var selected = sel.value; sel.innerHTML = ''; sel.appendChild(el('option', { value: '', text: '(none)' }));
    var gb = el('optgroup', { label: 'Project textures' }), gu = el('optgroup', { label: 'Uploaded' });
    E.textures.forEach(function (t) { (t.builtin ? gb : gu).appendChild(el('option', { value: t.map, text: t.name })); });
    sel.appendChild(gb); if (gu.children.length) sel.appendChild(gu); if (selected && texByMap(selected)) sel.value = selected;
  }
  function refreshMat() {
    var t = matTarget(); if (!t) return; var m = getMat(t) || {}, ae = document.activeElement;
    function put(i, v) { if (ae !== i) i.value = v; }
    put(F.edMatColor, m.color || '#ffffff'); put(F.edMatTile, m.tile != null ? m.tile : ''); put(F.edMatRough, m.rough != null ? m.rough : ''); put(F.edMatMetal, m.metal != null ? m.metal : '');
    if (ae !== F.matTex) { if (m.map && !texByMap(m.map)) { E.textures.push({ name: m.map.split('/').pop(), map: m.map, builtin: false }); fillTextures(); } F.matTex.value = m.map || ''; }
    F.edMatClear.disabled = !getMat(t); F.edMatNoColor.disabled = !m.color;
    var liveSurface = t.it.type === 'surface' && (t.it.kind === 'floor' || t.it.kind === 'ceiling');
    F.matNote.textContent = (t.cooler ? 'Preview updates on the painted casing of ' + t.id + '; glass, products, shelves, and header signs stay unchanged. ' : t.role && t.it.kind === 'misc' ? 'Applies to the body of ' + t.it.label + '. ' : t.role ? 'Applies to the "' + t.role + '" parts of ' + t.id + '. ' : '') + (liveSurface ? 'Previews live.' : t.cooler && window.LCD_LOCAL ? 'Apply edits to the local store to keep it.' : t.cooler ? 'Save to keep it.' : window.LCD_LOCAL ? 'Apply edits to the local store to see it.' : 'Save to rebuild the store.') +
      (window.LCD_WORLD_BASE ? ' Uploaded textures are shared with the store.' : '') + (t.it.kind === 'ceiling' && !E.ceilOn ? ' (Ceiling is hidden: press H to see it.)' : '');
  }
  function loadTextures() {
    if (live()) return Promise.all([
      fetch('./assets/world-textures.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : { textures: [] }; }).catch(function () { return { textures: [] }; }),
      fetch('/api/world/textures', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : { textures: [] }; }).catch(function () { return { textures: [] }; })
    ]).then(function (sets) {
      var seen = Object.create(null); E.textures = [];
      (sets[0].textures || []).concat(sets[1].textures || []).forEach(function (t) { if (t && t.map && !seen[t.map]) { seen[t.map] = true; E.textures.push(t); } });
      fillTextures();
    });
    return fetch('/__world/textures', { headers: tokenHeaders(), cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : { textures: [] }; }).then(function (j) { E.textures = j.textures || []; fillTextures(); }).catch(function () { E.textures = []; fillTextures(); });
  }
  function matUpload(file) {
    if (!file) return Promise.resolve(null);
    var target = matTarget();
    if (!target) { E.say('Select a fixture or surface before uploading a texture.', 'warn'); if (F.matFile) F.matFile.value = ''; return Promise.resolve(null); }
    var isLive = live(), maxBytes = isLive ? 4 : 8;
    if (file.size > maxBytes * 1024 * 1024) { E.say('Image too large (max ' + maxBytes + ' MB).', 'warn'); if (F.matFile) F.matFile.value = ''; return Promise.resolve(null); }
    E.say('Uploading ' + file.name + '\u2026', 'dim');
    var headers = tokenHeaders({ 'Content-Type': file.type || 'application/octet-stream' });
    var url = '/__world/texture?name=' + encodeURIComponent(file.name);
    if (isLive) {
      url = '/api/world/textures?name=' + encodeURIComponent(file.name);
      var shared = window.LCD_SHARED_UI && window.LCD_SHARED_UI.state;
      headers['X-LCD-CSRF'] = shared && shared.csrf || 'anon';
    }
    return fetch(url, { method: 'POST', credentials: 'same-origin', headers: headers, body: file })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.url) throw new Error(r.status === 415 ? 'not a PNG / JPEG / WebP image' : 'HTTP ' + r.status); return j; }); })
      .then(function (j) { var spec = clone(getMat(target)) || {}; spec.map = j.url; delete spec.normal; delete spec.rmap; if (!matSetTarget(target, spec, 'Texture')) throw new Error('the selected material did not change'); E.say('Uploaded ' + j.name + (target.cooler ? ' and previewed it on ' + target.id + '. Apply edits to the local store to keep it.' : isLive ? ' to the shared texture library and applied it.' : ' to world/store-23073/textures/ and applied it.'), 'ok'); F.matFile.value = ''; loadTextures().catch(function () {}); return j; })
      .catch(function (e) { if (F.matFile) F.matFile.value = ''; E.say('Upload failed: ' + e.message, 'warn'); return null; });
  }
  E.uploadTexture = matUpload;
  E.setMat = function (id, role, spec, label) { var it = E.all[id]; if (!it) throw new Error('unknown object ' + id); var o = E.ov[id] || {}, patch = {}; if (role) { var m = clone(o.mats) || {}; if (spec) m[role] = spec; else delete m[role]; patch.mats = Object.keys(m).length ? m : null; } else patch.mat = spec || null; return E.setOv(id, patch, label || 'Material ' + id); };
  E.setCeiling = function (on) {
    E.ceilOn = !!on; [ui._roof, ui._ceil, ui._ceilingGrid, ui._restroomCeilings].forEach(function (o) { if (o) o.visible = E.ceilOn; }); E.need = true; refreshUi();
  };

  /* ---------------- camera ---------------- */
  /* ---- Google-Earth style camera (M1c): the default edit-mode view ("orbit" mode name kept for saved cameras / tests) ----
     ONE state machine. Event handlers only record intent (latest pointer position, wheel/pinch deltas, held keys); earthStep(dt) applies everything exactly
     once per frame, so noisy / bursty input (Mac trackpads, coalesced pointer events) can never move the camera more than one bounded step per frame.
       idle -> pan (left-drag: grab-the-world) | orbit (Shift / right / middle drag: tilt + rotate about the point under the cursor) | look (Ctrl/Cmd drag:
       first-person look-around) ; plus zoom (wheel / pinch, anchored at the scene point under the cursor), keyboard, a fly-to tween and inertia.
     Orientation is always rebuilt from (heading, pitch) so it can never roll; state = camera position + orientation; ctrl.target = floor point on the view axis. */
  var GND = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), vH = new THREE.Vector3(), vG = new THREE.Vector3(), vR = new THREE.Vector3(), eul = new THREE.Euler(0, 0, 0, 'YXZ');
  var OPT_KEY = 'lcd_editor_camopts2', camOpt = { invTilt: false, invRot: false }; // v2: the default tilt direction flipped, so old saved toggle states are deliberately ignored
  try { localStorage.removeItem('lcd_editor_camopts'); var _o = JSON.parse(localStorage.getItem(OPT_KEY) || '{}'); camOpt.invTilt = !!_o.invTilt; camOpt.invRot = !!_o.invRot; } catch (_) {}
  function saveOpt() { try { localStorage.setItem(OPT_KEY, JSON.stringify(camOpt)); } catch (_) {} }
  var gest = null, zoomPend = 0, zoom = null, kin = { vx: 0, vz: 0, vh: 0, vp: 0, pivot: null }, rotPend = { h: 0, p: 0 }, ekeys = {}, etween = null, lastHit = null, eStats = { n: 0, sum: 0, max: 0 };
  var PITCH_MIN = 8 * DEGR, PITCH_MAX = 89.5 * DEGR, MIN_Y = 1, MIN_D = 2, MAX_D = 450, DRAG_PX = 4, lastGood = null, ecamNear = 0.5;
  function fin(v) { return v === v && isFinite(v); }
  function makeEarth() {
    var c = { target: new THREE.Vector3(), enabled: true };
    c.update = function () { clampCam(); ecam.lookAt(c.target); ecam.updateMatrixWorld(true); };
    return c;
  }
  function bounds() { var b = ui._roofBounds || { x0: 0, x1: 44, y0: 0, y1: 60 }; return { x0: Math.min(b.x0, 0) - 60, x1: b.x1 + 60, y0: b.y0 - 60, y1: b.y1 + 60 }; }
  function clampCam() { // never under the floor, never far outside the store
    var b = bounds(), p = ecam.position;
    p.x = clampv(p.x, b.x0, b.x1); p.z = clampv(p.z, -b.y1, -b.y0); p.y = clampv(p.y, MIN_Y, 320);
  }
  function rayAt(cx, cy) { var r = view.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, ecam); return ray.ray; }
  function groundAt(cx, cy, out) { var rr = rayAt(cx, cy), h = rr.intersectPlane(GND, out || vH); return h && h.distanceTo(rr.origin) < MAX_D ? h : null; }
  function scenePoint(cx, cy, out) { // nearest of: fixture boxes, the floor; null for sky / far horizon (no pick-state side effects)
    var rr = rayAt(cx, cy), o = rr.origin, d = rr.direction, best = 1e30, t, i;
    if (d.y < -0.01) { t = -o.y / d.y; if (t > 0) best = t; }
    for (i = 0; i < E.items.length; i++) { var it = E.items[i]; if (it.kind === 'misc') continue; var p = it.cur; t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, p.cx, it.h / 2, -p.cy, p.yaw, it.hx, it.h / 2, it.hy); if (t > 0 && t < best) best = t; }
    if (best >= MAX_D) return null;
    return out.set(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best);
  }
  function insideFixture(p) { for (var i = 0; i < E.items.length; i++) { var it = E.items[i]; if (it.kind === 'misc') continue; var c = it.cur; if (rayObb(p.x, p.y, p.z, 0, 1, 0, c.cx, it.h / 2, -c.cy, c.yaw, it.hx, it.h / 2, it.hy) === 0) return true; } return false; }
  function retarget() { // floor point on the view axis
    ecam.updateMatrixWorld(true); var d = ecam.getWorldDirection(vA);
    if (d.y < -0.02) ctrl.target.copy(ecam.position).addScaledVector(d, Math.min(500, -ecam.position.y / d.y)); else { ctrl.target.copy(ecam.position).addScaledVector(d, 30); ctrl.target.y = 0; }
  }
  function viewAngles() { var f = ecam.getWorldDirection(vA); return { h: Math.atan2(-f.x, -f.z), p: Math.asin(clampv(-f.y, -1, 1)) }; }
  function setOrient(h, p) { eul.set(-p, h, 0, 'YXZ'); ecam.quaternion.setFromEuler(eul); }
  function poseFor(T, h, p, d) {
    var pos = new THREE.Vector3(T.x + Math.sin(h) * Math.cos(p) * d, T.y + Math.sin(p) * d, T.z + Math.cos(h) * Math.cos(p) * d);
    return { pos: pos, quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(-p, h, 0, 'YXZ')) };
  }
  function stopMotion() { etween = null; zoomPend = 0; kin.vx = kin.vz = kin.vh = kin.vp = 0; kin.pivot = null; rotPend.h = rotPend.p = 0; }
  function tweenTo(pose, dur) { var q = pose.quat; stopMotion(); etween = { p0: ecam.position.clone(), q0: ecam.quaternion.clone(), p1: pose.pos, q1: q, t: 0, d: dur || 0.55 }; E.need = true; }
  /* orbit about world point P: heading dh rotates the camera rigidly about the vertical through P, dp changes the look-down angle about the horizontal
     right axis through P. P keeps its screen position. Pitch is clamped (never reaching the poles), and the camera is kept above the floor by
     shortening the tilt step instead of refusing it. */
  function orbitAbout(P, dh, dp, pmin) {
    var a = viewAngles(), p0 = a.p, lo = Math.min(pmin == null ? PITCH_MIN : pmin, p0), p1 = clampv(p0 + dp, lo, Math.max(PITCH_MAX, p0)), th = p1 - p0, h1 = a.h + dh;
    var cs = Math.cos(dh), sn = Math.sin(dh), vx = ecam.position.x - P.x, vz = ecam.position.z - P.z, vy = ecam.position.y - P.y, nx = vx * cs + vz * sn, nz = -vx * sn + vz * cs;
    var rx = Math.cos(h1), rz = -Math.sin(h1), sc = 1, out = null, k;
    for (k = 0; k < 6; k++) { // rotate (nx,vy,nz) about the right axis (rx,0,rz) by -th*sc
      var ang = -th * sc, c = Math.cos(ang), s = Math.sin(ang), dot = nx * rx + nz * rz; // Rodrigues with axis.y = 0, axis . v = dot
      var cxv = { x: -rz * vy, y: rz * nx - rx * nz, z: rx * vy }; // axis x v
      var ox = nx * c + cxv.x * s + rx * dot * (1 - c), oy = vy * c + cxv.y * s, oz = nz * c + cxv.z * s + rz * dot * (1 - c);
      if (P.y + oy >= MIN_Y || Math.abs(th) < 1e-9) { out = [ox, oy, oz]; break; }
      sc *= 0.5;
    }
    if (!out) { out = [nx, vy, nz]; sc = 0; }
    ecam.position.set(P.x + out[0], P.y + out[1], P.z + out[2]); setOrient(h1, p0 + th * sc); ecam.updateMatrixWorld(true);
  }
  function lookAround(dh, dp, pmin) { var a = viewAngles(); setOrient(a.h + dh, clampv(a.p + dp, pmin, PITCH_MAX)); ecam.updateMatrixWorld(true); }
  /* Google Earth conventions (support.google.com/earth/answer/148115). Rotate: the world follows the mouse horizontally (drag right = world turns
     counter-clockwise, drag left = clockwise; Shift+Left = rotate clockwise). Tilt (Jonathan's choice, flippable): drag UP = toward the horizon, drag DOWN = toward top-down. */
  function orbitDelta(dx, dy) { return { h: -dx * 0.006 * (camOpt.invRot ? -1 : 1), p: dy * 0.006 * (camOpt.invTilt ? -1 : 1) }; }
  function lookDelta(dx, dy) { return { h: dx * 0.004 * (camOpt.invRot ? -1 : 1), p: dy * 0.004 * (camOpt.invTilt ? -1 : 1) }; }
  function anchorFor(x, y) { // zoom anchor: a scene point under the cursor, fixed for the whole wheel burst
    var P = scenePoint(x, y, new THREE.Vector3());
    if (!P) { var rr = rayAt(x, y); P = rr.origin.clone().addScaledVector(rr.direction, clampv(ecam.position.distanceTo(ctrl.target), 10, 200)); if (P.y < 0) P.y = 0; }
    return P;
  }
  /* ---- intent recorders (event handlers) ---- */
  function earthDown(e) {
    stopMotion(); gest = null; zoom = null;
    var look = (e.button === 0 || e.button === 2) && (e.ctrlKey || e.metaKey); // macOS reports Ctrl+click as a right-click: still look-around
    var orbit = !look && (e.button === 2 || e.button === 1 || (e.button === 0 && e.shiftKey));
    if (!look && !orbit && (e.button !== 0 || tc.axis)) return; // hovering a gizmo handle: the gizmo owns this press
    var g = { mode: look ? 'look' : orbit ? 'orbit' : 'pan', id: e.pointerId, sx: e.clientX, sy: e.clientY, cx: e.clientX, cy: e.clientY, ax: e.clientX, ay: e.clientY, active: false, hist: [], grab: null, plane: 0, pivot: null };
    if (g.mode !== 'look') { // pivot / grab point: fixture or floor under the cursor; sky -> view-axis point (orbit) or no pan
      var P = scenePoint(e.clientX, e.clientY, new THREE.Vector3());
      if (g.mode === 'pan') { if (!P) return; if (P.y > ecam.position.y - 1.5) { P = groundAt(e.clientX, e.clientY, new THREE.Vector3()); if (!P) return; } g.grab = P; g.plane = P.y; }
      else g.pivot = P || ctrl.target.clone();
    }
    gest = g; try { view.setPointerCapture(e.pointerId); } catch (_) {}
  }
  function earthMove(e) {
    if (!gest) return;
    if (e.buttons === 0 && e.pointerType === 'mouse') { earthCancel(); return; } // a missed pointerup must never leave a gesture stuck
    gest.cx = e.clientX; gest.cy = e.clientY;
    if (!gest.active) {
      if (tc.dragging) { gest = null; return; }
      if (Math.hypot(gest.cx - gest.sx, gest.cy - gest.sy) < DRAG_PX) return;
      gest.active = true; gest.ax = gest.sx; gest.ay = gest.sy; view.style.cursor = gest.mode === 'pan' ? 'grabbing' : gest.mode === 'look' ? 'crosshair' : 'move';
    }
    E.need = true;
  }
  function earthUp() { // returns true if a drag gesture was in progress (so the click must not select)
    var g = gest; gest = null; view.style.cursor = '';
    if (!g) return false;
    try { view.releasePointerCapture(g.id); } catch (_) {}
    if (!g.active) return false;
    var now = performance.now(), h = g.hist, i = 0; while (i < h.length && now - h[i].t > 90) i++;
    var a = h[i], b = h[h.length - 1]; kin.vx = kin.vz = kin.vh = kin.vp = 0; kin.pivot = null;
    if (a && b && b !== a && now - b.t < 60) { // fling only when the pointer was still moving fast at release
      var dt = Math.max(0.03, (b.t - a.t) / 1000);
      if (g.mode === 'pan') { var vx = (b.x - a.x) / dt, vz = (b.z - a.z) / dt, sp = Math.hypot(vx, vz); if (sp > Math.max(2, 0.12 * ecam.position.distanceTo(ctrl.target))) { kin.vx = vx; kin.vz = vz; } }
      else if (g.mode === 'orbit') { var vh = (b.h - a.h) / dt, vp = (b.p - a.p) / dt; if (Math.abs(vh) > 0.5 || Math.abs(vp) > 0.5) { kin.vh = clampv(vh, -4, 4); kin.vp = clampv(vp, -4, 4); kin.pivot = g.pivot; } }
    }
    E.need = true; return true;
  }
  function earthCancel() { gest = null; zoom = null; stopMotion(); ekeys = {}; view.style.cursor = ''; E.need = true; }
  function earthWheel(e) {
    if (E.cam !== 'orbit' || !ctrl.enabled) return;
    e.preventDefault(); etween = null; kin.vx = kin.vz = 0;
    var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1); // lines / pages -> pixels
    if (!fin(dy)) return;
    dy = clampv(dy, e.ctrlKey ? -60 : -250, e.ctrlKey ? 60 : 250); // a single noisy / momentum spike can never slam the camera
    queueZoom(-dy * (e.ctrlKey ? 0.012 : 0.0016), e.clientX, e.clientY); // pinch arrives as ctrl+wheel with small deltas; horizontal scroll (deltaX) is ignored
  }
  function queueZoom(amount, x, y) {
    var now = performance.now();
    if (!zoom || now - zoom.t > 220 || Math.hypot(x - zoom.sx, y - zoom.sy) > 10) zoom = { sx: x, sy: y, P: anchorFor(x, y), t: now };
    zoom.t = now; zoomPend = clampv(zoomPend + amount, -1.4, 1.4); E.need = true;
  }
  function earthDbl(e) {
    if (E.cam !== 'orbit' || !ctrl.enabled || tc.dragging) return;
    var it = pickAt(e.clientX, e.clientY), H = it && lastHit ? lastHit.clone() : groundAt(e.clientX, e.clientY, new THREE.Vector3());
    if (!H) return; E.flyToPoint(H.x, H.y, H.z);
  }
  /* ---- the single per-frame update ---- */
  function applyPan(g) {
    var rr = rayAt(g.cx, g.cy), o = rr.origin, d = rr.direction;
    if (d.y > -0.04) return; // ray (almost) parallel to the grab plane / pointing at the sky: hold still instead of jumping
    var t = (g.plane - o.y) / d.y; if (!(t > 0) || t > 600) return;
    var dx = g.grab.x - (o.x + d.x * t), dz = g.grab.z - (o.z + d.z * t), len = Math.hypot(dx, dz), mx = Math.max(1.5, 0.4 * ecam.position.distanceTo(g.grab));
    if (len > mx) { dx *= mx / len; dz *= mx / len; } // bounded per frame; the remaining error is recomputed (and recovered) next frame
    ecam.position.x += dx; ecam.position.z += dz;
  }
  function earthStep(dt) {
    if (E.cam !== 'orbit' || !dt) return;
    var t0 = performance.now(), p0x = ecam.position.x, p0y = ecam.position.y, p0z = ecam.position.z, moved = false, q0 = null;
    if (etween) {
      etween.t += dt / etween.d; var k = Math.min(1, etween.t), s = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      ecam.position.lerpVectors(etween.p0, etween.p1, s); ecam.quaternion.copy(etween.q0).slerp(etween.q1, s); moved = true;
      if (k >= 1) { etween = null; }
    }
    if (gest && gest.active) {
      var g = gest, now = performance.now(), dx = g.cx - g.ax, dy = g.cy - g.ay; g.cumH = g.cumH || 0; g.cumP = g.cumP || 0;
      if (g.mode === 'pan') { applyPan(g); moved = true; } // every frame: also recovers any error left by the per-frame step limit
      else if (dx || dy) {
        var dl = g.mode === 'look' ? lookDelta(dx, dy) : orbitDelta(dx, dy); dl.h = clampv(dl.h, -0.5, 0.5); dl.p = clampv(dl.p, -0.4, 0.4); // bounded angular step per frame
        if (g.mode === 'look') lookAround(dl.h, dl.p, -30 * DEGR); else { orbitAbout(g.pivot, dl.h, dl.p); g.cumH += dl.h; g.cumP += dl.p; }
        moved = true;
      }
      g.hist.push({ t: now, x: ecam.position.x, z: ecam.position.z, h: g.cumH, p: g.cumP }); if (g.hist.length > 12) g.hist.shift();
      g.ax = g.cx; g.ay = g.cy;
    } else if (gest) { /* pressed but below the drag threshold: nothing moves, nothing coasts */ }
    // keyboard (held arrows pan, Shift+arrows rotate/tilt)
    var kx = (ekeys.ArrowRight ? 1 : 0) - (ekeys.ArrowLeft ? 1 : 0), ky = (ekeys.ArrowDown ? 1 : 0) - (ekeys.ArrowUp ? 1 : 0);
    if ((kx || ky) && !gest) {
      etween = null;
      if (ekeys.shift) { var od = orbitDelta(kx * 8, ky * 8); rotPend.h += od.h * dt * 7.5; rotPend.p += od.p * dt * 7.5; }
      else {
        var f = ecam.getWorldDirection(vB); f.y = 0; if (f.lengthSq() < 1e-8) { var h0 = viewAngles().h; f.set(-Math.sin(h0), 0, -Math.cos(h0)); } f.normalize();
        var D = Math.max(6, ecam.position.distanceTo(ctrl.target)) * (ekeys.alt ? 0.3 : 1) * 1.1, tx = (-ky * f.x - kx * f.z) * D, tz = (-ky * f.z + kx * f.x) * D, ka = 1 - Math.exp(-dt * 8);
        kin.pivot = null; kin.vh = kin.vp = 0; kin.vx += (tx - kin.vx) * ka; kin.vz += (tz - kin.vz) * ka;
      }
    }
    if (Math.abs(rotPend.h) + Math.abs(rotPend.p) > 1e-5) { // smoothly released keyboard rotate / tilt
      var ra = 1 - Math.exp(-dt * 18), sh = rotPend.h * ra, sp2 = rotPend.p * ra; rotPend.h -= sh; rotPend.p -= sp2; orbitAbout(ctrl.target.clone(), sh, sp2); moved = true;
    } else rotPend.h = rotPend.p = 0;
    if (Math.abs(zoomPend) > 1e-4 && zoom) { // zoom toward the (locked) anchor
      var a = clampv(zoomPend * (1 - Math.exp(-dt * 12)), -0.25, 0.25); zoomPend -= a; if (Math.abs(zoomPend) < 1e-4) zoomPend = 0;
      var P = zoom.P, p = ecam.position, dist = p.distanceTo(P), s2 = Math.exp(-a), blocked = false;
      if (s2 < 1) { if (dist <= MIN_D) { s2 = 1; blocked = true; } else if (dist * s2 < MIN_D) s2 = MIN_D / dist; var den = p.y - P.y; if (den > 1e-6 && P.y + den * s2 < MIN_Y) s2 = Math.max(s2, (MIN_Y - P.y) / den); if (den <= 1e-6 && p.y <= MIN_Y) { s2 = 1; blocked = true; } }
      else if (dist >= MAX_D) { s2 = 1; blocked = true; } else if (dist * s2 > MAX_D) s2 = MAX_D / dist;
      if (blocked) zoomPend = 0;
      if (s2 !== 1) { p.x = P.x + (p.x - P.x) * s2; p.y = P.y + (p.y - P.y) * s2; p.z = P.z + (p.z - P.z) * s2; moved = true; }
    }
    if (!gest) { // inertia: frame-rate independent exponential decay; stops below a floor; never fights new input (any input zeroes it)
      var sp = Math.hypot(kin.vx, kin.vz);
      if (sp > 0.3) { var f1 = Math.exp(-dt * 5), step = (1 - f1) / 5; ecam.position.x += kin.vx * step; ecam.position.z += kin.vz * step; kin.vx *= f1; kin.vz *= f1; moved = true; } else kin.vx = kin.vz = 0;
      if (kin.pivot && (Math.abs(kin.vh) > 0.05 || Math.abs(kin.vp) > 0.05)) { var f2 = Math.exp(-dt * 4.5), st = (1 - f2) / 4.5; orbitAbout(kin.pivot, kin.vh * st, kin.vp * st); kin.vh *= f2; kin.vp *= f2; moved = true; } else { kin.vh = kin.vp = 0; if (!kin.vx && !kin.vz) kin.pivot = null; }
    }
    if (moved) {
      if (!fin(ecam.position.x + ecam.position.y + ecam.position.z + ecam.quaternion.x + ecam.quaternion.y + ecam.quaternion.z + ecam.quaternion.w)) { // NaN guard: restore the last good pose
        if (lastGood) { ecam.position.copy(lastGood.p); ecam.quaternion.copy(lastGood.q); } stopMotion(); gest = null;
      } else {
        ecam.quaternion.normalize(); clampCam();
        if (ecam.position.y < 14 && (p0x !== ecam.position.x || p0y !== ecam.position.y || p0z !== ecam.position.z) && !insideFixture({ x: p0x, y: p0y, z: p0z }) && insideFixture(ecam.position)) { ecam.position.set(p0x, p0y, p0z); zoomPend = 0; kin.vx = kin.vz = 0; } // never fly through a shelf
        ecam.updateMatrixWorld(true); retarget(); E.need = true;
        lastGood = lastGood || { p: new THREE.Vector3(), q: new THREE.Quaternion() }; lastGood.p.copy(ecam.position); lastGood.q.copy(ecam.quaternion);
      }
    }
    var nn = ecam.position.y < 4 ? 0.2 : 0.5; if (nn !== ecamNear) { ecamNear = nn; ecam.near = nn; ecam.updateProjectionMatrix(); }
    var ms = performance.now() - t0; eStats.n++; eStats.sum += ms; if (ms > eStats.max) eStats.max = ms;
  }
  E.flyToPoint = function (x, y, z, dist) { // fly so that (x,y,z) becomes the view centre; keeps heading and tilt, comes closer
    if (E.cam === 'fly') E.setCam('orbit');
    var a = viewAngles(), d = dist || Math.max(10, ecam.position.distanceTo(ctrl.target) * 0.5), T = new THREE.Vector3(x, clampv(y, 0, 12), z); E.earth.goal = [x, y, z];
    var b = bounds(); T.x = clampv(T.x, b.x0, b.x1); T.z = clampv(T.z, -b.y1, -b.y0);
    tweenTo(poseFor(T, a.h, a.p, d));
  };
  E.northReset = function () { // Google Earth 'n': north-up (keeps tilt and position)
    if (E.cam === 'fly') E.setCam('orbit');
    var a = viewAngles(); tweenTo(poseFor(ctrl.target.clone(), 0, a.p, Math.max(4, ecam.position.distanceTo(ctrl.target))));
  };
  E.topDown = function () { // Google Earth 'u': top-down tilt (keeps heading and position)
    if (E.cam === 'fly') E.setCam('orbit');
    var a = viewAngles(); tweenTo(poseFor(ctrl.target.clone(), a.h, PITCH_MAX, Math.max(4, ecam.position.distanceTo(ctrl.target))));
  };
  E.earthKey = function (e) { // keydown: arrows pan, Shift+arrows rotate/tilt, +/- zoom, Space stops; returns true if handled
    if (E.cam !== 'orbit') return false;
    var k = e.key, arrow = /^Arrow(Left|Right|Up|Down)$/.test(k);
    if (k === ' ' || e.code === 'Space') { stopMotion(); return true; }
    if (k === '+' || k === '=' || k === '-' || k === '_') { var r = view.getBoundingClientRect(); etween = null; queueZoom(k === '-' || k === '_' ? -0.3 : 0.3, r.left + r.width / 2, r.top + r.height / 2); return true; }
    if (!arrow) return false;
    etween = null; ekeys.shift = e.shiftKey; ekeys.alt = e.altKey;
    if (!e.repeat && !ekeys[k]) { // a single tap nudges a little; holding keeps moving (applied per frame)
      if (e.shiftKey) { var od = orbitDelta((k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0) * 8, (k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0) * 8); rotPend.h += od.h; rotPend.p += od.p; }
      else { var ff = ecam.getWorldDirection(vB); ff.y = 0; if (ff.lengthSq() < 1e-8) { var hh = viewAngles().h; ff.set(-Math.sin(hh), 0, -Math.cos(hh)); } ff.normalize(); var DD = Math.max(6, ecam.position.distanceTo(ctrl.target)) * (e.altKey ? 0.3 : 1) * 0.8, ux = k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0, uy = k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0; kin.pivot = null; kin.vx += -uy * ff.x * DD - ux * ff.z * DD; kin.vz += -uy * ff.z * DD + ux * ff.x * DD; }
    }
    ekeys[k] = true; E.need = true; return true;
  };
  E.earthKeyUp = function (e) { if (/^Arrow/.test(e.key)) { ekeys[e.key] = false; ekeys.shift = e.shiftKey; } else if (e.key === 'Shift') ekeys.shift = false; if (e.key === 'Meta') { ekeys = {}; } };
  E.earth = {
    groundAt: function (cx, cy) { var h = groundAt(cx, cy, new THREE.Vector3()); return h && h.toArray(); },
    pickPoint: function (cx, cy) { var h = scenePoint(cx, cy, new THREE.Vector3()); return h && h.toArray(); },
    bounds: function () { return bounds(); }, goal: null, opts: camOpt, setOpts: function (o) { camOpt.invTilt = !!o.invTilt; camOpt.invRot = !!o.invRot; saveOpt(); refreshUi(); },
    stats: function (reset) { var s = { n: eStats.n, avgMs: eStats.n ? eStats.sum / eStats.n : 0, maxMs: eStats.max }; if (reset) eStats = { n: 0, sum: 0, max: 0 }; return s; },
    screenOf: function (x, y, z) { var v = new THREE.Vector3(x, y, z).project(ecam), r = view.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; },
    state: function () { var a = viewAngles(); return { target: ctrl.target.toArray(), dist: ecam.position.distanceTo(ctrl.target), headingDeg: a.h / DEGR, pitchDeg: a.p / DEGR, pos: ecam.position.toArray(), rollDeg: Math.asin(clampv(vR.set(1, 0, 0).applyQuaternion(ecam.quaternion).y, -1, 1)) / DEGR, inside: insideFixture(ecam.position), gesture: gest ? gest.mode + (gest.active ? '*' : '') : null, near: ecam.near, held: Object.keys(ekeys).filter(function (k) { return ekeys[k]; }),
      moving: !!(etween || (gest && gest.active) || Math.abs(zoomPend) > 1e-3 || Math.abs(kin.vx) + Math.abs(kin.vz) > 0.05 || (kin.pivot && Math.abs(kin.vh) + Math.abs(kin.vp) > 0.05) || Math.abs(rotPend.h) + Math.abs(rotPend.p) > 1e-4) }; },
    step: function (dt) { earthStep(dt); }, fling: function (vx, vz) { stopMotion(); kin.vx = vx; kin.vz = vz; },
    set: function (T, h, p, d) { stopMotion(); gest = null; var pose = poseFor(new THREE.Vector3(T[0], T[1], T[2]), h * DEGR, p * DEGR, d); ecam.position.copy(pose.pos); ecam.quaternion.copy(pose.quat); ecam.updateMatrixWorld(true); retarget(); E.need = true; }
  };

  /* ---- creative-mode fly camera (M1b) ---- */
  var CAM_KEY = 'lcd_editor_cam', FLY_CODES = { KeyW: 1, KeyA: 1, KeyS: 1, KeyD: 1, Space: 1, ShiftLeft: 1, ShiftRight: 1, KeyC: 1, KeyQ: 1 };
  function flyFromCam() { var d = ecam.getWorldDirection(vA); fly.yaw = Math.atan2(-d.x, -d.z); fly.pitch = Math.asin(clampv(d.y, -1, 1)); }
  function applyFlyRot() { fly.pitch = clampv(fly.pitch, -1.553, 1.553); ecam.rotation.order = 'YXZ'; ecam.rotation.set(fly.pitch, fly.yaw, 0); ecam.updateMatrixWorld(true); }
  E.setCam = function (mode) {
    mode = mode === 'fly' ? 'fly' : 'orbit'; if (mode === E.cam) return;
    if (mode === 'fly') { flyFromCam(); E.cam = 'fly'; ctrl.enabled = false; ecam.near = 0.25; ecam.updateProjectionMatrix(); applyFlyRot(); }
    else { // keep what you are looking at: orbit around the point 30 ft ahead (or where the view ray meets the floor)
      var d = ecam.getWorldDirection(vA), dist = d.y < -0.05 ? clampv(-ecam.position.y / d.y, 6, 120) : 30;
      ctrl.target.copy(ecam.position).addScaledVector(d, dist); if (ctrl.target.y < 0) ctrl.target.y = 0; E.cam = 'orbit'; ctrl.enabled = !tc.dragging; ecam.near = 0.5; ecam.updateProjectionMatrix();
      keys = {}; if (E.locked) E.toggleLock(); ctrl.update();
    }
    saveCam(true); E.need = true; refreshUi();
  };
  E.toggleLock = function () {
    if (!view) return;
    if (document.pointerLockElement === view) { document.exitPointerLock(); return; }
    if (E.cam !== 'fly') E.setCam('fly');
    try { var r = view.requestPointerLock(); if (r && r.catch) r.catch(function () { E.say('Pointer lock was refused by the browser; hold the right mouse button to look instead.', 'warn'); }); } catch (_) {}
  };
  function onLockChange() { E.locked = document.pointerLockElement === view; if (F.xhair) F.xhair.style.display = E.locked ? 'block' : 'none'; if (!E.locked) { flyLook = null; } refreshUi(); }
  function onLook(dx, dy) { fly.yaw -= dx * 0.0025; fly.pitch -= dy * 0.0025; applyFlyRot(); E.need = true; }
  function flyStep(dt) {
    if (E.cam !== 'fly' || !dt) return;
    var f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0), r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0), u = (keys.Space ? 1 : 0) - ((keys.ShiftLeft || keys.ShiftRight || keys.KeyC || keys.KeyQ) ? 1 : 0);
    if (!f && !r && !u) return;
    var sp = fly.speed * ((keys.ControlLeft || keys.ControlRight || keys.AltLeft || keys.AltRight) ? 3 : 1) * dt, sy = Math.sin(fly.yaw), cy = Math.cos(fly.yaw);
    ecam.position.x += (-sy * f + cy * r) * sp; ecam.position.z += (-cy * f - sy * r) * sp; ecam.position.y = clampv(ecam.position.y + u * sp, 0.3, 400);
    ecam.updateMatrixWorld(true); E.need = true;
  }
  function camState() { return { mode: E.cam, p: ecam.position.toArray(), t: ctrl.target.toArray(), yaw: fly.yaw, pitch: fly.pitch, speed: fly.speed }; }
  function saveCam(force) {
    if (!ecam) return; var c = camState(), sig = JSON.stringify(c.p.map(r3).concat(c.t.map(r3), [r3(c.yaw), r3(c.pitch), c.speed, c.mode]));
    if (!force && sig === camSig) return; camSig = sig; try { localStorage.setItem(CAM_KEY, JSON.stringify(c)); } catch (_) {}
  }
  function restoreCam(c) {
    if (!c || !Array.isArray(c.p) || !Array.isArray(c.t) || !c.p.concat(c.t).every(isFinite) || c.p.length !== 3 || c.t.length !== 3) return false;
    if (isFinite(c.speed)) fly.speed = clampv(c.speed, 1, 200);
    ecam.position.fromArray(c.p); ctrl.target.fromArray(c.t);
    if (c.mode === 'fly' && isFinite(c.yaw) && isFinite(c.pitch)) { fly.yaw = c.yaw; fly.pitch = c.pitch; E.cam = 'fly'; ctrl.enabled = false; ecam.near = 0.25; ecam.updateProjectionMatrix(); applyFlyRot(); }
    else { E.cam = 'orbit'; ctrl.enabled = true; ecam.near = 0.5; ecam.updateProjectionMatrix(); ctrl.update(); }
    return true;
  }
  E.camInfo = function () { return { mode: E.cam, locked: !!E.locked, pos: ecam.position.toArray(), dir: ecam.getWorldDirection(new THREE.Vector3()).toArray(), target: ctrl.target.toArray(), yaw: fly.yaw, pitch: fly.pitch, speed: fly.speed, keys: Object.keys(keys).filter(function (k) { return keys[k]; }) }; };
  E.flyTo = function (x, y, z, yaw, pitch) { if (E.cam !== 'fly') E.setCam('fly'); ecam.position.set(x, y, z); fly.yaw = yaw || 0; fly.pitch = pitch || 0; applyFlyRot(); E.need = true; saveCam(true); };
  E.setSpeed = function (v) { fly.speed = clampv(v, 1, 200); saveCam(true); E.say('Fly speed ' + Math.round(fly.speed) + ' ft/s', 'dim'); };

  E.topView = function () {
    if (E.cam === 'fly') E.setCam('orbit');
    var b = ui._roofBounds || { x0: 0, x1: 44, y0: 0, y1: 60 }, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, span = Math.max(b.x1 - b.x0, b.y1 - b.y0);
    var fov = ecam.fov * DEGR, aspect = Math.max(0.5, ecam.aspect), d = Math.max((b.y1 - b.y0) / 2 / Math.tan(fov / 2), (b.x1 - b.x0) / 2 / Math.tan(fov / 2) / aspect) * 1.12;
    ecam.position.set(cx, d, -cy + 0.01); ctrl.target.set(cx, 0, -cy); ctrl.update(); E.need = true;
  };
  E.obliqueView = function () {
    if (E.cam === 'fly') E.setCam('orbit');
    var b = ui._roofBounds || { x0: 0, x1: 44, y0: 0, y1: 60 }, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, span = Math.max(b.x1 - b.x0, b.y1 - b.y0);
    ctrl.target.set(cx, 0, -cy); ecam.position.set(cx, span * 0.75, -cy + span * 0.62); ctrl.update(); E.need = true;
  };

  /* ---------------- lifecycle ---------------- */
  function initThree() {
    ecam = new THREE.PerspectiveCamera(45, 1, 0.5, 2500);
    ctrl = makeEarth();
    tc = new THREE.TransformControls(ecam, view); tc.setSpace('world'); tc.setSize(0.9);
    tc.addEventListener('change', function () { E.need = true; }); tc.addEventListener('objectChange', onObjectChange); tc.addEventListener('dragging-changed', onDragging);
    proxy = new THREE.Object3D(); proxy.visible = false;
    var box = new THREE.BoxGeometry(1, 1, 1); edgeGeo = new THREE.EdgesGeometry(box);
    selFill = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: 0xfdde07, transparent: true, opacity: 0.18, depthTest: false, depthWrite: false })); selFill.renderOrder = 997; selFill.frustumCulled = false;
    selEdge = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0xfdde07, depthTest: false })); selEdge.renderOrder = 999; selEdge.frustumCulled = false;
    proxy.add(selFill); proxy.add(selEdge);
    plateGeo = new THREE.PlaneGeometry(1, 1); plateGroup = new THREE.Group();
    ghosts = new THREE.Group(); ghosts.mat = new THREE.LineBasicMaterial({ color: 0xff8a3d, depthTest: false }); signGhostMat = new THREE.LineBasicMaterial({ color: 0xff5252, depthTest: false });
    view.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    view.addEventListener('pointerdown', function (e) {
      down = { x: e.clientX, y: e.clientY, t: performance.now(), b: e.button, axis: !!tc.axis };
      if (E.cam === 'fly' && e.button === 2) { flyLook = { x: e.clientX, y: e.clientY }; try { view.setPointerCapture(e.pointerId); } catch (_) {} }
      else if (E.cam === 'orbit' && ctrl.enabled && !E.locked) earthDown(e);
    }, true);
    view.addEventListener('pointermove', function (e) {
      if (E.cam === 'orbit') { earthMove(e); return; }
      if (E.cam !== 'fly') return;
      if (document.pointerLockElement === view) { onLook(e.movementX || 0, e.movementY || 0); return; }
      if (flyLook) { onLook(e.clientX - flyLook.x, e.clientY - flyLook.y); flyLook.x = e.clientX; flyLook.y = e.clientY; }
    });
    view.addEventListener('pointerup', function (e) {
      if (flyLook && e.button === 2) { flyLook = null; try { view.releasePointerCapture(e.pointerId); } catch (_) {} }
      var wasDrag = E.cam === 'orbit' && earthUp();
      var d = down; down = null; if (!d || d.b !== 0 || d.axis || tc.dragging || wasDrag) return;
      if (E.locked) { var r = view.getBoundingClientRect(); selectAt(r.left + r.width / 2, r.top + r.height / 2); return; }
      if (Math.abs(e.clientX - d.x) > 5 || Math.abs(e.clientY - d.y) > 5) return;
      selectAt(e.clientX, e.clientY);
    });
    view.addEventListener('dblclick', earthDbl);
    var gsLast = 1; // Safari trackpad pinch arrives as gesture* events (not ctrl+wheel)
    view.addEventListener('gesturestart', function (e) { e.preventDefault(); gsLast = 1; });
    view.addEventListener('gesturechange', function (e) { e.preventDefault(); if (E.cam !== 'orbit' || !ctrl.enabled) return; queueZoom(Math.log(e.scale / gsLast), e.clientX, e.clientY); gsLast = e.scale; });
    view.addEventListener('pointercancel', function () { earthCancel(); down = null; });
    view.addEventListener('lostpointercapture', function () { if (gest && !gest.active) gest = null; else if (gest) earthUp(); });
    view.addEventListener('wheel', function (e) { if (E.cam === 'orbit') { earthWheel(e); return; } if (E.cam !== 'fly') return; e.preventDefault(); E.setSpeed(fly.speed * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); }, { passive: false });
    document.addEventListener('pointerlockchange', onLockChange);
    window.addEventListener('keyup', function (e) { if (FLY_CODES[e.code] || /^(Control|Alt)/.test(e.code)) { keys[e.code] = false; } if (e.key === 'Meta') keys = {}; if (E.on) E.earthKeyUp(e); }, true);
    function loseFocus() { keys = {}; flyLook = null; down = null; earthCancel(); } // Cmd-Tab / alt-tab / tab hidden: nothing may stay pressed
    window.addEventListener('blur', loseFocus); document.addEventListener('visibilitychange', function () { if (document.hidden) loseFocus(); });
    setInterval(function () { if (E.on) saveCam(false); }, 1500);
    window.addEventListener('resize', function () { if (E.on) { fit(); E.need = true; } });
    window.addEventListener('beforeunload', function () { if (E.on) persist(); });
  }
  function fit() { var w = view.clientWidth || canvas.clientWidth || 1, h = view.clientHeight || canvas.clientHeight || 1; ecam.aspect = w / h; ecam.updateProjectionMatrix(); }
  function onKey(e) {
    var mod = e.ctrlKey || e.metaKey, k = e.key.length === 1 ? e.key.toLowerCase() : e.key, t = e.target, typing = t && (t.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName));
    if (!E.on) {
      if (k !== TOGGLE_KEY || mod || e.altKey || e.repeat || typing || !E.ready || ui.mobile || !available()) return;
      if ((window.LCD_MODAL && LCD_MODAL.any && LCD_MODAL.any()) || (t && t.closest && t.closest('.lcdUi'))) return; // a bay / photo panel is open: leave the key to it
      e.preventDefault(); e.stopImmediatePropagation(); E.enter(); return;
    }
    if (E.cam === 'fly' && !typing) { // fly movement keys never reach the game or the gizmo-mode shortcuts
      if (/^(Control|Alt)(Left|Right)$/.test(e.code)) { keys[e.code] = true; return; }
      if (FLY_CODES[e.code] && !e.metaKey) { e.preventDefault(); e.stopImmediatePropagation(); keys[e.code] = true; E.need = true; return; }
    }
    if (mod && (k === 'z' || k === 'y')) { e.preventDefault(); e.stopImmediatePropagation(); if (typing) t.blur(); if (k === 'y' || e.shiftKey) E.redoCmd(); else E.undoCmd(); return; }
    if (mod && k === 's') { e.preventDefault(); e.stopImmediatePropagation(); E.save(); return; }
    if (mod) return;
    if (typing) { if (k === 'Escape') { t.blur(); refreshFields(); } e.stopPropagation(); return; }
    e.stopImmediatePropagation();
    if (k === TOGGLE_KEY && !e.altKey) { e.preventDefault(); if (!e.repeat) E.exit(); return; }
    if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); E.deleteSel(); return; }
    if (E.cam === 'orbit' && E.earthKey(e)) { e.preventDefault(); return; }
    if (k === '1' || (k === 'w' && E.cam !== 'fly')) E.setMode('translate'); else if (k === '2' || k === 'e') E.setMode('rotate'); else if (k === 'g') E.setSnap(!E.snap);
    else if (k === 'f') E.setCam(E.cam === 'fly' ? 'orbit' : 'fly'); else if (k === 'l') E.toggleLock(); else if (k === 'p') { E.pickSurfaces = !E.pickSurfaces; refreshUi(); } else if (k === 'h') E.setCeiling(!E.ceilOn);
    else if (k === '[' || k === '-') E.setSpeed(fly.speed / 1.25); else if (k === ']' || k === '=' || k === '+') E.setSpeed(fly.speed * 1.25);
    else if (k === 'n') E.northReset(); else if (k === 'u') E.topDown(); else if (k === 'r') E.obliqueView(); else if (k === 'Escape') { if (E.texturePick) cancelTexturePick(); else E.select(null); } else if (k === 't') E.topView(); else if (k === 'o') E.obliqueView();
  }
  function persist() {
    try {
      var pend = {}; E.items.forEach(function (it) { if (isPending(it)) pend[it.id] = copy(it.cur); });
      sessionStorage.setItem('lcd_editor_resume', JSON.stringify({ del: E.deleted(), sel: E.sel && E.sel.id, mode: E.mode, snap: E.snap, p: ecam.position.toArray(), t: ctrl.target.toArray(), pend: pend, cam: camState(), ov: ovPendingIds().length ? E.ov : null, ceil: E.ceilOn, draftId: E.draftId, draftRevision: E.draftRevision, draftTitle: E.draftTitle }));
      saveCam(true);
    } catch (_) {}
  }
  function liveEdits() {
    var B = window.LCD_WORLD_BASE, L = window.LCD_WORLD_EDITS, rev = B.base.revision;
    if (window.LCD_WORLD_APPLIED && L && Array.isArray(L.ops)) return { schema: EDITS_SCHEMA, baseRevision: rev, ops: clone(L.ops) };
    return clone(B.edits && Array.isArray(B.edits.ops) ? B.edits : { schema: EDITS_SCHEMA, baseRevision: rev, ops: [] });
  }
  function getDoc() {
    if (live()) return Promise.resolve({ base: clone(window.LCD_WORLD_BASE.base), edits: liveEdits() });
    return fetch('/__world/doc', { headers: tokenHeaders(), cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('GET /__world/doc -> ' + r.status); return r.json(); });
  }
  function getDraftList() {
    if (live()) return Promise.resolve([]);
    return fetch('/__world/drafts', { headers: tokenHeaders(), cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('GET /__world/drafts -> ' + r.status); return r.json(); }).then(function (j) { return j.drafts || []; });
  }
  function getDraftVersion(id, revision) {
    var url = '/__world/drafts?id=' + encodeURIComponent(id) + (revision ? '&revision=' + encodeURIComponent(revision) : '');
    return fetch(url, { headers: tokenHeaders(), cache: 'no-store' }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.edits) throw new Error(j.error || 'Could not load draft version (HTTP ' + r.status + ').'); return j; }); });
  }
  function setDraftContext(edits, draft, selectedRevision) {
    E.doc.edits = clone(edits);
    E.draftId = draft ? draft.id : null;
    E.draftRevision = draft ? selectedRevision : 0;
    E.draftHeadRevision = draft ? draft.revision : 0;
    E.draftTitle = draft ? (draft.title || 'Untitled world draft') : 'Store layout review';
    E.draftSavedTitle = draft ? E.draftTitle : '';
    applySavedEdits(E.doc.edits);
    if (draft) {
      try { localStorage.setItem('lcd_world_last_draft', JSON.stringify({ id: draft.id, revision: selectedRevision })); } catch (_) {}
    } else {
      try { localStorage.removeItem('lcd_world_last_draft'); } catch (_) {}
    }
    if (F.draftName) F.draftName.value = E.draftTitle;
    refreshDraftPicker(draft ? draft.id + '@' + selectedRevision : 'source');
    refreshUi();
  }
  E.loadDraft = function (id, revision) {
    if (!E.doc || !E.on) return Promise.resolve(false);
    var current = E.draftId ? E.draftId + '@' + E.draftRevision : 'source';
    if (pendingCount() && !confirm('Discard unsaved changes and load the selected draft version?')) { refreshDraftPicker(current); return Promise.resolve(false); }
    function activate(state) {
      if (state && state.draft) {
        E.drafts = E.drafts.filter(function (d) { return d.id !== state.draft.id; }); E.drafts.unshift(state.draft);
        setDraftContext(state.edits, state.draft, state.selectedRevision);
      } else setDraftContext(E.sourceEdits, null, 0);
      E.undo = []; E.redo = []; E.select(null);
      E.say(state && state.draft ? 'Loaded ' + state.draft.title + ' · version ' + state.selectedRevision + '.' : 'Loaded the current published scene as a new draft starting point.', 'dim');
      return true;
    }
    if (id === 'source' || !id) return Promise.resolve(activate(null));
    return getDraftVersion(id, revision).then(function (state) { return activate(state); }).catch(function (err) {
      refreshDraftPicker(current); E.say('Draft could not be loaded: ' + err.message, 'warn'); return false;
    });
  };
  E.enter = function (resume) {
    if (E.on || E.entering) return Promise.resolve(false);
    if (!available() || ui.mobile) { E.say('Creative Mode is available on desktop only.', 'warn'); return Promise.resolve(false); }
    if (!BOOT.ready || !renderer || !scene) return Promise.resolve(false);
    E.entering = true;
    E.walkPoint = ui.pos.slice();
    var rs = null, forceSource = false;
    try { rs = JSON.parse(sessionStorage.getItem('lcd_editor_resume') || 'null'); forceSource = sessionStorage.getItem('lcd_world_force_source') === '1'; if (forceSource) sessionStorage.removeItem('lcd_world_force_source'); } catch (_) {}
    return getDoc().then(function (doc) {
      E.sourceEdits = clone(doc.edits);
      return getDraftList().then(function (drafts) {
        E.drafts = drafts;
        var last = null; try { last = JSON.parse(localStorage.getItem('lcd_world_last_draft') || 'null'); } catch (_) {}
        var wantedId = forceSource ? null : (rs && rs.draftId) || (last && last.id) || null;
        var summary = wantedId && drafts.find(function (d) { return d.id === wantedId; });
        var wantedRevision = (rs && rs.draftId === wantedId && rs.draftRevision) || (last && last.id === wantedId && last.revision) || (summary && summary.revision);
        if (!summary) return { doc: doc, state: null };
        return getDraftVersion(wantedId, wantedRevision).then(function (state) { return { doc: doc, state: state }; }).catch(function () { return getDraftVersion(wantedId).then(function (state) { return { doc: doc, state: state }; }).catch(function () { return { doc: doc, state: null }; }); });
      });
    }).then(function (loaded) {
      var doc = loaded.doc, state = loaded.state;
      if (state) doc.edits = clone(state.edits);
      E.doc = doc; E.warm = 0;
      if (!E.items.length || E.docRev !== doc.base.revision || true) buildItems();
      if (!root) { buildUi(); initThree(); } else fillPicker();
      if (state) {
        E.draftId = state.draft.id; E.draftRevision = state.selectedRevision; E.draftHeadRevision = state.draft.revision; E.draftTitle = state.draft.title; E.draftSavedTitle = state.draft.title;
      } else {
        E.draftId = null; E.draftRevision = 0; E.draftHeadRevision = 0; E.draftTitle = 'Store layout review'; E.draftSavedTitle = '';
      }
      refreshDraftPicker(state ? state.draft.id + '@' + state.selectedRevision : 'source');
      loadTextures();
      if (document.exitPointerLock) try { document.exitPointerLock(); } catch (_) {}
      prev = { top: ui.top, start: $e('start') && $e('start').style.display, drag: ui.drag };
      ui.top = true; document.body.classList.add('lcdEd'); root.style.display = 'block';
      hidden = [ui._roof, ui._ceil, ui._ceilingGrid, ui._restroomCeilings, SOUND && SOUND.speakerVisuals].filter(Boolean); hidden.forEach(function (o) { o.userData._edVis = o.visible; o.visible = false; });
      if (typeof cullStock === 'function') try { cullStock(); } catch (_) {}
      scene.add(tc); scene.add(proxy); scene.add(ghosts); if (plateGroup) scene.add(plateGroup);
      E.items.forEach(function (it) { it.ghost = null; });
      while (ghosts.children.length) ghosts.remove(ghosts.children[0]);
      Object.keys(plates).forEach(function (k) { plates[k].mesh.visible = false; });
      E.signs.forEach(function (sg) { sg.ghost = null; sg.wp = null; });
      E.ceilOn = false;
      if (typeof resize === 'function') resize();
      fit();
      applySavedEdits(E.doc.edits);
      if (rs && rs.pend) Object.keys(rs.pend).forEach(function (id) { var it = E.byId[id], p = rs.pend[id]; if (it && p && [p.cx, p.cy, p.yaw].every(isFinite)) it.cur = { cx: p.cx, cy: p.cy, yaw: normDeg(p.yaw) }; });
      if (rs && rs.ov) E.ov = clone(rs.ov);
      if (rs && Array.isArray(rs.del)) rs.del.forEach(function (id) { var it = E.byId[id]; if (it) { it.deleted = true; syncDel(it); } });
      ovIds().forEach(afterOv);
      E.items.forEach(syncGhost); E.signs.forEach(function (sg) { syncSign(sg); });
      if (rs && rs.draftTitle) { E.draftTitle = rs.draftTitle; if (F.draftName) F.draftName.value = E.draftTitle; }
      if (rs && rs.ceil) E.setCeiling(true);
      E.undo = []; E.redo = [];
      E.on = true; E.entering = false;
      if (rs) { E.mode = rs.mode === 'rotate' ? 'rotate' : 'translate'; E.snap = rs.snap !== false; }
      try { sessionStorage.removeItem('lcd_editor_resume'); } catch (_) {}
      var cs = null; try { cs = JSON.parse(localStorage.getItem(CAM_KEY) || 'null'); } catch (_) {}
      if (!rs && camera && camera.position) { // K from walk mode: start exactly where the walk camera is, looking the same way
        stopMotion(); E.cam = 'orbit'; ctrl.enabled = true; ecam.near = 0.5; ecam.fov = clampv(camera.fov || 45, 40, 80); ecam.updateProjectionMatrix();
        ecam.position.copy(camera.position); if (ecam.position.y < MIN_Y + 0.5) ecam.position.y = MIN_Y + 0.5;
        var wd = camera.getWorldDirection(new THREE.Vector3()); setOrient(Math.atan2(-wd.x, -wd.z), Math.asin(clampv(-wd.y, -1, 1))); ecam.updateMatrixWorld(true); retarget(); flyFromCam();
      } else if (!(rs && rs.cam && restoreCam(rs.cam)) && !(rs && rs.p && rs.t && rs.p.every(isFinite) && rs.t.every(isFinite) && (ecam.position.fromArray(rs.p), ctrl.target.fromArray(rs.t), E.cam = 'orbit', ctrl.enabled = true, ctrl.update(), true)) && !restoreCam(cs)) E.obliqueView();
      lastT = 0;
      E.select(rs && rs.sel && E.byId[rs.sel] ? rs.sel : null);
      E.say('Creative Mode. ' + (E.mismatch.length ? 'WARNING: world doc and built scene disagree for ' + E.mismatch.join(', ') : 'Select a fixture, sign, or surface.'), E.mismatch.length ? 'warn' : 'dim');
      refreshUi(); E.need = true; return true;
    }).catch(function (err) { E.entering = false; console.error('world editor: could not start', err); alert('Creative Mode could not start: ' + err.message + (live() ? '' : '\n(Run via dev_server.py; the editor needs the local world endpoints.)')); return false; });
  };
  E.exit = function (force) {
    if (!E.on || E.publishing) return;
    var n = pendingCount();
    if (n && !force && live()) {
      if (confirm('Publish ' + n + ' change(s) to the live store for everyone?\n\nOK = publish and return to walking (the store reloads right here).\nCancel = more options.')) { E.publish(); return; }
      if (!confirm('Discard the ' + n + ' unpublished change(s) and return to walking?\n\nOK = discard, Cancel = keep editing.')) return;
    } else if (n && !force && !confirm('Leave edit mode? Unsaved fixture changes will be discarded.')) return;
    if (n) { E.items.forEach(function (it) { if (it.deleted !== it.delSaved) { it.deleted = !!it.delSaved; syncDel(it); } }); }
    E.texturePick = false; restoreCoolerPreviews(); saveCam(true); try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {} keys = {};
    E.on = false; tc.detach(); scene.remove(tc); scene.remove(proxy); scene.remove(ghosts); if (plateGroup) scene.remove(plateGroup); root.style.display = 'none'; document.body.classList.remove('lcdEd');
    (hidden || []).forEach(function (o) { o.visible = o.userData._edVis !== false; });
    ui.top = prev ? prev.top : false; var s = $e('start'); if (s && prev && prev.start != null) s.style.display = prev.start;
    ui._snap = true; try { sessionStorage.removeItem('lcd_editor_resume'); } catch (_) {}
    if (typeof updateRoofCutaway === 'function') updateRoofCutaway();
    if (typeof resize === 'function') resize();
  };
  E.revert = function () {
    if (!pendingCount()) return;
    E.items.forEach(function (it) { if (isPending(it)) { if (!!it.deleted !== !!it.delSaved) { it.deleted = !!it.delSaved; syncDel(it); } applyPose(it, it.draftSaved || it.built); } });
    ovPendingIds().forEach(dropOv);
    E.undo = []; E.redo = []; E.select(E.sel && E.sel.id); E.say('Reverted unsaved changes.', 'dim'); refreshUi();
  };
  E.ops = buildOps;
  /* live site: publish the whole edits overlay, then reload into walk mode at the same spot so everything rebuilds */
  function walkResume() {
    try {
      sessionStorage.setItem('store23073_pose', JSON.stringify({ p: ui.pos.slice(), y: ui.yaw, r: ui.pitch, t: Date.now() }));
      sessionStorage.setItem('lcd_creative_return', String(Date.now()));
    } catch (_) {}
  }
  E.publish = function () {
    if (!E.doc || E.publishing) return Promise.resolve({ ok: false, error: 'busy' });
    var edits = { schema: EDITS_SCHEMA, baseRevision: E.doc.base.revision, ops: buildOps() };
    var expected = window.LCD_WORLD_LIVE && window.LCD_WORLD_LIVE.rev != null ? window.LCD_WORLD_LIVE.rev : 0;
    E.publishing = true; E.say('Publishing ' + edits.ops.length + ' layout operation(s) to the live store…', 'dim');
    function fail(msg) { E.publishing = false; E.say(msg, 'warn'); alert(msg); return { ok: false, error: msg }; }
    return fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json().catch(function () { return {}; }); }).then(function (me) {
      if (!me || !me.openAccess || !me.user || me.user.role !== 'public') return fail('Could not confirm open access. Your layout changes were not published.');
      return fetch('/api/world/edits', { method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-LCD-CSRF': me.csrf || '' }, body: JSON.stringify({ edits: edits, expectedRev: expected }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 409) return fail('Someone published a newer layout since this page loaded. Reload the page and make the change again.');
          if (!r.ok || !j.ok) return fail('Publish failed: ' + (j.error || ('HTTP ' + r.status)));
          E.items.forEach(function (it) { it.draftSaved = copy(it.cur); it.delSaved = !!it.deleted; }); E.draftBaseOv = clone(E.ov);
          E.say('Published layout r' + j.rev + '. Rebuilding the store…', 'ok');
          walkResume(); try { sessionStorage.removeItem('lcd_editor_resume'); } catch (_) {}
          setTimeout(function () { location.reload(); }, 150);
          return { ok: true, rev: j.rev, ops: edits.ops.length };
        }); });
    }).catch(function (err) { return fail('Publish failed: ' + err.message); });
  };
  E.save = function () {
    if (live()) return E.publish();
    if (!E.doc) return Promise.resolve({ ok: false, error: 'World document is not loaded.' });
    var edits = { schema: EDITS_SCHEMA, baseRevision: E.doc.base.revision, ops: buildOps() };
    var body = JSON.stringify({ id: E.draftId, expectedRevision: E.draftId ? E.draftHeadRevision : 0, title: E.draftTitle || 'Store layout review', edits: edits });
    E.say('Saving local draft version with ' + edits.ops.length + ' operation(s)…', 'dim');
    return fetch('/__world/drafts', { method: 'POST', headers: tokenHeaders({ 'Content-Type': 'application/json' }), body: body }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }).then(function (j) {
        if (!r.ok || !j.ok) { E.say('Draft save failed: ' + (j.error || r.status), 'warn'); return { ok: false, error: j.error }; }
        E.drafts = E.drafts.filter(function (d) { return d.id !== j.draft.id; }); E.drafts.unshift(j.draft);
        setDraftContext(j.edits, j.draft, j.draft.revision);
        E.say('Saved ' + j.draft.title + ' · version ' + j.draft.revision + '. Export a handoff when it is ready for review.', 'ok');
        refreshUi(); return { ok: true, ops: edits.ops.length, revision: j.draft.revision, id: j.draft.id };
      });
    }).catch(function (err) { E.say('Draft save failed: ' + err.message, 'warn'); return { ok: false, error: String(err) }; });
  };
  E.applyLocal = function () {
    if (live() || !window.LCD_LOCAL) return Promise.resolve({ ok: false, error: 'Applying edits is available only in the local preview.' });
    if (!E.doc || !E.doc.editsRevision) { E.say('Reload the local scene before applying edits.', 'warn'); return Promise.resolve({ ok: false, error: 'Local world revision is unavailable.' }); }
    if (!localApplyPending()) { E.say('The selected draft already matches the local store.', 'dim'); return Promise.resolve({ ok: false, error: 'No local changes to apply.' }); }
    if (E.applyingLocal) return Promise.resolve({ ok: false, error: 'Local edits are already being applied.' });
    var edits = { schema: EDITS_SCHEMA, baseRevision: E.doc.base.revision, ops: buildOps() };
    E.applyingLocal = true; refreshUi(); E.say('Applying ' + edits.ops.length + ' edit operation(s) to this local store…', 'dim');
    return fetch('/__world/apply', { method: 'POST', headers: tokenHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify({ edits: edits, expectedRevision: E.doc.editsRevision }) }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: 'HTTP ' + r.status }; }).then(function (j) {
        if (!r.ok || !j.ok) { E.applyingLocal = false; refreshUi(); E.say('Local apply failed: ' + (j.error || r.status), 'warn'); return { ok: false, error: j.error || String(r.status) }; }
        E.say('Applied to the local world file. Reloading the walk-through…', 'ok');
        walkResume();
        try { sessionStorage.removeItem('lcd_editor_resume'); sessionStorage.setItem('lcd_world_force_source', '1'); localStorage.removeItem('lcd_world_last_draft'); } catch (_) {}
        setTimeout(function () { location.reload(); }, 180);
        return { ok: true, ops: j.opsCount, editsRevision: j.editsRevision };
      });
    }).catch(function (err) { E.applyingLocal = false; refreshUi(); E.say('Local apply failed: ' + err.message, 'warn'); return { ok: false, error: String(err) }; });
  };
  E.exportDraft = function () {
    if (!E.draftId || !E.draftRevision) { E.say('Save a draft version before exporting a handoff.', 'warn'); return Promise.resolve(false); }
    if (pendingCount()) { E.say('Save the unsaved draft changes before exporting.', 'warn'); return Promise.resolve(false); }
    var url = '/__world/export?id=' + encodeURIComponent(E.draftId) + '&revision=' + encodeURIComponent(E.draftRevision);
    return fetch(url, { headers: tokenHeaders(), cache: 'no-store' }).then(function (r) {
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || 'HTTP ' + r.status); });
      return r.blob();
    }).then(function (blob) {
      var href = URL.createObjectURL(blob), a = el('a', { href: href, download: 'world-handoff-store-23073-' + E.draftId.slice(0, 8) + '-r' + E.draftRevision + '.zip' });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(href); }, 1000);
      E.say('Exported version ' + E.draftRevision + ' with its custom textures. The live scene was not changed.', 'ok'); return true;
    }).catch(function (err) { E.say('Handoff export failed: ' + err.message, 'warn'); return false; });
  };
  E.frame = function (now) {
    now = now == null ? performance.now() : now; var dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now;
    flyStep(dt); earthStep(dt);
    if (E.need || E.warm < 30) { E.warm++; E.need = false; if (ecam.aspect !== (view.clientWidth / view.clientHeight)) fit(); renderer.render(scene, ecam); }
  };
  /* test/automation helpers */
  E.project = function (id, up) {
    var it = E.all[id] || E.byId[id];
    if (it.type === 'sign') { var w = it.wp || signWorld(it, E.ov[it.id], false); vA.set(w.x, w.h, -w.y).project(ecam); }
    else if (it.type === 'surface') { var q = it.rect; vA.set((q.x0 + q.x1) / 2, up == null ? (it.kind === 'floor' ? 0 : (q.h || WH) / 2) : up, -(q.y0 + q.y1) / 2).project(ecam); }
    else vA.set(it.cur.cx, up == null ? it.h : up, -it.cur.cy).project(ecam); var r = view.getBoundingClientRect(); return { x: r.left + (vA.x + 1) / 2 * r.width, y: r.top + (1 - vA.y) / 2 * r.height }; };
  E.state = function () { return { on: E.on, sel: E.sel && E.sel.id, mode: E.mode, snap: E.snap, undo: E.undo.length, redo: E.redo.length, pending: pendingCount(), mismatch: E.mismatch.slice(), cam: E.cam, status: E.status, statusKind: E.statusKind || '' }; };
  E.signInfo = function (id) { var s = E.all[id]; if (!s || s.type !== 'sign') return null; var ov = E.ov[id] || {}; return { id: id, parent: s.parent, def: s.def, ov: clone(ov), world: signWorld(s, ov, false), builtWorld: signWorld(s, E.ov0[id], true), plate: !!(plates[id] && plates[id].mesh.visible && plates[id].mesh.parent && plates[id].mesh.parent.parent === scene), pending: signPending(s), text: signText(s) }; };
  E.rinfo = function () { var i = renderer.info; return { calls: i.render.calls, tris: i.render.triangles, textures: i.memory.textures, geometries: i.memory.geometries }; };
  E.pendingIds = function () { return { fixtures: E.items.filter(isPending).map(function (i) { return i.id; }), overrides: ovPendingIds() }; };
  E.ovState = function () { return clone(E.ov); };
  E.signsList = function () { return E.signs.map(function (s) { return { id: s.id, parent: s.parent, sub: s.sub, label: s.label }; }); };
  E.surfacesList = function () { return E.surfaces.map(function (u) { return { id: u.id, kind: u.kind, label: u.label }; }); };
  E.gizmoAxis = function () { return tc && tc.axis; };
  E.pose = function (id) { var it = E.byId[id]; return it && { cur: copy(it.cur), built: copy(it.built), base: copy(it.base) }; };

  /* Local desktop Creative Mode hooks. */
  var wait = setInterval(function () {
    if (!BOOT.ready) return;
    clearInterval(wait); ui_ = ui; E.ready = true;
    if (ui.mobile || !available()) return;
    var start = $e('start'); if (start && window.LCD_LOCAL) { var b = el('button', { text: 'Creative Mode (K)', style: 'margin-top:10px;padding:8px 14px;cursor:pointer' }); b.onclick = function () { E.enter(); }; start.appendChild(b); }
    var o = $e('opts'); if (o) { var b2 = el('button', { id: 'oEdit', text: 'Creative Mode (K)', title: 'Edit the store layout: press K in the store to toggle' }); b2.onclick = function () { E.enter(); }; o.appendChild(b2); }
    var back = null; try { back = sessionStorage.getItem('lcd_creative_return'); sessionStorage.removeItem('lcd_creative_return'); } catch (_) {}
    if (back && Date.now() - (+back || 0) < 120000) { var go = $e('go'), s0 = $e('start'); if (go && !go.disabled && s0 && s0.style.display !== 'none') try { go.click(); } catch (_) {} }
    var want = !ui.mobile && window.LCD_LOCAL && /[?&]edit=1/.test(location.search); try { want = want || (!ui.mobile && window.LCD_LOCAL && !!sessionStorage.getItem('lcd_editor_resume')); } catch (_) {}
    if (want) E.enter();
  }, 100);
  window.addEventListener('keydown', onKey, true);
})();
