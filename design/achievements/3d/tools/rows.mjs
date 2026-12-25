// rows.mjs <looks>: what the page shows of the seven tiers: at the menu's size (earned, locked, and a film of all seven being earned), and larger (four and three)
import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs'; import { spawn } from 'node:child_process';
const R='/Users/axvon/nullion/.lavish/achievements/', b=await open(R+'3d/out/test.html',true), U=600/7.2, CW=2.2; fs.mkdirSync(R+'img',{recursive:true});
const png=(z)=>b.ev(`(()=>{const c=document.querySelector('canvas'),k=document.createElement('canvas');k.width=c.width*${z};k.height=(c.height*${z})>>1<<1;const g=k.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,c.width*${z},c.height*${z});return k.toDataURL()})()`).then(u=>Buffer.from(u.split(',')[1],'base64'));
try{ for(const d of (process.argv[2]??'g2,h1,h2,h3,d,g').split(',')){ const h=await b.ev(`ACH.CELL.${d}.h`), W=Math.round(7*CW*U/6)*6, H=Math.round(W*h/(7*CW)/6)*6;
 await b.ev(`show('${d}',{seven:[0,1,2,3,4,5,6],cols:7,w:${CW}},${W},${H},3,2,Array(7).fill(9))`); fs.writeFileSync(R+`img/${d}-on.png`,await png(1)); await b.ev(`again(2,Array(7).fill(-1))`); fs.writeFileSync(R+`img/${d}-off.png`,await png(1));
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','png','-i','-','-an','-c:v','libx264','-crf','16','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',`${R}img/${d}-earned.mp4`],{stdio:['pipe','inherit','inherit']}), done=new Promise(r=>ff.once('close',r));
 for(let f=0;f<(d==='g2'?290:195);f++){ const t=f/30; await b.ev(`again(${t},[0,1,2,3,4,5,6].map(i=>{const e=${t}-.7-i*.42;return e<0?-1:e}))`); if(!ff.stdin.write(await png(3))) await new Promise(r=>ff.stdin.once('drain',r)); } ff.stdin.end(); await done;
 for(const [k,l] of [['a',[0,1,2,3]],['b',[4,5,6]]]){ const w=Math.floor(318*l.length/3)*3; await b.ev(`show('${d}',{seven:[${l}],cols:${l.length},w:${CW}},${w},${Math.round(w*h/(l.length*CW))},3,2,Array(${l.length}).fill(9))`); fs.writeFileSync(R+`img/${d}-large-${k}.png`,await png(1)); }
 console.log(d,W,H); }
 if(b.errs.length) throw new Error(b.errs[0]); } finally{ await b.close(); }
