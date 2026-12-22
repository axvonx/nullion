// Kernel's props as three.js objects in the winding-engine hall (kernel/z6-3t, shot 1: down the hall, the furnace left,
// the drum right). The hall is mostly machine: the furnace fills the left, the drum and its gear the right, so props
// stand where the room has floor and beam to spare: the near floor right of the lane, the floor at the drum's foot
// (between the puddle, the brake lever and the bearing), and the first roof truss's tie beam over the drum (its left
// end is behind the furnace hood from this eye, so nothing hangs there). Floor props stand on y 0 (the hall floor's top); hung props clamp to the tie beam's
// underside (y 5.95, z 6.04..6.18). The scene's paint furnishes the hall's own group, so props follow it in every shot.
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed;
// prop-local helpers in scene axes (x right, y up, z away; the front faces -z)
const cylY = (G, r0, r1, y0, y1, m, x = 0, z = 0, n = 12) => { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, n), m)); c.position.copy(V(x, (y0 + y1) / 2, z)); G.add(c); return c; };
const cylZ = (G, r, z0, z1, m, x, y, n = 12) => { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, z1 - z0, n), m)); c.rotation.x = Math.PI / 2; c.position.copy(V(x, y, (z0 + z1) / 2)); G.add(c); return c; };
const cylX = (G, r, x0, x1, m, y, z, n = 12) => { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, x1 - x0, n), m)); c.rotation.z = Math.PI / 2; c.position.copy(V((x0 + x1) / 2, y, z)); G.add(c); return c; };
// a bar from a to b (scene points), square section s
const bar = (G, a, b, s, m) => { const A = V(...a), B = V(...b), me = sh(new THREE.Mesh(new THREE.BoxGeometry(s, A.distanceTo(B), s), m)); me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); G.add(me); return me; };
// a chain of links hanging from y0 down to y1 at (x, z)
const chain = (G, x, z, y0, y1, m, r = 0.035) => { for (let k = 0, y = y0 - r * 1.3; y > y1 + r; k++, y -= r * 2.2) { const l = sh(new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.3, 4, 8), m)); l.scale.set(1, 1.4, 1); l.position.copy(V(x, y, z)); l.rotation.y = k & 1 ? 0 : Math.PI / 2; G.add(l); } };
// a beam clamp: a plate pressed to the tie beam's underside (y 0) and two bolts through it
const clamp = (G, x, M) => { G.add(box(x - 0.1, x + 0.1, -0.05, 0, -0.07, 0.07, M('iron', { colour: '#3c4046' }))); for (const dx of [-0.06, 0.06]) cylY(G, 0.018, 0.018, -0.08, -0.05, M('iron', { colour: '#595e64' }), x + dx, 0, 6); };
const L = 'kernel';

// ---- floor: the near floor and the drum's foot ----------------------------------------------------------------------
P3.def('kr-oops', { layer: L, name: 'Cracked headstone on a plinth', game: 'Oops Stone', mount: 'floor',
  how: 'A small chipped headstone on a stone plinth, a crack down its face still glowing dull red: where a kernel oops is marked and the machine kept turning.',
  build: ({ M }) => {
    const G = new THREE.Group(), stone = M('concrete', { colour: '#81878c' }), dark = M('concrete', { colour: '#3c4046' });
    G.add(box(-0.42, 0.42, 0, 0.1, -0.26, 0.26, dark), box(-0.36, 0.36, 0.1, 0.17, -0.21, 0.21, M('concrete', { colour: '#595e64' })));
    // the stone: a round-topped slab with a bite out of its top right shoulder, leaning a little
    const s = new THREE.Shape(), w = 0.26, hs = 0.46; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, hs - 0.05); s.lineTo(w - 0.08, hs + 0.02); s.lineTo(w - 0.05, hs + 0.1);
    s.absarc(0, hs, w, 0.55, Math.PI, false); s.lineTo(-w, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -0.065); K.worldUV(g, 1, 1);
    const st = sh(new THREE.Mesh(g, stone)); st.position.copy(V(0, 0.17, 0)); st.rotation.z = 0.05; G.add(st);
    // the crack: a jagged diagonal across the face, the dull red of a dying fire
    const crack = M('alarm', { colour: '#451816', emissive: '#993a31' }), pts = [[-0.13, 0.62], [-0.04, 0.5], [-0.08, 0.4], [0.04, 0.3], [0.0, 0.2], [0.1, 0.06]];
    const cg = new THREE.Group(); cg.position.copy(V(0, 0.17, 0)); cg.rotation.z = 0.05; G.add(cg);
    for (let k = 0; k < pts.length - 1; k++) bar(cg, [pts[k][0], pts[k][1], -0.07], [pts[k + 1][0], pts[k + 1][1], -0.07], 0.03, crack);
    for (const [x, z, r] of [[0.3, -0.12, 0.04], [0.33, 0.06, 0.03], [-0.3, -0.15, 0.03]]) { const c = sh(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), stone)); c.position.copy(V(x, 0.17 + r * 0.6, z)); c.rotation.set(x * 9, z * 7, 0); G.add(c); }
    return G;
  } });

P3.def('kr-pagetable', { layer: L, name: 'Four-drawer page cabinet', game: 'Four-Level Folio', mount: 'floor',
  how: 'A steel cabinet of four drawers, one per page-table level; each slot holds a silver bar and three show a green present lamp: the walk from a virtual address down to a frame.',
  build: ({ M }) => {
    const G = new THREE.Group(), body = M('plate', { colour: '#595e64' }), front = M('iron', { colour: '#81878c' }), slot = M('iron', { colour: '#08090c', fill: 0 }), silver = M('iron', { colour: '#b3b1aa' });
    for (const x of [-0.29, 0.23]) for (const z of [-0.24, 0.18]) G.add(box(x, x + 0.06, 0, 0.07, z, z + 0.06, slot));
    G.add(box(-0.32, 0.32, 0.07, 1.36, -0.27, 0.27, body), box(-0.34, 0.34, 1.36, 1.41, -0.29, 0.29, M('iron', { colour: '#3c4046' })));
    for (let k = 0; k < 4; k++) {
      const y0 = 0.12 + k * 0.31;
      G.add(box(-0.28, 0.28, y0, y0 + 0.27, -0.3, -0.27, front));
      G.add(box(-0.16, 0.24, y0 + 0.11, y0 + 0.2, -0.305, -0.295, slot), box(-0.13, 0.21, y0 + 0.135, y0 + 0.175, -0.315, -0.3, silver));
      G.add(box(-0.03, 0.11, y0 + 0.03, y0 + 0.06, -0.33, -0.3, M('iron', { colour: '#3c4046' }))); // the pull
      G.add(box(-0.26, -0.19, y0 + 0.12, y0 + 0.19, -0.315, -0.3, k !== 1 ? M('gauge', { colour: '#7fc06a', emissive: '#7fc06a' }) : M('gauge', { colour: '#0a3a28', fill: 0 })));
    }
    return G;
  } });

P3.def('kr-schedwheel', { layer: L, name: 'Round-robin wheel on a pedestal', game: 'Round-Robin Wheel', mount: 'floor',
  how: 'A spoked wheel on an iron pedestal with six coloured task blocks round its rim; it turns slowly and each block in turn passes the brass pawl at the top: its time slice.',
  build: ({ M }) => {
    const G = new THREE.Group(), dark = M('iron', { colour: '#3c4046' }), iron = M('iron', { colour: '#81878c' });
    G.add(box(-0.42, 0.42, 0, 0.18, -0.26, 0.26, dark), box(-0.34, 0.34, 0.18, 0.24, -0.2, 0.2, iron));
    // the axle height keeps the task blocks (out to r 0.65) clear of the pedestal top (y 0.24); the wheel (scene z
    // -0.15..0) stands in front of the A-frame legs (z 0.045..0.115)
    const AX = 0.92;
    bar(G, [-0.24, 0.24, 0.08], [0, AX, 0.08], 0.07, dark); bar(G, [0.24, 0.24, 0.08], [0, AX, 0.08], 0.07, dark);
    cylZ(G, 0.05, -0.12, 0.12, iron, 0, AX, 8);
    const W = new THREE.Group(); W.position.copy(V(0, AX, -0.06)); G.add(W);
    W.add(sh(new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 6, 32), iron)));
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2, s = sh(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), iron)); s.position.set(Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0); s.rotation.z = a; W.add(s); }
    const hub = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 10), M('brass'))); hub.rotation.x = Math.PI / 2; W.add(hub);
    const TASK = [M('redlead', { colour: '#bd6251' }), M('brass', { colour: '#deb95c' }), M('gauge', { colour: '#7fc06a' }), M('paper', { colour: '#e1ded5' }), M('dusk', { colour: '#334c8c' }), M('rope', { colour: '#c68b39' })];
    TASK.forEach((m, k) => { const a = (k / 6) * Math.PI * 2 + Math.PI / 6, c = sh(new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.19, 0.14), m)); c.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.02); c.rotation.z = a; W.add(c); });
    // the pawl over the top: the slot that is running now, on a stalk from the pedestal's back
    const pw = new THREE.Shape(); pw.moveTo(-0.07, 0.11); pw.lineTo(0.07, 0.11); pw.lineTo(0, 0); pw.lineTo(-0.07, 0.11);
    const pm = sh(new THREE.Mesh(new THREE.ExtrudeGeometry(pw, { depth: 0.04, bevelEnabled: false }), M('brass', { colour: '#efdf91' }))); pm.position.copy(V(0, AX + 0.64, -0.04)); G.add(pm); // extrudes toward the front: scene z -0.04..-0.08, under the arm
    bar(G, [0, AX + 0.765, -0.08], [0, AX + 0.765, 0.1], 0.03, dark); bar(G, [0, AX + 0.765, 0.1], [0, AX, 0.1], 0.03, dark);
    return { obj: G, tick: (t) => { W.rotation.z = -t * 0.35; } };
  } });

P3.def('kr-semaphore', { layer: L, name: 'Three-lamp signal post', game: 'Dijkstra Signal', mount: 'floor',
  how: 'A narrow iron signal head on a post with three hooded square lenses, the top one lit red: the count is down to zero and the next thread waits at this post.',
  build: ({ M }) => {
    const G = new THREE.Group(), dark = M('iron', { colour: '#3c4046' }), iron = M('iron', { colour: '#81878c' });
    G.add(box(-0.22, 0.22, 0, 0.07, -0.22, 0.22, M('concrete', { colour: '#3c4046' })));
    for (const [x, z] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) cylY(G, 0.02, 0.02, 0.07, 0.1, M('iron', { colour: '#81878c' }), x, z, 6);
    cylY(G, 0.06, 0.05, 0.07, 0.86, iron, 0, 0, 10);
    G.add(box(-0.17, 0.17, 0.82, 1.55, -0.12, 0.12, dark), box(-0.19, 0.19, 1.55, 1.59, -0.14, 0.14, iron));
    [1.36, 1.13, 0.9].forEach((y, k) => {
      G.add(box(-0.09, 0.09, y, y + 0.16, -0.135, -0.12, k === 0 ? M('alarm', { colour: '#d6584a', emissive: '#d6584a' }) : M('alarm', { colour: '#451816', fill: 0 })));
      G.add(box(-0.12, 0.12, y + 0.17, y + 0.19, -0.27, -0.12, iron), box(-0.12, -0.1, y + 0.03, y + 0.19, -0.27, -0.12, iron), box(0.1, 0.12, y + 0.03, y + 0.19, -0.27, -0.12, iron));
    });
    return G;
  } });

P3.def('kr-teletype', { layer: L, name: 'Tape spooler on a stand', game: 'Dmesg Spooler', mount: 'floor',
  how: 'A boxy cast-iron teletype on a four-legged stand, its paper tape out of the top slot in a loop that runs back into the slot below: the kernel\u2019s ring buffer, read as it is written.',
  build: ({ M }) => {
    const G = new THREE.Group(), iron = M('iron', { colour: '#3c4046' }), light = M('iron', { colour: '#595e64' }), paper = M('paper', { colour: '#e1ded5' }), black = M('iron', { colour: '#08090c', fill: 0 });
    for (const x of [-0.3, 0.26]) for (const z of [-0.2, 0.16]) G.add(box(x, x + 0.04, 0, 0.58, z, z + 0.04, iron));
    G.add(box(-0.3, 0.3, 0.18, 0.21, -0.2, 0.2, iron));
    G.add(box(-0.34, 0.34, 0.58, 0.92, -0.22, 0.24, light)); // the body
    G.add(box(-0.32, 0.32, 0.58, 0.66, -0.4, -0.22, iron));  // the keyboard shelf
    for (const [y, z0] of [[0.66, -0.38], [0.672, -0.335]]) G.add(box(-0.28, 0.28, y, y + 0.012, z0, -0.25, black)); // two stepped key rows
    cylX(G, 0.07, -0.3, 0.3, iron, 0.96, 0.02, 12);            // the platen
    cylX(G, 0.11, -0.22, 0.22, paper, 1.0, 0.2, 14);           // the paper roll behind it
    G.add(box(-0.1, 0.1, 0.84, 0.88, -0.235, -0.215, black), box(-0.1, 0.1, 0.72, 0.76, -0.235, -0.215, black)); // out slot, back-in slot
    // the tape: out of the upper slot, down in a hanging loop in front of the keyboard, back up into the lower slot
    const P = new THREE.CatmullRomCurve3([V(0, 0.86, -0.22), V(0, 0.86, -0.44), V(0, 0.62, -0.52), V(0, 0.36, -0.5), V(0, 0.3, -0.42), V(0, 0.44, -0.44), V(0, 0.7, -0.42), V(0, 0.74, -0.22)]).getPoints(22);
    for (let k = 0; k < P.length - 1; k++) { const a = P[k], b = P[k + 1], me = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, a.distanceTo(b) + 0.01, 0.01), paper)); me.position.copy(a).add(b).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); G.add(me); }
    G.add(box(0.18, 0.28, 0.92, 0.95, -0.19, -0.09, M('lamp', { colour: '#efdf91', emissive: '#deb95c' }))); // a small lamp on the lid
    return G;
  } });

P3.def('kr-vfsmanifold', { layer: L, name: 'Four-way pipe manifold', game: 'VFS Manifold', mount: 'floor',
  how: 'A cast-iron junction bolted to the floor with a red handwheel on top; four pipes, each painted its own colour, branch out of it and go down into the floor: one interface, four filesystems under it.',
  build: ({ M }) => {
    const G = new THREE.Group(), iron = M('iron', { colour: '#81878c' }), dark = M('iron', { colour: '#3c4046' }), red = M('redlead', { colour: '#bd6251' });
    G.add(box(-0.3, 0.3, 0, 0.06, -0.3, 0.3, M('concrete', { colour: '#3c4046' })));
    for (const [x, z] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]) cylY(G, 0.025, 0.025, 0.06, 0.09, M('iron', { colour: '#81878c' }), x, z, 6);
    cylY(G, 0.2, 0.2, 0.06, 0.16, dark, 0, 0, 14); cylY(G, 0.16, 0.16, 0.16, 0.78, iron, 0, 0, 14); cylY(G, 0.2, 0.2, 0.74, 0.82, dark, 0, 0, 14);
    cylY(G, 0.03, 0.03, 0.82, 1.0, M('iron', { colour: '#81878c' }), 0, 0, 6);
    const hw = sh(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 5, 20), red)); hw.rotation.x = Math.PI / 2; hw.position.copy(V(0, 1.0, 0)); G.add(hw);
    for (let k = 0; k < 2; k++) { const s = sh(new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.025, 0.025), red)); s.rotation.y = (k * Math.PI) / 2; s.position.copy(V(0, 1.0, 0)); G.add(s); }
    // the four branches: out at 45 degrees in plan, an elbow, down into a floor flange (the two in front lower than the two behind)
    const PIPE = [M('brass', { colour: '#a36328' }), M('redlead', { colour: '#993a31' }), M('gauge', { colour: '#2a6a3a' }), M('dusk', { colour: '#334c8c' })];
    [[-1, -1, 0.36], [1, -1, 0.36], [-1, 1, 0.56], [1, 1, 0.56]].forEach(([sx, sz, y], k) => {
      const d = 0.56, ex = sx * d * 0.71, ez = sz * d * 0.71, m = PIPE[k];
      bar(G, [sx * 0.1, y, sz * 0.1], [ex, y, ez], 0.1, m);
      const el = sh(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), m)); el.position.copy(V(ex, y, ez)); G.add(el);
      bar(G, [ex, y, ez], [ex, 0.02, ez], 0.1, m);
      cylY(G, 0.09, 0.09, 0, 0.05, dark, ex, ez, 10); // the floor flange
      cylY(G, 0.085, 0.085, y * 0.5, y * 0.5 + 0.04, dark, ex, ez, 10); // a joint ring
    });
    G.scale.setScalar(1.3); // a main-sized junction, to read across the hall
    return G;
  } });

P3.def('kr-metronome', { layer: L, name: 'Floor metronome', game: 'Jiffy Metronome', mount: 'floor',
  how: 'A tall timber-and-brass metronome on an iron base, its pendulum ticking side to side once a second: the jiffy, the kernel\u2019s own clock tick, kept beside the engine.',
  build: ({ M }) => {
    const G = new THREE.Group(), dark = M('iron', { colour: '#1f2227' }), brass = M('brass', { colour: '#deb95c' });
    G.add(box(-0.3, 0.3, 0, 0.12, -0.24, 0.24, dark));
    const body = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.3, 1.05, 4), M('timber', { colour: '#79421e' }))); body.rotation.y = Math.PI / 4; body.position.copy(V(0, 0.12 + 0.525, 0.02)); G.add(body);
    const cap = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.0, 0.09, 0.1, 4), brass)); cap.rotation.y = Math.PI / 4; cap.position.copy(V(0, 1.22, 0.02)); G.add(cap);
    // the scale plate on the sloping front face, and its ticks
    const lean = Math.atan2((0.3 - 0.07) / Math.SQRT2, 1.05), faceZ = (y) => 0.02 - (0.3 - (0.3 - 0.07) * (y - 0.12) / 1.05) / Math.SQRT2;
    const sc = new THREE.Group(); sc.position.copy(V(0, 0.68, faceZ(0.68) - 0.004)); sc.rotation.x = -lean; G.add(sc); // local axes are three's: +z is the scene's front
    sc.add(sh(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.6, 0.01), M('paper', { colour: '#b3b1aa' }))));
    for (let k = 0; k < 6; k++) { const tk = sh(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.012), dark)); tk.position.set(0, -0.24 + k * 0.1, 0.008); sc.add(tk); }
    // the pendulum: pivoted low in front of the body, a rod and a brass weight
    const pend = new THREE.Group(); pend.position.copy(V(0, 0.28, -0.21)); G.add(pend);
    cylZ(G, 0.012, -0.24, faceZ(0.28) + 0.02, dark, 0, 0.28, 6); // the pivot pin, into the body
    const rod = sh(new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.95, 0.02), brass)); rod.position.y = 0.47; pend.add(rod);
    const wt = sh(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.06), brass)); wt.position.y = 0.6; pend.add(wt);
    const pv = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 8), dark)); pv.rotation.x = Math.PI / 2; pend.add(pv);
    return { obj: G, tick: (t) => { pend.rotation.z = 0.3 * Math.sin(t * Math.PI); } };
  } });

// ---- hung from the first roof truss's tie beam ----------------------------------------------------------------------
P3.def('kr-irqbell', { layer: L, name: 'Interrupt bell on a yoke', game: 'Interrupt Bell', mount: 'hang',
  how: 'A brass bell in a dark iron yoke clamped under the roof truss, its brown clapper below the rim; every few seconds it swings and rings: the hardware asking for the kernel\u2019s attention.',
  build: ({ M }) => {
    const G = new THREE.Group(), dark = M('iron', { colour: '#3c4046' });
    clamp(G, 0, M); G.add(box(-0.025, 0.025, -0.32, -0.05, -0.025, 0.025, dark));
    G.add(box(-0.22, 0.22, -0.36, -0.32, -0.04, 0.04, dark)); for (const s of [-1, 1]) G.add(box(s * 0.22 - 0.02, s * 0.22 + 0.02, -0.5, -0.32, -0.03, 0.03, dark));
    const B = new THREE.Group(); B.position.copy(V(0, -0.48, 0)); G.add(B);
    cylX(B, 0.02, -0.22, 0.22, dark, 0, 0, 6);
    // inner ceiling out, down the inner wall to the lip, then up the outside to the crown: y rises along the outside so its faces point out
    const prof = [[0.0, -0.035], [0.065, -0.04], [0.09, -0.12], [0.12, -0.23], [0.17, -0.31], [0.2, -0.37], [0.22, -0.39], [0.23, -0.37], [0.19, -0.32], [0.14, -0.24], [0.11, -0.12], [0.08, -0.03], [0.05, 0.0], [0.0, 0.0]].map(([r, y]) => new THREE.Vector2(r, y));
    B.add(sh(new THREE.Mesh(new THREE.LatheGeometry(prof, 16), M('brass', { colour: '#deb95c' }))));
    const lip = sh(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 4, 16), M('brass', { colour: '#efdf91' }))); lip.rotation.x = Math.PI / 2; lip.position.y = -0.38; B.add(lip);
    const cl = new THREE.Group(); cl.position.y = -0.03; B.add(cl); // hung from the bell's inner crown
    const rod = sh(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.38, 0.02), dark)); rod.position.y = -0.19; cl.add(rod);
    const ball = sh(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), M('timber', { colour: '#4c2817' }))); ball.position.y = -0.41; cl.add(ball);
    G.scale.setScalar(1.4); // a big bell, to read from the floor
    return { obj: G, tick: (t) => { const p = t % 4, e = p < 1.6 ? Math.exp(-p * 2.2) : 0, a = 0.2 * e * Math.sin(p * 12); B.rotation.z = a; cl.rotation.z = -a * 1.4; } };
  } });

P3.def('kr-watchdog', { layer: L, name: 'Hourglass on a chain', game: 'The Watchdog', mount: 'hang',
  how: 'A brass-framed hourglass hung on a chain from the roof truss, its sand running down toward the red trip lamp at its foot: if no one turns it over in time, the machine is reset.',
  build: ({ M }) => {
    const G = new THREE.Group(), brass = M('brass', { colour: '#a36328' }), sand = M('rope', { colour: '#deb95c' }), glass = M('dusk', { colour: '#334c8c' });
    clamp(G, 0, M); chain(G, 0, 0, -0.05, -0.3, M('iron', { colour: '#595e64' }));
    const H = new THREE.Group(); H.position.copy(V(0, -0.33, 0)); H.scale.setScalar(1.3); G.add(H);
    const disc = (y) => { const d = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 12), brass)); d.position.y = y; H.add(d); };
    disc(-0.03); disc(-0.67);
    const ring = sh(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.012, 4, 8), brass)); ring.position.y = 0.0; H.add(ring);
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + Math.PI / 6, p = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.62, 6), brass)); p.position.set(Math.cos(a) * 0.15, -0.35, Math.sin(a) * 0.15); H.add(p); }
    // the glass: drawn as rings round the bulbs (open, so the sand shows) and a neck
    for (const [y, r] of [[-0.1, 0.09], [-0.22, 0.075], [-0.48, 0.075], [-0.6, 0.09]]) { const rg = sh(new THREE.Mesh(new THREE.TorusGeometry(r, 0.01, 4, 14), glass)); rg.rotation.x = Math.PI / 2; rg.position.y = y; H.add(rg); }
    const neck = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 8), glass)); neck.position.y = -0.35; H.add(neck);
    const top = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.02, 0.24, 12), sand)); H.add(top);   // the sand left above: a cone point-down
    const pile = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.085, 0.24, 12), sand)); H.add(pile); // the sand run through
    const stream = sh(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.28, 0.01), sand)); stream.position.y = -0.48; H.add(stream);
    const lamp = sh(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), M('alarm', { colour: '#993a31', emissive: '#d6584a' }))); lamp.position.y = -0.73; H.add(lamp);
    return { obj: G, tick: (t) => {
      const u = (t % 14) / 14, a = Math.max(0.15, 1 - u), b = Math.max(0.15, u);
      top.scale.set(a, a, a); top.position.y = -0.33 + 0.12 * a; pile.scale.set(b, b, b); pile.position.y = -0.645 + 0.12 * b; } };
  } });

P3.def('kr-callboard', { layer: L, name: 'Annunciator box on rods', game: 'Epoll Annunciator', mount: 'hang',
  how: 'A wooden annunciator with brass trim hung on two rods from the roof truss, four shutter windows in a row; whichever line is ready drops its shutter and shows a lit green flag, one after another.',
  build: ({ M }) => {
    const G = new THREE.Group(), wood = M('timber', { colour: '#79421e' }), brass = M('brass', { colour: '#a36328' }), black = M('iron', { colour: '#08090c', fill: 0 });
    for (const x of [-0.38, 0.38]) { clamp(G, x, M); G.add(box(x - 0.015, x + 0.015, -0.42, -0.05, -0.015, 0.015, M('iron', { colour: '#595e64' }))); }
    G.add(box(-0.52, 0.52, -0.9, -0.42, -0.1, 0.1, wood));
    G.add(box(-0.54, 0.54, -0.44, -0.4, -0.12, 0.12, brass), box(-0.54, 0.54, -0.92, -0.88, -0.12, 0.12, brass));
    const flags = [], shutters = [];
    for (let k = 0; k < 4; k++) {
      const x = -0.36 + k * 0.24;
      G.add(box(x - 0.09, x + 0.09, -0.77, -0.53, -0.105, -0.1, black));
      G.add(box(x - 0.05, x + 0.05, -0.51, -0.46, -0.11, -0.1, M('paper', { colour: '#b3b1aa' }))); // the number plate
      const f = box(x - 0.07, x + 0.07, -0.75, -0.55, -0.11, -0.105, M('gauge', { colour: '#7fc06a', emissive: '#7fc06a' })); G.add(f); flags.push(f);
      const sg = new THREE.Group(); sg.position.copy(V(x, -0.77, -0.11)); G.add(sg);
      sg.add(box(-0.085, 0.085, 0, 0.23, -0.012, 0, brass)); shutters.push(sg);
    }
    return { obj: G, tick: (t) => { const on = Math.floor(t / 2.5) % 4; for (let k = 0; k < 4; k++) { flags[k].visible = k === on; shutters[k].rotation.x = k === on ? -Math.PI * 0.92 : 0; } } };
  } });

// ---- seats (kernel/z6-3t, shot 1: the eye at x -3.2, 1.7 m up, looking down the hall) -----------------------------
// Kept off: the lane, the puddles (x -3.1..-1.4 z 4.6..8.6; x 0.3..2.3 z 2.2..4.8), the brake lever (x 0.7..0.9
// z 4.0..4.3, its quadrant to z 4.8), the drum's bearing (x 2.7..3.7 z 6.2..6.8), the pit (z 6.85 on), the furnace.
P3.fill['kernel/z6-3t'] = 0.42; // the hall is dark at the drum's foot: props glow a little more in their own colour so they read in the in-game dim
const TIE = 5.95, TZ = 6.11; // the first truss's tie beam: underside y 5.95, z 6.04..6.18
P3.seat('kernel/z6-3t', [
  { id: 'near', mount: 'floor', at: [-1.45, 0, 3.4], yaw: -25, max: [0.95, 1.2, 0.9], label: 'on the near floor right of the lane, between the two puddles' },
  { id: 'foot', mount: 'floor', at: [1.0, 0, 5.6], yaw: -30, max: [1.2, 1.7, 1.2], label: 'at the drum\u2019s foot, behind the brake lever' },
  { id: 'bearing', mount: 'floor', at: [2.55, 0, 5.45], yaw: -40, max: [0.9, 1.7, 0.9], label: 'at the drum\u2019s foot, in front of its bearing pedestal' },
  { id: 'beamR', mount: 'hang', at: [4.05, TIE, TZ], yaw: 0, label: 'under the first roof truss, over the drum' },
  // seen alone only
  { id: 'flange', mount: 'floor', at: [0.15, 0, 6.3], yaw: -25, mix: false, prefer: ['kr-semaphore', 'kr-pagetable', 'kr-metronome'], label: 'before the drum\u2019s near flange, beside the brake lever' },
  { id: 'mid', mount: 'floor', at: [-0.55, 0, 5.3], yaw: -20, mix: false, prefer: ['kr-vfsmanifold', 'kr-schedwheel'], label: 'on the open floor before the drum, past the near puddle' },
  { id: 'nearR', mount: 'floor', at: [-0.9, 0, 3.9], yaw: -25, mix: false, max: [0.95, 1.2, 0.9], prefer: ['kr-oops', 'kr-teletype'], label: 'on the near floor, by the puddle\u2019s edge' },
  { id: 'beamR2', mount: 'hang', at: [3.7, TIE, TZ], yaw: -15, mix: false, prefer: ['kr-irqbell', 'kr-watchdog', 'kr-callboard'], label: 'under the first roof truss, over the drum\u2019s rim' },
]);
}
