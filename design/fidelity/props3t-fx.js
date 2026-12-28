// props3t-fx.js (window.P3FX): the in-world indicators for props and critters, round 18. Owner, 2026-12-22: "rework
// critter-related UI into more diegetic components. sound iconage, field manual entries, the "???" on new props, etc. ...
// think of diegetic more softly/abstractly: it doesn't mean "there is an in universe explanation for why this blob is
// emitting a music note", but just that the iconage and indicators exist in the 3D space rather than being overlaid on
// top of it. for instance I think the "???" could become a rainbow outline that "spins" the colors, even on the layers
// with mostly muted tones, so it's distinct and visible everywhere".
//
// The game today draws these flat over the frame (src/render/scene.ts drawOverlays, src/render/critters.ts): the
// flashing "???" pill and corner brackets on hover, the "???" breadcrumb, the snapshot and its toast on a first sighting,
// the red "Already seen", the critter's chirp pip and its exit tag. Here each is a trigger with a few options. An option
// marks the prop it is about (its meshes' userData.fx: the kit's id pass flags those pixels) and/or adds shapes of its
// own beside it in the scene (flagged too), so they sit in the 3D space: lit, hidden by what stands in front, turning with
// the hall. The kit snaps every surface to the layer's palette, so the colour comes after, from the flagged pixels
// (post): a ring just outside them, or a tint over them that keeps the scene's shading. That is how a rainbow stays a
// rainbow on a muted layer.
//
//   P3FX.TRIGGERS: { key: { name, game, on: 'prop' | 'critter', options: { id: { name, how, dur, start, update, post } } } }
//   P3FX.play(layer, trigger, option, pid)  start one (dur null: it stays until stop or another plays)
//   P3FX.stop(layer); P3FX.active[layer]; P3FX.post(layer, canvas, fxMask) after the page's other passes
{
const FX = (window.P3FX = { active: {}, TRIGGERS: {} });
// the coordinator's recommendation per trigger: preselected on the page until the owner picks
FX.RECOMMENDED = { unseen: 'sheenline', hover: 'brackets', caught: 'shutter', again: 'wobble', chirp: 'rings', leaves: 'voxels' }; // owner, 2026-12-22: agreed
// round 2's moments (FX.NEW, marked New on the page) start at the coordinator's recommendation too
FX.NEW = [];
// owner, 2026-12-22: every moment settled on its recommendation (the name last: "i think your recommendation works", the translucent pill)
FX.SETTLED = ['unseen', 'hover', 'caught', 'again', 'chirp', 'leaves', 'hint', 'name', 'newlayer', 'rarity', 'photo', 'foley', 'lands'];
Object.assign(FX.RECOMMENDED, { hint: 'glint', name: 'pill', newlayer: 'blink', rarity: 'pillar', photo: 'card', foley: 'icon', lands: 'dust' });
// the Field Manual's rarity colours (src/game/manual.ts MANUAL_RARITIES); the page's preview select sets FX.rarity
FX.RARITY = { common: [142, 168, 195], uncommon: [89, 192, 138], rare: [180, 120, 240], mythic: [255, 226, 90] };
FX.rarity = 'rare';
let W = 300, H = 170, Q = 1; // the frame the pixel passes run at (Q: its pixels per game pixel); FX.post sets them for a finer frame and puts them back
const TAU = Math.PI * 2;
const hsv = (h, s, v) => { h = ((h % 1) + 1) % 1; const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s); return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6].map((x) => x * 255); };
const now = () => performance.now() / 1000;
const ease = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;

// ---- the shapes an option adds (built in the target's own frame: its pivot; b is the target's box there) ----------------
function fxMat(ctx) { // any band of the scene will do: the post pass recolours these pixels; light, so the shading reads
  const { K, PAL, R } = ctx.kit, name = Object.keys(R).find((n) => PAL.index[n] !== undefined);
  if (!name) throw new Error(`props fx: ${ctx.layer} has no ramp that is a palette band`);
  return K.mat(PAL.band(name), '#e8e8e8', { emissive: '#606060' });
}
function mesh(ctx, geo, g) { const m = new ctx.THREE.Mesh(geo, ctx.mat); m.userData.fx = true; m.castShadow = m.receiveShadow = false; g.add(m); return m; }
function brackets(ctx, g, b, grow) { // eight L corners round the box, each three short bars
  const T = ctx.THREE, sz = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3()), m = Math.max(sz.x, sz.y, sz.z), L = 0.22 * m, th = Math.max(0.025, 0.035 * m), out = [];
  for (let k = 0; k < 8; k++) {
    const sx = k & 1 ? 1 : -1, sy = k & 2 ? 1 : -1, sz2 = k & 4 ? 1 : -1, corner = new T.Group(); g.add(corner);
    for (const [w, h, d, ox, oy, oz] of [[L, th, th, -sx * L / 2, 0, 0], [th, L, th, 0, -sy * L / 2, 0], [th, th, L, 0, 0, -sz2 * L / 2]]) { const bar = mesh(ctx, new T.BoxGeometry(w, h, d), corner); bar.position.set(ox, oy, oz); }
    out.push({ corner, dir: [sx, sy, sz2] });
  }
  const place = (s) => { for (const { corner, dir } of out) corner.position.set(c.x + dir[0] * (sz.x / 2 + 0.05 * m) * s, c.y + dir[1] * (sz.y / 2 + 0.05 * m) * s, c.z + dir[2] * (sz.z / 2 + 0.05 * m) * s); };
  place(grow); return place;
}
function floorRing(ctx, g, b, r0, segs = 6) {
  const T = ctx.THREE, grp = new T.Group(); grp.position.set((b.min.x + b.max.x) / 2, b.min.y + 0.03, (b.min.z + b.max.z) / 2); g.add(grp);
  for (let k = 0; k < segs; k++) { const m = mesh(ctx, new T.RingGeometry(r0, r0 * 1.12, 10, 1, (k / segs) * TAU, (TAU / segs) * 0.62), grp); m.rotation.x = -Math.PI / 2; m.material = ctx.matDouble; }
  return grp;
}

// ---- the post: rings just outside flagged pixels, tints over them ------------------------------------------------------
function centroid(fx, which) { let sx = 0, sy = 0, n = 0; for (let i = 0; i < W * H; i++) if (fx[i] && (which & fx[i])) { sx += i % W; sy += (i / W) | 0; n++; } return n ? [sx / n, sy / n] : null; }
function ring(P, col, which, amt) { // col(x, y) -> [r, g, b]; a ring outside the flagged pixels, 1 px (about half a game pixel in a finer frame)
  const { d, fx, src } = P, R = Math.max(1, Math.round(Q / 2));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (fx[i] && (which & fx[i])) continue;
    let on = false; for (let r = 1; r <= R && !on; r++) for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && fx[yy * W + xx] && (which & fx[yy * W + xx])) { on = true; break; } }
    if (!on) continue;
    const c = col(x, y); for (let k = 0; k < 3; k++) d[i * 4 + k] = src[i * 4 + k] + (c[k] - src[i * 4 + k]) * amt;
  }
}
function tint(P, col, which, amt) { // over the flagged pixels, keeping their shading (the colour scaled by their light)
  const { d, fx, src } = P;
  for (let i = 0; i < W * H; i++) {
    if (!fx[i] || !(which & fx[i])) continue;
    const c = col(i % W, (i / W) | 0); if (!c) continue; const L = (0.3 * src[i * 4] + 0.59 * src[i * 4 + 1] + 0.11 * src[i * 4 + 2]) / 255, k = 0.45 + 0.8 * L;
    const a2 = amt * (c[3] ?? 1); for (let j = 0; j < 3; j++) d[i * 4 + j] = src[i * 4 + j] + (Math.min(255, c[j] * k) - src[i * 4 + j]) * a2;
  }
}
const spin = (P, speed = 0.55) => { const c = centroid(P.fx, 3) ?? [W / 2, H / 2]; return (x, y) => hsv(Math.atan2(y - c[1], x - c[0]) / TAU + P.now * speed, 0.85, 1); };
const solid = (rgb) => () => rgb;
const WHITE = [255, 255, 255], RED = [255, 70, 60], WARM = [255, 226, 90];

// ---- the triggers and their options --------------------------------------------------------------------------------
const T = FX.TRIGGERS;
T.unseen = { name: 'Not yet seen', game: 'today: a “???” pill flashing in the layer’s colours over the prop (on hover, and now and then as a hint)', on: 'prop', options: {
  ring: { name: 'Spinning rainbow outline', how: 'A one-pixel outline round the prop whose colours turn round it, the whole rainbow every two seconds.', dur: null,
    start(c) { c.mark(true); }, post(P) { ring(P, spin(P), 1, 1); } },
  shimmer: { name: 'Rainbow sheen', how: 'A band of rainbow light slides across the prop’s own surfaces, keeping their shading.', dur: null,
    start(c) { c.mark(true); }, post(P) { tint(P, (x, y) => hsv((x + y) / (70 * Q) - P.now * 0.45, 0.8, 1), 1, 0.5); } },
  sheenline: { name: 'Sheen and soft outline', how: 'The rainbow sheen slides over the prop, with a softer spinning rainbow outline round it: paler colours, at about half strength.', dur: null,
    start(c) { c.mark(true); }, post(P) { tint(P, (x, y) => hsv((x + y) / (70 * Q) - P.now * 0.45, 0.8, 1), 1, 0.45); const sp = spin(P); ring(P, (x, y) => { const c = sp(x, y); return c.map((v) => v * 0.8 + 40); }, 1, 0.55); } },
} };
T.hover = { name: 'Pointed at', game: 'today: white corner brackets round it and its name in a pill (grey if seen, the flashing “???” if not)', on: 'prop', options: {
  brackets: { name: 'Corner brackets in the room', how: 'Eight small L-shaped corners stand round the prop in 3D, breathing in and out; the room hides them where it is in front.', dur: null,
    start(c) { c.st.place = brackets(c, c.g, c.b, 1); }, update(c, t) { c.st.place(1 + 0.06 * Math.sin(t * 4)); }, post(P) { tint(P, solid(WHITE), 2, 1); } },
  floor: { name: 'Ring on the floor', how: 'A dashed ring lies on the ground under the prop and turns slowly, like a mark chalked round it.', dur: null,
    start(c) { c.st.r = floorRing(c, c.g, c.b, 0.55 * Math.max(c.sz.x, c.sz.z) + 0.12); }, update(c, t) { c.st.r.rotation.y = t * 0.8; }, post(P) { tint(P, solid(WHITE), 2, 1); } },
  white: { name: 'White outline', how: 'The prop’s outline turns white while it is pointed at.', dur: null,
    start(c) { c.mark(true); }, post(P) { ring(P, solid(WHITE), 1, 1); } },
} };
T.caught = { name: 'First sighting', game: 'today: a white flash in closing shutter brackets, a photo flying to the Field Manual book, and a “New entry” toast', on: 'prop', options: {
  flash: { name: 'Flash and ripple', how: 'The prop flashes white and a ring ripples out across the floor from it.', dur: 1.3,
    start(c) { c.mark(true); c.st.r = floorRing(c, c.g, c.b, 0.4 * Math.max(c.sz.x, c.sz.z) + 0.1, 12); }, update(c, t, p) { c.st.r.scale.setScalar(1 + 2.4 * ease(p)); },
    post(P) { tint(P, solid(WHITE), 1, (1 - P.p) ** 2); tint(P, solid(WHITE), 2, 1 - P.p); } },
  shutter: { name: 'Shutter brackets', how: 'Corners close in on the prop from wide, it flashes white as they meet, then they let go.', dur: 1.4,
    start(c) { c.mark(true); c.st.place = brackets(c, c.g, c.b, 2.4); }, update(c, t, p) { c.st.place(p < 0.3 ? 2.4 - 1.35 * ease(p / 0.3) : 1.05 + 0.4 * ease((p - 0.55) / 0.45) * (p > 0.55)); },
    post(P) { const f = P.p < 0.3 ? 0 : P.p < 0.55 ? 1 - (P.p - 0.3) / 0.25 : 0; tint(P, solid(WHITE), 1, f); tint(P, solid(WHITE), 2, P.p > 0.7 ? 1 - (P.p - 0.7) / 0.3 : 1); } },
  hop: { name: 'Hop and spin', how: 'The prop hops up, turns once in the air and lands, its rainbow outline fading out as it settles: found.', dur: 1.2,
    start(c) { c.mark(true); }, update(c, t, p) { c.obj.position.y = c.base.py + 0.35 * c.big * Math.sin(Math.PI * Math.min(1, p / 0.7)); c.obj.rotation.y = c.base.ry + TAU * ease(Math.min(1, p / 0.7)); },
    post(P) { ring(P, spin(P, 1.2), 1, 1 - P.p); } },
} };
T.again = { name: 'Already seen', game: 'today: a red, wobbling “Already seen”', on: 'prop', options: {
  wobble: { name: 'Shake, red outline', how: 'The prop shakes its head, a quick no, with a red outline that fades.', dur: 0.8,
    start(c) { c.mark(true); }, update(c, t, p) { c.obj.rotation.z = c.base.rz + 0.12 * Math.sin(p * 26) * (1 - p); }, post(P) { ring(P, solid(RED), 1, 1 - P.p); } },
  pulse: { name: 'Red pulse', how: 'The prop glows red once and fades back.', dur: 0.7,
    start(c) { c.mark(true); }, post(P) { tint(P, solid(RED), 1, 0.6 * Math.sin(Math.PI * P.p)); } },
} };
T.chirp = { name: 'Critter chirps', game: 'today: a two-pixel yellow pip over its head (its sound)', on: 'critter', options: {
  rings: { name: 'Sound rings', how: 'Two thin rings rise off its head and widen as they go, one after the other, fading.', dur: 1.2,
    start(c) { const T3 = c.THREE, r = 0.25 * c.big; c.st.rs = [0, 1].map(() => { const m = mesh(c, new T3.TorusGeometry(r, Math.max(0.02, 0.05 * r), 6, 24), c.g); m.rotation.x = Math.PI / 2; return m; }); },
    update(c, t, p) { c.st.rs.forEach((m, k) => { const q = Math.min(1, Math.max(0, p * 1.4 - k * 0.4)); m.visible = q > 0 && q < 1; m.scale.setScalar(1 + 1.6 * q); m.position.set((c.b.min.x + c.b.max.x) / 2, c.b.max.y + 0.1 + 0.5 * c.big * q, (c.b.min.z + c.b.max.z) / 2); }); },
    post(P) { tint(P, solid(WARM), 2, 1 - P.p * 0.6); } },
  icon: { name: 'The note icon, in 3D', how: 'The game’s note glyph, built from little cubes, rises off it and fades; the same icon as the game, standing in the room.', dur: 1.3,
    start(c) { c.st.g = voxelIcon(c, ICONS.note[1]); }, update(c, t, p) { floatUp(c, c.st.g, p, 0.3 * c.big); }, post(P) { iconPost(P, hex(ICONS.note[0])); } },
  notes: { name: 'Little notes', how: 'Two small notes, a ball and a stem, float up from it and drift apart; shapes in the room, not a symbol on top.', dur: 1.4,
    start(c) { const T3 = c.THREE, s = 0.1 * c.big; c.st.ns = [0, 1].map(() => { const n = new T3.Group(); c.g.add(n); mesh(c, new T3.SphereGeometry(s, 10, 8), n).scale.set(1.2, 0.9, 0.9); const st = mesh(c, new T3.BoxGeometry(s * 0.25, s * 3, s * 0.25), n); st.position.set(s * 1.05, s * 1.5, 0); return n; }); },
    update(c, t, p) { c.st.ns.forEach((n, k) => { const q = Math.min(1, Math.max(0, p * 1.3 - k * 0.3)); n.visible = q > 0 && q < 1; n.position.set((c.b.min.x + c.b.max.x) / 2 + (k ? 1 : -1) * 0.35 * c.big * q, c.b.max.y + 0.1 + 0.9 * c.big * q, (c.b.min.z + c.b.max.z) / 2); n.rotation.z = (k ? -1 : 1) * 0.3 * Math.sin(q * 9); }); },
    post(P) { tint(P, solid(WARM), 2, 1); } },
  pulse: { name: 'Bounce and glow', how: 'The critter itself bobs and glows warm for a beat; nothing else appears.', dur: 0.6,
    start(c) { c.mark(true); }, update(c, t, p) { const s = 1 + 0.18 * Math.sin(Math.PI * p); c.obj.scale.set(c.base.sx / Math.sqrt(s), c.base.sy * s, c.base.sz / Math.sqrt(s)); },
    post(P) { tint(P, solid(WARM), 1, 0.55 * Math.sin(Math.PI * P.p)); } },
} };
T.leaves = { name: 'Critter leaves', game: 'today: it dissolves while a tag (“GC’d!”, “paged out!”) rises over it', on: 'critter', options: {
  voxels: { name: 'Breaks into cubes', how: 'It shrinks away while a handful of small cubes fly up and out from where it was, then it comes back.', dur: 1.6,
    start(c) { const T3 = c.THREE, s = 0.09 * c.big; c.st.cs = Array.from({ length: 10 }, (_, k) => ({ m: mesh(c, new T3.BoxGeometry(s, s, s), c.g), a: (k / 10) * TAU + 0.3 * Math.sin(k * 7), v: 0.6 + 0.5 * ((k * 37) % 10) / 10 })); },
    update(c, t, p) { const sh = p < 0.5 ? 1 - ease(p / 0.5) : p > 0.85 ? ease((p - 0.85) / 0.15) : 0; c.obj.scale.set(c.base.sx * sh + 1e-3, c.base.sy * sh + 1e-3, c.base.sz * sh + 1e-3);
      const cx = (c.b.min.x + c.b.max.x) / 2, cy = (c.b.min.y + c.b.max.y) / 2, cz = (c.b.min.z + c.b.max.z) / 2, q = Math.min(1, p / 0.8);
      for (const k of c.st.cs) { k.m.visible = q < 1; k.m.position.set(cx + Math.cos(k.a) * k.v * c.big * q, cy + 1.1 * c.big * q * k.v, cz + Math.sin(k.a) * k.v * c.big * q); k.m.rotation.set(q * 5, q * 7, 0); k.m.scale.setScalar(1 - q * 0.8); } },
    post(P) { tint(P, solid(WARM), 2, 1); } },
  puff: { name: 'The puff icon, in 3D', how: 'It shrinks away and the game’s puff ring, built from little cubes, rises where it was; then it comes back.', dur: 1.3,
    start(c) { c.st.g = voxelIcon(c, ICONS.puff[1]); },
    update(c, t, p) { const sh = p < 0.35 ? 1 - ease(p / 0.35) : p > 0.85 ? ease((p - 0.85) / 0.15) : 0; c.obj.scale.set(c.base.sx * sh + 1e-3, c.base.sy * sh + 1e-3, c.base.sz * sh + 1e-3); floatUp(c, c.st.g, Math.max(0, (p - 0.2) / 0.8)); c.st.g.position.y -= 0.4 * c.big; },
    post(P) { iconPost(P, hex(ICONS.puff[0])); } },
  pop: { name: 'Pop', how: 'It swells for an instant and pops, a ring bursting out flat round it, then it is back a moment later.', dur: 1.3,
    start(c) { c.st.r = floorRing(c, c.g, c.b, 0.35 * Math.max(c.sz.x, c.sz.z) + 0.05, 14); c.st.r.position.y = (c.b.min.y + c.b.max.y) / 2; },
    update(c, t, p) { const s = p < 0.15 ? 1 + 0.25 * (p / 0.15) : p < 0.25 ? 1.25 * (1 - (p - 0.15) / 0.1) : p > 0.8 ? ease((p - 0.8) / 0.2) : 0; c.obj.scale.set(c.base.sx * s + 1e-3, c.base.sy * s + 1e-3, c.base.sz * s + 1e-3);
      const q = Math.max(0, (p - 0.2) / 0.5); c.st.r.visible = q > 0 && q < 1; c.st.r.scale.setScalar(1 + 2.5 * ease(q)); },
    post(P) { tint(P, solid(WHITE), 2, 1 - Math.max(0, (P.p - 0.2) / 0.5)); } },
} };

/** The very top of the target in its pivot's frame: the highest vertex, so a beam starts on it (not in it, not above). */
function topPoint(c) {
  const T3 = c.THREE, v = new T3.Vector3(), inv = new T3.Matrix4().copy(c.pivot.matrixWorld).invert(); let best = null;
  c.obj.updateMatrixWorld(true);
  c.obj.traverse((m) => { if (!m.isMesh || !m.visible || isIn(m, c.g)) return; const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).applyMatrix4(inv); if (!best || v.y > best.y) best = v.clone(); } });
  if (!best) throw new Error('props fx: a target with no vertices');
  return best;
}
/** Game pixels per unit of the pivot's frame at a world point: from its depth along the view (not its distance, which
 *  overstates far from the centre of a wide view), so a thing sized with it covers that many pixels on screen. */
function ppuAt(c, wp) {
  const cam = c.camera, T3 = c.THREE; cam.updateMatrixWorld();
  const up = new T3.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).normalize(); // measured on screen, so zoom, view offsets and crops count
  const a = TK.project(cam, wp, W, H), b = TK.project(cam, wp.clone().add(up), W, H), px = Math.hypot(b.x - a.x, b.y - a.y);
  if (!(px > 0)) throw new Error('props fx: a point with no size on screen');
  return px * c.pivot.getWorldScale(new T3.Vector3()).x;
}
/** Its top-right corner as the camera sees it, in the pivot's frame. */
function rightTop(c) { const T3 = c.THREE, ctr = c.b.getCenter(new T3.Vector3()), toCam = c.cam.clone().sub(ctr).setY(0).normalize(), right = new T3.Vector3(toCam.z, 0, -toCam.x); return ctr.add(right.multiplyScalar(0.5 * Math.max(c.sz.x, c.sz.z))).setY(c.b.max.y - 0.1 * c.sz.y); }
/** A soft glow round the flagged pixels: added light falling off over 3 pixels. */
function glow(P, col, which, amt) {
  const { d, fx } = P, R = Math.round(3 * Q), add = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) { if (!fx[i] || !(which & fx[i])) continue; const x = i % W, y = (i / W) | 0;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const k = 1 - Math.hypot(dx, dy) / (R + 1); if (k > 0) { const j = yy * W + xx; if (k > add[j]) add[j] = k; } } }
  for (let i = 0; i < W * H; i++) if (add[i]) for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.min(255, d[i * 4 + k] + col[k] * add[i] * amt);
}
function bbox(fx, which) { let x0 = W, y0 = H, x1 = -1, y1 = -1; for (let i = 0; i < W * H; i++) if (fx[i] && (which & fx[i])) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return x1 < 0 ? null : [x0, y0, x1, y1]; }
// text on the flagged pixels of an indicator's own shape (a tag, a plaque): drawn after, clipped to them, so it sits on
// the shape (hidden where the room hides the shape); P.text set by the option
function textOn(P, colour, which = 2) {
  const b = bbox(P.fx, which); if (!b || !P.text) return;
  const w = b[2] - b[0] + 1, h = b[3] - b[1] + 1, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.font = `${Math.max(6, Math.min(9, h - 2))}px monospace`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = `rgb(${colour.join(',')})`;
  let t = P.text; while (t.length > 3 && g.measureText(t).width > w - 2) t = t.slice(0, -2) + '…';
  g.fillText(t, (b[0] + b[2] + 1) / 2, (b[1] + b[3] + 1) / 2);
  const td = g.getImageData(0, 0, W, H).data;
  for (let i = 0; i < W * H; i++) if (P.fx[i] && (which & P.fx[i]) && td[i * 4 + 3] > 110) for (let k = 0; k < 3; k++) P.d[i * 4 + k] = td[i * 4 + k];
}
const DARK = [24, 22, 30], CARD = [236, 230, 214];
// ---- the sound icons of the SFX lab's round 11 (.lavish/sfx-lab/r11/cues.ts, 2026-12-19; its picks were never
// recorded, so each sound type shows its recommended icon): a sounding prop belongs to a sound type, each type has an icon
const ICONS = {
  note: ['#9ce0ff', ['...XX..', '...X.X.', '...X..X', '...X...', '...X...', '.XXX...', 'XXXX...', 'XXXX...', '.XX....']],
  puff: ['#b8b2c8', ['.XX.', 'X..X', 'X..X', '.XX.']],
  spark: ['#ffb000', ['...X...', '...X...', '.X.X.X.', '..XXX..', 'XXXXXXX', '..XXX..', '.X.X.X.', '...X...', '...X...']],
  clock: ['#ffe28a', ['..XXXXX..', '.X.....X.', 'X...X...X', 'X...X...X', 'X...XXX.X', 'X.......X', 'X.......X', '.X.....X.', '..XXXXX..']],
  heart: ['#ff6b8a', ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...']],
  bell: ['#ffcf4a', ['...X...', '..XXX..', '.XXXXX.', '.XXXXX.', '.XXXXX.', 'XXXXXXX', '.......', '...X...']],
  square: ['#8fb7ff', ['XXX...XXX', 'X.X...X.X', 'X.X...X.X', 'X.X...X.X', 'X.XXXXX.X']],
  chime: ['#ffd0f0', ['..XXXXXX', '..X....X', '..X....X', '..X....X', 'XXX..XXX', 'XXX..XXX']],
  impact: ['#e8d2b0', ['X..X..X', '.X.X.X.', '.......', 'XXXXXXX']],
  click: ['#c8c0ff', ['..X..', '.X.X.', 'X.X.X', '.X.X.', '..X..']],
  bolt: ['#fff27a', ['...XX', '..XX.', '.XX..', 'XXXXX', '..XX.', '.XX..', 'XX...']],
  flame: ['#ff8a3d', ['...X...', '..XX...', '..XXX..', '.XXXX.X', 'XXX.XXX', 'XX...XX', '.XX.XX.']],
  ring: ['#7ee0a1', ['..XXX..', '.X...X.', 'X.....X', 'X..X..X', 'X.....X', '.X...X.', '..XXX..']],
  swirl: ['#c78bff', ['.XXXXX.', 'X.....X', 'X..XX.X', 'X.X.X.X', 'X.X...X', 'X..XXX.', '.X.....']],
  camera: ['#f0f0f0', ['..XXX...', 'XXXXXXXX', 'X..XX..X', 'X.X..X.X', 'X..XX..X', 'XXXXXXXX']],
  loop: ['#7fd6ff', ['..XXX.X', '.X...XX', 'X...XXX', 'X......', 'X.....X', '.X...X.', '..XXX..']],
};
const SOUND_TYPES = { clock: ['app-clock', 'rt-eventloop', 'dr-watchdog'], heart: ['r3-me'], square: ['fw-beeper'], bell: ['kr-irqbell', 'us-crontower'],
  chime: ['kr-elevator'], loop: ['app-video', 'rt-interp'], impact: ['lib-stamp', 'lib-press', 'r1-trapdoor'], click: ['fw-acpirelay', 'kr-semaphore', 'lib-loom', 'dr-hdd', 'dr-ringbuf'],
  bolt: ['dr-irq'], flame: ['rt-incinerator'], camera: ['r1-snapshot'], ring: ['fw-bigvault'], swirl: ['r1-portal'] };
const ICON_OF = {}; for (const [ic, ids] of Object.entries(SOUND_TYPES)) for (const id of ids) { if (ICON_OF[id]) throw new Error(`props fx: ${id} in two sound types`); ICON_OF[id] = ic; }
FX.soundIcon = (pid) => ICON_OF[pid] ?? null; // a prop with no sound type has no sound of its own (the spark is the game's catch-all)
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** An icon's rows as a little wall of cubes facing the camera, s per cell. */
function voxelIcon(c, rows) {
  const T3 = c.THREE, g = new T3.Group(), w = rows[0].length, h = rows.length; c.g.add(g);
  const top = new T3.Vector3((c.b.min.x + c.b.max.x) / 2, c.b.max.y, (c.b.min.z + c.b.max.z) / 2); c.pivot.localToWorld(top); const s = 1.4 / ppuAt(c, top); // 1.4 game pixels a cell
  rows.forEach((r, j) => { for (let i = 0; i < w; i++) if (r[i] === 'X') { const m = mesh(c, new T3.BoxGeometry(s, s, s * 1.6), g); m.position.set((i - (w - 1) / 2) * s, ((h - 1) / 2 - j) * s, 0); } });
  return g;
}
const floatUp = (c, g, p, dx = 0) => { const rise = Math.min(c.big, 1.6); g.visible = p < 1; g.position.set((c.b.min.x + c.b.max.x) / 2 + dx * p, c.b.max.y + 0.15 * rise + 0.6 * rise * ease(p), (c.b.min.z + c.b.max.z) / 2); g.lookAt(c.camW); g.rotateY(0.35 * Math.sin(p * 6)); g.scale.setScalar(p < 0.12 ? p / 0.12 : p > 0.7 ? 1 - (p - 0.7) / 0.3 : 1); };
const iconPost = (P, col) => { tint(P, solid(col), 2, 1); ring(P, solid(DARK), 2, 1); };
const rar = () => FX.RARITY[FX.rarity];

T.hint = { name: 'Now and then, a hint', game: 'today: every few seconds a bobbing “???” over one prop not yet logged', on: 'prop', options: {
  glint: { name: 'Sweep and glint', how: 'A rainbow sheen sweeps across it left to right, and as it reaches the right edge a small glowing four-pointed glint flares there and fades.', dur: 1.5,
    start(c) { c.mark(true); const T3 = c.THREE, s = 0.085 * Math.max(0.8, c.big); c.st.g = new T3.Group(); c.g.add(c.st.g); for (const [w, h] of [[s * 2, s * 0.3], [s * 0.3, s * 2]]) mesh(c, new T3.BoxGeometry(w, h, s * 0.3), c.st.g); c.st.g.visible = false; },
    update(c, t, p) { const q = (p - 0.5) / 0.45; c.st.g.visible = q > 0 && q < 1; const r = rightTop(c); c.st.g.position.copy(r); c.st.g.lookAt(c.camW); c.st.g.rotateZ(q * 1.2); c.st.g.scale.setScalar(0.3 + Math.sin(Math.PI * Math.max(0, Math.min(1, q)))); },
    post(P) { const b = bbox(P.fx, 1); if (b) { const at = b[0] - 10 * Q + (b[2] - b[0] + 20 * Q) * Math.min(1, P.p / 0.6); tint(P, (x, y) => (Math.abs(x + (y - b[1]) * 0.4 - at) < 6 * Q ? hsv((y - b[1]) / (12 * Q), 0.8, 1) : null), 1, 0.75 * (P.p < 0.6 ? 1 : 0)); }
      tint(P, solid(WHITE), 2, 1); glow(P, [255, 250, 220], 2, 0.6); } },
  sweep: { name: 'One sheen sweep', how: 'The rainbow sheen crosses the prop once, left to right, and is gone.', dur: 1.2,
    start(c) { c.mark(true); }, post(P) { const b = bbox(P.fx, 1); if (!b) return; const at = b[0] - 12 * Q + (b[2] - b[0] + 24 * Q) * P.p; tint(P, (x, y) => { const d = Math.abs(x + (y - b[1]) * 0.4 - at); return d < 6 * Q ? hsv((y - b[1]) / (12 * Q), 0.8, 1) : null; }, 1, 0.75); } },
  hop: { name: 'A little hop', how: 'The prop hops once on the spot, like something tapped it from below.', dur: 0.7,
    start() {}, update(c, t, p) { c.obj.position.y = c.base.py + 0.18 * c.big * Math.sin(Math.PI * p) ** 2; } },
} };
// the name: the one exception to in-world indicators (owner, 2026-12-22: "the names are rather gigantic and awkward and
// unwieldy to do diegetically, let's make an exception and do these non-diegetically with a little translucent overlay");
// drawn flat over the frame in the game's own in-world face (8px Silkscreen, src/render/art-common.ts FONT), placed from
// where the prop is on screen
function blend(P, x, y, rgb, a) { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; for (let k = 0; k < 3; k++) P.d[i + k] += (rgb[k] - P.d[i + k]) * a; }
function box(P, x0, y0, w, h, rgb, a, edge = null, ea = 0) {
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const e = x === x0 || y === y0 || x === x0 + w - 1 || y === y0 + h - 1; if (e && edge) blend(P, x, y, edge, ea); else if (!(e && (x === x0 || x === x0 + w - 1) && (y === y0 || y === y0 + h - 1))) blend(P, x, y, rgb, a); }
}
function letters(P, m, x0, y0, rgb, a = 1, outline = null) {
  const on = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1;
  if (outline) for (let y = -1; y <= m.h; y++) for (let x = -1; x <= m.w; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) blend(P, x0 + x, y0 + y, outline, a);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (on(x, y)) blend(P, x0 + x, y0 + y, rgb, a);
}
const nameMask = (c) => { const k = Math.max(1, Math.round(Q * 0.6)); c.st.ms ??= {}; return (c.st.ms[k] ??= k === 1 ? TK.mask(c.name, { font: 'Silkscreen', px: 8 }) : TK.scale(TK.mask(c.name, { font: 'Silkscreen', px: 8 }), k)); };
const clampX = (x, w) => Math.max(2, Math.min(W - w - 2, x));
const fadeIn = (P, c) => Math.min(1, (P.now - c.st.t0) / 0.18);
const INK = [235, 230, 214], SHADE = [12, 11, 18];
T.name = { name: 'Its name, once seen', game: 'today: on hover, its name in a grey pill', on: 'prop', overlay: true, options: {
  pill: { name: 'Translucent pill', how: 'Its name in the game’s pixel face on a small dark see-through pill just above it, kept inside the frame; the one overlay among the indicators.', dur: null,
    start(c) { c.mark(true); c.st.t0 = now(); }, post(P, c) { const b = bbox(P.fx, 1), m = nameMask(c); if (!b) return; const a = fadeIn(P, c), w = m.w + 8, h = m.h + 6, x = clampX(Math.round((b[0] + b[2]) / 2 - w / 2), w), y = Math.max(2, b[1] - h - 3);
      box(P, x, y, w, h, SHADE, 0.55 * a, INK, 0.3 * a); letters(P, m, x + 4, y + 3, INK, a); } },
  leader: { name: 'Pill on a leader line', how: 'The same pill set off to one side, a thin line running from it to the prop’s top, so it never sits on the prop or what is above it.', dur: null,
    start(c) { c.mark(true); c.st.t0 = now(); }, post(P, c) { const b = bbox(P.fx, 1), m = nameMask(c); if (!b) return; const a = fadeIn(P, c), w = m.w + 8, h = m.h + 6, tx = Math.round((b[0] + b[2]) / 2), ty = b[1];
      const side = tx + 14 + w < W - 2 ? 1 : -1, x = clampX(side > 0 ? tx + 14 : tx - 14 - w, w), y = Math.max(2, ty - h - 12), ly = y + h, lx = side > 0 ? x : x + w - 1;
      const n = Math.max(Math.abs(lx - tx), Math.abs(ly - ty)); for (let k = 0; k <= n; k++) blend(P, Math.round(tx + ((lx - tx) * k) / n), Math.round(ty + ((ly - ty) * k) / n), INK, 0.55 * a);
      box(P, x, y, w, h, SHADE, 0.55 * a, INK, 0.3 * a); letters(P, m, x + 4, y + 3, INK, a); } },
  caption: { name: 'Caption at the foot', how: 'A thin see-through band along the bottom of the frame with its name, like a subtitle; nothing near the prop itself.', dur: null,
    start(c) { c.mark(true); c.st.t0 = now(); }, post(P, c) { const m = nameMask(c), a = fadeIn(P, c), h = m.h + 6, y = H - h - 3, w = m.w + 24, x = Math.round(W / 2 - w / 2);
      box(P, x, y, w, h, SHADE, 0.5 * a); letters(P, m, x + 12, y + 3, INK, a); } },
  bare: { name: 'Bare letters', how: 'Just its name above it in light letters with a dark one-pixel edge, no box; the lightest touch.', dur: null,
    start(c) { c.mark(true); c.st.t0 = now(); }, post(P, c) { const b = bbox(P.fx, 1), m = nameMask(c); if (!b) return; const a = fadeIn(P, c), x = clampX(Math.round((b[0] + b[2]) / 2 - m.w / 2), m.w), y = Math.max(2, b[1] - m.h - 4);
      letters(P, m, x, y, INK, 0.92 * a, SHADE); } },
  typed: { name: 'Pill that types in', how: 'The translucent pill, its name typed in letter by letter like the game’s console, a cursor block blinking at the end for a moment.', dur: null,
    start(c) { c.mark(true); c.st.t0 = now(); }, post(P, c) { const b = bbox(P.fx, 1), m = nameMask(c); if (!b) return; const e = P.now - c.st.t0, w = m.w + 12, h = m.h + 6, x = clampX(Math.round((b[0] + b[2]) / 2 - w / 2), w), y = Math.max(2, b[1] - h - 3);
      const shown = Math.min(m.w, Math.round((e / (0.035 * c.name.length)) * m.w)), cut = { w: m.w, h: m.h, bits: m.bits.map((v, i) => (i % m.w < shown ? v : 0)) };
      box(P, x, y, w, h, SHADE, 0.55, INK, 0.3); letters(P, cut, x + 4, y + 3, INK); if (Math.floor(e * 3) % 2 === 0 && e < 2.2) for (let yy = 0; yy < m.h; yy++) for (let xx = 0; xx < 3; xx++) blend(P, x + 5 + shown + xx, y + 3 + yy, INK, 0.8); } },
  none: { name: 'No name', how: 'Nothing appears; its name lives only in the Field Manual (the brackets still show it is pointed at).', dur: null, start() {} },
} };
T.newlayer = { name: 'Known, but new to this layer', game: 'today: the toast “{name} · new layer!”', on: 'prop', options: {
  stamp: { name: 'A stamp lands', how: 'A small round seal drops onto the floor beside it with a thud and a dust ring: one more place it’s been seen.', dur: 1.3,
    start(c) { const T3 = c.THREE, r = 0.22 * Math.max(0.8, c.big); c.st.s = mesh(c, new T3.CylinderGeometry(r, r, 0.06, 18), c.g); c.st.r = floorRing(c, c.g, c.b, r * 1.2, 10); c.st.x = c.b.max.x + r * 1.4; c.st.z = c.b.max.z; c.st.y0 = c.b.min.y; },
    update(c, t, p) { const q = Math.min(1, p / 0.3); c.st.s.position.set(c.st.x, c.st.y0 + 0.03 + 1.2 * c.big * (1 - q) ** 2, c.st.z); c.st.r.position.set(c.st.x, c.st.y0 + 0.02, c.st.z); const rq = Math.max(0, (p - 0.3) / 0.5); c.st.r.visible = rq > 0 && rq < 1; c.st.r.scale.setScalar(1 + 1.8 * rq); },
    post(P) { tint(P, solid(rar()), 2, 1 - Math.max(0, (P.p - 0.8) / 0.2)); } },
  blink: { name: 'Seen-before blink', how: 'The prop’s outline blinks twice in the layer’s own quiet grey-white: a nod that you know this one.', dur: 0.9,
    start(c) { c.mark(true); }, post(P) { ring(P, solid([210, 214, 222]), 1, Math.sin(P.p * Math.PI * 2) ** 2); } },
  shortshutter: { name: 'A short shutter', how: 'The first-sighting shutter, quicker and without the flash.', dur: 0.8,
    start(c) { c.st.place = brackets(c, c.g, c.b, 2); }, update(c, t, p) { c.st.place(p < 0.4 ? 2 - 0.95 * ease(p / 0.4) : 1.05); }, post(P) { tint(P, solid(WHITE), 2, P.p > 0.6 ? 1 - (P.p - 0.6) / 0.4 : 1); } },
} };
T.rarity = { name: 'How rare a first sighting is', game: 'today: the “Logged!” toast is in the rarity’s colour (common blue-grey, uncommon green, rare violet, mythic gold)', on: 'both', options: {
  pillar: { name: 'A beam from its top', how: 'A thin beam of the rarity’s colour shoots up out of its very top, narrow where it leaves it and widening as it rises, while the prop or critter itself glows with a sheen of the same colour; then both thin away.', dur: 1.6,
    start(c) { c.mark(true); const T3 = c.THREE, top = topPoint(c), r = 0.11 * Math.max(0.7, Math.min(c.sz.x, c.sz.z, 1.6)); c.st.top = top;
      c.st.m = mesh(c, new T3.CylinderGeometry(r, r * 0.28, 1, 12, 1, true), c.g); c.st.m.material = c.matDouble; },
    update(c, t, p) { const hgt = 4.5 * c.big * ease(Math.min(1, p / 0.4)), k = 1 - 0.6 * Math.max(0, (p - 0.5) / 0.5); c.st.m.scale.set(k, hgt, k); c.st.m.position.set(c.st.top.x, c.st.top.y + hgt / 2 + 0.005, c.st.top.z); },
    post(P) { const b = bbox(P.fx, 2), col = rar(), fade = 1 - Math.max(0, (P.p - 0.6) / 0.4);
      tint(P, (x, y) => { const q = ((x + y) / (50 * Q) - P.now * 0.8) % 1; return [...col.map((v) => Math.min(255, v + 60 * Math.max(0, 1 - Math.abs(q < 0 ? q + 1 : q) * 4))), 1]; }, 1, 0.55 * Math.sin(Math.PI * Math.min(1, P.p * 1.1)));
      if (b) tint(P, (x, y) => [...col, 1 - 0.75 * (b[3] - y) / Math.max(1, b[3] - b[1])], 2, 0.9 * fade); glow(P, col, 1, 0.35 * fade); } },
  outline: { name: 'The rarity’s outline', how: 'The outline turns the rarity’s colour and holds a moment before fading.', dur: 1.4,
    start(c) { c.mark(true); }, post(P) { ring(P, solid(rar()), 1, P.p < 0.6 ? 1 : 1 - (P.p - 0.6) / 0.4); } },
  sparks: { name: 'Sparks, more if rarer', how: 'Sparks of the rarity’s colour fly up off it: two for common, up to eight for mythic.', dur: 1.3,
    start(c) { const T3 = c.THREE, n = { common: 2, uncommon: 4, rare: 6, mythic: 8 }[FX.rarity], s = 0.07 * c.big; c.st.k = Array.from({ length: n }, (_, k) => ({ m: mesh(c, new T3.OctahedronGeometry(s), c.g), a: (k / n) * TAU + 0.4 })); },
    update(c, t, p) { const cx = (c.b.min.x + c.b.max.x) / 2, cz = (c.b.min.z + c.b.max.z) / 2; for (const k of c.st.k) { k.m.visible = p < 1; k.m.position.set(cx + Math.cos(k.a) * 0.5 * c.big * p, c.b.max.y + 1.0 * c.big * Math.sin(Math.PI * p * 0.8), cz + Math.sin(k.a) * 0.5 * c.big * p); k.m.rotation.y = p * 8; } }, post(P) { tint(P, solid(rar()), 2, 1); } },
} };
T.photo = { name: 'The snapshot', game: 'today: after the flash a framed photo of the prop flies to the Field Manual book, top left', on: 'prop', options: {
  card: { name: 'A photo card floats up', how: 'A small framed card ejects from it, turns once and floats up out of sight, as if filed away.', dur: 1.6,
    start(c) { const T3 = c.THREE, s = 0.55 * Math.max(0.8, c.big); c.st.c = new T3.Group(); c.g.add(c.st.c); mesh(c, new T3.BoxGeometry(s, s * 1.15, 0.02), c.st.c); c.st.y0 = c.b.max.y; c.st.x = (c.b.min.x + c.b.max.x) / 2; c.st.z = (c.b.min.z + c.b.max.z) / 2; },
    update(c, t, p) { c.st.c.position.set(c.st.x + 0.4 * c.big * p, c.st.y0 + 0.2 + 3.2 * c.big * ease(p), c.st.z); c.st.c.lookAt(c.camW); c.st.c.rotateY(TAU * ease(Math.min(1, p * 1.5))); c.st.c.scale.setScalar(1 - 0.5 * p); },
    post(P) { tint(P, solid(CARD), 2, 1); const b = bbox(P.fx, 2); if (!b || b[2] - b[0] < 5) return; ring(P, solid(DARK), 2, 0.9); } },
  none: { name: 'No photo', how: 'The shutter is the whole moment; the photo appears in the Field Manual only.', dur: null, start() {} },
} };
T.foley = { name: 'A prop makes a sound', game: 'today: a small orange spark floats up from any prop; the SFX lab’s round 11 gave each kind of sound its own icon (a clock for a tick, a bell, a bolt for a zap…)', on: 'prop', prefer: (pid) => !!FX.soundIcon(pid), options: {
  icon: { name: 'Its sound’s icon, in 3D', how: 'The icon of its kind of sound (round 11’s: clock, bell, bolt, flame…) built from little cubes rises off its top, turning a little, outlined dark like the game’s glyphs; the spark for a prop with no sound type.', dur: 1.4,
    start(c) { const ic = ICONS[FX.soundIcon(c.pid) ?? 'spark']; c.st.col = hex(ic[0]); c.st.g = voxelIcon(c, ic[1]); }, update(c, t, p) { floatUp(c, c.st.g, p); }, post(P, c) { iconPost(P, c.st.col); } },
  tick: { name: 'A tick and a puff', how: 'The prop gives a little jolt and a tiny puff of three cubes pops off its top.', dur: 0.9,
    start(c) { const T3 = c.THREE, s = 0.06 * c.big; c.st.k = [0, 1, 2].map((k) => ({ m: mesh(c, new T3.BoxGeometry(s, s, s), c.g), a: k * 2.1 })); },
    update(c, t, p) { c.obj.position.y = c.base.py + 0.05 * c.big * Math.sin(Math.min(1, p * 4) * Math.PI); const cx = (c.b.min.x + c.b.max.x) / 2, cz = (c.b.min.z + c.b.max.z) / 2; for (const k of c.st.k) { k.m.visible = p < 1; k.m.position.set(cx + Math.cos(k.a) * 0.3 * c.big * p, c.b.max.y + 0.05 + 0.5 * c.big * p, cz + Math.sin(k.a) * 0.3 * c.big * p); k.m.scale.setScalar(1 - p * 0.7); } },
    post(P) { tint(P, solid([255, 176, 0]), 2, 1); } },
  ripple: { name: 'A ripple off its top', how: 'One thin flat ring spreads from its top surface and fades, like a drop in water.', dur: 1.0,
    start(c) { c.st.r = floorRing(c, c.g, c.b, 0.25 * Math.max(c.sz.x, c.sz.z), 16); c.st.r.position.y = c.b.max.y + 0.02; },
    update(c, t, p) { c.st.r.scale.setScalar(1 + 2.2 * ease(p)); }, post(P) { tint(P, solid([255, 176, 0]), 2, 1 - P.p); } },
  warm: { name: 'A warm flick', how: 'The prop itself flicks warm orange for an instant, nothing else.', dur: 0.5,
    start(c) { c.mark(true); }, post(P) { tint(P, solid([255, 176, 0]), 1, 0.5 * Math.sin(Math.PI * P.p)); } },
} };
T.lands = { name: 'Critter lands', game: 'today: two specks of dust at its feet as it touches down on a prop top', on: 'critter', options: {
  dust: { name: 'Dust puff', how: 'It drops in from just above and a small ring of dust cubes puffs out at its feet.', dur: 0.9,
    start(c) { const T3 = c.THREE, s = 0.05 * c.big; c.st.k = Array.from({ length: 6 }, (_, k) => ({ m: mesh(c, new T3.BoxGeometry(s, s, s), c.g), a: (k / 6) * TAU })); },
    update(c, t, p) { const q = Math.min(1, p / 0.3); c.obj.position.y = c.base.py + 0.5 * c.big * (1 - q) ** 2; const sq = p > 0.3 && p < 0.5 ? 1 - 0.2 * Math.sin(Math.PI * (p - 0.3) / 0.2) : 1; c.obj.scale.set(c.base.sx / Math.sqrt(sq), c.base.sy * sq, c.base.sz / Math.sqrt(sq));
      const cx = (c.b.min.x + c.b.max.x) / 2, cz = (c.b.min.z + c.b.max.z) / 2, d = Math.max(0, (p - 0.3) / 0.7); for (const k of c.st.k) { k.m.visible = d > 0 && d < 1; k.m.position.set(cx + Math.cos(k.a) * (0.2 + 0.4 * d) * c.big, c.b.min.y + 0.04 + 0.1 * Math.sin(Math.PI * d), cz + Math.sin(k.a) * (0.2 + 0.4 * d) * c.big); } },
    post(P) { tint(P, solid([235, 230, 214]), 2, 1); } },
  squash: { name: 'Squash only', how: 'It drops in and squashes on touchdown; no dust.', dur: 0.7,
    start() {}, update(c, t, p) { const q = Math.min(1, p / 0.35); c.obj.position.y = c.base.py + 0.5 * c.big * (1 - q) ** 2; const sq = p > 0.35 && p < 0.65 ? 1 - 0.25 * Math.sin(Math.PI * (p - 0.35) / 0.3) : 1; c.obj.scale.set(c.base.sx / Math.sqrt(sq), c.base.sy * sq, c.base.sz / Math.sqrt(sq)); } },
} };

// ---- playing one -------------------------------------------------------------------------------------------------------
FX.play = (layer, trigger, option, pid, nth = 0) => { // nth: which of a species with several out
  const tr = T[trigger]; if (!tr) throw new Error(`props fx: no trigger ${trigger}`);
  const fx = tr.options[option]; if (!fx) throw new Error(`props fx: ${trigger} has no option ${option}`);
  FX.stop(layer);
  FX.active[layer] = { trigger, option, fx, pid, nth, t0: now(), c: null };
};
FX.stop = (layer) => { const a = FX.active[layer]; if (!a) return; if (a.c) end(a.c); delete FX.active[layer]; };
function end(c) {
  c.g.removeFromParent(); c.flag(false);
  c.obj.position.y = c.base.py; c.obj.rotation.set(c.base.rx, c.base.ry, c.base.rz); c.obj.scale.set(c.base.sx, c.base.sy, c.base.sz);
}
const inv = [];
P3.after.push((ctx) => {
  const a = FX.active[ctx.layer]; if (!a) return;
  const it = ctx.items[a.pid]; if (!it) throw new Error(`props fx: ${ctx.layer} has no prop ${a.pid}`);
  const k = it.inst[a.nth]?.pivot.visible ? a.nth : it.inst.findIndex((n) => n.pivot.visible);
  if (k < 0 || window.SP_FX_OFF) { if (a.c) { a.c.g.visible = false; a.c.flag(false); } return; } // not shown in this frame (or a thumbnail)
  const pivot = it.inst[k].pivot, THREE = ctx.kit.K.THREE;
  if (!a.c || a.c.pivot !== pivot) {
    if (a.c) end(a.c);
    const obj = pivot.children[0], b = new THREE.Box3(), wb = P3.boxOf(THREE, obj); if (wb.isEmpty()) { a.c = null; return; } // nothing of it shows just now: it waits
    pivot.updateMatrixWorld(true); const toLocal = new THREE.Matrix4().copy(pivot.matrixWorld).invert();
    for (let q = 0; q < 8; q++) b.expandByPoint((inv[q] ??= new THREE.Vector3()).set(q & 1 ? wb.max.x : wb.min.x, q & 2 ? wb.max.y : wb.min.y, q & 4 ? wb.max.z : wb.min.z).applyMatrix4(toLocal));
    const g = new THREE.Group(); pivot.add(g);
    const sz = b.getSize(new THREE.Vector3());
    const c = { THREE, kit: ctx.kit, layer: ctx.layer, pid: a.pid, camera: ctx.camera, cam: new THREE.Vector3(), camW: new THREE.Vector3(), name: P3.defs[a.pid].game, pivot, obj, g, b, sz, big: Math.max(0.6, Math.max(sz.x, sz.y, sz.z)), st: {},
      base: { py: obj.position.y, rx: obj.rotation.x, ry: obj.rotation.y, rz: obj.rotation.z, sx: obj.scale.x, sy: obj.scale.y, sz: obj.scale.z },
      flag(on) { pivot.traverse((m) => { if (m.isMesh && !isIn(m, g)) m.userData.fx = on; }); },
      mark(on) { c.marked = on; c.flag(on); } };
    c.mat = fxMat(c); c.matDouble = c.mat.clone(); c.matDouble.side = THREE.DoubleSide; c.matDouble.userData = { ...c.mat.userData };
    a.c = c; a.fx.start(c);
  }
  const c = a.c, t = now(), p = a.fx.dur ? (t - a.t0) / a.fx.dur : 0;
  if (a.fx.dur && p >= 1) { FX.stop(ctx.layer); return; }
  ctx.camera.getWorldPosition(c.camW); c.cam.copy(c.camW); pivot.worldToLocal(c.cam); // the camera: world (for lookAt) and in the pivot's frame
  c.g.visible = true; a.p = p; a.fx.update?.(c, t, p);
  if (c.marked) c.flag(true);
});
const isIn = (m, g) => { for (let o = m; o; o = o.parent) if (o === g) return true; return false; };
// ---- sound marks: what makes a sound shows it (docs/sound.md, "Seeing sound") -------------------------------------------
// Owner, 2026-12-25: "build the little asterisk-like sound icons into the game as 3D elements that exist in the world". The
// game's four glyphs as solid little things, born in front of whoever sounds, turning as they rise, in the room's
// light and behind what stands before them. As many at once as there are sounds, and beside a moment above, which has the
// one place in FX.active. Their colours are put on afterwards like every indicator's, so no palette mutes them.
// each a list of solids: [shape, width, height, depth, x, y, z, turned by (radians)], about 9 units high
const MARKS = {
  critter: { col: ICONS.note[0], life: 1.3, sway: 0.6, solids: [['ball', 4.6, 3.6, 3, -1.4, -3.2, 0, 0.45], ['bar', 1.2, 7.6, 1.2, 0.3, 0.6, 0, 0], ['bar', 3.6, 1.7, 1.2, 1.7, 3.5, 0, -0.6], ['bar', 1.2, 2.4, 1.2, 3.1, 1.6, 0, 0.15]] },
  exit: { col: ICONS.puff[0], life: 0.8, sway: 0.4, solids: [['ball', 3.6, 3.4, 3.4, -1.6, -0.6, 0, 0], ['ball', 3, 3, 3, 1.6, -0.9, 0.6, 0], ['ball', 2.8, 2.8, 2.8, 0.3, 1.4, -0.3, 0]] },
  foley: { col: ICONS.spark[0], life: 1.2, sway: 0.75, spin: 0.9, solids: [0, 1, 2].map((k) => ['bar', 1.9, 9, 1.9, 0, 0, 0, (k * Math.PI) / 3]) },
  setpiece: { col: ICONS.ring[0], life: 1.3, sway: 0.5, spin: 0.5, solids: [['ball', 2.6, 2.6, 2.6, 0, 0, 0, 0], ...[...Array(8).keys()].map((k) => { const a = (k * Math.PI) / 4, r = k % 2 ? 3.7 : 4.1; return ['bar', 1.4, k % 2 ? 2 : 3, 1.4, -Math.sin(a) * r, Math.cos(a) * r, 0, a]; })] },
};
const CELL = 1.3, RISE = 24, MOST = 12; // game pixels a unit, and how far one rises; the oldest goes when there are more
FX.marks = {}; // layer -> the marks alive in it
let side = 1; // they fan out left and right in turn, so two in one breath never sit on each other
/** `pid` (or whoever has that key, without its seat) sounds now: its mark comes out. still: reduced motion, it only stands there for its life. */
FX.sound = (layer, pid, kind, still = false) => {
  if (!MARKS[kind]) throw new Error(`props fx: no sound mark ${kind}`);
  const l = (FX.marks[layer] ??= []); l.push({ pid, kind, still, t0: now(), g: null, dx: (side = -side) * (0.7 + 0.5 * Math.random()) });
  if (l.length > MOST) l.shift().g?.removeFromParent();
};
FX.hushed = (layer) => { for (const m of FX.marks[layer] ?? []) m.g?.removeFromParent(); delete FX.marks[layer]; };
const markGeo = {}, markMat = {};
function geoOf(THREE, kind) { // its solids as one shape
  return (markGeo[kind] ??= (() => { const at = { position: [], normal: [], uv: [] }, idx = []; let n = 0;
    for (const [shape, w, h, d, x, y, z, a] of MARKS[kind].solids) { const g = shape === 'ball' ? new THREE.SphereGeometry(0.5, 12, 8) : new THREE.BoxGeometry(1, 1, 1);
      g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a), new THREE.Vector3(w, h, d)));
      for (const k of Object.keys(at)) at[k].push(...g.attributes[k].array); for (const i of g.index.array) idx.push(i + n); n += g.attributes.position.count; g.dispose(); }
    const g = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(at)) g.setAttribute(k, new THREE.Float32BufferAttribute(v, k === 'uv' ? 2 : 3)); g.setIndex(idx); return g; })());
}
P3.after.push((ctx) => {
  const l = FX.marks[ctx.layer]; if (!l?.length) return;
  const { THREE } = ctx.kit.K, cam = ctx.camera, t = now(), up = new THREE.Vector3(), to = new THREE.Vector3(), eye = new THREE.Vector3(); cam.updateMatrixWorld(); up.setFromMatrixColumn(cam.matrixWorld, 1).normalize(); cam.getWorldPosition(eye);
  for (const m of [...l]) {
    const M = MARKS[m.kind], p = (t - m.t0) / M.life;
    if (p >= 1) { m.g?.removeFromParent(); l.splice(l.indexOf(m), 1); continue; }
    if (window.SP_FX_OFF) { if (m.g) m.g.visible = false; continue; }
    if (!m.g) {
      const pivot = Object.entries(ctx.items).filter(([id]) => id === m.pid || id.split('@')[0] === m.pid).flatMap(([, it]) => it.inst).find((n) => n.pivot.visible)?.pivot; if (!pivot) { l.splice(l.indexOf(m), 1); continue; } // it has left since
      const b = P3.boxOf(THREE, pivot.children[0]); if (b.isEmpty()) { l.splice(l.indexOf(m), 1); continue; } // nothing of it shows just now
      const sz = b.getSize(new THREE.Vector3()); m.at = b.getCenter(new THREE.Vector3());
      to.copy(eye).sub(m.at).setY(0).normalize(); m.at.addScaledVector(to, 0.5 * Math.min(sz.x, sz.z)); m.at.y = b.min.y + 0.55 * sz.y; // out of its middle, on our side
      const rows = globalThis.SP_PHONE ? globalThis.SP_PHONE.h / globalThis.SP_PHONE.grain : 170, a = m.at.clone().project(cam), e = m.at.clone().add(up).project(cam); m.unit = 1 / ((Math.abs(e.y - a.y) / 2) * rows); // metres a game pixel
      const rowOf = (v) => ((1 - v.y) / 2) * rows - (window.SP_DOWN || 0), foot = rowOf(m.at.clone().setY(b.min.y).project(cam)); let row = rowOf(a);
      if (row < 8 && foot > 16) { m.at.addScaledVector(up, m.unit * (row - foot / 2)); row = foot / 2; } // its rod runs out of the picture: out of the middle of what is seen of it
      m.climb = row > 8 ? Math.min(1, (row - 8) / (6 + RISE)) : 1; // what hangs high in the picture keeps its mark in it
      if (!(m.unit > 0 && m.unit < 1e3)) throw new Error(`props fx: a mark at ${m.pid} with no size on screen`);
      m.g = new THREE.Mesh(geoOf(THREE, m.kind), (markMat[ctx.layer] ??= fxMat(ctx))); m.g.userData.fx = true; m.g.castShadow = m.g.receiveShadow = false; let root = ctx.scene; while (root.parent) root = root.parent; root.add(m.g); // placed in the world: a room may hand over a moved group (the puppet stage does)
    }
    const q = m.still ? 0.35 : p, grow = m.still ? 1 : p < 0.16 ? 1.25 * ease(p / 0.16) : p < 0.26 ? 1.25 - 2.5 * (p - 0.16) : p > 0.72 ? ((1 - p) / 0.28) ** 0.8 : 1;
    m.g.visible = true; m.g.position.copy(m.at).addScaledVector(up, m.unit * m.climb * (6 + RISE * ease(q * 0.9))); m.g.position.addScaledVector(to.setFromMatrixColumn(cam.matrixWorld, 0), m.unit * (m.dx * (m.still ? 6 : 11 * ease(q)) + (m.still ? 0 : 1.6 * Math.sin(q * 7))));
    m.g.lookAt(eye); m.g.rotateY(m.still ? 0.4 : M.sway * Math.sin(p * 7 + 0.6)); if (M.spin && !m.still) m.g.rotateZ(M.spin * ease(p));
    m.g.scale.setScalar(Math.max(0.01, grow) * CELL * (globalThis.SP_PHONE ? 0.8 : 1) * m.unit); m.g.updateMatrixWorld(true); m.seen = m.g.position.clone().project(cam);
  }
});
/** Where the marks are in the picture being drawn (shares of its width and height) and their colours. The lens may have slid down since (SP_DOWN). */
const marksNow = (layer) => (window.SP_FX_OFF ? [] : (FX.marks[layer] ?? []).filter((m) => m.g && m.seen).map((m) => ({ x: (m.seen.x + 1) / 2, y: (1 - m.seen.y) / 2 - (window.SP_DOWN || 0) / 170, rgb: hex(MARKS[m.kind].col) })));
function paintMarks(canvas, fx, marks) { // each indicator pixel near a mark takes the nearest one's colour and keeps its light; dark round them
  const w = canvas.width, h = canvas.height, R = Math.round(9 * Q), o = Math.max(1, Math.round(Q / 2)), g = canvas.getContext('2d', { willReadFrequently: true });
  for (const m of marks) { const cx = Math.round(m.x * w), cy = Math.round(m.y * h), x0 = Math.max(0, cx - R), y0 = Math.max(0, cy - R), x1 = Math.min(w, cx + R + 1), y1 = Math.min(h, cy + R + 1); if (x1 <= x0 || y1 <= y0) continue;
    const img = g.getImageData(x0, y0, x1 - x0, y1 - y0), d = img.data, near = (x, y) => !marks.some((n) => n !== m && Math.hypot(n.x * w - x, n.y * h - y) < Math.hypot(cx - x, cy - y)), on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && fx[y * w + x] === 2;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = ((y - y0) * (x1 - x0) + x - x0) * 4; if (!near(x, y)) continue;
      if (on(x, y)) { const k = 0.62 + 0.62 * ((0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]) / 255); for (let c = 0; c < 3; c++) d[i + c] = Math.min(255, m.rgb[c] * k); }
      else { let edge = false; for (let e = 1; e <= o && !edge; e++) edge = on(x + e, y) || on(x - e, y) || on(x, y + e) || on(x, y - e); if (edge) for (let c = 0; c < 3; c++) d[i + c] = DARK[c]; } }
    g.putImageData(img, x0, y0); }
}
/** The indicators' pixels without the marks': a moment that looks for its own shapes must not find theirs. */
function without(fx, marks, w, h) { const out = fx.slice(), R = Math.round(9 * Q); for (const m of marks) { const cx = Math.round(m.x * w), cy = Math.round(m.y * h); for (let y = Math.max(0, cy - R); y <= Math.min(h - 1, cy + R); y++) for (let x = Math.max(0, cx - R); x <= Math.min(w - 1, cx + R); x++) if (out[y * w + x] === 2) out[y * w + x] = 0; } return out; }

/** After the page's other passes: the active option's colour over its flagged pixels (fx: the kit's lastFxMask()). */
FX.now = (layer) => { const a = window.SP_FX_OFF ? null : FX.active[layer], marks = marksNow(layer); return a?.c || marks.length ? { fx: a?.c ? a.fx : null, c: a?.c, p: a?.p ?? 0, now: now(), marks } : null; }; // the moment a picture is of, for one that is finished later
FX.post = (layer, canvas, fx, a = FX.now(layer)) => {
  if (!a || !fx) return;
  if (a.marks?.length) { Q = globalThis.SP_PHONE?.grain ?? canvas.width / 300; try { if (a.fx) option(layer, canvas, without(fx, a.marks, canvas.width, canvas.height), a); Q = globalThis.SP_PHONE?.grain ?? canvas.width / 300; paintMarks(canvas, fx, a.marks); } finally { Q = 1; } return; }
  option(layer, canvas, fx, a);
};
const option = (layer, canvas, fx, a) => {
  const w = canvas.width, h = canvas.height; if (fx.length !== w * h) throw new Error(`props fx: a mask of ${fx.length} for a ${w}x${h} frame`);
  const g = canvas.getContext('2d', { willReadFrequently: true }), img = g.getImageData(0, 0, w, h);
  W = w; H = h; Q = globalThis.SP_PHONE?.grain ?? w / 300;
  try { a.fx.post?.({ d: img.data, src: img.data.slice(), fx, now: a.now, p: a.p, text: a.c.name }, a.c); } finally { W = 300; H = 170; Q = 1; }
  g.putImageData(img, 0, 0);
};
}
