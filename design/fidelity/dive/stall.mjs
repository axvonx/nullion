// slot.sh node stall.mjs <query> ... : the same three dives (Libraries -> Userspace -> Kernel -> Drivers) once per query, and every pause over 100 ms, moving or at rest
import { open } from './cdp.mjs'; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const query of process.argv.slice(2)) { const B = await open('/dev/null', true);
  try { await B.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }); const t0 = Date.now(); await B.send('Page.navigate', { url: `http://localhost:5199/?world=3d${query}` });
    while (!(await B.ev('!!window.world3d?.loaded').catch(() => 0))) { if (Date.now() - t0 > 80000) throw new Error('not loaded in 80 s'); await wait(100); }
    const load = (Date.now() - t0) / 1000; await B.ev('world3d.scene.setTarget(6, true), 1'); await wait(1200);
    await B.ev(`(() => { const o = window.REC = [], s = world3d.scene; const step = () => { o.push([performance.now(), s.displayDepth, world3d.times.at(-1) ?? 0]); requestAnimationFrame(step); }; step(); s.diveTo(10, 'race', 4, false); setTimeout(() => s.diveTo(15, 'race', 5, false), 3500); setTimeout(() => s.diveTo(23, 'heisenbug', 8, false), 7000); return 1; })()`);
    await wait(11500); const R = await B.ev('REC'), g = R.slice(1).map((x, i) => [x[0] - R[i][0], x[1] !== R[i][1], x[1], x[2]]), mv = g.filter((x) => x[1]).map((x) => x[0]).sort((a, b) => a - b);
    console.log(`${(query || '(default)').padEnd(18)} load ${load.toFixed(0)} s; moving ${(1000 * mv.length / mv.reduce((a, b) => a + b, 0)).toFixed(0)} fps, 95 % ${mv[Math.floor(mv.length * 0.95)].toFixed(0)} ms, longest ${mv.at(-1).toFixed(0)}; pauses: ${g.filter((x) => x[0] > 100).map((x) => `${x[0].toFixed(0)}${x[1] ? ' moving' : ' rest'} @${x[2].toFixed(1)} (world ${x[3].toFixed(0)})`).join(', ') || 'none'}`);
    if (B.errs.length) console.log('errors', [...new Set(B.errs)].slice(0, 3).join(' | ').slice(0, 500));
  } catch (e) { console.log(query, 'FAIL', e.message); process.exitCode = 1; } await B.close(); }
process.exit();
