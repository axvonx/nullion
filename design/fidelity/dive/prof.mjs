// slot.sh node prof.mjs <rec run...>: CPU profile of a dive: what the long frames spend their time on
import fs from 'node:fs'; import { open } from './cdp.mjs';
const B = await open('/dev/null', true), wait = (ms) => new Promise((r) => setTimeout(r, ms));
await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }); await B.send('Page.navigate', { url: 'http://localhost:5199/?world=3d' });
for (let i = 0; i < 1200; i++) { await wait(100); if (await B.ev('!!window.world3d && world3d.rooms.size === 10 && [...world3d.rooms.values()].every((r) => r.warm)').catch(() => 0)) break; }
await B.send('Profiler.enable'); await B.send('Profiler.setSamplingInterval', { interval: 1000 }); await B.send('Profiler.start');
await B.ev(`(() => { world3d.scene.setTarget(6, true); setTimeout(() => world3d.scene.diveTo(14, 'heisenbug', 8, false), 1500); setTimeout(() => world3d.scene.diveTo(16, 'npe', 2, false), 4500); setTimeout(() => world3d.scene.setTarget(12, true), 7000); setTimeout(() => world3d.scene.diveTo(16, 'npe', 4, false), 7800); return 1; })()`);
await wait(10000); const p = (await B.send('Profiler.stop')).result.profile; const self = {}, byId = new Map(p.nodes.map((n) => [n.id, n])); const par = {}; for (const n of p.nodes) for (const c of n.children ?? []) par[c] = n.id;
// runs of samples inside one drawing of the world that last over 120 ms
const chain = (id) => { const l = []; let q = id; while (q) { const f = byId.get(q).callFrame; l.push(`${f.functionName || '(anon)'}:${f.lineNumber} ${/layer-([a-z0-9-]+)/.exec(f.url)?.[1] ?? f.url.split('/').pop().slice(0, 14)}`); q = par[q]; } return l; };
let run = [], len = 0; const done = () => { if (len > 120) { const leaf = {}, all = {}; for (const [c, dt] of run) { leaf[c[0]] = (leaf[c[0]] ?? 0) + dt; for (const k of new Set(c)) all[k] = (all[k] ?? 0) + dt; } const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${v.toFixed(0)} ${k}`).join(' | '); console.log(`--- ${len.toFixed(0)} ms\n self: ${top(leaf, 6)}\n all: ${top(all, 26)}`); } run = []; len = 0; };
p.samples.forEach((s, i) => { const c = chain(s), dt = p.timeDeltas[i + 1] / 1000 || 0; if (c.some((k) => /^drawWorld/.test(k)) || /garbage/.test(c[0])) { run.push([c, dt]); len += dt; } else done(); }); done(); await B.close(); process.exit();
