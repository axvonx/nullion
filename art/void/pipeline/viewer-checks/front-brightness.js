(async()=>{const r=window.__r11;await new Promise(x=>setTimeout(x,3000));
const R=r.renderer,c=R.domElement,g=R.getContext(),o=new Uint8Array(4),cam=r.camera;const V=r.camera.position.constructor;
const out={};for(const ch of r.chars){const p=new V();ch.root.getWorldPosition(p);p.y+=ch.top*0.45;p.z+=0.2;p.project(cam);
const cx=Math.round((p.x+1)/2*c.width),cy=Math.round((p.y+1)/2*c.height);let s=0,n=0;
for(let y=cy-24;y<=cy+24;y+=3)for(let x=cx-16;x<=cx+16;x+=3){g.readPixels(x,y,1,1,g.RGBA,g.UNSIGNED_BYTE,o);s+=(o[0]+o[1]+o[2])/3;n++}
out[ch.id]=+(s/n).toFixed(1)}
let s2=0,n2=0;for(let y=0;y<c.height;y+=10)for(let x=0;x<c.width;x+=10){g.readPixels(x,y,1,1,g.RGBA,g.UNSIGNED_BYTE,o);s2+=(o[0]+o[1]+o[2])/3;n2++}
out.frame=+(s2/n2).toFixed(1);return out})()
