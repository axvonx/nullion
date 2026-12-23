// slot.sh node ideas/lib/rundowncheck.mjs <page.html> <outdir>: every picture loads, nothing overflows, and one picture of each section
import fs from 'node:fs'; import { open } from '../../tools/props/cdp.mjs';
const [page, out] = process.argv.slice(2), P = await open(page, true), bad = [], wait = (t) => new Promise((r) => setTimeout(r, t));
try {
  await P.send('Emulation.setDeviceMetricsOverride', { width: 400, height: 860, deviceScaleFactor: 1, mobile: false }); await wait(500);
  const o = await P.ev('document.documentElement.scrollWidth - innerWidth'); if (o > 0) bad.push(`phone: ${o}px too wide`);
  await P.send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 900, deviceScaleFactor: 1, mobile: false });
  const m = await P.ev(`(async()=>{const m=[];const U=[...new Set([...document.images].map(i=>i.src))];for(let k=0;k<U.length;k+=24)await Promise.all(U.slice(k,k+24).map(async u=>{const i=new Image();i.src=u;await i.decode().catch(()=>m.push('broken '+u));}));for(const a of document.querySelectorAll('nav a'))if(!document.querySelector(a.getAttribute('href')))m.push('dead link '+a.textContent);return m;})()`); bad.push(...m, ...P.errs);
  for (const id of await P.ev(`[...document.querySelectorAll('section')].map(s=>s.id)`)) {
    const H = await P.ev(`(()=>{const s=document.getElementById('${id}');for(const i of s.querySelectorAll('img')){i.loading='eager';const u=i.getAttribute('src');if(u.endsWith('.webp')&&!s.classList.contains('ch'))i.src='ideas/peak/'+u.slice(6,-5).replaceAll('/','_')+'.png';}const r=s.getBoundingClientRect();return[r.top+scrollY,r.height]})()`); await wait(500);
    const r = await P.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, H[0] - 8), width: 1100, height: Math.min(H[1] + 16, 2600), scale: 1 } }); fs.writeFileSync(`${out}/${id}.png`, Buffer.from(r.result.data, 'base64')); console.log(id, Math.round(H[1])); }
} finally { await P.close(); } console.log(bad.length ? 'FIX\n' + bad.join('\n') : 'ok'); process.exit(bad.length ? 1 : 0);
