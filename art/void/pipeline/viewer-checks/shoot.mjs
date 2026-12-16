const tabs = await (await fetch('http://127.0.0.1:9341/json/new?about:blank', {method:'PUT'})).json();
const ws = new WebSocket(tabs.webSocketDebuggerUrl);
let id = 0; const pend = new Map(); const logs = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
  if (d.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(d.params.exceptionDetails).slice(0, 400));
  if (d.method === 'Runtime.consoleAPICalled' && ['error','warning'].includes(d.params.type)) logs.push(d.params.type + ' ' + d.params.args.map(a => a.value ?? a.description).join(' ').slice(0, 300)); };
await new Promise(r => ws.onopen = r);
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 500)); return r.result.result.value; };
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1100, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:5301/samples/r11-descent.html' });
const t0 = Date.now(); while (!(await ev('!!(window.__r11 && window.__r11.ready())').catch(() => false))) { if (Date.now() - t0 > 60000) { console.log(logs.join('\n')); throw new Error('viewer never ready'); } await new Promise(r => setTimeout(r, 300)); }
console.log('ready ms', Date.now() - t0);
const fs = await import('fs');
const shot = async (n) => { await new Promise(r => setTimeout(r, 1200)); const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1600, height: 1100, scale: 0.6 } }); fs.writeFileSync(`${process.argv[2] || '.'}/r11-${n}.png`, Buffer.from(s.result.data, 'base64')); };
await shot('same');
const steps = JSON.parse(process.argv[3] || '[]');
for (const [n, expr] of steps) { console.log(n, JSON.stringify(await ev(expr))); await shot(n); }
console.log(logs.join('\n') || 'no console errors');
await fetch('http://127.0.0.1:9341/json/close/' + tabs.id);
process.exit(0);
