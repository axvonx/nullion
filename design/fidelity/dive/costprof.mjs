// slot.sh node dive/costprof.mjs <room...>: which functions a picture's time goes to (self time, ms per picture), and draws by pass
import { open } from './cdp.mjs'; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const id of process.argv.slice(2)) { const B = await open('/dev/null', true); await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await B.send('Page.navigate', { url: `http://127.0.0.1:5198/.lavish/fidelity/layer-${id}.html` }); for (let i = 0; i < 600 && !(await B.ev('!!window.SP_READY').catch(() => 0)); i++) await wait(100);
  await B.ev(`(async () => { SP_FULL_ON = true; SP_BUILD_ALL(); for (let i = 0; i < 400 && !window.SP_FINE; i++) await new Promise((r) => setTimeout(r, 50)); SP_PLAYER.showDay(1, false); window.go = async (n) => { const L = SP_LAYERS['${id}'], o = { ...SP_FULL.get(), px: 4, outline: 1 }; for (let i = 0; i < n; i++) { L.paintHi(performance.now() / 1000, 480, o); await new Promise((r) => setTimeout(r, 5)); } }; await go(12); })()`);
  await B.send('Profiler.enable'); await B.send('Profiler.setSamplingInterval', { interval: 200 }); await B.send('Profiler.start'); await B.ev('go(50)'); const { profile: p } = (await B.send('Profiler.stop')).result;
  const by = new Map(p.nodes.map((n) => [n.id, n])), self = new Map(), par = new Map(); for (const n of p.nodes) for (const c of n.children ?? []) par.set(c, n.id); const dt = p.timeDeltas;
  const tot = new Map(); p.samples.forEach((s, i) => { const n = by.get(s), k = `${n.callFrame.functionName || '(anon)'}:${n.callFrame.lineNumber}`; self.set(k, (self.get(k) ?? 0) + dt[i] / 1000); const seen = new Set(); for (let q = s; q; q = par.get(q)) { const m = by.get(q), kk = `${m.callFrame.functionName || '(anon)'}:${m.callFrame.lineNumber}`; if (!seen.has(kk)) { seen.add(kk); tot.set(kk, (tot.get(kk) ?? 0) + dt[i] / 1000); } } });
  const top = (m, n) => [...m].filter(([k]) => !/^\((idle|program|root)/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ${(v / 50).toFixed(1)}`).join(', ');
  console.log(`== ${id}\nself: ${top(self, 22)}\ntotal: ${top(tot, 34)}`);
  console.log(await B.ev(`(() => { const s = new Set(); let out = {}; const T = T3 => 0; return ''; })()`)); await B.close(); }
process.exit();
