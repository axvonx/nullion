// peek.mjs <looks> <what>: seven = the row at the menu's size (earned, locked) and twice as large; earn = steps of being earned; six = the menu's six
import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs';
const D='/Users/axvon/nullion/.lavish/achievements/3d/out/', which=(process.argv[2]??'g2,h1,h2,h3,d,g').split(','), modes=(process.argv[3]??'seven').split(',');
const b=await open(D+'test.html',true);
if(b.errs.length)console.log(b.errs.slice(0,3));
try{ const grab=async(n,z=1)=>{const u=await b.ev(`(()=>{const c=document.querySelector('canvas'),k=document.createElement('canvas');k.width=c.width*${z};k.height=c.height*${z};const g=k.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#14121b';g.fillRect(0,0,9999,9999);g.drawImage(c,0,0,k.width,k.height);return k.toDataURL()})()`);fs.writeFileSync(D+n,Buffer.from(u.split(',')[1],'base64'));};
 for(const d of which){ const c=await b.ev(`ACH.CELL.${d}`), h=(w,n)=>w*c.h/(n*c.w);
  for(const mode of modes){
  if(mode==='seven'){ await b.ev(`show('${d}',{seven:[0,1,2,3,4,5,6],cols:7},1400,${h(1400,7)},3,2,Array(7).fill(9))`); await grab(`seven-${d}-on.png`,3); await b.ev(`again(2,Array(7).fill(-1))`); await grab(`seven-${d}-off.png`,3); }
  if(mode==='large'){ for(const [k,l] of [['a','[0,1,2,3]'],['b','[4,5,6]']]){ const n=k==='a'?4:3; await b.ev(`show('${d}',{seven:${l},cols:${n}},${400*n},${h(400*n,n)},3,2,Array(${n}).fill(9))`); await grab(`large-${d}-${k}.png`,3);} }
  if(mode==='earn'){ for(const [k,e] of [.1,.22,.34,.46,.56,.7,.9,1.3].entries()){ await b.ev(k?`again(${1+e},Array(3).fill(${e}))`:`show('${d}',{seven:[0,3,6],cols:3},600,${h(600,3)},3,${1+e},Array(3).fill(${e}))`); await grab(`e-${d}-${k}.png`,1);} }
  if(mode==='six'){ await b.ev(`show('${d}',{labels:true},600,ACH.tall('${d}',600),3,2,[9,9,9,9,9,9])`); await grab(`six-${d}.png`,3); }
 }}
 console.log('errors',b.errs.slice(0,4)); } finally{ await b.close(); }
