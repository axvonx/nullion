// Microarchitecture's critters in 3D (uarch/z6-3t): the game's Micro-Op (species/microop.js), three out as the game's
// count, gliding in the cave's air over the harbour. The game's motions, kept: Zip (one op darts in bursts that stop dead,
// over the near water) and Mirror (two ops glide in exact symmetry, one each side of the lighthouse, which stands on the
// picture's centreline). Coordinates are the harbour group's (the scene turns and shifts that group per shot, so the ops
// follow it). Clear of: the lighthouse, the boats and their flags (under y 2.5), the jetty lamps (under y 2.7), the cave
// roof and each other. checkRoutes() throws at load.
{
const L = 'uarch', VID = 'uarch/z6-3t', CAM = [0, 4], AXIS = [0, 33]; // the accepted shot's eye and the lighthouse, in the group's coords
const SIZE = 1.0, TP = 16, TAU = Math.PI * 2, DEG = 180 / Math.PI;
const C = { ink: '#031418', grey: '#34e0e8', white: '#eafffc' }; // the blueprint steps the game's #000, #aaaaaa and #ffffff land on
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const yawFor = (p, v) => { // face the eye, leaning the way it goes
  const c = [CAM[0] - p[0], CAM[1] - p[2]], cl = Math.hypot(...c), dl = Math.hypot(v[0], v[2]);
  const k = dl > 1e-6 ? 0.55 * Math.min(1, dl / 1.2) / dl : 0;
  return Math.atan2(c[0] / cl + k * v[0], -(c[1] / cl + k * v[2])) * DEG;
};
// ---- the zip: waypoints [x, y, z]; it bursts to the next at constant pace and stops dead (TA s of run-up and stop)
const ZIP = [[-7.5, 3.7, 19.5], [-3.2, 4.2, 20.5], [1.6, 3.6, 18.4], [6.6, 4.1, 19.8], [1.0, 4.4, 20.6]];
const HOLD = [1.6, 0.9, 1.4, 0.7, 1.2], V = 6, TA = 0.14;
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const moves = ZIP.map((p, i) => len(p, ZIP[(i + 1) % ZIP.length]) / V + TA);
const free = TP - moves.reduce((s, x) => s + x, 0), holds = HOLD.map((h) => (free * h) / HOLD.reduce((s, x) => s + x, 0));
if (free < 2) throw new Error('uarch critters: the zip has no time to stop');
function zip(t) {
  let u = ((t % TP) + TP) % TP, i = 0;
  for (; i < ZIP.length - 1 && u >= holds[i] + moves[i]; i++) u -= holds[i] + moves[i];
  const a = ZIP[i], b = ZIP[(i + 1) % ZIP.length], prev = ZIP[(i + ZIP.length - 1) % ZIP.length];
  if (u < holds[i]) { // stopped at a: turns from the way it came to the way it goes
    const w = sstep(0.45, 0.8, u / holds[i]), dIn = Math.sign(a[0] - prev[0]) || 1, dOut = Math.sign(b[0] - a[0]) || 1;
    const yIn = yawFor(a, [(a[0] - prev[0]) * 9, 0, (a[2] - prev[2]) * 9]), yOut = yawFor(a, [(b[0] - a[0]) * 9, 0, (b[2] - a[2]) * 9]);
    return { p: [a[0], a[1] + 0.04 * Math.sin((TAU * 4 * t) / TP), a[2]], yaw: yIn + (yOut - yIn) * w, dir: w < 0.5 ? dIn : dOut };
  }
  const x = u - holds[i], T = moves[i], L1 = len(a, b), v = L1 / (T - TA);
  const s = x < TA ? (v * x * x) / (2 * TA) : x > T - TA ? L1 - (v * (T - x) ** 2) / (2 * TA) : v * (x - TA / 2);
  const f = s / L1, p = [0, 1, 2].map((c) => a[c] + (b[c] - a[c]) * f);
  p[1] += 0.04 * Math.sin((TAU * 4 * t) / TP);
  return { p, yaw: yawFor(a, [(b[0] - a[0]) * 9, 0, (b[2] - a[2]) * 9]), dir: Math.sign(b[0] - a[0]) || 1 };
}
// ---- the mirror pair: one smooth glide, and its reflection through the plane of the lens's axis
function glide(t) {
  const w = (TAU * t) / TP, x = 8.4 + 2.6 * Math.sin(w), y = 4.3 + 0.6 * Math.sin(2 * w + 0.8), z = 25 + 2.6 * Math.cos(w);
  return { p: [x, y, z], v: [2.6 * Math.cos(w) * (TAU / TP), 0, -2.6 * Math.sin(w) * (TAU / TP)] };
}
const state = (k, t) => {
  if (k === 0) return zip(t);
  if (k !== 1 && k !== 2) throw new Error(`uarch critters: no route for op ${k}`);
  const g = glide(t), m = k === 1 ? 1 : -1, p = [m * g.p[0], g.p[1], g.p[2]], v = [m * g.v[0] * 4, 0, g.v[2] * 4];
  return { p, yaw: yawFor(p, v), dir: (Math.sign(g.v[0]) || 1) * m };
};
function checkRoutes() {
  const r = SIZE * 0.72; // the block and its nub
  for (let i = 0; i < 2000; i++) {
    const t = (i / 2000) * TP, ps = [0, 1, 2].map((k) => state(k, t).p);
    ps.forEach((p, k) => {
      if (Math.hypot(p[0] - AXIS[0], p[2] - AXIS[1]) - r < 3.5) throw new Error(`uarch critters: op ${k} meets the lighthouse at t ${t.toFixed(2)}`);
      if (p[1] - r < 2.8) throw new Error(`uarch critters: op ${k} flies into the boats or lamps at t ${t.toFixed(2)}`);
      if (p[1] + r > 12) throw new Error(`uarch critters: op ${k} flies too high at t ${t.toFixed(2)}`);
      if (p[2] - CAM[1] < 10) throw new Error(`uarch critters: op ${k} comes too close to the eye at t ${t.toFixed(2)}`);
    });
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) if (len(ps[a], ps[b]) < 2 * r + 0.1) throw new Error(`uarch critters: ops ${a} and ${b} meet at t ${t.toFixed(2)}`);
  }
}
checkRoutes();
P3.def('crit-uarch', {
  layer: L, name: 'Flickering chip glider', game: 'Micro-Op', mount: 'roam', count: 3,
  how: 'The micro-op as a small cyan chip that flickers between pale and mid: a black slot through its face, a pale nub on the side it is heading for. One darts in bursts over the near water; two glide in mirror image, one each side of the lighthouse.',
  build({ THREE, M, k }) { return P3Species.microop({ THREE, M }, { size: SIZE, c: C, k, state }); },
});
const LABELS = ['darts in bursts over the near water', 'glides right of the lighthouse, mirrored by its twin', 'glides left of the lighthouse, the mirror of its twin'];
P3.seat(VID, LABELS.map((label, k) => ({ id: 'op-' + k, mount: 'roam', label, only: ['crit-uarch'], path: (t) => { const s = state(k, t); return { at: s.p, yaw: s.yaw }; } })));
}
