// The upright phone's shot of the black hole (see phone.js for the words used here): the approved standpoint, direction and lens: the shadow and the brightest of the disk fill the width, the whole name stands below at its
// full size; two instruments hang in the black above, and two broad steps of the same dressed stone (landauer.play.js) lead down in front as the stage.
P3PHONE.views.landauer = {
  cam: { ex: 0, eye: 0, ez: 0, f: 560, vx: 97, vy: 132 },
  dress: (kit) => P3C.dressedStone([[-10, 205, 239, 13.0, 14.4], [-10, 205, 279, 10.9, 12.3]], 97, 132)(kit),
  spots: [{ id: 'l1', at: [-1.346, -2.4839, 13.70], room: [1.6, 1.4, 1.2], w: 46, h: 32 }, { id: 'r1', at: [1.346, -2.4839, 13.70], room: [1.6, 1.4, 1.2], w: 46, h: 32 }, { id: 'l2', at: [-1.056, -2.8613, 11.60], room: [1.6, 1.4, 1.2], w: 48, h: 34 }, { id: 'r2', at: [1.056, -2.8613, 11.60], room: [1.6, 1.4, 1.2], w: 48, h: 34 }],
  seats: { west: { at: [-2.925, 6.546, 26], scale: 1 }, east: { at: [2.368, 6.546, 26], scale: 1 } },
};
