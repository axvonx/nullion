// The menu at its real size on both screens (mixed, all locked, all earned), over the real game.
import { open } from '/Users/axvon/nullion/.lavish/fidelity/dive/cdp.mjs'; import fs from 'node:fs';
const D='/Users/axvon/nullion/.lavish/achievements/3d/out/'; const only=(process.argv[2]??'g2,h1,h2,h3,d,g').split(',');
const b=await open(D+'menu.html',true), w=(m)=>new Promise(r=>setTimeout(r,m)); const snap=async(n)=>{const r=await b.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(D+n,Buffer.from(r.result.data,'base64'));};
try{ for(const [n,W,H] of [['wide',1440,900],['tall',390,844]]){ await b.send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:W<500});
 if(!fs.existsSync(D+`game-${n}.png`)){ await b.send('Page.navigate',{url:'http://localhost:5199/?noviewer'}); await w(6000); await b.ev(`document.head.insertAdjacentHTML('beforeend','<style>[class*=dbg]{display:none!important}</style>')`); await w(300); await snap(`game-${n}.png`);}
 await b.send('Page.navigate',{url:'file://'+D+'menu.html'}); await w(1200); await b.ev('document.fonts.ready.then(()=>1)');
 for(const d of only) for(const [k,es] of [['mix',[8,-1,8,8,8,-1]],['off',Array(6).fill(-1)],['on',Array(6).fill(8)]]){ const r=await b.ev(`SHOW('${d}',2,${JSON.stringify(es)},'game-${n}.png')`); await w(150); await snap(`m-${d}-${n}-${k}.png`); if(k==='mix')console.log(d,n,r.join(' ')); } }
 console.log('errors',b.errs.slice(0,3)); } finally{ await b.close(); }
