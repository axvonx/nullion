// The WIP screens' shared base: draws one scene with the rooms' own kit (three/kit.js: its pixels, 1 px edges and colour bands) and puts critters,
// hard hats, boards and pixel letters into it. x right, y up, z toward the eye here (three's own axes; the kit's `box` helpers are not used).
import * as Kit from '../../three/kit.js';
export const { THREE } = Kit;
const { ramp } = Kit;
export const TAU = Math.PI * 2, S = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

// ---- colours: each thing's band, dark to light. Everything is matched to these, as in the rooms
const BANDS = {
  void: ['#000000', '#000000', '#000000'], floor: ['#000000', '#1b2138', '#465072'], steel: ['#0a0d18', '#46527a', '#b9c6ea'], wood: ['#1c0f12', '#8a5236', '#e8b27a'],
  hat: ['#5a2c08', '#f0a818', '#fff0a0'], hatw: ['#3a4058', '#c9d0e2', '#ffffff'], orange: ['#4a1408', '#e8601c', '#ffc07a'], green: ['#06281c', '#23a860', '#b8ffd0'], board: ['#5a4a3a', '#e6d9b8', '#fffbe8'],
  ink: ['#0a0a12', '#1c1c2c', '#3a3a52'], lamp: ['#ffb84a', '#ffe28a', '#fffbe0'], critter: ['#0b0c12', '#808080', '#ffffff'],
};
export const PAL = Kit.palette(Object.entries(BANDS).map(([name, r]) => ({ name, ramps: [name === 'floor' ? ['#000000', '#0f1424', '#1b2138', '#2c3557', '#465072'] : ramp(...r)], cool: name === 'steel' })));
const mats = new Map();
/** A material of a band at a colour (default: the band's middle one). glow: it shows its colour whatever the light. */
export function M(name, colour = BANDS[name][1], glow = false) {
  const k = name + colour + glow; if (mats.has(k)) return mats.get(k);
  const m = Kit.mat(PAL.band(name), glow ? '#000000' : colour, { side: THREE.DoubleSide }); if (glow) m.emissive = new THREE.Color(colour);
  mats.set(k, m); return m;
}
const solid = (o) => { o.castShadow = o.receiveShadow = true; return o; };
const put = (p, geo, mat, x, y, z) => { const o = solid(new THREE.Mesh(geo, mat)); o.position.set(x, y, z); p.add(o); return o; };
export const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export const bx = (p, mat, w, h, d, x, y, z) => put(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z);
export const cyl = (p, mat, r0, r1, h, x, y, z, n = 16) => put(p, new THREE.CylinderGeometry(r1, r0, h, n), mat, x, y, z);
export function rod(p, mat, a, b, r) { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), o = put(p, new THREE.CylinderGeometry(r, r, d.length(), 8), mat, 0, 0, 0); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; }

// ---- pixel letters, five by seven, as little blocks
const F = { A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01110100011000010000100001000101110', D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000', G: '01110100011000010111100011000101110', H: '10001100011000111111100011000110001', I: '11111001000010000100001000010011111', J: '00111000100001000010000101001001100', K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111', M: '10001110111010110101100011000110001', N: '10001110011010110011100011000110001', O: '01110100011000110001100011000101110', P: '11110100011000111110100001000010000', Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001', S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110', V: '10001100011000110001100010101000100', W: '10001100011000110101101011010101010', X: '10001100010101000100010101000110001', Y: '10001100010101000100001000010000100', Z: '11111000010001000100010001000011111', '.': '00000000000000000000000000110001100', ' ': '0'.repeat(35), "'": '00100001000100000000000000000000000' };
/** Words standing at (0, 0) as their bottom middle, s metres a block, d deep. Runs of blocks in a row are one box. */
export function letters(p, text, s, d, mat, { gap = 1, space = 3 } = {}) {
  const g = grp(p), adv = [...text].map((c) => (c === ' ' ? space : c === '.' ? 2 : 5) + gap), w = adv.reduce((a, b) => a + b, 0) - gap; let x = -w / 2;
  [...text].forEach((c, i) => { const f = F[c]; if (!f) throw new Error(`wip: no letter ${c}`); const off = c === '.' ? 1 : 0;
    for (let r = 0; r < 7; r++) for (let a = 0; a < 5; a++) if (f[r * 5 + a] === '1') { let b = a; while (b < 4 && f[r * 5 + b + 1] === '1') b++; bx(g, mat, (b - a + 1) * s, s, d, (x + (a - off) + (b - a + 1) / 2) * s, (6.5 - r) * s, 0); a = b; }
    x += adv[i]; });
  g.userData.w = w * s; return g;
}
/** A flat board with lines of pixel letters on it, its bottom middle at the group's origin. */
export function board(p, lines, s, { mat = M('board'), ink = M('ink'), pad = 2.5, edge = null, depth = 0.08 } = {}) {
  const g = grp(p), rows = lines.map((t) => letters(g, t, s, 0.02, ink)), w = Math.max(...rows.map((r) => r.userData.w)) + 2 * pad * s, h = (lines.length * 7 + (lines.length - 1) * 2.5 + 2 * pad) * s;
  rows.forEach((r, i) => { r.position.set(0, h - pad * s - 7 * s - i * 9.5 * s, depth / 2 + 0.01); r.traverse((q) => { q.castShadow = false; }); });
  bx(g, mat, w, h, depth, 0, h / 2, 0).receiveShadow = false; if (edge) bx(g, edge, w + 2 * s, h + 2 * s, depth * 0.6, 0, h / 2, -depth * 0.35); g.userData = { w, h }; return g;
}

// ---- critters: the finished drawings, unchanged, with things put on them
const ready = new WeakSet();
/** Its materials keep their own colours (the kit's `own`), as in the rooms; a flat one is brightened by what the kit takes off a critter. */
function claim(G) {
  G.traverse((q) => { if (!q.isMesh) return; q.castShadow = q.receiveShadow = true;
    for (const x of Array.isArray(q.material) ? q.material : [q.material]) { if (ready.has(x) || (x.userData.band !== undefined && !x.userData.critter)) continue; ready.add(x);
      Object.assign(x.userData, { band: PAL.band('critter'), prop: true, critter: true, own: true, flat: 0xffffff });
      if (x.isMeshBasicMaterial) { const had = Object.hasOwn(x, 'onBeforeCompile') ? x.onBeforeCompile : null; x.onBeforeCompile = (s, r) => { had?.call(x, s, r); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= 1.5;\n#include <opaque_fragment>'); }; x.needsUpdate = true; } }
    if (q.userData.mat !== undefined && q.userData.mat !== q.material) q.userData.mat = q.material; });
}
/** drawing: { make, secs } from the critter's own file. o: at, size (metres per drawing unit), yaw, phase (0..1), pace, hold (a moment it stays at),
 * hide [colours or test(mesh)], after(M, u). Returns { root, G, wear } ; wear(thing, [x, z], o) sets a thing on what is highest at x, z. */
export function critter(p, drawing, o = {}) {
  const m = drawing.make(), root = grp(p, ...(o.at ?? [0, 0, 0])), k = o.size ?? 1; root.rotation.y = o.yaw ?? 0; root.userData.critter = true; root.scale.setScalar(k); root.add(m.G);
  const at = (t) => (o.hold ?? (((t * (o.pace ?? 1)) / drawing.secs + (o.phase ?? 0)) % 1 + 1) % 1);
  const pose = (t) => { const u = at(t), h = m.G.parent; m.G.parent = null; m.G.updateMatrixWorld(true); m.tick(u); o.after?.(m, u); m.G.parent = h; claim(m.G); }; // posed alone: some work their ropes out in the world
  if (o.hide) { pose(0); m.G.traverse((q) => { if (q.isMesh && (typeof o.hide === 'function' ? o.hide(q) : o.hide.includes('#' + q.material.color?.getHexString()))) q.layers.disableAll(), (q.userData.gone = true); }); }
  pose(0);
  const wear = (thing, [x, z], { u = 0, tilt = 0, turn = 0, lean = 0, size = 1, sink = 0, top = 9, on = null } = {}) => {
    m.G.parent = null; m.tick(u); m.G.updateMatrixWorld(true);
    const hits = new THREE.Raycaster(new THREE.Vector3(x, top, z), new THREE.Vector3(0, -1, 0)).intersectObject(m.G, true).filter((q) => q.object.visible && !q.object.userData.gone && (!on || '#' + q.object.material.color.getHexString() === on));
    if (!hits[0]) throw new Error(`wip: nothing under the hat at ${x}, ${z}`);
    const holder = hits[0].object.parent, spot = new THREE.Object3D(); spot.position.copy(hits[0].point); spot.position.y -= sink; spot.rotation.set(lean, turn, tilt, 'YXZ'); spot.scale.setScalar(size); spot.updateMatrix();
    thing.matrix.copy(holder.matrixWorld).invert().multiply(spot.matrix); thing.matrix.decompose(thing.position, thing.quaternion, thing.scale); holder.add(thing); m.G.parent = root; return thing;
  };
  return { root, G: m.G, m, pose, wear, secs: drawing.secs };
}
/** A hard hat: a dome with a ridge, a brim and a peak to the front (z). Radius 1 = its dome. */
export function hat(name = 'hat') {
  const g = new THREE.Group(), mt = M(name), dome = put(g, new THREE.SphereGeometry(1, 14, 7, 0, TAU, 0, Math.PI / 2), mt, 0, 0.06, 0); dome.scale.y = 0.86;
  cyl(g, mt, 1.2, 1.16, 0.14, 0, 0.07, 0, 18); const pk = cyl(g, mt, 0.86, 0.82, 0.13, 0, 0.07, 0.62, 14); pk.scale.z = 0.95;
  const r = put(g, new THREE.TorusGeometry(0.98, 0.13, 6, 14, Math.PI), M(name, BANDS[name][2]), 0, 0.06, 0); r.rotation.y = Math.PI / 2; r.scale.y = 0.9; return g;
}

// ---- the screen
/** def: { scene(q) builds into q.scene and returns tick(t); shot(w, h) -> { fov, eye, look } }. */
export function mountStage(canvas, make, { reduced = false } = {}) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), g = canvas.getContext('2d'); let ran = 0, cut = null, w = 0, h = 0, tall = false, made = null;
  const nine = ['SP_PHONE', 'SP_STAGE', 'SP_NUDGE', 'SP_DOWN', 'SP_MASK_ONLY'], blank = new ImageData(1, 1);
  const build = () => { scene.clear(); made = make(scene, tall); };
  function resize(cw, ch, px = Math.max(2, Math.min(Math.round(ch / 270), Math.floor(cw / 240)))) { // the game's own pixel (src/render/cursor-geom.ts pixelScale)
    w = Math.ceil(cw / px); h = Math.ceil(ch / px); canvas.width = w; canvas.height = h; canvas.style.width = w * px + 'px'; canvas.style.height = h * px + 'px';
    const up = ch > cw; if (!made || up !== tall) { tall = up; build(); }
    const s = made.shot(w / h, tall); cam.fov = s.fov; cam.aspect = w / h; cam.near = 0.1; cam.far = 80; cam.position.set(...s.eye); cam.lookAt(...s.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cut = g.createImageData(w, h);
  }
  function frame(t) {
    if (!made) throw new Error('wip: resize() first'); const t0 = performance.now(); made.tick(reduced ? made.still ?? 0 : t);
    const had = nine.map((k) => globalThis[k]); for (const k of nine) globalThis[k] = undefined; globalThis.SP_PHONE = { camera: cam, w, h }; // the kit's way to draw a picture of any size
    try { Kit.frame(scene, cam, blank, { pal: PAL, fl: {}, s2: false, spread: 0.05, grain: 0.02, edge: 0.55, crease: 0.2, ao: 0.35 }); } finally { nine.forEach((k, i) => { globalThis[k] = had[i]; }); }
    cut.data.set(Kit.lastHi().data); g.putImageData(cut, 0, 0); ran = performance.now() - t0; return ran;
  }
  return { resize, frame, scene, cam, get made() { return made; }, dispose() { scene.traverse((q) => { q.geometry?.dispose(); q.shadow?.dispose?.(); }); scene.clear(); made = null; } };
}

// ---- what the three scenes share
/** One work lamp's pool of light on a dark floor, and a cool fill. */
export function lamps(scene, { at = [-5, 11, 9], to = [0, 0.5, 0], wide = 0.55, key = 5.2, fill = 1.5, map = 1024 } = {}) {
  scene.add(new THREE.AmbientLight('#8d95c0', fill)); const a = new THREE.SpotLight('#ffe9c8', key, 0, wide, 0.7, 0); a.position.set(...at); a.target.position.set(...to); a.castShadow = true; a.shadow.mapSize.set(map, map); a.shadow.bias = -0.0008; a.shadow.normalBias = 0.03; a.shadow.camera.near = 2; a.shadow.camera.far = 40;
  const b = new THREE.DirectionalLight('#7fa8ff', 0.9); b.position.set(6, 4, -5); scene.add(a, a.target, b, b.target); return a;
}
/** The lit floor: it fades to black all round (rx, rz metres), so that no edge of it shows. holes: [x0, x1, z0, z1] or null. */
export function pool(scene, { at = [0, 0], rx, rz, hole = null, colour = '#465072' }) {
  const map = Kit.canvasTex(128, (x, y) => { const d = Math.hypot((x - 63.5) / 63.5, (y - 63.5) / 63.5); return S(0, 1, 1 - d) ** 1.4; }); map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  const m = Kit.mat(PAL.band('floor'), colour, { map }), [cx, cz] = at, x0 = cx - rx, x1 = cx + rx, z0 = cz - rz, z1 = cz + rz;
  const piece = (a, b, c, d) => { const g = new THREE.PlaneGeometry(b - a, d - c); g.rotateX(-Math.PI / 2); g.translate((a + b) / 2, 0, (c + d) / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x0) / (2 * rx), (p.getZ(i) - z0) / (2 * rz)); const o = new THREE.Mesh(g, m); o.receiveShadow = true; scene.add(o); };
  if (!hole) return piece(x0, x1, z0, z1); const [a, b, c, d] = hole; piece(x0, a, z0, z1); piece(b, x1, z0, z1); piece(a, b, z0, c); piece(a, b, d, z1);
}
/** A camera that keeps a box w by h round `look` in sight on any screen. */
export const fit = ({ look, w, h, yaw = 0, pitch = 0, fov = 20 }, aspect) => { const d = Math.max(h, w / aspect) / 2 / Math.tan((fov * Math.PI) / 360), c = Math.cos(pitch); return { fov, look, eye: [look[0] + d * Math.sin(yaw) * c, look[1] + d * Math.sin(pitch), look[2] + d * Math.cos(yaw) * c] }; };
export const mixHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
