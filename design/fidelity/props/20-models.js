// Props lab: the props as small 3D forms (direction C; A and B bake their drawn views from the same forms), their
// materials per layer, and the prop ideas. Sizes are real centimetres, so each room's scale decides how big a prop is
// on screen: a 13 px padlock would be 23 cm on the engine room's wall, so the props here are fixtures and furniture.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const TAU_ = Math.PI * 2;

// ---- materials ----------------------------------------------------------------------------------------------------------
// Props keep their own ramps, one step brighter at the top than the set piece's, and are never dimmed in play (S2):
// the set piece recedes, the props don't. Warm variants (~w) switch in where the scene's warm lights dominate.
PL.ramps.kernel = {
  'p.iron': ['#000000', '#555555', '#555555', '#aaaaaa', '#ffffff'],
  'p.iron~w': ['#000000', '#aa0000', '#aa5500', '#aaaaaa', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.red': ['#000000', '#aa0000', '#aa0000', '#ff5555', '#ffffff'],
  'p.brass': ['#000000', '#aa5500', '#aa5500', '#ffff55', '#ffffff'],
  'p.wood': ['#000000', '#aa5500', '#aa5500', '#ffff55'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.tag': ['#aa5500', '#ffff55', '#ffff55', '#ffffff'],
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
};
PL.ramps.libraries = {
  'p.oak': ['#000000', '#550000', '#aa5500', '#aa5500', '#ffaa55', '#ffffaa'],
  'p.dark': ['#000000', '#000000', '#550000'],
  'p.brass': ['#000000', '#555500', '#aaaa55', '#ffff55', '#ffffff'],
  'p.paper': ['#555500', '#aaaa55', '#ffffaa', '#ffffff'],
  'p.sea': ['#000000', '#000055', '#0055aa', '#5555aa'],
  'p.land': ['#000000', '#555500', '#aaaa55', '#aaaa55'],
  'p.red': ['#000000', '#550000', '#aa0000', '#ff5555'],
  'p.marble': ['#555555', '#aaaaaa', '#aaaaaa', '#ffffaa', '#ffffff'],
  'p.blue': ['#000000', '#000055', '#0055aa', '#55aaff'],
  'p.green': ['#000000', '#005500', '#55aa55', '#aaffaa'],
};
// the least a prop pixel is lit, as a ramp position: a prop in the dark still reads (kernel's far side is 60% black)
PL.fill.kernel = 0.45; PL.fill.libraries = 0.42;

// ---- Kernel: the engine room -----------------------------------------------------------------------------------------
// The mutex: a stop valve locked out. Its handwheel is chained to the standpipe and padlocked; a tag hangs off the lock.
PL.model('kr-lockout', {
  name: 'Lock-out valve', layer: 'kernel', mount: 'floor',
  prims: [
    cyl('y', [0, 1.5, 0], 10, 1.5, 'p.iron'),
    cyl('y', [0, 16, 0], 4.5, 14, 'p.iron'),
    cyl('y', [0, 29, 0], 7, 1.2, 'p.iron'),
    sph([0, 36, 0], 8, 'p.iron', { tone: -0.04 }),
    cyl('z', [0, 36, -9], 2, 5, 'p.iron'),
    ring('z', [0, 36, -14.5], 13, 1.6, 'p.red', 16),
    [0, 1, 2].map((k) => cap([0, 36, -14.5], [Math.cos(k * TAU_ / 3 + 0.5) * 12, 36 + Math.sin(k * TAU_ / 3 + 0.5) * 12, -14.5], 1.3, 'p.red')),
    cyl('z', [0, 36, -15], 3, 1.6, 'p.red', { tone: 0.06 }),
    // the chain from the rim down round the standpipe, the padlock where it meets
    [[[9, 26.5, -14.5], [7, 22, -11]], [[7, 22, -11], [5, 18, -8]], [[-4, 19, -5], [1, 17, -7.5]]].map(([a, b]) => cap(a, b, 0.9, 'p.steel')),
    box([1, 11, -10], [8.5, 17, -6.5], 'p.brass'),
    ring('z', [4.75, 17, -8.25], 2.6, 0.8, 'p.steel', 6, 0, Math.PI),
    box([5, 3, -10.6], [11, 11.5, -10], 'p.tag'),
  ],
});
// The semaphore: an engine-room telegraph repeater on the wall. The order comes down on the dial; the handle answers.
PL.model('kr-telegraph', {
  name: 'Engine-room telegraph', layer: 'kernel', mount: 'wall',
  prims: [
    box([-12, 9, -1.5], [12, 35, 0], 'p.iron'),
    cyl('z', [0, 22, -4.5], 15, 4.5, 'p.brass'),
    ring('z', [0, 22, -9.2], 14, 1.3, 'p.brass', 18),
    cyl('z', [0, 22, -9.1], 13, 0.25, 'p.paper', {
      tex(p) { // the dial: sectors with dark rules, the top sector red (stop), a dark hub
        const a = Math.atan2(p[1] - 22, p[0]), r = Math.hypot(p[0], p[1] - 22);
        if (r < 2.6) return { m: 'p.dark' };
        const f = ((a / TAU_) * 10 % 1 + 1) % 1;
        if (r > 4 && (f < 0.07)) return { m: 'p.dark' };
        if (a > 1.26 && a < 1.89) return { m: 'p.red' };
        return null;
      },
    }),
    cap([0, 22, -9.6], [6.5, 29.5, -9.6], 0.9, 'p.dark'),
    // the answering handle, pivoted at the hub, its grip low and to the right
    cap([0, 22, -11], [10, 4, -13], 1.4, 'p.brass'),
    sph([10.5, 3, -13.5], 2.6, 'p.red'),
  ],
});
// The page table: a key cupboard, door swung open: numbered hooks, each holding the key to one room.
PL.model('kr-keybox', {
  name: 'Key cupboard', layer: 'kernel', mount: 'wall',
  prims: [
    box([-15, 0, -1.5], [15, 40, 0], 'p.dark'),
    box([-15, 0, -8], [-13.4, 40, 0], 'p.wood'), box([13.4, 0, -8], [15, 40, 0], 'p.wood'),
    box([-15, 38.4, -8], [15, 40, 0], 'p.wood', { tone: 0.04 }), box([-15, 0, -8], [15, 1.6, 0], 'p.wood'),
    // pegs on a pitch, a key on most
    [8, 17, 26, 35].flatMap((y, r) => [-10, -5, 0, 5, 10].map((x) => cap([x, y, -1.5], [x, y + 0.4, -4], 0.6, 'p.brass'))),
    [8, 17, 26, 35].flatMap((y, r) => [-10, -5, 0, 5, 10].filter((x, k) => hash2(r * 5 + k, 11) > 0.25).map((x) => box([x - 1, y - 5.5, -3.2], [x + 1, y - 0.6, -2.4], 'p.brass', { tone: 0.06 }))),
  ],
});
// The IRQ: a fire-alarm bell on a wall bracket, its striker ready; anyone upstairs can ring it.
PL.model('kr-bell', {
  name: 'Alarm bell', layer: 'kernel', mount: 'wall',
  prims: [
    box([-7, 6, -1.5], [7, 32, 0], 'p.iron'),
    cyl('z', [0, 19, -2.5], 10.5, 1, 'p.red', { tone: -0.08 }),
    sph([0, 19, 4], 10.5, 'p.red'),
    cyl('z', [0, 19, -3.3], 2, 6, 'p.iron'),
    sph([0, 19, -9.6], 1.8, 'p.brass'),
    cap([8, 9, -4], [7, 12.5, -8.6], 0.9, 'p.steel'), sph([7, 12.8, -8.8], 1.8, 'p.steel'),
  ],
});
// Kernel hooks: a chain block hung from the line shaft, its hook waiting for something to grab.
PL.model('kr-hook', {
  name: 'Chain block and hook', layer: 'kernel', mount: 'hang',
  prims: [
    cap([0, 0, 0], [0, -4, 0], 1.2, 'p.iron'),
    cyl('z', [0, -10, 0], 6, 3.2, 'p.iron'), cyl('z', [0, -10, -3.4], 2, 0.5, 'p.steel'),
    Array.from({ length: 6 }, (_, k) => cap([k % 2 ? 1.2 : -1.2, -17 - k * 3, -1], [k % 2 ? -1.2 : 1.2, -19.5 - k * 3, -1], 0.75, 'p.steel')),
    Array.from({ length: 5 }, (_, k) => cap([7, -12 - k * 3.4, 0], [7, -14.5 - k * 3.4, 0], 0.7, 'p.steel')),
    box([-3, -40, -2.5], [3, -34, 1.5], 'p.iron'),
    ring('z', [0, -46, -0.5], 4.2, 1.5, 'p.red', 9, -Math.PI * 1.35, Math.PI * 0.1),
    sph([4.1, -45.2, -0.5], 1.7, 'p.red'),
  ],
});

// ---- Libraries: the long room ------------------------------------------------------------------------------------------
// The symbol table: a card catalogue, a drawer per name, each with a brass pull and a paper label.
PL.model('lib-catalogue', {
  name: 'Card catalogue', layer: 'libraries', mount: 'floor',
  prims: [
    [[-30, -17], [30, -17], [-30, 17], [30, 17]].map(([x, z]) => cyl('y', [x, 9, z], 2.6, 9, 'p.oak', { tone: -0.08 })),
    box([-34, 16, -21], [34, 20, 21], 'p.oak', { tone: -0.04 }),
    box([-33, 20, -20], [33, 98, 20], 'p.oak', {
      tex(p, n) {
        if (n[2] > -0.5) return Math.abs(p[0]) > 30 || p[1] > 95 ? { t: 0.05 } : { t: -0.05 }; // side panels in a frame
        const cx = ((p[0] + 33) / 66) * 4, ry = ((98 - p[1]) / 78) * 6, fx = cx % 1, fy = ry % 1;
        if (fx < 0.07 || fy < 0.08) return { m: 'p.dark' };                     // the gaps between drawers
        if (Math.abs(fx - 0.5) < 0.08 && Math.abs(fy - 0.62) < 0.1) return { m: 'p.brass' }; // the pull
        if (Math.abs(fx - 0.5) < 0.2 && Math.abs(fy - 0.3) < 0.09) return { m: 'p.paper' };  // the label
        return null;
      },
    }),
    box([-36, 98, -23], [36, 103, 23], 'p.oak', { tone: 0.06 }),
  ],
});
// Globals: a reading-room globe on a tripod stand, its brass meridian and a wooden horizon ring.
PL.model('lib-globe', {
  name: 'Globe', layer: 'libraries', mount: 'floor',
  prims: [
    [0, 1, 2].map((k) => cap([0, 44, 0], [Math.sin(k * TAU_ / 3) * 22, 1.5, -Math.cos(k * TAU_ / 3) * 22], 1.8, 'p.oak')),
    cyl('y', [0, 52, 0], 3.2, 9, 'p.oak', { tone: 0.04 }),
    ring('y', [0, 82, 0], 25, 1.6, 'p.oak', 18),
    ring('z', [0, 82, 0], 23, 1.1, 'p.brass', 14, -Math.PI * 0.62, Math.PI * 0.62),
    sph([0, 82, 0], 21, 'p.sea', {
      tex(p) { // continents by noise on the sphere, so they turn with the globe
        const r = Math.hypot(p[0], p[1] - 82, p[2]), lat = Math.asin((p[1] - 82) / r), lon = Math.atan2(p[2], p[0]);
        const v = vnoise(lon * 2.2 + 3, lat * 3.1 + 1) * 0.7 + vnoise(lon * 5, lat * 6) * 0.3;
        return v > 0.56 ? { m: 'p.land' } : null;
      },
    }),
  ],
});
// The manual: a lectern with a big book open on its slope (read it first).
PL.model('lib-lectern', {
  name: 'Lectern', layer: 'libraries', mount: 'floor',
  prims: [
    box([-22, 0, -16], [22, 6, 16], 'p.oak', { tone: -0.06 }),
    box([-6, 6, -6], [6, 84, 6], 'p.oak'),
    prism('x', [[-21, 84], [21, 84], [21, 112], [-21, 90]], -27, 27, 'p.oak', { tone: 0.04 }),
    box([-27, 86, -24], [27, 91, -20], 'p.oak', { tone: 0.08 }),
    prism('x', [[-18, 90.4], [18, 110.6], [18, 112.2], [-18, 92]], -24, 24, 'p.red'),
    prism('x', [[-16, 92], [16, 110], [16, 112.8], [-16, 94.6]], -22, 22, 'p.paper', {
      tex(p) { // the gutter and lines of type
        if (Math.abs(p[0]) < 1.4) return { t: -0.22 };
        const along = (p[2] + 16) / 32; return Math.abs(p[0]) > 4 && Math.abs(p[0]) < 19 && Math.floor(along * 9) % 2 === 1 && along > 0.12 && along < 0.9 ? { t: -0.16 } : null;
      },
    }),
  ],
});
// Blame: a marble bust on a plinth, the author of every line; the Long Room lines its bays with them.
PL.model('lib-bust', {
  name: 'Bust on a plinth', layer: 'libraries', mount: 'floor',
  prims: [
    box([-17, 0, -17], [17, 8, 17], 'p.oak', { tone: -0.04 }),
    box([-13, 8, -13], [13, 98, 13], 'p.oak', { tone: -0.1 }),
    box([-17, 98, -17], [17, 104, 17], 'p.oak', { tone: 0.02 }),
    cyl('y', [0, 107, 0], 7, 3, 'p.marble', { tone: -0.04 }),
    cap([-11, 119, 1], [11, 119, 1], 9, 'p.marble'),
    box([-9, 110, -6], [9, 120, 8], 'p.marble'),
    cyl('y', [0, 131, 0], 5.2, 5, 'p.marble'),
    sph([0, 143, 1.5], 10, 'p.marble'),
    sph([0, 145, 4], 10, 'p.marble', { tone: -0.03 }),
    sph([0, 141.5, -9.6], 2.3, 'p.marble'),
  ],
});
// Dependencies: a tower of volumes stacked on one thin pamphlet (xkcd 2347).
PL.model('lib-booktower', {
  name: 'Book tower', layer: 'libraries', mount: 'floor',
  prims: (() => {
    const out = [box([-6, 0, -5], [6, 2.4, 5], 'p.paper')], cols = ['p.red', 'p.oak', 'p.red', 'p.dark', 'p.oak', 'p.red', 'p.oak', 'p.red', 'p.oak', 'p.red'];
    let y = 2.4;
    cols.forEach((m, k) => {
      const w = 30 - k * 1.3 + hash2(k, 3) * 4, d = 18 - k * 0.4, h = 5 + hash2(k, 5) * 3, x = (hash2(k, 7) - 0.5) * 5;
      out.push(box([x - w / 2, y, -d / 2], [x + w / 2, y + h, d / 2], m, { tex: (p) => (Math.abs(p[1] - y - h * 0.5) < 0.6 ? { m: 'p.paper' } : null) }));
      y += h;
    });
    return out;
  })(),
});

// ---- the ideas: what each of today's props becomes in its room, and the joke it keeps --------------------------------
PL.ideas.kernel = [
  { today: 'Mutex (padlock)', becomes: 'A lock-out valve', joke: 'The handwheel is chained and padlocked to its pipe: only the holder of the key may turn it.', model: 'kr-lockout' },
  { today: 'Semaphore (signal light)', becomes: 'An engine-room telegraph', joke: 'The order comes down on the dial and waits until the handle answers it.', model: 'kr-telegraph' },
  { today: 'Page table (drawer cabinet)', becomes: 'A key cupboard', joke: 'Numbered hooks, each holding the key to one room upstairs.', model: 'kr-keybox' },
  { today: 'IRQ bell', becomes: 'A fire-alarm bell on a bracket', joke: 'Its wire runs up through the ceiling: anyone upstairs can ring it and the room drops what it is doing.', model: 'kr-bell' },
  { today: '(new)', becomes: 'A chain block and hook on the line shaft', joke: 'A kernel hook, hanging where anything can be hung on it.', model: 'kr-hook' },
  { today: 'Watchdog (hourglass)', becomes: "A watchman's clock", joke: 'It must be keyed on every round; miss one and it trips.' },
  { today: 'Scheduler wheel', becomes: 'A tally board of brass tokens', joke: 'One token per worker: on the hook means on shift, the rest wait their turn.' },
  { today: 'Teletype', becomes: 'A teletype on a cast-iron stand', joke: 'Tape curling into a basket: tty is short for teletype.' },
];
PL.ideas.libraries = [
  { today: 'Card catalogue', becomes: 'A card catalogue cabinet', joke: 'The symbol table: a drawer per name.', model: 'lib-catalogue' },
  { today: 'Globe', becomes: 'A reading-room globe on a tripod', joke: 'The global namespace, with its own meridian.', model: 'lib-globe' },
  { today: 'Lectern', becomes: 'A lectern with the manual open on it', joke: 'Read it first.', model: 'lib-lectern' },
  { today: '(new)', becomes: 'A marble bust on a plinth', joke: 'Blame: the author of every line, on a pedestal. The Long Room lines its bays with them.', model: 'lib-bust' },
  { today: 'Dependency pinboard', becomes: 'A tower of volumes on one thin pamphlet', joke: 'Everything rests on one book nobody thanks (xkcd 2347).', model: 'lib-booktower' },
  { today: '.so crates', becomes: 'Packing crates stencilled ".so"', joke: 'Shared objects, arrived and not yet shelved.' },
  { today: 'Dumbwaiter (dlopen lift)', becomes: 'A book lift in the panelling', joke: 'dlopen: a volume fetched only when someone asks for it.' },
  { today: 'Book cart', becomes: 'A returns trolley parked at a bay', joke: 'The queue of packages waiting to be put back.' },
];
}
