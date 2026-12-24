// props3t-critters.js (window.P3C): the critters of the critter page inside a set piece (owner, 2026-12-24: "integrating into layers, and also
// bringing the prop/critter transitions in here ... props, critters, re-rolls, select one by one"). Used by the layers page (build.py --play).
// A critter is its accepted drawing (window.SP_SKETCH, from props3t/critters/build.mjs), made a P3 critter: in its own colours, lit by the scene.
// One whose drawing also works on the finished picture (glitches, halos) is drawn to a picture first and stands in the scene as that picture.
//   P3C.layer(layer, { vid, floor, band, spots: [{ id, px: [x, y], w, h }], pairs })
//     spots  where critters stand: px = the feet on the 300 x 170 picture, w x h = the room it may fill there
//     pairs  critter -> { prop, name, how, pose(o, k, t) }: one thing in two states; k 0 = the prop, 1 = the critter
//   P3C.state[layer] = { out: [{ k, spot, at, ev, ev0 }], props: { seat: id } }   ev: arrive | leave | wake | sleep | null
{
const P3C = (window.P3C = { state: {}, L: {}, info: {} });
const YAW = 0.55, PITCH = 0.32, SEEN = 0.5, // the card's view; how steeply the scenes look down on them, about
  DUR = { arrive: 0.95, leave: 0.8, wake: 1.7, sleep: 1.5 };
const yawOf = (o) => (o.flat ? -0.25 : YAW); // a thing on a wall is drawn nearly from the front (ideas/lib/kit.js)
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
P3C.DUR = DUR;
let PR = null; // the picture renderer, for drawings that also work on the finished picture
function picture(THREE, G, half, cy) { // as ideas/lib/kit.js shot(), outline included
  const W = 150, H = 120;
  if (!PR) { const r = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); r.setSize(W, H); r.setClearColor(0, 0);
    const s = new THREE.Scene(); s.add(new THREE.AmbientLight('#8d95c0', 0.9)); const a = new THREE.DirectionalLight('#fff2dc', 2.6); a.position.set(2, 4, 3.5); const b = new THREE.DirectionalLight('#7fa8ff', 0.7); b.position.set(-3, 2, -2); s.add(a, b); PR = { r, s, c: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50) }; }
  const { r, s, c } = PR, d = 12; Object.assign(c, { left: -half * W / H, right: half * W / H, top: half, bottom: -half }); c.updateProjectionMatrix();
  c.position.set(d * Math.sin(YAW) * Math.cos(PITCH), cy + d * Math.sin(PITCH), d * Math.cos(YAW) * Math.cos(PITCH)); c.lookAt(0, cy, 0);
  s.add(G); r.render(s, c); s.remove(G);
  const k = document.createElement('canvas'); k.width = W; k.height = H; const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(r.domElement, 0, 0);
  const im = g.getImageData(0, 0, W, H), src = im.data.slice(), D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (src[i + 3] > 127) { im.data[i + 3] = 255; continue; }
    const hit = D.some(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < W && Y < H && src[(Y * W + X) * 4 + 3] > 127; }); im.data[i] = 11; im.data[i + 1] = 12; im.data[i + 2] = 18; im.data[i + 3] = hit ? 255 : 0; }
  g.putImageData(im, 0, 0); return k;
}
/** The room a drawing takes over its loop, in its own units, as its card shows it: [left, right, bottom, top] round its origin (the feet). */
function room(THREE, o, M, pair) {
  const v = new THREE.Vector3(), R = [Infinity, -Infinity, Infinity, -Infinity], yaw = M.post ? YAW : yawOf(o), cw = Math.cos(yaw), sw = Math.sin(yaw), cp = Math.cos(M.post ? PITCH : SEEN), sp = Math.sin(M.post ? PITCH : SEEN);
  for (let q = 0; q < 24; q++) { M.tick(q / 24); pair?.pose(M, 1, 0, {}); M.G.updateMatrixWorld(true);
    M.G.traverseVisible((m) => { if (!m.isMesh) return; m.geometry.boundingBox ?? m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox;
      if (m.matrixWorld.getMaxScaleOnAxis() < 0.05) return;
      for (let c = 0; c < 8; c++) { v.set(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld);
        const x = v.x * cw - v.z * sw, dep = v.x * sw + v.z * cw, y = v.y * cp - dep * sp; if (!Number.isFinite(x + y)) return; R[0] = Math.min(R[0], x); R[1] = Math.max(R[1], x); R[2] = Math.min(R[2], y); R[3] = Math.max(R[3], y); } }); }
  const w = o.half * 1.25; // nothing past the edge of its card counts
  return [Math.max(-w, R[0]), Math.min(w, R[1]), Math.max(o.cy * cp - o.half, R[2]), Math.min(o.cy * cp + o.half, R[3])];
}
/** Every material of the drawing belongs to the scene's critter band and keeps its own colour; one the drawing swaps in later too. */
function claim(G, band) {
  G.traverse((m) => { if (!m.isMesh) return; const a = Array.isArray(m.material) ? m.material : [m.material];
    for (const x of a) if (x.userData.band === undefined) Object.assign(x.userData, { band, prop: true, critter: true, own: true, flat: 0xffffff });
    if (m.userData.mat !== undefined && m.userData.mat !== m.material) m.userData.mat = m.material; });
}
P3C.layer = (layer, d) => {
  const S = window.SP_SKETCH, L = (P3C.L[layer] = { ...d, live: {} }); P3C.state[layer] = { out: [], props: null };
  for (const c of d.critters) {
    const o = S[c.k]; if (!o) throw new Error(`critters: no drawing for ${c.k}`);
    P3.def(c.k, { layer, name: c.name, game: c.name, how: c.how || c.name, mount: 'roam', count: 1, guest: true, build: ({ THREE, M }) => build(layer, c.k, o, THREE, M('critter').userData.band) });
  }
};
function build(layer, k, o, THREE, band) {
  const L = P3C.L[layer], M = o.make(), G = M.G, inner = new THREE.Group(), outer = new THREE.Group(), pair = L.pairs?.[k], box = room(THREE, o, M, pair); outer.add(inner);
  const live = { k, o, M, box, inner, outer, pair, parts: null, flat: !!M.post };
  let tex = null, plane = null;
  if (M.post) {
    const c = document.createElement('canvas'); c.width = 150; c.height = 120; tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    plane = new THREE.Mesh(new THREE.PlaneGeometry(o.half * 2.5, o.half * 2), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    plane.position.y = o.cy * Math.cos(PITCH); plane.userData.noShadow = true; plane.material.userData.cut = true; inner.add(plane);
  } else inner.add(G);
  const bits = Array.from({ length: 10 }, (_, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: ['#e9dcc4', '#c9b79a', '#ffffff'][i % 3] })); b.userData.noShadow = true; b.visible = false; outer.add(b); return b; });
  claim(outer, band);
  const run = (u) => { M.tick(u); if (!plane) { claim(G, band); return; } M.G.updateMatrixWorld(true); const g = tex.image.getContext('2d'); g.clearRect(0, 0, 150, 120); g.drawImage(M.post(picture(THREE, G, o.half, o.cy), u), 0, 0); tex.needsUpdate = true; };
  live.pose = (e, t) => { // e: this critter's place in the state, or null (the inspector): it just plays
    const h = (box[3] - box[2]); inner.position.set(0, 0, 0); inner.scale.setScalar(1); bits.forEach((b) => { b.visible = false; });
    const T = Math.max(0, t - (e?.at ?? 0)), dt = e?.ev ? t - e.ev0 : 0, d = DUR[e?.ev] ?? 1, k1 = Math.min(1, Math.max(0, dt / d));
    let awake = 1; if (pair) awake = e?.asleep ? 0 : e?.ev === 'wake' ? k1 : e?.ev === 'sleep' ? 1 - k1 : 1;
    run(pair && awake < 1 ? (pair.rest ?? 0) : L.loop?.[k] ? L.loop[k](T, o) : (T / o.secs) % 1); if (pair) pair.pose(M, awake, t, live);
    const puff = (q, up) => bits.forEach((b, i) => { if (q <= 0 || q >= 1) return; const a = i / bits.length * 6.283 + 0.3, r = h * (0.18 + 0.45 * Math.sqrt(q)); b.visible = true; b.position.set(Math.cos(a) * r, h * (up ? 0.25 + 0.9 * q * (0.5 + (i % 3) * 0.3) : 0.05 + 0.16 * Math.sin(q * 3.14)), Math.sin(a) * r * 0.5); b.scale.setScalar(h * 0.075 * (1 - q)); b.rotation.set(q * 5 + i, q * 4, 0); });
    if (e?.ev === 'arrive') { const f = st(0, 0.42, k1), sq = k1 > 0.42 ? Math.sin(Math.min(1, (k1 - 0.42) / 0.4) * 3.14) * 0.14 : 0; inner.position.y = h * 1.1 * (1 - f * f); inner.scale.set(1 + sq, 1 - sq, 1 + sq); puff((k1 - 0.4) / 0.6, false); outer.visible = dt >= 0; } // drops in, a puff of cubes
    else if (e?.ev === 'leave') { const q = Math.max(0.001, 1 - st(0, 0.45, k1)); inner.scale.setScalar(q); inner.position.y = h * 0.25 * (1 - q); puff((k1 - 0.12) / 0.88, true); outer.visible = true; } // breaks into cubes
    else outer.visible = true;
  };
  (L.live[k] ??= []).push(live); // the scene's own first; the inspector builds another
  return { obj: outer, tick: (t) => live.pose(live === L.live[k][0] ? L.cur?.[k] ?? null : null, t) };
}
/** Where a spot's pixel meets the floor, how many pixels a metre is there, and the frame a critter is built in. The set pieces have wide lenses that
 * slant whatever stands off the middle, so a critter's frame leans the other way: across the picture is across, up is up, and nearer or further
 * runs along the line of sight. It then looks as it does on its card, and its ground still lies on the floor. */
function stand(L, camera, THREE, x, y, flat, turn) {
  const n = new THREE.Vector3((x / 300) * 2 - 1, 1 - (y / 170) * 2, 0.5).unproject(camera), c = camera.position, d = n.sub(c).normalize(), s = (L.floor - c.y) / d.y;
  if (!(s > 0)) throw new Error(`critters: ${x}, ${y} is not on the floor`);
  const p = c.clone().addScaledVector(d, s), q = p.clone().applyMatrix4(camera.matrixWorldInverse), Z = -q.z, R = new THREE.Vector3(), U = new THREE.Vector3(), B = new THREE.Vector3(); camera.matrixWorld.extractBasis(R, U, B);
  const T = B.clone().addScaledVector(R, -q.x / Z).addScaledVector(U, -q.y / Z), yaw = flat ? 0 : turn, tau = flat ? 0 : Math.atan(-q.y / Z), cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(tau), st_ = Math.sin(tau);
  const col = (u, v, w) => R.clone().multiplyScalar(u).addScaledVector(U, v).addScaledVector(T, w);
  return { at: [p.x, p.y, -p.z], R, pxm: (camera.projectionMatrix.elements[5] * 170) / 2 / Z, m: new THREE.Matrix4().makeBasis(col(cy, -sy * st_, sy * ct), col(0, ct, st_), col(-sy, -cy * st_, cy * ct)) };
}
P3.choose = ({ vid, layer, items, seats, camera, t, THREE }) => {
  const L = P3C.L[layer], S = P3C.state[layer]; if (!L || L.vid !== vid) return null;
  const show = {}; L.cur = {};
  for (const e of S.out) {
    if (e.ev && t - e.ev0 >= DUR[e.ev]) { if (e.ev === 'leave') e.gone = true; if (e.ev === 'sleep') e.asleep = true; e.ev = null; }
    if (e.gone || (e.ev === 'arrive' && t < e.ev0)) continue;
    if (e.k === 'crit-songbird' || e.k === 'crit-butterfly') { show[e.k] = seats.filter((s) => s.mount === 'roam' && s.only?.includes(e.k)).slice(0, 1); continue; } // the game's own two keep their routes, one of each
    const live = L.live[e.k]?.[0]; if (!live) throw new Error(`critters: ${e.k} is not built`);
    const spot = L.own?.[e.k] ?? L.spots.find((s) => s.id === e.spot); if (!spot) throw new Error(`critters: no spot ${e.spot}`);
    const b = live.box, k = Math.min(spot.w / (b[1] - b[0]), spot.h / (b[3] - b[2])) * (e.big ?? 1), low = Math.max(0, -b[2]) * k; // pixels for one unit of the drawing; what lies before its feet stays in its room too
    const p = (e.at_ ??= stand(L, camera, THREE, spot.px[0], spot.px[1] - low, live.flat, yawOf(live.o))), u = k / p.pxm, near = live.flat ? 0.7 : 1, c = camera.position; // a picture stands nearer and smaller, so the ground never cuts it
    const at = p.at.map((v, i) => v - ((b[0] + b[1]) / 2) * u * [p.R.x, p.R.y, -p.R.z][i]), q = [c.x + (at[0] - c.x) * near, c.y + (at[1] - c.y) * near, -c.z + (at[2] + c.z) * near];
    live.outer.matrixAutoUpdate = false; live.outer.matrix.copy(p.m).scale(new THREE.Vector3(u * near, u * near, u * near));
    L.cur[e.k] = e; e.px = { x: spot.px[0], y: spot.px[1], w: (b[1] - b[0]) * k, h: (b[3] - b[2]) * k };
    show[e.k] = [{ id: spot.id, mount: 'roam', path: () => ({ at: q, yaw: 0 }) }];
  }
  for (const [sid, id] of Object.entries(S.props ?? {})) { const s = seats.find((x) => x.id === sid); if (!s || !items[id]) throw new Error(`props: ${sid} ${id}`); (show[id] ??= []).push(s); }
  S.out = S.out.filter((e) => !e.gone); return show;
};
/** A drawing as a prop: at rest, its creature parts away. For a pair's prop and for critters that became props. */
P3C.asProp = (k, { size, rest = 0, plays = false, pair = null, turn = 0, legs = null }) => ({ K, THREE, M: mat }) => {
  const o = window.SP_SKETCH[k]; if (!o) throw new Error(`props: no drawing ${k}`);
  const M = o.make(), g = new THREE.Group(), s = new THREE.Group(); s.add(M.G); g.add(s); s.scale.setScalar(size); s.rotation.y = turn; if (legs) legs({ g, s, K, THREE, mat });
  const band = mat('critter').userData.band, tint = () => { claim(M.G, band); };
  const pose = (t) => { M.tick(plays ? (t / o.secs) % 1 : rest); pair?.pose(M, 0, t, { prop: true }); tint(); };
  pose(0); return { obj: g, tick: pose };
};
}
