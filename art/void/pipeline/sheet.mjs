// Render every language's character sheet cells from samples/h-languages.html in a headless Chrome on CDP port
// 9341 (launch it with --mute-audio). Usage: node blender/sheet.mjs <page url> <out dir>
// Writes <out>/<lang>/<vid>-<angle>.png and <out>/cells.json; blender/sheet.py lays them out.
import fs from 'node:fs';
const [url, out] = process.argv.slice(2);
if (!url || !out) throw new Error('usage: node sheet.mjs <url> <out dir>');
const list = await (await fetch('http://127.0.0.1:9341/json/list')).json();
const t = list.find((x) => x.type === 'page'); if (!t) throw new Error('no page on CDP 9341');
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600)); return r.result.result.value; };
await send('Emulation.setDeviceMetricsOverride', { width: 900, height: 760, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url }); await new Promise((r) => setTimeout(r, 1500));
for (let i = 0; i < 60 && !(await ev('!!window.__h')); i++) await new Promise((r) => setTimeout(r, 500));
if (!(await ev('!!window.__h'))) throw new Error('the viewer never exposed window.__h in 30 s: it failed to load (check its console)');
// S1..S7: the order of the legend; a cell's shading is fixed by (character, angle), so every language uses the same one there
const SH = ['cel', 'flat', 'soft', 'gooch', 'hatch', 'riso', 'dither', 'wood'];
const ANG = [['front', 0], ['three-quarter', 0.785], ['side', 1.571], ['back', 3.1416]];
const CH = ['reaper', 'nan', 'bot', 'cow'];
const langs = await ev('JSON.stringify(__h.rows.map((r) => ({ id: r.L.id, name: r.L.name, chars: r.chars, variants: r.variants })))').then(JSON.parse);
const cells = [];
for (const [li, L] of langs.entries()) {
  fs.mkdirSync(`${out}/${L.id}`, { recursive: true });
  for (const c of L.chars) for (const [vi, v] of L.variants[c].entries()) for (const [ai, [an, yaw]] of ANG.entries()) {
    const si = (CH.indexOf(c) * 4 + ai + vi * 2) % SH.length;
    const data = await ev(`__h.still(${li}, ${JSON.stringify(v.id)}, ${yaw}, ${JSON.stringify(SH[si])})`);
    const file = `${L.id}/${v.id}-${an}.png`;
    fs.writeFileSync(`${out}/${file}`, Buffer.from(data.split(',')[1], 'base64'));
    cells.push({ lang: L.id, name: L.name, char: c, vid: v.id, label: v.label, variant: vi, angle: an, s: si + 1, shade: SH[si], file });
  }
  console.log(L.id, cells.filter((x) => x.lang === L.id).length, 'cells');
}
fs.writeFileSync(`${out}/cells.json`, JSON.stringify(cells, null, 1));
ws.close();
