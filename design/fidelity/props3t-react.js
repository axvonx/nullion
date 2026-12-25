// props3t-react.js (window.P3R): tier reactions acted out by the room's own props (owner, 2026-12-25: "real props first,
// then a true 3D reaction for each rarity", Memory leak and Bit Flip first, in Kernel, before the other five).
//   leak   Memory leak: everything is allocated again on top of itself, copy after copy, and nothing is freed: untidy
//          stacks that keep growing while the reaction is held. Who walks leaves the copies behind on the way. Let go, they are freed from the top down.
//   flip   Bit Flip: a wave runs out from the cursor, and everything it passes, prop and critter, is turned upside down
//          where it stands and stays so. The room's lamps dip once as it passes. Let go, the wave runs again and rights it.
//   hop    Off-by-one: each prop hops into its right-hand neighbour's place, one after another; the last has no place left and lands past the end.
//   tip    Works on my machine: the flip begins, everything stops dead halfway and hangs there, all through the reveal. Let go, it falls back onto its feet.
//   drop   Null pointer exception: a black square opens under each prop, it hangs a beat with nothing under it, and falls in. Let go, it comes back up and the hole shuts.
//   race   Race condition: each prop is two for a moment, one to each side, and both dash for the one place. The later one is knocked over and lies there until let go.
//   watch  Heisenbug: the lamps go down and one lamp sweeps across. What it shows stands still; what it has just left has moved.
// The game sets P3R.want = { leak, flip, ... } before a picture is drawn; `done` (a room first seen when it has happened already)
// skips the way there. Everything here is worked out again for each picture, so nothing is left behind in the scene.
{
const R3 = (window.P3R = { want: {}, rooms: new WeakMap() }), TAU = Math.PI * 2;
const HIGH = 4, EVERY = 1.2, DROP = 0.32, FREE = 0.22, TURN = 0.6, SPREAD = 0.7, REST = 1.75, STEP = 6; // copies on a prop at most; seconds (STEP: ms a picture may spend working out what is to come; REST: how long it stays once let go; owner, 2026-12-25: before the reveal nobody looks closely, they do once it closes: "persist for just 2-3 seconds longer in the latter half")
const c01 = (x) => Math.max(0, Math.min(1, x)), rnd = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const back = (x) => { const k = c01(x) - 1; return 1 + 2.2 * k * k * k + 1.2 * k * k; }; // comes to rest from a little past
/** What is really to be seen of it now: hidden parts and parts shrunk to nothing are not. */
const shown = (p) => { const l = []; p.traverseVisible((m) => { if (m.isMesh && m.layers.mask && Math.abs(m.matrixWorld.determinant()) > 1e-9 && !((m.userData.mat ?? m.material).opacity < 0.05)) l.push(m); }); return l; };
/** Its true size, corner by corner, in the frame `to` (none: the room's). */
function sizeOf(THREE, p, to = null) {
  const b = new THREE.Box3(), v = new THREE.Vector3(), M = new THREE.Matrix4(), I = new THREE.Matrix4();
  for (const m of shown(p)) { const a = m.geometry.attributes.position; for (let k = 0; k < (m.isInstancedMesh ? m.count : 1); k++) { M.copy(m.matrixWorld); if (m.isInstancedMesh) { m.getMatrixAt(k, I); M.multiply(I); } if (to) M.premultiply(to); for (let i = 0; i < a.count; i++) b.expandByPoint(v.fromBufferAttribute(a, i).applyMatrix4(M)); } }
  return b;
}
/** The same shapes and materials standing still, in the frame of `pivot`: one mesh for each material, or a room full of copies would take several times as long to draw. */
function copyOf(THREE, pivot) {
  const g = new THREE.Group(), inv = new THREE.Matrix4().copy(pivot.matrixWorld).invert(), sets = new Map();
  const add = (n, m) => { n.castShadow = m.castShadow; n.receiveShadow = m.receiveShadow; n.userData.noShadow = m.userData.noShadow; g.add(n); };
  for (const m of shown(pivot)) { const mat = m.userData.mat ?? m.material, at = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), names = Object.keys(m.geometry.attributes).sort();
    if (m.isInstancedMesh || Array.isArray(mat) || m.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || names.some((k) => m.geometry.attributes[k].isInterleavedBufferAttribute)) {
      const n = m.isInstancedMesh ? new THREE.InstancedMesh(m.geometry, mat, m.count) : new THREE.Mesh(m.geometry, mat); if (m.isInstancedMesh) { n.instanceMatrix = m.instanceMatrix; n.instanceColor = m.instanceColor; }
      n.matrixAutoUpdate = false; n.matrix.copy(at); n.onBeforeRender = m.onBeforeRender; add(n, m); continue; }
    const key = [mat.uuid, m.castShadow, m.receiveShadow, m.userData.noShadow, ...names.map((k) => k + m.geometry.attributes[k].itemSize)].join(); let q = sets.get(key); if (!q) sets.set(key, (q = { mat, m, names, parts: [], n: 0 })); const ix = m.geometry.index; q.parts.push({ geo: m.geometry, ix, at, n: ix ? ix.count : m.geometry.attributes.position.count }); q.n += q.parts.at(-1).n; }
  const v = new THREE.Vector3(), N = new THREE.Matrix3();
  for (const q of sets.values()) { const geo = new THREE.BufferGeometry();
    for (const k of q.names) { const size = q.m.geometry.attributes[k].itemSize, out = new Float32Array(q.n * size); let o = 0;
      for (const { geo: src, ix, at, n } of q.parts) { const a = src.attributes[k], turned = at.determinant() < 0; N.getNormalMatrix(at);
        for (let i = 0; i < n; i++) { const c = turned ? i - (i % 3) + (2 - (i % 3)) : i, j = ix ? ix.getX(c) : c; if (k === 'position' || k === 'normal') { v.fromBufferAttribute(a, j); k === 'position' ? v.applyMatrix4(at) : v.applyMatrix3(N).normalize(); out[o++] = v.x; out[o++] = v.y; out[o++] = v.z; } else for (let d = 0; d < size; d++) out[o++] = a.getComponent(j, d); } }
      geo.setAttribute(k, new THREE.BufferAttribute(out, size)); }
    const n = new THREE.Mesh(geo, q.mat); n.userData.own = true; add(n, q.m); }
  return g;
}
/** Fills `list` with the props that can carry copies of themselves, how thick one is, and how many fit under what is above. In small steps: all at once it stopped the game for 70 ms as Enter was pressed. */
function* stacks(ctx, list) {
  const { K } = ctx.kit, THREE = K.THREE, ray = new THREE.Raycaster(), up = new THREE.Vector3(), solid = [], mine = new Set(), all = [];
  for (const [id, it] of Object.entries(ctx.items)) for (const n of it.inst) { n.pivot.traverse((m) => mine.add(m)); if (n.pivot.visible) all.push({ id, it, pivot: n.pivot }); }
  ctx.scene.traverseVisible((m) => { if (m.isMesh && !mine.has(m) && !m.userData.noShadow && m.castShadow) solid.push(m); });
  for (const a of all) { a.box = sizeOf(THREE, a.pivot); yield; }
  const live = window.P3C?.L[ctx.layer]?.live;
  for (const a of all) { yield; if (live?.[a.id]?.[0]?.walk) { list.push({ ...a, h: 0, most: HIGH, copies: [], k: list.length, trail: true }); continue; }
    if (a.box.isEmpty()) continue; const hang = a.it.d.mount === 'hang', { min, max } = a.box, h = (max.y - min.y) * (a.it.d.mount === 'roam' ? 1.06 : 1), dir = hang ? -1 : 1; let free = Infinity;
    for (const [u, v] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) { ray.set(new THREE.Vector3(min.x + (max.x - min.x) * u, hang ? min.y - 0.01 : max.y + 0.01, min.z + (max.z - min.z) * v), up.set(0, dir, 0)); const q = ray.intersectObjects(solid, false)[0]; if (q) free = Math.min(free, q.distance); }
    for (const b of all) if (b !== a && b.box.max.x > min.x && b.box.min.x < max.x && b.box.max.z > min.z && b.box.min.z < max.z) { const gap = hang ? min.y - b.box.max.y : b.box.min.y - max.y; if (gap > -0.01) free = Math.min(free, gap); }
    const most = Math.min(HIGH, Math.floor(free / h)); if (most > 0) list.push({ ...a, h: h * dir, most, copies: [], k: list.length }); }
}
function leak(ctx, S, on, done, t) {
  const THREE = ctx.kit.K.THREE;
  if (on && !S.leak) { const list = []; S.leak = { at: t, off: null, list, more: stacks(ctx, list) }; }
  const L = S.leak; if (!L) return; if (!on && L.off === null) L.off = t + REST; if (on && L.off !== null) { clear(L); S.leak = null; return leak(ctx, S, on, done, t); }
  if (L.more) { if (L.off !== null) L.more = null; else for (const t0 = performance.now(); L.more && performance.now() - t0 < STEP;) if (L.more.next().done) L.more = null; }
  if (!L.list.length && L.more) L.at = t; // it begins with the first that is worked out, and none comes in half grown
  let left = L.more ? 1 : 0;
  for (const s of L.list) for (let n = 0; n < s.most; n++) {
    const born = (s.from ??= Math.max(t, L.at + 0.12 * s.k)) + n * (n < 2 ? 0.42 : EVERY) + (n > 1 ? -EVERY : 0); let c = s.copies[n];
    if (L.off !== null && born > L.off) continue; if (t < born) { left++; continue; }
    if (!c) { c = s.copies[n] = copyOf(THREE, s.pivot); ctx.scene.add(c); c.userData.at = s.trail ? s.pivot.position.clone() : null; c.userData.yaw = s.pivot.rotation.y; }
    const q = c01((t - born) / DROP), gone = L.off === null ? 0 : c01((t - L.off - 0.09 * (s.most - 1 - n) - 0.05 * s.k) / FREE); if (gone < 1) left++;
    const lean = (rnd(s.k * 7 + n) - 0.5) * 0.12 * (Math.abs(s.h)), size = Math.max(0.001, back(q) * (1 - gone)); c.visible = gone < 1;
    if (s.trail) { c.position.copy(c.userData.at); c.rotation.set(0, c.userData.yaw, 0); c.scale.copy(s.pivot.scale).multiplyScalar(size); c.updateMatrixWorld(true); continue; }
    c.position.copy(s.pivot.position); c.position.y += s.h * (n + 1) + (1 - q) * (1 - q) * 0.5 * s.h; c.position.x += lean; c.position.z += (rnd(s.k * 13 + n + 3) - 0.5) * 0.08 * Math.abs(s.h);
    c.rotation.set(0, s.pivot.rotation.y + (rnd(s.k * 5 + n + 9) - 0.5) * 0.7, 0); c.scale.copy(s.pivot.scale).multiplyScalar(size); c.updateMatrixWorld(true);
  }
  if (!on && !left) { clear(L); S.leak = null; }
}
const clear = (L) => { for (const s of L.list) for (const c of s.copies) { c?.removeFromParent(); c?.traverse((m) => { if (m.userData.own) m.geometry.dispose(); }); } };
function flip(ctx, S, on, done, t) {
  const THREE = ctx.kit.K.THREE;
  if (on && !S.flip) S.flip = { at: done ? -Infinity : t, off: null, who: new Map() };
  const F = S.flip; if (!F) return; if (!on && F.off === null) F.off = t + REST; if (on && F.off !== null) { F.off = null; F.at = t; }
  let busy = on; const v = new THREE.Vector3(), e = new THREE.Vector3(), Q = new THREE.Quaternion(), ax = new THREE.Vector3();
  for (const it of Object.values(ctx.items)) for (const n of it.inst) { const p = n.pivot; if (!p.visible) continue;
    let w = F.who.get(p); if (!w) { const inv = new THREE.Matrix4().copy(p.matrixWorld).invert(), b = sizeOf(THREE, p, inv); if (b.isEmpty()) continue;
      v.copy(b.getCenter(new THREE.Vector3())).applyMatrix4(p.matrixWorld).project(ctx.camera); F.who.set(p, (w = { c: b.getCenter(new THREE.Vector3()), r: 0.5 * (b.max.y - b.min.y), wait: SPREAD * c01(Math.hypot(v.x, v.y * 0.6)) })); }
    const from = F.off ?? F.at, q = c01((t - from - w.wait) / TURN), k = F.off === null ? q : 1 - q; if (F.off !== null && q < 1) busy = true; if (k === 0) continue;
    // half a turn about its own middle, over the axis nearest the line of sight, so that it is seen to turn and ends in the space it had
    ctx.camera.getWorldDirection(e).applyQuaternion(Q.copy(p.quaternion).invert()); Math.abs(e.x) > Math.abs(e.z) ? ax.set(1, 0, 0) : ax.set(0, 0, 1);
    const a = Math.PI * (F.off === null ? back(k) : 1 - back(1 - k)); Q.setFromAxisAngle(ax, a);
    v.copy(w.c).sub(e.copy(w.c).applyQuaternion(Q)).multiply(p.scale).applyQuaternion(p.quaternion); p.position.add(v); p.position.y += w.r * p.scale.y * 0.5 * Math.sin(Math.PI * k); p.quaternion.multiply(Q); p.updateMatrixWorld(true);
  }
  const lamps = (S.lamps ??= (() => { const l = []; ctx.scene.traverse((o) => { if (o.isLight) l.push({ o, base: o.intensity, set: null }); }); return l; })()), from = F.off ?? F.at, dip = 1 - 0.6 * Math.sin(Math.PI * c01((t - from) / (SPREAD + 0.3)));
  for (const l of lamps) { if (l.o.intensity !== l.set) l.base = l.o.intensity; l.o.intensity = l.set = l.base * dip; }
  if (!busy) { for (const l of lamps) l.o.intensity = l.base; S.flip = S.lamps = null; }
}
/** The room's ramp with the darkest first step (end 0) or the lightest last one (end -1), of those its palette holds: a room may name others. */
const ramp = ({ R, PAL }, end) => { const lum = (h) => { const n = parseInt(String(h).slice(1), 16); return 0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255); }, all = Object.keys(R).filter((n) => Array.isArray(R[n]) && n in PAL.index).sort((a, b) => lum(R[a].at(end)) - lum(R[b].at(end))); return all.at(end); };
/** The lamp the Heisenbug sweeps with: one the room has, or a dark one put there before its materials are first drawn (one more later on would rebuild them all). */
const sweeper = (ctx) => { let o = null; ctx.scene.traverseVisible((l) => { if (l.isPointLight && !l.castShadow) o = l; }); if (!o) { o = new ctx.kit.K.THREE.PointLight(0xffffff, 0, 6, 1.4); ctx.scene.add(o); } return o; };
/** Whether a prop stands on something: a hole in the air is no hole. */
const grounded = (ctx) => { const { THREE } = ctx.kit.K, mine = new Set(), solid = [], ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0); for (const it of Object.values(ctx.items)) for (const n of it.inst) n.pivot.traverse((m) => mine.add(m));
  ctx.scene.traverseVisible((m) => { if (m.isMesh && !mine.has(m) && !m.userData.noShadow) solid.push(m); });
  return (w) => { const from = w.c.clone().applyMatrix4(w.p.matrixWorld); from.y = w.p.position.y + w.b.min.y * w.p.scale.y + 0.25; ray.set(from, down); ray.far = 0.7; return ray.intersectObjects(solid, false).length > 0; }; };
const smooth = (x) => { const k = c01(x); return k * k * (3 - 2 * k); };
/** Its size in its own frame. */
const ownSize = (THREE, p) => sizeOf(THREE, p, new THREE.Matrix4().copy(p.matrixWorld).invert());
/** Those that take part, with their size in their own frame; `v` is where each is in the picture (-1..1). Hung props and walkers only where asked for. */
function cast(ctx, { hung = false, walkers = false, sizes = null } = {}) {
  const { THREE } = ctx.kit.K, live = window.P3C?.L[ctx.layer]?.live, list = [];
  for (const [id, it] of Object.entries(ctx.items)) for (const n of it.inst) { const p = n.pivot; if (!p.visible || (it.d.mount === 'hang' && !hung) || (live?.[id]?.[0]?.walk && !walkers)) continue;
    const b = sizes?.get(p)?.size ?? ownSize(THREE, p); if (b.isEmpty()) continue; const c = b.getCenter(new THREE.Vector3());
    list.push({ id, p, b, c, w: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) * p.scale.x, h: (b.max.y - b.min.y) * p.scale.y, hang: it.d.mount === 'hang', v: c.clone().applyMatrix4(p.matrixWorld).project(ctx.camera), far: c.clone().applyMatrix4(p.matrixWorld).distanceTo(ctx.camera.position) }); }
  list.sort((a, z) => a.v.x - z.v.x).forEach((w, k) => { w.k = k; }); return list;
}
/** To the right in the picture, level. */
const rightOf = (ctx) => { const { THREE } = ctx.kit.K, r = new THREE.Vector3().setFromMatrixColumn(ctx.camera.matrixWorld, 0); r.y = 0; return r.normalize(); };
/** Turn `p` about its own middle `c`, in the plane of the picture. */
function roll(ctx, p, c, a) {
  const { THREE } = ctx.kit.K, z = new THREE.Vector3().setFromMatrixColumn(ctx.camera.matrixWorld, 2); z.y = 0; z.normalize();
  const mid = c.clone().multiply(p.scale).applyQuaternion(p.quaternion), q = new THREE.Quaternion().setFromAxisAngle(z, a); p.position.add(mid).sub(mid.applyQuaternion(q)); p.quaternion.premultiply(q);
}
/** An act begins, is held, is let go and stays REST longer, and is undone from `off` on: { at, off }, or null when there is nothing to do. */
function span(S, name, on, done, t, make) {
  if (on && (!S[name] || S[name].due !== null)) { S[name]?.end?.(); S[name] = { at: done ? -Infinity : t, due: null, off: null, ...make() }; }
  const A = S[name]; if (A && !on) { A.due ??= t + REST; if (t >= A.due) A.off = A.due; } return A ?? null;
}
const over = (S, name) => { S[name].end?.(); S[name] = null; };
function hop(ctx, S, on, done, t) {
  const A = span(S, 'hop', on, done, t, () => ({ list: cast(ctx) })); if (!A) return; const r = rightOf(ctx), at = A.list.map((w) => w.p.position.clone()), HOP = 0.42, GAP = 0.11; let busy = A.off === null;
  A.list.forEach((w, i) => { const last = i === A.list.length - 1, to = last ? at[i].clone().addScaledVector(r, w.w * 0.8 + 0.35) : at[i + 1], from = A.off ?? A.at, q = c01((t - from - GAP * (A.off === null ? i : A.list.length - 1 - i)) / HOP), k = A.off === null ? q : 1 - q; if (A.off !== null && q < 1) busy = true; if (!k) return;
    w.p.position.lerpVectors(at[i], to, smooth(k)); w.p.position.y += (0.3 + 0.12 * at[i].distanceTo(to)) * 4 * k * (1 - k);
    if (!last) w.p.scale.multiplyScalar(1 + (Math.max(0.2, Math.min(2.5, A.list[i + 1].far / w.far)) - 1) * smooth(k)); // it stays as large in the picture: a thing from the back would be a giant in front
    if (last && A.off === null) roll(ctx, w.p, w.c, -0.2 * smooth(k) - 0.16 * Math.sin((t - from) * 9) * Math.exp(-2.5 * Math.max(0, t - from - GAP * i - HOP)) * (k === 1 && Number.isFinite(from) ? 1 : 0)); w.p.updateMatrixWorld(true); });
  if (!busy) over(S, 'hop');
}
function tip(ctx, S, on, done, t) {
  const A = span(S, 'tip', on, done, t, () => ({ list: cast(ctx, { hung: true, walkers: true }) })); if (!A) return; let busy = A.off === null;
  for (const w of A.list) { const wait = 0.22 * c01(Math.hypot(w.v.x, w.v.y * 0.6)); let a = 1.75 * Math.pow(c01((t - A.at - wait) / 0.36), 2);
    if (A.off !== null) { const u = (t - A.off - wait * 0.6) / 0.3; if (u < 1) a *= 1 - Math.pow(c01(u), 2); else a = 0.2 * Math.abs(Math.sin((u - 1) * 4.2)) * Math.exp(-1.8 * (u - 1)); if (u < 3) busy = true; else a = 0; }
    if (!a) continue; const lift = 0.5 * (w.w * Math.abs(Math.sin(a)) + w.h * Math.abs(Math.cos(a)) - w.h); roll(ctx, w.p, w.c, w.v.x < 0 ? a : -a); if (!w.hang) w.p.position.y += Math.max(0, lift); w.p.updateMatrixWorld(true); }
  if (!busy) over(S, 'tip');
}
function drop(ctx, S, on, done, t) {
  const { K } = ctx.kit, { THREE } = K;
  const A = span(S, 'drop', on, done, t, () => { const list = cast(ctx).sort((a, z) => Math.hypot(a.v.x, a.v.y) - Math.hypot(z.v.x, z.v.y)).filter(grounded(ctx)), black = (S.black ??= K.mat(ctx.kit.PAL.band(ramp(ctx.kit, 0)), '#020203'));
    for (const w of list) { w.hole = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), black); w.rim = new THREE.Mesh(w.hole.geometry, (S.rim ??= ((n) => K.mat(ctx.kit.PAL.band(n), ctx.kit.R[n].at(-1), { emissive: ctx.kit.R[n].at(-1) }))('lamp' in ctx.kit.PAL.index ? 'lamp' : ramp(ctx.kit, -1)))); for (const m of [w.hole, w.rim]) { m.userData.noShadow = true; ctx.scene.add(m); } } return { list, end() { for (const w of list) { w.hole.removeFromParent(); w.rim.removeFromParent(); w.hole.geometry.dispose(); } } }; }); if (!A) return; let busy = A.off === null;
  A.list.forEach((w, i) => { const u = t - (A.off ?? A.at) - 0.07 * i, home = w.p.position.clone(), wide = (w.b.max.x - w.b.min.x) * w.p.scale.x * 1.04, deep = (w.b.max.z - w.b.min.z) * w.p.scale.z * 1.04, mid = w.c.clone().setY(0).multiply(w.p.scale).applyQuaternion(w.p.quaternion); let open, k;
    if (A.off === null) { open = c01(u / 0.1); k = Math.pow(c01((u - 0.24) / 0.3), 2); } else { k = 1 - back(u / 0.34); open = 1 - c01((u - 0.4) / 0.14); if (u < 0.54) busy = true; }
    open = Math.ceil(open * 4) / 4; w.hole.visible = open > 0; w.hole.position.copy(home).add(mid); w.hole.position.y += 0.015; w.hole.rotation.set(-Math.PI / 2, 0, w.p.rotation.y); w.hole.scale.set(wide, Math.max(0.001, deep * open), 1); w.hole.updateMatrixWorld(true);
    w.rim.visible = w.hole.visible; w.rim.position.copy(w.hole.position); w.rim.position.y -= 0.007; w.rim.rotation.copy(w.hole.rotation); { const edge = 0.016 * w.far; w.rim.scale.set(wide + edge, w.hole.scale.y + edge, 1); } w.rim.updateMatrixWorld(true); // a lit edge, or on a dark floor it is only a shadow
    if (A.off === null && u > 0.08 && u < 0.24) w.p.position.y += 0.05; if (k > 0) { w.p.scale.multiplyScalar(Math.max(0.001, 1 - k)); w.p.rotation.y += 1.2 * k; } if (k >= 1) w.p.visible = false; w.p.updateMatrixWorld(true); if (k >= 1) w.p.scale.setScalar(0.001); });
  if (!busy) over(S, 'drop');
}
/** Race condition doubles every prop, and in the room a fall leads to all of them in its first picture. The game asks for them while the cursor has not set off yet, a few ms at a time: true once there is nothing left to make. */
R3.ahead = () => {
  const S = R3.last; if (!S || S.race || OWN[S.ctx.layer]?.race) return true; const { ctx } = S, { THREE } = ctx.kit.K, had = (S.twins ??= new Map());
  for (const [id, it] of Object.entries(ctx.items)) for (const { pivot } of it.inst) { if (!pivot.visible || had.has(pivot) || window.P3C?.L[ctx.layer]?.live?.[id]?.[0]?.walk) continue; const t0 = performance.now(); had.set(pivot, { size: ownSize(THREE, pivot), twin: copyOf(THREE, pivot) }); if ((R3.spent = (R3.spent ?? 0) + performance.now() - t0) > STEP) { R3.spent = 0; return false; } }
  R3.spent = 0; return true;
};
function race(ctx, S, on, done, t) {
  const { THREE } = ctx.kit.K;
  const A = span(S, 'race', on, done, t, () => { const had = S.twins; S.twins = null; const list = cast(ctx, { hung: true, sizes: had }); for (const w of list) { w.twin = had?.get(w.p)?.twin ?? copyOf(THREE, w.p); had?.delete(w.p); w.side = rnd(w.k * 5 + 2) < 0.5 ? -1 : 1; ctx.scene.add(w.twin); } if (had) clear({ list: [{ copies: [...had.values()].map((h) => h.twin) }] }); return { list, end() { clear({ list: list.map((w) => ({ copies: [w.twin] })) }); } }; }); if (!A) return;
  const r = rightOf(ctx), far = (w) => 0.55 * w.w + 0.3; let busy = A.off === null;
  const track = (w, u, late) => { const d = far(w); if (u < 0.3) return d * back(u / 0.3); if (u < 0.44) return d * (1 + 0.18 * smooth((u - 0.3) / 0.14)); return d * 1.18 * (1 - Math.pow(c01((u - 0.44 - late) / 0.2), 2)); };
  for (const w of A.list) { const u = t - A.at - 0.04 * w.k, c = w.twin, home = w.p.position.clone(), LATE = 0.07, hit = 0.44 + LATE + 0.13; c.position.copy(home); c.quaternion.copy(w.p.quaternion); c.scale.copy(w.p.scale);
    if (u > 0) { const x = track(w, u, 0), lean = u > 0.3 && u < 0.64 ? 0.22 * Math.sin(((u - 0.3) / 0.34) * TAU) : 0; w.p.position.addScaledVector(r, w.side * x); roll(ctx, w.p, w.c, w.side * -lean);
      if (u < hit) { c.position.addScaledVector(r, -w.side * track(w, u, LATE)); roll(ctx, c, w.c, w.side * lean); }
      else { const q = c01((u - hit) / 0.38), from = track(w, hit, LATE), to = 0.5 * w.w + 0.5 * w.h + 0.12, a = w.hang ? 0.5 * Math.sin(q * Math.PI) : (w.w > 1.15 * w.h ? 2.95 : 1.5) * smooth(q); // a wide one goes right over: on its side it would stand on end
        c.position.addScaledVector(r, -w.side * (from + ((w.hang ? w.w + 0.1 : to) - from) * (1 - (1 - q) * (1 - q)))); roll(ctx, c, w.c, w.side * a);
        if (!w.hang) c.position.y += 0.5 * (w.w * Math.abs(Math.sin(a)) + w.h * Math.abs(Math.cos(a)) - w.h) + 0.35 * 4 * q * (1 - q) - Math.max(0, home.y) * q * q; } } // off a table: down to the floor
    c.visible = u > 0; if (A.off !== null) { const q = c01((t - A.off - 0.05 * w.k) / FREE); c.scale.multiplyScalar(Math.max(0.001, 1 - q)); if (q < 1) busy = true; else c.visible = false; } c.updateMatrixWorld(true); w.p.updateMatrixWorld(true); }
  if (!busy) over(S, 'race');
}
function watch(ctx, S, on, done, t) {
  const { THREE } = ctx.kit.K;
  const A = span(S, 'watch', on, false, t, () => { const lamps = []; ctx.scene.traverse((o) => { if (o.isLight) lamps.push({ o, base: o.intensity, set: null }); }); const list = cast(ctx, { hung: true }), beam = lamps.find((l) => l.o === S.sweeper);
    for (const w of list) Object.assign(w, { n: 0, was: 0, moved: -Infinity, lit: false }); const o = beam.o, keep = { at: o.position.clone(), col: o.color.clone(), far: o.distance, decay: o.decay };
    return { list, lamps, beam, end() { o.position.copy(keep.at); o.color.copy(keep.col); o.distance = keep.far; o.decay = keep.decay; for (const l of lamps) l.o.intensity = l.base; } }; }); if (!A) return;
  const u = t - A.at, r = rightOf(ctx), gone = A.off === null ? 0 : c01((t - A.off) / 0.45), low = smooth(u / 0.25) * (1 - gone), x = 1.25 * (u < 1.1 ? 2 * smooth(u / 1.1) - 1 : Math.cos(((u - 1.1) / 2.4) * Math.PI)); // one pass before the fall, then slowly to and fro
  for (const l of A.lamps) { if (l === A.beam) continue; if (l.o.intensity !== l.set) l.base = l.o.intensity; l.o.intensity = l.set = l.base * (1 - 0.72 * low); }
  let sum = 0, d = 0; for (const w of A.list) { const k = Math.exp(-Math.pow((w.v.x - x) / 0.35, 2)) + 1e-3; sum += k; d += k * w.far; } d = sum ? d / sum : 6; // as far off as those it is passing
  const o = A.beam.o, y = A.list.length ? A.list.reduce((s, w) => s + w.v.y, 0) / A.list.length + 0.12 : 0, p = new THREE.Vector3(x, y, 0.5).unproject(ctx.camera).sub(ctx.camera.position).normalize().multiplyScalar(d * 0.74).add(ctx.camera.position); o.parent.worldToLocal(p); o.position.copy(p); o.color.set(0xfff0c8); o.distance = d * 0.9; o.decay = 1.4; o.intensity = 2.8 * Math.pow(d, 1.4) * low; o.updateMatrixWorld(true);
  for (const w of A.list) { const lit = Math.abs(w.v.x - x) < 0.26; if (w.lit && !lit && A.off === null) { w.was = w.n; w.n++; w.moved = t; } w.lit = lit;
    const pose = (n) => (n ? [(rnd(w.k * 9 + n * 3) < 0.5 ? -1 : 1) * (0.25 + 0.3 * rnd(w.k + n * 7)), (rnd(w.k * 3 + n * 11) - 0.5) * 2.6, (rnd(w.k * 7 + n * 5) - 0.5) * 0.5] : [0, 0, 0]), a = pose(w.was), b = pose(w.n), q = smooth((t - w.moved) / 0.16), m = a.map((v, i) => (v + (b[i] - v) * q) * (1 - smooth(gone)));
    w.p.position.addScaledVector(r, w.hang ? 0 : m[0]); w.p.rotation.y += m[1]; if (w.hang) roll(ctx, w.p, w.c, m[2]); w.p.updateMatrixWorld(true); }
  if (gone >= 1) over(S, 'watch');
}
// ---- Logic gates is seen from straight above, where height can't be seen: five of its reactions say it by area, outline or place (owner's picks, 2026-12-25; the other versions: dive/art/react-rtl) ----
const OWN = { rtl: {} };
{
/** The floor as built, 0.1 m a cell, read from its own meshes: how high each cell is (the channels' beds are the lowest). */
const DEEP = 330; let floorPlan = null;
const plan = (ctx) => (floorPlan ??= (() => { const h = new Float32Array(300 * DEEP).fill(-9), v = new ctx.kit.K.THREE.Vector3(); ctx.scene.traverse((m) => { const a = m.isMesh && !m.isInstancedMesh && m.geometry.attributes.position; if (!a || a.count < 7000 || m.userData.own) return; const ix = m.geometry.index, n = ix ? ix.count : a.count; for (let i = 0; i < n; i += 3) { const p = [0, 1, 2].map((k) => v.fromBufferAttribute(a, ix ? ix.getX(i + k) : i + k).applyMatrix4(m.matrixWorld).toArray()); if (Math.max(p[0][1], p[1][1], p[2][1]) - Math.min(p[0][1], p[1][1], p[2][1]) > 0.12) continue; const X = Math.floor(150 + 10 * (p[0][0] + p[1][0] + p[2][0]) / 3), Y = Math.floor(85 + 10 * (p[0][2] + p[1][2] + p[2][2]) / 3); if (X >= 0 && Y >= 0 && X < 300 && Y < DEEP) h[Y * 300 + X] = Math.max(h[Y * 300 + X], p[0][1]); } });
  return { h, wet: (i) => h[i] < -0.04 && h[i] > -1, dry: (i) => h[i] > 0.36 }; })());
const cellAt = (x, z) => { const X = Math.floor(150 + 10 * x), Y = Math.floor(85 + 10 * z); return X < 0 || Y < 0 || X >= 300 || Y >= DEEP ? -1 : Y * 300 + X; };
/** Bare rock there: no channel, gate or basin. */
const rock = (ctx, x, z) => { const P = plan(ctx), i = cellAt(x, z); return i >= 0 && !P.wet(i) && !P.dry(i); };
const floorAt = (ctx, u, v) => { const { THREE } = ctx.kit.K, c = ctx.camera, d = new THREE.Vector3(u, v, 0.5).unproject(c).sub(c.position); return c.position.clone().addScaledVector(d, -c.position.y / d.y); };
const frame = (ctx) => { const a = floorAt(ctx, -1, 1), b = floorAt(ctx, 1, -1); return { x0: a.x, x1: b.x, z0: a.z, z1: b.z, mid: (a.x + b.x) / 2 }; };
/** Turned in the picture: about the upright through its own middle. */
const spin = (ctx, p, c, a) => { const { THREE } = ctx.kit.K, m = c.clone().multiply(p.scale).applyQuaternion(p.quaternion), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a); p.position.add(m).sub(m.applyQuaternion(q)); p.quaternion.premultiply(q); };
const scaleAbout = (p, c, s) => { const m = c.clone().multiply(p.scale).applyQuaternion(p.quaternion); p.position.add(m).addScaledVector(m, -s); p.scale.multiplyScalar(s); };
const pose = (c, p) => { c.position.copy(p.position); c.quaternion.copy(p.quaternion); c.scale.copy(p.scale); };
/** How much a box there gets in the way: of the room's name most, then of others, then of the picture's edge. */
const NAME = [-2.9, 0.1, 2.2, 3.5], over2 = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), around = (x, z, w, h) => [x - w / 2, z - h / 2, x + w / 2, z + h / 2];
const inWay = (F, box, others) => 6 * over2(box, NAME) + others.reduce((n, o) => n + over2(box, o), 0) + 2 * ((box[2] - box[0]) * (box[3] - box[1]) - over2(box, [F.x0, F.z0, F.x1, F.z1]));
const best = (list, cost) => list.map((v) => [cost(v), v]).sort((a, b) => a[0] - b[0])[0][1];
const lit = (ctx, S) => (S.rim ??= ((n) => ctx.kit.K.mat(ctx.kit.PAL.band(n), ctx.kit.R[n].at(-1), { emissive: ctx.kit.R[n].at(-1) }))('lamp' in ctx.kit.PAL.index ? 'lamp' : ramp(ctx.kit, -1)));
const black = (ctx, S) => (S.black ??= ctx.kit.K.mat(ctx.kit.PAL.band(ramp(ctx.kit, 0)), '#020203'));
const tone = (ctx, S, c) => ((S.tones ??= {})[c] ??= ctx.kit.K.mat(ctx.kit.PAL.band('st'), c, { emissive: c }));
const boxed = (ctx, w) => { const b = sizeOf(ctx.kit.K.THREE, w.p); w.bw = b.max.x - b.min.x; w.bz = b.max.z - b.min.z; w.at = b.getCenter(new ctx.kit.K.THREE.Vector3()); return w; };
const players = (ctx, o) => cast(ctx, o).map((w) => boxed(ctx, w));
const gone = (gs) => { for (const g of gs) { g.removeFromParent(); g.traverse((m) => { if (m.isMesh && m.userData.own) m.geometry.dispose(); }); } };

// -- Memory leak -----------------------------------------------------------------------------------------------------------------
/** Copies, each where `where` puts it, coming one by one and freed last first. */
const copies = (where) => (ctx, S, on, done, t) => {
  const { THREE } = ctx.kit.K, A = span(S, 'leak', on, false, t, () => { const all = players(ctx, { walkers: true }), L = where(ctx, all); return { L, made: [], end() { gone(this.made.filter(Boolean)); } }; }); if (!A) return; let busy = A.off === null; const last = A.L.length - 1;
  A.L.forEach((s, i) => { const born = A.at + s.born; let c = A.made[i]; if (t < born || (A.off !== null && !c)) return; if (!c) { c = A.made[i] = copyOf(THREE, s.w.p); c.userData.home = s.w.at.clone(); ctx.scene.add(c); }
    const q = c01((t - born) / 0.24), free = A.off === null ? 0 : c01((t - A.off - 0.5 * (last - i) / Math.max(1, last)) / FREE), size = Math.max(0.001, back(q) * (1 - free)); if (free < 1) busy = true; c.visible = free < 1;
    pose(c, s.w.p); if (s.turn) c.rotateY(0); const m = s.w.c.clone().multiply(c.scale).applyQuaternion(c.quaternion); c.position.copy(c.userData.home); c.position.x += s.dx - m.x; c.position.z += s.dz - m.z; c.position.y = s.w.p.position.y + s.y; if (s.turn) spin(ctx, c, s.w.c, s.turn); scaleAbout(c, s.w.c, size); c.updateMatrixWorld(true); });
  if (!busy) over(S, 'leak'); };
// side by side, whole, until the rock is full
OWN.rtl.leak = copies((ctx, all) => { const F = frame(ctx), P = plan(ctx), sum = new Int32Array(301 * (DEEP + 1)), taken = all.map((w) => [w.at.x, w.at.z, w.bw, w.bz]), out = [];
    for (let y = 0; y < DEEP; y++) for (let x = 0, row = 0; x < 300; x++) { const i = y * 300 + x; row += P.wet(i) || P.dry(i) || (x > 119 && x < 175 && y > 60 && y < 142) ? 1 : 0; sum[(y + 1) * 301 + x + 1] = sum[y * 301 + x + 1] + row; } // no water, no gate, not over the room's name
    const bad = (x0, z0, x1, z1) => { const q = (v, m) => Math.max(0, Math.min(m, Math.round(v))), X0 = q(150 + 10 * x0, 300), X1 = q(150 + 10 * x1, 300), Y0 = q(85 + 10 * z0, DEEP), Y1 = q(85 + 10 * z1, DEEP); return sum[Y1 * 301 + X1] - sum[Y0 * 301 + X1] - sum[Y1 * 301 + X0] + sum[Y0 * 301 + X0]; };
    const lists = all.map((w) => { const L = []; for (let i = -40; i <= 40; i++) for (let j = -10; j <= 10; j++) L.push([i * 0.3, j * w.bz * 1.04, Math.hypot(i * 0.3, j * w.bz * 1.04 * 1.2)]); return L.filter(([dx, dz]) => { const x = w.at.x + dx, z = w.at.z + dz; return x - w.bw / 2 > F.x0 - 0.3 && x + w.bw / 2 < F.x1 + 0.3 && z - w.bz / 2 > F.z0 - 0.4 && z + w.bz / 2 < F.z1 + 0.4 && bad(x - w.bw * 0.45, z - w.bz * 0.4, x + w.bw * 0.45, z + w.bz * 0.45) < 12; }).sort((a, b) => a[2] - b[2]); });
    for (let any = true; any;) { any = false; all.forEach((w, k) => { while (lists[k].length) { const [dx, dz] = lists[k].shift(), x = w.at.x + dx, z = w.at.z + dz; if (taken.some(([a, b, c, d]) => Math.abs(a - x) < (c + w.bw) * 0.48 && Math.abs(b - z) < (d + w.bz) * 0.47)) continue; taken.push([x, z, w.bw, w.bz]); out.push({ w, dx, dz, y: 0 }); any = true; break; } }); }
    out.forEach((s, i) => { s.born = 0.06 + (i < 14 ? i * 0.045 : 0.63 + (i - 14) * 0.13); }); return out; });
// -- Null pointer exception ------------------------------------------------------------------------------------------------------
/** Each hangs a beat over nothing and drops out of sight; `make` builds what opens under it, `set(w, open, u)` moves that. */
const falls = (make, set, { wait = 0.24, fall = 0.36, shift = [0, 0], turn = 1.4 } = {}) => (ctx, S, on, done, t) => {
  const A = span(S, 'drop', on, done, t, () => { const list = players(ctx).sort((a, z) => Math.hypot(a.v.x, a.v.y) - Math.hypot(z.v.x, z.v.y)); for (const w of list) w.g = make(ctx, S, w); return { list, end() { for (const w of list) gone(w.g); } }; }); if (!A) return; let busy = A.off === null;
  A.list.forEach((w, i) => { const u = t - (A.off ?? A.at) - 0.07 * i; let open, k; if (A.off === null) { open = c01(u / 0.16); k = Math.pow(c01((u - wait) / fall), 1.6); } else { k = 1 - back(u / 0.34); open = 1 - c01((u - 0.4) / 0.16); if (u < 0.6) busy = true; }
    for (const g of w.g) g.visible = open > 0; set(w, open, u, A.off === null); for (const g of w.g) g.updateMatrixWorld(true);
    if (A.off === null && u > 0.06 && u < wait) w.p.position.y += 0.05; if (k > 0) { scaleAbout(w.p, w.c, Math.max(0.001, 1 - k)); spin(ctx, w.p, w.c, turn * k * (w.k % 2 ? 1 : -1)); w.p.position.x += shift[0] * k * w.bw; w.p.position.z += shift[1] * k * w.bz + (w.dz ?? 0) * c01(k * 2); w.p.position.y += 0.6 * c01(k * 5); } if (k >= 1) w.p.visible = false; w.p.updateMatrixWorld(true); });
  if (!busy) over(S, 'drop'); };
// the rock gives way: a round shaft with its far wall lit
OWN.rtl.drop = falls((ctx, S, w) => { const { THREE } = ctx.kit.K, r = 0.5 * Math.min(2.6, Math.max(1.5, Math.max(w.bw, w.bz) * 1.02)), tones = [tone(ctx, S, '#7cc4ee'), tone(ctx, S, '#3a8ec8'), tone(ctx, S, '#1c5688'), tone(ctx, S, '#0c2c50'), black(ctx, S)], g = new THREE.Group(); const inX = w.at.x + r > NAME[0] && w.at.x - r < NAME[2], up = w.at.z < (NAME[1] + NAME[3]) / 2; w.dz = !inX ? 0 : up ? Math.min(0, NAME[1] - r * 1.12 - w.at.z) : Math.max(0, NAME[3] + r * 1.12 - w.at.z); g.position.set(w.at.x, 0, w.at.z + w.dz); // the room's name stays whole
      const disc = (q, seed, rough) => { const s = new THREE.Shape(); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, l = q * (1 + rough * (rnd(seed + i * 3.1) - 0.5)); i ? s.lineTo(Math.cos(a) * l, Math.sin(a) * l) : s.moveTo(Math.cos(a) * l, Math.sin(a) * l); } const G = new THREE.ShapeGeometry(s); G.rotateX(-Math.PI / 2); return G; };
      tones.forEach((m, i) => { const q = new THREE.Mesh(disc(r * (1 - 0.13 * i), w.k * 40 + i * 9, i ? 0.05 : 0.2), m); q.position.set(-0.075 * r * i, 0.26 + 0.02 * i, -0.075 * r * i); g.add(q); });
      w.chips = []; for (let i = 0; i < 9; i++) { const a = rnd(w.k + i * 7) * TAU, q = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1 + 0.13 * rnd(i + w.k * 5), 0), tone(ctx, S, i % 2 ? '#3a8ec8' : '#1c5688')); q.userData.a = a; q.userData.l = r * (0.96 + 0.3 * rnd(i * 3 + w.k)); w.chips.push(q); g.add(q); }
      g.traverse((q) => { q.userData.noShadow = true; q.userData.own = true; }); ctx.scene.add(g); return [g]; },
    (w, open, u, down) => { const s = Math.max(0.001, down ? back(open) : open); w.g[0].scale.set(s, 1, s); w.chips.forEach((q, i) => { const go = down ? c01((u - 0.05) / 0.3) : 1; q.position.set(Math.cos(q.userData.a) * q.userData.l * (0.7 + 0.42 * go), 0.4 + 1.2 * go * (1 - go), Math.sin(q.userData.a) * q.userData.l * (0.7 + 0.42 * go)); q.rotation.set(go * 4 * rnd(i), 0, go * 3); }); }, { fall: 0.42, shift: [-0.1, -0.1], turn: 2.4 });

// -- Works on my machine ---------------------------------------------------------------------------------------------------------
// it goes over as in the other rooms, but about the line of sight, and hangs half way
OWN.rtl.tip = (ctx, S, on, done, t) => { const A = span(S, 'tip', on, done, t, () => ({ list: players(ctx, { hung: true, walkers: true }) })); if (!A) return; let busy = A.off === null;
    for (const w of A.list) { const wait = 0.22 * c01(Math.hypot(w.v.x, w.v.y * 0.6)); let a = 1.95 * Math.pow(c01((t - A.at - wait) / 0.36), 2); if (A.off !== null) { const u = (t - A.off - wait * 0.6) / 0.3; if (u < 1) a *= 1 - Math.pow(c01(u), 2); else a = 0.2 * Math.abs(Math.sin((u - 1) * 4.2)) * Math.exp(-1.8 * (u - 1)); if (u < 3) busy = true; else a = 0; } if (a) { spin(ctx, w.p, w.c, w.v.x < 0 ? -a : a); w.p.updateMatrixWorld(true); } }
    if (!busy) over(S, 'tip'); };

// -- Race condition: as before, but the loser is knocked over in the picture and lies on its side ----------------------------------
OWN.rtl.race = (ctx, S, on, done, t) => {
  const { THREE } = ctx.kit.K, A = span(S, 'race', on, done, t, () => { const list = players(ctx, { hung: true }), F = frame(ctx), put = []; for (const w of list) { w.twin = copyOf(THREE, w.p); const d = 0.5 * w.bw + 0.5 * w.bz + 0.12, c = best([-1, 1].flatMap((q) => [0.35, -0.5, 1.1, -1.3, 1.9, 2.8, -2.2, 3.7, 4.6].map((z) => [q, z])), ([q, z]) => inWay(F, around(w.at.x - q * d, w.at.z + z, w.bz, w.bw), list.map((o) => around(o.at.x, o.at.z, o.bw, o.bz)).concat(put)) + 0.12 * Math.abs(z - 0.35)); w.side = c[0]; w.low = c[1]; put.push(around(w.at.x - c[0] * d, w.at.z + c[1], w.bz, w.bw)); ctx.scene.add(w.twin); } return { list, end() { gone(list.map((w) => w.twin)); } }; }); if (!A) return; // never over the room's name
  const r = rightOf(ctx), far = (w) => 0.55 * w.bw + 0.3; let busy = A.off === null; const track = (w, u, late) => { const d = far(w); if (u < 0.3) return d * back(u / 0.3); if (u < 0.44) return d * (1 + 0.18 * smooth((u - 0.3) / 0.14)); return d * 1.18 * (1 - Math.pow(c01((u - 0.44 - late) / 0.2), 2)); };
  for (const w of A.list) { const u = t - A.at - 0.04 * w.k, c = w.twin, home = w.p.position.clone(), LATE = 0.07, hit = 0.44 + LATE + 0.13; pose(c, w.p); if (u > 0) { const x = track(w, u, 0), lean = u > 0.3 && u < 0.64 ? 0.24 * Math.sin(((u - 0.3) / 0.34) * TAU) : 0; w.p.position.addScaledVector(r, w.side * x); spin(ctx, w.p, w.c, w.side * lean);
      if (u < hit) { c.position.addScaledVector(r, -w.side * track(w, u, LATE)); spin(ctx, c, w.c, -w.side * lean); }
      else { const q = c01((u - hit) / 0.42), from = track(w, hit, LATE), to = 0.5 * w.bw + 0.5 * w.bz + 0.12, e = 1 - (1 - q) * (1 - q); c.position.addScaledVector(r, -w.side * (from + (to - from) * e)); c.position.z += w.low * e; c.position.y += 0.7 * 4 * q * (1 - q); spin(ctx, c, w.c, w.side * (1.72 * e + 0.12 * Math.sin(q * 9) * (1 - q))); } }
    c.visible = u > 0; if (A.off !== null) { const q = c01((t - A.off - 0.05 * w.k) / FREE); scaleAbout(c, w.c, Math.max(0.001, 1 - q)); if (q < 1) busy = true; else c.visible = false; } c.updateMatrixWorld(true); w.p.updateMatrixWorld(true); }
  if (!busy) over(S, 'race'); };

// -- Heisenbug -------------------------------------------------------------------------------------------------------------------
/** The room's lamps go down and some of them carry the light: `place(A, u)` puts those and says whom they show. */
const looks = (many, place, extra) => (ctx, S, on, done, t) => {
  const { THREE } = ctx.kit.K, A = span(S, 'watch', on, false, t, () => { const lamps = []; ctx.scene.traverse((o) => { if (o.isLight) lamps.push({ o, base: o.intensity, set: null }); }); const free = lamps.filter((l) => l.o.isPointLight && !l.o.castShadow && l.o.parent === ctx.scene), mine = free.slice(0, many), keep = mine.map(({ o }) => ({ at: o.position.clone(), col: o.color.clone(), far: o.distance, decay: o.decay })), list = players(ctx, { hung: true });
      for (const w of list) Object.assign(w, { n: 0, was: 0, moved: -Infinity, lit: false }); const add = extra?.(ctx, S) ?? []; return { list, lamps, mine, keep, add, F: frame(ctx), end() { mine.forEach(({ o }, i) => { o.position.copy(keep[i].at); o.color.copy(keep[i].col); o.distance = keep[i].far; o.decay = keep[i].decay; }); for (const l of lamps) l.o.intensity = l.base; gone(add); } }; }); if (!A) return;
  const u = t - A.at, r = rightOf(ctx), g = A.off === null ? 0 : c01((t - A.off) / 0.45), low = c01((u - 0.14) / 0.2) * (1 - c01(g / 0.6)), dim = smooth(u / 0.25) * (1 - g); for (const l of A.lamps) { if (A.mine.includes(l)) continue; if (l.o.intensity !== l.set) l.base = l.o.intensity; l.o.intensity = l.set = l.base * (1 - 0.76 * dim); }
  const sees = place(A, u, low, THREE); if (u < 0.14 || g > 0.6) A.mine.forEach((l, i) => { const { o } = l, k = A.keep[i]; o.position.copy(k.at); o.color.copy(k.col); o.distance = k.far; o.decay = k.decay; o.intensity = l.base * (u < 0.14 ? 1 - u / 0.14 : (g - 0.6) / 0.4); }); /* the ones it borrows go out at home first, and come on again there */ for (const { o } of A.mine) o.updateMatrixWorld(true); for (const q of A.add) { q.visible = low > 0.05; q.updateMatrixWorld(true); }
  for (const w of A.list) { const now = sees(w); if (w.lit && !now && A.off === null) { w.was = w.n; w.n++; w.moved = t; } w.lit = now; const at = (n) => (n ? [(rnd(w.k * 9 + n * 3) < 0.5 ? -1 : 1) * (0.25 + 0.3 * rnd(w.k + n * 7)), (rnd(w.k * 3 + n * 11) < 0.5 ? -1 : 1) * (0.5 + 1.1 * rnd(w.k + n * 5))] : [0, 0]), a = at(w.was), b = at(w.n), q = smooth((t - w.moved) / 0.16), m = a.map((v, i) => (v + (b[i] - v) * q) * (1 - smooth(g))); w.p.position.addScaledVector(r, m[0]); spin(ctx, w.p, w.c, m[1]); w.p.updateMatrixWorld(true); }
  if (g >= 1) over(S, 'watch'); };
// a bar of light that passes over the whole floor, as in a scanner
OWN.rtl.watch = looks(10, (A, u, low) => { const F = A.F, one = 1.4, p = u < one ? smooth(u / one) : 0.5 + 0.5 * Math.cos(((u - one) / 2.8) * Math.PI), x = F.x0 - 1 + (F.x1 - F.x0 + 2) * c01(p); A.mine.forEach(({ o }, i) => { o.position.set(x, 1.9, F.z0 + ((i + 0.5) / A.mine.length) * (F.z1 - F.z0)); o.color.set(0xeaf6ff); o.distance = 3.1; o.decay = 0.7; o.intensity = 4.6 * low; }); A.add[0].position.set(x, 3, (F.z0 + F.z1) / 2); return (w) => Math.abs(w.at.x - x) < 1.1; },
    (ctx, S) => { const { THREE } = ctx.kit.K, F = frame(ctx), q = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, F.z1 - F.z0 + 1), lit(ctx, S)); q.userData.noShadow = true; q.userData.own = true; ctx.scene.add(q); return [q]; });
}
const USUAL = { leak, flip, hop, tip, drop, race, watch }, ALL = Object.keys(USUAL);
P3.after.push((ctx) => {
  const { want } = R3; let S = R3.rooms.get(ctx.scene); if (!S) R3.rooms.set(ctx.scene, (S = { sweeper: sweeper(ctx) })); S.ctx = ctx; R3.last = S;
  const t = performance.now() / 1000; const own = OWN[ctx.layer];
  for (const k of ALL) (own?.[k] ?? USUAL[k])(ctx, S, !!want[k], !!want.done, t);
  if (ALL.some((k) => S[k])) P3.rebox(ctx); // who points at a prop points at where it is now
});
}
