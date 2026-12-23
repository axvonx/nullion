// touching-bodies check, page side; from F run: ideas/lib/touch-m.sh <set> [id,id]
// penetration between the separate units of a sketch (children of the stage, and anything marked detached)
import * as THREE from '../../three/three.module.min.js';
import { MODELS, W, H } from './kit.js';
const V = () => new THREE.Vector3(), { min, max, abs, sqrt, hypot } = Math;
function unitsOf(G) {
  let stage = G; while (stage.children.length === 1 && !stage.children[0].isMesh) stage = stage.children[0];
  const U = [];
  const meshes = (o, list, top) => { if (o !== top && o.userData.detached && !o.isMesh) { add(o); return; } if (o.isMesh) list.push(o); for (const c of o.children) meshes(c, list, top); };
  const add = (o) => { const u = { root: o, list: [] }; U.push(u); meshes(o, u.list, o); };
  stage.children.forEach(add);
  return U.filter((u) => u.list.length);
}
const cache = new WeakMap();
function info(g) { // triangles, surface samples (local) and params
  let c = cache.get(g); if (c) return c;
  const P = g.attributes.position, I = g.index, n = (I ? I.count : P.count) / 3, tri = [];
  for (let t = 0; t < n; t++) { const f = [0, 1, 2].map((k) => V().fromBufferAttribute(P, I ? I.getX(t * 3 + k) : t * 3 + k)); tri.push(f); }
  g.computeBoundingBox(); c = { tri, box: g.boundingBox }; cache.set(g, c); return c;
}
function samples(mesh, sp) { // surface points in local coords, spaced about sp in the world
  const sc = mesh.getWorldScale(V()), s = (abs(sc.x) + abs(sc.y) + abs(sc.z)) / 3, { tri } = info(mesh.geometry), out = [];
  const step = sp / max(s, 1e-3); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let carry = 0; const e1 = V(), e2 = V();
  for (const [a, b, c] of tri) { e1.subVectors(b, a); e2.subVectors(c, a); const area = e1.clone().cross(e2).length() / 2; carry += area / (step * step); while (carry >= 1) { carry--; let r = rnd(), q = rnd(); if (r + q > 1) { r = 1 - r; q = 1 - q; } out.push(a.clone().addScaledVector(e1, r).addScaledVector(e2, q)); } }
  const P = mesh.geometry.attributes.position, st = max(1, Math.floor(P.count / 80)); for (let j = 0; j < P.count; j += st) out.push(V().fromBufferAttribute(P, j));
  return out;
}
const curvePts = new WeakMap();
function depth(q, mesh, sc) { // q in mesh-local; returns how far inside (world units), <= 0 outside
  const g = mesh.geometry, p = g.parameters ?? {}, t = g.type, mn = min(sc.x, sc.y, sc.z);
  if (t === 'SphereGeometry' && (p.phiLength ?? 7) > 6 && (p.thetaLength ?? 4) > 3) { const n = q.length() / p.radius; return (1 - n) * p.radius * mn; }
  if (t === 'BoxGeometry') return min((p.width / 2 - abs(q.x)) * sc.x, (p.height / 2 - abs(q.y)) * sc.y, (p.depth / 2 - abs(q.z)) * sc.z);
  if ((t === 'CylinderGeometry' || t === 'ConeGeometry') && !p.openEnded) { const rb = t === 'ConeGeometry' ? p.radius : p.radiusBottom, rt = t === 'ConeGeometry' ? 0 : p.radiusTop, f = (q.y + p.height / 2) / p.height; if (f < 0 || f > 1) return -1; const r = rb + (rt - rb) * f; return min((r - hypot(q.x, q.z)) * min(sc.x, sc.z), (p.height / 2 - abs(q.y)) * sc.y); }
  if (t === 'TorusGeometry' && (p.arc ?? 7) > 6.2) return (p.tube - hypot(hypot(q.x, q.y) - p.radius, q.z)) * mn;
  if (t === 'TubeGeometry') { let c = curvePts.get(g); if (!c) { c = p.path.getSpacedPoints(60); curvePts.set(g, c); } let best = 1e9; const l = new THREE.Line3(), o = V(); for (let i = 1; i < c.length; i++) { l.set(c[i - 1], c[i]); l.closestPointToPoint(q, true, o); best = min(best, o.distanceTo(q)); } return (p.radius - best) * mn; }
  const { tri, box } = info(g); if (!box.containsPoint(q) || box.max.x - box.min.x < 1e-3 || box.max.y - box.min.y < 1e-3 || box.max.z - box.min.z < 1e-3) return -1;
  const ray = new THREE.Ray(q.clone(), V().set(0.5773, 0.5779, 0.5767).normalize()), hit = V(); let hits = 0, near = 1e9; const T = new THREE.Triangle(), cp = V();
  for (const [a, b, c] of tri) { if (ray.intersectTriangle(a, b, c, false, hit)) hits++; T.set(a, b, c); T.closestPointToPoint(q, cp); near = min(near, cp.distanceTo(q)); }
  return hits % 2 ? near * mn : -1;
}
const shown = (o, G) => { for (let q = o; q; q = q.parent) { if (!q.visible) return false; if (q === G) break; } return o.material.visible !== false && !(o.material.transparent && o.material.opacity < 0.5); };
const hex = (m) => '#' + m.material.color.getHexString();
window.pen = (id, T = 90) => {
  const [mk, half = 0.95] = MODELS[id], M = mk(), px = 120 / (2 * half); M.tick(0); M.G.updateMatrixWorld(true);
  const U = unitsOf(M.G), res = new Map(), sm = new Map();
  for (let f = 0; f < T; f++) {
    M.tick(f / T); M.G.updateMatrixWorld(true);
    const L = U.map((u) => { const ms = []; const box = new THREE.Box3(); for (const o of u.list) { if (!shown(o, M.G)) continue; const sc = o.getWorldScale(V()); sc.set(abs(sc.x), abs(sc.y), abs(sc.z)); if (min(sc.x, sc.y, sc.z) < 0.08) continue; const b = info(o.geometry).box.clone().applyMatrix4(o.matrixWorld); ms.push({ o, sc, b, inv: o.matrixWorld.clone().invert() }); box.union(b); } return { ms, box, c: box.getCenter(V()) }; });
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const A = L[i], B = L[j]; if (!A.ms.length || !B.ms.length || !A.box.intersectsBox(B.box)) continue;
      let worst = 0, what = null; const w = V(), q = V();
      for (const [X, Y] of [[A, B], [B, A]]) for (const a of X.ms) { const cand = Y.ms.filter((b) => b.b.intersectsBox(a.b)); if (!cand.length) continue; let s = sm.get(a.o); if (!s) sm.set(a.o, (s = samples(a.o, 0.045)));
        for (const p of s) { w.copy(p).applyMatrix4(a.o.matrixWorld); for (const b of cand) { if (!b.b.containsPoint(w)) continue; const d = depth(q.copy(w).applyMatrix4(b.inv), b.o, b.sc); if (d > worst) { worst = d; what = [a.o, b.o, w.toArray()]; } } } }
      const k = i + ',' + j; let r = res.get(k); if (!r) res.set(k, (r = { i, j, d: new Array(T).fill(0), best: 0 }));
      r.d[f] = worst * px; if (worst * px > r.best) { r.best = worst * px; r.f = f; r.cols = [hex(what[0]), hex(what[1])]; r.at = what[2].map((v) => +v.toFixed(2)); }
    }
  }
  const up = U.map((_, i) => i), find = (x) => { while (up[x] !== x) x = up[x]; return x; };
  for (const r of res.values()) if (r.d.filter((d) => d > 0.1).length >= 0.9 * T) up[find(r.i)] = find(r.j);
  const cp = new Map(), big = [];
  for (const r of res.values()) { if (r.best < 0.8) continue; const a = find(r.i), b = find(r.j);
    if (a === b) { const lo = min(...r.d); if (U[r.i].list.length >= 6 && U[r.j].list.length >= 6 && r.best >= 2.5) big.push({ i: r.i, j: r.j, px: +r.best.toFixed(1), lo: +lo.toFixed(1), u: +(r.f / T).toFixed(3) }); continue; }
    const k = min(a, b) + ',' + max(a, b); let c = cp.get(k); if (!c) cp.set(k, (c = { best: 0, f: new Set() })); r.d.forEach((d, f) => { if (d >= 0.8) c.f.add(f); }); if (r.best > c.best) Object.assign(c, { best: r.best, i: r.i, j: r.j, u: r.f / T, cols: r.cols }); }
  const pairs = [...cp.values()].map((c) => ({ i: c.i, j: c.j, px: +c.best.toFixed(1), frac: +(c.f.size / T).toFixed(2), u: +c.u.toFixed(3), cols: c.cols, fr: [...c.f].sort((a, b) => a - b).map((f) => +(f / T).toFixed(3)), n: [U[c.i].list.length, U[c.j].list.length] })).sort((a, b) => b.px - a.px);
  return { units: U.length, bodies: new Set(U.map((_, i) => find(i))).size, pairs, big: big.sort((a, b) => b.px - a.px).slice(0, 4) };
};
// evidence: the game's view, then the two units tinted red / yellow from the game's view, from above and from the front
window.look = (id, i, j, u) => {
  const [mk, half = 0.95, cy = 0.5, flat] = MODELS[id], M = mk(); for (let k = 0; k <= 0; k++) M.tick(u); M.G.updateMatrixWorld(true);
  const U = unitsOf(M.G), W2 = 300, H2 = 240;
  const R = window.R2 ?? (window.R2 = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })); R.setSize(W2, H2); R.setClearColor('#3c4258', 1);
  const out = document.createElement('canvas'); out.width = W2 * 3; out.height = H2; const g = out.getContext('2d');
  const shot = (yaw, pitch, k) => { const s = new THREE.Scene(); s.add(M.G, new THREE.AmbientLight('#8d95c0', 0.9)); const key = new THREE.DirectionalLight('#fff2dc', 2.6); key.position.set(2, 4, 3.5); s.add(key);
    const c = new THREE.OrthographicCamera(-half * W / H, half * W / H, half, -half, 0.1, 50); c.position.set(12 * Math.sin(yaw) * Math.cos(pitch), cy + 12 * Math.sin(pitch), 12 * Math.cos(yaw) * Math.cos(pitch)); c.lookAt(0, cy, 0); R.render(s, c); g.drawImage(R.domElement, k * W2, 0); };
  const y = flat ? -0.25 : 0.55, p = flat ? 0.12 : 0.32;   const paint = (u, c) => u.list.forEach((o) => { o.material = new THREE.MeshToonMaterial({ color: c, side: THREE.DoubleSide }); });
  U.forEach((v, k) => { if (k !== i && k !== j) paint(v, '#777b88'); }); paint(U[i], '#ff3b30'); paint(U[j], '#ffe14a');
  shot(y, p, 0); shot(y, 1.5, 1); shot(y - 1.1, 0.12, 2);
  g.fillStyle = '#fff'; g.font = '12px monospace'; g.fillText(`${id} u${u} ${i}-${j}`, 4, 12);
  return out.toDataURL('image/png');
};
// one row per view (game, tinted top, tinted side), one column per moment
window.close5 = (id, i, j, us) => {
  const [mk, half = 0.95, cy = 0.5, flat] = MODELS[id], W2 = 300, H2 = 240, out = document.createElement('canvas'); out.width = W2 * us.length; out.height = H2 * 3; const g = out.getContext('2d');
  const R = window.R2 ?? (window.R2 = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })); R.setSize(W2, H2); R.setClearColor('#3c4258', 1);
  const views = flat ? [[-0.25, 0.12], [0, 1.5], [-1.35, 0.12]] : [[0.55, 0.32], [0.55, 1.5], [-0.55, 0.12]];
  for (let row = 0; row < 3; row++) { const M = mk(), U = unitsOf(M.G); let painted = false;
    for (const [k, u] of us.entries()) { M.tick(u); M.G.updateMatrixWorld(true);
      if (row && !painted) { painted = true; const paint = (v, c) => v.list.forEach((o) => { o.material = new THREE.MeshToonMaterial({ color: c, side: THREE.DoubleSide }); }); U.forEach((v, n) => { if (n !== i && n !== j) paint(v, '#777b88'); }); paint(U[i], '#ff3b30'); paint(U[j], '#ffe14a'); }
      const s = new THREE.Scene(); s.add(M.G, new THREE.AmbientLight('#8d95c0', 0.9)); const key = new THREE.DirectionalLight('#fff2dc', 2.6); key.position.set(2, 4, 3.5); s.add(key);
      const [yaw, pitch] = views[row], c = new THREE.OrthographicCamera(-half * W / H, half * W / H, half, -half, 0.1, 50); c.position.set(12 * Math.sin(yaw) * Math.cos(pitch), cy + 12 * Math.sin(pitch), 12 * Math.cos(yaw) * Math.cos(pitch)); c.lookAt(0, cy, 0); R.render(s, c); g.drawImage(R.domElement, k * W2, row * H2);
      g.fillStyle = '#fff'; g.font = '12px monospace'; if (!row) g.fillText(`${id} u${u} ${i}-${j}`, k * W2 + 4, 12); } }
  return out.toDataURL('image/png');
};
