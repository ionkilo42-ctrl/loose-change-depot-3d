/* World document model for Loose Change Depot (lcd.world/1).
   The store is data: world/<store>/world.base.json (reviewed source of truth) + world.edits.json (an overlay of
   small, ordered ops written by the editor / AI). resolve(base, edits) -> doc; toLegacy(doc) -> the LAYOUT_23073 object
   the 3D builder already consumes, so nothing downstream has to change. UMD: works in node (tools, tests) and browsers. */
(function (root) {
  'use strict';
  var SCHEMA = 'lcd.world/1', EDITS_SCHEMA = 'lcd.world.edits/1';
  // Key order of the legacy layout, kept so generated output stays diff-friendly and deterministic.
  var LEGACY_TOP = ['store', 'privacy', 'plan', 'conventions', 'zones', 'gondolas', 'islands', 'geometry', 'version'];
  var LEGACY_GEOMETRY = ['origin', 'sales', 'building', 'partition', 'rooms', 'stock_boxes', 'receiving_bay', 'exit_door', 'left_wall', 'back_wall',
    'gondola_x0', 'gondola_y1', 'endcap_depth', 'islands', 'coolers', 'vestibule', 'queue', 'misc', 'inside_vestibule', 'front_end_adds', 'outside', 'registers'];
  var MISC_GROUPS = ['misc', 'inside_vestibule', 'front_end_adds', 'outside'];
  var SHELL_KEYS = ['origin', 'sales', 'building', 'partition', 'rooms', 'stock_boxes', 'receiving_bay', 'exit_door', 'left_wall', 'back_wall',
    'gondola_y1', 'endcap_depth', 'coolers', 'vestibule', 'queue', 'registers'];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function canonical(v) {
    if (Array.isArray(v)) return v.map(canonical);
    if (isObj(v)) { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = canonical(v[k]); }); return o; }
    return v;
  }
  function canonicalJSON(v) { return JSON.stringify(canonical(v)); }

  /* ---- edits overlay ---- */
  // path: array of segments. Arrays of objects with an "id" are addressed by that id (e.g. ['fixtures','G1','pos','x0']).
  function step(node, seg, where) {
    if (Array.isArray(node)) {
      for (var i = 0; i < node.length; i++) if (isObj(node[i]) && node[i].id === seg) return { parent: node, key: i };
      if (typeof seg === 'number' && seg >= 0 && seg < node.length) return { parent: node, key: seg };
    } else if (isObj(node) && Object.prototype.hasOwnProperty.call(node, seg)) return { parent: node, key: seg };
    throw new Error('world edit: path segment "' + seg + '" not found at ' + where);
  }
  // Optional per-fixture fields that a "set" may create on an existing fixture/misc object (they are absent from the base).
  var CREATABLE = { yaw_deg: 1, y1: 1 };
  function finite(v) { return typeof v === 'number' && isFinite(v); }
  function checkValue(key, value, n) {
    var ok = true;
    if (key === 'yaw_deg') ok = finite(value) && Math.abs(value) <= 720;
    else if (key === 'x0' || key === 'y0' || key === 'y1') ok = finite(value) && Math.abs(value) < 1000;
    else if (key === 'box') ok = Array.isArray(value) && value.length === 4 && value.every(function (v) { return finite(v) && Math.abs(v) < 1000; });
    if (!ok) throw new Error('world edit #' + n + ': invalid value for "' + key + '"');
  }
  /* ---- M1b: overrides (sign text/colour/size/offset, surface + part materials). doc.overrides is absent from the base. ----
     ["overrides", <id>, <key>] sets one key (value null removes it); ids are free-form tokens, keys are whitelisted + validated. */
  var OV_ID = /^[A-Za-z0-9:_.\-]{1,64}$/, HEX = /^#[0-9a-fA-F]{6}$/, TEX = /^(?:\/assets\/materials\/[A-Za-z0-9_\-]+(\/[A-Za-z0-9_.\-]+){0,3}\.(jpg|png|webp)|\/api\/world\/textures\/[a-f0-9]{64})$/;
  var PART_ROLES = { shelf: 1, upright: 1, body: 1, endcap: 1, header: 1 };
  function inRange(v, a, b) { return finite(v) && v >= a && v <= b; }
  function checkMat(m) {
    if (!isObj(m)) return false;
    return Object.keys(m).every(function (k) {
      var v = m[k];
      if (k === 'color') return typeof v === 'string' && HEX.test(v);
      if (k === 'map' || k === 'normal' || k === 'rmap') return typeof v === 'string' && TEX.test(v) && v.indexOf('..') < 0;
      if (k === 'tile') return inRange(v, 0.25, 100);
      if (k === 'rough' || k === 'metal') return inRange(v, 0, 1);
      return false;
    });
  }
  var OV_CHECK = {
    text: function (v) { return Array.isArray(v) && v.length >= 1 && v.length <= 3 && v.every(function (t) { return typeof t === 'string' && t.length <= 80 && !/[\u0000-\u001f]/.test(t); }); },
    bg: function (v) { return typeof v === 'string' && HEX.test(v); }, fg: function (v) { return typeof v === 'string' && HEX.test(v); },
    w: function (v) { return inRange(v, 0.2, 12); }, hh: function (v) { return inRange(v, 0.2, 12); },
    dx: function (v) { return inRange(v, -200, 200); }, dy: function (v) { return inRange(v, -200, 200); }, dz: function (v) { return inRange(v, -30, 60); },
    yaw_deg: function (v) { return inRange(v, -720, 720); }, hide: function (v) { return typeof v === 'boolean'; },
    mat: checkMat,
    mats: function (v) { return isObj(v) && Object.keys(v).every(function (r) { return PART_ROLES[r] === 1 && checkMat(v[r]); }); }
  };
  function applyOverride(doc, path, value, n) {
    var id = path[1], key = path[2];
    if (path.length !== 3 || typeof id !== 'string' || !OV_ID.test(id) || !Object.prototype.hasOwnProperty.call(OV_CHECK, key)) throw new Error('world edit #' + n + ': overrides must be ["overrides", <id>, <key>] with a known key');
    if (value === null) {
      if (doc.overrides && doc.overrides[id]) { delete doc.overrides[id][key]; if (!Object.keys(doc.overrides[id]).length) delete doc.overrides[id]; if (!Object.keys(doc.overrides).length) delete doc.overrides; }
      return;
    }
    if (!OV_CHECK[key](value)) throw new Error('world edit #' + n + ': invalid value for "' + key + '"');
    doc.overrides = doc.overrides || {}; doc.overrides[id] = doc.overrides[id] || {}; doc.overrides[id][key] = clone(value);
  }
  /* Creative Mode delete: {op:"delete", path:["fixtures"|"misc", <id>]} removes a gondola / island / loose fixture from the world.
     Idempotent (a missing id is a no-op, so an overlay survives base changes); the id is remembered in doc.removed. */
  var ID_RE = /^[A-Za-z0-9_.\-]{1,64}$/;
  function isDeleted(doc, list, id) { return !!(doc.removed && doc.removed.indexOf(list + '/' + id) >= 0); }
  function deleteItem(doc, path, n) {
    if (!Array.isArray(path) || path.length !== 2 || (path[0] !== 'fixtures' && path[0] !== 'misc') || typeof path[1] !== 'string' || !ID_RE.test(path[1])) throw new Error('world edit #' + n + ': delete path must be ["fixtures"|"misc", <id>]');
    var arr = doc[path[0]] || [];
    for (var i = arr.length - 1; i >= 0; i--) if (isObj(arr[i]) && arr[i].id === path[1]) arr.splice(i, 1);
    doc.removed = doc.removed || []; if (doc.removed.indexOf(path[0] + '/' + path[1]) < 0) doc.removed.push(path[0] + '/' + path[1]);
  }
  function applyOps(doc, ops) {
    (ops || []).forEach(function (op, n) {
      if (op && op.op === 'delete') { deleteItem(doc, op.path, n); return; }
      if (!op || op.op !== 'set' || !Array.isArray(op.path) || !op.path.length || !('value' in op)) throw new Error('world edit #' + n + ': only {op:"set", path:[...], value} and {op:"delete", path:["fixtures"|"misc", id]} are supported');
      if ((op.path[0] === 'fixtures' || op.path[0] === 'misc') && isDeleted(doc, op.path[0], op.path[1])) return; // edits to a removed fixture are moot
      if (op.path[0] === 'overrides') { applyOverride(doc, op.path, op.value, n); return; }
      var node = doc, at = '';
      for (var i = 0; i < op.path.length - 1; i++) { var s = step(node, op.path[i], at || '(root)'); node = s.parent[s.key]; at += '/' + op.path[i]; }
      var key = op.path[op.path.length - 1];
      checkValue(key, op.value, n);
      if (isObj(node) && !Object.prototype.hasOwnProperty.call(node, key) && CREATABLE[key] === 1) { node[key] = clone(op.value); return; }
      var last = step(node, key, at || '(root)');
      last.parent[last.key] = clone(op.value);
    });
    return doc;
  }
  function emptyEdits(baseRevision) { return { schema: EDITS_SCHEMA, baseRevision: baseRevision, ops: [] }; }
  function resolve(base, edits) {
    if (!base || base.schema !== SCHEMA) throw new Error('world.base.json: expected schema ' + SCHEMA);
    var doc = clone(base);
    if (edits) {
      if (edits.schema !== EDITS_SCHEMA) throw new Error('world.edits.json: expected schema ' + EDITS_SCHEMA);
      if (edits.baseRevision !== base.revision) throw new Error('world.edits.json is for base revision ' + edits.baseRevision + ' but world.base.json is revision ' + base.revision);
      applyOps(doc, edits.ops);
    }
    return doc;
  }

  /* ---- legacy layout <-> world doc ---- */
  function toLegacy(doc) {
    var fx = doc.fixtures, G = {};
    var gond = fx.filter(function (f) { return f.type === 'gondola'; }), isl = fx.filter(function (f) { return f.type === 'island'; });
    function strip(f) { var o = clone(f); delete o.type; delete o.pos; return o; }
    LEGACY_GEOMETRY.forEach(function (k) {
      if (k === 'gondola_x0') { G[k] = {}; gond.forEach(function (f) { G[k][f.id] = f.pos.x0; }); }
      else if (k === 'islands') { G[k] = {}; isl.forEach(function (f) { G[k][f.id] = { x0: f.pos.x0, y0: f.pos.y0 }; }); }
      else if (MISC_GROUPS.indexOf(k) >= 0) {
        G[k] = doc.misc.filter(function (m) { return m.group === k; }).map(function (m) {
          var a = [m.id, m.box[0], m.box[1], m.box[2], m.box[3], m.height_in, m.label];
          if (m.ev !== undefined) a.push(m.ev);
          return a;
        });
      } else G[k] = clone(doc.shell[k]);
    });
    // Optional per-fixture pose overrides (yaw about the fixture centre, per-gondola back-end y). Absent when nothing is posed.
    var poses = {};
    gond.concat(isl).concat(doc.misc).forEach(function (f) {
      var P = {};
      if (f.yaw_deg) P.yaw_deg = f.yaw_deg;
      if (f.type === 'gondola' && f.pos.y1 !== undefined) P.y1 = f.pos.y1;
      if (Object.keys(P).length) poses[f.id] = P;
    });
    if (Object.keys(poses).length) G.poses = poses;
    if (doc.overrides && Object.keys(doc.overrides).length) G.overrides = clone(doc.overrides);
    var out = {};
    out.store = doc.store.id; out.privacy = doc.store.privacy; out.plan = clone(doc.store.plan); out.conventions = clone(doc.store.conventions);
    out.zones = clone(doc.zones); out.gondolas = gond.map(strip); out.islands = isl.map(strip); out.geometry = G; out.version = doc.store.version;
    return out;
  }
  // Used once by the M0 extractor and by the round-trip test.
  function fromLegacy(L, extras) {
    var G = L.geometry, doc = { schema: SCHEMA, revision: 1 };
    doc.store = { id: L.store, privacy: L.privacy, version: L.version, plan: clone(L.plan), conventions: clone(L.conventions) };
    doc.params = clone(extras.params); doc.merch = clone(extras.merch); doc.freight = clone(extras.freight);
    doc.shell = {}; SHELL_KEYS.forEach(function (k) { doc.shell[k] = clone(G[k]); });
    doc.zones = clone(L.zones);
    doc.fixtures = L.gondolas.map(function (g) { var o = { id: g.id, type: 'gondola', pos: { x0: G.gondola_x0[g.id] } }; Object.keys(g).forEach(function (k) { if (k !== 'id') o[k] = clone(g[k]); }); return o; })
      .concat(L.islands.map(function (g) { var p = G.islands[g.id], o = { id: g.id, type: 'island', pos: { x0: p.x0, y0: p.y0 } }; Object.keys(g).forEach(function (k) { if (k !== 'id') o[k] = clone(g[k]); }); return o; }));
    doc.misc = [];
    if (G.overrides) doc.overrides = clone(G.overrides);
    MISC_GROUPS.forEach(function (grp) {
      G[grp].forEach(function (a) { var m = { id: a[0], group: grp, box: [a[1], a[2], a[3], a[4]], height_in: a[5], label: a[6] }; if (a.length > 7) m.ev = a[7]; doc.misc.push(m); });
    });
    return doc;
  }

  /* ---- runtime slice: everything outside the layout object that the builder / freight code reads ---- */
  function runtimeSlice(doc) {
    return { schema: doc.schema, revision: doc.revision, store: doc.store.id, params: clone(doc.params), merch: clone(doc.merch), freight: clone(doc.freight) };
  }

  /* ---- stable, diff-friendly JSON: small leaf structures inline, everything else one entry per line ---- */
  function inline(v) {
    if (Array.isArray(v)) return '[' + v.map(inline).join(', ') + ']';
    if (v && typeof v === 'object') { var ks = Object.keys(v); return ks.length ? '{ ' + ks.map(function (k) { return JSON.stringify(k) + ': ' + inline(v[k]); }).join(', ') + ' }' : '{}'; }
    return JSON.stringify(v);
  }
  function fmt(v, ind) {
    var flat = JSON.stringify(v);
    if (flat === undefined) return 'null';
    var pad = new Array(ind + 1).join('  '), pad1 = new Array(ind + 2).join('  ');
    if (!v || typeof v !== 'object') return flat;
    var simple = Array.isArray(v) ? v.every(function (x) { return !x || typeof x !== 'object' || (Array.isArray(x) && x.every(function (y) { return !y || typeof y !== 'object'; })); })
      : Object.keys(v).every(function (k) { var x = v[k]; return !x || typeof x !== 'object' || (Array.isArray(x) && x.every(function (y) { return !y || typeof y !== 'object'; }) && JSON.stringify(x).length < 60); });
    if (flat.length <= 100 && simple) return inline(v);
    if (Array.isArray(v)) return v.length ? '[\n' + v.map(function (x) { return pad1 + fmt(x, ind + 1); }).join(',\n') + '\n' + pad + ']' : '[]';
    var ks = Object.keys(v);
    return ks.length ? '{\n' + ks.map(function (k) { return pad1 + JSON.stringify(k) + ': ' + fmt(v[k], ind + 1); }).join(',\n') + '\n' + pad + '}' : '{}';
  }
  function stringify(v) { return fmt(v, 0) + '\n'; }

  var api = { SCHEMA: SCHEMA, EDITS_SCHEMA: EDITS_SCHEMA, resolve: resolve, applyOps: applyOps, emptyEdits: emptyEdits, toLegacy: toLegacy, fromLegacy: fromLegacy,
    runtimeSlice: runtimeSlice, canonical: canonical, canonicalJSON: canonicalJSON, stringify: stringify, clone: clone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WorldDoc = api;
})(this);
