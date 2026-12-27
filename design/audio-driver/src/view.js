// Draws the blob the way the game's critters are drawn: game pixels, four steps of light, one dark outline. Any size.
import { THREE } from '../../fidelity/ideas/lib/kit.js';
const { sin, cos } = Math, HALF = 1.03, CY = 0.83;
export function viewer() {
  const R = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); R.setClearColor(0, 0); const s = new THREE.Scene(), key = new THREE.DirectionalLight('#fff2dc', 2.6), rim = new THREE.DirectionalLight('#7fa8ff', 0.7); key.position.set(2, 4, 3.5); rim.position.set(-3, 2, -2); s.add(new THREE.AmbientLight('#8d95c0', 0.9), key, rim);
  const c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50), yaw = 0.55, pitch = 0.32, d = 12; c.position.set(d * sin(yaw) * cos(pitch), CY + d * sin(pitch), d * cos(yaw) * cos(pitch)); c.lookAt(0, CY, 0); const k = document.createElement('canvas'), g = k.getContext('2d', { willReadFrequently: true }); let on = null;
  return (model, W, H) => { if (on !== model) { if (on) s.remove(on); s.add((on = model)); } if (k.width !== W || k.height !== H) { k.width = W; k.height = H; R.setSize(W, H, false); c.left = (-HALF * W) / H; c.right = -c.left; c.top = HALF; c.bottom = -HALF; c.updateProjectionMatrix(); }
    R.render(s, c); g.clearRect(0, 0, W, H); g.drawImage(R.domElement, 0, 0); const im = g.getImageData(0, 0, W, H), D = im.data, n = W * H, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = D[i * 4 + 3] > 127 ? 1 : 0;
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const j = i * 4; if (a[i]) { D[j + 3] = 255; continue; } if ((x && a[i - 1]) || (x < W - 1 && a[i + 1]) || (y && a[i - W]) || (y < H - 1 && a[i + W])) { D[j] = 7; D[j + 1] = 8; D[j + 2] = 14; D[j + 3] = 255; } else D[j + 3] = 0; }
    g.putImageData(im, 0, 0); return k; };
}
