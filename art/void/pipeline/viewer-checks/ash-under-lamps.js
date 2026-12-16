(async()=>{const r=window.__r11,R=r.renderer,c=R.domElement,g=R.getContext(),W=c.width,H=c.height;
r.P.grain=false;r.P.bloom=false;r.P.vignette=false;r.applyPost();await new Promise(x=>setTimeout(x,2000));r.S.paused=true;
const tick=()=>new Promise(x=>setTimeout(x,350));const o=new Uint8Array(4);
const box=(px,py)=>{let s=0,n=0;for(let y=py-20;y<=py+20;y+=4)for(let x=px-20;x<=px+20;x+=4){g.readPixels(x,y,1,1,g.RGBA,g.UNSIGNED_BYTE,o);s+=o[0]+o[1]+o[2];n++}return s/n};
const res=[];
for(const i of [0,2,6,9]){const P=r.G.uGP.value[i].clone();const F=P.clone();F.y=0.0;const q=F.clone().project(r.camera);const px=Math.round((q.x+1)/2*W),py=Math.round((q.y+1)/2*H);
 r.S.onlyLight=-1;await tick();const b0=box(px,py);r.S.onlyLight=i;await tick();const b1=box(px,py);
 res.push({i,pos:P.toArray().map(v=>+v.toFixed(2)),R:+r.G.uGR.value[i].toFixed(2),C:r.G.uGC.value[i].toArray().map(v=>+v.toFixed(2)),floorBelow_before:+b0.toFixed(1),after:+b1.toFixed(1)})}
return JSON.stringify(res)})()
