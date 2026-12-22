// ring-3/z5-3t (Z5 = Z4 with the god rays redrawn: twelve thin, faint, see-through shafts that fade before the floor, every other row left out, slowly breathing and swaying, in place of seven opaque wedges). Was: ring-3/z4-3t (Z4 = Z3 with god rays and a sun disc; props out of the fog). Was: ring-3/z3t (Z = Y with the ocean ABOVE: the sea is the roof, held over the cavern; five greys; the sparkle removed). Was: ring-3/y3t (Y = X made richer): the underground sea, with strata in the rock, far pillars and a second islet for depth, glowing trace-veins in the roof, the beacon reflected, more point lights. Was: ring-3/x3t (X): the underground sea. Band 5, raw geology, under everything: a cavern so wide its roof is lost, a black sea
// on a rock shore, and one lone lighthouse on an islet far out, its beam sweeping the roof and the far walls. Rock only
// (no mined or built things but the landing stair, two bollards and the tower): the cavern roof, hung with stalactites, is
// clearly overhead; a few specks of crystal in it glow on their own. Black and white (the layer's one bit): the beam, the
// lantern and the crystal are the whites, everything else is rock the light finds. Three.js (three/kit.js). Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const B = '#0c0c0c', Wt = '#ffffff', TAU = Math.PI * 2;
const h2 = K.hash2, vn = K.vnoise;
const G0 = '#0c0c0c', G1 = '#464646', G2 = '#828282', G3 = '#bebebe', G4 = '#f0f0f0';   // the 'gray' mode's five levels
const BW = { ramps: [[G0, G1, G2, G3, G4]], cool: false, s2To: G4, s2k: 0, s2s: 1 };
const BANDS = ['sky', 'rock', 'tower', 'water', 'lamp', 'crystal', 'dark'].map((name) => ({ name, ...BW }));
const WATER_Y = -1.3;                                   // the sea; the landing is at y 0
const T = { x: 0, z: 32, h: 22, r0: 3.2, r1: 2.0 }, TK = 1.4;   // Y: the lighthouse is the hero, larger and nearer      // the lighthouse (its islet is at y -1.3 + 4)
const ISLE = { x: 0, z: 32, r: 11, top: 3.4 };
// Z: the sea's underside: a broad belly that sags in the middle, with a slow swell, meeting the rock walls at a lip
const ROOF = (x, z) => 37 + 0.35 * Math.sin(x * 0.35 + z * 0.12) * Math.cos(z * 0.3 - x * 0.1);   // Z2: a flat water ceiling with small swell ripples
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'gray' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  // rock: broad strata (a few calm grey bands), almost no cracks or noise
  const rockTex = K.canvasTex(64, (x, y) => {
    const q = Math.floor((y + 5 * n01(x / 24, y / 24, 3)) / 9), bv = 0.6 + 0.4 * h2(q, 5);
    return bv * (0.95 + n01(x / 10, y / 10, 8) * 0.12);
  });
  // the sea seen from below: long wave crests, bright lines on a mid grey
  const seaTex = K.canvasTex(64, (x, y) => {
    const r = 0.5 + 0.5 * Math.sin((x + 4 * Math.sin(y * 0.15)) * 0.2 + 3 * n01(x / 12, y / 12, 5)) * Math.sin((y + 3 * Math.sin(x * 0.13)) * 0.18);   // ripple cells
    const c = Math.pow(Math.max(0, 1 - Math.abs(r - 0.55) * 5), 1.2);   // caustic net: bright thin lines between cells
    return 0.25 + 0.75 * c;
  });
  seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping;
  const stoneTex = K.canvasTex(64, (x, y) => { const row = Math.floor(y / 8), xo = (x + (row % 2) * 8) % 16; return (y % 8 === 0 || xo === 0) ? 0.35 : 0.8 + 0.2 * h2((x + (row % 2) * 8) >> 4, row); });
  MT = {
    rock: M('rock', '#8a8a8a', { map: rockTex, side: THREE.DoubleSide }), shelf: M('rock', '#303030', { map: rockTex, side: THREE.DoubleSide }), tower: M('tower', Wt, { map: stoneTex }), dark: M('dark', B),
    lamp: M('lamp', Wt, { emissive: Wt }), crystal: M('crystal', Wt, { emissive: Wt }), sea: M('sky', Wt, { map: seaTex, emissive: '#262626', side: THREE.DoubleSide }),
  };
  MT.lamp.fog = false; MT.sea.fog = false;
  MT.sunDisc = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'void main() { gl_FragColor = vec4(4.0); }' }); MT.sunDisc.userData.band = PAL.band('lamp'); MT.sunDisc.userData.onFlags = () => {};
  MT.sunHalo = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthWrite: false, fog: false, transparent: false,
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vU;
      float bay(vec2 p) { vec2 q = mod(floor(p), 4.0); return (mod(q.x + q.y * 2.0, 4.0) * 4.0 + mod(q.x * 3.0 + q.y, 4.0) * 1.0) / 16.0 + 0.03; }
      void main() { float d = length(vU - 0.5) * 2.0; float dens = 0.8 * pow(max(0.0, 1.0 - d), 1.6) * step(0.5, d); if (bay(gl_FragCoord.xy) > dens) discard; gl_FragColor = vec4(1.0); }` });
  MT.sunHalo.userData.band = PAL.band('lamp'); MT.sunHalo.userData.onFlags = () => {};
  const glintTex = K.canvasTex(64, (x, y) => { const r = 0.5 + 0.5 * Math.sin((x + 3 * Math.sin(y * 0.2)) * 0.31) * Math.sin((y + 3 * Math.sin(x * 0.17)) * 0.27); return Math.pow(Math.max(0, 1 - Math.abs(r - 0.6) * 6), 1.3); });
  glintTex.wrapS = glintTex.wrapT = THREE.RepeatWrapping;
  MT.glint = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthWrite: false, fog: false, uniforms: { map: { value: glintTex } },
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D map; varying vec2 vU;
      float bay(vec2 p) { vec2 q = mod(floor(p), 4.0); return (mod(q.x + q.y * 2.0, 4.0) * 4.0 + mod(q.x * 3.0 + q.y, 4.0) * 1.0) / 16.0 + 0.03; }
      void main() { float d = length(vU - 0.5) * 2.0; float g = texture2D(map, vU * 9.0).r; float dens = g * pow(max(0.0, 1.0 - d), 1.1) * 1.9; if (bay(gl_FragCoord.xy) > dens) discard; gl_FragColor = vec4(1.0); }` });
  MT.glint.map = glintTex; MT.glint.userData.band = PAL.band('lamp'); MT.glint.userData.onFlags = () => {};
  // Z5: a god ray is a faint additive veil, not a solid: soft across its width, brightest under the surface and gone
  // before the floor, every other screen row left out (the dithered-shaft habit of pixel art), breathing slowly
  MT.rayU = { t: { value: 0 } };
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
        float dens = 0.5 * pow(max(0.0, 1.0 - along), 0.9);
        if (bay(gl_FragCoord.xy) > dens) discard;
        gl_FragColor = vec4(1.0);
      }`,
  });
  MT.shaft = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthWrite: false, fog: false,
    vertexShader: MT.beam.vertexShader, fragmentShader: MT.beam.fragmentShader.replace('0.5 * pow(max(0.0, 1.0 - along), 0.9)', '0.34 * pow(1.0 - vU.y, 1.3)').replace('0.62 * pow(max(0.0, 1.0 - along), 0.9)', '0.34 * pow(1.0 - vU.y, 1.3)'),
  });
  MT.shaft.userData.band = PAL.band('lamp'); MT.shaft.userData.onFlags = () => {};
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
  G.add(surf(60, 70, (u, v) => { const x = -75 + 190 * u, z = -15 + 215 * v; return [x, ROOF(x, z), z]; }, MT.sea));
  // left wall (x ~ -52 with a bay), right wall, far wall
  const wl = (y, z) => -50 - 8 * (vn(y * 0.08, z * 0.05) - 0.5) * 2 - 10 * Math.max(0, (z - 80) / 120) - 4 * vn(y * 0.3, z * 0.3);
  G.add(surf(24, 50, (u, v) => { const y = WATER_Y + (ROOF(-50, -15 + 215 * v) + 2 - WATER_Y) * u, z = -15 + 215 * v; return [wl(y, z), y, z]; }, MT.rock));
  const wr = (y, z) => 78 + 14 * (vn(y * 0.07 + 5, z * 0.05) - 0.5) * 2 + 3 * vn(y * 0.3, z * 0.3);
  G.add(surf(24, 50, (u, v) => { const y = WATER_Y + (ROOF(78, -15 + 215 * v) + 2 - WATER_Y) * u, z = -15 + 215 * v; return [wr(y, z), y, z]; }, MT.rock));
  const wf = (x, y) => 192 + 10 * (vn(x * 0.06, y * 0.09) - 0.5) * 2 + 3 * vn(x * 0.3, y * 0.3);
  G.add(surf(48, 20, (u, v) => { const x = -75 + 190 * u, y = WATER_Y + (ROOF(x, 190) + 3 - WATER_Y) * v; return [x, y, wf(x, y)]; }, MT.rock));
}
function buildLanding(G) {
  // the shore we stand on: a shelf of rock at y 0 with a few stone steps down into the sea, rubble round its lip
  G.add(surf(30, 22, (u, v) => { const x = -40 + 74 * u, z = -14 + 25 * v, e = 7 + 2.5 * (vn(x * 0.2, 1) - 0.5) - 1.6 * Math.abs(x * 0.04), y = z < e ? 0.12 * (vn(x * 0.5, z * 0.5) - 0.5) : -((z - e) * 1.1) - 0.2 * vn(x, z); return [x, Math.max(WATER_Y - 1.5, y), z]; }, MT.shelf));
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
  for (const yb of [3, 8, 13, 18].map((v) => v * 1.0)) { const ra = T.r0 + (T.r1 - T.r0) * (yb / T.h) + 0.02, rb = T.r0 + (T.r1 - T.r0) * ((yb + 2.4) / T.h) + 0.02; seg(yb, yb + 2.4, ra, rb, MT.dark); }   // painted bands
  seg(T.h, T.h + 0.5, 3.5, 3.5, MT.tower);                                    // the gallery
  const lamp = seg(T.h + 0.5, T.h + 3.0, 1.5, 1.5, MT.lamp); lamp.castShadow = false;
  seg(T.h + 3.0, T.h + 3.35, 2.1, 2.1, MT.tower); seg(T.h + 3.35, T.h + 5.2, 2.0, 0.0, MT.tower);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, p = mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), MT.tower); p.position.copy(V(T.x + 3.4 * Math.cos(a), y0 + T.h + 1.2, T.z + 3.4 * Math.sin(a))); G.add(p); }
  // a door and two slits on the near side
  G.add(K.box(T.x - 0.65, T.x + 0.65, y0, y0 + 2.6, T.z - 3.3, T.z - 2.9, MT.dark));
  for (const y of [5.6, 10.5, 15.5]) G.add(K.box(T.x - 0.25, T.x + 0.25, y0 + y, y0 + y + 1.4, T.z - 2.7, T.z - 2.4, MT.dark));
  return y0 + T.h + 1.75;   // the lantern's y
}
// Y: far pillars (stalactite meets stalagmite) in layers of distance, a second small islet, and trace-veins in the roof
function buildDepth(G) {
  for (let k = 0; k < 16; k++) {                         // pillars on the far shore: rows at 80..175, each fainter by fog
    const z = 70 + 105 * h2(k, 80), x = -40 + 100 * h2(k, 81), r = 1.0 + 1.6 * h2(k, 82), ytop = ROOF(x, z) + 1.0, h = ytop - WATER_Y;
    const g = new THREE.CylinderGeometry(r * 0.7, r * 1.15, h, 7, 1); const m = mesh(g, MT.rock); m.position.copy(V(x, WATER_Y + h / 2, z)); m.rotation.y = k; G.add(m);
    const b = mesh(new THREE.IcosahedronGeometry(r * 1.6, 0), MT.rock); b.scale.y = 0.5; b.position.copy(V(x, WATER_Y, z)); G.add(b);
  }
  for (let k = 0; k < 22; k++) {                          // stalagmites rising from the shallows
    const x = -38 + 76 * h2(k, 85), z = 14 + 70 * h2(k, 86), L = 0.8 + 3.6 * Math.pow(h2(k, 87), 1.6), r = 0.25 + 0.2 * L;
    if (Math.abs(x) < 4 && z < 60) continue;
    const g = new THREE.ConeGeometry(r, L, 6, 1); const m = mesh(g, MT.rock); m.position.copy(V(x, WATER_Y + L / 2 - 0.1, z)); m.rotation.y = k; G.add(m);
  }
  // a second, smaller islet with a cairn, off to the right, nearer
  const I2 = { x: 26, z: 24, r: 4.5 };
  G.add(surf(18, 10, (u, v) => { const a = u * TAU, rr = I2.r * (0.4 + 0.6 * v) * (0.85 + 0.3 * vn(Math.cos(a) * 2 + 9, Math.sin(a) * 2)), y = WATER_Y - 0.4 + 2.0 * Math.pow(1 - v, 0.8) + 0.3 * vn(a * 3, v * 5); return [I2.x + rr * Math.cos(a), y, I2.z + rr * Math.sin(a) * 0.9]; }, MT.rock));
  for (let k = 0; k < 4; k++) { const m = mesh(new THREE.CylinderGeometry(0.5 - k * 0.1, 0.62 - k * 0.1, 0.5, 7), MT.tower); m.position.copy(V(I2.x, WATER_Y + 1.7 + k * 0.5, I2.z)); G.add(m); }
  const cp = new THREE.PointLight(0xffffff, 2, 10, 1.4); cp.position.copy(V(I2.x, WATER_Y + 4.2, I2.z - 1)); G.add(cp);
}
const worlds = new Map();
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildCavern(G); buildLanding(G); buildDepth(G);
  const ly = buildIsland(G);
  // the sea: the kit's shared water (dark, glossy, rippled, glints from the lamps), a bright line where it meets the rock
  const ws = K.waterSurface(-48, 76, -6, 188, WATER_Y, MT.water, MT.edge, { edgeW: 0.5, edges: 'nsew' }); G.add(ws.group);
  anim.push((t) => ws.tick(t));
  // Z4: a sun disc seen through the surface, and god rays (crepuscular shafts) fanning from it, slanted, down to the sea
  const SUN = { x: -19, z: 28 }, SY = ROOF(SUN.x, SUN.z) - 1.1;
  const sunD = new THREE.Mesh(new THREE.CircleGeometry(4.2, 28), MT.sunDisc); sunD.rotation.x = Math.PI / 2; sunD.position.copy(V(SUN.x, SY, SUN.z)); sunD.renderOrder = 4; G.add(sunD);
  const sunH = new THREE.Mesh(new THREE.CircleGeometry(9, 28), MT.sunHalo); sunH.rotation.x = Math.PI / 2; sunH.position.copy(V(SUN.x, SY - 0.08, SUN.z)); sunH.renderOrder = 1; G.add(sunH);
  const sunL = new THREE.SpotLight(0xffffff, 1500, 120, 0.42, 0.7, 1.1); sunL.castShadow = false; sunL.position.copy(V(SUN.x, SY - 1, SUN.z)); const sunT = new THREE.Object3D(); sunT.position.copy(V(-2, 3, 34)); G.add(sunL, sunT); sunL.target = sunT;
  // Z5: twelve thin, sparse shafts instead of seven opaque wedges. They start along the water ceiling around the sun (not
  // from one point) and lean away from a virtual sun 30 m above the surface, so they fan gently as refracted light does;
  // each is a camera-facing ribbon drawn additively at low strength, so the rock and the tower show through it.
  const VS = V(SUN.x, SY + 30, SUN.z), rays = [];
  const rayVS = 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const rayFS = `uniform float t, seed, gain, per; varying vec2 vU;
    void main() {
      if (mod(floor(gl_FragCoord.y), 2.0) > 0.5) discard;                       // every other row: a dithered shaft
      float x = vU.x, y = 1.0 - vU.y;                                          // y: 0 at the surface, 1 at the foot
      float across = pow(max(0.0, 1.0 - abs(2.0 * x - 1.0)), 1.6);              // soft edges, no hard side
      float streak = 0.55 + 0.45 * sin(x * 9.0 + seed * 3.7 + 0.6 * sin(6.2832 * t / per + seed));   // inner streaks that drift
      float along = smoothstep(0.0, 0.05, y) * pow(max(0.0, 1.0 - y), 1.25);    // brightest just under the surface, gone at the foot
      float breathe = 0.45 + 0.55 * (0.5 + 0.5 * sin(6.2832 * t / per + seed * 2.1));
      gl_FragColor = vec4(vec3(gain * across * streak * along * breathe), 1.0);
    }`;
  const up = new THREE.Vector3(), tc = new THREE.Vector3(), ax = new THREE.Vector3(), sd = new THREE.Vector3(), nm = new THREE.Vector3();
  const ROWS = [[-44, 18, 1.6], [-37, 34, 0.9], [-31, 22, 2.2], [-27, 40, 1.1], [-22, 16, 1.4], [-16, 30, 2.6], [-12, 44, 0.8], [-7, 22, 1.8], [-1, 36, 1.0], [5, 18, 2.0], [11, 30, 0.9], [-49, 42, 1.2]];
  ROWS.forEach(([ox, oz, w], i) => {
    const o = V(ox, ROOF(ox, oz) - 0.3, oz), dir = o.clone().sub(VS).normalize();
    const L = (o.y - WATER_Y) / -dir.y;                                         // down to the sea's level
    const g = new THREE.PlaneGeometry(1, 1); g.translate(0, -0.5, 0);            // top edge at the origin, hanging along -y
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, depthWrite: false, depthTest: true, fog: false, transparent: true,
      blending: THREE.AdditiveBlending, uniforms: { t: MT.rayU.t, seed: { value: i * 1.37 + 0.4 }, gain: { value: 1.3 + 0.7 * h2(i, 91) }, per: { value: [9, 11, 13, 7][i % 4] } },
      vertexShader: rayVS, fragmentShader: rayFS });
    m.userData.band = PAL.band('lamp'); m.userData.onFlags = () => {};
    const r = new THREE.Mesh(g, m); r.frustumCulled = false; r.renderOrder = 2; r.castShadow = false; r.receiveShadow = false;
    r.position.copy(o); r.scale.set(w * 1.8, L, 1); G.add(r);
    // facing: turn the ribbon about its own axis toward the camera; the slow sway tilts the axis a little.
    // In the kit's id pass the ribbon draws nothing (drawRange 0), so it never cuts edges or creases into the rock.
    r.onBeforeRender = (rd, sc, cam, geo, mtl) => {
      geo.setDrawRange(0, mtl === m ? Infinity : 0);
      const sw = 0.035 * Math.sin(6.2832 * MT.rayU.t.value / (m.uniforms.per.value * 2) + i);
      ax.copy(dir).applyAxisAngle(up.set(0, 0, 1), sw).normalize().negate();   // the ribbon's +y points back up the shaft
      tc.copy(cam.position).sub(o); sd.crossVectors(ax, tc).normalize(); nm.crossVectors(sd, ax).normalize();
      r.matrix.makeBasis(sd, ax, nm).scale(r.scale).setPosition(o); r.matrixWorld.multiplyMatrices(G.matrixWorld, r.matrix);
      r.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse, r.matrixWorld); r.normalMatrix.getNormalMatrix(r.modelViewMatrix);
    };
    rays.push(r);
  });
  // the ripples of the surface catch the light: a bright net of lines around the disc
  const glintD = new THREE.Mesh(new THREE.CircleGeometry(46, 40), MT.glint); glintD.rotation.x = Math.PI / 2; glintD.position.copy(V(SUN.x, SY - 0.16, SUN.z)); glintD.renderOrder = 1; G.add(glintD);
  anim.push((t) => { MT.glint.map.offset.set(t * 0.02, t * 0.013); MT.rayU.t.value = t; });
  // Z: dark silhouettes in the sea above: a ship's keel, a whale, an anchor chain hanging down
  const sil = (g, x, y, z, ry = 0) => { const m = new THREE.Mesh(g, MT.dark); m.castShadow = false; m.receiveShadow = false; m.position.copy(V(x, y, z)); m.rotation.y = ry; G.add(m); return m; };
  const hull = new THREE.SphereGeometry(1, 14, 8, 0, TAU, Math.PI / 2, Math.PI / 2); hull.scale(16, 5, 3.4);   // a hull seen from below: a keel with its ribs of curve
  sil(hull, -8, ROOF(-8, 34) - 0.4, 34, 0.15); sil(new THREE.BoxGeometry(34, 0.6, 0.8), -8, ROOF(-8, 34) - 0.8, 34, 0.15);   // a mast through the surface
  const wh = new THREE.SphereGeometry(1, 14, 8); wh.scale(9, 1.6, 2.6);
  sil(wh, -32, ROOF(-32, 31) - 0.5, 31, 0.5); sil(new THREE.BoxGeometry(2.6, 0.4, 6), -42, ROOF(-42, 28) - 0.4, 28, 0.5); sil(new THREE.BoxGeometry(3.2, 0.3, 1.2), -26, ROOF(-26, 33) - 0.4, 33, 0.5);
  const chx = -30, chz = 44, top = ROOF(chx, chz);   // chain hanging from the surface, ending in an anchor
  for (let k = 0; k < 14; k++) { const l = new THREE.TorusGeometry(0.45, 0.12, 5, 8); sil(l, chx, top - 0.6 - k * 0.8, chz, k % 2 ? 0 : Math.PI / 2); }
  sil(new THREE.BoxGeometry(0.3, 3, 0.3), chx, top - 13.2, chz); sil(new THREE.BoxGeometry(3, 0.3, 0.3), chx, top - 12.2, chz);
  sil(new THREE.TorusGeometry(1.7, 0.18, 5, 10, Math.PI), chx, top - 14.5, chz).rotation.z = Math.PI;
  anim.push((t) => { MT.sea.map.offset.set(t * 0.012, t * 0.007); });
  // the beam: two opposite cones from the lantern, turning once in 24 s; a spot on each lights the rock it falls on
  const beams = [0, 1].map((i) => {
    const g = new THREE.ConeGeometry(4.2, 70, 14, 1, true); g.translate(0, -35, 0); g.rotateZ(Math.PI / 2); g.rotateY(0);   // apex at the origin, opening along +x
    const m = new THREE.Mesh(g, MT.beam); m.frustumCulled = false; m.renderOrder = 3;
    const gr = new THREE.Group(); gr.position.copy(V(T.x, ly, T.z)); gr.add(m); G.add(gr);
    const sp = new THREE.SpotLight(0xffffff, 560, 140, 0.07, 0.6, 1.0); sp.castShadow = false; sp.position.set(0, 0, 0);
    const tg = new THREE.Object3D(); tg.position.set(40, 0, 0); gr.add(sp, tg); sp.target = tg;
    return gr;
  });
  anim.push((t) => beams.forEach((g, i) => { g.rotation.y = (t * TAU) / 26 + i * Math.PI + 0.6; g.rotation.z = 0.2 + 0.03 * Math.sin(t * 0.4 + i); }));
  // the lantern also lights the islet and its near water; the shelf has its own lamp
  const lant = new THREE.PointLight(0xffffff, 110, 110, 1.6); lant.position.copy(V(T.x, ly, T.z)); lant.castShadow = true; lant.shadow.mapSize.set(512, 512); lant.shadow.bias = -0.004; lant.shadow.normalBias = 0.2; lant.shadow.camera.near = 1.2; lant.shadow.camera.far = 90; G.add(lant);
  anim.push((t) => { lant.intensity = 110 * (1 + 0.04 * Math.sin(t * 3.1)); });
  // a lamp over the keeper's door lights the tower's foot and the islet's rock
  const dl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), MT.lamp); dl.position.copy(V(T.x + 1.4, ISLE.top + 2.2, T.z - 3.5)); dl.castShadow = false; G.add(dl);
  const dp = new THREE.PointLight(0xffffff, 14, 24, 1.3); dp.position.copy(V(T.x + 1.4, ISLE.top + 2.3, T.z - 3.8)); G.add(dp);
  // the shelf: a hand lantern on the first bollard
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), MT.lamp); hl.position.copy(V(-6.0, 1.05, 4.6)); hl.castShadow = false; G.add(hl);
  const hp = new THREE.PointLight(0xffffff, 3.0, 9, 1.5); hp.position.copy(V(-5.8, 1.3, 4.2)); hp.castShadow = false; G.add(hp);
  anim.push((t) => { hp.intensity = 3.0 * (1 + 0.1 * Math.sin(t * 5.3) * Math.sin(t * 1.7)); });
  // the lantern's glow on the tower (no shadows: the gallery would hide the shaft from its own light)
  const glow = new THREE.PointLight(0xffffff, 110, 44, 1.2); glow.position.copy(V(T.x, ISLE.top + 12, T.z - 9)); G.add(glow);
  // Z: the sea overhead is the daylight of this place: a few wide, dim lights just under its belly, so the rock's tops and the tower's cap are found from above
  for (const [x, z, i] of [[0, 42, 22], [-26, 60, 26], [32, 70, 26], [4, 105, 30], [-30, 120, 26], [36, 140, 26]]) { const sl = new THREE.PointLight(0xffffff, i, 80, 1.3); sl.position.copy(V(x, ROOF(x, z) - 7, z)); G.add(sl); }
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));
  scene.fog = new THREE.Fog(0x000000, 30, 190);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.15, far: 400 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 215, vy: 98, f: 105, eye: 1.6 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.12, grain: 0, edge: 0.7, crease: 0.4, ao: 0.25 });
}
SCENES['ring-3/z5-3t'] = {
  name: 'Sparse god rays (Z5)',
  title: 'Ring −3: the sea overhead with a sun and faint god rays, one beacon under it (three.js)',
  card: 'Z5 = Z4 with the owner\'s note ("the god rays have gotten out of hand, keep them less literal opaque beam of light and more like god rays, sparser"): the seven solid dithered wedges are gone. In their place twelve thin shafts hang from the water ceiling around the sun, each a faint additive veil (the rock, the hull and the tower show through), soft at both sides, brightest just under the surface and gone before the sea, every other pixel row left out as pixel-art shafts are. They lean away from the sun so they fan gently, their inner streaks drift and each one breathes on its own 7 to 13 s cycle with a slight sway. The sun disc, its halo and glints stay. Sound: wet rock, stone tower, water overhead and below · cavern · the beacon turns every 26 s, the god rays breathe on 7 to 13 s cycles, the sea ceiling and glints drift slowly',
  layer: 'ring-3', mode: 'gray', customPal: null,
  s2: { default: 1 },
  ramps: { sky: [G0, G1, G2, G3, G4], rock: [G0, G1, G2, G3, G4], tower: [G0, G1, G2, G3, G4], water: [G0, G1, G2, G3, G4], lamp: [G0, G1, G2, G3, G4], crystal: [G0, G1, G2, G3, G4], dark: [G0, G1, G2, G3, G4] },
  takes: [
    { id: 'Z4a', name: 'The sun through the surface', area: 'light', refs: ['r8', 'r1', 'r4'],
      seen: 'Seen from under water, the sun is a bright disc broken by ripples, with a halo (the Maki Cave and Martel Lake photos show the light coming from one patch).',
      rule: 'One bright disc and a halo on the water ceiling, ripples catching light around it; it is the brightest thing overhead.',
      apply: 'A white disc 1 m under the roof with a dithered halo and a glint net; the sea ceiling darkened.' },
    { id: 'Z5a', name: 'See-through shafts', area: 'light', refs: ['r12', 'r13', 'r15'],
      seen: 'In Hammershøi the beams are a faint veil: the wall and floor read straight through them. The Godot pixel god-ray shader draws its shafts at low opacity over a brick wall that stays legible.',
      rule: 'A ray adds a little light to what is behind it; it never covers it. Nothing behind a shaft is lost.',
      apply: 'Camera-facing ribbons drawn with additive blending at a low strength, so the quantiser lifts the rock a step or two instead of painting white.' },
    { id: 'Z5b', name: 'Thin and sparse', area: 'form', refs: ['r14', 'r15', 'r12'],
      seen: 'The Bari rose-window light falls as many thin parallel shafts with dark gaps; the underwater background draws a few narrow tapered rays, far apart.',
      rule: 'Many narrow shafts with gaps wider than the shafts, spread along the ceiling, not one fan from a point.',
      apply: 'Twelve ribbons 1.5 to 5 m wide, origins spread 60 m along the ceiling around the sun, leaning away from a virtual sun 30 m above the surface.' },
    { id: 'Z5c', name: 'Bright at the surface, gone at depth', area: 'palette', refs: ['r15', 'r12', 'r8'],
      seen: 'Under water the shafts are strongest just below the surface and dissolve long before the bottom (the underwater background; the Godot shader fades the bottom).',
      rule: 'Light falls off along the shaft and across it; the foot of a shaft is invisible.',
      apply: 'Strength = soft edge across x (1 - |2x - 1|)^1.6 times (1 - depth)^1.25, faded in over the first 5% so the top has no hard line.' },
    { id: 'Z5d', name: 'Dithered rows', area: 'texture', refs: ['r11', 'r12', 'r13'],
      seen: 'Pixel-art light shafts are often drawn on every other row or column so the scene shows between the lines.',
      rule: 'A shaft is a screen of lines, never a filled shape.',
      apply: 'Every odd screen row is discarded; the inner streaks are a slow sine across the width.' },
    { id: 'Z5e', name: 'Breathing, swaying', area: 'motion', refs: ['r12', 'r15', 'r8'],
      seen: 'Underwater shafts shift as the waves above move; the Godot shader offsets its ray layers by a slow sine of time.',
      rule: 'Each shaft brightens and fades on its own slow cycle and leans a little; the streaks inside drift.',
      apply: 'Per-shaft periods of 7, 9, 11 and 13 s for the breath, double that for a 2 degree sway, with a phase per shaft.' },
    { id: 'Z4c', name: 'Props on a dark floor', area: 'palette', refs: ['r10', 'r11', 'r5'],
      seen: 'White props read on dark ground (the Kenney one-bit pack: white on black).',
      rule: 'Nothing bright behind or under the props: a dark rock shelf, the sea lights moved off it.',
      apply: 'A near-black shelf material and the sea light over the shelf moved far back.' },
    { id: 'Z1', name: 'The sea is the roof', area: 'form', refs: ['r1', 'r2', 'r6'],
      seen: 'Cave roofs read as a vault; Piranesi\'s vaults are a single great ceiling over small figures.',
      rule: 'One broad overhead surface, plainly water, sagging in the middle and meeting the rock at a lip.',
      apply: 'A gridded sea underside 30 to 33 m up, belly 3.5 m lower in the middle, wave-crest texture, walls rising to meet it.' },
    { id: 'Z2', name: 'Pillars hold it up', area: 'form', refs: ['r6', 'r7', 'r3'],
      seen: 'Piranesi\'s halls are carried by a few huge piers; cave pillars join floor to roof.',
      rule: 'Far columns run from the black sea to the sea overhead, which says how heavy and how held it is.',
      apply: 'Sixteen rock pillars from water to the belly, fainter with distance by fog.' },
    { id: 'Z3', name: 'Daylight from the wrong side', area: 'light', refs: ['r8', 'r9', 'r4'],
      seen: 'A lighthouse lantern is the one strong light; under water, surface light is dim and comes from above.',
      rule: 'The overhead sea glows grey and lights the tops of things; the lantern and its beams stay the strongest whites.',
      apply: 'An emissive crest texture on the sea, six wide dim point lights under it, the lantern and spots as before.' },
    { id: 'Z4', name: 'Five greys', area: 'palette', refs: ['r10', 'r11', 'r5'],
      seen: 'The Kenney one-bit pack and plain rock both read in a few flat values.',
      rule: 'Five grey levels instead of one bit, still black and white in character.',
      apply: 'Gray mode (12, 70, 130, 190, 240); the lantern and tower stay the whites; edge, crease and spread turned down.' },
    { id: 'Z6', name: 'Calm strata', area: 'texture', refs: ['r10', 'r2', 'r7'],
      seen: 'Cut rock shows a few broad beds, not noise.',
      rule: 'Wide value bands on the walls, no speckle, cracks or glints.',
      apply: 'A strata texture with faint noise; flat shading on every rock mesh.' },
    { id: 'Z5', name: 'Nothing sparkles', area: 'motion', refs: ['r8', 'r3', 'r2'],
      seen: 'A lighthouse is known by its turning light alone.',
      rule: 'The beam is the one moving bright thing; the sea below and the lamps are quiet.',
      apply: 'Cut the dash rows, reflections, lapping lines, crystal and traces; keep the turning beam and a faint lamp breath.' },
  ],
  thumbs: [
    { label: 'from the shelf, the beacon across the water, the sea overhead', vy: 142, f: 96, fl: [146, 168, 12, 122], pp: 70 },
    { label: 'looking up: the sea\'s underside', vy: 132, f: 95, eye: 1.6, fl: [146, 168, 12, 122], pp: 70 },
    { label: 'on the islet, looking up the tower to the sea', ex: 5, ez: 20, vx: 150, vy: 135, f: 120, eye: 1.4, fl: [150, 168, 20, 280], pp: 90 },
    { label: 'low on the water', eye: 0.5, vy: 105, f: 90, fl: [146, 168, 12, 122], pp: 60 },
    { label: 'the far wall and the sea\'s edge', ex: -20, ez: 20, vx: 80, vy: 110, f: 110, eye: 2.4, fl: [145, 168, 150, 290], pp: 75 },
    { label: 'above the stair, down to the water', ex: 0, ez: 1, vx: 190, vy: 80, f: 110, eye: 3.2, fl: [140, 168, 20, 280], pp: 80 },
    { label: 'wide, the beacon small', f: 62, vy: 92, fl: [146, 168, 12, 122], pp: 50 },
  ],
  pick: 0,
  pickWhy: 'It has the whole idea in one frame: a shelf we stand on, black water, one tower on its islet, and above them all a sea whose light now falls in faint shafts instead of solid wedges.',
  landed: {
    Z4a: 'partly: the sun sits near the top centre of the frame with a halo, clearly the brightest patch overhead, but it renders light grey, not the palette white',
    Z5a: 'yes: the hull, the rock walls and the tower read through every shaft; nothing is painted white by a ray',
    Z5b: 'yes: about a dozen narrow shafts with wide dark gaps, spread along the ceiling left and right of the sun',
    Z5c: 'partly: the shafts are brightest under the surface and gone above the shelf; near the sun they cross the dark hull, where they read best',
    Z5d: 'yes: every shaft is drawn on alternate rows, a screen of grey lines',
    Z5e: 'partly: the breath and the drifting streaks show between motion frames; the sway is small at 300 px',
    Z4c: 'yes: the shelf is dark, the white props are crisp against it and the fog does not touch them',
    Z1: 'yes: the roof is a rippled sea underside with a sun in it', Z2: 'partly: far pillars as before, thin in the fog',
    Z3: 'yes: the sun spot and the lantern are the lights', Z4: 'yes: five greys', Z6: 'yes: broad strata', Z5: 'partly: the beam turns and the sun glints drift slowly',
  },
  render(F, fl, P) {
    return { L: { amb: 0.3, key: { dir: [0, -1, 0], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
