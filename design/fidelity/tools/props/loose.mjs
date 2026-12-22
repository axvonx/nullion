// loose.mjs <page.html> [layers comma] : every critter species, every individual, 24 moments over 24 s: every visible mesh must
// touch the rest of its model (surfaces cross, or come within 1% of the model's size). Prints each loose part with its gap.
// BREAK=1 moves one part away first: the test must then fail. Exit 1 on a loose part, an error, or a layer with no critter.
import { open } from './cdp.mjs';
const [page, only] = process.argv.slice(2);
const DETACHED = ['crit-jit', 'crit-demon']; // species with parts apart on purpose (userData.detached): the JIT ember's trailing spark (as in the game's sprite), the Maxwell demon's splash
const P = await open(page); let fail = 0;
try {
  await P.ev(`(window.SP_DRAIN(), 1)`);
  const ids = JSON.parse(await P.ev(`JSON.stringify(Object.entries(P3.defs).filter(([, d]) => d.mount === 'roam').map(([id, d]) => [id, d.layer]))`));
  const layers = only ? only.split(',') : [...new Set(ids.map((x) => x[1]))];
  for (const l of layers) if (!ids.some((x) => x[1] === l)) { console.log(l, 'NO CRITTER'); fail = 1; }
  for (const [id, layer] of ids.filter((x) => layers.includes(x[1]))) {
    await P.ev(`(document.querySelector('#sp-${layer} figure[data-id="${id}"]').click(), 1)`);
    const r = JSON.parse(await P.ev(`(() => {
      const d = P3.defs['${id}'], kit = P3.kits['${layer}']; if (!kit) return JSON.stringify({ err: 'no kit' });
      const { K, PAL, R } = kit, THREE = K.THREE, V3 = THREE.Vector3;
      const M = (name, o = {}) => { const m = K.mat(PAL.band(name), o.colour ?? R[name][0], o); m.side = THREE.DoubleSide; return m; };
      const tris = (m) => { const g = m.geometry, p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, v = [], T = [];
        for (let i = 0; i < p.count; i++) v.push(new V3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld));
        for (let i = 0; i + 2 < n; i += 3) T.push(new THREE.Triangle(v[ix ? ix.getX(i) : i], v[ix ? ix.getX(i + 1) : i + 1], v[ix ? ix.getX(i + 2) : i + 2])); return { v, T }; };
      const c = new V3(), ray = new THREE.Ray(), e = new V3(), hit = new V3();
      const cross = (A, B) => { for (const t of A.T) for (const [p, q] of [[t.a, t.b], [t.b, t.c], [t.c, t.a]]) { const L = e.subVectors(q, p).length(); if (L < 1e-9) continue; ray.set(p, e.clone().divideScalar(L));
        for (const u of B.T) { const h = ray.intersectTriangle(u.a, u.b, u.c, false, hit); if (h && h.distanceTo(p) <= L) return true; } } return false; };
      const inside = (A, B) => { ray.set(A.v[0], new V3(0.5377, 0.6412, 0.5466).normalize()); let n = 0; for (const u of B.T) if (ray.intersectTriangle(u.a, u.b, u.c, false, hit)) n++; return n % 2 === 1; };
      const gap = (A, B, lim) => { let g = Infinity; for (const [X, Y] of [[A, B], [B, A]]) for (const p of X.v) for (const u of Y.T) { u.closestPointToPoint(p, c); const q = c.distanceTo(p); if (q < g) { g = q; if (g <= lim) return g; } } return g; };
      const out = { n: 0, parts: 0, inst: 0, bad: {} };
      for (let k = 0; k < (d.count ?? 1); k++) { const got = d.build({ K, THREE, M, V: K.V, k }), G = got.obj; out.n++;
        for (let s = 0; s < 24; s++) { const t = s * 1.0417 + 0.13; got.tick?.(t);
          if (${process.env.BREAK ? 1 : 0}) { const ms = G.getObjectsByProperty('isMesh', true); ms[ms.length - 1].position.y += 9; }
          G.updateMatrixWorld(true);
          const vis = []; (function w(o) { if (!o.visible) return; if (o.isInstancedMesh) out.inst++; else if (o.isMesh && o.userData.detached) out.apart = 1; else if (o.isMesh) vis.push(o); o.children.forEach(w); })(G);
          const size = new THREE.Box3().setFromObject(G).getSize(new V3()).length(), lim = size * 0.01, X = vis.map((m) => ({ ...tris(m), b: new THREE.Box3().setFromObject(m, true) }));
          out.parts = Math.max(out.parts, vis.length);
          const touch = (a, b) => X[a].b.clone().expandByScalar(lim).intersectsBox(X[b].b) && (cross(X[a], X[b]) || cross(X[b], X[a]) || inside(X[a], X[b]) || inside(X[b], X[a]) || gap(X[a], X[b], lim) <= lim);
          if (!X.length) continue; // wholly gone at this moment (the demon under the disk)
          let big = 0; X.forEach((x, i) => { if (x.b.getSize(new V3()).length() > X[big].b.getSize(new V3()).length()) big = i; });
          const seen = new Set([big]), todo = [big]; while (todo.length) { const i = todo.pop(); for (let j = 0; j < X.length; j++) if (!seen.has(j) && touch(i, j)) { seen.add(j); todo.push(j); } }
          for (let j = 0; j < X.length; j++) if (!seen.has(j)) { const key = k + '/' + j; if (!out.bad[key]) { let g = Infinity; for (const i of seen) g = Math.min(g, gap(X[i], X[j], 0)); out.bad[key] = { t: +t.toFixed(1), pct: +(100 * g / size).toFixed(1), times: 0 }; } out.bad[key].times++; } } }
      return JSON.stringify(out); })()`));
    if (r.apart && !DETACHED.includes(id)) { console.log(layer, id, 'marks parts as detached but is not on the list'); fail = 1; }
    if (r.err || r.inst || Object.keys(r.bad).length) fail = 1;
    console.log(layer, id, r.err ?? `${r.n} x ${r.parts} parts${r.inst ? ' INSTANCED NOT TESTED' : ''}`, r.bad && Object.keys(r.bad).length ? 'LOOSE ' + JSON.stringify(r.bad).slice(0, 600) : 'ok');
  }
  if (P.errs.length) { console.log('errors', P.errs.slice(0, 3)); fail = 1; }
} finally { await P.close(); }
process.exit(fail);
