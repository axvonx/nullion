// The WIP screens' shared base: draws one scene with the rooms' own kit (three/kit.js: its pixels, 1 px edges and colour bands) and puts critters,
// hard hats, boards and pixel letters into it. x right, y up, z toward the eye here (three's own axes; the kit's `box` helpers are not used).
import * as Kit from '/Users/axvon/nullion/.lavish/fidelity/three/kit.js';
export const { THREE } = Kit;
const { ramp } = Kit;
export const TAU = Math.PI * 2, S = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

// ---- colours: each thing's band, dark to light
export const TIERS = ['off-by-one', 'womm', 'npe', 'leak', 'race', 'heisenbug', 'bitflip'];
export const VOID = '#14121b'; // the menu's own background: these pixels are left clear
const BANDS = {
  void: [VOID, VOID, VOID],
  'off-by-one': ['#35303a', '#c9c4b4', '#fffdf0'], womm: ['#4a240c', '#ff9f43', '#ffe6a8'], npe: ['#1c2458', '#8fb7ff', '#eef6ff'], leak: ['#0c3048', '#5fd3e0', '#eaffff'], race: ['#2e1650', '#c58bff', '#f6e8ff'], heisenbug: ['#501040', '#ff6ad5', '#ffe4f7'], bitflip: null,
  wood: ['#1c0f12', '#8a5236', '#e8b27a'], hole: ['#06050a', '#3a2c34', '#b08a68'], steel: ['#0a0d18', '#46527a', '#b9c6ea'], paper: ['#5a4a3a', '#e6d9b8', '#fffbe8'], ink: ['#08080e', '#1c1c2c', '#4a4a66'], dark: ['#0a090f', '#2c2838', '#5a546c'],
  grass: ['#0c2a14', '#3f9a38', '#b4e86a'], lib: ['#2a0408', '#a01c18', '#ff8a3c'], night: ['#0c1020', '#3a4668', '#ff9c3c'], rust: ['#1c0a08', '#8a3a20', '#f08a48'], drv: ['#16140f', '#6e6650', '#e0c070'], pcb: ['#03180c', '#148a44', '#8cffa8'], blue: ['#081c40', '#3a7ad0', '#d4ecff'], grey: ['#0c0c0e', '#6c6c72', '#e8e8ea'], mono: ['#000000', '#b8b8bc', '#ffffff'],
  wall: ['#0f0b18', '#33284a', '#5f5080'], alcove: ['#080d1c', '#22345c', '#4a6898'], floor: ['#0a0912', '#272236', '#4a4260'], board: ['#03140c', '#0f4a30', '#3c9a68'], cream: ['#5c5148', '#e4dccb', '#fffdf4'],
  glow: ['#ffb84a', '#ffe28a', '#fffbe0'], red: ['#4a0c10', '#d83a30', '#ffb090'], critter: ['#0b0c12', '#808080', '#ffffff'],
};
export const PAL = Kit.palette(Object.entries(BANDS).map(([name, r]) => ({ name, ramps: [r ? ramp(...r) : ['#3a1a08', '#7a4410', '#b87818', '#e8b02c', '#ffe25a', '#fff4a8', '#ffffff']], cool: name === 'steel' })));
export const MID = (n) => (n === 'bitflip' ? '#f2c038' : BANDS[n][1]);
const mats = new Map();
/** A material of a band at a colour. o: glow, map, shine, side ('front' | 'back' | both). */
export function M(name, colour = MID(name), o = {}) {
  const k = [name, colour, o.glow, o.map?.uuid, o.shine, o.side].join(); if (mats.has(k)) return mats.get(k);
  const m = Kit.mat(PAL.band(name), o.glow ? '#000000' : colour, { side: { front: THREE.FrontSide, back: THREE.BackSide }[o.side] ?? THREE.DoubleSide, map: o.map, ...(o.shine ? { phong: true, shininess: o.shine, specular: 0x8a8a8a } : {}) }); if (o.glow) m.emissive = new THREE.Color(colour);
  mats.set(k, m); return m;
}
/** The same thing not earned yet: dark, its own light and shade kept. put(true) darkens every mesh of the group, put(false) gives the colours back. */
export function shade(group, keep = 0.42) {
  const list = [], hx = (v) => Math.round(255 * Math.min(1, v)).toString(16).padStart(2, '0');
  const dark = (m) => { const c = m.emissive?.getHex() ? m.emissive : m.color, l = Math.sqrt(0.3 * c.r + 0.59 * c.g + 0.11 * c.b); return M('dark', '#' + hx(0.1 + keep * l) + hx(0.1 + keep * l) + hx(0.14 + keep * l), { map: m.map }); };
  group.traverse((q) => { if (q.isMesh) list.push([q, q.material, Array.isArray(q.material) ? q.material.map(dark) : dark(q.material)]); });
  return (on) => { for (const [q, a, b] of list) q.material = q.userData.mat = on ? b : a; };
}
const solid = (o) => { o.castShadow = o.receiveShadow = true; return o; };
const put = (p, geo, mat, x, y, z) => { const o = solid(new THREE.Mesh(geo, mat)); o.position.set(x, y, z); p.add(o); return o; };
export const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export const bx = (p, mat, w, h, d, x, y, z) => put(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z);
export const cyl = (p, mat, r0, r1, h, x, y, z, n = 16) => put(p, new THREE.CylinderGeometry(r1, r0, h, n), mat, x, y, z);
export function rod(p, mat, a, b, r) { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), o = put(p, new THREE.CylinderGeometry(r, r, d.length(), 8), mat, 0, 0, 0); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; }

// ---- pixel letters, five by seven, as little blocks
const F = { A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110', C: '01110100011000010000100001000101110', D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000', G: '01110100011000010111100011000101110', H: '10001100011000111111100011000110001', I: '11111001000010000100001000010011111', J: '00111000100001000010000101001001100', K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111', M: '10001110111010110101100011000110001', N: '10001110011010110011100011000110001', O: '01110100011000110001100011000101110', P: '11110100011000111110100001000010000', Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001', S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100', U: '10001100011000110001100011000101110', V: '10001100011000110001100010101000100', W: '10001100011000110101101011010101010', X: '10001100010101000100010101000110001', Y: '10001100010101000100001000010000100', Z: '11111000010001000100010001000011111', '.': '00000000000000000000000000110001100', '0': '01110100011001110101110011000101110', '1': '00100011000010000100001000010001110', '3': '11111000100010000010000011000101110', '7': '11111000010001000100010000100001000', ' ': '0'.repeat(35), "'": '00100001000100000000000000000000000' };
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
// ---- light of its own: the kit matches every pixel to its thing's own few colours, so a red lamp on a green board would come out green. What the lamps
// (userData.lamp) light is therefore drawn once more by three.js alone, with real metal and lacquer, and added to the kit's picture in a few dithered steps.
const LAMP = 1, REST = 2, STEPS = 9, stuff = new WeakMap(), METAL = { steel: 1, bitflip: 1, drv: 1 }, BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16), NAME = Object.keys(BANDS), WHITE = new THREE.Color('#ffffff');
const real = (m, cur) => { const k = cur ? 'cur' : 'any', had = stuff.get(m) ?? stuff.set(m, {}).get(m); if (had[k]) return had[k]; const name = NAME.find((n) => PAL.band(n) === m.userData.band), glow = m.emissive.getHex() !== 0, metal = METAL[name], board = name === 'board';
  const map = m.map ?? null; return (had[k] = new THREE.ShaderMaterial({ side: m.side, vertexShader: LAMP_VS, fragmentShader: LAMP_FS, uniforms: { ...LAMPS, map: { value: map ?? PLAIN }, uvT: { value: map ? (map.updateMatrix(), map.matrix) : new THREE.Matrix3() }, tint: { value: glow ? new THREE.Color(0, 0, 0) : m.color.clone().lerp(WHITE, board ? 0.2 : metal ? 0.4 : 0.12).multiplyScalar(cur ? 0.28 : 1) }, metal: { value: glow ? 1 : metal ? 0.65 : 0 }, rough: { value: glow ? 1 : metal ? 0.38 : board ? 0.34 : 0.7 } } })); };
// one shader for everything the lamps light, with three.js's own sums for a standard material under point lights (its MeshStandardMaterial builds every lamp into the shader: a second to compile, and slow); it goes through the lit lamps only
const MOST = 160, PLAIN = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); PLAIN.needsUpdate = true;
const LAMPS = { n: { value: 0 }, at: { value: Array.from({ length: MOST }, () => new THREE.Vector4()) }, lit: { value: Array.from({ length: MOST }, () => new THREE.Vector3()) } };
const LAMP_VS = `uniform mat3 uvT; varying vec3 vP, vN; varying vec2 vU; void main() { vU = (uvT * vec3(uv, 1.0)).xy; vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`;
const LAMP_FS = `uniform sampler2D map; uniform vec3 tint; uniform float metal, rough; uniform int n; uniform vec4 at[${MOST}]; uniform vec3 lit[${MOST}]; varying vec3 vP, vN; varying vec2 vU;
void main() { vec3 c = tint * texture2D(map, vU).rgb, N = normalize(vN), V = normalize(cameraPosition - vP), sum = vec3(0.0); if (!gl_FrontFacing) N = -N; vec3 dif = c * (1.0 - metal) / 3.14159, F0 = mix(vec3(0.04), c, metal); float a = rough * rough, a2 = a * a, NV = clamp(dot(N, V), 0.0, 1.0);
  for (int i = 0; i < n; i++) { vec3 L = at[i].xyz - vP; float d2 = dot(L, L), far = at[i].w; if (d2 > far * far) continue; float d = sqrt(d2); L /= d; float NL = dot(N, L); if (NL <= 0.0) continue;
    float w = d2 / (far * far); w = clamp(1.0 - w * w, 0.0, 1.0); vec3 H = normalize(L + V); float NH = clamp(dot(N, H), 0.0, 1.0), VH = clamp(dot(V, H), 0.0, 1.0), q = NH * NH * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159 * q * q), G = 0.5 / max(NL * sqrt(a2 + (1.0 - a2) * NV * NV) + NV * sqrt(a2 + (1.0 - a2) * NL * NL), 1e-6), f = exp2((-5.55473 * VH - 6.98316) * VH); vec3 F = F0 * (1.0 - f) + f;
    sum += lit[i] * (w * w * NL / max(d2, 0.01)) * (dif + F * D * G); }
  gl_FragColor = vec4(sum, 1.0); }`;
const toLin = Float32Array.from({ length: 256 }, (_, i) => new THREE.Color().setRGB(i / 255, 0, 0, THREE.SRGBColorSpace).r), toS = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
function lampLight(scene, cam, w, h, d, keep) { const r = Kit.renderer(); if (!keep.rt) { keep.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter }); keep.buf = new Uint16Array(w * h * 4); keep.scene = new THREE.Scene(); keep.scene.children = scene.children; keep.scene.matrixWorldAutoUpdate = false; }
  if (!keep.lamps) { keep.lamps = []; scene.traverse((q) => { if (q.userData.lamp) keep.lamps.push(q); }); } const list = []; scene.traverseVisible((m) => { if (m.isMesh) list.push([m, m.material]); }); for (const [m, a] of list) { const cur = !!m.userData.cursor; m.material = Array.isArray(a) ? a.map((x) => real(x, cur)) : real(a, cur); }
  let on = 0; for (const l of keep.lamps) if (l.intensity > 0) { if (on === MOST) throw new Error(`more than ${MOST} lamps lit`); const m = l.matrixWorld.elements; LAMPS.at.value[on].set(m[12], m[13], m[14], l.distance); LAMPS.lit.value[on++].set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.intensity); } LAMPS.n.value = on; if (!on) return; cam.layers.set(0); r.setRenderTarget(keep.rt); r.setClearColor(0x000000, 1); try { r.render(keep.scene, cam); r.readRenderTargetPixels(keep.rt, 0, 0, w, h, keep.buf); } finally { r.setRenderTarget(null); cam.layers.set(0); cam.layers.enable(REST); for (const [m, a] of list) m.material = a; }
  const b = keep.buf; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = ((h - 1 - y) * w + x) * 4, o = (y * w + x) * 4, r0 = HALF[b[s]], g0 = HALF[b[s + 1]], b0 = HALF[b[s + 2]], top = Math.max(r0, g0, b0); if (top < 0.002) continue;
    const e = Math.min(1, Math.sqrt(top / (1 + top * 1.7))), n = Math.floor(e * STEPS + BAY[(y & 3) * 4 + (x & 3)]) / STEPS; if (!n) continue; const k = 1 - 0.45 * n, a = (n * n) / 12, z = 12 / top;
    d[o] = SRGB[Math.min(4095, ((toLin[d[o]] * k + a * Math.round(r0 * z)) * 4095 + 0.5) | 0)]; d[o + 1] = SRGB[Math.min(4095, ((toLin[d[o + 1]] * k + a * Math.round(g0 * z)) * 4095 + 0.5) | 0)]; d[o + 2] = SRGB[Math.min(4095, ((toLin[d[o + 2]] * k + a * Math.round(b0 * z)) * 4095 + 0.5) | 0)]; } }
const HALF = Float32Array.from({ length: 65536 }, (_, i) => { const v = THREE.DataUtils.fromHalfFloat(i); return v > 0 && v < 1e5 ? v : 0; }), SRGB = Uint8Array.from({ length: 4096 }, (_, i) => Math.round(255 * toS(i / 4095)));
// ---- the picture
export function mountStage(canvas, make) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), g = canvas.getContext('2d'), blank = new ImageData(1, 1), vd = Kit.hx(VOID); let w, h, px, made, keep = {};
  return { cam, scene, get made() { return made; },
    resize(cw, ch, p) { px = p; w = Math.floor(cw / px); h = Math.floor(ch / px); canvas.width = w; canvas.height = h; canvas.style.width = w * px + 'px'; canvas.style.height = h * px + 'px'; scene.clear(); made = make(scene); keep.rt?.dispose(); keep = {}; if (made.lamps) { scene.traverse((q) => { if (q.isLight) q.layers.set(q.userData.lamp ? LAMP : REST); }); cam.layers.set(0); cam.layers.enable(REST); }
      const s = made.shot(w / h); cam.fov = s.fov; cam.aspect = w / h; cam.near = 4; cam.far = 900; cam.position.set(...s.eye); cam.lookAt(...s.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); },
    frame(t, es) { made.tick(t, es); globalThis.SP_PHONE = { camera: cam, w, h };
      try { Kit.frame(scene, cam, blank, { pal: PAL, fl: {}, s2: false, spread: 0.05, grain: 0.02, edge: 0.6, crease: 0.22, ao: 0.4 }); } finally { globalThis.SP_PHONE = undefined; }
      const im = (this.im = g.createImageData(w, h)), d = im.data; d.set(Kit.lastHi().data); if (made.lamps) lampLight(scene, cam, w, h, d, keep); for (let i = 0; i < d.length; i += 4) if (d[i] === vd[0] && d[i + 1] === vd[1] && d[i + 2] === vd[2]) d[i + 3] = 0; g.putImageData(im, 0, 0); },
    where(p) { const v = new THREE.Vector3(...p).project(cam); return [((v.x + 1) / 2) * w * px, ((1 - v.y) / 2) * h * px]; } };
}

// ---- what the three scenes share
/** A camera that keeps a box w by h round `look` in sight on any screen. */
export const fit = ({ look, w, h, yaw = 0, pitch = 0, fov: fv = 20 }, aspect) => { const fov = fv * Math.min(1, 1.3 / aspect), d = Math.max(h, w / aspect) / 2 / Math.tan((fov * Math.PI) / 360), c = Math.cos(pitch); return { fov, look, eye: [look[0] + d * Math.sin(yaw) * c, look[1] + d * Math.sin(pitch), look[2] + d * Math.cos(yaw) * c] }; };
export const mixHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

export const { canvasTex, tnoise, hash2 } = Kit, KT = Kit.tex;
export const ext = (shape, d, o = {}) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: !!o.bevel, bevelSize: o.bevel ?? 0, bevelThickness: o.bevel ?? 0, bevelSegments: 1, curveSegments: o.seg ?? 14 });
export const add = (p, geo, mat, x = 0, y = 0, z = 0) => put(p, geo, mat, x, y, z);
export const poly = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
export const clamp = (v) => Math.min(1, Math.max(0, v));
/** A thing falling in: height above its place at e seconds (it lands at `land`, then two small bounces). */
export function drop(e, land, from) { if (e < 0) return from; if (e < land) return from * (1 - (e / land) ** 2); const u = e - land; return u < 0.16 ? 0.22 * Math.sin((u / 0.16) * Math.PI) : u < 0.26 ? 0.07 * Math.sin(((u - 0.16) / 0.1) * Math.PI) : 0; }
/** The game's own cursor (src/render/sprites.ts), solid: its tip at 0, 0, one unit tall, facing z. */
export const arrowShape = () => poly([[0, 0], [0, -0.86], [0.19, -0.66], [0.36, -1.06], [0.55, -0.98], [0.4, -0.6], [0.7, -0.6]]);
export function arrow(p, mat, d = 0.26) { const o = add(p, ext(arrowShape(), d, { bevel: 0.025 }), mat, 0, 0, -d / 2); return o; }
