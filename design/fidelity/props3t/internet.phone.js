// The upright phone's shot of the ledge (see phone.js for the words used here): from the same standpoint, a little higher and turned to the hut: the whole nameboard, a corner of the great dish, and the ledge as the stage.
// Further back than this the eye stands behind the ledge's own edge and the cloud shows in the bottom corner.
P3PHONE.views.internet = {
  cam: { ex: 0.4, eye: 2.1, ez: -0.2, yaw: -21, f: 184, vx: 97, vy: 132 },
  spots: [{ id: 'l1', px: [56, 230], floor: 0.42, w: 58, h: 36 }, { id: 'r1', px: [146, 226], floor: 0.38, w: 58, h: 36 }, { id: 'l2', px: [48, 276], floor: 0.45, w: 64, h: 40, row: 'walk' }, { id: 'r2', px: [148, 276], floor: 0.35, w: 64, h: 40, row: 'walk' }],
  seats: { hut: { px: [148, 180], floor: 0.42, yaw: -8, scale: 0.74 } },
  walk: { like: { id: 'like', px: [97, 262], w: 58, h: 38 }, lanes: [{ id: 'near', z: 2.4, start: 0.35 }] },
};
