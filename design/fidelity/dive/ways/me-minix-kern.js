// The way down into the MINIX 3 microkernel (Endless): a paper plane glides round and down through the dark, in at one sleeping paper lantern and out at the other side; each wakes and stays lit; under you the round hall lies open like a lit well, and the plane goes in at its gate. Card, board, takes: ../art/ways-me-minix-kern/. The kit and the units: ../descents.js
// Built in metres in the hall's own measure: x right of the cursor's column, y the hall's own height, z ahead of the eye.
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part } = SP_WAYS_KIT;
const D = 3, f = 155, k = D / f, F = { D, vx: 150, vy: -5, f, light: 0xffb060, soft: 0xb06828, bright: 60, haze: 9, dark: ['void', '#060100'] };
const TOP = 62, RIM = 21.05, SECS = 4, EASE = 0.5, HUBZ = 27, ORB = 7.4, DEG = Math.PI / 180, GATE = 0.93;
const CYL = new THREE.CylinderGeometry(1, 1, 1, 12), UNIT = new THREE.BoxGeometry(1, 1, 1), BALL = new THREE.IcosahedronGeometry(1, 2), O = new THREE.Object3D(), UP = new THREE.Vector3(0, 1, 0), V3 = (x, y, z) => new THREE.Vector3(x, y, -z);
const lerp = (a, b, t) => a + (b - a) * t;
// a smooth curve through [t, value] points, no overshoot between them
const curve = (L) => { const n = L.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((L[i + 1][1] - L[i][1]) / (L[i + 1][0] - L[i][0])); for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); return (t) => { if (t <= L[0][0]) return L[0][1]; if (t >= L[n - 1][0]) return L[n - 1][1]; let i = 0; while (t > L[i + 1][0]) i++; const h = L[i + 1][0] - L[i][0], u = (t - L[i][0]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * L[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * L[i + 1][1] + (u3 - u2) * h * m[i + 1]; }; };
let TX = null;
const tex = () => (TX ??= {
  wood: K.canvasTex(64, (x, y) => (y % 16 === 0 ? 0.35 : 0.78 + (hash2(y >> 4, 5) - 0.5) * 0.25 + (tnoise(x / 16, y / 2, 32) - 0.5) * 0.3)),
  iron: K.canvasTex(64, (x, y) => 0.82 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.3 + (hash2(x, y >> 3) > 0.96 ? 0.15 : 0)),
  stone: K.canvasTex(64, (x, y) => 0.78 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.35 + (tnoise(x / 4, y / 4, 16) - 0.5) * 0.16),
  // the paper of a lantern, round (u) and from top to bottom (v): the hoops' shadows, seams, a hot heart a little under the middle, mottled fibres
  paper: K.canvasTex(128, (x, y) => { const v = y / 128, h = (v * 15) % 1, heart = Math.exp(-(((v - 0.58) / 0.3) ** 2)); return Math.min(1, (0.3 + 0.72 * heart) * (h < 0.14 ? 0.34 : 0.86 + 0.14 * Math.sin(h * Math.PI)) * (x % 32 < 2 ? 0.7 : 1) * (0.9 + (tnoise(x / 8, y / 8, 16) - 0.5) * 0.35)); }),
  letter: K.canvasTex(64, (x, y) => (y % 9 < 2 && y > 10 && y < 56 && x > 10 && x < 54 - hash2(y / 9 | 0, 3) * 18 && hash2(x >> 2, y / 9 | 0) > 0.16 ? 0.5 : 1)),
});
function set(c, w) {
  const P = globalThis.SP_PHONE, root = c.g.parent, L = P?.camera.projectionMatrix.elements, S = P ? L[8] / L[0] : 0, HW = P ? 1 / L[0] : 150 / f, y0 = root.position.y, T = tex(), M = new THREE.Group(), mid = -c.g.position.x / k;
  M.matrixAutoUpdate = false; M.matrix.set(1, 0, -S, 0, 0, 1, 0, -y0, 0, 0, 1, 0, 0, 0, 0, 1); root.add(M); root.userData.way = true;
  const start = w.top + ((P ? P.h * (1 - (1 + L[9]) / 2) : 175) * f) / (P ? (L[5] * P.h) / 2 : f);
  const s = { c, M, P, S, HW, y0, root, top: y0 + w.top * k, ez: -root.position.z,
    eyeAt: (t) => y0 + k * start * (1 - ((1 - (1 - t) ** 2.1) * (1 - EASE) + sm(t) * EASE)),
    mat: (band, col, map, o = {}) => { const m = K.mat(c.pal.band(band), col, { map: map ? T[map] ?? map : null, ...o }); m.fog = false; return m; },
    self: (band, col, map, em) => { const m = s.mat(band, col, map, { emissive: em }); m.emissiveMap = m.map; return m; },
    add: (geo, mat, x = 0, y = 0, z = 0, p = M) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, -z); p.add(q); return q; },
    box: (x0, x1, a, b, z0, z1, mat, uv = 1, p = M) => { const g = new THREE.BoxGeometry(x1 - x0, b - a, z1 - z0); g.translate((x0 + x1) / 2, (a + b) / 2, -(z0 + z1) / 2); K.worldUV(g, uv, uv); return s.add(g, mat, 0, 0, 0, p); },
    lots: (geo, mat, list, p = M) => { const I = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)); list.forEach(([x, y, z, a, b = a, d = a, rx = 0, ry = 0, rz = 0], i) => { O.position.set(x, y, -z); O.scale.set(a, b, d); O.rotation.set(rx, ry, rz); O.updateMatrix(); I.setMatrixAt(i, O.matrix); }); O.rotation.set(0, 0, 0); I.count = list.length; I.frustumCulled = false; p.add(I); return I; },
    rods: (Q, r, mat, p = M) => { const I = new THREE.InstancedMesh(CYL, mat, Q.length); Q.forEach(([a, b, q = 1], i) => { const A = V3(...a), d = V3(...b).sub(A), l = d.length(); O.position.copy(A).addScaledVector(d, 0.5); O.quaternion.setFromUnitVectors(UP, d.normalize()); O.scale.set(r * q, l, r * q); O.updateMatrix(); I.setMatrixAt(i, O.matrix); }); O.rotation.set(0, 0, 0); I.frustumCulled = false; p.add(I); return I; },
    lamp: (i, x, y, z) => { c.lamps[i] = [(x + S * z) / k + mid, (y - y0) / k, (z - D) / k]; } };
  c.way.push(({ t, e }) => { s.t = t; s.eye = y0 + e * k; for (const l of root.children) if (l.isPointLight) l.distance = 34; });
  return s;
}
// the hall's lid stands aside while the eye is above it
function lid(s) {
  const { root } = s; let done = false; s.c.way.push(() => { if (done) return; done = true; const sc = root.parent, b = new THREE.Box3(); let n = 0; sc.updateMatrixWorld(true); sc.traverse((m) => { if (!m.isMesh) return; for (let q = m; q; q = q.parent) if (q.userData.way) return; b.setFromObject(m); if (b.min.y < 20.5 || Math.max(b.max.x - b.min.x, b.max.z - b.min.z) < 20) return; n++; let own = m.visible; Object.defineProperty(m, 'visible', { get: () => own && !(root.visible && s.eye > RIM - 0.2), set: (v) => { own = v; }, configurable: true, enumerable: true }); }); if (!n) throw new Error('me-minix-kern way: the hall has no lid to set aside'); });
}
// ---- where the plane is -------------------------------------------------------------------------------------------------------
const STOPS = [[0.175, -76], [0.295, -142], [0.415, -222], [0.52, -290]]; // when it goes through each lantern, and where on the round (degrees; 0 is nearest to the eye, 90 right, 180 far)
function route(s) {
  // round the far side only, so it crosses the middle once, small and high; then a turn on the right, clear of the sign, and straight at the gate
  const zc = HUBZ - s.ez, wide = s.P ? 0.78 : 1, ang = curve([[0, -34], ...STOPS]), O_ = Array.from({ length: 14 }, (_, i) => { const t = i * 0.04, a = ang(t) * DEG; return [t, Math.sin(a) * ORB * wide, -Math.cos(a) * ORB]; }), END = [[0.6, 7.4, -4.4], [0.655, 6.6, -5.8], [0.71, 5.8, -4.8], [0.78, 5.4, 0], [0.85, 4.4, 6.8], [GATE, 0.9, 15.2]].map(([t, x, z]) => [t, t > 0.8 ? x : x * (s.P ? 0.84 : 1), z]), X_ = curve([...O_, ...END].map(([t, x]) => [t, x])), Z_ = curve([...O_, ...END].map(([t, , z]) => [t, z])), off = curve([[0, 3], [0.09, -8.6], [0.18, -10.8], [0.4, -11], [0.52, -10.4], [0.6, -10.2]]), low = (t) => (s.P ? 4.6 * sm(part(t, 0.14, 0.27)) + 4.6 * sm(part(t, 0.18, 0.3)) * (1 - sm(part(t, 0.4, 0.54))) : 0), roof = s.top - 2.1, under = (y) => { const d = roof - y; return roof - (d + Math.sqrt(d * d + 1.2)) / 2; }, Y1 = s.eyeAt(0.6) - 10.2 - low(0.6); // under the boards above it, never through them
  const p = (t, v = new THREE.Vector3()) => v.set(X_(t) - s.S * (zc + Z_(t)) * sm(part(t, 0.68, 0.83)), t < 0.6 ? under(s.eyeAt(t) + off(t) - low(t)) : lerp(Y1, 3.9, 1 - (1 - part(t, 0.6, GATE)) ** 1.6), -(zc + Z_(t)));
  return p;
}
// ---- the lanterns ---------------------------------------------------------------------------------------------------------------
function lantern(s, x, y, z, R, H) { // an oval of paper on wound hoops, dark rings at both mouths, a cord up into the dark, a weight on a tail
  const g = new THREE.Group(), n = 60, pts = []; for (let i = 0; i <= n; i++) { const v = i / n, a = (v - 0.5) * Math.PI * 0.86, rib = (v * 15) % 1; pts.push(new THREE.Vector2(R * Math.cos(a) ** 0.72 * (rib < 0.14 ? 0.972 : 1), (0.5 - v) * -H)); }
  const m = s.mat('floor', '#8a5426', 'paper', { emissive: '#fff0d0' }); m.emissiveMap = m.map; const geo = new THREE.LatheGeometry(pts, 28), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i)); g.position.set(x, y, -z); s.M.add(g); s.add(geo, m, 0, 0, 0, g);
  const r0 = R * Math.cos(Math.PI * 0.43) ** 0.72, iron = s.iron, brass = s.brass; for (const q of [-1, 1]) { s.lots(CYL, iron, [[0, q * (H / 2 + 0.06), 0, r0 * 1.08, 0.34, r0 * 1.08]], g); s.lots(CYL, brass, [[0, q * (H / 2 - 0.12), 0, r0 * 1.12, 0.07, r0 * 1.12]], g); }
  s.rods([[[0, H / 2, 0], [0, 60, 0]]], 0.05, iron, g); s.rods([[[-r0, H / 2 + 0.2, 0], [0, H / 2 + 1.3, 0]], [[r0, H / 2 + 0.2, 0], [0, H / 2 + 1.3, 0]]], 0.04, brass, g); s.rods([[[0, -H / 2, 0], [0, -H / 2 - 1.0, 0]]], 0.035, brass, g); s.lots(CYL, s.tassel, [[0, -H / 2 - 1.35, 0, 0.13, 0.75, 0.13], [0, -H / 2 - 0.95, 0, 0.17, 0.16, 0.17]], g);
  return { g, m, R, H, x, y, z };
}
function build(c, w) {
  const s = set(c, w), P = s.P, zc = HUBZ - s.ez, at = route(s); lid(s);
  s.iron = s.self('iron', '#7a4614', 'iron', '#200a02'); s.brass = s.self('brass', '#c07828', 'iron', '#3a1604'); s.tassel = s.self('wood', '#a85414', 'wood', '#3a1604'); const wood = s.self('wood', '#9a5418', 'wood', '#2a0e02'), stone = s.self('floor', '#a0622a', 'stone', '#2c1204');
  // what holds up the timber room above: boards, joists, the ends of its bolts
  s.box(-14, 14, s.top - 0.35, s.top, D, 40, wood, 1.4); s.lots(UNIT, wood, Array.from({ length: 17 }, (_, i) => [-8 + i, s.top - 0.62, D + 2.4, 0.2, 0.55, 4.6])); s.box(-14, 14, s.top - 1.15, s.top - 0.8, D + 0.5, D + 0.95, wood, 1.4); s.lots(CYL, s.brass, Array.from({ length: 16 }, (_, i) => [-7.5 + i, s.top - 0.98, D + 0.48, 0.05, 0.05, 0.05, Math.PI / 2]));
  // what belongs to the hall goes by the room's own lens, not the way's (they differ on the phone)
  const HALL = new THREE.Group(); HALL.matrixAutoUpdate = false; HALL.matrix.set(1, 0, s.S, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); s.M.add(HALL);
  // the lanterns it goes through, each with a round door where it comes in and where it goes out
  const LAN = STOPS.map(([t], i) => { const p = at(t), R = [2.9, 3.3, 2.6, 3.0][i] * (P ? 0.86 : 1), H = R * 1.75, l = lantern(s, p.x, p.y, -p.z, R, H); l.t = t; const a = at(t - 0.004), b = at(t + 0.004), d = b.sub(a); d.y = 0; d.normalize(); l.door = s.mat('floor', '#120400', null, { emissive: '#ffffff' }); for (const q of [-1, 1]) { const o = new THREE.Group(); o.position.copy(d).multiplyScalar(q * R * 0.975); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().multiplyScalar(q)); l.g.add(o); const e = new THREE.Mesh(new THREE.CircleGeometry(R * 0.36, 22), l.door); e.position.z = 0.05; o.add(e); o.add(new THREE.Mesh(new THREE.TorusGeometry(R * 0.37, 0.1, 6, 26), s.brass)); } return l; });
  // others, further off, still asleep: they wait for a message of their own
  const FAR = [[-15, 52, 24, 2.6], [13.5, 44, 27, 2.8], [-12.5, 35, 30, 2.4], [17, 33, 22, 2.2], [4.5, 57, 33, 2.4]].map(([x, y, z, R]) => { const l = lantern(s, x * (P ? 0.62 : 1), y, z, R, R * 1.7); l.t = 9; return l; });
  // letters on a line, close by, left and right: what goes past you all the way
  for (const [u, z, sd] of [[-0.84, 4.4, 1], [0.86, 5.4, 2]]) { const x = u * s.HW * z; s.rods([[[x, s.top, z], [x, RIM + 1.5, z]]], 0.025, s.brass); const L = [], C = []; for (let i = 0; i < 26; i++) { const y = s.top - 1.6 - i * 1.5 - hash2(i, sd) * 0.6; if (y < RIM + 2) break; const q = hash2(i, sd + 3) > 0.5 ? 1 : -1; L.push([x + q * 0.21, y, z, 0.38, 0.26, 0.012, 0, (hash2(i, sd + 5) - 0.5) * 0.9, (hash2(i, sd + 6) - 0.5) * 0.3]); C.push([x, y + 0.08, z - 0.02, 0.05, 0.12, 0.05]); } s.lots(UNIT, s.self('floor', '#b87838', 'letter', '#5a2c0c'), L); s.lots(UNIT, wood, C); }
  // the hall's rim: a kerb of dressed stones round the well, the dark rock round it, lit from below
  { const RR = 15.35, a0 = Math.asin(8.75 / RR), glow = K.canvasTex(512, (px, py) => { const x = (px / 512 - 0.5) * 150, z = (py / 512 - 0.5) * 150, r = Math.hypot(x, z), a = Math.atan2(x, z), ring = Math.floor((r - 15) / 2.6), sec = Math.floor((a / TAU) * Math.max(8, Math.round(r * 1.9))), edge = Math.abs(((r - 15) / 2.6) % 1 - 0.5) > 0.45 ? 0.55 : 1, tone = (0.8 + (hash2(ring, sec) - 0.5) * 0.22 + (tnoise(px / 8, py / 8, 64) - 0.5) * 0.3) * edge; return cl((0.95 * Math.exp(-(r - 15.2) / 6) + 0.12 * Math.exp(-(r - 15) / 18)) * tone); }), m = s.mat('floor', '#0c0401', null, { emissive: '#d87828' }); m.emissiveMap = glow;
    const q = new THREE.Shape(); q.absarc(0, 0, 74, 0, TAU, false); const h = [[-8.75, -24.8], [8.75, -24.8]]; for (let i = 0; i <= 72; i++) { const a = a0 + (i / 72) * (TAU - 2 * a0); h.push([Math.sin(a) * RR, -Math.cos(a) * RR]); } q.holes.push(new THREE.Path(h.map((v) => new THREE.Vector2(...v)))); const G = new THREE.ShapeGeometry(q, 48), U = G.attributes.uv, V = G.attributes.position; for (let i = 0; i < V.count; i++) U.setXY(i, V.getX(i) / 150 + 0.5, 0.5 - V.getY(i) / 150); G.rotateX(-Math.PI / 2); s.add(G, m, 0, RIM + 0.02, zc, HALL);
    const N = 74, B = []; for (let i = 0; i < N; i++) { const a = a0 + ((i + 0.5) / N) * (TAU - 2 * a0); B.push([Math.sin(a) * (RR + 0.35), RIM + 0.1 + hash2(i, 5) * 0.12, zc - Math.cos(a) * (RR + 0.35), 1.02, 0.75, 1.15 + hash2(i, 6) * 0.25, 0, Math.PI - a + (hash2(i, 7) - 0.5) * 0.05, 0]); } for (const q_ of [-1, 1]) for (let i = 0; i < 10; i++) B.push([q_ * 9.2, RIM + 0.1, zc - 24.4 + i * 1.18, 1.1, 0.75, 1.1]); s.lots(UNIT, stone, B, HALL); }
  // the lamp's chain in the middle of the hall goes on up
  s.rods([[[0, RIM + 3, zc], [0, s.top, zc]]], 0.03, s.iron, HALL);
  // the plane: a sheet folded once along the middle, wings out, written on; a line of dashes where it has been
  const plane = new THREE.Group(), sheet = s.mat('floor', '#ffe0b0', 'letter', { emissive: '#ffffff' }), under = s.mat('floor', '#d08840', null, { emissive: '#b06a28' }); sheet.emissiveMap = sheet.map; sheet.side = under.side = THREE.DoubleSide; { const tri = (L, m, uv) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(L.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv.flat(), 2)); g.computeVertexNormals(); plane.add(new THREE.Mesh(g, m)); }; const N_ = [0, 0, -1.75], T1 = [0.09, 0.02, 1.15], W1 = [0.98, 0.26, 1.15], F1 = [0.5, 0.08, -0.2], KB = [0, -0.5, 1.05];
    for (const q of [-1, 1]) { const m = ([a, b, d]) => [a * q, b, d]; tri([N_, m(T1), m(W1)], sheet, [[0.5, 1], [0.5, 0], [0.5 + q * 0.5, 0]]); tri([N_, m([0.02, 0, 1.12]), KB], under, [[0, 0], [1, 0], [1, 1]]); tri([N_, m([W1[0] * 0.55, W1[1] * 0.62 + 0.035, 1.12]), m([W1[0] * 0.99, W1[1] + 0.02, 1.12])], under, [[0, 0], [1, 0], [1, 1]]); } }
  plane.scale.setScalar(P ? 1.3 : 1.6); s.M.add(plane); const ND = 30, dash = s.rods(Array.from({ length: ND }, () => [[0, 0, 0], [0, 1, 0]]), 0.05, s.mat('floor', '#ffb858', null, { emissive: '#ffe8c0' }));
  // the gate wakes as it goes in: light opens in the doorway and closes behind it
  const wake = s.add(new THREE.PlaneGeometry(4.6, 4.9), s.mat('floor', '#120400', null, { emissive: '#ffffff' }), 0, 2.5, zc + 15.6, HALL); wake.visible = false;
  // what is above the eye is never in the picture (it looks down): not drawn
  let over = null; c.way.push(() => { if (!over) { s.M.updateMatrixWorld(true); const b = new THREE.Box3(); over = s.M.children.filter((o) => o !== plane && o !== dash && o !== HALL).map((o) => [o, b.setFromObject(o).min.y]); } for (const [o, y] of over) o.visible = y < s.eye + 1; });
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), Z = new THREE.Vector3(), X = new THREE.Vector3(), Yv = new THREE.Vector3(), Q = new THREE.Matrix4();
  c.way.push(({ t }) => {
    window.SP_DOWN = 46 * sm(part(t, 0.17, 0.32)) * (1 - sm(part(t, 0.44, 0.68)));
    at(t, A); at(t - 0.006, B); at(t + 0.006, C); Z.copy(C).sub(B); const go = Z.length() > 1e-5; if (go) { Z.normalize(); // nose along the path, wings leaned into the curve
      const turn = C.clone().add(B).addScaledVector(A, -2); turn.y = 0; Yv.set(0, 1, 0).addScaledVector(turn, Math.min(30, 0.75 / Math.max(1e-4, turn.length()))); X.crossVectors(Yv, Z.clone().negate()).normalize(); Yv.crossVectors(Z.clone().negate(), X).normalize(); Q.makeBasis(X, Yv, Z.clone().negate()); plane.quaternion.setFromRotationMatrix(Q); }
    plane.position.copy(A); const inside = LAN.some((l) => Math.hypot(A.x - l.x, A.z + l.z) < l.R * 0.86 && Math.abs(A.y - l.y) < l.H / 2); plane.visible = t < GATE && !inside; plane.scale.setScalar((P ? 1.3 : 1.6) * (1 + (P ? 0.7 : 0.3) * part(t, 0.76, GATE)));
    for (let i = 0; i < ND; i++) { const u = t - 0.012 - i * 0.0052, a = at(u, B), b = at(u - 0.0026, C), hid = u < 0.02 || u > GATE - 0.01 || LAN.some((l) => Math.hypot(a.x - l.x, a.z + l.z) < l.R && Math.abs(a.y - l.y) < l.H / 2), d = b.sub(a), l_ = d.length(), r = 0.06 * (1 - i / ND) * (1 - part(t, GATE, 0.98)) * (hid || l_ < 1e-4 ? 0 : 1); O.position.copy(a).addScaledVector(d, 0.5); O.quaternion.setFromUnitVectors(UP, l_ > 1e-4 ? d.normalize() : UP); O.scale.set(Math.max(r, 1e-4), r ? l_ : 1e-4, Math.max(r, 1e-4)); O.updateMatrix(); dash.setMatrixAt(i, O.matrix); } O.rotation.set(0, 0, 0); dash.instanceMatrix.needsUpdate = true;
    { const v = sm(part(t, GATE - 0.05, GATE - 0.015)) * (1 - sm(part(t, GATE + 0.005, 0.985))); wake.visible = v > 0.01; wake.scale.x = Math.max(v, 0.01); }
    let last = LAN[0]; for (const l of [...LAN, ...FAR]) { const u = (t - l.t) * SECS, on = u < -0.03 ? 0 : u < 0.12 ? sm((u + 0.03) / 0.15) * 1.25 : 1 + 0.25 * Math.exp(-(u - 0.12) * 7); if (u > 0) last = l; l.m.emissiveIntensity = 0.1 + 0.9 * on; if (l.door) l.door.emissiveIntensity = Math.min(1, 0.02 + on); const sw = u > 0 ? 0.09 * Math.exp(-u * 1.3) * Math.sin(u * 6) : 0; l.g.rotation.z = sw; l.g.rotation.x = sw * 0.6; }
    s.lamp(0, A.x, A.y + 0.8, -A.z - 1.6); s.lamp(1, last.x * 0.72, last.y - 0.5, last.z - last.R - 1.4); s.lamp(2, 0, RIM + 1.5, zc - 6); });
}
SP_ADD('me-minix-kern', F, { plane: { name: 'Down with the paper plane', seconds: SECS, open: 100, top: (TOP - 12.5) / k, ease: EASE, build } });
}
