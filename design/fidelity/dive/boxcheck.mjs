// slot.sh node dive/boxcheck.mjs <rooms, by comma>: is everybody's box (what the pointer hits, and what the marks are sized by) as large as they look? Shows three days of each layer-<id>.html
// and then everybody on its roster alone, nine moments each, and fails on a critter whose box is over half the picture's width (the Audio Driver's stage aside: 0.95), and on one that never came out.
// It also names whose box the parts shrunk to nothing would have stretched (boxOf in props3t-kit.js): the Bounce frog's ran out of the picture (2026-12-27). PORT: a file server on the repo (5198).
import { open } from './cdp.mjs';
const [ids] = process.argv.slice(2), port = process.env.PORT ?? 5198, wait = (ms) => new Promise((r) => setTimeout(r, ms)), WIDE = { 'audio-driver-drivers': 0.95 }; let bad = 0;
const B = await open('/dev/null', true);
for (const id of ids.split(',')) {
  await B.send('Page.navigate', { url: `http://127.0.0.1:${port}/.lavish/fidelity/layer-${id}.html?game` }); await wait(300);
  let ready = false; for (let i = 0; i < 600 && !ready; i++) { ready = await B.ev(`!!window.SP_READY && !!window.SP_LAYERS?.['${id}']`).catch(() => false); await wait(100); }
  if (!ready) { console.log(`${id}: FAIL, its page never got ready`); bad++; continue; }
  const R = JSON.parse(await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 600 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50));
    const real = performance.now.bind(performance), L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 }, want = new Set((SP_ROSTER['${id}'] ?? []).map((c) => c.k ?? c)), seen = {}, old = {}; let t = 20, day = 32;
    const pic = async (t) => { performance.now = () => t * 1000; let j; try { j = L.begin('hi', t, 570, 323, o); } finally { performance.now = real; } while (!j.ready()) await new Promise((r) => setTimeout(r, 1)); j.finish(); };
    const was = (THREE, o) => { const b = new THREE.Box3(), q = new THREE.Box3(); o.traverseVisible((m) => { if (!m.isMesh) return; m.geometry.boundingBox ?? m.geometry.computeBoundingBox(); if (m.isInstancedMesh) { m.computeBoundingBox(); q.copy(m.boundingBox); } else q.copy(m.geometry.boundingBox); b.union(q.applyMatrix4(m.matrixWorld)); }); return b; },
      wide = (THREE, b, cam) => { let x0 = 1e9, x1 = -1e9; for (let c = 0; c < 8; c++) { const x = new THREE.Vector3(c & 1 ? b.max.x : b.min.x, c & 2 ? b.max.y : b.min.y, c & 4 ? b.max.z : b.min.z).project(cam).x; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } return (x1 - x0) / 2; };
    const at = (t, f) => { performance.now = () => t * 1000; try { return f(); } finally { performance.now = real; } };
    const look = async () => { await pic((t += 1.13)); const cam = Object.values(P3.cams)[0]; for (const [pid, b] of Object.entries(P3.boxes['${id}'])) { if (!b.critter) continue; seen[pid] ??= 0;
      for (const n of P3.sets['${id}'].items[pid].inst) { if (!n.pivot.visible) continue; const o = n.pivot.children[0], now = P3.boxOf(cam.K.THREE, o); if (now.isEmpty()) continue; // each of a flock by itself; nothing shows of some at times
        seen[pid] = Math.max(seen[pid], wide(cam.K.THREE, now, cam.camera)); old[pid] = Math.max(old[pid] ?? 0, wide(cam.K.THREE, was(cam.K.THREE, o), cam.camera)); } } };
    for (; day < 35; day++) { at(t, () => SP_PLAYER.showDay(day, false)); for (let k = 0; k < 4; k++) await look(); }
    for (const c of want) { at(t, () => SP_PLAYER.solo(c)); const e = SP_PLAYER.S.out.find((e) => e.asleep); if (e) at(t, () => SP_PLAYER.act(e.k, 'wake')); for (let k = 0; k < 9; k++) await look(); }
    return JSON.stringify({ seen, old, missing: [...want].filter((k) => !(k in seen)), errs: window.SP_ERRORS ?? [] }); })()`));
  const f = (o) => Object.entries(o).map(([k, w]) => `${k} ${(+w).toFixed(2)}`).join(', '), over = Object.entries(R.seen).filter(([k, w]) => w > (WIDE[k] ?? 0.5)), was = Object.fromEntries(Object.entries(R.old).filter(([k, w]) => w > R.seen[k] * 1.5 + 0.05));
  if (over.length || R.missing.length || R.errs.length) bad++;
  console.log(`${id}: ${over.length ? 'FAIL, too wide: ' + f(Object.fromEntries(over)) : 'ok'}; ${Object.keys(R.seen).length} seen, widest ${Math.max(0, ...Object.values(R.seen)).toFixed(2)}${R.missing.length ? '; FAIL, never out: ' + R.missing.join(', ') : ''}${Object.keys(was).length ? '; were stretched: ' + f(was) : ''}${R.errs.length ? '; errors ' + R.errs.slice(0, 2).join(' | ') : ''}`);
}
if (B.errs.length) { console.log('page errors', B.errs.slice(0, 2).join(' | ').slice(0, 600)); bad++; }
await B.close(); process.exit(bad ? 1 : 0);
