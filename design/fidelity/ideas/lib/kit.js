// Sketch kit for the critter ideas: helpers to build a rough model, and the renderer (24-frame loop, 8-angle turn).
// Shapes and one motion only, not game models. Do not edit: shared by ten agents. Usage: ideas/lib/README.md
export * as THREE from '../../three/three.module.min.js';
import * as THREE from '../../three/three.module.min.js';
export const W = 150, H = 120, TAU = Math.PI * 2, { sin, cos, max, min, floor } = Math, S = (a, b, v) => { const k = min(1, max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const ramp = new THREE.DataTexture(new Uint8Array([90, 150, 215, 255]), 4, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const mc = new Map();
export const m = (c) => { if (!mc.has(c)) mc.set(c, new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, side: THREE.DoubleSide })); return mc.get(c); };
export const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p?.add(g); return g; };
export const add = (p, geo, c, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m(c)); o.position.set(x, y, z); p.add(o); return o; };
export const ball = (p, c, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = add(p, new THREE.SphereGeometry(r, 16, 12), c, x, y, z); o.scale.set(sx, sy, sz); return o; };
export const bx = (p, c, w, h, d, x, y, z) => add(p, new THREE.BoxGeometry(w, h, d), c, x, y, z);
export const rod = (p, c, a, b, r, r2 = r) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), o = add(p, new THREE.CylinderGeometry(r2, r, d.length(), 8), c); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; };
export const tube = (p, c, pts, r) => add(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 20, r, 6), c);
export const INK = '#0b0c12', PALE = '#efe9d6';


// MODELS[id] = [make, half, cy, flat]: make() returns { G, tick(u) } with u 0..1 round the loop; half = half the picture's height in
// model units; cy = the height the camera looks at; flat = 1 for a thing on a wall (the picture plane), seen nearly from the front.
export const MODELS = {};
export const sketch = (id, make, half = 0.95, cy = 0.5, flat = 0) => { if (MODELS[id]) throw new Error('two sketches called ' + id); MODELS[id] = [make, half, cy, flat]; };
const R = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); R.setSize(W, H); R.setClearColor(0, 0);
function shot(o, half, cy, yaw, pitch) { // orthographic: `half` is half the picture's height in model units
  const s = new THREE.Scene(); s.add(o, new THREE.AmbientLight('#8d95c0', 0.9)); const key = new THREE.DirectionalLight('#fff2dc', 2.6); key.position.set(2, 4, 3.5); s.add(key); const rim = new THREE.DirectionalLight('#7fa8ff', 0.7); rim.position.set(-3, 2, -2); s.add(rim);
  const c = new THREE.OrthographicCamera(-half * W / H, half * W / H, half, -half, 0.1, 50), d = 12; c.position.set(d * sin(yaw) * cos(pitch), cy + d * sin(pitch), d * cos(yaw) * cos(pitch)); c.lookAt(0, cy, 0); R.render(s, c);
  const k = document.createElement('canvas'); k.width = W; k.height = H; const g = k.getContext('2d'); g.drawImage(R.domElement, 0, 0); const im = g.getImageData(0, 0, W, H), src = im.data.slice(); // the game's 1 px dark outline
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (src[i + 3] > 127) { im.data[i + 3] = 255; continue; } const hit = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < W && Y < H && src[(Y * W + X) * 4 + 3] > 127; }); im.data.set(hit ? [7, 8, 14, 255] : [0, 0, 0, 0], i); }
  g.putImageData(im, 0, 0); return k;
}
window.strip = (id, N, turn) => { const [mkm, half = 0.95, cy = 0.5, flat] = MODELS[id], M = mkm(), out = document.createElement('canvas'); out.width = W * N; out.height = H; const g = out.getContext('2d');
  for (let i = 0; i < N; i++) { M.tick(turn ? 0.2 : i / N); const yaw = flat ? (turn ? (i / (N - 1) - 0.5) * 2.2 : -0.25) : turn ? 0.6 + (i / N) * TAU : 0.55; g.drawImage(shot(M.G, half, cy, yaw, flat ? 0.12 : turn && i === N - 1 ? 1.2 : 0.32), i * W, 0); } return out.toDataURL('image/png'); };
window.IDS = () => Object.keys(MODELS); window.SP_BUILD_ALL = () => 1;
