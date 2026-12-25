// slot.sh node dive/cost.mjs <room...>: what one picture costs, part by part, at the game's size on a 1440 x 900 screen (480 wide)
import { open } from './cdp.mjs'; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const id of process.argv.slice(2)) { const B = await open('/dev/null', true); await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await B.send('Page.navigate', { url: `http://127.0.0.1:5198/.lavish/fidelity/layer-${id}.html` }); for (let i = 0; i < 600 && !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) await wait(100);
  console.log(id, await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50)); SP_PLAYER.showDay(1, false);
    const L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 }, T = {}, add = (k, d) => { (T[k] ??= []).push(d); }; const G = WebGL2RenderingContext.prototype, rp = G.readPixels; let gl;
    G.readPixels = function (...a) { gl = this; const t = performance.now(); const r = rp.apply(this, a); this._w = (this._w ?? 0) + performance.now() - t; return r; };
    const de = G.drawElements, da = G.drawArrays; let n = 0; G.drawElements = function (...a) { n++; return de.apply(this, a); }; G.drawArrays = function (...a) { n++; return da.apply(this, a); }; let di = 0; for (const k of ['drawElementsInstanced', 'drawArraysInstanced']) { const f = G[k]; G[k] = function (...a) { di++; return f.apply(this, a); }; }
    const s0 = performance.now() / 1000; for (let i = 0; i < 12; i++) { L.paintHi(s0 + i / 24, 480, o); await new Promise((r) => setTimeout(r, 30)); }
    for (let i = 0; i < 40; i++) { if (gl) gl._w = 0; n = di = 0; const t = performance.now(); L.paintHi(s0 + (12 + i) / 24, 480, o); const d = performance.now() - t; add('all', d); add('readback wait', gl._w); add('script', d - gl._w); add('draws', n + di); await new Promise((r) => setTimeout(r, 41)); }
    const med = (a) => a.sort((x, y) => x - y)[a.length >> 1].toFixed(1); const e = gl.getExtension('WEBGL_debug_renderer_info'); return Object.entries(T).map(([k, a]) => k + ' ' + med(a)).join(', ') + ' | ' + gl.getParameter(e.UNMASKED_RENDERER_WEBGL); })()`)); await B.close(); }
process.exit();
