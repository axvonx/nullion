// guard.mjs <minutes>: the Error page with its clock run fast: how long any other achievement's text stays covered without a break, wide and phone, measured from the drawn sheets and the visitor's place, not from the guard
import { open } from './cdp.mjs'; const b=await open('/Users/axvon/nullion/.lavish/achievements/'+(process.argv[3]??'error-next.html'),true),w=(m)=>new Promise(r=>setTimeout(r,m)),min=+(process.argv[2]??12);
try{ await b.send('Emulation.setDeviceMetricsOverride',{width:1340,height:1100,deviceScaleFactor:1,mobile:false}); await w(2500);
 const url='file:///Users/axvon/nullion/.lavish/achievements/'+(process.argv[3]??'error-next.html');
 for(const [name,fps,off] of [[1,60,0],[2,30,0],[3,20,0],[4,60,0],[1,60,1]]){ await b.send('Page.navigate',{url:url+'?seed='+name}); await w(3000); console.log(off?'WITHOUT the guard, seed':'seed',name,fps+' pictures a second',await b.ev(`(async()=>{const run=[];if(${off})ACH.GUARD.GUARD.stay.splice(0,2,1e9,1e9);
  for(const st of [wide,phone])for(const k of [2,3])st.on[k]=now()-50;
  let t=clock=now(),jumps=0,was=null;const end=t+${min}*60,rec=new Map;next=t+3;
  while(t<end){t+=1/${fps};clock=t;const L=wide.labs??0;
   if(Math.floor(t/5)!==Math.floor((t-1/${fps})/5)){const st=Math.random()<.5?wide:phone,r=st.text[Math.floor(Math.random()*st.text.length)],q=st.box.getBoundingClientRect();mouse=[q.left+(r.x0-16)*st.px-20,q.top+(r.y0-16)*st.px-60];tap=mouse;if(!trip&&Math.random()<.6)leave(st,Math.random()<.5?2:3)} // the pointer rests so that the visitor stands on somebody's text
   fly();if(trip&&!was)jumps++;was=trip;
   for(const st of [wide,phone]){st.damage(t);const W=st.c.width+32,H=st.c.height+32;for(let i=0;i<6;i++){let hit=false;for(const r of st.text)if(r.i===i)for(let j=0;j<6;j++)if(j!==i&&st.sheets[j]&&!hit)for(let y=r.y0;y<r.y1&&!hit;y++)for(let x=r.x0;x<Math.min(W,r.x1);x++)if(st.sheets[j].data[(y*W+x)*4+3]){hit=true;break}
     hit||=visits(st,i);const key=(st===wide?'wide ':'phone ')+i,a=rec.get(key)??rec.set(key,{runs:[],gaps:[],from:null,last:null}).get(key);if(hit){if(a.from===null||t-a.last>.3){if(a.from!==null){a.runs.push(a.last-a.from);a.gaps.push(t-a.last)}a.from=t}a.last=t}}}
   if(Math.random()<.002)await new Promise(r=>setTimeout(r))}
  clock=null;const out={};for(const m of ['wide','phone']){const all=[...rec].filter(([k])=>k.startsWith(m)).map(([,a])=>{if(a.from!==null)a.runs.push(a.last-a.from);return a}),runs=all.flatMap(a=>a.runs),long=runs.filter(r=>r>1).map(r=>+r.toFixed(2)).sort((x,y)=>x-y),gaps=all.flatMap(a=>a.gaps).filter(g=>g<4).map(g=>+g.toFixed(2)).sort((x,y)=>x-y);out[m]={longest:+Math.max(...runs).toFixed(2),stretches:runs.length,overOneSecond:[long.length,new Set(long).size,long[0]],gaps:[gaps.length,'different '+new Set(gaps).size,gaps[0],gaps[gaps.length>>1],gaps.at(-1)]}}return JSON.stringify({jumps,...out})})()`)); }
 console.log('errors',b.errs.slice(0,3)); } finally{ await b.close(); }
