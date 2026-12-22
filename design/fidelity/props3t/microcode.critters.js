// Microcode's critters in 3D (microcode/z4-3t): the game's Micro-Op (species/microop.js), three out as the game's count,
// gliding in the lantern room's air round the great lens. The game's motions, kept: Zip (one op darts in bursts that stop
// dead, on the keeper's side of the lens) and Mirror (two ops glide in exact symmetry, one each side of the lens's axis).
// Clear of: the lens, its shutter ring and rail (3.2 m round the axis at x 0, z 11), the keeper's table and its lantern
// (up to y 1.5), the glazing posts (10.5 m round the axis) and each other. checkRoutes() throws at load.
{
const L = 'microcode', VID = 'microcode/z4-3t', CAM = [0, 1.5], AXIS = [0, 11]; // the accepted shot's eye, the lens's axis
const SIZE = 0.75, TP = 14, TAU = Math.PI * 2, DEG = 180 / Math.PI;
const C = { ink: '#0e040c', grey: '#aa408c', white: '#fac4ec' }; // the rose steps the game's #000, #aaaaaa and #ffffff land on
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const yawFor = (p, v) => { // face the eye, leaning the way it goes
  const c = [CAM[0] - p[0], CAM[1] - p[2]], cl = Math.hypot(...c), dl = Math.hypot(v[0], v[2]);
  const k = dl > 1e-6 ? 0.55 * Math.min(1, dl / 1.2) / dl : 0;
  return Math.atan2(c[0] / cl + k * v[0], -(c[1] / cl + k * v[2])) * DEG;
};
// ---- the zip: waypoints [x, y, z]; it bursts to the next at constant pace and stops dead (TA s of run-up and stop)
const ZIP = [[4.8, 2.3, 8.6], [5.9, 3.0, 9.0], [7.6, 2.3, 8.4], [6.4, 2.9, 7.8], [5.2, 2.3, 7.9]];
const HOLD = [1.6, 0.9, 1.4, 0.7, 1.2], V = 3.4, TA = 0.14;
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
const moves = ZIP.map((p, i) => len(p, ZIP[(i + 1) % ZIP.length]) / V + TA);
const free = TP - moves.reduce((s, x) => s + x, 0), holds = HOLD.map((h) => (free * h) / HOLD.reduce((s, x) => s + x, 0));
if (free < 2) throw new Error('microcode critters: the zip has no time to stop');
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
  const w = (TAU * t) / TP, x = 4.3 + 0.4 * Math.sin(w), y = 2.75 + 0.55 * Math.sin(2 * w + 0.8), z = 10.7 + 0.45 * Math.cos(w);
  return { p: [x, y, z], v: [0.4 * Math.cos(w) * (TAU / TP), 0, -0.45 * Math.sin(w) * (TAU / TP)] };
}
const state = (k, t) => {
  if (k === 0) return zip(t);
  if (k !== 1 && k !== 2) throw new Error(`microcode critters: no route for op ${k}`);
  const g = glide(t), m = k === 1 ? 1 : -1, p = [m * g.p[0], g.p[1], g.p[2]], v = [m * g.v[0] * 4, 0, g.v[2] * 4];
  return { p, yaw: yawFor(p, v), dir: (Math.sign(g.v[0]) || 1) * m };
};
function checkRoutes() {
  const r = SIZE * 0.72; // the block and its nub
  for (let i = 0; i < 2000; i++) {
    const t = (i / 2000) * TP, ps = [0, 1, 2].map((k) => state(k, t).p);
    ps.forEach((p, k) => {
      const dA = Math.hypot(p[0] - AXIS[0], p[2] - AXIS[1]);
      if (dA - r < 3.35) throw new Error(`microcode critters: op ${k} meets the lens ring at t ${t.toFixed(2)}`);
      if (dA + r > 10.0) throw new Error(`microcode critters: op ${k} meets the glazing at t ${t.toFixed(2)}`);
      if (p[1] - r < 1.65) throw new Error(`microcode critters: op ${k} flies into the keeper's table height at t ${t.toFixed(2)}`);
      if (p[2] - CAM[1] < 3) throw new Error(`microcode critters: op ${k} comes too close to the eye at t ${t.toFixed(2)}`);
    });
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) if (len(ps[a], ps[b]) < 2 * r + 0.1) throw new Error(`microcode critters: ops ${a} and ${b} meet at t ${t.toFixed(2)}`);
  }
}
checkRoutes();
P3.def('crit-uarch@microcode', {
  layer: L, name: 'Flickering chip glider', game: 'Micro-Op', mount: 'roam', count: 3,
  how: 'The micro-op as a small rose chip that flickers between pale and mid: a black slot through its face, a pale nub on the side it is heading for. One darts in bursts by the keeper’s table; two glide in mirror image, one each side of the great lens.',
  build({ THREE, M, k }) { return P3Species.microop({ THREE, M }, { size: SIZE, c: C, k, state }); },
});
const LABELS = ['darts in bursts on the keeper’s side of the lens', 'glides beside the lens, mirrored by its twin', 'glides beside the lens, the mirror of its twin'];
P3.seat(VID, LABELS.map((label, k) => ({ id: 'op-' + k, mount: 'roam', label, only: ['crit-uarch@microcode'], path: (t) => { const s = state(k, t); return { at: s.p, yaw: s.yaw }; } })));
}
