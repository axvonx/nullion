// MINIX kernel's critters in 3D (me-minix-kern/z6-3t): the game's Fixed-Size Mites (src/layers/me-minix-kern.ts
// critters, a courier bug; Field Manual crit-me-minix-kern, "a tiny flat-grey horizontal rectangle with a single notch").
// The sprite, kept: a plated 6 x 5 grey body with a white plate on top, two ink eyes, a white message pouch with a dark
// buckle strapped to its trailing side, two dark feet. The motion, kept: Zip (a burst at constant pace that stops dead).
// Every mite is the same size, as the name says. Three are out, as the game's count, on the near flags of the hub, in the
// front sector no rail crosses: clear of the turntable pit, the governor's wire feet, the side rails and each other.
{
const L = 'me-minix-kern', VID = 'me-minix-kern/z6-3t', CAM = [0, 10.5], HUB = [0, 27], DEG = 180 / Math.PI;
const TP = 14, TA = 0.14, V = 3.4;
// one sprite pixel is 0.12 m: body 0.72 wide, 0.6 high, 0.46 deep, feet 0.12, top plate 0.11; 0.83 m over all
const U = 0.125, BW = 6 * U, BH = 5 * U, BD = 3.6 * U, LEG = 1.2 * U;
const C = { ink: '#060100', dark: '#4a1604', grey: '#b04a0a', white: '#ffa83a' }; // the layer's ambers the game's #000, #555, #aaa, #fff land on
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const lerpAng = (a, b, u) => { const d = ((b - a) % 360 + 540) % 360 - 180; return a + d * u; };
const face = (p, d) => {
  const c = [CAM[0] - p[0], CAM[1] - p[1]], cl = Math.hypot(...c);
  return Math.atan2(c[0] / cl + 0.7 * d[0], -(c[1] / cl + 0.7 * d[1])) * DEG;
};
// each mite's run: spots [x, z] on the floor, and how long it stops at each (weights)
const LANES = [
  { spots: [[-9.8, 23.9], [-7.4, 24.2], [-5.4, 23.55]], stay: [1.2, 0.8, 1.6] },
  { spots: [[5.4, 23.55], [7.4, 24.2], [9.8, 23.9], [7.0, 23.45]], stay: [1.5, 0.9, 1.1, 0.7] },
  { spots: [[-2.0, 23.3], [0.3, 23.34], [2.0, 23.3], [-0.2, 23.34]], stay: [1.4, 0.7, 1.3, 0.9] },
];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const SCHED = LANES.map((l, k) => {
  const n = l.spots.length, moves = l.spots.map((p, i) => dist(p, l.spots[(i + 1) % n]) / V + TA);
  const free = TP - moves.reduce((s, x) => s + x, 0), sum = l.stay.reduce((s, x) => s + x, 0);
  if (free < 2) throw new Error(`me-minix-kern critters: mite ${k} has no time to stop`);
  return { ...l, moves, holds: l.stay.map((w) => (free * w) / sum), off: [0, 4.6, 8.3][k] };
});
function state(k, t) {
  const S = SCHED[k]; if (!S) throw new Error(`me-minix-kern critters: no run for mite ${k}`);
  const n = S.spots.length; let u = (((t + S.off) % TP) + TP) % TP, i = 0;
  for (; i < n - 1 && u >= S.holds[i] + S.moves[i]; i++) u -= S.holds[i] + S.moves[i];
  const a = S.spots[i], b = S.spots[(i + 1) % n], prev = S.spots[(i + n - 1) % n];
  const unit = (p, q) => { const l = dist(p, q) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const dirIn = Math.sign(a[0] - prev[0]) || 1, dirOut = Math.sign(b[0] - a[0]) || 1;
  if (u < S.holds[i]) { // stopped: it turns to the eye, then to the way it goes; the pouch swings to the trailing side
    const h = S.holds[i], yIn = face(a, unit(prev, a)), yEye = face(a, [0, 0]), yOut = face(a, unit(a, b));
    const yaw = u < h / 2 ? lerpAng(yIn, yEye, sstep(0, 0.25, u)) : lerpAng(yEye, yOut, sstep(h - 0.25, h, u));
    return { x: a[0], z: a[1], yaw, dir: u < h - 0.2 ? dirIn : dirOut, run: 0 };
  }
  const x = u - S.holds[i], T = S.moves[i], D = dist(a, b), v = D / (T - TA);
  const s = x < TA ? (v * x * x) / (2 * TA) : x > T - TA ? D - (v * (T - x) ** 2) / (2 * TA) : v * (x - TA / 2), f = s / D;
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, yaw: face(a, unit(a, b)), dir: dirOut, run: 1 };
}
function checkRoutes() {
  const R = BW / 2 + 2 * U, RZ = BD / 2 + 0.08; // half-width with the pouch out, half-depth
  for (let i = 0; i < 1400; i++) {
    const t = (i / 1400) * TP, ss = [0, 1, 2].map((k) => state(k, t));
    ss.forEach((s, k) => {
      const bad = (w) => { throw new Error(`me-minix-kern critters: mite ${k} ${w} at t ${t.toFixed(2)} (${s.x.toFixed(2)}, ${s.z.toFixed(2)})`); };
      const dx = s.x - HUB[0], dz = s.z - HUB[1], rh = Math.hypot(dx, dz);
      if (rh + R > 14.4) bad('leaves the floor');
      if (rh - RZ < 3.28) bad('meets the turntable pit');
      // the side rails run at 98 degrees either side; a car is 0.83 wide each side of the rail line
      for (const a of [-98, 98]) { const ax = Math.sin(a / DEG), az = Math.cos(a / DEG), along = dx * ax + dz * az; if (along > 0 && Math.abs(dx * az - dz * ax) < 0.85 + RZ) bad('meets the rails'); }
      for (const a of [-140, 140]) { const fx = HUB[0] + 5.3 * Math.sin(a / DEG), fz = HUB[1] + 5.3 * Math.cos(a / DEG); if (Math.hypot(s.x - fx, s.z - fz) < R + 0.6) bad('meets a wire foot'); }
      if (s.z - RZ < 22.9) bad('drops behind the ledge');
    });
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) if (Math.hypot(ss[a].x - ss[b].x, ss[a].z - ss[b].z) < 2 * R + 0.2) throw new Error(`me-minix-kern critters: mites ${a} and ${b} meet at t ${t.toFixed(2)}`);
  }
}
checkRoutes();
const rbox = (THREE, w, h, d, r) => { // a closed rounded box (BoxGeometry pushed out from its inner box)
  const g = new THREE.BoxGeometry(w, h, d, 6, 6, 6), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z)));
    v.sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); v.multiplyScalar(r).add(c); p.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
P3.def('crit-me-minix-kern', {
  layer: L, name: 'Courier bug on the hub flags', game: 'Fixed-Size Mite', mount: 'roam', count: 3,
  how: 'The mite as a plated little courier: a box body in its own colour (steel, green or rose) under a pale lid plate, two black eyes, a pale message pouch buckled to its back side. It dashes across the near flags and stops dead, always the same size.',
  build({ THREE, M, k }) {
    const lit = (hex, glow) => M('critter', { colour: hex, emissive: '#' + new THREE.Color(hex).multiplyScalar(glow).getHexString(), fill: 0 });
    const of = (band, hex, glow) => M(band, { colour: hex, emissive: '#' + new THREE.Color(hex).multiplyScalar(glow).getHexString(), fill: 0 });
    const grey = of('mite-' + k, ['#9aa0a8', '#3fae9f', '#c4588a'][k], 0.4), white = of('mite-lid', '#ead9ae', 0.6), dark = lit(C.dark, 0.35), ink = lit(C.ink, 0);
    const obj = new THREE.Group(), body = new THREE.Group(); obj.add(body);
    const add = (g, m, x, y, z, to = body) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; };
    const top = LEG + BH;
    add(rbox(THREE, BW, BH, BD, U * 0.7), grey, 0, LEG + BH / 2, 0);
    add(rbox(THREE, 4 * U, 1.1 * U, BD - U * 0.8, U * 0.3), white, 0, top + 0.3 * U, 0); // the top plate, seated on the body
    for (const sx of [-1.55, 1.55]) add(rbox(THREE, 1.1 * U, 1.1 * U, U * 0.5, U * 0.2), ink, sx * U, top - 1.7 * U, BD / 2 - U * 0.1);
    const pouches = [-1, 1].map((s) => { // one pouch each side; only the trailing one shows
      const g = new THREE.Group(); body.add(g);
      add(rbox(THREE, 2.1 * U, 3 * U, 2.6 * U, U * 0.5), white, s * (BW / 2 + 0.8 * U), LEG + 1.7 * U, 0, g);
      add(rbox(THREE, 1.0 * U, 0.9 * U, U * 0.6, U * 0.2), dark, s * (BW / 2 + 0.8 * U), LEG + 2.6 * U, 1.3 * U, g); // its buckle
      add(rbox(THREE, 1.4 * U, 0.55 * U, 2.2 * U, U * 0.2), dark, s * (BW / 2 + 0.1 * U), LEG + 3.35 * U, 0, g);   // the strap onto the body
      return { g, s };
    });
    const legs = [-1, 1].map((s) => {
      const g = new THREE.Group(); obj.add(g);
      add(rbox(THREE, 1.15 * U, LEG + U, 1.6 * U, U * 0.3), dark, 0, (LEG + U) / 2, 0, g);
      return { g, s };
    });
    const tick = (t) => {
      const s = state(k, t), step = s.run ? Math.floor(t * 8 + k * 1.7) % 2 : -1;
      for (const p of pouches) p.g.visible = p.s === -s.dir;
      legs.forEach(({ g, s: side }, i) => { const up = step === i; g.position.set(side * (1.7 - (up ? 1 : 0)) * U, up ? 0.45 * U : 0, 0); }); // inside the rounded corners, which start at 2.3 U
    };
    tick(0);
    return { obj, tick };
  },
});
const LABELS = ['dashes over the flags left of the turntable', 'dashes over the flags right of the turntable', 'dashes along the near lip of the turntable pit'];
P3.seat(VID, LABELS.map((label, k) => ({ id: 'mite-' + k, mount: 'roam', label, only: ['crit-me-minix-kern'], path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}
