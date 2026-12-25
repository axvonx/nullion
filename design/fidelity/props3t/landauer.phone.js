// The upright phone's shot of the black hole (see phone.js for the words used here): the same eye and lens, so the hole is as large as on the wide picture and runs out of a narrow one all the more. The approved picture's rock lies outside
// this one, so the shot brings a piece of its own, low at the left, under the hole and above the answer box. Which numbers go with which version of the scene: `V`.
{
const VID = window.SP_ORDER.landauer[0], ROOM = SCENES[VID].room, f = ROOM.G.f, V = {
  'landauer/z5-3t': { vy: 95, y: 262, rock: { x0: -40, x1: 86, deep: 26 }, seats: [13, 38, 63], w: 23, h: 21, prop: 22 },
  'landauer/z6-3t': { vy: 118, y: 236, rock: { x0: 8, x1: 82, deep: 16, tip: [1, 1], needle: true, d: 1.2 }, seats: [24, 44, 64], w: 19, h: 17, prop: 18 },
  'landauer/z7-3t': { vy: 200, y: 150, rock: { x0: 38, x1: 78, deep: 8, tip: [1, 1], d: 1 }, seats: [58], w: 26, h: 22, prop: 20 } }[VID];
if (!V) throw new Error(`landauer: the phone has no shot of ${VID}`);
const at = (x) => [((x - 97) * 20.7) / f, ((V.vy - V.y) * 20) / f, 20.7], q = 20.7 / f, spot = (id, k) => ({ id, at: at(V.seats[k]), room: [V.w * q, V.h * q * 1.1, 1.2], w: V.w, h: V.h });
P3PHONE.views.landauer = {
  cam: { ex: 0, eye: 0, ez: 0, f, vx: 97, vy: V.vy },
  dress: ({ PAL }) => SCENES['landauer/z5-3t'].lib.rock(PAL, { f, cx: 97, cy: V.vy }, { y: V.y, ...V.rock }),
  spots: V.seats.map((_, k) => spot(['l1', 'l2', 'l3'][k], k)), mine: ['crit-demon'],
  seats: ROOM.prop ? { rock: { at: at(V.seats.at(-1)), scale: (V.prop * q) / 2.2 } } : {},
};
}
