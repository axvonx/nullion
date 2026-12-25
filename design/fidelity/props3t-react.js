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
const HIGH = 4, EVERY = 1.2, DROP = 0.32, FREE = 0.22, TURN = 0.6, SPREAD = 0.7, REST = 1.75; // copies on a prop at most; seconds (REST: how long it stays once let go; owner, 2026-12-25: before the reveal nobody looks closely, they do once it closes: "persist for just 2-3 seconds longer in the latter half")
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
/** The props that can carry copies of themselves, how thick one is, and how many fit under what is above. */
function stacks(ctx, S) {
  const { K } = ctx.kit, THREE = K.THREE, list = [], ray = new THREE.Raycaster(), up = new THREE.Vector3(), solid = [], mine = new Set(), all = [];
  for (const [id, it] of Object.entries(ctx.items)) for (const n of it.inst) { n.pivot.traverse((m) => mine.add(m)); if (n.pivot.visible) all.push({ id, it, pivot: n.pivot, box: sizeOf(THREE, n.pivot) }); }
  ctx.scene.traverseVisible((m) => { if (m.isMesh && !mine.has(m) && !m.userData.noShadow && m.castShadow) solid.push(m); });
  const live = window.P3C?.L[ctx.layer]?.live;
  for (const a of all) { if (live?.[a.id]?.[0]?.walk) { list.push({ ...a, h: 0, most: HIGH, copies: [], k: list.length, trail: true }); continue; }
    if (a.box.isEmpty()) continue; const hang = a.it.d.mount === 'hang', { min, max } = a.box, h = (max.y - min.y) * (a.it.d.mount === 'roam' ? 1.06 : 1), dir = hang ? -1 : 1; let free = Infinity;
    for (const [u, v] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) { ray.set(new THREE.Vector3(min.x + (max.x - min.x) * u, hang ? min.y - 0.01 : max.y + 0.01, min.z + (max.z - min.z) * v), up.set(0, dir, 0)); const q = ray.intersectObjects(solid, false)[0]; if (q) free = Math.min(free, q.distance); }
    for (const b of all) if (b !== a && b.box.max.x > min.x && b.box.min.x < max.x && b.box.max.z > min.z && b.box.min.z < max.z) { const gap = hang ? min.y - b.box.max.y : b.box.min.y - max.y; if (gap > -0.01) free = Math.min(free, gap); }
    const most = Math.min(HIGH, Math.floor(free / h)); if (most > 0) list.push({ ...a, h: h * dir, most, copies: [], k: list.length }); }
  return list;
}
function leak(ctx, S, on, t) {
  const THREE = ctx.kit.K.THREE;
  if (on && !S.leak) S.leak = { at: t, off: null, list: stacks(ctx, S) };
  const L = S.leak; if (!L) return; if (!on && L.off === null) L.off = t + REST; if (on && L.off !== null) { clear(L); S.leak = null; return leak(ctx, S, on, t); }
  let left = 0;
  for (const s of L.list) for (let n = 0; n < s.most; n++) {
    const born = L.at + 0.12 * s.k + n * (n < 2 ? 0.42 : EVERY) + (n > 1 ? -EVERY : 0); let c = s.copies[n];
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
/** Those that take part, with their size in their own frame; `v` is where each is in the picture (-1..1). Hung props and walkers only where asked for. */
function cast(ctx, { hung = false, walkers = false } = {}) {
  const { THREE } = ctx.kit.K, live = window.P3C?.L[ctx.layer]?.live, list = [];
  for (const [id, it] of Object.entries(ctx.items)) for (const n of it.inst) { const p = n.pivot; if (!p.visible || (it.d.mount === 'hang' && !hung) || (live?.[id]?.[0]?.walk && !walkers)) continue;
    const b = sizeOf(THREE, p, new THREE.Matrix4().copy(p.matrixWorld).invert()); if (b.isEmpty()) continue; const c = b.getCenter(new THREE.Vector3());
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
function race(ctx, S, on, done, t) {
  const { THREE } = ctx.kit.K;
  const A = span(S, 'race', on, done, t, () => { const list = cast(ctx, { hung: true }); for (const w of list) { w.twin = copyOf(THREE, w.p); w.side = rnd(w.k * 5 + 2) < 0.5 ? -1 : 1; ctx.scene.add(w.twin); } return { list, end() { clear({ list: list.map((w) => ({ copies: [w.twin] })) }); } }; }); if (!A) return;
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
function watch(ctx, S, on, t) {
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
const ALL = ['leak', 'flip', 'hop', 'tip', 'drop', 'race', 'watch'];
P3.after.push((ctx) => {
  const { want } = R3; let S = R3.rooms.get(ctx.scene); if (!S) R3.rooms.set(ctx.scene, (S = { sweeper: sweeper(ctx) }));
  const t = performance.now() / 1000; leak(ctx, S, !!want.leak, t); flip(ctx, S, !!want.flip, !!want.done, t);
  hop(ctx, S, !!want.hop, !!want.done, t); tip(ctx, S, !!want.tip, !!want.done, t); drop(ctx, S, !!want.drop, !!want.done, t); race(ctx, S, !!want.race, !!want.done, t); watch(ctx, S, !!want.watch, t);
  if (ALL.some((k) => S[k])) P3.rebox(ctx); // who points at a prop points at where it is now
});
}
