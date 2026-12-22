// rtl/c3t: the c3d sluice floor rebuilt in three.js (three/kit.js): the same plan, seen straight down through a long lens (so
// the raised gate blocks, rings and bollards show a sliver of their sides at the edges of the frame and nothing converges).
// The floor is one heightfield built from c3d's own plan (flags, coping, channel beds, gate blocks, the clock ring, the basin
// rim, bollards, sluice posts), the water a separate surface with a dark side under the north-west bank stepping to light on
// the south-east and dashes of light sliding along every channel (a texture scrolled along the flow), a faint key from the
// upper left casting the gate blocks' shadows, and every bollard lamp and every waiting float a small point light. The clock
// wheel turns a quarter turn at the tick. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, mat } = K;
const base = SCENES['rtl/c3d'], L = base.lib;
const { CH, TALL, LAMPS, SLUICES, WH, BASIN, floatsAt, wheelAngle, CYC, TAU0, build, shot, toS, leafD } = L;
const C0 = '#040c18', C1 = '#123866', C2 = '#3ab2e6', C3 = '#e4f8ff';
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 };
const BANDS = [
  { name: 'void', ramp: 'st', ramps: [[C0, C1]], cool: false },
  { name: 'st', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'water', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'ir', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'lamp', ramps: [[C1, C2, C3]], cool: false },
];
const HT = { AND: 0.9, OR: 0.9, NOT: 0.8, RING: 0.95, BASIN: 0.5, bollard: 1.0, post: 1.1 };
const UNIT = 10;                                              // plan px per scene metre
const fr = (v) => v - Math.floor(v);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'blueprint' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  // dashes along the flow: u along the flow (64 px a repeat), v across (16 rows for the 10 px of a channel); three lanes
  const streak = K.canvasTex(64, (x, y) => {
    const lane = y >> 2, row = y & 3; if (lane === 0 || lane === 3 || row === 0 || row === 3) return 0.7;
    const per = lane === 1 ? 64 : 32, a = (lane === 1 ? 6 : 20) + K.hash2(lane, 5) * 4, len = lane === 1 ? 16 : 10;
    const xx = ((x - a) % per + per) % per; return xx < len ? 4.5 : 0.6;
  }, { h: 16 });
  streak.minFilter = THREE.NearestFilter; streak.generateMipmaps = false; streak.needsUpdate = true;
  const joint = K.canvasTex(32, (x, y) => ((y % 8) === 0 || ((x + (y >> 3) * 5) % 16) === 0 ? 0.6 : 0.98 + (K.hash2(x >> 2, y >> 2) - 0.5) * 0.06));
  MT = {
    st: M('st', '#5a9ad0', { map: null }), top: M('st', '#7ab4e4'),
    water: M('water', '#3e84c6', { map: streak, phong: true, shininess: 90, specular: 0x2a5a8a }), pool: M('water', '#3e84c6', { phong: true, shininess: 90, specular: 0x2a5a8a }),
    ir: M('ir', '#4a80b4', { phong: true, shininess: 30, specular: 0x223a58 }),
    lamp: M('lamp', C3, { emissive: C3 }), foam: M('lamp', C3, { emissive: C3 }),
    ring: M('lamp', C3, { emissive: '#8cd0ff' }),
  };
  MT.st.vertexColors = true; MT.top.vertexColors = true; MT.water.vertexColors = true; MT.pool.vertexColors = true;
  for (const m of [MT.st, MT.top, MT.water, MT.pool]) m.needsUpdate = true;
}
const P3 = (X, Y) => [(X - 150) / UNIT, (Y - 85) / UNIT];       // plan px -> scene (x, z) with z toward the bottom of the plan
// ---- the floor and the water, from c3d's plan arrays ------------------------------------------------------------------------
function heightAt(X, Y, cls) {
  let h = cls === 3 ? 0.16 : cls === 0 ? 0 : -0.22, id = null;
  for (const T of TALL) { const b = T.box; if (X < b[0] || X > b[2] || Y < b[1] || Y > b[3]) continue; if (T.d(X, Y) > 0) { h = Math.max(h, HT[T.id] ?? 0.8); id = T.id; } }
  return [h, id];
}
function buildSurface(P) {
  const B = build(P), kz = 1 / P.k, N = W * H, hh = new Float32Array(N), ids = new Array(N);
  for (let i = 0; i < N; i++) { const [h, id] = heightAt(B.wx[i], B.wy[i], B.cl[i]); hh[i] = h; ids[i] = id; }
  const stone = { p: [], c: [], uv: [] }, water = { p: [], c: [], uv: [] }, pool = { p: [], c: [] };
  const quad = (o, x0, z0, x1, z1, y, col, uv) => { o.p.push(x0, y, z0, x0, y, z1, x1, y, z1, x0, y, z0, x1, y, z1, x1, y, z0); for (let k = 0; k < 6; k++) o.c.push(col[0], col[1], col[2]); if (uv) for (let k = 0; k < 6; k++) o.uv.push(uv[0], uv[1]); };
  const wall = (o, ax, az, bx, bz, y0, y1, col) => { o.p.push(ax, y0, az, ax, y1, az, bx, y1, bz, ax, y0, az, bx, y1, bz, bx, y0, bz); for (let k = 0; k < 6; k++) o.c.push(col[0], col[1], col[2]); };
  const g = (v) => [v, v, v];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, X = B.wx[i], Y = B.wy[i], cls = B.cl[i], [cx, cz] = P3(X, Y), hx = 0.5 * kz / UNIT, x0 = cx - hx, x1 = cx + hx, z0 = cz - hx, z1 = cz + hx;
    // water level sits just under the coping; the bed under it
    const tallHere = !!ids[i], isW = (cls === 1 || cls === 2) && !tallHere;
    if (isW) {
      let p;
      if (cls === 1) {
        const e = B.ed[i], l = B.lc[i], w = CH[B.chi[i] - 1].w / 2;
        p = 0.5 - 0.15 * l * (1 - e / w) * 1.3;
        if (e < 2 / P.k) p = l < -0.15 ? 0.95 : l > 0.3 ? 0.06 : 0.5;
        const s = B.fs[i], cr = B.cr[i];
        quad(water, x0, z0, x1, z1, -0.06, g(p * 0.8), [s / 64, (cr + 5) / 10 * 0.9999]);
      } else { p = 0.3; if (B.ed[i] < 1.2 / P.k + 0.2) p = 0.6; else if (B.ed[i] < 2.4 / P.k) p = 0.3; quad(pool, x0, z0, x1, z1, -0.06, g(p * 0.8)); }
      quad(stone, x0, z0, x1, z1, -0.22, g(0.2));
    } else {
      const h = hh[i], id = ids[i]; let p;
      if (id) { p = 0.46 + (K.hash2(Math.floor(X / 3), Math.floor(Y / 3)) - 0.5) * 0.06; if (id === 'BASIN') p = 0.4; if (id === 'AND' || id === 'OR' || id === 'NOT') { const row = Math.floor(Y / 5); if (fr(Y / 5) < 0.14 || fr((X + (row & 1) * 4) / 8) < 0.1) p -= 0.22; } if (id === 'bollard') p = 0.5; }
      else if (cls === 3) { p = 0.36 + (K.hash2(x >> 2, y >> 2) - 0.5) * 0.05; if (B.ed[i] > 1.6 / P.k) p = 0.3; }
      else { p = L.stoneTone(X, Y, { tex: true }); if (B.ed[i] < 5.5 / P.k) p -= 0.05 * (1 - B.ed[i] / (5.5 / P.k)); }
      quad(stone, x0, z0, x1, z1, h, g(clamp(p * (id ? 3.0 : cls === 3 ? 3.4 : 1.2), 0.05, 1.6)));
    }
    // vertical faces down to the lower neighbour (the coping's lit lip, the gate sides, the channel walls)
    const nb = [[1, 0, x1, z0, x1, z1], [-1, 0, x0, z1, x0, z0], [0, 1, x1, z1, x0, z1], [0, -1, x0, z0, x1, z0]];
    const top = isW ? -0.06 : hh[i];
    for (const [dx, dy, ax, az, bx, bz] of nb) {
      const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const j = yy * W + xx, jw = (B.cl[j] === 1 || B.cl[j] === 2) && !ids[j], tj = jw ? -0.06 : hh[j];
      if (isW) continue;
      if (tj < top - 0.001) wall(stone, ax, az, bx, bz, Math.max(tj, -0.22) - (jw ? 0.16 : 0), top, g(0.28));
    }
  }
  const geo = (o, uv) => { const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); gm.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3)); if (uv) gm.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); gm.computeVertexNormals(); return gm; };
  return { stone: geo(stone), water: geo(water, true), pool: geo(pool) };
}
// ---- one world per shot -----------------------------------------------------------------------------------------------------
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), anim = [], surf = buildSurface(P);
  const sm = (geo, m, shadow) => { const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; mesh.castShadow = shadow; return mesh; };
  scene.add(sm(surf.stone, MT.top, true), sm(surf.water, MT.water, false), sm(surf.pool, MT.pool, false));
  const wmesh = scene.children[1];
  anim.push((t, m) => { MT.water.map.offset.x = m ? -(t * 8) / 64 : 0; });
  // the clock wheel in its pit: hub, four paddles, a toothed ring; a pawl beside it
  const [wx, wz] = P3(WH.x, WH.y), wheel = new THREE.Group(); wheel.position.set(wx, 0.12, wz);
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const q = K.shadowed(new THREE.Mesh(geo, m)); q.position.set(x, y, z); g.add(q); return q; };
  add(wheel, new THREE.CylinderGeometry(0.36, 0.36, 0.5, 14), MT.ir, 0, 0.25, 0);
  for (let q = 0; q < 4; q++) { const arm = new THREE.Group(); arm.rotation.y = (q * Math.PI) / 2; add(arm, new THREE.BoxGeometry(1.1, 0.32, 0.3), MT.ir, 0.65, 0.2, 0); wheel.add(arm); }
  const ringG = new THREE.CylinderGeometry(0.72, 0.72, 0.2, 16, 1, true); add(wheel, ringG, MT.ir, 0, 0.12, 0).material.side = THREE.DoubleSide;
  for (let q = 0; q < 8; q++) { const a = (q * Math.PI) / 4, tooth = add(wheel, new THREE.BoxGeometry(0.2, 0.16, 0.14), MT.ir, Math.cos(a) * 0.78, 0.14, Math.sin(a) * 0.78); tooth.rotation.y = -a; }
  scene.add(wheel);
  { const [px, pz] = P3(WH.x - 5.5, WH.y - 12.5); const pawl = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.2), MT.ir)); pawl.position.set(px, 0.55, pz); scene.add(pawl); }
  anim.push((t, m) => { wheel.rotation.y = -wheelAngle(((m ? t : 0) + TAU0) % CYC); });
  // sluice leaves: iron boards across the channels
  for (const s of SLUICES) { const [lx, lz] = P3(...s.at), hw = (s.ch === 'Clk' ? 3.2 : 4.4) / UNIT; const leaf = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(s.vert ? hw * 2 : 0.18, 0.55, s.vert ? 0.18 : hw * 2), MT.ir)); leaf.position.set(lx, 0.2, lz); scene.add(leaf); }
  // lamps: a bollard cap and a point light at each
  for (const [x, y] of LAMPS) {
    const [lx, lz] = P3(x, y); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.lamp); cap.position.set(lx, 1.2, lz); scene.add(cap);
    const pl = new THREE.PointLight(0xcfe8ff, 3.6, 2.6, 1.6); pl.position.set(lx, 1.1, lz); scene.add(pl);
  }
  // floats: a lit buoy with a ring; each carries a small light while it is on the water
  const floats = [];
  for (let n = 0; n < 7; n++) {
    const g = new THREE.Group(), buoy = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 10), MT.lamp), ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 4, 16), MT.foam); ring.rotation.x = Math.PI / 2; ring.position.y = -0.02;
    buoy.position.y = 0.02; const pl = new THREE.PointLight(0xdff2ff, 0.7, 1.4, 1.6); pl.position.y = 0.4; g.add(buoy, ring, pl); scene.add(g); floats.push({ g, pl, ring });
  }
  anim.push((t, m) => {
    const tau = ((m ? t : 0) + TAU0) % CYC, list = floatsAt(tau);
    floats.forEach((f, n) => {
      const q = list[n]; f.g.visible = !!q; if (!q) return; const [fx, fz] = P3(q.x, q.y); f.g.position.set(fx, -0.02 + 0.015 * Math.sin((m ? t : 0) * 2.2 + n), fz); f.ring.scale.setScalar(q.waiting && m ? 1 + 0.06 * Math.sin(t * 2.2 + n) : 1);
    });
  });
  // the key: faint, from the upper left, throwing the gate blocks' shadows toward the lower right
  K.sun(scene, { toSun: [-0.55, 0.62, 0.55], colour: 0xbcd8f4, intensity: 1.1, centre: [0, 0, 0], size: 17, depth: 40, mapSize: 2048, bias: -0.0006, normalBias: 0.01 });
  scene.add(new THREE.HemisphereLight(0x8cb4e0, 0x10264a, 0.55));
  // the camera: straight down through a long lens
  const D = 45 / P.k, cam = new THREE.PerspectiveCamera(), [cxp, czp] = P3(P.cx, P.cy);
  cam.fov = (2 * Math.atan(8.5 / 45) * 180) / Math.PI; cam.aspect = 300 / 170; cam.near = 5; cam.far = 120;
  cam.position.set(cxp, D, czp); cam.up.set(0, 0, -1); cam.lookAt(cxp, 0, czp); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const w = { scene, cam, update: (t, m) => { for (const a of anim) a(t, m); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), on = fl.motion !== false;
  w.update(on ? t : 0, on);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.015, edge: 0.4, crease: 0.15, ao: 0.35 });
}
const ko = (P, X0, Y0, X1, Y1) => { const [a, b] = toS(P, X0, Y0), [c, d] = toS(P, X1, Y1), x0 = Math.max(0, Math.floor(a)), y0 = Math.max(0, Math.floor(b)), x1 = Math.min(W, Math.ceil(c)), y1 = Math.min(H, Math.ceil(d)); return x1 > x0 && y1 > y0 ? [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }] : []; };
SCENES['rtl/c3t'] = {
  title: 'RTL: the sluice floor, plan view (three.js)',
  name: 'The sluice floor: textured (three.js)',
  card: 'NEW (three.js): the same plan as C3D, straight down through a long lens: a flooded stone floor drawn like a circuit, the channels the wires and the gates stone blocks in the AND, OR and NOT outlines, a sluice and a waiting lit float on every input, the stone clock wheel stepping a quarter turn into a holding basin. The gate blocks, the clock ring and the bollards are raised and throw real shadows from a faint key at the upper left; each bollard lamp and each float is a small point light; the water is a darker surface under the coping with dashes of light scrolling along the flow.',
  layer: 'rtl', mode: 'blueprint', customPal: null,
  s2: base.s2,
  ramps: base.ramps,
  takes: base.takes.map((t) => ({ ...t, id: 'E' + t.id })),
  thumbs: base.thumbs,
  pick: base.pick,
  pickWhy: 'Same as C3D, so the two renderers can be compared shot for shot.',
  landed: {
    EP1: 'yes: straight-down plan, channels as ribbons and gates as flat outlines, no horizon and no vanishing point.',
    EP2: 'yes: a D-shaped AND block, a shield-shaped OR block and a triangle with a bubble for NOT, channels running under them.',
    EP3: 'partly: a sluice leaf with two posts and a lit float waiting sit on every input, but the leaves are small at 75 px.',
    EP4: 'yes: a round chamber with a four-paddle toothed wheel steps a quarter turn into a square basin holding a lit float.',
    EP5: 'yes: ten bollard lamps with short pools at the junctions, the floor falling dark between them.',
    EP6: 'partly: dark water inside a pale coping with a lit edge and sliding dashes; reads as channels, the dashes are faint.',
    EP7: 'yes: square flagstones with joints and darker flags, coursed gate blocks, damp stone beside the water.',
    EP8: 'yes: stone on the dark blues, water darkest with pale dashes, floats, lamp caps and lit edges on the pale blue.',
    EP9: 'yes: floats wait at the gates, the wheel steps once per 40 s round and the latched float stays in the basin.'
  },
  render(F, fl, P0) {
    const P = shot(P0);
    const keepOut = [...ko(P, WH.x - 19, WH.y - 19, WH.x + 19, WH.y + 19), ...ko(P, BASIN.x0 - 2, BASIN.y0 - 2, BASIN.x1 + 2, BASIN.y1 + 2)];
    return { L: { amb: 0.3, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, keepOut, notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
