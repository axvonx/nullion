// MINIX userspace's critters in 3D (me-minix-user/z5-3t): the game's Ring-Three Daemons (src/layers/me-minix-user.ts
// critters; Field Manual crit-me-minix-user: "a tiny grey monitor-headed automaton ... walking on stubby dark-grey
// legs"). The sprite, kept: a 6 x 5 grey box head, two ink eyes, a white stub standing on each top corner, two dark feet
// that step inward in turn. The motions, kept: Patrol (a brisk walk along a lane) and Perch (a longer stop, turning to
// you). Four are out, as the game's count, on the town table: two on the clear strip along its front edge, two in the open
// middle of the board inside the railway loop. Clear of the bell jar, the houses, the hill, the rails, the message tokens' lanes and each other.
{
const L = 'me-minix-user', VID = 'me-minix-user/z5-3t', CAM = [0, -0.8], TY = 0.98; // the accepted shot's eye; the board top
const DEG = 180 / Math.PI, TP = 16, TA = 0.18, V = 0.7;
// one sprite pixel is 0.062 m: a head 0.37 wide, 0.3 high and 0.19 deep, feet 0.08, stubs 0.08; 0.45 m over all
const U = 0.062, HW = 6 * U, HH = 5 * U, HD = 3 * U, LEG = 1.3 * U, R = HW / 2 + 0.02, RZ = HD / 2 + 0.03;
const C = { ink: '#0a0500', dark: '#582c04', grey: '#c47210', white: '#ffd060' }; // the amber steps the game's #000, #555, #aaa, #fff land on
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const lerpAng = (a, b, u) => { const d = ((b - a) % 360 + 540) % 360 - 180; return a + d * u; };
const face = (p, d) => { // face the eye, leaning the way it goes
  const c = [CAM[0] - p[0], CAM[1] - p[1]], cl = Math.hypot(...c);
  return Math.atan2(c[0] / cl + 0.7 * d[0], -(c[1] / cl + 0.7 * d[1])) * DEG;
};
// each daemon's lane: spots [x, z] on the board and how long it stays at each (weights; the big one is its perch)
const LANES = [
  { spots: [[0.15, 3.82], [1.0, 3.8], [2.02, 3.84], [1.0, 3.8]], stay: [2.6, 0.4, 1.2, 0.3] },
  { spots: [[4.15, 3.82], [3.55, 3.8]], stay: [1, 2.4] },
  { spots: [[-0.15, 4.95], [0.65, 4.9], [1.45, 4.95], [0.65, 4.9]], stay: [0.6, 0.3, 2.2, 0.4] },
  { spots: [[1.45, 6.15], [0.6, 6.2], [-0.15, 6.15]], stay: [2.0, 0.4, 0.8] },
];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const SCHED = LANES.map((l, k) => {
  const n = l.spots.length, moves = l.spots.map((p, i) => dist(p, l.spots[(i + 1) % n]) / V + TA);
  const free = TP - moves.reduce((s, x) => s + x, 0), sum = l.stay.reduce((s, x) => s + x, 0);
  if (free < 1) throw new Error(`me-minix-user critters: daemon ${k} has no time to stop (${free.toFixed(2)} s)`);
  return { ...l, moves, holds: l.stay.map((w) => (free * w) / sum), off: [0, 5.2, 2.7, 9.1][k] };
});
function state(k, t) {
  const S = SCHED[k]; if (!S) throw new Error(`me-minix-user critters: no lane for daemon ${k}`);
  const n = S.spots.length; let u = (((t + S.off) % TP) + TP) % TP, i = 0;
  for (; i < n - 1 && u >= S.holds[i] + S.moves[i]; i++) u -= S.holds[i] + S.moves[i];
  const a = S.spots[i], b = S.spots[(i + 1) % n], prev = S.spots[(i + n - 1) % n];
  const unit = (p, q) => { const l = dist(p, q) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  if (u < S.holds[i]) { // perched: it turns to the eye, looks a moment, then turns to where it goes next
    const h = S.holds[i], yIn = face(a, unit(prev, a)), yEye = face(a, [0, 0]), yOut = face(a, unit(a, b));
    const yaw = u < h / 2 ? lerpAng(yIn, yEye, sstep(0, 0.35, u)) : lerpAng(yEye, yOut, sstep(h - 0.35, h, u));
    const look = h > 2 ? 16 * Math.sin(((u - 0.35) / (h - 0.7)) * Math.PI * 2) * sstep(0.35, 0.6, u) * (1 - sstep(h - 0.6, h - 0.35, u)) : 0;
    return { x: a[0], z: a[1], yaw: yaw + look, walk: 0 };
  }
  const x = u - S.holds[i], T = S.moves[i], D = dist(a, b), v = D / (T - TA);
  const s = x < TA ? (v * x * x) / (2 * TA) : x > T - TA ? D - (v * (T - x) ** 2) / (2 * TA) : v * (x - TA / 2), f = s / D;
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, yaw: face(a, unit(a, b)), walk: 1 };
}
function checkRoutes() {
  for (let i = 0; i < 1600; i++) {
    const t = (i / 1600) * TP, ss = [0, 1, 2, 3].map((k) => state(k, t));
    ss.forEach((s, k) => {
      const bad = (w) => { throw new Error(`me-minix-user critters: daemon ${k} ${w} at t ${t.toFixed(2)} (${s.x.toFixed(2)}, ${s.z.toFixed(2)})`); };
      if (Math.abs(s.x) + R > 4.66 || s.z - RZ < 3.62 || s.z + RZ > 8.58) bad('leaves the board');
      if (((s.x + 2.81) / (2.34 + R)) ** 2 + ((s.z - 5.4) / (2.0 + R)) ** 2 < 1) bad('meets the bell jar');
      if (s.z < 4.4) { // the front strip: before the houses (z 4.1), and off the tokens' lanes at x 2.34 and 3.28
        if (s.z + RZ > 4.05) bad('meets the houses');
        for (const x of [2.34, 3.28]) if (Math.abs(s.x - x) < R + 0.06) bad('crosses a token lane');
      } else { // the middle of the board, inside the railway: between the bell jar and the right district, before the hill
        if (s.z - RZ < 4.53 || s.z + RZ > 6.6) bad('meets the rails or the hill');
        if (s.x + R > 1.72) bad('meets the right district');
      }
    });
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) if (Math.hypot(ss[a].x - ss[b].x, ss[a].z - ss[b].z) < 2 * R + 0.15) throw new Error(`me-minix-user critters: daemons ${a} and ${b} meet at t ${t.toFixed(2)}`);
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
P3.def('crit-me-minix-user', {
  layer: L, name: 'Monitor-headed daemon on the town table', game: 'Ring-Three Daemon', mount: 'roam', count: 4,
  how: 'The daemon as a tiny amber monitor on two stubby legs: two black eyes on its face, a pale stub standing on each top corner. It walks its lane in little steps, then stops to look at you.',
  build({ THREE, M, k }) {
    const lit = (hex, glow) => M('critter', { colour: hex, emissive: '#' + new THREE.Color(hex).multiplyScalar(glow).getHexString(), fill: 0 });
    const grey = lit(C.grey, 0.45), white = lit(C.white, 0.75), dark = lit(C.dark, 0.3), ink = lit(C.ink, 0);
    const obj = new THREE.Group(), body = new THREE.Group(); obj.add(body);
    const add = (g, m, x, y, z, to = body) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o; };
    add(rbox(THREE, HW, HH, HD, U * 0.7), grey, 0, LEG + HH / 2, 0);
    // the face: two 1 x 1 ink eyes on the sprite's third row, set into the front; the monitor's back has its vent slot
    for (const sx of [-1.5, 1.5]) add(rbox(THREE, 1.15 * U, 1.15 * U, U * 0.5, U * 0.2), ink, sx * U, LEG + HH - 2.3 * U, HD / 2 - U * 0.1);
    add(rbox(THREE, 3 * U, 0.6 * U, U * 0.4, U * 0.15), dark, 0, LEG + HH / 2, -(HD / 2 - U * 0.08));
    // the two stubs, standing on the top corners, their feet inside the head
    for (const sx of [-2.4, 2.4]) add(rbox(THREE, 0.75 * U, 2.3 * U, 0.75 * U, U * 0.3), white, sx * U, LEG + HH + 0.75 * U, 0);
    const legs = [-1, 1].map((s) => {
      const g = new THREE.Group(); g.position.set(s * 1.7 * U, 0, 0); obj.add(g);
      add(rbox(THREE, 1.3 * U, LEG + U * 0.9, 1.9 * U, U * 0.3), dark, 0, (LEG + U * 0.9) / 2, U * 0.2, g);
      return { g, s };
    });
    const tick = (t) => {
      const s = state(k, t), step = s.walk ? Math.floor(t * 8 + k * 1.7) % 2 : -1;
      legs.forEach(({ g, s: side }, i) => { // one foot lifts and swings in, as the sprite's feet do
        const up = step === i; g.position.set(side * (1.7 - (up ? 0.6 : 0)) * U, up ? 0.45 * U : 0, 0);
      });
      body.position.y = s.walk ? (step === 0 ? 0.15 * U : 0) : 0;
    };
    tick(0);
    return { obj, tick };
  },
});
const LABELS = ['patrols the front edge of the town table', 'paces the right end of the front edge', 'patrols the open middle of the board, beside the bell jar', 'patrols the far middle of the board, before the hill'];
P3.seat(VID, LABELS.map((label, k) => ({ id: 'daemon-' + k, mount: 'roam', label, only: ['crit-me-minix-user'], path: (t) => { const s = state(k, t); return { at: [s.x, TY, s.z], yaw: s.yaw }; } })));
}
