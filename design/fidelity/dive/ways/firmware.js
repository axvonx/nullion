// Three ways down into firmware (depth 31): glass, thread, cut steel. Card, takes, credits: ../art/ways-firmware/. The kit and the units: ../descents.js
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part, kit, run, X0, X1 } = SP_WAYS_KIT;
const OPEN = 122, LEFT = 32, RIGHT = 208; // the tunnel under us: its roof at row 113, its walls at x 33 and 207 (at 2.4 m)
let TX = null;
const tex = () => (TX ??= {
  turned: K.canvasTex(64, (x, y) => 0.82 + (hash2(y, 3) - 0.5) * 0.3 + (hash2(x >> 3, y) - 0.5) * 0.12 - (hash2(x * 3, y * 11) > 0.975 ? 0.3 : 0)),      // lathe rings
  milled: K.canvasTex(64, (x, y) => 0.8 + (hash2(x, y >> 4) - 0.5) * 0.18 + 0.05 * (((x + y) >> 2) & 1) + (hash2(x, y) - 0.5) * 0.1 - 0.3 * Math.max(0, tnoise(x / 7, y / 9, 64 / 7) - 0.6)), // cutter marks, stains
  holes: K.canvasTex(64, (x, y) => { const u = (x % 16) - 7.5, v = (y % 16) - 7.5, d = Math.hypot(u, v); return d < 3.4 ? 0.1 : d < 4.6 ? 1.05 : 0.72 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.35 + (hash2(x, y) - 0.5) * 0.08; }), // the core rope's punched board
  lace: K.canvasTex(32, (x, y) => (y % 5 === 0 ? 0.35 : 0.85 + (hash2(x >> 1, y) - 0.5) * 0.3)),
  glass: K.canvasTex(64, (x, y) => 0.7 + 0.25 * Math.max(0, Math.sin((x + y * 0.4) / 9)) ** 6 + (tnoise(x / 9, y / 22, 64 / 9) - 0.5) * 0.3 - (hash2(x * 7, y * 5) > 0.985 ? 0.25 : 0)),
  // the lit screen from behind: phosphor strips with dark gaps, and the great gear of the hall above still showing on it
  screen: K.canvasTex(128, (x, y) => { const u = x - 64, v = (y - 52) * 1.25, r = Math.hypot(u, v), a = Math.atan2(v, u), tooth = Math.cos(a * 12) > 0 ? 44 : 37, on = r < tooth && r > 9 && !(r > 17 && r < 31 && Math.abs(Math.cos(a * 3)) > 0.35); return (x % 4 === 0 ? 0.1 : 1) * (on ? 1 : 0.42) * (y % 3 === 0 ? 0.72 : 1); }),
});
const own = (c, band, col, map, o = {}) => K.mat(c.pal.band(band), col, { map: map ? tex()[map] : null, ...o });
const shiny = (c, band, col, map = 'turned') => own(c, band, col, map, { phong: true, shininess: 26, specular: 0x446644 });
const mesh = (c, geo, mat, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, -z); c.g.add(q); return q; };
const slot = (c) => { const g = new THREE.Group(); c.g.add(g); const k = kit(g, 'firmware', c.pal); k.pal = c.pal; return k; };
const line = (c, pts, r, mat, n = pts.length * 4, sides = 5) => mesh(c, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, -z))), n, r, sides), mat);
const lathe = (c, pts, mat, x, z, from = 0, to = TAU, n = 28) => { const G = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n, from, to - from), u = G.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 6, G.attributes.position.getY(i) / 64); return mesh(c, G, mat, x, 0, z); };
const slab = (c, pts, z, depth, mat) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), G = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); G.translate(0, 0, -z - depth); K.worldUV(G, 64, 64); return mesh(c, G, mat); };
// We come in through a hatch. The room's roof is one sheet from behind the eye to the far end: the moment the eye sank under it, it hid everything built
// above in one drawing. So while a way is still high, the sheet stands aside for a copy that begins at our wall, and the wall leaves by the top of the
// picture as we sink; the nearest beam, which lies right at the eye (0 to 0.22 m off) and flashed across the whole picture, waits too. Both are back as soon
// as the hatch is out of sight. Whether they show is worked out on each look, so nothing is left to put back when a dive is broken off.
const D0 = 160, ROOF = 2.7, lens = () => { const P = window.SP_PHONE; if (!P) return 80 / 160; const E = P.camera.projectionMatrix.elements; return (1 + E[9]) / E[5]; }; // the slope of the picture's top edge
// how far off the hatch's far edge lies (rows): just behind our wall's face, or nearer where a tall phone would still see it from the room's own eye
const edgeOf = (c) => { const P = window.SP_PHONE; return P ? Math.min(D0 + 8, (ROOF - P.camera.position.y) / c.g.scale.x / lens() - 3) : D0 + 8; };
const hatch = (c) => { const slope = lens(), edge = edgeOf(c); let far = null, roofRow = 0;
  const aside = (m, high) => { if (m.userData.aside) return m.userData.aside.push(high); const A = (m.userData.aside = [high]); let own_ = m.visible; Object.defineProperty(m, 'visible', { get: () => own_ && !A.some((f) => f()), set: (v) => { own_ = v; }, configurable: true, enumerable: true }); };
  c.way.push((p) => {
    if (!far) { const root = c.g.parent, scene = root.parent, k = c.g.scale.x, roofs = [], beams = [], b = new THREE.Box3(); scene.updateMatrixWorld(true);
      scene.traverse((m) => { if (!m.isMesh || m.isInstancedMesh) return; for (let q = m; q; q = q.parent) if (q === root) return; b.setFromObject(m); const near = b.max.z > -0.01 && b.min.y > 2.5; if (near && b.max.y - b.min.y < 0.001 && b.min.z < -10) roofs.push(m); else if (near && b.max.y < 2.71 && b.max.z < 0.01 && b.min.z > -0.3) beams.push(m); });
      if (roofs.length !== 1 || beams.length !== 1) throw new Error(`firmware ways: ${roofs.length} roofs and ${beams.length} beams at the eye, want 1 and 1`);
      const roof = roofs[0], P = roof.geometry.attributes.position, U = roof.geometry.attributes.uv, w = new THREE.Vector3(), V3 = (i) => w.fromBufferAttribute(P, i).applyMatrix4(roof.matrixWorld).clone(), v = Array.from({ length: P.count }, (_, i) => V3(i));
      const x0 = Math.min(...v.map((q) => q.x)), x1 = Math.max(...v.map((q) => q.x)), z1 = Math.min(...v.map((q) => q.z)), y = v[0].y; roofRow = (y - root.position.y) / k;
      // its picture lies on it straight, so three corners give it everywhere
      const [A, B, C] = v, det = (B.x - A.x) * (C.z - A.z) - (C.x - A.x) * (B.z - A.z), uv = (x, z) => { const s = ((x - A.x) * (C.z - A.z) - (C.x - A.x) * (z - A.z)) / det, t = ((B.x - A.x) * (z - A.z) - (x - A.x) * (B.z - A.z)) / det; return [U.getX(0) + s * (U.getX(1) - U.getX(0)) + t * (U.getX(2) - U.getX(0)), U.getY(0) + s * (U.getY(1) - U.getY(0)) + t * (U.getY(2) - U.getY(0))]; };
      // the hatch's far edge: the line on the roof that lies under our wall, square to the eye
      const f = new THREE.Vector3(0, 0, -1).applyQuaternion(root.quaternion), dist = edge * k, zAt = (x) => root.position.z + (dist - (x - root.position.x) * f.x) / f.z, corners = [[x0, zAt(x0)], [x1, zAt(x1)], [x1, z1], [x0, z1]], G = new THREE.BufferGeometry(), pos = [], tex_ = [];
      for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(corners[i][0], y, corners[i][1]); tex_.push(...uv(...corners[i])); } G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(tex_, 2)); G.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 6 }, () => [0, -1, 0]).flat(), 3));
      const up = new THREE.Vector3().subVectors(w.set(pos[3], pos[4], pos[5]), new THREE.Vector3(...pos.slice(0, 3))).cross(new THREE.Vector3(pos[6] - pos[0], 0, pos[8] - pos[2])).y; if (up > 0) G.setIndex([0, 2, 1, 3, 5, 4]); // it is seen from below
      far = new THREE.Mesh(G, roof.userData.mat ?? roof.material); far.castShadow = roof.castShadow; far.receiveShadow = roof.receiveShadow; far.matrixAutoUpdate = false; far.matrix.copy(root.matrixWorld).invert(); root.add(far); far.updateMatrixWorld(true);
      const high = () => root.visible && c.high; aside(roof, high); aside(beams[0], high); }
    c.high = roofRow - p.e < slope * edge + 1; far.visible = c.high; }); };
// the tunnel's roof seen cut through, and the ground either side of it (behind the room's own walls, so gone once you stand in it)
const foot = (c, y1) => { const lo = window.SP_PHONE ? 98 : 114; // the phone's eye stands higher, so the roof lies lower in its rows
  hatch(c);
  c.box(X0, X1, lo, y1, -4, 70, c.m('stone', 'plate')); c.box(X0, X1, lo, 119, -8, 0, c.m('iron', 'plate')); c.rivets(run(X0, X1, y1 - 5, -9, 15, 1.5));
  { const e = edgeOf(c) - D0; if (e < -4) { c.box(X0, X1, lo, 113, e - 2, 0, c.m('stone', 'plate')); c.box(X0, X1, 113, 117, e - 4, 0, c.m('iron', 'plate')); c.rivets(run(X0, X1, 106, e - 3, 15, 1.6)); } } // the hatch's sill, where its edge comes nearer than the wall
  c.box(X0, X1, y1 - 10, y1, -8, 0, c.m('iron', 'plate')); for (let x = X0 + 4, i = 0; x < X1; x += 52, i++) { c.box(x, x + 9, 119, y1 - 10, -12, 0, c.m('iron', 'plate')); c.rivets([[x + 4.5, 124, -13, 1.8], [x + 4.5, y1 - 16, -13, 1.8], [x + 4.5, (119 + y1) / 2, -13, 1.8]]); if (i % 2) for (let y = 138; y < y1 - 14; y += 7) c.box(x + 15, x + 46, y, y + 3, -5, 0, c.m('dark')); }
  c.pipeX(129, -14, 4.2, c.m('wood', 'cast')); c.pipeX(139, -10, 2.2, c.m('brass'));
  // on the phone the way is turned with its lens, the room's walls are not: there the ground stands square to the walls, outside them, each side meeting our wall
  const P = window.SP_PHONE; for (const side of [-1, 1]) { const a = side < 0 ? -260 : RIGHT, b = side < 0 ? LEFT : 560, q = P ? slot(c) : c;
    if (P) { const A = P.camera, k = c.g.scale.x, f = new THREE.Vector3(0, 0, -1).applyQuaternion(A.quaternion), x = side < 0 ? -1 : 1.6, z = A.position.z + (D0 * k - (x - A.position.x) * f.x) / f.z, at = new THREE.Matrix4().makeScale(k, k, k).setPosition(-100 * k, 1, z); // rows and columns as the approved eye counts them
      c.g.parent.updateMatrixWorld(true); q.g.matrixAutoUpdate = false; q.g.matrix.copy(new THREE.Matrix4().compose(A.position, A.quaternion, new THREE.Vector3(1, 1, 1)).multiply(c.g.matrix)).invert().multiply(at); }
    q.box(a, b, -75, P ? 113 : lo, -4, 20, q.m('brick', 'stone')); q.box(side < 0 ? b - 9 : a, side < 0 ? b : a + 9, -75, P ? 113 : lo, -8, 0, q.m('iron', 'plate')); }
};
const floorAbove = (c, y) => { c.box(X0, X1, y - 14, y, -10, 70, c.m('dark', 'plate')); c.box(X0, X1, y - 20, y - 14, -13, 70, c.m('iron', 'plate')); c.rivets(run(X0, X1, y - 7, -11, 17, 1.8)); };

SP_ADD('firmware', { D: 2.4, vx: 100, vy: 80, f: 160, light: 0xffffff, soft: 0xffffff, brick: ['plate', '#176a36'], stone: ['plate', '#1f8a46'], iron: ['steel', '#38c066'], dark: ['dark', '#125a2c'], wood: ['jamb', '#2c9a50'], brass: ['bolt', '#50e080'], pale: ['wheel', '#86f4a6'], lamp: ['bulb', '#a8ffb8'], bright: 7, haze: 1.6 }, {
  // ---- cut steel: the inside of a vast lock. The key slides in under you, the pins rise and line up, the bolt draws aside ----
  pins: { name: 'Down the pins of a lock', seconds: 2.8, open: OPEN, top: 900, ease: 0.6, build(c, w) {
    const XS = [0, 60, 120, 180, 240, 300], R = 21, SHEAR = 480, CAP = 846, shell = own(c, 'plate', '#1f8a46', 'milled'), plug = own(c, 'steel', '#2ca652', 'milled'), bore = own(c, 'jamb', '#1c7a3c', 'turned', { side: THREE.DoubleSide }), pin = shiny(c, 'steel', '#38bc62', 'cast'), tipm = shiny(c, 'bolt', '#4cd878', 'cast'), key1 = shiny(c, 'steel', '#30a456', 'turned'), wire = shiny(c, 'wheel', '#86f4a6', '');
    floorAbove(c, w.top); c.box(X0, X1, CAP, w.top - 20, 0, 60, c.m('stone', 'plate'));
    // the block, cut through its bores: ribs between, half-round walls behind
    const ribs = (y0, y1, z, mat) => { let a = X0; for (const x of [...XS, null]) { const b = x === null ? X1 : x - R; c.box(a, b, y0, y1, z, 60, mat); a = x + R; } };
    ribs(SHEAR + 3, CAP, 0, shell); ribs(440, SHEAR - 3, -3, plug); for (const x of XS) { lathe(c, [[R, SHEAR + 3], [R, CAP]], bore, x, 0, Math.PI / 2, 1.5 * Math.PI, 10); lathe(c, [[R, 440], [R, SHEAR - 3]], bore, x, 0, Math.PI / 2, 1.5 * Math.PI, 10); }
    c.box(X0, X1, SHEAR - 3, SHEAR + 3, 30, 34, c.m('lamp', '', 1)); // light in the gap where the two halves meet
    for (const y of [812, 700, 610]) c.lots(c.CYL, c.m('dark'), [30, 90, 210, 270].map((x) => [x, y, 0, 5, 1.5, 5, 0, Math.PI / 2])), c.lots(new THREE.TorusGeometry(1, 0.22, 5, 14), c.m('iron'), [30, 90, 210, 270].map((x) => [x, y, -1, 6, 6, 4]));
    for (const x of XS) { c.put(new THREE.CylinderGeometry(R - 1, R - 1, 34, 18), shiny(c, 'steel', '#38c066'), x, CAP - 6, 2); c.lots(new THREE.TorusGeometry(1, 0.06, 4, 18), c.m('dark'), [0, 1, 2, 3, 4].map((i) => [x, CAP - 20 + i * 7, 2, R - 0.5, R - 0.5, R, 0, Math.PI / 2])); }
    // the key: its cut edge as heights along it, tip to the right
    const cut = [428, 404, 436, 412, 440, 420], KB = 286, at = (u) => { if (u > 330) return 440 - (u - 330) * 1.5; let i = 0; while (i < 5 && u > XS[i + 1]) i++; if (u <= 0) return u > -9 ? cut[0] : Math.min(446, cut[0] + (-9 - u)); if (u >= 300) return u < 309 ? cut[5] : Math.min(440, cut[5] + (u - 309)); const d = u - XS[i], a = cut[i], b = cut[i + 1], pa = a + Math.max(0, d - 9), pb = b + Math.max(0, 51 - d); return Math.min(450, pa, pb); };
    const k = slot(c), prof = [[-330, KB], [-330, 446]]; for (let u = -320; u <= 330; u += 3) prof.push([u, at(u)]); prof.push([392, 352], [398, 342], [392, KB]); { const s = new THREE.Shape(prof.map(([x, y]) => new THREE.Vector2(x, y))), G = new THREE.ExtrudeGeometry(s, { depth: 20, bevelEnabled: true, bevelSize: 1.6, bevelThickness: 1.6, bevelSegments: 1 }); G.translate(0, 0, -22); K.worldUV(G, 64, 64); k.g.add(new THREE.Mesh(G, key1)); }
    k.box(-330, 380, 318, 330, -2.6, 2, k.m('dark', 'plate')); k.box(-330, 380, 330, 333, -3.4, 2, k.m('pale')); k.lots(k.CYL, k.m('dark'), Array.from({ length: 26 }, (_, i) => [-318 + i * 27, 374, -1.8, 8, 2, 8, 0, Math.PI / 2]).filter((_, i) => hash2(i, 9) > 0.3)); k.lots(new THREE.TorusGeometry(1, 0.14, 5, 16), k.m('pale'), Array.from({ length: 26 }, (_, i) => [-318 + i * 27, 374, -2.4, 9, 9, 8])); k.lots(k.HEAD, k.m('brass'), Array.from({ length: 44 }, (_, i) => [-322 + i * 16, 302, -2, 3, 3, 2]).filter((_, i) => hash2(i, 4) > 0.45)); // struck marks, its own pattern
    { const E = prof.slice(1, -3).map(([x, y]) => [x, y + 0.4, -3]); line(k, E, 1.5, k.m('pale'), E.length * 2, 4); }
    { // its flutes, and the maker's number struck in: 4E 55 4C 4C spells NULL
      for (const y of [291, 295, 309, 313]) k.box(-330, 386, y, y + 1.6, -2.3, 2, k.m('dark')); k.box(-330, 384, 387, 388.6, -2.3, 2, k.m('dark'));
      const G = { N: '10001 11001 10101 10011 10001 10001 10001', O: '01110 10001 10001 10001 10001 10001 01110', E: '11111 10000 10000 11110 10000 10000 11111', C: '01110 10001 10000 10000 10000 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110', 3: '11110 00001 00001 01110 00001 00001 11110', 4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110' }, a = 3.1, L = [];
      [...'4E 55 4C 4C  NO 31  4E 55 4C 4C'].forEach((ch, i) => { if (ch !== ' ') G[ch].split(' ').forEach((row, j) => [...row].forEach((v, u) => { if (v === '1') L.push([-262 + (i * 6 + u) * a, 361 - j * a, -2.2, a, a, 1]); })); });
      const B = new THREE.BoxGeometry(1, 1, 1); k.lots(B, k.m('pale'), L.map(([x, y, , w_, h]) => [x + 0.9, y - 0.9, -1.9, w_, h, 1])); k.lots(B, k.m('dark'), L); }
    // the keyway it runs in
    c.box(X0, X1, 262, 444, 44, 60, c.m('dark', 'plate')); c.box(X0, X1, 262, 284, -3, 60, plug); c.box(X0, X1, 278, 284, -7, 40, c.m('iron', 'plate')); c.rivets(run(X0, X1, 270, -4, 20, 1.9));
    // springs, driver pins (waisted), key pins (pointed): each rides the key's edge
    const spring = (R0, r0, turns, len) => { const n = turns * 14, G = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), n, 1, 5), P = G.attributes.position, N = G.attributes.normal; for (let i = 0; i <= n; i++) for (let j = 0; j <= 5; j++) { const h = (i / n) * turns * TAU, a = (-j / 5) * TAU, C = Math.cos(h), S = Math.sin(h); P.setXYZ(i * 6 + j, C * (R0 + r0 * Math.cos(a)), i / n + (r0 * Math.sin(a)) / len, S * (R0 + r0 * Math.cos(a))); N.setXYZ(i * 6 + j, C * Math.cos(a), Math.sin(a), S * Math.cos(a)); } return G; }, SG = spring(15, 3, 15, 290);
    const DRV = [[4, 0], [17, 0], [18, 3], [18, 16], [12, 21], [12, 43], [18, 48], [18, 61], [16, 64], [4, 64]], sets_ = XS.map((x, i) => { const L = SHEAR - cut[i], a = lathe(c, [[0.5, 0], [5, 2], [18, 15], [18, L - 2], [17, L], [2, L]], tipm, x, 2, 0, TAU, 18), b = lathe(c, DRV, pin, x, 2, 0, TAU, 18), s = mesh(c, SG, wire, x, 0, 2); return { a, b, s, L, x }; });
    // the bolt across the tunnel's mouth
    const bolt = slot(c); { const q = lathe(bolt, [[0.5, 0], [7, 0], [7, 3], [12, 3], [12, 0], [19, 0], [27, 11], [27, 52], [24, 54], [24, 60], [27, 62], [27, 70], [24, 72], [24, 78], [27, 80], [27, 190], [24, 192], [24, 200], [27, 202], [27, 330]], shiny(c, 'steel', '#40cc6c', 'cast'), 0, 0, 0, TAU, 26); q.position.set(-70, 70, 74); q.rotation.z = -Math.PI / 2; bolt.box(24, 116, 66, 74, -103, -90, bolt.m('dark', 'plate')); bolt.rivets([...run(-46, 10, 86, -95, 14, 2), ...run(132, 230, 86, -95, 14, 2), ...run(-46, 10, 54, -95, 14, 2), ...run(132, 230, 54, -95, 14, 2)], bolt.m('brass')); } // nearer than the room's sign, and it runs home into the right wall
    // what draws it: a cam with a crank, turning as the bolt goes
    const cam = slot(c); { const q = cam.put(new THREE.CylinderGeometry(33, 33, 9, 30), shiny(c, 'steel', '#38bc62', 'milled'), 0, 0, 0); q.rotation.x = Math.PI / 2; cam.lots(new THREE.TorusGeometry(1, 0.06, 5, 30), cam.m('brass'), [[0, 0, -5, 32, 32, 20], [0, 0, -5, 20, 20, 16]]); cam.rivets(Array.from({ length: 8 }, (_, i) => [Math.cos(i * TAU / 8) * 26, Math.sin(i * TAU / 8) * 26, -5, 2.4])); cam.beam(0, 0, 0, 40, -10, 10, cam.m('brass', 'cast')); for (const [y, r] of [[0, 9], [38, 8]]) { cam.put(new THREE.CylinderGeometry(r, r, 14, 16), cam.m('pale'), 0, y, -11).rotation.x = Math.PI / 2; cam.put(new THREE.CylinderGeometry(r * 0.5, r * 0.5, 4, 6), cam.m('dark'), 0, y, -19).rotation.x = Math.PI / 2; } cam.g.position.set(232, 170, 14); }
    c.way.push((p) => { cam.g.rotation.z = 0.9 - 2.3 * sm(part(p.t, 0.52, 0.8)); }); c.lamp(48, 168, -22);
    c.way.push((p) => { const s = 720 * (1 - sm(part(p.t, 0.08, 0.52))); k.g.position.x = -s; for (const q of sets_) { const u = q.x + s, y = Math.max(396, u > 398 ? 0 : at(u)); q.a.position.y = y; q.b.position.y = y + q.L + 1; const y0 = y + q.L + 65; q.s.position.y = y0; q.s.scale.y = CAP - 22 - y0; } const o = part(p.t, 0.62, 0.8) ** 1.4; bolt.g.position.x = o * 300; bolt.g.visible = o < 1; });
    // a rod and its spring close by the eye, seated on the ledge the bolt runs under
    c.box(X0, X1, 214, 236, -92, 40, own(c, 'steel', '#2ca652', 'milled')); c.box(X0, X1, 236, 262, 0, 60, plug); c.rivets(run(X0, X1, 225, -93, 12, 1.4)); lathe(c, [[3, 236], [3, 1100]], own(c, 'pipe', '#2c9a50', 'lace'), 64, -82, 0, TAU, 12); mesh(c, spring(8, 1.5, 24, 420), wire, 64, 246, -82).scale.y = 420; c.put(new THREE.CylinderGeometry(11, 11, 10, 14), c.m('iron', 'plate'), 64, 241, -82); c.put(new THREE.CylinderGeometry(11, 11, 10, 14), c.m('iron', 'plate'), 64, 670, -82);
    foot(c, 214);
    c.lamps.push([150, 790, -75], [110, 580, -85], [170, 375, -95]); } },
});
}
