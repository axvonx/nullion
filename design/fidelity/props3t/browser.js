// Browser's props as three.js objects on the market square of the mountain town (browser/y3t, the terraces shot). The game's own prop types (src/layers/browser.ts, their Field Manual entries), each the same
// thing as its 2D drawing, built as large as market furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face
// (owner, 2026-12-24). Painted wood, cream, brass and awning colours, a step quieter than the critters that stand before them. The cookie, which the cookie mouse comes for, and the endless roll are in browser.play.js.
// The shot: eye 1.7 m at x 0, z -17; screen x = 150 + 92 x / (z + 17), y = 90 + 92 (1.7 - y) / (z + 17). The paving's top is at 0.06, puddles at x 6 to 7.8, z -12.4 to -11.6 and x -1.4 to 0.4, z -9.8 to -9.2;
// crates at x -6, 7 and -12.5, z -8.4, and at 12, z -13.6; the tent's front at z -8.2, x -23 to -9; the fountain at x -1, z -5.4; stalls from z -3.6. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'browser/y3t', PI = Math.PI;
// the scene hands its props its ramps by colour; M() here also takes the bands that hold several colours
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= { paint: SCENES[VID].ramps.wash, metal: SCENES[VID].ramps.iron, produce: SCENES[VID].ramps.grn }), ...kit.R } } : kit);

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ wood: M('wood', { colour: '#8a5a34', fill: 0.18 }), woodHi: M('wood', { colour: '#b88650', fill: 0.18 }), woodLo: M('wood', { colour: '#4c3020' }), cream: M('paint', { colour: '#c8bea4', fill: 0.14 }), creamLo: M('paint', { colour: '#9c927a', fill: 0.12 }),
  red: M('paint', { colour: '#9c3a32', fill: 0.12 }), blue: M('paint', { colour: '#3c5f94', fill: 0.14 }), blueHi: M('paint', { colour: '#6a90bc', fill: 0.14 }), green: M('paint', { colour: '#3c7a56', fill: 0.14 }), yellow: M('paint', { colour: '#b48c3c', fill: 0.12 }),
  iron: M('metal', { colour: '#4a525c', fill: 0.18 }), steel: M('metal', { colour: '#7a858f', fill: 0.12 }), steelHi: M('metal', { colour: '#98a2ac', fill: 0.12 }), brass: M('gold', { colour: '#b8862c', fill: 0.2 }), dark: M('glass', { colour: '#1c1e2a', fill: 0.1 }), slate: M('slate', { colour: '#3c485e', fill: 0.2 }), slateHi: M('slate', { colour: '#66768e', fill: 0.2 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'browser', name, game, mount: 'floor', how, build });

// The viewport: the 2D drawing's framed window, its bar with a white tab, a blue picture over lines of text, a side column. The page moves up behind the frame, so only what is above the fold shows.
def('br-viewport', 'Page in a window frame', 'Above the Fold', 'A browser window as a big board on two posts. The page slides up behind its frame a little at a time: what you see without scrolling is above the fold, the rest waits below.', ({ M }) => {
  const c = pal(M), W = 1.75, y0 = 0.75, y1 = 3.15, P = [], line = M('slate', { colour: '#7c8aa0', fill: 0.2 }), navy = M('slate', { colour: '#2e3a56', fill: 0.2 }), sun = M('paint', { colour: '#e8c84c', fill: 0.3 });
  for (const x of [-1.25, 1.25]) P.push(box(x - 0.09, x + 0.09, 0, y1 - 0.2, 0.1, 0.3, c.wood), box(x - 0.22, x + 0.22, 0, 0.1, -0.25, 0.7, c.woodLo));
  P.push(box(-W + 0.1, W - 0.1, y0 + 0.1, y1 - 0.3, 0, 0.1, c.cream)); // the paper
  // the frame stands proud of the page, so what slides goes behind it
  P.push(box(-W, W, y1 - 0.42, y1, -0.2, 0.12, navy), box(-W, W, y0, y0 + 0.16, -0.2, 0.12, navy), box(-W, -W + 0.12, y0 + 0.16, y1 - 0.42, -0.2, 0.12, navy), box(W - 0.12, W, y0 + 0.16, y1 - 0.42, -0.2, 0.12, navy));
  [c.red, c.yellow, c.green].forEach((m, i) => P.push(at(cylZ(0.075, 0.06, m, 12), -W + 0.22 + i * 0.22, y1 - 0.21, -0.22)));
  P.push(flat([[-0.95, y1 - 0.42], [-0.87, y1 - 0.1], [-0.2, y1 - 0.1], [-0.12, y1 - 0.42]], -0.23, -0.2, c.cream), box(0.05, W - 0.2, y1 - 0.3, y1 - 0.12, -0.23, -0.2, c.slateHi)); // its tab, the address
  P.push(box(0.72, 1.3, y0 + 0.16, y1 - 0.42, -0.02, 0, c.creamLo), box(W - 0.32, W - 0.12, y0 + 0.16, y1 - 0.42, -0.06, 0, c.slateHi)); // the side column, the scrollbar's track
  const thumb = box(W - 0.29, W - 0.15, 0, 0.5, -0.1, -0.06, navy); P.push(thumb);
  // the page: a picture, five lines, a second picture, five lines; 3.4 m long, and it begins again
  const LONG = 3.4, rows = [], pic = (y, m) => rows.push([group(box(-1.5, 0.6, 0, 0.72, -0.05, 0, m), at(cylZ(0.13, 0.03, sun, 14), 0.22, 0.5, -0.06), flat([[-1.5, 0], [-0.95, 0.42], [-0.6, 0.18], [-0.3, 0.34], [0.2, 0]], -0.075, -0.05, c.green)), y, 0.72]);
  pic(0, c.blueHi); for (const [k, w] of [1.9, 1.6, 2.0, 1.2, 1.75].entries()) rows.push([box(-1.45, -1.45 + w, 0, 0.09, -0.04, 0, line), 0.86 + k * 0.17, 0.09]);
  pic(1.75, c.blue); for (const [k, w] of [2.0, 1.5, 1.85, 1.3].entries()) rows.push([box(-1.45, -1.45 + w, 0, 0.09, -0.04, 0, line), 2.61 + k * 0.17, 0.09]);
  for (const [g] of rows) { P.push(g); g.traverse((m) => { m.userData.noShadow = true; }); } P[4].userData.noShadow = true; // no shadow of the frame across the page
  return { obj: group(P), tick: (t) => { const u = t / 5, n = Math.floor(u), s = (n + smooth(0.62, 1, u - n)) * (LONG / 4), top = y1 - 0.44, low = y0 + 0.1;
    for (const [g, y, h] of rows) { const b = top - h - mod(y - s + 0.8, LONG) + 0.8; g.position.y = b; g.visible = b + h > low + 0.02 && b < top + 0.02 && b + h < y1 - 0.02 + (h < 0.2 ? 0 : 0.3); g.scale.y = 1; if (b < low) { const k = (b + h - low) / h; g.scale.y = Math.max(0.02, k); g.position.y = low; } else if (b + h > y1 - 0.04) { g.scale.y = Math.max(0.02, (y1 - 0.04 - b) / h); } }
    thumb.position.y = y0 + 0.2 + (1 - mod(s, LONG) / LONG) * 1.05; } };
});

// The DOM tree: the 2D drawing's gnarled bonsai in a squat pot on four feet, three clipped pads, a paper tag on each branch.
def('br-dom-bonsai', 'Bonsai with name tags', 'DOM Bonsai', 'A gnarled bonsai in a squat pot, clipped into flat pads, a paper tag on every branch. A page is a tree too: each part hangs from the part that holds it.', ({ M }) => {
  const c = pal(M), P = [], pot = M('tile', { colour: '#6e4034', fill: 0.08 }), rim = M('tile', { colour: '#8e5e46', fill: 0.08 }), soil = M('wood', { colour: '#3a281c' }), bark = M('wood', { colour: '#6e4a30', fill: 0.16 }), leaf = M('pine', { colour: '#4c8a50', fill: 0.22 }), leafHi = M('pine', { colour: '#7cb464', fill: 0.22 }), ink = c.slate;
  for (const x of [-0.62, 0.62]) for (const z of [-0.34, 0.34]) P.push(box(x - 0.12, x + 0.12, 0, 0.16, z - 0.1, z + 0.1, pot));
  P.push(flat([[-0.78, 0.14], [0.78, 0.14], [0.94, 0.62], [-0.94, 0.62]], -0.5, 0.5, pot), box(-1.0, 1.0, 0.6, 0.74, -0.57, 0.57, rim), box(-0.88, 0.88, 0.74, 0.77, -0.46, 0.46, soil));
  // trunk and branches: each piece begins where the last one ended
  const T = [[-0.05, 0.72, 0], [0.16, 1.12, 0], [-0.1, 1.5, 0.02], [0.08, 1.95, 0]];
  T.slice(1).forEach((q, i) => P.push(rod(T[i], q, 0.15 - i * 0.03, bark, 9, 0.12 - i * 0.03), at(ball(0.122 - i * 0.03, bark), ...q)));
  P.push(rod([0.14, 1.1, 0], [0.82, 1.42, -0.05], 0.065, bark), rod([-0.08, 1.48, 0], [-0.82, 1.72, -0.04], 0.06, bark));
  const pad = (x, y, z, r) => { for (const [dx, dy, dz, q, m] of [[0, 0, 0, 1, leaf], [-0.42, -0.02, 0.05, 0.62, leaf], [0.42, -0.03, -0.04, 0.64, leaf], [0.02, 0.1, -0.02, 0.72, leafHi]]) { const b = at(ball(r * q, m), x + dx * r * 1.5, y + dy * r * 1.4, z + dz); b.scale.set(1.25, 0.55, 0.95); P.push(b); } };
  pad(0.86, 1.56, -0.05, 0.4); pad(-0.86, 1.86, -0.04, 0.42); pad(0.08, 2.16, 0, 0.5);
  const tags = [[0.55, 1.29, -0.12], [1.14, 1.42, -0.12], [-0.52, 1.6, -0.12], [-1.1, 1.72, -0.12]].map(([x, y, z], i) => { const g = at(group(rod([0, 0, 0], [0, -0.16, 0], 0.014, ink, 5), box(-0.13, 0.13, -0.36, -0.14, -0.012, 0.012, c.cream), box(-0.08, 0.08, -0.22, -0.19, -0.02, -0.012, i % 2 ? c.blue : c.red), box(-0.08, 0.03, -0.3, -0.27, -0.02, -0.012, ink)), x, y, z); P.push(g); return g; });
  return { obj: group(P), tick: (t) => tags.forEach((g, i) => { g.rotation.z = 0.14 * Math.sin(t * 1.7 + i * 1.9); }) };
});

// The box model: the 2D drawing's three nesting dolls on a plinth, the middle one open with a smaller one inside. Dolls without faces: a plain oval where the face would be.
def('br-box-matryoshka', 'Nesting dolls on a plinth', 'Box-Model Dolls', 'Three nesting dolls on a plinth. The middle one opens to show the next one inside: every box on a page is a margin round a border round a padding round what it holds.', ({ M }) => {
  const c = pal(M), ochre = M('wash', { colour: '#8e6c38', fill: 0.08 }), plain = M('sack', { colour: '#8c7a5c', fill: 0.08 }), P = [box(-1.6, 1.6, 0, 0.14, -0.55, 0.55, c.woodLo), box(-1.5, 1.5, 0.14, 0.26, -0.47, 0.47, c.woodHi)];
  // the outline of one doll, height 1: foot, belly, neck, head; cut at the waist into two halves
  const LOW = [[0, 0], [0.24, 0], [0.27, 0.03], [0.335, 0.2], [0.35, 0.36], [0.33, 0.47]], TOP = [[0.335, 0.47], [0.31, 0.55], [0.245, 0.64], [0.225, 0.69], [0.25, 0.76], [0.245, 0.85], [0.18, 0.95], [0.08, 0.995], [0, 1]];
  const half = (pts, s, m) => lathe(pts.map(([r, y]) => [r * s, y * s]), m), doll = (s, coat, scarf, band, open) => {
    const low = group(half(LOW, s, coat), at(cylY(0.352 * s, 0.05 * s, band, 24), 0, 0.36 * s, 0)), top = group(half(TOP, s, scarf), at(cylY(0.337 * s, 0.045 * s, band, 24), 0, 0.485 * s, 0));
    const face = at(ball(0.15 * s, plain), 0, 0.81 * s, -0.15 * s); face.scale.set(1, 1.12, 0.85); top.add(face); low.add(at(box(-0.1 * s, 0.1 * s, -0.1 * s, 0.1 * s, -0.02, 0.02, band), 0, 0.19 * s, -0.325 * s), at(box(-0.055 * s, 0.055 * s, -0.055 * s, 0.055 * s, -0.02, 0.02, coat), 0, 0.19 * s, -0.345 * s)); // a box in a box, on its apron
    if (open) low.add(at(cylY(0.3 * s, 0.02, c.woodLo, 24), 0, 0.462 * s, 0)); return { g: group(low, top), top }; };
  const a = doll(1.95, c.red, ochre, c.creamLo), b = doll(1.5, c.blue, c.blueHi, ochre, true), d = doll(1.0, c.green, ochre, c.red), in_ = doll(0.88, c.green, c.red, c.creamLo);
  P.push(at(a.g, -0.92, 0.26, 0), at(b.g, 0.28, 0.26, 0), at(d.g, 1.12, 0.26, 0)); b.g.add(in_.g); in_.g.position.y = 0.3;
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), k = smooth(1, 2.2, u) * (1 - smooth(4.6, 5.8, u)); b.top.position.y = 0.72 * k; b.top.rotation.z = 0; in_.g.visible = k > 0.01; in_.g.position.y = 0.02 + 0.32 * smooth(0.35, 1, k); } };
});

// The preflight: the 2D drawing's steel turnstile on its floor plate, three arms on a slanted hub, a card reader with a red and a green lamp on top.
def('br-cors-turnstile', 'Turnstile with a card reader', 'Preflight Turnstile', 'A steel turnstile with a card reader. First it only asks, and the red lamp stays on; when the answer is yes the green one lights, and the arms turn once.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.1, -0.7, 0.7, c.iron), box(-0.34, 0.34, 0.1, 1.5, -0.3, 0.42, c.steel), box(-0.39, 0.39, 0.1, 0.22, -0.35, 0.47, c.iron), box(-0.38, 0.38, 1.42, 1.52, -0.34, 0.46, c.steelHi), box(-0.2, 0.2, 0.42, 0.98, -0.32, -0.3, c.iron)];
  const head = group(box(-0.44, 0.44, 0, 0.62, -0.16, 0.2, c.slate), box(-0.36, 0.36, 0.08, 0.2, -0.19, -0.16, c.dark), box(-0.14, 0.2, 0.11, 0.17, -0.34, -0.16, c.cream)); head.rotation.x = 0.22; P.push(at(head, 0, 1.5, 0));
  const bright = M('metal', { colour: '#c8d2dc', fill: 0.3 }), lamp = (x, on, off) => { const a = at(cylZ(0.1, 0.06, on, 14), x, 0.42, -0.18), b = at(cylZ(0.1, 0.06, off, 14), x, 0.42, -0.18); head.add(a, b); return (v) => { a.visible = v; b.visible = !v; }; };
  const red = lamp(-0.18, M('paint', { colour: '#e8483a', emissive: '#a82418' }), M('paint', { colour: '#5a201c', fill: 0 })), green = lamp(0.18, M('paint', { colour: '#5cd880', emissive: '#24a048' }), M('paint', { colour: '#1c4a2c', fill: 0 }));
  // the hub leans out and down, so that one arm lies level across the way and the other two hang back
  const hub = new THREE.Group(), spin = new THREE.Group(); hub.add(spin); at(hub, 0.36, 1.12, -0.18); hub.rotation.z = -0.75 * PI; P.push(hub);
  spin.add(cylY(0.17, 0.2, c.iron, 18), at(cylY(0.1, 0.08, c.brass, 14), 0, 0.13, 0)); const S = Math.SQRT1_2;
  for (let k = 0; k < 3; k++) { const a = PI + (k / 3) * 2 * PI, d = new THREE.Vector3(Math.cos(a) * S, S, Math.sin(a) * S), arm = cylY(0.075, 0.98, bright, 10), tip = ball(0.11, c.red); arm.position.copy(d).multiplyScalar(0.52); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); tip.position.copy(d).multiplyScalar(1.02); spin.add(arm, tip); }
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 6), u = t - n * 6, yes = u > 2.4 && u < 5.2; red(!yes); green(yes); spin.rotation.y = -(n + smooth(3, 4.2, u)) * (2 * PI / 3); } };
});

// Repaint: the 2D drawing's sloped tray on its rear legs, a fuzzy green roller resting on the ribbed ramp, green paint at the low end.
def('br-paint-roller', 'Paint roller in its tray', 'Repaint Roller', 'A paint tray as big as a cart, a green roller resting on its ribbed ramp. Whenever something on a page changes, the browser paints that patch again.', ({ M }) => {
  const c = pal(M), fuzz = M('pine', { colour: '#4ca05c', fill: 0.26 }), fuzzLo = M('pine', { colour: '#2f7446', fill: 0.22 }), wet = M('pine', { colour: '#3c9450', fill: 0.35, phong: true, shininess: 80 }), P = [], T = group();
  // the tray lies along the way to the eye, its low end in front; it is built level and then tipped
  T.add(box(-0.95, 0.95, 0, 0.07, -1.0, 1.0, c.steel), box(-1.02, -0.93, 0, 0.42, -1.05, 1.05, c.steelHi), box(0.93, 1.02, 0, 0.42, -1.05, 1.05, c.steelHi), box(-1.02, 1.02, 0, 0.42, -1.12, -1.03, c.steelHi), box(-1.02, 1.02, 0, 0.42, 1.0, 1.08, c.steelHi));
  for (let k = 0; k < 6; k++) T.add(box(-0.88, 0.88, 0.07, 0.12, -0.12 + k * 0.18, -0.03 + k * 0.18, c.iron)); T.add(box(-0.93, 0.93, 0.07, 0.2, -1.03, -0.3, wet));
  T.rotation.x = 0.5; P.push(at(T, 0, 0.62, 0)); for (const x of [-0.8, 0.8]) P.push(rod([x, 0, 1.02], [x, 1.08, 0.88], 0.07, c.iron), rod([x, 0, -0.78], [x, 0.2, -0.8], 0.08, c.iron)); P.push(box(-0.8, 0.8, 0.3, 0.4, 0.94, 1.02, c.iron));
  // the roller across the ramp, its wire frame, its handle standing up and out to the right
  const y = 1.08, z = 0.28; P.push(at(cylX(0.27, 1.25, fuzz, 22), -0.1, y, z), at(cylX(0.275, 0.24, fuzzLo, 22), -0.5, y, z), at(cylX(0.1, 1.4, c.iron, 10), -0.08, y, z));
  P.push(rod([0.62, y, z], [0.8, y, z], 0.045, c.steelHi), rod([0.8, y, z], [0.8, y + 0.42, z + 0.02], 0.045, c.steelHi), rod([0.8, y + 0.42, z + 0.02], [0.42, y + 0.6, z + 0.03], 0.045, c.steelHi), rod([0.42, y + 0.58, z + 0.03], [0.62, y + 1.02, z + 0.06], 0.07, c.red, 10), rod([0.6, y + 0.98, z + 0.06], [0.72, y + 1.26, z + 0.08], 0.1, c.red, 10, 0.08));
  for (const [x, yy, zz] of [[0.8, y, z], [0.8, y + 0.42, z + 0.02], [0.42, y + 0.6, z + 0.03]]) P.push(at(ball(0.046, c.steelHi), x, yy, zz));
  return group(P);
});

// The shadow DOM: the 2D drawing's folding screen, three panels of frosted glass in dark frames on brass feet; behind the middle one, somebody's blurred shape.
def('br-shadow-screen', 'Folding screen', 'Shadow-DOM Screen', 'A folding screen of frosted glass. Something moves behind the middle panel, but only as a blur: a part of a page can keep its insides to itself.', ({ M }) => {
  const c = pal(M), glass = M('glass', { colour: '#8ea4b2', fill: 0.14 }), frame = M('slate', { colour: '#2a3448', fill: 0.18 }), blur = M('glass', { colour: '#5e7588', fill: 0.14 }), core = M('glass', { colour: '#425668', fill: 0.14 }), H = 2.75, W = 1.0, P = [];
  const panel = (e = 1) => { const box = (x0, x1, ...q) => K.box(e * x0, e * x1, ...q); return group(box(0, W, 0.2, 0.36, -0.05, 0.05, frame), box(0, W, H - 0.14, H, -0.05, 0.05, frame), box(0, 0.09, 0.36, H - 0.14, -0.05, 0.05, frame), box(W - 0.09, W, 0.36, H - 0.14, -0.05, 0.05, frame), box(0.09, W - 0.09, 0.36, H - 0.14, 0, 0.02, glass), box(0.09, W - 0.09, 0.92, 0.97, -0.03, 0, frame)); }; // e: which way it goes from its hinge
  // the middle one stands square, the outer two fold back from its edges
  const mid = panel(), l = panel(-1), r = panel(), F = 0.5; at(mid, -W / 2, 0, 0); at(r, W / 2, 0, 0); r.rotation.y = F; at(l, -W / 2, 0, 0); l.rotation.y = -F; P.push(mid, l, r);
  for (const [x, z] of [[-W / 2, 0], [W / 2, 0], [-W / 2 - Math.cos(F) * (W - 0.05), Math.sin(F) * (W - 0.05)], [W / 2 + Math.cos(F) * (W - 0.05), Math.sin(F) * (W - 0.05)]]) P.push(at(cylY(0.09, 0.2, c.brass, 12, 0.06), x, 0.1, z));
  for (const x of [-W / 2, W / 2]) for (const y of [0.75, 2.2]) P.push(at(cylY(0.065, 0.2, c.brass, 12), x, y, -0.03));
  // the shape on the glass: a round top over a tall body, darker towards its middle
  const S = group(at(cylZ(0.19, 0.008, blur, 18), 0, 1.98, -0.004), at(cylZ(0.12, 0.012, core, 16), 0, 1.97, -0.006), flat([[-0.26, 1.0], [-0.27, 1.55], [-0.17, 1.76], [0.17, 1.76], [0.27, 1.55], [0.26, 1.0]], -0.008, 0, blur), flat([[-0.16, 1.0], [-0.17, 1.5], [-0.09, 1.66], [0.09, 1.66], [0.17, 1.5], [0.16, 1.0]], -0.012, 0, core)); P.push(S);
  return { obj: group(P), tick: (t) => { S.position.x = 0.13 * Math.sin(t * 0.5) + 0.02 * Math.sin(t * 1.3); } };
});

// The performance panel: the 2D drawing's strip-chart recorder, a paper tape with a bar for every frame, a brass stylus over it. On a stout table, so it stands as high as the rest.
def('br-perf-recorder', 'Chart recorder on its table', 'Frame Seismograph', 'A chart recorder that draws a bar for every frame it paints. Green is quick enough; now and then one is tall and red, and that is the stutter you felt.', ({ M }) => {
  const c = pal(M), P = [box(-1.15, 1.15, 0.72, 0.84, -0.55, 0.55, c.woodHi)], ok = M('paint', { colour: '#48a468', fill: 0.3 }), slow = M('paint', { colour: '#cc4434', fill: 0.3 }), Y = 0.84;
  for (const x of [-1.0, 1.0]) for (const z of [-0.42, 0.42]) P.push(box(x - 0.08, x + 0.08, 0, 0.72, z - 0.08, z + 0.08, c.wood)); P.push(box(-0.94, 0.94, 0.2, 0.28, -0.03, 0.05, c.woodLo));
  P.push(box(-1.02, 1.02, Y + 0.06, Y + 0.34, -0.42, 0.42, c.slate), box(-1.02, -0.86, Y + 0.34, Y + 1.36, -0.36, 0.42, c.slate), box(0.86, 1.02, Y + 0.34, Y + 1.36, -0.36, 0.42, c.slate), box(-1.06, 1.06, Y + 1.36, Y + 1.48, -0.46, 0.46, c.slateHi)); for (const x of [-0.85, 0.85]) P.push(at(cylY(0.09, 0.06, c.dark, 12), x, Y + 0.03, -0.3));
  P.push(box(-0.86, 0.86, Y + 0.34, Y + 1.36, -0.14, 0.42, c.cream)); for (let k = 1; k < 4; k++) P.push(box(-0.86, 0.86, Y + 0.34 + k * 0.25, Y + 0.355 + k * 0.25, -0.15, -0.14, c.creamLo)); // the tape, with its ruled lines
  P.push(at(cylX(0.09, 0.3, c.brass, 14), 1.14, Y + 0.72, 0.1), at(ball(0.07, c.red), -0.7, Y + 0.2, -0.43), at(ball(0.05, c.brass), -0.45, Y + 0.2, -0.43));
  const HT = [0.3, 0.36, 0.28, 0.42, 0.33, 0.9, 0.38, 0.3, 0.34, 0.62], N = 10, STEP = 0.19, bars = Array.from({ length: N }, () => { const g = group(box(-0.055, 0.055, 0, 1, -0.17, -0.14, ok), box(-0.055, 0.055, 0, 1, -0.17, -0.14, slow)); P.push(g); return g; });
  const arm = group(rod([0, 0, 0], [0, -0.62, 0], 0.03, c.brass), at(ball(0.05, c.red), 0, -0.63, 0), at(cylZ(0.09, 0.1, c.brass, 14), 0, 0, 0)); P.push(at(arm, 0.62, Y + 1.3, -0.3));
  return { obj: group(P), tick: (t) => { const s = t * 0.8, n = Math.floor(s), f = s - n; bars.forEach((g, i) => { const k = n - i, h = HT[mod(k, HT.length)], x = 0.78 - (i + f) * STEP, tall = h > 0.5; g.position.set(x, Y + 0.36, 0); g.visible = x > -0.8 && x <= 0.785; g.children[0].visible = !tall; g.children[1].visible = tall; g.scale.y = h * (i ? 1 : smooth(0, 0.5, f)); }); arm.rotation.z = 0.12 + (HT[mod(n, HT.length)] - 0.35) * 0.9 * Math.sin(PI * f); } };
});

// The service worker: the 2D drawing's slate pager standing in its cradle, two green lines on its display, a stubby aerial, a clip.
def('br-worker-pager', 'Pager in its cradle', 'Service-Worker Pager', 'A pager as tall as a door, standing in its cradle. The page is closed, but somebody stays on call: now and then its lamp blinks and a line of green comes up.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.14, -0.55, 0.6, c.dark), box(-0.82, 0.82, 0.14, 0.52, -0.42, 0.5, c.slate), box(-0.88, 0.88, 0.46, 0.56, -0.46, 0.54, c.slateHi)], lit = M('paint', { colour: '#74dc8c', emissive: '#2c9c50' }), amber = M('paint', { colour: '#f0b040', emissive: '#b07010' }), off = M('paint', { colour: '#5a4420', fill: 0 });
  const y0 = 0.5, y1 = 2.45, X = 0.64; P.push(box(-X, X, y0, y1, -0.24, 0.3, c.slate), box(-X + 0.05, X - 0.05, y0 + 0.05, y1 - 0.05, -0.3, -0.24, c.slateHi), box(-X + 0.13, X - 0.13, y1 - 0.98, y1 - 0.16, -0.34, -0.3, c.dark));
  const lines = [[0.86, 0], [0.55, 0.22], [0.7, 0.44]].map(([w, y]) => { const b = box(-X + 0.22, -X + 0.22 + w, y1 - 0.4 - y, y1 - 0.28 - y, -0.36, -0.34, lit); P.push(b); return b; });
  for (const [i, m] of [c.cream, c.blue, c.cream].entries()) P.push(at(cylZ(0.095, 0.07, m, 14), -0.3 + i * 0.3, y0 + 0.52, -0.32)); P.push(box(-0.34, 0.34, y0 + 0.16, y0 + 0.28, -0.32, -0.3, c.dark));
  P.push(rod([0.46, y1 - 0.02, 0.05], [0.46, y1 + 0.42, 0.05], 0.06, c.dark, 10), at(ball(0.085, c.dark), 0.46, y1 + 0.44, 0.05), box(X, X + 0.1, y0 + 0.9, y1 - 0.25, -0.02, 0.16, c.steel)); // the aerial, the clip
  const on = at(cylZ(0.07, 0.06, amber, 14), -0.42, y1 - 0.08, -0.31), dim = at(cylZ(0.07, 0.06, off, 14), -0.42, y1 - 0.08, -0.31); P.push(on, dim);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8); lines[0].visible = true; lines[1].visible = u > 2.2 && u < 7.4; lines[2].visible = u > 2.9 && u < 7.4; on.visible = u > 1.2 && u < 2.8 && mod(u, 0.4) < 0.24; dim.visible = !on.visible; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. The board and the screen are the widest and have the two back places.
const SMALL = ['br-dom-bonsai', 'br-cors-turnstile', 'br-worker-pager', 'br-perf-recorder', 'br-paint-roller', 'br-box-matryoshka'], WIDE = ['br-viewport', 'br-shadow-screen'], F = 0.055;
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'tent', mount: 'floor', at: [-7.8, F, -9.0], yaw: 14, scale: 0.86, label: 'before the tent', only: SMALL },
  { id: 'fountain', mount: 'floor', at: [-3.95, F, -9.0], yaw: 8, scale: 0.82, label: 'left of the fountain', only: SMALL },
  { id: 'stalls', mount: 'floor', at: [4.3, F, -7.8], yaw: -8, scale: 0.9, label: 'before the stalls on the right', only: WIDE },
  { id: 'tower', mount: 'floor', at: [9.9, F, -9.2], yaw: -16, scale: 0.86, label: 'on the open paving before the clock tower', only: SMALL },
  // seen alone only: nearer, on the paving
  { id: 'near', mount: 'floor', at: [2.6, F, -12.0], yaw: -10, label: 'on the paving, right of the middle', mix: false, prefer: [...SMALL, ...WIDE] },
];
}
