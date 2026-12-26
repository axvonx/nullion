// The upright phone's shot of the wheel hall (see phone.js for the words used here): from three metres further right and a little higher, straight on: the great wheel at the left, the board of lamps with
// the whole name beside it, and the floor before them as the stage.
P3PHONE.views['kernel-sched'] = {
  cam: { ex: 3.9, eye: 3.2, ez: -5.4, f: 218, vx: 97, vy: 104, fall: { ex: 3.9, ez: 0, f: 136, vx: 97, vy: 104, from: 0.75 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -6 })],
  spots: [{ id: 'l1', px: [44, 214], w: 52, h: 34 }, { id: 'r1', px: [150, 214], w: 52, h: 34 }, { id: 'l2', px: [46, 266], w: 58, h: 38 }, { id: 'r2', px: [148, 266], w: 58, h: 38 }],
  seats: { pier: { px: [40, 166], floor: 0, yaw: 20, scale: 1 }, belt: { px: [150, 166], yaw: -10, scale: 1 } },
};
