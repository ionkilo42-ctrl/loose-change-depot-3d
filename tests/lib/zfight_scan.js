// In-page scanner: world-space triangles of every visible mesh; finds coplanar (|dz|<tol), same-facing (or double-sided), overlapping triangles
// with different visible materials = z-fighting candidates. Returns aggregated groups.
module.exports = function scanJS(opts) { return `(${function (opts) {
  const S = STORE3D._scene(), T = THREE; S.updateMatrixWorld(true);
  const TOL = opts.tol, MINA = opts.minArea, tris = []; let meshes = 0, skipped = 0;
  const vis = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const m4 = new T.Matrix4(), mw = new T.Matrix4(), v = [new T.Vector3(), new T.Vector3(), new T.Vector3()], e1 = new T.Vector3(), e2 = new T.Vector3(), n = new T.Vector3(), cc = new T.Color();
  S.traverse(o => {
    if (!o.isMesh || !vis(o) || !o.geometry || !o.geometry.attributes.position) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (mats.every(m => !m || m.visible === false || (m.transparent && (m.opacity < .05 || m.depthWrite === false)) || m.colorWrite === false)) return;
    const g = o.geometry, P = g.attributes.position, I = g.index, cnt = o.isInstancedMesh ? o.count : 1, nt = (I ? I.count : P.count) / 3;
    if (nt * cnt > 400000) { skipped++; return; }
    meshes++;
    const groups = g.groups && g.groups.length ? g.groups : [{ start: 0, count: I ? I.count : P.count, materialIndex: 0 }];
    for (let k = 0; k < cnt; k++) {
      if (o.isInstancedMesh) { o.getMatrixAt(k, m4); mw.multiplyMatrices(o.matrixWorld, m4); } else mw.copy(o.matrixWorld);
      let ic = ''; if (o.isInstancedMesh && o.instanceColor) { cc.fromArray(o.instanceColor.array, k * 3); ic = cc.getHexString(); }
      for (const gr of groups) {
        const mat = mats[gr.materialIndex || 0] || mats[0]; if (!mat || mat.visible === false) continue;
        const col = mat.color ? mat.color.clone() : new T.Color(1, 1, 1); if (ic) col.multiply(new T.Color('#' + ic)); const mk = (mat.map ? 't' + mat.map.uuid.slice(0, 6) + (o.isInstancedMesh ? '#' + k : '') : '') + col.getHexString() + (mat.vertexColors ? 'vc' + o.id : '') + (mat.transparent && mat.depthWrite === false ? 'tr' + mat.uuid : '');
        if (mat.transparent && mat.depthWrite === false) continue;
        const ds = mat.side === T.DoubleSide, po = mat.polygonOffset ? mat.polygonOffsetFactor + ',' + mat.polygonOffsetUnits : '';
        for (let t = gr.start; t < gr.start + gr.count; t += 3) {
          for (let j = 0; j < 3; j++) { const ix = I ? I.getX(t + j) : t + j; v[j].fromBufferAttribute(P, ix).applyMatrix4(mw); }
          e1.subVectors(v[1], v[0]); e2.subVectors(v[2], v[0]); n.crossVectors(e1, e2); const L = n.length(); if (L < 1e-8) continue; n.divideScalar(L);
          const a = Math.abs(n.x) > .9995 ? 0 : Math.abs(n.y) > .9995 ? 1 : Math.abs(n.z) > .9995 ? 2 : -1; if (a < 0) continue;
          const s = ds ? 0 : Math.sign(n.getComponent(a)), c = (v[0].getComponent(a) + v[1].getComponent(a) + v[2].getComponent(a)) / 3, o1 = (a + 1) % 3, o2 = (a + 2) % 3;
          if (a === 1 && !ds && n.y < 0 && c < 0.05) continue; // undersides on the floor / ground are never visible
          tris.push({ a, s, c, mk, po, name: (o.name || o.type) + (o.isInstancedMesh ? '[i]' : ''), mid: o.id, inst: k, p: [[v[0].getComponent(o1), v[0].getComponent(o2)], [v[1].getComponent(o1), v[1].getComponent(o2)], [v[2].getComponent(o1), v[2].getComponent(o2)]], area: L / 2 });
        }
      }
    }
  });
  // convex polygon clip (Sutherland-Hodgman) for triangle overlap area
  const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };
  const ccw = P => area(P) < 0 ? P.slice().reverse() : P;
  function clip(subj, clipP) { let out = subj; for (let i = 0; i < clipP.length && out.length; i++) { const A = clipP[i], B = clipP[(i + 1) % clipP.length], inp = out; out = [];
    const inside = p => (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]) >= -1e-9;
    const X = (p, q) => { const d1 = (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]), d2 = (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]), t = d1 / (d1 - d2); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };
    for (let j = 0; j < inp.length; j++) { const p = inp[j], q = inp[(j + 1) % inp.length]; if (inside(q)) { if (!inside(p)) out.push(X(p, q)); out.push(q); } else if (inside(p)) out.push(X(p, q)); } } return out; }
  const B = new Map(); tris.forEach((t, i) => { const k = t.a + '|' + Math.round(t.c / TOL); (B.get(k) || B.set(k, []).get(k)).push(i); });
  const pip = (pt, P) => { P = ccw(P); for (let i = 0; i < 3; i++) { const A = P[i], Q = P[(i + 1) % 3]; if ((Q[0] - A[0]) * (pt[1] - A[1]) - (Q[1] - A[1]) * (pt[0] - A[0]) < -1e-6) return false; } return true; };
  const agg = new Map(); let pairs = 0;
  for (const [k, L0] of B) {
    const [a, r] = k.split('|').map(Number), L = L0.concat(B.get(a + '|' + (r + 1)) || []);
    if (L.length < 2) continue;
    const grid = new Map(); L.forEach(i => { const t = tris[i]; const xs = t.p.map(q => q[0]), ys = t.p.map(q => q[1]); t.bb = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      for (let gx = Math.floor(t.bb[0]); gx <= Math.floor(t.bb[1]); gx++) for (let gy = Math.floor(t.bb[2]); gy <= Math.floor(t.bb[3]); gy++) { const gk = gx + ',' + gy; (grid.get(gk) || grid.set(gk, []).get(gk)).push(i); } });
    const seen = new Set();
    for (const cell of grid.values()) for (let x = 0; x < cell.length; x++) for (let y = x + 1; y < cell.length; y++) {
      const i = cell[x], j = cell[y], A = tris[i], C = tris[j]; if (A.mk === C.mk) continue; if (!!A.po !== !!C.po) continue; /* polygon offset settles a coplanar tie */ if (A.s && C.s && A.s !== C.s) continue; if (Math.abs(A.c - C.c) > TOL) continue;
      const pk = i < j ? i + ':' + j : j + ':' + i; if (seen.has(pk)) continue; seen.add(pk);
      if (A.bb[1] <= C.bb[0] || C.bb[1] <= A.bb[0] || A.bb[3] <= C.bb[2] || C.bb[3] <= A.bb[2]) continue;
      const P = clip(ccw(A.p), ccw(C.p)); if (P.length < 3) continue; const ar = Math.abs(area(P)); if (ar < 1e-4) continue;
      const cx = P.reduce((s, q) => s + q[0], 0) / P.length, cy = P.reduce((s, q) => s + q[1], 0) / P.length;
      // hidden: a flush opposite-facing face covers the overlap (abutting solid)
      const s = A.s || C.s; let hid = false; if (s) for (const kk of [a + '|' + r, a + '|' + (r + 1), a + '|' + (r - 1)]) for (const q of (B.get(kk) || [])) { const Q = tris[q]; if (Q.s === -s && Math.abs(Q.c - A.c) <= TOL && pip([cx, cy], Q.p)) { hid = true; break; } }
      if (hid) continue; pairs++;
      const w = [0, 0, 0]; w[a] = (A.c + C.c) / 2; w[(a + 1) % 3] = cx; w[(a + 2) % 3] = cy;
      const nm = [A.name + '#' + A.mk.slice(0, 14) + (A.po ? '@po' : ''), C.name + '#' + C.mk.slice(0, 14) + (C.po ? '@po' : '')].sort().join('  vs  '), gk = 'ax' + a + ' ' + nm;
      const g = agg.get(gk) || agg.set(gk, { k: gk, area: 0, n: 0, dz: 0, at: [] }).get(gk); g.area += ar; g.n++; g.dz = Math.max(g.dz, Math.abs(A.c - C.c)); if (g.at.length < 6) g.at.push(w.map(z => +z.toFixed(2)));
    }
  }
  const out = [...agg.values()].filter(g => g.area >= MINA).sort((x, y) => y.area - x.area);
  return { meshes, skipped, tris: tris.length, pairs, total: +out.reduce((s, g) => s + g.area, 0).toFixed(2), groups: out.map(g => ({ ...g, area: +g.area.toFixed(3), dz: +g.dz.toFixed(4) })) };
}})(${JSON.stringify(opts)})`; };
