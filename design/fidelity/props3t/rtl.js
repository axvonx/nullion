// Logic gates' props as three.js objects on the rock between the channels (rtl/z3t). The game's own prop types (src/layers/rtl.ts, their Field Manual entries), each the same thing as its 2D drawing, as large as the stone
// gates' lesser furniture. A prop stays in its place and has no face (owner, 2026-12-24). They are iron and dressed stone in the blueprint's own blues, with the pale light of the channel lamps wherever a 1 is; what each of
// them works out is what its circuit works out. The shot looks straight down, so rtl.play.js leans them back as it does the critters: here they are built upright, front to the eye.
// On the picture: x = 150 + 10 x, y = 85 - 10 z (scene metres). Open rock: x 2 to 103, y 68 to 168 (a lamp at 27, 84); x 192 to 232, y 62 to 168; x 211 to 246, y 4 to 34; under the basin x 232 to 290, y 152 to 168. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'rtl/z3t', PI = Math.PI;
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= { st: SCENES[VID].ramps.st, ir: SCENES[VID].ramps.ir, lamp: SCENES[VID].ramps.lamp }), ...kit.R } } : kit);

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (g) => { g.traverse((m) => { m.userData.noShadow = true; }); return g; };
const pal = (M) => ({ ink: M('st', { colour: '#081428', fill: 0.3 }), deep: M('st', { colour: '#1a4470', fill: 0.3 }), mid: M('ir', { colour: '#2c6494', fill: 0.26 }), hi: M('ir', { colour: '#5a94be', fill: 0.24 }), pale: M('st', { colour: '#9cc8e4', fill: 0.3 }), lit: M('lamp', { colour: '#e4f8ff', emissive: '#d0f0ff' }) });
const lamp = (c, r = 0.16) => { const on = at(cylZ(r, 0.08, c.lit, 14), 0, 0, -0.02), off = at(cylZ(r, 0.08, c.ink, 14), 0, 0, -0.02), g = quiet(group(at(cylZ(r + 0.07, 0.08, c.hi, 16), 0, 0, 0.03), on, off)); return { g, set: (v) => { on.visible = v; off.visible = !v; } }; };
const def = (id, name, game, how, build) => P3.def(id, { layer: 'rtl', name, game, mount: 'floor', how, build });

// NAND: 1 unless both inputs are 1. Two levers on top, a die between two posts, a plunger out at the right.
def('rtl-nand-press', 'Press with two levers', 'NAND Press', 'An iron press with two levers on top. The bolt at its right stays out, lit, until both levers are down; only then does the die come down and pull it in. That is NAND, and every other gate can be built from it.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.32, -0.55, 0.55, c.deep), box(-1.4, 1.4, 0.32, 0.4, -0.45, 0.45, c.mid)];
  for (const x of [-1.05, 1.05]) P.push(box(x - 0.2, x + 0.2, 0.4, 2.0, -0.3, 0.3, c.mid), box(x - 0.2, x - 0.12, 0.4, 2.0, -0.34, -0.3, c.hi));
  P.push(box(-1.4, 1.4, 2.0, 2.4, -0.4, 0.4, c.mid), box(-1.4, 1.4, 2.32, 2.42, -0.44, 0.42, c.hi), box(-0.6, 0.6, 0.4, 0.62, -0.32, 0.32, c.hi));
  const die = group(box(-0.6, 0.6, 0, 0.45, -0.34, 0.34, c.pale), box(-0.14, 0.14, 0.45, 1.35, -0.12, 0.12, c.hi)); P.push(die);
  const lev = [-0.62, 0.62].map((x) => { const g = at(group(box(-0.09, 0.09, 0, 0.75, -0.09, 0.09, c.hi), at(ball(0.2, c.lit), 0, 0.82, 0), at(ball(0.2, c.deep), 0, 0.82, 0)), x, 2.36, 0); P.push(g); return g; });
  P.push(box(1.25, 1.55, 0.75, 1.35, -0.28, 0.28, c.deep)); const bolt = group(at(cylX(0.13, 0.5, c.hi), 1.75, 1.05, 0), at(cylX(0.24, 0.16, c.lit), 2.03, 1.05, 0)); P.push(bolt);
  return { obj: group(P), tick: (t) => { const u = mod(t / 1.6, 4), n = Math.floor(u), f = smooth(0, 0.22, u - n), A = [0, 1, 1, 0], B = [0, 0, 1, 1], a = A[(n + 3) % 4] + (A[n] - A[(n + 3) % 4]) * f, b = B[(n + 3) % 4] + (B[n] - B[(n + 3) % 4]) * f;
    [a, b].forEach((v, i) => { lev[i].scale.y = 1 - 0.55 * v; lev[i].children[1].visible = v > 0.5; lev[i].children[2].visible = v <= 0.5; }); const both = smooth(0.6, 1, Math.min(a, b)); die.position.y = 1.35 - 0.7 * both; bolt.position.x = -0.42 * both; } };
});

// D flip-flop: the output takes the input's value only at the clock's edge. The shutter snaps, the card behind it turns.
def('rtl-flip-latch', 'Box with a flip card', 'Clocked Latch', 'A box with a crank and one card in its window. Whatever happens outside, the card turns only when the crank comes round, and then keeps its face until the next turn. That is how a circuit remembers one bit.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.85, 0.85]) for (const z of [-0.4, 0.4]) P.push(box(x - 0.16, x + 0.16, 0, 0.28, z - 0.14, z + 0.14, c.hi));
  P.push(box(-1.15, 1.15, 0.28, 2.3, -0.5, 0.55, c.deep), box(-1.25, 1.25, 2.3, 2.5, -0.6, 0.62, c.hi), box(-0.85, 0.85, 0.55, 2.05, -0.56, -0.5, c.ink));
  for (const [x0, x1, y0, y1] of [[-0.95, 0.95, 0.45, 0.57], [-0.95, 0.95, 2.03, 2.15], [-0.95, -0.83, 0.57, 2.03], [0.83, 0.95, 0.57, 2.03]]) P.push(box(x0, x1, y0, y1, -0.64, -0.5, c.mid));
  const card = group(box(-0.68, 0.68, -0.62, 0.62, -0.03, 0.03, c.lit));
  const mark = (z, one) => { const b = (x0, x1, y0, y1) => box(x0, x1, y0, y1, z - 0.02, z + 0.02, c.deep); return one ? [b(-0.1, 0.12, -0.44, 0.44), b(-0.32, -0.1, 0.16, 0.36), b(-0.34, 0.36, -0.44, -0.26)] : [b(-0.36, -0.16, -0.44, 0.44), b(0.16, 0.36, -0.44, 0.44), b(-0.16, 0.16, 0.24, 0.44), b(-0.16, 0.16, -0.44, -0.24)]; };
  for (const m of [...mark(-0.05, true), ...mark(0.05, false)]) card.add(m); P.push(at(quiet(card), 0, 1.3, -0.6));
  const crank = at(group(at(cylX(0.1, 0.4, c.hi), 0.1, 0, 0), box(0.24, 0.36, -0.08, 0.62, -0.08, 0.08, c.hi), at(cylX(0.13, 0.36, c.pale), 0.48, 0.58, 0)), 1.2, 1.3, 0); P.push(crank);
  return { obj: group(P), tick: (t) => { const u = t / 3.2, n = Math.floor(u), f = smooth(0.72, 1, u - n); crank.rotation.x = -(n + f) * 2 * PI; const g = smooth(0.86, 1, u - n); card.rotation.x = 0; card.scale.y = Math.max(0.04, Math.abs(Math.cos(g * PI))); const one = (n + (g > 0.5 ? 1 : 0)) % 2; card.children.forEach((m, i) => { if (i) m.visible = one ? i <= 3 : i > 3; }); for (const [i, m] of card.children.entries()) if (i > 3) m.position.z = 0.1; } };
});

// The logic analyser: two traces that step along its dark screen, three jacks with leads.
def('rtl-logic-analyzer', 'Screen with two square waves', 'Logic Probe Bench', 'A bench instrument on rubber feet with a dark glass screen. Its leads clip on to the wires and it draws what passes there: up is a 1, down is a 0.', ({ M }) => {
  const c = pal(M), P = [], W = 1.7; for (const x of [-1.3, 1.3]) P.push(box(x - 0.22, x + 0.22, 0, 0.2, -0.5, 0.5, c.ink));
  P.push(box(-W, W, 0.2, 2.5, -0.5, 0.6, c.mid), box(-W, W, 2.4, 2.56, -0.56, 0.62, c.hi), box(-W + 0.14, W - 0.14, 0.86, 2.3, -0.58, -0.5, c.hi), box(-W + 0.26, W - 0.26, 0.96, 2.2, -0.61, -0.52, c.ink));
  [-1.15, -0.55, 0.05].forEach((x) => P.push(at(cylZ(0.14, 0.12, c.ink, 12), x, 0.54, -0.53), at(cylZ(0.07, 0.2, c.pale, 8), x, 0.54, -0.6))); P.push(box(0.7, 1.35, 0.4, 0.66, -0.56, -0.5, c.pale));
  P.push(rod([-1.0, 2.5, 0.2], [-0.7, 2.95, 0.2], 0.06, c.hi), rod([-0.7, 2.95, 0.2], [0.7, 2.95, 0.2], 0.08, c.pale), rod([0.7, 2.95, 0.2], [1.0, 2.5, 0.2], 0.06, c.hi)); // its handle
  const step = 0.4, N = 9, x0 = -W + 0.34, x1 = W - 0.34, bits = [[1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], [1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 0]], bars = bits.map(() => ({ h: Array.from({ length: N + 1 }, () => quiet(box(0, 1, -0.05, 0.05, -0.65, -0.62, c.lit))), v: Array.from({ length: N + 1 }, () => quiet(box(-0.045, 0.045, 0, 1, -0.65, -0.62, c.lit))) }));
  for (const b of bars) P.push(...b.h, ...b.v);
  return { obj: group(P), tick: (t) => { const s = t * 0.55; bars.forEach((b, r) => { const y0 = r ? 1.1 : 1.7, H = 0.36, val = (i) => bits[r][mod(i, 12)]; for (let i = 0; i <= N; i++) { const n = Math.floor(s / step) + i, a = x0 + n * step - s, L = Math.max(x0, a), Q = Math.min(x1, a + step), h = b.h[i], v = b.v[i]; h.visible = Q - L > 0.02; if (h.visible) { h.scale.x = Q - L; h.position.x = L; h.position.y = y0 + H * val(n); } v.visible = a > x0 && a < x1 && val(n) !== val(n - 1); if (v.visible) { v.position.x = a; v.position.y = y0; v.scale.y = H; } } }); } };
});

// The multiplexer: two rails come in, one goes out; the lever says which. Low and wide.
def('rtl-track-switch', 'Points with a lever', 'Signal Switcher', 'Two rails run into a box from the left and one runs out at the right. The lever chooses which of the two goes through; the other one waits. In a chip this is called a multiplexer.', ({ M }) => {
  const c = pal(M), P = [box(-2.2, 2.2, 0, 0.12, -0.55, 0.55, c.deep)]; for (let i = -5; i <= 5; i++) if (Math.abs(i) > 1) P.push(box(i * 0.4 - 0.09, i * 0.4 + 0.09, 0.12, 0.2, -0.5, 0.5, c.mid));
  P.push(box(-2.2, -0.5, 0.2, 0.34, 0.24, 0.4, c.pale), box(-2.2, -0.5, 0.2, 0.34, -0.4, -0.24, c.pale), box(0.5, 2.2, 0.2, 0.34, -0.08, 0.08, c.pale), box(-0.62, 0.62, 0.12, 0.82, -0.5, 0.5, c.mid), box(-0.68, 0.68, 0.76, 0.9, -0.55, 0.55, c.hi));
  const arm = at(group(box(-0.08, 0.08, 0, 0.75, -0.08, 0.08, c.pale), at(cylZ(0.24, 0.12, c.lit, 14), 0, 0.82, 0)), 0, 0.85, 0); P.push(arm);
  const cart = [0.32, -0.32].map((z) => { const b = quiet(box(-0.2, 0.2, 0.34, 0.6, z - 0.16, z + 0.16, c.lit)); P.push(b); return b; });
  return { obj: group(P), tick: (t) => { const u = t / 3, n = Math.floor(u), f = u - n, turn = smooth(0, 0.16, f), side = (n % 2 ? -1 : 1) * (2 * turn - 1); arm.rotation.z = side * -0.5; cart.forEach((b, i) => { const on = (n % 2) === i, x = on && f > 0.2 ? -1.9 + 3.9 * smooth(0.2, 0.95, f) : -1.9; b.position.x = x; b.position.z = on ? (i ? -1 : 1) * 0.32 * smooth(-0.9, 0.5, x) : 0; b.visible = !(x > -0.5 && x < 0.5) && !(on && f > 0.95); }); } };
});

// The adder: four columns, a carry that runs from the right to the left.
def('rtl-carry-abacus', 'Abacus of ones', 'Carry Abacus', 'A tall abacus with one bead to a rod. It counts: a bead that is up already falls and pushes up the next one on its left, and so the carry runs along the rods. An adder waits for that carry too.', ({ M }) => {
  const c = pal(M), P = [box(-1.55, 1.55, 0, 0.26, -0.5, 0.5, c.hi), box(-1.4, 1.4, 0.4, 2.9, 0.1, 0.16, c.ink)], X = [-0.96, -0.32, 0.32, 0.96];
  for (const x of [-1.4, 1.4]) P.push(box(x - 0.13, x + 0.13, 0.26, 3.0, -0.2, 0.22, c.mid)); P.push(box(-1.6, 1.6, 2.9, 3.12, -0.24, 0.26, c.hi), box(-1.3, 1.3, 1.62, 1.74, -0.12, 0.1, c.mid));
  const beads = X.map((x) => { P.push(at(cylY(0.045, 2.6, c.hi, 8), x, 1.6, 0)); const mk = (m) => { const b = at(cylY(0.27, 0.5, m, 14), x, 0, 0); return b; }, on = mk(c.lit), off = mk(c.mid); P.push(on, off); return [on, off]; });
  return { obj: group(P), tick: (t) => { const u = t / 1.7, n = Math.floor(u), f = u - n; beads.forEach(([on, off], i) => { const b = 3 - i, was = (n >> b) & 1, is = ((n + 1) >> b) & 1, k = smooth(0.4 + b * 0.13, 0.53 + b * 0.13, f), v = was + (is - was) * k; for (const m of [on, off]) m.position.y = 0.62 + 1.6 * v; on.visible = v > 0.5; off.visible = v <= 0.5; }); } };
});

// The shift register: four tiles on a rail, a pusher at the left; the last one drops off the end.
def('rtl-shift-rack', 'Rail with four tiles', 'Bucket-Brigade Rack', 'A low rail with four tiles in a row and a spring at the left. At each beat the spring pushes one more in and every tile moves up by one place. The order they came in is the order they go out.', ({ M }) => {
  const c = pal(M), P = [box(-2.1, 2.1, 0.2, 0.44, -0.3, 0.3, c.hi), box(-2.1, 2.1, 0.44, 0.58, 0.16, 0.3, c.mid), box(-2.25, -1.55, 0.2, 1.25, -0.4, 0.4, c.deep), box(-2.3, -1.5, 1.2, 1.34, -0.46, 0.44, c.hi)];
  for (const x of [-1.8, 1.8]) P.push(box(x - 0.16, x + 0.16, 0, 0.2, -0.4, 0.4, c.mid)); const push = box(-1.6, -1.2, 0.62, 0.86, -0.12, 0.12, c.pale); P.push(push);
  const code = [1, 0, 1, 1, 0, 0, 1, 0], S = 0.78, tiles = Array.from({ length: 5 }, () => { const mk = (m) => quiet(box(-0.31, 0.31, 0.48, 1.1, -0.18, 0.12, m)), g = group(mk(c.lit), mk(c.mid), box(-0.2, 0.2, 0.6, 0.98, -0.22, -0.18, c.deep)); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = t / 1.5, n = Math.floor(u), k = smooth(0.7, 1, u - n); push.position.x = 0.26 * k * (k < 1 ? 1 : 0); tiles.forEach((g, i) => { const b = code[mod(n - i, 8)]; g.children[0].visible = !!b; g.children[1].visible = !b; g.position.x = -1.62 + (i + k) * S; g.visible = i > 0 || k > 0.05; g.scale.setScalar(i === 4 ? Math.max(0.01, 1 - k) : i === 0 ? Math.max(0.01, k) : 1); }); } };
});

// The state machine: a slotted drum that turns by one state at a time; a pawl holds it between.
def('rtl-state-drum', 'Drum of states', 'State Drum', 'An upright drum on a heavy foot. One row of its slots shows in the frame at a time: that is the state it is in. The pawl lets it turn by just one step at each tick.', ({ M }) => {
  const c = pal(M), P = [at(cylY(1.25, 0.3, c.deep, 20), 0, 0.15, 0), at(cylY(1.05, 0.16, c.hi, 20), 0, 0.38, 0), at(cylY(0.12, 3.0, c.pale, 8), 0, 1.5, 0), at(ball(0.2, c.hi), 0, 3.0, 0)], drum = group(at(cylY(0.92, 2.1, c.mid, 24), 0, 1.6, 0), at(cylY(0.98, 0.14, c.hi, 24), 0, 0.62, 0), at(cylY(0.98, 0.14, c.hi, 24), 0, 2.62, 0));
  const R = 8, rows = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1], [0, 1, 0]]; rows.forEach((r, i) => { const a = (i / R) * 2 * PI, g = new THREE.Group(); r.forEach((v, j) => g.add(box(-0.2, 0.2, 0.86 + j * 0.56, 1.24 + j * 0.56, -0.96, -0.86, v ? c.lit : c.ink))); g.rotation.y = a; drum.add(quiet(g)); }); P.push(drum);
  for (const x of [-0.42, 0.42]) P.push(box(x - 0.07, x + 0.07, 0.4, 2.8, -1.16, -1.04, c.pale)); P.push(box(-0.49, 0.49, 2.72, 2.86, -1.16, -1.04, c.pale));
  P.push(box(1.12, 1.34, 0.3, 1.5, -0.12, 0.12, c.hi)); const pawl = at(group(box(-0.5, 0.06, -0.09, 0.09, -0.1, 0.1, c.pale)), 1.22, 1.5, 0); P.push(pawl);
  return { obj: group(P), tick: (t) => { const u = t / 1.9, n = Math.floor(u), k = smooth(0.74, 1, u - n); drum.rotation.y = -((n + k) / R) * 2 * PI; pawl.rotation.z = -0.55 * Math.sin(PI * k); } };
});

// The look-up table: pegs on a board; a frame goes from column to column.
def('rtl-truth-pegboard', 'Board of pegs', 'Truth Pegboard', 'A board on two splayed feet with two rows of pegs. A bright peg is a 1, a dark one a 0. It works nothing out: for each question the answer has its peg, and the frame only slides there and reads it.', ({ M }) => {
  const c = pal(M), P = [box(-1.6, 1.6, 0.7, 2.75, 0, 0.16, c.deep)], X = [-1.05, -0.35, 0.35, 1.05], T = [[1, 0, 0, 1], [0, 1, 1, 1]];
  for (const [x0, x1, y0, y1] of [[-1.75, 1.75, 2.7, 2.9], [-1.75, 1.75, 0.55, 0.75], [-1.75, -1.57, 0.75, 2.7], [1.57, 1.75, 0.75, 2.7]]) P.push(box(x0, x1, y0, y1, -0.1, 0.22, c.mid)); for (const x of [-1.1, 1.1]) P.push(rod([x, 0.7, 0.1], [x * 1.35, 0.05, -0.5], 0.1, c.hi), rod([x, 0.7, 0.1], [x * 1.35, 0.05, 0.6], 0.1, c.hi));
  X.forEach((x, i) => T.forEach((r, j) => P.push(at(cylZ(0.21, 0.3, r[i] ? c.lit : c.ink, 14), x, 2.2 - j * 0.86, -0.1)))); P.push(box(-1.5, 1.5, 1.74, 1.8, -0.03, 0, c.mid));
  const fr = group(box(-0.36, -0.28, 0.9, 2.6, -0.3, -0.2, c.pale), box(0.28, 0.36, 0.9, 2.6, -0.3, -0.2, c.pale), box(-0.36, 0.36, 2.52, 2.6, -0.3, -0.2, c.pale), box(-0.36, 0.36, 0.9, 0.98, -0.3, -0.2, c.pale)); P.push(quiet(fr));
  return { obj: group(P), tick: (t) => { const u = t / 1.8, n = Math.floor(u), k = smooth(0.75, 1, u - n), o = [0, 2, 1, 3]; fr.position.x = X[o[mod(n, 4)]] + (X[o[mod(n + 1, 4)]] - X[o[mod(n, 4)]]) * k; } };
});

// The clock tree: one beat in the middle, four arms of the same length, so that all four bells are struck at once.
def('rtl-htree', 'Clock with four bells', 'Clock H-Tree', 'A clock in the middle and four bells at the ends of its pipes, laid out like an H so that each way is exactly as long as the others. The beat reaches all four at the same moment, and so the whole chip keeps time.', ({ M }) => {
  const c = pal(M), P = [box(-1.7, 1.7, 0, 0.2, -0.45, 0.45, c.deep), box(-0.16, 0.16, 0.2, 1.3, -0.1, 0.14, c.mid)], y = 1.75;
  P.push(box(-1.3, 1.3, y - 0.11, y + 0.11, -0.08, 0.14, c.hi)); for (const x of [-1.3, 1.3]) P.push(box(x - 0.11, x + 0.11, 0.75, 2.75, -0.08, 0.14, c.hi));
  P.push(at(cylZ(0.52, 0.34, c.mid, 20), 0, y, -0.02), at(cylZ(0.42, 0.06, c.pale, 20), 0, y, -0.22)); const hand = at(box(-0.05, 0.05, -0.05, 0.36, -0.04, 0.02, c.ink), 0, y, -0.28); P.push(quiet(hand));
  const beat = []; for (const x of [-1.3, 1.3]) for (const q of [0.75, 2.75]) { const on = at(ball(0.3, c.lit), x, q, -0.05), off = at(ball(0.27, c.mid), x, q, -0.05); P.push(on, off, at(cylZ(0.12, 0.3, c.deep, 10), x, q, -0.32)); beat.push([on, off, x, q]); }
  const run = beat.map(() => { const b = quiet(ball(0.15, c.lit)); P.push(b); return b; });
  return { obj: group(P), tick: (t) => { const u = mod(t / 1.6, 1); hand.rotation.z = -Math.floor(t / 1.6) * PI / 4 - smooth(0, 0.12, u) * PI / 4; const g = smooth(0.06, 0.62, u) * 2.3; beat.forEach(([on, off, x, q], i) => { const s = Math.min(1.3, g), v = Math.max(0, g - 1.3); run[i].visible = u < 0.62; run[i].position.copy(V(Math.sign(x) * s, y + Math.sign(q - y) * v, -0.16)); const hit = u >= 0.62 && u < 0.95; on.visible = hit; off.visible = !hit; }); } };
});

const TALL = ['rtl-nand-press', 'rtl-flip-latch', 'rtl-logic-analyzer', 'rtl-carry-abacus', 'rtl-state-drum', 'rtl-truth-pegboard', 'rtl-htree'], LOW = ['rtl-track-switch', 'rtl-shift-rack'], S = (px, py) => [(px - 150) / 10, 0, (85 - py) / 10];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'west', mount: 'floor', at: S(51, 106), yaw: 0, scale: 0.86, label: 'on the open rock under the AND gate', only: TALL },
  { id: 'loop', mount: 'floor', at: S(86, 106), yaw: 0, scale: 0.86, label: 'on the open rock beside the long channel', only: TALL },
  { id: 'north', mount: 'floor', at: S(217, 32), yaw: 0, scale: 0.86, label: 'above the OR gate', only: TALL },
  { id: 'basin', mount: 'floor', at: S(257, 166), yaw: 0, scale: 0.9, label: 'on the strip of rock below the basin', only: LOW },
  { id: 'near', mount: 'floor', at: S(54, 142), yaw: 0, scale: 1.2, label: 'on the open rock at the left', mix: false, prefer: [...TALL, ...LOW] },
];
}
