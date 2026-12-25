// Libraries' props as three.js objects in the long room (libraries/y-3t). The game's own prop types (src/layers/libraries.ts, their Field Manual entries),
// each the same thing as its 2D drawing, built as furniture of an old library and big enough to be read (owner: "props should never grow tiny, when too
// small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24). Dull brass, aged parchment and pale glass, so
// that they show against the crimson books and none outshines a critter (coordinator, 2026-12-24); the globe's sea is a faded green.
// The shot: eye 1.62 m at x 0, z 0; screen x = 200 + 130 x / z, y = 108 + 130 (1.62 - y) / z. Galleries' fronts x +-3.33, underside y 3.2, rail top 3.96;
// piers' fronts x +-3.735; the ladder runs at the right, z 5.6 to 11.8, x 2.4 to 3.6. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'libraries/y-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 14) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 20) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const ring = (r, w, m, seg = 40, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, seg, arc), m);
const flat = (pts, z0, z1, m) => { // a flat outline made solid from z0 to z1
  const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ wood: M('wood', { colour: '#8c4c24', fill: 0.22 }), woodHi: M('wood', { colour: '#a86838', fill: 0.22 }), woodLo: M('wood', { colour: '#5c2c14' }), brass: M('brass', { colour: '#a87c34', fill: 0.22 }), brassLo: M('brass', { colour: '#6c4a1c', fill: 0.15 }),
  paper: M('paper', { colour: '#b89e70', fill: 0.22 }), paperLo: M('paper', { colour: '#8c744c', fill: 0.18 }), ink: M('iron', { colour: '#2c2622', fill: 0.1 }), iron: M('iron', { colour: '#5c5450' }), steel: M('iron', { colour: '#8c827a', fill: 0.22 }),
  red: M('leather', { colour: '#94342a', fill: 0.28 }), redHi: M('leather', { colour: '#b85440', fill: 0.28 }), redLo: M('leather', { colour: '#5c1c14' }) });
const def = (id, name, game, mount, how, build) => P3.def(id, { layer: 'libraries', name, game, mount, how, build });

// Locales: the 2D drawing's blue and green globe in its brass meridian, on a stepped wooden stand. The ball turns on its leaning axis.
def('lib-globe', 'Globe in a brass ring', 'Locale Globe', 'floor', 'A reading-room globe in a brass ring on a wooden stand, turning slowly. Every country on it writes its dates another way.', ({ M }) => {
  const c = pal(M), sea = M('green', { colour: '#2c5448', fill: 0.22 }), land = M('paper', { colour: '#a08a5c', fill: 0.2 }), P = [], r = 0.52, cy = 1.12;
  P.push(at(cylY(0.44, 0.1, c.woodLo, 24), 0, 0.05, 0), at(cylY(0.35, 0.1, c.woodHi, 24), 0, 0.15, 0), at(lathe([[0.2, 0], [0.1, 0.07], [0.075, 0.13], [0.13, 0.19], [0.07, 0.25], [0.09, 0.34]], c.wood), 0, 0.2, 0));
  // the lands: the sphere's own triangles where there is land, a little proud of the sea
  const BLOBS = [[-1.9, 0.75, 0.55, 0.38], [-1.45, 0.35, 0.28, 0.3], [-1.05, -0.35, 0.32, 0.55], [0.25, 0.85, 0.4, 0.28], [0.35, 0.1, 0.42, 0.42], [0.5, -0.4, 0.22, 0.34], [1.4, 0.8, 0.85, 0.36], [1.35, 0.3, 0.28, 0.32], [2.35, -0.45, 0.36, 0.22]];
  const lit = (a, b) => BLOBS.some(([x, y, w, h]) => { const d = mod(a - x + PI, 2 * PI) - PI; return (d / w) ** 2 + ((b - y) / h) ** 2 < 1; });
  const g0 = new THREE.SphereGeometry(r + 0.014, 48, 28).toNonIndexed(), p = g0.attributes.position, keep = [];
  for (let i = 0; i < p.count; i += 3) { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += p.getX(i + k); y += p.getY(i + k); z += p.getZ(i + k); } if (lit(Math.atan2(x, z), Math.asin(y / Math.hypot(x, y, z)))) for (let k = 0; k < 3; k++) keep.push(p.getX(i + k), p.getY(i + k), p.getZ(i + k)); }
  const g1 = new THREE.BufferGeometry(); g1.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3)); g1.computeVertexNormals();
  const turn = group(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), sea), new THREE.Mesh(g1, land)), tilt = group(turn, ring(r + 0.085, 0.036, c.brass));
  for (const s of [-1, 1]) tilt.add(at(cylY(0.03, 0.12, c.brass, 8), 0, s * (r + 0.045), 0), at(ball(0.055, c.brass), 0, s * (r + 0.13), 0));
  tilt.rotation.z = -0.41; P.push(at(tilt, 0, cy, 0));
  return { obj: group(P), tick: (t) => { turn.rotation.y = t * 0.35; } };
});

// The manual pages: the 2D drawing's pedestal lectern with an open book, two blocks of text on its pages.
def('lib-lectern', 'Lectern with an open book', 'Manpage Lectern', 'floor', 'A wooden lectern with the great manual open on it. Every page begins with a name and ends with see also.', ({ M }) => {
  const c = pal(M), P = [], D = group();
  P.push(box(-0.4, 0.4, 0, 0.1, -0.32, 0.32, c.woodLo), box(-0.3, 0.3, 0.1, 0.18, -0.24, 0.24, c.wood), at(lathe([[0.17, 0], [0.12, 0.08], [0.09, 0.2], [0.13, 0.42], [0.09, 0.66], [0.16, 0.82]], c.woodHi), 0, 0.18, 0));
  // the desk, drawn standing up and then leaned back; its ledge holds the book
  D.add(box(-0.62, 0.62, 0, 0.82, 0, 0.07, c.wood), box(-0.66, 0.66, -0.05, 0.03, -0.17, 0.07, c.woodHi), box(-0.57, 0.57, 0.03, 0.75, -0.045, 0, c.red));
  for (const s of [-1, 1]) { // each half of the book: high beside the gutter, low at the edge, its text in lines
    const H = group(flat([[0, 0], [0, 0.05], [0.12, 0.09], [0.3, 0.08], [0.52, 0.03], [0.52, 0]].map(([x, y]) => [s * x, y]), -0.35, 0.33, c.paper)); H.rotation.x = PI / 2; at(H, 0, 0.4, -0.045); D.add(H);
    for (let k = 0; k < 5; k++) if (k !== 1) { const w = k === 4 ? 0.2 : 0.34, x0 = s < 0 ? -0.44 : 0.09; D.add(box(x0, x0 + w, 0.6 - k * 0.115, 0.645 - k * 0.115, -0.142, -0.07, c.iron)); }
  }
  D.add(box(-0.025, 0.025, -0.13, 0.7, -0.19, -0.13, c.redHi)); // the ribbon
  D.rotation.x = -0.62; P.push(at(D, 0, 0.98, -0.2));
  return group(P);
});

// The binary interface: the 2D drawing's folded parchment under a round crimson seal with a raised ring; here hung up as a charter.
def('lib-abi-seal', 'Charter with a great seal', 'ABI Wax Seal', 'hang', 'A parchment hung on two cords, and from it a round seal of red wax as big as a plate. As long as the seal is whole, nobody may change the order of the arguments.', ({ M }) => {
  const c = pal(M), P = [], G = group();
  for (const s of [-1, 1]) P.push(rod([0, 0, 0], [s * 0.42, -0.26, 0], 0.014, c.brassLo));
  P.push(at(ball(0.05, c.brass), 0, -0.03, 0), at(cylX(0.035, 1.08, c.wood), 0, -0.27, 0)); for (const s of [-1, 1]) P.push(at(ball(0.06, c.brass), s * 0.55, -0.27, 0));
  P.push(box(-0.45, 0.45, -0.92, -0.24, -0.045, -0.02, c.paper), box(-0.47, 0.47, -0.96, -0.82, -0.075, -0.01, c.paperLo)); // the sheet, its folded foot
  P.push(box(-0.36, -0.2, -0.46, -0.32, -0.056, -0.045, c.red)); [[-0.14, 0.36, -0.36], [-0.14, 0.3, -0.45], [-0.36, 0.36, -0.55], [-0.36, 0.36, -0.64], [-0.36, 0.12, -0.73]].forEach(([a, b, y]) => P.push(box(a, b, y - 0.02, y + 0.02, -0.056, -0.045, c.iron)));
  for (const s of [-1, 1]) { const b = box(-0.045, 0.045, -0.4, 0, -0.012, 0.012, c.redHi); b.rotation.z = s * 0.12; G.add(b); }
  G.add(at(cylZ(0.27, 0.08, c.red, 28), 0, -0.36, -0.03), at(ring(0.2, 0.028, c.redHi, 28), 0, -0.36, -0.075), at(cylZ(0.09, 0.04, c.redHi, 6), 0, -0.36, -0.08)); P.push(at(G, 0, -0.9, -0.09));
  return { obj: group(P), tick: (t) => { G.rotation.z = 0.07 * Math.sin(t * 1.3); } };
});

// The balanced tree: the 2D drawing's brass balance, two brown pans on grey chains. It tips, and rights itself.
def('lib-scales', 'Balance that rights itself', 'AVL Balance', 'hang', 'A brass balance with a wooden pan on each side. Now and then one side grows heavy; it tips by one, no more, and rights itself.', ({ M }) => {
  const c = { ...pal(M), brass: M('brass', { colour: '#c49440', fill: 0.3 }) }, P = [], B = group(), L = 0.52, y0 = -0.34;
  P.push(rod([0, 0, 0], [0, y0 + 0.1, 0], 0.022, c.brassLo), box(-0.035, 0.035, y0 - 0.12, y0 + 0.14, -0.07, -0.045, c.brass), box(-0.035, 0.035, y0 - 0.12, y0 + 0.14, 0.045, 0.07, c.brass), box(-0.035, 0.035, y0 + 0.1, y0 + 0.14, -0.07, 0.07, c.brass), at(cylZ(0.05, 0.17, c.brassLo, 12), 0, y0, 0)); // the fork it hangs in
  B.add(flat([[-L, -0.025], [0, -0.055], [L, -0.025], [L, 0.03], [0, 0.075], [-L, 0.03]], -0.03, 0.03, c.brass), box(-0.018, 0.018, -0.3, -0.04, -0.015, 0.015, c.brass)); at(B, 0, y0, 0); P.push(B);
  const pans = [-1, 1].map((s) => { const p = group(at(ball(0.05, c.brass), 0, 0, 0));
    for (let k = 0; k < 3; k++) { const a = (k * 2 * PI) / 3 + PI / 2; p.add(rod([0, 0, 0], [0.24 * Math.cos(a), -0.52, 0.24 * Math.sin(a)], 0.014, c.steel)); }
    p.add(at(lathe([[0, 0], [0.16, 0], [0.28, 0.09], [0.28, 0.12], [0, 0.12]], c.brass, 24), 0, -0.62, 0));
    if (s < 0) p.add(box(-0.13, 0.13, -0.5, -0.4, -0.1, 0.1, c.red), box(-0.1, 0.1, -0.4, -0.32, -0.08, 0.08, c.paper)); else for (const x of [-0.07, 0.07]) p.add(at(cylY(0.055, 0.16, c.steel, 12), x, -0.42, 0)); // two books; two weights
    P.push(p); return [s, p]; });
  const tick = (t) => { const n = Math.floor(t / 7), u = mod(t, 7), a = (mod(n, 2) ? 1 : -1) * 0.2 * smooth(1, 2.2, u) * (1 - smooth(3.2, 3.9, u)) - (mod(n, 2) ? 1 : -1) * 0.05 * Math.sin((u - 3.9) * 4) * (u > 3.9 ? Math.exp(-(u - 3.9) * 1.8) : 0) * (1 - smooth(6, 7, u));
    B.rotation.z = a; for (const [s, p] of pans) p.position.set(s * L * Math.cos(a), y0 + s * L * Math.sin(a), 0); };
  tick(0); return { obj: group(P), tick }; // set once, so that its size is measured with the pans in place
});

// The timer: the 2D drawing's glass in its wooden frame, pale sand above and gold below. In a brass yoke, so it can turn itself over.
def('lib-hourglass', 'Hourglass in a yoke', 'The Hourglass', 'shelf', 'A big hourglass hung in a brass yoke. When the sand has run through it turns itself over, and it is the next one\u2019s turn.', ({ M }) => {
  const c = pal(M), glass = M('iron', { colour: '#a89e92', fill: 0.25 }), sand = M('glow', { colour: '#c47a2c', fill: 0.3 }), P = [], G = group(), N = 9, h = 0.37, cy = 0.62;
  P.push(box(-0.46, 0.46, 0, 0.07, -0.2, 0.2, c.woodLo)); for (const s of [-1, 1]) P.push(box(s * 0.41 - 0.035, s * 0.41 + 0.035, 0.07, cy + 0.07, -0.05, 0.05, c.brass), at(cylX(0.075, 0.08, c.brass, 14), s * 0.44, cy, 0));
  for (const s of [-1, 1]) G.add(at(cylY(0.28, 0.07, c.wood, 24), 0, s * (h + 0.045), 0), at(cylY(0.25, 0.03, c.woodHi, 24), 0, s * (h + 0.095), 0));
  for (const s of [-1, 1]) G.add(at(cylY(0.025, 2 * h + 0.02, c.brass, 8), s * 0.245, 0, 0), at(cylX(0.035, 0.14, c.brass, 10), s * 0.32, 0, 0));
  const rad = (v) => 0.028 + 0.172 * Math.sqrt(Math.sin(Math.min(1, v * 1.12) * PI / 2)) * (1 - 0.12 * smooth(0.8, 1, v)); // the glass's half width, v 0 at the neck, 1 at the plate
  const slice = (s, k, m) => { const a = k / N, b = (k + 1) / N, pts = [[rad(a), a * h], [rad((a + b) / 2), ((a + b) / 2) * h], [rad(b), b * h]]; const q = lathe(pts, m, 20); if (s < 0) q.rotation.x = PI; return q; };
  const S = [1, -1].map((s) => Array.from({ length: N }, (_, k) => { const a = slice(s, k, glass), b = slice(s, k, sand); G.add(a, b); return [a, b]; }));
  P.push(at(G, 0, cy, 0)); const T = 21, TURN = 1.6;
  const tick = (t) => { const u = mod(t, T), f = Math.min(1, u / (T - TURN - 0.6)), left = Math.round((1 - f) * 7); // seven parts of sand; the other two are air
    S[0].forEach(([a, b], k) => { b.visible = k < left; a.visible = !b.visible; }); S[1].forEach(([a, b], k) => { b.visible = N - 1 - k < 7 - left; a.visible = !b.visible; });
    // turning over, the sand slides from the plate to the neck, so that the end is the start again
    const w = smooth(T - TURN, T, u); G.rotation.x = w * PI; if (w > 0.5) S[1].forEach(([a, b], k) => { b.visible = k < 7; a.visible = !b.visible; }); };
  tick(0); return { obj: group(P), tick };
});

// The clerk's ink: the 2D drawing's square dark bottle, its silver collar, and the pale quill resting in the neck.
def('lib-inkwell', 'Ink bottle and quill', 'Archivist\u2019s Inkwell', 'shelf', 'A square bottle of ink with a silver collar, and a goose quill as long as an arm standing in it. The index is still kept by hand.', ({ M }) => {
  const c = pal(M), dark = M('iron', { colour: '#665c55', fill: 0.35 }), P = [];
  P.push(box(-0.36, 0.36, 0, 0.06, -0.28, 0.28, c.brass), box(-0.27, 0.27, 0.06, 0.4, -0.23, 0.23, dark), box(-0.21, 0.21, 0.4, 0.46, -0.17, 0.17, dark), at(cylY(0.14, 0.11, c.steel, 18), 0, 0.51, 0), at(cylY(0.17, 0.04, c.steel, 18), 0, 0.58, 0), at(cylY(0.11, 0.012, c.ink, 16), 0, 0.603, 0));
  P.push(box(-0.19, 0.19, 0.13, 0.33, -0.245, -0.23, c.paper), box(-0.13, 0.13, 0.24, 0.275, -0.255, -0.245, c.iron), box(-0.13, 0.05, 0.175, 0.21, -0.255, -0.245, c.iron)); // its label
  // the quill, drawn upright and leaned to the right: a shaft, and a vane on each side of it with a notch or two
  const Q = group(cylY(0.018, 0.5, c.paperLo, 8), flat([[0, 0.16], [-0.1, 0.27], [-0.13, 0.42], [-0.1, 0.44], [-0.135, 0.5], [-0.12, 0.72], [-0.04, 0.9], [0.03, 0.98], [0.02, 0.6]], -0.012, 0.012, c.paper), flat([[0, 0.16], [0.02, 0.6], [0.03, 0.98], [0.075, 0.8], [0.09, 0.6], [0.06, 0.55], [0.085, 0.48], [0.07, 0.3]], -0.012, 0.012, c.paperLo));
  Q.scale.setScalar(0.82); Q.rotation.z = -0.42; P.push(at(Q, 0.02, 0.62, 0)); return group(P);
});

// The C library: the 2D drawing's dark leather codex, gold clasps at its sides, a cream plate with two bars; here the plate also says C.
def('lib-codex', 'Great book with clasps', 'The Libc Codex', 'shelf', 'A heavy leather book standing on its own foot, locked with two gold clasps, a big C on its cover. Everything else in the hall leans on it.', ({ M }) => {
  const c = pal(M), P = [], B = group(), w = 0.38, h = 0.98;
  B.add(box(-w, w, 0, h, -0.17, -0.12, c.red), box(-w, w, 0, h, 0.12, 0.17, c.red), box(-w, -w + 0.05, 0, h, -0.12, 0.12, c.redLo), box(-w + 0.05, w - 0.04, 0.03, h - 0.03, -0.12, 0.12, c.paper));
  B.add(box(-0.27, 0.27, 0.15, 0.85, -0.185, -0.17, c.brass), box(-0.24, 0.24, 0.18, 0.82, -0.195, -0.185, c.paper)); // the plate in its gilt line
  const C = ring(0.115, 0.034, c.redLo, 20, 1.45 * PI); C.rotation.z = 0.275 * PI; B.add(at(C, 0, 0.61, -0.2), box(-0.17, 0.17, 0.35, 0.395, -0.205, -0.195, c.iron), box(-0.17, 0.09, 0.26, 0.305, -0.205, -0.195, c.iron));
  for (const y of [0.24, 0.74]) B.add(box(0.29, w + 0.03, y - 0.05, y + 0.05, -0.2, -0.17, c.brass), box(w, w + 0.03, y - 0.05, y + 0.05, -0.17, 0.2, c.brass)); // the clasps, round the open side
  for (const y of [0.05, 0.93]) B.add(box(-w - 0.01, -w + 0.09, y - 0.06, y + 0.06, -0.19, -0.17, c.brass)); // corners at the spine
  B.rotation.x = -0.1; P.push(at(B, 0, 0.1, 0.0), box(-0.46, 0.46, 0, 0.07, -0.26, 0.3, c.woodLo), box(-0.46, 0.46, 0.07, 0.14, -0.26, -0.2, c.woodHi)); return group(P);
});

// The autoloader: the 2D drawing's grey book trolley, two rows of coloured books with gold bands, on spoked wheels.
def('lib-cart', 'Book trolley', 'Autoloader Cart', 'floor', 'A grey steel trolley with two rows of books. You name one, and it has already been fetched.', ({ M }) => {
  const c = pal(M), P = [], blue = M('cloth', { colour: '#4a3c78', fill: 0.22 }), green = M('green', { colour: '#346848', fill: 0.22 }), cols = [c.red, c.paper, blue, green, c.redHi, c.woodHi];
  for (const y of [0.3, 0.86]) { P.push(box(-0.8, 0.8, y - 0.05, y, -0.27, 0.27, c.steel), box(-0.8, 0.8, y, y + 0.08, 0.24, 0.27, c.steel), box(-0.8, 0.8, y, y + 0.05, -0.27, -0.245, c.steel)); }
  for (const x of [-0.82, 0.82]) for (const z of [-0.25, 0.25]) P.push(box(x - 0.03, x + 0.03, 0.22, x < 0 ? 1.4 : 1.08, z - 0.03, z + 0.03, c.steel)); P.push(box(-0.85, -0.79, 1.36, 1.43, -0.28, 0.28, c.red), box(0.79, 0.85, 1.02, 1.08, -0.22, 0.22, c.steel));
  [[0.3, 3], [0.86, 8]].forEach(([y, s]) => { let x = -0.76, k = s; while (x < 0.7) { const w = 0.1 + 0.045 * mod(k * 7, 3), H = 0.36 + 0.035 * mod(k * 5, 4), x1 = Math.min(0.76, x + w), m = cols[mod(k * 5 + (k >> 2), 6)];
    P.push(box(x, x1 - 0.012, y, y + H, -0.21, 0.2, m)); if (m !== c.paper) P.push(box(x + 0.004, x1 - 0.016, y + H * 0.68, y + H * 0.8, -0.222, -0.21, c.brass)); x = x1; k++; } });
  for (const x of [-0.6, 0.6]) for (const z of [-0.23, 0.23]) { const f = z < 0 ? -1 : 1, W = group(ring(0.125, 0.03, c.ink, 24), cylZ(0.04, 0.07, c.brass, 10)); for (let k = 0; k < 3; k++) { const b = box(-0.115, 0.115, -0.012, 0.012, -0.012, 0.012, c.steel); b.rotation.z = (k * PI) / 3; W.add(b); } P.push(at(W, x, 0.155, z + f * 0.08), box(x - 0.03, x + 0.03, 0.13, 0.26, z + f * 0.0 - 0.02, z + 0.02, c.iron)); }
  return group(P);
});

// The brackets on the gallery's rails: carved wood, for the props that stand (mount shelf). They are there only when something stands on them.
const BRACKET = [{ id: 'rail-left', s: -1, z: 4.3 }, { id: 'rail-right', s: 1, z: 5.75 }], RAIL = 3.96, OUT = 0.52, PLINTH = 0.1; // PLINTH: a block under the prop, or the bracket's edge would hide its foot from below
P3.after.push(({ vid, scene, kit, shown }) => {
  if (vid !== VID) return;
  const B = (scene.userData.libBrackets ??= Object.fromEntries(BRACKET.map(({ id, s, z }) => { const m = (n, col) => kit.K.mat(kit.PAL.band(n), col), top = m('wood', '#a05828'), low = m('wood', '#5c2c14'), gilt = m('brass', '#b88428');
    const x = (a) => s * (3.33 - a), bx = (a, b, y0, y1, z0, z1, q) => box(Math.min(x(a), x(b)), Math.max(x(a), x(b)), y0, y1, z0, z1, q);
    const g = group(bx(-0.1, OUT, RAIL, RAIL + 0.06, z - 0.5, z + 0.5, top), bx(0, OUT - 0.05, RAIL - 0.05, RAIL, z - 0.45, z + 0.45, gilt), bx(-0.04, OUT - 0.03, RAIL + 0.06, RAIL + 0.06 + PLINTH, z - 0.38, z + 0.38, low));
    for (const q of [z - 0.3, z + 0.3]) g.add(flat([[x(0), RAIL - 0.05], [x(OUT - 0.1), RAIL - 0.05], [x(OUT - 0.14), RAIL - 0.16], [x(0.2), RAIL - 0.34], [x(0.1), RAIL - 0.6], [x(0), RAIL - 0.64]], q - 0.05, q + 0.05, low));
    g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(g); return [id, g]; })));
  const on = new Set(Object.values(shown).flat().map((s) => s?.id)); for (const [id, g] of Object.entries(B)) g.visible = on.has(id);
});

// Joined into the one P3.seat call of this version (libraries.critters.js). In the mix each seat is filled in this order.
const SHELF = ['lib-hourglass', 'lib-inkwell', 'lib-codex'], HANG = ['lib-scales', 'lib-abi-seal'], TOP = RAIL + 0.06 + PLINTH;
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'rail-left', mount: 'shelf', at: [-3.08, TOP, 4.3], yaw: 28, scale: 0.75, label: 'on a bracket at the left gallery\u2019s rail', only: ['lib-hourglass', 'lib-codex'], prefer: ['lib-hourglass', 'lib-codex'] },
  { id: 'rail-right', mount: 'shelf', at: [3.08, TOP, 5.75], yaw: -24, scale: 0.9, label: 'on a bracket at the right gallery\u2019s rail', only: SHELF, prefer: ['lib-inkwell'] },
  { id: 'gallery', mount: 'hang', at: [-3.6, 3.2, 3.3], yaw: 34, scale: 0.7, label: 'hung under the left gallery, over the table', only: HANG, prefer: HANG },
  { id: 'runner', mount: 'floor', at: [0.8, 0, 11], yaw: -10, scale: 1.3, label: 'farther down the hall, right of the runner', only: ['lib-lectern', 'lib-globe', 'lib-cart'] },
  // seen alone only: nearer, on the open boards
  { id: 'near', mount: 'floor', at: [1.1, 0, 4.2], yaw: -16, scale: 0.95, label: 'on the boards before you', mix: false, prefer: ['lib-cart', 'lib-globe', 'lib-lectern'] },
];
}
