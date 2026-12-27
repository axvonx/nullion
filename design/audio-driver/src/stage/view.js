// Draws the stage in game pixels: a real lens, flat steps of light, one dark outline round everything.
import { THREE } from '../../../fidelity/ideas/lib/kit.js';
export function viewer() {
  const R = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); R.setClearColor(0, 0); const s = new THREE.Scene(), key = new THREE.DirectionalLight('#fff2dc', 2.4), rim = new THREE.DirectionalLight('#7fa8ff', 1.1); key.position.set(-2, 4, 4); rim.position.set(3, 2.5, -2); const amb = new THREE.AmbientLight('#8d95c0', 1.0); s.add(amb, key, rim);
  const c = new THREE.PerspectiveCamera(30, 1, 0.1, 60), k = document.createElement('canvas'), g = k.getContext('2d', { willReadFrequently: true }); let on = null;
  return (model, W, H, yaw = 0.42, pitch = 0.2, zoom = 1) => { if (on !== model) { if (on) s.remove(on); s.add((on = model)); } if (k.width !== W || k.height !== H) { k.width = W; k.height = H; R.setSize(W, H, false); } const d = 6.5 / zoom; c.aspect = W / H; c.position.set(d * Math.sin(yaw) * Math.cos(pitch), 1.28 + d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch)); c.lookAt(0, 1.24, 0); c.updateProjectionMatrix();
    const L = model.userData.light; if (L) { key.color.set(L.white ? '#ffffff' : L.key[0]); key.intensity = L.key[1] * L.hit * 1.35; rim.color.set(L.rim[0]); rim.intensity = L.rim[1] * 1.4; amb.color.set(L.amb[0]); amb.intensity = L.amb[1]; }
    R.render(s, c); g.clearRect(0, 0, W, H); g.drawImage(R.domElement, 0, 0); const im = g.getImageData(0, 0, W, H), D = im.data, n = W * H, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = D[i * 4 + 3] > 150 ? 1 : 0;
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const j = i * 4; if (a[i]) { D[j + 3] = 255; continue; } if (D[j + 3] > 6) continue; if ((x && a[i - 1]) || (x < W - 1 && a[i + 1]) || (y && a[i - W]) || (y < H - 1 && a[i + W])) { D[j] = 7; D[j + 1] = 8; D[j + 2] = 14; D[j + 3] = 255; } else D[j + 3] = 0; }
    g.putImageData(im, 0, 0); return k; };
}
