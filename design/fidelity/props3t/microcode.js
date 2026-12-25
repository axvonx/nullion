// Microcode's props as three.js objects in the lighthouse's lantern room (microcode/z4-3t). First the game's own (src/layers/microcode.ts: the tape cartridge, the abacus with missing beads, the pegboard, the seal press, the clamp, the
// camshaft), then two that a keeper of such recipes would have: a punched music roll, and the read-only chip with its window that the 2D set piece shows. A prop stays in its place and has no face (owner, 2026-12-24).
// All is rose: a prop is told by its outline, pale glass-pink against dark plum iron, and by one lit part. The lens throws moving bars of light over the floor, so the props themselves glow little.
// The shot: screen x = 85 + 140 x / (z - 1.5), y = 88 + 140 (2.4 - y) / (z - 1.5). The rail round the lens is 3.2 m round (0, 11); the keeper's table stands at x 5.5 to 7.7, z 8.9 to 10.1, his stool at (8.3, 7.8); the cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'microcode/z4-3t';
const PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 28, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const tube = (pts, r, m, n = 30) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 8), m);
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ hi: M('crystal', { colour: '#f4b8e0', fill: 0.34 }), mid: M('crystal', { colour: '#b04a94', fill: 0.2 }), wood: M('wood', { colour: '#7a2c66', fill: 0.14 }), iron: M('iron', { colour: '#4a183e', fill: 0.12 }), ink: M('iron', { colour: '#12050f', fill: 0 }), lit: M('lamp', { colour: '#fce0f4', emissive: '#d070b4' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'microcode', name, game, mount: 'floor', how, build });

// A microcode update: the 2D drawing's tape cartridge with two reels behind its window, on a foot.
def('mc-cartridge', 'Tape cartridge', 'Update Cartridge', 'A tape cartridge standing in its foot. The chip cannot be changed once it is made, but its recipes can: a new set of them is fed in from outside each time the machine starts.', ({ M }) => {
  // stood on its short side, one reel full above and one nearly empty below: side by side they were two eyes
  const c = pal(M), P = [box(-0.6, 0.6, 0, 0.14, -0.34, 0.34, c.iron), box(-0.5, 0.5, 0.12, 0.26, -0.2, 0.2, c.wood), box(-0.46, 0.46, 0.24, 1.6, -0.12, 0.12, c.mid), box(-0.46, 0.46, 1.54, 1.62, -0.14, 0.14, c.hi), box(-0.38, 0.22, 0.36, 1.46, -0.145, -0.11, c.ink), box(0.27, 0.41, 0.4, 1.42, -0.145, -0.11, c.hi)];
  for (const [y, h] of [[0.6, 0.3], [1.1, 0.42]]) P.push(box(0.32, 0.36, y - h / 2, y + h / 2, -0.16, -0.14, c.iron));
  const R = [[1.12, 0.27], [0.56, 0.12]].map(([y, r]) => { P.push(at(cylZ(r, 0.04, c.mid, 24), -0.08, y, -0.15), at(ring(r - 0.02, 0.016, c.hi), -0.08, y, -0.17)); const g = at(group(cylZ(0.06, 0.05, c.hi, 6)), -0.08, y, -0.175); for (const k of [0, 1, 2]) { const q = group(box(-0.018, 0.018, 0, r * 0.72, -0.03, 0.02, c.hi)); q.rotation.z = k * 2 * PI / 3; g.add(q); } P.push(g); return g; });
  P.push(rod([-0.35, 1.1, -0.16], [-0.2, 0.56, -0.16], 0.018, c.lit, 5));
  return { obj: group(P), tick: (t) => { R[0].rotation.z = -t * 0.9; R[1].rotation.z = -t * 1.9; } };
});

// The division bug of 1994: the 2D drawing's abacus, a row of whose beads is missing.
def('mc-fdiv', 'Abacus short of beads', 'Division Abacus', 'An abacus with beads missing from one row. In 1994 a chip was sold whose table for division had five empty places; sums came out wrong far behind the point, and the maker had to take the chips back.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.8, 0.8]) P.push(box(x - 0.07, x + 0.07, 0, 1.42, -0.09, 0.09, c.wood), box(x - 0.12, x + 0.12, 0, 0.1, -0.32, 0.32, c.iron)); P.push(box(-0.9, 0.9, 1.36, 1.48, -0.11, 0.11, c.wood), box(-0.8, 0.8, 0.14, 0.24, -0.09, 0.09, c.wood));
  const B = []; for (let r = 0; r < 4; r++) { const y = 0.4 + r * 0.25; P.push(rod([-0.76, y, 0], [0.76, y, 0], 0.018, c.hi, 6)); for (let k = 0; k < (r === 1 ? 2 : 7); k++) { const b = ball(0.108, r === 1 ? c.lit : (k + r) % 2 ? c.hi : c.mid); b.scale.x = 0.78; P.push(b); B.push([b, r, k, y]); } }
  return { obj: group(P), tick: (t) => { for (const [b, r, k, y] of B) { const n = r === 1 ? 2 : 7, u = mod(t * 0.5 + r * 0.8, 4), go = smooth(k * 0.09, k * 0.09 + 0.35, u) * (1 - smooth(2 + (n - k) * 0.09, 2.35 + (n - k) * 0.09, u)), cut = r === 1 ? 0 : [2, 0, 5, 3][r]; at(b, k < cut || r === 1 && k === 0 ? -0.65 + k * 0.17 : -0.65 + k * 0.17 + (1.3 - (n - 1) * 0.17) * go, y, 0); } } };
});

// Patch memory: the 2D drawing's board of sockets, each but one holding a peg.
def('mc-patchram', 'Pegboard', 'Patch Pegboard', 'A board of sockets with a peg in nearly each. Only a few recipes can be put right after the chip is made: each patch takes one peg, and when the pegs are used up, no more can be mended.', ({ M }) => {
  const c = pal(M), G = group(box(-0.82, 0.82, 0, 1.02, -0.07, 0.07, c.wood), box(-0.88, 0.88, 0.98, 1.08, -0.1, 0.1, c.hi), box(-0.88, 0.88, -0.05, 0.05, -0.1, 0.1, c.hi)); let free = null;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) { const x = -0.62 + k * 0.31, y = 0.24 + r * 0.29; G.add(at(cylZ(0.085, 0.03, c.ink, 12), x, y, -0.08)); const peg = at(group(at(cylZ(0.05, 0.22, c.mid, 10), 0, 0, 0), at(ball(0.085, r === 1 && k === 3 ? c.lit : c.hi), 0, 0, -0.14)), x, y, -0.13); G.add(peg); if (r === 1 && k === 3) free = peg; }
  at(G, 0, 0.3, 0.06); G.rotation.x = -0.24; const P = [G, box(-0.7, 0.7, 0, 0.1, -0.24, 0.5, c.iron)]; for (const x of [-0.6, 0.6]) P.push(rod([x, 0.05, -0.02], [x, 0.36, 0.08], 0.05, c.iron, 8), rod([x, 0.05, 0.44], [x, 0.9, 0.26], 0.045, c.iron, 8));
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), out = smooth(1, 1.6, u) * (1 - smooth(5.2, 5.8, u)); at(free, 0.31, 0.53 + 0.02 * out, -0.13 - 0.3 * out); } };
});

// A signed update: the 2D drawing's seal press on its stand. The screw comes down on a letter and leaves its seal.
def('mc-seal', 'Seal press', 'Seal Press', 'A press that puts a seal on a letter. A chip takes no new recipe that does not carry its maker\'s seal, and only the maker has the stamp for it.', ({ M }) => {
  const c = pal(M), P = [box(-0.66, 0.66, 0, 0.16, -0.42, 0.42, c.iron), box(-0.56, 0.56, 0.16, 0.24, -0.34, 0.34, c.wood)]; for (const s of [-1, 1]) P.push(box(s * 0.5 - 0.07, s * 0.5 + 0.07, 0.2, 1.12, -0.09, 0.09, c.mid)); P.push(box(-0.62, 0.62, 1.06, 1.24, -0.13, 0.13, c.hi), box(-0.4, 0.4, 0.24, 0.27, -0.3, 0.12, c.hi), at(cylY(0.12, 0.04, c.mid, 18), 0, 0.285, -0.08));
  const S = group(at(cylY(0.055, 0.9, c.hi, 12), 0, 0.95, 0), at(cylY(0.17, 0.12, c.lit, 20), 0, 0.5, 0), at(cylY(0.24, 0.07, c.mid, 20), 0, 0.59, 0)); for (let k = 0; k < 6; k++) S.add(at(cylY(0.068, 0.02, c.iron, 12), 0, 0.75 + k * 0.08, 0)); const H = at(group(rod([-0.44, 0, 0], [0.44, 0, 0], 0.035, c.mid, 8), at(ball(0.085, c.hi), -0.46, 0, 0), at(ball(0.085, c.hi), 0.46, 0, 0), cylY(0.1, 0.1, c.mid, 12)), 0, 1.42, 0); S.add(H); P.push(at(S, 0, 0, -0.08)); P.at(-1).position.z = 0;
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), d = smooth(0.8, 2, u) * (1 - smooth(2.8, 4, u)); S.position.y = 0.06 - 0.2 * d; H.rotation.y = -d * PI * 2; } };
});

// Two small steps done as one: the 2D drawing's clamp that presses two blocks into one.
def('mc-fuse', 'Clamp with two blocks', 'Fusion Clamp', 'A clamp that presses two blocks into one. The chip breaks each order up into small steps, and where two steps always come together it squeezes them into one again, which saves a turn.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.16, -0.3, 0.3, c.iron), box(-0.86, 0.86, 0.16, 0.24, -0.16, 0.16, c.mid), box(-0.95, -0.74, 0.16, 1.02, -0.22, 0.22, c.wood), box(-0.99, -0.7, 0.98, 1.06, -0.25, 0.25, c.hi), box(0.72, 0.92, 0.16, 0.86, -0.2, 0.2, c.wood), box(0.68, 0.96, 0.82, 0.9, -0.23, 0.23, c.hi)];
  const blk = (m) => group(box(-0.27, 0.27, 0.26, 0.82, -0.22, 0.22, m), box(-0.29, 0.29, 0.76, 0.84, -0.24, 0.24, c.hi), box(-0.16, 0.16, 0.42, 0.6, -0.235, -0.2, c.iron)), A = blk(c.mid), B = blk(c.mid), seam = box(-0.035, 0.035, 0.24, 0.92, -0.26, 0.26, c.lit), J = group(box(-0.05, 0.05, 0.28, 0.84, -0.2, 0.2, c.hi), at(cylX(0.055, 0.7, c.hi, 12), 0.35, 0.56, 0), at(group(box(-0.035, 0.035, -0.26, 0.26, -0.035, 0.035, c.mid), at(ball(0.07, c.hi), 0, 0.27, 0), at(ball(0.07, c.hi), 0, -0.27, 0)), 0.72, 0.56, 0)); P.push(A, B, seam, J);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), d = smooth(0.6, 2, u) * (1 - smooth(3.6, 4.6, u)); A.position.x = -0.43; B.position.x = 0.25 - 0.14 * d; J.position.x = 0.57 - 0.14 * d; J.children[2].rotation.x = d * PI * 3; seam.position.x = -0.16; seam.visible = d > 0.97; } };
});

// The sequencer: the 2D drawing's camshaft on its bearings, whose lobes lift a row of rods one after another; a flywheel at its end.
def('mc-camshaft', 'Camshaft', 'Sequencer Camshaft', 'A turning shaft whose lobes lift a row of rods, one after another. One long order to the chip sets off a fixed row of small steps like this, always the same ones and always in the same turn.', ({ M }) => {
  const c = pal(M), Y = 0.52, X = (k) => -0.6 + k * 0.27, P = [box(-0.98, 0.98, 0, 0.14, -0.32, 0.32, c.iron), at(cylX(0.06, 1.8, c.hi, 12), 0.02, Y, 0), box(-0.86, 0.66, 1.02, 1.12, -0.1, 0.1, c.wood)]; for (const x of [-0.82, 0.62]) P.push(box(x - 0.07, x + 0.07, 0.1, 1.06, 0.06, 0.18, c.wood), box(x - 0.08, x + 0.08, 0.1, Y + 0.12, -0.12, 0.14, c.wood));
  const L = [], F = []; for (let k = 0; k < 5; k++) { const e = at(cylX(0.17, 0.13, c.mid, 20), 0, 0.08, 0), g = at(group(e, cylX(0.12, 0.15, c.hi, 14)), X(k), Y, 0); g.rotation.x = 0; P.push(g); L.push(g); const f = at(group(box(-0.09, 0.09, 0, 0.07, -0.09, 0.09, c.hi), at(cylY(0.032, 0.66, c.hi, 8), 0, 0.36, 0), box(-0.1, 0.1, 0.68, 0.8, -0.1, 0.1, k === 2 ? c.lit : c.mid)), X(k), 0.7, 0); P.push(f); F.push(f); }
  const W = at(group(ring(0.34, 0.06, c.hi), box(-0.32, 0.32, -0.035, 0.035, -0.03, 0.03, c.mid), box(-0.035, 0.035, -0.32, 0.32, -0.03, 0.03, c.mid)), 0, 0, 0), Q = at(group(W), 0.9, Y, 0); Q.rotation.y = PI / 2 - 0.0; P.push(Q);
  return { obj: group(P), tick: (t) => { L.forEach((g, k) => { const a = t * 1.5 - k * 2 * PI / 5; g.rotation.x = a; F[k].position.y = Y + 0.08 * Math.cos(a) + Math.sqrt(Math.max(0, 0.0289 - (0.08 * Math.sin(a)) ** 2)); }); W.rotation.z = t * 1.5; } };
});

// A recipe written once: a punched music roll running over two rollers, as in a piano that plays by itself.
def('mc-roll', 'Music roll', 'Punched Roll', 'A punched paper roll, as in a piano that plays by itself. Somebody once cut the holes; since then it plays the same piece each time, and whoever turns it need not know a note. A long order to the chip is such a roll.', ({ M }) => {
  const c = pal(M), P = [box(-0.78, 0.78, 0, 0.14, -0.32, 0.32, c.iron)], N = [];
  for (const s of [-1, 1]) P.push(box(s * 0.72 - 0.06, s * 0.72 + 0.06, 0.1, 1.42, -0.12, 0.12, c.wood), at(ball(0.09, c.hi), s * 0.72, 1.48, 0)); const T = [[1.24, 0.16], [0.32, 0.12]].map(([y, r]) => { const g = at(group(cylX(r, 1.2, c.mid, 18), at(cylX(r + 0.05, 0.05, c.hi, 20), -0.58, 0, 0), at(cylX(r + 0.05, 0.05, c.hi, 20), 0.58, 0, 0)), 0, y, 0); P.push(g); return g; });
  P.push(box(-0.52, 0.52, 0.34, 1.24, -0.17, -0.14, M('crystal', { colour: '#fcd8f2', fill: 0.38 }))); for (let k = 0; k < 11; k++) { const h = [0.05, 0.12, 0.05, 0.18, 0.08][k % 5], q = box(-0.045, 0.045, 0, h, -0.185, -0.165, c.ink); q.position.x = -0.4 + mod(k * 3, 7) * 0.134; P.push(q); N.push([q, k, h]); }
  const cr = at(group(cylX(0.035, 0.24, c.hi, 8), box(0.08, 0.13, -0.03, 0.26, -0.03, 0.03, c.hi), at(cylX(0.045, 0.16, c.lit, 10), 0.18, 0.24, 0)), 0.86, 0.32, 0); P.push(cr);
  return { obj: group(P), tick: (t) => { for (const [q, k, h] of N) { const y = 0.4 + mod(k * 0.073 - t * 0.12, 0.8); q.position.y = y; const top = Math.min(1, Math.max(0.01, (1.2 - y) / h)); q.scale.y = top; } T.forEach((g, k) => { g.rotation.x = t * (k ? 1 : 0.75); }); cr.rotation.x = t * 1; } };
});

// The recipes' own memory: the 2D set piece's chip on its legs, with the window through which light could wipe it. Stood on edge on an easel, as a keeper would show it.
def('mc-rom', 'Chip with a window', 'Window ROM', 'An old memory chip with a round window in its lid. It keeps the chip\'s recipes with the power off; only strong light through the window wipes them, so the window was kept covered.', ({ M }) => {
  const c = pal(M), G = group(box(-0.62, 0.62, 0, 1.24, -0.09, 0.09, c.mid), box(-0.62, 0.62, 1.2, 1.26, -0.1, 0.1, c.hi), at(cylZ(0.12, 0.03, c.ink, 16), 0, 1.24, -0.085)); for (let k = 0; k < 6; k++) for (const s of [-1, 1]) G.add(box(s * 0.7 - 0.09, s * 0.7 + 0.09, 0.08 + k * 0.2, 0.19 + k * 0.2, -0.02, 0.03, c.hi), box(s * 0.8 - 0.02, s * 0.8 + 0.02, 0.08 + k * 0.2, 0.19 + k * 0.2, -0.02, 0.18, c.hi));
  G.add(at(ring(0.34, 0.05, c.hi), 0, 0.6, -0.1), at(cylZ(0.33, 0.02, c.ink, 28), 0, 0.6, -0.095), box(-0.17, 0.17, 0.43, 0.77, -0.13, -0.1, c.mid)); const D = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const d = box(-0.15 + i * 0.105, -0.06 + i * 0.105, 0.45 + j * 0.105, 0.54 + j * 0.105, -0.145, -0.125, c.lit); G.add(d); D.push(d); } for (const [x, r] of [[-0.17, 0.6], [0.17, 0.6], [-0.17, 0.5], [0.17, 0.7]]) G.add(rod([x, r, -0.13], [Math.sign(x) * 0.31, 0.6 + (r - 0.6) * 1.4, -0.11], 0.008, c.hi, 4));
  at(G, 0, 0.24, 0); G.rotation.x = -0.16; const P = [G, box(-0.7, 0.7, 0.12, 0.24, -0.22, 0.12, c.iron)]; for (const x of [-0.5, 0.5]) P.push(rod([x, 0, -0.26], [x, 0.5, 0.02], 0.05, c.iron, 8), rod([x, 0, 0.5], [x * 0.6, 0.95, 0.26], 0.045, c.iron, 8));
  return { obj: group(P), tick: (t) => { const n = Math.floor(t * 1.5); D.forEach((d, k) => { d.visible = ((n * 7 + k * 5) ^ (n >> 1)) % 3 !== 0; }); } };
});

const ALL = ['mc-cartridge', 'mc-fdiv', 'mc-patchram', 'mc-seal', 'mc-fuse', 'mc-camshaft', 'mc-roll', 'mc-rom'];
const seat = (id, x, z, yaw, scale, label, only) => ({ id, mount: 'floor', at: [x, 0, z], yaw, scale, label, only });
(P3.PROP_SEATS ??= {})[VID] = [
  seat('left', -3.45, 8.7, 14, 0.82, 'left of the lens', ['mc-fdiv', 'mc-rom', 'mc-cartridge', 'mc-seal']),
  seat('lens', 1.12, 7.4, 0, 0.74, 'at the rail before the lens', ['mc-camshaft', 'mc-patchram', 'mc-cartridge', 'mc-rom']),
  seat('table', 4.95, 8.1, -8, 0.8, 'before the keeper\'s table', ['mc-roll', 'mc-patchram', 'mc-fdiv', 'mc-camshaft', 'mc-fuse']),
  seat('stool', 7.2, 7.35, -12, 0.72, 'beside the keeper\'s stool', ['mc-rom', 'mc-fuse', 'mc-seal', 'mc-cartridge']),
  { id: 'near', mount: 'floor', at: [4.2, 0, 7.0], yaw: -8, label: 'on the open floor', mix: false, prefer: ALL }, // seen alone only
];
}
