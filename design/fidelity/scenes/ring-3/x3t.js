// ring-3/x3t (X): the underground sea. Band 5, raw geology, under everything: a cavern so wide its roof is lost, a black sea
// on a rock shore, and one lone lighthouse on an islet far out, its beam sweeping the roof and the far walls. Rock only
// (no mined or built things but the landing stair, two bollards and the tower): the cavern roof, hung with stalactites, is
// clearly overhead; a few specks of crystal in it glow on their own. Black and white (the layer's one bit): the beam, the
// lantern and the crystal are the whites, everything else is rock the light finds. Three.js (three/kit.js). Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const B = '#000000', Wt = '#ffffff', TAU = Math.PI * 2;
const h2 = K.hash2, vn = K.vnoise;
const BW = { ramps: [[B, Wt]], cool: false, s2To: Wt, s2k: 0, s2s: 1 };
const BANDS = ['sky', 'rock', 'tower', 'water', 'lamp', 'crystal', 'dark'].map((name) => ({ name, ...BW }));
const WATER_Y = -1.3;                                   // the sea; the landing is at y 0
const T = { x: 0, z: 38, h: 16, r0: 2.3, r1: 1.5 };      // the lighthouse (its islet is at y -1.3 + 4)
const ISLE = { x: 0, z: 38, r: 11, top: 3.4 };
const ROOF = (x, z) => 31 + 8 * (vn(x * 0.04 + 3, z * 0.04) - 0.5) + 4 * (vn(x * 0.13, z * 0.13 + 9) - 0.5) - 14 * Math.pow(Math.max(0, (Math.abs(x - 15) - 40) / 50), 2) - 10 * Math.max(0, (z - 120) / 80);
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'onebit' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  // rock: large calm patches and a few cracks; no speckle (one bit)
  const rockTex = K.canvasTex(64, (x, y) => { const c = (x + 2 * y) % 41 === 0 && h2(x >> 3, y >> 3) > 0.7; return c ? 0.4 : 0.9 + n01(x / 16, y / 16, 4) * 0.2; });
  MT = {
    rock: M('rock', Wt, { map: rockTex, side: THREE.DoubleSide }), tower: M('tower', Wt), dark: M('dark', B),
    lamp: M('lamp', Wt, { emissive: Wt }), crystal: M('crystal', Wt, { emissive: Wt }),
  };
  MT.lamp.fog = false; MT.crystal.fog = false;
  for (const m of [MT.rock, MT.tower]) m.flatShading = true;
  MT.water = K.water(PAL.band('water'), Wt, { shine: 140, dark: 0.4 }); MT.edge = M('lamp', Wt, { emissive: Wt });
  // a beam: a thin white cone, dithered by screen pixel, thinning with distance and toward its edge
  MT.beam = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vU;
      float bay(vec2 p) { vec2 q = mod(floor(p), 4.0); float a = mod(q.x * 2.0 + q.y * 3.0 + floor(q.y * 0.5) * 5.0, 8.0); return (mod(q.x + q.y * 2.0, 4.0) * 4.0 + mod(q.x * 3.0 + q.y, 4.0) * 1.0) / 16.0 + 0.03; }
      void main() {
        float along = 1.0 - vU.y, edge = abs(sin(vU.x * 3.14159 * 2.0));   // vU.x around the cone
        float dens = 0.62 * pow(max(0.0, 1.0 - along), 0.9);
        if (bay(gl_FragCoord.xy) > dens) discard;
        gl_FragColor = vec4(1.0);
      }`,
  });
  MT.beam.userData.band = PAL.band('lamp'); MT.beam.userData.onFlags = () => {};
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
// a gridded surface from fn(u, v) -> [x, y, z] in scene coords, faceted (flat normals)
function surf(nu, nv, fn, m) {
  const pos = [];
  const P = (i, j) => { const [x, y, z] = fn(i / nu, j / nv); return [x, y, -z]; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1);
    pos.push(...a, ...b, ...c, ...b, ...d, ...c);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, 7, 7);
  return mesh(g, m);
}
function buildCavern(G) {
  // roof
  G.add(surf(60, 70, (u, v) => { const x = -75 + 190 * u, z = -15 + 215 * v; return [x, ROOF(x, z), z]; }, MT.rock));
  // left wall (x ~ -52 with a bay), right wall, far wall
  const wl = (y, z) => -50 - 8 * (vn(y * 0.08, z * 0.05) - 0.5) * 2 - 10 * Math.max(0, (z - 80) / 120) - 4 * vn(y * 0.3, z * 0.3);
  G.add(surf(24, 50, (u, v) => { const y = WATER_Y + (ROOF(-50, -15 + 215 * v) + 2 - WATER_Y) * u, z = -15 + 215 * v; return [wl(y, z), y, z]; }, MT.rock));
  const wr = (y, z) => 78 + 14 * (vn(y * 0.07 + 5, z * 0.05) - 0.5) * 2 + 3 * vn(y * 0.3, z * 0.3);
  G.add(surf(24, 50, (u, v) => { const y = WATER_Y + (ROOF(78, -15 + 215 * v) + 2 - WATER_Y) * u, z = -15 + 215 * v; return [wr(y, z), y, z]; }, MT.rock));
  const wf = (x, y) => 192 + 10 * (vn(x * 0.06, y * 0.09) - 0.5) * 2 + 3 * vn(x * 0.3, y * 0.3);
  G.add(surf(48, 20, (u, v) => { const x = -75 + 190 * u, y = WATER_Y + (ROOF(x, 190) + 3 - WATER_Y) * v; return [x, y, wf(x, y)]; }, MT.rock));
  // stalactites: faceted cones hanging from the roof, thickest toward the middle
  const stal = new THREE.Group(); G.add(stal);
  for (let k = 0; k < 110; k++) {
    const x = -45 + 110 * h2(k, 1), z = 12 + 170 * h2(k, 2), L = 1.5 + 8 * Math.pow(h2(k, 3), 2.2), r = 0.35 + 0.16 * L * (0.6 + h2(k, 4));
    const g = new THREE.ConeGeometry(r, L, 6, 1); g.rotateX(Math.PI);
    const m = mesh(g, MT.rock); m.position.copy(V(x, ROOF(x, z) - L / 2 + 0.6, z)); m.rotation.y = k; stal.add(m);
  }
  // crystal specks in the roof and walls: their own light (instanced octahedra)
  const N = 170, ic = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), MT.crystal, N), o = new THREE.Object3D();
  for (let k = 0; k < N; k++) {
    const wallish = h2(k, 11) > 0.62; let x, y, z;
    if (!wallish) { x = -48 + 120 * h2(k, 12); z = 20 + 165 * h2(k, 13); y = ROOF(x, z) - 0.4; }
    else { z = 25 + 160 * h2(k, 14); y = 4 + 14 * h2(k, 15); x = h2(k, 16) > 0.5 ? wl(y, z) + 1.4 : wr(y, z) - 1.4; }
    const s = 0.35 + 0.012 * z * (0.5 + h2(k, 17));
    o.position.copy(V(x, y, z)); o.scale.set(s * 0.6, s * (1 + h2(k, 18)), s * 0.6); o.rotation.set(h2(k, 19) - 0.5, 0, h2(k, 20) - 0.5); o.updateMatrix(); ic.setMatrixAt(k, o.matrix);
  }
  G.add(ic);
}
function buildLanding(G) {
  // the shore we stand on: a shelf of rock at y 0 with a few stone steps down into the sea, rubble round its lip
  G.add(surf(30, 22, (u, v) => { const x = -40 + 74 * u, z = -14 + 25 * v, e = 7 + 2.5 * (vn(x * 0.2, 1) - 0.5) - 1.6 * Math.abs(x * 0.04), y = z < e ? 0.12 * (vn(x * 0.5, z * 0.5) - 0.5) : -((z - e) * 1.1) - 0.2 * vn(x, z); return [x, Math.max(WATER_Y - 1.5, y), z]; }, MT.rock));
  // steps cut into the lip
  for (let s = 0; s < 4; s++) { const m = K.box(-3.0 + s * 0.3, 3.0 - s * 0.3, -0.35 * s - 0.35, -0.35 * s, 5.4 + s * 0.9, 6.6 + s * 0.9, MT.rock, { uv: [2, 2] }); G.add(m); }
  // two bollards of stone
  for (const x of [-6.0, 4.4]) { const m = mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.7, 7), MT.tower); m.position.copy(V(x, 0.35, 4.6)); G.add(m); }
  // rubble
  for (let k = 0; k < 24; k++) {
    const g = new THREE.IcosahedronGeometry(1, 0), s = 0.15 + 0.5 * Math.pow(h2(k, 40), 2);
    const m = mesh(g, MT.rock); m.scale.set(s * 1.3, s * 0.8, s); m.position.copy(V(-18 + 38 * h2(k, 41), s * 0.4, -3 + 8 * h2(k, 42))); m.rotation.y = k; G.add(m);
  }
}
function buildIsland(G) {
  const isl = surf(26, 18, (u, v) => { const a = u * TAU, rr = ISLE.r * (0.4 + 0.6 * v) * (0.85 + 0.3 * vn(Math.cos(a) * 2 + 4, Math.sin(a) * 2)), y = WATER_Y - 0.6 + (ISLE.top + 0.6) * Math.pow(1 - v, 0.8) * 1.0 + 0.5 * vn(a * 3, v * 5); return [ISLE.x + rr * Math.cos(a) * 1.15, y, ISLE.z + rr * Math.sin(a) * 0.9]; }, MT.rock);
  G.add(isl);
  for (let k = 0; k < 9; k++) { const a = k * 0.7, rr = ISLE.r * (0.7 + 0.3 * h2(k, 50)), s = 0.6 + 1.4 * h2(k, 51); const m = mesh(new THREE.IcosahedronGeometry(1, 0), MT.rock); m.scale.set(s, s * 0.7, s); m.position.copy(V(ISLE.x + rr * Math.cos(a) * 1.1, WATER_Y + 0.2, ISLE.z + rr * Math.sin(a) * 0.85)); m.rotation.y = k; G.add(m); }
  // the tower
  const y0 = ISLE.top - 0.4;
  const seg = (ya, yb, ra, rb, m, open = false) => { const o = mesh(new THREE.CylinderGeometry(rb, ra, yb - ya, 12, 1, open), m); if (ya >= T.h) o.castShadow = ya < T.h + 0.5; o.position.copy(V(T.x, y0 + (ya + yb) / 2, T.z)); G.add(o); return o; };
  seg(0, T.h, T.r0, T.r1, MT.tower);
  for (const yb of [2.2, 5.8, 9.4]) { const ra = T.r0 + (T.r1 - T.r0) * (yb / T.h) + 0.02, rb = T.r0 + (T.r1 - T.r0) * ((yb + 1.8) / T.h) + 0.02; seg(yb, yb + 1.8, ra, rb, MT.dark); }   // painted bands
  seg(T.h, T.h + 0.35, 2.5, 2.5, MT.tower);                                    // the gallery
  const lamp = seg(T.h + 0.35, T.h + 2.2, 1.1, 1.1, MT.lamp); lamp.castShadow = false;
  seg(T.h + 2.2, T.h + 2.45, 1.5, 1.5, MT.tower); seg(T.h + 2.45, T.h + 3.8, 1.4, 0.0, MT.tower);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, p = mesh(new THREE.BoxGeometry(0.12, 1.0, 0.12), MT.tower); p.position.copy(V(T.x + 2.4 * Math.cos(a), y0 + T.h + 0.85, T.z + 2.4 * Math.sin(a))); G.add(p); }
  // a door and two slits on the near side
  G.add(K.box(T.x - 0.45, T.x + 0.45, y0, y0 + 1.9, T.z - 2.5, T.z - 2.1, MT.dark));
  for (const y of [4.6, 8.0, 11.6]) G.add(K.box(T.x - 0.18, T.x + 0.18, y0 + y, y0 + y + 1.0, T.z - 2.0, T.z - 1.7, MT.dark));
  return y0 + T.h + 1.25;   // the lantern's y
}
const worlds = new Map();
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildCavern(G); buildLanding(G);
  const ly = buildIsland(G);
  // the sea: the kit's shared water (dark, glossy, rippled, glints from the lamps), a bright line where it meets the rock
  const ws = K.waterSurface(-48, 76, -6, 188, WATER_Y, MT.water, MT.edge, { edgeW: 0.5, edges: 'nsew' }); G.add(ws.group);
  anim.push((t) => ws.tick(t));
  // lapping lines where the sea meets the shelf and the islet: short emissive strokes at the waterline, drifting
  const lap = [];
  for (let k = 0; k < 40; k++) { const x = -38 + 74 * h2(k, 70), z = 8.6 + 1.2 * h2(k, 71) + 0.03 * Math.abs(x), w = 0.8 + 2.2 * h2(k, 72); const m = K.box(x, x + w, WATER_Y, WATER_Y + 0.03, z, z + 0.12, MT.edge); m.castShadow = false; m.receiveShadow = false; G.add(m); lap.push([m, k]); }
  for (let k = 0; k < 18; k++) { const a = k * 0.35, m = K.box(-0.7, 0.7, WATER_Y, WATER_Y + 0.03, 0, 0.14, MT.edge); m.position.set(ISLE.x + 1.15 * (ISLE.r + 0.5) * Math.cos(a), 0, -(ISLE.z + 0.9 * (ISLE.r + 0.5) * Math.sin(a))); m.rotation.y = a; m.castShadow = false; G.add(m); lap.push([m, k + 50]); }
  anim.push((t) => lap.forEach(([m, k]) => { m.visible = ((t * 0.6 + k * 0.53) % 2.5) < 1.9; }));
  // the lantern's path on the water: short white strokes in rows, widest and brightest under the islet, swaying
  const strokes = [];
  for (let k = 0; k < 26; k++) { const z = 9 + k * 0.95, w = (0.5 + 2.4 * (0.35 + h2(k, 60)) * (0.4 + 0.6 * k / 26)), m = K.box(-w / 2, w / 2, WATER_Y, WATER_Y + 0.03, z, z + 0.14 + 0.012 * z, MT.edge); m.castShadow = false; m.receiveShadow = false; G.add(m); strokes.push([m, k]); }
  anim.push((t) => strokes.forEach(([m, k]) => { m.position.x = 0.5 * Math.sin(t * 0.7 + k * 1.9); m.visible = ((t * 0.8 + k * 0.37) % 3) < 2.4; }));
  // the beam: two opposite cones from the lantern, turning once in 24 s; a spot on each lights the rock it falls on
  const beams = [0, 1].map((i) => {
    const g = new THREE.ConeGeometry(4.2, 70, 14, 1, true); g.translate(0, -35, 0); g.rotateZ(Math.PI / 2); g.rotateY(0);   // apex at the origin, opening along +x
    const m = new THREE.Mesh(g, MT.beam); m.frustumCulled = false; m.renderOrder = 3;
    const gr = new THREE.Group(); gr.position.copy(V(T.x, ly, T.z)); gr.add(m); G.add(gr);
    const sp = new THREE.SpotLight(0xffffff, 420, 140, 0.07, 0.6, 1.0); sp.castShadow = false; sp.position.set(0, 0, 0);
    const tg = new THREE.Object3D(); tg.position.set(40, 0, 0); gr.add(sp, tg); sp.target = tg;
    return gr;
  });
  anim.push((t) => beams.forEach((g, i) => { g.rotation.y = (t * TAU) / 26 + i * Math.PI + 0.6; g.rotation.z = -0.06 + 0.05 * Math.sin(t * 0.4 + i); }));
  // the lantern also lights the islet and its near water; the shelf has its own lamp
  const lant = new THREE.PointLight(0xffffff, 110, 110, 1.6); lant.position.copy(V(T.x, ly, T.z)); lant.castShadow = true; lant.shadow.mapSize.set(1024, 1024); lant.shadow.bias = -0.004; lant.shadow.normalBias = 0.2; lant.shadow.camera.near = 1.2; lant.shadow.camera.far = 90; G.add(lant);
  anim.push((t) => { lant.intensity = 110 * (1 + 0.04 * Math.sin(t * 3.1)); });
  // a lamp over the keeper's door lights the tower's foot and the islet's rock
  const dl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), MT.lamp); dl.position.copy(V(T.x + 1.0, ISLE.top + 1.6, T.z - 2.7)); dl.castShadow = false; G.add(dl);
  const dp = new THREE.PointLight(0xffffff, 14, 24, 1.3); dp.position.copy(V(T.x + 1.0, ISLE.top + 1.7, T.z - 3.0)); G.add(dp);
  // the shelf: a hand lantern on the first bollard
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), MT.lamp); hl.position.copy(V(-6.0, 1.05, 4.6)); hl.castShadow = false; G.add(hl);
  const hp = new THREE.PointLight(0xffffff, 3.0, 9, 1.5); hp.position.copy(V(-5.8, 1.3, 4.2)); hp.castShadow = true; hp.shadow.mapSize.set(512, 512); hp.shadow.bias = -0.004; hp.shadow.normalBias = 0.08; hp.shadow.camera.near = 0.15; G.add(hp);
  anim.push((t) => { hp.intensity = 3.0 * (1 + 0.1 * Math.sin(t * 5.3) * Math.sin(t * 1.7)); });
  // the lantern's glow on the tower (no shadows: the gallery would hide the shaft from its own light)
  const glow = new THREE.PointLight(0xffffff, 40, 30, 1.2); glow.position.copy(V(T.x, ISLE.top + 9, T.z - 9)); G.add(glow);
  scene.add(new THREE.AmbientLight(0xffffff, 0.05));
  scene.fog = new THREE.Fog(0x000000, 30, 190);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.15, far: 400 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 215, vy: 98, f: 105, eye: 1.6 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.22, grain: 0, edge: 0.9, crease: 0.6, ao: 0.25 });
}
SCENES['ring-3/x3t'] = {
  name: 'The underground sea and its beacon (three.js)',
  title: 'Ring −3: the underground sea, one beacon under the whole mountain (three.js)',
  card: 'NEW (three.js), band 5 (raw geology): the bottom of everything built. A cavern so wide its roof is lost in the dark, a black sea lapping a rock shelf with a few steps and a hand lantern, and far out on an islet one lone lighthouse. Its beam turns slowly, picking out stalactites, the far walls and specks of crystal that glow in the roof on their own. Nothing here was made for the people above; the beacon is always on, beneath everything else (the Management Engine). One bit, black and white: only the lantern, the beam and the crystal are white. Camera: low on the shelf, looking out across the water.',
  layer: 'ring-3', mode: 'onebit', customPal: null,
  s2: { default: 1 },
  ramps: { sky: [B, Wt], rock: [B, Wt], tower: [B, Wt], water: [B, Wt], lamp: [B, Wt], crystal: [B, Wt], dark: [B, Wt] },
  takes: [
    { id: 'X1', name: 'The roof is overhead', area: 'form', refs: ['r1', 'r2', 'r6'],
      seen: 'In show caves the roof is the subject: stalactites hang in ranks and the whole space is a vault of rock.',
      rule: 'A vast roof with long stalactites must be readable in the picked shot, so the beacon sits under a mountain.',
      apply: 'A displaced roof grid 14 to 30 m up, 110 faceted cones hanging from it, walls closing on both sides.' },
    { id: 'X2', name: 'One light, the rest found by it', area: 'light', refs: ['r3', 'r8', 'r9'],
      seen: 'Lit by one lamp, a cave shows only what the lamp reaches; the rest is black.',
      rule: 'The lantern and its two beams are the light; rock appears only where they fall or where crystal glows.',
      apply: 'A shadow-casting point light in the lantern, a spot on each beam, a faint hand lantern on the shelf; no ambient.' },
    { id: 'X3', name: 'Rock is faceted and calm', area: 'texture', refs: ['r10', 'r5', 'r7'],
      seen: 'Raw rock reads as a few big planes, not as noise.',
      rule: 'Flat-shaded facets and large pale patches; no speckle in one bit.',
      apply: 'Flat normals on every rock mesh, a low-contrast patch texture with sparse cracks.' },
    { id: 'X4', name: 'Two inks, the sea is dashes', area: 'palette', refs: ['r11', 'r5', 'r4'],
      seen: 'Woodcut seas are rows of short white strokes on black.',
      rule: 'Only black and white; the water is dashes that crowd under the lantern.',
      apply: 'The one-bit palette; a shader of dash rows thickening under the islet and thinning with distance.' },
    { id: 'X5', name: 'The beam turns', area: 'motion', refs: ['r8', 'r9', 'r3'],
      seen: 'A lighthouse is known by its turning light.',
      rule: 'The beam is the one big moving thing; the sea drifts, the lamps breathe.',
      apply: 'Two dithered cones and their spots turning once in 26 s; dash rows slide; the lamps flicker slightly.' },
  ],
  thumbs: [
    { label: 'from the shelf, the beacon across the water', fl: [146, 168, 12, 122], pp: 70 },
    { label: 'under the roof', vy: 132, f: 95, eye: 1.6, fl: [146, 168, 12, 122], pp: 70 },
    { label: 'on the islet, looking up the tower', ex: 5, ez: 20, vx: 150, vy: 135, f: 120, eye: 1.4, fl: [150, 168, 20, 280], pp: 90 },
    { label: 'low on the water', eye: 0.5, vy: 105, f: 90, fl: [146, 168, 12, 122], pp: 60 },
    { label: 'the far wall and its crystal', ex: -20, ez: 20, vx: 80, vy: 110, f: 110, eye: 2.4, fl: [145, 168, 150, 290], pp: 75 },
    { label: 'above the stair, down to the water', ex: 0, ez: 1, vx: 190, vy: 80, f: 110, eye: 3.2, fl: [140, 168, 20, 280], pp: 80 },
    { label: 'wide, the beacon small', f: 62, vy: 92, fl: [146, 168, 12, 122], pp: 50 },
  ],
  pick: 0,
  pickWhy: 'It says everything at once: a shelf we stand on, black water, one tower on its islet and the roof above it with its stalactites.',
  landed: {
    X1: 'partly: stalactites and the vault read in the lit patches and where crystal sits; the far roof falls into black',
    X2: 'yes: the lantern and its turning beam are the only large whites; rock shows where they fall',
    X3: 'yes: faceted planes and patches, nothing speckled',
    X4: 'yes: two inks only; the sea is dashes crowding under the lantern',
    X5: 'yes: the beam turns across roof and walls, the dashes slide',
  },
  render(F, fl, P) {
    return { L: { amb: 0.3, key: { dir: [0, -1, 0], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
