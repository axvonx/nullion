// The scheduler's props as three.js objects in the hall of the great wheel (kernel-sched/z3t). The game's own prop types (src/layers/kernel-sched.ts and two it borrows from kernel.ts), each the same thing as its 2D drawing, built as
// large as the hall's own gear (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// Grey steel with the six colours of the wheel's cars, brass-brown where the 2D drawing has wood. The time clock is new: what such a hall would have at its door. The game's round-robin wheel is not made: it would stand before the
// great wheel, which already is that.
// The shot: eye 2.6 m at x 1, z 1, turned 4 degrees to the left; screen x = 112 + 118 tan(atan((x - 1) / (z - 1)) + 4 deg), y = 92 + 118 (2.6 - y) / depth. The floor is y 0, the plinth 0.16 from z 6.95, x -4.8 to 2.8; the wheel's pit
// x -2.3 to 1.6, z 8.5 to 10.5; the piers x -6.4 to -4.8 and 2.8 to 4.4 from z 8; the belt from z 8.1 at the right. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-sched/z3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 20), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ steel: M('steel', { colour: '#6a6f76', fill: 0.13 }), steelHi: M('steel', { colour: '#8d9299', fill: 0.14 }), steelLo: M('steel', { colour: '#3c4147', fill: 0.13 }), dark: M('steel', { colour: '#131518', fill: 0.08 }),
  wood: M('brass', { colour: '#744d25', fill: 0.14 }), woodHi: M('brass', { colour: '#976c32', fill: 0.14 }), woodLo: M('brass', { colour: '#4d3116', fill: 0.13 }), brass: M('brass', { colour: '#af8840', fill: 0.18 }), white: M('marble', { colour: '#a8abad', fill: 0.14 }),
  yellow: M('paint', { colour: '#b59b4a', fill: 0.14 }), red: M('signal', { colour: '#9b4032', fill: 0.16 }), redLo: M('signal', { colour: '#682823', fill: 0.14 }), green: M('green', { colour: '#4d7647', fill: 0.16 }), blue: M('blue', { colour: '#3c5483', fill: 0.18 }), blueLo: M('blue', { colour: '#273965', fill: 0.16 }), cyan: M('cyan', { colour: '#407e80', fill: 0.16 }), magenta: M('magenta', { colour: '#83547c', fill: 0.16 }),
  lit: M('lamp', { colour: '#ffe8b0', emissive: '#e8b860' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-sched', name, game, mount: 'floor', how, build });
// a number of little blocks, three by five, on a face that looks to the front: cx, cy its middle, z its front, s the size of a block
const ROWS = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 7: [7, 1, 2, 2, 2], 9: [7, 5, 7, 1, 7] };
const digit = (n, cx, cy, z, s, m) => { const g = new THREE.Group(); ROWS[n].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r & (4 >> i)) g.add(box(cx + (i - 1.5) * s, cx + (i - 0.5) * s, cy + (1.5 - j) * s, cy + (2.5 - j) * s, z - 0.012, z, m)); }); return g; };

// vruntime: the 2D drawing's bank of odometers, one for every task, the lowest one lit.
def('ks-vruntime', 'Bank of counters', 'Vruntime Odometers', 'Three counters in a steel case, one for every task, each showing how long it has run so far. The lamp burns beside the lowest one: whoever has had the least goes next.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0.3, 1.9, -0.26, 0.3, c.steel), box(-1.08, 1.08, 1.88, 1.98, -0.34, 0.36, c.steelHi), box(-1.05, 1.05, 0.24, 0.34, -0.31, 0.34, c.steelHi)]; for (const x of [-0.82, 0.82]) P.push(box(x - 0.12, x + 0.12, 0, 0.26, -0.24, 0.28, c.steelLo));
  const COL = [c.red, c.green, c.blue], rows = [0, 1, 2].map((r) => { const y = 1.6 - r * 0.49, g = []; P.push(box(-0.92, -0.8, y - 0.19, y + 0.19, -0.29, -0.26, COL[r]), box(-0.72, 0.54, y - 0.21, y + 0.21, -0.28, -0.26, c.dark));
    for (let k = 0; k < 3; k++) { const x = -0.51 + k * 0.42, w = []; P.push(box(x - 0.18, x + 0.18, y - 0.195, y + 0.195, -0.31, -0.28, c.white)); for (const n of [0, 1, 2, 3, 4, 5, 7, 9]) { const d = digit(n, x, y, -0.31, 0.068, c.dark); d.visible = false; P.push(d); w[n] = d; } g.push(w); }
    const on = at(cylZ(0.1, 0.05, c.lit, 14), 0.76, y, -0.29), off = at(cylZ(0.1, 0.05, c.steelLo, 14), 0.76, y, -0.29); P.push(on, off); return { g, on, off }; });
  const AT = [[412, 374, 391], [412, 435, 391], [412, 435, 450], [470, 435, 450], [470, 499, 450], [470, 499, 510]].map((q) => q.map(String)); // these counters have no 6 and no 8
  return { obj: group(P), tick: (t) => { const a = AT[Math.floor(mod(t, 12) / 2)], low = a.indexOf([...a].sort()[0]); rows.forEach((q, r) => { q.on.visible = r === low; q.off.visible = r !== low; q.g.forEach((w, k) => w.forEach((d, n) => { d.visible = String(n) === a[r][k]; })); }); } };
});

// nice: the 2D drawing's dial on a foot, red at one end and green at the other.
def('ks-nice', 'Big dial on a foot', 'Nice Dial', 'A dial as tall as a man, red at one end and green at the other. A task that is very nice lets everybody else go first; turned the other way, it pushes to the front.', ({ M }) => {
  const c = pal(M), P = [box(-0.62, 0.62, 0, 0.12, -0.36, 0.36, c.steelHi), box(-0.24, 0.24, 0.12, 0.42, -0.16, 0.16, c.steelLo), at(cylZ(0.86, 0.26, c.steel, 32), 0, 1.22, 0), at(cylZ(0.76, 0.03, c.white, 32), 0, 1.22, -0.14)], COL = [c.red, c.red, c.yellow, c.yellow, c.green, c.green];
  for (let k = 0; k < 6; k++) { const a = PI * (1.14 - (k + 0.5) * 0.2133), g = flat([[-0.12, 0.5], [0.12, 0.5], [0.155, 0.68], [-0.155, 0.68]], -0.03, 0, COL[k]); g.rotation.z = a - PI / 2; P.push(at(g, 0, 1.22, -0.155)); }
  for (let k = 0; k <= 6; k++) { const a = PI * (1.14 - k * 0.2133); P.push(rod([Math.cos(a) * 0.4, 1.22 + Math.sin(a) * 0.4, -0.165], [Math.cos(a) * 0.47, 1.22 + Math.sin(a) * 0.47, -0.165], 0.018, c.dark, 6)); }
  const knob = group(at(cylZ(0.24, 0.16, c.blue, 24), 0, 0, -0.22), at(cylZ(0.18, 0.02, c.blueLo, 24), 0, 0, -0.31), box(-0.045, 0.045, 0, 0.5, -0.27, -0.2, c.dark), flat([[-0.09, 0.48], [0.09, 0.48], [0, 0.63]], -0.27, -0.2, c.dark)); P.push(at(knob, 0, 1.22, 0));
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = -0.95 + 1.5 * smooth(1, 1.8, u) + 0.5 * smooth(4, 4.6, u) - 2.0 * smooth(6.8, 8, u); knob.rotation.z = -k; } };
});

// Load balancing: the 2D drawing's seesaw with a run queue on either end. A box slides over to the lighter side, and the beam comes level.
def('ks-balance', 'Seesaw with crates', 'Load-Balance Seesaw', 'A seesaw with crates on both ends. When one processor has too long a queue and another has nothing to do, a task is moved across until both carry about the same.', ({ M }) => {
  const c = pal(M), P = [box(-0.5, 0.5, 0, 0.1, -0.42, 0.42, c.steelHi), flat([[-0.42, 0.1], [0.42, 0.1], [0.09, 0.92], [-0.09, 0.92]], -0.24, 0.24, c.steel), at(cylZ(0.12, 0.62, c.brass, 16), 0, 0.92, 0)], beam = new THREE.Group(); P.push(at(beam, 0, 0.92, 0));
  beam.add(box(-1.5, 1.5, 0.06, 0.17, -0.27, 0.27, c.woodHi), box(-1.5, 1.5, 0.04, 0.07, -0.27, 0.27, c.woodLo), box(-1.52, -1.44, 0.17, 0.3, -0.27, 0.27, c.wood), box(1.44, 1.52, 0.17, 0.3, -0.27, 0.27, c.wood));
  const crate = (m, s = 0.42) => group(box(-s / 2, s / 2, 0, s * 0.92, -0.2, 0.2, m), box(-s / 2 - 0.012, s / 2 + 0.012, s * 0.36, s * 0.52, -0.215, 0.215, c.white)); for (const [m, x, y] of [[c.blue, -1.2, 0], [c.cyan, -0.76, 0], [c.magenta, 1.2, 0], [c.green, -1.2, 0.39]]) beam.add(at(crate(m), x, 0.17 + y, 0)); const go = crate(c.yellow); beam.add(go);
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = smooth(2, 3.8, u) * (1 - smooth(6.8, 8.6, u)), x = -0.32 + (0.76 + 0.32) * k; go.position.set(x, 0.17, 0); beam.rotation.z = 0.2 * (1 - smooth(0.25, 0.95, k)); } };
});

// The idle task: the 2D drawing's empty rocking chair. It rocks a little, as if somebody had just got up.
def('ks-idle', 'Empty rocking chair', 'Idle Rocker', 'An empty rocking chair, still rocking. When there is nothing at all to do, the processor runs the idle task, whose only job is to rest until something comes.', ({ M }) => {
  const c = pal(M), G = new THREE.Group(), S = 0.5; for (const x of [-S, S]) { const run = []; for (let k = 0; k <= 10; k++) { const a = -PI / 2 + (k - 5) * 0.105; run.push([x, 1.72 + 1.68 * Math.sin(a), 1.68 * Math.cos(a)]); } run.slice(1).forEach((q, i) => G.add(rod(run[i], q, 0.05, c.woodLo, 8))); // the rockers: an arc of one circle
    G.add(rod([x, 0.13, -0.46], [x * 0.94, 1.0, -0.5], 0.05, c.wood), rod([x, 0.12, 0.42], [x * 0.94, 0.62, 0.34], 0.05, c.wood), rod([x * 0.94, 0.6, 0.34], [x * 0.9, 1.86, 0.66], 0.055, c.wood), box(x * 0.94 - 0.075, x * 0.94 + 0.075, 0.98, 1.05, -0.62, 0.48, c.woodHi), at(ball(0.07, c.woodHi), x * 0.9, 1.9, 0.67)); }
  G.add(box(-0.52, 0.52, 0.56, 0.64, -0.54, 0.4, c.woodHi), box(-0.44, 0.44, 0.64, 0.74, -0.48, 0.32, c.blue), rod([-0.48, 0.32, -0.47], [0.48, 0.32, -0.47], 0.035, c.wood)); for (const [y, h] of [[0.84, 0.1], [1.08, 0.1], [1.32, 0.1], [1.58, 0.24]]) { const s = box(-0.46, 0.46, 0, h, -0.03, 0.03, h > 0.2 ? c.woodHi : c.wood); s.rotation.x = -0.25; G.add(at(s, 0, y, 0.37 + (y - 0.62) * 0.25)); }
  const R = new THREE.Group(), Q = new THREE.Group(); Q.add(G); G.position.y = -1.72; at(R, 0, 1.72, 0); R.add(Q); // rolls on its arc: turned about the arc's middle, and moved along by as much
  const root = group(R); return { obj: root, tick: (t) => { const a = 0.13 * Math.sin(t * 1.6); Q.rotation.x = a; } };
});

// switch_to: the 2D drawing's coat stand, one task's coat hung up and the next one's waiting.
def('ks-switchto', 'Coat stand with two coats', 'Context Coat Rack', 'A coat stand with a blue coat and a red one. When another task gets its turn, everything the last one had in its pockets is hung up exactly as it was, and the next one slips into its own.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.5, 0.09, c.woodLo, 20), 0, 0.045, 0), at(cylY(0.32, 0.09, c.wood, 20), 0, 0.13, 0), at(cylY(0.065, 2.0, c.woodHi, 12), 0, 1.15, 0), at(ball(0.11, c.brass), 0, 2.2, 0), box(-0.95, 0.95, 1.92, 2.02, -0.06, 0.06, c.woodHi)]; for (const x of [-0.95, 0.95]) P.push(at(ball(0.085, c.brass), x, 1.97, 0));
  const coat = (m, lo, len) => group(flat([[-0.12, 0], [0.12, 0], [0.4, -0.12], [0.34, -0.62], [0.42, -len], [-0.42, -len], [-0.34, -0.62], [-0.4, -0.12]], -0.13, 0.13, m), flat([[-0.12, 0.0], [0.12, 0.0], [0, -0.34]], -0.15, -0.13, lo), box(-0.012, 0.012, -len + 0.03, -0.34, -0.145, -0.13, lo), // body, lapels, the front's edge
    ...[-1, 1].map((s) => { const a = box(-0.09, 0.09, -0.78, 0, -0.11, 0.11, m), g = group(a, box(-0.095, 0.095, -0.8, -0.7, -0.115, 0.115, lo)); g.rotation.z = s * 0.12; return at(g, s * 0.4, -0.1, 0); }), box(-0.3, -0.12, -0.78, -0.72, -0.15, -0.13, lo), box(0.12, 0.3, -0.78, -0.72, -0.15, -0.13, lo), ...[-0.42, -0.6].map((y) => at(cylZ(0.028, 0.03, c.brass, 8), 0.06, y, -0.145)), rod([0, 0, 0], [0, 0.12, 0], 0.02, c.brass, 6));
  const a = coat(c.blue, c.blueLo, 1.32), b = coat(c.red, c.redLo, 1.08); P.push(at(a, -0.58, 1.84, -0.1), at(b, 0.58, 1.84, -0.1));
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), sw = (s) => 0.09 * Math.sin((u - s) * 5) * Math.exp(-(u - s) * 0.9) * (u > s ? 1 : 0); a.rotation.z = sw(1); b.rotation.z = sw(5); } };
});

// The timer: the 2D drawing's tapered metronome, as tall as a man, a brass weight on its arm.
def('kr-metronome', 'Tall metronome', 'Jiffy Metronome', 'A metronome as tall as a man. The kernel counts time in jiffies, one for each beat, and at a beat it looks whether somebody has had the processor for long enough.', ({ M }) => {
  const c = pal(M), P = [box(-0.78, 0.78, 0, 0.14, -0.5, 0.5, c.steelLo)], W = [[-0.64, 0.14], [0.64, 0.14], [0.27, 2.0], [-0.27, 2.0]]; P.push(flat(W, 0.0, 0.36, c.wood), flat([[-0.64, 0.14], [0.64, 0.14], [0.56, 0.55], [-0.56, 0.55]], -0.36, 0.0, c.wood), box(-0.32, 0.32, 1.98, 2.08, -0.05, 0.4, c.woodHi));
  P.push(flat([[-0.5, 0.56], [0.5, 0.56], [0.22, 1.9], [-0.22, 1.9]], -0.02, 0, c.woodLo), box(-0.06, 0.06, 0.62, 1.84, -0.035, -0.02, c.white)); for (let k = 0; k < 8; k++) P.push(box(-0.14, 0.14, 0.7 + k * 0.15, 0.725 + k * 0.15, -0.045, -0.035, c.dark)); P.push(at(cylZ(0.09, 0.05, c.brass, 14), 0, 0.36, -0.37), box(-0.62, 0.62, 0.5, 0.56, -0.4, 0.02, c.woodHi), at(cylX(0.09, 0.14, c.brass, 12), 0.68, 0.42, -0.1));
  const arm = group(box(-0.022, 0.022, 0, 1.75, -0.02, 0.02, c.steelHi), flat([[-0.13, 1.16], [0.13, 1.16], [0.09, 1.42], [-0.09, 1.42]], -0.06, 0.04, c.brass)); P.push(at(arm, 0, 0.5, -0.16)); return { obj: group(P), tick: (t) => { arm.rotation.z = 0.36 * Math.sin(t * PI); } };
});

// The time slice, and the watchdog's: the 2D drawing's brass hourglass, here in a frame that turns it over when it has run out.
def('kr-watchdog', 'Hourglass in a turning frame', 'The Watchdog', 'An hourglass that a frame turns over whenever it has run out. Whoever is working has until then; if nobody turns it in time, the watchdog takes the whole machine for dead and starts it again.', ({ M }) => {
  const c = pal(M), P = [box(-0.86, 0.86, 0, 0.12, -0.42, 0.42, c.steelLo)]; for (const s of [-1, 1]) P.push(flat([[s * 0.8 - 0.12, 0.12], [s * 0.8 + 0.12, 0.12], [s * 0.8 + 0.06, 1.24], [s * 0.8 - 0.06, 1.24]], -0.14, 0.14, c.steel), at(cylX(0.13, 0.14, c.brass, 16), s * 0.86, 1.15, 0)); P.push(at(cylX(0.05, 0.3, c.steelHi, 10), 1.02, 1.15, 0), at(cylX(0.13, 0.07, c.red, 16), 1.16, 1.15, 0));
  const g = new THREE.Group(), H = 0.8, glass = M('cyan', { colour: '#7ab4b4', fill: 0.16 }), sand = M('paint', { colour: '#e0bc58', fill: 0.24 }); for (const s of [-1, 1]) g.add(at(cylY(0.5, 0.09, c.brass, 24), 0, s * H, 0)); for (let k = 0; k < 4; k++) { const a = PI / 4 + (k * PI) / 2; g.add(rod([0.43 * Math.cos(a), -H, 0.43 * Math.sin(a)], [0.43 * Math.cos(a), H, 0.43 * Math.sin(a)], 0.035, c.brass)); } g.add(rod([-0.74, 0, 0], [-0.42, 0, 0], 0.05, c.steelHi), rod([0.42, 0, 0], [0.74, 0, 0], 0.05, c.steelHi), at(ring(0.43, 0.035, c.brass), 0, 0, 0)); g.children.at(-1).rotation.x = PI / 2;
  // the glass is seen as its two bulbs' back halves, so that the sand before them shows
  const bulb = (s) => { const pts = [[0.05, 0], [0.09, 0.08], [0.26, 0.26], [0.33, 0.46], [0.33, 0.72]].map(([r, y]) => new THREE.Vector2(r, y * s)); const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 20, PI / 2, PI), glass); return m; }; g.add(bulb(1), bulb(-1));
  const pile = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.5, 18), sand), load = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.58, 18), sand), thread = cylY(0.018, 0.66, sand, 6); load.rotation.x = PI; const S = group(pile, load, thread); g.add(S); P.push(at(g, 0, 1.15, 0));
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 8), u = t - n * 8, k = smooth(6.8, 7.8, u), run = Math.min(1, u / 6.4); g.rotation.x = PI * k; const a = Math.max(0.05, 1 - run), b = Math.max(0.05, run); load.scale.set(Math.cbrt(a), Math.cbrt(a), Math.cbrt(a)); load.position.y = 0.05 + 0.29 * Math.cbrt(a); pile.scale.set(Math.cbrt(b), b * 0.9 + 0.1, Math.cbrt(b)); pile.position.y = -0.72 + 0.25 * (b * 0.9 + 0.1); load.visible = run < 0.99; thread.visible = run < 0.98 && k === 0; thread.position.y = -0.34; } };
});

// New here, what a hall with shifts has at its door: a time clock with a rack of cards, in the colours of the wheel's six cars.
def('ks-timeclock', 'Time clock with a card rack', 'Time clock', 'A time clock with a rack of six cards. Every task has its card stamped when its turn begins and again when it ends, so the scheduler always knows who has had how much.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.1, -0.34, 0.34, c.steelLo), box(-0.9, -0.12, 0.1, 1.95, -0.22, 0.26, c.wood), box(-0.96, -0.06, 1.93, 2.04, -0.28, 0.32, c.woodHi), at(cylZ(0.34, 0.05, c.woodLo, 28), -0.51, 1.53, -0.23), at(cylZ(0.31, 0.02, c.white, 28), -0.51, 1.53, -0.26)];
  for (let k = 0; k < 12; k++) { const a = (k * PI) / 6; P.push(box(-0.012, 0.012, -0.022, 0.022, -0.28, -0.27, c.dark)); at(P.at(-1), -0.51 + 0.26 * Math.sin(a), 1.53 + 0.26 * Math.cos(a), 0); }
  const hand = (l, w) => { const h = box(-w, w, -0.03, l, -0.295, -0.275, c.dark); P.push(at(h, -0.51, 1.53, 0)); return h; }, big = hand(0.25, 0.024), small = hand(0.15, 0.03); P.push(box(-0.76, -0.26, 0.72, 1.02, -0.36, -0.22, c.steel), box(-0.66, -0.36, 0.98, 1.03, -0.33, -0.27, c.dark));
  for (const x of [0.1, 0.92]) P.push(box(x - 0.04, x + 0.04, 0.1, 1.9, -0.06, 0.06, c.steel)); P.push(box(0.06, 0.96, 0.6, 1.9, 0.06, 0.1, c.steelLo)); const COL = [c.yellow, c.red, c.green, c.blue, c.cyan, c.magenta]; const cards = COL.map((m, k) => { const x = 0.32 + (k % 2) * 0.38, y = 1.36 - Math.floor(k / 2) * 0.42; P.push(box(x - 0.17, x + 0.17, y - 0.02, y + 0.18, -0.08, -0.04, c.steelHi)); const g = group(box(-0.13, 0.13, 0, 0.42, -0.02, 0.02, m), box(-0.09, 0.09, 0.3, 0.36, -0.03, -0.02, c.white)); P.push(at(g, x, y, 0)); return { g, x, y }; });
  return { obj: group(P), tick: (t) => { const n = Math.floor(mod(t, 36) / 6), u = mod(t, 6), k = smooth(0.8, 2, u) * (1 - smooth(3.6, 4.8, u)), dip = 0.12 * smooth(2.1, 2.4, u) * (1 - smooth(2.8, 3.1, u)); cards.forEach(({ g, x, y }, i) => { const q = i === n ? k : 0; g.position.copy(V(x + (-0.51 - x) * q, y + (1.06 - y) * q + 0.5 * Math.sin(PI * q) * 0.5 - (i === n ? dip : 0), -0.3 * Math.min(1, q * 4))); }); big.rotation.z = -t * 0.52; small.rotation.z = -1 - t * 0.0436; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order.
const ALL = ['ks-vruntime', 'ks-nice', 'ks-balance', 'ks-idle', 'ks-switchto', 'kr-metronome', 'kr-watchdog', 'ks-timeclock'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'pier', mount: 'floor', at: [-4.15, 0.16, 7.6], yaw: 30, scale: 0.86, label: 'on the plinth before the left pier', only: ALL.filter((k) => k !== 'ks-balance') },
  { id: 'belt', mount: 'floor', at: [4.95, 0, 7.45], yaw: -26, scale: 0.84, label: 'before the belt, under the nameboard', only: ALL },
  { id: 'wall', mount: 'floor', at: [8.3, 0, 7.6], yaw: -42, scale: 0.82, label: 'before the belt, further right', only: ALL.filter((k) => k !== 'ks-balance' && k !== 'ks-switchto') },
  // seen alone only: nearer, on the diamond plate
  { id: 'near', mount: 'floor', at: [4.2, 0.012, 6.2], yaw: -20, label: 'on the plates, right of the middle', mix: false, prefer: ALL },
];
}
