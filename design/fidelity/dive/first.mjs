// first.mjs <outdir> [phone]: the real game as a player gets it (rooms mounted by main.ts, no viewer): how soon the world shows, when each room lives, what it looks like, errors
import fs from 'node:fs'; import { open } from './cdp.mjs';
const [out, phone] = process.argv.slice(2), base = process.env.URL ?? 'http://localhost:5199/', wait = (ms) => new Promise((r) => setTimeout(r, ms)), B = await open('/dev/null', true), logs = []; fs.mkdirSync(out, { recursive: true });
B.on((m) => { if (m.method === 'Runtime.consoleAPICalled' && /error|warn/.test(m.params.type)) logs.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300)); });
await B.send('Emulation.setDeviceMetricsOverride', phone ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
const shot = async (n) => { const r = await B.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${n}.png`, Buffer.from(r.result.data, 'base64')); };
await B.send('Page.addScriptToEvaluateOnNewDocument', { source: `${process.env.INTRO?'':"localStorage.setItem('nullion.debug.intro.seen','{\"on\":true}');localStorage.setItem('nullion.intro.seen','{\"on\":true}');"}window.LONG=[];new PerformanceObserver((l)=>{for(const e of l.getEntries())LONG.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({entryTypes:['longtask']})` });
await B.send('Page.navigate', { url: base });
let t0 = Date.now(); for (const [n, ms] of [['a-1s', 1000], ['b-3s', 3000], ['c-8s', 8000], ['d-20s', 20000]]) { await wait(Math.max(0, ms - (Date.now() - t0))); await shot(n); console.log(n, await B.ev(`document.querySelectorAll('iframe').length + ' room windows'`)); }
console.log('long tasks (start, ms):', JSON.stringify((await B.ev('LONG')).filter((x) => x[1] > 150))); console.log('errors', JSON.stringify(B.errs.slice(0, 4)), '\nlogs', [...new Set(logs)].slice(0, 6).join('\n     ')); await B.close(); process.exit();
