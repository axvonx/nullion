import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs';
const O='/Users/axvon/nullion/.lavish/achievements/3d/out/';
fs.writeFileSync(O+'blank.html','<!doctype html>');
const b=await open(O+'blank.html',true); const s=async(n)=>{const r=await b.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(O+n,Buffer.from(r.result.data,'base64'));};
const w=(m)=>new Promise(r=>setTimeout(r,m));
try{ for(const [n,W,H,m] of [['wide',1440,900,false],['tall',390,844,true]]){
await b.send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:m});
await b.send('Page.navigate',{url:'http://localhost:5199/?noviewer'}); await w(6000);
console.log(await b.ev(`[...document.querySelectorAll('button')].map(b=>(b.className+'|'+b.getAttribute('aria-label')+'|'+b.textContent).slice(0,70)).join('\\n')`));
await s('today-'+n+'-0.png');
await b.ev(`(()=>{const x=[...document.querySelectorAll('button')].find(b=>/player|you/i.test((b.getAttribute('aria-label')||'')+b.className));x?.click();return x?.className})()`); await w(800);
for(const t of ['Achievements','Sample']){ console.log(t,await b.ev(`(()=>{const x=[...document.querySelectorAll('button,[role=tab],label')].find(b=>b.textContent.trim().startsWith(${JSON.stringify(t)}));x?.click();return !!x})()`)); await w(700);}
await s('today-'+n+'.png');
console.log(await b.ev(`JSON.stringify([...document.querySelectorAll('.pm-ach,.pm-shelf,.pm-slot,.pm-slot-name,[class*=pm-panel],.pm')].slice(0,8).map(e=>{const r=e.getBoundingClientRect();return [e.className,r.x|0,r.y|0,r.width|0,r.height|0]}))`));
}} finally{ await b.close(); }
