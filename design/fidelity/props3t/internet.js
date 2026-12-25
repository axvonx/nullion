// Internet's props as three.js objects on the ledge before the relay station (internet/y3t, the ridge shot). The game's own prop types (src/layers/internet.ts, their Field Manual entries), each the same thing as
// its 2D drawing, built as large as the station's furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face
// (owner, 2026-12-24). Enamel, brass, weathered timber and the station's red, a step quieter than the critters before them; the ledge is pale grey, so none of them is.
// The shot: eye 1.7 m at x 0, z 0; screen x = 150 + 124 x / z, y = 86 + 124 (1.7 - y) / z. The ledge is lumpy: 0.3 to 0.6 high. The dish's terrace: z 13.3 to 22.7, x -0.7 to 12.3, its tiles at about 0.62.
{
const K = T3, { THREE, box, V } = K, VID = 'internet/y3t', PI = Math.PI;
// M() takes a name that is both a ramp and a palette band; these bands hold several ramps, so they get a name of their own here (as in browser.js)
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= { paint: SCENES[VID].ramps.wash, metal: SCENES[VID].ramps.iron, ground: SCENES[VID].ramps.rock }), ...kit.R } } : kit);

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m);
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const rope = (pts, r, m, seg = 24) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), seg, r, 6), m);
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
// letters of small blocks, 3 x 5, for a plate or a sign: p metres a block, centred, standing out of z towards the eye
const FONT = { A: '010101111101101', S: '011100010001110', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 7: '111001010010010', 0: '111101101101111' };
const word = (s, p, z, m) => { const out = [], w = s.length * 4 - 1; [...s].forEach((c, i) => { const f = FONT[c]; if (!f) throw new Error(`internet props: no letter ${c}`); for (let k = 0; k < 15; k++) if (f[k] === '1') { const x = (i * 4 + (k % 3) - w / 2) * p, y = (2.5 - Math.floor(k / 3)) * p; out.push(box(x, x + p, y - p, y, z - 0.03, z, m)); } }); return out; };
const pal = (M) => ({ wood: M('wood', { colour: '#80522e', fill: 0.14 }), woodHi: M('wood', { colour: '#a87444', fill: 0.14 }), woodLo: M('wood', { colour: '#4a2e1c', fill: 0.1 }), cream: M('paint', { colour: '#a89c80', fill: 0.08 }), creamLo: M('paint', { colour: '#7e735c', fill: 0.08 }),
  red: M('paint', { colour: '#a83a30', fill: 0.14 }), blue: M('paint', { colour: '#2f62a8', fill: 0.16 }), blueHi: M('paint', { colour: '#6c9cd4', fill: 0.16 }), amber: M('paint', { colour: '#c8922c', fill: 0.16 }), navy: M('slate', { colour: '#28344e', fill: 0.18 }), navyHi: M('slate', { colour: '#4c5e80', fill: 0.18 }),
  iron: M('metal', { colour: '#3c444e', fill: 0.16 }), steel: M('metal', { colour: '#7c8894', fill: 0.12 }), brass: M('brass', { colour: '#b0842a', fill: 0.18 }), brassHi: M('brass', { colour: '#dcb450', fill: 0.18 }), dark: M('glass', { colour: '#161a26', fill: 0.1 }), green: M('green', { colour: '#2f7a50', fill: 0.16 }) });
const BRASS = 'brass';
const def = (id, name, game, how, build) => P3.def(id, { layer: 'internet', name, game, mount: 'floor', how, build: (kit) => build({ ...kit, M: (n, o) => (n === BRASS ? brass(kit, o) : kit.M(n, o)) }) });
const brass = (kit, o) => kit.M('metal', o); // brass is one of the metal band's own ramps, so its colour finds it there

// BGP: the 2D drawing's cast-iron post in a flared base, three blades left, right, left. Now and then one swings round to the other side: a new best path.
def('net-signpost', 'Signpost with three blades', 'BGP Signpost', 'An iron signpost with three blades. Now and then one swings round and points the other way: a network has announced a better path, and the traffic follows.', ({ M }) => {
  const c = pal(M), P = [lathe([[0.62, 0], [0.62, 0.12], [0.42, 0.18], [0.3, 0.3], [0.13, 0.55], [0.1, 0.6]], c.iron, 20), at(cylY(0.1, 2.6, c.iron, 12), 0, 1.7, 0), at(cylY(0.17, 0.1, c.steel, 14), 0, 3.0, 0), at(ball(0.17, c.brassHi), 0, 3.17, 0)];
  const blade = (y, dir, m, lo, txt) => { const g = new THREE.Group(), b = flat([[-0.32, -0.23], [1.12, -0.23], [1.45, 0], [1.12, 0.23], [-0.32, 0.23], [-0.18, 0]], -0.17, -0.1, m), w = group(word(txt, 0.062, 0, lo)); g.add(b); at(w, 0.5, 0, -0.17); g.add(w); const back = w.clone(); back.rotation.y = PI; at(back, 0.5, 0, -0.1); g.add(back); g.add(cylY(0.15, 0.3, c.iron, 12)); at(g, 0, y, 0); g.rotation.y = dir < 0 ? PI : 0; g.userData.dir = dir; P.push(g); return g; };
  blade(2.62, -1, c.cream, c.navy, 'AS1'); const turn = blade(2.0, 1, c.blue, c.cream, 'AS7'); blade(1.38, -1, c.amber, c.navy, 'AS3');
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 7), u = t - n * 7; turn.rotation.y = (n + smooth(4.6, 5.8, u)) * PI + 0.06 * Math.sin((u - 5.8) * 9) * Math.exp(-Math.max(0, u - 5.8) * 3) * (u > 5.8 ? 1 : 0); } };
});

// DNS: the 2D drawing's rotary card index: a drum of cream cards between two wheels on a weighted base, an amber crank at the right.
def('net-rolodex', 'Card index on a drum', 'DNS Rolodex', 'A card index as big as a barrel. The drum turns to one card and stops: you know a name, and somewhere on it is the number that goes with it.', ({ M }) => {
  const c = pal(M), P = [box(-1.15, 1.15, 0, 0.2, -0.75, 0.75, c.iron), box(-1.02, 1.02, 0.2, 0.3, -0.62, 0.62, c.steel)], Y = 1.42, D = new THREE.Group(), N = 11, card = M('paint', { colour: '#c6bb9e', fill: 0.12 }), tab = [c.red, c.amber, c.blue, c.green];
  for (const s of [-1, 1]) P.push(flat([[-0.42, 0.3], [0.42, 0.3], [0.13, Y], [-0.13, Y]], -0.05, 0.05, c.navy), at(cylX(0.16, 0.16, c.steel, 16), s * 1.0, Y, 0));
  P.splice(2, 0); const L = P.filter((m) => m.geometry.type === 'ExtrudeGeometry'); L.forEach((m, i) => { m.rotation.y = PI / 2; m.position.x = i ? 1.0 : -1.0; });
  D.add(cylX(0.3, 1.8, c.navy, 20)); for (const s of [-1, 1]) D.add(at(cylX(0.42, 0.06, c.navyHi, 24), s * 0.9, 0, 0));
  for (let k = 0; k < N; k++) { const g = new THREE.Group(), x = -0.6 + (k % 4) * 0.4; g.add(box(-0.8, 0.8, 0.28, 0.98, -0.022, 0.022, k % 2 ? card : c.cream), box(x - 0.17, x + 0.17, 0.98, 1.12, -0.022, 0.022, tab[k % 4]), box(-0.8, 0.8, 0.8, 0.86, -0.028, 0.028, c.red)); for (const [y, w] of [[0.66, 1.0], [0.52, 0.7]]) g.add(box(-0.65, -0.65 + w, y, y + 0.05, -0.028, 0.028, c.navyHi)); g.rotation.x = (k / N) * 2 * PI; D.add(g); }
  const crank = group(at(cylX(0.06, 0.4, c.steel, 10), 0.18, 0, 0), box(0.32, 0.42, -0.06, 0.5, -0.06, 0.06, c.steel), at(cylX(0.1, 0.32, c.amber, 14), 0.54, 0.44, 0)); at(crank, 1.0, Y, 0); at(D, 0, Y, 0); P.push(D, crank); const all = group(P); all.rotation.y = -0.75; // turned, so that the fan of cards shows from its end
  return { obj: group(all), tick: (t) => { const n = Math.floor(t / 4), u = t - n * 4, s = (n * 5 + 5 * smooth(0.3, 1.9, u)) * (2 * PI / N); D.rotation.x = s + 0.62; crank.rotation.x = s * 1; } };
});

// The autonomous system: the 2D drawing's squat rounded boundary stone on its plinth, a riveted brass plate.
def('net-milestone', 'Boundary stone', 'AS Milestone', 'A boundary stone with a number on a brass plate. The internet is many networks, each with a number of its own, and here one ends and the next begins.', ({ M }) => {
  const c = pal(M), st = M('stoneD', { colour: '#66574a', fill: 0.08 }), hi = M('stoneD', { colour: '#806f5c', fill: 0.08 }), lo = M('stoneD', { colour: '#4c4036', fill: 0.1 }), snow = M('heap', { colour: '#e8f0f8', fill: 0.05 }), arc = (r, y) => Array.from({ length: 13 }, (_, k) => [r * Math.cos(k / 12 * PI), y + r * 0.72 * Math.sin(k / 12 * PI)]);
  const P = [box(-1.05, 1.05, 0, 0.26, -0.55, 0.55, lo), box(-0.95, 0.95, 0.26, 0.4, -0.46, 0.46, st), flat([[-0.8, 0.4], [0.8, 0.4], ...arc(0.8, 1.65)], -0.36, 0.36, hi), flat([[-0.68, 0.5], [0.68, 0.5], ...arc(0.68, 1.62)], -0.39, -0.36, st)];
  P.push(box(-0.6, 0.6, 0.92, 1.66, -0.45, -0.39, c.brass), box(-0.54, 0.54, 0.98, 1.6, -0.46, -0.45, c.brassHi), at(group(word('AS1', 0.088, 0, c.dark)), 0, 1.29, -0.46)); for (const x of [-0.5, 0.5]) for (const y of [1.02, 1.56]) P.push(at(ball(0.04, c.iron), x, y, -0.46));
  const cap = lathe([[0.62, 0], [0.6, 0.06], [0.46, 0.14], [0.24, 0.2], [0, 0.22]], snow, 18); cap.scale.set(0.95, 1, 0.64); P.push(at(cap, 0.03, 2.1, 0.02)); for (const [x, r] of [[-0.86, 0.26], [0.9, 0.2]]) { const h = ball(r, snow); h.scale.y = 0.4; P.push(at(h, x, 0.28, -0.4)); } // snow on its head and foot
  return group(P);
});

// The datagram: the 2D drawing's twine-tied parcel with a wax seal in its wooden sorting tray, as big as a crate, a label on it.
def('net-parcel', 'Parcel in a sorting tray', 'Datagram Parcel', 'A parcel tied with twine and sealed with wax, in its sorting tray. The label says where from and where to, and every stop on the way reads only that.', ({ M }) => {
  const c = pal(M), kraft = M('wood', { colour: '#b88e58', fill: 0.14 }), kraftLo = M('wood', { colour: '#96703e', fill: 0.14 }), twine = c.woodLo, P = [box(-1.3, 1.3, 0.22, 0.34, -0.85, 0.85, c.wood)];
  for (const x of [-1.05, 1.05]) P.push(box(x - 0.1, x + 0.1, 0, 0.22, -0.8, 0.8, c.woodLo)); for (const s of [-1, 1]) P.push(box(s * 1.24 - 0.06, s * 1.24 + 0.06, 0.34, 0.74, -0.85, 0.85, c.woodHi)); P.push(box(-1.18, 1.18, 0.34, 0.56, -0.85, -0.75, c.woodHi), box(-1.18, 1.18, 0.34, 0.74, 0.75, 0.85, c.woodHi));
  const X = 0.95, Z = 0.58, y0 = 0.34, y1 = 1.82; P.push(box(-X, X, y0, y1, -Z, Z, kraft), box(-X - 0.012, X + 0.012, y1 - 0.24, y1 + 0.012, -Z - 0.012, Z + 0.012, kraftLo));
  const tx = -0.28, ty = 1.2; P.push(box(tx - 0.045, tx + 0.045, y0, y1 + 0.05, -Z - 0.05, Z + 0.05, twine), box(-X - 0.05, X + 0.05, ty - 0.045, ty + 0.045, -Z - 0.05, Z + 0.05, twine)); // the twine, round it both ways
  P.push(at(cylZ(0.21, 0.09, c.red, 18), tx, ty, -Z - 0.09), at(cylZ(0.12, 0.03, M('paint', { colour: '#d86a50', fill: 0.16 }), 14), tx, ty, -Z - 0.14)); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 6, 16), twine); b.rotation.set(0.3, s * 0.5, 0); P.push(at(b, tx + s * 0.17, y1 + 0.15, 0)); } // the seal, the bow
  P.push(box(0.02, 0.82, 0.68, 1.08, -Z - 0.03, -Z, c.cream), box(0.1, 0.52, 0.94, 0.99, -Z - 0.04, -Z - 0.03, c.navy), box(0.1, 0.7, 0.84, 0.89, -Z - 0.04, -Z - 0.03, c.navy), box(0.1, 0.4, 0.74, 0.79, -Z - 0.04, -Z - 0.03, c.navy), box(0.5, 0.82, 1.36, 1.66, -Z - 0.03, -Z, c.blue), box(0.56, 0.76, 1.42, 1.6, -Z - 0.04, -Z - 0.03, c.blueHi));
  return group(P);
});

// TLS: the 2D drawing's brass cipher cylinder lying in its cradle, three notched rings that turn by themselves until they agree.
def('net-cipher', 'Cipher cylinder', 'TLS Cipher Drum', 'A brass cylinder with three rings of notches in a cradle. The rings turn until both ends agree on a setting, and what is said after that only the two of them can read.', ({ M }) => {
  const c = pal(M), Y = 1.2, P = [box(-1.4, 1.4, 0, 0.16, -0.6, 0.6, c.woodLo), box(-1.32, 1.32, 0.16, 0.26, -0.52, 0.52, c.wood)];
  for (const s of [-1, 1]) { const f = flat([[-0.5, 0.26], [0.5, 0.26], [0.36, Y - 0.1], [0.24, Y - 0.1], [0, Y - 0.32], [-0.24, Y - 0.1], [-0.36, Y - 0.1]], -0.07, 0.07, c.woodHi); f.rotation.y = PI / 2; f.position.x = s * 1.08; P.push(f, at(cylX(0.34, 0.2, c.brass, 24), s * 1.08, Y, 0), at(cylX(0.44, 0.1, c.brassHi, 24), s * 1.24, Y, 0), at(cylX(0.12, 0.2, c.iron, 14), s * 1.36, Y, 0)); }
  P.push(at(cylX(0.4, 1.96, c.brass, 24), 0, Y, 0)); const rings = [-0.6, 0, 0.6].map((x, i) => { const g = new THREE.Group(); g.add(cylX(0.62, 0.42, [c.blue, c.cream, c.red][i], 28)); for (const s of [-1, 1]) g.add(at(cylX(0.66, 0.06, c.brassHi, 28), s * 0.21, 0, 0));
    for (let k = 0; k < 10; k++) { const n = new THREE.Group(), w = [0.13, 0.08, 0.13, 0.05, 0.1][k % 5]; n.add(box(-w, w, 0.6, 0.66, -0.05, 0.05, i === 1 ? c.navy : c.cream)); n.rotation.x = (k / 10) * 2 * PI; g.add(n); } at(g, x, Y, 0); P.push(g); return g; });
  P.push(box(-1.0, 1.0, Y + 0.72, Y + 0.8, -0.06, 0.06, c.iron)); for (const s of [-1, 1]) P.push(box(s * 0.98 - 0.05, s * 0.98 + 0.05, Y + 0.3, Y + 0.8, -0.05, 0.05, c.iron)); // the reading bar
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 6), u = t - n * 6; rings.forEach((g, i) => { const step = [3, -4, 5][i]; g.rotation.x = 0.94 + (n * step + step * smooth(0.4 + i * 0.5, 2.2 + i * 0.7, u)) * (PI / 5); }); } };
});

// The gateway: the 2D drawing's navy box with a cream front, a row of amber and green lamps, two upright aerials.
def('net-router', 'Router on its stand', 'Default Gateway', 'A router as big as a trunk, two aerials up. Whatever has no better way to go is sent here first, and its lamps blink for each thing that passes.', ({ M }) => {
  const c = pal(M), P = [], X = 1.35, y0 = 0.5, y1 = 1.4, Z = 0.55; for (const x of [-1.05, 1.05]) P.push(box(x - 0.12, x + 0.12, 0, y0, -0.42, 0.42, c.woodLo)); P.push(box(-1.2, 1.2, 0.14, 0.24, -0.06, 0.06, c.wood), box(-X - 0.08, X + 0.08, y0 - 0.1, y0, -Z - 0.06, Z + 0.06, c.wood));
  P.push(box(-X, X, y0, y1, -Z, Z, c.navy), box(-X - 0.05, X + 0.05, y1, y1 + 0.08, -Z - 0.05, Z + 0.05, c.navyHi), box(-X + 0.1, X - 0.1, y0 + 0.1, y1 - 0.1, -Z - 0.05, -Z, c.cream));
  for (let k = 0; k < 5; k++) P.push(box(0.42 + k * 0.15, 0.49 + k * 0.15, y0 + 0.22, y1 - 0.22, -Z - 0.07, -Z - 0.05, c.navy)); // the grille
  for (const s of [-1, 1]) { const g = group(at(cylY(0.1, 0.18, c.iron, 12), 0, 0.09, 0), rod([0, 0.15, 0], [0, 1.45, 0], 0.075, c.iron, 10, 0.055), at(ball(0.07, c.iron), 0, 1.45, 0)); g.rotation.z = -s * 0.1; P.push(at(g, s * 1.1, y1 + 0.08, 0.25)); }
  const lamp = (x, band, col, em) => { const on = at(cylZ(0.085, 0.05, M(band, { colour: col, emissive: em }), 14), x, y0 + 0.45, -Z - 0.07), off = at(cylZ(0.085, 0.05, c.creamLo, 14), x, y0 + 0.45, -Z - 0.07); P.push(on, off, at(cylZ(0.12, 0.02, c.navy, 16), x, y0 + 0.45, -Z - 0.055)); return (v) => { on.visible = v; off.visible = !v; }; };
  const L = [0, 1, 2, 3, 4].map((k) => lamp(-1.02 + k * 0.27, k % 2 ? 'paint' : 'green', k % 2 ? '#e89a28' : '#3cb870', k % 2 ? '#8a4c08' : '#0c6c34'));
  return { obj: group(P), tick: (t) => L.forEach((f, k) => f(k === 0 || Math.sin(t * (5 + k * 2.3) + k * 2) + Math.sin(t * 1.7 + k) > -0.2)) };
});

// The undersea trunk: the 2D drawing's blue armoured cable with amber collars and flanged ends, a sawn-off length of it on two chocks, its cut end showing what is inside. Light runs along the fibres.
def('net-cable', 'Length of undersea cable', 'Abyssal Trunkline', 'A sawn-off length of undersea cable on two chocks, as thick as a barrel here. Steel and tar on the outside; at the heart of it a few threads of glass, and the light in them is nearly all the internet.', ({ M }) => {
  const c = pal(M), Y = 0.92, r = 0.56, P = [], fib = ['#ff8a5c', '#ffe08a', '#7ce8b0', '#8ad4ff', '#ffd0e0', '#f8f4e8'], glass = fib.map((h, i) => M(i === 2 ? 'green' : 'paint', { colour: h, emissive: h })); 
  for (const x of [-0.95, 0.95]) P.push(box(x - 0.16, x + 0.16, 0, 0.24, -0.72, 0.72, c.woodLo), ...[-1, 1].map((s) => { const w = flat([[s * 0.72, 0.24], [s * 0.32, 0.24], [s * 0.66, 0.66]], -0.14, 0.14, c.woodHi); w.rotation.y = PI / 2; w.position.x = x; return w; }));
  P.push(at(cylX(r, 2.9, c.blue, 28), 0, Y, 0)); for (let k = 0; k < 4; k++) P.push(at(cylX(r + 0.075, 0.2, c.amber, 28), -0.95 + k * 0.62, Y, 0)); P.push(at(cylX(r + 0.13, 0.14, c.navy, 28), 1.42, Y, 0), at(cylX(r + 0.09, 0.1, c.navyHi, 28), 1.28, Y, 0));
  // the cut end, at the left: the armour's steel wires, copper, and the glass, each standing a little further out
  P.push(at(cylX(r + 0.06, 0.12, c.navy, 28), -1.44, Y, 0), at(cylX(0.4, 0.3, c.iron, 22), -1.6, Y, 0)); for (let k = 0; k < 14; k++) { const a = (k / 14) * 2 * PI; P.push(at(cylX(0.055, 0.36, c.steel, 8), -1.62, Y + Math.cos(a) * 0.4, Math.sin(a) * 0.4)); }
  P.push(at(cylX(0.29, 0.5, M('wood', { colour: '#b0602c', fill: 0.2 }), 20), -1.72, Y, 0), at(cylX(0.2, 0.6, c.dark, 18), -1.78, Y, 0)); const tips = fib.map((_, k) => { const a = (k / 6) * 2 * PI, y = Y + Math.cos(a) * 0.12, z = Math.sin(a) * 0.12, tip = at(ball(0.065, glass[k]), -2.28, y + Math.cos(a) * 0.1, z + Math.sin(a) * 0.1); P.push(rod([-2.0, y, z], [-2.28, y + Math.cos(a) * 0.1, z + Math.sin(a) * 0.1], 0.04, glass[k], 6), tip); return tip; });
  return { obj: group(P), tick: (t) => tips.forEach((m, k) => m.scale.setScalar(1 + 0.7 * Math.max(0, Math.sin(t * 5 - k * 1.05)))) };
});

// The exchange: the 2D drawing's framed switchboard, a blue bar on top, four bays with a lamp each; cords hang from bay to bay. The lamp that is lit goes along the bays.
def('net-ixp', 'Switchboard with four bays', 'Peering Exchange', 'A switchboard with four bays, a cord from each to the others. Networks that would have to pay to reach each other the long way round meet in one room instead.', ({ M }) => {
  const c = pal(M), W = 1.75, H = 2.6, P = [box(-W, W, 0.14, H, -0.12, 0.3, c.navy), box(-W + 0.1, W - 0.1, 0.3, H - 0.46, -0.16, -0.12, c.cream), box(-W - 0.06, W + 0.06, H - 0.4, H, -0.2, 0.34, c.blue), box(-W - 0.1, W + 0.1, H, H + 0.09, -0.24, 0.38, c.blueHi)], on = M('green', { colour: '#74f0a8', emissive: '#28b468' });
  for (const x of [-W + 0.2, W - 0.2]) P.push(box(x - 0.14, x + 0.14, 0, 0.16, -0.5, 0.6, c.iron)); P.push(box(-1.5, -0.4, H - 0.26, H - 0.14, -0.22, -0.2, c.cream));
  const X = [-1.21, -0.405, 0.405, 1.21], lamps = X.map((x, i) => { P.push(box(x - 0.33, x + 0.33, 0.42, H - 0.56, -0.2, -0.16, c.blueHi), box(x - 0.27, x + 0.27, H - 0.88, H - 0.64, -0.23, -0.2, c.navy)); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) P.push(at(cylZ(0.055, 0.05, c.dark, 10), x + (q - 1) * 0.19, 1.52 - r * 0.28, -0.215)); const l = at(cylZ(0.075, 0.05, on, 12), x - 0.12, H - 0.76, -0.25), d = at(cylZ(0.075, 0.05, c.green, 12), x - 0.12, H - 0.76, -0.25); P.push(l, d); return [l, d]; });
  const cord = (a, b, y0, y1, m) => { const s = 0.42; P.push(rope([[a, y0, -0.24], [a, y0 - 0.03, -0.36], [(a + b) / 2, Math.min(y0, y1) - s, -0.44], [b, y1 - 0.03, -0.36], [b, y1, -0.24]], 0.045, m), at(cylZ(0.07, 0.12, c.brassHi, 10), a, y0, -0.27), at(cylZ(0.07, 0.12, c.brassHi, 10), b, y1, -0.27)); };
  cord(X[0], X[1] + 0.19, 1.52, 1.24, c.red); cord(X[1] - 0.19, X[3] - 0.19, 1.52, 1.52, c.amber); cord(X[2], X[3] + 0.19, 0.96, 1.24, c.green);
  return { obj: group(P), tick: (t) => { const k = Math.floor(t * 1.6) % 4; lamps.forEach(([l, d], i) => { l.visible = i === k; d.visible = i !== k; }); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. The switchboard and the cable are the widest: only the terrace has room for them.
const SMALL = ['net-signpost', 'net-rolodex', 'net-milestone', 'net-parcel', 'net-cipher', 'net-router'], WIDE = ['net-ixp', 'net-cable'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'hut', mount: 'floor', at: [-2.75, 0.39, 7.7], yaw: 10, scale: 0.74, label: 'on the ledge, right of the hut', only: SMALL },
  { id: 'terrace', mount: 'floor', at: [7.45, 0.63, 14.4], yaw: -8, scale: 0.94, label: 'on the terrace, right of the dish', only: [...WIDE, 'net-router', 'net-cipher'] },
  { id: 'end', mount: 'floor', at: [11.2, 0.63, 14.2], yaw: -14, scale: 0.86, label: 'at the terrace\u2019s far end', only: ['net-signpost', 'net-rolodex', 'net-milestone', 'net-parcel'] },
  { id: 'near', mount: 'floor', at: [1.9, 0.3, 6.6], yaw: -10, label: 'on the ledge, right of the middle', mix: false, prefer: [...SMALL, ...WIDE] },
];
}
