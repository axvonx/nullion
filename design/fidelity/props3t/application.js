// Application's props as three.js objects in the alpine station (application/z4-3t, the station shot). The game's own
// prop types (src/layers/application.ts, their Field Manual entries), each the same thing as its 2D drawing, built big
// enough to be station furniture (owner: "props should never grow tiny, when too small, just make the model itself
// logically larger"): the battery unit, the counter, the palette and the intercom stand along the kerb and at the edges;
// the pinboard and the launcher are boards on two posts, on the kerb or on the ridge of the shop on the right.
// A prop stays in its place and has no face (owner, 2026-12-24).
// The station shot: eye 1.7 m at x 0, z 0; screen x = 150 + 118 x / z, y = 92 - 118 (y - 1.7) / z. Pavement top 0.04,
// its marble kerb at z 16 to 16.9 (top 0.07); the cabin's plinth x -0.9 to 8.9 from z 16.8; the right shop's ridge
// along x at y 8.66, z 21.5, x 17.2 to 25.8. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'application/z4-3t';
// The scene hands its props pass only the critter ramp. Props are made of the scene's own timber, iron and paint, so M()
// here also takes the scene's bands by name; each material below names its own colour, and the band's ramps shade it.
const furnish = P3.furnish, BANDS_R = () => { const r = SCENES[VID].ramps; return { paint: r.wash, metal: r.iron, wood: r.wood, slate: r.slate, glass: r.dark }; };
let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= BANDS_R()), ...kit.R } } : kit);

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 14) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const cylX = (r, h, m, seg = 14) => { const c = cylY(r, h, m, seg); c.rotation.z = Math.PI / 2; return c; };
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
// a flat outline (three's x, y) made solid from scene z0 to z1
const solid = (shape, z0, z1, m, seg = 8) => { const g = new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: seg }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
// a box with its four corners rounded, seen from the front
const rbox = (x0, x1, y0, y1, z0, z1, r, m) => {
  const s = new THREE.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0); s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2);
  s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI); s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5);
  return solid(s, z0, z1, m, 4);
};
const tube = (pts, r, m, n = 120) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 7), m);
const feet = (xs, zs, h, r, m) => xs.flatMap((x) => zs.map((z) => at(cylY(r, h, m), x, h / 2, z)));
const smooth = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };

// Device power: the 2D drawing's battery backup: dark vented case, green charge bar, a coil of cord at its right side.
P3.def('app-batterypack', { layer: 'application', name: 'Backup battery on the kerb', game: 'Power Brick', mount: 'floor',
  how: 'The station’s backup battery: a heavy dark case with vents, its green charge bar filling step by step, the power cord coiled on a hook at its side.',
  build: ({ M }) => {
    const shell = M('slate', { colour: '#4c5874' }), lid = M('slate', { colour: '#8696b0' }), dark = M('glass', { colour: '#14161e', fill: 0 }), cord = M('metal', { colour: '#c0ccd8', fill: 0.4 }), iron = M('metal', { colour: '#4a525c' });
    const on = M('paint', { colour: '#48c878', emissive: '#1c7a3c' }), parts = [];
    parts.push(...feet([-1.45, 0.75], [-0.6, 0.6], 0.2, 0.2, dark), box(-1.8, 1.1, 0.2, 2.1, -0.85, 0.85, shell), box(-1.86, 1.16, 2.1, 2.28, -0.91, 0.91, lid));
    parts.push(box(-1.55, 0.85, 1.25, 1.92, -0.93, -0.85, dark)); // the display
    const bars = [0, 1, 2, 3].map((k) => box(-1.43 + k * 0.46, -1.03 + k * 0.46, 1.38, 1.79, -0.99, -0.93, on)); parts.push(...bars);
    parts.push(box(0.5, 0.7, 1.48, 1.69, -0.99, -0.93, on)); // the lamp that is always lit
    for (let k = 0; k < 6; k++) parts.push(box(-1.45 + k * 0.42, -1.25 + k * 0.42, 0.42, 1.05, -0.9, -0.85, dark));
    // the coil: four turns on a hook that comes out of the case's right side, one end into the case, the other to a plug
    const cx = 1.82, cy = 1.12, r = 0.5, pts = [[1.05, 0.62, 0.1], [1.3, 0.62, 0.1]];
    for (let k = 0; k <= 48; k++) { const a = -Math.PI / 2 + (k / 48) * Math.PI * 2 * 4; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0.1 - (k / 48) * 0.62]); }
    pts.push([2.12, 0.5, -0.56], [2.2, 0.32, -0.62], [2.14, 0.14, -0.72], [1.95, 0.13, -0.82]);
    parts.push(tube(pts, 0.075, cord, 260), box(1.1, cx, cy + r - 0.19, cy + r - 0.075, -0.24, -0.1, iron), box(cx - 0.08, cx + 0.08, cy + r - 0.19, cy + r - 0.075, -0.72, 0.2, iron), box(cx - 0.08, cx + 0.08, cy + r - 0.19, cy + r + 0.16, -0.78, -0.68, iron));
    parts.push(box(1.62, 1.97, 0.04, 0.28, -0.96, -0.68, cord), box(1.46, 1.62, 0.08, 0.13, -0.92, -0.86, iron), box(1.46, 1.62, 0.08, 0.13, -0.78, -0.72, iron));
    return { obj: group(parts), tick: (t) => { const n = 1 + Math.floor((t / 1.6) % 5); bars.forEach((b, k) => { b.visible = k < n; }); } };
  } });

// The launcher: the 2D drawing's white panel, search bar over a four by three grid of rounded icons, as a lit board.
P3.def('app-launcher', { layer: 'application', name: 'App board on the roof', game: 'Exec Grid', mount: 'floor',
  how: 'A white board on two iron posts, a search bar over twelve rounded app icons in four by three. Every so often one of them is pressed, and starts.',
  build: ({ M }) => {
    const white = M('paint', { colour: '#ccc8bc', fill: 0.2 }), bar = M('paint', { colour: '#f4f0e6', fill: 0.4 }), edge = M('glass', { colour: '#1c1a20' }), iron = M('metal', { colour: '#4a525c' }), ink = M('metal', { colour: '#3a424c', fill: 0 });
    const hue = ['#2c64b0', '#d0403a', '#2a8a54', '#e0b424'].map((colour) => M('paint', { colour, fill: 0.12 })), mark = M('paint', { colour: '#ffffff', fill: 0.8 });
    const W = 5.4, y0 = 0.9, H = 4.7, parts = [];
    for (const x of [-1.7, 1.7]) parts.push(box(x - 0.13, x + 0.13, 0, y0 + H - 0.4, 0.12, 0.36, iron));
    for (const y of [1.6, 4.3]) parts.push(box(-2.4, 2.4, y, y + 0.16, 0.06, 0.13, iron));
    parts.push(rbox(-W / 2, W / 2, y0, y0 + H, -0.06, 0.08, 0.35, edge), rbox(-W / 2 + 0.16, W / 2 - 0.16, y0 + 0.16, y0 + H - 0.16, -0.12, -0.06, 0.24, white));
    parts.push(rbox(-2.3, 2.3, 4.34, 5.24, -0.17, -0.12, 0.44, ink), rbox(-2.12, 2.12, 4.5, 5.08, -0.2, -0.17, 0.28, bar));
    const lens = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 6, 16), ink), stick = box(-0.04, 0.04, -0.2, 0, -0.03, 0.03, ink); stick.position.copy(V(-1.67, 4.77, -0.22)); stick.rotation.z = Math.PI / 4;
    parts.push(at(lens, -1.76, 4.86, -0.22), stick);
    const icons = [];
    for (let k = 0; k < 12; k++) {
      const c = k % 4, r = Math.floor(k / 4), g = new THREE.Group(), s = 0.4;
      g.add(rbox(-s, s, -s, s, -0.16, 0, 0.17, hue[(k * 3 + r * 2) % 4]));
      const kind = (k + r) % 4; // a plain white sign on each
      if (kind === 0) g.add(at(cylZ(0.17, 0.05, mark), 0, 0, -0.18));
      else if (kind === 1) g.add(box(-0.2, 0.2, 0.05, 0.17, -0.2, -0.16, mark), box(-0.2, 0.2, -0.17, -0.05, -0.2, -0.16, mark));
      else if (kind === 2) { const p = new THREE.Shape(); p.moveTo(-0.13, -0.2); p.lineTo(0.2, 0); p.lineTo(-0.13, 0.2); g.add(solid(p, -0.2, -0.16, mark)); }
      else g.add(box(-0.17, 0.17, -0.17, 0.17, -0.2, -0.16, mark));
      at(g, -1.74 + c * 1.16, 3.78 - r * 1.04, -0.12); parts.push(g); icons.push(g);
    }
    // one icon at a time dips and springs up, the next one 2.4 s later
    return { obj: group(parts), tick: (t) => { const n = Math.floor(t / 2.4), u = (t / 2.4 - n) * 2.4, who = (n * 5 + 2) % 12; icons.forEach((g, k) => { const s = k === who && u < 0.9 ? 1 + 0.22 * Math.sin((u / 0.9) * Math.PI) : 1; g.scale.set(s, s, 1); }); } };
  } });

// The pinboard: the 2D drawing's wooden frame and cork, one cream map card held by one red pushpin.
P3.def('app-corkboard', { layer: 'application', name: 'Trail map on the pinboard', game: 'Pinboard', mount: 'floor',
  how: 'A cork board in a wooden frame on two posts, with one map card on it: the meadow, the lake, the red trail, and the big red pin that says you are here.',
  build: ({ M }) => {
    const wood = M('wood', { colour: '#6a4222', fill: 0.1 }), pale = M('wood', { colour: '#7c5230', fill: 0.1 }), cork = M('wood', { colour: '#96642f', fill: 0.1 }), paper = M('paint', { colour: '#ddd4be', fill: 0.2 });
    const red = M('paint', { colour: '#e0302a', fill: 0.5 }), green = M('paint', { colour: '#58b87c' }), blue = M('paint', { colour: '#5a98d8' }), iron = M('metal', { colour: '#a0acb8' });
    const parts = [], y0 = 0.85, y1 = 4.05, X = 2.1;
    for (const x of [-1.5, 1.5]) parts.push(box(x - 0.14, x + 0.14, 0, y1 - 0.2, 0.1, 0.36, wood));
    parts.push(box(-X + 0.2, X - 0.2, y0 + 0.2, y1 - 0.2, -0.02, 0.08, cork));
    parts.push(box(-X, X, y1 - 0.26, y1, -0.16, 0.1, pale), box(-X, X, y0, y0 + 0.26, -0.16, 0.1, wood), box(-X, -X + 0.26, y0 + 0.26, y1 - 0.26, -0.16, 0.1, pale), box(X - 0.26, X, y0 + 0.26, y1 - 0.26, -0.16, 0.1, wood));
    const card = group(box(-1.2, 1.2, -1.75, 0.18, -0.05, 0, paper), box(-1.02, -0.1, -0.95, -0.3, -0.075, -0.05, green), box(0.2, 1.02, -1.58, -0.95, -0.075, -0.05, blue));
    const a = [-0.98, -1.5], b = [-0.1, -1.18], c = [0.12, -0.72], d = [0.92, -0.5];
    for (const [p, q] of [[a, b], [b, c], [c, d]]) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), s = box(-0.05, L + 0.05, -0.065, 0.065, -0.095, -0.05, red); s.position.copy(V(p[0], p[1], 0)); s.rotation.z = Math.atan2(q[1] - p[1], q[0] - p[0]); card.add(s); }
    at(card, 0, 3.2, -0.02); card.rotation.z = 0.05; parts.push(card);
    // the pin: through the card's top into the cork, its needle, collar and round head
    const pin = group(at(cylZ(0.035, 0.3, iron), 0, 0, -0.14), at(cylZ(0.17, 0.07, red), 0, 0, -0.2), at(cylZ(0.11, 0.16, red), 0, 0, -0.3), at(new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), red), 0, 0, -0.5));
    parts.push(at(pin, 0, 3.2, 0));
    return group(parts);
  } });

// Progress: the 2D drawing's dark counter on rubber feet, four white number drums behind one window.
const DIGIT = ['####.##.##.####', '.#.##..#..#.###', '###..#####..###', '###..####..####', '#.##.####..#..#', '####..###..####', '####..####.####', '###..#..#..#..#', '####.#####.####', '####.####..####']; // 3 x 5
let drumTex = null;
const drums = () => drumTex ??= (() => { // round the drum: ten cells of 6, one numeral in each; along its axle: 5
  const N = 6;
  return K.canvasTex(N * 10, (x, y) => {
    const d = Math.floor(x / N), row = x % N, col = y - 1; // the drum turns away over the top, so a numeral lies on its side here
    return row >= 0 && row < 5 && col >= 0 && col < 3 && DIGIT[d][(4 - row) * 3 + col] === '#' ? [14, 14, 22] : [226, 234, 240];
  }, { h: 5, colour: true });
})();
P3.def('app-odometer', { layer: 'application', name: 'Passenger counter', game: 'Progress Drum', mount: 'floor',
  how: 'The station’s passenger counter: a dark iron case on rubber feet with four white number drums behind its window, rolling over one by one, so you always know how far along the day is.',
  build: ({ M }) => {
    const shell = M('metal', { colour: '#3e4650' }), lid = M('metal', { colour: '#8a96a4' }), dark = M('glass', { colour: '#14161e', fill: 0 }), brass = M('metal', { colour: '#d0a840' }), iron = M('metal', { colour: '#4a525c' });
    const num = K.mat(M('glass', { colour: '#1c1a20' }).userData.band, '#ffffff', { map: drums(), flat: '#d8e4ec' }); num.emissive = new THREE.Color('#ffffff'); num.emissiveMap = drums(); num.emissiveIntensity = 0.25;
    const R = 1.3, cy = 1.6, w = 0.92, y0 = 1.08, y1 = 2.12, parts = [...feet([-1.75, 1.75], [-0.95, 0.95], 0.22, 0.24, dark)];
    // the case is a frame round the window: the drums turn inside it and show through
    parts.push(box(-2.2, 2.2, 0.2, y0, -1.35, 1.35, shell), box(-2.2, 2.2, y1, 3.0, -1.35, 1.35, shell), box(-2.2, -1.88, y0, y1, -1.35, 1.35, shell), box(1.88, 2.2, y0, y1, -1.35, 1.35, shell), box(-1.88, 1.88, y0, y1, 1.3, 1.35, shell));
    parts.push(box(-2.27, 2.27, 3.0, 3.18, -1.42, 1.42, lid));
    parts.push(box(-2.0, 2.0, y1, y1 + 0.13, -1.43, -1.35, brass), box(-2.0, 2.0, y0 - 0.13, y0, -1.43, -1.35, brass), box(-2.0, -1.87, y0, y1, -1.43, -1.35, brass), box(1.87, 2.0, y0, y1, -1.43, -1.35, brass));
    const ds = [0, 1, 2, 3].map((k) => { const g = new THREE.Group(), geo = new THREE.CylinderGeometry(R, R, w - 0.08, 50, 1, false); geo.rotateZ(Math.PI / 2); g.add(new THREE.Mesh(geo, [num, iron, iron])); at(g, -1.38 + k * w, cy, 0); parts.push(g); return g; });
    parts.push(at(cylX(0.28, 0.2, brass, 12), 2.3, cy, 0), at(cylX(0.11, 0.4, brass, 8), 2.38, cy, 0)); // the reset knob
    const STEP = Math.PI / 5; // one numeral
    return { obj: group(parts), tick: (t) => {
      const T = 1018 + t / 2.5, n = Math.floor(T), roll = smooth((T - n - 0.72) / 0.28);
      let p = 1; for (let k = 3; k >= 0; k--) { const d = Math.floor(n / p) % 10, carry = n % p === p - 1 ? roll : 0; ds[k].rotation.x = (d + carry + 0.5) * STEP; p *= 10; }
    } };
  } });

// The palette: the 2D drawing's oval wooden board with a thumb hole and four bright dabs, on a low peg stand.
P3.def('app-palette', { layer: 'application', name: 'Painter’s palette on its stand', game: 'Theme Palette', mount: 'floor',
  how: 'A painter’s palette as wide as a door, leaning on a low wooden stand: a thumb hole and four fresh dabs, red, yellow, green and blue, the colours every awning here is painted in.',
  build: ({ M }) => {
    const board = M('wood', { colour: '#aa7a3c', fill: 0.15 }), stand = M('wood', { colour: '#6a4628' }), parts = [];
    const s = new THREE.Shape(); // an oval with a bite at its lower right, where the arm goes
    s.moveTo(-1.75, 0.05); s.bezierCurveTo(-1.75, 0.95, -0.85, 1.25, 0.1, 1.2); s.bezierCurveTo(1.1, 1.15, 1.8, 0.75, 1.78, 0.05); s.bezierCurveTo(1.76, -0.4, 1.4, -0.5, 1.05, -0.45); s.bezierCurveTo(0.6, -0.4, 0.75, -1.1, 0, -1.15); s.bezierCurveTo(-0.95, -1.2, -1.75, -0.8, -1.75, 0.05);
    const h = new THREE.Path(); h.absellipse(1.18, 0.12, 0.27, 0.23, 0, Math.PI * 2, true); s.holes.push(h);
    const b = group(solid(s, -0.09, 0.09, board, 16));
    for (const [x, y, c] of [[-1.12, 0.1, '#e0403a'], [-0.42, 0.66, '#f0c830'], [0.5, 0.68, '#3aa868'], [-0.35, -0.5, '#3a78d0']]) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 10), M('paint', { colour: c, fill: 0.2, phong: true, shininess: 60 })); d.scale.set(1, 0.9, 0.5); b.add(at(d, x, y, -0.09));
    }
    const lean = 0.2; at(b, 0, 1.42, 0.1); b.rotation.x = -lean; parts.push(b);
    // the stand: a foot bar the board's lower edge stands on, two pegs in front of it, and a prop behind up to its back
    parts.push(box(-1.2, 1.2, 0, 0.32, -0.36, 0.06, stand), box(-0.16, 0.16, 0, 0.2, 0.06, 1.15, stand));
    for (const x of [-0.62, 0.42]) parts.push(box(x - 0.09, x + 0.09, 0.32, 0.62, -0.36, -0.2, stand));
    const strut = box(-0.12, 0.12, 0, 1.35, -0.07, 0.07, stand); strut.position.copy(V(0, 0.12, 1.02)); strut.rotation.x = 0.55; parts.push(strut);
    return group(parts);
  } });

// The intercom: the 2D drawing's boxy desk intercom, slotted grille beside a red push-to-talk key, on a station desk.
P3.def('app-intercom', { layer: 'application', name: 'Call box on its desk', game: 'Ping Box', mount: 'floor',
  how: 'A boxy cream intercom on a stout wooden desk, a slotted speaker beside a big red key. The key goes down, its lamp blinks, and somebody somewhere hears a ping.',
  build: ({ M }) => {
    const shell = M('paint', { colour: '#a8946e', fill: 0.12 }), top = M('paint', { colour: '#cbb990', fill: 0.12 }), hole = M('glass', { colour: '#1b1b26', fill: 0 }), slat = M('wood', { colour: '#80583a' }), wood = M('wood', { colour: '#7a5232' }), rubber = M('glass', { colour: '#14161e', fill: 0 });
    const red = M('paint', { colour: '#d8302c', fill: 0.2 }), lamp = M('paint', { colour: '#fce070', emissive: '#c09020' }), off = M('paint', { colour: '#8a6a18', fill: 0 }), parts = [];
    // the desk
    for (const x of [-1.2, 1.2]) for (const z of [-0.5, 0.5]) parts.push(box(x - 0.12, x + 0.12, 0, 0.7, z - 0.12, z + 0.12, wood));
    parts.push(box(-1.5, 1.5, 0.7, 0.88, -0.78, 0.78, wood));
    const Y = 0.88; for (const x of [-1.0, 1.0]) for (const z of [-0.42, 0.42]) parts.push(at(cylY(0.14, 0.12, rubber), x, Y + 0.06, z));
    parts.push(box(-1.35, 1.35, Y + 0.12, Y + 1.75, -0.62, 0.62, shell), box(-1.4, 1.4, Y + 1.75, Y + 1.9, -0.67, 0.67, top));
    parts.push(box(-1.15, 0.3, Y + 0.32, Y + 1.58, -0.66, -0.62, hole)); for (let k = 0; k < 3; k++) parts.push(box(-1.05, 0.2, Y + 0.5 + k * 0.36, Y + 0.68 + k * 0.36, -0.74, -0.66, slat));
    const key = box(0.5, 1.15, Y + 0.92, Y + 1.55, -0.86, -0.62, red); parts.push(box(0.43, 1.22, Y + 0.85, Y + 1.62, -0.66, -0.62, hole), key);
    const lit = box(0.62, 1.03, Y + 0.4, Y + 0.64, -0.7, -0.62, lamp), dim = box(0.62, 1.03, Y + 0.4, Y + 0.64, -0.7, -0.62, off); parts.push(lit, dim);
    return { obj: group(parts), tick: (t) => { const u = t % 4, down = smooth(u / 0.12) * (1 - smooth((u - 0.7) / 0.15)); key.position.z = -0.12 * down; lit.visible = u < 1.6 && Math.floor(u / 0.27) % 2 === 0; dim.visible = !lit.visible; } };
  } });

// Joined into the one P3.seat call of this version (application.critters.js).
const ALL = ['app-batterypack', 'app-odometer', 'app-palette', 'app-intercom', 'app-corkboard'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'ridge', mount: 'floor', at: [20.7, 8.55, 21.5], yaw: -4, label: 'on the ridge of the shop on the right', only: ['app-launcher', 'app-corkboard'] },
  { id: 'kerb-left', mount: 'floor', at: [-13.7, 0.04, 15.1], yaw: 14, label: 'on the kerb, far left', only: ALL },
  { id: 'kerb-hall', mount: 'floor', at: [-7.35, 0.04, 15.1], yaw: 10, label: 'on the kerb, in front of the station hall', only: ALL },
  { id: 'dock', mount: 'floor', at: [6.2, 0.04, 15.0], yaw: -4, label: 'by the cabin’s platform', only: ALL },
  { id: 'edge', mount: 'floor', at: [13.9, 0.04, 13], yaw: -4, label: 'at the right edge of the square', only: ['app-palette', 'app-intercom', 'app-corkboard'] },
  // seen alone only: nearer, on the right of the square
  { id: 'near', mount: 'floor', at: [5.4, 0.04, 10.8], yaw: -4, label: 'on the square, right of the middle', mix: false, prefer: ALL },
];
}
