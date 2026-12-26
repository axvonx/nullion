// phone.js (window.P3PHONE): the upright phone's shot of each finished room (owner, 2026-12-24: "for the phone, consider reframing entirely as an option
// ... a different, moved shot of the same room from roughly the same place but much better in visibility for a phone"). The room, its light and its day are the
// approved ones; only the camera and who stands where are the phone's. Drawn by SP_LAYERS[id].paintPhone(t, w, h, opts) (page.js).
//   P3PHONE.views[layer] = {
//     cam     { ex, eye, ez, yaw, pitch, f, vx, vy }: where the eye is (metres), where it looks (degrees), the lens (f in pixels of REF) and where in the
//             picture straight ahead lies. A tilt is better made with vy than with pitch: uprights stay upright.
//             fall { ex, ez, f, vx, vy, from }: where a one-off way down into the room is seen from (the wider shot it was built for); as it lands, the camera draws back into cam
//     spots   critters' places, as in props3t/<layer>.play.js: at, room (metres) or px (the pixel of REF where the front edge stands, on the floor or at height `floor`),
//             w and h (the most pixels of REF they may fill); row: 'walk' is left free on a day when somebody walks along there
//     seats   the props' places here: { <seat id>: { at or px and floor, yaw, scale } | true (as it is) }; a seat not named stays empty
//     walk    { like, lanes } for who walks; who: who may walk here
//     mine    [critter keys]: today's own critters whose way lies in this picture
//     own     { <critter>: a place } for those that bring their own
//     dress   as in play.js: what only this shot needs for them to stand on; the approved picture never shows it
//   }
{
const REF = { w: 195, h: 312 }; // the picture above the answer box on a 390 x 844 phone, at the game's 2 screen pixels each
const GRAIN = 551 / 300; // the finer pixels in one pixel of the approved picture, as the game draws it on that phone
const DRAW_BACK = 0.5; // how far through a way down the camera begins to draw back (or `fall.from`: later, where it would back into a ceiling it has not passed yet)
const DEG = Math.PI / 180, K = T3, { THREE } = K, views = {};
function camera(c, w, h, k, hf) {
  // the shot's whole frame stays in sight on any upright screen: a longer or wider one sees a little more, round the same middle
  const cam = new THREE.PerspectiveCamera(), f = c.f * k, vx = w / 2 + (c.vx - REF.w / 2) * k, vy = hf / 2 + (c.vy - REF.h / 2) * k, fw = 2 * Math.max(vx, w - vx), fh = 2 * Math.max(vy, h - vy);
  cam.fov = (2 * Math.atan(fh / 2 / f)) / DEG; cam.aspect = fw / fh; cam.near = c.near ?? 0.1; cam.far = c.far ?? 3000; cam.setViewOffset(fw, fh, fw / 2 - vx, fh / 2 - vy, w, h);
  const y = (c.yaw ?? 0) * DEG, p = (c.pitch ?? 0) * DEG, at = K.V(c.ex, c.eye, c.ez);
  cam.position.copy(at); cam.lookAt(at.x + Math.sin(y) * Math.cos(p), at.y + Math.sin(p), at.z - Math.cos(y) * Math.cos(p)); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); return cam;
}
function shot(layer, w, h, view = null) {
  const v = view ?? views[layer]; if (!v) throw new Error(`phone: no shot of ${layer} (phone.js)`);
  if (!(Number.isInteger(w) && Number.isInteger(h) && w > 0 && h >= w)) throw new Error(`phone: ${w}x${h} is not an upright picture`);
  // SP_FRAMED: the share of the picture's height, from its top, the shot is framed in; under it the same lens sees more of the floor (the game draws on behind its answer box)
  const framed = window.SP_FRAMED ?? 1, hf = h * framed; if (!(framed > 0 && framed <= 1)) throw new Error(`phone: framed in ${framed} of the picture`);
  const k = Math.min(w / REF.w, hf / REF.h), big = (s) => ({ ...s, w: s.w * k, h: s.h * k, ...(s.px ? { px: put(s.px) } : {}) }), put = ([x, y]) => [w / 2 + (x - REF.w / 2) * k, hf / 2 + (y - REF.h / 2) * k], cam = camera(v.cam, w, h, k, hf), mark = `${w}x${h}` + (framed < 1 ? ` ${framed}` : '') + (view ? ' ' + JSON.stringify(view) : '');
  // who comes: in the day's order, those with a place of their own first come to it, the others to the places in turn, one each
  const placeOf = (e, S, L) => {
    if (L.mine?.[e.k]) return v.mine?.includes(e.k) ? 'mine' : null;
    if (L.live[e.k]?.[0]?.walk) { const who = S.out.filter((q) => !q.gone && L.live[q.k]?.[0]?.walk); return v.walk && who.indexOf(e) < v.walk.lanes.length ? 'walk' : null; }
    if (e.phone && e.phoneOf === v) return e.phone;
    if (v.own && e.k in v.own) return v.own[e.k];
    const taken = new Set(S.out.filter((q) => q !== e && !q.gone).map((q) => (v.own?.[q.k] ?? (q.phoneOf === v ? q.phone : null))?.id)); const walks = v.walk && S.out.some((q) => !q.gone && L.live[q.k]?.[0]?.walk); return v.spots.find((s) => !taken.has(s.id) && !(walks && s.row === 'walk')) ?? null;
  };
  // a way down keeps the view it was built for, and over its last stretch the lens grows as the eye goes back: what stands in the middle keeps its size
  const { fall } = v.cam, between = (u) => camera({ ...v.cam, ...Object.fromEntries(Object.entries(fall).filter(([q]) => q !== 'from').map(([q, a]) => [q, a + (v.cam[q] - a) * u])) }, w, h, k, hf);
  const landing = fall && ((t) => { const from = fall.from ?? DRAW_BACK, u = Math.min(1, Math.max(0, (t - from) / (1 - from))); return between(u * u * (3 - 2 * u)); });
  return { w, h, key: mark, grain: GRAIN * k, camera: cam, fall: fall && between(0), landing, scale: v.cam.wide ? (v.cam.f * k) / v.cam.wide : GRAIN * k, dress: v.dress,
    walk: v.walk ? { ...v.walk, like: big(v.walk.like) } : null,
    takes: (e, S, L) => { const p = placeOf(e, S, L); e.phone = p; e.phoneOf = v; return !!p; }, spot: (e) => big(e.phone),
    seat: (s, id) => { const o = v.seats?.[s.id]; if (!o) return null; if (o === true) return s; if (!o.px) return { ...s, ...o, ...(o.at ? { at: o.at.map((q, i) => q ?? s.at[i]) } : {}) }; // null: as it is there
      const [x, y] = put(o.px), d = new THREE.Vector3((x / w) * 2 - 1, 1 - (y / h) * 2, 0.5).unproject(cam).sub(cam.position), q = ((o.floor ?? 0) - cam.position.y) / d.y; if (!(q > 0)) throw new Error(`phone: ${layer} ${s.id} is not on the floor`);
      return { ...s, ...o, at: [cam.position.x + d.x * q, o.floor ?? 0, -(cam.position.z + d.z * q)] }; } };
}
/**
 * The room goes on behind the approved standpoint (owner, 2026-12-25: a longer lens from further back, "a flatter frame and look"): what ends there (floor, walls, roof) is
 * mirrored at that end, so it carries on without a seam. axis: 'x' or 'z' (ahead); at: where the room ends; away: +1 when "behind" lies at higher numbers; reach: how far
 * from that end a thing may stop and still be mirrored; hide(box, mesh): things that would now stand before the lens. Only the phone's picture has any of it. For dress.
 */
function behind(THREE, scene, { axis = 'z', at, away = -1, reach = 0.6, least = 3, hide }) {
  const flip = new THREE.Matrix4(), box = new THREE.Box3(), out = new THREE.Group(), gone = []; scene.updateMatrixWorld(true);
  if (axis === 'z') flip.makeScale(1, 1, -1).setPosition(0, 0, -2 * at); else flip.makeScale(-1, 1, 1).setPosition(2 * at, 0, 0);
  const span = () => (axis === 'z' ? [-box.max.z, -box.min.z] : [box.min.x, box.max.x]), all = []; scene.traverseVisible((m) => { if (m.isMesh) all.push(m); });
  for (const m of all) {
    if ([m.userData.mat ?? m.material].flat().some((x) => x.userData.prop || x.userData.critter)) continue; // who is out today is not the room
    if (m.isInstancedMesh) m.computeBoundingBox(); box.setFromObject(m); const [lo, hi] = span(), end = away < 0 ? lo : hi;
    if (hide?.({ x0: box.min.x, x1: box.max.x, y0: box.min.y, y1: box.max.y, z0: -box.max.z, z1: -box.min.z }, m)) { gone.push(m); continue; }
    if (m.isInstancedMesh || Math.abs(end - at) > reach || hi - lo < least) continue;
    const c = new THREE.Mesh(m.geometry, m.userData.mat ?? m.material); c.matrixAutoUpdate = false; c.userData.copy = true; c.matrix.multiplyMatrices(flip, m.matrixWorld); c.receiveShadow = m.receiveShadow; c.onBeforeRender = m.onBeforeRender; out.add(c);
  }
  if (!out.children.length) throw new Error(`phone: nothing ends at ${axis} ${at}`);
  let on = true; Object.defineProperty(out, 'visible', { get: () => on, set(v) { on = v; for (const m of gone) m.visible = !v; } });
  return out;
}
window.P3PHONE = { views, shot, REF, GRAIN, behind };
Object.assign(views, {
application: { // over the square from a little higher and to the left: the whole name, the cabin at its platform and the mountain, with the square as the stage
  cam: { ex: -6, eye: 4.5, ez: -6, f: 211, vx: 119, vy: 130, fall: { ex: -6, ez: 0, f: 132, vx: 97, vy: 112 } },
  dress: ({ THREE, scene }) => [behind(THREE, scene, { at: 1 })],
  spots: [{ id: 'l1', px: [60, 232], w: 48, h: 36 }, { id: 'r1', px: [148, 227], w: 58, h: 36 }, { id: 'l2', px: [44, 280], w: 64, h: 42, row: 'walk' }, { id: 'r2', px: [150, 280], w: 64, h: 42, row: 'walk' }],
  seats: { 'kerb-left': { px: [47, 178], floor: 0.04, yaw: 8, scale: 0.8 }, dock: { px: [150, 178], floor: 0.04, yaw: -6, scale: 0.8 } },
  own: { 'billboard-internet': { id: 'l1', px: [46, 229], w: 60, h: 27 } },
  walk: { like: { id: 'like', px: [97, 278], w: 66, h: 40 }, lanes: [{ id: 'row1', z: 0.5, start: 0.3 }] },
},
runtime: { // the same gallery and direction, the lens moved so that the whole nameboard and the walkway fit
  cam: { ex: 10.2, eye: 6.7, ez: 8.7, yaw: -90, f: 200, vx: 115, vy: 130, fall: { ex: 6, ez: 8.7, f: 125, vx: 115, vy: 130 } },
  dress: ({ THREE, scene }) => [behind(THREE, scene, { axis: 'x', at: 7, away: 1, hide: (b) => (b.x0 > 4.9 && b.x0 < 20 && b.x1 < 60) || (b.x1 > 5.9 && b.x1 < 6.1 && b.y0 > 1.6 && b.y1 < 6.5 && b.z0 > 6.3) })],
  spots: [{ id: 'r1', px: [138, 280], floor: 4.3, w: 46, h: 41 }, { id: 'l1', at: [-5.6, 5.5, 1.9], w: 36, h: 27 }, { id: 'r2', px: [150, 236], floor: 4.3, w: 36, h: 30 }],
  seats: { diverter: true, walk: { px: [136, 207], floor: 4.3, scale: 0.8, yaw: 70, max: undefined }, column: { at: [null, null, 9.62], scale: 0.5 } },
},
libraries: { // the approved standpoint, a longer lens: the nameboard, the rose window and the hall under it fill the height
  cam: { ex: 0, eye: 1.9, ez: -5.4, f: 320, vx: 97, vy: 145, wide: 208, fall: { ex: 0, ez: 0, f: 200, vx: 97, vy: 145, from: 0.64 } },
  dress: ({ THREE, scene }) => [behind(THREE, scene, { at: 0.53 })],
  spots: [{ id: 'l1', px: [44, 220], w: 56, h: 36 }, { id: 'r1', px: [148, 220], w: 56, h: 36 }, { id: 'l2', px: [44, 272], w: 64, h: 40, row: 'walk' }, { id: 'r2', px: [150, 272], w: 64, h: 40, row: 'walk' }],
  seats: { runner: { px: [146, 176], yaw: -10, scale: 1.25 }, catalogue: { px: [46, 176], yaw: 24, scale: 1.35 }, 'rail-left': { at: [-3.08, null, 8.6], yaw: 28, scale: 1.05 }, 'rail-right': { at: [3.08, null, 8.6], yaw: -24, scale: 1.05 } },
  walk: { like: { id: 'like', px: [97, 264], w: 60, h: 40 }, lanes: [{ id: 'hall', z: -0.3, start: 0.2 }] },
},
userspace: { // a step back and up, turned to the corner: the street sign, the lit shop, the spire down the avenue and the El
  cam: { ex: -2.7, eye: 2.6, ez: -6.2, yaw: -14, f: 240, vx: 97, vy: 150, fall: { ex: -4, ez: -1, f: 150, vx: 97, vy: 150 } },
  spots: [{ id: 'l1', px: [46, 226], w: 58, h: 33 }, { id: 'r1', px: [148, 222], w: 58, h: 36 }, { id: 'l2', px: [44, 276], w: 64, h: 38, row: 'walk' }, { id: 'r2', px: [150, 274], w: 64, h: 38, row: 'walk' }],
  seats: { shop: { px: [58, 187], floor: 0.15, yaw: 10, scale: 0.95 }, 'under-el': { px: [158, 180], yaw: -14, scale: 1.2 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 38 }, lanes: [{ id: 'near', z: 0.05, start: 0.45 }] },
},
kernel: { // half a step back, looking the same way, the lens moved to the right: furnace, drum and the name on its beam all inside
  cam: { ex: -3, eye: 1.8, ez: -4.1, f: 202, vx: 62, vy: 145, fall: { ex: -3, ez: -0.5, f: 126, vx: 62, vy: 145 } },
  dress: ({ THREE, scene }) => { const lamp = new THREE.Group(), l = new THREE.PointLight(0xffa060, 7, 9, 1.6); l.position.set(-2.4, 2.8, 1.2); lamp.add(l); // the fire's light, carried on to the floor in front
    return [lamp, behind(THREE, scene, { at: -1, hide: (b) => b.y0 > 5.85 && b.y1 < 6.15 && b.z0 > 5.9 && b.z1 < 6.3 && b.x1 - b.x0 > 10 })]; }, // that beam would cross the name
  spots: [{ id: 'l1', px: [44, 222], w: 58, h: 34 }, { id: 'r1', px: [146, 218], w: 56, h: 36 }, { id: 'l2', px: [44, 272], w: 64, h: 38, row: 'walk' }, { id: 'r2', px: [150, 272], w: 64, h: 40, row: 'walk' }],
  seats: { foot: { scale: 1.25 }, beamR: { at: [2.65, null, null], scale: 1.4 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 38 }, lanes: [{ id: 'front', z: -1.2, start: 0.45 }] },
},
drivers: { // the same standpoint, half a metre up, the lens wide enough for the nameboard, the stone and both great gears
  cam: { ex: -1.4, eye: 2.8, ez: -3.6, f: 237, vx: 120, vy: 95, fall: { ex: -1.4, ez: -0.6, f: 148, vx: 120, vy: 95 } },
  spots: [{ id: 'l1', px: [44, 224], w: 58, h: 33 }, { id: 'r1', px: [148, 222], w: 56, h: 34 }, { id: 'l2', px: [44, 274], w: 64, h: 36, row: 'walk' }, { id: 'r2', px: [150, 274], w: 64, h: 38, row: 'walk' }],
  own: { gecko: { id: 'board', at: [0.6, 0.56, 6.8], w: 44, h: 36 } },
  seats: { base: { at: [0.6, 0.475, 6.86], yaw: -10, scale: 0.8 }, crate: { at: [-4.86, 0.62, 4.52], yaw: 20, scale: 0.42 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 34 }, lanes: [{ id: 'way1', z: 0.5, start: 0.38 }] },
},
firmware: { // a step back towards the boxes and turned a little to the great door: the whole nameboard, the tunnel under it and the fan in full, the aisle's floor as the stage
  cam: { ex: -0.66, eye: 1.25, ez: -1.8, yaw: 9, f: 275, vx: 70, vy: 97, fall: { ex: -0.5, ez: -0.8, f: 172, vx: 62.5, vy: 97 } },
  dress: ({ THREE, scene }) => [behind(THREE, scene, { at: -1 })],
  spots: [{ id: 'l1', px: [44, 218], w: 58, h: 34 }, { id: 'r1', px: [145, 169], floor: 0.445, w: 40, h: 30 }, { id: 'l2', px: [44, 266], w: 62, h: 38 }, { id: 'r2', px: [150, 264], w: 62, h: 38 }],
  seats: { 'wall-near': { at: [null, 1.24, 2.1] }, box: { at: [null, 0.5, 2.0], scale: 0.8 }, 'hang-aisle': true },
},
'ring-1': { // from the same crane cab, a little lower, further out and to the left: the armillary sphere with its whole band, the tower beside it, the cabin's roof and the cable trunk below
  cam: { ex: -3.9, eye: 11.2, ez: 0.3, yaw: 11, f: 125, vx: 102, vy: 82, fall: { ex: -3, ez: 5, f: 78, vx: 102, vy: 104 } },
  spots: [{ id: 'l1', px: [24, 190], floor: 3.6, w: 36, h: 30 }, { id: 'l2', px: [62, 242], w: 44, h: 34, row: 'walk' }, { id: 'r2', px: [131, 228], floor: 0.52, w: 36, h: 32 }],
  seats: { 'rib-glass': true, 'floor-tower': { px: [164, 187], yaw: 14, scale: 0.75 } },
  walk: { like: { id: 'like', px: [62, 240], w: 40, h: 32 }, lanes: [{ id: 'near', z: 10.5, r: 0.5, x: [-7.4, -5.3], start: 0.3 }] },
  dress: ({ THREE }) => { // the lettered band (T1 in scenes/ring-1/z3t.js) turned round its upright, so that the whole name faces this standpoint, clear of the tier list at the right; it turns back for every other picture
    const turn = new THREE.Object3D(); let on = true, band = null, was = 0;
    Object.defineProperty(turn, 'visible', { get: () => on, set(v) { on = v; if (!band) { const all = []; turn.parent.traverse((m) => { if (m.isMesh && m.material.emissiveMap && m.geometry.parameters?.radiusTop === 7.45 && m.parent.visible) all.push(m); }); if (all.length !== 1) throw new Error(`phone: ring-1 has ${all.length} lettered bands`); band = all[0]; was = band.rotation.y; } band.rotation.y = was + (v ? -15 * DEG : 0); } });
    return [turn]; },
},
'ring-2': { // the same standpoint and height as the first try, a longer lens: the dial fills the upper half, its light the floor below; the name's two words stand nearer, over the dial's shoulders
  cam: { ex: 0, eye: 3.5, ez: -5.4, f: 256, vx: 97, vy: 124, fall: { ex: 0, ez: 0, f: 160, vx: 97, vy: 124, from: 0.78 } },
  spots: [{ id: 'l1', px: [42, 229], room: [3, 3, 0.9], w: 50, h: 34 }, { id: 'r1', px: [150, 229], room: [3, 3, 0.9], w: 50, h: 34 }, { id: 'l2', px: [44, 273], w: 58, h: 34, row: 'walk' }, { id: 'r2', px: [149, 272], w: 54, h: 34, row: 'walk' }],
  seats: { dais: { px: [36, 178], floor: 0.66, yaw: 12, scale: 0.85 }, pool: { px: [158, 182], floor: 0.66, yaw: -6, scale: 1.1 } },
  walk: { like: { id: 'like', px: [97, 264], w: 60, h: 40 }, lanes: [{ id: 'across', z: 0.2, start: 0.3 }] },
  dress: ({ K, PAL, THREE, scene }) => { // the cast letters of the far wall (T2 in scenes/ring-2/a3t.js), smaller and nearer the dial; while they show, the room's own two words do not
    const Z = 9, c = 0.092, pale = K.mat(PAL.band('steel'), '#f0f0f0', { emissive: '#e0e0e0' }), out = [], set = (text, x0, top) => { const m = window.TK.mask(text, { gap: 2 });
      for (let r = 0; r < m.h; r++) for (let i = 0; i < m.w; i++) { if (!m.bits[r * m.w + i]) continue; let e = i; while (e + 1 < m.w && m.bits[r * m.w + e + 1]) e++; out.push(K.box(x0 + i * c, x0 + (e + 1) * c, top - (r + 1) * c, top - r * c, Z - 0.07, Z, pale)); i = e; } };
    set('RING', -5.22, 7.98); set('-2', 2.2, 7.98); const more = behind(THREE, scene, { at: -0.5 });
    const hide = new THREE.Object3D(); let on = true; // the scene shows its own name anew before each picture, so this only has to take it away for the phone's
    Object.defineProperty(hide, 'visible', { get: () => on, set(v) { on = v; if (!v) return; const own = hide.parent.children.filter((g) => g.isGroup && g.visible && g.children.some((m) => m.material?.emissive?.getHexString() === '4a4a4a')); if (own.length !== 1) throw new Error(`phone: ring-2 shows ${own.length} names`); own[0].visible = false; } });
    return [...out, hide, more]; },
},
'ring-3': { // back and up from the landing, to the left: the lighthouse stands over its nameboard, the sea overhead fills the top, and more of the same basalt carries the row in front
  cam: { ex: -5, eye: 5, ez: -8.7, f: 240, vx: 93, vy: 157, fall: { ex: -5, ez: -3, f: 150, vx: 112, vy: 129 } },
  spots: [{ id: 'l1', px: [61, 237], floor: 0.36, w: 42, h: 32 }, { id: 'r1', px: [137, 237], floor: 0.36, w: 42, h: 32 }, { id: 'l2', px: [47, 281], floor: 0.35, w: 56, h: 36 }, { id: 'r2', px: [150, 281], floor: 0.35, w: 58, h: 36 }],
  seats: { west: { px: [22, 237], floor: 0.36, yaw: 20, scale: 0.6 }, east: { px: [176, 237], floor: 0.36, yaw: -16, scale: 0.6 } },
  dress: ({ K, PAL }) => { // on the honeycomb of ring-3.play.js, so that old and new columns never cut into each other: [x, top, z, half as wide, half as deep]
    const h = K.hash2, tex = K.canvasTex(32, (x, y) => 0.8 + 0.2 * h(x >> 2, y >> 3)), rock = K.mat(PAL.band('rock'), '#7a7a7a', { map: tex, emissive: '#1a1a1a' }), top = K.mat(PAL.band('rock'), '#a8a8a8', { map: tex, emissive: '#444444' }), R = 0.36, DX = R * Math.sqrt(3), DZ = R * 1.5, LOW = -1.7, cells = new Map();
    for (const [cx, y, cz, a, b] of [[-8.5, 0.36, 5.4, 1.5, 0.6], [-1.2, 0.36, 5.4, 1.4, 0.6], [-6.9, 0.35, 0.4, 1.1, 0.6], [-2.8, 0.35, 0.4, 1.1, 0.6]]) for (let j = Math.floor((cz - b - 1) / DZ); j <= (cz + b + 1) / DZ; j++) for (let i = Math.floor((cx - a - 1.5) / DX); i <= (cx + a + 1.5) / DX; i++) {
      const x = (i + (j & 1) / 2) * DX, z = j * DZ, q = Math.max(Math.abs(x - cx) - a, Math.abs(z - cz) - b), e = q <= 0.3 ? 0 : q + 0.3 * h(i, j); if (e > 0.95) continue;
      const u = e ? y - 0.15 - (y - LOW) * Math.min(0.85, e * (0.3 + 0.5 * h(i + 7, j + 13))) : y, k = i + ',' + j; if (!(cells.get(k)?.u >= u)) cells.set(k, { x, z, u }); }
    return [...cells.values()].map(({ x, z, u }) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, u - LOW, 6), [rock, top, top]); m.position.copy(K.V(x, (u + LOW) / 2, z)); return m; });
  },
},
});
// kept to compare, not shown (owner's coordinator, 2026-12-24): Ring −2 with the room's own two words, which set its width, so the dial is small. To see it: paintPhone(t, w, h, { view: P3PHONE.kept['ring-2 wide'] })
window.P3PHONE.kept = { 'ring-2 wide': {
  cam: { ex: 0, eye: 3.5, ez: 0, f: 97, vx: 95, vy: 122 },
  spots: [{ id: 'l1', px: [42, 210], w: 52, h: 34 }, { id: 'r1', px: [148, 210], w: 48, h: 34 }, { id: 'l2', px: [44, 262], w: 60, h: 36, row: 'walk' }, { id: 'r2', px: [147, 258], w: 52, h: 36, row: 'walk' }],
  seats: { dais: { px: [46, 160], floor: 0.66, yaw: 12, scale: 1.1 }, pool: { px: [146, 162], floor: 0.66, yaw: -6, scale: 1.7 } },
  walk: { like: { id: 'like', px: [97, 262], w: 58, h: 38 }, lanes: [{ id: 'across', z: 2.6, start: 0.3 }] },
} };
}
