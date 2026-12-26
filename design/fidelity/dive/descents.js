// descents.js: ways down into a room (owner, 2026-12-24: "ideas like going underground … unwinding further does have an
// implication of going down"). The camera itself sinks from high above the approved view, past things built in the room's
// own 3D scene in its own colours, to exactly the approved eye. Loaded into a layer's page by the dive (src/debug/world3d.ts),
// then that room's own ways (ways/<room>.js);
// three/kit.js frame() asks SP_STAGE before it draws. Nothing here is on the page unless SP_DESCENT is set.
// Units: rows of the 300 x 170 picture at `D` metres before the eye; x 0..300 is the picture, y up from the approved eye's axis.
{
const K = window.SP_T3, { THREE, hash2, tnoise } = K, TAU = Math.PI * 2;
const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, part = (t, a, b) => cl((t - a) / (b - a));
const STUFF = {}, WAYS = {}; // filled by dive/ways/<room>.js through SP_ADD
let TX = null;
const tex = () => (TX ??= {
  brick: K.canvasTex(64, (x, y) => { const r = y >> 3, u = (x + (r & 1 ? 8 : 0)) % 16; if (y % 8 === 0 || u === 0) return 0.38; return 0.72 + (hash2((x + (r & 1 ? 8 : 0)) >> 4, r) - 0.5) * 0.45 - (hash2(x * 5, y * 3) > 0.95 ? 0.25 : 0) - 0.35 * Math.max(0, tnoise(x / 9, y / 13, 64 / 9) - 0.55); }),
  stone: K.canvasTex(64, (x, y) => { const r = y >> 4, u = (x + (r & 1 ? 16 : 0)) % 32; return (y % 16 === 0 || u === 0 ? 0.45 : 0.75 + (hash2((x + (r & 1 ? 16 : 0)) >> 5, r) - 0.5) * 0.25 + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.3); }),
  earth: K.canvasTex(64, (x, y) => 0.62 + (tnoise(x / 8, y / 4, 8) - 0.5) * 0.55 + (hash2(x >> 1, y >> 1) > 0.93 ? 0.4 : 0) - (hash2(x * 3, y * 7) > 0.93 ? 0.3 : 0)),
  plate: K.canvasTex(64, (x, y) => 0.75 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.4 - 0.4 * Math.max(0, tnoise(x / 2, y / 16, 32) - 0.55) - (hash2(x * 3, y * 11) > 0.975 ? 0.3 : 0)),
  wood: K.canvasTex(64, (x, y) => (y % 16 === 0 ? 0.35 : 0.75 + (hash2(y, 5 + (y >> 4)) - 0.5) * 0.3 + (tnoise(x / 16, y / 2, 32) - 0.5) * 0.25)),
  cast: K.canvasTex(64, (x, y) => 0.8 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.35 - (hash2(x * 3, y * 11) > 0.97 ? 0.22 : 0)),
  rock: K.canvasTex(64, (x, y) => 0.65 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.7 + (tnoise(x / 3.2, y / 3.2, 20) - 0.5) * 0.35),
});
// ---- the kit: every builder puts its meshes in `c.g`, in picture units --------------------------------------------------
function kit(g, layer, pal) {
  const S = STUFF[layer], made = new Map(), T = tex();
  const m = (stuff, map, glow) => { const k = stuff + map + glow; if (!made.has(k)) { const [band, col] = S[stuff] ?? (() => { throw new Error(`descents: ${layer} has no ${stuff}`); })(); made.set(k, K.mat(pal.band(band), col, { map: map ? T[map] : null, ...(glow ? { emissive: col } : {}) })); } return made.get(k); };
  const put = (geo, mat, x, y, z) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, -z); q.receiveShadow = false; g.add(q); return q; };
  const box = (x0, x1, y0, y1, z0, z1, mat, uv = 64) => { const b = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); b.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); K.worldUV(b, uv, uv); const q = new THREE.Mesh(b, mat); g.add(q); return q; };
  const lots = (geo, mat, list) => { const I = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, sx, sy = sx, sz = sx, r = 0, rx = 0], i) => { o.position.set(x, y, -z); o.scale.set(sx, sy, sz); o.rotation.set(rx, 0, r); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; g.add(I); return I; };
  const HEAD = new THREE.SphereGeometry(1, 7, 5), CYL = new THREE.CylinderGeometry(1, 1, 1, 12), ROCK = new THREE.DodecahedronGeometry(1, 0), BALL = new THREE.IcosahedronGeometry(1, 2);
  const c = { g, m, put, box, lots, HEAD, CYL, ROCK, BALL, lamps: [], moving: [],
    rivets: (list, mat = m('iron')) => lots(HEAD, mat, list.map(([x, y, z, r = 1.6]) => [x, y, z, r, r, r * 0.7])),
    pipeX: (y, z, r, mat, x0 = -90, x1 = 390) => { const q = put(new THREE.CylinderGeometry(r, r, x1 - x0, 14), mat, (x0 + x1) / 2, y, z); q.rotation.z = Math.PI / 2; for (let x = x0 + 40; x < x1; x += 96) { const f = put(new THREE.CylinderGeometry(r * 1.3, r * 1.3, r * 0.7, 14), mat, x, y, z); f.rotation.z = Math.PI / 2; } return q; },
    pipeY: (x, z, r, mat, y0, y1) => { put(new THREE.CylinderGeometry(r, r, y1 - y0, 14), mat, x, (y0 + y1) / 2, z); const L = []; for (let y = y0 + 30; y < y1; y += 84) L.push([x, y, z, r * 1.35, r * 0.8, r * 1.35]); if (L.length) lots(CYL, mat, L); },
    lamp: (x, y, z = -14) => { put(BALL, m('lamp', '', 1), x, y, z).scale.setScalar(5); box(x - 7, x + 7, y + 5, y + 9, z - 6, z + 8, m('dark')); box(x - 1.5, x + 1.5, y + 9, y + 12, z, z + 16, m('dark')); lots(CYL, m('dark'), [0, 1, 2, 3].map((i) => [x + Math.cos(i * TAU / 4 + 0.4) * 6.5, y, z + Math.sin(i * TAU / 4 + 0.4) * 6.5, 0.7, 13, 0.7])); c.lamps.push([x, y - 3, z - 10]); },
    gear: (x, y, z, r, n, mat, speed, t = 12) => { const s = new THREE.Shape(), th = r * 0.13; for (let i = 0; i < n; i++) for (const [da, rr] of [[-0.27, r - th], [-0.15, r + th * 0.6], [0.15, r + th * 0.6], [0.27, r - th]]) { const a = ((i + da) / n) * TAU, p = [Math.cos(a) * rr, Math.sin(a) * rr]; if (i || da !== -0.27) s.lineTo(...p); else s.moveTo(...p); } s.closePath();
      for (let k = 0; k < 6; k++) { const a = ((k + 0.5) / 6) * TAU, h = new THREE.Path(); h.absarc(Math.cos(a) * r * 0.52, Math.sin(a) * r * 0.52, r * 0.19, 0, TAU, true); s.holes.push(h); }
      const G = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: r * 0.018, bevelThickness: r * 0.018, bevelSegments: 1, curveSegments: 8 }); G.translate(0, 0, -t / 2); K.worldUV(G, 64, 64); const q = put(G, mat, x, y, z), hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.17, r * 0.2, t * 2, 12), mat); hub.rotation.x = Math.PI / 2; q.add(hub); c.moving.push((t_) => { q.rotation.z = t_ * speed; }); return q; },
    // broken ground: lumps set into the cut
    lumps: (y0, y1, n, seed, mat, size = 11, z = 3) => lots(ROCK, mat, Array.from({ length: n }, (_, i) => { const r = size * (0.4 + hash2(i, seed) * 0.9); return [-80 + hash2(i, seed + 1) * 460, y0 + hash2(i, seed + 2) * (y1 - y0), z, r * 1.3, r * 0.8, r * 0.7, hash2(i, seed + 3) * 3, hash2(i, seed + 4) * 3]; })),
    // where one bed meets the next: a torn edge of the upper one hanging over the lower, and a row of flints along it
    seam: (y, mat, seed, stones = m('stone'), amp = 9, z = 0) => { const e = (x) => (tnoise(x / 46 + seed * 3, seed, 64) - 0.5) * amp * 2.6 + (hash2(x >> 3, seed) - 0.5) * amp * 0.5, h = new THREE.Shape(); h.moveTo(-90, y + amp * 2); for (let x = -90; x <= 390; x += 6) h.lineTo(x, y + e(x + 90)); h.lineTo(390, y + amp * 2); h.closePath();
      const G = new THREE.ExtrudeGeometry(h, { depth: 6, bevelEnabled: false }); G.translate(0, 0, -3); K.worldUV(G, 64, 64); put(G, mat, 0, 0, z); const L = []; for (let i = 0, x = -84; x < 390; i++) { const q = 2.5 + hash2(i, seed + 7) ** 2 * 7; if (hash2(i, seed + 8) > 0.25) L.push([x, y - 5 + e(x + 90) - hash2(i, seed + 9) * 5, z - 2, q * 1.4, q * 0.8, q, hash2(i, seed) * 3, hash2(i, seed + 2) * 3]); x += 7 + q * 2.4; } lots(ROCK, stones, L); },
    rope: (x, z, y0, y1, r = 1.4, mat = m('wood')) => { const q = put(CYL, mat, x, (y0 + y1) / 2, z); q.scale.set(r, y1 - y0, r); return q; },
    beam: (xa, ya, xb, yb, z, w, mat) => { const l = Math.hypot(xb - xa, yb - ya), G = new THREE.BoxGeometry(l, w, w); K.worldUV(G, 64, 64); const q = put(G, mat, (xa + xb) / 2, (ya + yb) / 2, z); q.rotation.z = Math.atan2(yb - ya, xb - xa); return q; },
  };
  return c;
}
const run = (x0, x1, y, z, step = 16, r = 1.6) => Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, i) => [x0 + i * step, y, z, r]);
const X0 = -90, X1 = 390;
// ---- the ways down: `open`: the row where the built part ends and the room begins; `top`: where the room above rests on it ----
const pavement = (c, y) => { c.box(X0, X1, y - 9, y, -8, 60, c.m('dark', 'plate')); c.box(X0, X1, y - 22, y - 9, -4, 60, c.m('stone', 'stone')); };
// ---- the stage: one group a way, in the room's scene, built when first asked for -------------------------------------------
const sets = new WeakMap(), PART = new WeakMap(), nudge = { x: 0, y: 0, z: 0 };
/** A build in steps, each with the upright picture's camera as it was when the build was asked for: between two steps the camera is put back. */
function* framed(steps, phone, cam) {
  const seen = phone && { ...phone, camera: cam };
  for (;;) { const had = window.SP_PHONE; if (seen) window.SP_PHONE = seen; let q; try { q = steps.next(); } finally { if (seen) window.SP_PHONE = had; } if (q.done) return; yield; }
}
window.SP_WAYS = {}; // what there is: { '<room>/<way>': { name, seconds } }
window.SP_WAYS_KIT = { K, THREE, hash2, tnoise, TAU, cl, sm, part, kit, run, X0, X1, pavement };
// SP_ADD(room, stuff, ways). stuff: how the room's picture lies ({ vx, vy, f } as in its pinhole camera), the distance D (metres) at which one
// unit is one picture row, the lamps' colour `light` and strength `bright`, the soft light at the eye `soft` and `haze`, and for each stuff the
// builders ask for: [a band of the room's palette, its colour under full light].
// ways: { id: { name, seconds, open, top, ease, hole?, until?, hang?, build(c, w) } }.
window.SP_ADD = (room, stuff, ways) => { STUFF[room] = stuff; for (const [id, w] of Object.entries(ways)) { WAYS[`${room}/${id}`] = w; SP_WAYS[`${room}/${id}`] = { name: w.name, seconds: w.seconds }; } };
window.SP_STAGE = (scene, cam, pal) => {
  window.SP_LEFT = 0; let S = sets.get(scene); const ask = window.SP_DESCENT; if (!S && !ask) return null; if (!S) sets.set(scene, (S = new Map()));
  for (const s of S.values()) { s.root.visible = false; for (const [m, was] of s.roof ?? []) m.visible = was; } if (!ask) return null;
  const w = WAYS[ask.name], layer = ask.name.split('/')[0], F = STUFF[layer]; if (!w) throw new Error(`descents: no way down called ${ask.name}`);
  // the phone's upright shot looks through another lens (phone.js): the built part turns with it, its middle column under the cursor
  const phone = globalThis.SP_PHONE, key = ask.name + (phone ? ' phone' : ''), E = cam.projectionMatrix.elements, f = phone ? (E[5] * phone.h) / 2 : F.f, vx = phone ? (phone.w / 2) * (1 - E[8]) : F.vx, vy = phone ? (phone.h / 2) * (1 + E[9]) : F.vy, tall = phone ? phone.h : 170, mid = phone ? 150 + ((vx - phone.w / 2) * F.f) / f : F.vx;
  let s = S.get(key);
  for (const o of S.values()) if (o !== s) o.root.removeFromParent(); else if (!o.root.parent) scene.add(o.root); // a window turned upright and back: a way that looks through the room for its roof must not find the other framing's set
  if (!s) { const part = PART.get(scene) ?? PART.set(scene, new Map()).get(scene); let b = part.get(key);
    if (!b) { const root = new THREE.Group(), g = new THREE.Group(), k = F.D / F.f; root.position.copy(cam.position); if (phone) root.quaternion.copy(cam.quaternion); g.scale.setScalar(k); g.position.set(-mid * k, 0, -F.D); root.add(g); const c = kit(g, layer, pal); c.pal = pal; c.way = []; part.set(key, (b = { root, c, k })); }
    // in the game a build is packed as a generator (scripts/world3d/steps.mjs): it may stop here, and until it is done nothing of it is in the scene
    if (w.build.constructor.name === 'GeneratorFunction') K.inParts(b, [key], () => framed(w.build(b.c, w), phone, phone && phone.camera.clone())); else w.build(b.c, w);
    part.delete(key); const { root, c, k } = b;
    const lights = [0, 1, 2].map(() => { const l = new THREE.PointLight(F.light, 0, 4.2, 1.6); root.add(l); return l; }), soft = new THREE.PointLight(F.soft, 0, 9, 1.2); root.add(soft); scene.add(root); s = { root, c, lights, soft, k }; S.set(key, s); }
  const start = w.top + ((tall - vy) * F.f) / f, t = cl(ask.t), glide = 1 - (1 - t) ** 2.1, fall = start * (1 - (glide * (1 - w.ease) + sm(t) * w.ease));
  // rows still to sink; `hang`: come to rest above something, look down at it, drop through
  const h = w.hang, e = h ? (t < 0.38 ? h + (start - h) * (1 - sm(t / 0.38) * 0.35 - (1 - (1 - t / 0.38) ** 2) * 0.65) : (h - 10 * part(t, 0.38, 0.56)) * (1 - (t < 0.56 ? 0 : sm(part(t, 0.56, 1)) * 0.6 + (1 - (1 - part(t, 0.56, 1)) ** 2) * 0.4))) : fall;
  if (h) window.SP_DOWN = 78 * sm(part(t, 0.24, 0.42)) * (1 - sm(part(t, 0.56, 0.8)));
  if (w.hole) { // the room's roof is open under the shaft for as long as the eye is above it
    s.roof ??= (() => { const L = [], b = new THREE.Box3(), x = cam.position.x, z = cam.position.z; scene.updateMatrixWorld(); scene.traverse((m) => { if (!m.isMesh || m.isInstancedMesh) return; for (let q = m; q; q = q.parent) if (q === s.root) return; b.setFromObject(m); if (b.min.y > w.hole && b.min.x < x && b.max.x > x && b.min.z < z && b.max.z > z - 4.2) L.push([m, m.visible]); }); if (!L.length) throw new Error('descents: no roof found to open'); return L; })();
    const above = e * s.k + cam.position.y > w.until; for (const [m, was] of s.roof) m.visible = was && !above;
    s.wall ??= (() => { const q = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), s.c.m('dark')); q.position.z = -Math.min(cam.far * 0.9, 60); s.root.add(q); return q; })(); s.wall.visible = above; // dark, not sky, behind the open roof
  }
  s.root.visible = true; for (const f of s.c.moving) f(t * w.seconds); for (const f of s.c.way) f({ t, e });
  const near = s.c.lamps.map((p) => [Math.abs(p[1] - e), p]).sort((a, b) => a[0] - b[0]), gone = sm(part(t, 0.72, 0.97));
  s.lights.forEach((l, i) => { const p = near[i]?.[1]; l.intensity = p ? F.bright * (1 - gone) * cl(1.6 - near[i][0] / 260) : 0; if (p) l.position.set((p[0] - mid) * s.k, p[1] * s.k, -F.D - p[2] * s.k); });
  s.soft.position.set(0, e * s.k + 0.25, -0.2); s.soft.intensity = F.haze * (1 - gone);
  window.SP_GONE = ((start - e) * f * 170) / (F.f * tall); window.SP_LEFT = e; nudge.y = e * s.k; return nudge; // SP_LEFT: picture rows still to sink, for a scene that paints on its frame
};
}
