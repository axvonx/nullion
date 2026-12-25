// Three ways down into runtime (depth 3), the first fall of nearly every day: short and bright. Card, takes, credits: ../art/ways-runtime/. The kit and the units: ../descents.js
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part, kit, run, X0, X1 } = SP_WAYS_KIT;
const F = { D: 2.4, vx: 150, vy: 80, f: 105 }, k = F.D / F.f, EYE = [6, 6.7, 8.7]; // the approved eye in the room's metres; it looks along -x, so right is +z
const mesh = (c, geo, mat, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, -z); c.g.add(q); return q; };
const slot = (c) => { const g = new THREE.Group(); c.g.add(g); const s = kit(g, 'runtime', c.pal); s.pal = c.pal; return s; };
// The approved wide eye looks 2.6 degrees down and turned to the left; the stage turns only the phone's sets with their lens. So we turn ours.
const PITCH = -0.045, TURN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), new THREE.Vector3(-10, PITCH * 10, 0), new THREE.Vector3(0, 1, 0)));
const face = (c) => { const root = c.g.parent, p = root.position; if (Math.hypot(p.x - EYE[0], p.y - EYE[1], p.z + EYE[2]) > 1e-3) throw new Error('runtime ways: the eye is not where the approved picture has it'); if (!window.SP_PHONE) root.quaternion.copy(TURN); c.mid = -c.g.position.x / k; root.userData.way = true; };
const ours = (m) => { for (let q = m; q; q = q.parent) if (q.userData.way) return true; return false; }; // of any of the ways: several may stand in the room at once
// what belongs to the room (its roof, the valley) stands true: a slot in rows and columns as the kit counts them, but upright. Z, Y, X: the room's metres in it
const level = (c) => { const s = slot(c); if (!window.SP_PHONE) { const G = new THREE.Matrix4().makeScale(k, k, k).setPosition(-c.mid * k, 0, -F.D), up = new THREE.Matrix4().makeRotationX(-Math.atan(PITCH)); s.g.matrixAutoUpdate = false; s.g.matrix.copy(G).invert().multiply(up).multiply(G); }
  return Object.assign(s, { mid: c.mid, Z: (z) => c.mid + (z - EYE[2]) / k, Y: (y) => (y - EYE[1]) / k, X: (x) => (EYE[0] - x - F.D) / k }); };
const roofY = (z) => 13.8 - Math.abs(z - 4) * (2.8 / 6);
// ---- the way in ---------------------------------------------------------------------------------------------------------
// The roof is one sheet over the eye: whole, it would hide everything above it the moment the eye sank through. While its opening is in sight it stands aside
// for pieces of itself with a real hole; both are back as soon as the hole has left the picture. The sunlight goes on falling as if it were whole.
const aside = (m, off) => { if (m.userData.aside) return m.userData.aside.push(off); const A = (m.userData.aside = [off]); let own = m.visible; Object.defineProperty(m, 'visible', { get: () => own && !A.some((f) => f()), set: (v) => { own = v; }, configurable: true, enumerable: true }); };
const slopeOf = () => { const P = window.SP_PHONE; if (!P) return F.vy / F.f + PITCH; const E = P.camera.projectionMatrix.elements; return (1 + E[9]) / E[5]; };
// the towers' hole: as far as their back wall, but nearer on the phone, whose lens would still see that far edge from the room's own eye
const farEdge = () => (window.SP_PHONE ? 3.1 : 2.5);
const hatch = (c, { x0, z0 = 4, z1 = 11.3, lantern = true }) => { let set = null;
  c.way.push((p) => {
    if (!set) { const root = c.g.parent, scene = root.parent, b = new THREE.Box3(), roofs = [], crown = []; scene.updateMatrixWorld(true);
      scene.traverse((m) => { if (!m.isMesh || m.isInstancedMesh || ours(m)) return; b.setFromObject(m); if (b.max.x > 7 && b.min.x < -7 && b.max.y < 13.9 && b.min.y > 10 && b.min.z < -11 && b.max.z < -3.9) roofs.push(m); else if (b.min.y > 13.7 && b.max.y < 18.5 && b.max.z < -1.9 && b.min.z > -6.2 && b.max.x < 9) crown.push(m); });
      if (roofs.length !== 1 || crown.length < 8) throw new Error(`runtime ways: ${roofs.length} front roofs and ${crown.length} pieces of its lantern, want 1 and some`);
      const roof = roofs[0], P = roof.geometry.attributes.position, U = roof.geometry.attributes.uv, v = [0, 1, 2].map((i) => new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(roof.matrixWorld)), [A, B, C] = v, det = (B.x - A.x) * (C.z - A.z) - (C.x - A.x) * (B.z - A.z);
      const uv = (x, z) => { const s = ((x - A.x) * (C.z - A.z) - (C.x - A.x) * (z - A.z)) / det, t = ((B.x - A.x) * (z - A.z) - (x - A.x) * (B.z - A.z)) / det; return [0, 1].map((n) => { const g = n ? 'getY' : 'getX'; return U[g](0) + s * (U[g](1) - U[g](0)) + t * (U[g](2) - U[g](0)); }); };
      const pos = [], tx = [], quad = (xa, xb, za, zb) => { if (xb - xa < 0.01 || zb - za < 0.01) return; for (const [x, z] of [[xa, zb], [xb, zb], [xb, za], [xa, zb], [xb, za], [xa, za]]) { pos.push(x, roofY(z), -z); tx.push(...uv(x, -z)); } };
      quad(-7.7, x0, 4, 11.3); quad(x0, 7.7, 4, z0); quad(x0, 7.7, z1, 11.3);
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(tx, 2)); G.computeVertexNormals();
      const cut = new THREE.Mesh(G, roof.userData.mat ?? roof.material); cut.receiveShadow = roof.receiveShadow; cut.castShadow = roof.castShadow; cut.matrixAutoUpdate = false; cut.matrix.copy(root.matrixWorld).invert(); root.add(cut);
      set = { cut }; const high = () => root.visible && c.high; aside(roof, high); if (!lantern) for (const m of crown) aside(m, high); }
    // how high the hole's far edge stands in the picture
    const eye = p.e * k * Math.cos(Math.atan(PITCH)) + EYE[1], P = window.SP_PHONE, up = slopeOf(), far = EYE[0] - x0 - (P ? 0 : p.e * k * -PITCH) + 0.15, reach = far * up; // metres above the eye the picture's top edge sees there
    c.high = roofY(z1) - eye < reach + 0.05; set.cut.visible = c.high; }); };

// ---- the light --------------------------------------------------------------------------------------------------------------
// The sun is going down on the square and gone in the valley: the room's own sky, sun and mist turn on the way down. `day`: 1 above row `from`, 0 below row `to`; at 0 every
// value is the room's own. Worked out on each look, so nothing is left to put back when a dive is broken off.
const daylight = (c, from, to) => { let on = false;
  c.way.push((p) => { c.day = sm((p.e - to) / (from - to)); if (on) return; on = true; const root = c.g.parent, scene = root.parent, mine = () => (root.visible ? c.day : 0); if (scene.userData.days) return void scene.userData.days.push(mine);
    const days = (scene.userData.days = [mine]), day = () => Math.max(...days.map((f) => f())), C = (h) => new THREE.Color(h); let n = 0;
    const turn = (o, key, far) => { let own = o[key]; const mix = own?.isColor ? new THREE.Color() : 0; Object.defineProperty(o, key, { get: () => { const d = day(); return !d ? own : own.isColor ? mix.copy(own).lerp(far, d) : own + (far - own) * d; }, set: (v) => { own = v; }, configurable: true, enumerable: true }); };
    scene.traverse((m) => { if (ours(m)) return; const U = m.isMesh && m.material.uniforms; if (U?.cTop) { n++; for (const [q, h] of [['cTop', '#3a62b8'], ['cMid', '#6c88cc'], ['cHor', '#f8b8a0'], ['cCl', '#ffc8b0'], ['cClS', '#a890b0']]) turn(U[q], 'value', C(h)); } else if (m.isDirectionalLight) { n++; turn(m, 'color', C(0xfff0d2)); turn(m, 'intensity', 3.8); } else if (m.isHemisphereLight) { n++; turn(m, 'color', C(0xb8d4f4)); turn(m, 'groundColor', C(0x90986a)); turn(m, 'intensity', 2.6); } });
    if (n !== 3) throw new Error(`runtime ways: ${n} of sky, sun and sky light found, want 3`); turn(scene.fog, 'color', C('#b8d8ec')); }); };
// ---- shapes -----------------------------------------------------------------------------------------------------------------
let TX = null;
const tex = () => (TX ??= {
  crag: K.canvasTex(64, (x, y) => 0.78 + (tnoise(x / 4, y / 16, 16) - 0.5) * 0.5 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.3 - (hash2(x * 3, y * 7) > 0.95 ? 0.3 : 0)), // hanging folds, stippled
  tiles: K.canvasTex(32, (x, y) => (x % 8 === 0 ? 0.5 : 0.8 + 0.2 * Math.sin(((x % 8) / 8) * Math.PI)) * (y % 8 === 0 ? 0.7 : 1)),
  book: K.canvasTex(48, (x, y) => { const u = x % 4, v = y % 4, col = x >> 2, row = y >> 2; if (x < 2 || x > 45) return 0.82; const len = hash2(col, 77) > 0.4, on = hash2(col * 3 + 1, len ? row >> 1 : row) > 0.66; return on && u < 3 && (len || v < 3) ? 0.1 : (y % 64 === 0 ? 0.55 : 0.95 + (hash2(x, y) - 0.5) * 0.08); }, { h: 128 }), // the punched book, two leaves
  diamond: K.canvasTex(32, (x, y) => { const a = (x + y) % 16, b = (x - y + 32) % 16; return a === 0 || b === 0 ? 0.62 : ((x + y) >> 4) + ((x - y + 32) >> 4) & 1 ? 0.86 : 1; }),
  tin: K.canvasTex(32, (x, y) => 0.55 + 0.5 * Math.max(0, Math.sin((x / 32) * Math.PI * 4)) ** 3 + (tnoise(x / 4, y / 8, 8) - 0.5) * 0.15),
  turf: K.canvasTex(64, (x, y) => 0.75 + (hash2(x, y >> 3) - 0.5) * 0.4 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.2),
});
const own = (c, band, col, map, o = {}) => K.mat(c.pal.band(band), col, { map: map ? tex()[map] : null, ...o });
const line = (c, pts, r, mat, n = pts.length * 4, sides = 5) => mesh(c, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, -z))), n, r, sides), mat);
const rod = (c, a, b, r, mat, sides = 8) => { const A = new THREE.Vector3(a[0], a[1], -a[2]), B = new THREE.Vector3(b[0], b[1], -b[2]), d = B.clone().sub(A), q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), sides), mat); q.position.copy(A).addScaledVector(d, 0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); c.g.add(q); return q; };
// a string of flags between two points; they stir
const bunting = (c, a, b, sag, n, size) => { const at = (t) => [a[0] + (b[0] - a[0]) * t - Math.sin(t * Math.PI) * sag[0], a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag[1], a[2] + (b[2] - a[2]) * t]; line(c, Array.from({ length: 9 }, (_, i) => at(i / 8)), 0.8, c.m('white'), 32, 4);
  const S = new THREE.Shape([[0, 0.5], [0, -0.5], [1.25, 0]].map((p) => new THREE.Vector2(...p))), G = new THREE.ExtrudeGeometry(S, { depth: 0.06, bevelEnabled: false }), M = [c.m('red'), c.m('brass'), c.m('white'), c.m('cloth'), own(c, 'neon', '#38c8d8', '')], o = new THREE.Object3D(), I = M.map((m) => { const q = new THREE.InstancedMesh(G, m, Math.ceil(n / M.length)); q.frustumCulled = false; c.g.add(q); return q; });
  const pose = (t) => { for (let i = 0; i < Math.ceil(n / M.length) * M.length; i++) { const p = at((i + 0.5) / (Math.ceil(n / M.length) * M.length)); o.position.set(p[0], p[1], -p[2]); o.rotation.set(0, 0.45 * Math.sin(t * 5 + i * 0.9) + 0.2, -0.35 + 0.2 * Math.sin(t * 4 + i * 1.7)); o.scale.setScalar(size); o.updateMatrix(); I[i % M.length].setMatrixAt(Math.floor(i / M.length), o.matrix); } for (const q of I) q.instanceMatrix.needsUpdate = true; };
  c.moving.push(pose); };
// a nose of rock: a column of folds that draws in and ends in torn tongues (Hokusai's cliff)
const crag = (c, { x, z, y0, y1, r, seed, mat }) => { const n = 40, m = 14, pos = [], idx = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = -2.1 + (4.2 * i) / n, tip = y1 + tnoise(i / 3.2, seed, 64) ** 1.5 * (y0 - y1) * 0.62, v = j / m, y = y0 + (tip - y0) * v, fold = 0.8 + 0.34 * tnoise(i / 2.3, seed + 5 + v * 0.7, 64) + 0.2 * (tnoise(i / 1.1, v * 6 + seed, 64) - 0.5), q = r * fold * (1 - 0.5 * v ** 1.6) * (v > 0.93 ? 0.72 : 1); pos.push(x + Math.sin(a) * q, y, -(z - Math.cos(a) * q)); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, d = a + n + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  let G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setIndex(idx); G = G.toNonIndexed(); G.computeVertexNormals(); K.worldUV(G, 64, 64); mesh(c, G, mat); const at = (i, j) => { const p = (j * (n + 1) + i) * 3; return [pos[p], pos[p + 1], -pos[p + 2]]; }; return { at, n, m }; };
const CONE = new THREE.ConeGeometry(1, 1, 7, 1);
// a spruce: three skirts and a stem
const spruces = (c, list) => { const G = own(c, 'tree', '#3c8a5c', 'turf'); c.lots(CONE, G, list.flatMap(([x, y, z, s]) => [[0.3, 1], [0.62, 0.76], [0.92, 0.5]].map(([h, r]) => [x, y + s * h, z, s * 0.34 * r, s * 0.52, s * 0.34 * r]))); c.lots(c.CYL, c.m('earth'), list.map(([x, y, z, s]) => [x, y, z, s * 0.05, s * 0.3, s * 0.05])); };
// the edge of the square: turf, earth with stones, a deck of joists on a red beam
const edge = (c, T, deep = 230) => { const red = c.m('red', 'plate'), turf = own(c, 'slope', '#58c040', 'turf');
    c.box(X0, X1, T - 9, T, -9, deep, turf); c.lots(CONE, turf, Array.from({ length: 90 }, (_, i) => [X0 + i * 5.4 + hash2(i, 1) * 4, T - 10 - hash2(i, 2) * 4, -9, 2.6, 9 + hash2(i, 3) * 11, 1.6, Math.PI + (hash2(i, 4) - 0.5) * 0.5]));
    c.box(X0, X1, T - 34, T - 9, -4, deep, own(c, 'timber', '#b07a4a', 'crag')); c.lots(c.ROCK, c.m('grey'), Array.from({ length: 34 }, (_, i) => { const r = 3 + hash2(i, 9) * 5; return [X0 + i * 14 + hash2(i, 5) * 9, T - 14 - hash2(i, 6) * 17, -5, r * 1.4, r * 0.8, r, hash2(i, 7) * 3, hash2(i, 8) * 3]; }));
    c.box(X0, X1, T - 40, T - 34, -8, deep, c.m('pale', 'wood')); for (let x = X0 + 6; x < X1; x += 32) c.box(x, x + 11, T - 53, T - 40, -13, deep, c.m('wood', 'wood')); for (const z of [2, 110, 214].filter((q) => q < deep)) c.box(X0, X1, T - 65, T - 53, z, z + 12, red); c.rivets(run(X0 + 11, X1, T - 59, 1, 32, 2.2), c.m('brass')); };

SP_ADD('runtime', { D: F.D, vx: F.vx, vy: F.vy, f: F.f, light: 0xffc880, soft: 0xfff0dc, brick: ['brick', '#a85c38'], stone: ['stone', '#a4a6ae'], earth: ['timber', '#7a4c28'], iron: ['iron', '#8088a0'], dark: ['iron', '#3a3a48'], red: ['paint', '#d04040'], brass: ['brass', '#d8a038'], lamp: ['glow', '#ffd890'], wood: ['timber', '#c08850'], pale: ['timber', '#e4b878'], cream: ['marble', '#f0e8d8'], cloth: ['cloth', '#9a60c8'], ore: ['ore', '#e8a850'], grey: ['waste', '#8a8290'], white: ['enamel', '#e8ecf4'], bright: 6, haze: 6 }, {
  // ---- open air: the square stands on thin posts over a drop -------------------------------------------------------------------
  ledge: { name: 'Off the edge of the square', seconds: 2, open: 214, top: 730, ease: 0.6, build(c, w) { face(c); daylight(c, 500, 225); hatch(c, { x0: 3, z0: 6.3, z1: 10.6 }); const T = w.top, L = level(c), red = c.m('red', 'plate');
    edge(c, T);
    // the nose of rock it leans on, spruces and bushes along its folds
    const R = crag(c, { x: -58, z: 210, y0: T - 50, y1: 462, r: 150, seed: 3, mat: own(c, 'timber', '#e0b470', 'crag', { side: THREE.DoubleSide }) }), green = own(c, 'tree', '#4a9a68', 'turf'); c.lots(c.BALL, green, Array.from({ length: 80 }, (_, i) => { const p = R.at(12 + Math.floor(hash2(i, 21) * 26), 1 + Math.floor(hash2(i, 22) * 12)), r = 3 + hash2(i, 23) * 6; return [p[0], p[1], p[2] - 2, r * 1.3, r * 0.8, r]; }));
    // red posts, far too thin for it, stood on the rock and raked against it
    for (const [x, z, X, Y, Z] of [[128, 12, 34, 500, 150], [196, 110, 74, 594, 190], [262, 12, 84, 572, 170], [306, 110, 80, 544, 190], [62, 12, 26, 545, 110]]) rod(c, [x, T - 64, z + 6], [X, Y, Z], 3.2, red);
    // a gallery hung on the rock: yellow roof, rail, lit windows, posts
    { const x0 = -6, x1 = 78, y = 540, z0 = 8, z1 = 90, tile = own(c, 'brass', '#f0b840', 'tiles'); c.box(x0 - 6, x1 + 6, y, y + 6, z0 - 8, z1, c.m('pale', 'wood')); c.box(x0 + 8, x1 - 8, y + 6, y + 46, z0 + 14, z1, c.m('cream')); for (const x of [18, 40, 62 - 6]) { c.box(x - 6, x + 6, y + 14, y + 36, z0 + 12, z0 + 16, c.m('lamp', '', 1)); c.box(x - 0.8, x + 0.8, y + 14, y + 36, z0 + 11, z0 + 13, red); c.box(x - 7, x + 7, y + 24, y + 26, z0 + 11, z0 + 13, red); }
      for (const x of [x0, x0 + 26, x1 - 26, x1]) { c.pipeY(x, z0 - 4, 1.8, red, y + 6, y + 50); rod(c, [x, y, z0 - 4], [x - 6, y - 92 - x * 0.2, z0 + 60], 1.7, red); } for (const h of [11, 19]) c.box(x0, x1, y + h, y + h + 1.8, z0 - 5, z0 - 3, red); c.lots(c.CYL, red, run(x0 + 6, x1, y + 12, z0 - 4, 7).map(([x, q, z]) => [x, q, z, 0.7, 14, 0.7]));
      const S = new THREE.Shape(); S.moveTo(x0 - 16, y + 50); S.quadraticCurveTo(x0 + 6, y + 54, x0 + 16, y + 76); S.lineTo(x1 - 16, y + 76); S.quadraticCurveTo(x1 - 6, y + 54, x1 + 16, y + 50); S.closePath(); const G = new THREE.ExtrudeGeometry(S, { depth: z1 - z0 + 16, bevelEnabled: false, curveSegments: 6 }); G.translate(0, 0, -z1); K.worldUV(G, 32, 32); mesh(c, G, tile); c.box(x0 - 16, x1 + 16, y + 47, y + 51, z0 - 18, z1, red); c.lots(c.BALL, c.m('lamp', '', 1), [[x0 - 8, y + 42, z0 - 14, 3.4], [x1 + 8, y + 42, z0 - 14, 3.4]]); }
    spruces(c, [[66, 582, 60, 52], [88, 632, 96, 40], [40, 500, 84, 40], [-14, 490, 70, 44]]);
    // the ropeway: a wheel under the deck, a wheel on the roof, a cabin coming up as you go down
    const hx = 246, foot = L.Y(roofY(8.7 + (hx - 150) * k)); for (const y of [T - 78, foot + 38]) { const q = mesh(c, new THREE.TorusGeometry(15, 2.4, 6, 22), c.m('iron'), hx, y, 14); q.rotation.y = 0.35; const s = c.lots(c.CYL, c.m('iron'), [0, 1, 2].map((i) => [hx, y, 14, 1.2, 28, 1.2, (i * Math.PI) / 3])); void s; c.box(hx - 3, hx + 3, y - 3, y + 3, 8, 22, c.m('brass')); }
    c.box(hx - 5, hx + 5, T - 78, T - 53, 18, 24, red); for (const d of [-1, 1]) { rod(c, [hx + d * 15, T - 78, 14 + d * 5], [hx + d * 15, foot + 38, 14 + d * 5], 0.9, c.m('dark'), 5); rod(c, [hx + d * 17, foot - 4, 20], [hx, foot + 38, 20], 2.4, red); }
    { const q = slot(c), g = q.m('red'); q.box(-24, 24, 0, 13, -16, 18, g); q.box(-24, 24, 13, 15, -17, 19, q.m('white')); q.box(-22, 22, 15, 32, -14, 16, own(c, 'glow', '#ffd890', '', { emissive: '#d89838' })); for (const x of [-24, -9, 6, 21]) q.box(x, x + 3, 13, 33, -16, 18, q.m('white')); q.box(-26, 26, 32, 38, -18, 20, g); q.box(-20, 20, 38, 41, -12, 14, q.m('white')); q.box(-24, 24, -3, 0, -14, 16, q.m('dark')); rod(q, [0, 40, 1], [15, 74, 1], 1.8, q.m('dark')); q.box(9, 21, 71, 77, -3, 5, q.m('brass')); q.put(q.BALL, q.m('lamp', '', 1), 0, 7, -17).scale.setScalar(3);
      c.way.push((p) => { q.g.position.set(hx, 235 + sm(p.t / 0.75) * 300, -19); q.g.rotation.z = 0.05 * Math.sin(p.t * 9); }); }
    bunting(c, [22, T - 66, -22], [0, 492, 20], [-14, 12], 15, 13); bunting(c, [292, T - 66, -14], [hx + 10, foot + 44, 0], [-22, 10], 25, 13);
    // the hole in the roof: a red kerb, its two doors laid back
    for (const [z, d] of [[6.3, -1], [10.6, 1]]) { const u = L.Z(z), y = L.Y(roofY(z)); L.box(Math.min(u, u + d * 5), Math.max(u, u + d * 5), y - 6, y + 7, -200, L.X(3), red); } L.beam(L.Z(6.3) - 4, L.Y(roofY(6.3)) + 3, L.Z(10.6) + 4, L.Y(roofY(10.6)) + 1, L.X(3) - 2, 8, red);
    c.lamps.push([40, 510, -40], [200, 390, -40], [120, 240, -30]); } },
});
}
