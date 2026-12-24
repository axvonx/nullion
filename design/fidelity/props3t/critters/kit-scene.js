// ideas/lib/kit.js as it is for a critter inside a set piece: the same helpers (copied, so the drawings come out the same), the page's own three.js.
// Written from ideas/lib/kit.js; its renderer stays behind (props3t-critters.js draws).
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
