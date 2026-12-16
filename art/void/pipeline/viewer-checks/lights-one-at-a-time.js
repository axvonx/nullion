(async()=>{const r=window.__r11,R=r.renderer,c=R.domElement,g=R.getContext(),W=c.width,H=c.height;
const tick=()=>new Promise(x=>setTimeout(x,350));
const grab=()=>{const b=new Uint8Array(W*H*4);g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,b);return b};
r.P.grain=false;r.P.bloom=false;r.P.vignette=false;r.applyPost();await new Promise(x=>setTimeout(x,2500));r.S.paused=true;
r.S.onlyLight=-1;await tick();const base=grab();const out=[];
for(let i=0;i<22;i++){r.S.onlyLight=i;await tick();
 const col=r.G.uGC.value[i];if(col.r+col.g+col.b<1e-4){continue}
 const P=r.G.uGP.value[i].clone().project(r.camera);const px=(P.x+1)/2*W,py=(P.y+1)/2*H;
 const b=grab();let sw=0,sx=0,sy=0,near=0,far=0;
 for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const k=(y*W+x)*4;const d=Math.max(0,(b[k]+b[k+1]+b[k+2])-(base[k]+base[k+1]+base[k+2]));if(d>3){sw+=d;sx+=d*x;sy+=d*y;const dd=Math.hypot(x-px,y-py);if(dd<W*0.08)near+=d;else far+=d}}
 out.push({i,onScreen:P.z<1&&px>0&&px<W&&py>0&&py<H,lit:Math.round(sw/1000),centroidOff:sw?Math.round(Math.hypot(sx/sw-px,sy/sw-py)):null,nearShare:sw?+(near/sw).toFixed(2):0})}
delete r.S.onlyLight;r.S.paused=false;r.P.vignette=true;r.P.grain=true;r.P.bloom=true;r.applyPost();return JSON.stringify(out)})()
