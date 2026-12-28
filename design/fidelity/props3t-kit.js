// props3t-kit.js (window.P3): props as real three.js objects inside a textured (3t) set piece. Round 18, the props
// pilot (owner, 2026-12-22: "bring in prop work so we can settle and tweak things there and see them in a few layers").
// A prop is built in the scene's own world, from the scene's own materials, so it takes the scene's light, its shadow
// maps, its depth (the room hides it where the room is in front) and its 1 px edges. Each version declares seats: fixed
// places where a prop can logically stand, hang or sit (a floor spot, a wall, a beam, a table top, a shelf). A day's mix
// fills some seats with the layer's props, each seat taking only props of its mount.
//
//   P3.def(id, { layer, name, game, how, mount, build })
//     id     the game's entity id (rt-sweeper); game: its Field Manual name; name: what this 3D take is; how: one line
//     mount  'floor' | 'wall' | 'hang' | 'table' | 'shelf'
//     build({ K, THREE, M, V }) -> Object3D, or { obj, tick(t) } for one that moves. Metres, scene axes (x right, y up,
//            z away from the eye, so build with K.box / V); the prop's front faces the eye (-z). Origin: floor, table and
//            shelf props stand on y = 0 centred on x = z = 0; wall props have their back on z = 0; hung props hang
//            from y = 0. M(name, opts) is a material of the scene's ramp `name` (K.mat on its band).
//   P3.seat(versionId, [{ id, mount, at: [x, y, z], yaw, label, mix, prefer, max }])
//     at     scene coords of the mount point; yaw degrees, + turns the prop's front to the right
//     mix    true: a seat the day's mix uses (4-6 per version); false: used only to show one prop alone
//     prefer [prop ids] that this seat shows when that prop is seen alone (else the first seat of its mount)
//     max    [w, h, d] metres the seat has room for; a bigger prop never takes it
//     only   [prop ids]: the only props this seat takes (a seat that suits one kind, like a tall post behind a belt)
//   P3.furnish(versionId, scene, camera, t, { K, PAL, R }) from the scene's paint, before K.frame
//
// What is shown: window.SP_PROP[layer] = undefined | '*' (the day's mix) | a prop id (that prop alone, at its seat);
// window.SP_PROP_DAY[layer] picks the day (seeded). After each furnish, P3.boxes[layer] holds each shown prop's screen
// box [x0, y0, x1, y1] at 300 x 170, for the page's crops and its lane check.
{
const P3 = (window.P3 = { defs: {}, seats: {}, boxes: {}, mixes: {}, after: [] }); // after: f(ctx) run at the end of every furnish (props3t-fx.js)
const MOUNTS = new Set(['floor', 'wall', 'hang', 'table', 'shelf', 'roam']);
// Critters (owner, 2026-12-22: "also add critters to this prototype ... make those props in the form of critters"): a def
// with mount 'roam' is one of the game's critter species (src/layers/<layer>.ts critters). It has count (how many are
// out at once, as the game's spec) and its build gets k (0..count-1, the individual: a colour variant, a phase).
// Its seats are routes: { id, mount: 'roam', path(t) -> { at: [x, y, z], yaw } } in scene coords, each walked by one
// individual; a species takes count routes (the mix's and the solo view alike), and never counts against the cursor lane
// (the game's critters cross the whole screen). rare: n puts a species in the day's mix on about 1 day in n (the game's
// alternate species, its rarer critters); seen alone it is always there.
const DEG = Math.PI / 180, W = 300, H = 170, WIDE = { w: W, h: H };
/** The picture being furnished: the approved 300 x 170, or the phone's upright shot with its own camera (phone.js). */
P3.view = () => globalThis.SP_PHONE ?? WIDE;
P3.LANE = [128, 172];
P3.FILL = 0.28; P3.fill = {}; // the props' fill: a share of each material's own colour it glows with (P3.fill[versionId] overrides) // the cursor's lane: the game's middle, kept calm (props never stand in it in the mix)
P3.def = (id, d) => {
  for (const k of ['layer', 'name', 'game', 'how', 'mount']) if (typeof d[k] !== 'string' || !d[k]) throw new Error(`P3.def ${id}: needs ${k}`);
  if (!MOUNTS.has(d.mount)) throw new Error(`P3.def ${id}: mount ${d.mount} is not one of ${[...MOUNTS].join(' ')}`);
  if (typeof d.build !== 'function') throw new Error(`P3.def ${id}: needs build()`);
  if (d.mount === 'roam' && !(Number.isInteger(d.count) && d.count >= 1)) throw new Error(`P3.def ${id}: a critter needs count (how many at once)`);
  if (d.mount !== 'roam' && d.count !== undefined) throw new Error(`P3.def ${id}: count is for critters (mount roam)`);
  if (P3.defs[id]) throw new Error(`P3.def ${id}: defined twice`);
  P3.defs[id] = { id, ...d };
};
P3.of = (layer) => Object.values(P3.defs).filter((d) => d.layer === layer);
P3.seat = (vid, list) => {
  if (P3.seats[vid]) throw new Error(`P3.seat ${vid}: declared twice`);
  const ids = new Set();
  for (const s of list) {
    if (!s.id || ids.has(s.id)) throw new Error(`P3.seat ${vid}: seat id ${s.id} missing or repeated`);
    ids.add(s.id);
    if (!MOUNTS.has(s.mount)) throw new Error(`P3.seat ${vid}/${s.id}: mount ${s.mount}`);
    if (s.mount === 'roam') {
      if (typeof s.path !== 'function') throw new Error(`P3.seat ${vid}/${s.id}: a route needs path(t)`);
      const p = s.path(0); if (!(Array.isArray(p?.at) && p.at.length === 3 && p.at.every(Number.isFinite))) throw new Error(`P3.seat ${vid}/${s.id}: path(t) must give { at: [x, y, z], yaw }`);
    } else if (!(Array.isArray(s.at) && s.at.length === 3 && s.at.every(Number.isFinite))) throw new Error(`P3.seat ${vid}/${s.id}: at must be [x, y, z]`);
  }
  P3.seats[vid] = list;
};
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** The box of what shows of an object. Hidden parts (a prop's sleeping creature) do not count, nor do parts shrunk to nothing: a drawing puts a part away by
 * shrinking it to a thousandth and parking it 90 units off, and the Bounce frog's box once ran out of the picture with its hand (2026-12-27). A thing shrunk whole (it is leaving) keeps its box. */
const NIL = 0.01;
const boxOf = (THREE, o) => { const b = new THREE.Box3(), q = new THREE.Box3(); o.updateMatrixWorld(true);
  const add = (m, all) => { if (!m.visible || (!all && m !== o && Math.max(Math.abs(m.scale.x), Math.abs(m.scale.y), Math.abs(m.scale.z)) < NIL)) return;
    if (m.isMesh) { m.geometry.boundingBox ?? m.geometry.computeBoundingBox(); if (m.isInstancedMesh) { m.computeBoundingBox(); q.copy(m.boundingBox); } else q.copy(m.geometry.boundingBox); b.union(q.applyMatrix4(m.matrixWorld)); }
    for (const c of m.children) add(c, all); };
  add(o, false); if (b.isEmpty()) add(o, true); return b; };
P3.boxOf = boxOf;
/** The box round all of a species that is out: `each` has one of its own (what the pointer hits). */
const about = (each) => ({ box: [0, 1, 2, 3].map((k) => Math[k < 2 ? 'min' : 'max'](...each.map((e) => e.box[k]))), behind: each.some((e) => e.behind) });
const fits = (d, s) => (!s.only || s.only.includes(d.id)) && (!s.max || d.size.every((v, k) => v <= s.max[k] + 1e-6));
/** The day's mix for a version: seat id -> prop id. Seats in order; each takes the day's next unused prop of its mount. */
P3.mix = (vid, layer, day) => {
  const defs = P3.of(layer), seats = (P3.seats[vid] ?? []).filter((s) => s.mix !== false), out = {}, used = new Set();
  const order = defs.map((d, i) => [hash(day * 7 + 1, i * 13 + 5), d]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const taken = new Set();
  for (const s of seats) {
    if (taken.has(s.id)) continue;
    if (s.mount === 'roam') { // a species walks count free routes (that take it), or is not out today
      const d = order.find((x) => !used.has(x.id) && x.mount === 'roam' && (!x.rare || hash(day * 11 + 3, defs.indexOf(x) * 17 + 9) < 1 / x.rare) && seats.filter((r) => r.mount === 'roam' && !taken.has(r.id) && fits(x, r)).length >= x.count);
      if (!d) continue;
      for (const r of seats.filter((r) => r.mount === 'roam' && !taken.has(r.id) && fits(d, r)).slice(0, d.count)) { out[r.id] = d.id; taken.add(r.id); }
      used.add(d.id); continue;
    }
    const d = order.find((x) => !used.has(x.id) && x.mount === s.mount && fits(x, s));
    if (d) { out[s.id] = d.id; used.add(d.id); }
  }
  return out;
};
/** A critter seen alone: the routes it walks (count of them: those that prefer it first, then any that take it). */
P3.soloRoutes = (vid, d) => {
  const seats = (P3.seats[vid] ?? []).filter((r) => r.mount === 'roam' && fits(d, r));
  const rs = [...seats.filter((r) => r.prefer?.includes(d.id)), ...seats.filter((r) => !r.prefer?.includes(d.id))].slice(0, d.count);
  if (rs.length < d.count) throw new Error(`props: ${vid} has ${rs.length} routes for ${d.id}, which needs ${d.count}`);
  return rs;
};
/** Where a prop stands when seen alone: a seat that prefers it, else the first seat of its mount that fits it. */
P3.soloSeat = (vid, d) => {
  if (d.mount === 'roam') return P3.soloRoutes(vid, d)[0];
  const seats = P3.seats[vid] ?? [];
  const s = seats.find((x) => x.prefer?.includes(d.id)) ?? seats.find((x) => x.mount === d.mount && fits(d, x));
  if (!s) throw new Error(`props: ${vid} has no ${d.mount} seat with room for ${d.id} (${d.size.map((v) => v.toFixed(2)).join(' x ')} m)`);
  return s;
};
function built(scene, vid, layer, kit) {
  const ud = scene.userData;
  if (ud.p3 && ud.p3.vid === vid) return ud.p3;
  return kit.K.inParts(scene, [vid], () => making(scene, vid, layer, kit)); // in the game a few props at a time (three/kit.js)
}
function* making(scene, vid, layer, kit) {
  const ud = scene.userData;
  const { K, PAL, R } = kit, THREE = K.THREE, mats = new Map();
  const M = (name, o = {}) => {
    const key = name + JSON.stringify(o);
    if (!mats.has(key)) {
      const r = R[name]; if (!r) throw new Error(`props: ${vid} has no ramp ${name} (props use the scene's ramps)`);
      // the fill (owner, round 2: props stay readable in the in-game dim, with a fill light): every prop material glows a
      // little in its own colour, so a prop in a dark corner still shows its form; o.emissive overrides, o.fill: 0 drops it
      const col = o.colour ?? r[Math.round(0.68 * (r.length - 1))], fill = o.fill ?? P3.fill[vid] ?? P3.FILL;
      const em = o.emissive ?? (fill > 0 ? '#' + new THREE.Color(col).multiplyScalar(fill).getHexString() : undefined);
      const mt = K.mat(PAL.band(name), col, { ...o, emissive: em }); mt.userData.prop = true; mats.set(key, mt);
    }
    return mats.get(key);
  };
  const items = {}, inTurn = function* (d) { for (let k = 0; k < (d.count ?? 1); k++) {
    const got = d.build({ K, THREE, M, V: K.V, k }), obj = got?.isObject3D ? got : got?.obj;
    if (!obj?.isObject3D) throw new Error(`props: ${d.id}.build() returned no Object3D`);
    yield;
    obj.traverse((m) => {
      if (!m.isMesh) return;
      if (!m.userData.noShadow) { m.castShadow = true; m.receiveShadow = true; }
      // a prop's pixels are marked (the kit's post pass keeps them out of the in-game dim and glows around them); a
      // material not made by M (a scene material borrowed) is cloned so the scene's own surfaces stay unmarked
      const crit = d.mount === 'roam'; // critters bloom less than props (the page's propBloom)
      const mark = (x) => { if (x.userData.own) return x; if (x.userData.prop && !!x.userData.critter === crit) return x; if (x.userData.band === undefined) throw new Error(`props: ${d.id} has a material without a band (use M())`); const c = x.clone(); c.userData = { ...x.userData, prop: true, critter: crit }; return c; };
      m.material = Array.isArray(m.material) ? m.material.map(mark) : mark(m.material);
    });
    const pivot = new THREE.Group(); pivot.add(obj); pivot.visible = false; pivot.name = 'prop ' + d.id + (d.count ? ' ' + k : ''); scene.add(pivot);
    const move = pivot.updateMatrixWorld; pivot.updateMatrixWorld = function (force) { if (this.visible) move.call(this, force); }; // what is not out costs nothing
    if (!d.size) { yield; // the prop's own size (metres, w h d), measured once, unturned
      const b = boxOf(THREE, obj), s = b.getSize(new THREE.Vector3());
      d.size = [s.x, s.y, s.z];
    }
    (items[d.id] ??= { d, inst: [] }).inst.push({ pivot, tick: got?.isObject3D ? null : got.tick ?? null });
  } };
  for (const d of P3.of(layer)) if (!(window.SP_GAME && d.guest)) { yield* inTurn(d); yield; } // in the game the critters come after, a few at a time (P3.fetch)
  const make = (d) => K.through(inTurn(d));
  ud.p3 = { vid, items, make, past: new Set() }; // past: the critters built once already (P3.fetch)
  return ud.p3;
}
/** The game: builds the critters up to the last one out today, `most` at a time, always in the same order (two drawings may share a material, and it is the first one built that sets its colours).
 * Returns whether any is left to build. Then those that are not out are let go: a third of the memory a room's script holds.
 * The game never changes the day of an open room; a page that does (?game in the workshop) gets a critter built anew, with its materials as they were set but without the motion it had. */
P3.fetch = (layer, B, most = Infinity) => {
  const out = new Set((window.P3C?.state[layer]?.out ?? []).map((e) => e.k)), want = new Set([...out].filter((k) => !B.items[k])); if (!want.size) return false;
  for (const d of P3.of(layer)) { if (!B.items[d.id] && (want.has(d.id) || !B.past.has(d.id))) { if (most-- <= 0) return true; B.make(d); } want.delete(d.id); if (!want.size) break; }
  if (want.size) throw new Error(`props: ${layer} has no critter ${[...want]}`);
  for (const [id, it] of Object.entries(B.items)) { if (!it.d.guest) continue; B.past.add(id); if (out.has(id)) continue; for (const n of it.inst) n.pivot.removeFromParent(); delete B.items[id]; delete window.P3C.L[layer].live[id]; }
  return false;
};
P3.sets = {}; // layer -> what was built for it
const corner = [];
/** Where scene points land in the version's last furnished frame: [[sx, sy, distance], ...] (for placing seats). */
P3.project = (vid, pts) => {
  const c = P3.cams?.[vid]; if (!c) throw new Error(`P3.project: ${vid} has not been furnished yet`);
  return pts.map((p) => { const v = c.K.V(...p), d = v.distanceTo(c.camera.position); v.project(c.camera); return [Math.round(((v.x + 1) / 2) * W), Math.round(((1 - v.y) / 2) * H), Math.round(d * 10) / 10]; });
};
/** The game's wide picture: places that stood behind the answer box, or past the sides of a 16:10 window, moved sideways by so many of the picture's 300 pixels, and [.., back] so many metres away from the eye where there is no room beside them (owner, 2026-12-25: "keep signs and props clear
 * of the edges and the answer box"). dive/safecheck.mjs lists who still is. The workshop's pages keep the approved places. */
const ASIDE = { libraries: { l3: [0, 1.7], r1: 20 }, runtime: { l4: [44, 1.3] }, userspace: { 'under-el': -16, r1: -14, r3: -8 }, kernel: { r2: -10 }, drivers: { r3: -14, rock: -14 }, firmware: { r1: [0, 1.1] }, 'ring-1': { l3: [-26, 4] }, 'ring-2': { l2: -28, pool: 9 }, 'ring-3': { l3: -30, r2: 24, east: -12 },
  // Endless
  internet: { r3: 6 }, linker: { l3: -10, wall: -12 }, 'kernel-entry': { r1: 7 }, 'kernel-block': { r1: 7 }, 'kernel-sched': { r3: 10, l1: -16, l2: -20 }, 'bus-fabric': { r1: 4, l2: -8 }, ept: { l2: -16, r2: 14, 'step-east': 6, west: 4 }, smram: { l3: -20, l2: -13, r1: [13, 0.6] }, 'me-minix-user': { l3: -9 }, 'me-minix-kern': { r1: 10, l2: -13 }, microcode: { left: 4, r1: 11, l3: -13 }, uarch: { l3: -13, r1: 16 }, cmos: { l3: -15, right: -3 }, litho: { l3: -18, l2: -8, r1: 15, right: -4 }, bandgap: { edge: -6 }, landauer: { r3: -11, rock: -11, l2: -8, l4: -8, r2: -8, l1: -7, l3: -7, r1: -7, r4: -7 },
};
/** How far aside a place goes, in metres of the scene: [x, z], level, square to the line of sight. */
P3.aside = (layer, id, at, camera, THREE) => {
  const to = window.SP_GAME && !globalThis.SP_PHONE && !window.SP_ASIDE_OFF ? ASIDE[layer]?.[id] : null; if (!to) return null; const [dx, far] = [to].flat().concat(0); const view = P3.view(), p = new THREE.Vector3(at[0], at[1], -at[2]).applyMatrix4(camera.matrixWorldInverse), m = (dx * -p.z) / (camera.projectionMatrix.elements[0] * (view.w / 2)), e = camera.matrixWorld.elements, l = Math.hypot(e[0], e[2]);
  return [(m * e[0] + far * e[2]) / l, (m * e[2] - far * e[0]) / l]; // away from the eye, level: right turned a quarter
};
let POSED = ''; // whom furnish has moved last: the version and how many
P3.furnish = (vid, scene, camera, t, kit) => {
  if (kit.K.again?.()) return; // the scene only paints on its finished frame (three/kit.js shoot)
  const view = P3.view(); if (view.camera) camera = view.camera;
  const layer = vid.split('/')[0], seats = P3.seats[vid];
  if (!seats) throw new Error(`props: no seats for ${vid} (P3.seat in props3t/${layer}.js)`);
  const B = (P3.sets[layer] = built(scene, vid, layer, kit)); if (kit.K.upTo?.() === 'critters') return; if (window.SP_GAME) P3.fetch(layer, B);
  // a picture that is only being built (three/kit.js, compile) is asked for again and again, and nobody sees it: whoever has moved for it once holds that pose
  const all = `${vid} ${Object.keys(B.items).length}`, still = kit.K.building?.() && POSED === all; POSED = all;
  const THREE = kit.K.THREE, want = window.SP_PROP?.[layer] ?? '*';
  const show = {}; // prop id -> [seat, ...] (one per individual)
  const own = P3.choose?.({ vid, layer, items: B.items, seats, camera, t, K: kit.K, THREE, scene, kit }); // the layers page says who is out (props3t-critters.js)
  if (own) Object.assign(show, own); else if (want === '*') {
    const day = window.SP_PROP_DAY?.[layer] ?? 1, m = (P3.mixes[vid] ??= {})[day] ??= P3.mix(vid, layer, day);
    for (const [sid, pid] of Object.entries(m)) (show[pid] ??= []).push(seats.find((s) => s.id === sid));
  } else {
    const it = B.items[want]; if (!it) throw new Error(`props: ${layer} has no prop ${want}`);
    show[want] = it.d.mount === 'roam' ? P3.soloRoutes(vid, it.d) : [P3.soloSeat(vid, it.d)];
  }
  (P3.kits ??= {})[layer] = kit; // the inspector builds its own copy of a prop from the same ramps
  const boxes = (P3.boxes[layer] = {});
  camera.updateMatrixWorld(); (P3.cams ??= {})[vid] = { camera, K: kit.K };
  for (const [pid, it] of Object.entries(B.items)) {
    const ss = show[pid] ?? [];
    const each = [];
    it.inst.forEach((n, k) => {
      const s = ss[k]; n.pivot.visible = !!s; if (!s) return;
      const p = s.mount === 'roam' ? s.path(t) : s;
      n.pivot.position.copy(kit.K.V(...p.at)); const aside = s.mount === 'roam' ? null : P3.aside(layer, s.id, p.at, camera, THREE); if (aside) { n.pivot.position.x += aside[0]; n.pivot.position.z += aside[1]; } n.pivot.scale.setScalar(s.scale ?? 1); n.pivot.rotation.set(0, (p.yaw ?? 0) * DEG, 0);
      if (!still) n.tick?.(t);
      n.pivot.updateMatrixWorld(true);
      const b = boxOf(THREE, n.pivot.children[0]); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, behind = false;
      for (let c = 0; c < 8; c++) {
        const v = (corner[c] ??= new THREE.Vector3()).set(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z);
        if (v.clone().applyMatrix4(camera.matrixWorldInverse).z > -camera.near) behind = true;
        v.project(camera);
        const sx = ((v.x + 1) / 2) * view.w, sy = ((1 - v.y) / 2) * view.h;
        x0 = Math.min(x0, sx); y0 = Math.min(y0, sy); x1 = Math.max(x1, sx); y1 = Math.max(y1, sy);
      }
      each.push({ nth: k, box: [x0, y0, x1, y1], behind });
    });
    if (ss.length) boxes[pid] = { ...about(each), each, seat: ss.map((s) => s.id).join(' '), critter: it.d.mount === 'roam' };
  }
  for (const f of P3.after) f({ vid, layer, items: B.items, scene, camera, t, kit, shown: show });
};
/** The boxes again, after something moved the props from their seats (props3t-react.js); what is not to be seen has none. */
P3.rebox = ({ layer, items, camera, kit }) => {
  const { THREE } = kit.K, view = P3.view(), boxes = P3.boxes[layer], v = new THREE.Vector3();
  for (const [pid, was] of Object.entries(boxes)) { const each = [];
    for (const [nth, n] of items[pid].inst.entries()) { if (!n.pivot.visible) continue; const b = boxOf(THREE, n.pivot.children[0]); if (b.isEmpty()) continue; const out = [Infinity, Infinity, -Infinity, -Infinity]; let behind = false;
      for (let c = 0; c < 8; c++) { v.set(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z).applyMatrix4(camera.matrixWorldInverse); if (v.z > -camera.near) behind = true; v.applyMatrix4(camera.projectionMatrix);
        const x = ((v.x + 1) / 2) * view.w, y = ((1 - v.y) / 2) * view.h; out[0] = Math.min(out[0], x); out[1] = Math.min(out[1], y); out[2] = Math.max(out[2], x); out[3] = Math.max(out[3], y); }
      each.push({ nth, box: out, behind }); }
    if (!each.length) delete boxes[pid]; else boxes[pid] = { ...was, ...about(each), each }; }
};

// ---- the inspector (owner, 2026-12-22: "render a spinning 3D model of the prop so i can see it alone in a nicely lit
// environment and inspect the model by making that region rotatable/interactive"). One renderer for the page, drawn
// into each layer's panel; plain three.js lighting (no palette, no dither), so the model itself is what is judged.
// P3.inspector(panel, layer) -> { show(propId) }. Drag turns it, the wheel zooms, a double click resets; it spins on its
// own after a moment untouched.
let IR = null;
function irenderer() {
  if (IR) return IR;
  const THREE = T3.THREE, r = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  return (IR = r);
}
P3.inspector = (panel, layer) => {
  const THREE = T3.THREE, cv = document.createElement('canvas'), cap = document.createElement('div');
  cv.className = 'insp-cv'; cap.className = 'insp-cap'; panel.append(cv, cap);
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#1a1e27');
  scene.add(new THREE.HemisphereLight('#c8d6ff', '#4a4238', 1.6));
  const key = new THREE.DirectionalLight('#fff1dc', 2.6); key.position.set(3.5, 6, 4.5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.05; key.shadow.radius = 4;
  const rim = new THREE.DirectionalLight('#9fc0ff', 1.4); rim.position.set(-4, 3, -5);
  const fill = new THREE.DirectionalLight('#ffd8b0', 0.5); fill.position.set(-5, 1.5, 3);
  scene.add(key, key.target, rim, fill);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.04, 0.06, 64), new THREE.MeshStandardMaterial({ color: '#2b303b', roughness: 0.9 }));
  plinth.receiveShadow = true; scene.add(plinth);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 200);
  const cache = {}; let cur = null, item = null, R0 = 1, yaw = 0.6, pitch = 0.32, zoom = 1, idle = 0, drag = null, last = 0;
  const build = (id) => {
    if (cache[id]) return cache[id];
    const d = P3.defs[id], kit = P3.kits?.[layer]; if (!d) throw new Error(`inspector: ${layer} has no prop ${id}`);
    if (!kit) return null; // the layer's scene has not furnished yet: its ramps are not known (tried again next frame)
    const { K, PAL, R } = kit, mats = new Map();
    const M = (name, o = {}) => { // the scene's ramps, without the in-game fill (the lights here are enough)
      const k = name + JSON.stringify(o);
      if (!mats.has(k)) { const r = R[name]; if (!r) throw new Error(`inspector: ${layer} has no ramp ${name}`); mats.set(k, K.mat(PAL.band(name), o.colour ?? r[Math.round(0.68 * (r.length - 1))], o)); }
      return mats.get(k);
    };
    const got = d.build({ K, THREE, M, V: K.V, k: 0 }), obj = got?.isObject3D ? got : got?.obj;
    if (!obj?.isObject3D) throw new Error(`inspector: ${id}.build() returned no Object3D`);
    obj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    const g = new THREE.Group(); g.add(obj);
    const b = boxOf(THREE, obj), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3());
    obj.position.set(-c.x, 0.03 - b.min.y, -c.z); // stood on the plinth, centred (a hung or wall prop too)
    const r = Math.max(sz.x, sz.z) * 0.5;
    return (cache[id] = { d, g, tick: got?.isObject3D ? null : got.tick ?? null, size: sz, r: Math.max(0.15, Math.hypot(sz.x, sz.y, sz.z) / 2), foot: r });
  };
  function show(id) { cur = id; idle = -1; }
  const pos = (e) => [e.clientX, e.clientY];
  cv.addEventListener('pointerdown', (e) => { drag = pos(e); cv.setPointerCapture(e.pointerId); idle = 0; });
  cv.addEventListener('pointermove', (e) => { if (!drag) return; const p = pos(e); yaw -= (p[0] - drag[0]) * 0.01; pitch = Math.max(-0.25, Math.min(1.35, pitch + (p[1] - drag[1]) * 0.01)); drag = p; idle = 0; });
  cv.addEventListener('pointerup', () => { drag = null; idle = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.max(0.35, Math.min(3, zoom * Math.exp(e.deltaY * 0.0015))); idle = 0; }, { passive: false });
  cv.addEventListener('dblclick', () => { yaw = 0.6; pitch = 0.32; zoom = 1; idle = -1; });
  let seen = false; new IntersectionObserver((es) => { seen = es[0].isIntersecting; }).observe(panel);
  function place(it) {
    if (item === it) return;
    if (item) scene.remove(item.g); scene.add(it.g); item = it; cap.innerHTML = `<b>${it.d.name}</b> <i>${it.d.game}</i>`; plinth.scale.set(Math.max(0.3, it.foot * 1.5), 1, Math.max(0.3, it.foot * 1.5));
  }
  function draw(it, w, h, out) { // renders the prop at the current yaw, pitch and zoom into out (a 2d canvas)
    const ir = irenderer(); if (ir.domElement.width !== w || ir.domElement.height !== h) ir.setSize(w, h, false);
    cam.aspect = w / h; const dist = (it.r / Math.sin((cam.fov * Math.PI) / 360)) * 1.05 * zoom, cy = it.size.y / 2 + 0.03;
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, cy + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist);
    cam.near = dist / 100; cam.far = dist * 10; cam.updateProjectionMatrix(); cam.lookAt(0, cy, 0);
    const s = Math.max(2, it.r * 3); Object.assign(key.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.1, far: 30 }); key.shadow.camera.updateProjectionMatrix();
    ir.render(scene, cam);
    out.getContext('2d').drawImage(ir.domElement, 0, 0, out.width, out.height);
  }
  /** For checking models (clipping, floating parts): the prop at each [yaw, pitch, zoom] view, as w x h canvases. */
  function views(id, list, w = 360, h = 360, t = 0) {
    const it = build(id); if (!it) throw new Error(`inspector: ${layer} has not been furnished yet`);
    place(it); it.tick?.(t);
    const keep = [yaw, pitch, zoom];
    try { return list.map(([y, p, z = 1]) => { yaw = y; pitch = p; zoom = z; const c = document.createElement('canvas'); c.width = w; c.height = h; draw(it, w, h, c); return c; }); }
    finally { [yaw, pitch, zoom] = keep; }
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    if (!seen || !cur) return;
    const it = build(cur); if (!it) return;
    place(it);
    if (idle >= 0) idle += dt; if (!drag && (idle < 0 || idle > 1.5)) yaw += dt * 0.5;
    it.tick?.(now / 1000);
    const w = cv.clientWidth, h = cv.clientHeight, dpr = window.SP_PLAY ? (window.devicePixelRatio || 1) / (window.SP_FULL.get().px || 4) : Math.min(2, window.devicePixelRatio || 1); /* the layers page: fullscreen's pixels */ if (!w || !h) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    draw(it, cv.width, cv.height, cv);
  }
  requestAnimationFrame(frame);
  return { show, views };
};
}
