// cmos/x3t (version X, "the descent"): band 6, mineral and crystal. A quarry bench inside the mountain: one great saw-cut
// face of rock whose strata ARE a CMOS inverter in section, three.js (three/kit.js). Left half: violet p-substrate with two teal
// n+ wells, a pale oxide skin, an orange copper gate; right half: a teal n-well with two violet p+ wells and its own gate. A
// copper via from each well, a shared output bar, an input bar over both gates. Every few seconds the input flips: the
// gate on one side charges (copper glows), its channel (a thin trench between the wells) fills with teal quartz-light and
// glints run source to drain; the other side goes dark. Light comes from inside the stone, plus a few crystals in the walls.
// Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, V, box, boxes, mat } = K;
const { ink: iK, violet: vV, teal: tT, orange: oO, cream: wW } = SP_PAL['wafer-muted'];
const ZF = 7;                                          // the cut face
const CYC = 8, FADE = 0.5;                             // seconds per inversion half-cycle pair; ramp
const R = {
  bg: [iK[0], iK[1]], rock: [iK[1], vV[0], vV[1], vV[2], vV[3], vV[4]], deep: [iK[0], iK[1], vV[0], vV[1], vV[2]],
  nwell: [tT[0], tT[1], tT[2], tT[3], tT[4]], quartz: [tT[1], tT[2], tT[3], tT[4], wW[2]], copper: [oO[0], oO[1], oO[2], oO[3], oO[4]],
  cream: [vV[2], wW[0], wW[1], wW[2]], lamp: [tT[3], tT[4], wW[2]], floor: [iK[1], vV[0], vV[1], vV[2], oO[0]],
};
const BANDS = [{ name: 'bg', ramps: [R.bg], cool: false }, ...Object.keys(R).filter((n) => n !== 'bg').map((n) => ({ name: n, ramps: [R[n]], cool: false }))];
let PAL = null, MT = null;
const h2 = K.hash2, tn = K.tnoise;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'wafer-muted' });
  const B = (n) => PAL.band(n), M = (b, c, o) => mat(B(b), c, o);
  // bedded rock: horizontal beds of slightly different tone, a few darker seams, calm grain
  const bed = (seed, drill) => K.canvasTex(128, (x, y) => {
    const row = Math.floor(y / 14 + seed), t = 0.88 + (h2(row, seed + 3) - 0.5) * 0.16, n = tn(x / 24 + seed, y / 10, 5) - 0.5;
    let v = t + n * 0.1 + (h2(x, y) - 0.5) * 0.05;
    if (y % 14 < 1) v *= 0.72;
    if (drill && x % 32 < 2 && y % 64 > 6 && y % 64 < 52) v *= 0.55;                        // feather-and-wedge drill marks
    return v;
  });
  const courses = K.canvasTex(64, (x, y) => { const r = y >> 4, u = (x + (r & 1) * 16) % 32; return y % 16 < 1 || u < 1 ? 0.62 : 0.92 + (h2(Math.floor((x + (r & 1) * 16) / 32), r) - 0.5) * 0.1; });
  const flags = K.canvasTex(64, (x, y) => { if (x % 32 < 2 || y % 32 < 2) return 0.55; return 0.88 + (tn(x / 12, y / 12, 5) - 0.5) * 0.14 + (h2(x, y) - 0.5) * 0.06; });
  const copper = K.canvasTex(32, (x, y) => ((y & 7) === 0 ? 0.78 : 0.94 + (tn(x / 6, y / 6, 5) - 0.5) * 0.1));
  const grain = K.canvasTex(64, (x, y) => 0.9 + (tn(x / 14, y / 14, 4) - 0.5) * 0.16 + (h2(x, y) - 0.5) * 0.05);
  MT = {
    sub: M('rock', '#c8aad4', { map: bed(1, true) }), fill: M('cream', '#d8cce0', { map: courses }), deepB: M('deep', '#a88cc0', { map: bed(11, false) }), ore: M('copper', '#6a4030', { map: bed(13, false) }), fillD: M('rock', '#8a6aa6', { map: bed(5, false) }),
    nwellSub: M('nwell', '#7ab8b2', { map: bed(9, true) }),
    nplus: M('nwell', '#9ad0c8', { map: grain }), pplus: M('rock', '#d6c0e0', { map: grain }),
    oxide: M('cream', '#f0ede3'), copper: M('copper', '#e4a870', { map: copper }), via: M('copper', '#cc8850', { map: copper }),
    deep: M('deep', '#a88cc0', { map: bed(3, false) }), wall: M('deep', '#8a74a8', { map: bed(7, false) }), floor: M('floor', '#b09ac0', { map: flags }),
    crystal: M('quartz', '#8ed0ca', { emissive: '#3a7a78', phong: true, shininess: 60, specular: 0x6a9a9a }), crystalV: M('cream', '#d8c8ec', { emissive: '#503c78' }),
    glint: M('lamp', '#e2f4f0', { emissive: '#e2f4f0' }),
    chanN: M('quartz', '#143e44', { emissive: '#000000' }), chanP: M('quartz', '#143e44', { emissive: '#000000' }),
    gateN: M('copper', '#9a5a30', { map: copper, emissive: '#000000' }), gateP: M('copper', '#9a5a30', { map: copper, emissive: '#000000' }),
  };
  MT.glint.fog = false;
}
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// 1 while the side is conducting: n-side first half of the cycle, p-side the second half (a complementary pair)
const level = (side, t, motion) => {
  if (!motion) return side === 0 ? 1 : 0;
  const h = CYC / 2, a = (((t + 2 + (side ? h : 0)) % CYC) + CYC) % CYC;
  return a < h ? clamp01(Math.min(a / FADE, (h - a) / FADE)) : 0;
};
const tintOf = (m, hexOn, a) => { m.emissive.copy(new THREE.Color(hexOn)).multiplyScalar(a); };
function rock(G, x0, x1, y0, y1, z0, z1, m, uv) { const q = box(x0, x1, y0, y1, z0, z1, m, { uv: uv ?? [4, 4] }); G.add(q); return q; }
function build(P) {
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  // the chamber: ledge floor, side walls, ceiling, the mass behind the face
  rock(G, -17, 17, -1, 0, -26, ZF + 4, MT.floor, [2, 2]);
  const wall = (x0, x1) => rock(G, x0, x1, 0, 12, -26, ZF + 4, MT.wall, [5, 5]);
  wall(-17, -14); wall(14, 17);
  rock(G, -17, 17, 10.4, 14, -26, ZF + 4, MT.deep, [6, 6]);
  // shelves in the walls
  for (let k = 0; k < 7; k++) for (const sx of [-1, 1]) { const z = -22 + k * 4 + h2(k, sx + 5) * 2, y = 0.6 + h2(k, 3 + sx) * 6, d = 0.4 + h2(k, 9) * 0.8; rock(G, sx < 0 ? -14 : 14 - d, sx < 0 ? -14 + d : 14, y, y + 0.35 + h2(k, 4) * 0.5, z, z + 1.8 + h2(k, 6) * 2, MT.wall, [3, 3]); }
  // ---- the strata: rough rock bands, thick and thin; the block ends in a cut edge at x -9.5 so the thickness shows ----
  const XL = -9.5, DEP = ZF + 3;
  const band = (x0, x1, y0, y1, m, front, rough, jit, uv) => {
    for (let x = x0, n = 0; x < x1 - 0.01; n++) {
      const w = Math.min(0.45 + h2(n + Math.round(y0 * 7), 21) * 0.6, x1 - x), f = front + (h2(n + Math.round(x0 * 3), Math.round(y0 * 9)) - 0.5) * rough, yj = jit ? (h2(n, Math.round(y1 * 11)) - 0.5) * 0.16 : 0;
      G.add(K.shadowed(box(x, x + w, y0, y1 + yj, ZF - f, DEP, m, { uv: uv ?? [3, 3] }))); x += w;
    }
  };
  // the back wall behind the block, and the floor of the cut
  rock(G, -17, 17, 0, 14, DEP, DEP + 1, MT.deep, [6, 6]);
  // substrate (left violet p-type, right teal n-well): two thick beds
  band(XL, 0.2, 0, 1.5, MT.fillD, 0.05, 0.3, true); band(XL, 0.2, 1.5, 3.4, MT.sub, 0.0, 0.3, true);
  band(0.2, 14, 0, 1.5, MT.nwellSub, 0.05, 0.3, true); band(0.2, 14, 1.5, 3.4, MT.nwellSub, 0.0, 0.3, true);
  // the fill above: thick and thin strata, dark, mid and a dark ore band, thin pale seams between
  for (let k = 0, y = 3.4; y < 9.8; k++) {
    const hgt = (k % 3 === 1 ? 0.25 : 0.6) + h2(k, 17) * 0.8, kind = [MT.deepB, MT.fillD, MT.deepB, MT.ore, MT.fillD][Math.floor(h2(k, 5) * 5)], d = 0.15 + (k % 3) * 0.12;
    band(XL, 14, y, y + hgt, kind, d, 0.25, true); if (k % 2 === 0) band(XL, 14, y + hgt - 0.06, y + hgt + 0.04, MT.fill, d + 0.04, 0.2, false, [3, 1]); y += hgt;
  }
  // one complementary pair of channels cut into the rock: n at x -4.3, p at +4.3
  const sides = [{ cx: -4.3, well: MT.nplus, chan: MT.chanN, gate: MT.gateN }, { cx: 4.3, well: MT.pplus, chan: MT.chanP, gate: MT.gateP }];
  const glints = [];
  sides.forEach((s, si) => {
    const wx = [[s.cx - 3.3, s.cx - 1.3], [s.cx + 1.3, s.cx + 3.3]];
    for (const [a, b] of wx) band(a, b, 1.8, 3.4, s.well, 0.3, 0.3, true, [2, 2]);                      // source and drain: lumps of coloured stone
    for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) {
      const [a, b] = wx[j], x = a + 0.3 + h2(k + si * 7, j + 3) * (b - a - 0.6), hh = 0.5 + h2(k, j + si * 5) * 0.8;
      const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.2, hh, 5), si ? MT.crystalV : MT.crystal)); c.position.copy(V(x, 3.4 + hh / 2 - 0.05, ZF - 0.5)); c.rotation.set(0.35 + h2(k, 2) * 0.3, 0, (h2(k, j + 8) - 0.5) * 0.6); G.add(c);
    }
    // the channel band between them: dark rock until the gate band lights, then a quartz seam
    G.add(K.shadowed(box(s.cx - 1.3, s.cx + 1.3, 2.7, 3.4, ZF - 0.3, DEP, s.chan, { uv: [1, 1] })));
    // oxide: a thin pale band; the gate: a thick ore band
    band(s.cx - 3.4, s.cx + 3.4, 3.4, 3.7, MT.oxide, 0.55, 0.15, false, [2, 1]);
    const gt = [];
    for (let x = s.cx - 3.2, n = 0; x < s.cx + 3.2 - 0.01; n++) { const w = Math.min(0.5 + h2(n, si + 40) * 0.5, s.cx + 3.2 - x), top = 5.2 + (h2(n, si + 50) - 0.5) * 0.5; const m = K.shadowed(box(x, x + w, 3.7, top, ZF - 1.0 - (h2(n, si + 60) - 0.5) * 0.3, DEP, s.gate, { uv: [2, 2] })); G.add(m); x += w; }
    // a rough seam of copper ore climbing from the gate through the fill (a vein, not a bar)
    for (let k = 0, y = 5.0, x = s.cx; y < 9.0; k++) { const h = 0.5 + h2(k, si + 70) * 0.4; G.add(K.shadowed(box(x - 0.18, x + 0.18, y, y + h, ZF - 0.45, DEP, MT.via, { uv: [1, 1] }))); y += h - 0.05; x += (h2(k, si + 80) - 0.5) * 0.4; }
    for (let k = 0; k < 4; k++) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.12), MT.glint); g.position.copy(V(0, 3.0, ZF - 0.35)); G.add(g); glints.push({ g, si, k, cx: s.cx }); }
    s.light = new THREE.PointLight(0x9ad8cc, 0, 12, 1.5); s.light.position.copy(V(s.cx, 3.4, ZF - 2.6)); G.add(s.light);
    s.glow = new THREE.PointLight(0xe09a60, 0, 9, 1.6); s.glow.position.copy(V(s.cx, 5.0, ZF - 2.3)); G.add(s.glow);
  });
  // rubble: broken stone on the quarry floor, heaped at the cut edge and at the foot of the face
  for (let k = 0; k < 34; k++) {
    const x = k < 14 ? XL - 1.5 + h2(k, 91) * 4 : -9 + h2(k, 92) * 21, z = k < 14 ? ZF - 3.5 + h2(k, 93) * 3.5 : ZF - 3.2 + h2(k, 94) * 2.8, sz = 0.16 + h2(k, 95) * 0.45;
    const r = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(sz * (1 + h2(k, 96)), sz * 0.8, sz * (1 + h2(k, 97))), [MT.sub, MT.fillD, MT.deepB, MT.nwellSub][k % 4])); r.position.copy(V(x, sz * 0.35, z)); r.rotation.set(0, h2(k, 98) * 3, (h2(k, 99) - 0.5) * 0.5); G.add(r);
  }
  // crystal clusters in the walls and floor corners: light from the stone (dim, steady)
  const cl = [[-13.6, 2.2, -2, 0x8a70c8, 'crystalV'], [13.6, 1.6, -8, 0x7ad0c8, 'crystal'], [-13.6, 4.8, -15, 0x7ad0c8, 'crystal'], [13.6, 5.2, 0, 0x8a70c8, 'crystalV']];
  for (const [x, y, z, col, mk] of cl) {
    const sx = x < 0 ? 1 : -1;
    for (let k = 0; k < 5; k++) { const hh = 0.7 + h2(k, Math.round(z)) * 1.1, c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.22, hh, 5), MT[mk])); c.position.copy(V(x + sx * hh * 0.35, y + (k - 2) * 0.28, z + (h2(k, 5) - 0.5) * 0.8)); c.rotation.z = -sx * (1.2 + h2(k, 9) * 0.3); G.add(c); }
    const pl = new THREE.PointLight(col, 16, 8, 1.4); pl.position.copy(V(x + sx * 0.9, y, z)); G.add(pl);
  }
  // animation: gate glow, channel glow, glints, lights
  anim.push((t, motion) => {
    sides.forEach((s, si) => {
      const a = level(si, t, motion);
      tintOf(s.chan, 0xb8f0e4, a * 1.5); tintOf(s.gate, 0xd68a4c, a * 0.6);
      s.light.intensity = 26 * a; s.glow.intensity = 14 * a;
    });
    for (const q of glints) { const a = level(q.si, t, motion), u = ((motion ? t * 0.7 : 0) + q.k / 4) % 1, dir = q.si ? -1 : 1; q.g.visible = a > 0.05; q.g.position.x = q.cx + dir * (-1.1 + u * 2.2); }
  });
  scene.add(new THREE.AmbientLight(0x9a80c8, 0.9));
  scene.add(new THREE.HemisphereLight(0xb09ad8, 0x3a2c50, 0.8));
  // a faint flood from the camera's side: the gate and the vias throw their shadows on the face
  K.sun(scene, { toSun: [-0.5, 0.45, -0.7], colour: 0xd8c8f0, intensity: 1.6, centre: [0, 4, ZF - 4], size: 18, depth: 50, mapSize: 2048, bias: -0.0006, normalBias: 0.02 });
  scene.fog = new THREE.Fog(0x0c0913, 28, 70);
  // the camera: at (cx, e, cz) looking along z, turned by yaw (degrees, positive turns right); built as a pinhole at the origin
  const th = (P.yaw * Math.PI) / 180, Cv = new THREE.Vector3(P.cx, 0, -P.cz);
  G.rotation.y = th; G.position.copy(Cv.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), th).negate());
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.e, near: 0.2, far: 90 });
  return { scene, cam, update: (t, m) => { for (const a of anim) a(t, m); } };
}
const shot = (P) => ({ yaw: 0, cx: 0, cz: -9, e: 1.7, vx: 150, vy: 114, f: 150, ...P });
const worlds = new Map();
function world(P) { init(); const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, build(P)); return worlds.get(key); }
function paint(img, fl, P, t, mask) {
  const w = world(shot(P)), on = fl.motion !== false;
  w.update(on ? t : 0, on);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.02, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['cmos/x3t'] = {
  title: 'Transistors: a cut face of the mountain, strata as the transistor (three.js)',
  name: 'The cut face: strata as a transistor (three.js)',
  card: 'NEW (three.js), version X, band 6 (mineral and crystal). A quarry bench deep in the mountain with one great saw-cut face whose strata are a CMOS inverter in section: violet substrate and a teal n-well at the foot, teal and violet wells cut into them, a pale oxide skin, an orange copper gate, copper vias rising through pale fill to metal bars. The input flips every four seconds: one gate charges and glows, its channel (a thin trench between the wells) fills with teal quartz-light and glints run source to drain, while the other side goes dark. Light comes from inside the stone (a charged channel, a few wall crystals) and a faint work flood. Camera: side elevation from the ledge. Different from the layer above (microcode, a pinned drum) and the one below (bandgap).',
  layer: 'cmos', mode: 'wafer-muted', customPal: null,
  s2: { default: 0.8 }, ramps: R,
  takes: [
    { id: 'XT1', name: 'Strata as the transistor', area: 'form', refs: ['r9', 'r2', 'r4'], seen: 'A transistor cross-section is a stack of bands: substrate, wells, oxide, gate, metal (r9); a mine section shows the same stacked workings (r2).', rule: 'Each layer of the device is one distinct stratum on the face, in its own colour and its own depth of relief, in the real order.', apply: 'The cut face: substrate, wells, oxide, gate, vias, metal bars.' },
    { id: 'XT2', name: 'Light from inside the stone', area: 'light', refs: ['r1', 'r3', 'r8'], seen: 'Deep works are lit by a few small sources and the rest is dark (r1, r3); an etched oxide glows with its own colour fringes (r8).', rule: 'The brightest things are inside the rock: a charged channel, wall crystals; the flood is faint.', apply: 'Point lights at the channel, the gate and the wall crystals; emissive channel and shards.' },
    { id: 'XT3', name: 'Complementary halves', area: 'palette', refs: ['r6', 'r9'], seen: 'Hokusai holds a few flat hues against one another (r6); a CMOS cell pairs an n and a p device.', rule: 'Violet substrate with teal wells faces teal well with violet wells: the wafer five, never more.', apply: 'Wafer-muted bands: rock, nwell, quartz, copper, cream.' },
    { id: 'XT4', name: 'Quarried rock', area: 'texture', refs: ['r4', 'r3', 'r7'], seen: 'Bedded rock with seams (r4), cut timber and stone in a working (r3).', rule: 'Beds of slightly different tone, drill marks on the lowest beds, coursed pale fill; calm, low contrast.', apply: 'Canvas textures on every slab; no flat fills.' },
    { id: 'XT5', name: 'The gate opens the channel', area: 'motion', refs: ['r9', 'r5'], seen: 'A gate voltage opens the channel under the oxide (r9).', rule: 'Every four seconds the input flips: one gate charges, its channel lights and glints cross it, the other side goes dark; nothing moves in the cursor lane.', apply: 'Emissive ramp on gate and channel, travelling glints, point-light intensity.' },
  ],
  thumbs: [
    { label: 'the cut edge, from the left', yaw: 28, cx: -12, cz: -4, e: 1.7, vx: 110, vy: 108, f: 150, fl: { sy: [136, 166], sx: [40, 290] } },
    { label: 'the face, straight on', yaw: 0, cx: 0, cz: -9, e: 1.7, vx: 150, vy: 114, f: 150, fl: { sy: [134, 166], sx: [10, 290] } },
    { label: 'the n channel, close', yaw: 12, cx: -8, cz: 0, e: 1.5, vx: 150, vy: 104, f: 200, fl: { sy: [136, 166], sx: [20, 290] } },
    { label: 'from a higher bench', yaw: 10, cx: -4, cz: -14, e: 5.5, vx: 150, vy: 38, f: 170, fl: { sy: [100, 166], sx: [10, 290] } },
    { label: 'from the right, the p side', yaw: -36, cx: 9, cz: -5, e: 1.7, vx: 170, vy: 96, f: 170, fl: { sy: [126, 166], sx: [10, 290] } },
    { label: 'low, rubble in front', yaw: 14, cx: -2, cz: -3, e: 0.9, vx: 120, vy: 112, f: 150, fl: { sy: [136, 166], sx: [10, 290] } },
  ],
  pick: 0,
  pickWhy: 'The wide side elevation shows every stratum of both devices at once and the glowing channel, with the calm bar of copper in the cursor lane.',
  landed: {
    XT1: 'partly: substrate, teal n-well, wells, pale oxide, orange gate, vias and bars read as distinct bands, but the bands are broad and the vias look like wiring more than rock',
    XT2: 'yes: the charged side glows (orange gate, pale teal channel and a light pool on the face) while the other side stays dark; wall crystals are faint',
    XT3: 'yes: violet substrate with teal wells faces teal n-well with violet wells; only the wafer five',
    XT4: 'partly: beds with seams on the fill and joints on the ledge read at 1x; the drill marks are lost in the dither',
    XT5: 'yes: the gate and channel swap sides every four seconds with glints crossing the lit channel; the cursor lane holds only the static output bar',
  },
  render(F, fl, P) { return { L: { amb: 0.5, key: { dir: [0, 0, 1], i: 0 }, points: [], haze: { pos: 0.5, amt: 0 } }, notes: [], keepOut: [{ x: 0, y: 0, w: 300, h: Math.max(0, shot(P).fl?.sy?.[0] ?? 100) - 20 }] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
