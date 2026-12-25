// Three ways down into Ring -2, where the machine stops the world: you go on falling, what you pass has stopped. Card, takes, credits: ../art/ways-ring-2/. The kit: ../descents.js
// Built in metres of the room itself (x right, y up from its floor, z away; the approved eye stands at 0, 1.6, 0; the phone's at 3.5).
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part } = SP_WAYS_KIT;
const D = 4.5, F = 118, k = D / F, TOP = 38, CEIL = 8.2, SKY = 8.4, CROWN = 10.1, HX = 4.9; // rows are counted at our wall; the room above rests at TOP, the vault's planks lie from CEIL to SKY
const V = (x, y, z) => new THREE.Vector3(x, y, -z), h2 = hash2, mix = (a, b, t) => a + (b - a) * t;
const eyeAt = () => window.SP_PHONE?.camera.position.y ?? 1.6;
// ---- textures: 1 = the material's own grey
let TX = null;
const tex = () => (TX ??= {
  none: K.canvasTex(4, () => 1),
  ashlar: K.canvasTex(128, (x, y) => { const r = y >> 4, w = [26, 32, 21.334][r % 3], u = (x + h2(r, 3) * 128) % 128, c = Math.floor(u / w), f = u - c * w, g = y & 15; if (g < 1 || f < 1) return 0.35; const e = Math.min(f, w - f, g, 16 - g); return 0.76 + (h2(c + 1, r + 9) - 0.5) * 0.36 - (e < 2.2 ? 0.1 : 0) + (tnoise(x / 8, y / 8, 16) - 0.5) * 0.25 - (h2(x * 3, y * 5) > 0.97 ? 0.2 : 0); }),
  rock: K.canvasTex(128, (x, y) => 0.84 + (tnoise(x / 8, y / 4, 16) - 0.5) * 0.35 + (tnoise(x / 2, y / 2, 64) - 0.5) * 0.22 - (h2(x * 3, y * 7) > 0.975 ? 0.25 : 0)),
  wood: K.canvasTex(64, (x, y) => (y % 16 === 0 ? 0.4 : 0.8 + (h2(y, 5 + (y >> 4)) - 0.5) * 0.24 + (tnoise(x / 16, y / 2, 32) - 0.5) * 0.25)),
  iron: K.canvasTex(64, (x, y) => 0.84 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.35 - 0.4 * Math.max(0, tnoise(x / 2, y / 16, 32) - 0.55) - (h2(x * 3, y * 11) > 0.975 ? 0.25 : 0)),
  // panelling: a dark paper with a small lozenge, under it nothing that asks to be looked at
  paper: K.canvasTex(64, (x, y) => { const u = Math.abs((x % 32) - 16), v = Math.abs((y % 32) - 16), d = u + v; return (d > 12 && d < 14 ? 1 : d < 3 ? 0.95 : 0.68) + (h2(x, y) - 0.5) * 0.08; }),
  // the bell's bronze, its height from crown (0) to lip (1): lines, a band of leaves at the shoulder, one at the waist
  bronze: K.canvasTex(128, (x, y) => { const v = 1 - y / 128; let g = 0.82 + (tnoise(x / 6, y / 16, 128 / 6 | 0) - 0.5) * 0.3 - 0.3 * Math.max(0, tnoise(x / 3, y / 32, 42) - 0.6); const leaf = (a, b, n) => { if (v < a || v > b) return; const u = ((x * n) / 128) % 1 - 0.5, q = (v - a) / (b - a); g = Math.abs(u) < 0.4 * Math.sin(Math.PI * q) ** 0.7 && Math.abs(u) > 0.06 ? 1.25 : 0.5; }; leaf(0.2, 0.27, 8); leaf(0.6, 0.65, 12); return g; }),
  sally: K.canvasTex(32, (x, y) => ((x + y) % 16 < 8 ? 1 : 0.35) - (h2(x, y) > 0.7 ? 0.2 : 0)),
});
// ---- one light for all three: a key from the upper left, a little sky, and the nearest lamps. One program for everything but the clocks' faces ------------
const LIGHT = `uniform vec4 lamps[4]; uniform vec3 at; uniform float eyeY;
  float lit(vec3 N, vec3 E, float alb, float gloss, float key) { vec3 L = normalize(vec3(-0.5, 0.52, 0.69)); float g = 0.2 + 0.1 * N.y + key * max(dot(N, L), 0.0), s = pow(max(dot(N, normalize(L + E)), 0.0), 34.0) * key;
    for (int i = 0; i < 4; i++) { vec3 d = lamps[i].xyz - vW; float q = length(d); d /= q; g += lamps[i].w * (0.25 + 0.75 * max(dot(N, d), 0.0)) / (1.0 + q * q * 0.55); s += 0.5 * lamps[i].w * pow(max(dot(N, normalize(d + E)), 0.0), 34.0) / (1.0 + q * q * 0.4); }
    return (alb * g + gloss * s) * exp(-max(distance(vW, at) - 6.0, 0.0) * 0.1); }`;
const HEAD = 'varying vec3 vN, vW; varying vec2 vU; varying float vT; varying vec4 vC;';
const VS = `attribute float aT; attribute vec4 aC; ${HEAD}
void main() { vU = uv; vT = aT; vC = aC; vec3 n = normal; vec4 p = vec4(position, 1.0);
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * (n / vec3(dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz), dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz), dot(instanceMatrix[2].xyz, instanceMatrix[2].xyz)));
#endif
  p = modelMatrix * p; vW = p.xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * p; }`;
const NORMAL = 'vec3 N = facet > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN), E = normalize(cameraPosition - vW); if (dot(N, E) < 0.0) N = -N;';
const PLAIN = 'uniform sampler2D map; uniform float alb, gloss, glow, key, facet;';
// ---- a set: its group, its materials, and what all three need -------------------------------------------------------------
function set(c) {
  const root = c.g.parent, EYE = eyeAt(), PH = window.SP_PHONE, M = new THREE.Group(), T = tex(), O = new THREE.Object3D(); M.position.y = -EYE; root.add(M); root.userData.wayDown = true; O.rotation.order = 'YXZ';
  const U = { lamps: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, at: { value: new THREE.Vector3() }, eyeY: { value: 0 } }, made = new Map();
  const shader = (band, frag, own, o = {}) => { const u = { ...U, facet: { value: 0 }, ...own }, m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: `${HEAD}\n${PLAIN}\n${LIGHT}\nvoid main() { ${NORMAL} float lum; ${frag} gl_FragColor = vec4(vec3(max(lum, 0.0)), 1.0); }`, side: o.side ?? THREE.DoubleSide, fog: false });
    m.userData.band = c.pal.band(band); m.userData.onFlags = () => {}; m.userData.idAs = new THREE.ShaderMaterial({ uniforms: { facet: u.facet, band: { value: 0 } }, vertexShader: VS, fragmentShader: `${HEAD}\nuniform float band, facet;\nvoid main() { ${NORMAL} gl_FragColor = vec4(normalize(mat3(viewMatrix) * N) * 0.5 + 0.5, band / 255.0); }`, side: o.side ?? THREE.DoubleSide }); return m; };
  // mat(band, grey 0..1 in light, texture, { gloss, glow, key, facet })
  const mat = (band, alb, map = 'none', { gloss = 0, glow = 0, key = 1, facet = 0 } = {}) => { const n = [band, alb, map, gloss, glow, key, facet].join(); if (!made.has(n)) made.set(n, shader(band, 'lum = lit(N, E, alb * (1.0 + vT) * texture2D(map, vU).r, gloss, key) + glow;', { map: { value: T[map] }, alb: { value: alb }, gloss: { value: gloss }, glow: { value: glow }, key: { value: key }, facet: { value: facet } })); return made.get(n); };
  const add = (geo, m, x = 0, y = 0, z = 0, p = M) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, -z); p.add(q); return q; };
  const box = (x0, x1, y0, y1, z0, z1, m, uv = 2, p = M) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); K.worldUV(g, uv, uv); return add(g, m, 0, 0, 0, p); };
  const lots = (geo, m, n, f, p = M) => { const I = new THREE.InstancedMesh(geo, m, n); for (let i = 0; i < n; i++) { O.position.set(0, 0, 0); O.rotation.set(0, 0, 0); O.scale.set(1, 1, 1); f(O, i); O.updateMatrix(); I.setMatrixAt(i, O.matrix); } I.frustumCulled = false; p.add(I); return I; };
  const rods = (m, L, p = M) => { const G = new THREE.CylinderGeometry(1, 1, 1, 8), I = new THREE.InstancedMesh(G, m, L.length), up = new THREE.Vector3(0, 1, 0), q = new THREE.Object3D(); L.forEach(([a, b, r], i) => { const A = V(...a), d = V(...b).sub(A), l = d.length(); q.position.copy(A).addScaledVector(d, 0.5); q.quaternion.setFromUnitVectors(up, d.normalize()); q.scale.set(r, l, r); q.updateMatrix(); I.setMatrixAt(i, q.matrix); }); I.frustumCulled = false; p.add(I); return I; };
  const tube = (pts, r, m, n = 24, p = M) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => V(...q))), n, r, 6), m, 0, 0, 0, p);
  const L = [], lampAt = (x, y, z, i = 1.6) => L.push([x, y, z, i]);
  // a hurricane lamp: hood, glass alight, wires
  const lantern = (x, y, z, s = 1, p = M) => { const I = mat('iron', 0.2, 'iron'); add(new THREE.CylinderGeometry(0.05 * s, 0.15 * s, 0.1 * s, 10), I, x, y + 0.2 * s, z, p); add(new THREE.CylinderGeometry(0.13 * s, 0.13 * s, 0.05 * s, 10), I, x, y - 0.17 * s, z, p); add(new THREE.IcosahedronGeometry(1, 2), mat('lamp', 1, 'none', { glow: 0.9 }), x, y, z, p).scale.set(0.09 * s, 0.14 * s, 0.09 * s); lots(new THREE.CylinderGeometry(0.009 * s, 0.009 * s, 0.34 * s, 4), I, 4, (o, i) => o.position.set(x + 0.12 * s * Math.cos(i * TAU / 4 + 0.5), y, -z + 0.12 * s * Math.sin(i * TAU / 4 + 0.5)), p); };
  // ---- the end: the vault's planks get a real hatch while it can be seen; the deck beam nearest the eye waits. Whether they show is worked out on each look, so a dive broken off leaves nothing to put back
  const slope = PH ? (1 + PH.camera.projectionMatrix.elements[9]) / PH.camera.projectionMatrix.elements[5] : 100 / F, edge = Math.min(4.5, (CEIL - EYE) / slope - 0.25), low = CEIL - slope * edge - 0.12; let high = false;
  if (low < EYE) throw new Error('ring-2 ways: the hatch would be seen from the room’s own eye');
  const show = () => root.visible && high, aside = (m) => { if (m.userData.aside) return m.userData.aside.push(show); const A = (m.userData.aside = [show]); let own = m.visible; Object.defineProperty(m, 'visible', { get: () => own && !A.some((f) => f()), set: (v) => { own = v; }, configurable: true, enumerable: true }); };
  let hatch = null;
  c.way.push(({ e }) => { const y = EYE + e * k; high = y > low; U.eyeY.value = y; U.at.value.set(0, y, 0);
    if (!hatch) { const scene = root.parent, b = new THREE.Box3(), roofs = [], near = []; scene.updateMatrixWorld(true); scene.traverse((m) => { if (!m.isMesh || m.isInstancedMesh) return; for (let q = m; q; q = q.parent) if (q.userData.wayDown) return; b.setFromObject(m); if (b.min.y > 8.19 && b.max.y < 8.41 && b.max.x - b.min.x > 18) roofs.push(m); else if (b.min.y > 7.6 && b.max.z > -3 && b.min.z < -2.5) near.push(m); });
      if (roofs.length !== 1 || near.length < 2) throw new Error(`ring-2 ways: ${roofs.length} ceilings and ${near.length} parts of the first beam, want 1 and more`);
      const m = roofs[0].userData.mat ?? roofs[0].material; hatch = new THREE.Group(); hatch.position.y = -EYE; for (const [x0, x1, z0, z1] of [[-9.3, 9.3, edge, 10], [-9.3, -HX, -0.5, edge], [HX, 9.3, -0.5, edge]]) hatch.add(K.box(x0, x1, CEIL, SKY, z0, z1, m, { uv: [2.4, 2.4] })); root.add(hatch); hatch.updateMatrixWorld(true); aside(roofs[0]); near.forEach(aside); }
    hatch.visible = M.visible = high;
    const N = L.map((q) => [Math.abs(q[1] - y), q]).sort((a, b) => a[0] - b[0]); U.lamps.value.forEach((v, i) => { const q = N[i]; if (q) v.set(q[1][0], q[1][1], -q[1][2], q[1][3] * cl(1.7 - q[0] / 5)); }); });
  // the old room's floor in section, and the crown of the vault: stone rings with an iron lip
  const iron = mat('iron', 0.34, 'iron', { gloss: 0.12 }), bolt = mat('steel', 0.5, 'iron', { gloss: 0.4 }), stone = mat('stone', 0.4, 'ashlar'), W0 = PH ? 4 : 7, BOLT = new THREE.SphereGeometry(1, 7, 5);
  const bolts = (y, z, r = 0.045, step = 0.42) => { const n = Math.floor((2 * W0) / step); lots(BOLT, bolt, n, (o, i) => { o.position.set(-W0 + step * (i + 0.5), y, -z); o.scale.set(r, r, r * 0.7); }); };
  box(-W0, W0, TOP - 0.34, TOP, D - 0.3, D + 1.4, iron); bolts(TOP - 0.17, D - 0.31); box(-W0, W0, TOP - 1.15, TOP - 0.34, D - 0.1, D + 1.4, stone, 3.2); box(-W0, W0, TOP - 1.32, TOP - 1.15, D - 0.24, D + 1.4, iron);
  { const z = edge; box(-W0 - 2, W0 + 2, SKY, CROWN, z, z + 2, stone, 3.2); for (const s of [-1, 1]) box(s < 0 ? -HX - 2 : HX, s < 0 ? -HX : HX + 2, SKY, CROWN, -0.5, z, stone, 3.2); box(-HX, HX, SKY - 0.02, SKY + 0.3, z - 0.14, z, iron); bolts(SKY + 0.14, z - 0.15); box(-HX, HX, CROWN - 0.24, CROWN + 0.06, z - 0.2, z + 0.4, iron); bolts(CROWN - 0.09, z - 0.21);
    lots(new THREE.BoxGeometry(1, 1, 1), iron, 5, (o, i) => { const x = (i - 2) * 1.95 + 0.98; o.position.set(x, (SKY + CROWN) / 2, -z + 0.06); o.scale.set(0.16, CROWN - SKY, 0.14); }); }
  const time = []; c.moving.push((s) => time.forEach((f) => f(s))); const eye = (f) => c.way.push(({ e }) => { if (high) f(EYE + e * k); });
  return { M, PH, U, T, mat, shader, add, box, lots, rods, tube, lampAt, lantern, iron, bolt, stone, bolts, edge, time, eye, W0 };
}
const way = (name, seconds, ease, build) => ({ name, seconds, ease, open: 0, get top() { return (TOP - eyeAt()) / k; }, build: (c) => build(set(c), c) });

// ---- 2. clocks: all running, each at its own hour; as you come level with one it stops, at ten past ten ------------------------------
const RUN = (rem) => (rem <= 0 ? 0 : (rem * rem) / (rem + 0.7)); // how far a clock still has to go, for an eye so far above its stopping place
function clocks(s) {
  const { M, PH, mat, shader, add, box, lots, rods, lampAt, iron, bolt } = s, Z = 4.5, q = PH ? 0.62 : 1, XW = PH ? 3.4 : 5.9, Y0 = CROWN, dark = mat('wood', 0.2, 'wood', { gloss: 0.08 }), mid = mat('wood', 0.36, 'wood', { gloss: 0.1 }), brass = mat('steel', 0.5, 'iron', { gloss: 0.7 }), black = mat('iron', 0.12, 'none', { gloss: 0.5 });
  box(-7, 7, Y0, TOP - 1.2, Z, Z + 0.3, mat('stone', 0.2, 'paper'), 1.1); for (const d of [-1, 1]) box(d < 0 ? -XW - 0.6 : XW, d < 0 ? -XW : XW + 0.6, Y0, TOP - 1.2, -0.5, Z, mat('stone', 0.2, 'paper'), 1.1);
  const SHELF = [33.4, 29.2, 23.1, 18.9, 13.4]; for (const y of SHELF) { box(-7, 7, y - 0.12, y, Z - 0.62, Z, mid); box(-7, 7, y - 0.26, y - 0.12, Z - 0.48, Z, dark); box(-7, 7, y - 0.62, y - 0.5, Z - 0.08, Z, mid); lots(new THREE.BoxGeometry(0.1, 0.34, 0.36), dark, 12, (o, i) => o.position.set((i - 5.5) * 1.1 + (i < 6 ? -0.05 : 0.05), y - 0.42, -Z + 0.2)); }
  // every clock: [x, y, z, face's radius, kind, yaw]
  const C = [], R = [], free = (x0, x1, y0, y1) => !R.some((r) => x0 < r[1] && x1 > r[0] && y0 < r[3] && y1 > r[2]) && !(x0 < 0.42 * (PH ? 0.9 : 1) && x1 > -0.42 * (PH ? 0.9 : 1)), take = (x, y, r, kind, a, b, c, d) => { R.push([x - a, x + b, y - c, y + d]); C.push([x, y, 0, r, kind]); };
  // the two great ones, the tall cases on the shelves, then whatever fits between
  take(PH ? 1.72 : 2.95, 26.1, PH ? 1.05 : 1.62, 'great', ...(PH ? [1.3, 1.3, 1.4, 1.4] : [2, 2, 2.1, 2.1])); take(PH ? -1.6 : -2.75, 16.1, PH ? 0.95 : 1.4, 'great', ...(PH ? [1.2, 1.2, 1.3, 1.3] : [1.75, 1.75, 1.85, 1.85]));
  for (const [x, i] of PH ? [[-1.3, 0], [1.5, 1], [-1.7, 2], [1.25, 3], [1.6, 4]] : [[-1.9, 0], [3.2, 0], [-3.4, 1], [1.7, 1], [-1.5, 2], [-4, 2], [1.55, 3], [3.9, 3], [2.4, 4], [-1.7, 4], [-4.4, 4]]) { const y = SHELF[i]; if (free(x - 0.5, x + 0.5, y, y + 2.75)) take(x, y + 2.18, 0.32, 'tall', 0.5, 0.5, 2.2, 0.6); }
  const GAS = [35.4, 31.2, 26.6, 21.4, 17, 12.2].map((y, i) => [(i & 1 ? 0.62 : -0.62) * (PH ? 0.9 : 1), y]); for (const [x, y] of GAS) R.push([x - 0.16, x + 0.16, y - 0.42, y + 0.2]);
  for (const y of SHELF) R.push([-9, 9, y - 0.66, y + 0.02]);
  for (let i = 0; i < 2600; i++) { const big = i < 500, r = big ? 0.42 + h2(i, 81) * 0.28 : i < 1300 ? 0.24 + h2(i, 81) * 0.16 : 0.13 + h2(i, 81) * 0.09, x = (h2(i, 82) - 0.5) * 2 * (PH ? 2.9 : 5.3), y = Y0 + 0.5 + h2(i, 83) * (TOP - 2.4 - Y0), drop = h2(i, 84) > 0.55 && r > 0.2, w = r * 1.32; if (y - (drop ? r * 3.1 : w) > Y0 + 0.12 && free(x - w, x + w, y - (drop ? r * 3.1 : w), y + w)) take(x, y, r, drop ? 'drop' : r < 0.2 ? 'watch' : 'round', w, w, drop ? r * 3.1 : w, w); }
  const is = (...n) => C.filter((c) => n.includes(c[4])), at = (o, c, dz, sx, sy = sx, sz = sx) => { o.position.set(c[0], c[1], -Z + dz); o.scale.set(sx, sy, sz); }, turned = (p, n = 26) => new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), n).rotateX(Math.PI / 2);
  const rim = turned([[0.99, 0.1], [1.0, 0.17], [1.06, 0.235], [1.14, 0.25], [1.22, 0.21], [1.27, 0.12], [1.28, 0]], 34), bead = turned([[0.955, 0.1], [0.97, 0.15], [1.005, 0.155], [1.02, 0.11]], 34);
  for (const [n, m] of [[['round', 'great'], black], [['drop'], mid], [['watch'], brass]]) { const L = is(...n); lots(rim, m, L.length, (o, i) => at(o, L[i], 0, L[i][3], L[i][3], Math.min(L[i][3], 0.9))); }
  { const L = is('round', 'great', 'drop', 'tall'); lots(bead, brass, L.length, (o, i) => at(o, L[i], L[i][4] === 'tall' ? 0.36 : 0, L[i][3], L[i][3], Math.min(L[i][3], 0.9))); }
  { const g = is('great'); lots(new THREE.SphereGeometry(1, 8, 6), bolt, g.length * 20, (o, i) => { const c = g[i % g.length], f = (Math.floor(i / g.length) / 20) * TAU; o.position.set(c[0] + Math.cos(f) * c[3] * 1.15, c[1] + Math.sin(f) * c[3] * 1.15, -Z + Math.min(c[3], 0.9) * 0.25); o.scale.setScalar(c[3] * 0.036); }); }
  // cases: the drop case hangs under its dial, the tall one stands on its shelf; each has a window with a bob behind it
  const BOX = new THREE.BoxGeometry(1, 1, 1), parts = [], pale = [], win = [], bob = []; const put = (L, x, y, z, a, b, d, r = 0) => L.push([x, y, z, a, b, d, r]);
  for (const c of is('drop')) { const [x, y, , r] = c; put(parts, x, y - r * 1.95, 0.11 * r + 0.04, r * 1.25, r * 1.9, r * 0.3 + 0.06); put(pale, x, y - r * 2.92, 0.12, r * 1.5, r * 0.14, r * 0.42 + 0.06); put(win, x, y - r * 1.98, 0.27 * r + 0.075, r * 0.86, r * 1.36, 0.01); bob.push([x, y - r * 1.05, 0.27 * r + 0.1, r * 1.3, r * 0.22, y]); }
  for (const c of is('tall')) { const [x, y] = c; put(parts, x, y - 1.98, 0.24, 0.84, 0.4, 0.48); put(parts, x, y - 1.2, 0.2, 0.56, 1.3, 0.34); put(parts, x, y, 0.21, 0.82, 0.94, 0.42); put(pale, x, y - 1.76, 0.25, 0.9, 0.06, 0.52); put(pale, x, y - 0.52, 0.24, 0.9, 0.08, 0.5); put(pale, x, y + 0.5, 0.24, 0.94, 0.08, 0.52); for (const d of [-1, 1]) { put(pale, x + d * 0.39, y, 0.41, 0.06, 0.92, 0.06); put(pale, x + d * 0.24, y + 0.6, 0.24, 0.42, 0.06, 0.4, -d * 0.35); } put(win, x, y - 1.16, 0.375, 0.36, 0.98, 0.01); bob.push([x, y - 0.72, 0.4, 0.72, 0.105, y]); }
  lots(BOX, mid, parts.length, (o, i) => { const [x, y, z, a, b, d] = parts[i]; o.position.set(x, y, -Z + z); o.scale.set(a, b, d); }); lots(BOX, dark, pale.length, (o, i) => { const [x, y, z, a, b, d, r] = pale[i]; o.position.set(x, y, -Z + z); o.scale.set(a, b, d); o.rotation.z = r; }); lots(BOX, mat('iron', 0.05), win.length, (o, i) => { const [x, y, z, a, b, d] = win[i]; o.position.set(x, y, -Z + z); o.scale.set(a, b, d); });
  const tall = is('tall'); lots(new THREE.SphereGeometry(0.075, 10, 8), brass, tall.length * 3, (o, i) => { const c = tall[(i / 3) | 0], d = (i % 3) - 1; o.position.set(c[0] + d * 0.38, c[1] + (d ? 0.6 : 0.82), -Z + 0.28); });
  const O = new THREE.Object3D(), rod = lots(BOX, brass, bob.length, () => {}), disc = lots(new THREE.SphereGeometry(1, 14, 10), brass, bob.length, () => {}); // a bob stops at the end of its swing
  s.eye((y) => { bob.forEach(([x, by, z, l, r, cy], i) => { const a = 0.2 * Math.cos(RUN(y - cy + 0.45) * 2.6 + 0) * (i & 1 ? 1 : -1), dx = Math.sin(a), dy = -Math.cos(a); O.rotation.set(0, 0, a); O.position.set(x + dx * l * 0.5, by + dy * l * 0.5, -Z + z); O.scale.set(r * 0.13, l, 0.01); O.updateMatrix(); rod.setMatrixAt(i, O.matrix); O.position.set(x + dx * l, by + dy * l, -Z + z); O.scale.set(r, r, 0.02); O.updateMatrix(); disc.setMatrixAt(i, O.matrix); }); rod.instanceMatrix.needsUpdate = disc.instanceMatrix.needsUpdate = true; });
  // watches on long chains close by the eye: the thing that rushes past
  const near = [], links = []; for (const [x, z, y0, step] of PH ? [[-0.86, 2.1, 36, 4.9], [1.0, 2.5, 33.6, 5.6]] : [[-1.5, 2.05, 36, 4.9], [1.95, 2.5, 33.6, 5.6]]) { rods(brass, []); for (let y = Y0 + 0.4; y < TOP; y += 0.105) links.push([x, y, z]); for (let y = y0; y > Y0 + 1.6; y -= step) near.push([x, y, z, 0.27 + h2(y * 7 | 0, 3) * 0.06, 'near']); }
  lots(new THREE.TorusGeometry(0.036, 0.0125, 5, 9), brass, links.length, (o, i) => { o.position.set(links[i][0], links[i][1], -links[i][2]); o.scale.y = 1.7; o.rotation.y = i & 1 ? Math.PI / 2 : 0.2; });
  const NR = turned([[0, -0.36], [0.6, -0.34], [0.95, -0.2], [1.1, 0], [1.13, 0.1], [1.08, 0.2], [0.98, 0.2], [0.97, 0.12]], 26); lots(NR, brass, near.length, (o, i) => { const c = near[i]; o.position.set(c[0], c[1], -c[2] + 0.09); o.scale.setScalar(c[3]); }); lots(new THREE.TorusGeometry(0.3, 0.06, 6, 14), brass, near.length, (o, i) => { const c = near[i]; o.position.set(c[0], c[1] + c[3] * 1.5, -c[2] + 0.09); o.scale.setScalar(c[3]); }); lots(new THREE.CylinderGeometry(0.11, 0.14, 0.24, 10), brass, near.length, (o, i) => { const c = near[i]; o.position.set(c[0], c[1] + c[3] * 1.2, -c[2] + 0.09); o.scale.setScalar(c[3]); });
  // the faces: enamel with a track, twelve strokes and two hands. aC: where its clock stops, how fast it runs, its size
  { const A = [...C, ...near], G = new THREE.CircleGeometry(1, 40); G.setAttribute('aC', new THREE.InstancedBufferAttribute(new Float32Array(A.flatMap((c, i) => [c[1] - 0.45, (0.95 + 0.8 * h2(i, 91)) * (h2(i, 92) > 0.12 ? 1 : 0.4), c[3], h2(i, 93)])), 4));
    const face = shader('steel', `vec2 p = vU * 2.0 - 1.0; float r = length(p), px = 0.0045 * distance(vW, cameraPosition) / vC.z, rem = max(eyeY - vC.x, 0.0), go = rem * rem / (rem + 0.7) * vC.y, mi = 1.0472 + go, ho = 5.3233 + go / 12.0 * 5.0;
      float ink = smoothstep(px, 0.0, abs(r - 0.93) - 0.012) * 0.7, a = atan(p.x, p.y), h = a / 0.5235988, u = (h - floor(h + 0.5)) * 0.5235988 * r, five = mod(floor(h + 0.5) + 12.0, 3.0) < 0.5 ? 1.6 : 1.0; ink = max(ink, smoothstep(px, 0.0, abs(u) - 0.024 * five) * step(0.66, r) * step(r, 0.86));
      vec2 q = p - vec2(0.035, -0.05); vec2 dm = vec2(sin(mi), cos(mi)), dh = vec2(sin(ho), cos(ho));
      #define HAND(v, d, l, w) smoothstep(px, 0.0, max(abs(dot(v, vec2(d.y, -d.x))) - w * (1.15 - 0.6 * dot(v, d) / l), max(dot(v, d) - l, -dot(v, d) - 0.16)))
      float sh = max(HAND(q, dm, 0.82, 0.04), HAND(q, dh, 0.54, 0.066)), hd = max(max(HAND(p, dm, 0.82, 0.04), HAND(p, dh, 0.54, 0.066)), smoothstep(px, 0.0, r - 0.085));
      float g = lit(N, E, 0.78, 0.25, 1.0) * (0.84 + 0.16 * smoothstep(1.0, 0.5, r)) * (1.0 - 0.35 * smoothstep(0.86, 1.0, r)) + 0.1; lum = mix(mix(g * (1.0 - 0.38 * sh), 0.02, ink), 0.008, hd);`, {});
    const near0 = C.length; lots(G, face, A.length, (o, i) => { const c = A[i], r = c[3]; if (i < near0) o.position.set(c[0], c[1], -Z + (c[4] === 'tall' ? 0.44 : Math.min(r, 0.9) * 0.11 + 0.01)); else o.position.set(c[0], c[1], -c[2] + 0.09 + r * 0.14); o.scale.set(r, r, 1); }); }
  // gas lamps on brackets
  GAS.forEach(([x, y]) => { add(new THREE.IcosahedronGeometry(1, 2), mat('lamp', 1, 'none', { glow: 0.95 }), x, y, Z - 0.42).scale.set(0.085, 0.12, 0.085); add(new THREE.CylinderGeometry(0.09, 0.05, 0.05, 10), brass, x, y - 0.13, Z - 0.42); rods(brass, [[[x, y - 0.16, Z - 0.42], [x, y - 0.3, Z - 0.3], 0.018], [[x, y - 0.3, Z - 0.3], [x, y - 0.24, Z], 0.018]]); add(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 12), brass, x, y - 0.24, Z - 0.02).rotation.x = Math.PI / 2; lampAt(x, y, Z - 1.1, 2.2); });
}

SP_ADD('ring-2', { D, vx: 150, vy: 100, f: F, light: 0xffffff, soft: 0xffffff, bright: 0, haze: 0 }, {
  clocks: way('Down the wall of clocks', 3.6, 0.6, clocks),
});
}
