// Bytecode's props as three.js objects in the water mill (bytecode/y3t, the low shot of the Jacquard loom before the big window). The game's own prop types (src/layers/bytecode.ts, their Field Manual entries),
// each the same thing as its 2D drawing, built as large as mill furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no
// face (owner, 2026-12-24). Navy iron, brass and the cards' cream: the room is dark red wood and brick, so nothing here is brown but its feet. The instruction strip, which the tile hopper comes to, is in bytecode.play.js.
// The shot: eye 1.3 m at x -2, z 0.8, turned 17 degrees to the left; d metres ahead and s to the right of it is screen x = 150 + 130 s / d, y = 80 + 130 (1.3 - y) / d. The name hangs at x 46 to 114, down to y 100;
// brick wall between the window and the wheel at x 200 to 245; the runner lies right of a line from (204, 98) to (262, 170). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'bytecode/y3t', PI = Math.PI;
// the scene hands over only the critters' colours; props take all of the mill's own (as in browser.js)
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= { ...SCENES[VID].ramps, cards: SCENES[VID].ramps.card, damask: SCENES[VID].ramps.red }), ...kit.R } } : kit);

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
const pal = (M) => ({ navy: M('critter', { colour: '#2c3068', fill: 0.3 }), navyHi: M('critter', { colour: '#5a5ea0', fill: 0.3 }), navyLo: M('critter', { colour: '#1c1e44', fill: 0.3 }), brass: M('brass', { colour: '#8c6420', fill: 0.12 }), brassHi: M('brass', { colour: '#bc9038', fill: 0.14 }),
  cream: M('cards', { colour: '#d4bc90', fill: 0.2 }), creamLo: M('cards', { colour: '#b09468', fill: 0.18 }), ink: M('cards', { colour: '#301008', fill: 0.2 }), green: M('shrub', { colour: '#3c7e3c', fill: 0.2 }), greenHi: M('shrub', { colour: '#68a450', fill: 0.2 }), orange: M('maple', { colour: '#b85c24', fill: 0.2 }),
  gold: M('lampw', { colour: '#d09030', fill: 0.2 }), iron: M('iron', { colour: '#70707e', fill: 0.2 }), ironLo: M('iron', { colour: '#3c3c48', fill: 0.2 }), wood: M('timber', { colour: '#8a5a30', fill: 0.2 }), woodLo: M('timber', { colour: '#4c2a14', fill: 0.16 }), blue: M('bolt', { colour: '#4c7cbc', fill: 0.3 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'bytecode', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured

// The tokenizer: the 2D drawing's iron guillotine, its brass arm hinged at the left, a ribbon of cream paper going in and coloured chits coming out at the right. On a table, so that it stands as high as the rest.
def('bc-chopper', 'Paper guillotine', 'Token Guillotine', 'An iron guillotine with a long brass arm. A ribbon of text goes in at one side and comes out in snippets: before a program means anything, it is cut into words.', ({ M }) => {
  const c = pal(M), Y = 0.95, P = [box(-1.3, 1.3, Y - 0.12, Y, -0.6, 0.6, c.navy), box(-1.36, 1.36, Y - 0.2, Y - 0.12, -0.66, 0.66, c.navyHi)]; for (const x of [-1.1, 1.1]) for (const z of [-0.46, 0.46]) P.push(rod([x * 1.08, 0, z], [x, Y - 0.2, z], 0.07, c.ironLo, 8)); P.push(box(-1.1, 1.1, 0.3, 0.37, -0.04, 0.04, c.ironLo));
  P.push(box(-1.28, 0.42, Y, Y + 0.04, -0.34, 0.34, c.creamLo)); const holes = Array.from({ length: 7 }, (_, k) => { const g = group(box(-0.05, 0.05, Y + 0.04, Y + 0.05, -0.24, -0.08, c.ink), box(-0.05, 0.05, Y + 0.04, Y + 0.05, k % 2 ? 0.06 : 0.0, k % 2 ? 0.24 : 0.12, c.ink)); P.push(g); return g; });
  P.push(box(0.42, 0.52, Y, Y + 0.12, -0.56, 0.56, c.iron)); // the edge it cuts against
  const chits = [c.orange, c.green, c.gold, c.blue].map((m) => { const b = group(box(-0.13, 0.13, 0, 0.09, -0.3, 0.3, m)); P.push(b); return b; });
  P.push(box(0.36, 0.58, Y, Y + 0.34, 0.5, 0.66, c.iron)); const arm = new THREE.Group(); arm.add(at(cylX(0.12, 0.3, c.brassHi, 16), 0, 0, 0), box(-0.05, 0.05, -0.1, 0.1, -1.5, 0, c.brass), box(-0.02, 0.03, -0.26, -0.08, -1.1, -0.08, c.iron), at(cylZ(0.09, 0.46, c.ironLo, 12), 0, 0.02, -1.66)); at(arm, 0.47, Y + 0.32, 0.56); P.push(arm);
  const all = group(P); all.rotation.y = 0.5; // turned, so that the arm stands up at the side and does not point at the eye
  return { obj: group(all), tick: (t) => { const u = t / 3.2, n = Math.floor(u), f = u - n, down = smooth(0.62, 0.72, f) * (1 - smooth(0.78, 1, f)), go = smooth(0.1, 0.5, f); arm.rotation.x = -0.92 + 0.92 * down;
    holes.forEach((g, k) => { g.position.x = -1.2 + mod(k * 0.23 + (n + go) * 0.23, 1.61); }); chits.forEach((b, k) => { const s = mod(k + n, 4) + (f > 0.72 ? smooth(0.72, 0.9, f) : 0), i = mod(s, 4); b.position.set(0.62 + i * 0.2, Y + 0.0, 0); const e = i < 0.02 && f < 0.72 ? 0 : i > 3 ? 1 - (i - 3) : 1; b.visible = e > 0.03; b.scale.set(0.8 * Math.max(e, 0.03), 1, Math.max(e, 0.03)); }); } };
});

// The constant pool: the 2D drawing's tall navy cabinet on a plinth, nine brass-rimmed cubbies with a yellow or green slug in each, one drawer pulled out.
def('bc-constpool', 'Cabinet of nine cubbies', 'Constant Cubbies', 'A cabinet with nine brass cubbies and one thing in each. A number or a word that a program uses a hundred times is put in here once, and the code only says which cubby.', ({ M }) => {
  const c = pal(M), P = [box(-0.98, 0.98, 0, 0.22, -0.44, 0.44, c.navyHi), box(-0.86, 0.86, 0.22, 2.5, -0.06, 0.4, c.navy), box(-0.96, 0.96, 2.5, 2.62, -0.42, 0.44, c.navyHi), box(-0.7, 0.7, 2.62, 2.74, -0.34, 0.36, c.navy)], lit = []; for (const x of [-0.86, 0.86]) P.push(box(x - 0.06, x + 0.06, 0.22, 2.5, -0.38, 0, c.navy));
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const x = (q - 1) * 0.54, y = 0.32 + (2 - r) * 0.72, out = r === 2 && q === 1, z = out ? -0.62 : -0.36; P.push(box(x - 0.25, x + 0.25, y, y + 0.07, z, -0.02, c.brass), box(x - 0.25, x + 0.25, y + 0.57, y + 0.63, -0.38, -0.02, c.brassHi)); for (const s of [-1, 1]) P.push(box(x + s * 0.235 - 0.025, x + s * 0.235 + 0.025, y + 0.05, y + 0.6, -0.37, -0.02, c.brass));
    if (out) P.push(box(x - 0.25, x + 0.25, y + 0.07, y + 0.26, z, z + 0.05, c.brassHi), at(ball(0.05, c.navyLo), x, y + 0.16, z - 0.03));
    const g = (r + q) % 2, m = M(g ? 'shrub' : 'lampw', { colour: g ? '#70c860' : '#ffc850', emissive: g ? '#2c7c2c' : '#a06810' }); const s = at(box(-0.13, 0.13, 0, 0.3, -0.1, 0.1, m), x, y + 0.08, out ? -0.4 : -0.2); P.push(s); lit.push(s); }
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 1.6), u = t / 1.6 - n, k = [4, 0, 8, 4, 2, 6, 4, 1][mod(n, 8)]; lit.forEach((s, i) => { s.position.y = (0.32 + (2 - Math.floor(i / 3)) * 0.72) + 0.08 + (i === k ? 0.1 * Math.sin(PI * smooth(0.1, 0.8, u)) : 0); }); } };
});

// The branch: the 2D drawing's lever frame, two levers that lean apart, and the forked track before it. One lever is thrown, then the other, and the lamp on the way that is set lights up.
def('bc-switchyard', 'Lever frame and forked track', 'Branch Switch', 'Two levers and a track that forks. Throw one and the train goes left, throw the other and it goes right: every if in a program is a switch like this.', ({ M }) => {
  const c = pal(M), P = [box(-1.3, 1.3, 0, 0.07, -1.0, 0.75, c.woodLo), box(-1.05, 1.05, 0.07, 0.6, 0.12, 0.62, c.navy), box(-1.12, 1.12, 0.6, 0.72, 0.06, 0.68, c.navyHi)]; for (const x of [-0.5, 0.5]) P.push(box(x - 0.07, x + 0.07, 0.72, 0.75, 0.08, 0.66, c.ironLo));
  const rail = (a, b) => P.push(rod([a[0], 0.13, a[1]], [b[0], 0.13, b[1]], 0.05, c.iron, 6)); for (const s of [-1, 1]) { rail([-0.12, -1.0], [-0.12, -0.72]); rail([0.12, -1.0], [0.12, -0.72]); rail([s * 0.12, -0.72], [s * 0.98, 0.0]); rail([0, -0.5], [s * 0.66, 0.05]); }
  for (const [x, z] of [[0, -0.88], [0, -0.68], [-0.42, -0.36], [0.42, -0.36], [-0.72, -0.12], [0.72, -0.12]]) P.push(box(x - 0.26, x + 0.26, 0.07, 0.11, z - 0.04, z + 0.04, c.wood)); // sleepers
  const lev = [-1, 1].map((s) => { const g = group(rod([0, 0, 0], [0, 1.15, 0], 0.065, c.iron, 10, 0.05), at(cylY(0.095, 0.38, c.brassHi, 12), 0, 1.3, 0), at(ball(0.1, c.brassHi), 0, 1.5, 0), box(-0.03, 0.03, 0.7, 1.05, -0.14, -0.08, c.brass)); at(g, s * 0.5, 0.7, 0.36); P.push(g); return g; });
  const lamps = [-1, 1].map((s) => { P.push(rod([s * 1.08, 0.07, -0.12], [s * 1.08, 0.8, -0.12], 0.04, c.ironLo, 8), box(s * 1.08 - 0.13, s * 1.08 + 0.13, 0.74, 1.04, -0.22, -0.02, c.navyLo)); const on = at(cylZ(0.09, 0.05, M('shrub', { colour: '#9cf088', emissive: '#3ca030' }), 14), s * 1.08, 0.89, -0.23), off = at(cylZ(0.09, 0.05, M('damask', { colour: '#7c2420', fill: 0.2 }), 14), s * 1.08, 0.89, -0.23); P.push(on, off); return [on, off]; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), k = smooth(1, 1.6, u) * (1 - smooth(5, 5.6, u)); lev[0].rotation.z = 0.1 + 0.34 * (1 - k); lev[1].rotation.z = -0.1 - 0.34 * k; [1 - k, k].forEach((v, i) => { lamps[i][0].visible = v > 0.5; lamps[i][1].visible = v <= 0.5; }); } };
});

// The syntax tree as a bonsai: the 2D drawing's stepped amber trunk of blocks that forks in two and in two again, two flat canopies, a navy tray.
def('bc-bonsai', 'Bonsai of blocks', 'Syntax Bonsai', 'A bonsai clipped so strictly that every branch forks in exactly two. A sum is like that as well: one sign, and on either side of it a number or another sum.', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0.12, 0.5, -0.6, 0.6, c.navy), box(-1.14, 1.14, 0.42, 0.56, -0.68, 0.68, c.navyHi), box(-0.98, 0.98, 0.56, 0.59, -0.52, 0.52, c.woodLo)], b = (x0, x1, y0, y1, m, z = 0.12) => P.push(box(x0, x1, y0, y1, -z, z, m)); for (const x of [-0.8, 0.8]) P.push(box(x - 0.14, x + 0.14, 0, 0.12, -0.5, 0.5, c.navyLo));
  b(-0.15, 0.19, 0.56, 1.02, c.brass, 0.17); b(-0.27, 0.07, 0.98, 1.3, c.brass, 0.15); b(-0.72, 0.62, 1.26, 1.42, c.brass, 0.12); b(-0.72, -0.54, 1.4, 1.86, c.brass, 0.1); b(0.46, 0.62, 1.4, 1.62, c.brass, 0.1);
  const pad = (x, y, w) => { b(x - w, x + w, y, y + 0.24, c.green, 0.46); b(x - w * 0.78, x + w * 0.78, y + 0.24, y + 0.44, c.greenHi, 0.36); b(x - w * 0.46, x + w * 0.46, y + 0.44, y + 0.58, c.gold, 0.22); }; pad(-0.63, 1.82, 0.56); pad(0.58, 1.58, 0.5);
  for (const [x, y] of [[-0.1, 1.34], [-0.63, 1.62]]) P.push(at(box(-0.13, 0.13, -0.13, 0.13, -0.2, 0.2, c.orange), x, y, 0)); // where it forks
  return group(P);
});

// The operand stack: the 2D drawing's brass chute on a weighted base, square blocks piled in it, the push slot at the top. The top block slides out, and another is pushed down on the pile.
def('bc-pez', 'Spring-loaded dispenser', 'Operand Dispenser', 'A dispenser with a spring at the bottom. You push a block in at the top, and the next one out is the one you put in last: many bytecode machines keep every number they work on like that.', ({ M }) => {
  const c = pal(M), P = [box(-0.8, 0.8, 0, 0.2, -0.5, 0.5, c.navy), box(-0.62, 0.62, 0.2, 0.32, -0.4, 0.4, c.navyHi)], X = 0.38, y0 = 0.32, y1 = 2.3; for (const s of [-1, 1]) P.push(box(s * X - 0.06, s * X + 0.06, y0, y1 - (s > 0 ? 0.42 : 0), -0.32, 0.32, c.brass), box(s * (X - 0.03) - 0.05, s * (X - 0.03) + 0.05, y0, y1 - (s > 0 ? 0.42 : 0), -0.37, -0.32, c.brassHi)); P.push(box(-X, X, y0, y1, 0.26, 0.32, c.brass), box(-X, X, y0, y0 + 0.12, -0.36, 0.3, c.brassHi));
  P.push(box(-X - 0.08, X + 0.08, y1, y1 + 0.14, -0.4, 0.38, c.brassHi), box(X - 0.04, X + 0.5, y1 - 0.5, y1 - 0.42, -0.3, 0.32, c.brassHi)); const spring = Array.from({ length: 5 }, () => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 18), c.iron); r.rotation.x = PI / 2; P.push(r); return r; }), plate = box(-0.31, 0.31, 0, 0.05, -0.28, 0.25, c.ironLo); P.push(plate);
  const cols = [c.green, c.gold, c.orange, c.green, c.blue], blocks = Array.from({ length: 5 }, (_, i) => { const g = group(box(-0.3, 0.3, 0, 0.32, -0.3, 0.24, cols[i]), box(-0.1, 0.1, 0.1, 0.22, -0.33, -0.3, c.cream)); P.push(g); return g; }), H = 0.34;
  return { obj: group(P), tick: (t) => { // four in the pile; the top one slides out to the right and shrinks away, then the same one comes back in from above the tray
    const u = mod(t, 6), out = smooth(0.8, 1.5, u), gone = smooth(1.9, 2.3, u), back = smooth(3.4, 3.8, u), inn = smooth(4.1, 4.8, u), away = out * (1 - inn), top = y1 - 0.08; const n = 4 - away; blocks.forEach((g, i) => { g.visible = i < 4; if (i > 3) return; g.scale.setScalar(1); g.position.set(0, top - (4 - i) * H + away * H * (i < 3 ? 1 : 0), 0); if (i === 3) { g.position.x = 0.66 * away; const s = Math.max(0.03, u < 3 ? 1 - gone : back); g.scale.setScalar(s); g.visible = s > 0.04; } });
    const low = top - 4 * H + away * H; plate.position.y = low - 0.05; spring.forEach((r, k) => { r.position.y = y0 + 0.14 + (low - 0.1 - y0 - 0.14) * (k / 4); }); void n; } };
});

// The opcode: the 2D drawing's stiff punch card upright in its slotted brass holder, one corner cut, holes through it.
def('bc-punchcard', 'Punch card in a holder', 'Opcode Punch', 'A punch card as tall as a door in a brass holder. Where the holes are says which order it is; the mill\u2019s loom reads the same kind of card.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0, 0.22, -0.46, 0.46, c.brass), box(-0.88, 0.88, 0.22, 0.42, -0.3, -0.07, c.brassHi), box(-0.88, 0.88, 0.22, 0.42, 0.07, 0.3, c.brassHi)], s = new THREE.Shape([[-0.72, 0.2], [0.72, 0.2], [0.72, 2.2], [0.44, 2.5], [-0.72, 2.5]].map(([x, y]) => new THREE.Vector2(x, y)));
  const ROWS = ['10110', '01001', '11010', '00101', '10011']; ROWS.forEach((r, j) => [...r].forEach((v, i) => { if (v === '0') return; const x = -0.5 + i * 0.25, y = 2.02 - j * 0.32, h = new THREE.Path(); h.moveTo(x - 0.075, y - 0.11); h.lineTo(x + 0.075, y - 0.11); h.lineTo(x + 0.075, y + 0.11); h.lineTo(x - 0.075, y + 0.11); h.closePath(); s.holes.push(h); }));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }); g.translate(0, 0, -0.035); P.push(new THREE.Mesh(g, c.cream)); P.push(box(-0.66, 0.36, 2.3, 2.38, -0.045, -0.035, c.navy)); for (let k = 0; k < 6; k++) P.push(box(-0.5 + k * 0.17, -0.42 + k * 0.17, 2.44, 2.47, -0.045, -0.035, c.navyHi));
  const back = M('bolt', { colour: '#24406c', fill: 0.2 }); P.push(box(-0.6, 0.6, 0.42, 2.26, 0.05, 0.09, back)); // a dark sheet behind it, so that the holes read as holes before any wall
  const L = box(-0.56, 0.56, -0.05, 0.05, 0.035, 0.05, M('lampw', { colour: '#ffe08c', emissive: '#c88820' })); L.userData.noShadow = true; P.push(L);
  return { obj: group(P), tick: (t) => { const u = t / 0.9, n = Math.floor(u); L.position.y = 2.02 - mod(n + smooth(0.6, 1, u - n), 5) * 0.32; L.visible = L.position.y > 0.6; } }; // a light goes down behind the rows and shows through the holes
});

// The instruction pointer: the 2D drawing's navy pyramid on brass feet, its pale needle ticking to and fro.
def('bc-metronome', 'Metronome', 'Bytecode Metronome', 'A metronome as tall as a man. Tick, the machine takes the next instruction; tick, the one after: a finger that never stops moving down the list.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.6, 0.6]) for (const z of [-0.42, 0.42]) P.push(at(ball(0.13, c.brassHi), x, 0.1, z)); P.push(box(-0.86, 0.86, 0.16, 0.36, -0.62, 0.62, c.navyHi));
  const py = cylY(1.0, 1.95, c.navy, 4, 0.34); py.rotation.y = PI / 4; py.scale.z = 0.72; P.push(at(py, 0, 1.33, 0)); const tip = cylY(0.36, 0.16, c.brass, 4, 0.12); tip.rotation.y = PI / 4; tip.scale.z = 0.72; P.push(at(tip, 0, 2.39, 0));
  // its front leans back; the scale and the needle lie on it
  const front = new THREE.Group(); at(front, 0, 0.42, -0.53); front.rotation.x = -0.172; P.push(front); front.add(flat([[-0.42, 0.06], [0.42, 0.06], [0.2, 1.62], [-0.2, 1.62]], -0.05, 0.02, c.cream)); for (let k = 0; k < 7; k++) front.add(box(-0.07, 0.07, 0.42 + k * 0.17, 0.455 + k * 0.17, -0.06, -0.05, c.ink));
  const arm = group(box(-0.035, 0.035, 0, 1.85, -0.03, 0.03, c.brassHi), box(-0.13, 0.13, 1.2, 1.42, -0.06, 0.06, c.orange), at(cylZ(0.1, 0.12, c.brass, 14), 0, 0, 0)); at(arm, 0, 0.16, -0.13); front.add(arm);
  return { obj: group(P), tick: (t) => { arm.rotation.z = 0.42 * Math.sin(t * PI / 0.9); } };
});

// The line table: the 2D drawing's brass dividers standing on a small wooden stand, a ticked cream scale between the legs. They open and close from mark to mark.
def('bc-compass', 'Dividers on a stand', 'Offset Caliper', 'A pair of brass dividers and a ruler. They measure how far into the bytecode the machine has got, and read off which line you wrote that was: it is how an error knows its line number.', ({ M }) => {
  const c = { ...pal(M), brass: M('brass', { colour: '#b88a34', fill: 0.26 }), brassHi: M('brass', { colour: '#e0b858', fill: 0.26 }) }, P = [box(-1.2, 1.2, 0, 0.16, -0.5, 0.5, c.woodLo), box(-1.1, 1.1, 0.16, 0.3, -0.42, 0.42, c.wood), box(-1.02, 1.02, 0.3, 0.36, -0.36, 0.0, c.cream)]; for (let k = 0; k < 13; k++) P.push(box(-0.97 + k * 0.16, -0.94 + k * 0.16, 0.36, 0.37, -0.36, k % 3 ? -0.2 : -0.06, c.ink));
  const L = 2.1, legs = [-1, 1].map(() => { const g = group(rod([0, 0, 0], [0, -L * 0.62, 0], 0.09, c.brass, 10, 0.075), rod([0, -L * 0.6, 0], [0, -L, 0], 0.055, c.iron, 8, 0.015), at(cylY(0.1, 0.1, c.brassHi, 12), 0, -L * 0.6, 0)); P.push(g); return g; }), hinge = group(at(cylZ(0.21, 0.24, c.brassHi, 20), 0, 0, 0), at(cylZ(0.09, 0.3, c.navy, 14), 0, 0, 0), at(cylY(0.075, 0.36, c.brass, 12), 0, 0.32, 0), at(ball(0.09, c.brassHi), 0, 0.52, 0)); P.push(hinge);
  const bar = box(-0.5, 0.5, 0, 0.12, -0.13, -0.08, c.cream); P.push(bar); const ticks = Array.from({ length: 5 }, (_, k) => { const b = box(-0.36 + k * 0.17, -0.33 + k * 0.17, 0.04, 0.12, -0.14, -0.13, c.ink); bar.add(b); b.position.sub(bar.position); return b; }); void ticks;
  return { obj: group(P), tick: (t) => { const S = [0.32, 0.48, 0.64, 0.4], u = t / 2, n = Math.floor(u), w = S[mod(n, 4)] + (S[mod(n + 1, 4)] - S[mod(n, 4)]) * smooth(0.6, 0.95, u - n), a = Math.asin(w / L), y = 0.37 + Math.cos(a) * L; legs.forEach((g, i) => { g.position.set(0, y, 0.18); g.rotation.z = (i ? 1 : -1) * a; }); hinge.position.set(0, y, 0.18); bar.position.y = y - L * 0.5; } };
});

// The parse tree: the 2D drawing's three tiers of framed boxes, one, two, four, joined by slanting bars. It stands on a foot like a sign; the light goes down it from the top.
def('bc-parsetree', 'Tree of framed boxes', 'Parse Tree', 'One box over two over four, joined by bars. The compiler reads your line and stands it up like this: the last thing to be worked out at the top, the first at the bottom.', ({ M }) => {
  const c = pal(M), P = [box(-0.9, 0.9, 0, 0.14, -0.4, 0.4, c.navyLo), box(-0.07, 0.07, 0.14, 2.6, 0.1, 0.2, c.navyLo), box(-1.35, 1.35, 0.5, 0.58, 0.08, 0.16, c.navyLo)], N = [[0, 2.72, 0.42, 0.2], [-0.74, 1.74, 0.36, 0.18], [0.74, 1.74, 0.36, 0.18], [-1.12, 0.72, 0.24, 0.24], [-0.38, 0.72, 0.24, 0.24], [0.38, 0.72, 0.24, 0.24], [1.12, 0.72, 0.24, 0.24]];
  const face = (n, k) => M(n, { colour: k, emissive: k }); const F = [['lampw', '#c08020', '#ffe490'], ['maple', '#a84c18', '#ffb060'], ['shrub', '#2c7434', '#a0e880'], ...Array(4).fill(['critter', '#26285c', '#ffff99'])];
  for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) P.push(rod([N[a][0], N[a][1], 0], [N[b][0], N[b][1], 0], 0.05, c.navyHi, 8));
  P.push(box(-0.74, 0.74, 1.7, 1.78, 0.08, 0.14, c.navyLo)); const lit = N.map(([x, y, w, h], i) => { P.push(box(x - w - 0.06, x + w + 0.06, y - h - 0.06, y + h + 0.06, -0.1, 0.12, i < 3 ? c.navyHi : c.brassHi)); const off = box(x - w, x + w, y - h, y + h, -0.15, -0.1, M(F[i][0], { colour: F[i][1], fill: 0.4 })), on = box(x - w, x + w, y - h, y + h, -0.15, -0.1, face(F[i][0], F[i][2])); P.push(off, on); return [on, off]; });
  const ORD = [3, 4, 1, 5, 6, 2, 0]; return { obj: group(P), tick: (t) => { const k = Math.floor(t / 0.8) % 9; lit.forEach(([on, off], i) => { on.visible = i === ORD[k]; off.visible = !on.visible; }); } }; // leaves first, the root last: the order in which it is worked out
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. Things that need a plain wall behind them stand before the brick pier.
const SMALL = ['bc-chopper', 'bc-constpool', 'bc-switchyard', 'bc-bonsai', 'bc-pez', 'bc-punchcard', 'bc-metronome', 'bc-compass'], WIDE = ['bc-parsetree'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'pier', mount: 'floor', at: [-0.8, 0, 7.5], yaw: 6, scale: 0.57, label: 'before the brick pier', only: [...SMALL, ...WIDE] },
  { id: 'wall', mount: 'floor', at: [-8.55, 0, 4.4], yaw: 44, scale: 0.5, label: 'by the wall, left of the loom', only: SMALL.filter((k) => k !== 'bc-chopper' && k !== 'bc-switchyard') },
  { id: 'wheel', mount: 'floor', at: [1.3, 0, 7.8], yaw: 14, scale: 0.57, label: 'before the wheel opening', only: SMALL },
  { id: 'near', mount: 'floor', at: [-1.5, 0, 5.2], yaw: -8, scale: 0.62, label: 'on the boards, right of the middle', mix: false, prefer: [...SMALL, ...WIDE] },
];
}
