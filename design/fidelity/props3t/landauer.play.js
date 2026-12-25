// Landauer limit on the layers page (see application.play.js). Owner, 2026-12-25: "make it much less busier, the black hole should be massive relative to other things". So everybody of the day stands together on one small piece of rock,
// or (the demon) floats in the hole's black, and nobody is taller than a tenth of the picture. Where the rock is and how large they may be: `room` in the scene (scenes/landauer/z5-3t.js, z6-3t.js, z7-3t.js).
// Three come on every day and never more: the rock has three places, and each stands in the list several times (l1, r1, l3 are one and the same), so that whoever is dealt beyond three would stand in somebody's picture; play.js then leaves the
// later ones at home, by its own rule. The last place, r3, is also the instruments': the demon needs no place, so on a day with it that one stays free (`takes`) and an instrument stands there.
{
const VID = window.SP_ORDER.landauer[0], ROOM = SCENES[VID].room, q = 20.7 / ROOM.G.f, [A, B = A, C = B] = ROOM.seats.map((x) => ROOM.at(x)), w = ROOM.w, h = ROOM.h, room = [w * q, h * q * 1.1, 1.2], last = ROOM.prop ? ['rock'] : [];
P3C.layer('landauer', { vid: VID, title: 'Landauer limit', solo: 'l2', glow: 0.8, gain: 1.15, floor: 0, critters: window.SP_ROSTER['landauer'], pairs: {}, still: {}, mine: { 'crit-demon': { day: 1, takes: ['r3'] } },
  size: {}, near: SCENES[VID].near, // for landauer-near.html's slider
  tone: { ramp: ['#16101c', '#a8644a', '#fff0c8'], keep: 0.7 }, // everything here is lit by the disk: a drawing keeps most of its own hue and takes some of that warmth
  spots: [{ id: 'l1', at: A, room: room, w: w, h: h }, { id: 'l2', at: B, room: room, w: w, h: h }, { id: 'l3', at: A, room: room, w: w, h: h }, { id: 'l4', at: B, room: room, w: w, h: h },
    { id: 'r1', at: A, room: room, w: w, h: h }, { id: 'r2', at: B, room: room, w: w, h: h }, { id: 'r3', at: C, room: room, w: w, h: h, clears: last }, { id: 'r4', at: A, room: room, w: w, h: h }] });
}
