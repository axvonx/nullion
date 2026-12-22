// Runtime's props as three.js objects in the sorting house (runtime/z4-3t, accepted shot 1: on the gallery, down the
// picking belt). The game's own prop types (src/layers/runtime.ts, their Field Manual entries), each built from the
// scene's ramps and seated where a sorting house would keep it: the signal by the diverter it serves, the whistle on an
// iron column, racks and shelves on the gallery's back side, a barrow and a ticket desk on the boards by the rail, a
// clock on the near column, a crate on its own little hoist.
// Shot 1's camera stands on the gallery at x 6, z 8.7, eye 6.7, looking down -x; gallery floor y 4.3 (GY), back wall
// z -2, belt along z 7 (its far side hides the boards from z 2.9 to 6.3), front rail z 10, columns at x 3.8, 0.3, -3.2,
// tie beams under the roof at y 9.4 on the same x. The cursor's lane is the belt's own line down the middle.
{
const K = T3, { THREE, box, V } = K;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 14) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
const cylZ = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const cylX = (r, h, m, seg = 14) => { const c = cylY(r, h, m, seg); c.rotation.z = Math.PI / 2; return c; };
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };

// Tri-colour marking: a three-lens signal lantern on a tall iron post, standing by the diverter so its lenses clear the
// belt. Dark bottom lens, grey middle, the top one lit white.
P3.def('rt-tricolor-signal', { layer: 'runtime', name: 'Signal lantern by the diverter', game: 'Tri-Color Signal', mount: 'floor',
  how: 'A three-lens lantern on an iron post beside the diverter: black, grey and a lit white lens, the three colours an object passes through while the collector marks it.',
  build: ({ M }) => {
    const iron = M('iron'), dark = M('belt');
    const lit = M('enamel', { emissive: '#fff6dc' }), grey = M('stone'), black = M('tar');
    const parts = [box(-0.22, 0.22, 0, 0.06, -0.22, 0.22, iron), box(-0.05, 0.05, 0.06, 2.35, -0.05, 0.05, iron),
      box(-0.2, 0.2, 2.3, 3.24, -0.15, 0.15, dark), box(-0.24, 0.24, 3.24, 3.3, -0.19, 0.19, iron)];
    [[3.06, lit], [2.77, grey], [2.48, black]].forEach(([y, m]) => {
      parts.push(at(cylZ(0.1, 0.04, m), 0, y, -0.16));
      parts.push(box(-0.13, 0.13, y + 0.1, y + 0.13, -0.3, -0.15, dark)); // the hood over each lens
    });
    return group(parts);
  } });

// Safepoint: a brass referee's whistle on a lanyard from an iron peg, on the near column where a foreman would grab it.
P3.def('rt-safepoint-whistle', { layer: 'runtime', name: 'Whistle on the column peg', game: 'Safepoint Whistle', mount: 'wall',
  how: 'A brass whistle hanging on its lanyard from a peg on the near iron column: one blast and every worker on the gallery stops, the stop-the-world pause.',
  build: ({ M }) => {
    const iron = M('iron'), brass = M('brass'), cord = M('cloth');
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 6, 18), cord); loop.position.copy(V(0, 0.254, -0.09)); // its inner top rests on the peg's top
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 12), brass); eye.position.copy(V(0, 0.144, -0.09)); eye.rotation.y = Math.PI / 2; // the loop's bottom runs through it
    return group(box(-0.07, 0.07, 0.24, 0.42, -0.02, 0, iron), at(cylZ(0.022, 0.12, iron), 0, 0.33, -0.07), loop, eye,
      at(cylX(0.045, 0.14, brass), 0, 0.085, -0.09), at(new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), brass), 0.07, 0.075, -0.09),
      box(-0.12, -0.06, 0.075, 0.105, -0.11, -0.07, brass));
  } });

// Write barrier: a sheet-metal card rack with two rows of index cards, two of them pulled up with red tabs (dirty).
P3.def('rt-card-table', { layer: 'runtime', name: 'Card rack with two cards pulled', game: 'Dirty Card Rack', mount: 'wall',
  how: 'A sheet-metal card rack on the gallery’s back side: two rows of cards, two pulled up with red tabs, the cards marked dirty since the last collection.',
  build: ({ M }) => {
    const zinc = M('zinc'), card = M('enamel'), red = M('paint'), parts = [box(-0.5, 0.5, 0, 0.8, -0.03, 0, zinc)];
    for (const [row, y] of [[0, 0.08], [1, 0.46]]) {
      parts.push(box(-0.48, 0.48, y, y + 0.12, -0.09, -0.03, zinc));
      for (let k = 0; k < 9; k++) {
        const x = -0.42 + k * 0.105, up = (row === 0 && k === 2) || (row === 1 && k === 6);
        parts.push(box(x - 0.04, x + 0.04, y + 0.06, y + (up ? 0.33 : 0.22), -0.075, -0.06, card));
        if (up) parts.push(box(x - 0.04, x + 0.04, y + 0.27, y + 0.35, -0.08, -0.055, red));
      }
    }
    return group(parts);
  } });

// String interning: a cast-iron key board on two legs, a row of identical brass key blanks on numbered hooks.
P3.def('rt-intern-rack', { layer: 'runtime', name: 'Key board of identical blanks', game: 'Intern Key Board', mount: 'floor',
  how: 'A cast-iron board on two legs with a row of identical brass keys on numbered hooks: ask for a key and you get the one already hanging there, never a copy.',
  build: ({ M }) => {
    const iron = M('iron'), dark = M('belt'), brass = M('brass'), tag = M('enamel'), parts = [];
    for (const x of [-0.55, 0.55]) parts.push(box(x - 0.04, x + 0.04, 0, 1.45, -0.04, 0.04, iron), box(x - 0.15, x + 0.15, 0, 0.04, -0.12, 0.12, iron));
    parts.push(box(-0.51, 0.51, 0.85, 1.42, -0.02, 0.02, dark), box(-0.64, 0.64, 1.42, 1.5, -0.05, 0.05, iron));
    for (let k = 0; k < 7; k++) {
      const x = -0.45 + k * 0.15;
      parts.push(box(x - 0.035, x + 0.035, 1.32, 1.38, -0.045, -0.02, tag), box(x - 0.008, x + 0.008, 1.2, 1.3, -0.07, -0.02, iron));
      parts.push(at(new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.008, 5, 10), brass), x, 1.17, -0.07), box(x - 0.012, x + 0.012, 0.98, 1.15, -0.075, -0.065, brass), box(x, x + 0.03, 1.0, 1.04, -0.075, -0.065, brass));
    }
    return group(parts);
  } });

// Bump allocation: a ticket dispenser on a little desk, a thick paper roll and a brass pointer at the tear edge.
P3.def('rt-bump-dispenser', { layer: 'runtime', name: 'Ticket dispenser on a desk', game: 'Bump Dispenser', mount: 'floor',
  how: 'A tally desk by the rail with a ticket dispenser on it: the next ticket is always just past the brass pointer, the cheapest way there is to hand out space.',
  build: ({ M }) => {
    const wood = M('timber'), iron = M('iron'), paper = M('enamel'), brass = M('brass');
    const parts = [box(-0.27, 0.27, 0.92, 0.98, -0.22, 0.22, wood)];
    for (const x of [-0.22, 0.22]) for (const z of [-0.17, 0.17]) parts.push(box(x - 0.03, x + 0.03, 0, 0.92, z - 0.03, z + 0.03, wood));
    parts.push(box(-0.2, 0.2, 0.98, 1.24, -0.12, 0.14, iron), at(cylX(0.1, 0.34, paper), 0, 1.24, 0.02));
    parts.push(box(-0.08, 0.08, 1.02, 1.12, -0.25, -0.12, paper), box(-0.08, 0.08, 0.84, 1.12, -0.26, -0.25, paper)); // the strip out the front, over the edge
    parts.push(box(-0.16, 0.1, 1.12, 1.14, -0.16, -0.13, brass), at(cylZ(0.025, 0.04, brass), -0.16, 1.13, -0.14));
    return group(parts);
  } });

// Hash map: a grey rack of four bucket slots, three holding coloured blocks on purple tabs.
P3.def('rt-hashmap', { layer: 'runtime', name: 'Bucket rack', game: 'Hash Map', mount: 'wall',
  how: 'A grey rack of four bucket slots on the wall: three hold a coloured block by its purple tab, one is empty, each block in the slot its own shape sends it to.',
  build: ({ M }) => {
    const rack = M('stone'), hole = M('belt'), tab = M('cloth'), parts = [box(-0.28, 0.28, 0, 1.08, -0.06, 0, rack)];
    const fill = [M('ore'), M('neon'), null, M('paint')];
    for (let k = 0; k < 4; k++) {
      const y = 0.06 + k * 0.255;
      parts.push(box(-0.23, 0.23, y, y + 0.2, -0.22, -0.06, rack), box(-0.19, 0.19, y + 0.03, y + 0.17, -0.225, -0.1, hole));
      if (fill[k]) parts.push(box(-0.12, 0.12, y + 0.04, y + 0.16, -0.24, -0.12, fill[k]), box(0.12, 0.2, y + 0.12, y + 0.15, -0.25, -0.2, tab));
    }
    return group(parts);
  } });

// Eden: a green-bordered crate of fresh, bright little blocks, the newest objects, by the belt's start.
P3.def('rt-nursery', { layer: 'runtime', name: 'Crate of new blocks', game: 'Eden Nursery', mount: 'floor',
  how: 'A low green-bordered crate of bright new blocks, yellow and mint: every object starts here, and most are swept away before they ever leave it.',
  build: ({ M }) => {
    const rim = M('slope'), inside = M('belt'), a = M('ore', { emissive: '#3c2a08' }), b = M('neon'), parts = [box(-0.45, 0.45, 0.06, 0.12, -0.3, 0.3, inside)];
    for (const x of [-0.37, 0.37]) for (const z of [-0.22, 0.22]) parts.push(box(x - 0.05, x + 0.05, 0, 0.08, z - 0.05, z + 0.05, M('timber')));
    parts.push(box(-0.47, 0.47, 0.06, 0.42, -0.32, -0.28, rim), box(-0.47, 0.47, 0.06, 0.42, 0.28, 0.32, rim), box(-0.47, -0.43, 0.06, 0.42, -0.28, 0.28, rim), box(0.43, 0.47, 0.06, 0.42, -0.28, 0.28, rim));
    [[-0.22, -0.12, a], [0.0, -0.12, b], [0.22, -0.12, a], [-0.22, 0.12, b], [0.0, 0.12, a], [0.22, 0.12, b]].forEach(([x, z, m], i) => parts.push(box(x - 0.08, x + 0.08, 0.12, 0.3 + (i % 3) * 0.04, z - 0.08, z + 0.08, m)));
    return group(parts);
  } });

// Event loop: a station clock on a bracket from the near column, its yellow hand going round past four ticks.
P3.def('rt-eventloop', { layer: 'runtime', name: 'Clock on the column', game: 'Event Loop', mount: 'wall',
  how: 'A dark dial with four ticks on a bracket from the near column: its yellow hand goes round and round, stopping at each tick to take the next job off the queue.',
  build: ({ M }) => {
    const iron = M('iron'), face = M('tar'), tick = M('enamel', { fill: 0.6 }), hand = M('brass', { emissive: '#7a5410' });
    const parts = [box(-0.08, 0.08, 0.55, 0.8, -0.03, 0, iron), box(-0.03, 0.03, 0.66, 0.72, -0.32, -0.03, iron), box(-0.03, 0.03, 0.53, 0.72, -0.34, -0.3, iron)];
    parts.push(at(cylZ(0.3, 0.07, iron, 24), 0, 0.26, -0.32), at(cylZ(0.26, 0.08, face, 24), 0, 0.26, -0.33));
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2, x = Math.sin(a) * 0.19, y = 0.26 + Math.cos(a) * 0.19; parts.push(box(x - 0.035, x + 0.035, y - 0.035, y + 0.035, -0.385, -0.36, tick)); }
    const h = new THREE.Group(); h.add(box(-0.025, 0.025, 0, 0.2, -0.4, -0.385, hand)); h.position.copy(V(0, 0.26, 0));
    parts.push(h, at(cylZ(0.035, 0.045, hand), 0, 0.26, -0.3925));
    return { obj: group(parts), tick: (t) => { h.rotation.z = -((t * 0.55) % (Math.PI * 2)); } };
  } });

// The collector: a sweeper's iron barrow of grey waste, its broom leaning on the handles.
P3.def('rt-sweeper', { layer: 'runtime', name: 'Sweeper’s barrow and broom', game: 'The Collector', mount: 'floor',
  how: 'The sweeper’s barrow, half full of the grey waste nobody points to any more, with the broom leaning on it, parked on the boards between rounds.',
  build: ({ M }) => {
    const iron = M('iron'), rust = M('rust'), waste = M('waste'), wood = M('timber'), parts = [];
    parts.push(box(-0.3, 0.3, 0.32, 0.36, -0.3, 0.3, rust), box(-0.33, 0.33, 0.32, 0.68, -0.33, -0.3, rust), box(-0.33, 0.33, 0.32, 0.68, 0.3, 0.33, rust), box(-0.33, -0.3, 0.32, 0.68, -0.3, 0.3, rust), box(0.3, 0.33, 0.32, 0.68, -0.3, 0.3, rust), box(-0.29, 0.29, 0.36, 0.56, -0.29, 0.29, waste));
    // the wheels on one axle under the tray's front end, held by two brackets; the handles and legs against the tray's sides
    parts.push(at(cylZ(0.025, 0.84, iron, 10), -0.2, 0.2, 0));
    for (const z of [-1, 1]) parts.push(box(-0.23, -0.17, 0.18, 0.32, z * 0.26 - 0.02, z * 0.26 + 0.02, iron));
    for (const s of [-1, 1]) { const z = s * 0.35; parts.push(at(cylZ(0.2, 0.05, iron, 16), -0.2, 0.2, s * 0.39), box(0.25, 0.9, 0.62, 0.66, z - 0.02, z + 0.02, iron), box(0.25, 0.29, 0, 0.62, z - 0.02, z + 0.02, iron)); }
    for (let k = 0; k < 7; k++) parts.push(at(new THREE.Mesh(new THREE.DodecahedronGeometry(0.09 + (k % 3) * 0.02), waste), -0.15 + (k % 4) * 0.1, 0.62 + (k % 2) * 0.06, -0.15 + Math.floor(k / 4) * 0.22));
    const broom = group(box(-0.015, 0.015, 0, 1.3, -0.015, 0.015, wood), box(-0.14, 0.14, -0.08, 0.02, -0.05, 0.05, M('tar')), box(-0.15, 0.15, -0.16, -0.08, -0.04, 0.04, M('timber')));
    broom.position.copy(V(0.55, 0.2, 0.385)); broom.rotation.z = 0.32; parts.push(broom); // stick against the handle's side, a bristle corner on the floor
    return group(parts);
  } });

// Finalizer: a wall shelf where blocks wait their turn and slide, one by one, through a dark hatch with a yellow handle.
P3.def('rt-finalizer', { layer: 'runtime', name: 'Shelf to the hatch', game: 'Finalizer Queue', mount: 'wall',
  how: 'A shelf on the wall with two blue blocks and a red one inching toward a small dark hatch: each object gets a last word on its way out.',
  build: ({ M }) => {
    const wood = M('timber'), hatch = M('tar'), handle = M('brass', { emissive: '#4a3008' }), parts = [];
    parts.push(box(-0.55, 0.55, 0, 0.05, -0.3, 0, wood), box(-0.5, -0.46, -0.2, 0, -0.04, 0, M('iron')), box(0.2, 0.24, -0.2, 0, -0.04, 0, M('iron')));
    parts.push(box(0.36, 0.62, 0.05, 0.42, -0.3, 0, M('stone')), box(0.39, 0.59, 0.08, 0.38, -0.32, -0.29, hatch), box(0.42, 0.46, 0.18, 0.26, -0.35, -0.32, handle));
    parts.push(box(0.355, 0.37, 0.05, 0.23, -0.24, -0.03, hatch)); // the opening in its side the blocks slide into
    const blocks = [M('rock'), M('rock'), M('paint')].map((m) => { const b = box(-0.07, 0.07, 0.05, 0.19, -0.2, -0.06, m); parts.push(b); return b; });
    return { obj: group(parts), tick: (t) => blocks.forEach((b, i) => { const u = ((t * 0.08 + i / 3) % 1); b.position.x = -0.42 + u * 0.88; b.visible = u < 0.97; }) }; // a block is hidden once wholly inside the cabinet
  } });

// Reference count: a blue crate hung from a little hoist frame on the boards, a red tally tag on its corner.
P3.def('rt-refcount', { layer: 'runtime', name: 'Crate on a hoist, tally tag', game: 'Reference Counter', mount: 'floor',
  how: 'A blue crate hung from a small hoist frame with a red tally tag on its corner: the tag counts the hands still on the rope, and at nought the crate is let go.',
  build: ({ M }) => {
    const iron = M('iron'), crate = M('rock'), tag = M('paint'), mark = M('enamel', { fill: 0.5 }), parts = [];
    for (const z of [-0.32, 0.32]) parts.push(box(-0.5, -0.44, 0, 1.6, z - 0.03, z + 0.03, iron), box(0.44, 0.5, 0, 1.6, z - 0.03, z + 0.03, iron));
    parts.push(box(-0.52, 0.52, 1.6, 1.66, -0.35, 0.35, iron), box(-0.02, 0.02, 1.15, 1.6, -0.02, 0.02, iron));
    const hook = at(new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI * 1.4), iron), 0, 1.12, 0); hook.rotation.z = 60 * Math.PI / 180; parts.push(hook); // open on its right side, the rope on its top
    const L = Math.hypot(0.22, 0.15);
    for (const s of [-1, 1]) { const sl = group(box(-0.01, 0.01, 0, L, -0.01, 0.01, iron)); sl.position.copy(V(s * 0.22, 0.92, 0)); sl.rotation.z = s * Math.asin(0.22 / L); parts.push(sl); } // crate corner to the hook's bottom
    parts.push(box(-0.28, 0.28, 0.5, 0.92, -0.24, 0.24, crate), box(-0.29, 0.29, 0.7, 0.73, -0.25, 0.25, iron));
    parts.push(box(0.04, 0.26, 0.72, 0.9, -0.27, -0.25, tag), box(0.08, 0.1, 0.76, 0.86, -0.28, -0.27, mark), box(0.13, 0.15, 0.76, 0.86, -0.28, -0.27, mark), box(0.18, 0.2, 0.76, 0.86, -0.28, -0.27, mark));
    return group(parts);
  } });

P3.seat('runtime/z4-3t', [
  { id: 'diverter', mount: 'floor', at: [-0.6, 4.3, 5.95], yaw: 125, label: 'on the boards beside the diverter, its lenses over the belt', only: ['rt-tricolor-signal'] },
  { id: 'walk', mount: 'floor', at: [2.9, 4.3, 9.82], yaw: 70, label: 'on the walkway by the front rail', max: [0.62, 1.6, 0.7] },
  { id: 'column', mount: 'wall', at: [4.03, 5.6, 9.8], yaw: 90, label: 'on the near iron column', max: [0.7, 1.0, 0.5] },
  { id: 'endwall', mount: 'wall', at: [-6.58, 5.0, 3.4], yaw: 90, label: 'on the far end wall, left of the doorway' },
  { id: 'backfloor', mount: 'floor', at: [-2.5, 4.3, 0.2], yaw: 140, label: 'on the boards of the back side, past the belt', only: ['rt-intern-rack', 'rt-sweeper', 'rt-refcount'] },
  // seen alone only: the nearest boards the shot sees (by the rail, almost underfoot), and a seat for the crate
  { id: 'near', mount: 'floor', at: [3.35, 4.3, 9.4], yaw: 62, label: 'on the walkway, close by the rail', mix: false, prefer: ['rt-bump-dispenser', 'rt-sweeper', 'rt-nursery', 'rt-intern-rack', 'rt-refcount'] },
]);
}
