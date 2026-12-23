// slot.sh node ideas/lib/pagecheck.mjs <page.html> <outdir>: opens the ideas page on a wide and a narrow window, takes pictures, and uses its
// controls: every sketch loads, nothing overflows, filters, "Keep all here", notes and the queued text work.
import fs from 'node:fs'; import { open } from '../../tools/props/cdp.mjs';
const [page, out] = process.argv.slice(2), P = await open(page, true), bad = [], wait = (t) => new Promise((r) => setTimeout(r, t));
const shot = async (n) => { const r = await P.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${out}/${n}.png`, Buffer.from(r.result.data, 'base64')); };
try {
  for (const [w, h, n] of [[1280, 1000, 'wide'], [400, 860, 'phone']]) {
    await P.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await P.ev('scrollTo(0,0)'); await wait(700); await shot(n + '-top');
    const over = await P.ev('document.documentElement.scrollWidth - innerWidth'); if (over > 0) bad.push(`${n}: ${over}px too wide`);
    await P.ev(`document.documentElement.style.scrollBehavior='auto';document.querySelector('#kernel').scrollIntoView();document.querySelector('#kernel details').open=true`); await wait(900); await shot(n + '-kernel'); }
  await P.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
  const H = await P.ev('document.documentElement.scrollHeight'); for (let y = 0; y < H; y += 900) { await P.ev(`scrollTo(0,${y})`); await wait(70); } await wait(600);
  const r = await P.ev(`(async()=>{const T=[...document.querySelectorAll('.t')],miss=[];for(const u of new Set(T.flatMap(t=>[t.querySelector('.sp').src,...[...t.querySelectorAll('.vs img')].map(i=>i.src)]))){const i=new Image();i.src=u;await i.decode().catch(()=>miss.push('broken '+u));}
    for(const i of document.querySelectorAll('img'))if(i.complete&&!i.naturalWidth)miss.push('broken '+i.src);
    const q=[];window.lavish={queuePrompt:(...a)=>q.push(a)};const b=document.querySelector('#bar button');b.click();const empty=document.querySelector('.st').textContent;document.querySelector('.all').click();
    const last=T.at(-1);last.querySelector('[value=change]').click();const note=last.querySelector('.note');if(note.hidden)miss.push('note stays hidden');note.value='smaller';note.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('.s input').click();b.click();
    const m=T.find(t=>t.offsetParent&&t.querySelectorAll('.vs button').length>2),o=m.querySelector('.vs button[aria-pressed=false]');o.click();if(!m.querySelector('.sp').src.endsWith(o.dataset.src)||m.querySelector('.com').textContent!==o.dataset.c||JSON.parse(localStorage.getItem('nullion.critter-ideas'))[m.dataset.k][2]!==o.dataset.v)miss.push('choosing a version');
    const f=document.querySelector('[data-f=mythic]');f.click();const vis=T.filter(t=>t.offsetParent).every(t=>t.dataset.r==='mythic');if(!vis)miss.push('filter');for(const s of ['sign','simple','many']){document.querySelector('[data-f='+s+']').click();const v=T.filter(t=>t.offsetParent);if(!v.length||!v.every(t=>t.dataset.s.split(' ').includes(s)))miss.push('filter '+s);}document.querySelector('[data-f=""]').click();localStorage.clear();return{n:T.length,miss,empty,queued:q.map(a=>a[0]),still:document.querySelector('.st').textContent};})()`);
  console.log(JSON.stringify(r, null, 1)); bad.push(...r.miss, ...P.errs); if (r.queued.length !== 1) bad.push('queue called ' + r.queued.length + ' times');
} finally { await P.close(); } console.log(bad.length ? 'FIX\n' + bad.join('\n') : 'ok'); process.exit(bad.length ? 1 : 0);
