import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs';
const D='/Users/axvon/nullion/.lavish/achievements/3d/out/', which=(process.argv[2]??'abc').split(''), mode=process.argv[3]??'states';
const b=await open(D+'test.html',true);
try{ await b.send('Emulation.setDeviceMetricsOverride',{width:1240,height:1000,deviceScaleFactor:1,mobile:false});
 const js=[];
 for(const d of which){ const grab=async(n)=>{const u=await b.ev(`(()=>{const c=document.querySelector('canvas');const k=document.createElement('canvas');k.width=c.width*2;k.height=c.height*2;const g=k.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#14121b';g.fillRect(0,0,9999,9999);g.drawImage(c,0,0,k.width,k.height);return k.toDataURL()})()`);fs.writeFileSync(D+n,Buffer.from(u.split(',')[1],'base64'));};
  const h=d==='c'?`600*ACH.CELL.c.h*.93*2/(ACH.CELL.c.w*3)`:`600*ACH.CELL.${d}.h*2/(ACH.CELL.${d}.w*3)+${d==='a'?12:0}`;
  if(mode==='states'){ await b.ev(`show('${d}',{},600,${h},3,2,[9,9,9,9,9,9])`); await grab(`p-${d}-on.png`); await b.ev(`again(2,[-1,-1,-1,-1,-1,-1])`); await grab(`p-${d}-off.png`);}
  if(mode==='seven'){ await b.ev(`show('${d}',{seven:true,cols:7},1200,${d==='c'?230:190},3,2,Array(7).fill(9))`); await grab(`p-${d}-seven.png`); await b.ev(`again(2,Array(7).fill(-1))`); await grab(`p-${d}-seven-off.png`);}
  if(mode==='earn'){ for(const i of [0,2]) for(const [k,e] of [.1,.25,.32,.42,.6,.9,1.4].entries()){ await b.ev(k?`again(${1+e},[${e}])`:`show('${d}',{only:[${i}]},420,480,3,${1+e},[${e}])`); await grab(`e-${d}-${i}-${k}.png`);} }
 }
 console.log('errors',b.errs.slice(0,4)); } finally{ await b.close(); }
