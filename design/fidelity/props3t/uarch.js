// Microarchitecture's props as three.js objects on the quay of the cave harbour (uarch/z6-3t). The game's own prop types (src/layers/uarch.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large as the gear of
// a harbour office: 1.5 m and more, beside bollards of 0.7 m (owner: "when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// All is blueprint blue: a prop is told by its outline, pale plate against dark iron, and by one lit part; the quay is a middle blue, so bodies are darker or paler than it.
// The scene's group is moved 4 m before a camera that stays at the origin; places here are the group's. The shot: screen x = 150 + 205 x / (z - 4), y = 19 + 205 (8 - y) / (z - 4). The quay's top is at 0.8, the basin is 17 round (0, 33): only
// a strip 2 m deep lies before it in the middle, more at the sides. Bollards stand at x 3.2 and 9 either side; the cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'uarch/z6-3t', F = 0.8;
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
const pal = (M) => ({ hi: M('metal', { colour: '#b4ecee', fill: 0.17 }), mid: M('metal', { colour: '#2c8094', fill: 0.12 }), wood: M('wood', { colour: '#1c6a80', fill: 0.14 }), iron: M('metal', { colour: '#0c4050', fill: 0.12 }), ink: M('metal', { colour: '#03161a', fill: 0 }), lit: M('lamp', { colour: '#eafffc', emissive: '#7ae4e8' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'uarch', name, game, mount: 'floor', how, build: (k) => { const o = build(k); o.tick(0); return o; } }); // posed once at once, so that it is measured as it stands

// The reorder buffer: the 2D drawing's rail with hanging tickets on a weighted stand. Tickets light up in any order, but leave only from the front.
def('ua-rob', 'Ticket rail', 'In-Order Ticket Rail', 'A rail of tickets as in a kitchen. The jobs get done in any order, and a ticket lights up when its job is done; but it is taken off only when all the tickets before it are gone, so nobody outside ever sees the muddle.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.16, -0.32, 0.32, c.iron), box(-0.84, 0.84, 0.16, 0.24, -0.2, 0.2, c.mid), at(cylX(0.055, 1.9, c.hi, 12), 0, 1.44, 0)], S = [];
  for (const s of [-1, 1]) P.push(box(s * 0.84 - 0.05, s * 0.84 + 0.05, 0.2, 1.46, -0.05, 0.05, c.mid), at(ball(0.1, c.hi), s * 0.95, 1.44, 0));
  for (let k = 0; k < 4; k++) { const dark = group(box(-0.16, 0.16, -0.86, -0.12, -0.03, 0.03, c.mid)), lit = group(box(-0.16, 0.16, -0.86, -0.12, -0.03, 0.03, c.lit)); for (const g of [dark, lit]) for (let q = 0; q <= k; q++) g.add(box(-0.1 + (q % 2) * 0.12, -0.02 + (q % 2) * 0.12, -0.38 - (q >> 1) * 0.2, -0.26 - (q >> 1) * 0.2, -0.045, -0.02, c.ink)); const g = at(group(box(-0.07, 0.07, -0.16, 0.08, -0.07, 0.07, c.hi), dark, lit), 0, 1.44, 0); P.push(g); S.push([g, dark, lit]); }
  const done = [3.4, 1.0, 5.2, 2.2], gone = [3.9, 4.4, 5.7, 6.2]; // when each is done; the first in the row holds up those behind it
  return { obj: group(P), tick: (t) => { const u = mod(t, 9); S.forEach(([g, d, l], k) => { const on = u > done[k], out = smooth(gone[k], gone[k] + 0.35, u), back = smooth(7.4 + k * 0.2, 7.8 + k * 0.2, u); d.visible = !(on && back < 0.01); l.visible = !d.visible; g.visible = out < 0.99 || back > 0.01; g.position.set(-0.57 + k * 0.38 - 0.2 * out * (back ? 0 : 1), 1.44 + (back ? 0.25 * (1 - back) : 0.2 * out), 0); g.scale.setScalar(Math.max(0.01, back ? back : 1 - out)); g.rotation.z = 0.05 * Math.sin(t * 2 + k); }); } };
});

// The branch predictor: the 2D drawing's switch stand, a lever and a two-armed paddle. Two rails part before it.
def('ua-bpred', 'Railway switch', 'Switchman\'s Lever', 'A lever that sets the points of a railway. The chip comes to a fork before it knows which way it will have to go, so it guesses from what happened last time and drives on; if the guess was wrong, it must come all the way back.', ({ M }) => {
  const c = pal(M), P = [box(-0.5, 0.5, 0, 0.18, -0.3, 0.42, c.iron), box(-0.24, 0.24, 0.18, 0.5, -0.12, 0.24, c.mid), at(cylY(0.06, 1.5, c.hi, 10), 0, 1.05, 0.08)];
  for (const s of [-1, 1]) for (const q of [-0.1, 0.1]) P.push(rod([q, 0.05, -0.78], [q + s * 0.62, 0.05, -0.2], 0.035, c.hi, 6)); for (let k = 0; k < 3; k++) P.push(box(-0.2 - k * 0.17, 0.2 + k * 0.17, 0, 0.04, -0.74 + k * 0.17, -0.67 + k * 0.17, c.wood)); // the fork in the track
  const arm = at(group(box(-0.62, 0.62, -0.1, 0.1, -0.04, 0.04, c.hi), box(-0.62, -0.42, -0.12, 0.12, -0.055, 0.05, c.lit), box(0.3, 0.38, -0.105, 0.105, -0.055, 0.05, c.ink), at(cylZ(0.1, 0.14, c.mid, 14), 0, 0, 0)), 0, 1.7, 0.02), lev = at(group(rod([0, 0, 0], [0, 0.86, 0], 0.045, c.hi, 8), at(ball(0.1, c.lit), 0, 0.9, 0)), 0.36, 0.3, -0.1); P.push(arm, lev, box(0.22, 0.5, 0.14, 0.34, -0.2, 0, c.mid));
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), d = smooth(1.5, 1.9, u) * (1 - smooth(4.5, 4.9, u)); arm.rotation.z = 0.42 - 0.84 * d; lev.rotation.z = 0.5 - 1.0 * d; } };
});

// The first cache: the 2D drawing's cabinet of three drawers, the top one with a card in it.
def('ua-l1', 'Three small drawers', 'Quick-Draw Cubby', 'A cabinet with three small drawers right by the hand. What was used a moment ago lies here, because the way to the big store takes a hundred times as long; so it is kept small, near and quick.', ({ M }) => {
  const c = pal(M), P = [box(-0.62, 0.62, 0.2, 1.46, -0.3, 0.42, c.wood), box(-0.68, 0.68, 1.44, 1.54, -0.36, 0.46, c.wood)]; for (const x of [-0.52, 0.52]) for (const z of [-0.22, 0.34]) P.push(box(x - 0.06, x + 0.06, 0, 0.22, z - 0.06, z + 0.06, c.iron));
  const D = [0, 1, 2].map((k) => { const y = 1.06 - k * 0.4, g = group(box(-0.54, 0.54, y, y + 0.31, -0.05, 0.0, c.hi), box(-0.5, 0.5, y, y + 0.05, 0, 0.6, c.iron), box(-0.5, -0.45, y, y + 0.24, 0, 0.6, c.iron), box(0.45, 0.5, y, y + 0.24, 0, 0.6, c.iron), box(-0.17, 0.17, y + 0.12, y + 0.2, -0.12, -0.05, c.ink)); if (!k) g.add(box(-0.32, 0.32, y + 0.06, y + 0.42, 0.18, 0.23, c.lit), box(-0.36, 0.3, y + 0.06, y + 0.36, 0.34, 0.38, c.hi)); P.push(box(-0.56, 0.56, y - 0.02, y + 0.35, -0.31, -0.29, c.ink)); g.position.z = 0.3; P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 5); D.forEach((g, k) => { const o = k === 0 ? 0.42 * smooth(0.4, 0.8, u) * (1 - smooth(3.4, 3.8, u)) : k === 2 ? 0.2 * smooth(4, 4.3, u) * (1 - smooth(4.6, 4.9, u)) : 0; g.position.z = 0.32 + o; }); } };
});

// The arithmetic unit: the 2D drawing's calculating machine, a stepped housing with a row of number wheels and a crank.
def('ua-alu', 'Calculating machine', 'Brass Arithmometer', 'A calculating machine with a crank. One turn, one sum: this is the only part of the whole chip that really reckons, and it can do little more than add and compare; it is only very, very quick at it.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.75, 0, 0.18, -0.5, 0.5, c.iron), box(-0.86, 0.66, 0.18, 0.82, -0.4, 0.42, c.mid), box(-0.92, 0.72, 0.8, 0.88, -0.46, 0.46, c.hi), box(-0.78, 0.58, 0.88, 1.36, -0.02, 0.4, c.mid), box(-0.84, 0.64, 1.34, 1.42, -0.08, 0.44, c.hi), box(-0.72, 0.52, 0.98, 1.26, -0.06, -0.01, c.ink)], W = [], N = [];
  for (let k = 0; k < 6; k++) { const x = -0.61 + k * 0.2; const g = at(group(cylX(0.12, 0.13, c.lit, 10)), x, 1.12, -0.02); for (let q = 0; q < 5; q++) { const a = q * 2 * PI / 5; g.add(at(box(-0.045, 0.045, -0.02, 0.02, -0.02, 0.02, c.ink), 0, 0.115 * Math.sin(a), 0.115 * Math.cos(a))); } P.push(g); W.push(g); P.push(box(x - 0.03, x + 0.03, 0.28, 0.7, -0.42, -0.39, c.ink)); const n = at(box(-0.06, 0.06, -0.035, 0.035, -0.07, 0, c.hi), x, 0.34 + 0.07 * ((k * 2 + 1) % 5), -0.41); P.push(n); N.push(n); }
  P.push(at(cylX(0.13, 0.12, c.hi, 16), 0.72, 0.52, 0)); const cr = at(group(cylX(0.05, 0.24, c.hi, 10), box(0.08, 0.15, -0.05, 0.42, -0.05, 0.05, c.hi), at(cylX(0.055, 0.24, c.lit, 10), 0.24, 0.38, 0)), 0.8, 0.52, 0); P.push(cr);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 2.4), u = t - n * 2.4, d = smooth(0.2, 1.3, u); cr.rotation.x = -(n + d) * 2 * PI; W.forEach((g, k) => { const s = Math.floor(n / (6 - k) + k), e = Math.floor((n + 1) / (6 - k) + k); g.rotation.x = (s + (e - s) * smooth(0.5, 1.2, u)) * 2 * PI / 5; }); } };
});

// The address book of the memory: the 2D drawing's rotary card index on its wire stand, with a knob at the side.
def('ua-tlb', 'Rotary card index', 'Page-Flipper Index', 'A wheel of cards, as for telephone numbers. Every program has its own way of counting its memory; this small index says where a page really lies, and saves looking it up in the big book each time.', ({ M }) => {
  const c = pal(M), Y = 0.98, P = [box(-0.72, 0.72, 0, 0.1, -0.4, 0.4, c.iron)], N = 11, W = group(cylX(0.2, 0.86, c.wood, 18)); for (const s of [-1, 1]) for (const z of [-0.32, 0.32]) P.push(rod([s * 0.62, 0.08, z], [s * 0.62, Y, 0], 0.045, c.hi, 8));
  P.push(at(cylX(0.05, 1.5, c.hi, 10), 0, Y, 0), at(cylX(0.17, 0.12, c.lit, 14), 0.78, Y, 0)); for (let k = 0; k < N; k++) { const g = group(box(-0.44, 0.44, 0.16, 0.66, -0.018, 0.018, k === 0 ? c.lit : k % 2 ? c.wood : c.hi), box(-0.4 + (k % 4) * 0.2, -0.2 + (k % 4) * 0.2, 0.64, 0.75, -0.02, 0.02, k % 2 ? c.hi : c.mid), box(-0.32, 0.14, 0.48, 0.53, -0.03, 0.03, c.ink), box(-0.32, 0.3, 0.36, 0.4, -0.03, 0.03, c.ink)); g.rotation.x = k * 2 * PI / N; W.add(g); } at(W, 0, Y, 0); P.push(W);
  const all = group(P); all.rotation.y = -0.85; // turned, so that the fan of cards shows
  return { obj: group(all), tick: (t) => { const n = Math.floor(t / 1.8), u = t / 1.8 - n, st = [1, 3, 1, 2]; let a = 0; for (let k = 0; k < mod(n, 4); k++) a += st[k]; W.rotation.x = -(a + Math.floor(n / 4) * 7 + st[mod(n, 4)] * smooth(0, 0.5, u)) * 2 * PI / N; } };
});

// The registers: the 2D drawing's rack of hooks with stamped tags. The tags change hooks: the names stay, the places behind them do not.
def('ua-regfile', 'Rack of key tags', 'Pigeonhole Tag Rack', 'A rack with hooks and a tag on each, as in a hotel. The program knows only sixteen names; the chip has many more hooks and hangs the names wherever one is free, so that two jobs never wait for the same hook.', ({ M }) => {
  const c = pal(M), P = [box(-0.9, 0.9, 0.5, 1.62, 0.02, 0.12, c.wood), box(-0.98, 0.98, 1.58, 1.7, -0.06, 0.18, c.hi), box(-0.95, 0.95, 0.44, 0.54, -0.03, 0.15, c.hi)], T = []; for (const x of [-0.76, 0.76]) P.push(box(x - 0.07, x + 0.07, 0, 0.5, 0.0, 0.14, c.mid), box(x - 0.12, x + 0.12, 0, 0.09, -0.32, 0.4, c.iron));
  const H = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { const x = -0.68 + k * 0.34, y = 1.44 - r * 0.5; H.push([x, y]); P.push(at(cylZ(0.035, 0.14, c.hi, 8), x, y, -0.04), box(x - 0.1, x + 0.1, y + 0.06, y + 0.1, 0.0, 0.03, c.ink)); }
  const on = [0, 1, 3, 4, 5, 7, 8]; on.forEach((h, i) => { const g = group(box(-0.012, 0.012, -0.12, 0, -0.012, 0.012, c.hi), i % 3 === 1 ? at(cylZ(0.115, 0.035, c.hi, 18), 0, -0.22, 0) : flat([[-0.1, -0.12], [0.1, -0.12], [0.12, -0.2], [0.12, -0.36], [-0.12, -0.36], [-0.12, -0.2]], -0.02, 0.02, i === 3 ? c.lit : i % 3 ? c.hi : c.mid)); g.add(box(-0.045, 0.045, -0.26, -0.2, -0.03, -0.015, c.ink)); P.push(g); T.push([g, h]); });
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), go = smooth(1.5, 2.4, u) * (1 - smooth(5.5, 6.4, u)); T.forEach(([g, h], i) => { const [x, y] = H[h], to = i === 3 ? H[2] : null, k = to ? go : 0; at(g, x + (to ? (to[0] - x) * k : 0), y + (to ? (to[1] - y) * k : 0), -0.09 - 0.16 * Math.sin(PI * k)); g.rotation.z = 0.08 * Math.sin(t * 2.2 + i * 1.7); }); } };
});

// The clock: the 2D drawing's quartz can on its two pins. The can is cut open, so that the crystal is seen, and it never stops.
def('ua-clock', 'Quartz crystal', 'Quartz Crystal Canister', 'A slice of quartz in its metal can, on two pins. It trembles when current runs through it, always equally fast; the whole chip takes its steps from that beat, some thousand million of them in a second.', ({ M }) => {
  const c = pal(M), P = [box(-0.62, 0.62, 0, 0.2, -0.36, 0.36, c.iron), box(-0.54, 0.54, 0.2, 0.3, -0.3, 0.3, c.hi)]; for (const x of [-0.24, 0.24]) P.push(at(cylY(0.05, 0.3, c.hi, 10), x, 0.42, 0));
  const can = (w, z0, z1, y0, y1, m) => { const s = new THREE.Shape(); s.moveTo(-w, y0); s.lineTo(w, y0); s.lineTo(w, y1 - w * 0.55); s.quadraticCurveTo(w, y1, w * 0.45, y1); s.lineTo(-w * 0.45, y1); s.quadraticCurveTo(-w, y1, -w, y1 - w * 0.55); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
  P.push(can(0.56, -0.2, 0.22, 0.62, 1.9, c.mid), box(-0.64, 0.64, 0.54, 0.66, -0.28, 0.28, c.hi), can(0.4, -0.225, -0.19, 0.76, 1.74, c.ink)); for (const x of [-0.24, 0.24]) P.push(rod([x, 0.76, -0.24], [x * 0.9, 1.0, -0.24], 0.022, c.hi, 6));
  const q = at(group(flat([[-0.2, -0.3], [0.2, -0.3], [0.28, 0], [0.2, 0.32], [-0.2, 0.32], [-0.28, 0]], -0.03, 0.03, c.lit), box(-0.1, 0.1, -0.2, 0.2, -0.045, -0.03, c.mid)), 0, 1.26, -0.26); P.push(q);
  const w = [-1, 1].map((s) => { const g = group([0, 1].map((k) => { const a = ring(0.3 + k * 0.2, 0.025, c.lit, 1.0); a.rotation.z = -0.5; return a; })); at(g, s * 0.42, 1.26, -0.05); if (s < 0) g.rotation.z = PI; P.push(g); return g; });
  return { obj: group(P), tick: (t) => { q.rotation.z = 0.07 * Math.sin(t * 2 * PI * 4); const k = Math.floor(t * 4) % 2; w.forEach((g) => g.children.forEach((r, i) => { r.visible = i === k; })); } };
});

// The store buffer: the 2D drawing's slanted wire tray with punched cards. A cards slides off whenever the memory has time.
def('ua-storebuf', 'Out-tray', 'Outbox Card Tray', 'A slanted tray of cards that wait to be taken away. The chip does not wait until a result has reached the memory: it puts it in the out-tray and goes on, and the cards are taken off one by one, when there is time.', ({ M }) => {
  const c = pal(M), G = group(box(-0.78, 0.78, -0.03, 0.03, -0.5, 0.5, c.iron)), P = [box(-0.8, 0.8, 0, 0.1, -0.42, 0.5, c.iron)]; for (const x of [-0.66, 0.66]) P.push(box(x - 0.05, x + 0.05, 0.08, 0.36, -0.34, -0.24, c.mid), box(x - 0.05, x + 0.05, 0.08, 0.88, 0.32, 0.42, c.mid));
  for (const s of [-1, 1]) { G.add(box(s * 0.78 - 0.03, s * 0.78 + 0.03, 0.22, 0.28, -0.5, 0.5, c.hi)); for (let k = 0; k < 6; k++) G.add(box(s * 0.78 - 0.02, s * 0.78 + 0.02, 0, 0.24, -0.48 + k * 0.186, -0.45 + k * 0.186, c.hi)); } G.add(box(-0.78, 0.78, 0.22, 0.28, 0.47, 0.53, c.hi)); for (let k = 0; k < 8; k++) G.add(box(-0.7 + k * 0.2, -0.67 + k * 0.2, 0, 0.24, 0.48, 0.51, c.hi)); G.add(box(-0.78, 0.78, 0, 0.09, -0.53, -0.47, c.hi));
  const C = [0, 1, 2, 3].map((k) => { const g = group(box(-0.62, 0.62, 0, 0.045, -0.42, 0.4, k % 2 ? c.hi : c.mid)); for (let q = 0; q < 9; q++) if ((q * 5 + k * 3) % 4) g.add(box(-0.52 + q * 0.125, -0.47 + q * 0.125, 0.044, 0.056, -0.28 + ((q * 3 + k) % 4) * 0.14, -0.18 + ((q * 3 + k) % 4) * 0.14, c.ink)); g.rotation.y = [0.05, -0.04, 0.03, -0.06][k]; G.add(g); return g; });
  at(G, 0, 0.62, 0.02); G.rotation.x = 0.5; P.push(G);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), off = smooth(1.4, 2.4, u), on = smooth(3.4, 4, u); C.forEach((g, k) => { g.position.y = 0.05 + k * 0.07; }); const g = C[3]; g.position.set(0, 0.26 + (on > 0 ? 0.4 * (1 - on) : 0.12 * off), on > 0 ? 0 : 0.5 * off); g.scale.setScalar(Math.max(0.01, on > 0 ? on : 1 - smooth(0.6, 1, off))); } };
});

// The pipeline: the 2D drawing's assembly line, a belt under four stations: a stamp, a drill, a press, a lamp.
def('ua-pipeline', 'Assembly line', 'Instruction Pipeline', 'An assembly line with four stations. No single piece gets done any sooner on it, but a new one comes off the end at each step, because every station always has something in hand.', ({ M }) => {
  const c = pal(M), X = (s) => -0.93 + s * 0.62, P = [box(-1.24, 1.24, 0.5, 0.66, -0.28, 0.28, c.mid), box(-1.24, 1.24, 0.655, 0.675, -0.22, 0.22, c.ink), box(-1.24, 1.24, 0.52, 0.6, -0.31, -0.27, c.hi)], T = []; for (const x of [-1.05, -0.35, 0.35, 1.05]) P.push(box(x - 0.05, x + 0.05, 0, 0.52, -0.2, -0.1, c.iron), box(x - 0.05, x + 0.05, 0, 0.52, 0.12, 0.22, c.iron)); for (const x of [-1.24, 1.24]) P.push(at(cylZ(0.13, 0.6, c.hi, 16), x, 0.57, 0));
  for (let s = 0; s < 4; s++) { const x = X(s); P.push(box(x - 0.24, x - 0.18, 0.6, 1.5, 0.16, 0.24, c.mid), box(x + 0.18, x + 0.24, 0.6, 1.5, 0.16, 0.24, c.mid), box(x - 0.27, x + 0.27, 1.44, 1.64, -0.12, 0.27, s === 2 ? c.hi : c.mid)); const g = group(s === 0 ? [box(-0.04, 0.04, 0, 0.5, -0.04, 0.04, c.hi), box(-0.13, 0.13, -0.1, 0.03, -0.13, 0.13, c.hi)] : s === 1 ? [cylY(0.09, 0.2, c.hi, 12), at(cylY(0.03, 0.3, c.hi, 8, 0.05), 0, -0.2, 0), at(cylY(0.045, 0.4, c.mid, 8), 0, 0.25, 0)] : s === 2 ? [at(cylY(0.1, 0.5, c.hi, 14), 0, 0.25, 0), box(-0.19, 0.19, -0.1, 0.02, -0.17, 0.17, c.mid)] : [at(cylY(0.17, 0.16, c.hi, 14, 0.06), 0, 0.2, 0), at(ball(0.1, c.lit), 0, 0.1, 0)]); at(g, x, 1.24, 0); P.push(g); T.push(g); }
  const B = [0, 1, 2, 3, 4].map((k) => { const g = group(box(-0.13, 0.13, 0, 0.2, -0.13, 0.13, c.lit)); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 1.6), u = t / 1.6 - n, mv = smooth(0, 0.35, u), wk = smooth(0.4, 0.55, u) * (1 - smooth(0.8, 0.95, u)); T.forEach((g, s) => { g.position.y = 1.24 - (s < 3 ? [0.24, 0.12, 0.26][s] * wk : 0); if (s === 1) g.rotation.y = t * 14; }); B.forEach((g, k) => { const x = X(k - 1 + mv), q = smooth(-1.24, -1.0, x) * (1 - smooth(1.0, 1.3, x)); g.position.set(Math.min(1.2, x), 0.675, 0); g.scale.setScalar(Math.max(0.01, q)); }); } };
});

const ALL = ['ua-rob', 'ua-bpred', 'ua-l1', 'ua-alu', 'ua-tlb', 'ua-regfile', 'ua-clock', 'ua-storebuf', 'ua-pipeline'];
const seat = (id, x, z, yaw, scale, label, only) => ({ id, mount: 'floor', at: [x, F, z], yaw, scale, label, only });
(P3.PROP_SEATS ??= {})[VID] = [
  seat('far-left', -7.9, 17.0, 16, 0.84, 'on the quay, far left', ['ua-bpred', 'ua-tlb', 'ua-storebuf', 'ua-regfile', 'ua-l1']),
  seat('left', -4.6, 15.95, 8, 0.78, 'at the water\'s edge, left', ['ua-pipeline', 'ua-rob', 'ua-clock', 'ua-alu']),
  seat('right', 4.75, 15.95, -8, 0.78, 'at the water\'s edge, right', ['ua-alu', 'ua-regfile', 'ua-l1', 'ua-pipeline', 'ua-bpred']),
  seat('far-right', 7.95, 16.85, -16, 0.84, 'on the quay, far right', ['ua-clock', 'ua-tlb', 'ua-storebuf', 'ua-rob']),
  { id: 'near', mount: 'floor', at: [2.6, F, 14.9], yaw: -8, label: 'on the near quay', mix: false, prefer: ALL }, // seen alone only
];
}
