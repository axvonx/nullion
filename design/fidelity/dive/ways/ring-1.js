// Three ways down into Ring -1, for the owner to pick from (2026-12-24). Card, board and takes: ../art/ways-ring-1/. The kit and the units: ../descents.js
// All three end the same way: the hall's own roof slab is lifted off (`hole`), the lens looks down while the eye goes through, past
// its beams, and everything built here is gone once it is all above the eye, where that lens cannot see it.
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part, kit, run, X0, X1 } = SP_WAYS_KIT;
const EYE = 12.2, YAW = Math.PI / 15, ROW = 0.05, row = (m) => (m - EYE) / ROW; // the approved shot stands 12.2 m up in the hall, turned 12 degrees; a row is 5 cm at 6 m
const V = (x, y, z) => new THREE.Vector3(x, y, -z), UNIT = new THREE.BoxGeometry(1, 1, 1), BALL = new THREE.IcosahedronGeometry(1, 1), POST = new THREE.CylinderGeometry(1, 1, 1, 8), ROCK = new THREE.DodecahedronGeometry(1, 0), UP = new THREE.Vector3(0, 1, 0);
const STUFF = { D: 6, vx: 150, vy: 46, f: 120, light: 0xe0f0ff, soft: 0x9cc8ff, bright: 15, haze: 15,
  dark: ['steel', '#14284a'], iron: ['steel', '#6a8cba'], pale: ['steel', '#9abce4'], stone: ['conc', '#7a9cc8'], stoneD: ['conc', '#3c5e92'], rock: ['rock', '#4a6a98'], rockD: ['rock', '#2a4676'], earth: ['floor', '#26426e'], wood: ['timber', '#86b0e2'], woodD: ['timber', '#3e66a4'],
  brass: ['brass', '#c4e0fa'], brassD: ['brass', '#5c88bc'], brick: ['brick', '#8cb0de'], house: ['brick', '#c0e0ff'], roof: ['roof', '#8aaedc'], roofD: ['roof', '#4a70a8'], cloth: ['cloth', '#8ab4e8'], cable: ['cable', '#6890c4'], lamp: ['bulb', '#ffffff'], win: ['bulb', '#8cc4f4'], winD: ['bulb', '#3470b4'], glass: ['glass', '#b8dcff'], shell: ['floor', '#12264c'] };
// metres: `M` stands under the eye, x right, z ahead, y from the hall's floor; `H` is the hall's own floor plan
function places(c) {
  const M = new THREE.Group(), H = new THREE.Group(), T = new THREE.Group(); M.position.y = -EYE; H.rotation.y = -YAW; T.position.set(-2, 0, 12); H.add(T); M.add(H); c.g.parent.add(M);
  const box = (g, x0, x1, y0, y1, z0, z1, mat, uv = 4) => { const b = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); b.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); K.worldUV(b, uv, uv); const q = new THREE.Mesh(b, mat); g.add(q); return q; };
  // many of one shape: [x, y, z, sx, sy, sz, turn, lean]
  const lots = (g, geo, mat, L) => { if (!L.length) return null; const I = new THREE.InstancedMesh(geo, mat, L.length), o = new THREE.Object3D(); o.rotation.order = 'YXZ'; L.forEach(([x, y, z, a, b = a, d = a, r = 0, l = 0], i) => { o.position.set(x, y, -z); o.scale.set(a, b, d); o.rotation.set(l, r, 0); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; g.add(I); return I; };
  const rods = (g, mat, r, L) => { const I = new THREE.InstancedMesh(POST, mat, L.length), o = new THREE.Object3D(); L.forEach(([a, b, k = 1], i) => { const A = V(...a), d = V(...b).sub(A), l = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(UP, d.normalize()); o.scale.set(r * k, l, r * k); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.frustumCulled = false; g.add(I); return I; };
  return { M, H: T, box, lots, rods };
}
// a light seen through any distance: the hall's haze does not swallow it
const beacon = (c, stuff) => { const k = 'far ' + stuff; if (!c[k]) { const [b, col] = STUFF[stuff]; c[k] = K.mat(c.pal.band(b), col, { emissive: col }); c[k].fog = false; } return c[k]; };
// lit by its own lamps: the picture on it glows by its own light and dark
const litMat = (c, band, colour, glow, map, fog = true) => { const m = K.mat(c.pal.band(band), colour, { map, emissive: glow }); m.emissiveMap = map; m.fog = fog; return m; };
// metal that is round to the eye: its glow follows a lamp up on the left and shines where that lamp is mirrored (the room's own lamps do not reach this far up)
const turned = (m, lamp = [-0.55, 0.5, 0.67], low = 0.16) => { m.onBeforeCompile = (s) => { const at = '#include <emissivemap_fragment>'; if (!s.fragmentShader.includes(at)) throw new Error('ways/ring-1: no place for the light in this material'); s.fragmentShader = s.fragmentShader.replace(at, at + `
  { vec3 L = normalize((viewMatrix * vec4(${lamp.map((v) => v.toFixed(3)).join(', ')}, 0.0)).xyz), E = normalize(vViewPosition); float d = max(dot(normal, L), 0.0), h = pow(max(dot(normal, normalize(L + E)), 0.0), 26.0); totalEmissiveRadiance *= ${low.toFixed(3)} + 1.35 * d * d + 1.6 * h; }`); }; m.customProgramCacheKey = () => 'turned' + lamp + low; return m; };
// the end they share, and the lens: `look(t)` is how far it looks down before the hall (0 to 1)
function finish(c, M, look, deep = 78) {
  c.way.push(({ t, e }) => {
    const y = e * ROW + EYE, wall = c.g.parent.children.find((m) => m.geometry?.parameters?.width === 400); if (wall) wall.position.z = -157; // the dark behind an open roof, as far off as the lens sees
    M.visible = c.g.visible = y > 17.25; window.SP_DOWN = deep * (y > 17.25 ? look(t) : sm(e / 101));
  });
}
const ROOF = { hole: 17, until: 17.25 };
// the strips of light under the slab hang from long rails between the beams
const purlins = (P, c) => { for (const x of [-16.6, -11.4, -2.7, 2.7, 11.4, 16.6]) P.box(P.H, x - 0.09, x + 0.09, 17.4, 17.62, Math.abs(x) < 5 ? 16.9 : -4, 50, c.m('pale', 'plate'), 3); };
let TEX = null;
const tex = () => (TEX ??= {
  pool: K.canvasTex(64, (x, y) => { let v = 0.74; for (const [a, b, r] of [[16, 16, 17], [48, 14, 15], [18, 48, 16], [46, 46, 19], [32, 31, 13]]) v = Math.max(v, 1.05 - Math.hypot(x - a, y - b) / r); return Math.min(1, v) * (x % 8 === 0 || y % 8 === 0 ? 0.72 : 0.92 + (hash2(x >> 3, y >> 3) - 0.5) * 0.16); }),
  wall: K.canvasTex(64, (x, y) => (0.35 + 0.65 * (y / 63)) * (x % 16 < 2 ? 0.6 : 0.9 + (hash2(x >> 1, y >> 2) - 0.5) * 0.15)),
  ground: K.canvasTex(128, (x, y) => { const j = x % 64 === 0 || y % 64 === 0; let v = 0.72 + (tnoise(x / 9, y / 9, 128 / 9) - 0.5) * 0.5 + (tnoise(x / 3, y / 3, 128 / 3) - 0.5) * 0.25; if (hash2(x * 3, y * 7) > 0.985) v += 0.35; return j ? 0.35 : v; }),
  scale: K.canvasTex(64, (x, y) => (y < 3 || y > 60 ? 1 : y < 6 || (y > 26 && y < 29) ? 0.35 : y < 27 ? (x % 8 < 2 ? 0.28 : 0.86) : (x % 32 < 3 ? 0.25 : x % 32 > 12 && x % 32 < 24 && y > 36 && y < 54 && hash2(x >> 2, y >> 2) > 0.45 ? 0.35 : 0.8))),
  night: K.canvasTex(128, (x, y) => 0.6 + (tnoise(x / 16, y / 16, 8) - 0.5) * 0.7 + (hash2(x, y) - 0.5) * 0.12),
});
// where the way comes out: a slab of what lies above, cut through, its lip bolted on; rows
function mouth(c, y0, y1, wall, lip) {
  c.box(X0 - 60, X1 + 60, y0, y1, 0, 60, wall); for (const [a, b] of [[X0 - 200, -14], [314, X1 + 200]]) c.box(a, b, y0, y1, -110, 0, wall);
  c.box(X0 - 60, X1 + 60, y0 - 6, y0 + 16, -10, 60, lip); c.rivets(run(X0, X1, y0 + 5, -11, 15, 1.9), c.m('pale')); c.box(X0 - 60, X1 + 60, y1 - 12, y1, -8, 60, lip); c.rivets(run(X0, X1, y1 - 6, -9, 15, 1.7), c.m('pale'));
  for (const [x, r, s] of [[34, 9, 'iron'], [58, 4, 'pale'], [72, 4, 'pale'], [262, 7, 'iron']]) { c.pipeY(x, -10, r, c.m(s, 'plate'), y0 + 14, y1 - 10); c.lots(c.CYL, c.m('pale'), [[x, y0 + 18, -10, r * 1.6, 5, r * 1.6], [x, y1 - 16, -10, r * 1.6, 5, r * 1.6]]); }
  c.box(214, 236, y0 + 60, y0 + 92, -8, 2, c.m('dark', 'plate')); for (let i = 0; i < 5; i++) c.box(217, 233, y0 + 64 + i * 5.5, y0 + 66.5 + i * 5.5, -9, -7, c.m('pale')); c.lamp(104, y0 + 84, -8); c.lamp(284, y0 + 62, -8);
}
// ---- 1. a plain of lit halls ----------------------------------------------------------------------------------------------
// ---- 2. rings within rings ------------------------------------------------------------------------------------------------
const CX = -0.8, CZ = 15.5; // the hall's own sphere, seen from the shot
const RINGS = [[33, 57, 2.6, 0.1, 0.4, 0.34], [28.5, 49.5, 2.4, 0.16, 2.6, -0.42], [24.5, 42, 2.2, 0.13, 4.4, 0.5], [21, 34.5, 2, 0.1, 1.2, -0.6], [17.8, 28.5, 1.5, 0.12, 3.2, 0.75], [8.8, 24.4, 0.7, 0.24, 4.4, -0.9]]; // radius, height, breadth, tilt, which way it tilts, turning
// the painted night: dark at the crown, lighter down towards the dial's lamps, a pale river of stars across it
let NIGHT = null; const skyMat = (c) => { NIGHT ??= K.canvasTex(256, (x, y) => { const v = y / 255, d = Math.max(0, 1 - Math.abs(v - 0.5) * 2.6), f = (k, s) => tnoise((x / 256) * k, (y / 256) * k, k) * s, cloud = f(12, 0.5) + f(31, 0.3) + f(80, 0.2), way = Math.exp(-(((v - 0.3 - 0.09 * Math.sin((x / 256) * TAU * 2 + 0.8)) / 0.055) ** 2)); return Math.min(1, 0.1 + d * d * 0.34 + (cloud - 0.5) * 0.3 + way * (0.2 + cloud * 0.75) + (hash2(x, y) > 0.994 ? 0.4 : 0)); }); const m = litMat(c, 'steel', '#1a3462', '#4a86d0', NIGHT, false); m.side = THREE.BackSide; return m; };
const ball0 = (c) => turned(litMat(c, 'marble', '#e0f0ff', '#c4e4ff', tex().night, false), [-0.5, 0.5, 0.7], 0.3);
function rings(c) {
  const P = places(c), { M } = P, t = tex(), CROWN = 63, R = 66, CY = 14; mouth(c, row(CROWN), row(72), c.m('brassD', 'plate'), c.m('iron', 'plate')); purlins(P, c); c.box(X0 - 60, X1 + 60, row(CROWN) - 6, row(CROWN) + 30, 60, 190, c.m('iron', 'plate')); c.rivets(run(X0, X1, row(CROWN) + 4, 58, 15), c.m('pale'));
  const at = (r, a, y) => [CX + Math.sin(a) * r, y, CZ + Math.cos(a) * r];
  // the vault: a dark sphere with the stars on it, joined up (Emmoser's globe, from inside)
  const vault = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), skyMat(c)); t.night.wrapS = t.night.wrapT = THREE.RepeatWrapping; vault.position.copy(V(CX, CY, CZ)); M.add(vault);
  const on = (a, h, r = R - 0.7) => { const y = h, q = Math.sqrt(Math.max(1, r * r - (y - CY) ** 2)); return at(q, a, y); };
  const S = [], F = [], J = []; for (let k = 0; k < 26; k++) { let a = (hash2(k, 71) - 0.5) * 3.6, h = 23 + hash2(k, 72) * 37, was = null; const n = 4 + ((hash2(k, 73) * 4) | 0); for (let i = 0; i < n; i++) { const p = on(a, h); S.push([...p, 0.3 + hash2(k * 9 + i, 74) * 0.42]); if (was) J.push([was, p]); was = p; a += (hash2(k * 9 + i, 75) - 0.4) * 0.22; h += (hash2(k * 9 + i, 76) - 0.5) * 9; h = Math.min(62, Math.max(21.5, h)); } } for (let i = 0; i < 420; i++) F.push([...on((hash2(i, 77) - 0.5) * 4, 21 + hash2(i, 78) * 43), 0.12 + hash2(i, 79) ** 3 * 0.3]);
  P.lots(M, BALL, beacon(c, 'lamp'), S); P.lots(M, BALL, beacon(c, 'win'), F); P.rods(M, beacon(c, 'winD'), 0.09, J);
  const rib = turned(litMat(c, 'brass', '#5c88bc', '#7cb0ec', c.m('brassD', 'cast').map), [-0.7, 0.1, 0.7], 0.12); for (const h of [30, 43, 54]) { const q = Math.sqrt((R - 0.6) ** 2 - (h - CY) ** 2), l = new THREE.Mesh(new THREE.TorusGeometry(q, 0.5, 8, 96), rib); l.rotation.x = Math.PI / 2; l.position.copy(V(CX, h, CZ)); M.add(l); }
  // glass stars on long threads, nearer than the painted ones, so the sky has a depth to fall through
  const G = []; for (let i = 0; i < 44; i++) { const a = (hash2(i, 81) - 0.5) * 3, r = 36 + hash2(i, 82) * 22, y = 26 + hash2(i, 83) * 26, top = CY + Math.sqrt(R * R - r * r) - 0.5; if (y < top - 3) G.push([at(r, a, y), at(r, a, top), 0.34 + hash2(i, 84) * 0.4]); } P.lots(M, new THREE.OctahedronGeometry(1, 0), ball0(c), G.map(([p, , k]) => [...p, k, k * 1.7, k])); P.rods(M, c.m('iron'), 0.045, G.map(([p, q]) => [p, q]));
  for (let k = 0; k < 13; k++) { const a = -1.9 + k * 0.316, L = []; for (let i = 0; i <= 9; i++) L.push(V(...on(a, 20 + i * 4.6, R - 0.5))); const q = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 18, 0.62, 8), rib); M.add(q); }
  // six rings, each inside the last: a flat scale and a band, a line of light on the inner edge
  const wheel = (r, b) => { // each face a strip of its own, so the edges stay sharp and the bead and the collar's lip stay round
    const N = 128, n = Math.round(r * 1.6), k = b * 0.13, c0 = b * 0.5, w = 0.24 + b * 0.09, o = r + b - k * 1.5, arc = (x, y, q, a0, a1, m = 6) => Array.from({ length: m + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / m; return [x + Math.cos(a) * q, y + Math.sin(a) * q, Math.cos(a), Math.sin(a)]; }), flat = (x0, y0, x1, y1, nx, ny) => [[x0, y0, nx, ny], [x1, y1, nx, ny]];
    const strips = [[flat(r, -c0, r, c0, -1, 0), 1], [arc(r + w / 2, c0, w / 2, Math.PI, 0), 0], [flat(r + w, c0, r + w, k, 1, 0), 0], [flat(r + w, k, o, k, 0, 1), 1], [arc(o, 0, k * 1.5, 2.4, -2.4, 10), 0], [flat(o, -k, r + w, -k, 0, -1), 1], [flat(r + w, -k, r + w, -c0, 1, 0), 0], [arc(r + w / 2, -c0, w / 2, 0, -Math.PI), 0]];
    const p = [], q = [], u = [], x = []; for (const [L, marked] of strips) { const base = p.length / 3; for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, S = Math.sin(a), C = Math.cos(a); L.forEach(([R_, y, nx, ny], j) => { p.push(S * R_, y, C * R_); q.push(S * nx, ny, C * nx); u.push((i / N) * n, marked ? 1 - j / (L.length - 1) : 0.99); }); } for (let i = 0; i < N; i++) for (let j = 0; j < L.length - 1; j++) { const A = base + i * L.length + j, B = A + L.length; x.push(A, B, A + 1, B, B + 1, A + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(x);
    const P0 = new THREE.Vector3(), P1 = new THREE.Vector3(), P2 = new THREE.Vector3(); for (let i = 0; i < x.length; i += 3) { P0.fromArray(p, x[i] * 3); P1.fromArray(p, x[i + 1] * 3).sub(P0); P2.fromArray(p, x[i + 2] * 3).sub(P0); if (P1.cross(P2).dot(P2.fromArray(q, x[i] * 3)) < 0) { const h = x[i + 1]; x[i + 1] = x[i + 2]; x[i + 2] = h; } } g.setIndex(x); return g; };
  t.scale.wrapS = t.scale.wrapT = THREE.RepeatWrapping; const brass = K.mat(c.pal.band('brass'), '#a8c8ec', { map: t.scale, side: THREE.DoubleSide }); brass.emissive = new THREE.Color('#3a68a8'); brass.emissiveMap = t.scale; const round = turned(K.mat(c.pal.band('brass'), '#7ea4d4', { map: t.scale, emissive: '#8cc0f4' })); round.emissiveMap = t.scale;
  const ball = turned(litMat(c, 'marble', '#e0f0ff', '#a8d4ff', t.night), [-0.6, 0.45, 0.66], 0.2);
  const hold = []; for (const [r, y, b, tilt, az, sp] of RINGS) { const o = new THREE.Group(), s = new THREE.Group(); o.position.copy(V(CX, y, CZ)); o.rotation.order = 'YXZ'; o.rotation.set(tilt, az, 0); o.add(s); M.add(o); s.add(new THREE.Mesh(wheel(r, b), round)); for (const h of [1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(r - 0.02, 0.05 + r * 0.0012, 6, 120), beacon(c, 'lamp')); l.rotation.x = Math.PI / 2; l.position.y = h * b * 0.5; s.add(l); }
    const N = 12; P.lots(s, UNIT, c.m('pale', 'plate'), Array.from({ length: N }, (_, i) => { const a = (i / N) * TAU; return [Math.sin(a) * (r + b - 0.1), 0, Math.cos(a) * (r + b - 0.1), 0.5, b * 0.34, b * 0.5, -a]; })); const pa = az * 3; // a planet rides each ring, with a ring of its own
    const p = new THREE.Group(); p.position.copy(V(Math.sin(pa) * (r + b / 2), b * 0.9, Math.cos(pa) * (r + b / 2))); s.add(p); const q = new THREE.Mesh(new THREE.SphereGeometry(b * 0.62, 22, 14), ball); p.add(q); const w = new THREE.Mesh(new THREE.TorusGeometry(b * 0.95, b * 0.09, 6, 28), beacon(c, 'lamp')); w.rotation.x = 1.2; p.add(w); s.rotation.y = 0; c.moving.push((u) => { s.rotation.y = u * sp; }); hold.push([o, r + b]); }
  // each hangs from the last by a stay at each side, from the vault down to the dial
  M.updateMatrixWorld(true); const inv = M.matrixWorld.clone().invert(), C = []; for (const a of [-1.25, 1.25]) { let was = on(a, 70, R - 0.6); hold.forEach(([o, r], i) => { const v = new THREE.Vector3(Math.sin(a + o.rotation.y) * r, 0, -Math.cos(a + o.rotation.y) * r).applyMatrix4(o.matrixWorld).applyMatrix4(inv), p = [v.x, v.y, -v.z]; C.push([was, p]); was = p; }); }
  P.rods(M, c.m('iron'), 0.11, C);
  // the dial below, a round floor with the hall in its eye: steps, a scale, a fringe of trees and lamps along its edge
  const ann = (a, b, y, mat, n) => { const g = new THREE.RingGeometry(a, b, 120, 1), uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, ((i % 121) / 120) * n, r > (a + b) / 2 ? 1 : 0); } g.rotateX(-Math.PI / 2); const q = new THREE.Mesh(g, mat); q.position.copy(V(CX, y, CZ)); M.add(q); }, step = (r, y0, y1, mat, side = THREE.DoubleSide) => { const m = mat.clone(); m.side = side; m.userData = { ...mat.userData }; const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 120, 1, true), m); q.position.copy(V(CX, (y0 + y1) / 2, CZ)); M.add(q); };
  ann(18.6, 23, 20.2, brass, 40); step(18.6, 19, 20.2, c.m('pale', 'plate')); step(23, 20.2, 21, c.m('iron', 'plate')); const slate = litMat(c, 'floor', '#3a5e98', '#1c3a68', t.ground); t.ground.wrapS = t.ground.wrapT = THREE.RepeatWrapping; ann(23, 33, 21, slate, 12); step(33, 21, 21.8, c.m('iron', 'plate')); ann(33, 37, 21.8, brass, 60); ann(37, 66, 21.8, slate, 10);
  const glow = new THREE.Mesh(new THREE.TorusGeometry(18.6, 0.2, 6, 120), beacon(c, 'lamp')); glow.rotation.x = Math.PI / 2; glow.position.copy(V(CX, 20.3, CZ)); M.add(glow);
  P.lots(M, UNIT, beacon(c, 'win'), Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * TAU, l = i % 6 ? 2 : 5; return [...at(28 - l / 2 + 2.5, a, 21.06), 0.35, 0.1, l, -a]; })); const ring = (n, r, y, f) => Array.from({ length: n }, (_, i) => [...at(r, (i / n) * TAU, y), ...f(i)]); P.lots(M, BALL, c.m('roofD', 'rock'), ring(120, 47, 23.6, (i) => [1.2, 1.7 + hash2(i, 5) * 0.8, 1.2])); P.lots(M, POST, c.m('dark'), ring(120, 47, 22.2, () => [0.2, 1, 0.2])); P.lots(M, BALL, beacon(c, 'lamp'), ring(60, 38.6, 23.4, () => [0.26])); P.lots(M, POST, c.m('iron'), ring(60, 38.6, 22.6, () => [0.08, 1.5, 0.08]));
  finish(c, M, (q) => sm(part(q, 0.14, 0.42)), 84);
}
SP_ADD('ring-1', STUFF, {
  rings: { name: 'Down through the great rings', seconds: 3.3, open: row(63), top: row(72), ease: 0.5, ...ROOF, build: rings },
});
}
