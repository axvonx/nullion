// MINIX userspace's props as three.js objects in the room with the town on the table (me-minix-user/z5-3t). The game's own prop types (src/layers/me-minix-user.ts, their Field Manual entries), each the same thing as its
// 2D drawing, built as large as the instruments of somebody who looks after a model town (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its
// place and has no face (owner, 2026-12-24). The 2D layer's bottle with a town in it is the scene itself: the bell jar on the table.
// The room is four ambers in the dark, so a prop is told by its outline: brass against dark wood, and one lit part. They tick over by themselves, as the hidden system does while the machine is off.
// The shot: eye 4.3 m at x 0, z -0.8, looking down on the table; screen x = 150 + 150 x / (z + 0.8), y = 4 + 150 (4.3 - y) / (z + 0.8). The board's top is at 0.98, its front edge at z 3.6, houses from z 4.1; the nameboard hangs
// at y 0.5 to 0.93 before it, so on the floor under it (z up to 3.35) a thing may be 0.65 m high at most. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'me-minix-user/z5-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (o) => { o.traverse((m) => { m.userData.noShadow = true; }); return o; };
const pal = (M) => ({ brass: M('brass', { colour: '#8a4c0c', fill: 0.16 }), brassHi: M('brass', { colour: '#c07a1c', fill: 0.18 }), brassLo: M('brass', { colour: '#5e3208', fill: 0.2 }), wood: M('wood', { colour: '#8a4a14', fill: 0.34 }), woodLo: M('wood', { colour: '#4c2606', fill: 0.36 }), iron: M('iron', { colour: '#582c04', fill: 0.36 }), dark: M('dark', { colour: '#0a0500', fill: 0 }),
  paper: M('paper', { colour: '#d89a34', fill: 0.22 }), dial: M('enamel', { colour: '#e8a840', fill: 0.36 }), lit: M('lamp', { colour: '#ffe8b0', emissive: '#ffd060' }), warm: M('lamp', { colour: '#ffb030', emissive: '#c47210' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'me-minix-user', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured

// Talking to a machine that is off: the 2D drawing's brass intercom on stubby feet, a grille, a switch at its side, a lamp on top that lights when somebody calls.
def('mx-amt-intercom', 'Brass intercom', 'Out-of-Band Intercom', 'A brass intercom with its own line. The computer can be switched off and still be spoken to from far away: as long as it is plugged in, somebody in here answers.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.34, 0.34]) for (const z of [-0.16, 0.2]) P.push(box(x - 0.07, x + 0.07, 0, 0.09, z - 0.06, z + 0.06, c.iron)); P.push(box(-0.46, 0.46, 0.08, 0.66, -0.2, 0.28, c.brass), box(-0.49, 0.49, 0.64, 0.7, -0.23, 0.31, c.brassHi), box(-0.38, 0.18, 0.16, 0.58, -0.23, -0.19, c.dark));
  for (let k = 0; k < 5; k++) P.push(box(-0.36, 0.16, 0.185 + k * 0.08, 0.22 + k * 0.08, -0.25, -0.225, c.brassHi)); P.push(at(cylZ(0.075, 0.07, c.woodLo, 14), 0.32, 0.46, -0.22), at(cylZ(0.05, 0.05, c.brassHi, 12), 0.32, 0.25, -0.22)); // slats, a knob and a button on one side: no face
  const sw = group(rod([0, 0, 0], [0.16, 0.1, 0], 0.03, c.brassHi, 8), at(ball(0.05, c.woodLo), 0.17, 0.11, 0)); at(sw, 0.46, 0.4, 0.04); const on = quiet(at(ball(0.085, c.lit), 0.28, 0.75, 0.04)), off = at(ball(0.082, c.brassLo), 0.28, 0.75, 0.04); P.push(sw, on, off);
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), call = u > 1 && u < 3 && mod(u, 0.5) < 0.28, talk = u >= 3 && u < 5.2; on.visible = call || talk; off.visible = !on.visible; sw.rotation.z = talk ? -0.75 : 0.25; } };
});

// Starting it again: the 2D drawing's magneto box on its base, two clamps standing on top, a crank at the side. The crank turns and a spark jumps between the clamps.
def('mx-rs-starter', 'Starter box with a crank', 'Reincarnation Crank', 'A magneto with a crank and two clamps. When a part of this small system falls over, one process does nothing else but notice it and start it up again.', ({ M }) => {
  const c = pal(M), P = [box(-0.5, 0.5, 0, 0.07, -0.28, 0.28, c.iron), box(-0.44, 0.44, 0.07, 0.44, -0.22, 0.22, c.brass), box(-0.46, 0.46, 0.42, 0.48, -0.24, 0.24, c.brassHi), box(-0.2, 0.12, 0.15, 0.34, -0.24, -0.22, c.dark), box(-0.16, 0.08, 0.19, 0.3, -0.25, -0.24, c.paper)];
  for (const x of [-0.24, 0.2]) P.push(at(cylY(0.05, 0.2, c.woodLo, 12), x, 0.57, 0), box(x - 0.09, x + 0.09, 0.66, 0.73, -0.05, 0.05, c.brassHi), box(x - 0.09, x - 0.04, 0.73, 0.82, -0.04, 0.04, c.brassHi), box(x + 0.04, x + 0.09, 0.73, 0.82, -0.04, 0.04, c.brassHi));
  const zig = quiet(group([[-0.15, 0.7, -0.05, 0.76], [-0.05, 0.76, 0.02, 0.66], [0.02, 0.66, 0.11, 0.72]].map(([a, b, d, e]) => rod([a, b, 0], [d, e, 0], 0.024, c.lit, 6)))); P.push(zig);
  const cr = group(at(cylX(0.05, 0.12, c.iron, 12), 0.0, 0, 0), box(0.03, 0.08, -0.03, 0.25, -0.035, 0.035, c.brassHi), at(cylX(0.04, 0.16, c.woodLo, 10), 0.14, 0.22, 0)); at(cr, 0.48, 0.26, 0); P.push(cr);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), k = smooth(0.6, 2.8, u); cr.rotation.x = k * 4 * PI; zig.visible = u > 2.6 && u < 3.7 && mod(u, 0.22) < 0.13; } };
});

// A web server where nobody expects one: the 2D drawing's ticket dispenser on four feet, a slip coming out of its slot.
def('mx-httpd-dispenser', 'Ticket dispenser', 'Port 16992 Dispenser', 'A dispenser that hands out slips of paper. There is a web server in here, on a port of its own, and it answers without the computer\'s own system ever seeing the question.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.3, 0.3]) for (const z of [-0.14, 0.2]) P.push(box(x - 0.06, x + 0.06, 0, 0.12, z - 0.05, z + 0.05, c.iron)); P.push(box(-0.42, 0.42, 0.1, 0.52, -0.2, 0.28, c.brass)); const lid = cylX(0.24, 0.9, c.brassHi, 24); P.push(at(lid, 0, 0.5, 0.04), at(cylX(0.1, 0.98, c.iron, 14), 0, 0.5, 0.04));
  P.push(box(-0.3, 0.3, 0.3, 0.37, -0.26, -0.19, c.dark), box(-0.33, 0.33, 0.37, 0.41, -0.29, -0.19, c.brassHi)); const slip = group(quiet(box(-0.2, 0.2, -0.3, 0, -0.012, 0, c.lit)), box(-0.13, 0.08, -0.1, -0.075, -0.018, -0.012, c.iron), box(-0.13, 0.13, -0.16, -0.135, -0.018, -0.012, c.iron), box(-0.13, 0.02, -0.22, -0.195, -0.018, -0.012, c.iron)); slip.rotation.x = -0.25; at(slip, 0, 0.35, -0.255); P.push(slip); const roll = at(cylX(0.13, 0.5, c.paper, 18), 0, 0.77, 0.04); P.push(roll, box(-0.3, -0.25, 0.5, 0.82, 0.0, 0.08, c.iron), box(0.25, 0.3, 0.5, 0.82, 0.0, 0.08, c.iron));
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), k = smooth(0.8, 2.2, u), gone = smooth(4.2, 4.6, u); slip.scale.y = Math.max(0.04, k * (1 - gone)); slip.visible = k * (1 - gone) > 0.05; roll.rotation.x = k * 2.4; } };
});

// The network in one block of pipe: the 2D drawing's manifold on its flange, a gauge on top, a braided hose at each side that goes down to the floor.
def('mx-tcp-manifold', 'Pipe manifold with a gauge', 'Packet Manifold', 'A brass manifold with a hose on each side. This hidden system has a network of its own and shares the cable: packets for it are turned off here, before the rest ever arrives.', ({ M }) => {
  const c = pal(M), P = [box(-0.56, 0.56, 0, 0.08, -0.24, 0.24, c.iron), at(cylX(0.15, 0.92, c.brass, 20), 0, 0.28, 0)]; for (const x of [-0.46, 0.46]) P.push(at(cylX(0.2, 0.08, c.brassHi, 20), x, 0.28, 0)); for (const x of [-0.22, 0.22]) P.push(at(cylX(0.17, 0.05, c.brassHi, 20), x, 0.28, 0), box(x - 0.05, x + 0.05, 0.08, 0.2, -0.1, 0.1, c.iron));
  P.push(at(cylY(0.08, 0.24, c.brass, 14), 0, 0.5, 0), at(cylY(0.11, 0.05, c.brassHi, 14), 0, 0.45, 0)); const G = group(at(cylZ(0.24, 0.1, c.brassHi, 26), 0, 0, 0), at(cylZ(0.19, 0.02, c.paper, 24), 0, 0, -0.055)); const n = group(box(-0.022, 0.022, -0.05, 0.16, -0.085, -0.07, c.dark)); G.add(n); G.rotation.x = 0.5; at(G, 0, 0.76, -0.02); P.push(G);
  for (const s of [-1, 1]) { const pts = [[0.5, 0.28], [0.64, 0.28], [0.7, 0.18], [0.72, 0.06]].map(([x, y]) => V(s * x, y, 0.02)); P.push(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, 0.055, 8), c.woodLo), at(cylY(0.09, 0.08, c.brassHi, 12), s * 0.72, 0.04, 0.02)); for (const [x, y] of [[0.6, 0.285], [0.685, 0.22], [0.715, 0.12]]) P.push(at(ball(0.066, c.brass), s * x, y, 0.02)); }
  return { obj: group(P), tick: (t) => { n.rotation.z = -0.35 + 0.5 * Math.sin(t * 0.9) + 0.1 * Math.sin(t * 7.1); } };
});

// Who may start and who has left: the 2D drawing's tall punch clock on a pedestal, a card in its top slot, a round dial, a lever at the side.
def('mx-pm-timeclock', 'Punch clock', 'Process Timeclock', 'A punch clock with a card in its slot. Every process that starts is stamped in, and stamped out when it ends; one server keeps the cards.', ({ M }) => {
  const c = pal(M), P = [box(-0.36, 0.36, 0, 0.1, -0.26, 0.26, c.iron), box(-0.26, 0.26, 0.1, 0.4, -0.16, 0.16, c.woodLo), box(-0.32, 0.32, 0.38, 1.2, -0.22, 0.22, c.brass), box(-0.36, 0.36, 1.18, 1.26, -0.26, 0.26, c.brassHi), box(-0.36, 0.36, 0.36, 0.42, -0.26, 0.26, c.brassHi)];
  P.push(at(cylZ(0.23, 0.05, c.brassHi, 28), 0, 0.9, -0.23), at(cylZ(0.19, 0.02, c.dark, 26), 0, 0.9, -0.265)); for (let k = 0; k < 4; k++) P.push(at(ball(0.02, c.lit), Math.sin(k * PI / 2) * 0.15, 0.9 + Math.cos(k * PI / 2) * 0.15, -0.28)); const h = box(-0.014, 0.014, 0, 0.14, -0.295, -0.28, c.lit), m = box(-0.018, 0.018, 0, 0.09, -0.29, -0.275, c.lit), H = group(h), Q = group(m); at(H, 0, 0.9, 0); at(Q, 0, 0.9, 0); P.push(H, Q, box(-0.18, 0.18, 0.46, 0.6, -0.24, -0.22, c.dark), box(-0.14, 0.14, 0.49, 0.57, -0.245, -0.24, c.paper));
  const card = group(quiet(box(-0.15, 0.15, 0, 0.36, -0.015, 0.015, c.lit)), box(-0.1, 0.1, 0.27, 0.3, -0.02, -0.015, c.iron), box(-0.1, 0.04, 0.2, 0.23, -0.02, -0.015, c.iron)); at(card, 0, 1.2, -0.06); P.push(box(-0.19, 0.19, 1.255, 1.275, -0.1, -0.02, c.dark), card); const lev = group(rod([0, 0, 0], [0.12, -0.24, 0], 0.03, c.brassHi, 8), at(ball(0.055, c.woodLo), 0.13, -0.27, 0)); at(lev, 0.33, 0.86, 0); P.push(lev);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), k = smooth(1.2, 1.5, u) * (1 - smooth(2.1, 2.5, u)); card.position.y = 1.2 - 0.2 * k; lev.rotation.z = -0.6 * smooth(1.5, 1.65, u) * (1 - smooth(1.9, 2.3, u)); H.rotation.z = -t * 0.5; Q.rotation.z = -t * 0.042 - 1; } };
});

// Which name is which file: the 2D drawing's rotary card file on its A-frame, tabbed cards standing out all round, a knob at the side. It turns a few cards on and stops.
def('mx-vfs-rolodex', 'Rotary card file', 'VFS Rotary Index', 'A wheel of cards with a knob. Whoever wants a file asks one server by name, and it turns up the card; in this system even that is only a program like any other.', ({ M }) => {
  const c = pal(M), Y = 0.46, P = [box(-0.42, 0.42, 0, 0.06, -0.3, 0.3, c.woodLo)]; for (const x of [-0.36, 0.36]) P.push(rod([x, 0.05, -0.24], [x, Y, 0], 0.035, c.brassHi, 8), rod([x, 0.05, 0.24], [x, Y, 0], 0.035, c.brassHi, 8)); const W = group(at(cylX(0.13, 0.6, c.iron, 18), 0, 0, 0)); for (let k = 0; k < 14; k++) { const a = k * PI / 7, g = group(box(-0.25, 0.25, 0.1, 0.32, -0.01, 0.01, k % 2 ? c.paper : c.brass), box(-0.23 + (k % 3) * 0.16, -0.09 + (k % 3) * 0.16, 0.32, 0.39, -0.012, 0.012, k % 2 ? c.paper : c.brassHi)); g.rotation.x = a; W.add(g); }
  at(W, 0, Y, 0); P.push(W, at(cylX(0.03, 0.96, c.brassHi, 10), 0.03, Y, 0), at(cylX(0.1, 0.09, c.brassHi, 16), 0.52, Y, 0));
  return { obj: group(P), tick: (t) => { const S = [2, 5, 1, 4], n = Math.floor(t / 2.4), u = t - n * 2.4, sum = (i) => Math.floor(i / 4) * 12 + S.slice(0, mod(i, 4)).reduce((a, b) => a + b, 0); W.rotation.x = -(sum(n) + S[mod(n, 4)] * smooth(1, 2, u)) * PI / 7; } };
});

// One server writes to another: the 2D drawing's tube-post station, a pipe on top, an open front with the capsule in it, a hatch at the side. The capsule goes up; the next one drops in.
def('mx-ipc-capsule', 'Tube-post station', 'Pneumatic Dispatch', 'A tube-post station with a capsule in it. The servers never reach into each other: they send one short message, and wait here for the answer.', ({ M }) => {
  const c = pal(M), P = [box(-0.32, 0.32, 0, 0.1, -0.28, 0.28, c.iron), box(-0.24, 0.24, 0.08, 0.24, -0.2, 0.2, c.woodLo), box(-0.36, 0.36, 0.22, 0.3, -0.25, 0.25, c.brassHi), box(-0.34, -0.25, 0.3, 0.98, -0.22, 0.22, c.brass), box(0.25, 0.34, 0.3, 0.98, -0.22, 0.22, c.brass), box(-0.25, 0.25, 0.3, 0.98, 0.16, 0.22, c.dark), box(-0.36, 0.36, 0.96, 1.04, -0.25, 0.25, c.brassHi)];
  P.push(at(cylY(0.16, 0.3, c.brass, 18), 0, 1.18, 0), at(cylY(0.2, 0.06, c.brassHi, 18), 0, 1.33, 0)); const hatch = group(box(0, 0.42, 0.32, 0.94, -0.02, 0.02, c.brassLo), box(0.3, 0.36, 0.58, 0.7, -0.05, -0.02, c.brassHi)); at(hatch, 0.32, 0, -0.22); hatch.rotation.y = 0.9; P.push(hatch);
  const cap = group(at(cylY(0.13, 0.34, c.lit, 16), 0, 0.21, 0), at(cylY(0.155, 0.07, c.brassHi, 16), 0, 0.05, 0), at(cylY(0.155, 0.07, c.brassHi, 16), 0, 0.38, 0), at(cylY(0.135, 0.05, c.iron, 16), 0, 0.21, 0)); P.push(cap);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), up = smooth(1.6, 2.0, u), dn = smooth(3.2, 3.5, u); const y = u < 2.6 ? up * 0.62 : (1 - dn) * 0.62; cap.position.y = 0.3 + y; cap.scale.setScalar(y > 0.3 ? 0.8 : 1); cap.visible = y < 0.5; } };
});

// The one that must not stop: the 2D drawing's bare clockwork on a weighted foot, an open wheel in a frame. Its anchor lets one tooth go at a time.
def('mx-watchdog-clock', 'Open clockwork', 'Escapement Watchdog', 'A clockwork without a case. As long as everything is well somebody resets it in time; if it ever runs out, the system has hung, and is started again.', ({ M }) => {
  const c = pal(M), Y = 0.62, P = [box(-0.36, 0.36, 0, 0.12, -0.24, 0.24, c.woodLo), box(-0.28, 0.28, 0.12, 0.18, -0.18, 0.18, c.brassHi)]; for (const x of [-0.36, 0.36]) P.push(box(x - 0.035, x + 0.035, 0.16, 1.02, 0.02, 0.12, c.brass)); P.push(box(-0.4, 0.4, 0.98, 1.06, 0.0, 0.14, c.brassHi), box(-0.4, 0.4, 0.14, 0.2, 0.0, 0.14, c.brassHi), box(-0.36, 0.36, Y - 0.025, Y + 0.025, 0.05, 0.1, c.brassLo));
  const W = group(new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.032, 8, 30), c.brassHi), at(cylZ(0.06, 0.14, c.brassHi, 14), 0, 0, 0)); for (let k = 0; k < 4; k++) { const a = k * PI / 4; W.add(rod([-Math.cos(a) * 0.23, -Math.sin(a) * 0.23, 0], [Math.cos(a) * 0.23, Math.sin(a) * 0.23, 0], 0.018, c.brass, 6)); } for (let k = 0; k < 12; k++) { const a = k * PI / 6, q = box(-0.03, 0.03, 0.25, 0.32, -0.03, 0.03, c.brassHi), g = group(q); g.rotation.z = a; W.add(g); } at(W, 0, Y, -0.04);
  const A = group(box(-0.17, 0.17, -0.02, 0.03, -0.03, 0.03, c.lit), box(-0.19, -0.14, -0.1, 0.02, -0.03, 0.03, c.lit), box(0.14, 0.19, -0.1, 0.02, -0.03, 0.03, c.lit), rod([0, 0, 0.08], [0, -0.72, 0.08], 0.016, c.brassHi, 6), at(cylZ(0.075, 0.04, c.brassHi, 16), 0, -0.72, 0.08)); at(A, 0, 0.99, -0.04); P.push(W, A);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t), u = t - n; W.rotation.z = -(n + smooth(0, 0.18, u)) * PI / 6; A.rotation.z = 0.16 * Math.cos(t * PI); } };
});

// Joined to the version's seats by build.py. The floor before the table is only 0.35 m deep up to the nameboard and the table's legs: the instruments stand there in a row, and the critters have the shelf and the table (me-minix-user.play.js).
const LOW = ['mx-rs-starter', 'mx-httpd-dispenser', 'mx-amt-intercom', 'mx-vfs-rolodex', 'mx-tcp-manifold'], TALL = ['mx-pm-timeclock', 'mx-ipc-capsule', 'mx-watchdog-clock'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'right', mount: 'floor', at: [3.2, 0.02, 3.3], yaw: -14, scale: 0.72, label: 'on the floor, right of the nameboard', only: TALL },
  { id: 'under-left', mount: 'floor', at: [-2.42, 0.02, 3.34], yaw: 14, scale: 0.72, label: 'on the floor under the nameboard, left', only: LOW },
  { id: 'under-right', mount: 'floor', at: [1.7, 0.02, 3.32], yaw: -8, scale: 0.56, label: 'on the floor under the nameboard, right', only: LOW },
  { id: 'near', mount: 'floor', at: [1.1, 0.98, 4.3], yaw: -8, label: 'on the open middle of the table', mix: false, prefer: [...LOW, ...TALL] }, // seen alone only
];
}
