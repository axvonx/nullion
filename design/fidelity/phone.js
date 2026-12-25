// phone.js (window.P3PHONE): the upright phone's shot of each finished room (owner, 2026-12-24: "for the phone, consider reframing entirely as an option
// ... a different, moved shot of the same room from roughly the same place but much better in visibility for a phone"). The room, its light and its day are the
// approved ones; only the camera and who stands where are the phone's. Drawn by SP_LAYERS[id].paintPhone(t, w, h, opts) (page.js).
//   P3PHONE.views[layer] = {
//     cam     { ex, eye, ez, yaw, pitch, f, vx, vy }: where the eye is (metres), where it looks (degrees), the lens (f in pixels of REF) and where in the
//             picture straight ahead lies. A tilt is better made with vy than with pitch: uprights stay upright.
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
const DEG = Math.PI / 180, K = T3, { THREE } = K, views = {};
function camera(c, w, h, k) {
  // the shot's whole frame stays in sight on any upright screen: a longer or wider one sees a little more, round the same middle
  const cam = new THREE.PerspectiveCamera(), f = c.f * k, vx = w / 2 + (c.vx - REF.w / 2) * k, vy = h / 2 + (c.vy - REF.h / 2) * k, fw = 2 * Math.max(vx, w - vx), fh = 2 * Math.max(vy, h - vy);
  cam.fov = (2 * Math.atan(fh / 2 / f)) / DEG; cam.aspect = fw / fh; cam.near = c.near ?? 0.1; cam.far = c.far ?? 3000; cam.setViewOffset(fw, fh, fw / 2 - vx, fh / 2 - vy, w, h);
  const y = (c.yaw ?? 0) * DEG, p = (c.pitch ?? 0) * DEG, at = K.V(c.ex, c.eye, c.ez);
  cam.position.copy(at); cam.lookAt(at.x + Math.sin(y) * Math.cos(p), at.y + Math.sin(p), at.z - Math.cos(y) * Math.cos(p)); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); return cam;
}
function shot(layer, w, h, view = null) {
  const v = view ?? views[layer]; if (!v) throw new Error(`phone: no shot of ${layer} (phone.js)`);
  if (!(Number.isInteger(w) && Number.isInteger(h) && w > 0 && h >= w)) throw new Error(`phone: ${w}x${h} is not an upright picture`);
  const k = Math.min(w / REF.w, h / REF.h), big = (s) => ({ ...s, w: s.w * k, h: s.h * k, ...(s.px ? { px: put(s.px) } : {}) }), put = ([x, y]) => [w / 2 + (x - REF.w / 2) * k, h / 2 + (y - REF.h / 2) * k], cam = camera(v.cam, w, h, k), mark = `${w}x${h}` + (view ? ' ' + JSON.stringify(view) : '');
  // who comes: in the day's order, those with a place of their own first come to it, the others to the places in turn, one each
  const placeOf = (e, S, L) => {
    if (L.mine?.[e.k]) return v.mine?.includes(e.k) ? 'mine' : null;
    if (L.live[e.k]?.[0]?.walk) { const who = S.out.filter((q) => !q.gone && L.live[q.k]?.[0]?.walk); return v.walk && who.indexOf(e) < v.walk.lanes.length ? 'walk' : null; }
    if (e.phone && e.phoneOf === v) return e.phone;
    if (v.own && e.k in v.own) return v.own[e.k];
    const taken = new Set(S.out.filter((q) => q !== e && !q.gone).map((q) => (v.own?.[q.k] ?? (q.phoneOf === v ? q.phone : null))?.id)); const walks = v.walk && S.out.some((q) => !q.gone && L.live[q.k]?.[0]?.walk); return v.spots.find((s) => !taken.has(s.id) && !(walks && s.row === 'walk')) ?? null;
  };
  return { w, h, key: mark, grain: GRAIN * k, camera: cam, scale: v.cam.wide ? (v.cam.f * k) / v.cam.wide : GRAIN * k, dress: v.dress,
    walk: v.walk ? { ...v.walk, like: big(v.walk.like) } : null,
    takes: (e, S, L) => { const p = placeOf(e, S, L); e.phone = p; e.phoneOf = v; return !!p; }, spot: (e) => big(e.phone),
    seat: (s, id) => { const o = v.seats?.[s.id]; if (!o) return null; if (o === true) return s; if (!o.px) return { ...s, ...o, ...(o.at ? { at: o.at.map((q, i) => q ?? s.at[i]) } : {}) }; // null: as it is there
      const [x, y] = put(o.px), d = new THREE.Vector3((x / w) * 2 - 1, 1 - (y / h) * 2, 0.5).unproject(cam).sub(cam.position), q = ((o.floor ?? 0) - cam.position.y) / d.y; if (!(q > 0)) throw new Error(`phone: ${layer} ${s.id} is not on the floor`);
      return { ...s, ...o, at: [cam.position.x + d.x * q, o.floor ?? 0, -(cam.position.z + d.z * q)] }; } };
}
window.P3PHONE = { views, shot, REF, GRAIN };
Object.assign(views, {
application: { // over the square from a little higher and to the left: the whole name, the cabin at its platform and the mountain, with the square as the stage
  cam: { ex: -6, eye: 4.5, ez: 0, f: 132, vx: 97, vy: 112 },
  spots: [{ id: 'l1', px: [44, 212], w: 60, h: 36 }, { id: 'r1', px: [148, 212], w: 58, h: 36 }, { id: 'l2', px: [44, 272], w: 64, h: 42, row: 'walk' }, { id: 'r2', px: [150, 272], w: 64, h: 42, row: 'walk' }],
  seats: { 'kerb-left': { px: [47, 160], floor: 0.04, yaw: 8, scale: 0.8 }, dock: { px: [150, 160], floor: 0.04, yaw: -6, scale: 0.8 } },
  own: { 'billboard-internet': { id: 'l1', px: [46, 214], w: 60, h: 27 } },
  walk: { like: { id: 'like', px: [97, 262], w: 66, h: 40 }, lanes: [{ id: 'row1', z: 4.1, start: 0.3 }] },
},
runtime: { // the same gallery and direction, the lens moved so that the whole nameboard and the walkway fit
  cam: { ex: 6, eye: 6.7, ez: 8.7, yaw: -90, f: 125, vx: 115, vy: 130 },
  spots: [{ id: 'r1', px: [138, 268], floor: 4.3, w: 46, h: 41 }, { id: 'l1', at: [-5.6, 5.5, 0.8], w: 36, h: 27 }, { id: 'l2', at: [4.92, 5.955, 7.91], w: 26, h: 27 }],
  seats: { diverter: true, walk: { px: [143, 203], floor: 4.3, yaw: 70, max: undefined }, column: { at: [null, null, 9.62], scale: 0.5 } },
},
libraries: { // the approved standpoint, a longer lens: the nameboard, the rose window and the hall under it fill the height
  cam: { ex: 0, eye: 1.9, ez: 0, f: 200, vx: 97, vy: 145, wide: 130 },
  spots: [{ id: 'l1', px: [44, 220], w: 56, h: 36 }, { id: 'r1', px: [148, 220], w: 56, h: 36 }, { id: 'l2', px: [44, 272], w: 64, h: 40, row: 'walk' }, { id: 'r2', px: [150, 272], w: 64, h: 40, row: 'walk' }],
  seats: { runner: { px: [146, 176], yaw: -10, scale: 1.25 }, catalogue: { px: [46, 176], yaw: 24, scale: 1.35 }, 'rail-left': { at: [-3.08, null, 8.6], yaw: 28, scale: 1.05 }, 'rail-right': { at: [3.08, null, 8.6], yaw: -24, scale: 1.05 } },
  walk: { like: { id: 'like', px: [97, 264], w: 60, h: 40 }, lanes: [{ id: 'hall', z: 3.2, start: 0.2 }] },
},
userspace: { // a step back and up, turned to the corner: the street sign, the lit shop, the spire down the avenue and the El
  cam: { ex: -4, eye: 2.6, ez: -1, yaw: -14, f: 150, vx: 97, vy: 150 },
  spots: [{ id: 'l1', px: [46, 226], w: 58, h: 33 }, { id: 'r1', px: [148, 222], w: 58, h: 36 }, { id: 'l2', px: [44, 276], w: 64, h: 38, row: 'walk' }, { id: 'r2', px: [150, 274], w: 64, h: 38, row: 'walk' }],
  seats: { shop: { px: [58, 187], floor: 0.15, yaw: 10, scale: 0.95 }, 'under-el': { px: [158, 180], yaw: -14, scale: 1.2 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 38 }, lanes: [{ id: 'near', z: 2.9, start: 0.45 }] },
},
kernel: { // half a step back, looking the same way, the lens moved to the right: furnace, drum and the name on its beam all inside
  cam: { ex: -3, eye: 1.8, ez: -0.5, f: 126, vx: 62, vy: 145 },
  spots: [{ id: 'l1', px: [44, 222], w: 58, h: 34 }, { id: 'r1', px: [146, 218], w: 56, h: 36 }, { id: 'l2', px: [44, 272], w: 64, h: 38, row: 'walk' }, { id: 'r2', px: [150, 272], w: 64, h: 40, row: 'walk' }],
  seats: { foot: { scale: 1.25 }, beamR: { at: [2.65, null, null], scale: 1.4 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 38 }, lanes: [{ id: 'front', z: 1.3, start: 0.45 }] },
},
drivers: { // the same standpoint, half a metre up, the lens wide enough for the nameboard, the stone and both great gears
  cam: { ex: -1.4, eye: 2.8, ez: -0.6, f: 148, vx: 120, vy: 95 },
  spots: [{ id: 'l1', px: [44, 224], w: 58, h: 33 }, { id: 'r1', px: [148, 222], w: 56, h: 34 }, { id: 'l2', px: [44, 274], w: 64, h: 36, row: 'walk' }, { id: 'r2', px: [150, 274], w: 64, h: 38, row: 'walk' }],
  own: { gecko: { id: 'board', at: [0.6, 0.56, 6.8], w: 44, h: 36 } },
  seats: { base: { at: [0.6, 0.475, 6.86], yaw: -10, scale: 0.8 }, crate: { at: [-4.86, 0.62, 4.52], yaw: 20, scale: 0.42 } },
  walk: { like: { id: 'like', px: [97, 264], w: 58, h: 34 }, lanes: [{ id: 'way1', z: 1.95, start: 0.38 }] },
},
});
}
