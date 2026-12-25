// readers.mjs <looks>: shuffled rows (letters only) for three readers each, earned and locked; out/r-<look>-<state>-<reader>.png and out/shuffles.json
import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs';
const D='/Users/axvon/nullion/.lavish/achievements/3d/out/', b=await open(D+'test.html',true), all={};
let seed=20251225; const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
try{ for(const d of (process.argv[2]??'g2,h1,h2,h3,d,g').split(',')) for(const r of [0,1,2]) for(const st of ['on','off']){ const o=[0,1,2,3,4,5,6]; for(let i=6;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]];} const c=await b.ev(`ACH.CELL.${d}`),h=1400*c.h/(7*c.w); all[`${d}-${st}-${r}`]=o;
 await b.ev(`show('${d}',{seven:[${o}],cols:7},1400,${h},3,2,Array(7).fill(${st==='on'?9:-1}))`);
 const u=await b.ev(`(()=>{const c=document.querySelector('canvas'),k=document.createElement('canvas');k.width=c.width*3;k.height=c.height*3+40;const g=k.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,9999,9999);g.drawImage(c,0,0,c.width*3,c.height*3);g.fillStyle='#fff';g.font='28px sans-serif';g.textAlign='center';[...'ABCDEFG'].forEach((l,i)=>g.fillText(l,(i+.5)*k.width/7,k.height-10));return k.toDataURL()})()`); fs.writeFileSync(D+`r-${d}-${st}-${r}.png`,Buffer.from(u.split(',')[1],'base64')); }
 fs.writeFileSync(D+'shuffles.json',JSON.stringify(all)); console.log('errors',b.errs.slice(0,3)); } finally{ await b.close(); }
