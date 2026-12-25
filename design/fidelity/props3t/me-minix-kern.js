// MINIX kernel's props as three.js objects in the round hall (me-minix-kern/z6-3t). The game's own prop types (src/layers/me-minix-kern.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large as the
// railway's own machines: they stand on the hall's flags between the rails, where a van is 1.9 m high (owner: "when too small, just make the model itself logically larger"). A prop stays in its place and has no face.
// Everything is amber: a prop is told by its outline and by pale brass against dark iron, with one lit part. The eye is 12.5 m up and looks down on the floor at 35 to 45 degrees, so tops show as much as fronts.
// The shot: screen x = 150 + 156 x / (z - 10.5), y = -6 + 156 (12.5 - y) / (z - 10.5). Rails run out from the hub (0, 27) at 0, 49 and 98 degrees; the cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'me-minix-kern/z6-3t';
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
const pal = (M) => ({ hi: M('brass', { colour: '#f0c078', fill: 0.16 }), brass: M('brass', { colour: '#ac6824', fill: 0.18 }), wood: M('wood', { colour: '#8a4414', fill: 0.18 }), iron: M('iron', { colour: '#54290c', fill: 0.16 }), ink: M('void', { colour: '#0a0300', fill: 0 }), lit: M('lamp', { colour: '#ffc060', emissive: '#e08a28' }) }); // three steps apart, or the bloom makes one light patch of a prop
const def = (id, name, game, how, build) => P3.def(id, { layer: 'me-minix-kern', name, game, mount: 'floor', how, build });

// Synchronous messages: the 2D drawing's tube terminal with its two windowed pipes. The capsule climbs one pipe, goes over the bend and comes down the other.
def('mk-pneumatic', 'Tube-post arch', 'Pneumatic Tube', 'A tube-post terminal: a message goes up one pipe and comes down the other. The kernel does little else than this, handing short messages from one program to the next, and the sender waits until its message has arrived.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.22, -0.45, 0.45, c.iron), box(-0.82, 0.82, 0.22, 0.34, -0.36, 0.36, c.brass)], H = 1.55, R = 0.52;
  for (const s of [-1, 1]) { P.push(at(cylY(0.25, H - 0.3, c.brass, 18), s * R, 0.34 + (H - 0.3) / 2, 0), box(s * R - 0.1, s * R + 0.1, 0.62, 1.42, -0.265, -0.2, c.ink)); for (const y of [0.42, 1.52]) P.push(at(cylY(0.31, 0.12, c.hi, 18), s * R, y, 0)); }
  P.push(at(ring(R, 0.25, c.brass, PI), 0, H, 0)); const cr = at(ring(R, 0.29, c.hi, 0.18), 0, H, 0); cr.rotation.z = PI / 2 - 0.09; P.push(cr, box(-0.24, 0.24, 0.5, 0.92, -0.1, 0.2, c.iron), box(-0.16, 0.16, 0.6, 0.82, -0.13, -0.1, c.hi));
  const cap = group(at(cylY(0.085, 0.3, c.lit, 12), 0, 0, 0)); P.push(cap);
  return { obj: group(P), tick: (t) => { const u = mod(t, 4.4), y = u < 1.6 ? 0.78 + 0.6 * smooth(0, 1.6, u) : 1.38 - 0.6 * smooth(2.2, 3.8, u); cap.visible = u < 1.6 || (u > 2.2); at(cap, u < 1.9 ? -R : R, Math.max(0.78, y), -0.25); } };
});

// The reincarnation server: the 2D drawing's domed bell on a clockwork pedestal, with a wind-up key at its side and a hammer.
def('mk-watchdog', 'Wind-up bell', 'Reincarnation Bell', 'A great bell on a clockwork, with a key to wind it at its side. A server that still lives winds it in time; when nobody does, the bell strikes, and the dead server is started again.', ({ M }) => {
  const c = pal(M), P = [box(-0.72, 0.72, 0, 0.2, -0.52, 0.52, c.iron), box(-0.58, 0.58, 0.2, 0.9, -0.42, 0.42, c.wood), box(-0.66, 0.66, 0.88, 1.0, -0.48, 0.48, c.brass), box(-0.42, 0.42, 0.3, 0.8, -0.45, -0.41, c.ink)];
  const G = [[0, 0.55, 0.22, 1]].map(([x, y, r, w]) => { const g = at(group(ring(r, 0.045, c.hi), box(-r, r, -0.03, 0.03, -0.02, 0.02, c.brass), box(-0.03, 0.03, -r, r, -0.02, 0.02, c.brass)), x, y, -0.47); g.userData.w = w; P.push(g); return g; });
  P.push(at(cylY(0.09, 0.2, c.iron, 10), 0, 1.08, 0), at(lathe([[0.66, 0], [0.68, 0.06], [0.6, 0.16], [0.56, 0.36], [0.44, 0.6], [0.24, 0.74], [0, 0.78]], c.brass, 28), 0, 1.14, 0), at(ring(0.66, 0.05, c.hi), 0, 1.18, 0), at(ball(0.1, c.hi), 0, 1.96, 0)); P.at(-2).rotation.x = PI / 2;
  const key = at(group(cylX(0.06, 0.36, c.iron, 8), at(ring(0.17, 0.05, c.hi), 0.32, 0.2, 0), at(ring(0.17, 0.05, c.hi), 0.32, -0.2, 0)), 0.74, 0.55, 0); for (const k of [1, 2]) key.children[k].rotation.y = PI / 2; P.push(key);
  const ham = at(group(rod([0, 0, 0], [0, 0.62, 0], 0.045, c.hi, 8), at(cylX(0.11, 0.3, c.iron, 12), 0.04, 0.64, 0)), -0.98, 0.9, 0); P.push(ham, box(-1.06, -0.62, 0.78, 0.9, -0.08, 0.08, c.iron));
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), hit = [4.6, 5.0, 5.4].reduce((k, a) => Math.max(k, smooth(a - 0.12, a, u) * (1 - smooth(a, a + 0.2, u))), 0); ham.rotation.z = 0.16 - 0.3 * hit; key.rotation.x = -PI * 2 * smooth(0.5, 3.2, u); G.forEach((g) => { g.rotation.z = -t * 0.8 * g.userData.w; }); } };
});

// Notifications: the 2D drawing's box with a flag that drops. A bell board as in a big house: the row of flags says who has called.
def('mk-annunciator', 'Drop-flag board', 'Drop Annunciator', 'A board of little flags, as servants once had it to see which room had rung. When one drops, a light shows behind it. The kernel tells a program that something has happened in the same way, and does not wait for an answer.', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0.72, 2.0, -0.12, 0.16, c.wood), box(-1.13, 1.13, 1.98, 2.12, -0.2, 0.22, c.brass), box(-1.1, 1.1, 0.64, 0.74, -0.18, 0.2, c.brass)], F = [];
  for (const x of [-0.86, 0.86]) P.push(box(x - 0.08, x + 0.08, 0, 0.66, -0.06, 0.1, c.iron), box(x - 0.13, x + 0.13, 0, 0.1, -0.42, 0.42, c.iron));
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = -0.75 + k * 0.5, y = 0.84 + r * 0.56; P.push(box(x - 0.2, x + 0.2, y, y + 0.44, -0.15, -0.11, c.ink)); const lit = box(x - 0.16, x + 0.16, y + 0.05, y + 0.39, -0.17, -0.14, c.lit), flag = at(group(box(-0.2, 0.2, 0, 0.42, -0.03, 0.03, c.hi), box(-0.05, 0.05, 0.12, 0.3, -0.045, -0.02, c.iron)), x, y + 0.01, -0.2); P.push(lit, flag); F.push([flag, lit]); }
  return { obj: group(P), tick: (t) => F.forEach(([f, l], i) => { const u = mod(t + [0, 3.1, 7.4, 5, 9.2, 1.2, 6, 4][i], 12), d = smooth(0, 0.25, u) * (1 - smooth(4.6, 5.1, u)); f.rotation.x = 1.75 * d; l.visible = d > 0.05; }) };
});

// A memory grant: the 2D drawing's six-sided token with a keyhole, upright in a slotted block. Built as the key it stands for.
def('mk-grantkey', 'Key in its block', 'Grant Token', 'A key that stands in its block, ready to be given to somebody. Programs here cannot read each other\'s memory; one of them has to hand over a key like this first, and the key opens that one piece and no more.', ({ M }) => {
  const c = pal(M), P = [box(-0.8, 0.8, 0, 0.2, -0.48, 0.48, c.iron), box(-0.62, 0.62, 0.2, 0.66, -0.38, 0.38, c.wood), box(-0.66, 0.66, 0.62, 0.72, -0.42, 0.42, c.brass), box(-0.36, 0.36, 0.71, 0.735, -0.12, 0.12, c.ink)], K6 = [];
  for (let k = 0; k < 6; k++) { const a = PI / 6 + k * PI / 3; K6.push([0.62 * Math.cos(a), 0.62 * Math.sin(a)]); }
  const s = new THREE.Shape(); K6.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const o = new THREE.Path(); K6.forEach(([x, y], i) => (i ? o.lineTo(x * 0.55, y * 0.55) : o.moveTo(x * 0.55, y * 0.55))); s.holes.push(o);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false }); g.translate(0, 0, -0.11); const bow = new THREE.Mesh(g, c.hi);
  const key = group(at(bow, 0, 1.66, 0), box(-0.11, 0.11, 0.3, 1.16, -0.11, 0.11, c.hi), box(-0.2, 0.2, 1.04, 1.16, -0.15, 0.15, c.brass), box(0.1, 0.34, 0.34, 0.5, -0.06, 0.06, c.hi), box(0.1, 0.28, 0.56, 0.64, -0.06, 0.06, c.hi)); P.push(key);
  const lamps = [-1, 1].map((q) => { const l = box(q * 0.5 - 0.06, q * 0.5 + 0.06, 0.34, 0.5, -0.41, -0.37, c.lit); P.push(l); return l; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), up = smooth(3, 3.8, u) * (1 - smooth(6.6, 7.2, u)); key.position.y = 0.42 * up; key.rotation.y = 0.5 * PI * 0 + 0.5 * Math.sin(PI * 2 * smooth(3.9, 6.5, u)); lamps.forEach((l) => { l.visible = up < 0.1; }); } };
});

// A driver kept apart: the 2D drawing's bell jar on a bolted plate with a small gear train running in it.
def('mk-sandbox', 'Gears under a bell jar', 'Driver Bell', 'A small gear train that runs under a bell jar bolted to its plate. A driver works shut away like this: if it flies to pieces, the pieces stay under the glass, and the system goes on.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.95, 0.2, c.iron, 28), 0, 0.1, 0), at(cylY(0.8, 0.14, c.brass, 28), 0, 0.27, 0)];
  for (let k = 0; k < 8; k++) { const a = (k + 0.5) * PI / 4; P.push(at(cylY(0.07, 0.1, c.hi, 6), 0.87 * Math.cos(a), 0.24, 0.87 * Math.sin(a))); }
  const prof = [[0.72, 0.34], [0.72, 1.3], [0.66, 1.62], [0.48, 1.88], [0.24, 2.0], [0, 2.02]]; P.push(at(ball(0.11, c.hi), 0, 2.1, 0)); for (const y of [0.4, 1.3]) { const r = at(ring(0.72, 0.035, c.hi), 0, y, 0); r.rotation.x = PI / 2; P.push(r); }
  for (let k = 0; k < 6; k++) { const a = k * PI / 3 + 0.26, q = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(prof.map(([r, y]) => new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)))), 16, 0.028, 5), c.hi); P.push(q); }
  P.push(box(-0.5, 0.5, 0.34, 0.46, -0.16, 0.16, c.wood)); for (const x of [-0.24, 0.22]) P.push(box(x - 0.04, x + 0.04, 0.4, x < 0 ? 0.86 : 1.22, 0.02, 0.1, c.iron));
  const gear = (r, n, m) => { const g = group(cylZ(r, 0.1, m, 24), cylZ(r * 0.28, 0.16, c.iron, 10)); for (let k = 0; k < n; k++) { const q = group(box(-0.05, 0.05, r - 0.02, r + 0.09, -0.05, 0.05, m)); q.rotation.z = k * 2 * PI / n; g.add(q); } g.add(box(-r * 0.8, -r * 0.45, -0.05, 0.05, -0.07, -0.04, c.ink)); return g; };
  const A = at(gear(0.3, 12, c.lit), -0.24, 0.86, -0.06), B = at(gear(0.2, 8, c.hi), 0.22, 1.24, -0.06); P.push(A, B);
  return { obj: group(P), tick: (t) => { A.rotation.z = t * 1.1; B.rotation.z = -t * 1.65 + 0.2; } };
});

// The queue between kernel and programs: the 2D drawing's turning tray with its slots. Six cards stand round the rim; the one at the front is lit.
def('mk-ringbuffer', 'Card carousel', 'Ring Carousel', 'A turning tray with six places for cards. One side puts messages on it, the other takes them off as they come round, and neither has to wait for the other as long as the tray is not full.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.62, 0.18, c.iron, 24), 0, 0.09, 0), at(cylY(0.16, 0.8, c.brass, 14), 0, 0.5, 0)], T = group(at(cylY(1.12, 0.14, c.wood, 32), 0, 0, 0), at(ring(1.12, 0.07, c.hi), 0, 0.03, 0), at(cylY(0.3, 0.3, c.brass, 18), 0, 0.2, 0), at(ball(0.16, c.hi), 0, 0.44, 0)); T.children[1].rotation.x = PI / 2; at(T, 0, 0.92, 0); P.push(T);
  const S = [0, 1, 2, 3, 4, 5].map((k) => { const lit = k !== 2 && k !== 5, card = lit ? group(box(-0.27, 0.27, 0.06, 0.66, -0.05, 0.05, k % 2 ? c.hi : c.lit), box(-0.18, 0.18, 0.4, 0.46, -0.07, -0.04, c.ink), box(-0.18, 0.06, 0.26, 0.32, -0.07, -0.04, c.ink)) : group(); const g = group(at(card, 0, 0.08, 0), box(-0.32, 0.32, 0.04, 0.2, -0.12, -0.05, c.brass), box(-0.32, 0.32, 0.04, 0.2, 0.05, 0.12, c.brass)); T.add(g); return g; });
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 1.8), a = (n + smooth(0, 0.8, t - n * 1.8)) * PI / 3; S.forEach((g, k) => { const b = a + k * PI / 3; g.position.set(0.8 * Math.sin(b), 0, 0.8 * Math.cos(b)); }); } }; // the cards keep facing the front, as in a rack
});

// An endpoint, the address messages go to: the 2D drawing's jack block with a cord plugged in. A switchboard with two rows of jacks and one long cord.
def('mk-endpoint', 'Switchboard', 'Endpoint Jack', 'A switchboard of sockets, with one cord plugged in. Every program has its own number here, and a message goes to a number: the kernel plugs the two together.', ({ M }) => {
  const c = pal(M), P = [box(-0.98, 0.98, 0, 1.0, -0.2, 0.4, c.wood), box(-0.86, 0.86, 1.0, 2.0, 0.1, 0.4, c.iron), box(-0.95, 0.95, 1.98, 2.1, 0.02, 0.46, c.brass), box(-1.05, 1.05, 0.96, 1.08, -0.56, 0.42, c.brass), box(-0.84, 0.84, 0.12, 0.84, -0.23, -0.19, c.iron)], X = (k) => -0.66 + k * 0.33, L = [];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { P.push(at(cylZ(0.105, 0.06, c.hi, 14), X(k), 1.34 + r * 0.36, 0.08), at(cylZ(0.055, 0.08, c.ink, 10), X(k), 1.34 + r * 0.36, 0.06)); } for (let k = 0; k < 5; k++) { const l = box(X(k) - 0.05, X(k) + 0.05, 1.85, 1.93, 0.06, 0.1, c.lit); P.push(l); L.push(l); }
  for (const x of [-0.6, -0.2, 0.2, 0.6]) P.push(at(cylY(0.07, 0.22, c.hi, 10), x, 1.17, -0.38)); // four plugs at rest on the desk
  P.push(at(cylZ(0.08, 0.3, c.lit, 12), X(1), 1.7, -0.08), at(cylZ(0.08, 0.3, c.lit, 12), X(4), 1.34, -0.08), tube([[X(1), 1.7, -0.22], [X(1) + 0.02, 1.4, -0.42], [-0.05, 1.2, -0.5], [0.4, 1.12, -0.5], [X(4) - 0.03, 1.18, -0.38], [X(4), 1.34, -0.22]], 0.05, c.lit));
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 1.4); L.forEach((l, k) => { l.visible = k === 1 || k === 4 || k === mod(n * 2, 5); }); } };
});

// The scheduler: the 2D drawing's toothed wheel on an A-frame, a pawl on its top tooth.
def('mk-schedwheel', 'Ratchet wheel', 'Priority Ratchet', 'A toothed wheel that a catch lets go on by one tooth at a time. Each tooth is a program\'s turn: when it is over, the wheel moves on, and it can never go back.', ({ M }) => {
  const c = pal(M), Y = 1.12, P = [box(-0.9, 0.9, 0, 0.16, -0.42, 0.42, c.iron)]; for (const z of [-0.3, 0.3]) for (const s of [-1, 1]) P.push(rod([s * 0.68, 0.1, z], [0, Y, z], 0.075, c.brass, 8));
  P.push(at(cylZ(0.13, 0.84, c.hi, 16), 0, Y, 0)); const W = group(cylZ(0.62, 0.2, c.wood, 32), at(ring(0.6, 0.07, c.hi), 0, 0, -0.08), cylZ(0.24, 0.26, c.brass, 20)); for (let k = 0; k < 12; k++) { const a = k * PI / 6, q = group(flat([[-0.17, 0.58], [0.15, 0.58], [0.15, 0.84]], -0.1, 0.1, k ? c.hi : c.lit)); q.rotation.z = a; W.add(q); } for (let k = 0; k < 4; k++) { const q = group(box(-0.05, 0.05, 0.22, 0.56, -0.13, -0.08, c.brass)); q.rotation.z = k * PI / 2; W.add(q); } at(W, 0, Y, 0); P.push(W);
  const pawl = at(group(box(-0.72, 0.02, -0.06, 0.06, -0.09, 0.09, c.lit), box(-0.76, -0.62, -0.2, 0.06, -0.09, 0.09, c.lit)), 0.92, 1.98, 0); P.push(box(0.84, 1.0, 0.1, 2.02, -0.08, 0.08, c.iron), at(cylZ(0.1, 0.24, c.hi, 12), 0.92, 1.98, 0), pawl);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 1.6), u = t / 1.6 - n; W.rotation.z = (n + smooth(0, 0.2, u)) * PI / 6; pawl.rotation.z = -0.16 * smooth(0, 0.1, u) * (1 - smooth(0.17, 0.22, u)); } };
});

// The whole kernel: the 2D drawing's round house with its dome, and four huts joined to it by pipes.
def('mk-microkern', 'Round house and four huts', 'Tanenbaum Switch', 'A model of the whole system: a small round house in the middle and four huts, each joined to it by a pipe and to nothing else. The house is the kernel, kept as small as it can be; everything that may go wrong lives in a hut.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.16, -0.74, 0.74, c.iron), box(-1.42, 1.42, 0.16, 0.22, -0.66, 0.66, c.wood), at(cylY(0.46, 0.8, c.brass, 24), 0, 0.6, 0.05), at(ring(0.48, 0.05, c.hi), 0, 1.0, 0.05), at(lathe([[0.5, 0], [0.46, 0.18], [0.32, 0.36], [0.12, 0.46], [0, 0.47]], c.hi, 24), 0, 1.0, 0.05), at(cylY(0.05, 0.22, c.brass, 8), 0, 1.55, 0.05), box(-0.13, 0.13, 0.22, 0.66, -0.44, -0.38, c.lit)], W = [];
  P[3].rotation.x = PI / 2; for (const [x, z] of [[-1.1, -0.36], [1.1, -0.36], [-1.1, 0.4], [1.1, 0.4]]) { P.push(box(x - 0.24, x + 0.24, 0.22, 0.66, z - 0.2, z + 0.2, c.wood), box(x - 0.3, x + 0.3, 0.64, 0.74, z - 0.26, z + 0.26, c.brass), rod([x * 0.8, 0.44, z], [x * 0.3, 0.44, z * 0.4 + 0.03], 0.06, c.hi, 8)); const l = box(x - 0.09, x + 0.09, 0.32, 0.56, z - 0.225, z - 0.19, c.lit); P.push(l); W.push([l, x, z]); }
  const m = ball(0.11, c.lit); P.push(m);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 2), u = t / 2 - n, [, x, z] = W[mod(n, 4) ^ 1], k = Math.abs(2 * smooth(0.1, 0.9, u) - 1); at(m, x * (0.42 + 0.3 * (1 - k)), 0.44 + 0.02, z * (0.5 + 0.4 * (1 - k))); W.forEach(([l], i) => { l.visible = i === (mod(n, 4) ^ 1) || mod(n + i, 3) > 0; }); } };
});

const LOW = ['mk-microkern', 'mk-ringbuffer', 'mk-schedwheel', 'mk-watchdog'], TALL = ['mk-pneumatic', 'mk-annunciator', 'mk-grantkey', 'mk-sandbox', 'mk-endpoint'];
const seat = (id, x, z, yaw, scale, label, only) => ({ id, mount: 'floor', at: [x, 0, z], yaw, scale, label, only });
(P3.PROP_SEATS ??= {})[VID] = [
  seat('far-left', -8.6, 28.9, 14, 1.16, 'on the flags behind the left rails', ['mk-pneumatic', 'mk-endpoint', 'mk-microkern', 'mk-schedwheel', 'mk-sandbox']),
  seat('far-right', 8.6, 28.9, -14, 1.16, 'on the flags behind the right rails', ['mk-annunciator', 'mk-grantkey', 'mk-watchdog', 'mk-ringbuffer', 'mk-pneumatic']),
  seat('near-left', -10.9, 24.3, 16, 1, 'on the near flags, far left', ['mk-annunciator', 'mk-watchdog', 'mk-ringbuffer', 'mk-grantkey']),
  seat('near-right', 10.7, 24.2, -16, 1, 'on the near flags, far right', ['mk-sandbox', 'mk-schedwheel', 'mk-endpoint', 'mk-microkern']),
  { id: 'near', mount: 'floor', at: [5.6, 0, 23.9], yaw: -10, label: 'on the near flags', mix: false, prefer: [...LOW, ...TALL] }, // seen alone only
];
}
