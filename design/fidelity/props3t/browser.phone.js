// The upright phone's shot of the market square (see phone.js for the words used here): from the same standpoint, a metre higher and turned to the clock tower: the whole nameboard, the tower with its clock, and the paving as the stage. The lens is as long as the name allows: a wider one shows the back of the snow cap on the tower's roof.
P3PHONE.views.browser = {
  cam: { ex: -1.54, eye: 2.7, ez: -25.15, yaw: 11.4, f: 237, vx: 119, vy: 130, fall: { ex: 0, ez: -17.5, f: 148, vx: 101, vy: 130 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -17.5 })],
  spots: [{ id: 'l1', px: [44, 222], w: 58, h: 36 }, { id: 'r1', px: [148, 222], w: 58, h: 36 }, { id: 'l2', px: [44, 274], w: 64, h: 40, row: 'walk' }, { id: 'r2', px: [150, 274], w: 64, h: 40, row: 'walk' }],
  seats: { fountain: { px: [48, 172], floor: 0.055, yaw: 8, scale: 1 }, stalls: { px: [146, 172], floor: 0.055, yaw: -6, scale: 0.9 } },
  walk: { like: { id: 'like', px: [97, 262], w: 62, h: 40 }, lanes: [{ id: 'near', z: -20.3, start: 0.35 }] },
};
