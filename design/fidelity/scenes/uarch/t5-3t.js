// uarch/t5-3t: a sketch for the owner to pick from (round 10): T5 The lighthouse harbour. A quick blockout, not fully drawn: palette blueprint, cyan key; a hero set plus eight tokens (in-flight work) that finish out of order and retire in order. Pure three.js (three/kit.js), standalone. Needs `T3` in scope.
{
const K = T3, { THREE, box, mat } = K, h2 = K.hash2;
const C0 = '#031418', C1 = '#0c5a6c', C2 = '#34e0e8', C3 = '#eafffc';
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 };
const BANDS = [
  { name: 'void', ramp: 'rock', ramps: [[C0, C1]], cool: false },
  { name: 'rock', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'metal', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'glass', ramps: [[C1, C2, C3]], ...DROP },
  { name: 'sea', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'lamp', ramps: [[C2, C3]], cool: false },
];
const UP = new THREE.Vector3(0, 1, 0), P3 = (x, y, z) => new THREE.Vector3(x, y, -z);
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'blueprint' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  const rockT = K.canvasTex(64, (x, y) => (y % 16 < 1 ? 1.25 : 1) * (0.78 + 0.1 * Math.sin(y * 0.4 + K.tnoise(x / 20, y / 20, 3) * 6)) + (K.tnoise(x / 10, y / 10, 6.4) - 0.5) * 0.2 + (h2(x * 3, y) < 0.012 ? 0.2 : 0));
  const floorT = K.canvasTex(64, (x, y) => { const e = ((y % 32 < 1 || x % 32 < 1) ? 0.72 : 1) * (((x >> 4) + (y >> 4)) % 2 ? 1.08 : 0.94); return e * (0.88 + (K.tnoise(x / 12, y / 12, 5.3) - 0.5) * 0.18); });
  const plateT = K.canvasTex(64, (x, y) => ((x % 32 < 1 || y % 32 < 1) ? 0.7 : 1) * (((x % 32 === 3 || x % 32 === 29) && (y % 32 === 3 || y % 32 === 29)) ? 1.3 : 1) * (0.9 + (K.tnoise(x / 16, y / 16, 4) - 0.5) * 0.12));
  MT = {
    rock: M('rock', '#2e8ca8', { map: rockT }), floor: M('rock', '#2e8aa0', { map: floorT, phong: true, shininess: 70, specular: 0x4aa8b0 }),
    metal: M('metal', '#7ad0e0', { map: plateT, phong: true, shininess: 90, specular: 0xa0f0ff, emissive: '#06303a' }),
    trim: M('metal', '#b8f4f4', { phong: true, shininess: 140, specular: 0xffffff, emissive: '#0a4650' }),
    glass: M('glass', '#c0ffff', { phong: true, shininess: 150, specular: 0xffffff, emissive: '#0c5058', transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }),
    glow: M('lamp', '#9ae8f0', { emissive: '#40c8d0' }), lamp: M('lamp', C3, { emissive: C3 }),
    sea: K.water('sea', '#2e8aa0', { shine: 120, dark: 0.55 }), edge: M('metal', C2, { emissive: '#208890' }),
  };
  MT.lamp.fog = false;
}
// a cylinder standing on y (base), at x, z; and a rod between two scene points
function cyl(r0, r1, h, seg, m, x, y, z) { const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m)); me.position.set(x, y + h / 2, -z); return me; }
function rod(a, b, r, m, seg = 6) { const va = P3(...a), vb = P3(...b), d = vb.clone().sub(va), len = d.length(); const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m)); me.position.copy(va.clone().add(vb).multiplyScalar(0.5)); me.quaternion.setFromUnitVectors(UP, d.normalize()); return me; }
function room(G, o) { // floor slab, back wall, side walls, optional ceiling; the camera sits inside, front open
  const { x0, x1, z0, z1, h, ceil = false } = o, R = MT.rock;
  G.add(box(x0, x1, -0.6, 0, z0, z1, MT.floor, { uv: [6, 6] }));
  G.add(box(x0 - 1, x1 + 1, 0, h, z1, z1 + 1, R, { uv: [5, 5] }));
  G.add(box(x0 - 1, x0, 0, h, z0, z1 + 1, R, { uv: [5, 5] })); G.add(box(x1, x1 + 1, 0, h, z0, z1 + 1, R, { uv: [5, 5] }));
  if (ceil) G.add(box(x0 - 1, x1 + 1, h, h + 1, z0, z1 + 1, R, { uv: [5, 5] }));
}
function along(pts, u) { // a point a fraction u along a polyline
  let tot = 0; const ls = []; for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2]); ls.push(l); tot += l; }
  let d = Math.min(1, Math.max(0, u)) * tot;
  for (let k = 0; k < ls.length; k++) { if (d <= ls[k] || k === ls.length - 1) { const t = ls[k] ? Math.min(1, d / ls[k]) : 1, a = pts[k], b = pts[k + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } d -= ls[k]; }
}
const fmt = (s) => s;
function reg(cfg) {
  const worlds = new Map(), shot = (P) => ({ E: 220, vy: 66, f: 210, vx: 150, cx: 0, cz: 0, psi: 0, ...P });
  function build(P) {
    init();
    const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
    const L = (x, y, z, i, d, c = 0x5ae0e8) => { const pl = new THREE.PointLight(c, i, d, 1.5); pl.position.set(x, y, -z); G.add(pl); return pl; };
    const w = cfg.build({ G, scene, anim, MT, L, K, THREE, box, cyl, rod, room, along, P3, h2, P });
    // the work: eight tokens in program order, four lanes of different latency, retired strictly in order
    const GAP = 0.85, sc = []; let prev = -1;
    for (let i = 0; i < 8; i++) { const lane = w.laneOf[i], s = i * GAP, tDone = s + w.durs[lane]; sc.push({ i, s, tDone, tRet: 0 }); }
    for (const q of sc) { q.tRet = Math.max(q.tDone + 0.5, prev + 0.9); prev = q.tRet; }
    const CYC = Math.ceil(sc[7].tRet + 2.4);
    const toks = sc.map((q) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.OctahedronGeometry(w.tokR ?? 0.8, 0), MT.lamp); g.add(m); let pl = null; if (q.i % 3 === 0) { pl = new THREE.PointLight(0xd0ecff, 14, 7, 1.5); g.add(pl); } m.visible = false; G.add(g); return { g, m, pl, q }; });
    anim.push((t, on) => {
      const tau = (on ? t : 2.2) % CYC;
      for (const s of toks) {
        const q = s.q; let p = null, k = 1;
        if (tau >= q.s && tau <= q.tRet + 0.9) {
          if (tau < q.tDone) p = w.lane(q.i, (tau - q.s) / (q.tDone - q.s));
          else if (tau < q.tRet) { p = w.lane(q.i, 1).slice(); p[1] += 0.06 * Math.sin(tau * 3 + q.i); k = 0.6; }
          else { const u = (tau - q.tRet) / 0.9; p = w.out(q.i, u); k = 1 - u; }
        }
        s.m.visible = !!p; if (!p) { if (s.pl) s.pl.intensity = 0; continue; }
        s.g.position.set(p[0], p[1], -p[2]); s.g.scale.setScalar(Math.max(0.05, k)); s.m.rotation.y = tau * 2 + q.i; if (s.pl) s.pl.intensity = 14 * k;
      }
    });
    scene.add(new THREE.AmbientLight(0x4ac0c8, 1.3), new THREE.HemisphereLight(0x70f0f0, 0x0a3038, 1.2));
    scene.fog = new THREE.Fog(0x062830, 14, 58);
    K.sun(scene, { toSun: [-0.35, 1, -0.3], colour: 0xa8fff4, intensity: 1.3, centre: [0, 0, 16], size: 26, depth: 70, mapSize: 512 });
    const th = P.psi, Cv = new THREE.Vector3(P.cx, 0, -P.cz);
    G.rotation.y = th; G.position.copy(Cv.clone().applyAxisAngle(UP, th).negate());
    const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.E / 100, near: 0.2, far: 90 });
    return { scene, cam, update: (t, on) => { for (const a of anim) a(t, on); w.tick?.(t, on); } };
  }
  function world(P) { init(); const key = JSON.stringify(P); if (!worlds.has(key)) worlds.set(key, build(P)); return worlds.get(key); }
  function paint(img, fl, P, t, mask) {
    const w = world(shot(P)), on = fl.motion !== false;
    w.update(on ? t : 0, on);
    return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.015, edge: 0.4, crease: 0.2, ao: 0.4 });
  }
  const ramps = { rock: [C0, C1, C2], 'rock~s2': [C0, C0, C1], metal: [C0, C1, C2, C3], 'metal~s2': [C0, C1, C1, C2], glass: [C1, C2, C3], 'glass~s2': [C1, C1, C2], sea: [C0, C1, C2], 'sea~s2': [C0, C0, C1], lamp: [C2, C3, C3], 'lamp~s2': [C2, C3, C3] };
  const T = (id, name, area, refs, seen, rule, apply) => ({ id, name, area, refs, seen, rule, apply });
  const takes = [
    T('T1', cfg.formName, 'form', cfg.formRefs ?? ['r1', 'r4'], cfg.formSeen, cfg.formRule, cfg.formApply),
    T('T2', 'Light from working lamps', 'light', ['r3', 'r7'], 'The silver mine engraving lights its workings from within, never from a sky (r3); lit points against dark rock (r7).', 'No sky: a few short-range point lights, the tokens\' own glow and emissive fittings carry every highlight; the cursor lane stays calm.', 'Point lights on the machinery and on every third token, a dim top key for shadows.'),
    T('T3', 'Calm stone, plated metal', 'texture', ['r5', 'r9'], 'Rock 030 is bedded and mottled, never busy (r5, r9).', 'One step of contrast: bedded rock, a quiet tiled floor, riveted plates at low frequency.', 'canvasTex for rock, floor and plate.'),
    T('T4', 'Four blues, hard', 'palette', ['r2', 'r6'], 'The pixel town (r6) and the round tower engraving (r2) hold their shapes in few values.', 'Blueprint only, cyan key: rock to two steps, metal to all four, tokens the top two.', 'Bands rock, metal, glass, sea, lamp.'),
    T('T5', 'Out of order, back in order', 'motion', cfg.motionRefs ?? ['r3', 'r4'], cfg.motionSeen, cfg.motionRule, cfg.motionApply),
    T('T6', 'A hybrid, not a mine', 'form', ['r1', 'r2'], 'Piranesi stacks unrelated structures into one believable place (r1, r2).', cfg.hybridRule, 'The set is built from the idea\'s two or three themes; no sky and no open sea.'),
  ];
  SCENES[cfg.id] = {
    title: 'Microarchitecture sketch ' + cfg.id.split('/')[1].toUpperCase() + ': ' + cfg.name + ' (three.js)', name: cfg.name, card: cfg.card,
    layer: 'uarch', mode: 'blueprint', customPal: null, s2: { default: 0.8 }, ramps, takes, thumbs: cfg.thumbs, pick: cfg.pick ?? 0, pickWhy: cfg.pickWhy, landed: cfg.landed,
    render() { return { L: { amb: 0.3, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, keepOut: [], notes: [] }; },
    postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
    paint,
  };
}
reg({
  id: 'uarch/t5-3t', name: 'T5 The lighthouse harbour',
  card: 'A sea cave harbour with a lighthouse island at its heart: four jetties of different length run out from it, barge lights return along them at their own pace, and eight numbered mooring posts on a far arc take them in program order (maritime, sci-fi beacon, cavern).',
  formName: 'Spokes from a beacon', formSeen: 'The round tower engraving stacks a ring around a central mass (r2); the well ringed with structure (r1).',
  formRule: 'A central lighthouse island, four radial jetties, an arc of eight mooring posts.', formApply: 'Island, jetties, arc.',
  motionSeen: 'Loads dispatch from one centre along separate routes (r3, r4).', motionRule: 'Lights go out the spoke of their lane and swing to their numbered post.', motionApply: 'Token scheduler.',
  hybridRule: 'Maritime harbour, mine cavern and a sci-fi beacon tower.',
  build(c) {
    const { G, MT, L, box, cyl, rod, room, along, K } = c, laneOf = [3, 0, 1, 0, 2, 1, 0, 3], CZ = 28, D = Math.PI / 180;
    const AL = [-62, -20, 20, 62].map((a) => a * D), RL = [6, 9, 12, 15], AS = (i) => (-74 + 21.1 * i) * D, pol = (a, r) => [r * Math.sin(a), 0.9, CZ - r * Math.cos(a)];
    room(G, { x0: -26, x1: 26, z0: -4, z1: 46, h: 16, ceil: true });
    const w = K.waterSurface(-24, 24, 2, 44, 0.12, MT.sea, MT.edge, { edges: '' }); G.add(w.group); c.anim.push((t) => w.tick(t));
    G.add(cyl(3.8, 4.4, 1.2, 10, MT.rock, 0, 0, CZ)); G.add(cyl(1.7, 2.4, 8, 10, MT.metal, 0, 1.2, CZ)); G.add(cyl(2.4, 2.4, 0.4, 10, MT.trim, 0, 9.2, CZ)); G.add(cyl(1.5, 1.5, 2.4, 10, MT.glow, 0, 9.6, CZ)); G.add(cyl(0.2, 1.8, 1.2, 10, MT.trim, 0, 12, CZ));
    L(0, 11, CZ - 1, 120, 36, 0xc0fff8);
    for (let l = 0; l < 4; l++) { const a = pol(AL[l], 3.5), b = pol(AL[l], RL[l]); G.add(rod([a[0], 0.4, a[2]], [b[0], 0.4, b[2]], 0.5, MT.metal, 4)); G.add(cyl(0.3, 0.3, 1.5, 6, MT.trim, b[0], 0.3, b[2])); G.add(cyl(0.25, 0.25, 0.3, 6, MT.glow, b[0], 1.8, b[2])); L(b[0], 2.2, b[2], 14, 8); }
    for (let i = 0; i < 8; i++) { const p = pol(AS(i), 18); G.add(cyl(0.5, 0.6, 2.2, 8, MT.trim, p[0], 0, p[2])); G.add(cyl(0.35, 0.35, 0.35, 6, MT.glow, p[0], 2.2, p[2])); if (i % 2 === 0) L(p[0], 3, p[2], 16, 9); }
    return { tokR: 0.7, durs: [3, 5, 7, 9], laneOf,
      lane: (i, u) => { const l = laneOf[i]; return along([pol(AL[l], 3.8), pol(AL[l], RL[l]), pol(AS(i), 17.3)], u); }, out: (i, u) => { const p = pol(AS(i), 17.3); return [p[0], 0.9 + 6 * u, p[2]]; } };
  },
  thumbs: [
    { label: 'the harbour from the shore', E: 300, vy: 60, f: 130, vx: 150, cx: 0, cz: -3 },
    { label: 'high above the spokes', E: 900, vy: 24, f: 100, vx: 150, cx: 0, cz: 0 },
    { label: 'at the lighthouse foot', E: 150, vy: 90, f: 170, vx: 150, cx: -2, cz: 14 },
    { label: 'along the mooring arc', E: 160, vy: 70, f: 160, vx: 150, cx: -18, cz: 8, psi: 0.7 },
  ],
  pickWhy: 'The island, all four spokes and the arc of posts in one frame.',
  landed: {"T1":"partly: a lighthouse with a spoked jetty and mooring posts; the sea reads as dark floor","T2":"yes: the lantern is the one bright thing, over dark water","T3":"yes: calm rock and floor","T4":"yes: four blues only","T5":"partly: lights run the spokes but are small","T6":"yes: a sea cave harbour with a beacon"},
});
}
