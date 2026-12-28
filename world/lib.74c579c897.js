(function(){var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};function n(e,t){if(!e)throw Error(`invariant violated: ${t}`)}var r=t({darkestInk:()=>Te,prewarmPalette:()=>xe,quantizeRow:()=>Se,snapColor:()=>we,addPalette:()=>spAddPalette});let i=[[0,0,0],[0,0,170],[0,170,0],[0,170,170],[170,0,0],[170,0,170],[170,85,0],[170,170,170],[85,85,85],[85,85,255],[85,255,85],[85,255,255],[255,85,85],[255,85,255],[255,255,85],[255,255,255]],a=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],o=[[2,14,6],[10,70,30],[30,160,70],[140,255,160]],s=[[12,12,12],[70,70,70],[130,130,130],[190,190,190],[240,240,240]],c=[[4,4,6],[232,238,255]],l=[[10,5,0],[88,44,4],[196,114,16],[255,208,96]],u=[[2,6,16],[16,44,86],[60,130,200],[186,230,255]],d=[[12,9,0],[84,66,6],[196,160,32],[255,240,150]],f=[[0,12,12],[6,62,60],[28,156,142],[160,252,236]],p=[[12,10,6],[72,60,46],[134,114,90],[194,176,150],[240,230,210]],m=[[4,12,24],[18,56,102],[58,178,230],[228,248,255]],h=[[8,6,14],[36,152,156],[148,72,212],[232,132,56],[248,246,240]],ee=[[8,4,18],[58,24,118],[142,78,232],[244,236,255]],g=[[3,4,10],[16,28,64],[76,168,214],[230,248,255]],te=[[14,4,12],[78,20,64],[170,64,140],[250,196,236]],_=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16-.5);function ne(e,t,n,r){let i=0,a=1/0;for(let o=0;o<e.length;o++){let s=e[o],c=s[0]-t,l=s[1]-n,u=s[2]-r,d=c*c*3+l*l*4+u*u*2;d<a&&(a=d,i=o)}return i}function re(e){let t=new Uint8Array(4352),n=255/e;for(let r=0;r<17;r++){let i=r<16?_[r]:0,a=r<<8;for(let r=0;r<256;r++){let o=r/255+i/e,s=o<0?0:o>1?1:o;t[a|r]=Math.round(s*e)*n}}return t}let ie=re(5),ae=re(3);function oe(e,t){let n=new Uint8Array(e.length*3);for(let t=0;t<e.length;t++)n[t*3]=e[t][0],n[t*3+1]=e[t][1],n[t*3+2]=e[t][2];return{pal:e,flat:n,spread:t,lut:null}}let se={cga16:oe(i,80),cga4:oe(a,120),wafer:oe(h,90)};function spAddPalette(e,t,r){if(se[e]!==void 0||ue[e]!==void 0||e===`full`||e===`rgb6`||e===`rgb4`)throw Error(`addPalette: ${e} exists`);if(!(Array.isArray(t)&&t.length>=2&&t.length<=64))throw Error(`addPalette: ${e} needs 2..64 colours`);se[e]=oe(t.map(c=>{if(!(c.length===3&&c.every(v=>Number.isInteger(v)&&v>=0&&v<=255)))throw Error(`addPalette: ${e} bad colour ${c}`);return c}),r)}function ce(e){if(e.lut)return e.lut;let t=new Uint8Array(32768);for(let n=0;n<32;n++){let r=n<<3|4;for(let i=0;i<32;i++){let a=i<<3|4,o=n<<10|i<<5;for(let n=0;n<32;n++)t[o|n]=ne(e.pal,r,a,n<<3|4)}}return e.lut=t,t}function le(e){let t=e.length,n=new Uint8Array(t*3),r=new Float64Array(t);for(let i=0;i<t;i++){let t=e[i];n[i*3]=t[0],n[i*3+1]=t[1],n[i*3+2]=t[2],r[i]=(.3*t[0]+.59*t[1]+.11*t[2])/255}return{flat:n,lums:r,len:t,maxIdx:t-1,invSpan:1/(t-1)}}let ue={green:le(o),gray:le(s),onebit:le(c),amber:le(l),ice:le(u),sodium:le(d),teal:le(f),sepia:le(p),blueprint:le(m),euv:le(ee),abyss:le(g),rose:le(te)};n(new Uint8Array(new Uint32Array([1]).buffer)[0]===1,`palettes: quantize assumes a little-endian host`);let de=(e,t,n)=>(n<<16|t<<8|e)>>>0,fe,pe=-1,me=new Uint32Array;function he(e){return(e.buffer!==fe||e.byteOffset!==pe||me.length!==e.length>>2)&&(n(e.byteOffset%4==0&&e.length%4==0,`palettes: quantize needs whole, word-aligned RGBA pixels`),fe=e.buffer,pe=e.byteOffset,me=new Uint32Array(e.buffer,e.byteOffset,e.length>>2)),me}let ge=new Map;function _e(e){let t=ge.get(e);if(t)return t;let n=new Uint8Array(4352);for(let t=0;t<17;t++){let r=t<16?_[t]*e.spread:0;for(let e=0;e<256;e++){let i=e+r;i<0?i=0:i>255&&(i=255),n[t<<8|e]=i>>3}}let r=new Uint32Array(e.pal.length);return e.pal.forEach((e,t)=>r[t]=de(e[0],e[1],e[2])),t={chan:n,lut:ce(e),words:r},ge.set(e,t),t}let ve=25501,ye=new Map;function be(e){let t=ye.get(e);if(t)return t;let{lums:n,len:r,maxIdx:i,invSpan:a}=e,o=new Uint8Array(17*ve);for(let e=0;e<ve;e++){let t=e/25500,s=-1;for(let e=0;e<r;e++){let r=n[e]-t;if(r>-.0058823529411764705&&r<.0058823529411764705){s=e;break}}for(let n=0;n<17;n++){let r=s;if(r<0){let e=n<16?_[n]:0;r=Math.round((t+e*a)*i),r<0?r=0:r>i&&(r=i)}o[n*ve+e]=r}}let s=new Uint32Array(r);for(let t=0;t<r;t++)s[t]=de(e.flat[t*3],e.flat[t*3+1],e.flat[t*3+2]);return t={level:o,words:s},ye.set(e,t),t}function xe(e){return e===`full`||e===`rgb6`||e===`rgb4`?!1:se[e]!==void 0?!ge.has(se[e])&&(_e(se[e]),!0):!ye.has(ue[e])&&(be(ue[e]),!0)}function Se(e,t,r,i,a,o){if(a===`full`)return;n(t%4==0,`palettes: rowStart must be a pixel boundary`);let s=he(e),c=t>>2,l=c+r,u=(i&3)<<2;if(a===`rgb6`||a===`rgb4`){let e=a===`rgb6`?ie:ae;for(let t=c,n=0;t<l;t++,n++){let r=s[t],i=(o?u+(n&3):16)<<8;s[t]=r&0xff000000|e[i|r>>>16&255]<<16|e[i|r>>>8&255]<<8|e[i|r&255]}return}if(se[a]!==void 0){let{chan:e,lut:t,words:n}=_e(se[a]);for(let r=c,i=0;r<l;r++,i++){let a=s[r],c=(o?u+(i&3):16)<<8,l=e[c|a&255]<<10|e[c|a>>>8&255]<<5|e[c|a>>>16&255];s[r]=a&0xff000000|n[t[l]]}return}let{level:d,words:f}=be(ue[a]);for(let e=c,t=0;e<l;e++,t++){let n=s[e],r=30*(n&255)+59*(n>>>8&255)+11*(n>>>16&255),i=o?u+(t&3):16;s[e]=n&0xff000000|f[d[i*ve+r]]}}let Ce=new Map;function we(e,t){if(t===`full`)return e;let n=`${t}${e}`,r=Ce.get(n);if(r)return r;if(!/^#[0-9a-f]{6}$/i.test(e))throw Error(`snapColor: expected #rrggbb, got ${e}`);let i=parseInt(e.slice(1),16),a=i>>16,o=i>>8&255,s=i&255,c,l,u;if(se[t]!==void 0){let e=se[t].pal[ne(se[t].pal,a,o,s)];c=e[0],l=e[1],u=e[2]}else{let e=new Uint8ClampedArray([a,o,s,255]);Se(e,0,1,0,t,!1),c=e[0],l=e[1],u=e[2]}let d=`#${(c<<16|l<<8|u).toString(16).padStart(6,`0`)}`;return Ce.set(n,d),d}function Te(e){return e===`full`?`#2a3358`:we(`#000000`,e)}function v(e){let t=Math.imul(e^0x9e3779b9,0x85ebca6b);return t^=t>>>13,t=Math.imul(t,0xc2b2ae35),t^=t>>>16,(t>>>0)/4294967296}let Ee=`8px Silkscreen`,De=Math.round;function Oe(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(De(t),De(n),De(r),De(i))}function y(e){return[Math.max(e.top,e.from??0),Math.min(e.bottom+14,e.h)]}function ke(e,t,n,r,i=n){let[a,o]=y(e),s=De(e.top*t),c=Math.floor((a-i-s)/n);for(let e=c;s+e*n<o+i;e++)r(s+e*n,e)}function Ae(e,t,n,r,i){let a=e.createLinearGradient(0,n,0,r);for(let[e,t]of i)a.addColorStop(e,t);let[o,s]=y(t);e.fillStyle=a,e.fillRect(0,o,t.w,s-o)}function je(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i),a.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=a,e.fillRect(De(t-r),De(n-r),De(r*2),De(r*2))}function Me(e,t,n,r,i,a){e.fillStyle=a,t=De(t),n=De(n),r=De(r),i=De(i);let o=Math.abs(r-t),s=-Math.abs(i-n),c=t<r?1:-1,l=n<i?1:-1,u=o+s;for(let a=0;a<2e3;a++){if(e.fillRect(t,n,1,1),t===r&&n===i)return;let a=2*u;a>=s&&(u+=s,t+=c),a<=o&&(u+=o,n+=l)}}let Ne=new Map;function Pe(e,t,r,i){let a=Ne.get(e);if(a)return a;let o=document.createElement(`canvas`);o.width=t,o.height=r;let s=o.getContext(`2d`,{willReadFrequently:!0});return n(s,`offscreen 2D context unavailable for ${e}`),i(s),Ne.set(e,o),o}let Fe=new WeakMap,Ie=typeof DOMMatrix<`u`?new DOMMatrix:null;function Le(e,t,r,i,a,o,s,c){let l=Fe.get(e);l||(l=new WeakMap,Fe.set(e,l));let u=l.get(t);if(!u){let r=e.createPattern(t,`repeat`);n(r,`createPattern failed`),l.set(t,r),u=r}Ie?(Ie.e=De(s),Ie.f=De(c),u.setTransform(Ie)):u.setTransform(new DOMMatrix([1,0,0,1,De(s),De(c)])),e.fillStyle=u,e.fillRect(De(r),De(i),De(a),De(o))}var Re=t({LOOKS:()=>3,MAX_BAKE_CACHE:()=>600,Pen:()=>Je,TAU:()=>Be,bakeCount:()=>et,baked:()=>$e,c:()=>qe,checkLibrary:()=>at,clearBakeCache:()=>tt,drawEntity:()=>it,ent:()=>b,hasBaked:()=>Qe,outlineSilhouette:()=>Ze,paintKey:()=>Ge,setPaint:()=>We,takeHums:()=>rt});let ze=Math.round,Be=Math.PI*2,Ve=`full`,He,Ue=new Map;function We(e,t){Ve=e,He=t}function Ge(){return`${Ve}${He?`~${He.join(`.`)}`:``}`}function Ke(e,t,n){let r=parseInt(e.slice(1),16),i=(e,r)=>ze(e+(t[r]-e)*n);return`#${(i(r>>16,0)<<16|i(r>>8&255,1)<<8|i(r&255,2)).toString(16).padStart(6,`0`)}`}function qe(e){let t=`${Ge()}|${e}`,r=Ue.get(t);return r===void 0&&(n(/^#[0-9a-f]{6}$/i.test(e),`v4 colour must be #rrggbb, got ${e}`),r=we(He?Ke(e,He,.55):e,Ve),Ue.set(t,r)),r}var Je=class{ctx;ox=0;oy=0;bw=0;flip=!1;seed=0;at(e,t,n,r,i,a){return this.ctx=e,this.ox=ze(t),this.oy=ze(n),this.bw=r,this.flip=i,this.seed=a,this}h(e){return v(this.seed*7919+e*131+17)}pick(e,t){return e[Math.floor(this.h(t)*e.length)]}r(e,t,n,r,i){e=ze(e),t=ze(t),n=ze(n),r=ze(r),n<=0||r<=0||(this.ctx.fillStyle=qe(i),this.ctx.fillRect(this.flip?this.ox+this.bw-e-n:this.ox+e,this.oy+t,n,r))}p(e,t,n){this.r(e,t,1,1,n)}box(e,t,n,r,i,a){this.r(e,t,n,r,a),this.r(e+1,t+1,n-2,r-2,i)}frame(e,t,n,r,i){this.r(e,t,n,1,i),this.r(e,t+r-1,n,1,i),this.r(e,t,1,r,i),this.r(e+n-1,t,1,r,i)}disc(e,t,n,r){for(let i=-n;i<=n;i++){let a=Math.floor(Math.sqrt(n*n-i*i)+.35);this.r(e-a,t+i,a*2+1,1,r)}}ring(e,t,n,r){let i=Math.max(8,Math.ceil(n*7));for(let a=0;a<i;a++){let o=a*Be/i;this.p(e+ze(Math.cos(o)*n),t+ze(Math.sin(o)*n),r)}}l(e,t,n,r,i){e=ze(e),t=ze(t),n=ze(n),r=ze(r);let a=Math.abs(n-e),o=-Math.abs(r-t),s=e<n?1:-1,c=t<r?1:-1,l=a+o;for(let u=0;u<512;u++){if(this.p(e,t,i),e===n&&t===r)return;let u=2*l;u>=o&&(l+=o,e+=s),u<=a&&(l+=a,t+=c)}}t(e,t,r,i){n(!this.flip,`v4: text in a mirrored entity`),this.ctx.font=Ee,this.ctx.fillStyle=qe(i),this.ctx.fillText(e,this.ox+ze(t),this.oy+ze(r))}glow(e,t,n,r){let i=this.flip?this.ox+this.bw-e:this.ox+e,a=this.oy+t,o=this.ctx.createRadialGradient(i,a,0,i,a,n);o.addColorStop(0,r),o.addColorStop(1,`rgba(0,0,0,0)`),this.ctx.fillStyle=o,this.ctx.fillRect(ze(i-n),ze(a-n),ze(n*2),ze(n*2))}};function b(e,t,n,r={}){return{id:e,sizes:t,draw:n,...r}}let Ye=new Map,Xe=new Je;function Ze(e,t,n,r){let i=parseInt(r.slice(1),16),a=i>>16,o=i>>8&255,s=i&255,c=e.getImageData(0,0,t,n),l=c.data,u=new Uint8Array(t*n);for(let e=0;e<t*n;e++)l[e*4+3]>=128&&(u[e]=1);for(let e=0;e<n;e++)for(let r=0;r<t;r++){let i=e*t+r,c=i*4;u[i]?(r===0||r===t-1||e===0||e===n-1)&&(l[c]=a,l[c+1]=o,l[c+2]=s,l[c+3]=255):(r>0&&u[i-1]||r+1<t&&u[i+1]||e>0&&u[i-t]||e+1<n&&u[i+t])&&(l[c]=a,l[c+1]=o,l[c+2]=s,l[c+3]=255)}e.putImageData(c,0,0)}function Qe(e,t,n){return Ye.has(`${e.id}|${t}|${n}|${Ge()}`)}function $e(e,t,r){let i=`${e.id}|${t}|${r}|${Ge()}`,a=Ye.get(i);if(a)return Ye.delete(i),Ye.set(i,a),a;let[o,s]=e.sizes[t],c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`,{willReadFrequently:!0});if(n(l,`v4 bake: no 2D context for ${e.id}`),l.imageSmoothingEnabled=!1,e.draw(Xe.at(l,0,0,o,!1,r),o,s,t),Ze(l,o,s,qe(Te(Ve))),Ye.size>=600){let e=Ye.keys().next().value;e!==void 0&&Ye.delete(e)}return Ye.set(i,c),c}function et(){return Ye.size}function tt(){Ye.clear()}let nt=[];function rt(){return nt.splice(0)}function it(e,t,n,r,i,a,o,s){let c=$e(t,n,r);if(i=ze(i),a=ze(a),o?(e.save(),e.translate(i+c.width,a),e.scale(-1,1),e.drawImage(c,0,0),e.restore()):e.drawImage(c,i,a),t.anim){let[c,l]=t.sizes[n];t.anim(Xe.at(e,i,a,c,o,r),c,l,n,s)}if(t.hum){let[e,r]=t.sizes[n];nt.push({x:i+e/2,y:a+r/2,level:t.hum(s)})}}function at(e,t,r){n(t.length>=r,`v4: ${e} has ${t.length} entity types, needs at least ${r}`);let i=new Set;for(let r of t){n(!i.has(r.id),`v4: duplicate entity id ${r.id} in ${e}`),i.add(r.id),n(r.sizes.length>0,`v4: ${r.id} has no sizes`);for(let[e,t]of r.sizes)n(Number.isInteger(e)&&Number.isInteger(t)&&e>0&&t>0&&e<=96&&t<=96,`v4: ${r.id} has a bad size ${e}×${t}`)}}let ot=[`off-by-one`,`womm`,`npe`,`leak`,`race`,`heisenbug`,`bitflip`],st=[{id:`off-by-one`,wiki:`https://en.wikipedia.org/wiki/Off-by-one_error`,name:`Off-by-one`,frames:1,glyph:`⬜`,pick:!1},{id:`womm`,wiki:null,name:`Works on my machine`,frames:1,glyph:`⌛`,pick:!0},{id:`npe`,wiki:`https://en.wikipedia.org/wiki/Null_pointer`,name:`Null pointer exception`,frames:2,glyph:`🕳️`,pick:!1},{id:`leak`,wiki:`https://en.wikipedia.org/wiki/Memory_leak`,name:`Memory leak`,frames:3,glyph:`💧`,pick:!1},{id:`race`,wiki:`https://en.wikipedia.org/wiki/Race_condition`,name:`Race condition`,frames:5,glyph:`🏁`,pick:!1},{id:`heisenbug`,wiki:`https://en.wikipedia.org/wiki/Heisenbug`,name:`Heisenbug`,frames:8,glyph:`👻`,pick:!1},{id:`bitflip`,wiki:`https://en.wikipedia.org/wiki/Soft_error`,name:`Bit Flip`,frames:13,glyph:`⚡`,pick:!0}];function ct(e){return Object.fromEntries(ot.map(t=>[t,e(t)]))}ct(e=>{let t=st.find(t=>t.id===e);return n(t,`TIER_LIST has no ${e}`),t});let lt=[{id:`application`,name:`Application`,from:0},{id:`runtime`,name:`Runtime`,from:3},{id:`libraries`,name:`Libraries`,from:6},{id:`userspace`,name:`OS userspace`,from:10},{id:`kernel`,name:`Kernel`,from:15,boundary:`syscall`},{id:`drivers`,name:`Drivers`,from:22},{id:`firmware`,name:`Firmware`,from:31},{id:`ring-1`,name:`Ring −1`,from:42,boundary:`VM exit`},{id:`ring-2`,name:`Ring −2`,from:58,boundary:`SMI`},{id:`ring-3`,name:`Ring −3`,from:7*Math.max(...st.map(e=>e.frames)),boundary:`ME`}],ut=lt,dt=[{id:`internet`,name:`Internet`,from:0},{id:`browser`,name:`Browser`,from:55,boundary:`render`},{id:`application`,name:`Application`,from:120},{id:`bytecode`,name:`Bytecode`,from:190,boundary:`parse`},{id:`jit`,name:`JIT compiler`,from:265,boundary:`compile`},{id:`runtime`,name:`Garbage collector`,from:345},{id:`libraries`,name:`Libraries`,from:430},{id:`linker`,name:`Dynamic linker`,from:515,boundary:`dlopen`},{id:`userspace`,name:`OS userspace`,from:605},{id:`kernel-entry`,name:`System call entry`,from:705,boundary:`syscall`},{id:`kernel-vfs`,name:`Virtual file system`,from:760,boundary:`vfs_read`},{id:`kernel-mm`,name:`Memory management`,from:815,boundary:`filemap_read`},{id:`kernel-block`,name:`Block layer`,from:870,boundary:`submit_bio`},{id:`kernel-sched`,name:`Scheduler`,from:925,boundary:`schedule()`},{id:`kernel-arch`,name:`Interrupts`,from:980,boundary:`IRQ`},{id:`drivers`,name:`Device drivers`,from:1035},{id:`bus-fabric`,name:`PCI Express`,from:1130,boundary:`DMA`},{id:`firmware`,name:`UEFI`,from:1225,boundary:`ACPI`},{id:`vmm`,name:`Virtual devices`,from:1325,boundary:`virtio`},{id:`ring-1`,name:`Hypervisor`,from:1425,boundary:`VM exit`},{id:`ept`,name:`Extended page tables`,from:1525,boundary:`EPT`},{id:`ring-2`,name:`System Management Mode`,from:1625,boundary:`SMI`},{id:`smram`,name:`SMRAM`,from:1710,boundary:`TSEG`},{id:`ring-3`,name:`Management Engine`,from:1790,boundary:`HECI`},{id:`me-minix-user`,name:`MINIX 3 userspace`,from:1865,boundary:`AMT`},{id:`me-minix-kern`,name:`MINIX 3 microkernel`,from:1945,boundary:`IPC`},{id:`microcode`,name:`Microcode`,from:2030,boundary:`MSROM`},{id:`uarch`,name:`Microarchitecture`,from:2110,boundary:`μop`},{id:`rtl`,name:`Logic gates`,from:2190,boundary:`posedge`},{id:`cmos`,name:`Transistors`,from:2270,boundary:`M1`},{id:`litho`,name:`Silicon lattice`,from:2350,boundary:`13.5nm`},{id:`bandgap`,name:`Band gap`,from:2425,boundary:`1.1eV`},{id:`landauer`,name:`Landauer limit`,from:2500,boundary:`kT ln 2`}],ft=[{id:`slab-spa`,name:`1994 · The Slab Spa`,from:0,boundary:`1994`},{id:`kthread-kabin`,name:`1978 · The Kthread Kabin`,from:60,boundary:`1978`}],pt={kernel:`kernel-entry`},mt=dt.flatMap(e=>[...ut.filter(t=>pt[t.id]===e.id).map(e=>e.id),e.id]);for(let e of ut)n(mt.includes(e.id),`layers: Daily layer ${e.id} is neither in Endless nor split in it`);let ht=[...mt,...ft.map(e=>e.id)];function gt(e){return Object.fromEntries(ht.map(t=>[t,e(t)]))}for(let e of[lt,dt,ft])for(let t=1;t<e.length;t++)n(e[t].from>e[t-1].from,`layer thresholds must strictly increase`);let x={Fly:`fly`,Perch:`perch`,Hop:`hop`,Patrol:`patrol`,Zip:`zip`,Scuttle:`scuttle`,Float:`float`,Mirror:`mirror`,Grid:`grid`,Frozen:`frozen`},_t=[];function vt(){return _t}let yt={"cyber-monday":`CYBER MONDAY · 0% UPTIME`,"ada-lovelace-day":`HAPPY ADA LOVELACE DAY`,"new-year":`HAPPY NEW YEAR · Y2K SAFE`},bt=b(`ev-server-fire`,[[18,30]],e=>{e.box(1,8,16,22,`#2a3042`,`#14161f`);for(let t=0;t<5;t++)e.r(3,10+t*4,12,3,t%2?`#3a4258`:`#323a4e`),e.p(13,11+t*4,`#5a2020`);e.r(3,9,12,1,`#4a1810`)},{noFlip:!0,anim:(e,t,n,r,i)=>{let a=e=>Math.floor((Math.sin(i*9+e*1.7)+1)*1.5);for(let t=0;t<4;t++){let n=3+t*3,r=3+a(t);e.r(n,9-r,3,r,`#e8541e`),e.r(n+1,9-r+1,1,Math.max(1,r-2),`#ffc23a`)}e.glow(9,6,12,`rgba(255,120,40,0.35)`);let o=i*6%8;e.p(6+Math.round(+Math.sin(i)),Math.round(4-o*.5),`#6a6a72`)}}),xt=b(`ev-dead-rack`,[[16,26]],e=>{e.box(0,0,16,26,`#262a36`,`#12141b`);for(let t=0;t<6;t++)e.r(2,2+t*4,12,3,`#2e3342`),e.p(11,3+t*4,`#20242e`),e.p(12,3+t*4,`#20242e`)},{anim:(e,t,n,r,i)=>{Math.floor(i*2)%2==0&&e.p(12,11,`#ff3b3b`)}}),St=b(`ev-503`,[[30,20]],e=>{e.box(0,0,30,20,`#f4f1ea`,`#7a7f8f`),e.r(1,1,28,4,`#c9ccd6`),e.p(3,3,`#e0605e`),e.p(5,3,`#e6a23c`),e.p(7,3,`#59c08a`),e.t(`503`,8,15,`#d0605e`)},{text:!0,cap:1}),Ct=b(`ev-cart-error`,[[18,15]],e=>{e.r(0,1,3,1,`#55607a`),e.r(2,2,1,2,`#55607a`),e.frame(3,3,12,6,`#55607a`),e.r(4,5,10,1,`#8a93a8`),e.r(5,9,9,1,`#55607a`),e.disc(6,12,1,`#2a3042`),e.disc(12,12,1,`#2a3042`),e.disc(15,2,2,`#e0464a`),e.p(15,1,`#ffffff`),e.p(15,2,`#ffffff`),e.p(15,4,`#ffffff`)}),wt=b(`ev-throbber`,[[11,11]],e=>{e.ring(5,5,4,`#9aa3b8`)},{noFlip:!0,anim:(e,t,n,r,i)=>{let a=i*6;for(let t=0;t<3;t++){let n=a-t*.5;e.p(5+Math.round(Math.cos(n)*4),5+Math.round(Math.sin(n)*4),t===0?`#3d6cc4`:t===1?`#5b8ee6`:`#a8caf0`)}}}),Tt={application:[{event:`cyber-monday`,def:Ct},{event:`cyber-monday`,def:St},{event:`cyber-monday`,def:wt}],userspace:[{event:`cyber-monday`,def:bt},{event:`cyber-monday`,def:xt}]};function Et(e){return(Tt[e]??[]).map(e=>e.def)}let S=Math.round,C=Math.PI*2,w=(e,t)=>(e%t+t)%t;function T(e,t,n,r,i,a){r=S(r),i=S(i),r<=0||i<=0||(e.fillStyle=qe(a),e.fillRect(S(t),S(n),r,i))}function Dt(e,t,n,r){e.fillStyle=qe(r),e.fillRect(S(t),S(n),1,1)}function E(e,t,n,r,i,a){t=S(t),n=S(n),r=S(r),i=S(i);let o=Math.abs(r-t),s=-Math.abs(i-n),c=t<r?1:-1,l=n<i?1:-1,u=o+s;e.fillStyle=qe(a);for(let a=0;a<720;a++){if(e.fillRect(t,n,1,1),t===r&&n===i)return;let a=2*u;a>=s&&(u+=s,t+=c),a<=o&&(u+=o,n+=l)}}function D(e,t,n,r,i){e.fillStyle=qe(i);for(let i=-r;i<=r;i++){let a=Math.floor(Math.sqrt(r*r-i*i)+.35);e.fillRect(S(t-a),S(n+i),a*2+1,1)}}function O(e,t,n,r,i){e.fillStyle=qe(i);let a=Math.max(16,Math.ceil(r*6.5));for(let i=0;i<a;i++){let o=i*C/a;e.fillRect(S(t+Math.cos(o)*r),S(n+Math.sin(o)*r),1,1)}}function k(e,t,n,r,i,a){T(e,t,n,r,1,a),T(e,t,n+i-1,r,1,a),T(e,t,n,1,i,a),T(e,t+r-1,n,1,i,a)}function Ot(e,t,n,r,i,a,o,s,c=Math.max(12,S(r*.42))){let l=r+6,u=C/c,d=qe(a),f=qe(o),p=qe(s),m=(e,t,n,i)=>{let c=r-1,f=l*l,m=c*c;for(let a=-l;a<=l;a++){let o=a*a,s=Math.floor(Math.sqrt(f-o));for(let c=-s;c<=s;c++){let s=c*c+o;if(s<m||s>f)continue;let h=Math.sqrt(s),ee=.27-Math.max(0,(h-r)/6)*.09,g=w((Math.atan2(a,c)-i)/u,1),te=Math.abs(g-.5);te<=ee&&(e.fillStyle=h>=l-1.1||te>=ee-.045?p:d,e.fillRect(t+c,n+a,1,1))}}D(e,t,n,r,a),O(e,t,n,r-2,s),O(e,t,n,Math.max(8,S(r*.66)),o),D(e,t,n,Math.max(6,S(r*.54)),o)};if(typeof document<`u`){let a=Math.floor(w(i,u)/u*12)%12,o=l*2+2,s=l+1,h=Pe(`cog|${r}|${c}|${d}|${f}|${p}|${a}`,o,o,e=>{m(e,s,s,a/12*u)});e.drawImage(h,S(t)-s,S(n)-s)}else m(e,S(t),S(n),i);for(let o=0;o<6;o++){let c=i+o*C/6;E(e,t,n,t+Math.cos(c)*r*.72,n+Math.sin(c)*r*.72,a),T(e,t+Math.cos(c)*r*.76-1,n+Math.sin(c)*r*.76-1,2,2,s)}D(e,t,n,9,s),D(e,t,n,4,o)}function A(e,t,n,r,i,a){e.fillStyle=qe(a),e.fillRect(S(t),S(n),S(r),S(i))}let kt=()=>Pe(`v4-kernel-wall`,30,20,e=>{e.fillStyle=`#000000`,e.fillRect(0,0,30,20),e.fillStyle=`#555555`,e.fillRect(0,19,30,1),e.fillRect(29,0,1,20)}),At=()=>Pe(`v4-vault-plate`,40,26,e=>{e.fillStyle=`#000000`,e.fillRect(0,0,40,26),e.fillStyle=`#555555`,e.fillRect(0,0,40,1),e.fillRect(0,0,1,26)});function jt(e){return({ctx:t,W:n,H:r,t:i,col:a,i:o,s1:s,s2:c,s3:l,pulse:u})=>{let d=o%2==0?1:-1,f=28+l*42,p=Math.round(((s*n+d*i*f)%(n+12)+(n+12))%(n+12)-6),m=Math.round(c*r);o===0&&Math.abs(p-n/2)<2&&u(p,m),t.globalAlpha=.5,t.fillStyle=a(e),t.fillRect(p,m,3,1)}}function Mt({ctx:e,t,i:n,col:r,pulse:i},a,o,s,c){let l=Math.floor(t/s);l%4!==n||t-l*s>.2||(e.globalAlpha=.9,e.fillStyle=r(c),e.fillRect(a-1,o-1,2,2),i(a,o))}var Nt={"writing/binder.md":`# Field Manual Binder

The Field Manual binder’s framing copy: intro page, pencil notes, sealed-chapter messages, captions, and empty states.

## binder.intro.name
where: Field Manual intro page, under NAME
when: reading the intro page of the Field Manual
status: draft

intro — how to read this manual

## binder.intro.description
where: Field Manual intro page, first paragraph under DESCRIPTION
when: reading the intro page of the Field Manual
status: draft

Each chapter is one layer of the stack. A chapter stays sealed until your cursor has reached its layer.

## binder.intro.logging
where: Field Manual intro page, second paragraph under DESCRIPTION
when: reading the intro page of the Field Manual
status: draft

Log what you see by clicking it while you dive. Each page is stamped with the day you first saw it.

## binder.intro.rarity
where: Field Manual intro page, under RARITY
when: reading the intro page of the Field Manual
status: draft

Common things are there every day. Uncommon: about one day in two. Rare: one in five. Mythic: one in fourteen. Everyone’s stack holds the same things on a given day.

## binder.intro.see-also
where: Field Manual intro page, under SEE ALSO
when: reading the intro page of the Field Manual
status: draft

The index, at the back.

## binder.notes.pencilled
where: Field Manual notes page opposite Contents, in pencil handwriting
when: reading the front-matter spread of the Field Manual
status: draft

the deeper it goes, the stranger the wildlife.

## binder.sealed.heading
where: Field Manual sealed chapter spread, main line
when: opening a chapter whose layer the player has not reached yet
status: draft

The pages of this chapter are sealed.

## binder.sealed.reach
where: Field Manual sealed chapter spread, sub-line under the heading
when: opening a chapter whose layer the player has not reached yet
vars: {layer}
status: draft

Reach {layer} to open them.

## binder.title.logged-count
where: Field Manual title page, pencilled count under the title
when: the player has logged at least one entry
vars: {count}
status: draft

{count} logged so far

## binder.contents.gloss
where: Field Manual Contents page, footnote under the chapter list
when: viewing the table of contents
status: draft

Boxes are the entries filed in each chapter; filled ones are logged.

## binder.divider.sealed
where: Field Manual chapter divider page, subtitle under the chapter name
when: the chapter’s layer has not been reached yet
status: draft

Sealed until you reach this layer.

## binder.chapter.empty
where: Field Manual chapter listing page
when: a chapter has no entries or cross-reference stubs yet
status: draft

Nothing is filed here yet.

## binder.plate.caption
where: Field Manual entry plate page, caption text after "Figure 1-3a."
when: viewing a logged entry’s illustration plate
vars: {name}, {layer}
status: draft

{name} as observed in {layer}.

## binder.plate.rate-days
where: Field Manual entry plate page, pencilled rarity line after the rarity highlight
when: viewing a logged entry with a daily sighting rate
vars: {rate}
status: draft

{rate} of days

## binder.plate.rate-questions
where: Field Manual entry plate page, pencilled rarity line after the rarity highlight
when: viewing a logged topic-bound prop that appears with its questions
status: draft

comes with its questions

## binder.text.blank
where: Field Manual entry text page
when: viewing an entry that has not been logged yet
status: draft

This page intentionally left blank.

## binder.text.found-during
where: Field Manual entry text page, pencilled note beside the date stamp
when: the entry was logged during a specific prompt
vars: {prompt}
status: draft

found during “{prompt}” ✓

## binder.index.no-match
where: Field Manual Index page
when: the search query matches no logged entries
status: draft

No entry matches.

## binder.index.empty
where: Field Manual Index page
when: the player has not logged any entries yet
status: draft

Nothing logged yet. Click what you see while you dive.

## binder.tabs.title
where: the tab back to the title page (a ↩ precedes it)
when: the binder is open
max: 12
status: draft

Title

## binder.tabs.new-stamp
where: under the Title tab
when: exactly one stamp is unread
max: 20
vars: {count}
status: draft

{count} new stamp

## binder.tabs.new-stamps
where: under the Title tab
when: more than one stamp is unread
max: 20
vars: {count}
status: draft

{count} new stamps

## binder.tabs.contents
where: under the Title tab
when: no stamps are unread
max: 20
status: draft

and contents

## binder.tabs.index
where: the tab to the index (a → follows it)
when: the binder is open
max: 12
status: draft

Index

## binder.tabs.index-sub
where: under the Index tab
when: the binder is open
max: 20
status: draft

A–Z index

## binder.contents.sealed
where: a chapter's name on the Contents page
when: the player hasn't reached that chapter's layer
max: 50
vars: {name}
status: draft

{name} — sealed

## binder.contents.index
where: the last row of the Contents page
when: viewing the table of contents
max: 12
status: draft

Index

## binder.contents.stub-found
where: a cross-reference row in a chapter's contents
when: the entry it points to is logged
max: 60
vars: {name}, {tag}
status: draft

{name}, see {tag}

## binder.contents.stub-unfound
where: a cross-reference row in a chapter's contents
when: the entry it points to isn't logged yet
max: 40
vars: {chapter}
status: draft

???, see chapter {chapter}

## binder.index.search
where: the index's search box placeholder
when: the index page is open
max: 16
status: draft

search

## binder.volume.daily
where: a volume's spine on the shelf, its title page and spine-mark labels
when: the binder is open
max: 14
status: draft

Daily

## binder.volume.endless
where: a volume's spine on the shelf, its title page and spine-mark labels
when: the binder is open
max: 14
status: draft

Endless

## binder.volume.void
where: spine-mark labels for Volume III (its spine on the shelf stays blank until the Void exists)
when: the binder is open
max: 20
status: draft

The Nulland Void

## binder.title.volume
where: a volume's title page, under "Field Manual"
when: reading a volume's title page
max: 30
vars: {numeral}, {title}
status: draft

Volume {numeral} · {title}

## binder.shelf.spine-label
where: screen-reader label of a volume's spine on the shelf
when: the shelf is showing
vars: {numeral}, {title}
status: draft

Open Volume {numeral}, {title}

## binder.shelf.blank-label
where: screen-reader label of a blank spine on the shelf (Volume III)
when: the shelf is showing
vars: {numeral}
status: draft

Volume {numeral}, not yet written

## binder.shelf.note
where: a pencilled line under the shelf of Field Manual volumes
when: the shelf is showing
max: 60
status: draft

pick a volume.

## binder.tabs.shelf
where: the tab out to the shelf (a ↥ precedes it)
when: a volume is open
max: 12
status: draft

Shelf

## binder.tabs.shelf-sub
where: under the Shelf tab
when: a volume is open
max: 20
vars: {numeral}
status: draft

in Volume {numeral}

## binder.contents.see-volume
where: after a chapter's name on Volume II's contents, when all its pages are in Volume I
when: viewing Volume II's contents
max: 20
vars: {numeral}
status: draft

see Vol. {numeral}

## binder.plate.rate-runs
where: Field Manual entry plate page in Volume II, pencilled rarity line after the rarity highlight
when: viewing a logged Endless entry with a sighting rate
vars: {rate}
status: draft

{rate} of runs

## binder.spinemark.here
where: screen-reader label of the inked numeral in an entry's spine mark
when: viewing a logged entry's text page
vars: {numeral}, {title}
status: draft

In Volume {numeral}, {title}

## binder.spinemark.also
where: screen-reader label of a lit numeral in an entry's spine mark
when: the entry also appears in that volume
vars: {numeral}, {title}
status: draft

Also in Volume {numeral}, {title}: go there

## binder.spinemark.not
where: screen-reader label of a dark numeral in an entry's spine mark
when: the entry doesn't appear in that volume, or the volume isn't written yet
vars: {numeral}, {title}
status: draft

Not in Volume {numeral}, {title}
`,"writing/console.md":`# Console

The feedback line under the entry box, the prompt's scope row (chips or subtitle, and the sources badge) and the book's area above the entry box, and the entry box’s countdown placeholder.

## console.rejected
where: the first words of the feedback line under the entry box
when: the guess was not accepted
max: 30
status: draft

Not accepted

## console.missing-link
where: a link after “Not accepted” that opens a prefilled report
when: the guess was not accepted
max: 30
status: draft

Missing an answer?

## console.chip.in
where: the screen-reader label of a ✓ chip under the prompt (the ✓ icon says it on screen)
when: the prompt has chips (bank/chips.json)
max: 60
vars: {rule}
status: draft

Counts: {rule}

## console.chip.out
where: the screen-reader label of an ✗ chip under the prompt (the ✗ icon says it on screen)
when: the prompt has chips (bank/chips.json)
max: 60
vars: {rule}
status: draft

Doesn't count: {rule}

## console.sources.more
where: after the top source's name in the sources badge under the prompt
when: the category has more than one answer source
max: 6
vars: {n}
status: draft

+{n}

## console.sources.label
where: the screen-reader label of the sources badge (under the prompt and atop the end card's answer sheet)
when: the category has answer sources
max: 40
status: draft

Answers drawn from

## console.scope.button
where: the screen-reader label of the small book left of the prompt
when: always, during a prompt with a scope line
max: 60
status: draft

The full scope of this prompt

## console.duplicate
where: the feedback line under the entry box
when: the player typed an answer already accepted this game
max: 80
vars: {name}
status: draft

{name} is already on the stack

## console.suggestion
where: the feedback line under the entry box
when: a typo (the “Ask first” setting), or an alias or other non-canonical form (always), was corrected in place to the answer name and waits for Enter
max: 80
vars: {name}
status: draft

Corrected to '{name}'. Press Enter to submit.

## console.corrected
where: the feedback line under the entry box
when: a typo was corrected and the answer accepted on its own
max: 60
vars: {name}
status: draft

read as '{name}'

## console.countdown
where: the entry box’s placeholder while the prompt is being read
when: the first seconds of a round, before input opens
max: 30
vars: {secs}
status: draft

Prompt in {secs}s

## console.placeholder
where: the entry box's placeholder while answering
when: a round is open (or between rounds), on a screen wider than 520px
max: 34
status: draft

type an answer

## console.placeholder.narrow
where: the entry box's placeholder while answering, on a phone
when: a round is open (or between rounds), on a screen 520px wide or less
max: 20
status: draft

type an answer…

## console.ok
where: the entry box's submit button
when: a round is open
max: 4
status: draft

OK

## console.next
where: the button that replaces the entry box during the reveal (a ▾ follows it)
when: the reveal is up
max: 20
status: draft

Unwind further

## console.bios-footer
where: the BIOS-style footer under the console, one item per line: the key, a space, then what it does
when: the console looks like a BIOS screen
status: draft

- F10 Save
- Enter Select
- ESC Exit

## console.scroll-hint
where: the hint in scroll-only mode, one item per line, separated by squares
when: the player is scrolling the stack outside a game
status: draft

- scroll
- drag
- ↑ ↓
- PgUp PgDn
`,"writing/end-card.md":`# End card

The end-of-day card: headlines, the next-day footer, the Field Manual button and row details.

## end-card.headline.daily
where: the share text’s headline, in the daily game
when: the day is over
max: 60
vars: {frames}, {layer}
status: draft

{frames} {sq} {layer}

## end-card.headline.endless
where: the share text’s headline, in the strike modes (Endless)
when: the third strike ended the run
max: 60
vars: {frames}, {layer}
status: draft

KERNEL PANIC {sq} {frames} {sq} {layer}

## end-card.headline.aborted
where: the share text’s headline, in Endless
when: the player ended the run from the menu (Abort run)
max: 60
vars: {frames}, {layer}
status: draft

ABORTED {sq} {frames} {sq} {layer}

## end-card.summary.daily
where: the end card's summary line, under "nullion #n" and above the drawn stack
when: the day is over
max: 40
vars: {frames}
status: draft

{frames}

## end-card.summary.endless
where: the end card's summary line, under the ENDLESS chip and above the drawn stack
when: the third strike ended the run
max: 40
vars: {frames}
status: draft

KERNEL PANIC {sq} {frames}

## end-card.summary.aborted
where: the end card's summary line, under the ENDLESS chip and above the drawn stack
when: the player ended the run from the menu (Abort run)
max: 40
vars: {frames}
status: draft

ABORTED {sq} {frames}

## end-card.next.waiting
where: the footer of the end card, until the countdown starts, and in games that do not count down
when: the day is over
max: 60
status: draft

Unwind the next stack at midnight.

## end-card.next.countdown
where: the footer of the end card
when: the day is over; it ticks down to local midnight
max: 60
vars: {countdown}
status: draft

Next stack in {countdown}

## end-card.next.reload
where: the footer button of the end card
when: local midnight has passed with the end card still open
max: 40
status: draft

New stack ready {sq} reload

## end-card.manual.found
where: the line under “Field Manual” on the end card button
when: the day is over and at least one page is logged
max: 80
vars: {found}
status: draft

{found} logged {sq} click characters & props to log more

## end-card.manual.none
where: the line under “Field Manual” on the end card button
when: the day is over and no page is logged yet
max: 80
status: draft

Click characters & props in the stack to log them

## end-card.row.timed-out
where: a backtrace row’s detail, once opened
when: the round ended on the watchdog
max: 40
status: draft

Timed out {sq} no frames

## end-card.row.skipped
where: a backtrace row’s detail, once opened
when: the round was skipped
max: 40
status: draft

Skipped {sq} no frames

## end-card.link.missed
where: a link at the bottom of the end card
when: the day is over
max: 40
status: draft

Report a missed answer

## end-card.link.suggest
where: a link at the bottom of the end card
when: the day is over
max: 40
status: draft

Suggest a question

## end-card.sheet.search
where: the search box at the top of a backtrace row’s dropdown
when: the player opens a row’s dropdown at the end of the day
max: 30
status: draft

Search all answers…

## end-card.sheet.no-match
where: the answer sheet, in place of the list, when a search finds nothing
when: the player types a search that matches no answer to this prompt
max: 60
vars: {query}
status: draft

Nothing matches “{query}”.

## end-card.sheet.empty-tier
where: the answer sheet, in place of the list, for a tier with no answers
when: the player picks a tier tab with no answers (the tab is dimmed, count 0)
max: 40
status: draft

No answers here.

## end-card.sheet.you
where: after the player's own answer in the answer sheet, after a square separator
when: the player opens a row's dropdown at the end of the day
max: 8
status: draft

you

## end-card.endless.enter
where: the button under Share result on the daily end card
when: the day is over and no Endless run is waiting; pressing it lights up and drops into Endless
max: 30
status: draft

Enter endless ▾

## end-card.endless.resume
where: the button under Share result on the daily end card
when: the day is over and an unfinished Endless run is saved
max: 30
status: draft

Resume endless run ▾

## end-card.endless.best
where: under Share result on an Endless end card
when: an Endless run has ended and an earlier run went deeper (or as deep)
max: 60
vars: {frames}
status: draft

Your best: {frames}

## end-card.endless.new-best
where: under Share result on an Endless end card
when: an Endless run has ended deeper than any before
max: 60
vars: {frames}
status: draft

New best: {frames}

## end-card.endless.back
where: the button under the best line on an Endless end card
when: an Endless run has ended
max: 30
status: draft

Back to today’s stack ▴

## end-card.endless.reenter
where: the button under the best line on an Endless end card
when: an Endless run has ended; pressing it lights up and starts a new run
max: 30
status: draft

Re-enter endless ▾

## end-card.backtrace.daily
where: the heading over the end card's backtrace
when: the day is over
max: 30
status: draft

Today’s backtrace

## end-card.backtrace.endless
where: the heading over the end card's backtrace
when: an Endless run has ended
max: 30
status: draft

This run’s backtrace

## end-card.headline.bottom
where: the share text’s headline when an Endless run reaches the Landauer Limit bottom
when: the player reaches the bottom of Endless
max: 60
vars: {frames}, {layer}
status: draft

YOU’VE REACHED THE BOTTOM {sq} {frames} {sq} {layer}

## end-card.summary.bottom
where: the summary line under the pixel title on the Endless bottom victory card
when: the player reaches the bottom of Endless
max: 40
vars: {frames}
status: draft

{frames}

## end-card.true-endless.enter
where: the grayed-out button on the Endless bottom victory card
when: the player reaches the bottom of Endless before True Endless ships
max: 30
status: draft

Enter true endless ▾

## end-card.true-endless.unavailable
where: the notice shown when clicking the grayed-out Enter true endless button
when: True Endless is not yet available
max: 60
status: draft

Not available today.

## end-card.share.copy
where: the share button, where the device can't share natively
when: the end card is up
max: 20
status: draft

Copy result

## end-card.share.share
where: the share button, where the device can share natively
when: the end card is up
max: 20
status: draft

Share result

## end-card.share.copied
where: the share button, briefly
when: the result was copied
max: 20
status: draft

Copied ✓

## end-card.share.shared
where: the share button, briefly
when: the result was shared
max: 20
status: draft

Shared ✓

## end-card.share.failed
where: the share button, briefly
when: copying the result failed
max: 20
status: draft

Copy failed

## end-card.row.womm-tooltip
where: the tooltip on Works on my machine in a backtrace row (it has no article to link)
when: the player hovers that tier's name
max: 70
vars: {tier}, {frames}
status: draft

{tier}: +{frames} (the cliché “clever” pick)

## end-card.row.whats-this
where: the tooltip on a backtrace row's ↗ link (a search for the prompt)
when: the player hovers the link
max: 30
status: draft

What’s this?

## end-card.stats.heading
where: the heading over the all-time stats
when: the end card shows stats
max: 30
status: draft

Your all-time stats

## end-card.stats.played
where: the label under the number of days played
when: the end card shows stats
max: 14
status: draft

played

## end-card.stats.streak
where: the label under the current streak
when: the end card shows stats
max: 14
status: draft

streak

## end-card.stats.best-streak
where: the label under the best streak
when: the end card shows stats
max: 14
status: draft

best streak

## end-card.stats.avg-frames
where: the label under the average frames per day
when: the end card shows stats
max: 14
status: draft

avg frames

## end-card.stats.best-frames
where: the label under the best day's frames
when: the end card shows stats
max: 14
status: draft

best frames

`,"writing/layers.md":`# Layers

Each layer's one-line blurb and the tiny tags its critters wear as they despawn.
Ring −2 has no tags: time is stopped there, so nothing despawns.

## layers.internet.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Autonomous systems, BGP routes and undersea fiber above your machine

## layers.internet.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- TTL=0
- dropped

## layers.browser.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The DOM tree, CSS layout engine and GPU compositor framing your apps

## layers.browser.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- unmounted
- reflow

## layers.application.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The apps you click, tap and type into

## layers.application.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- closed
- minimized

## layers.bytecode.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Parsed syntax trees and virtual instructions before execution

## layers.bytecode.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- parsed
- folded

## layers.jit.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Just-in-time compilers forging hot loops into native machine code

## layers.jit.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- deopt!
- inlined

## layers.runtime.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The engine that runs your code and tidies up its memory

## layers.runtime.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- GC'd!
- swept!

## layers.libraries.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Shared code every program leans on

## layers.libraries.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- unloaded
- dlclose

## layers.linker.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The dynamic linker resolving symbols and wiring shared objects together

## layers.linker.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- resolved
- bound

## layers.userspace.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The operating system’s own programs and services

## layers.userspace.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- SIGTERM
- reaped

## layers.kernel-entry.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The syscall gate, seccomp checks and VFS facade into Ring 0

## layers.kernel-entry.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- EACCES
- trapped

## layers.kernel-vfs.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Paths walked to inodes, mounts and the one interface every filesystem speaks

## layers.kernel-vfs.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- ENOENT
- unlinked

## layers.kernel-mm.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Page tables, the page cache and the reclaim that frees memory nobody touched

## layers.kernel-mm.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- paged out!
- reclaimed

## layers.kernel-block.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Bios merged into requests, queued and sent down to the disk

## layers.kernel-block.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- EIO
- merged

## layers.kernel-sched.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Run queues and time slices: who gets the CPU next, and who sleeps

## layers.kernel-sched.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- preempted
- yielded

## layers.kernel.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The core of the operating system, in charge of everything above

## layers.kernel.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- paged out!
- preempted

## layers.kernel-arch.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Interrupt controllers, spinlocks, RCU and raw hardware bridges

## layers.kernel-arch.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- EOI
- TLB flush

## layers.drivers.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The translators between the operating system and the hardware

## layers.drivers.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- unplugged
- DMA done

## layers.bus-fabric.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

PCIe lanes, DMA rings and memory-mapped I/O crisscrossing the board

## layers.bus-fabric.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- ARB lost
- posted

## layers.firmware.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Code built into the hardware that starts the machine

## layers.firmware.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- halt
- POST ok

## layers.vmm.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Virtual device models pretending to be disks, NICs and consoles

## layers.vmm.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- virtio!
- emulated

## layers.ring-1.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The hypervisor, running whole operating systems as guests

## layers.ring-1.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- vmexit
- trapped

## layers.ept.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Two-dimensional nested page tables and IOMMU quarantine gates

## layers.ept.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- EPT viol!
- remapped

## layers.ring-2.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

System Management Mode, which can pause everything above it

## layers.smram.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Locked hardware-shielded memory invisible to the OS and hypervisor

## layers.smram.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- RSM
- locked

## layers.ring-3.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The Intel Management Engine, a hidden computer inside your computer

## layers.ring-3.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- 0x00
- bit-rot

## layers.me-minix-user.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

A tiny hidden MINIX 3 userspace running even when your PC is off

## layers.me-minix-user.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- AMT idle
- IPC wait

## layers.me-minix-kern.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The message-passing microkernel deep inside the management core

## layers.me-minix-kern.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- SENDREC
- blocked

## layers.microcode.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

ROM sequences behind complex instructions, and the signed patches loaded over them

## layers.microcode.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- patched
- #UD

## layers.uarch.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Out-of-order μops, branch predictors and L1/L2/L3 cache banks

## layers.uarch.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- mispredict!
- flushed

## layers.rtl.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

NAND gates, flip-flops and the clock tree pulsing in lockstep

## layers.rtl.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- metastable
- latched

## layers.cmos.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

FinFET transistors, doped wells and stacked copper metal interconnects

## layers.cmos.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- leaked
- drifted

## layers.litho.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

13.5nm EUV interference fringes etched into crystalline silicon

## layers.litho.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- diffracted
- etched

## layers.bandgap.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

Valence and conduction bands where electrons tunnel through barriers

## layers.bandgap.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- tunneled!
- recombined

## layers.landauer.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

The thermodynamic floor of computation: kT ln 2 per erased bit

## layers.landauer.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- kT ln 2
- erased

## layers.slab-spa.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

1994 · Misty cedar bathhouse of kmalloc caches, freelist pools & OOM steam vents

## layers.slab-spa.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- kmalloc
- steamed

## layers.kthread-kabin.blurb
where: the line under the layer's name in the right-hand stack tooltip, and shown as the player enters the layer
when: the player reaches the layer, or hovers or clicks its badge
max: 100
status: draft

1978 · Cozy timber cabin where off-duty kworkers chop workqueue logs by a softirq hearth

## layers.kthread-kabin.exit
where: a tiny tag over a critter of this layer as it despawns
when: a critter of this layer leaves the screen; one variant is picked at random
max: 14
status: draft

- kworker
- wake!
`,"writing/menu.md":`# Menu

The in-game menu: the ≡ key at the left of the top bar, or Esc. The clock never stops while it is open, so where a
round is timed it shows the time left in the title face (digits, not words).

## menu.resume
where: the menu's first button
when: the menu is open
max: 16
status: draft

Resume

## menu.day.restart
where: a grayed-out menu button, in the daily game
when: the menu is open during the day (one stack a day: never enabled)
max: 16
status: draft

Restart

## menu.manual
where: a small menu button that opens the Field Manual, in the daily game
when: the menu is open during the day
max: 16
status: draft

Field Manual

## menu.settings
where: a small menu button that opens Settings, in the daily game
when: the menu is open during the day
max: 16
status: draft

Settings

## menu.run.restart
where: a menu button in Endless; it ends this run and starts a new one
when: the menu is open during a run
max: 24
status: draft

Restart run

## menu.run.restart.confirm
where: the same button, after one press (a second press acts)
when: the player pressed Restart run once
max: 24
status: draft

Press again: restart

## menu.run.abort
where: a menu button in Endless; it ends this run and shows its end card
when: the menu is open during a run
max: 24
status: draft

Abort run

## menu.run.abort.confirm
where: the same button, after one press (a second press acts)
when: the player pressed Abort run once
max: 24
status: draft

Press again: abort

## menu.run.back
where: a menu button in Endless; it ends this run and returns to the day's end card
when: the menu is open during a run
max: 24
status: draft

Back to today's stack

## menu.run.back.confirm
where: the same button, after one press (a second press acts)
when: the player pressed Back to today's stack once
max: 24
status: draft

Press again: end run

## menu.run.recorded
where: a line under the Endless menu buttons
when: one of them is armed and the run has at least one answer
max: 60
status: draft

The run is kept in your log, marked aborted.

## menu.run.unrecorded
where: a line under the Endless menu buttons
when: one of them is armed and nothing has been answered in this run
max: 60
status: draft

Nothing answered yet: the run leaves no record.

## menu.esc
where: the foot of the menu, after an Esc key cap
when: the menu is open
max: 16
status: draft

resume
`,"writing/notices.md":`# Notices

The dismissible notice bar at the top of the page.

## notices.daily.invalid
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and today’s saved game is unreadable
max: 140
vars: {reason}
status: draft

Your stack for today could not be restored ({reason}). Restarting the unwind.

## notices.daily.resumed
where: the dismissible notice bar at the top of the page
when: the page loads and today’s unfinished game is restored
max: 100
status: draft

Resuming today's stack. The clock was ticking while you were away.

## notices.stats.reset
where: the notice bar, and under the stats on the end card (an error)
when: the day is over and the saved stats were unreadable
max: 120
vars: {reason}
status: draft

Your saved stats could not be read ({reason}) and were reset.

## notices.storage.reset
where: the dismissible notice bar at the top of the page (an error)
when: saved data without a notice of its own (settings, the Endless run log or best, the binder's page) was unreadable and is reset
max: 160
vars: {reason}
status: draft

Some saved data could not be read ({reason}) and was reset.

## notices.tutorial.unavailable
where: the dismissible notice bar at the top of the page (an error)
when: the player opens How to play and its answers fail to load (usually the network)
max: 140
vars: {reason}
status: draft

How to play could not load its answers ({reason}). Try again in a moment.

## notices.manual.unreadable
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and the saved Field Manual is unreadable
max: 140
vars: {reason}
status: draft

Your Field Manual could not be read ({reason}) and was reset.

## notices.manual.dropped
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and the saved Field Manual names pages that no longer exist
max: 200
vars: {pages}
status: draft

Some Field Manual pages no longer exist and were removed: {pages}.

## notices.endless.invalid
where: the dismissible notice bar at the top of the page (an error)
when: Endless starts and the saved run (or the stored best) is unreadable
max: 140
vars: {reason}
status: draft

Your saved Endless run could not be restored ({reason}). Unwinding a new stack. 

## notices.endless.resumed
where: the dismissible notice bar at the top of the page
when: Endless starts and an unfinished run is restored
max: 100
status: draft

Resuming your endless run. The clock was ticking while you were away.
`,"writing/player.md":`# Player menu

The player menu, opened from the cursor icon in the top-left dock: six tabs styled after \`/proc/self\`. The style is
flavour only; labels stay plain English. Debug-only for now (the Real/Sample switch and "sample data" tag are debug
UI and stay in code).

## player.title
where: the player menu's title bar
when: the menu is open
max: 20
status: draft

/proc/self

## player.tab.you
where: the first tab of the player menu
when: the menu is open
max: 14
status: draft

You

## player.tab.history
where: the second tab of the player menu
when: the menu is open
max: 14
status: draft

History

## player.tab.achievements
where: the third tab of the player menu
when: the menu is open
max: 14
status: draft

Achievements

## player.tab.cursor
where: the fourth tab of the player menu (cosmetics)
when: the menu is open
max: 14
status: draft

Cursor

## player.tab.consumables
where: the fifth tab of the player menu
when: the menu is open
max: 14
status: draft

Consumables

## player.tab.tapes
where: the sixth tab of the player menu (finished Endless runs)
when: the menu is open
max: 14
status: draft

Tapes

## player.path.you
where: the dim shell line above the You tab's content
when: the You tab is shown
max: 30
status: draft

$ cat /proc/self/status

## player.path.history
where: the dim shell line above the History tab's content
when: the History tab is shown
max: 30
status: draft

$ cat /proc/self/maps

## player.path.achievements
where: the dim shell line above the Achievements tab's content
when: the Achievements tab is shown
max: 30
status: draft

$ cat /proc/self/capabilities

## player.path.cursor
where: the dim shell line above the Cursor tab's content
when: the Cursor tab is shown
max: 30
status: draft

$ cat /proc/self/personality

## player.path.consumables
where: the dim shell line above the Consumables tab's content
when: the Consumables tab is shown
max: 30
status: draft

$ cat /proc/self/limits

## player.path.tapes
where: the dim shell line above the Tapes tab's content
when: the Tapes tab is shown
max: 30
status: draft

$ ls /proc/self/fd

## player.empty.none
where: the You and History tabs, in place of stats
when: no daily stack has been finished yet
max: 40
status: draft

No finished days yet.

## player.empty.invalid
where: the You and History tabs, in place of stats
when: the stored stats record can't be parsed
max: 120
vars: {reason}
status: draft

Your stats record can't be read: {reason}

## player.you.kicker
where: the You tab's headline, small, above the deepest layer's name
when: the You tab is shown
max: 24
status: draft

Deepest you've gone

## player.you.rarest
where: the You tab's headline, under the deepest layer's name
when: the player has at least one accepted answer
max: 40
vars: {tier}
status: draft

Rarest answer: {tier}

## player.you.played
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Days played

## player.you.streak
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Current streak

## player.you.best-streak
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Best streak

## player.you.in-a-row
where: the value of the streak rows on the You tab
when: the You tab is shown
max: 20
vars: {n}
status: draft

{n} in a row

## player.you.deepest
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Deepest daily

## player.you.average
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Average depth

## player.you.frames
where: the value of the depth rows on the You tab
when: the You tab is shown
max: 20
vars: {n}
status: draft

{n} frames

## player.you.bitflips
where: a stat row on the You tab: how many Bit Flip answers
when: the You tab is shown
max: 24
status: draft

Bit Flips

## player.you.womm
where: a stat row on the You tab: how many Works on my machine answers
when: the You tab is shown
max: 24
status: draft

Works on my machine

## player.you.endless
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Best Endless run

## player.you.endless-none
where: the value of the Best Endless run row
when: no Endless run has finished yet
max: 20
status: draft

none yet

## player.you.endless-invalid
where: under the stat rows on the You tab
when: the stored Endless best couldn't be read and was removed
max: 140
vars: {reason}
status: draft

Your Endless best couldn't be read and was removed: {reason}

## player.history.depth
where: the History tab's heading over the bar chart
when: the History tab is shown
max: 30
status: draft

Depth per day

## player.history.calendar
where: the History tab's heading over the streak calendar
when: the History tab is shown
max: 30
vars: {n}
status: draft

Last {n} days

## player.achievements.count
where: the top of the Achievements tab
when: the Achievements tab is shown
max: 30
vars: {earned}, {total}
status: draft

{earned} of {total} earned

## player.achievements.hidden
where: an achievement's name
when: it is a hidden achievement the player hasn't earned
max: 6
status: draft

???

## player.achievements.open-all
where: a key at the top of the Achievements tab
when: some earned achievements are still unopened
max: 16
vars: {n}
status: draft

Open all {n}

## player.achievements.unread-label
where: an unopened plate, read aloud
when: an earned achievement is waiting to be opened
max: 60
vars: {name}
status: draft

{name}, new: open it

## player.achievements.close
where: the achievement pop-up's close key, read aloud
when: the pop-up is open
max: 10
status: draft

Close

## player.achievements.estimate
where: a mark beside the tier in an achievement's pop-up
when: its tier is a designed estimate (until play data exists)
max: 6
status: draft

est.

## player.achievements.estimate-tip
where: the tooltip on the est. mark
when: hovering it
max: 60
status: draft

Rarity is an estimate until enough people have played

## player.achievements.hidden-desc
where: a hidden achievement's pop-up, in place of its description
when: it is hidden and not yet earned
max: 60
status: draft

A secret. Its height is the only hint.

## player.achievements.earned-day
where: an earned achievement's pop-up
when: it was earned in a daily
max: 40
vars: {n}, {date}
status: draft

Earned on #{n} · {date}

## player.achievements.earned-at
where: an earned achievement's pop-up
when: it was earned in Endless
max: 30
vars: {date}
status: draft

Earned {date}

## player.achievements.unlocks
where: an achievement's pop-up
when: earning it unlocks something
max: 50
vars: {what}
status: draft

Unlocks {what}

## player.achievements.progress
where: a locked achievement's pop-up
when: it counts towards a goal
max: 20
vars: {n}, {goal}
status: draft

{n} of {goal}

## player.achievements.locked
where: a locked achievement's pop-up
when: it has no count to show
max: 10
status: draft

Locked

## player.achievements.invalid
where: the top of the Achievements tab
when: a record it is computed from could not be read and was removed
max: 160
vars: {reason}
status: draft

Some of your history couldn't be read and was removed: {reason}

## player.achievements.group.descent
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Descent

## player.achievements.group.answers
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Answers

## player.achievements.group.showing-up
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Showing up

## player.achievements.group.endless
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Endless

## player.achievements.group.field-manual
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Field Manual

## player.achievements.group.secret
where: a shelf heading on the Achievements tab
when: the tab is shown
max: 16
status: draft

Secret

## player.achievements.earned
where: above the name on the toast or the flying plate when one is earned
when: the end card has settled after it was earned
max: 24
status: draft

Achievement earned

## player.achievements.more
where: a toast shown before the rest when more than three are earned at once
when: four or more earned at once
max: 20
vars: {n}
status: draft

+{n} more

## player.cursor.hat
where: the Cursor tab's heading over the hat choices
when: the Cursor tab is shown
max: 16
status: draft

Hat

## player.cursor.brackets
where: the Cursor tab's heading over the bracket colour choices
when: the Cursor tab is shown
max: 16
status: draft

Brackets

## player.cursor.limited
where: a tag on a cosmetic
when: it is free for everyone for a limited time
max: 8
status: draft

limited

## player.cursor.kept
where: a tag on a cosmetic
when: the player made it permanent by finding its easter egg
max: 8
status: draft

kept

## player.cursor.note
where: under the cosmetic choices on the Cursor tab
when: the Cursor tab is shown
max: 120
status: draft

Limited items are free for everyone for a while. Kept ones were made yours by an easter egg.

## player.consumables.scope
where: the top of the Consumables tab
when: the Consumables tab is shown
max: 60
status: draft

Used in Endless and True Endless.

## player.consumables.ready
where: a consumable card's count
when: it is an unlock rather than a count (Fast-dive)
max: 8
status: draft

ready

## player.tapes.empty
where: the Tapes tab
when: no Endless run has finished yet
max: 60
status: draft

Every finished Endless run becomes a tape here.

## player.tapes.name
where: a tape's label on the Tapes tab
when: the Tapes tab is shown
max: 16
vars: {n}
status: draft

Tape #{n}

## player.tapes.landauer
where: under a tape's label
when: the run reached the Landauer limit
max: 50
vars: {date}
status: draft

Landauer limit {sq} {date}

## player.tapes.panic
where: under a tape's label
when: the run ended in a kernel panic
max: 70
vars: {layer}, {date}
status: draft

Kernel panic in {layer} {sq} {date}

## player.tapes.play
where: the button beside a tape
when: its backtrace is folded
max: 12
status: draft

Play back

## player.tapes.eject
where: the button beside a tape
when: its backtrace is open
max: 12
status: draft

Eject

## player.tapes.more
where: the end of an open tape's backtrace
when: the run had more rounds than are shown
max: 24
vars: {n}
status: draft

+{n} more

## player.tapes.timeout
where: a backtrace row on a tape
when: that round timed out
max: 16
status: draft

timed out

## player.tapes.heart
where: the right of a timed-out backtrace row
when: that round timed out
max: 12
status: draft

−1 RAM
`,"writing/quips.md":`# Dynamic Reveal Quips

Prose pools for the dynamic reveal quip engine (\`src/game/quip-engine.ts\`), loaded via \`src/text.ts\` (\`variants('quips.*')\`).
The \`quips.neutral.*\` pools are each tier's plain line: most reveals show one (the walkthrough too), so they get the
most variants. A tier line describes the answer as that kind of bug; no head counts (there is no player data yet).
All lines must stay \`<= 60\` characters even after \`{layer}\` is replaced with the longest Endless layer name (\`System Management Mode\`, 22 chars).

## quips.neutral.off-by-one
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on an Off-by-one answer (neutral fallback or Round 0)
max: 60
status: draft

- First thing everyone reaches for.
- Right at the top of the list.
- The default, for a reason.
- Top of the stack. Everyone pushes this one.
- Counts, and almost everyone said it.
- Hard to miss. Easy to guess.
- The answer the prompt was fishing for.
- Off by nothing: the obvious one.
- Straight from the front of the queue.
- Everyone’s first guess. Still a frame.

## quips.neutral.womm
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Works on my machine answer (neutral fallback or Round 0)
max: 60
status: draft

- Felt obscure. Half the room picked it.
- Typed to seem clever. So was everyone’s.
- Works on your machine. And on theirs.
- The clever pick every clever player picks.
- Reproduced locally by almost everyone.
- An inside joke with a very big inside.
- Everyone’s favorite “secret” answer.
- Clever, and somehow still crowded.

## quips.neutral.npe
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Null pointer exception answer (neutral fallback or Round 0)
max: 60
status: draft

- A step past the obvious.
- Known to most. First to few.
- Common enough, though not first to mind.
- Past the front row, still well known.
- A familiar name, slightly buried.
- Skipped the headline, took the next line.
- Not the default, but not far off.
- Familiar, just not the first reflex.
- Second thought, solid answer.

## quips.neutral.leak
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Memory leak answer (neutral fallback or Round 0)
max: 60
status: draft

- Slipped past most people.
- Most people walked right past this one.
- Quietly sitting below the surface.
- Fewer people think to look here.
- Starting to thin out down here.
- Leaks out of most memories. Not yours.
- Off the main path. Few look this far.
- Hard to spot until you go looking.
- The kind of answer that goes unnoticed.

## quips.neutral.race
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Race condition answer (neutral fallback or Round 0)
max: 60
status: draft

- Hard to reproduce. You reproduced it.
- Only shows up under the right timing.
- Now you’re pulling from the back shelf.
- Rare timing. Almost nobody grabs this.
- Blink and you’d have missed it.
- Intermittent. Today it showed up.

## quips.neutral.heisenbug
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Heisenbug answer (neutral fallback or Round 0)
max: 60
status: draft

- Gone the moment anyone else looks.
- Vanishes when most people look.
- A deep cut. Almost everyone misses this.
- That one hides from nearly everyone.
- Barely on the map, and you still found it.
- You weren’t supposed to observe that.

## quips.neutral.bitflip
where: the reveal line under the answer, when no dynamic pattern fires
when: the player lands on a Bit Flip answer (neutral fallback or Round 0)
max: 60
status: draft

- Cosmic ray territory. Almost nobody finds this.
- The one answer the board was hiding.
- One flipped bit in a billion. This one.
- Statistically unlikely, yet here you are.
- Nobody expects anyone to type that.
- The rarest answer on the board. Found.

## quips.dim.shallow
where: the reveal line under the answer
when: the player has been consistently landing shallow answers (Off-by-one / WOMM / NPE)
max: 60
vars: {layer}
status: draft

- Holding steady near the top frames.
- Staying comfortably close to {layer}.
- One frame at a time up here.
- Steady, and staying near the surface.
- Same altitude as last round.

## quips.dim.deep
where: the reveal line under the answer
when: the player has been consistently landing deep answers (Race condition and deeper; in Daily, three Memory leak or deeper in a row)
max: 60
vars: {layer}
status: draft

- Straight through {layer}. No stalls.
- Living down in the deep end of the stack.
- Consistently pulling from the bottom shelf.
- Another deep cut. Not slowing down.
- Deep again. This is a pattern now.

## quips.dim.break-up
where: the reveal line under the answer
when: the player breaks sharply deeper than their established shallow baseline
max: 60
vars: {layer}
status: draft

- Flat baseline, then an abrupt spike.
- Out of nowhere, straight into {layer}.
- Broke off the surface in one jump.
- Sharp recovery. Straight down the stack.

## quips.dim.break-down
where: the reveal line under the answer
when: the player drops sharply shallower than their established deep baseline (or fades late in Endless)
max: 60
status: draft

- Early peak, steady decay since.
- Back toward the surface after all that digging.
- Losing depth after a strong stretch.
- Taking a breather after the deep end.

## quips.dim.fuzzer
where: the reveal line under the answer
when: the player has been submitting multiple rejected guesses before landing an answer
max: 60
status: draft

- Threw inputs at the parser until one stuck.
- Noisy input stream. Something finally matched.
- Several rejects, then a match.
- Fuzzed the prompt until it gave.

## quips.dim.womm-habit
where: the reveal line under the answer
when: the player repeatedly lands on Works on my machine answers (the clever pick: say “clever pick”, not WOMM)
max: 60
status: draft

- Works on your machine. Nowhere else.
- Committed to the clever picks this run.
- Another clever pick. The pattern shows.

## quips.dim.cleaned-up
where: the reveal line under the answer
when: a previously noisy fuzzer lands a clean first-try answer
max: 60
status: draft

- Stopped fuzzing. Found a clean symbol.
- Noise cleared. First-try match.
- No rejects this time. Clean input.

## quips.dim.reflexive
where: the reveal line under the answer
when: the player consistently submits answers very early in the clock
max: 60
status: draft

- Muscle memory beat the parser.
- Zero-latency keyboard response.
- Snap-locking prompts before the clock moves.
- Answering before the clock settles.

## quips.dim.clock-rider
where: the reveal line under the answer
when: the player consistently deliberates deep into the watchdog timer
max: 60
status: draft

- Milking every last tick on the watchdog.
- Consistently cutting it close on the clock.
- No rush. The watchdog can wait.

## quips.dim.idle-skipper
where: the reveal line under the answer
when: the player repeatedly lets rounds time out with zero keystrokes
max: 60
status: draft

- Skipped that branch. Zero keystrokes.
- Hands off the keyboard on that one.
- No input, no frames. Again.

## quips.dim.oscillating
where: the reveal line under the answer
when: the player alternates between shallow and deep extremes across rounds
max: 60
status: draft

- No stable depth. Just alternating extremes.
- Feast or famine across this stack.
- Swinging from surface to basement and back.

## quips.pair.fuzzer-deep
where: the reveal line under the answer
when: both fuzzer and deep habits are active on the same round
max: 60
status: draft

- High input rate. Still unwinding deep.
- Flooded the parser, still landed deep.

## quips.pair.fuzzer-shallow
where: the reveal line under the answer
when: both fuzzer and shallow habits are active on the same round
max: 60
status: draft

- High input rate. Still dropping one frame.
- Threw guesses at it. Still took the default.

## quips.pair.clock-rider-shallow
where: the reveal line under the answer
when: both clock-rider and shallow habits are active on the same round
max: 60
status: draft

- Full clock spent. Returned a surface frame.
- Still hugging the clock. Still dropping one frame.

## quips.pair.clock-rider-deep
where: the reveal line under the answer
when: both clock-rider and deep habits are active on the same round
max: 60
vars: {layer}
status: draft

- Took every second. Found the deep symbol.
- Burned the clock, yet landed in {layer}.

## quips.pair.reflexive-shallow
where: the reveal line under the answer
when: both reflexive and shallow habits are active on the same round
max: 60
status: draft

- Still locking fast. Still hugging the surface.
- Instant submit. One frame down.

## quips.pair.reflexive-deep
where: the reveal line under the answer
when: both reflexive and deep habits are active on the same round
max: 60
vars: {layer}
status: draft

- Zero-latency submit into {layer}.
- Still twitch-locking. Still unwinding deep.

## quips.pair.womm-habit-break-up
where: the reveal line under the answer
when: a chronic WOMM player suddenly breaks up into a rare tier
max: 60
status: draft

- Clever picks all stack, then a real deep cut.

## quips.stakes.brink
where: the reveal line under the answer in Endless mode
when: the player drops down to their final RAM stick
max: 60
status: draft

- One RAM stick left. Still refusing to segfault.
- Down to the last stick of RAM. Watch the clock.

## quips.stakes.healed
where: the reveal line under the answer in Endless mode
when: a Bit Flip restores a lost RAM stick
max: 60
status: draft

- Bit Flip reseated a RAM stick.
- Cosmic ray bought you another stick of RAM.

## quips.stakes.new-best
where: the reveal line under the answer in Endless mode
when: the player passes their personal best Endless depth
max: 60
status: draft

- Deeper than you’ve ever been.
- New personal depth record on this run.

## quips.stakes.milestone-ring-2
where: the reveal line under the answer in Endless mode
when: the player crosses into Ring -2 (SMM) for the first time in the run
max: 60
status: draft

- Below the hypervisor. Time stops down here.
- Entered Ring −2. The OS is frozen above you.

## quips.stakes.milestone-uarch
where: the reveal line under the answer in Endless mode
when: the player crosses into Microarchitecture for the first time in the run
max: 60
status: draft

- Past the firmware, into branch predictors.
- Inside microarchitecture. Bare metal ahead.

## quips.stakes.milestone-landauer
where: the reveal line under the answer in Endless mode
when: the player crosses into Landauer Limit for the first time in the run
max: 60
status: draft

- Thermodynamic floor. One bit at a time.
- Landauer’s limit. Nowhere deeper to go.

## quips.one-off.deleted-better
where: the reveal line under the answer
when: the player typed a valid deeper answer, backspaced out of it, and submitted a shallower one
max: 60
status: draft

- Had a deeper symbol. Backspaced out of it.
- Typed a rarer answer, then talked yourself out.

## quips.one-off.autocorrect-rescue
where: the reveal line under the answer
when: significant fuzzy matching saves a rare answer (or saves the player repeatedly)
max: 60
status: draft

- Saved by fuzzy matching. Barely.
- The parser is doing heavy lifting today.

## quips.one-off.duplicate-freeze
where: the reveal line under the answer
when: the player repeatedly tries to submit an answer already locked on the stack
max: 60
status: draft

- Still on the stack from earlier.
- Tried to push a frame that’s already there.

## quips.one-off.sub-2s-sniper
where: the reveal line under the answer
when: the player lands a rare answer cleanly in under two seconds
max: 60
status: draft

- Sub-two-second submit. Either genius or cached.
- Under two seconds for a rare cut.

## quips.one-off.watchdog-commit
where: the reveal line under the answer
when: the watchdog timer expires and auto-submits a valid answer sitting in the input
max: 60
status: draft

- Watchdog flushed the buffer. It compiled.
- Committed by timeout. Still valid.
- The watchdog hit Enter for you.

## quips.one-off.dead-air-huddle
where: the reveal line under the answer
when: the player stays silent for 14+ seconds, then types and lands a clean rare answer quickly
max: 60
status: draft

- Long silence, then straight to the answer.
- Quiet for most of the clock, then a clean hit.

## quips.one-off.clutch-mode
where: the reveal line under the answer in Endless mode
when: the player pulls markedly rarer answers while down to one RAM stick
max: 60
status: draft

- Coasts on three sticks. Hunts Bit Flips on one.
- One RAM stick left seems to sharpen your aim.

## quips.one-off.priorities
where: the reveal line under the answer
when: the player clicks Field Manual props during the reveal right after a timeout or RAM stick loss (Daily too: no RAM-stick words)
max: 60
status: draft

- Missed the round, logged a prop. Priorities.
- Ignoring the stack trace to poke the scenery.

## quips.one-off.curtain-peeker
where: the reveal line under the answer
when: the player toggles the reveal curtain hide/show repeatedly
max: 60
status: draft

- The stack does not change when you blink.
- Toggled the veil repeatedly. Still the same stack.

## quips.one-off.phoning-a-friend
where: the reveal line under the answer
when: tab-away or paste telemetry correlates with unusually rare answers (report the timing; never claim a lookup)
max: 60
status: draft

- Context switch detected. Convenient timing.
- A detour, then a rare answer.
- The rare ones arrive after a detour.
`,"writing/reveal.md":`# Reveal

What the tier reveal says once a dive lands: the time-out lines. Each tier's line is \`quips.neutral.*\` in quips.md.

## reveal.timeout.title
where: the big title of the reveal after a time-out
when: the watchdog ran out on a prompt
max: 20
status: draft

Time’s up

## reveal.timeout.rejected
where: the reveal line after a time-out, when the last guess was rejected
when: the watchdog ran out and the final guess was not accepted
max: 60
vars: {guess}
status: draft

{guess}: Not accepted

## reveal.timeout.line
where: the reveal line after a time-out with no rejected guess
when: the watchdog ran out, or the round was skipped, with nothing typed (also the quip engine's time-out line)
max: 60
status: draft

No answer, so no frames this round.

## reveal.outside-note
where: the line under the answer in the reveal, for an answer found on Wikipedia but not in the answer list
when: debug only (Outside answers on): the guess missed the bank and its Wikipedia article says it is the prompt's kind of thing
max: 60
status: draft

Not on our list yet: found on Wikipedia, unverified.
`,"writing/settings.md":`# Settings

The Settings menu: each switch's name, stops and hints, the volume, search engine and missed-guesses rows, and
the bank version's tooltip. Error messages stay in code.

## settings.sound.title
where: the Sound switch's name in Settings
when: Settings is open
max: 24
status: draft

Sound

## settings.sound.off.label
where: the Sound switch's off stop, on the switch
when: Settings is open
max: 6
status: draft

MUTE

## settings.sound.off.hint
where: under the Sound switch
when: its off stop is selected
max: 70
status: draft

All sound effects and layer ambience silenced.

## settings.sound.sfx.label
where: the Sound switch's sfx stop, on the switch
when: Settings is open
max: 6
status: draft

SFX

## settings.sound.sfx.hint
where: under the Sound switch
when: its sfx stop is selected
max: 70
status: draft

Blips, dives, and tier stings; quiet between prompts.

## settings.sound.full.label
where: the Sound switch's full stop, on the switch
when: Settings is open
max: 6
status: draft

FULL

## settings.sound.full.hint
where: under the Sound switch
when: its full stop is selected
max: 70
status: draft

Chiptune SFX plus subtle layer ambience.

## settings.autocorrect.title
where: the Typo correction switch's name in Settings
when: Settings is open
max: 24
status: draft

Typo correction

## settings.autocorrect.confirm.label
where: the Typo correction switch's confirm stop, on the switch
when: Settings is open
max: 6
status: draft

ASK

## settings.autocorrect.confirm.hint
where: under the Typo correction switch
when: its confirm stop is selected
max: 70
status: draft

Shows the corrected spelling; press Enter to submit.

## settings.autocorrect.auto.label
where: the Typo correction switch's auto stop, on the switch
when: Settings is open
max: 6
status: draft

AUTO

## settings.autocorrect.auto.hint
where: under the Typo correction switch
when: its auto stop is selected
max: 70
status: draft

Submits obvious typo fixes straight away.

## settings.motion.title
where: the Motion switch's name in Settings
when: Settings is open
max: 24
status: draft

Motion

## settings.motion.reduced.label
where: the Motion switch's reduced stop, on the switch
when: Settings is open
max: 6
status: draft

CALM

## settings.motion.reduced.hint
where: under the Motion switch
when: its reduced stop is selected
max: 70
status: draft

Static panels, calm fades, no shakes or flashes.

## settings.motion.system.label
where: the Motion switch's system stop, on the switch
when: Settings is open
max: 6
status: draft

SYS

## settings.motion.system.hint
where: under the Motion switch
when: its system stop is selected
max: 70
status: draft

Follows your OS reduced-motion setting.

## settings.motion.full.label
where: the Motion switch's full stop, on the switch
when: Settings is open
max: 6
status: draft

FULL

## settings.motion.full.hint
where: under the Motion switch
when: its full stop is selected
max: 70
status: draft

All glitches, shakes, speedlines, and floating panels.

## settings.volume.title
where: the volume row's name in Settings
when: Settings is open
max: 24
status: draft

Volume

## settings.volume.desc
where: under the volume row's name
when: Settings is open
max: 70
status: draft

Master chiptune & ambience level.

## settings.search.title
where: the search engine row's name in Settings
when: Settings is open
max: 24
status: draft

Search engine

## settings.search.desc
where: under the search engine row's name
when: Settings is open
max: 70
status: draft

Answers on the end card open a search here.

## settings.misses.title
where: the missed-guesses row's name in Settings
when: Settings is open
max: 24
status: draft

Missed guesses

## settings.misses.count
where: under the missed-guesses row's name
when: rejected or corrected guesses are stored on this device
max: 70
vars: {distinct}, {total}
status: draft

{distinct} distinct ({total} guesses) stored on this device.

## settings.misses.none
where: under the missed-guesses row's name
when: no rejected or corrected guesses are stored yet
max: 70
status: draft

None yet: rejected and corrected guesses stay on this device only.

## settings.misses.copy
where: the missed-guesses row's copy button
when: Settings is open
max: 10
status: draft

Copy

## settings.misses.copied
where: the missed-guesses row's copy button, briefly
when: the guesses were copied
max: 10
status: draft

Copied ✓

## settings.misses.failed
where: the missed-guesses row's copy button, briefly
when: copying failed (the reason shows under the name)
max: 10
status: draft

Failed

## settings.misses.clear
where: the missed-guesses row's clear button
when: Settings is open
max: 10
status: draft

Clear

## settings.bank.tooltip
where: the tooltip on the bank version at the foot of Settings
when: the player hovers the bank version
max: 60
status: draft

The answer bank this build plays
`,"writing/site.md":`# Site

Text for the page itself rather than the game: what link previews and search results show.

## site.description
where: the page's meta description: link previews (og, twitter) and search results
when: a link to the game is shared or indexed
max: 160
status: draft

A daily computing trivia game: the rarer your answer, the further you unwind
`,"writing/tiers.md":`# Tiers

Each tier's one-line description.

## tiers.off-by-one.blurb
where: the tooltip on Off-by-one in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

Everyone hits this one.

## tiers.womm.blurb
where: the tooltip on Works on my machine in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

The "obscure" pick everyone reaches for.

## tiers.npe.blurb
where: the tooltip on Null pointer exception in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

Common, but it still bites.

## tiers.leak.blurb
where: the tooltip on Memory leak in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

Slips past most people.

## tiers.race.blurb
where: the tooltip on Race condition in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

Only shows up sometimes.

## tiers.heisenbug.blurb
where: the tooltip on Heisenbug in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

Vanishes when most people look.

## tiers.bitflip.blurb
where: the tooltip on Bit Flip in How to play's tier guide
when: the player hovers or focuses that tier's name
max: 60
status: draft

The one-in-a-billion answer.
`,"writing/title.md":`# Title screen

The tagline, the start button and the How to play dialog with its tier guide.

## title.tag
where: the tagline above the start button on the title screen
when: the title screen is up
max: 100
status: draft

Seven prompts a day. The rarer your answer, the further you unwind.

## title.start
where: the title screen’s start button
when: the title screen is up
max: 24
status: draft

Unwind the stack

## title.rule.prompts
where: the first line of the How to play list
when: the player opens How to play
max: 80
vars: {prompts}, {seconds}
status: draft

There are {prompts} prompts a day, {seconds} seconds each

## title.rule.answer
where: the second line of the How to play list
when: the player opens How to play
max: 90
status: draft

One answer per prompt: whatever's accepted first is submitted.

## title.rule.frames
where: the third line of the How to play list
when: the player opens How to play
max: 100
vars: {min}, {max}
status: draft

If your answer is rarer, you unwind more stack frames ({min} to {max}) and descend deeper.

## title.rule.depth
where: the fourth line of the How to play list
when: the player opens How to play
max: 100
status: draft

The more stack frames you've unwound, the deeper in the machine you are.

## title.rule.bugs
where: the fifth line of the How to play list
when: the player opens How to play
max: 100
status: draft

Tier names are bug types, and rarer answers are harder-to-reproduce kinds.

## title.rule.same
where: the sixth line of the How to play list
when: the player opens How to play
max: 60
status: draft

Everyone gets the same stack and questions.

## title.rule.midnight
where: the last line of the How to play list
when: the player opens How to play
max: 60
status: draft

Unwind the next one at midnight.

## title.tiers.heading
where: the heading over the tier guide inside How to play
when: the player opens How to play
max: 40
status: draft

Tiers {sq} stack frames

## title.how.midgame
where: the note at the bottom of the static How to play dialog
when: the player opens ? during an active stack
max: 90
status: draft

Finish unwinding your current stack to view the interactive version.

## title.tutorial.timeout
where: the message shown when the 25-second tutorial timer expires without an accepted answer
when: the player times out on the tutorial prompt
max: 80
status: draft

You timed out. This time I’ll save you, next time I won’t.

## title.tutorial.next
where: the primary button that advances through the interactive tutorial
when: the interactive tutorial is waiting for the player to continue
max: 20
status: draft

Next

## title.tutorial.heading
where: the titlebar of the interactive tutorial's message box, before the step's frame number (#2 / 7)
when: the interactive tutorial is open
max: 16
status: draft

How to play

## title.tutorial.skip
where: the escape-hatch key at the right end of the tutorial message box's titlebar (with " (Esc)" where there is a keyboard)
when: the interactive tutorial is open
max: 24
status: draft

Skip tutorial

## title.tutorial.done
where: the final button of the interactive tutorial when returning to the current screen
when: the interactive tutorial reaches its last step outside the title screen
max: 28
status: draft

Back to nullion

## title.tutorial.ready
where: the final prompt at the end of the interactive tutorial
when: the interactive tutorial reaches its final stage
max: 32
status: draft

Ready to play?

## title.tutorial.play
where: the final primary button at the end of the interactive tutorial
when: the interactive tutorial reaches its final stage from the title screen
max: 28
status: draft

Unwind today’s stack

## title.tutorial.okay
where: the acknowledgement button shown below the timeout save message in the tutorial
when: the player times out during the interactive tutorial prompt
max: 16
status: draft

Okay

## title.tutorial.return
where: the quiet key in the titlebar of the final "Ready to play?" step of the tutorial, beside the primary's Unwind today's stack
when: the interactive tutorial reaches its final "Ready to play?" step after being opened from the title screen
max: 24
status: draft

Return to menu

## title.how.button
where: the How to play button under the start button
when: the title screen is up
max: 24
status: draft

How to play

## title.tutorial.placeholder
where: the entry box's placeholder in the How to play walkthrough
when: the walkthrough's practice prompt is open
max: 44
status: draft

type a programming language, press Enter
`,"writing/world.md":`# World

Words drawn into the world itself: the pills that float up when a prop or critter is clicked.

## world.toast.new-entry
where: the small pill that floats up from a prop or critter clicked in the world
when: the click logs a Field Manual entry for the first time
max: 40
vars: {name}
status: draft

Logged: {name}!

## world.toast.new-layer
where: the small pill that floats up from a prop or critter clicked in the world
when: the click logs a known entry in a layer it had not been seen in
max: 40
vars: {name}
status: draft

{name} · new layer!

## world.toast.already-seen
where: the small pill over a clicked prop or critter, red and wobbling
when: a prop already logged in this layer is clicked (clicks within 0.7 s of the last one are ignored); the hover pill names it
max: 30
status: draft

Already seen
`};let Pt=[`draft`,`owner`];var Ft=class extends Error{constructor(e,t,n){super(`${e}:${t}: ${n}`),this.name=`WritingFormatError`}};let It=new Set([`sq`]),Lt=/^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)+$/,Rt=/^([a-z]+):\s?(.*)$/,zt=new Set([`where`,`when`,`max`,`vars`,`status`]),Bt=/^[a-z][A-Za-z0-9]*$/,Vt=/\{([^{}]*)\}/g;function Ht(e){return[...new Set([...e.matchAll(Vt)].map(e=>e[1]))]}function Ut(e){let t=/([^/]+)\.md$/.exec(e);if(!t)throw new Ft(e,1,`not a .md file`);return t[1]}function Wt(e,t){let n=Ut(e),r=t.split(`
`);r[r.length-1]===``&&r.pop();let i=[],a=new Set,o=e=>e.startsWith(`<!--`),s=0,c=(t,n=s)=>{throw new Ft(e,n+1,t)};for(;s<r.length&&!r[s].startsWith(`## `);)s++;for(;s<r.length;){let t=s,l=r[s].slice(3).trim();Lt.test(l)||c(`bad key "${l}": dotted lower-case words, like reveal.timeout.line`),l.startsWith(`${n}.`)||c(`key "${l}" must start with "${n}." in ${n}.md`),a.has(l)&&c(`duplicate key "${l}"`),a.add(l),s++;let u=new Map;for(;s<r.length&&r[s].trim()!==``&&!o(r[s]);){let e=r[s];if(e.startsWith(`- `)||e.startsWith(`## `))break;let t=Rt.exec(e);t||c(`expected a metadata line (where:, when:, max:, vars:, status:), found "${e}"`);let n=t[1];zt.has(n)||c(`unknown metadata "${n}:" (known: ${[...zt].join(`, `)})`),u.has(n)&&c(`duplicate metadata "${n}:" in ${l}`),u.set(n,{value:t[2].trim(),line:s}),s++}let d=e=>{let n=u.get(e);return n||c(`${l} has no "${e}:" line`,t),n.value===``&&c(`"${e}:" is empty in ${l}`,n.line),n.value},f=d(`where`),p=d(`when`),m=d(`status`);Pt.includes(m)||c(`status must be ${Pt.join(` or `)}, not "${m}"`,u.get(`status`).line);let h;if(u.has(`max`)){let e=d(`max`);/^[1-9]\d*$/.test(e)||c(`max must be a positive whole number, not "${e}"`,u.get(`max`).line),h=Number(e)}let ee=[];if(u.has(`vars`))for(let e of d(`vars`).split(`,`)){let t=/^\{([^{}]*)\}$/.exec(e.trim());t&&Bt.test(t[1])||c(`vars must be comma-separated {names} (letters and digits, starting lower-case), found "${e.trim()}"`,u.get(`vars`).line),ee.includes(t[1])&&c(`var {${t[1]}} is declared twice`,u.get(`vars`).line),ee.push(t[1])}for(;s<r.length&&(r[s].trim()===``||o(r[s]));)s++;let g=s,te=[];for(;s<r.length&&!r[s].startsWith(`## `);){let e=r[s];if(e.trim()===``){for(s++;s<r.length&&!r[s].startsWith(`## `);)r[s].trim()!==``&&!o(r[s])&&c(`the text must be one paragraph or one "- " list, with no blank line inside it`,s),s++;break}o(e)||te.push({text:e,line:s}),s++}te.length===0&&c(`${l} has no text`,t);let _=te.filter(e=>e.text.startsWith(`- `)).length;_!==0&&_!==te.length&&c(`${l} mixes a paragraph with "- " variants`,g);let ne=_>0,re=ne?te.map(e=>e.text.slice(2).trim()):[te.map(e=>e.text.trim()).join(` `)];re.forEach((e,t)=>{let n=ne?te[t].line:g;e===``&&c(`an empty variant`,n);for(let t of Ht(e))!ee.includes(t)&&!It.has(t)&&c(`{${t}} is used but not declared in vars:`,n);let r=e.replace(Vt,``);/[{}]/.test(r)&&c(`a stray brace: write variables as {name}`,n),h!==void 0&&e.length>h&&c(`${e.length} characters, over max: ${h}`,n)});for(let e of ee)re.some(t=>Ht(t).includes(e))||c(`{${e}} is declared in vars: but no text uses it`,u.get(`vars`).line);i.push({key:l,where:f,when:p,...h===void 0?{}:{max:h},vars:ee,status:m,list:ne,texts:re,path:e,line:t+1})}return i.length===0&&c(`no strings in this file`,0),i}function Gt(e){let t=new Map;for(let n of Object.keys(e).sort())for(let r of Wt(n,e[n])){let e=t.get(r.key);if(e)throw new Ft(n,r.line,`key "${r.key}" is also defined at ${e.path}:${e.line}`);t.set(r.key,r)}return t}function Kt(e,t,n,r){let i=Object.keys(r??{}),a=n.filter(e=>!i.includes(e)),o=i.filter(e=>!n.includes(e));if(a.length||o.length)throw Error(`invariant violated: text '${e}' takes {${n.join(`}, {`)}} but was given ${i.length?`{${i.join(`}, {`)}}`:`none`}${a.length?` (missing ${a.join(`, `)})`:``}${o.length?` (unexpected ${o.join(`, `)})`:``}`);return t.replace(Vt,(e,t)=>t===`sq`?`▪`:String(r[t]))}let qt=Gt(Nt);function Jt(e,t){let r=qt.get(e);return n(r,`no text '${e}' in writing/`),n(r.list===t,`text '${e}' is ${r.list?`a "- " list: use variants()`:`a paragraph: use text()`}`),r}function j(e,t){let n=Jt(e,!1);return Kt(e,n.texts[0],n.vars,t)}function M(e,t){let n=Jt(e,!0);return n.texts.map(r=>Kt(e,r,n.vars,t))}let Yt=[[`#5b8ee6`,`#3d6cc4`],[`#e6a23c`,`#c27c1c`],[`#59c08a`,`#2f9963`],[`#d0605e`,`#a83f3d`],[`#a070e0`,`#7a4cc0`],[`#4cb8c8`,`#2e8f9e`]],Xt=(e,t=0)=>e.pick(Yt,50+t),Zt=`#2a3358`,Qt=`#f3efe6`,$t=`#55607a`,en=`#a8acb8`,N=`#ffffff`;function tn(e,t,n,r){return e.r(0,0,t,n,Zt),e.r(1,1,t-2,2,r),e.p(t-3,1,`#ff6159`),e.r(1,3,t-2,n-4,Qt),[1,3,t-2,n-4]}let nn=[b(`app-dialog`,[[20,13]],(e,t,n)=>{let[r,i]=Xt(e);tn(e,t,n,i),e.r(3,5,3,3,`#e6a23c`),e.p(4,5,N),e.r(8,5,8,1,$t),e.r(8,7,6,1,en),e.r(t-13,n-4,5,2,r),e.r(t-7,n-4,4,2,`#d8d2c4`)}),b(`app-spinner`,[[9,9]],e=>{e.r(0,0,9,9,Qt),e.r(0,0,9,1,N),e.r(0,8,9,1,`#d8d2c4`)},{anim:(e,t,n,r,i)=>{let[a,o]=Xt(e),s=Math.floor(i*9)%8;for(let t=0;t<8;t++){let n=t*C/8,r=w(s-t,8);e.p(4+S(Math.cos(n)*2.6),4+S(Math.sin(n)*2.6),r===0?o:r<3?a:`#d8d2c4`)}},noFlip:!0}),b(`app-cloudsync`,[[14,10]],e=>{e.r(3,2,6,2,N),e.r(5,0,5,2,N),e.r(1,4,12,4,N),e.r(0,5,14,3,N),e.r(1,8,12,1,`#c8d6f0`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*3)%3;e.r(6,3+(2-a),2,4-(2-a)+1,`#5b8ee6`),e.r(5,3+(2-a),4,1,`#5b8ee6`)},noFlip:!0}),b(`app-folder`,[[12,9],[15,11]],(e,t,n)=>{let r=e.h(0)>.3?[`#f2c14e`,`#d9a22b`]:[`#7fb2f0`,`#5b8ee6`];e.r(0,0,5,2,r[1]),e.r(0,1,t,n-1,r[1]),e.r(0,3,t,n-3,r[0]),e.r(1,3,t-2,1,`#fff2c4`),e.h(1)>.5&&e.r(2,1,t-4,2,N)}),b(`app-trash`,[[9,11]],e=>{let t=e.h(0)>.5;e.r(0,1,9,2,`#8a93a8`),e.r(3,0,3,1,`#8a93a8`),e.r(1,3,7,8,`#c8cfdc`);for(let t=0;t<3;t++)e.r(2+t*2,4,1,6,`#8a93a8`);t&&(e.r(1,0,2,1,N),e.r(6,-0,2,1,`#f2c14e`))}),b(`app-calendar`,[[13,13]],e=>{let[t]=Xt(e,2);e.r(0,0,13,13,Zt),e.r(1,1,11,11,N),e.r(1,1,11,3,t);let n=Math.floor(e.h(1)*9);for(let r=0;r<9;r++)e.r(2+r%3*3,5+Math.floor(r/3)*2,2,1,r===n?t:`#dfe3ea`)}),b(`app-video`,[[24,18]],e=>{e.r(0,0,24,14,`#c8ccd6`),e.r(0,0,24,1,N),e.r(0,0,1,14,N),e.r(23,1,1,13,`#8a93a8`),e.r(2,2,20,9,`#1b1b26`),e.r(10,3,1,5,N),e.r(11,4,1,3,N),e.r(12,5,1,1,N),e.r(3,9,18,1,`#4a4a58`),e.r(10,14,4,2,`#8a93a8`),e.r(6,16,12,2,`#8a93a8`),e.r(6,16,12,1,`#c8ccd6`)},{anim:(e,t,n,r,i)=>{let a=w(i*.07,1);e.r(3,9,17*a,1,`#ff3b30`),e.p(3+S(17*a),8,N)},noFlip:!0}),b(`app-download`,[[11,12]],e=>{e.r(0,8,11,4,`#8a93a8`),e.r(1,9,9,2,`#c8cfdc`)},{anim:(e,t,n,r,i)=>{let a=S(w(i*5,6));e.r(5,a,1,3,`#34c759`),e.r(3,a+3,5,1,`#34c759`),e.r(4,a+4,3,1,`#34c759`),e.r(5,a+5,1,1,`#34c759`)},noFlip:!0}),b(`app-clock`,[[11,11]],e=>{e.disc(5,5,5,Zt),e.disc(5,5,4,N);for(let[t,n]of[[0,-3],[3,0],[0,3],[-3,0]])e.p(5+t,5+n,en)},{anim:(e,t,n,r,i)=>{let a=Math.PI/4*Math.floor(i)-Math.PI/2;e.l(5,5,5+Math.cos(a)*3,5+Math.sin(a)*3,`#d0605e`),e.l(5,5,5+Math.cos(a/12)*2,5+Math.sin(a/12)*2,Zt)},noFlip:!0}),b(`app-clipboard`,[[16,22]],e=>{e.r(3,2,10,17,`#c9954a`),e.r(3,2,1,17,`#e0b574`),e.r(12,3,1,16,`#a87634`),e.r(4,5,8,12,Qt),e.r(5,8,6,1,en),e.r(5,10,5,1,en),e.r(5,12,6,1,en),e.r(5,1,6,4,`#e0b030`),e.r(5,1,6,1,`#fff0a0`),e.r(6,0,4,1,`#c08a20`),e.r(6,3,4,1,`#c08a20`),e.l(5,19,2,21,`#7a5a2a`),e.l(11,19,14,21,`#7a5a2a`)}),b(`app-undospindle`,[[10,14]],e=>{e.r(1,11,8,2,`#c9962c`),e.r(1,11,8,1,`#f0d070`);for(let[t,n]of[[1,8],[2,5],[1,2]])e.r(t,n,7,2,Qt),e.r(t,n+1,7,1,`#d8d2c4`);e.r(4,0,1,11,`#a0a6b4`),e.p(4,0,N)}),b(`app-toaster`,[[22,16]],e=>{e.r(6,1,3,1,`#b87a28`),e.r(5,2,5,5,`#e6b050`),e.r(5,2,5,1,`#b87a28`),e.r(5,2,1,5,`#f4cf80`),e.r(2,6,18,7,`#c8ccd6`),e.r(1,7,20,5,`#c8ccd6`),e.r(2,6,18,1,N),e.r(1,10,20,2,`#d0605e`),e.r(2,12,18,1,`#a83f3d`),e.r(4,6,7,1,Zt),e.r(12,6,7,1,Zt),e.r(18,8,3,1,`#8a93a8`),e.r(3,13,3,2,Zt),e.r(16,13,3,2,Zt)}),b(`app-loupe`,[[14,12]],e=>{e.r(3,9,10,2,Qt),e.r(3,10,10,1,`#d8d2c4`),e.disc(9,3,3,`#d4a52c`),e.disc(9,3,2,`#bfe4f4`),e.p(8,2,N),e.l(7,5,3,8,`#8a93a8`),e.r(0,8,4,3,`#8a93a8`),e.p(3,8,`#c8ccd6`)}),b(`app-intercom`,[[22,16]],e=>{e.r(1,2,20,11,`#c9b28a`),e.r(1,2,20,1,`#e6d4ae`),e.r(1,2,1,11,`#e6d4ae`),e.r(20,3,1,10,`#9a845e`),e.r(3,4,10,7,`#5a4d3a`);for(let t=0;t<3;t++)e.r(4,5+t*2,8,1,`#1b1b26`);e.r(15,4,5,4,`#d0302e`),e.r(15,4,5,1,`#ff7a70`),e.r(15,9,3,2,`#7a6a4a`),e.r(3,13,3,2,Zt),e.r(16,13,3,2,Zt)}),b(`app-palette`,[[14,11]],e=>{e.r(2,1,10,6,`#c9954a`),e.r(1,2,12,4,`#c9954a`),e.r(2,1,8,1,`#e0b574`),e.p(10,5,`#7a5a2a`),e.r(3,2,2,2,`#d0605e`),e.r(6,2,2,2,`#e6c23c`),e.r(9,2,2,2,`#59c08a`),e.r(4,5,2,1,`#5b8ee6`),e.r(6,7,2,2,`#7a5a2a`),e.r(4,9,6,1,`#7a5a2a`)}),b(`app-odometer`,[[14,10]],e=>{e.r(1,1,12,7,`#3a3f52`),e.r(1,1,12,1,`#5a617a`),e.r(2,2,10,4,`#14161e`);for(let t=0;t<4;t++)e.r(3+t*2,3,2,3,N),e.p(3+t*2,4+t%2,$t);e.r(2,8,2,1,Zt),e.r(10,8,2,1,Zt)}),b(`app-corkboard`,[[30,25]],e=>{e.r(1,1,28,22,`#8a5a2a`),e.r(1,1,28,1,`#b88450`),e.r(1,1,1,22,`#b88450`),e.r(3,3,24,18,`#d49a5c`);for(let t=0;t<18;t++)e.p(4+S(e.h(t)*22),4+S(e.h(t+40)*16),`#a8723a`);e.r(8,6,14,11,Qt),e.r(9,8,5,4,`#59c08a`),e.r(15,11,5,4,`#9fd4e8`),e.l(9,14,14,12,`#d0605e`),e.disc(15,6,2,`#d0302e`),e.p(14,5,`#ff8a80`),e.r(13,23,4,1,`#7a5a2a`)}),b(`app-batterypack`,[[28,22]],e=>{e.r(1,3,20,16,`#3a3f52`),e.r(1,3,20,1,`#5a617a`),e.r(1,3,1,16,`#5a617a`),e.r(20,4,1,15,`#262a38`),e.r(4,6,14,4,`#14161e`),e.r(5,7,10,2,`#59e08a`),e.r(5,7,10,1,`#b8ffd0`),e.p(17,7,`#59e08a`);for(let t=0;t<7;t++)e.r(4+t*2,13,1,4,`#14161e`);e.ring(24,14,3,`#8a93a8`),e.ring(24,14,1,`#8a93a8`),e.l(21,14,22,14,`#8a93a8`),e.r(23,18,4,2,`#a8acb8`),e.r(3,19,3,2,Zt),e.r(16,19,3,2,Zt)}),b(`app-mail`,[[16,13]],e=>{e.r(1,2,14,8,`#f4f0e4`),e.r(1,2,14,1,N),e.l(2,3,8,7,`#a8acb8`),e.l(14,3,8,7,`#a8acb8`),e.disc(13,3,2,`#e53b30`),e.p(12,2,`#ff8a80`),e.r(0,10,16,2,`#7a5a2a`),e.r(0,10,16,1,`#b88450`)}),b(`app-printer`,[[22,15]],e=>{e.r(5,0,12,6,Qt),e.r(6,2,8,1,en),e.r(6,4,6,1,en),e.r(1,5,20,7,`#d8dae2`),e.r(1,5,20,1,N),e.r(1,5,1,7,N),e.r(20,6,1,6,`#a8acb8`),e.r(4,8,14,2,`#8a93a8`),e.r(17,6,2,1,`#34c759`),e.r(5,10,12,3,N),e.r(6,11,6,1,en),e.r(2,12,3,2,Zt),e.r(17,12,3,2,Zt)}),b(`app-bell`,[[11,12]],e=>{e.r(4,0,3,2,`#e6a23c`),e.r(2,2,7,6,`#e6a23c`),e.r(1,8,9,2,`#c27c1c`),e.r(4,10,3,2,`#c27c1c`),e.r(8,1,2,2,`#ff3b30`)})],rn=[b(`app-cascade`,[[58,44]],e=>{[[0,0],[9,8],[18,16]].forEach(([t,n],r)=>{let[i,a]=Yt[(r*2+Math.floor(e.h(0)*6))%Yt.length];if(e.r(t,n,40,28,Zt),e.r(t+1,n+1,38,3,a),e.r(t+1,n+1,38,1,i),e.p(t+40-3,n+2,`#ff6159`),e.p(t+40-5,n+2,`#ffbd2e`),e.r(t+1,n+4,38,23,r===2?N:Qt),!(r<2)){for(let r=0;r<6;r++){let o=3+S(e.h(r+3)*13);e.r(t+4+r*4,n+28-3-o,3,o,r%2?i:a)}e.r(t+28,n+7,9,9,a),e.r(t+28,n+7,5,5,i),e.r(t+28,n+18,9,1,en),e.r(t+28,n+20,6,1,en)}})}),b(`app-launcher`,[[46,36]],e=>{e.r(0,0,46,36,Zt),e.r(1,1,44,34,`#e8ecf6`),e.r(1,1,44,1,N),e.r(4,4,38,4,N),e.r(5,5,2,2,en);for(let t=0;t<12;t++){let[n,r]=Yt[(t+Math.floor(e.h(1)*6))%Yt.length],i=5+t%4*10,a=11+Math.floor(t/4)*8;e.r(i+1,a,5,6,r),e.r(i,a+1,7,4,r),e.r(i+1,a+1,5,2,n),e.p(i+1,a+1,N)}})];function an(e,t,n,r,i){e.font=Ee;let a=Math.ceil(e.measureText(i).width)+8,o=t+a+60,s=S(w(r*9,o)-a-30);n=S(n);let c=s-22-a,l=e=>S(+Math.sin(r*3+e*.6));for(let t=0;t<a;t+=4)A(e,c+t,n-4+l(t),Math.min(4,a-t),9,t%8?`#fff6e8`:`#ffeedd`);A(e,c,n-4+l(0),1,9,`#c27c1c`),e.fillStyle=`#d0605e`,e.fillText(i,c+4,n+3),E(e,c+a,n,s-14,n-1,`#55607a`),A(e,s-14,n-3,13,4,`#e8eef8`),A(e,s-14,n-1,13,1,`#b8c4dc`),A(e,s-9,n-1,6,2,`#5b8ee6`),A(e,s-15,n-6,3,4,`#5b8ee6`),A(e,s-1,n-2,1,2,`#55607a`),A(e,s,n-3+Math.floor(r*20)%2*3,1,2,`#9aa3b8`)}let on={family:`application`,wiki:`https://en.wikipedia.org/wiki/Application_software`,blurb:j(`layers.application.blurb`),palette:`full`,form:`gui`,cursor:`arrow`,stackTheme:{accent:`#7ab8f5`,hi:`#e8f4ff`,tint:`rgba(122, 184, 245, 0.14)`,border:`rgba(122, 184, 245, 0.36)`,anim:`blink`,icon:[`#########`,`#+.+....#`,`#########`,`#       #`,`#  +++  #`,`#  + +  #`,`#  +++  #`,`#       #`,`#########`]},topicTags:[`languages`,`graphics`,`dsa`],library:{own:nn,anchors:rn,density:4.6,anchorCount:2,far:.45},open:`top`,keepOut:(e,t,n)=>{let r=Math.min(n-24,110);return[{x:S((n-r)/2)-3,y:t-17,w:r+6,h:17}]},fog:[150,190,235],background:(e,t,{T:n,entities:r})=>{Ae(e,t,t.bottom-230,t.bottom+14,[[0,`#b4e2f7`],[.35,`#7ab0e4`],[.7,`#5868b8`],[.9,`#3a3474`],[1,`#2a2350`]]);let i=S(t.bottom*.35)-70;je(e,t.w*.8,i,80,`rgba(255,248,215,0.6)`),A(e,t.w*.8-4,i-4,8,8,`#fffbe8`),ke(t,.25,30,(r,i)=>{if(v(i*5+1)<.55)return;let a=10+S(v(i*5+3)*12),o=w(v(i*5+2)*(t.w+40)+n*1.5,t.w+40)-20;A(e,o+2,r-2,a-5,2,`#ffffff`),A(e,o,r,a,3,`#ffffff`),A(e,o+1,r+3,a-2,1,`#c8d6f0`)}),r();for(let[r,a]of vt().entries()){let o=yt[a];o&&an(e,t.w,i+34+r*22,n+r*37,o)}let a=S(t.bottom-14),o=Math.min(t.w-24,110),s=S((t.w-o)/2);e.fillStyle=`rgba(255,255,255,0.28)`,e.fillRect(s,a,o,9),A(e,s,a,o,1,`#dfe6f6`);let c=[[`#5b8ee6`,`#3d6cc4`],[`#e6a23c`,`#c27c1c`],[`#59c08a`,`#2f9963`],[`#d0605e`,`#a83f3d`],[`#a070e0`,`#7a4cc0`]];for(let t=0;t*9+8<o;t++){let[n,r]=c[t%c.length];A(e,s+3+t*9,a+2,6,6,r),A(e,s+3+t*9,a+2,6,3,n)}},setpiece:{base:({ctx:e,t,W:n,top:r,bot:i})=>{for(let i=0;i<4;i++){let a=48+i%2*26,o=w(i*96+t*(2.5+i*.6),n+a)-a,s=r+16+i%3*22;T(e,o+8,s-6,a-16,6,`#e8f4fc`),T(e,o+2,s,a-4,8,`#dceefb`),T(e,o,s+6,a,5,`#c2dcf4`)}for(let t of[10,n-56])k(e,t,r+46,46,28,`#8cb4e0`),T(e,t+2,r+48,42,4,`#a8caf0`);let a=i-14;for(let t=0;t<n;t+=2){let r=Math.max(0,68-Math.abs(t-n*.22)*.44),i=Math.max(0,80-Math.abs(t-n*.64)*.4),o=Math.max(0,56-Math.abs(t-n*.92)*.48),s=Math.round(Math.max(r,i,o));s>0&&(T(e,t,a-s,2,s,`#6a8ac8`),s>46&&T(e,t,a-s,2,Math.min(12,s-44),`#e4f0fc`))}for(let t=0;t<n;t+=2){let r=Math.max(0,44-Math.abs(t-n*.1)*.55),i=Math.max(0,50-Math.abs(t-n*.46)*.48),o=Math.max(0,46-Math.abs(t-n*.8)*.5),s=Math.round(Math.max(r,i,o));s>0&&(T(e,t,a-s,2,s,`#4c66a8`),s>36&&T(e,t,a-s,2,3,`#8fb4e4`))}T(e,0,a,n,14,`#3a4f8f`);for(let t=0;t<6;t++)T(e,S(v(t*41+7)*(n-36))+10,a+3+t%3*3,16,1,t%2?`#8fb4e4`:`#6a8ac8`);let o=i-9;T(e,0,o-1,n,1,`#1a2238`),T(e,0,o,n,9,`#2e3550`),T(e,0,o,n,1,`#4a5378`),T(e,0,i-1,n,1,`#1a2238`),T(e,S(n/2)-9,o+3,18,3,`#3c4668`),T(e,n-22,o+4,2,2,`#4c66a8`),T(e,n-30,o+4,5,2,`#3c4668`)}},ambient:e=>{let{ctx:t,W:n,H:r,t:i,col:a,s1:o,s2:s,s3:c}=e,l=Math.round((o*n+i*(4+c*6))%(n+8)-4),u=Math.round(s*r);t.globalAlpha=.45,t.fillStyle=a(`#ffffff`),t.fillRect(l,u,c>.65?2:1,1),Mt(e,l,u,6,`#ffffff`)},critters:{motions:[x.Fly,x.Perch],count:3,exitLabels:M(`layers.application.exit`),draw:({px:e,ink:t,t:n,phase:r,variant:i,dir:a,perched:o})=>{let s=[`#ff5f7a`,`#ffd166`,`#4cc9f0`,`#7ee0a1`,`#c58bff`],c=[`#ffe5ec`,`#fff6d6`,`#e0f7ff`,`#e8fff0`,`#f3e8ff`],l=s[i%s.length],u=c[i%c.length],d=!o&&Math.floor(n*9+r)%2==0;e(0,1,6,5,l),e(2,3,3,3,u),(i===0||i===2)&&e(a>0?4:1,-1,2,1,l),e(2,o?2:d?-1:2,3,o?1:2,`#ffffff`),e(a>0?4:-1,0,3,3,l),e(a>0?5:0,1,1,1,t),e(a>0?7:-2,1,2,1,`#ffb000`),e(a>0?-2:6,2,2,2,l),o&&(e(2,6,1,1,`#ffb000`),e(4,6,1,1,`#ffb000`))},alt:{motions:[x.Fly],draw:({px:e,ink:t,tick:n})=>{e(0,+!n,3,5,`#ff9fd0`),e(5,+!n,3,5,`#ffd166`),e(3,0,2,6,`#fff6e0`),e(3,1,1,1,t),e(4,1,1,1,t)}}},sound:{timbre:{wave:`triangle`,filterHz:5200,q:.8,gainScale:1,reverbWet:.24},root:`C4`,ambienceLevel:.045,drones:[{interval:0,wave:`sine`,filterHz:420,gain:.22}],critterExit:{freq:680,crush:!1},critterCall:(e,t,n)=>{let r=1180+Math.random()*260;e.voice({freq:r,toFreq:r*1.32,at:t,dur:.055,wave:`triangle`,gain:.21,pan:n}),e.voice({freq:r*1.18,toFreq:r*1.48,at:t+.065,dur:.065,wave:`triangle`,gain:.19,pan:n}),Math.random()>.45&&e.voice({freq:r*1.45,toFreq:r*1.25,at:t+.14,dur:.05,wave:`triangle`,gain:.15,pan:n})},artifact:(e,t,n)=>{e.voice({freq:784,at:t,dur:.05,wave:`triangle`,gain:.055,pan:n}),Math.random()>.45&&e.voice({freq:1046.5,at:t+.055,dur:.07,wave:`triangle`,gain:.045,pan:n})}}},sn={i:`#2a3358`,d:`#55607a`,m:`#9aa3b8`,l:`#dfe4ee`,h:`#ffffff`,w:`#b8902e`,wl:`#f0cf6a`,o:`#8a5a36`,ol:`#bd8650`,a:`#e6a23c`,b:`#5b8ee6`,g:`#59c08a`,c:`#f3efe6`,r:`#d9534f`},cn={i:`#000033`,d:`#333366`,m:`#666699`,l:`#9999cc`,h:`#ffffcc`,w:`#cc9933`,wl:`#ffcc66`,o:`#996633`,ol:`#cc9966`,a:`#ffff33`,b:`#ff9933`,g:`#66cc99`,c:`#ffffcc`,r:`#ff6633`},ln={i:`#000000`,d:`#555555`,m:`#aaaaaa`,l:`#ffffff`,h:`#ffffff`,w:`#aa5500`,wl:`#ffff55`,o:`#aa5500`,ol:`#ffff55`,a:`#ffff55`,b:`#55ffff`,g:`#55ff55`,c:`#ffffff`,r:`#ff5555`},un={i:`#020e06`,d:`#0a461e`,m:`#1ea046`,l:`#8cffa0`,h:`#8cffa0`,w:`#1ea046`,wl:`#8cffa0`,o:`#0a461e`,ol:`#1ea046`,a:`#8cffa0`,b:`#8cffa0`,g:`#1ea046`,c:`#8cffa0`,r:`#8cffa0`},dn={i:`#0a0500`,d:`#582c04`,m:`#c47210`,l:`#ffd060`,h:`#ffd060`,w:`#c47210`,wl:`#ffd060`,o:`#582c04`,ol:`#c47210`,a:`#ffd060`,b:`#ffd060`,g:`#c47210`,c:`#ffd060`,r:`#ffd060`},fn={i:`#040c18`,d:`#123866`,m:`#3ab2e6`,l:`#e4f8ff`,h:`#e4f8ff`,w:`#3ab2e6`,wl:`#e4f8ff`,o:`#123866`,ol:`#3ab2e6`,a:`#e4f8ff`,b:`#e4f8ff`,g:`#3ab2e6`,c:`#e4f8ff`,r:`#e4f8ff`},pn={i:`#03040a`,d:`#101c40`,m:`#4ca8d6`,l:`#e6f8ff`,h:`#e6f8ff`,w:`#4ca8d6`,wl:`#e6f8ff`,o:`#101c40`,ol:`#4ca8d6`,a:`#e6f8ff`,b:`#e6f8ff`,g:`#4ca8d6`,c:`#e6f8ff`,r:`#e6f8ff`},P=(e,t,n,r,i,a,o,s)=>{e.r(t,n,r,i,a),e.r(t,n,r,1,o),e.r(t,n,1,i,o),e.r(t,n+i-1,r,1,s),e.r(t+r-1,n,1,i,s)},mn=e=>(t,n,r,i={})=>b(t,[n],t=>r(t,e),i),hn=mn(sn),gn=mn(cn),_n=mn(ln),vn=mn(un),yn=mn(dn),bn=mn(fn),xn=mn(pn),Sn={C:0,D:2,Eb:3,E:4,F:5,G:7,Ab:8,A:9,Bb:10,B:11};function Cn(e){let t=/^([A-G]b?)(\d)$/.exec(e);if(!t)throw Error(`tonal: ${e} is not a note name`);return 12*(Number(t[2])+1)+Sn[t[1]]}function wn(e){return 440*2**((e-69)/12)}function Tn(e,t=0){return wn(Cn(e)+t)}function F(e,t){let n=12;for(;Tn(e,n)<97;)n+=12;return[{interval:0,wave:`triangle`,filterHz:220,gain:.32},{interval:n,wave:`sine`,filterHz:800,gain:.1},{interval:n+t,wave:`sine`,filterHz:1e3,gain:.05}]}let En=[b(`net-router`,[[16,11]],e=>{e.r(2,0,1,5,`#55607a`),e.r(13,0,1,5,`#55607a`),e.r(0,5,16,6,`#2a3358`),e.r(1,6,14,4,`#e9e6dc`);for(let t=0;t<4;t++)e.p(3+t*3,8,t%2?`#59c08a`:`#e6a23c`)}),hn(`net-cable`,[26,10],(e,t)=>{e.r(3,3,20,6,t.d),e.r(3,3,20,1,t.b),e.r(3,8,20,1,t.i);for(let n of[7,11,15,19])P(e,n,2,2,8,t.a,t.wl,t.o);P(e,0,1,3,9,t.m,t.l,t.d),P(e,23,1,3,9,t.m,t.l,t.d),e.p(1,3,t.d),e.p(1,7,t.d),e.p(24,3,t.d),e.p(24,7,t.d)}),hn(`net-signpost`,[18,36],(e,t)=>{e.r(8,3,2,30,t.d),e.r(8,3,1,30,t.m),e.r(7,0,4,3,t.m),e.r(8,0,2,1,t.l),e.r(7,31,4,1,t.d),e.r(6,32,6,1,t.d),e.r(5,33,8,1,t.m),P(e,4,34,10,2,t.m,t.l,t.d),P(e,0,5,8,5,t.c,t.h,t.m),e.p(0,5,t.i),e.r(0,6,1,3,t.i),e.r(0,7,1,1,t.c),P(e,10,13,8,5,t.b,t.l,t.d),e.r(17,14,1,3,t.i),e.r(17,15,1,1,t.b),P(e,1,21,7,5,t.a,t.wl,t.o),e.r(1,22,1,3,t.i),e.r(1,23,1,1,t.a),e.p(8,7,t.o),e.p(10,15,t.d),e.p(8,23,t.o)}),hn(`net-rolodex`,[18,16],(e,t)=>{for(let n=0;n<6;n++)e.r(3+n*2,1+n%2,2,5,t.c),e.p(3+n*2,1+n%2,n%3==0?t.a:t.h);e.disc(8,8,5,t.d),e.disc(8,8,3,t.m),e.p(8,8,t.l),e.p(6,6,t.l),e.r(13,8,3,1,t.m),e.r(15,6,2,5,t.a),P(e,0,12,18,4,t.m,t.l,t.d)}),hn(`net-milestone`,[16,20],(e,t)=>{e.r(4,1,8,1,t.h),e.r(3,2,10,1,t.l),P(e,2,3,12,12,t.l,t.h,t.m),P(e,4,6,8,6,t.w,t.wl,t.o),e.p(5,7,t.h),e.p(10,7,t.h),e.p(5,10,t.h),e.p(10,10,t.h),e.r(6,8,4,2,t.o),P(e,0,15,16,5,t.m,t.l,t.d)}),hn(`net-parcel`,[14,12],(e,t)=>{P(e,0,8,14,4,t.o,t.ol,t.d),e.r(2,10,10,1,t.d),P(e,2,1,10,8,t.c,t.h,t.m),e.r(7,1,1,8,t.o),e.r(2,5,10,1,t.o),e.disc(7,5,1,t.r),e.p(6,4,t.a)}),hn(`net-cipher`,[14,10],(e,t)=>{P(e,1,1,12,7,t.w,t.wl,t.o);for(let n of[3,6,9])e.r(n,0,2,9,t.wl),e.p(n,3,t.o),e.p(n+1,5,t.o);e.r(2,8,2,2,t.d),e.r(10,8,2,2,t.d)})],Dn=[b(`net-ixp`,[[56,42]],e=>{e.r(0,0,56,42,`#2a3358`),e.r(1,1,54,5,`#5b8ee6`),e.r(1,6,52,33,`#f3efe6`);for(let t=0;t<4;t++)e.r(4+t*12,10,9,24,`#e2e6f0`),e.r(5+t*12,12,7,3,`#2a3358`),e.r(5+t*12,17,7,14,`#5b8ee6`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*4)%4;e.r(6+a*12,13,2,1,`#59c08a`)},noFlip:!0})],On={family:`application`,wiki:`https://en.wikipedia.org/wiki/Border_Gateway_Protocol`,blurb:j(`layers.internet.blurb`),palette:`full`,form:`gui`,cursor:`arrow`,stackTheme:{accent:`#7cd4ff`,hi:`#ffffff`,tint:`rgba(124, 212, 255, 0.14)`,border:`rgba(124, 212, 255, 0.36)`,anim:`pulse`,icon:[`  #####  `,` # + # # `,`#  # #  #`,`#########`,`#  # #  #`,`#########`,`#  # #  #`,` # # + # `,`  #####  `]},topicTags:[`networking`,`security`,`graph`],library:{own:En,anchors:Dn,borrow:{from:`application`,prefix:`net`,upTo:20},density:4,anchorCount:2,far:.45},open:`top`,fog:[165,208,245],background:(e,t,{T:n,entities:r})=>{Ae(e,t,t.top,t.bottom+14,[[0,`#cfefff`],[.5,`#9ed4f5`],[1,`#b4e2f7`]]),ke(t,.3,36,(r,i)=>{if(v(i*7+2)<.45)return;let a=w(v(i*7+3)*(t.w+30)+n*4,t.w+30)-15;A(e,0,r,t.w,1,`#dfe6f6`),A(e,a,r,6,1,`#5b8ee6`)}),r()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a})=>{for(let r=0;r<5;r++){let a=w(v(r*19+3)*n+t*(4+r*1.5),n+30)-15,o=i+14+r*13;T(e,a-6,o,4,2,`#7ab0e4`),T(e,a+4,o,4,2,`#7ab0e4`),T(e,a-2,o-1,5,4,`#dfe6f6`)}let o=a;for(let t=0;t<n;t+=2){let i=(t-r)/Math.max(130,n*.58),a=Math.max(0,Math.round((1-i*i)*52));a>0&&(T(e,t,o-a,2,a+10,`#5a8cc8`),T(e,t,o-a,2,2,`#c8e4fb`),t%22==0&&T(e,t,o-a+4,1,Math.max(2,a-4),`#7aaae0`))}for(let[t,r]of[[.09,1],[.91,-1]]){let i=S(n*t),a=o-20;T(e,i-4,a,8,18,`#3d6cc4`),E(e,i-10,a-6,i+10,a-12,`#dfe6f6`),E(e,i-9,a-5,i+9,a-11,`#8fb8e8`),E(e,i,a-9,i+r*6,a-17,`#8fb8e8`),T(e,i+r*6-1,a-18,3,3,`#3d6cc4`)}let s=[.18,.38,.62,.82].map(t=>{let i=S(n*t),a=(i-r)/Math.max(130,n*.58),s=o-Math.max(0,Math.round((1-a*a)*52));return T(e,i-2,s-14,4,14,`#3d6cc4`),T(e,i-5,s-10,10,1,`#7ab0e4`),T(e,i-1,s-17,2,3,`#59c08a`),[i,s-14]});for(let t=0;t<s.length-1;t++){let[n,r]=s[t],[i,a]=s[t+1];for(let[o,s]of[[10,`#8fc4f0`],[14,`#7ab0e4`]])for(let c=0;c<=40;c++){let l=c/40;T(e,n+(i-n)*l,r+t%2*3+(a-r)*l+Math.sin(l*Math.PI)*o,2,1,s)}}T(e,r-7,o-26,14,34,`#2a4f96`),T(e,r-5,o-26,10,34,`#3d6cc4`),T(e,r-2,o-26,4,34,`#8fc4f0`);for(let t=o-22;t<o+6;t+=8)T(e,r-8,t,16,2,`#8fb8e8`)}},critters:{motions:[x.Fly,x.Perch],count:3,exitLabels:M(`layers.internet.exit`),draw:({px:e,dir:t,perched:n})=>{e(0,1,6,4,`#ffffff`),e(+(t>0),0,4,2,`#dfe6f6`),e(t>0?4:0,2,2,2,`#5b8ee6`),e(t>0?1:4,5,2,1,`#c8d6f0`),n||e(t>0?-3:8,3,2,1,`#5fd3e0`)},alt:{motions:[x.Float],draw:({px:e,tick:t})=>{e(0,2,6,4,`#ffffff`),e(0,0,2,2,`#5b8ee6`),e(4,0,2,2,`#5b8ee6`),e(2,4,2,1,t?`#e6a23c`:`#59c08a`)}}},sound:{timbre:{wave:`triangle`,filterHz:5200,q:.8,gainScale:1,reverbWet:.24},root:`G4`,ambienceLevel:.06,drones:F(`G4`,5),critterExit:{freq:520,crush:!1},critterCall:on.sound.critterCall}},kn=[b(`br-cookie`,[[11,11]],e=>{e.disc(5,5,5,`#e6a23c`),e.p(3,3,`#55607a`),e.p(7,4,`#55607a`),e.p(4,7,`#55607a`),e.p(7,7,`#55607a`)}),hn(`br-dom-bonsai`,[20,20],(e,t)=>{e.r(9,9,2,6,t.o),e.l(9,11,4,7,t.o),e.l(10,10,15,6,t.o),e.l(10,9,10,5,t.o),e.disc(4,5,3,t.g),e.r(2,3,3,1,t.wl),e.disc(15,5,3,t.g),e.r(13,3,3,1,t.wl),e.disc(10,2,2,t.g);for(let[n,r]of[[3,9],[8,5],[13,9],[17,8]])e.p(n,r,t.d),e.r(n,r+1,2,2,t.c);P(e,4,14,12,4,t.b,t.l,t.d),e.r(5,18,2,2,t.d),e.r(13,18,2,2,t.d)}),hn(`br-box-matryoshka`,[14,13],(e,t)=>{P(e,0,10,14,3,t.o,t.ol,t.d),P(e,0,2,5,8,t.r,t.a,t.d),e.r(1,0,3,2,t.c),e.r(0,5,5,2,t.a),P(e,5,6,4,4,t.b,t.l,t.d),e.r(6,3,2,3,t.g),e.r(6,2,2,1,t.c),P(e,10,6,4,4,t.g,t.l,t.d),e.r(11,4,2,2,t.c),e.r(10,8,4,1,t.a)}),hn(`br-cors-turnstile`,[18,24],(e,t)=>{P(e,2,22,14,2,t.m,t.l,t.d),P(e,7,9,4,13,t.m,t.l,t.d),P(e,5,2,8,7,t.d,t.m,t.i),e.p(7,4,t.a),e.p(10,4,t.g),e.r(6,6,6,1,t.i),e.l(7,13,1,18,t.m),e.l(10,13,16,18,t.m),e.r(8,14,2,5,t.l),e.r(8,19,2,1,t.d)}),hn(`br-paint-roller`,[14,12],(e,t)=>{P(e,1,6,12,4,t.m,t.l,t.d),e.r(3,7,8,1,t.d),e.r(3,9,8,1,t.d),e.r(2,10,2,2,t.d),e.r(10,10,2,2,t.d),e.r(3,3,6,3,t.g),e.r(3,3,6,1,t.wl),e.l(8,4,12,0,t.d),e.p(12,0,t.m),e.r(2,9,6,1,t.g)}),hn(`br-shadow-screen`,[30,34],(e,t)=>{for(let n of[0,10,20])P(e,n,2,10,28,t.d,t.m,t.i),e.r(n+1,3,8,26,t.l);e.disc(15,10,2,t.m),e.r(13,12,5,10,t.m),e.r(14,17,3,5,t.b);for(let n of[6,22])e.r(9,n,2,3,t.w),e.r(19,n,2,3,t.w);for(let n of[1,8,21,27])e.r(n,30,3,4,t.w)}),hn(`br-perf-recorder`,[22,17],(e,t)=>{P(e,0,5,22,10,t.m,t.l,t.d),e.r(2,15,3,2,t.d),e.r(17,15,3,2,t.d),e.disc(4,3,2,t.c),e.r(4,6,16,5,t.c),e.r(5,9,2,2,t.g),e.r(8,7,2,4,t.a),e.r(11,8,2,3,t.g),e.r(14,7,2,4,t.a),e.r(17,9,2,2,t.g),e.l(18,2,9,7,t.w),e.p(9,7,t.r),e.r(17,1,3,2,t.wl)}),hn(`br-worker-pager`,[12,14],(e,t)=>{P(e,1,10,10,4,t.d,t.m,t.i),P(e,3,2,6,10,t.d,t.m,t.i),e.r(4,3,4,4,t.i),e.r(4,3,4,1,t.g),e.r(4,5,4,1,t.g),e.r(8,0,1,3,t.m),e.r(9,6,1,4,t.m),e.p(5,9,t.a),e.p(7,9,t.b)})],An=[b(`br-viewport`,[[54,40]],e=>{e.r(0,0,54,40,`#2a3358`),e.r(1,1,52,4,`#c8d0e6`),e.r(2,1,14,4,`#ffffff`),e.r(1,5,52,34,`#ffffff`),e.r(3,7,28,12,`#5b8ee6`),e.r(33,7,18,30,`#e9e6dc`);for(let t=21;t<37;t+=3)e.r(3,t,26,2,`#dfe6f6`)})],jn={family:`application`,wiki:`https://en.wikipedia.org/wiki/Web_browser`,blurb:j(`layers.browser.blurb`),palette:`full`,form:`gui`,cursor:`arrow`,stackTheme:{accent:`#68a8f0`,hi:`#d8ecff`,tint:`rgba(104, 168, 240, 0.14)`,border:`rgba(104, 168, 240, 0.36)`,anim:`scan`,icon:[`#########`,`#+++....#`,`#########`,`#   #   #`,`# + # . #`,`#   #   #`,`# + # . #`,`#   #   #`,`#########`]},topicTags:[`languages`,`graphics`,`networking`],library:{own:kn,anchors:An,borrow:{from:`application`,prefix:`br`,upTo:20},density:4.4,anchorCount:2,far:.45},fog:[155,195,238],background:(e,t,{entities:n})=>{Ae(e,t,t.top,t.bottom+14,[[0,`#c2e4f8`],[.6,`#8cbbe8`],[1,`#b4e2f7`]]),ke(t,.4,24,n=>A(e,0,n,t.w,1,`#a9c4f4`)),n()},setpiece:{base:({ctx:e,t,W:n,top:r,bot:i,H:a})=>{k(e,6,r+6,n-12,a-12,`#6c9cd4`),T(e,6,r+6,n-12,14,`#8fb8e8`),T(e,11,r+10,3,3,`#d0605e`),T(e,16,r+10,3,3,`#e6a23c`),T(e,21,r+10,3,3,`#59c08a`),T(e,30,r+8,34,6,`#d8ecfc`),T(e,66,r+9,28,5,`#a6cbf2`),T(e,100,r+9,Math.max(40,n-116),5,`#c8e4fb`);let o=S(n*.64);T(e,o,r+20,1,a-26,`#6c9cd4`);let s=o-28,c=o-9;T(e,c,r+21,8,a-28,`#9cc2ee`),k(e,c,r+21,8,a-28,`#6c9cd4`);let l=r+24+Math.floor((Math.sin(t*.6)*.5+.5)*Math.max(10,a-56));T(e,c+1,l,6,18,`#5b8ee6`),T(e,c+2,l+7,4,1,`#d8ecfc`),T(e,c+2,l+10,4,1,`#d8ecfc`),T(e,14,r+26,s,28,`#9cc2ee`),k(e,14,r+26,s,28,`#7ea8dc`);let u=Math.max(16,Math.floor((s-12)/3));for(let t=0;t<3;t++){let n=14+t*(u+6),i=r+62,o=Math.max(30,a-82);k(e,n,i,u,o,t===1?`#59c08a`:`#8fb8e8`),t===1&&k(e,n-1,i-1,u+2,o+2,`#59c08a`),T(e,n+3,i+4,Math.max(8,u-6),12,`#a8cef4`),T(e,n+3,i+20,Math.max(6,u-10),2,`#7ea8dc`),T(e,n+3,i+25,Math.max(4,u-14),2,`#9cc2ee`)}let d=14+1*(u+6)+S(u*.55),f=r+78;D(e,d,f,13,`#d8ecfc`),O(e,d,f,14,`#3d6cc4`),O(e,d,f,13,`#5b8ee6`),T(e,d-6,f-6,4,2,`#a8cef4`);for(let t=0;t<14;t++)T(e,d+9+t,f+9+t,4,3,`#3d6cc4`),Dt(e,d+10+t,f+9+t,`#8fb8e8`);for(let t=0;t<7;t++){let a=r+28+t*14;if(a>i-16)break;let s=t%3*6;t===2&&T(e,o+4,a-2,n-o-14,9,`#a8cef4`),T(e,o+8+s,a,Math.max(12,n-o-24-s),3,t===2?`#5b8ee6`:`#8fb8e8`)}}},critters:{motions:[x.Fly,x.Perch],count:3,exitLabels:M(`layers.browser.exit`),draw:({px:e,ink:t,t:n,phase:r,dir:i,perched:a})=>{let o=a?0:Math.floor(n*10+r)%2,s=Math.floor(n*3+r)%2==0;e(1,0,4,1,s?`#59c08a`:`#5b8ee6`),e(0,1,6,5,s?`#59c08a`:`#5b8ee6`),e(i>0?3:0,-2,3,2,`#e6a23c`),e(1,2,1,1,t),e(4,2,1,1,t),e(2,4,2,1,`#dff5e8`),e(o,6,1,1,t),e(5-o,6,1,1,t)}},sound:{timbre:{wave:`triangle`,filterHz:5200,q:.8,gainScale:1,reverbWet:.24},root:`Eb4`,ambienceLevel:.06,drones:F(`Eb4`,4),critterExit:{freq:520,crush:!1},critterCall:on.sound.critterCall}},Mn=[[`#cc6666`,`#ff9999`],[`#66cc99`,`#99ffcc`],[`#6699cc`,`#99ccff`],[`#cccc66`,`#ffff99`],[`#cc66cc`,`#ff99ff`]],Nn=`#666699`,Pn=`#9999cc`,Fn=`#333366`,In=`#6666cc`,Ln=`#000033`;function Rn(e,t,n,r){e.r(t,n,r,2,Nn),e.r(t,n,r,1,Pn);for(let i=2;i<r-1;i+=6)e.r(t+i,n+2,1,3,Fn)}function zn(e,t,n,r,i,a){let[o,s]=Mn[a%Mn.length];e.r(t,n,r,i,o),e.r(t,n,r,1,s)}let Bn=[b(`rt-objects`,[[20,14],[26,14]],(e,t)=>{Rn(e,0,9,t);for(let n=1,r=0;n<t-3;r++){let t=2+S(e.h(r*3)*2),i=2+S(e.h(r*3+1)*4);e.h(r*3+2)>.25&&zn(e,n,9-i,t,i,Math.floor(e.h(r+40)*5)),n+=t+1}}),b(`rt-sweeper`,[[30,14]],(e,t)=>Rn(e,0,9,t),{anim:(e,t,n,r,i)=>{let a=S(w(i*7,t+6))-6;for(let t=0;t<6;t++){let n=2+t*5,r=e.h(t)>.5;r&&n<a&&n>a-22||(r?(e.r(n,6,3,3,`#333333`),e.r(n,6,3,1,`#666666`)):zn(e,n,6,3,3,t))}a<-5||a>t-1||(e.r(a+1,4,4,4,`#9999ff`),e.r(a+2,3,2,1,Ln),e.r(a+3,5,1,1,`#66ffff`),e.r(a+5,5,1,3,`#ffcc33`),e.r(a+1,8,1,1,`#9999cc`),e.r(a+4,8,1,1,`#9999cc`))}}),b(`rt-tape`,[[22,10]],e=>{e.disc(4,4,4,`#999999`),e.disc(17,4,4,`#999999`),e.r(4,8,14,1,`#cccc99`),e.r(3,9,16,1,`#666666`)},{anim:(e,t,n,r,i)=>{for(let t of[4,17]){e.disc(t,4,2,`#333366`);let n=i*3;e.p(t+S(Math.cos(n)*2),4+S(Math.sin(n)*2),`#ffffff`)}let a=Math.floor(i*6)%4;for(let t=6+a;t<16;t+=4)e.p(t,8,`#333366`)}}),b(`rt-callstack`,[[12,16],[14,20]],(e,t,n)=>{let r=Math.floor((n-1)/3);for(let i=0;i<r;i++){let r=i===0?0:S(e.h(i)*2);zn(e,r,n-3-i*3,t-r*2,2,i)}e.r(S(t/2),0,1,n-3-(r-1)*3,In)}),b(`rt-refcount`,[[11,10]],e=>{zn(e,0,3,7,7,Math.floor(e.h(0)*5)),e.disc(8,2,2,`#ff6666`);let t=1+Math.floor(e.h(1)*3);for(let n=0;n<t;n++)e.p(7+n,2,`#ffffff`)}),b(`rt-weakref`,[[20,10]],e=>{zn(e,0,3,5,5,Math.floor(e.h(0)*5));for(let t=6;t<13;t+=2)e.p(t,5,In);e.r(12,4,1,3,In),e.frame(14,2,6,6,`#666699`),e.p(16,4,`#333366`)}),b(`rt-finalizer`,[[24,12]],e=>{e.r(18,0,6,12,`#333366`),e.r(19,1,4,11,Ln),e.p(20,6,`#ffcc33`),Rn(e,0,9,18);for(let t=0;t<3;t++)zn(e,1+t*5,5,3,4,Math.floor(e.h(t)*5))}),b(`rt-interp`,[[12,15]],e=>{e.box(3,0,8,15,Ln,Nn);for(let t=0;t<4;t++)e.r(5,2+t*3,4,1,t%2?`#6699cc`:`#9999cc`)},{anim:(e,t,n,r,i)=>{let a=2+Math.floor(i*2.4)%4*3;e.r(0,a-1,3,3,`#ffcc33`),e.p(2,a,`#ffffff`),e.r(5,a,4,1,`#ffff99`)},noFlip:!0}),b(`rt-hashmap`,[[16,14]],e=>{for(let t=0;t<4;t++){e.box(0,t*3+1,4,3,Ln,Nn);let n=Math.floor(e.h(t)*3);for(let r=0;r<n;r++)e.r(4+r*4,t*3+2,1,1,In),zn(e,5+r*4,t*3+1,2,2,t+r)}}),b(`rt-closure`,[[14,13]],e=>{e.r(2,1,10,9,Fn),e.frame(2,1,10,9,Pn),e.r(4,0,6,1,`#9999cc`),zn(e,4,3,6,5,Math.floor(e.h(0)*5)),e.r(6,10,1,2,In),e.r(7,11,5,1,In)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*2)%2==0;e.p(12,11,a?`#ffff99`:`#6666cc`)}}),b(`rt-eventloop`,[[14,14]],e=>{e.disc(7,7,6,Fn),e.disc(7,7,5,Ln);for(let t=0;t<8;t++){let n=t*C/8;e.p(7+S(Math.cos(n)*5),7+S(Math.sin(n)*5),t%2?`#666699`:`#9999cc`)}},{anim:(e,t,n,r,i)=>{let a=Math.PI/4*Math.floor(i);e.l(7,7,7+Math.cos(a)*4,7+Math.sin(a)*4,`#ffff99`),e.p(7,7,`#ffffff`)},noFlip:!0}),b(`rt-promise`,[[12,12]],e=>{e.box(0,0,12,12,Ln,`#9999cc`),e.r(3,2,6,1,`#cccc66`),e.r(4,3,4,2,`#cccc66`),e.r(5,5,2,2,`#cccc66`),e.r(4,7,4,2,`#666633`),e.r(3,9,6,1,`#cccc66`)},{anim:(e,t,n,r,i)=>{Math.floor(i*4)%2&&e.p(6,7,`#ffff99`),e.p(5+Math.floor(i*2)%2,4,`#ffff99`)},noFlip:!0}),b(`rt-vtable`,[[14,14]],e=>{e.box(0,0,8,14,Ln,Nn);for(let t=0;t<4;t++)e.r(1,1+t*3,6,2,t%2?`#333366`:`#666699`),e.h(t)>.4&&(e.r(8,2+t*3,4,1,In),e.p(12,2+t*3,`#ffff99`))}),b(`rt-tricolor-signal`,[[10,17]],e=>{e.r(2,0,6,11,Nn),e.r(2,0,6,1,Pn),e.r(2,0,1,11,Pn),e.r(4,1,3,3,`#ffffff`),e.r(4,4,3,3,`#999999`),e.r(4,7,3,3,Ln),e.r(4,11,2,4,Fn),e.r(2,15,6,1,Fn)}),b(`rt-bump-dispenser`,[[20,18]],e=>{e.r(2,15,16,2,Fn),e.r(3,8,14,7,Nn),e.r(3,8,14,1,Pn),e.disc(9,5,5,`#ffffcc`),e.ring(9,5,5,`#cccc99`),e.disc(9,5,1,`#999999`),e.r(11,10,4,4,`#ffffcc`),e.p(11,13,`#cccc99`),e.p(13,13,`#cccc99`),e.l(17,9,13,6,`#cccc66`),e.r(16,8,2,2,`#ffff99`)}),b(`rt-card-table`,[[22,18]],e=>{e.r(1,1,20,16,Nn),e.r(1,1,20,1,Pn),e.r(1,1,1,16,Pn);for(let[t,n]of[[3,2],[10,5]]){for(let r=0;r<8;r++)e.r(3+r*2,r===n?t-1:t,1,r===n?6:5,`#ffffcc`);e.r(3+n*2,t-1,1,2,`#cc3333`),e.r(2,t+5,18,1,Fn)}}),b(`rt-intern-rack`,[[28,32]],e=>{e.r(1,2,26,16,Fn),e.r(0,0,28,3,Nn),e.r(0,0,28,1,Pn);for(let t=0;t<8;t++){let n=2+t*3;e.p(n+1,3,`#cccccc`),e.r(n,4,3,3,`#cccc66`),e.p(n+1,5,Fn),e.r(n+1,7,1,8,`#cccc66`),e.p(n+2,11,`#cccc66`),e.p(n+2,13,`#cccc66`),e.p(n+1,16,`#999999`)}for(let t of[3,22])e.r(t,18,3,13,Nn),e.r(t,18,1,13,Pn),e.r(t-1,31,5,1,Pn);e.r(3,26,22,1,Fn)}),b(`rt-safepoint-whistle`,[[10,13]],e=>{e.r(1,0,6,2,Nn),e.r(1,0,6,1,Pn),e.r(3,2,1,4,Fn),e.r(3,5,4,1,Fn),e.r(0,7,4,3,`#cccc66`),e.disc(6,8,3,`#cccc66`),e.p(7,7,Ln),e.r(5,6,3,1,`#ffff99`),e.p(1,7,`#ffff99`)}),b(`rt-alarm`,[[12,16]],e=>{e.r(1,1,10,12,`#cc3333`),e.r(1,1,10,1,`#ff6666`),e.r(1,1,1,12,`#ff6666`),e.r(10,2,1,11,`#993333`),e.r(3,3,6,3,`#ffffff`),e.r(4,4,4,1,`#999999`),e.r(3,8,6,2,`#ffffff`),e.r(5,13,2,2,Fn),e.r(3,15,6,1,Fn)}),b(`rt-profiler`,[[12,14]],e=>{e.r(5,0,2,1,`#999999`),e.disc(6,6,5,`#cccccc`),e.disc(6,6,4,`#ffffff`);for(let[t,n]of[[6,3],[9,6],[6,9],[3,6]])e.p(t,n,`#333366`);e.l(6,6,8,4,`#cc3333`),e.p(6,6,`#333366`),e.r(3,12,6,1,Fn),e.r(5,11,2,1,Fn)}),b(`rt-nursery`,[[18,13]],e=>{e.r(0,5,18,6,`#996633`),e.r(0,5,18,1,`#cc9966`),e.r(17,6,1,5,`#663300`),e.r(1,5,16,2,`#333300`);for(let t=0;t<4;t++){let n=3+t*4;e.r(n,2,1,4,`#66cc66`),e.r(n-1,1,1,2,t%2?`#ffff66`:`#99ff99`),e.r(n+1,1,1,2,`#99ff99`)}e.r(7,8,4,2,`#cccc66`),e.r(7,8,4,1,`#ffff99`),e.r(2,11,3,1,`#663300`),e.r(13,11,3,1,`#663300`)})],Vn=[b(`rt-scaffold`,[[64,52]],e=>{for(let t=0;t<3;t++){let n=14+t*17,r=64-t*0;Rn(e,0,n,r);for(let i=2,a=0;i<r-6;a++){let r=3+S(e.h(t*20+a)*3),o=3+S(e.h(t*20+a+7)*8);e.h(t*20+a+3)>.2&&zn(e,i,n-o,r,o,t*3+a),i+=r+1}}for(let t of[0,63])e.r(t,0,1,52,Fn);e.r(0,0,64,1,Nn);for(let t=3;t<50;t+=3)e.r(57,t,5,1,`#9999cc`);e.r(56,0,1,50,`#666699`),e.r(62,0,1,50,`#666699`)}),b(`rt-incinerator`,[[40,44]],e=>{e.r(26,7,7,13,`#333366`),e.r(27,7,5,13,`#666699`),e.r(2,18,36,26,`#333366`),e.r(3,19,34,1,`#9999cc`),e.r(10,26,20,14,Ln),e.r(10,26,20,1,`#666699`);for(let t=12;t<29;t+=4)e.r(t,27,1,13,`#333366`);e.r(4,22,4,2,`#ffcc33`),e.r(32,22,4,2,`#cc6666`)},{anim:(e,t,n,r,i)=>{let a=.6+.4*Math.sin(i*5);e.glow(20,36,16,`rgba(255,120,40,${(.35*a).toFixed(2)})`);for(let t=0;t<5;t++){let n=3+S((Math.sin(i*6+t*1.9)*.5+.5)*6);e.r(11+t*4,40-n,3,n,t%2?`#ff9933`:`#ffcc33`)}for(let t=0;t<3;t++){let n=w(i*.4+t/3,1);e.r(28+S(Math.sin(n*5+t)*2),5-S(n*5),3,2,n<.5?`#999999`:`#666666`)}}})],Hn={family:`runtime`,wiki:`https://en.wikipedia.org/wiki/Runtime_system`,blurb:j(`layers.runtime.blurb`),palette:`rgb6`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#8a8aff`,hi:`#d0d0ff`,tint:`rgba(138, 138, 255, 0.14)`,border:`rgba(138, 138, 255, 0.36)`,anim:`pulse`,icon:[`  #####  `,` #     # `,`#  +#+  #`,`# +   + #`,`#  +#+  #`,`#       #`,` # +++ # `,`  #####  `,`   # #   `]},topicTags:[`languages`,`dsa`,`concurrency`],library:{own:Bn,anchors:Vn,density:4.6,anchorCount:2,far:.45},fog:[0,0,51],nameTopOffset:64,background:(e,t,{T:n,entities:r})=>{let[i,a]=y(t);A(e,0,i,t.w,a-i,`#000033`),Ae(e,t,t.top,t.top+50,[[0,`rgba(102,102,204,0.55)`],[1,`rgba(102,102,204,0)`]]),r(),ke(t,1.25,12,(r,i)=>{v(i*5)<.6||A(e,v(i*5+1)*t.w,r-w(n*4,12),1,1,`#9999cc`)})},setpiece:{base:({ctx:e,t,W:n,top:r,bot:i,H:a})=>{for(let t of[8,n-22]){T(e,t,r,14,a,`#1e1a3a`),T(e,t,r,2,a,`#333366`),T(e,t+12,r,2,a,`#333366`);for(let n=r;n<i;n+=16)E(e,t+2,n,t+12,n+14,`#333366`)}let o=r+20;T(e,0,o,n,6,`#333366`),T(e,0,o,n,1,`#666699`);for(let t=0;t<n;t+=22)E(e,t,o+6,t+11,o+20,`#333366`),E(e,t+11,o+20,t+22,o+6,`#333366`);T(e,0,o+20,n,3,`#333366`);let s=i-28;T(e,0,s,n,4,`#333366`),T(e,0,s,n,1,`#666699`);let c=n-76;for(let[t,n]of[[0,s-10],[1,s-20]]){let r=26,i=0;for(;r<c-14;){let a=8+Math.floor(v(t*97+i*13)*3)*4;v(t*31+i*7+5)>.22&&(T(e,r,n,a,9,i%3==0?`#336666`:`#333366`),T(e,r,n,a,1,`#666699`),T(e,r+a-1,n+1,1,8,`#1e1a3a`)),r+=a+1,i++}}T(e,c,s-34,44,34,`#333366`),k(e,c,s-34,44,34,`#666699`),T(e,c-5,s-38,54,5,`#666699`);for(let t=c+4;t<c+40;t+=8)T(e,t,s-30,4,4,`#996633`);T(e,c+8,s-18,28,10,`#1e1a3a`),T(e,c+10,s-16,24,6,`#993333`);let l=S(n*.14+(Math.sin(t*.2)*.5+.5)*n*.62);T(e,l-10,o+4,20,9,`#666699`),T(e,l-6,o+6,12,3,`#333366`),T(e,l-1,o+13,2,34,`#666699`),T(e,l-9,o+13+34,18,6,`#666699`),T(e,l-7,o+21+34,14,10,`#336666`),k(e,l-7,o+21+34,14,10,`#669999`)}},ambient:e=>{let{ctx:t,W:n,H:r,t:i,col:a,i:o,s1:s,s2:c,s3:l}=e,u=Math.round(s*n),d=Math.round(((c*r-i*(10+l*14))%r+r)%r);t.globalAlpha=.55,t.fillStyle=a(o%2==0?`#7ec8e3`:`#f5d76e`),t.fillRect(u,d,1,1),Mt(e,u,d,5,`#ffffff`)},critters:{motions:[x.Hop,x.Perch],count:3,exitLabels:M(`layers.runtime.exit`),draw:({px:e,ink:t,variant:n,dir:r,perched:i,hopFrac:a})=>{let o=[`#5fd3e0`,`#7ee0a1`,`#f5d76e`,`#ff9f43`,`#c58bff`],s=o[n%o.length],c=i||a<.1||a>.9,l=+!!c;e(1,l,4,6-l,s),e(0,l+1,6,5-l,s),e(2,l,2,1,`#ffffff`);let u=r>0?2:1,d=c?3:2;e(u,d,1,1,t),e(u+2,d,1,1,t)},hop:{arc:16,pause:.45}},sound:{timbre:{wave:`pulse25`,filterHz:3600,q:1.4,gainScale:.92,reverbWet:.2},root:`G3`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:320,gain:.35}],critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{let r=360+Math.random()*90;e.voice({freq:r,toFreq:r*1.75,at:t,dur:.095,wave:`pulse25`,filterHz:2200,q:2.2,gain:.21,pan:n}),e.voice({freq:r*1.5,at:t+.08,dur:.045,wave:`triangle`,gain:.15,pan:n})},artifact:(e,t,n)=>{e.fmVoice({carrierHz:520+Math.random()*240,toCarrierHz:880,modRatio:2.5,modIndex:110,at:t,dur:.09,gain:.055,pan:n})}}},Un=[gn(`bc-chopper`,[22,18],(e,t)=>{P(e,1,12,20,4,t.d,t.m,t.i),e.r(3,16,2,2,t.d),e.r(17,16,2,2,t.d),e.r(2,3,3,9,t.d),e.l(4,4,17,8,t.w),e.l(4,5,17,9,t.wl),e.r(15,8,3,2,t.w),e.r(5,10,9,2,t.c),e.p(7,10,t.i),e.p(10,10,t.i),e.r(15,10,2,2,t.a),e.r(18,10,2,2,t.g)}),gn(`bc-constpool`,[24,34],(e,t)=>{P(e,2,2,20,28,t.d,t.m,t.i),e.r(4,0,16,2,t.m);for(let n=0;n<3;n++)for(let r=0;r<3;r++){let i=4+r*6,a=5+n*8;e.r(i,a,5,6,t.w),e.r(i+1,a+1,3,4,t.i),e.r(i+1,a+2,3,2,(n+r)%2?t.g:t.a)}e.r(9,19,7,2,t.wl),e.r(10,17,5,2,t.a),P(e,0,30,24,4,t.m,t.l,t.d)}),gn(`bc-switchyard`,[22,20],(e,t)=>{P(e,1,9,20,3,t.d,t.m,t.i),e.l(6,9,3,3,t.m),e.l(15,9,18,3,t.m),e.r(2,1,3,2,t.wl),e.r(17,1,3,2,t.wl),e.r(2,1,3,1,t.h),e.r(10,16,2,4,t.m),e.l(10,15,4,12,t.m),e.l(11,15,17,12,t.m),e.r(9,18,4,1,t.d)}),gn(`bc-bonsai`,[20,20],(e,t)=>{e.r(9,12,3,4,t.w),e.r(8,9,3,3,t.w),e.r(5,7,4,2,t.w),e.r(4,4,2,3,t.w),e.r(11,8,4,2,t.w),e.r(14,6,2,2,t.w),e.r(9,12,1,4,t.wl),e.disc(5,3,3,t.g),e.r(3,1,4,1,t.a),e.disc(15,5,3,t.g),e.r(13,3,4,1,t.a),P(e,3,16,14,4,t.d,t.m,t.i)}),gn(`bc-pez`,[10,14],(e,t)=>{P(e,2,1,6,11,t.w,t.wl,t.o),e.r(3,3,4,2,t.g),e.r(3,6,4,2,t.g),e.r(3,9,4,2,t.a),e.r(8,2,2,3,t.a),e.r(7,2,1,3,t.i),P(e,0,12,10,2,t.d,t.m,t.i)}),gn(`bc-punchcard`,[12,12],(e,t)=>{P(e,2,0,8,9,t.c,t.h,t.m),e.r(3,2,2,2,t.i),e.r(3,5,2,2,t.i),e.r(8,0,2,2,t.d),P(e,0,8,12,4,t.w,t.wl,t.o)}),gn(`bc-metronome`,[12,14],(e,t)=>{for(let n=0;n<11;n++){let r=2+Math.floor(n/2)*2;e.r(6-r/2,1+n,r,1,t.d),e.p(6-r/2,1+n,t.m)}e.l(5,10,8,1,t.a),e.r(7,2,2,2,t.a),e.r(1,12,2,2,t.w),e.r(9,12,2,2,t.w),e.r(1,11,10,1,t.i)}),gn(`bc-compass`,[12,14],(e,t)=>{P(e,1,11,10,3,t.o,t.ol,t.d),e.disc(6,2,1,t.wl),e.l(5,3,2,11,t.w),e.l(7,3,10,11,t.w),e.r(4,7,5,1,t.c),e.p(5,6,t.c),e.p(7,6,t.c),e.p(2,11,t.i),e.p(10,11,t.i)})],Wn=[b(`bc-parsetree`,[[52,46]],e=>{e.box(20,0,12,6,`#ffcc33`,`#666699`),e.l(26,6,12,16,`#9999cc`),e.l(26,6,40,16,`#9999cc`),e.box(6,16,12,6,`#ff9933`,`#666699`),e.box(34,16,12,6,`#66cc99`,`#666699`),e.l(12,22,6,34,`#6666cc`),e.l(12,22,18,34,`#6666cc`),e.l(40,22,34,34,`#6666cc`),e.l(40,22,46,34,`#6666cc`);for(let t of[2,14,30,42])e.box(t,34,8,8,`#000033`,`#ffff99`)})],Gn={family:`runtime`,wiki:`https://en.wikipedia.org/wiki/Bytecode`,blurb:j(`layers.bytecode.blurb`),palette:`rgb6`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#a98cff`,hi:`#ffd56b`,tint:`rgba(169, 140, 255, 0.14)`,border:`rgba(169, 140, 255, 0.36)`,anim:`pulse`,icon:[`   +++   `,`    #    `,`  #####  `,`  #   #  `,` ##   ## `,`  #   #  `,` + # # + `,`   # #   `,`  +   +  `]},topicTags:[`languages`,`dsa`,`concurrency`],library:{own:Un,anchors:Wn,borrow:{from:`runtime`,prefix:`bc`,upTo:20},density:4.2,anchorCount:2,far:.4},fog:[24,16,48],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000033`),Ae(e,t,t.top,t.bottom+14,[[0,`rgba(255,153,51,0.22)`],[.5,`rgba(51,51,102,0.18)`],[1,`rgba(0,0,51,0)`]]),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a})=>{for(let t of[8,n-22]){T(e,t,i,14,a-i,`#1a1a44`),T(e,t,i,2,a-i,`#333366`),T(e,t+12,i,2,a-i,`#333366`);for(let n=i;n<a;n+=16)E(e,t+2,n,t+12,n+14,`#333366`)}let o=i+8;T(e,0,o,n,5,`#333366`),T(e,0,o,n,1,`#666699`);for(let t=0;t<n;t+=22)E(e,t,o+5,t+11,o+14,`#333366`),E(e,t+11,o+14,t+22,o+5,`#333366`);T(e,34,o+2,20,8,`#666699`),T(e,43,o+10,2,10,`#666699`),T(e,38,o+20,12,4,`#666699`);let s=Math.max(18,Math.min(34,S((a-i)*.2))),c=S(i+(a-i)*.42),l=S(n*.18),u=S(n*.82),d=c+s-7;for(let t of[l,u])T(e,t-3,c,6,a-10-c,`#333366`),T(e,t-16,a-10,32,4,`#333366`),T(e,t-16,a-10,32,1,`#666699`);let f=t*10,p=w(f,5),m=Math.floor(f/5);T(e,l,d,u-l,7,`#666699`),T(e,l,d,u-l,1,`#9999cc`);for(let t=0;l+t*5-p<u;t++){let n=S(l+t*5-p);n<l||(v((m+t)*7+3)>.45&&T(e,n,d+1,2,2,`#1a1a44`),T(e,n,d+3,1,1,`#333366`),v((m+t)*13+1)>.5&&T(e,n,d+5,2,2,`#1a1a44`))}for(let n of[l,u]){D(e,n,c,s,`#1a1a44`),O(e,n,c,s,`#666699`),D(e,n,c,s-7,`#333366`),O(e,n,c,s-7,`#666699`);let r=-t*(10/s);for(let t=0;t<3;t++){let i=r+t*C/3;E(e,n,c,n+Math.cos(i)*(s-9),c+Math.sin(i)*(s-9),`#1a1a44`)}D(e,n,c,4,`#666699`)}let h=d-34;T(e,r-28,h,56,34,`#333366`),k(e,r-28,h,56,34,`#666699`),T(e,r-28,d+7,56,24,`#333366`),k(e,r-28,d+7,56,24,`#666699`),T(e,r-4,d-3,8,3,`#9999cc`);for(let t=0;t<5;t++)T(e,r-18+t*8,h+8,4,3,v(t*5+2)>.5?`#996633`:`#1a1a44`);T(e,r-20,h+18,40,8,`#1a1a44`),T(e,r-28+3,d+31,6,4,`#333366`),T(e,r+28-9,d+31,6,4,`#333366`)}},critters:{motions:[x.Hop,x.Perch],count:3,exitLabels:M(`layers.bytecode.exit`),draw:({px:e})=>{e(1,0,4,6,`#333366`),e(2,1,2,4,`#ffcc33`),e(0,2,1,2,`#ffff99`),e(5,2,1,2,`#ffff99`)},alt:{motions:[x.Grid],draw:({px:e})=>{e(0,0,6,6,`#333366`),e(1,2,1,2,`#ffcc33`),e(3,2,2,2,`#66cc99`)}}},sound:{timbre:{wave:`pulse25`,filterHz:3600,q:1.4,gainScale:.92,reverbWet:.2},root:`Bb3`,ambienceLevel:.06,drones:F(`Bb3`,5),critterExit:{freq:520,crush:!1},critterCall:Hn.sound.critterCall}},Kn=[gn(`jit-deopt`,[16,20],(e,t)=>{P(e,2,8,12,12,t.d,t.m,t.i),e.r(1,4,14,4,t.b);for(let n=2;n<14;n+=4)e.r(n,4,2,4,t.i);e.r(1,4,14,1,t.a),e.r(7,10,2,6,t.i),e.r(7,12,2,6,t.a),e.r(5,17,6,2,t.a),e.r(5,17,6,1,t.h)}),gn(`jit-inline-cache`,[12,12],(e,t)=>{P(e,0,0,12,12,t.d,t.m,t.i),e.r(5,2,2,2,t.w),e.ring(6,6,2,t.a),e.r(6,8,1,3,t.a),e.r(7,9,2,1,t.a)}),gn(`jit-megamorphic`,[20,22],(e,t)=>{P(e,6,14,8,8,t.d,t.m,t.i),e.r(4,20,12,2,t.d),e.disc(10,8,7,t.w),e.disc(10,8,5,t.d);for(let n=0;n<8;n++){let r=n*Math.PI/4;e.p(10+Math.round(Math.cos(r)*5),8+Math.round(Math.sin(r)*5),t.wl)}e.l(10,8,13,4,t.b),e.p(10,8,t.h)}),gn(`jit-osr-switch`,[22,17],(e,t)=>{e.l(1,16,9,11,t.m),e.l(21,16,13,11,t.m),P(e,4,9,14,3,t.d,t.m,t.i),e.r(10,3,2,6,t.d),e.l(11,5,17,2,t.m),e.disc(17,2,2,t.b),e.p(17,2,t.a)}),gn(`jit-trace-recorder`,[14,14],(e,t)=>{P(e,3,11,8,3,t.d,t.m,t.i),e.r(5,4,2,7,t.m),e.disc(6,3,3,t.w),e.p(6,3,t.i),e.disc(11,9,1,t.wl),e.ring(10,5,3,t.a),e.r(9,8,1,2,t.a)}),gn(`jit-register-anvil`,[30,26],(e,t)=>{P(e,4,21,22,5,t.d,t.m,t.i),P(e,8,17,14,4,t.d,t.m,t.i),e.p(6,23,t.l),e.p(23,23,t.l),e.r(11,10,8,7,t.d),e.r(11,10,1,7,t.m),P(e,6,5,22,5,t.d,t.m,t.i),e.r(2,6,4,3,t.d),e.r(0,7,2,2,t.d),e.r(2,6,4,1,t.m);for(let n of[10,14,18,22])e.r(n,5,2,2,t.b);e.r(10,5,2,1,t.a),e.r(14,5,2,1,t.a),e.r(18,5,2,1,t.a),e.r(22,5,2,1,t.a)}),gn(`jit-warmup-bellows`,[14,12],(e,t)=>{P(e,1,0,9,2,t.d,t.m,t.i),P(e,1,9,9,3,t.d,t.m,t.i),e.r(2,2,7,7,t.o),e.r(2,4,7,1,t.ol),e.r(2,6,7,1,t.ol),e.p(2,2,t.w),e.p(8,2,t.w),e.r(10,5,3,2,t.w),e.r(12,5,2,2,t.b),e.p(13,5,t.a),e.r(0,8,1,4,t.o)})],qn=[b(`jit-forge`,[[48,44]],e=>{e.r(4,16,40,28,`#333366`),e.r(6,18,36,2,`#9999cc`),e.r(12,24,24,16,`#000033`),e.r(16,8,16,8,`#ff6633`),e.r(18,8,12,2,`#ffcc33`)},{anim:(e,t,n,r,i)=>{for(let t=0;t<5;t++){let n=4+S((Math.sin(i*7+t*1.5)*.5+.5)*8);e.r(14+t*4,40-n,3,n,t%2?`#ff6633`:`#ffff66`)}},noFlip:!0})],Jn={family:`runtime`,wiki:`https://en.wikipedia.org/wiki/Just-in-time_compilation`,blurb:j(`layers.jit.blurb`),palette:`rgb6`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#ff8a4c`,hi:`#fff078`,tint:`rgba(255, 138, 76, 0.15)`,border:`rgba(255, 138, 76, 0.4)`,anim:`beat`,icon:[`    ###  `,`   ###   `,`  ###    `,` +++++++ `,`    ###  `,`   ###   `,`  ##     `,` #       `,`         `]},topicTags:[`languages`,`hardware`,`math`],library:{own:Kn,anchors:qn,borrow:{from:`runtime`,prefix:`jit`,upTo:20},density:4.3,anchorCount:2,far:.4},fog:[34,12,34],background:(e,t,{T:n,entities:r})=>{let[i,a]=y(t);A(e,0,i,t.w,a-i,`#330033`),Ae(e,t,t.bottom-60,t.bottom+14,[[0,`rgba(255,102,51,0)`],[1,`rgba(255,102,51,0.38)`]]),r(),ke(t,1.1,14,(r,i)=>{if(v(i*11)<.72)return;let a=w(n*12+v(i*11+1)*14,14);A(e,v(i*11+2)*t.w,r+14-a,1,1,a<6?`#ffff66`:`#ff6633`)})},setpiece:{base:({ctx:e,t,W:n,cx:r,cy:i,top:a,bot:o,H:s})=>{for(let t of[8,n-22]){T(e,t,a,14,o-a,`#1a0a1a`),T(e,t,a,2,o-a,`#330033`),T(e,t+12,a,2,o-a,`#330033`);for(let n=a;n<o;n+=16)E(e,t+2,n,t+12,n+14,`#330033`)}let c=a+8;T(e,0,c,n,5,`#330033`),T(e,0,c,n,1,`#663366`);for(let t=0;t<n;t+=22)E(e,t,c+5,t+11,c+14,`#330033`),E(e,t+11,c+14,t+22,c+5,`#330033`);for(let t of[14,n-30]){T(e,t,a+10,16,s-20,`#330033`),k(e,t,a+10,16,s-20,`#663366`);for(let n=0;n<5;n++)T(e,t+2,a+18+n*Math.floor((s-36)/5),12,4,`#993333`)}T(e,30,i-30,r-60,6,`#663333`),T(e,30,i-30,r-60,1,`#993333`);let l=i-34;for(let t=0;t<40;t++){let n=S(32-t*10/40);T(e,r-n,l+t,n*2,1,t<2?`#993366`:`#663333`),T(e,r-n,l+t,1,1,`#993366`),T(e,r+n-1,l+t,1,1,`#330033`)}T(e,r-32+3,l+2,58,4,`#cc6633`),T(e,r+32-2,l,8,3,`#663366`);for(let t of[r-32-8,r+32+2])T(e,t,l+8,6,o-12-(l+8),`#663366`),T(e,t-4,o-12,14,4,`#663366`);T(e,r-32-8,l+14,80,3,`#663366`),T(e,r-10,c+2,20,8,`#663366`);for(let t=c+10;t<l-6;t+=4)T(e,r-1,t,2,3,`#663366`);E(e,r,l-6,r-32+2,l+2,`#663366`),E(e,r,l-6,r+32-3,l+2,`#663366`);let u=r+32+4,d=o-30;for(let n=l+3;n<d;n+=4)w(n-l+t*18,8)<5&&T(e,u,n,2,3,`#cc6633`);for(let t=0;t<2;t++){let n=u-7+t*22;T(e,n,d,18,12,`#663333`),T(e,n+2,d+2,14,6,t===0?`#993333`:`#330033`)}let f=Math.max(38,r-102),p=o-34;T(e,f-14,p,34,8,`#663366`),T(e,f-22,p+1,10,5,`#663366`),T(e,f-14,p,34,2,`#993366`),T(e,f-6,p+8,18,10,`#330033`),k(e,f-6,p+8,18,10,`#663366`),T(e,f-12,p+18,30,6,`#663366`)}},critters:{motions:[x.Zip,x.Perch],count:3,exitLabels:M(`layers.jit.exit`),draw:({px:e,dir:t})=>{e(0,1,6,5,`#ff6633`),e(1,0,4,2,`#ff6633`),e(2,1,2,2,`#ffff66`),e(t>0?-2:7,3,1,1,`#ffcc33`)}},sound:{timbre:{wave:`pulse25`,filterHz:3600,q:1.4,gainScale:.92,reverbWet:.2},root:`Ab3`,ambienceLevel:.06,drones:F(`Ab3`,4),critterExit:{freq:520,crush:!1},critterCall:Hn.sound.critterCall}},I=`#aa5500`,Yn=`#ffaa55`,Xn=`#550000`,Zn=`#ffffaa`,Qn=`#ffff55`,$n=`#555555`,er=`#aaaaaa`,tr=`#000000`,nr=`#ffffff`,rr=[`#aa0000`,`#0055aa`,`#005500`,`#aa5500`,`#550055`,`#005555`,`#aaaa55`,`#555555`,`#550000`,`#5555aa`];function ir(e,t,n,r,i,a){for(let o=t,s=0;o<t+r-1;s++){let t=1+S(e.h(a+s*3)),r=i-3+S(e.h(a+s*3+1)*3);e.h(a+s*3+2)>.1?(e.r(o,n-r,t,r,e.pick(rr,a+s*7+5)),r>=i-1&&e.r(o,n-r+1,t,1,Qn)):e.h(a+s)>.5&&(e.l(o,n-1,o+2,n-i+1,e.pick(rr,s)),o+=1),o+=t}}let ar=[b(`lib-catalogue`,[[16,17]],e=>{e.r(0,0,16,13,I),e.r(0,0,16,1,Yn);for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=e.h(t*3+n)>.85;e.r(1+n*5,2+t*4+0,4,3,r?Zn:Xn),e.p(3+n*5,3+t*4,Qn)}e.r(1,13,1,4,Xn),e.r(14,13,1,4,Xn)},{floor:!0}),b(`lib-spool`,[[14,12]],e=>{e.r(1,1,10,2,I),e.r(1,9,10,2,I),e.r(2,3,8,6,`#aa5555`);for(let t=4;t<9;t+=2)e.r(2,t,8,1,`#ff5555`);e.r(10,6,4,1,`#ff5555`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*3)%4;e.p(10+a,6,Qn)}}),b(`lib-cart`,[[19,15]],e=>{e.r(0,0,1,10,$n),e.r(0,0,3,1,$n),e.r(1,5,17,1,er),e.r(1,11,17,1,er),ir(e,2,5,15,5,3),ir(e,2,11,15,5,40),e.r(17,5,1,7,$n),e.disc(3,13,1,$n),e.disc(15,13,1,$n)},{floor:!0}),b(`lib-crates`,[[17,16]],e=>{let t=(t,n,r,i)=>{e.r(t,n,r,i,I),e.frame(t,n,r,i,Xn),e.l(t+1,n+1,t+r-2,n+i-2,Xn),e.p(t+2,n+i-3,Zn),e.r(t+4,n+i-5,2,1,Zn),e.r(t+4,n+i-4,1,1,Zn),e.r(t+4,n+i-3,2,1,Zn)};t(0,7,9,9),t(8,8,9,8),t(3+S(e.h(0)*3),0,8,8)},{floor:!0}),b(`lib-loom`,[[22,16]],e=>{e.r(0,0,2,16,I),e.r(20,0,2,16,I),e.r(0,0,22,2,Yn),e.r(0,13,22,1,Xn);for(let t=3;t<20;t+=2)e.r(t,2,1,11,e.h(t)>.5?`#ff5555`:`#5555ff`)},{anim:(e,t,n,r,i)=>{let a=w(i*.6,2),o=S(2+(a<1?a:2-a)*15);e.r(o,7,4,2,Qn),e.r(2,9,18,1,er);for(let t=0;t<Math.floor(w(i*.6,8));t++)e.r(3,12-t,17,1,t%2?`#aa0000`:`#0055aa`)},noFlip:!0}),b(`lib-archive`,[[18,12]],e=>{e.r(0,0,12,12,Xn),e.r(1,1,10,4,I),e.p(6,3,Qn),e.r(5,6,13,6,I),e.r(5,6,13,1,Yn);for(let t=0;t<5;t++)e.r(7+t*2,4+S(e.h(t)*2),1,3,t%2?Zn:nr);e.r(15,8,2,1,Qn)}),b(`lib-tangle`,[[20,14]],e=>{e.box(0,0,20,14,Xn,I);let t=[[4,4],[10,3],[16,5],[6,10],[14,10]];e.l(4,4,10,3,`#ff5555`),e.l(10,3,16,5,`#ff5555`),e.l(4,4,6,10,Qn),e.l(10,3,14,10,Qn),e.l(6,10,14,10,`#aa5500`);for(let[n,r]of t)e.r(n-1,r-1,2,2,Zn),e.p(n,r,Qn)}),b(`lib-lectern`,[[15,15]],e=>{e.r(6,6,3,8,I),e.r(3,14,9,1,Xn),e.l(0,6,7,3,Xn),e.l(14,6,7,3,Xn),e.r(1,3,6,3,Zn),e.r(8,3,6,3,Zn),e.r(7,3,1,3,er),e.r(2,4,4,1,er),e.r(9,4,3,1,er)},{floor:!0}),b(`lib-stamp`,[[14,13]],e=>{e.r(0,10,6,3,`#550055`),e.r(1,10,4,1,`#aa00aa`),e.r(7,11,7,2,Zn)},{anim:(e,t,n,r,i)=>{let a=w(i*.5,1),o=a>.8?5:S(1+Math.sin(a*Math.PI)*2);e.r(9,o,3,2,Xn),e.r(10,o-1,1,1,I),e.r(8,o+2,5,3,I),e.r(8,o+4,5,1,`#aa00aa`),(a>.85||a<.4)&&e.r(8,11,5,1,`#aa00aa`)}}),b(`lib-globe`,[[13,15]],e=>{e.disc(6,5,4,`#0055aa`),e.r(4,3,2,2,`#55aa55`),e.r(6,5,3,2,`#005500`),e.p(4,2,Zn),e.r(6,0,3,1,Qn),e.p(9,1,Qn),e.r(10,2,1,7,Qn),e.p(9,9,Qn),e.r(6,10,3,1,Qn),e.r(5,10,3,3,I),e.r(3,13,7,2,Xn),e.r(3,13,7,1,Yn)},{floor:!0}),b(`lib-cache-wheel`,[[15,13]],e=>{e.disc(7,5,5,Zn),e.ring(7,5,5,`#aaaa55`);for(let t=0;t<8;t++){let n=t*C/8;e.l(7,5,7+S(Math.cos(n)*4),5+S(Math.sin(n)*4),`#aaaa55`)}e.p(4,2,nr),e.p(3,3,nr),e.r(6,4,3,3,Qn),e.p(6,4,nr),e.r(6,10,3,1,Xn),e.r(1,11,13,2,Xn),e.r(1,11,13,1,I)}),b(`lib-pkg-tag`,[[10,14]],e=>{e.r(2,0,6,1,I),e.l(3,1,4,5,`#aa0000`),e.l(7,1,5,5,`#aa0000`),e.r(3,3,4,1,Zn),e.r(2,4,6,1,Zn),e.r(1,5,8,8,Zn),e.r(1,12,8,1,`#aaaa55`),e.r(8,5,1,8,`#aaaa55`),e.r(4,5,2,1,Qn),e.r(2,8,6,1,$n),e.r(2,10,4,1,$n)}),b(`lib-abi-seal`,[[14,10]],e=>{e.r(1,5,12,4,Zn),e.r(1,8,12,1,`#aaaa55`),e.r(3,5,1,3,`#aaaa55`),e.r(10,5,1,3,`#aaaa55`),e.disc(7,5,3,`#aa0000`),e.ring(7,5,2,`#ff5555`),e.p(5,3,`#ff5555`),e.p(8,7,`#550000`)},{floor:!0}),b(`lib-ar-binder`,[[16,22]],e=>{e.r(2,1,12,20,Zn),e.r(2,1,1,20,nr),e.r(13,1,1,20,`#aaaa55`);for(let[t,n]of[[1,5],[9,5],[17,4]])for(let r=4;r<=11;r+=2)e.r(r,t,1,n,`#aaaa55`);for(let t of[6,14])e.r(1,t,14,3,Xn),e.r(1,t,14,1,I),e.r(10,t,3,3,Qn),e.p(11,t+1,tr)},{floor:!0}),b(`lib-dlopen-lift`,[[22,36]],e=>{for(let t of[2,18])e.r(t,3,2,31,I),e.r(t,3,1,31,Yn);e.r(1,1,20,3,I),e.r(1,1,20,1,Yn),e.disc(11,7,3,Qn),e.disc(11,7,1,Xn),e.l(11,10,7,21,er),e.l(11,10,15,21,er),e.r(8,17,6,8,`#aa0000`),e.r(8,19,6,1,Qn),e.r(8,23,6,1,Qn),e.r(6,21,10,8,I),e.r(6,21,10,1,Yn),e.r(15,21,1,8,Xn),e.r(6,28,10,1,Xn),e.r(0,34,22,2,Xn),e.r(0,34,22,1,I)},{floor:!0}),b(`lib-bookdrop`,[[16,17]],e=>{e.r(1,1,14,11,I),e.r(1,1,14,1,Yn),e.r(1,1,1,11,Yn),e.r(14,2,1,10,Xn),e.r(3,4,10,4,tr),e.r(5,3,6,5,`#aa0000`),e.r(5,3,1,5,`#ff5555`),e.r(3,7,10,2,Qn),e.r(3,7,10,1,nr),e.r(6,12,4,3,Xn),e.r(3,15,10,1,Xn)},{floor:!0}),b(`lib-inkwell`,[[12,13]],e=>{e.r(2,6,8,7,`#555555`),e.r(2,6,1,7,`#aaaaaa`),e.r(9,6,1,7,`#000000`),e.r(4,4,4,2,`#aaaaaa`),e.r(5,4,2,1,`#000000`),e.l(6,4,10,0,`#ffffaa`),e.l(7,4,11,1,`#ffffff`),e.l(7,3,10,1,`#ffffaa`)}),b(`lib-codex`,[[15,13]],e=>{e.r(0,1,15,11,`#550000`),e.r(1,2,13,9,`#aa5500`),e.r(2,2,11,9,`#ffffaa`),e.r(0,4,2,2,`#ffff55`),e.r(13,4,2,2,`#ffff55`),e.r(4,5,7,1,`#555555`),e.r(4,8,5,1,`#555555`)}),b(`lib-scales`,[[17,14]],e=>{e.r(8,1,1,12,`#ffff55`),e.r(5,13,7,1,`#aa5500`),e.r(2,3,13,1,`#ffff55`),e.l(2,4,1,8,`#aaaaaa`),e.l(14,4,15,8,`#aaaaaa`),e.r(0,8,4,2,`#aa5500`),e.r(13,8,4,2,`#aa5500`)}),b(`lib-hourglass`,[[11,14]],e=>{e.r(1,0,9,2,`#aa5500`),e.r(1,12,9,2,`#aa5500`),e.l(2,2,8,11,`#aaaaaa`),e.l(8,2,2,11,`#aaaaaa`),e.r(4,3,3,2,`#ffffaa`),e.r(3,10,5,2,`#ffff55`)})],or=[b(`lib-aisle`,[[64,62]],e=>{let t=(t,n,r)=>{e.r(t,2,n,60,Xn),e.r(t-1,0,n+2,3,I),e.r(t-1,0,n+2,1,Yn);for(let i=0;i<5;i++){let a=13+i*11;e.r(t+1,a-10,n-2,10,tr),ir(e,t+1,a,n-2,9,r+i*50),e.r(t,a,n,1,I)}};t(1,24,0),t(39,24,300),e.l(28,61,34,4,Yn),e.l(32,61,37,6,Yn);for(let t=0;t<9;t++){let n=10+t*6,r=S(28+(61-n)/57*6),i=S(32+(61-n)/55*5);e.r(r,n,i-r+1,1,I)}e.r(26,3,12,1,er)}),b(`lib-press`,[[40,40]],e=>{e.r(2,34,36,6,I),e.r(2,34,36,1,Yn),e.r(5,0,3,34,$n),e.r(30,0,3,34,$n),e.r(3,0,32,4,er),e.r(3,0,32,1,nr),e.r(11,28,18,6,Zn);for(let t=0;t<4;t++)e.r(12+t*4,30,3,1,`#aa5500`);e.disc(34,10,5,er),e.disc(34,10,2,$n)},{anim:(e,t,n,r,i)=>{let a=S((Math.sin(i*2.2)+1)*4);e.r(18,4,4,6+a,er),e.r(12,10+a,16,4,nr),e.r(12,13+a,16,1,er);for(let t=0;t<6;t++){let n=i*1.5+t*C/6;e.p(34+S(Math.cos(n)*5),10+S(Math.sin(n)*5),nr)}},noFlip:!0})],sr={family:`libraries`,wiki:`https://en.wikipedia.org/wiki/Library_(computing)`,blurb:j(`layers.libraries.blurb`),palette:`rgb4`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#e08b3e`,hi:`#ffe082`,tint:`rgba(224, 139, 62, 0.14)`,border:`rgba(224, 139, 62, 0.38)`,anim:`none`,icon:[` ##  ##  `,` #+##+# #`,` ##  ##+#`,` ##  ## #`,` #+##+# #`,` ##  ##+#`,` ##  ## #`,`#########`,`.........`]},topicTags:[`dsa`,`sorting`,`languages`],library:{own:ar,anchors:or,density:4.4,anchorCount:2,far:.4,floorOffset:4},keepOut:(e,t,n)=>[{x:0,y:t-4,w:n,h:4}],fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),n(),A(e,0,t.bottom-4,t.w,4,`#550000`),A(e,0,t.bottom-4,t.w,1,`#aa5500`);for(let n=w(-7,23);n<t.w;n+=23)A(e,n,t.bottom-3,1,3,`#000000`)},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o,H:s})=>{for(let t=0;t<n;t+=48){T(e,t,i,8,s,`#550000`),T(e,t,i,2,s,`#aa5500`);for(let n=0;n<24;n++){let r=n-12,a=i+16-Math.round(Math.sqrt(Math.max(0,144-r*r))*.9);T(e,t+8+n*1.6,i,2,Math.max(2,a-i),`#550000`)}for(let n=i+34;n<a-12;n+=22)T(e,t+8,n,40,2,`#550000`)}let c=o-10;D(e,r,c,50,`#550000`),O(e,r,c,50,`#aa5500`),O(e,r,c,46,`#ffff55`),O(e,r,c,32,`#aa5500`),O(e,r,c,16,`#ffff55`);for(let t=0;t<12;t++){let n=t*C/12;E(e,r,c,r+Math.cos(n)*48,c+Math.sin(n)*48,`#aa5500`)}for(let n=0;n<6;n++)Dt(e,r-36+v(n*23)*72,c+10+w(t*(3+n)+v(n*11)*60,70),`#ffffaa`)},detail:({ctx:e,t,W:n,top:r})=>{let i=S(w(t*10,n-40)+10);T(e,0,r+4,n,2,`#aa5500`),T(e,i,r+6,2,34,`#ffaa55`),T(e,i+10,r+6,2,34,`#ffaa55`);for(let t=r+12;t<r+38;t+=7)T(e,i,t,12,1,`#aa5500`)}},ambient:Hn.ambient,critters:{motions:[x.Hop,x.Perch],count:3,exitLabels:M(`layers.libraries.exit`),draw:({px:e,ink:t,variant:n,dir:r,perched:i})=>{let a=[`#e6c785`,`#7ec8e3`,`#d990a8`,`#8fd694`,`#c5a3ff`],o=[`#c0392b`,`#2e6fb7`,`#2f8f5b`,`#8e44ad`,`#d68910`],s=a[n%a.length],c=o[n%o.length],l=+!!i;e(-1,-3+l,8,1,c),e(0,-2+l,7,2,`#fff5d6`),e(0,-2+l,7,1,`#e6dcc0`),e(-1,l,8,1,c),e(0,1,6,5,s),e(r>0?2:1,3,1,1,t),e(r>0?4:3,3,1,1,t)},hop:{dur:.85,jitter:.3,arc:10,pause:.85}},sound:{timbre:{wave:`pulse25`,filterHz:3600,q:1.4,gainScale:.92,reverbWet:.2},root:`Eb3`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:260,gain:.35}],critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{let r=260+Math.random()*60;e.voice({freq:r,toFreq:r*1.45,at:t,dur:.105,wave:`triangle`,filterHz:1400,q:1.5,gain:.19,pan:n})},artifact:Hn.sound.artifact}},cr=mn({i:`#000000`,d:`#555555`,m:`#aaaaaa`,l:`#ffffff`,h:`#ffffff`,w:`#aa5500`,wl:`#ffaa55`,o:`#aa5500`,ol:`#ffaa55`,a:`#ffff55`,b:`#55aaaa`,g:`#55aa55`,c:`#ffffaa`,r:`#ff5555`}),lr=[cr(`ld-lazy`,[14,12],(e,t)=>{P(e,0,9,14,3,t.o,t.ol,t.d),P(e,2,4,10,5,t.d,t.m,t.i),e.r(3,2,2,2,t.w),e.r(9,2,2,2,t.w);for(let n=4;n<10;n+=2)e.p(n,3,t.m),e.p(n+1,4,t.m);e.r(6,6,2,3,t.a)}),cr(`ld-elf-canister`,[14,20],(e,t)=>{P(e,2,4,10,14,t.m,t.l,t.d),e.r(3,1,8,3,t.m),e.r(3,1,8,1,t.l),e.r(1,3,12,3,t.b),e.p(2,4,t.l),e.p(5,4,t.l),e.p(8,4,t.l),e.p(11,4,t.l),e.r(6,5,3,4,t.wl),e.r(7,7,1,1,t.i),P(e,1,18,12,2,t.d,t.m,t.i)}),cr(`ld-plt-jumper`,[14,10],(e,t)=>{P(e,0,5,14,5,t.d,t.m,t.i),e.r(1,2,2,4,t.w),e.r(11,2,2,4,t.w),e.r(1,1,2,1,t.wl),e.r(11,1,2,1,t.wl),e.l(3,2,5,0,t.a),e.r(5,0,4,1,t.a),e.l(9,0,11,2,t.a)}),cr(`ld-splicer`,[20,16],(e,t)=>{P(e,0,9,20,5,t.w,t.wl,t.o),e.r(2,14,2,2,t.d),e.r(16,14,2,2,t.d),e.r(1,8,18,1,t.d),e.r(14,3,3,6,t.w),e.r(6,4,9,2,t.m),e.r(1,3,5,3,t.a),e.r(1,3,5,1,t.h),e.r(8,6,3,2,t.d)}),cr(`ld-got-rack`,[26,32],(e,t)=>{P(e,0,0,26,30,t.d,t.m,t.i),e.r(2,2,22,26,t.i);for(let n of[5,12,19,26]){e.r(2,n,22,1,t.d);for(let r=4;r<23;r+=5)e.r(r,n+1,1,2,t.w),e.p(r+1,n+2,t.w)}e.ring(14,15,1,t.a),e.r(14,16,1,5,t.a),e.r(15,18,2,1,t.a),e.r(0,30,26,2,t.d)}),cr(`ld-rpath-post`,[14,14],(e,t)=>{e.r(6,1,2,11,t.d),e.r(6,1,1,11,t.m),P(e,3,12,8,2,t.m,t.l,t.d),P(e,7,2,7,3,t.a,t.h,t.w),e.p(13,3,t.i),P(e,0,5,7,3,t.b,t.l,t.d),e.p(0,6,t.i),P(e,7,8,6,3,t.wl,t.h,t.w)}),cr(`ld-abi-gauge`,[14,8],(e,t)=>{P(e,0,5,14,3,t.d,t.m,t.i),e.r(1,3,12,2,t.w),P(e,1,0,2,5,t.w,t.wl,t.o),P(e,9,0,3,5,t.w,t.wl,t.o),e.r(4,1,5,1,t.a),e.p(4,2,t.a),e.p(8,2,t.a)})],ur=[cr(`ld-switchboard`,[50,44],(e,t)=>{P(e,0,0,50,40,t.d,t.m,t.i),e.r(3,3,44,34,t.i);for(let n=0;n<4;n++)for(let r=0;r<3;r++){let i=5+r*14,a=5+n*8;e.r(i,a+3,3,4,t.w),e.r(i+10,a+3,3,4,t.w),e.r(i,a+3,3,1,t.wl),e.r(i+10,a+3,3,1,t.wl),(n+r)%2==0?(e.r(i+2,a+4,9,2,t.l),e.r(i+5,a+1,2,3,t.a)):(e.l(i+2,a+4,i+8,a,t.l),e.r(i+7,a-1+1,3,2,t.a))}e.r(3,40,6,4,t.d),e.r(41,40,6,4,t.d)})],dr={family:`libraries`,wiki:`https://en.wikipedia.org/wiki/Linker_(computing)`,blurb:j(`layers.linker.blurb`),palette:`rgb4`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#d4a656`,hi:`#fff0a6`,tint:`rgba(212, 166, 86, 0.14)`,border:`rgba(212, 166, 86, 0.36)`,anim:`blink`,icon:[`###   ###`,`# #   # #`,`###+++###`,`    +    `,`   +++   `,`    +    `,`###+++###`,`# #   # #`,`###   ###`]},topicTags:[`languages`,`os`,`dsa`],library:{own:lr,anchors:ur,borrow:{from:`libraries`,prefix:`ld`,upTo:20},density:4.2,anchorCount:2,far:.35},fog:[8,12,22],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.35,22,n=>A(e,0,n,t.w,1,`#555555`)),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o,H:s})=>{for(let t=0;t<n;t+=48){T(e,t,i,8,s,`#555500`);for(let n=0;n<24;n++){let r=n-12,a=i+16-Math.round(Math.sqrt(Math.max(0,144-r*r))*.9);T(e,t+8+n*1.6,i,2,Math.max(2,a-i),`#555500`)}}let c=r-S(58),l=o-S(34)+6;T(e,c,l,116,68,`#555500`),k(e,c,l,116,68,`#aaaa55`),T(e,c-4,l+68,124,6,`#555500`),T(e,c-4,l+68,124,1,`#aaaa55`);for(let t of[c+4,c+116-10])T(e,t,l+68+6,6,Math.max(4,a-8-(l+68+6)),`#555500`);for(let t=0;t<5;t++)for(let n=0;n<6;n++){let r=c+4+n*18,i=l+4+t*12;T(e,r,i,16,10,n===4&&t===2?`#000000`:`#005500`),(n!==4||t!==2)&&(T(e,r+4,i+2,8,3,`#aaaa55`),T(e,r+S(9)-3,i+7,4,1,`#aaaa55`))}let u=10+S((Math.sin(t*.4)*.5+.5)*12),d=c+4+72-2,f=l+4+24+2;T(e,d,f+4,20,6+u,`#555500`),k(e,d,f+4,20,6+u,`#aaaa55`);for(let t=0;t<4;t++)T(e,d+3,f+6+t*3,14,1,`#aaaa55`);let p=c+18;T(e,p-1,l-12,2,12,`#aaaa55`),T(e,p-6,l-2,12,2,`#aaaa55`),T(e,p-10,l-16,22,5,`#00aa55`),T(e,p-10,l-11,22,1,`#005500`)}},critters:{motions:[x.Patrol,x.Hop],count:3,exitLabels:M(`layers.linker.exit`),draw:({px:e,t,phase:n,dir:r})=>{let i=Math.floor(t*10+n)%2;e(0,1,6,4,`#aa5500`),e(1,0,4,1,`#ffff55`),e(r>0?6:-2,2,2,2,`#ffffaa`),e(1+i,5,1,1,`#aaaaaa`),e(4-i,5,1,1,`#aaaaaa`)},alt:{motions:[x.Hop,x.Perch],draw:({px:e})=>{e(0,0,4,6,`#aa5500`),e(4,2,3,2,`#ffff55`),e(1,1,2,1,`#ffffaa`)}}},sound:{timbre:{wave:`pulse25`,filterHz:3600,q:1.4,gainScale:.92,reverbWet:.2},root:`D3`,ambienceLevel:.06,drones:F(`D3`,5),critterExit:{freq:520,crush:!1},critterCall:sr.sound.critterCall}},L={k:`#000000`,b:`#0000aa`,g:`#00aa00`,c:`#00aaaa`,r:`#aa0000`,m:`#aa00aa`,n:`#aa5500`,l:`#aaaaaa`,d:`#555555`,B:`#5555ff`,G:`#55ff55`,C:`#55ffff`,R:`#ff5555`,M:`#ff55ff`,Y:`#ffff55`,W:`#ffffff`},fr=[b(`us-manifold`,[[24,12]],(e,t)=>{e.r(0,7,t,2,L.l),e.r(0,9,t,1,L.d);for(let n=2;n<t-2;n+=6)e.r(n,2,4,5,L.d),e.r(n+1,3,2,3,L.k)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*2)%4;for(let n=0;n<4;n++){let r=3+n*6;if(r+2>=t)break;e.r(r,4,2,1,n===a?L.G:L.c)}}}),b(`us-pipe`,[[26,13]],(e,t)=>{e.r(0,2,t,3,L.d),e.r(0,2,t,1,L.l),e.r(0,1,2,5,L.l),e.r(t-2,1,2,5,L.l);for(let n of[5,t-7])e.r(n,5,2,6,L.d),e.r(n,5,1,6,L.l),e.r(n-2,11,6,1,L.l),e.p(n-2,11,L.W)},{anim:(e,t,n,r,i)=>{for(let n=0;n<2;n++)e.r(2+w(i*(10+n*5)+n*9,t-5),3,2,1,L.C)}}),b(`us-tty`,[[18,17]],e=>{e.r(3,0,12,9,L.l),e.r(3,0,12,1,L.W),e.r(3,0,1,9,L.W),e.r(4,1,10,7,L.k),e.r(5,2,4+S(e.h(0)*4),1,L.g),e.r(5,4,2+S(e.h(1)*5),1,L.g),e.r(7,9,4,1,L.d),e.r(1,10,16,2,L.l),e.r(1,10,16,1,L.W);for(let t=0;t<7;t++)e.p(3+t*2,11,L.d);e.r(4,12,10,3,L.d),e.r(4,12,1,3,L.l),e.r(2,15,14,1,L.l)},{anim:(e,t,n,r,i)=>{Math.floor(i*1.9)%2==0&&e.r(5,6,2,1,L.G)},noFlip:!0}),b(`us-crontower`,[[12,24]],e=>{e.r(2,8,8,16,L.d),e.r(2,8,1,16,L.l),e.r(1,6,10,2,L.l),e.r(4,2,4,4,L.d),e.r(5,0,2,2,L.R),e.disc(6,13,3,L.W);for(let t=18;t<23;t+=2)e.p(5+(t%4?0:1),t,L.Y)},{floor:!0,anim:(e,t,n,r,i)=>{let a=i*.6-Math.PI/2;e.l(6,13,6+Math.cos(a)*2.4,13+Math.sin(a)*2.4,L.k)},noFlip:!0}),b(`us-socket`,[[18,8]],e=>{e.r(0,2,7,4,L.l),e.r(7,3,2,1,L.Y),e.r(7,5,2,1,L.Y),e.r(10,1,6,6,L.d),e.r(11,3,1,1,L.k),e.r(11,5,1,1,L.k),e.r(16,3,2,2,L.d)}),b(`us-shm`,[[14,19]],e=>{e.r(1,1,12,8,L.c),e.r(0,0,14,2,L.C),e.r(1,8,12,1,L.b),e.r(3,3,8,1,L.C),e.r(2,9,1,10,L.d),e.r(11,9,1,10,L.d),e.l(2,11,11,17,L.d),e.l(11,11,2,17,L.d)},{floor:!0}),b(`us-signal`,[[12,19]],e=>{e.r(1,0,1,19,L.l),e.r(0,18,3,1,L.d)},{floor:!0,anim:(e,t,n,r,i)=>{for(let t=0;t<9;t++){let n=S(+Math.sin(i*4-t*.7));e.r(2+t,1+n,1,5,t<4?L.R:L.r)}}}),b(`us-mailbox`,[[11,15]],e=>{e.r(5,7,1,8,L.d),e.r(1,1,8,6,L.b),e.r(2,0,6,1,L.b),e.r(1,3,8,1,L.B),e.r(9,1,1,4,L.l),e.h(0)>.4&&e.r(9,1,2,2,L.R),e.r(3,5,4,1,L.k)},{floor:!0}),b(`us-fork`,[[13,17]],e=>{e.r(6,8,1,9,L.l),e.r(4,16,5,1,L.d),e.r(0,1,6,3,L.g),e.r(7,4,6,3,L.g),e.p(0,2,L.G),e.p(12,5,L.G),e.r(1,2,3,1,L.W),e.r(9,5,3,1,L.W)},{floor:!0}),b(`us-callbox`,[[10,15]],e=>{e.r(2,2,6,13,L.b),e.r(2,2,1,13,L.B),e.r(1,2,8,1,L.l),e.r(3,4,4,4,L.k),e.r(4,5,2,2,L.C),e.r(3,9,4,1,L.l),e.r(1,14,8,1,L.d)},{floor:!0,anim:(e,t,n,r,i)=>{let a=Math.floor(i*1.6)%2==0;e.r(4,0,2,2,a?L.C:L.c),a&&e.glow(5,1,5,`rgba(85,255,255,0.35)`)},noFlip:!0}),b(`us-firewall`,[[18,16]],(e,t)=>{for(let t=0;t<4;t++){let n=1+t*4;e.r(n,3-t%2,3,4+t%2,L.R),e.r(n+1,4-t%2,1,2,L.Y)}e.r(0,6,t,10,L.r),e.r(0,6,t,1,L.R),e.r(0,9,t,1,L.k),e.r(0,12,t,1,L.k);for(let t of[5,11,17])e.r(t,7,1,2,L.k),e.r(t,13,1,3,L.k);for(let t of[2,8,14])e.r(t,10,1,2,L.k)},{anim:(e,t,n,r,i)=>{for(let t=0;t<4;t++){let n=1+S((Math.sin(i*7+t*2.1)*.5+.5)*3);e.r(2+t*4,4-n,1,n,t%2?L.R:L.Y)}}}),b(`us-container`,[[22,10]],e=>{let t=e.pick([L.c,L.r,L.g,L.b],0);e.r(0,0,22,10,t);for(let t=1;t<21;t+=2)e.r(t,1,1,8,L.k);e.frame(0,0,22,10,L.d),e.r(17,3,2,4,L.l)},{floor:!0}),b(`us-pidpunch`,[[12,14]],e=>{e.r(2,1,8,8,L.r),e.r(2,1,8,1,L.R),e.r(2,1,1,8,L.R),e.r(9,2,1,7,L.d),e.r(3,6,6,1,L.k),e.r(3,7,2,3,L.W),e.p(2,10,L.W),e.r(5,9,2,3,L.l),e.r(3,12,6,1,L.d)}),b(`us-envrack`,[[22,22]],e=>{e.r(2,1,18,13,L.d),e.r(2,1,18,1,L.l),e.r(2,1,1,13,L.l);for(let t=0;t<4;t++)for(let n=0;n<2;n++){let r=4+t*4,i=3+n*5;e.p(r+1,i,L.l),e.r(r,i+1,3,3,(t+n)%2?L.C:L.Y),e.p(r+1,i+1,L.k)}e.l(5,14,2,20,L.l),e.l(16,14,19,20,L.l),e.r(1,20,4,1,L.d),e.r(17,20,4,1,L.d)}),b(`us-logdrum`,[[24,30]],e=>{e.disc(8,7,5,L.c),e.disc(8,7,3,L.W),e.disc(8,7,1,L.d),e.r(4,5,1,2,L.W),e.r(2,11,13,1,L.l),e.r(1,12,15,15,L.d),e.r(1,12,15,1,L.l),e.r(1,12,1,15,L.l),e.r(3,16,11,2,L.k);for(let t=0;t<5;t++)e.p(3+t*2,21,L.l),e.p(4+t*2,23,L.l);e.r(14,16,4,1,L.W),e.r(17,16,1,7,L.W),e.frame(16,22,7,7,L.l),e.r(17,24,5,4,L.k),e.r(18,25,3,1,L.W),e.r(2,27,3,2,L.d),e.r(12,27,3,2,L.d)},{floor:!0,anim:(e,t,n,r,i)=>{let a=i*2;e.p(8+S(Math.cos(a)*2),7+S(Math.sin(a)*2),L.d)},noFlip:!0}),b(`us-swaptrunk`,[[22,16]],e=>{e.r(3,1,16,1,L.Y),e.r(1,2,20,4,L.n),e.r(1,2,20,1,L.Y),e.r(1,6,20,8,L.n),e.r(1,2,1,12,L.Y),e.r(4,2,2,12,L.k),e.r(16,2,2,12,L.k),e.r(10,6,2,3,L.Y),e.p(10,7,L.k),e.r(19,5,3,2,L.W),e.r(20,7,2,1,L.l),e.r(2,14,3,1,L.d),e.r(17,14,3,1,L.d)}),b(`us-ulimit`,[[24,20]],e=>{for(let t of[2,19])e.r(t,3,3,14,L.d),e.r(t,3,1,14,L.l),e.r(t-1,2,5,1,L.l),e.r(t-1,17,5,1,L.l);for(let t=0;t<10;t++){let n=4+t*2;e.r(n,5,2,2,t%2?L.k:L.Y),e.r(n,7,2,2,t%2?L.Y:L.k)}}),b(`us-velvet`,[[14,14]],e=>{for(let t of[2,10])e.r(t-1,1,4,3,L.Y),e.r(t,4,2,8,L.Y),e.r(t+1,4,1,8,L.n),e.r(t-1,12,4,1,L.Y);e.l(3,4,5,6,L.R),e.r(5,6,4,1,L.R),e.l(9,6,10,5,L.R),e.l(3,5,5,7,L.r),e.r(5,7,4,1,L.r),e.l(9,7,10,6,L.r)}),b(`us-hydrant`,[[9,13]],e=>{e.r(2,2,5,11,`#aa0000`),e.r(3,0,3,2,`#ff5555`),e.r(0,5,9,2,`#ff5555`),e.r(1,12,7,1,`#555555`)},{floor:!0}),b(`us-meter`,[[10,14]],e=>{e.r(4,6,2,8,`#555555`),e.box(1,0,8,7,`#000000`,`#aaaaaa`),e.r(3,2,4,2,`#55ff55`)},{floor:!0})],pr=[b(`us-skyline`,[[66,74]],e=>{[[0,14,40],[13,16,66],[30,13,52],[44,20,30]].forEach(([t,n,r],i)=>{let a=74-r;e.r(t,a,n,r,i%2?L.b:`#000088`),e.r(t,a,1,r,L.B),e.r(t,a,n,1,L.B);for(let o=0;o*3+4<r;o++)for(let r=0;r*2+3<n;r++)e.h(i*400+o*17+r)<.33&&e.p(t+2+r*2,a+3+o*3,e.h(o*3+r+i)>.8?L.C:L.Y)}),e.r(20,0,1,8,L.l),e.r(48,38,10,6,L.c),e.r(49,44,1,3,L.d),e.r(56,44,1,3,L.d)},{anim:(e,t,n,r,i)=>{Math.floor(i*.9)%2==0&&(e.r(19,0,3,2,L.R),e.glow(20,1,6,`rgba(255,85,85,0.45)`))},noFlip:!0}),b(`us-pid1`,[[26,80]],e=>{e.r(7,14,12,66,L.d),e.r(7,14,1,66,L.l),e.r(5,30,16,2,L.l),e.r(3,56,20,2,L.l),e.r(0,76,26,4,L.b),e.r(10,6,6,8,L.d),e.r(12,0,2,6,L.l);for(let t=18;t<74;t+=4)for(let n=10;n<18;n+=3)e.h(n*31+t)<.45&&e.r(n,t,2,2,e.h(n+t)>.7?L.C:L.Y)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*.8)%2==0;e.r(11,0,4,2,a?L.G:L.g),a&&e.glow(13,1,8,`rgba(85,255,85,0.35)`)},noFlip:!0})],mr={family:`userspace`,wiki:`https://en.wikipedia.org/wiki/User_space_and_kernel_space`,blurb:j(`layers.userspace.blurb`),palette:`cga16`,form:`shell`,cursor:`block`,stackTheme:{accent:`#5c85ff`,hi:`#99d6ff`,tint:`rgba(92, 133, 255, 0.14)`,border:`rgba(92, 133, 255, 0.38)`,anim:`blink`,icon:[`#########`,`#       #`,`# +     #`,`#  +    #`,`#   +   #`,`#  +    #`,`# + +++ #`,`#       #`,`#########`]},topicTags:[`os`,`networking`,`concurrency`],library:{own:fr,anchors:pr,density:4.4,anchorCount:2,far:.45,floorOffset:6},keepOut:(e,t,n)=>{let r=[{x:0,y:t-6,w:n,h:6}];for(let e=12;e<n;e+=40)r.push({x:e-2,y:t-18,w:5,h:12});return r},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.1,14,(n,r)=>{v(r*3)>.12||A(e,v(r*3+1)*t.w,n,1,1,v(r*3+2)>.7?`#ffffff`:`#555555`)}),n(),A(e,0,t.bottom-6,t.w,6,`#0000aa`),Ae(e,t,t.bottom-22,t.bottom-6,[[0,`rgba(0,0,170,0)`],[1,`rgba(0,0,170,0.8)`]]);for(let n=12;n<t.w;n+=40)A(e,n,t.bottom-16,1,10,`#555555`),A(e,n-1,t.bottom-17,3,1,`#ffff55`)},setpiece:{base:({ctx:e,t,W:n,cx:r,bot:i,H:a})=>{let o=i-6;for(let t=0;t<n;t+=22){let n=55+Math.floor(v(t*17+3)*75);T(e,t,o-n,20,n,`#0000aa`);for(let r=o-n+6;r<o-20;r+=8)v(t*13+r)<.25&&T(e,t+4,r,2,2,`#555555`),v(t*29+r)<.2&&T(e,t+12,r,2,2,`#00aaaa`)}for(let t=6;t<n;t+=18){let n=26+Math.floor(v(t*11+9)*46);T(e,t,o-n,15,n,`#0000aa`),T(e,t,o-n,1,n,`#5555ff`),T(e,t,o-n,15,1,`#5555ff`);for(let r=o-n+4;r<o-6;r+=6)for(let n=t+3;n<t+12;n+=4)v(n*31+r)<.3&&T(e,n,r,2,2,v(n+r)>.7?`#55ffff`:`#555555`)}let s=Math.min(150,Math.max(90,S(a*.72)));T(e,r-18,o-s,36,s,`#0000aa`),T(e,r-18,o-s,2,s,`#5555ff`),T(e,r-10,o-s-22,20,22,`#555555`),T(e,r-1,o-s-42,2,20,`#aaaaaa`),T(e,r-2,o-s-44,4,3,`#00aa00`);let c=o-22;T(e,0,c,n,2,`#555555`);let l=w(t*28,n+40)-20;T(e,l,c-4,22,4,`#aaaaaa`),T(e,l+2,c-3,18,2,`#ffff55`)}},ambient:jt(`#7ee0a1`),critters:{motions:[x.Patrol,x.Hop,x.Perch],count:3,exitLabels:M(`layers.userspace.exit`),draw:({px:e,ink:t,t:n,phase:r,variant:i,dir:a,perched:o})=>{let s=[`#ff5555`,`#ff9f43`,`#ff55ff`,`#55ffff`,`#ffff55`],c=[`#aa0000`,`#aa5500`,`#aa00aa`,`#00aaaa`,`#aa5500`],l=s[i%s.length],u=c[i%c.length],d=o?0:Math.floor(n*7+r)%2;e(0,-1,1,2,l),e(5,-1,1,2,l),e(0,0,6,6,u),e(0,2,6,2,l),e(1,2,1,1,t),e(4,2,1,1,t),e(1,6,1,1+d,u),e(4,6,1,2-d,u),e(a>0?6:-2,2+d,2,2,`#ffff55`)}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`C3`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:220,gain:.35}],critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{let r=175+Math.random()*45;e.voice({freq:r,toFreq:r*.82,at:t,dur:.055,wave:`pulse12`,filterHz:1100,gain:.2,pan:n,crush:!0}),e.voice({freq:r*1.15,toFreq:r*.9,at:t+.068,dur:.065,wave:`pulse12`,filterHz:1200,gain:.18,pan:n,crush:!0})},artifact:(e,t,n)=>{e.noiseBurst({at:t,dur:.016,type:`bandpass`,filterHz:2400,gain:.06,pan:n,crush:!0}),e.voice({freq:440+Math.floor(Math.random()*4)*110,at:t,dur:.032,wave:`pulse12`,gain:.065,pan:n,crush:!0}),e.voice({freq:660+Math.floor(Math.random()*3)*90,at:t+.042,dur:.028,wave:`pulse12`,gain:.05,pan:-n*.5,crush:!0})}}};function hr(e,t,n,r,i,a,o,s=Math.max(6,S(r*1.1))){let c=r-2,l=r+1,u=C/s;for(let r=-l;r<=l;r++)for(let o=-l;o<=l;o++){let s=Math.hypot(o,r);if(s<c||s>l)continue;let d=w((Math.atan2(r,o)-i)/u,1);Math.abs(d-.5)<=.24&&e.p(t+o,n+r,a)}e.disc(t,n,r-1,a),e.disc(t,n,Math.max(0,r-4),L.k),e.p(t,n,o)}let gr=[b(`kr-gauge`,[[20,15]],e=>{e.r(0,0,20,10,L.d),e.r(0,0,20,1,L.l),e.r(0,0,1,10,L.l);for(let[t,n]of[[2,1],[17,1],[2,8],[17,8]])e.p(t,n,L.W);e.r(3,2,14,6,L.W),e.r(4,6,12,1,L.r);for(let t=4;t<=15;t+=3)e.p(t,5,L.k);e.disc(10,7,1,L.d),e.r(8,10,4,3,L.d),e.r(8,10,1,3,L.l),e.r(5,13,10,1,L.l)},{anim:(e,t,n,r,i)=>{let a=-1.6+Math.sin(i)*.7;e.l(10,7,10+Math.cos(a)*4,7+Math.sin(a)*4,L.r)},noFlip:!0}),b(`kr-schedwheel`,[[17,18]],e=>{e.disc(8,8,7,L.l),e.disc(8,8,6,L.k),e.r(1,6,1,3,L.W),e.r(7,8,3,10,L.d),e.r(7,8,1,10,L.l),e.r(4,17,9,1,L.d)},{anim:(e,t,n,r,i)=>{let a=[L.R,L.G,L.Y,L.C,L.M,L.B];for(let t=0;t<6;t++){let n=i*.8+t*C/6,r=8+S(Math.cos(n)*5),o=8+S(Math.sin(n)*5);e.l(8,8,r,o,L.d),e.r(r-1,o-1,2,2,a[t])}e.r(7,7,3,3,L.W)},noFlip:!0}),b(`kr-pagetable`,[[15,19]],e=>{e.r(0,0,15,19,L.d),e.r(0,0,15,1,L.l);for(let t=0;t<4;t++)e.r(1,2+t*4,13,3,L.k),e.r(6,3+t*4,3,1,L.l),e.h(t)>.5&&e.p(12,3+t*4,L.G);e.r(1,18,2,1,L.k),e.r(12,18,2,1,L.k)}),b(`kr-irqbell`,[[14,14]],e=>{e.r(2,0,10,2,L.d),e.r(2,0,10,1,L.l),e.r(0,0,3,5,L.d),e.r(0,0,1,5,L.l),e.r(7,2,1,2,L.l),e.r(5,4,5,2,L.Y),e.r(4,6,7,3,L.Y),e.r(3,9,9,2,L.Y),e.r(5,5,1,5,L.W),e.r(10,6,1,4,L.n),e.r(7,11,2,2,L.n)},{anim:(e,t,n,r,i)=>{let a=w(i*.5,1);if(a>=.25)return;let o=S(Math.sin(a*50)*1.4);o!==0&&(e.r(5+o,11,2,2,L.n),e.p(13,5,L.W),e.p(13,8,L.W))},noFlip:!0}),b(`kr-mutex`,[[13,13]],e=>{e.r(2,0,5,1,L.l),e.r(1,1,1,4,L.l),e.r(7,1,1,4,L.l),e.r(0,4,9,8,L.n),e.r(0,4,9,1,L.Y),e.r(4,7,1,2,L.k),e.r(9,9,4,1,L.Y),e.r(11,10,1,2,L.Y)}),b(`kr-semaphore`,[[8,16]],e=>{e.r(0,0,8,12,L.d),e.r(3,12,2,4,L.d);for(let t=0;t<3;t++)e.r(2,1+t*4,4,3,L.k)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*.7)%3;e.r(2,1+a*4,4,3,[L.R,L.Y,L.G][a])},noFlip:!0}),b(`kr-numabridge`,[[14,10]],e=>{for(let t of[1,9])e.r(t,4,4,5,L.d),e.r(t,4,4,1,L.l),e.p(t+1,6,L.k);[[4,4],[5,3],[6,3],[7,4],[8,3],[9,3],[10,4]].forEach(([t,n],r)=>e.p(t,n,r%2?L.n:L.Y))}),b(`kr-teletype`,[[18,16]],e=>{e.r(1,1,15,2,L.l),e.r(1,1,15,1,L.W),e.r(1,3,15,9,L.d),e.r(1,3,1,9,L.l),e.r(4,6,8,2,L.k);for(let t=0;t<5;t++)e.p(4+t*2,10,L.l);e.r(5,8,3,4,L.W),e.r(8,11,4,1,L.W),e.p(11,10,L.W),e.r(2,12,2,2,L.d),e.r(13,12,2,2,L.d)}),b(`kr-oops`,[[12,12]],e=>{e.r(3,0,6,1,L.l),e.r(2,1,8,8,L.l),e.r(2,1,1,8,L.W),e.r(9,2,1,7,L.d);for(let[t,n]of[[7,2],[6,3],[6,4],[5,5],[6,6],[5,7]])e.p(t,n,L.k);e.r(1,9,10,2,L.d),e.r(1,9,10,1,L.l)}),b(`kr-slabtray`,[[19,11]],e=>{e.r(1,3,17,6,L.l),e.r(1,3,17,1,L.W),e.r(2,4,15,4,L.d);for(let t of[5,9,13])e.r(t,4,1,4,L.l);for(let t of[2,6,10,14])e.r(t,4,1,4,L.W),e.r(t+1,4,1,4,L.Y),e.r(t+2,4,1,4,L.n);e.r(2,9,2,1,L.d),e.r(15,9,2,1,L.d)}),b(`kr-metronome`,[[10,14]],e=>{for(let t=2;t<=10;t++){let n=Math.floor((t-2)/3);e.r(3-n,t,4+2*n,1,L.d),e.p(3-n,t,L.l)}e.r(4,5,2,4,L.Y),e.l(5,10,7,0,L.W),e.r(6,3,2,2,L.Y),e.r(0,11,10,2,L.d),e.r(0,11,10,1,L.l)},{anim:(e,t,n,r,i)=>{Math.floor(i*2)%2==0&&e.p(5,6,L.G)},noFlip:!0}),b(`kr-rolodex`,[[12,13]],e=>{e.disc(6,5,4,L.l),e.disc(6,5,1,L.d);for(let t=0;t<8;t++){let n=t*C/8;e.p(6+S(Math.cos(n)*3),5+S(Math.sin(n)*3),L.W)}e.r(1,7,5,3,L.Y),e.r(1,6,2,1,L.R),e.r(10,4,2,3,L.d),e.r(5,9,2,2,L.d),e.r(2,11,8,1,L.d)}),b(`kr-watchdog`,[[12,16]],e=>{e.r(0,0,2,14,L.d),e.r(0,0,1,14,L.l),e.r(2,1,9,1,L.Y),e.r(2,12,9,1,L.Y),[7,5,3,1,1,1,1,3,5,7].forEach((t,n)=>e.r(6-(t>>1),2+n,t,1,L.c)),e.r(5,3,3,1,L.Y),e.r(6,5,1,4,L.Y),e.r(4,10,5,2,L.Y),e.r(3,14,7,1,L.R),e.p(2,14,L.l)}),b(`kr-vfsmanifold`,[[26,29]],e=>{let t=(t,n,r,i,a)=>{e.r(t,n,r,1,i),e.r(t,n+1,r,2,a)};t(2,12,7,L.C,L.c),t(2,18,7,L.G,L.g),t(17,12,7,L.Y,L.n),t(17,18,7,L.M,L.m);for(let[t,n]of[[1,11],[1,17],[24,11],[24,17]])e.r(t,n,1,5,L.l);e.r(9,11,8,10,L.l),e.r(9,11,1,10,L.W),e.r(16,11,1,10,L.d),e.r(11,21,4,5,L.d),e.r(11,21,1,5,L.l),e.r(5,26,16,2,L.d),e.r(5,26,16,1,L.l),e.p(6,27,L.W),e.p(19,27,L.W),e.r(12,8,2,3,L.d),e.ring(13,5,4,L.R),e.l(13,1,13,9,L.R),e.l(9,5,17,5,L.R),e.disc(13,5,1,L.W)}),b(`kr-callboard`,[[20,16]],e=>{e.r(9,0,2,1,L.l),e.r(1,1,18,13,L.n),e.r(1,1,18,1,L.Y),e.r(1,1,1,13,L.Y);for(let t=0;t<4;t++){let n=3+t*4;t===2?(e.r(n,4,3,5,L.k),e.r(n,4,3,3,L.G),e.p(n,4,L.W),e.r(n,7,3,2,L.Y)):(e.r(n,4,3,5,L.Y),e.p(n+1,6,L.k))}e.r(3,11,14,2,L.d)}),b(`kr-rationbox`,[[26,30]],e=>{e.r(1,1,24,25,L.d),e.r(1,1,24,1,L.l),e.r(1,1,1,25,L.l);let t=[[3,9,18,L.Y],[14,5,12,L.C],[21,3,7,L.R]];for(let[n,r,i,a]of t)e.r(n,3,r,21,L.k),e.r(n,24-i,r,i,a);e.r(12,3,2,21,L.l),e.r(19,3,2,21,L.l);for(let[t,n]of[[2,2],[23,2],[2,24],[23,24]])e.p(t,n,L.W);e.r(3,26,3,3,L.d),e.r(20,26,3,3,L.d)}),b(`kr-buddyblocks`,[[24,20]],e=>{for(let t of[0,22])e.r(t,0,2,19,L.d),e.r(t,0,1,19,L.l);for(let t of[6,12,18])e.r(2,t,20,1,L.l);let t=(t,n,r,i,a)=>{e.r(t,n,r,5,i),e.r(t,n+4,r,1,a),e.r(t,n,r,1,L.W)};t(3,1,18,L.B,L.b),t(3,7,9,L.G,L.g),t(3,13,4,L.Y,L.n),t(8,13,4,L.R,L.r)}),b(`kr-dentry`,[[20,18]],e=>{e.r(1,1,18,14,L.n),e.r(1,1,18,1,L.Y),e.r(1,1,1,14,L.Y);for(let t=0;t<3;t++)for(let n=0;n<4;n++){let r=2+n*4,i=3+t*4;e.r(r,i,3,3,L.k),e.h(t*4+n)>.45&&e.r(r,i+1,3,2,L.W)}e.r(2,15,2,2,L.d),e.r(16,15,2,2,L.d)}),b(`kr-elevator`,[[18,24]],e=>{e.r(1,1,16,22,L.d),e.r(1,1,1,22,L.l),e.r(5,2,8,2,L.k),e.r(3,5,12,17,L.k),e.r(3,5,4,17,L.Y),e.r(3,5,1,17,L.W),e.r(5,5,1,17,L.n),e.r(11,5,4,17,L.Y),e.r(13,5,1,17,L.n),e.r(8,12,2,4,L.n),e.r(1,22,16,1,L.l)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*1.2)%5;for(let t=0;t<5;t++)e.p(6+t,3,t===a?L.G:L.d)},noFlip:!0}),b(`kr-sysrq`,[[12,13]],e=>{e.r(4,1,4,1,L.R),e.r(3,2,6,4,L.R),e.r(4,2,2,1,L.W),e.r(3,5,6,1,L.r),e.r(5,6,2,1,L.d),e.r(1,7,10,4,L.Y),e.r(1,7,10,1,L.W),e.r(1,10,10,1,L.n),e.p(2,8,L.k),e.p(9,8,L.k)})],_r=e=>.6+.4*Math.sin(e*4),vr=[b(`kr-furnace`,[[60,54]],e=>{e.r(4,28,52,26,L.r);for(let t=0;t<6;t++)for(let n=0;n<11;n++)e.r(4+n*5+(t%2?2:0),29+t*4,4,3,t%3?`#880000`:L.r);e.r(4,28,52,1,L.R),e.r(14,36,32,16,L.k),e.r(14,36,32,1,L.d),e.r(48,10,6,18,L.d),e.r(48,10,1,18,L.l)},{anim:(e,t,n,r,i)=>{let a=_r(i);e.glow(30,46,20,`rgba(255,85,0,${(.4*a).toFixed(2)})`);for(let t=0;t<7;t++){let n=4+S((Math.sin(i*6+t*1.7)*.5+.5)*8);e.r(15+t*4.4,52-n,3,n,t%2?L.R:L.Y)}let o=Math.atan2(4,17),s=i*.6,c=o+Math.PI+(Math.PI-12*(s-o))/8;hr(e,14,13,10,s,L.l,L.W,12),hr(e,31,17,6,c,L.n,L.Y,8),e.r(31,24,1,4,L.d)},noFlip:!0,hum:_r}),b(`kr-systable`,[[50,42]],e=>{e.r(0,0,50,42,L.d),e.r(0,0,50,1,L.l),e.r(2,3,46,37,L.k);for(let t=0;t<8;t++)for(let n=0;n<4;n++)e.r(4+n*11,5+t*4,9,2,e.h(t*4+n)>.3?L.b:L.d),e.r(4+n*11,5+t*4,2,2,L.c)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*2.2)%32,o=Math.floor(a/4),s=a%4;e.r(4+s*11,5+o*4,9,2,L.Y)},noFlip:!0})],yr=()=>Pe(`hazard`,8,4,e=>{for(let t=0;t<4;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t>>2)%2?`#000000`:`#ffff55`,e.fillRect(n,t,1,1)}),br={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Kernel_(operating_system)`,blurb:j(`layers.kernel.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:{accent:`#ff5f56`,hi:`#ffcf5c`,tint:`rgba(255, 95, 86, 0.15)`,border:`rgba(255, 95, 86, 0.42)`,anim:`tick`,icon:[`   # #   `,` # ### # `,` ####### `,`###+++###`,` ##+ +## `,`###+++###`,` ####### `,` # ### # `,`   # #   `]},topicTags:[`os`,`concurrency`,`hardware`],library:{own:gr,anchors:vr,density:4.4,anchorCount:2,far:.4},fog:[0,0,0],nameTopOffset:10,background:(e,t,{T:n,entities:r})=>{let[i,a]=y(t);Le(e,kt(),0,i,t.w,a-i,0,S(t.top*.5)),r(),ke(t,1,16,(r,i)=>{if(v(i*7)<.7)return;let a=w(n*10+v(i*7+1)*16,16);A(e,v(i*7+2)*t.w+Math.sin(n+i)*2,r+16-a,1,1,a<8?`#ffff55`:`#ff5555`)}),Ae(e,t,t.bottom-40,t.bottom+14,[[0,`rgba(255,85,0,0)`],[1,`rgba(255,85,0,0.45)`]])},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o})=>{for(let t of[i+16,a-20]){T(e,0,t,n,8,`#aa0000`),T(e,0,t+6,n,2,`#000000`);for(let r=20;r<n;r+=40)T(e,r,t-2,4,12,`#555555`)}let s=r-76,c=o-8,l=r+22,u=o+12,d=r+100,f=o-11,p=Math.atan2(u-c,l-s),m=Math.atan2(f-u,d-l),h=t*.22,ee=p+Math.PI+(Math.PI-22*(h-p))/18,g=m+Math.PI+(Math.PI-18*(ee-m))/15;Ot(e,s,c,52,h,`#555555`,`#000000`,`#aaaaaa`,22),Ot(e,l,u,42,ee,`#aa5500`,`#000000`,`#aaaaaa`,18),Ot(e,d,f,34,g,`#555555`,`#000000`,`#aaaaaa`,15)}},seam:(e,t,n)=>{Oe(e,0,t-3,n.w,9,`#555555`),Oe(e,0,t-3,n.w,1,`#aaaaaa`),Oe(e,0,t+5,n.w,1,`#000000`),Le(e,yr(),0,t-1,n.w,4,0,t-1);for(let r=4;r<n.w;r+=12)Oe(e,r,t+3,1,1,`#aaaaaa`);let r=S(n.w/2)-9;Oe(e,r,t-4,18,11,`#000000`),Oe(e,r+1,t-3,16,1,`#aaaaaa`),Oe(e,r+2,t+4,14,1,`#ffff55`)},ambient:jt(`#ffb000`),critters:{motions:[x.Zip,x.Perch],count:3,exitLabels:M(`layers.kernel.exit`),draw:({px:e,t,phase:n,variant:r,dir:i})=>{let a=[`#55ffff`,`#55ff55`,`#ffff55`,`#ff55ff`],o=a[r%a.length],s=Math.floor(t*5+n)%2==0;e(3,-2,1,2,`#aaaaaa`),e(3,-3,1,1,s?`#ff5555`:`#ffff55`),e(0,0,7,6,`#aaaaaa`),e(i>0?2:1,2,4,2,o),e(1,6,2,1,`#555555`),e(4,6,2,1,`#555555`)}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`G2`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:190,gain:.35}],critterExit:{freq:420,crush:!0},critterCall:(e,t,n)=>{e.fmVoice({carrierHz:480,toCarrierHz:720,modRatio:2.5,modIndex:140,at:t,dur:.065,gain:.19,pan:n,crush:!0}),e.voice({freq:880,at:t+.07,dur:.028,wave:`pulse12`,gain:.17,pan:n,crush:!0})},artifact:mr.sound.artifact,cross:(e,t)=>{e.thud(t,140,50,.18,.42),e.noiseBurst({at:t,dur:.22,type:`bandpass`,filterHz:2400,toFilterHz:260,q:2.2,gain:.36,crush:!0})}}},xr=[_n(`ke-seccomp`,[16,20],(e,t)=>{e.r(1,1,14,1,t.wl),e.r(2,2,12,1,t.w),e.r(3,3,10,1,t.w),e.r(4,4,8,2,t.w),P(e,2,6,12,12,t.w,t.wl,t.d),e.r(4,8,8,8,t.i),e.r(4,9,4,1,t.l),e.r(6,11,4,1,t.l),e.r(8,13,4,1,t.l),e.r(3,18,2,2,t.d),e.r(11,18,2,2,t.d)}),_n(`ke-uaccess`,[34,22],(e,t)=>{P(e,0,7,34,4,t.m,t.l,t.d),P(e,1,11,32,8,t.m,t.l,t.d),P(e,0,19,34,3,t.d,t.m,t.i),e.r(11,12,12,6,t.i),e.r(12,14,10,3,t.wl),e.r(12,17,10,1,t.w),e.r(3,2,2,5,t.d),e.disc(4,2,2,t.a),e.p(3,1,t.h)}),_n(`ke-ptrace`,[14,26],(e,t)=>{e.l(7,18,1,25,t.d),e.l(7,18,13,25,t.d),e.r(6,18,2,8,t.d),P(e,6,5,3,13,t.w,t.wl,t.d),P(e,3,1,9,5,t.w,t.wl,t.d),e.r(4,2,4,2,t.b),e.r(4,15,5,3,t.d),e.r(5,16,3,1,t.i)}),_n(`ke-cred`,[12,14],(e,t)=>{e.r(5,0,2,2,t.d),e.ring(6,5,3,t.wl),e.r(3,5,1,1,t.wl);for(let[n,r]of[[4,0],[6,1],[8,2]])e.r(n,8,1,5,t.l),e.r(n+1,10+r,1,1,t.l),e.r(n+1,12,1,1,t.m)}),_n(`ke-vdso`,[24,12],(e,t)=>{e.r(0,5,1,3,t.w),e.r(1,4,22,5,t.w),e.r(1,4,22,1,t.wl),e.r(23,5,1,3,t.w),e.r(8,2,8,8,t.d),e.r(9,3,6,6,t.b),e.r(10,4,4,4,t.wl),e.r(4,9,2,3,t.d),e.r(19,9,2,3,t.d)}),_n(`ke-ioctl`,[14,10],(e,t)=>{P(e,0,5,14,4,t.d,t.m,t.i),e.r(0,9,14,1,t.m);for(let n of[2,6,10])e.r(n,3,2,2,t.m),e.r(n-1,1,4,1,t.wl),e.r(n,2,2,1,t.w),e.r(n,0,2,1,t.wl)})],Sr=[_n(`ke-gatehouse`,[52,42],(e,t)=>{for(let n of[0,40]){P(e,n,4,12,38,t.m,t.l,t.d);for(let r=9;r<40;r+=6)e.r(n+1,r,10,1,t.d);e.r(n+4,14,3,5,t.i),e.r(n+4,26,3,5,t.i)}for(let n of[0,4,8])e.r(n,0,3,4,t.m),e.r(n,0,3,1,t.l),e.r(49-n-2,0,3,4,t.m),e.r(49-n-2,0,3,1,t.l);P(e,12,4,28,6,t.m,t.l,t.d),e.r(12,10,28,32,t.i);for(let n=0;n<7;n++)e.r(14+n*4,10,2,29,t.d);for(let n=0;n<7;n++)e.r(14+n*4,10,1,29,t.m);e.r(12,21,28,3,t.d),e.r(12,21,28,1,t.m);for(let n=0;n<7;n++)e.r(14+n*4,39,2,2,t.l);e.r(24,17,1,5,t.l),e.r(27,17,1,5,t.l),e.r(25,16,2,1,t.l),P(e,23,22,6,6,t.w,t.wl,t.d),e.r(25,24,2,2,t.i),e.r(0,41,52,1,t.d)})],Cr={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/System_call`,blurb:j(`layers.kernel-entry.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:br.stackTheme,topicTags:[`os`,`security`,`hardware`],library:{own:xr,anchors:Sr,borrow:{from:`kernel`,prefix:`ke`,upTo:20},density:4.2,anchorCount:2,far:.4},fog:[0,16,28],background:(e,t,{entities:n})=>{let[r,i]=y(t);Le(e,kt(),0,r,t.w,i-r,0,S(t.top*.5)),Ae(e,t,t.top,t.top+60,[[0,`rgba(85,255,255,0.28)`],[1,`rgba(85,255,255,0)`]]),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o,H:s})=>{for(let t of[i+10,a-18]){T(e,0,t,n,8,`#00aaaa`),T(e,0,t+6,n,2,`#000000`);for(let r=20;r<n;r+=40)T(e,r,t-2,4,12,`#555555`)}let c=o-36;T(e,0,c,n,72,`#555555`),T(e,0,c,n,2,`#aaaaaa`),T(e,0,c+70,n,2,`#000000`);for(let t=16;t<n;t+=48){T(e,t,i,8,s,`#555555`),T(e,t,i,1,s,`#aaaaaa`);for(let n=i+8;n<a-8;n+=14)Dt(e,t+4,n,`#000000`)}T(e,r-34,c+4,68,64,`#000000`),k(e,r-34,c+4,68,64,`#00aaaa`);for(let t=c+10;t<c+64;t+=6)T(e,r-30,t,60,1,`#005555`);let l=Math.sin(t*.35),u=18+S(l*6);T(e,r-32,c+6,64,u,`#555555`);for(let t=r-30;t<r+28;t+=8)T(e,t,c+6,4,4,`#aa5500`),T(e,t+1,c+6+u,3,7,`#aaaaaa`);Ot(e,r+62,c+18,18,l*1.2,`#555555`,`#000000`,`#aaaaaa`,10),T(e,r+34,c+16,12,3,`#555555`),T(e,r-56,c+8,8,56,`#000000`),T(e,r-55,c+34,6,29,`#00aaaa`)}},critters:{motions:[x.Patrol,x.Perch],count:3,exitLabels:M(`layers.kernel-entry.exit`),draw:({px:e,ink:t,t:n,phase:r,perched:i})=>{let a=i?0:Math.floor(n*9+r)%2;e(1,0,5,2,`#aaaaaa`),e(2,1,1,1,t),e(4,1,1,1,t),e(0,2,7,4,`#55ffff`),e(3,3,1,3,`#ffff55`),e(2,3,3,1,`#ffff55`),e(a,6,1,1,`#555555`),e(6-a,6,1,1,`#555555`)},alt:{motions:[x.Hop,x.Perch],draw:({px:e,ink:t,dir:n,tick:r})=>{e(2,0,2,1,`#ff55ff`),e(1,1,4,1,`#ff55ff`),e(0,2,6,4,`#aa00aa`),e(1,2,4,2,`#ffffaa`),e(2,3,1,1,t),e(4,3,1,1,t),e(n>0?6:-3,3,3,2,`#ffffff`),e(n>0?8:-3,3,1,2,`#ff5555`),e(r?1:3,6,1,1,`#555555`)}}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`Bb2`,ambienceLevel:.06,drones:F(`Bb2`,5),critterExit:{freq:520,crush:!1},critterCall:br.sound.critterCall}},R=`#000000`,wr=`#555555`,Tr=`#aaaaaa`;function Er(e,t){let{ctx:n,W:r,top:i,bot:a}=e;for(let e of[i+4,a-12]){T(n,0,e,r,7,wr),T(n,0,e+5,r,2,R);for(let i=20;i<r;i+=40)T(n,i,e-2,4,11,t)}}function Dr(e,t,n,r,i,a){T(e,t,n,i,r-n,a),T(e,t,n,1,r-n,Tr),T(e,t+i-1,n,1,r-n,R)}function Or(e,t,n,r,i,a){T(e,t,r,n-t,i,a),T(e,t,r,n-t,1,Tr),T(e,t,r+i-1,n-t,1,R)}function kr(e){return(t,n,{entities:r})=>{let[i,a]=y(n);Le(t,kt(),0,i,n.w,a-i,0,S(n.top*.5)),Ae(t,n,n.top,n.top+60,[[0,`rgba(${e},0.28)`],[1,`rgba(${e},0)`]]),r()}}function Ar(e,t,n,r,i){e.r(t,r,2,1,i),e.r(n-1,r,2,1,i)}function jr(e,t,r,i){let a=[...e.library.own,...e.library.anchors].find(e=>e.id===r);return n(a,`kernel-room: ${t} has no entity '${r}'`),{...a,id:`${i}-${a.id}`,copyOf:{layer:t,id:a.id}}}let Mr=`#00aa00`,Nr=[b(`kv-inode-rack`,[[20,15]],e=>{e.r(0,1,20,2,L.l),e.r(0,1,20,1,L.W),e.r(1,3,1,11,L.d),e.r(18,3,1,11,L.d);for(let[t,n]of[[3,7],[7,9],[11,6],[15,8]])e.p(t+1,3,L.l),e.r(t,4,3,n,L.n),e.r(t,4,3,1,L.Y),e.p(t+1,5,L.k);e.r(0,14,20,1,L.d)}),b(`kv-pathwalk`,[[26,12]],e=>{for(let t=0;t<4;t++){let n=t*7,r=8-t;e.r(n,r,6,12-r,L.d),e.r(n,r,6,1,L.l),e.r(n+2,r-3,1,3,L.l),e.p(n+2,r-4,t<2?L.Y:L.d)}},{anim:(e,t,n,r,i)=>{let a=w(Math.floor(i*1.5),4);e.p(a*7+2,4-a,L.Y)}}),b(`kv-fileops`,[[18,14]],e=>{e.r(0,0,18,12,L.l),e.r(0,0,18,1,L.W),e.r(1,1,16,10,L.d);for(let t=0;t<4;t++)e.r(2+t*4,3,3,3,L.k),e.p(3+t*4,3,t===1?L.G:L.l),e.r(2+t*4,8,3,1,L.g);e.r(8,12,2,2,L.d)}),b(`kv-eloop`,[[16,22]],e=>{e.r(7,6,2,15,L.d),e.r(7,6,1,15,L.l),e.r(1,2,12,5,L.l),e.r(1,2,12,1,L.W),e.r(12,3,2,3,L.l),e.p(14,4,L.l),e.r(3,0,1,2,L.l),e.r(3,0,9,1,L.l),e.r(11,0,1,2,L.l),e.r(2,4,8,1,L.r),e.r(4,21,8,1,L.d)}),b(`kv-dentry-drawer`,[[22,18]],e=>{e.r(0,0,22,14,L.n),e.r(0,0,22,1,L.Y);for(let t=0;t<2;t++)for(let n=0;n<3;n++)e.r(1+n*7,1+t*6,6,5,L.d),e.r(3+n*7,2+t*6,2,1,L.g);e.r(6,13,12,3,L.l),e.r(6,13,12,1,L.W),e.r(10,14,3,1,L.k);for(let t=14;t<18;t++)Ar(e,1,20,t,L.n)}),_n(`ke-fdtable`,[10,14],(e,t)=>{P(e,1,0,8,9,t.d,t.m,t.i),e.r(1,0,1,1,t.i),e.r(8,0,1,1,t.i),e.r(2,8,6,1,t.i),e.r(3,8,4,6,t.c),e.r(3,8,4,1,t.m),e.r(4,11,2,1,t.r)}),_n(`ke-vfs-mount`,[14,14],(e,t)=>{e.r(6,1,2,11,t.d),e.r(6,1,1,11,t.m),P(e,3,12,8,2,t.m,t.l,t.d),P(e,7,2,7,3,t.m,t.l,t.d),e.p(8,3,t.i),P(e,0,6,7,3,t.m,t.l,t.d),e.p(5,7,t.i)})],Pr=[b(`kv-superblock`,[[50,42]],e=>{e.r(0,37,50,5,L.d),e.r(0,37,50,1,L.l),e.r(4,32,42,5,L.d),e.r(4,32,42,1,L.l),e.r(8,12,34,20,L.d),e.r(8,12,34,1,L.l),e.r(8,12,1,20,L.l);for(let t=18;t<32;t+=6)e.r(9,t,33,1,L.k);e.r(6,10,38,2,L.l),e.r(6,10,38,1,L.W),e.r(13,15,24,14,L.n),e.r(13,15,24,1,L.Y);for(let[t,n]of[[18,16],[21,12],[24,18]])e.r(16,t,n,1,L.k);for(let t of[14,35])e.p(t,16,L.Y),e.p(t,27,L.Y);e.r(18,8,14,2,L.d);for(let t=0;t<8;t++)e.r(28-t*1.5,t,3,1,L.W);for(let t=0;t<8;t++)e.p(30-t*1.5,t,L.l)})],Fr=.35,Ir={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Virtual_file_system`,blurb:j(`layers.kernel-vfs.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:br.stackTheme,topicTags:[`os`,`dsa`],library:{own:Nr,anchors:Pr,borrow:{from:`kernel`,prefix:`kv`,upTo:20,pick:[`kr-vfsmanifold`,`kr-dentry`]},density:4.2,anchorCount:1,far:.4},fog:[0,20,0],background:kr(`85,255,85`),setpiece:{base:e=>{let{ctx:t,t:n,W:r,cx:i,top:a,bot:o,H:s}=e;Er(e,Mr);let c=a+S(s*.42);Dr(t,i-5,a+11,c,10,wr);let l=[S(r*.14),S(r*.38),S(r*.62),S(r*.86)];Or(t,l[0]-5,l[3]+5,c+14,9,wr);let u=o-30;l.forEach((e,n)=>{if(Dr(t,e-4,c+14,o-26,8,wr),n===0)T(t,e-9,u,18,6,Mr),k(t,e-9,u,18,6,R);else if(n===1)D(t,e,u+3,7,`#aa5500`),D(t,e,u+3,3,R);else if(n===2){T(t,e-7,u-4,14,10,`#00aaaa`);for(let n=0;n<3;n++)T(t,e-5+n*4,u-2,2,6,R)}else T(t,e-10,u,20,4,`#aa00aa`),T(t,e-6,u-4,12,4,`#aa00aa`),k(t,e-10,u,20,4,R)}),T(t,i-20,c-4,40,24,wr),k(t,i-20,c-4,40,24,R),T(t,i-19,c-3,38,1,Tr);for(let e=0;e<4;e++)D(t,i-12+e*8,c+8,2,Mr);let d=w(n*Fr,1),f=l[w(Math.floor(n*Fr),4)];e.eventAt(l[w(Math.floor(n*Fr)-1,4)],u);let p,m;d<.35?(p=i,m=a+12+d/.35*(c-a-12)):d<.6?(p=i+(f-i)*((d-.35)/.25),m=c+18):(p=f,m=c+18+(d-.6)/.4*(u-c-18)),T(t,p-2,m-3,5,6,Mr),k(t,p-2,m-3,5,6,R)},event:e=>Math.floor(e*Fr)},critters:{...Cr.critters,exitLabels:M(`layers.kernel-vfs.exit`)},sound:{timbre:Cr.sound.timbre,root:`Ab2`,ambienceLevel:.06,drones:F(`Ab2`,7),critterExit:{freq:480,crush:!1},critterCall:br.sound.critterCall,cross:(e,t)=>{e.noiseBurst({at:t,dur:.12,type:`bandpass`,filterHz:300,q:1.5,gain:.4}),e.thud(t,110,55,.25,.4),e.voice({freq:207.65,at:t+.14,dur:.09,wave:`square`,gain:.1,filterHz:2600}),e.voice({freq:311.13,at:t+.24,dur:.12,wave:`square`,gain:.1,filterHz:2600})},setpiece:(e,t,n)=>{e.thud(t,140,70,.25,.25),e.noiseBurst({at:t,dur:.05,type:`bandpass`,filterHz:2e3,q:1.5,gain:.12,pan:n}),e.voice({freq:[207.65,261.63,311.13,392][Math.floor(Math.random()*4)]*2,at:t+.12,dur:.08,wave:`square`,gain:.06,filterHz:2600,pan:n})}}},Lr=[b(`km-pagecache`,[[24,22]],e=>{for(let t of[0,22])e.r(t,0,2,22,L.d);for(let t=0;t<3;t++){let n=6+t*7;e.r(0,n,24,1,L.l);for(let r=0;r<5;r++)(t!==1||r!==2)&&(e.r(3+r*4,n-5,3,5,L.c),e.r(3+r*4,n-5,3,1,L.C))}},{anim:(e,t,n,r,i)=>{let a=w(Math.floor(i*2),6);a&&e.r(11,13-a,3,a,L.C)}}),b(`km-readahead`,[[18,20]],e=>{e.r(0,0,18,3,L.l),e.r(0,0,18,1,L.W),e.r(2,3,14,3,L.d),e.r(4,6,10,3,L.d),e.r(6,9,6,3,L.d);for(let t=0;t<4;t++)e.r(2+t*4,1,3,2,L.c);e.r(7,12,4,4,L.l),e.r(2,16,14,4,L.d),e.r(2,16,14,1,L.l)}),b(`km-reclaim`,[[22,15]],e=>{e.r(1,3,9,8,L.g),e.r(1,3,9,1,L.G),e.r(11,3,9,8,L.d),e.r(11,3,9,1,L.l),e.r(0,11,21,1,L.l),e.r(20,0,1,11,L.l),e.r(18,0,4,1,L.l),e.disc(4,13,2,L.k),e.disc(16,13,2,L.k)}),b(`km-writeback`,[[18,14]],e=>{e.r(1,5,16,9,L.n);for(let t=0;t<4;t++)e.r(2+t*4,6,2,7,L.Y);e.r(1,5,16,1,L.Y),e.r(3,2,4,4,L.l),e.r(8,1,4,5,L.l),e.r(12,3,3,3,L.l),e.r(14,0,1,5,L.d),e.r(15,0,3,2,L.r)})],Rr=[b(`km-swaptank`,[[44,46]],e=>{e.r(6,4,30,34,L.d),e.r(6,4,2,34,L.l),e.r(10,1,22,3,L.d),e.r(10,1,22,1,L.l),e.r(6,37,30,1,L.k);for(let t of[6,20,34]){e.r(8,t,28,1,L.k);for(let n=10;n<36;n+=5)e.p(n,t+1,L.l)}e.r(12,9,6,24,L.k),e.r(13,17,4,16,L.c),e.r(13,17,4,1,L.C);for(let t=11;t<32;t+=5)e.p(18,t,L.l);e.disc(28,13,5,L.l),e.disc(28,13,4,L.W),e.l(28,13,31,11,L.r),e.p(28,13,L.k),e.r(36,24,8,4,L.d),e.r(36,24,8,1,L.l),e.r(38,20,4,3,L.r),e.r(39,23,2,1,L.d);for(let t of[8,32])e.r(t,38,3,8,L.d);e.r(4,45,36,1,L.d)})],zr={...br,wiki:`https://en.wikipedia.org/wiki/Memory_management_(operating_systems)`,blurb:j(`layers.kernel-mm.blurb`),topicTags:[`os`,`hardware`],library:{own:Lr,anchors:Rr,borrow:{from:`kernel`,prefix:`km`,upTo:20,pick:[`kr-pagetable`,`kr-buddyblocks`,`kr-slabtray`,`kr-rationbox`,`kr-numabridge`,`kr-rolodex`]},density:4.4,anchorCount:1,far:.4},critters:{...br.critters,exitLabels:M(`layers.kernel-mm.exit`)},sound:{...br.sound,drones:F(`G2`,7),cross:(e,t)=>{e.thud(t,98,49,.25,.4);for(let n=0;n<14;n++)e.noiseBurst({at:t+.02+n*.022,dur:.018,type:`bandpass`,filterHz:3500,q:3,gain:.12})}}},Br=`#aa5500`,Vr=[b(`kb-bio`,[[12,10]],e=>{e.r(0,0,12,10,L.n),e.r(0,0,12,1,L.Y),e.r(0,0,1,10,L.Y),e.r(0,4,12,1,L.k),e.r(3,2,6,1,L.k),e.r(4,6,4,2,L.Y)}),b(`kb-plug`,[[16,20]],e=>{e.r(2,0,12,12,L.d),e.r(2,0,1,12,L.l),e.r(4,2,8,8,L.k),e.r(5,10,6,4,L.n),e.r(5,10,6,1,L.Y),e.r(7,8,2,2,L.l),e.r(4,14,8,2,L.d),e.r(0,16,16,4,L.d),e.r(0,16,16,1,L.l)}),b(`kb-tagboard`,[[22,16]],e=>{e.r(0,0,22,14,L.n),e.r(0,0,22,1,L.Y);for(let t=0;t<2;t++)for(let n=0;n<5;n++)e.p(2+n*4,2+t*6,L.l),(t*5+n)%4!=3&&(e.r(1+n*4,3+t*6,3,4,L.l),e.p(2+n*4,5+t*6,L.k));e.r(3,14,2,2,L.n),e.r(17,14,2,2,L.n)}),b(`kb-split`,[[20,18]],e=>{e.r(0,13,20,5,L.d),e.r(0,13,20,1,L.l),e.r(1,0,2,13,L.d),e.r(17,0,2,13,L.d),e.r(1,0,18,2,L.l),e.r(3,5,14,2,L.l),e.r(3,7,14,1,L.W),e.r(5,10,5,3,L.n),e.r(11,10,5,3,L.n)}),b(`kb-wbt`,[[18,20]],e=>{e.r(0,12,18,4,L.d),e.r(0,12,18,1,L.l),e.r(7,6,4,6,L.d),e.r(3,4,12,2,L.r),e.r(8,2,2,2,L.l),e.disc(14,2,3,L.l),e.disc(14,2,2,L.W),e.p(14,1,L.r),e.r(2,16,3,4,L.d),e.r(13,16,3,4,L.d)})],Hr=[b(`kb-pallet`,[[52,40]],e=>{let t=(t,n,r,i)=>{e.r(t,n,r,i,L.n),e.r(t,n,r,1,L.Y),e.r(t,n,1,i,L.Y),e.r(t,n+S(i/2),r,1,L.k),e.r(t+r-1,n,1,i,L.k)};for(let e=0;e<3;e++)t(2+e*16,18,15,15);t(6,4,15,14),t(22,4,15,14),t(38,8,11,10);for(let t of[12,30,44])e.r(t,4,2,29,L.r);e.r(2,25,47,1,L.r),e.r(20,22,10,7,L.W),e.r(21,24,7,1,L.k),e.r(21,26,5,1,L.k),e.r(0,33,52,2,L.l),e.r(0,33,52,1,L.W),e.r(0,35,52,5,L.d);for(let t of[6,30])e.r(t,36,14,3,L.k);e.r(0,39,52,1,L.l)})],Ur=.12,Wr=.62,Gr={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/I/O_scheduling`,blurb:j(`layers.kernel-block.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:br.stackTheme,topicTags:[`os`,`hardware`],library:{own:Vr,anchors:Hr,borrow:{from:`kernel`,prefix:`kb`,upTo:20,pick:[`kr-elevator`]},density:4.2,anchorCount:1,far:.4},fog:[20,10,0],background:kr(`255,170,85`),setpiece:{base:e=>{let{ctx:t,t:n,W:r,top:i,bot:a}=e;Er(e,Br);let o=a-36,s=S(r*.72);T(t,0,o+10,r,3,Tr),T(t,0,o+13,r,3,wr);for(let e=2;e<r;e+=8)T(t,e,o+16,5,2,Br);T(t,s,o-50,60,66,wr),k(t,s,o-50,60,66,R),T(t,s+1,o-49,58,1,Tr),T(t,s+10,o-30,40,40,R),D(t,s+30,o-30,20,R);for(let e=0;e<6;e++)T(t,s+6+e*9,o-48,6,4,wr);T(t,40,i+20,4,o-i-10,wr),T(t,40,i+20,40,4,wr);let c=w(n*Ur,1),l=Math.min(5,Math.floor(c*9)),u=c>Wr?(c-Wr)/.38:0;D(t,72,i+30,3,u>0?`#00aa00`:`#aa0000`);let d=s-46+S(u*u*220),f=e=>{T(t,e,o-8,20,16,Br),k(t,e,o-8,20,16,R),T(t,e+1,o-7,18,1,Tr),D(t,e+4,o+9,2,R),D(t,e+15,o+9,2,R)};for(let e=0;e<l;e++)f(d-24*(e+1));if(e.eventAt(d-24*Math.max(0,l-1)-2,o),u===0&&l<5){let e=w(c*9,1);f(S(-30+e*(d-24*(l+1)+30)))}T(t,d,o-20,40,28,wr),k(t,d,o-20,40,28,R),T(t,d+1,o-19,38,1,Tr),T(t,d+26,o-16,10,10,R),D(t,d+8,o+9,3,R),D(t,d+30,o+9,3,R)},event:e=>Math.floor(e*Ur)*5+Math.min(5,Math.floor(w(e*Ur,1)*9))},critters:{...Cr.critters,exitLabels:M(`layers.kernel-block.exit`)},sound:{timbre:Cr.sound.timbre,root:`G2`,ambienceLevel:.06,drones:F(`G2`,3),critterExit:{freq:440,crush:!1},critterCall:br.sound.critterCall,cross:(e,t)=>{e.noiseBurst({at:t,dur:.06,type:`bandpass`,filterHz:900,q:4,gain:.5}),e.thud(t,98,49,.25,.35);for(let n=0;n<6;n++)e.noiseBurst({at:t+.08+n*.03,dur:.025,type:`bandpass`,filterHz:4200,q:6,gain:.08})},setpiece:(e,t,n)=>{e.noiseBurst({at:t,dur:.05,type:`bandpass`,filterHz:1600,q:8,gain:.35,pan:n}),e.noiseBurst({at:t+.03,dur:.08,type:`bandpass`,filterHz:700,q:5,gain:.22,pan:n});for(let r of[196,233.08])e.voice({freq:r,at:t,dur:.35,wave:`sawtooth`,gain:.04,filterHz:1800,pan:n})}}},Kr=`#0000aa`,qr=[b(`ks-vruntime`,[[24,14]],e=>{e.r(0,0,24,11,L.d),e.r(0,0,24,1,L.l);for(let t=0;t<3;t++)for(let n=0;n<4;n++)e.r(2+n*5,2+t*3,4,2,t===1?L.Y:L.W);e.r(21,4,2,2,L.G),e.r(2,11,3,3,L.d),e.r(19,11,3,3,L.d)}),b(`ks-nice`,[[14,16]],e=>{e.disc(7,6,6,L.l),e.disc(7,6,5,L.d),e.disc(7,6,2,L.b),e.l(7,6,10,2,L.W),e.p(2,6,L.R),e.p(12,6,L.g),e.r(5,12,4,2,L.d),e.r(2,14,10,2,L.d),e.r(2,14,10,1,L.l)}),b(`ks-balance`,[[28,14]],e=>{e.r(12,8,4,6,L.d),e.r(10,13,8,1,L.d),e.l(1,9,26,5,L.l),e.l(1,10,26,6,L.n),e.r(2,4,6,5,L.b),e.r(2,4,6,1,L.B),e.r(20,0,6,5,L.b),e.r(20,0,6,1,L.B),e.r(20,5,6,1,L.k)}),b(`ks-idle`,[[16,20]],e=>{e.r(2,0,2,13,L.n),e.r(2,0,2,1,L.Y),e.r(4,2,1,1,L.n);for(let t=2;t<11;t+=3)e.r(4,t,7,1,L.n);e.r(2,11,12,2,L.n),e.r(2,11,12,1,L.Y),e.r(12,7,2,4,L.n),e.r(3,13,1,4,L.n),e.r(12,13,1,4,L.n),e.l(0,17,15,18,L.l),e.r(0,18,16,1,L.d)}),b(`ks-switchto`,[[16,24]],e=>{e.r(7,2,2,20,L.n),e.r(7,2,1,20,L.Y),e.r(3,22,10,2,L.n),e.r(3,2,10,1,L.n),e.r(1,3,5,9,L.b),e.r(1,3,5,1,L.B),e.r(3,5,1,4,L.k),e.r(10,3,5,7,L.r),e.r(10,3,5,1,L.R)}),b(`ks-rrwheel`,[[24,20]],e=>{e.disc(9,9,8,L.d),e.disc(9,9,6,L.k),e.disc(9,9,2,L.l);let t=[L.R,L.Y,L.G,L.C,L.B,L.M];for(let n=0;n<6;n++){let r=n/6*C;e.r(9+Math.round(Math.cos(r)*7)-1,9+Math.round(Math.sin(r)*7)-1,3,3,t[n])}e.r(18,6,6,7,L.l),e.r(19,7,4,5,L.k),e.r(20,8,2,3,L.c),e.r(4,18,10,2,L.d)})],Jr=[jr(br,`kernel`,`kr-furnace`,`ks`)],Yr={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Scheduling_(computing)`,blurb:j(`layers.kernel-sched.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:br.stackTheme,topicTags:[`os`,`concurrency`],library:{own:qr,anchors:Jr,borrow:{from:`kernel`,prefix:`ks`,upTo:20,pick:[`kr-schedwheel`,`kr-metronome`,`kr-mutex`,`kr-semaphore`,`kr-watchdog`]},density:4.2,anchorCount:1,far:.4},fog:[0,0,24],background:kr(`85,85,255`),setpiece:{base:e=>{let{ctx:t,t:n,cx:r,top:i,bot:a}=e;Er(e,Kr);let o=r-78,s=r+78,c=i+18,l=a-18;T(t,o-8,c,s-o+16,l-c,wr),k(t,o-8,c,s-o+16,l-c,R),T(t,o-7,c+1,s-o+14,1,Tr),T(t,o-2,c+6,42,l-c-12,R),T(t,s-40,c+6,42,l-c-12,R);let u=l-c-12,d=2*u,f=w(n*8,30);for(let e=-1;e*30<d;e++){let n=w(e*30+f,d),r=n<u,i=r?l-6-n-22:c+6+(n-u);if(i<c+6||i+22>l-6)continue;let a=r?o:s-38;T(t,a,i,38,22,wr),k(t,a,i,38,22,R),T(t,a+1,i+1,36,1,Kr),T(t,a+4,i+22-10,6,8,Tr),T(t,a+14,i+22-10,6,8,Tr)}let p=S((c+l)/2);e.eventAt(r,p),D(t,r,p,29,R),D(t,r,p,26,Kr),D(t,r,p,23,wr);for(let e=0;e<8;e++){let n=e/8*C-Math.PI/2;E(t,r+Math.cos(n)*23,p+Math.sin(n)*23,r+Math.cos(n)*19,p+Math.sin(n)*19,R)}let m=n*8/30*(C/8)-Math.PI/2;E(t,r,p,r+Math.cos(m)*20,p+Math.sin(m)*20,Tr),D(t,r,p,2,Tr),T(t,r-2,p+26+3,4,l-p-26-3,wr),T(t,r-2,c,4,p-26-3-c,wr);let h=p+18;T(t,o-60,h,52,6,wr),k(t,o-60,h,52,6,R),T(t,o-59,h+1,50,1,Tr)},event:e=>Math.floor(e*8/30)},critters:{...br.critters,exitLabels:M(`layers.kernel-sched.exit`)},sound:{timbre:br.sound.timbre,root:`F2`,ambienceLevel:.06,drones:F(`F2`,7),critterExit:{freq:400,crush:!0},critterCall:br.sound.critterCall,cross:(e,t)=>{e.noiseBurst({at:t,dur:.03,type:`bandpass`,filterHz:2500,q:8,gain:.25}),e.noiseBurst({at:t+.22,dur:.03,type:`bandpass`,filterHz:1800,q:8,gain:.25}),e.voice({freq:349.23,at:t+.45,dur:.9,wave:`sine`,gain:.1}),e.voice({freq:698.46,at:t+.45,dur:.5,wave:`sine`,gain:.03})},setpiece:(e,t,n)=>{e.noiseBurst({at:t,dur:.04,type:`bandpass`,filterHz:1100,q:5,gain:.16,pan:n})}}},Xr=[b(`ka-apic`,[[16,14]],e=>{e.box(0,0,16,14,`#000000`,`#ff5555`);for(let t=0;t<4;t++)e.r(2+t*3,3,2,8,t%2?`#ffff55`:`#aa0000`)}),_n(`ka-idt`,[18,22],(e,t)=>{for(let n=0;n<6;n++)e.r(4+n*2,3+n%2,2,4,t.c);e.r(9,0,3,3,t.a),e.r(9,3,2,3,t.a),e.disc(9,11,6,t.d),e.disc(9,11,4,t.m),e.p(9,11,t.l),e.p(7,9,t.l),e.r(15,10,3,2,t.w),e.l(6,16,3,21,t.d),e.l(12,16,15,21,t.d),e.r(2,21,4,1,t.d),e.r(13,21,4,1,t.d)}),_n(`ka-rcu`,[22,18],(e,t)=>{P(e,3,9,16,3,t.d,t.m,t.i),e.p(4,10,t.l),e.p(17,10,t.l),e.l(10,13,3,17,t.m),e.l(11,13,18,17,t.m),e.r(10,3,2,6,t.d),e.r(8,1,6,3,t.r),e.r(8,1,6,1,t.h),e.r(10,8,2,2,t.a)}),_n(`ka-fence`,[32,22],(e,t)=>{P(e,1,6,4,15,t.d,t.m,t.i),e.disc(3,3,2,t.a),e.p(2,2,t.h);for(let n=0;n<8;n++)e.r(5+n*3,9,3,3,n%2?t.a:t.r);e.r(5,9,24,1,t.l),P(e,27,12,4,9,t.d,t.m,t.i),e.r(27,10,1,3,t.m),e.r(30,10,1,3,t.m),e.r(0,21,32,1,t.d)}),_n(`ka-ipi`,[14,10],(e,t)=>{P(e,0,6,14,4,t.d,t.m,t.i),e.r(1,2,2,4,t.w),e.r(1,1,2,1,t.wl),e.l(2,4,10,3,t.m),e.r(10,4,3,2,t.w),e.p(10,3,t.a),e.p(9,2,t.a),e.p(11,2,t.a)}),_n(`ka-cas`,[12,12],(e,t)=>{P(e,0,10,12,2,t.d,t.m,t.i),e.r(3,0,1,4,t.m),e.r(8,0,1,4,t.m),e.r(4,0,4,1,t.m),P(e,0,4,12,6,t.w,t.wl,t.d),e.r(2,6,3,2,t.i),e.r(7,6,3,2,t.i),e.r(7,7,4,1,t.a),e.r(9,5,2,1,t.a)}),_n(`ka-syscall`,[14,14],(e,t)=>{P(e,2,12,10,2,t.d,t.m,t.i),e.r(6,5,3,7,t.d),e.r(6,5,1,7,t.m),e.l(7,6,1,11,t.m),e.l(7,6,13,11,t.m),e.r(6,7,3,4,t.l),e.disc(7,5,1,t.a),e.p(7,5,t.h)}),b(`ka-nmi`,[[14,14]],e=>{e.disc(7,7,6,`#aa0000`),e.disc(7,7,3,`#ffff55`),e.r(6,0,2,3,`#ffffff`)}),b(`ka-spinlock`,[[14,12]],e=>{e.ring(7,6,5,`#ffff55`),e.r(6,5,3,3,`#ff5555`)})],Zr=[_n(`ka-apicbank`,[50,42],(e,t)=>{e.r(3,36,5,6,t.d),e.r(42,36,5,6,t.d);for(let n=0;n<6;n++){let r=4+n*7;e.r(r,2,6,4,t.d),e.r(r+1,1,4,1,t.m),e.r(r+1,4,4,2,n%2?t.a:t.r)}P(e,0,7,50,29,t.d,t.m,t.i),e.r(3,10,44,23,t.i);for(let n=0;n<2;n++)for(let r=0;r<6;r++){let i=5+r*7,a=12+n*11;e.r(i,a,6,5,t.w),e.r(i,a,6,1,t.wl),e.r(i+1,a+6,5,2,t.m),(n+r)%2&&e.p(i+5,a+5,t.a)}e.r(4,21,42,1,t.l)})],Qr={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Interrupt_descriptor_table`,blurb:j(`layers.kernel-arch.blurb`),palette:`cga16`,form:`serial`,cursor:`underscore`,stackTheme:br.stackTheme,topicTags:[`hardware`,`os`,`concurrency`],library:{own:Xr,anchors:Zr,borrow:{from:`kernel`,prefix:`ka`,upTo:22},density:4.2,anchorCount:2,far:.35},fog:[26,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);Le(e,kt(),0,r,t.w,i-r,0,S(t.top*.5)),Ae(e,t,t.bottom-50,t.bottom+14,[[0,`rgba(255,85,85,0)`],[1,`rgba(255,85,85,0.4)`]]),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,H:o})=>{for(let t of[i+2,a-10]){T(e,0,t,n,7,`#555555`),T(e,0,t+5,n,2,`#000000`);for(let r=20;r<n;r+=40)T(e,r,t-2,4,11,`#aa00aa`)}for(let t of[6,n-20]){T(e,t,i+8,14,o-16,`#555555`);for(let n=i+14;n<a-14;n+=10)T(e,t+3,n,8,4,`#000000`)}T(e,r-28,a-44,56,36,`#555555`),k(e,r-28,a-44,56,36,`#aaaaaa`),T(e,r-18,i+28,36,o-72,`#555555`),k(e,r-18,i+28,36,o-72,`#aaaaaa`),T(e,r-9,i+14,18,16,`#aaaaaa`),T(e,r-15,i+18,30,3,`#aa00aa`),T(e,r-15,i+24,30,3,`#aa00aa`),D(e,r,i+11,6,`#aa00aa`);for(let t=0;t<8;t++){let s=i+34+t*Math.floor((o-50)/8),c=s>a-44?28:18;T(e,20,s,r-c-20,2,`#aa00aa`),T(e,r+c,s,n-20-(r+c),2,`#aa00aa`),T(e,r-c-6,s-2,6,6,`#aaaaaa`),T(e,r+c,s-2,6,6,`#aaaaaa`),T(e,r-10,s-1,20,4,`#000000`)}for(let t of[-1,1])Ot(e,r+t*44,a-26,16,t*.3,`#555555`,`#000000`,`#aaaaaa`,10);let s=S(a-46-w(t*12,Math.max(20,a-46-(i+18))));T(e,r-1,s,3,3,`#aa5500`)}},critters:{motions:[x.Zip,x.Scuttle],count:3,exitLabels:M(`layers.kernel-arch.exit`),draw:({px:e,ink:t,t:n,phase:r})=>{let i=Math.floor(n*14+r)%2==0;e(1,0,4,1,`#aaaaaa`),e(0,1,6,5,`#ff5555`),e(1,2,1,1,t),e(4,2,1,1,t),e(2,4,2,1,`#ffff55`),e(-1,i?2:3,1,2,`#ffff55`),e(6,i?2:3,1,2,`#ffff55`)}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`F2`,ambienceLevel:.06,drones:F(`F2`,3),critterExit:{freq:520,crush:!1},critterCall:br.sound.critterCall}},z=`#000000`,B=`#55ffff`,V=`#ff55ff`,H=`#ffffff`;function $r(e,t,n,r,i){for(let a=2;a<r-1;a+=2)e.r(t+a,n-2,1,2,B),e.r(t+a,n+i,1,2,B)}let ei=[b(`dr-chip`,[[12,10],[17,10]],(e,t)=>{$r(e,0,2,t,6),e.r(0,2,t,6,V),e.r(1,3,t-2,4,z),e.p(2,4,H)}),b(`dr-ribbon`,[[26,10]],e=>{let t=e.h(0)>.5?3:-3,n=e.h(1)>.7?V:B,r=t>0?1:4;for(let i=0;i<3;i++){e.r(0,r+i*2,12,1,n);for(let a=0;a<3;a++)e.p(12+a,r+i*2+Math.sign(t)*a,n);e.r(15,r+i*2+t,11,1,n)}},{anim:(e,t,n,r,i)=>{let a=e.h(0)>.5?3:-3,o=a>0?1:4,s=S(w(i*18,t));e.r(s,o+2+(s>12?a:0),2,1,H)}}),b(`dr-irq`,[[12,18]],e=>{$r(e,0,10,12,6),e.r(0,10,12,6,V),e.r(1,11,10,4,z),e.r(2,12,3,1,B)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*3);if((a*7+Math.floor(e.h(2)*5))%6!=0)return;let o=6,s=8;for(;s>0;){let t=o+((a*13+s*7)%5-2);e.l(o,s,t,s-3,H),o=t,s-=3}}}),b(`dr-usb`,[[18,8]],e=>{e.r(0,3,6,2,V),e.r(6,1,6,6,H),e.r(12,2,6,4,H),e.r(13,3,4,2,z),e.p(14,3,B),e.p(16,3,B),e.r(8,3,2,2,B)}),b(`dr-pcie`,[[28,8]],(e,t)=>{e.r(0,0,t,6,z),e.frame(0,0,t,6,B),e.r(1,2,t-2,2,V),e.r(9,1,1,4,B);for(let n=2;n<t-2;n+=2)e.p(n,3,H);e.r(t-3,6,2,2,B),e.r(1,6,2,2,B)}),b(`dr-dma`,[[26,14]],(e,t)=>{e.r(0,8,t,2,H);for(let n=1;n<t;n+=3)e.p(n,9,z);e.r(3,10,3,3,B),e.r(t-6,10,3,3,B),e.r(2,13,5,1,H),e.r(t-7,13,5,1,H),e.r(8,1,10,8,V),e.r(8,1,10,1,H),e.r(10,4,6,5,z),e.r(11,3,4,1,z)},{anim:(e,t,n,r,i)=>{let a=w(i*8,6);for(let n=0;n<5;n++){let r=S(n*6+a);r<t-3&&(r+3<8||r>18)&&e.r(r,5,3,3,n%2?B:V)}}}),b(`dr-nic`,[[19,11]],e=>{e.r(0,0,15,8,B),e.r(1,1,13,6,z),e.r(15,1,4,6,H),e.r(16,2,2,4,z),e.r(3,3,5,3,V);for(let t=1;t<15;t+=2)e.p(t,9,B);e.r(0,8,15,1,V)},{anim:(e,t,n,r,i)=>{e.p(10,3,Math.floor(i*9)%3?H:z),e.p(12,3,Math.floor(i*1.7)%2?B:z)}}),b(`dr-gpu`,[[24,12]],e=>{e.r(0,0,24,10,V),e.r(1,1,22,8,z),e.r(0,10,16,2,B),e.disc(8,5,3,H),e.disc(16,5,3,H)},{anim:(e,t,n,r,i)=>{for(let t of[8,16]){e.disc(t,5,2,z);for(let n=0;n<3;n++){let r=i*9+n*C/3;e.p(t+S(Math.cos(r)*2),5+S(Math.sin(r)*2),B)}e.p(t,5,H)}}}),b(`dr-keys`,[[18,11]],e=>{for(let t=0;t<3;t++)for(let n=0;n<4-(t===2);n++){let r=n*4+t,i=t===2&&n===1;e.r(r,t*4,i?7:3,3,H),e.r(r,t*4+2,i?7:3,1,B),i&&n++}}),b(`dr-db9`,[[15,8]],e=>{e.r(0,0,15,8,H),e.r(2,1,11,6,V),e.r(3,2,9,4,z);for(let t=0;t<5;t++)e.p(3+t*2,3,B);for(let t=0;t<4;t++)e.p(4+t*2,4,B);e.p(1,3,z),e.p(13,3,z)}),b(`dr-scope`,[[19,15]],e=>{e.r(0,0,19,13,H),e.r(1,1,13,11,z);for(let t=0;t<3;t++)e.disc(16,3+t*4,1,V);e.r(2,13,2,2,H),e.r(15,13,2,2,H);for(let t=2;t<14;t+=3)e.p(t,6,V)},{anim:(e,t,n,r,i)=>{let a=6;for(let t=2;t<13;t++){let n=6+S(Math.sin(t*.9-i*5)*3);e.l(t-1,a,t,n,B),a=n}},noFlip:!0}),b(`dr-dip`,[[15,8]],e=>{e.r(0,0,15,8,V);for(let t=0;t<6;t++)e.r(1+t*2+ +(t>2),1,1,6,z),e.p(1+t*2+ +(t>2),e.h(t)>.5?1:5,H)}),b(`dr-fwload`,[[22,13]],e=>{e.r(0,10,22,3,V),e.r(0,10,22,1,H),e.r(1,2,6,8,H),e.r(2,3,4,5,z),e.p(3,4,V),e.r(7,4,4,1,B),e.r(7,6,4,1,B),e.r(7,8,4,1,B),$r(e,11,4,9,5),e.r(11,4,9,5,H),e.r(12,5,7,3,z)},{anim:(e,t,n,r,i)=>{let a=w(i*.9,1);e.p(7+Math.floor(i*9)%3,4,H),e.r(13,6,Math.max(1,S(a*5)),1,B)}}),b(`dr-mouse`,[[9,14]],e=>{e.r(4,0,1,3,B),e.r(1,3,7,10,H),e.r(2,2,5,12,H),e.r(4,3,1,4,z),e.r(1,7,7,1,z),e.r(4,4,1,2,V)}),b(`dr-mmio`,[[16,22]],e=>{e.r(1,1,14,17,B),e.r(1,1,14,1,H),e.r(1,1,1,17,H),e.r(14,2,1,16,z);for(let t=0;t<4;t++){let n=3+t*4;e.r(3,n,2,2,t%2?V:H),e.r(7,n,6,2,z),e.r(7+t%2*4,n,2,2,H)}e.r(2,18,12,1,V),e.r(0,19,16,2,B),e.r(0,19,16,1,H)}),b(`dr-nvme`,[[10,14]],e=>{e.r(2,1,6,10,V);for(let t=0;t<3;t++)e.r(2,1+t*2,6,1,H),e.r(2,2+t*2,6,1,B);e.p(6,8,H),e.p(3,8,z),e.r(3,10,4,2,B),e.p(5,11,z),e.r(0,7,1,5,H),e.r(9,7,1,5,H),e.r(0,12,10,1,H)}),b(`dr-ringbuf`,[[30,28]],e=>{e.disc(14,12,11,B),e.disc(14,12,9,z),e.disc(14,12,2,H);for(let t=0;t<8;t++){let n=t*C/8;e.l(14,12,14+S(Math.cos(n)*8),12+S(Math.sin(n)*8),V)}e.r(21,11,8,3,H),e.r(21,11,8,1,B),e.r(20,9,3,7,V),e.r(20,9,3,1,H),e.r(3,24,22,2,B),e.r(3,24,22,1,H);for(let t of[4,10,16,21])e.r(t,26,3,1,H)},{anim:(e,t,n,r,i)=>{for(let t=0;t<8;t++){let n=i*.4+t*C/8,r=14+S(Math.cos(n)*8),a=12+S(Math.sin(n)*8);e.r(r-1,a-1,3,3,t%2?V:H),e.p(r,a,z)}},noFlip:!0}),b(`dr-watchdog`,[[12,16]],e=>{e.disc(6,3,2,V),e.p(5,2,H),e.r(9,1,3,1,H),e.p(9,2,B),e.disc(6,9,5,B),e.disc(6,9,4,H);for(let[t,n]of[[6,6],[9,9],[6,12],[3,9]])e.p(t,n,z);e.r(1,14,10,1,H),e.r(1,14,10,1,H)},{anim:(e,t,n,r,i)=>{let a=Math.PI/4*Math.floor(i)-Math.PI/2;e.l(6,9,6+Math.cos(a)*3,9+Math.sin(a)*3,V)},noFlip:!0}),b(`dr-hotplug`,[[18,16]],e=>{e.r(1,1,14,12,B),e.r(1,1,14,1,H),e.r(1,1,1,12,H),e.r(3,3,10,8,z),e.r(5,5,11,5,H),e.r(5,5,11,1,B),e.r(7,7,6,1,z),e.r(14,6,3,3,V),e.p(4,4,H),e.r(2,13,3,2,H),e.r(11,13,3,2,H)}),b(`dr-knifeswitch`,[[12,14]],e=>{e.r(1,2,10,11,H),e.r(1,2,10,1,B),e.r(10,3,1,10,V),e.r(2,8,3,3,B),e.r(7,3,3,3,B),e.l(3,9,8,4,V),e.l(4,9,9,4,V),e.r(8,2,2,2,H)})],ti=[b(`dr-backplane`,[[66,48]],e=>{e.r(0,40,66,8,B),e.r(0,40,66,1,H);for(let t=0;t<4;t++){let n=3+t*16;if(e.r(n,36,12,5,z),e.frame(n,36,12,5,V),t===3)continue;let r=22+S(e.h(t)*10);e.r(n+1,37-r,10,r,t===1?V:B),e.r(n+2,38-r,8,r-3,z);for(let i=40-r;i<34;i+=4)e.r(n+3,i,6,2,t===1?B:V);e.r(n+1,37-r,10,1,H)}},{anim:(e,t,n,r,i)=>{for(let t=0;t<3;t++)e.p(4+t*16,34,Math.floor(i*(2+t))%2?H:z)},noFlip:!0}),b(`dr-hdd`,[[46,38]],e=>{e.r(0,0,46,38,H),e.r(1,1,44,36,z),e.disc(17,18,14,B),e.disc(17,18,13,`#55aaaa`),e.ring(17,18,9,B),e.ring(17,18,5,B),e.disc(17,18,3,H),e.disc(38,31,3,V);for(let[t,n]of[[3,3],[42,3],[3,34],[42,34]])e.p(t,n,H)},{anim:(e,t,n,r,i)=>{let a=i*5;e.p(17+S(Math.cos(a)*11),18+S(Math.sin(a)*11),H),e.p(17+S(Math.cos(a+2)*7),18+S(Math.sin(a+2)*7),H);let o=2.4+Math.sin(i*1.1)*.3;e.l(38,31,38+Math.cos(o)*20,31-Math.sin(o)*15,V),e.l(39,31,39+Math.cos(o)*20,31-Math.sin(o)*15,H)},noFlip:!0})],ni={family:`drivers`,wiki:`https://en.wikipedia.org/wiki/Device_driver`,blurb:j(`layers.drivers.blurb`),palette:`cga4`,form:`serial`,cursor:`underscore`,stackTheme:{accent:`#55ffff`,hi:`#ff66ff`,tint:`rgba(85, 255, 255, 0.13)`,border:`rgba(85, 255, 255, 0.38)`,anim:`scan`,icon:[`  # # #  `,` ####### `,`##     ##`,` # +++ # `,`## + + ##`,` # +++ # `,`##     ##`,` ####### `,`  # # #  `]},topicTags:[`hardware`,`os`,`networking`],library:{own:ei,anchors:ti,density:4.6,anchorCount:2,far:.4},fog:[0,0,0],nameTopOffset:44,background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.5,12,(n,r)=>{for(let i=w(r*5,12);i<t.w;i+=24)v(r*61+i)>.6&&A(e,i,n,1,1,`#55ffff`)}),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o})=>{let s=r-39,c=o-39;for(let t=0;t<4;t++)T(e,0,i+10+t*5,n,1,t%2?`#55ffff`:`#ff55ff`),T(e,0,a-10-t*5,n,1,t%2?`#ff55ff`:`#55ffff`);for(let t of[16,n-30]){T(e,t,o-42,14,84,`#000000`),k(e,t,o-42,14,84,`#55ffff`),T(e,t+5,o-38,4,76,`#ff55ff`),T(e,t+4,o+4,6,4,`#000000`);for(let n=o-36;n<o+36;n+=6)T(e,t+2,n,2,2,`#55ffff`),T(e,t+10,n,2,2,`#55ffff`);T(e,t-2,o-46,18,4,`#ff55ff`),T(e,t-2,o+42,18,4,`#ff55ff`)}for(let t=-4;t<=4;t++){let r=o+t*9,i=t%2?`#55ffff`:`#ff55ff`;T(e,30,r,Math.max(4,s-48),1,i),E(e,s-18,r,s,r+t*2,i),T(e,s+78+18,r,Math.max(4,n-30-(s+78+18)),1,i),E(e,s+78,r+t*2,s+78+18,r,i)}let l=32+w(t*50,Math.max(20,s-52));T(e,l,o-9,5,2,`#ff55ff`),T(e,n-l,o+9,5,2,`#55ffff`),T(e,s,c,78,78,`#000000`),k(e,s,c,78,78,`#55ffff`),k(e,s+2,c+2,74,74,`#ff55ff`);for(let t=s+6;t<=s+78-8;t+=6)T(e,t,c+6,3,66,`#55ffff`);for(let t=-2;t<=2;t++)E(e,s+6,c+12+t,s+78-12,c+78-6+t,`#ff55ff`),E(e,s+12,c+6+t,s+78-6,c+78-12+t,`#ff55ff`);T(e,r-10,o-10,20,20,`#000000`),k(e,r-10,o-10,20,20,`#55ffff`),T(e,r-6,o-6,12,12,`#ff55ff`);for(let t=8;t<70;t+=6)T(e,s+t,c-3,2,3,`#55ffff`),T(e,s+t,c+78,2,3,`#55ffff`)},detail:({ctx:e,W:t,top:n,bot:r})=>{for(let[i,a]of[[26,n+24],[t-26,n+24],[26,r-24],[t-26,r-24]]){O(e,i,a,10,`#55ffff`);for(let t=0;t<3;t++){let n=.4+t*C/3;E(e,i,a,i+Math.cos(n)*9,a+Math.sin(n)*9,`#ff55ff`)}}}},ambient:jt(`#55ffff`),critters:{motions:[x.Scuttle],count:4,exitLabels:M(`layers.drivers.exit`),draw:({px:e,ink:t,t:n,phase:r,variant:i})=>{let a=Math.floor(n*14+r)%2,o=i%2==0?`#55ffff`:`#ff55ff`;e(1,0,5,1,`#ffffff`),e(0,1,7,5,o),e(1,2,1,1,t),e(5,2,1,1,t),e(a,6,1,1,`#ffffff`),e(6-a,6,1,1,`#ffffff`)}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`Eb2`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:190,gain:.35},{interval:12,wave:`sine`,filterHz:400,gain:.1}],critterExit:{freq:520,crush:!0},critterCall:(e,t,n)=>{for(let r=0;r<3;r++)e.noiseBurst({at:t+r*.032,dur:.014,type:`highpass`,filterHz:2800+r*400,gain:.17,pan:n,crush:!0}),e.voice({freq:640+r*140,at:t+r*.032,dur:.02,wave:`square`,gain:.14,pan:n,crush:!0})},artifact:mr.sound.artifact}},ri=mn({i:`#000000`,d:`#ff55ff`,m:`#55ffff`,l:`#ffffff`,h:`#ffffff`,w:`#ff55ff`,wl:`#ffffff`,o:`#ff55ff`,ol:`#55ffff`,a:`#ffffff`,b:`#ff55ff`,g:`#55ffff`,c:`#ffffff`,r:`#ff55ff`}),ii=[ri(`bf-iommu`,[28,30],(e,t)=>{P(e,0,27,28,3,t.d,t.m,t.i),P(e,2,8,14,19,t.m,t.l,t.d),e.r(0,5,18,3,t.d),e.r(0,5,18,1,t.l),e.r(5,12,8,7,t.i),e.r(5,12,8,1,t.l),e.r(17,18,3,9,t.m);for(let n=0;n<8;n++)e.p(20+n,17-n*2,n%2?t.d:t.l);for(let n=0;n<8;n++)e.p(20+n,18-n*2,n%2?t.d:t.l)}),ri(`bf-dmaring`,[22,22],(e,t)=>{P(e,5,19,12,3,t.d,t.m,t.i),e.r(9,14,4,5,t.m),e.ring(11,8,7,t.m),e.disc(11,8,2,t.d);for(let n=0;n<8;n++){let r=n*Math.PI/4,i=11+Math.round(Math.cos(r)*7),a=8+Math.round(Math.sin(r)*7);e.r(i-1,a,2,3,n%2?t.d:t.l)}}),ri(`bf-crossbar`,[22,22],(e,t)=>{P(e,1,2,20,17,t.m,t.l,t.d);for(let n=0;n<3;n++)for(let r=0;r<4;r++)e.r(4+r*4,5+n*4,2,2,t.i);e.l(5,6,9,14,t.l),e.l(9,14,13,10,t.l),e.l(17,6,13,12,t.d),e.l(13,12,9,8,t.d),e.r(3,19,3,3,t.d),e.r(16,19,3,3,t.d)}),ri(`bf-mmio`,[18,16],(e,t)=>{P(e,0,0,18,16,t.m,t.l,t.d);for(let[n,r]of[[2,2],[10,2],[2,9],[10,9]])e.r(n,r,6,5,t.i);e.r(11,5,4,4,t.l),e.r(3,5,4,4,t.l),e.r(4,6,2,1,t.d),e.r(12,6,2,1,t.d)}),ri(`bf-msix`,[12,12],(e,t)=>{P(e,0,8,12,4,t.m,t.l,t.d),e.r(5,4,2,4,t.d),e.r(2,3,8,2,t.l),e.r(4,0,4,3,t.l),e.r(9,5,2,2,t.d)}),ri(`bf-retimer`,[12,12],(e,t)=>{P(e,0,3,3,9,t.m,t.l,t.d),e.r(3,5,8,2,t.l),e.r(9,5,2,5,t.l),e.r(8,9,2,1,t.l),e.p(2,6,t.i)}),ri(`bf-lane`,[10,14],(e,t)=>{e.r(4,0,3,4,t.d),e.r(3,0,5,1,t.l),P(e,1,4,8,9,t.m,t.l,t.d),e.r(2,6,6,3,t.i),e.r(3,7,1,1,t.l),e.r(5,7,1,1,t.l),e.r(7,7,1,1,t.l),e.r(0,13,10,1,t.d)}),ri(`bf-tlp`,[14,10],(e,t)=>{P(e,1,2,12,5,t.m,t.l,t.d),e.r(1,2,2,5,t.l),e.r(11,2,2,5,t.l),e.r(6,2,2,5,t.d),e.r(3,7,2,3,t.d),e.r(9,7,2,3,t.d),e.r(2,9,10,1,t.d)})],ai=[ri(`bf-pcieswitch`,[56,40],(e,t)=>{e.r(4,30,4,10,t.d),e.r(48,30,4,10,t.d),e.r(4,35,48,2,t.d),P(e,0,4,56,26,t.m,t.l,t.d),e.r(0,8,3,18,t.l),e.r(53,8,3,18,t.l),e.r(10,6,36,1,t.d);for(let n=0;n<2;n++)for(let r=0;r<7;r++){let i=6+r*7,a=10+n*9;e.r(i,a,5,5,t.l),e.r(i+1,a+1,3,3,t.i),e.p(i+2,a+6,r%2?t.d:t.i)}})],oi={family:`drivers`,wiki:`https://en.wikipedia.org/wiki/PCI_Express`,blurb:j(`layers.bus-fabric.blurb`),palette:`cga4`,form:`serial`,cursor:`underscore`,stackTheme:ni.stackTheme,topicTags:[`hardware`,`networking`,`graph`],library:{own:ii,anchors:ai,borrow:{from:`drivers`,prefix:`bf`,upTo:20},density:4.2,anchorCount:2,far:.35},fog:[16,0,24],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.5,16,(n,r)=>{A(e,0,n,t.w,1,r%2?`#ff55ff`:`#55ffff`)}),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,cy:a,H:o})=>{for(let r=0;r<4;r++){let a=i+14+r*Math.floor((o-36)/4),s=r%2?`#ff55ff`:`#55ffff`;for(let t=0;t<4;t++)E(e,0,a+t*3,n,a+22+t*3,s);let c=w(t*(.38+r%3*.12)+r*.17,1),l=S(c*n),u=S(a+c*22+4);T(e,l-4,u-2,9,5,r%2?`#55ffff`:`#ff55ff`),Dt(e,l+6,u,r%2?`#55ffff`:`#ff55ff`)}for(let t=0;t<44;t++)T(e,r-t,a-44+t,t*2,1,`#000000`),T(e,r-t,a+44-t,t*2,1,`#000000`);for(let t=0;t<2;t++)E(e,r,a-44+t,r+44-t,a,`#55ffff`),E(e,r+44-t,a,r,a+44-t,`#55ffff`),E(e,r,a+44-t,r-44+t,a,`#55ffff`),E(e,r-44+t,a,r,a-44+t,`#55ffff`);for(let t=-1;t<=1;t++)T(e,r-18,a+t*8,36,1,`#55ffff`),T(e,r+t*8,a-18,1,36,`#ff55ff`);for(let t=0;t<3;t++)for(let n=0;n<3;n++)T(e,r-10+n*8,a-10+t*8,4,4,`#55ffff`)}},critters:{motions:[x.Scuttle,x.Zip],count:4,exitLabels:M(`layers.bus-fabric.exit`),draw:({px:e,ink:t,dir:n})=>{let r=n>0?3:0;e(0,0,6,6,`#ff55ff`),e(r,0,3,6,`#ffffff`),e(r,2,1,1,t),e(r+2,2,1,1,t),e(n>0?-2:6,2,2,2,`#ff55ff`)}},sound:{timbre:{wave:`pulse12`,filterHz:2800,q:2,gainScale:.86,reverbWet:.16},root:`D2`,ambienceLevel:.06,drones:F(`D2`,5),critterExit:{freq:520,crush:!1},critterCall:ni.sound.critterCall}},U=`#000000`,W=`#555555`,G=`#aaaaaa`,K=`#ffffff`;function si(e,t,n,r,i){let a=[63,6,91,79,102,109,125,7,127,111,119,124,57,94,121,113][r&15];a&1&&e.r(t,n,3,1,i),a&2&&e.r(t+2,n,1,3,i),a&4&&e.r(t+2,n+2,1,3,i),a&8&&e.r(t,n+4,3,1,i),a&16&&e.r(t,n+2,1,3,i),a&32&&e.r(t,n,1,3,i),a&64&&e.r(t,n+2,3,1,i)}let ci=[b(`fw-drawers`,[[22,12]],e=>{e.r(0,0,22,12,W);for(let t=0;t<2;t++)for(let n=0;n<3;n++)e.r(1+n*7,1+t*5,6,4,U),e.r(3+n*7,3+t*5,2,1,e.h(t*3+n)>.8?K:G)}),b(`fw-cmos`,[[11,11]],e=>{e.disc(5,5,5,G),e.disc(5,5,4,W),e.r(3,5,5,1,K),e.r(5,3,1,5,K),e.r(0,0,2,2,G)}),b(`fw-dipsw`,[[12,8]],e=>{e.r(1,1,10,6,G);for(let t=0;t<4;t++)e.r(2+t*2,2,1,4,U),e.r(2+t*2,e.h(t)>.5?2:4,1,2,K)}),b(`fw-fan`,[[13,13]],e=>{e.r(0,0,13,13,W),e.disc(6,6,5,U);for(let[t,n]of[[1,1],[11,1],[1,11],[11,11]])e.p(t,n,G)},{anim:(e,t,n,r,i)=>{for(let t=0;t<4;t++){let n=i*7+t*C/4;e.l(6,6,6+Math.cos(n)*4,6+Math.sin(n)*4,G)}e.p(6,6,K)}}),b(`fw-capsule`,[[15,11]],e=>{e.r(0,0,15,9,G),e.r(1,1,13,7,W),e.r(2,2,11,5,U),e.r(6,2,3,2,G),e.r(5,4,5,3,K),e.p(7,5,U);for(let t=2;t<13;t+=2)e.r(t,9,1,2,G)}),b(`fw-spiclip`,[[15,13]],e=>{for(let t=1;t<9;t+=2)e.p(3+t,5,G),e.p(3+t,12,G);e.r(3,6,10,6,W),e.r(2,2,12,5,G),e.r(2,2,12,1,K),e.r(6,0,1,2,K),e.r(9,0,1,2,G)}),b(`fw-optrom`,[[19,11]],e=>{e.r(0,0,19,8,W),e.r(1,1,17,6,U),e.r(2,2,6,4,G),e.r(10,2,3,2,W),e.r(14,2,3,3,W);for(let t=1;t<18;t+=2)e.p(t,9,G);e.r(0,8,19,1,G)}),b(`fw-beeper`,[[18,13]],e=>{e.r(0,2,2,10,W),e.r(0,2,1,10,G),e.r(0,11,12,1,G),e.r(2,5,2,3,W),e.disc(7,5,4,W),e.ring(7,5,4,G),e.disc(7,5,2,U),e.p(6,4,K)},{anim:(e,t,n,r,i)=>{if(w(i*.5,1)<.35)for(let t=0;t<3;t++)e.r(12+t*2,4-t,1,3+t*2,t===0?K:G)},noFlip:!0}),b(`fw-reset`,[[11,11]],e=>{e.r(0,0,11,11,W),e.disc(5,5,3,G),e.disc(5,4,3,K),e.r(4,3,3,2,G)}),b(`fw-postcard`,[[17,12]],e=>{e.r(0,0,17,9,W),e.r(1,1,11,7,U);for(let t=1;t<16;t+=2)e.p(t,10,G);e.r(0,9,17,1,G),e.r(13,2,2,2,G)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*1.5)*29+Math.floor(e.h(1)*200)&255;si(e,2,2,a>>4,K),si(e,7,2,a&15,K)},noFlip:!0}),b(`fw-ucode`,[[17,13]],e=>{for(let t=2;t<=14;t+=3)e.r(t,0,2,2,G),e.r(t,11,2,2,G);e.r(0,2,17,9,W),e.r(0,2,17,1,G),e.r(0,5,2,3,U),e.disc(9,6,3,G),e.disc(9,6,2,U)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*2.5)%2==0;e.r(8,5,2,2,a?K:W)},noFlip:!0}),b(`fw-floppy`,[[11,11]],e=>{e.r(0,0,11,11,W),e.r(3,0,5,4,G),e.r(6,1,1,2,U),e.r(2,6,7,5,K),e.r(3,7,5,1,W),e.p(0,10,U)}),b(`fw-bootdial`,[[18,18]],e=>{e.r(1,1,16,16,W),e.r(1,1,16,1,G),e.r(1,1,1,16,G);for(let[t,n]of[[2,2],[15,2],[2,15],[15,15]])e.p(t,n,K);e.disc(9,9,6,U),e.ring(9,9,6,G);for(let[t,n,r]of[[4,4,!0],[13,4,!1],[13,13,!1],[4,13,!1]])e.r(t,n,2,2,r?K:G);e.disc(9,9,3,G),e.l(9,9,5,5,K),e.p(9,9,U)},{noFlip:!0}),b(`fw-dualbios`,[[12,12]],e=>{e.r(1,7,10,4,W),e.r(1,7,10,1,G),e.r(4,5,4,3,G),e.l(6,5,3,1,K),e.r(2,0,2,2,K),e.r(8,1,3,5,G),e.r(8,6,3,1,K),e.r(8,1,1,5,K)}),b(`fw-acpirelay`,[[16,21]],e=>{e.r(2,6,12,12,W),e.r(2,6,12,1,G),e.r(2,6,1,12,G),e.r(4,8,8,7,U);for(let t of[9,11,13])e.r(5,t,6,1,G);e.r(3,5,2,1,G),e.r(11,5,2,1,G),e.r(7,3,2,3,G),e.r(3,18,3,2,K),e.r(10,18,3,2,K)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*.6)%2==0;e.r(1,a?4:2,14,2,K),e.p(8,a?4:2,W)},noFlip:!0}),b(`fw-setupterm`,[[26,30]],e=>{e.r(2,1,22,16,W),e.r(2,1,22,1,G),e.r(2,1,1,16,G),e.r(4,3,18,12,U),e.r(6,5,10,2,K),e.r(6,8,14,1,G),e.r(6,11,8,1,G),e.r(1,17,24,3,G),e.r(1,17,24,1,K);for(let t=0;t<10;t++)e.p(3+t*2,19,U);e.r(6,20,14,6,W),e.r(6,20,1,6,G),e.r(3,26,20,2,G)},{anim:(e,t,n,r,i)=>{Math.floor(i*1.6)%2==0&&e.r(17,5,2,2,U)},noFlip:!0}),b(`fw-pxeboot`,[[12,13]],e=>{e.r(1,3,10,7,W),e.r(1,3,10,1,G),e.r(3,5,6,5,U),e.r(4,6,4,4,G),e.r(5,5,2,1,K),e.p(9,4,K),e.r(0,10,12,2,G)}),b(`fw-tpm`,[[12,12]],e=>{e.box(1,1,10,10,`#000000`,`#aaaaaa`),e.r(4,3,4,2,`#ffffff`),e.r(3,5,6,4,`#555555`),e.p(6,7,`#000000`)}),b(`fw-jtag`,[[16,8]],e=>{e.box(0,0,16,8,`#000000`,`#555555`);for(let t=0;t<5;t++)e.p(3+t*2,2,`#ffffff`),e.p(3+t*2,5,`#aaaaaa`)}),b(`fw-secureboot`,[[14,14]],e=>{e.r(2,0,10,9,`#aaaaaa`),e.r(3,1,8,7,`#000000`),e.r(4,9,6,3,`#aaaaaa`),e.r(6,12,2,2,`#ffffff`),e.r(5,4,4,2,`#ffffff`)})],li=[b(`fw-bigvault`,[[52,52]],e=>{e.r(0,0,52,52,W),e.frame(0,0,52,52,G);for(let[t,n]of[[3,3],[48,3],[3,48],[48,48]])e.r(t,n,1,1,K);e.disc(26,26,21,G),e.disc(26,26,19,W),e.disc(26,26,9,G),e.disc(26,26,7,U);for(let t=0;t<12;t++){let n=t*C/12;e.r(26+S(Math.cos(n)*15)-1,26+S(Math.sin(n)*15)-1,2,2,G)}e.r(44,18,6,4,G),e.r(44,30,6,4,G)},{anim:(e,t,n,r,i)=>{let a=i*.4;for(let t=0;t<3;t++){let n=a+t*C/3;e.l(26,26,26+Math.cos(n)*7,26+Math.sin(n)*7,K)}if(e.r(25,25,3,3,K),i>0){let t=w(i*.35,1);e.ring(26,26,22+S(t*6),t<.5?K:G)}},noFlip:!0}),b(`fw-romcab`,[[40,56]],e=>{e.r(0,0,40,56,W),e.r(0,0,40,1,G),e.r(2,3,36,10,U);for(let t=0;t<4;t++){let n=16+t*9;e.r(2,n,36,8,U);for(let t=1;t<34;t+=3)e.p(3+t,n,G),e.p(3+t,n+7,G);e.r(4,n+1,32,6,W),e.r(4,n+1,32,1,G)}},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*3);for(let t=0;t<8;t++)e.r(4+t*4,6,2,3,(t*5+a)%4==0?K:(t+a)%3?W:G)},noFlip:!0})],ui={family:`firmware`,wiki:`https://en.wikipedia.org/wiki/Firmware`,blurb:j(`layers.firmware.blurb`),palette:`green`,form:`bios`,cursor:`bioscell`,stackTheme:{accent:`#4cd97b`,hi:`#b8ffcf`,tint:`rgba(76, 217, 123, 0.13)`,border:`rgba(76, 217, 123, 0.38)`,anim:`blink`,icon:[`#########`,`#.......#`,`#.#####.#`,`#.# + #.#`,`#.#+++#.#`,`#.# + #.#`,`#.#####.#`,`#.......#`,`#########`]},topicTags:[`hardware`,`security`,`os`],library:{own:ci,anchors:li,density:4.4,anchorCount:2,far:.4},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);Le(e,At(),0,r,t.w,i-r,0,S(t.top*.5)),n(),Ae(e,t,t.bottom-40,t.bottom+14,[[0,`rgba(255,255,255,0)`],[1,`rgba(255,255,255,0.2)`]])},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o})=>{for(let t=i+20;t<a-10;t+=36){T(e,0,t,n,2,`#555555`);for(let r=10;r<n;r+=24)Dt(e,r,t+4,`#aaaaaa`)}let s=S(Math.sin(t*.5)*4);for(let t of[-22,22])T(e,0,o+t-3,n,6,`#555555`),T(e,0,o+t-1,n,2,`#aaaaaa`),T(e,r-78-s,o+t-5,10,10,`#aaaaaa`),T(e,r+68+s,o+t-5,10,10,`#aaaaaa`);D(e,r,o,66,`#555555`),O(e,r,o,66,`#aaaaaa`),D(e,r,o,56,`#000000`),O(e,r,o,56,`#555555`),O(e,r,o,30,`#aaaaaa`);for(let t=0;t<12;t++){let n=t*C/12;T(e,r+Math.cos(n)*60-2,o+Math.sin(n)*60-2,5,5,`#aaaaaa`)}T(e,r+58,o-28,16,56,`#555555`),k(e,r+58,o-28,16,56,`#aaaaaa`),T(e,r+62,o-22,8,12,`#aaaaaa`),T(e,r+62,o+10,8,12,`#aaaaaa`),T(e,r-50,o-7,12,14,`#555555`),k(e,r-50,o-7,12,14,`#aaaaaa`),D(e,r-44,o-2,2,`#000000`),T(e,r-45,o,3,5,`#000000`);let c=t*.25;for(let t=0;t<4;t++){let n=c+t*C/4;E(e,r,o,r+Math.cos(n)*28,o+Math.sin(n)*28,`#ffffff`)}D(e,r,o,6,`#ffffff`)},detail:({ctx:e,t,W:n,top:r,bot:i,lamps:a})=>{for(let a of[14,n-22])for(let n=r+8;n<i-8;n+=8){let r=v(Math.floor(t*2)+n*3+a)>.5;T(e,a,n,3,5,r?`#aaaaaa`:`#555555`),T(e,a+4,n+1,2,3,r?`#555555`:`#aaaaaa`)}a(r+4,12,`#ffffff`,`#555555`,2)}},ambient:e=>{let{ctx:t,W:n,H:r,t:i,col:a,i:o,s1:s,s2:c,s3:l}=e,u=Math.round(s*n+Math.sin(i*.8+o)*3),d=Math.round((c*r+i*(5+l*6))%r);t.globalAlpha=.45,t.fillStyle=a(`#8cff9c`),t.fillRect(u,d,1,1),Mt(e,u,d,5,`#8cff9c`)},critters:{motions:[x.Float],count:3,exitLabels:M(`layers.firmware.exit`),draw:({px:e,t,phase:n})=>{let r=Math.floor(t*2+n)%2==0;e(1,0,5,1,`#8cff9c`),e(0,1,7,4,`#1ea046`),e(2,2,3,2,r?`#ffffff`:`#0a461e`),e(1,5,5,1,`#8cff9c`)}},sound:{timbre:{wave:`square`,filterHz:4200,q:1,gainScale:.84,reverbWet:.1},root:`C2`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:160,gain:.4},{interval:12,wave:`sine`,filterHz:400,gain:.1}],critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.noiseBurst({at:t,dur:.012,type:`highpass`,filterHz:3200,gain:.16,pan:n,reverb:0}),e.voice({freq:1e3,at:t+.012,dur:.045,wave:`square`,gain:.18,pan:n,reverb:.1})},artifact:(e,t,n)=>{Math.random()>.4?e.voice({freq:1e3,at:t,dur:.038,wave:`square`,gain:.06,pan:n,reverb:.1}):e.noiseBurst({at:t,dur:.014,type:`highpass`,filterHz:3200,gain:.07,pan:n,reverb:0})},cross:(e,t)=>{e.noiseBurst({at:t,dur:.018,type:`highpass`,filterHz:3e3,gain:.22,reverb:0}),e.voice({freq:1e3,at:t+.015,dur:.15,wave:`square`,gain:.34,attack:.002,reverb:.15})}}};function di(e,t,n,r,i,a){e.r(t,n,r,i,U);for(let o=0;o+1<r;o+=2){let s=a?r-2-o:o,c=1+S((i-3)*e.h(s));e.r(t+o,n+i-c,1,c,W)}e.r(a?t+r-5:t+1,n+1,4,2,G)}let fi=[b(`r1-bubble`,[[15,15]],e=>{e.ring(7,7,7,G),e.disc(7,7,6,U);for(let t=2;t<13;t+=2){let n=1+S(e.h(t)*4);e.r(t,11-n,1,n,W)}e.r(2,11,11,1,W),e.r(4,3,2,1,K)}),b(`r1-vmcs`,[[18,13]],e=>{e.disc(5,6,5,G),e.r(3,4,2,2,U),e.r(6,4,2,2,U),e.r(3,8,5,1,U),e.disc(12,6,5,W),e.ring(12,6,5,K),e.r(10,4,2,2,K),e.r(13,4,2,2,K),e.r(10,8,5,1,K)}),b(`r1-trapdoor`,[[15,10]],e=>{e.r(0,6,15,4,W),e.r(0,6,15,1,G),e.r(3,7,9,3,U)},{anim:(e,t,n,r,i)=>{let a=w(i*.5,1),o=a<.2?a/.2:a<.6?1:Math.max(0,1-(a-.6)/.2),s=7-S(o*6);e.l(3,7,11,s,K),e.l(3,8,11,s+1,G)},noFlip:!0}),b(`r1-shadowpage`,[[17,11]],e=>{e.l(0,5,5,1,K),e.l(5,1,11,1,K),e.l(11,1,16,5,K),e.l(0,5,5,9,G),e.l(5,9,11,9,G),e.l(11,9,16,5,G),e.disc(8,5,3,W),e.ring(8,5,3,G)},{anim:(e,t,n,r,i)=>{let a=S(Math.sin(i*1.1)*2);e.r(7+a,4,2,2,K)},noFlip:!0}),b(`r1-dolls`,[[19,14]],e=>{e.r(0,13,19,1,K);for(let[t,n]of[[9,G],[6,W],[3,K]])for(let r=-t;r<=0;r++){let i=Math.floor(Math.sqrt(t*t-r*r));e.p(9-i,12+r,n),e.p(9+i,12+r,n)}e.r(8,10,3,3,K)}),b(`r1-mempress`,[[13,14]],e=>{e.r(1,0,11,2,G),e.r(1,12,11,2,G),e.r(5,11,3,1,W)},{anim:(e,t,n,r,i)=>{let a=S((Math.sin(i*1.4)*.5+.5)*3),o=2+a,s=11-a;e.r(2,o,9,Math.max(2,s-o),W),e.r(3,o+1,7,Math.max(1,s-o-2),U),e.r(4,Math.floor((o+s-1)/2),5,1,K),e.r(1,o,11,1,K)},noFlip:!0}),b(`r1-migrate`,[[26,20]],e=>{e.r(1,1,24,2,G),e.r(1,1,24,1,K),e.r(10,0,6,4,G),e.r(12,4,2,3,W),e.r(8,7,10,8,G),e.r(8,7,10,1,K),di(e,10,9,6,4,!1);for(let t of[1,19])e.r(t,12,6,7,W),e.r(t,12,6,1,G);e.r(0,19,26,1,G)},{anim:(e,t,n,r,i)=>{Math.floor(i*2)%2==0&&e.p(16,14,K)}}),b(`r1-snapshot`,[[13,11]],e=>{e.r(0,2,13,9,W),e.r(1,2,11,1,G),e.r(2,0,4,2,W),e.disc(6,6,3,G),e.disc(6,6,2,U),e.p(5,5,K)},{anim:(e,t,n,r,i)=>{w(i*.4,1)>.06||(e.r(9,3,3,2,K),e.glow(10,4,8,`rgba(255,255,255,0.5)`))}}),b(`r1-hypercall`,[[15,13]],e=>{e.r(0,6,15,2,G),e.r(5,6,5,2,U),e.frame(2,0,11,5,W),e.frame(2,9,11,4,W)},{anim:(e,t,n,r,i)=>{let a=w(i*1.1,1),o=2+S(a*8);e.r(6,o,3,2,K),o>=5&&o<=7&&(e.p(4,6,K),e.p(10,6,K))},noFlip:!0}),b(`r1-vswitch`,[[19,9]],e=>{e.r(0,3,19,6,W),e.r(0,3,19,1,G);for(let t=0;t<5;t++)e.r(1+t*4,5,2,2,U);for(let t=0;t<5;t++)e.r(1+t*4,0,1,3,W)},{anim:(e,t,n,r,i)=>{for(let t=0;t<5;t++)(Math.floor(i*5)+t*3)%4==0&&e.p(2+t*4,5,K)}}),b(`r1-iommu`,[[13,15]],e=>{e.r(0,2,3,13,W),e.r(10,2,3,13,W),e.r(0,0,13,3,G),e.r(3,3,7,12,U);for(let t=4;t<15;t+=3)e.r(4,t,5,1,W);e.p(6,1,K)}),b(`r1-paravirt`,[[34,22]],e=>{e.r(0,16,34,4,W),e.r(0,16,34,1,G),e.r(2,20,3,1,W),e.r(29,20,3,1,W);for(let t of[2,23])e.r(t,5,9,11,W),e.r(t,5,9,1,G),e.r(t,5,1,11,G),e.r(t+2,8,5,3,U),e.p(t+3,9,K);e.r(11,11,12,3,U),e.r(11,10,12,1,G);for(let t=12;t<22;t+=3)e.p(t,12,W)},{anim:(e,t,n,r,i)=>{let a=12+S(w(i*5,8));e.r(a,8,5,3,K)},noFlip:!0}),b(`r1-ept`,[[18,19]],e=>{e.r(1,2,16,12,W),e.r(1,2,16,1,G),e.r(3,4,12,8,U);for(let[t,n]of[[6,!1],[11,!0]]){e.disc(t,8,3,G),e.disc(t,8,1,U);let r=n?[[-2,-2],[2,-2],[-2,2],[2,2]]:[[0,-3],[0,3],[-3,0],[3,0]];for(let[n,i]of r)e.p(t+n,8+i,K)}e.r(6,14,6,3,W),e.r(3,17,12,1,G)}),b(`r1-sr-iov`,[[20,22]],e=>{e.r(5,19,10,2,G),e.r(8,10,4,9,W),e.r(8,10,1,9,G),e.r(1,7,18,4,W),e.r(1,7,18,1,G);for(let t of[2,6,11,15])e.r(t,3,3,4,W),e.r(t,2,3,1,K)}),b(`r1-postedirq`,[[20,18]],e=>{e.r(8,0,4,1,G),e.r(1,1,18,14,W),e.r(1,1,18,1,G),e.r(1,1,1,14,G);for(let t of[3,8,13])t===8?(e.r(t,4,4,6,U),e.r(t,4,4,3,K),e.r(t,7,4,3,G)):(e.r(t,4,4,6,G),e.p(t+1,6,U));e.r(3,12,14,2,U),e.r(3,15,3,2,W),e.r(14,15,3,2,W)},{noFlip:!0}),b(`r1-vcpu`,[[10,13]],e=>{e.r(2,1,7,8,W);for(let t of[2,4,6,8])e.r(t,1,1,7,K);e.r(0,9,10,3,G),e.r(0,9,10,1,K),e.r(4,9,2,1,U)}),b(`r1-stealmeter`,[[12,16]],e=>{e.r(5,9,2,5,W),e.r(2,14,8,1,G),e.disc(6,5,5,W),e.ring(6,5,5,G),e.disc(6,5,4,U);for(let t=0;t<5;t++){let n=Math.PI+t*Math.PI/4;e.p(6+S(Math.cos(n)*3),5+S(Math.sin(n)*3),G)}e.r(6,6,1,1,K)},{anim:(e,t,n,r,i)=>{let a=Math.PI*1.25+(Math.sin(i*1.2)*.5+.5)*Math.PI*.5;e.l(6,6,6+Math.cos(a)*3,6+Math.sin(a)*3,K)},noFlip:!0}),b(`r1-msrdial`,[[12,14]],e=>{e.r(3,9,6,3,W),e.r(3,9,6,1,G),e.r(1,12,10,1,G),e.disc(6,5,5,W),e.ring(6,5,5,G);for(let t=0;t<8;t++){let n=t*C/8;e.p(6+S(Math.cos(n)*4),5+S(Math.sin(n)*4),G)}e.disc(6,5,2,G),e.l(6,5,6,1,K)}),b(`r1-eptfault`,[[12,15]],e=>{e.r(1,1,10,8,W),e.r(1,1,10,1,G),e.r(1,1,1,8,G),e.r(4,3,5,4,U),e.r(7,3,2,3,K),e.r(5,9,2,4,W),e.r(3,13,6,1,G)}),b(`r1-vmxon`,[[12,14]],e=>{e.r(1,1,10,9,W),e.r(1,1,10,1,G),e.r(1,1,1,9,G),e.disc(6,5,3,G),e.disc(6,5,1,U),e.l(6,5,9,2,K),e.r(9,1,2,2,K),e.r(4,10,4,2,W),e.r(2,12,8,1,G)})],pi=[b(`r1-mirrorgate`,[[62,42]],e=>{for(let t=0;t<2;t++){let n=t*33;e.r(n,0,29,36,W),e.r(n,0,29,1,K),di(e,n+2,2,25,30,t===1),e.r(n+12,36,5,4,W),e.r(n+8,40,13,2,G)}for(let t=0;t<42;t+=2)e.p(31,t,G)},{anim:(e,t,n,r,i)=>{Math.floor(i*1.6)%2==0&&(e.r(10,18,2,4,K),e.r(50,18,2,4,K));let a=w(i*6,36);e.r(2,2+a,25,1,W),e.r(35,2+a,25,1,W)},noFlip:!0}),b(`r1-portal`,[[46,38]],e=>{e.r(0,0,46,8,G),e.r(0,0,46,1,K),e.r(19,0,8,3,K);for(let t of[0,38]){e.r(t,8,8,30,W),e.r(t,8,1,30,G);for(let n=10;n<34;n+=6)e.p(t+4,n,K)}e.r(8,8,30,26,U),e.frame(11,11,24,20,W),e.frame(15,15,16,12,W),e.r(4,34,38,4,G),e.r(4,34,38,1,K);for(let t=6;t<40;t+=4)e.r(t,36,2,1,U)},{anim:(e,t,n,r,i)=>{let a=w(i*.35,1)*4,o=30-a*7,s=26-a*5;e.frame(S((46-o)/2),S(8+(26-s)/2),S(o),S(s),K)},noFlip:!0})],mi={family:`ring-1`,wiki:`https://en.wikipedia.org/wiki/Hypervisor`,blurb:j(`layers.ring-1.blurb`),palette:`ice`,form:`hyper`,cursor:`bit`,stackTheme:{accent:`#3c82c8`,hi:`#bae6ff`,tint:`rgba(60, 130, 200, 0.13)`,border:`rgba(60, 130, 200, 0.36)`,anim:`pulse`,icon:[`#### ####`,`#  # #  #`,`# +# #+ #`,`#  # #  #`,`#### ####`,`  .   .  `,`#########`,`# +   + #`,`#########`]},topicTags:[`hardware`,`security`,`os`],library:{own:fi,anchors:pi,density:4.2,anchorCount:2,far:.4},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o,H:s})=>{let c=[`#aaaaaa`,`#555555`,`#aaaaaa`,`#555555`,`#aaaaaa`,`#555555`,`#555555`];for(let t=0;t<7;t++){let i=1-t*.13,a=Math.max(24,S((n-16)*i)),l=Math.max(20,S((s-20)*i));k(e,r-S(a/2),o-S(l/2),a,l,c[t])}E(e,8,i+10,r-14,o-10,`#555555`),E(e,n-8,i+10,r+14,o-10,`#555555`),E(e,8,a-10,r-14,o+10,`#555555`),E(e,n-8,a-10,r+14,o+10,`#555555`);let l=Math.min(44,S(n*.13)),u=Math.min(82,S(s*.44));for(let t of[-1,1]){let n=t<0?r-26-l:r+26,i=o-S(u/2);T(e,n,i,l,u,`#000000`),k(e,n,i,l,u,`#aaaaaa`),T(e,n+1,i+1,l-2,4,`#555555`);for(let r=i+7;r+6<=i+u-3;r+=8)T(e,n+3,r,l-6,6,`#555555`),T(e,n+3,r,l-6,1,`#aaaaaa`),T(e,t<0?n+6:n+l-6-12,r+2,12,2,`#000000`),T(e,t<0?n+l-8:n+6,r+2,2,2,v(r*7+3)>.35?`#aaaaaa`:`#000000`);T(e,n+2,i+u,4,2,`#555555`),T(e,n+l-6,i+u,4,2,`#555555`)}D(e,r,o,14,`#000000`),O(e,r,o,14,`#aaaaaa`),O(e,r,o,11,`#555555`);let d=r+S(Math.sin(t*.5)*4);D(e,d,o,5,`#555555`),D(e,d,o,2,`#aaaaaa`);for(let t=i+10;t<a-10;t+=6)Math.abs(t-o)>16&&T(e,r,t,1,3,`#555555`)}},seam:(e,t,n)=>{Oe(e,0,t-1,n.w,1,`#aaaaaa`),Oe(e,0,t,n.w,1,`#ffffff`),Oe(e,0,t+1,n.w,1,`#555555`);for(let r=0;r<n.w;r+=23)Oe(e,r,t+3,6,1,`#555555`)},ambient:ui.ambient,critters:{motions:[x.Mirror],count:2,exitLabels:M(`layers.ring-1.exit`),draw:({px:e,mirror:t})=>{t(),e(0,1,6,4,`#1ea046`),e(1,0,4,6,`#8cff9c`),e(2,2,2,1,`#ffffff`)}},sound:{timbre:{wave:`pulse25`,filterHz:1500,q:2.4,gainScale:.82,reverbWet:.32},root:`G1`,ambienceLevel:.06,drones:[{interval:0,wave:`triangle`,filterHz:200,gain:.42},{interval:0,cents:31,wave:`triangle`,filterHz:200,gain:.42},{interval:24,wave:`sine`,filterHz:500,gain:.08}],critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.fmVoice({carrierHz:440,modRatio:2,modIndex:110,at:t,dur:.16,gain:.18,pan:n,toPan:-n,swell:!0}),e.fmVoice({carrierHz:447,modRatio:2,modIndex:110,at:t+.04,dur:.16,gain:.16,pan:-n,toPan:n,swell:!0})},artifact:(e,t)=>{e.fmVoice({carrierHz:440,modRatio:2,modIndex:90,at:t,dur:.12,gain:.06,pan:-.65,swell:!0}),e.fmVoice({carrierHz:447,modRatio:2,modIndex:90,at:t+.09,dur:.12,gain:.05,pan:.65,swell:!0})},cross:(e,t)=>{e.fmVoice({carrierHz:440,modRatio:2,modIndex:140,at:t,dur:.32,gain:.24,pan:-.6,toPan:.6,swell:!0}),e.fmVoice({carrierHz:448,modRatio:2,modIndex:140,at:t+.03,dur:.32,gain:.24,pan:.6,toPan:-.6,swell:!0})}}},hi=[b(`vmm-ghostcard`,[[22,12]],e=>{e.frame(0,0,22,9,`#aaaaaa`),e.frame(3,2,8,5,`#555555`);for(let t=2;t<20;t+=3)e.r(t,9,1,3,`#aaaaaa`)}),vn(`vmm-balloon`,[16,24],(e,t)=>{e.r(4,0,8,2,t.m),e.r(7,2,2,3,t.m);for(let n=5;n<15;n+=2)e.r(3+(n%4?0:1),n,10-(n%4?0:2),1,t.m),e.r(2,n+1,12,1,t.d);P(e,2,15,12,5,t.d,t.m,t.i),e.disc(8,17,2,t.l),e.p(8,17,t.i),P(e,0,21,16,3,t.d,t.m,t.i)}),vn(`vmm-virtio`,[34,20],(e,t)=>{P(e,1,12,32,3,t.m,t.l,t.d),e.r(2,15,3,5,t.d),e.r(29,15,3,5,t.d),e.r(16,15,3,5,t.d),e.disc(5,8,4,t.d),e.disc(28,8,4,t.d),e.disc(5,8,1,t.l),e.disc(28,8,1,t.l),e.r(5,4,24,2,t.m);for(let n=6;n<28;n+=3)e.p(n,4,t.l);e.r(5,12,24,1,t.m),P(e,8,0,8,4,t.l,t.l,t.d),P(e,19,0,8,4,t.l,t.l,t.d),e.r(9,1,6,2,t.m),e.r(20,1,6,2,t.m)}),vn(`vmm-ovmf`,[10,12],(e,t)=>{P(e,1,3,8,9,t.d,t.m,t.i);for(let n of[2,4,6])e.r(n,0,1,3,t.m);e.r(2,0,6,1,t.m),e.r(3,5,4,3,t.l),e.r(0,11,10,1,t.d)}),vn(`vmm-vfio`,[18,16],(e,t)=>{P(e,2,12,14,4,t.d,t.m,t.i),P(e,6,2,6,11,t.d,t.m,t.i),P(e,4,3,2,9,t.m,t.l,t.d),P(e,12,3,2,9,t.m,t.l,t.d),e.p(8,4,t.l),e.p(9,10,t.l),e.r(0,6,18,3,t.m),e.r(0,6,18,1,t.l)}),vn(`vmm-snapshot`,[14,14],(e,t)=>{e.l(5,9,3,13,t.d),e.l(9,9,11,13,t.d),e.r(7,9,1,5,t.d),P(e,1,2,12,7,t.m,t.l,t.d),e.disc(5,5,2,t.i),e.p(4,4,t.l),e.r(9,3,2,1,t.l),e.r(9,9,4,4,t.l),e.r(10,10,2,2,t.d)}),vn(`vmm-serial`,[12,12],(e,t)=>{e.r(2,9,8,3,t.d),e.r(1,3,10,3,t.m),e.r(2,6,8,1,t.m),e.r(3,7,6,1,t.m),e.r(1,3,10,1,t.l);for(let n of[3,5,7,9])e.p(n,4,t.i);for(let n of[4,6,8])e.p(n,6,t.i);e.r(0,2,2,3,t.l),e.r(10,2,2,3,t.l)}),vn(`vmm-watchdog`,[12,12],(e,t)=>{P(e,0,8,12,3,t.d,t.m,t.i),e.r(4,1,4,1,t.l),e.r(3,2,6,1,t.m),e.r(2,3,8,2,t.m),e.r(1,5,10,3,t.m),e.r(2,2,1,5,t.l),e.r(10,8,2,1,t.l),e.p(11,7,t.l)})],gi=[vn(`vmm-qemu`,[50,38],(e,t)=>{P(e,1,0,48,24,t.m,t.l,t.d);for(let n of[4,26]){e.r(n,3,20,17,t.i),P(e,n+1,4,18,15,t.d,t.m,t.i);for(let r=6;r<12;r+=2)e.r(n+3,r,12,1,t.i);e.r(n+16,11,1,4,t.l)}P(e,0,24,50,4,t.m,t.l,t.d),e.r(5,25,40,2,t.d);for(let n=6;n<44;n+=4)e.p(n,25,t.l);e.r(19,22,12,2,t.l),P(e,2,28,46,6,t.d,t.m,t.i);for(let n of[3,16,30,43])e.r(n,34,4,4,t.d)})],_i={family:`ring-1`,wiki:`https://en.wikipedia.org/wiki/Virtual_machine`,blurb:j(`layers.vmm.blurb`),palette:`sodium`,form:`hyper`,cursor:`bit`,stackTheme:{...mi.stackTheme,accent:`#c4a020`,hi:`#fff096`,tint:`rgba(196, 160, 32, 0.13)`,border:`rgba(196, 160, 32, 0.36)`},topicTags:[`os`,`security`,`hardware`],library:{own:hi,anchors:gi,borrow:{from:`ring-1`,prefix:`vmm`,upTo:20},density:4,anchorCount:2,far:.35},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.4,20,n=>A(e,0,n,t.w,1,`#555555`)),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o,H:s})=>{for(let t=0;t<3;t++){let i=Math.max(24,S((n-16)*(1-t*.12))),a=Math.max(20,S((s-16)*(1-t*.12)));k(e,r-S(i/2),o-S(a/2),i,a,t===1?`#aaaaaa`:`#555555`)}let c=i+16,l=Math.min(S(n*.36),130);T(e,r-l,c,l*2,4,`#555555`),T(e,r-l,c,l*2,1,`#aaaaaa`),T(e,r-2,i+6,4,10,`#555555`),D(e,r,c+2,8,`#000000`),O(e,r,c+2,8,`#aaaaaa`),D(e,r,c+4,3,`#555555`);let u=(t,n,r,i)=>{T(e,t,n,r,i,`#000000`),k(e,t,n,r,i,`#aaaaaa`),T(e,t+1,n+1,r-2,3,`#555555`);for(let a=n+6;a+5<=n+i-3;a+=7)T(e,t+3,a,r-6,5,`#555555`),T(e,t+3,a,r-6,1,`#aaaaaa`),T(e,t+5,a+2,Math.max(4,r-16),1,`#000000`),T(e,t+r-7,a+2,2,2,`#aaaaaa`)};[{at:-.62,w:30,h:Math.min(58,S(s*.34)),y:o-4},{at:0,w:40,h:Math.min(76,S(s*.42)),y:o-14},{at:.62,w:30,h:Math.min(58,S(s*.34)),y:o-4}].forEach((n,i)=>{let a=S(Math.sin(t*.4+i*2.1)*3),o=r+S(l*n.at)-S(n.w/2)+a,s=r+S(l*n.at);E(e,s-(i===1?12:6),c+4,o+2,n.y,`#555555`),E(e,s+(i===1?12:6),c+4,o+n.w-3,n.y,`#555555`),u(o,n.y,n.w,n.h)}),T(e,8,a-10,n-16,1,`#555555`)}},critters:{motions:[x.Mirror,x.Perch],count:2,exitLabels:M(`layers.vmm.exit`),draw:({px:e,ink:t,t:n,phase:r,mirror:i})=>{i();let a=Math.floor(n*10+r)%2==0;e(2,0,2,1,`#8cff9c`),e(1,1,4,5,`#1ea046`),e(0,2,6,3,`#1ea046`),e(1,2,4,1,`#8cff9c`),e(1,2,1,1,t),e(4,2,1,1,t),e(-2,a?0:2,2,3,`#8cff9c`),e(6,a?0:2,2,3,`#8cff9c`)}},sound:{timbre:{wave:`pulse25`,filterHz:1500,q:2.4,gainScale:.82,reverbWet:.32},root:`Bb1`,ambienceLevel:.06,drones:F(`Bb1`,5),critterExit:{freq:520,crush:!1},critterCall:mi.sound.critterCall}},vi=[vn(`ept-walker`,[16,14],(e,t)=>{for(let n=0;n<4;n++)P(e,n*4,11-n*3,4,3+n*3,t.m,t.l,t.d);e.r(1,8,3,3,t.l),e.p(2,7,t.d)}),vn(`ept-pigeonhole`,[18,22],(e,t)=>{P(e,1,0,16,19,t.d,t.m,t.i);for(let n=0;n<2;n++)for(let r=0;r<3;r++)e.r(3+r*5,2+n*8,4,6,t.i);e.r(13,12,3,3,t.l),e.r(13,12,3,1,t.h),e.r(2,19,3,3,t.d),e.r(13,19,3,3,t.d)}),vn(`ept-switchstand`,[18,30],(e,t)=>{P(e,1,26,16,3,t.d,t.m,t.i),e.r(8,10,3,16,t.d),e.r(8,10,1,16,t.m),P(e,3,2,12,8,t.m,t.l,t.d);for(let n of[4,6,8])e.r(5,n,8,1,t.i);e.l(9,24,14,15,t.m),e.disc(14,14,2,t.l),e.p(14,14,t.d)}),vn(`ept-canister`,[12,12],(e,t)=>{P(e,1,2,10,6,t.m,t.l,t.d),e.r(1,2,1,6,t.l),e.r(10,2,1,6,t.d),e.r(5,2,2,6,t.l),e.r(2,8,2,3,t.d),e.r(8,8,2,3,t.d),e.r(1,10,10,1,t.d)}),vn(`ept-fault-reel`,[12,12],(e,t)=>{P(e,0,0,12,6,t.d,t.m,t.i),e.disc(3,3,2,t.m),e.disc(9,3,2,t.m),e.p(3,3,t.i),e.p(9,3,t.i),e.r(5,6,3,6,t.l),e.p(5,8,t.i),e.p(7,10,t.i)}),vn(`ept-tlb-stamp`,[12,12],(e,t)=>{P(e,0,8,12,4,t.d,t.m,t.i),e.r(2,8,8,2,t.l),e.r(5,0,3,3,t.m),e.r(6,3,1,3,t.m),P(e,3,6,7,3,t.m,t.l,t.d)}),vn(`ept-root-plaque`,[18,18],(e,t)=>{P(e,0,0,18,18,t.d,t.m,t.i);for(let[n,r]of[[2,2],[15,2],[2,15],[15,15]])e.p(n,r,t.l);e.disc(9,7,2,t.l),e.r(8,9,2,6,t.l),e.p(9,7,t.i)})],yi=[vn(`ept-matrix`,[50,40],(e,t)=>{for(let n of[0,35]){P(e,n,3,15,37,t.m,t.l,t.d);for(let r of[10,18,26])e.r(n+5,r,4,5,t.i);e.r(n+5,0,5,3,t.l),e.r(n,1,3,2,t.m),e.r(n+12,1,3,2,t.m)}e.r(15,13,20,27,t.i),P(e,15,11,20,3,t.m,t.l,t.d),e.r(15,8,20,1,t.d);for(let n of[16,24,33])e.r(n,8,1,3,t.d),e.p(n,7,t.l)})],bi={family:`ring-1`,wiki:`https://en.wikipedia.org/wiki/Second_Level_Address_Translation`,blurb:j(`layers.ept.blurb`),palette:`teal`,form:`hyper`,cursor:`bit`,stackTheme:{...mi.stackTheme,accent:`#1c9c8e`,hi:`#a0fcec`,tint:`rgba(28, 156, 142, 0.13)`,border:`rgba(28, 156, 142, 0.36)`},topicTags:[`os`,`hardware`,`dsa`],library:{own:vi,anchors:yi,borrow:{from:`ring-1`,prefix:`ept`,upTo:20},density:4,anchorCount:2,far:.35},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`);for(let n=16;n<t.w;n+=32)A(e,n,r,1,i-r,`#555555`);ke(t,.5,24,n=>A(e,0,n,t.w,1,`#555555`)),n()},setpiece:{base:({ctx:e,W:t,cx:n,top:r,bot:i,cy:a,H:o})=>{for(let r=0;r<3;r++){let i=Math.max(24,S((t-16)*(1-r*.1))),s=Math.max(20,S((o-16)*(1-r*.1)));k(e,n-S(i/2),a-S(s/2),i,s,`#555555`)}let s=Math.max(12,Math.floor(Math.min(t-44,240)/8)),c=n-S(8*s/2),l=(t,n)=>{for(let r=0;r<5;r++){let i=((n?4-r:r)-2)*5;for(let a=0;a<8;a++){let o=c+a*s+i,l=(r+a)%2==0;n?T(e,o,t+r*6,s-1,5,l?`#555555`:`#000000`):(T(e,o,t+r*6,s-1,5,l?`#555555`:`#000000`),k(e,o,t+r*6,s,6,`#aaaaaa`))}}},u=r+16,d=i-46;l(u,!1),l(d,!0);let f=[0,1,2].map(e=>S(t*(.22+e*.28)));for(let t of f)T(e,t-1,u+30,3,Math.max(12,d-(u+30)),`#555555`);T(e,8,a+3,t-16,1,`#aaaaaa`),T(e,8,a+4,t-16,1,`#555555`);for(let t of f)O(e,t,a,11,`#aaaaaa`),O(e,t,a,9,`#555555`),T(e,t-5,a-2,11,8,`#000000`),k(e,t-5,a-2,11,8,`#aaaaaa`),T(e,t-3,a-6,7,4,`#aaaaaa`),T(e,t-1,a-4,3,2,`#000000`),T(e,t,a+1,1,3,`#aaaaaa`)}},critters:{motions:[x.Grid,x.Mirror],count:2,exitLabels:M(`layers.ept.exit`),draw:({px:e,ink:t,t:n,phase:r,perched:i,mirror:a})=>{a();let o=i?0:Math.floor(n*6+r)%2;e(1,0,2,1,`#8cff9c`),e(4,0,2,1,`#8cff9c`),e(0,1,7,4,`#8cff9c`),e(1,5,5,1,`#8cff9c`),e(2,2,1,1,t),e(4,2,1,1,t),e(3,3,1,2,`#1ea046`),e(1+o,6,1,1,`#1ea046`),e(5-o,6,1,1,`#1ea046`)}},sound:{timbre:{wave:`pulse25`,filterHz:1500,q:2.4,gainScale:.82,reverbWet:.32},root:`F1`,ambienceLevel:.06,drones:F(`F1`,3),critterExit:{freq:520,crush:!1},critterCall:mi.sound.critterCall}},xi=`#000000`,q=`#404040`,J=`#808080`,Y=`#c0c0c0`,X=`#ffffff`,Si=[[`kkkkkkk`,`kdddddk`,`kwwwwwk`,`kwsswwk`,`kwwwwwk`,`kkkkkkk`],[`kkkk`,`kdgk`,`kdwk`,`kdgk`,`kkkk`],[` k k `,`kgggk`,`kgkgk`,`kgggk`,` k k `],[` kk `,`kwwk`,`kwwk`,`kwwk`,` kk `],[`k    `,`wk   `,`wgk  `,`wggk `,`kkkkk`],[`k k k`,`kkkkk`,`kdwdk`,`kkkkk`,`k k k`]],Ci={k:q,w:X,g:Y,d:J,s:q};function wi(e,t,n,r){for(let i=0;i<r;i++)e.p(t,n+i,i>r/2?J:q)}let Ti=[b(`r2-clock`,[[13,13]],e=>{e.disc(6,6,6,J),e.disc(6,6,5,q);for(let t=0;t<4;t++)e.p(6+S(Math.cos(t*C/4)*4),6+S(Math.sin(t*C/4)*4),Y);let t=e.h(0)*C;e.l(6,6,6+Math.cos(t)*3,6+Math.sin(t)*3,Y),e.l(6,6,6+Math.cos(t*7)*4,6+Math.sin(t*7)*4,X)}),b(`r2-hourglass`,[[9,13]],e=>{e.r(0,0,9,1,Y),e.r(0,12,9,1,Y),e.l(1,1,7,11,J),e.l(7,1,1,11,J),e.r(2,2,5,2,Y),e.p(4,6,X),e.p(4,8,Y),e.r(3,10,3,2,Y)}),b(`r2-ghostgear`,[[17,13]],e=>{for(let t=0;t<3;t++){let n=4+t*4,r=t===2?Y:q;e.ring(n,6,4,r)}e.disc(12,6,3,J),e.p(12,6,xi);for(let t=0;t<6;t++)e.p(12+S(Math.cos(t*C/6)*4),6+S(Math.sin(t*C/6)*4),Y)}),b(`r2-safe`,[[13,13]],e=>{e.r(0,0,13,12,J),e.r(1,1,11,10,q),e.disc(6,6,3,Y),e.p(6,6,xi),e.r(10,4,1,4,Y),e.r(1,12,2,1,J),e.r(10,12,2,1,J)}),b(`r2-metronome`,[[11,14]],e=>{e.r(4,2,3,3,q),e.r(3,5,5,7,q),e.r(1,12,9,2,J),e.l(2,12,4,1,J),e.l(8,12,6,1,J),e.r(4,1,3,1,Y),e.l(5,11,9,3,X),e.r(7,4,2,2,Y)}),b(`r2-cracks`,[[15,17]],e=>{e.ring(7,2,2,Y),e.r(6,4,3,1,J),e.disc(7,10,6,Y),e.disc(7,10,5,xi),e.l(7,10,12,6,J),e.l(7,10,11,14,q),e.r(7,6,1,4,X),e.r(7,10,4,1,Y)}),b(`r2-hook`,[[8,17]],e=>{for(let t=1;t<10;t+=2)e.r(4,t,1,1,J);for(let t=2;t<10;t+=2)e.r(3,t,3,1,q);e.r(4,10,1,4,Y),e.r(2,14,5,1,Y),e.r(2,12,1,2,Y),e.p(1,12,Y)}),b(`r2-stopwatch`,[[11,13]],e=>{e.r(4,0,3,1,Y),e.r(5,1,1,1,J),e.disc(5,7,5,Y),e.disc(5,7,4,xi),e.r(5,3,1,4,X),e.p(4,7,J)}),b(`r2-domino`,[[15,13]],e=>{e.r(0,12,15,1,q),e.r(0,4,3,8,Y),e.l(5,11,9,3,Y),e.l(6,11,10,3,Y),e.l(7,11,11,3,J),e.r(12,9,3,3,J),e.p(1,6,xi),e.p(1,9,xi)}),b(`r2-coin`,[[11,15]],e=>{e.p(5,0,q),e.p(5,1,J),e.disc(5,6,4,Y),e.ring(5,6,3,J),e.r(4,4,1,4,X),e.r(1,10,9,3,J),e.r(1,10,9,1,Y),e.r(3,10,5,1,xi),e.r(0,13,11,2,q),e.r(0,13,11,1,J)}),b(`r2-pause`,[[15,15]],e=>{e.p(7,1,X),e.r(6,2,3,2,Y),e.r(5,4,5,3,Y),e.r(6,7,3,1,J),e.p(6,4,X),e.r(2,13,11,2,J),e.l(4,13,2,9,Y),e.l(10,13,12,9,Y),e.p(2,8,X),e.p(12,8,X),e.p(7,10,Y)}),b(`r2-tseg-fence`,[[24,18]],e=>{e.r(0,15,24,2,q),e.r(0,15,24,1,J);for(let t of[2,10,18])e.r(t,3,3,12,J),e.r(t,3,1,12,Y),e.p(t+1,1,Y),e.p(t+1,2,J);e.r(0,7,24,2,Y),e.r(0,7,24,1,X),e.r(9,5,6,6,q),e.r(10,6,4,4,J),e.p(12,8,X)}),b(`r2-smi-latch`,[[12,12]],e=>{e.r(1,1,10,10,J),e.r(1,1,10,1,Y),e.r(1,1,1,10,Y),e.r(9,4,2,4,xi),e.r(3,5,7,2,X),e.disc(3,6,1,q);for(let t=4;t<=8;t++)e.p(t,2+t%2,X)}),b(`r2-smram-ledger`,[[14,12]],e=>{e.r(8,0,2,3,X),e.p(8,3,Y),e.r(1,3,12,5,Y),e.r(1,3,12,1,X),e.r(1,3,2,5,q),e.r(3,7,9,1,X),e.r(11,4,2,3,q),e.p(12,5,X),e.r(2,8,2,3,q),e.r(10,8,2,3,q),e.r(1,10,12,1,J)}),b(`r2-smbase`,[[12,16]],e=>{e.r(5,1,2,13,Y),e.r(5,1,1,13,X),e.r(7,1,4,2,X),e.r(7,3,3,2,Y),e.r(7,5,2,1,J),e.r(2,14,8,1,q),e.r(3,13,6,1,J)}),b(`r2-smrr`,[[16,20]],e=>{e.r(4,1,8,2,J),e.r(3,3,10,14,J),e.r(3,3,1,14,Y),e.r(12,4,1,13,q),e.r(3,8,10,3,X),e.r(3,8,10,1,Y),e.r(1,17,14,2,q),e.r(1,17,14,1,J)}),b(`r2-b2port`,[[12,14]],e=>{e.r(1,1,10,10,J),e.r(1,1,10,1,Y),e.r(1,1,1,10,Y),e.disc(6,5,3,q),e.disc(6,5,2,X),e.p(5,4,Y),e.r(5,11,2,2,q),e.r(3,13,6,1,J)}),b(`r2-feather`,[[14,13]],e=>{e.r(2,9,10,3,`#404040`),e.r(2,9,10,1,`#808080`),e.r(1,11,12,1,`#404040`),e.l(2,8,11,2,`#ffffff`),e.r(5,6,6,2,`#c0c0c0`),e.r(6,4,5,2,`#c0c0c0`),e.r(8,3,3,1,`#808080`)}),b(`r2-spark`,[[12,13]],e=>{e.r(0,10,12,3,`#808080`),e.r(0,10,12,1,`#c0c0c0`);for(let t of[2,8])e.r(t,3,2,7,`#c0c0c0`),e.r(t-1,2,4,2,`#ffffff`),e.r(t-1,8,4,1,`#404040`);e.p(4,4,`#ffffff`),e.p(5,5,`#ffffff`),e.p(6,4,`#ffffff`),e.p(7,5,`#ffffff`)}),b(`r2-prism`,[[13,11]],e=>{e.l(6,0,1,10,`#c0c0c0`),e.l(6,0,11,10,`#c0c0c0`),e.r(1,10,11,1,`#808080`),e.r(5,4,3,4,`#ffffff`)})],Ei=[b(`r2-clocktower`,[[36,66]],e=>{e.r(6,18,24,48,q),e.r(6,18,1,48,J),e.r(4,14,28,4,J),e.l(4,14,18,0,J),e.l(31,14,18,0,J),e.disc(18,30,10,Y),e.disc(18,30,9,xi);for(let t=0;t<12;t++)e.p(18+S(Math.cos(t*C/12)*8),30+S(Math.sin(t*C/12)*8),t%3?J:X);e.l(18,30,23,27,Y),e.l(18,30,16,23,X);for(let t=44;t<62;t+=6)e.r(12,t,12,3,xi);e.r(26,6,3,2,Y),e.p(29,5,Y),e.p(25,5,Y)}),b(`r2-cascade`,[[48,58]],e=>{for(let t=0;t<14;t++){let n=2+S(e.h(t)*40),r=4+S(t/14*44+e.h(t+30)*6),i=Si[t%Si.length];wi(e,n+2,r-6,5),i.forEach((t,i)=>{for(let a=0;a<t.length;a++)t[a]!==` `&&e.p(n+a,r+i,Ci[t[a]])})}e.r(0,56,48,2,q)})],Di={family:`ring-2`,wiki:`https://en.wikipedia.org/wiki/System_Management_Mode`,blurb:j(`layers.ring-2.blurb`),palette:`gray`,form:`smm`,cursor:`bit`,stackTheme:{accent:`#b8b8c0`,hi:`#f0f0f5`,tint:`rgba(184, 184, 192, 0.12)`,border:`rgba(184, 184, 192, 0.36)`,anim:`none`,icon:[`  #####  `,` #     # `,`#   +   #`,`#   +   #`,`#   +++ #`,`#       #`,`#       #`,` #     # `,`  #####  `]},topicTags:[`hardware`,`security`,`os`],library:{own:Ti,anchors:Ei,density:4.4,anchorCount:2,far:.4},frozenTime:!0,fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),n()},setpiece:{base:({ctx:e,W:t,cx:n,top:r,bot:i,cy:a,H:o})=>{E(e,0,r+24,n,a-6,`#404040`),E(e,t,r+40,n,a-6,`#404040`),E(e,0,i-28,n,a-6,`#404040`),E(e,t,i-20,n,a-6,`#404040`),O(e,n,a-6,68,`#808080`),O(e,n,a-6,67,`#c0c0c0`),O(e,n,a-6,62,`#404040`),O(e,n,a-6,44,`#404040`);for(let t=0;t<12;t++){let r=t*C/12,i=t%3==0?5:3;T(e,n+Math.cos(r)*56-S(i/2),a-6+Math.sin(r)*56-S(i/2),i,i,t%3==0?`#ffffff`:`#808080`)}for(let t of[-1,0,1])E(e,n+t,a-6,n+32+t,a-30,t===0?`#ffffff`:`#c0c0c0`),E(e,n+t,a-6,n-20+t,a-50,`#ffffff`),E(e,n+t,a-6,n+40+t,a+68,t===0?`#c0c0c0`:`#808080`);D(e,n,a-6,5,`#ffffff`),D(e,n+40,a+68,10,`#c0c0c0`),O(e,n+40,a+68,10,`#ffffff`);for(let n=0;n<12;n++)T(e,S(v(n*37+1)*(t-20)+10),S(r+16+v(n*53+2)*(o-32)),3,2,n%2?`#808080`:`#c0c0c0`)},detail:({ctx:e,W:t,top:n,H:r})=>{for(let i=0;i<24;i++)T(e,v(i*29+5)*t,n+v(i*31+9)*r,1,1,i%3==0?`#c0c0c0`:`#404040`)}},seam:(e,t,n)=>{let r=0,i=t;for(;r<n.w;){let n=r+4+S(v(r+31)*6),a=t+S((v(r+77)-.5)*6);Me(e,r,i,n,a,`#ffffff`),v(r+99)>.8&&Me(e,n,a,n+3,a+5+S(v(r)*5),`#c0c0c0`),r=n,i=a}},ambient:({ctx:e,W:t,H:n,col:r,s1:i,s2:a})=>{let o=Math.round(i*t),s=Math.round(a*n);e.globalAlpha=.4,e.fillStyle=r(`#bebebe`),e.fillRect(o,s,1,1)},critters:{motions:[x.Frozen],count:3,exitLabels:[``],draw:({px:e,ink:t,variant:n})=>{n%3==0?(e(0,0,6,6,`#bebebe`),e(2,0,2,2,`#f0f0f0`),e(5,1,2,2,`#bebebe`)):n%3==1?(e(0,0,6,6,`#bebebe`),e(1,2,1,1,t),e(4,2,1,1,t)):(e(0,0,6,6,`#bebebe`),e(2,-1,1,1,`#f0f0f0`),e(1,2,4,2,t))}},sound:{timbre:{wave:`pulse25`,filterHz:1300,q:2.2,gainScale:.8,reverbWet:0},root:`Eb1`,ambienceLevel:1e-4,drones:[],critterExit:{freq:520,crush:!1},cross:(e,t)=>{e.voice({freq:380,toFreq:48,at:t,dur:.14,wave:`square`,filterHz:1400,toFilterHz:240,gain:.34,reverb:0}),e.noiseBurst({at:t+.12,dur:.025,type:`highpass`,filterHz:2600,gain:.28,reverb:0})}}},Oi=mn({i:`#0c0c0c`,d:`#464646`,m:`#828282`,l:`#bebebe`,h:`#f0f0f0`,w:`#828282`,wl:`#bebebe`,o:`#464646`,ol:`#828282`,a:`#f0f0f0`,b:`#bebebe`,g:`#828282`,c:`#f0f0f0`,r:`#f0f0f0`}),ki=[b(`sm-dlck`,[[16,14]],e=>{e.box(0,0,16,14,`#404040`,`#c0c0c0`),e.r(5,3,6,3,`#ffffff`),e.r(4,6,8,6,`#808080`),e.r(7,8,2,2,`#000000`)}),Oi(`sm-savestate`,[20,16],(e,t)=>{P(e,1,6,18,8,t.m,t.l,t.d),e.r(7,9,6,2,t.h),e.r(8,10,4,1,t.i);for(let n=0;n<4;n++)e.r(3+n*4,2-n%2,3,4+n%2,t.l),e.r(3+n*4,2-n%2,3,1,t.h);e.r(0,14,20,2,t.d)}),Oi(`sm-rsm`,[12,10],(e,t)=>{P(e,0,0,12,10,t.d,t.m,t.i),e.r(1,4,9,3,t.m),e.r(1,4,9,1,t.l),e.r(10,4,1,3,t.i),e.l(3,2,10,1,t.h)}),Oi(`sm-tseg`,[18,36],(e,t)=>{P(e,0,0,18,4,t.d,t.m,t.i),P(e,1,4,16,30,t.m,t.l,t.d),e.r(8,4,2,30,t.i);for(let n=6;n<33;n+=3)e.p(5,n,t.h),e.p(12,n,t.h);P(e,0,34,18,2,t.d,t.m,t.i)}),Oi(`sm-smbase`,[12,14],(e,t)=>{e.l(6,9,2,13,t.d),e.l(6,9,10,13,t.d),e.r(6,9,1,5,t.d),e.disc(6,5,4,t.m),e.disc(6,5,3,t.d),e.l(6,5,9,2,t.h),e.p(6,5,t.l)}),Oi(`sm-smi-bell`,[12,12],(e,t)=>{e.r(5,10,2,2,t.d),e.r(4,1,4,1,t.l),e.r(3,2,6,1,t.m),e.r(2,3,8,2,t.m),e.r(1,5,10,2,t.m),e.r(0,7,12,1,t.d),e.r(5,8,2,2,t.l),e.p(8,3,t.h)}),Oi(`sm-dopen`,[10,12],(e,t)=>{P(e,1,0,8,12,t.m,t.l,t.d),e.r(4,2,2,8,t.i),e.r(3,5,5,2,t.h),e.r(6,4,3,4,t.h),e.p(7,5,t.i)}),Oi(`sm-handler`,[20,20],(e,t)=>{e.r(2,12,2,8,t.d),e.r(16,12,2,8,t.d),e.r(2,15,16,1,t.d),P(e,1,11,18,2,t.m,t.l,t.d),e.r(3,3,14,1,t.l),P(e,2,4,16,7,t.m,t.l,t.d),e.r(8,5,4,4,t.h),e.p(4,8,t.i),e.p(15,8,t.i)})],Ai=[b(`sm-vaultdoor`,[[48,44]],e=>{e.box(0,0,48,44,`#404040`,`#c0c0c0`),e.disc(24,22,14,`#808080`),e.disc(24,22,10,`#000000`),e.r(22,12,4,20,`#ffffff`),e.r(14,20,20,4,`#ffffff`)})],ji={family:`ring-2`,wiki:`https://en.wikipedia.org/wiki/System_Management_Mode`,blurb:j(`layers.smram.blurb`),palette:`sepia`,form:`smm`,cursor:`bit`,stackTheme:{...Di.stackTheme,accent:`#b49c78`,hi:`#f0e6d2`,tint:`rgba(180, 156, 120, 0.12)`,border:`rgba(180, 156, 120, 0.36)`},topicTags:[`security`,`hardware`,`os`],library:{own:ki,anchors:Ai,borrow:{from:`ring-2`,prefix:`sm`,upTo:20},density:3.8,anchorCount:2,far:.3},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);Le(e,At(),0,r,t.w,i-r,0,S(t.top*.5)),n()},setpiece:{base:({ctx:e,W:t,cx:n,top:r,bot:i,cy:a})=>{for(let a=r+8;a+14<=i-8;a+=16)for(let r=8;r+22<=t-8;r+=24)Math.abs(r+11-n)<48||(k(e,r,a,22,14,`#404040`),T(e,r+3,a+3,8,2,`#404040`));let o=Math.max(r+8,a-84),s=Math.min(i-8,a+84),c=o+24;T(e,n-30,o,60,s-o,`#404040`),k(e,n-30,o,60,s-o,`#808080`),T(e,n-30-4,o,68,4,`#808080`),T(e,n-30-4,s-8,68,8,`#808080`),D(e,n,c,18,`#808080`),O(e,n,c,18,`#c0c0c0`);for(let t=0;t<12;t++){let r=t*C/12;T(e,n+S(Math.cos(r)*14),c+S(Math.sin(r)*14),t%3==0?2:1,t%3==0?2:1,`#000000`)}E(e,n,c,n+8,c-6,`#000000`),E(e,n,c,n-5,c-12,`#000000`),D(e,n,c,2,`#000000`);let l=c+26,u=Math.max(l+30,s-16);T(e,n-14,l,28,u-l,`#000000`),k(e,n-14,l,28,u-l,`#808080`);let d=n+8,f=u-12;E(e,n,l+2,d,f,`#808080`),D(e,d,f,5,`#c0c0c0`);let p=S((l+u)/2);for(let t of[-1,1])for(let r=0;r<=10;r++){let i=r/10,a=S(n-30-2+i*64),o=S(p+t*(i-.5)*(u-l-8));k(e,a-3,o-2,6,5,`#808080`)}O(e,n,p-6,4,`#c0c0c0`),T(e,n-6,p-4,12,10,`#808080`),k(e,n-6,p-4,12,10,`#c0c0c0`),T(e,n-1,p,2,3,`#000000`)}},critters:{motions:[x.Float],count:2,exitLabels:M(`layers.smram.exit`),draw:({px:e})=>{e(0,0,6,6,`#808080`),e(1,1,4,4,`#c0c0c0`),e(2,2,2,2,`#ffffff`)}},sound:{timbre:{wave:`pulse25`,filterHz:1300,q:2.2,gainScale:.8,reverbWet:0},root:`D1`,ambienceLevel:.06,drones:F(`D1`,5),critterExit:{freq:520,crush:!1}}},Mi=()=>Pe(`v4-die-cells`,24,6,e=>{e.fillStyle=`#000000`,e.fillRect(0,0,24,6),e.fillStyle=`#ffffff`;for(let t=0;t<24;t+=6)e.fillRect(t,0,1,6);for(let t=0;t<24;t++)v(t+1e3)>.6&&e.fillRect(t,2+t%2*2,1,1)}),Z=`#ffffff`,Q=`#000000`,Ni=2*Math.PI,Pi=[b(`r3-vias`,[[10,10]],e=>{for(let t=0;t<3;t++)for(let n=0;n<3;n++)e.r(n*4,t*4,2,2,Z)}),b(`r3-pad`,[[14,22]],e=>{e.disc(6,5,5,Z),e.disc(6,5,2,Q),e.r(5,10,3,8,Z),e.r(8,12,3,2,Z),e.r(8,15,2,2,Z),e.r(0,17,14,5,Z),e.r(2,19,10,1,Q),e.p(6,18,Q)}),b(`r3-xtal`,[[15,9]],e=>{e.r(2,0,11,9,Z),e.r(0,2,15,5,Z),e.r(3,2,9,5,Q),e.r(1,3,1,3,Q),e.r(13,3,1,3,Q)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*8);for(let t=0;t<7;t++){let n=(t+a)%4<2;e.p(4+t,n?3:5,Z),(t+a)%2==0&&e.p(4+t,4,Z)}},noFlip:!0}),b(`r3-sram`,[[17,19]],e=>{e.r(1,0,15,13,Z),e.r(2,1,13,11,Q);for(let t=0;t<2;t++)for(let n=0;n<3;n++)e.r(4+n*4,3+t*4,2,2,Z);for(let t=0;t<5;t++)e.r(4+t*2,13,1,3,Z);e.r(1,15,15,4,Z),e.r(3,16,11,1,Q)}),b(`r3-ringosc`,[[15,16]],e=>{e.r(4,0,7,2,Z),e.r(3,1,2,6,Z),e.r(10,1,2,6,Z),e.r(1,7,13,9,Z),e.disc(7,10,2,Q),e.r(6,11,3,3,Q)},{anim:(e,t,n,r,i)=>{Math.floor(i*2)%2==0&&e.p(7,10,Z)},noFlip:!0}),b(`r3-thermal`,[[8,13]],e=>{e.r(2,1,3,8,Z),e.r(3,2,1,6,Q),e.disc(3,10,2,Z),e.r(3,4,1,4,Z),e.r(5,2,2,1,Z),e.r(5,5,2,1,Z)}),b(`r3-guard`,[[15,17]],e=>{e.disc(7,4,1,Z),e.l(7,5,3,16,Z),e.l(7,5,11,16,Z),e.r(5,10,5,1,Z),e.r(4,13,7,1,Z),e.r(2,16,11,1,Z),e.r(3,2,1,5,Z),e.r(11,2,1,5,Z),e.r(1,1,1,7,Z),e.r(13,1,1,7,Z)}),b(`r3-probe`,[[8,15]],e=>{e.r(1,1,6,5,Z),e.r(2,2,4,3,Q),e.r(3,6,2,6,Z),e.p(3,12,Z),e.r(1,13,6,1,Z)}),b(`r3-align`,[[9,9]],e=>{e.r(4,0,1,9,Z),e.r(0,4,9,1,Z),e.frame(2,2,5,5,Z),e.p(4,4,Q)}),b(`r3-bootrom`,[[12,14]],e=>{e.r(2,1,8,8,Z),e.r(5,1,2,1,Q),e.p(3,2,Q);for(let t=0;t<4;t++)e.r(3+t*2,9,1,2,Z);e.r(1,11,10,2,Z),e.r(2,12,8,1,Q)}),b(`r3-pulser`,[[13,12]],e=>{e.r(1,2,9,7,Z),e.r(2,3,3,3,Q),e.p(3,4,Z),e.r(6,3,3,3,Q),e.p(7,4,Z),e.r(10,4,3,3,Z),e.p(11,5,Q),e.r(2,9,2,2,Z),e.r(7,9,2,2,Z)}),b(`r3-strap`,[[10,12]],e=>{for(let t of[2,4,6])e.r(t,3,1,5,Z);e.r(1,1,5,4,Z),e.r(2,2,3,1,Q),e.r(0,7,9,4,Z);for(let t of[2,4,6])e.p(t,9,Q)}),b(`r3-pll`,[[18,15]],e=>{e.r(2,2,14,10,Z),e.disc(9,7,4,Q),e.ring(9,7,4,Z),e.r(0,5,2,3,Z),e.r(16,5,2,3,Z),e.p(0,6,Q),e.p(17,6,Q),e.r(3,12,3,2,Z),e.r(12,12,3,2,Z)},{anim:(e,t,n,r,i)=>{let a=i*5;e.l(9,7,9+Math.cos(a)*2.6,7+Math.sin(a)*2.6,Z)},noFlip:!0}),b(`r3-mailbox`,[[18,22]],e=>{e.r(8,0,2,3,Z),e.r(3,2,12,11,Z),e.r(5,5,8,5,Q),e.r(5,5,8,2,Z),e.p(4,3,Q),e.p(13,3,Q),e.r(7,11,4,1,Q),e.p(14,11,Q),e.r(5,13,8,6,Z),e.r(2,19,14,2,Z)}),b(`r3-amt-nic`,[[28,24]],e=>{e.r(24,0,2,5,Z),e.r(23,0,4,1,Z),e.r(1,4,26,14,Z),e.r(4,8,9,7,Q),e.r(5,9,7,4,Z);for(let t=0;t<4;t++)e.p(6+t*2,12,Q);e.r(15,8,9,3,Q),e.r(0,18,28,5,Z),e.r(2,20,24,1,Q)},{anim:(e,t,n,r,i)=>{let a=1+Math.floor(i*6)%6;e.r(16,9,a,1,Z)},noFlip:!0}),b(`r3-microswitch`,[[12,12]],e=>{e.r(1,5,10,6,Z),e.r(3,7,2,2,Q),e.p(8,7,Q),e.l(2,5,9,1,Z),e.disc(9,2,1,Z),e.r(2,11,2,1,Z),e.r(8,11,2,1,Z)}),b(`r3-bga`,[[16,14]],e=>{e.r(1,2,14,5,Z),e.r(3,3,10,3,Q),e.p(2,3,Q),e.r(0,7,16,1,Z);for(let t=0;t<6;t++)e.r(1+t*2+(t>>1),8,2,2,Z);e.r(0,10,16,2,Z),e.r(1,11,14,1,Q)}),b(`r3-bondwire`,[[16,10]],e=>{e.r(0,7,3,3,`#ffffff`),e.r(13,7,3,3,`#ffffff`);for(let t=0;t<=12;t++){let n=t/12;e.p(1+n*13,7-S(Math.sin(n*Math.PI)*6),`#ffffff`)}}),b(`r3-capbank`,[[14,9]],e=>{for(let t=0;t<3;t++)e.r(1+t*4,1,1,7,`#ffffff`),e.r(3+t*4,1,1,7,`#ffffff`);e.r(0,4,14,1,`#ffffff`)}),b(`r3-fusebank`,[[14,8]],e=>{e.frame(0,0,14,8,`#ffffff`);for(let t=3;t<12;t+=3)e.r(t,2,1,4,`#ffffff`)})],Fi=[b(`r3-me`,[[44,34]],e=>{for(let t=7;t<=35;t+=4)e.r(t,0,2,4,Z),e.r(t,30,2,4,Z);for(let t=7;t<=25;t+=4)e.r(0,t,4,2,Z),e.r(40,t,4,2,Z);e.r(4,4,36,26,Z),e.r(6,6,32,22,Q),e.disc(9,9,1,Z),e.frame(14,10,16,14,Z),e.l(8,12,14,13,Z),e.l(8,22,14,21,Z),e.l(35,12,30,13,Z),e.l(35,22,30,21,Z)},{anim:(e,t,n,r,i)=>{let a=Math.max(0,Math.sin(i*Ni))**6;e.r(19,14,6,6,a>.3?Z:Q),e.frame(18,13,8,8,Z)},noFlip:!0})],Ii={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Intel_Management_Engine`,blurb:j(`layers.ring-3.blurb`),palette:`onebit`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#e8eeff`,hi:`#ffffff`,tint:`rgba(232, 238, 255, 0.12)`,border:`rgba(232, 238, 255, 0.42)`,anim:`beat`,icon:[`    #    `,`  #####  `,` #     # `,` # +++ # `,`## + + ##`,` # +++ # `,` #     # `,`  #####  `,`    #    `]},topicTags:[`hardware`,`security`,`os`],library:{own:Pi,anchors:Fi,density:2.2,anchorCount:1,far:0},open:`bottom`,keepOut:(e,t,n)=>{let r=S(n/2),i=e+70,a=[{x:0,y:e,w:n,h:30},{x:r-26,y:i-26,w:52,h:52},{x:0,y:i-8,w:n,h:17}];for(let r=e+150;r<t;r+=120)a.push({x:0,y:r-2,w:n,h:16});return a},fog:[0,0,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`);for(let n=0;;n++){let a=S(t.top+150+n*120);if(a>i)break;if(!(a+14<r)){A(e,0,a,t.w,1,`#ffffff`),A(e,0,a+3,t.w,1,`#ffffff`);for(let r=w(n*7,10);r<t.w;r+=10)A(e,r,a+1,2,2,`#ffffff`);Le(e,Mi(),0,a+6,t.w,6,S(n*9),a+6)}}n();let a=S(t.top+4);A(e,0,a,t.w,1,`#ffffff`),A(e,0,a+2,t.w,1,`#ffffff`);for(let n=6;n<t.w;n+=18)A(e,n,a+6,8,8,`#ffffff`),A(e,n+2,a+8,4,4,`#000000`),A(e,n+3,a+14,2,8,`#ffffff`);let o=S(t.w/2),s=S(t.top+70),c=t.reduced?.4:Math.max(0,Math.sin(t.t*Ni))**6;for(let n of[-5,0,5])A(e,o+20,s+n,t.w,1,`#ffffff`),A(e,0,s+n,o-20,1,`#ffffff`),A(e,o+n-1,s+20,3,t.h,`#000000`),A(e,o+n,s+20,1,t.h,`#ffffff`);if(!t.reduced){let n=S(t.t*3.2/C%1*160);for(let t of[-5,0,5])A(e,o+20+n,s+t-1,4,3,`#ffffff`),A(e,o-24-n,s+t-1,4,3,`#ffffff`),A(e,o+t-1,s+20+n,3,4,`#ffffff`)}A(e,o-20,s-20,41,41,`#000000`),je(e,o,s,22+c*10,`rgba(255,255,255,${.3+c*.4})`);for(let t=-15;t<=15;t+=5)A(e,o+t,s-16,2,2,`#ffffff`),A(e,o+t,s+15,2,2,`#ffffff`),A(e,o-16,s+t,2,2,`#ffffff`),A(e,o+15,s+t,2,2,`#ffffff`);A(e,o-11,s-11,23,23,`#000000`),A(e,o-10,s-10,21,21,`#ffffff`),A(e,o-9,s-9,19,19,`#000000`);for(let t=0;t<3;t++)for(let n=0;n<3;n++)v(t*3+n+77)>.3&&A(e,o-6+t*5,s-6+n*5,3,3,`#ffffff`);A(e,o-2,s-2,5,5,c>.3?`#ffffff`:`#000000`)},setpiece:{base:({ctx:e,b:t,W:n,cx:r,top:i,bot:a,H:o})=>{let s=S(t.top+132);for(let t=0;t<7;t++){let r=i+28+t*Math.floor((o-52)/7),a=s-60+t*20;T(e,0,r-2,16,5,`#ffffff`),T(e,2,r-1,10,3,`#000000`),E(e,16,r,42,a,`#ffffff`),T(e,40,a-2,5,5,`#ffffff`),T(e,41,a-1,3,3,`#000000`),T(e,n-16,r-2,16,5,`#ffffff`),T(e,n-12,r-1,10,3,`#000000`),E(e,n-16,r,n-42,a,`#ffffff`),T(e,n-45,a-2,5,5,`#ffffff`),T(e,n-44,a-1,3,3,`#000000`)}let c=Math.min(68,Math.max(36,S(n*.17)));for(let t of[50,n-50-c]){let n=s-S(37);k(e,t,n,c,74,`#ffffff`),k(e,t+2,n+2,c-4,70,`#ffffff`);for(let r=0;r<4;r++){let i=n+8+r*16;T(e,t+6,i,c-12,10,`#ffffff`),T(e,t+8,i+2,c-16,6,`#000000`);for(let n=t+12;n<t+c-12;n+=8)T(e,n,i+2,2,6,`#ffffff`)}}for(let t of[r-46,r+44]){T(e,t,i+22,2,o-36,`#ffffff`);for(let n=i+34;n<a-20;n+=22)T(e,t-2,n,6,2,`#ffffff`)}}},seam:(e,t,n)=>{Oe(e,0,t-2,n.w,1,`#ffffff`),Oe(e,0,t,n.w,2,`#ffffff`)},ambient:e=>{let{ctx:t,W:n,H:r,t:i,col:a,i:o,s1:s,s2:c}=e,l=Math.round(s*n),u=Math.round(c*r);Mt(e,l,u,4,`#e8eeff`),Math.floor(i*3+o*1.7)%3==0&&(t.globalAlpha=.6,t.fillStyle=a(`#e8eeff`),t.fillRect(l,u,1,1))},critters:{motions:[x.Grid],count:4,exitLabels:M(`layers.ring-3.exit`),draw:({px:e,ink:t,t:n,phase:r})=>{let i=Math.floor(n*3+r)%2==0;e(0,0,6,6,`#e8eeff`),i?e(2,1,2,4,t):(e(1,1,4,4,t),e(2,2,2,2,`#e8eeff`))}},sound:{timbre:{wave:`square`,filterHz:6e3,q:.7,gainScale:.88,reverbWet:0,short:!0},root:`C1`,ambienceLevel:.05,drones:[{interval:0,wave:`square`,filterHz:140,gain:.25},{interval:24,wave:`square`,filterHz:400,gain:.05}],critterExit:{freq:520,crush:!0},critterCall:(e,t,n)=>{e.voice({freq:Math.random()>.5?1760:880,at:t,dur:.02,wave:`square`,gain:.19,pan:n,crush:!0,reverb:0})},artifact:(e,t,n)=>{e.voice({freq:Math.random()>.5?1760:880,at:t,dur:.018,wave:`square`,gain:.065,pan:n,crush:!0,reverb:0})},cross:(e,t)=>{e.noiseBurst({at:t,dur:.02,type:`highpass`,filterHz:4e3,gain:.3,crush:!0,reverb:0}),e.voice({freq:1760,at:t,dur:.045,wave:`square`,gain:.32,attack:.001,reverb:0}),e.voice({freq:880,at:t+.06,dur:.035,wave:`square`,gain:.26,attack:.001,reverb:0})}}},Li=[yn(`mx-amt-intercom`,[12,12],(e,t)=>{P(e,1,3,10,8,t.m,t.l,t.d),e.r(2,11,2,1,t.d),e.r(8,11,2,1,t.d),e.r(3,5,4,4,t.i),e.p(4,6,t.l),e.p(6,6,t.l),e.p(4,8,t.l),e.p(6,8,t.l),e.r(5,1,3,2,t.l),e.r(9,6,1,2,t.l)}),yn(`mx-rs-starter`,[20,20],(e,t)=>{P(e,0,9,20,9,t.m,t.l,t.d),e.r(0,18,20,2,t.d);for(let n of[4,13])e.r(n,2,2,7,t.l),e.r(n-1,1,4,2,t.m);e.r(8,12,4,3,t.d),e.r(15,12,3,1,t.l),e.r(17,10,1,4,t.l)}),yn(`mx-httpd-dispenser`,[12,12],(e,t)=>{P(e,1,1,10,7,t.m,t.l,t.d),e.r(2,8,2,2,t.d),e.r(8,8,2,2,t.d),e.r(3,6,6,1,t.i),e.r(4,7,4,4,t.l),e.p(5,9,t.d),e.p(6,3,t.l)}),yn(`mx-tcp-manifold`,[32,28],(e,t)=>{P(e,2,24,28,4,t.d,t.m,t.i),P(e,2,16,28,6,t.m,t.l,t.d),e.r(13,8,6,9,t.m),e.r(13,8,1,9,t.l),e.disc(16,5,5,t.l),e.disc(16,5,3,t.d),e.l(16,5,18,3,t.l);for(let n=0;n<8;n++)e.p(1-(n>5)+ +(n<2),16-n,n%2?t.d:t.l),e.p(30+ +(n>5)-(n<2),16-n,n%2?t.d:t.l);e.r(1,8,2,1,t.l),e.r(29,8,2,1,t.l)}),yn(`mx-pm-timeclock`,[14,26],(e,t)=>{P(e,2,22,10,4,t.d,t.m,t.i),P(e,1,4,12,18,t.m,t.l,t.d),e.r(5,0,4,5,t.l),e.r(3,4,8,1,t.i),e.disc(7,11,3,t.l),e.disc(7,11,2,t.i),e.l(7,11,7,9,t.l),e.r(12,14,2,5,t.d)}),yn(`mx-vfs-rolodex`,[14,12],(e,t)=>{e.l(7,8,2,11,t.d),e.l(7,8,12,11,t.d);for(let n=0;n<5;n++)e.r(3+n*2,1,2,3,n%2?t.l:t.m);e.disc(7,6,3,t.d),e.disc(7,6,1,t.l),e.r(11,5,2,2,t.l)}),yn(`mx-ipc-capsule`,[16,24],(e,t)=>{P(e,3,21,10,3,t.d,t.m,t.i),e.r(6,0,4,4,t.d),P(e,2,4,12,17,t.m,t.l,t.d),e.r(4,6,8,11,t.i),e.r(5,8,6,6,t.l),e.r(5,8,6,1,t.h),e.r(13,6,2,11,t.d)}),yn(`mx-watchdog-clock`,[12,14],(e,t)=>{P(e,2,11,8,3,t.d,t.m,t.i),P(e,1,1,10,10,t.m,t.l,t.d),e.disc(6,6,3,t.i),e.ring(6,6,3,t.l),e.p(6,3,t.l),e.p(6,9,t.l),e.p(3,6,t.l),e.p(9,6,t.l),e.l(6,6,8,4,t.l)})],Ri=[b(`mx-bottle`,[[46,44]],e=>{e.frame(4,6,38,38,`#ffffff`),e.r(15,0,16,6,`#aaaaaa`),e.r(8,22,8,20,`#555555`),e.r(18,14,10,28,`#aaaaaa`),e.r(30,26,8,16,`#555555`);for(let t=17;t<38;t+=4)e.r(20,t,2,2,`#ffffff`)})],zi={family:`userspace`,wiki:`https://en.wikipedia.org/wiki/Minix_3`,blurb:j(`layers.me-minix-user.blurb`),palette:`amber`,form:`shell`,cursor:`block`,stackTheme:{accent:`#f0a830`,hi:`#ffe090`,tint:`rgba(240, 168, 48, 0.14)`,border:`rgba(240, 168, 48, 0.38)`,anim:`blink`,icon:mr.stackTheme.icon},topicTags:[`os`,`security`,`networking`],library:{own:Li,anchors:Ri,borrow:{from:`userspace`,prefix:`mx`,upTo:20},density:3.8,anchorCount:2,far:.3},fog:[10,5,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.2,16,(n,r)=>{v(r*5)>.22||A(e,v(r*5+1)*t.w,n,1,1,`#aaaaaa`)}),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,cy:i,H:a})=>{let o=Math.min(220,n-44),s=Math.min(120,a-36),c=r-S(o/2),l=i-S(s/2);for(let t=l+10;t<l+s-8;t+=10)T(e,0,t,c,2,`#555555`),T(e,c+o,t,n-(c+o),2,`#555555`);for(let t=c+8;t<c+o-6;t+=8)T(e,t,l-10,3,10,`#555555`),T(e,t,l+s,3,10,`#555555`);T(e,c,l,o,s,`#000000`),k(e,c,l,o,s,`#aaaaaa`),k(e,c+4,l+4,o-8,s-8,`#555555`);let u=l+s-8,d=c+10,f=0;for(;d<c+o-16;){let t=8+Math.floor(v(f*29+4)*3)*3,n=14+Math.floor(v(f*19+5)*(s-44)),r=u-n;T(e,d,r,t,n,`#555555`),T(e,d,r,1,n,`#aaaaaa`);for(let n=r+3;n<u-3;n+=4)for(let r=d+2;r<d+t-1;r+=3)v(r*7+n*3)>.62&&T(e,r,n,1,2,`#aaaaaa`);let i=f%3;i===0?T(e,d+S(t/2),r-6,1,6,`#aaaaaa`):i===1?T(e,d+2,r-3,t-4,3,`#555555`):(T(e,d+2,r-5,4,4,`#555555`),T(e,d+2,r-1,1,1,`#aaaaaa`),T(e,d+5,r-1,1,1,`#aaaaaa`)),d+=t+2,f++}let p=u-12;T(e,c+8,p,o-16,1,`#aaaaaa`);let m=c+10+Math.floor(w(t*14,Math.max(20,o-34)));T(e,m,p-3,12,3,`#aaaaaa`),T(e,m+2,p-2,8,1,`#555555`)}},critters:{motions:[x.Patrol,x.Perch],count:4,exitLabels:M(`layers.me-minix-user.exit`),draw:({px:e,ink:t,t:n,phase:r,perched:i})=>{let a=i?0:Math.floor(n*8+r)%2;e(0,-1,1,2,`#ffffff`),e(5,-1,1,2,`#ffffff`),e(0,0,6,5,`#aaaaaa`),e(1,2,1,1,t),e(4,2,1,1,t),e(1+a,5,1,1,`#555555`),e(4-a,5,1,1,`#555555`)}},sound:{timbre:{wave:`pulse12`,filterHz:3400,q:2.6,gainScale:.78,reverbWet:.08,short:!0},root:`C1`,ambienceLevel:.06,drones:F(`C1`,7),critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.voice({freq:920+Math.random()*240,toFreq:680,at:t,dur:.04,wave:`pulse12`,gain:.17,pan:n,crush:!0})}}},Bi=[yn(`mk-pneumatic`,[20,34],(e,t)=>{P(e,3,28,14,6,t.d,t.m,t.i),e.r(8,4,4,24,t.m),e.r(8,4,1,24,t.l),P(e,4,2,12,3,t.m,t.l,t.d);for(let n of[1,14])P(e,n,5,5,23,t.d,t.m,t.i),e.r(n+1,8,3,16,t.i);e.r(2,14,3,6,t.l),e.r(2,14,3,1,t.h)}),yn(`mk-watchdog`,[18,20],(e,t)=>{P(e,3,10,12,10,t.d,t.m,t.i),e.r(7,0,4,1,t.l),e.r(5,1,8,2,t.m),e.r(4,3,10,3,t.m),e.r(3,6,12,3,t.m),e.r(5,2,1,5,t.l),e.r(16,3,2,5,t.l),e.r(15,2,3,2,t.l),e.r(16,12,2,1,t.l),e.r(17,11,1,3,t.l)}),yn(`mk-annunciator`,[12,10],(e,t)=>{P(e,0,0,12,10,t.d,t.m,t.i),e.r(2,2,8,6,t.i),e.disc(6,4,2,t.l),e.r(3,6,6,2,t.m),e.r(2,5,8,1,t.l)}),yn(`mk-grantkey`,[10,12],(e,t)=>{P(e,0,8,10,4,t.d,t.m,t.i),e.r(3,0,4,1,t.l),e.r(2,1,6,1,t.l),e.r(1,2,8,4,t.l),e.r(2,6,6,1,t.m),e.r(3,7,4,1,t.d),e.r(4,3,2,2,t.i),e.r(4,5,2,1,t.i)}),yn(`mk-sandbox`,[18,20],(e,t)=>{P(e,0,16,18,4,t.d,t.m,t.i),e.r(5,2,8,1,t.m),e.r(3,3,12,1,t.m),e.r(2,4,1,12,t.m),e.r(15,4,1,12,t.m),e.r(3,4,12,12,t.i),e.disc(9,11,3,t.l),e.disc(9,11,1,t.i),e.disc(5,13,1,t.m)}),yn(`mk-ringbuffer`,[20,16],(e,t)=>{P(e,3,11,14,5,t.d,t.m,t.i),e.r(9,2,2,5,t.l),P(e,1,6,18,5,t.m,t.l,t.d);for(let n of[2,5,8,11,14])e.r(n,7,2,3,t.i);e.r(8,7,3,3,t.l)}),yn(`mk-endpoint`,[10,12],(e,t)=>{P(e,1,1,8,9,t.d,t.m,t.i),e.r(2,10,2,2,t.d),e.r(6,10,2,2,t.d),e.disc(5,4,2,t.l),e.disc(5,4,1,t.i),e.r(4,6,2,6,t.m),e.p(4,8,t.d),e.p(5,10,t.d)}),yn(`mk-schedwheel`,[14,14],(e,t)=>{e.l(7,8,2,13,t.d),e.l(7,8,12,13,t.d),e.disc(7,7,4,t.m),e.disc(7,7,1,t.i);for(let n=0;n<8;n++){let r=n*Math.PI/4;e.p(7+Math.round(Math.cos(r)*5),7+Math.round(Math.sin(r)*5),t.l)}e.r(6,0,3,2,t.l)})],Vi=[yn(`mk-microkern`,[48,38],(e,t)=>{P(e,0,32,48,6,t.d,t.m,t.i),e.r(19,5,10,1,t.l),e.r(16,6,16,1,t.m),e.r(14,7,20,2,t.m),e.r(13,9,22,1,t.m),P(e,13,10,22,22,t.m,t.l,t.d),e.r(21,18,6,14,t.i),e.r(22,26,4,6,t.l),e.r(22,26,4,1,t.h);for(let n of[0,7,35,42])P(e,n,24,6,8,t.d,t.m,t.i),e.r(n,22,6,2,t.l),e.r(n+2,27,2,5,t.i),e.r(n+2,19,2,3,t.w);e.r(2,19,11,1,t.w),e.r(35,19,11,1,t.w),e.r(9,19,1,3,t.w),e.r(38,19,1,3,t.w)})],Hi={family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Minix`,blurb:j(`layers.me-minix-kern.blurb`),palette:`amber`,form:`serial`,cursor:`underscore`,stackTheme:{accent:`#e08820`,hi:`#ffd878`,tint:`rgba(224, 136, 32, 0.14)`,border:`rgba(224, 136, 32, 0.38)`,anim:`tick`,icon:br.stackTheme.icon},topicTags:[`os`,`hardware`,`security`],library:{own:Bi,anchors:Vi,borrow:{from:`firmware`,prefix:`mk`,upTo:20},density:3.6,anchorCount:2,far:.25},fog:[10,5,0],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.5,20,n=>A(e,0,n,t.w,1,`#555555`)),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,cy:i,top:a,bot:o})=>{T(e,r-20,i-26,40,52,`#555555`),k(e,r-20,i-26,40,52,`#aaaaaa`);for(let t=i-26+8;t<i+26-4;t+=10)T(e,r-20,t,40,2,`#000000`);T(e,r-6,i-6,12,12,`#000000`),O(e,r,i,5,`#aaaaaa`),T(e,r-20-4,i+26,48,4,`#555555`);let s=Math.max(60,o-a-40),c=[];for(let t of[-1,1]){let r=t<0?16:n-40;for(let n=0;n<3;n++){let i=S(a+20+n*s/3);T(e,r,i,24,22,`#555555`),k(e,r,i,24,22,`#aaaaaa`),T(e,r+4,i+6,10,12,`#000000`),T(e,r+11,i+12,2,2,`#aaaaaa`),c.push([t,t<0?r+24:r,i+4])}}let l=(t,n,a,o)=>{let s=r+o*20,c=S((s+t)/2);T(e,Math.min(s,c),i-2,Math.abs(c-s),4,`#555555`),T(e,c-2,Math.min(i,a)-2,4,Math.abs(a-i)+4,`#555555`),T(e,Math.min(c,n),a-2,Math.abs(n-c),4,`#555555`);for(let t=Math.min(c,n)+6;t<Math.max(c,n);t+=14)T(e,t,a-3,2,6,`#aaaaaa`);return c},u=c.map(([e,t,n])=>l(t,t,n+7,e)),d=w(t*.35,6),f=Math.floor(d),p=d-f,[m,h,ee]=c[f],g=ee+7,te=r+m*20,_=u[f],ne=Math.abs(_-te),re=Math.abs(g-i),ie=Math.abs(h-_),ae=p*(ne+re+ie),oe,se;ae<ne?(oe=te+Math.sign(_-te)*ae,se=i):(ae-=ne)<re?(oe=_,se=i+Math.sign(g-i)*ae):(ae-=re,oe=_+Math.sign(h-_)*ae,se=g),T(e,S(oe)-2,S(se)-1,5,3,`#aaaaaa`)}},critters:{motions:[x.Zip],count:3,exitLabels:M(`layers.me-minix-kern.exit`),draw:({px:e,ink:t,t:n,phase:r,dir:i,perched:a})=>{let o=a?0:Math.floor(n*8+r)%2;e(1,0,4,1,`#ffffff`),e(0,1,6,5,`#aaaaaa`),e(1,2,1,1,t),e(4,2,1,1,t),e(i>0?-2:6,3,2,3,`#ffffff`),e(i>0?-1:6,2,1,1,`#555555`),e(o,6,1,1,`#555555`),e(5-o,6,1,1,`#555555`)}},sound:{timbre:{wave:`pulse12`,filterHz:3400,q:2.6,gainScale:.78,reverbWet:.08,short:!0},root:`C1`,ambienceLevel:.06,drones:F(`C1`,3),critterExit:{freq:520,crush:!1},critterCall:zi.sound.critterCall}},Ui=[bn(`ua-rob`,[22,14],(e,t)=>{P(e,0,10,22,4,t.d,t.m,t.i),P(e,0,2,22,3,t.m,t.l,t.d),e.r(1,5,2,5,t.d),e.r(19,5,2,5,t.d);for(let n of[4,8,12])e.r(n,5,1,1,t.l),e.r(n-1,6,3,4,t.m);e.r(16,5,1,1,t.l),e.r(15,6,3,4,t.l),e.r(16,7,1,2,t.i)}),bn(`ua-bpred`,[16,24],(e,t)=>{P(e,2,20,12,4,t.d,t.m,t.i),e.r(7,8,2,12,t.m),e.r(7,8,1,12,t.l),e.l(3,6,13,2,t.l),e.l(3,7,13,3,t.m),e.disc(8,8,1,t.d),e.l(8,19,13,12,t.l),e.disc(13,11,1,t.l)}),bn(`ua-l1`,[18,20],(e,t)=>{P(e,1,0,16,18,t.d,t.m,t.i),e.r(2,4,14,3,t.l),e.r(5,2,8,2,t.l),e.r(2,8,14,4,t.m),e.r(7,9,4,1,t.l),e.r(2,13,14,4,t.m),e.r(7,14,4,1,t.l),e.r(2,18,2,2,t.d),e.r(14,18,2,2,t.d)}),bn(`ua-alu`,[30,28],(e,t)=>{P(e,0,22,30,6,t.d,t.m,t.i),P(e,3,8,20,14,t.m,t.l,t.d),P(e,6,4,14,5,t.m,t.l,t.d);for(let n=0;n<6;n++)e.r(7+n*2,5,1,3,t.i),e.p(7+n*2,6,t.l);for(let n=11;n<20;n+=3)e.r(5,n,16,1,t.d);e.r(24,13,5,2,t.l),e.r(28,8,2,8,t.l)}),bn(`ua-tlb`,[14,12],(e,t)=>{e.l(2,11,6,8,t.d),e.l(12,11,8,8,t.d);for(let n=0;n<5;n++)e.r(3+n*2,1,2,3,t.m);e.r(7,0,2,3,t.l),e.disc(7,6,4,t.d),e.disc(7,6,1,t.l),e.r(11,5,2,2,t.m)}),bn(`ua-regfile`,[12,10],(e,t)=>{P(e,0,0,12,4,t.d,t.m,t.i);for(let n of[1,4,7,10])e.r(n,3,1,2,t.l);for(let n of[1,7,10])e.r(n-1,5,3,3,t.m);e.r(3,5,3,5,t.l),e.p(4,7,t.i)}),bn(`ua-clock`,[10,12],(e,t)=>{P(e,1,9,8,3,t.d,t.m,t.i),P(e,2,1,6,3,t.l,t.h,t.m),P(e,2,3,6,6,t.m,t.l,t.d),e.p(3,2,t.h),e.r(3,9,1,3,t.l),e.r(6,9,1,3,t.l)}),bn(`ua-storebuf`,[14,10],(e,t)=>{e.r(3,0,8,5,t.l),e.r(4,1,2,1,t.i),e.r(4,3,2,1,t.i),P(e,1,5,12,4,t.m,t.l,t.d);for(let n=2;n<12;n+=2)e.r(n,6,1,2,t.d);e.r(1,9,2,1,t.d),e.r(11,9,2,1,t.d)})],Wi=[bn(`ua-pipeline`,[56,36],(e,t)=>{P(e,0,26,56,4,t.m,t.l,t.d);for(let n of[4,18,34,48])e.r(n,30,3,6,t.d);for(let n=0;n<4;n++){let r=3+n*14;e.r(r,6,2,20,t.d),e.r(r+8,6,2,20,t.d),P(e,r,5,10,4,t.m,t.l,t.d),n===0?(e.r(r+4,9,2,7,t.l),e.r(r+3,16,4,3,t.m)):n===1?(e.r(r+4,9,2,12,t.l),e.p(r+4,21,t.m)):n===2?(e.r(r+3,9,4,6,t.l),e.r(r+2,15,6,4,t.m)):(e.disc(r+5,12,2,t.l),e.p(r+5,12,t.h)),e.r(r+11,22,3,4,t.m)}})],Gi={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Microarchitecture`,blurb:j(`layers.uarch.blurb`),palette:`blueprint`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#58c4f0`,hi:`#dff6ff`,tint:`rgba(88, 196, 240, 0.14)`,border:`rgba(88, 196, 240, 0.38)`,anim:`scan`,icon:ni.stackTheme.icon},topicTags:[`hardware`,`math`,`concurrency`],library:{own:Ui,anchors:Wi,borrow:{from:`ring-3`,prefix:`ua`,upTo:20},density:3.4,anchorCount:2,far:.25},fog:[4,12,24],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`);for(let n=20;n<t.w;n+=20)A(e,n,r,1,i-r,`#555555`);ke(t,.5,20,n=>A(e,0,n,t.w,1,`#555555`)),n()},setpiece:{base:({ctx:e,t,W:n,cy:r,bot:i})=>{let a=r+18,o=n-18;T(e,18,a,o-18,6,`#555555`),T(e,18,a,o-18,1,`#aaaaaa`);for(let t=22;t<o;t+=24)T(e,t,a+6,3,i-8-(a+6),`#555555`),T(e,t-3,i-8,9,3,`#555555`);for(let t of[18,o])D(e,t,a+3,4,`#555555`);let s=w(t*9,30);for(let t=18+s;t<o-8;t+=30)T(e,S(t),a-6,8,6,`#555555`),k(e,S(t),a-6,8,6,`#aaaaaa`);for(let t=0;t<5;t++){let n=S(18+(t+.5)*(o-18)/5),r=a-52;if(T(e,n-16,r,2,44,`#555555`),T(e,n+14,r,2,44,`#555555`),T(e,n-18,r,36,4,`#555555`),T(e,n-18,r,36,1,`#aaaaaa`),t===0){for(let t=0;t<12;t++)T(e,n-12+t/2,r+4+t,24-t,1,t===0?`#aaaaaa`:`#555555`);T(e,n-3,r+16,6,10,`#555555`)}else if(t===1){T(e,n-12,r+4,24,10,`#555555`),k(e,n-12,r+4,24,10,`#aaaaaa`);for(let t=-1;t<=1;t++)T(e,n+t*8-1,r+14,3,10+Math.abs(t)*4,`#555555`)}else if(t===2)T(e,n-10,r+4,20,12,`#555555`),k(e,n-10,r+4,20,12,`#aaaaaa`),T(e,n-2,r+16,4,14,`#aaaaaa`),T(e,n-7,r+30,14,4,`#555555`);else if(t===3)for(let t=0;t<3;t++)T(e,n-12,r+6+t*9,24,7,`#555555`),T(e,n-10,r+8+t*9,4,3,`#000000`),T(e,n+6,r+8+t*9,4,3,`#000000`);else T(e,n-8,r+4,16,8,`#555555`),T(e,n-1,r+12,2,18,`#555555`),T(e,n-6,r+30,12,6,`#555555`),k(e,n-6,r+30,12,6,`#aaaaaa`)}}},critters:{motions:[x.Zip,x.Mirror],count:3,exitLabels:M(`layers.uarch.exit`),draw:({px:e,ink:t,t:n,phase:r,dir:i})=>{e(0,0,6,6,Math.floor(n*6+r)%2==0?`#ffffff`:`#aaaaaa`),e(1,2,4,2,t),e(i>0?5:0,2,1,2,`#ffffff`)}},sound:{timbre:{wave:`square`,filterHz:5400,q:1.2,gainScale:.82,reverbWet:.06,short:!0},root:`C1`,ambienceLevel:.06,drones:F(`C1`,10),critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.voice({freq:1320,at:t,dur:.022,wave:`square`,gain:.17,pan:n,reverb:.05})}}},Ki=`#0e040c`,$=`#4e1440`,qi=`#aa408c`,Ji=`#fac4ec`,Yi=[b(`mc-cartridge`,[[18,12]],e=>{e.r(0,0,18,12,qi),e.r(0,0,18,1,Ji),e.r(2,2,14,5,Ki);for(let t of[6,12])e.disc(t,4,2,$),e.p(t,4,Ji);e.r(4,8,10,3,$)}),b(`mc-fdiv`,[[24,18]],e=>{e.r(0,0,2,16,$),e.r(22,0,2,16,$),e.r(0,0,24,2,qi),e.r(0,14,24,2,qi);for(let t=0;t<4;t++){e.r(2,4+t*3,20,1,$);let n=t===2?2:6;for(let r=0;r<n;r++)e.r(3+r*3,3+t*3,2,3,Ji)}e.r(2,16,3,2,$),e.r(19,16,3,2,$)}),b(`mc-patchram`,[[20,14]],e=>{e.r(0,0,20,12,$),e.r(0,0,20,1,qi);for(let t=0;t<2;t++)for(let n=0;n<4;n++)e.r(2+n*5,3+t*5,3,3,Ki),t*4+n!==6&&e.r(3+n*5,2+t*5,1,3,Ji);e.r(2,12,3,2,$),e.r(15,12,3,2,$)}),b(`mc-seal`,[[16,18]],e=>{e.r(6,0,4,9,$),e.r(6,0,1,9,qi),e.r(4,0,8,2,qi),e.r(3,9,10,3,$),e.disc(8,13,3,qi),e.p(8,13,Ji),e.r(0,15,16,3,$),e.r(0,15,16,1,qi)}),b(`mc-fuse`,[[20,14]],e=>{e.r(2,4,7,8,qi),e.r(11,4,7,8,qi),e.r(2,4,7,1,Ji),e.r(11,4,7,1,Ji),e.r(0,2,2,12,$),e.r(18,2,2,12,$),e.r(0,0,20,2,$),e.r(9,6,2,4,Ji)})],Xi=[b(`mc-camshaft`,[[56,38]],e=>{for(let t of[2,24,44])e.r(t,26,8,12,$),e.r(t,26,8,1,qi),e.r(t+2,23,4,3,$);e.r(0,37,56,1,$),e.r(0,22,52,3,qi),e.r(0,22,52,1,Ji);for(let t=0;t<6;t++){let n=4+t*8,r=t%3==0;e.disc(n+2,23,r?4:3,qi),e.p(n+2,r?19:20,Ji),e.r(n+1,18-(r?2:0),3,4,Ji),e.r(n+2,4-(r?2:0),1,14,$),e.r(n,2-(r?2:0),5,2,qi)}e.r(0,8,52,2,$),e.r(0,8,52,1,qi),e.disc(52,23,4,$),e.disc(52,23,2,qi),e.p(52,23,Ji)})],Zi={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Microcode`,blurb:j(`layers.microcode.blurb`),palette:`rose`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#d65cb4`,hi:`#fac4ec`,tint:`rgba(214, 92, 180, 0.14)`,border:`rgba(214, 92, 180, 0.38)`,anim:`scan`,icon:ni.stackTheme.icon},topicTags:[`hardware`,`security`],library:{own:Yi,anchors:Xi,borrow:{from:`ring-3`,prefix:`mc`,upTo:20},density:3.4,anchorCount:1,far:.25},fog:[14,4,12],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,Ki);for(let n=24;n<t.w;n+=24)A(e,n,r,1,i-r,$);ke(t,.5,24,n=>A(e,0,n,t.w,1,$)),n()},setpiece:{base:({ctx:e,t,cx:n,top:r,bot:i,H:a})=>{let o=S(a*.42),s=n-40,c=r+S(a*.22);for(let t=0;t<10;t++)T(e,s+8+t*14,c-8,4,8,qi),T(e,s+8+t*14,c+o,4,i-12-c-o,qi);T(e,s,c,150,o,$),k(e,s,c,150,o,Ki),T(e,s+1,c+1,148,1,qi),D(e,s+10,c+10,3,Ki),T(e,s+30,c+14,90,o-28,Ki);for(let t=0;t<6;t++)T(e,s+34+t*14,c+18,10,o-36,$);let l=n-150;T(e,l,c,80,o+30,$),k(e,l,c,80,o+30,Ki),T(e,l+1,c+1,78,1,qi);for(let n of[l+22,l+58])Ot(e,n,c+26,12,t*.8,$,Ki,qi,10);T(e,l+10,c+56,60,10,Ki);let u=c+S(o/2);T(e,l+80,u,s-l-80,4,qi);for(let n=l+82+w(t*12,8);n<s;n+=8)T(e,S(n),u+1,2,2,Ki);for(let t of[l+30,l+46])T(e,t,c+66,4,i-12-c-66,$)}},critters:{...Gi.critters,exitLabels:M(`layers.microcode.exit`)},sound:{timbre:Gi.sound.timbre,root:`C1`,ambienceLevel:.06,drones:F(`C1`,8),critterExit:{freq:560,crush:!1},critterCall:Gi.sound.critterCall,cross:(e,t)=>{e.voice({freq:200,toFreq:1400,at:t,dur:.45,wave:`sawtooth`,gain:.05,filterHz:3e3}),e.noiseBurst({at:t+.46,dur:.02,type:`bandpass`,filterHz:5e3,q:2,gain:.3}),e.voice({freq:65.41,at:t+.4,dur:1.2,wave:`triangle`,gain:.15,filterHz:300}),e.voice({freq:207.65,at:t+.5,dur:.6,wave:`square`,gain:.025,filterHz:1200})}}},Qi=[bn(`rtl-nand-press`,[22,22],(e,t)=>{P(e,0,18,22,4,t.d,t.m,t.i),e.r(3,6,3,12,t.m),e.r(16,6,3,12,t.m),P(e,2,3,18,4,t.m,t.l,t.d),e.r(9,7,4,9,t.l),e.r(8,15,6,3,t.d),e.r(5,0,2,3,t.l),e.r(15,0,2,3,t.l),e.r(19,12,3,3,t.l)}),bn(`rtl-flip-latch`,[12,14],(e,t)=>{P(e,1,3,10,10,t.d,t.m,t.i),e.r(3,5,6,6,t.i),e.r(4,6,4,4,t.l),e.r(3,5,6,2,t.m),e.r(10,6,2,4,t.l),e.r(2,13,2,1,t.d),e.r(8,13,2,1,t.d),e.r(0,3,4,1,t.l)}),bn(`rtl-logic-analyzer`,[22,16],(e,t)=>{P(e,0,2,22,12,t.d,t.m,t.i),e.r(2,3,18,7,t.i);for(let n=3;n<19;n+=4)e.r(n,5,2,1,t.l),e.r(n+2,5,1,3,t.l),e.r(n+2,8,2,1,t.l),e.r(n+4>18?18:n+4,5,1,3,t.l);for(let n of[4,9,14])e.r(n,11,2,2,t.l);e.r(2,14,3,2,t.d),e.r(17,14,3,2,t.d)}),bn(`rtl-track-switch`,[14,12],(e,t)=>{P(e,3,5,8,6,t.d,t.m,t.i),e.r(0,6,3,1,t.l),e.r(0,8,3,1,t.l),e.r(11,7,3,1,t.l),e.r(6,1,2,4,t.m),e.r(5,0,4,2,t.l),e.r(2,11,10,1,t.d)}),bn(`rtl-carry-abacus`,[28,32],(e,t)=>{P(e,0,0,28,30,t.d,t.m,t.i),e.r(2,2,24,26,t.i);for(let n=0;n<4;n++){let r=5+n*6;e.r(r,2,1,26,t.m);let i=n>=2?4:1;for(let n=0;n<i;n++)e.r(r-1,4+n*3,3,2,t.l)}e.r(2,2,3,2,t.h),e.r(0,30,28,2,t.d)}),bn(`rtl-shift-rack`,[14,8],(e,t)=>{e.r(0,5,14,2,t.m),e.r(0,5,14,1,t.l),e.r(1,7,2,1,t.d),e.r(11,7,2,1,t.d),e.r(0,2,3,3,t.d),e.p(1,3,t.l);for(let n of[4,7,10,12])e.r(n,1,2,4,t.l)}),bn(`rtl-state-drum`,[12,14],(e,t)=>{P(e,1,11,10,3,t.d,t.m,t.i),P(e,2,2,8,9,t.m,t.l,t.d),e.r(4,4,4,2,t.i),e.r(4,7,4,3,t.l),e.r(10,6,2,3,t.l)}),bn(`rtl-truth-pegboard`,[20,22],(e,t)=>{P(e,1,0,18,16,t.d,t.m,t.i);for(let n=0;n<2;n++)for(let r=0;r<4;r++)e.r(3+r*4,3+n*6,2,2,(n*3+r)%2?t.d:t.l);e.l(5,16,2,21,t.d),e.l(14,16,17,21,t.d)})],$i=[bn(`rtl-htree`,[50,44],(e,t)=>{P(e,19,38,12,6,t.d,t.m,t.i),P(e,21,12,8,26,t.m,t.l,t.d),e.r(23,8,4,4,t.m),e.r(24,5,2,3,t.l),e.r(23,16,4,16,t.i),e.l(25,30,27,18,t.l),e.r(5,4,40,2,t.m),e.r(5,4,40,1,t.l),e.r(24,6,2,6,t.m);for(let n of[0,40])e.r(n+4,6,2,8,t.m),P(e,n,14,10,9,t.d,t.m,t.i),e.r(n+3,16,4,4,t.l),e.r(n+4,23,2,11,t.d),P(e,n,34,10,9,t.d,t.m,t.i),e.r(n+3,36,4,4,t.l);e.r(10,33,11,2,t.m),e.r(29,33,11,2,t.m)})],ea={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Register-transfer_level`,blurb:j(`layers.rtl.blurb`),palette:`blueprint`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#48b4e6`,hi:`#d8f4ff`,tint:`rgba(72, 180, 230, 0.14)`,border:`rgba(72, 180, 230, 0.38)`,anim:`tick`,icon:[`##       `,`  #####  `,`  #    # `,`  # ++  #`,`  # + + #`,`  # ++  #`,`  #    # `,`  #####  `,`##       `]},topicTags:[`hardware`,`languages`,`math`],library:{own:Qi,anchors:$i,borrow:{from:`ring-3`,prefix:`rtl`,upTo:20},density:3.2,anchorCount:2,far:.2},fog:[4,12,24],background:(e,t,{T:n,entities:r})=>{let[i,a]=y(t);A(e,0,i,t.w,a-i,`#000000`),ke(t,.6,26,(r,i)=>{let a=w(n*18+i*23,t.w);A(e,0,r,t.w,1,`#555555`),A(e,a,r,5,1,`#ffffff`)}),r()},setpiece:{base:({ctx:e,W:t,cx:n,cy:r,H:i})=>{let a=Math.min(t-40,300),o=Math.min(i-40,120),s=n-S(a/2),c=r-S(o/2);T(e,s,c,a,o,`#000000`),k(e,s,c,a,o,`#555555`);for(let t of[c+4,c+o-10]){T(e,s+6,t,a-12,1,`#555555`);for(let n=s+8;n<s+a-8;n+=4)(n-s)%24!=0&&T(e,n,t+3,1,1,`#555555`)}let l=r-2;for(let t=c+16;t<c+o-16;t+=4)if(!(t>=l-1&&t<=l+4))for(let n=s+8;n<s+a-8;n+=4)T(e,n,t,1,1,`#555555`);T(e,s+6,l+1,a-12,2,`#555555`);let u=Math.max(2,Math.floor((a-40)/64));for(let t=0;t<u;t++){let n=S(s+(t+.5)*a/u)-18;T(e,n,l-10,36,24,`#555555`),k(e,n,l-10,36,24,`#aaaaaa`),T(e,n,l+1,2,2,`#000000`);for(let t=3;t<34;t+=4)T(e,n+t,l-12,2,2,`#aaaaaa`),T(e,n+t,l+14,2,2,`#aaaaaa`)}let d=(t,n,r,i)=>{let a=Math.max(8,Math.abs(n-t));for(let o=0;o<=a;o++){let s=o/a;T(e,S(t+(n-t)*s),S(r-Math.sin(s*Math.PI)*i),2,2,`#555555`)}};d(s+30,s+90,c+16,10),d(s+a-120,s+a-40,c+o-18,-10),d(S(s+a*.35),S(s+a*.62),l-16,14)}},critters:{motions:[x.Scuttle,x.Grid],count:4,exitLabels:M(`layers.rtl.exit`),draw:({px:e,ink:t,dir:n})=>{e(0,1,6,4,`#aaaaaa`),e(n>0?3:1,0,3,6,`#ffffff`),e(n>0?4:2,2,1,1,t)}},sound:{timbre:{wave:`square`,filterHz:5400,q:1.2,gainScale:.82,reverbWet:.06,short:!0},root:`C1`,ambienceLevel:.06,drones:F(`C1`,5),critterExit:{freq:520,crush:!1},critterCall:Gi.sound.critterCall}},ta=mn({i:`#08060e`,d:`#9448d4`,m:`#24989c`,l:`#e88438`,h:`#f8f6f0`,w:`#e88438`,wl:`#f8f6f0`,o:`#9448d4`,ol:`#e88438`,a:`#f8f6f0`,b:`#24989c`,g:`#24989c`,c:`#f8f6f0`,r:`#e88438`}),na=[b(`cm-finfet`,[[18,14]],e=>{e.r(2,2,14,10,`#24989c`),e.r(7,0,4,14,`#9448d4`),e.r(3,5,3,4,`#e88438`),e.r(12,5,3,4,`#e88438`),e.p(4,6,`#ffffff`),e.p(13,6,`#ffffff`)}),ta(`cm-tub`,[24,16],(e,t)=>{P(e,0,4,11,10,t.d,t.l,t.i),P(e,13,4,11,10,t.l,t.h,t.d),e.r(2,6,7,1,t.m),e.r(15,6,7,1,t.d),e.r(11,0,2,14,t.m),e.r(11,0,1,14,t.h),e.r(2,14,3,2,t.d),e.r(19,14,3,2,t.d)}),ta(`cm-void`,[14,10],(e,t)=>{e.r(1,6,3,4,t.d),e.r(10,6,3,4,t.d),P(e,0,2,14,5,t.l,t.h,t.d),e.r(5,2,4,1,t.i),e.r(6,3,3,1,t.i),e.r(7,4,1,1,t.i)}),ta(`cm-busbar`,[20,18],(e,t)=>{e.r(2,2,3,15,t.h),e.r(15,2,3,15,t.h),e.r(2,2,1,15,t.m),e.r(0,16,20,2,t.d);for(let[n,r]of[[3,t.l],[8,t.d],[13,t.m]])P(e,3,n,14,3,r,t.h,t.i);for(let n of[6,11])e.r(7,n,2,2,t.i),e.r(12,n,2,2,t.i)}),ta(`cm-probe`,[14,12],(e,t)=>{P(e,0,9,7,3,t.d,t.m,t.i),e.r(2,3,2,6,t.m),e.l(3,3,10,9,t.h),e.p(10,9,t.l),P(e,8,10,6,2,t.m,t.h,t.d)}),ta(`cm-cmp`,[30,24],(e,t)=>{P(e,8,18,14,6,t.d,t.m,t.i),P(e,2,14,26,5,t.m,t.h,t.d),P(e,8,10,14,4,t.l,t.h,t.d),e.r(14,2,3,8,t.m),P(e,14,0,14,3,t.l,t.h,t.d),e.r(2,15,26,1,t.h)}),ta(`cm-mask`,[12,14],(e,t)=>{P(e,1,11,10,3,t.d,t.m,t.i),P(e,2,0,8,12,t.d,t.m,t.i),e.r(3,1,6,10,t.h);for(let n of[4,7])e.r(n,2,1,8,t.m);for(let n of[4,7])e.r(3,n,6,1,t.m)}),ta(`cm-capacitor`,[12,12],(e,t)=>{P(e,0,9,12,3,t.d,t.l,t.i),e.r(2,1,2,9,t.h),e.r(8,1,2,9,t.h),e.r(4,2,4,8,t.m),e.r(4,2,1,8,t.b)})],ra=[b(`cm-viatower`,[[52,42]],e=>{for(let t=4;t<38;t+=8)e.r(2,t,48,3,`#e88438`);for(let t=8;t<46;t+=12){e.r(t,2,4,38,`#9448d4`);for(let n=5;n<38;n+=8)e.r(t+1,n,2,2,`#ffffff`)}})],ia={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/CMOS`,blurb:j(`layers.cmos.blurb`),palette:`wafer`,form:`raw`,cursor:`underscore`,stackTheme:{accent:`#b478f0`,hi:`#52d6da`,tint:`rgba(180, 120, 240, 0.14)`,border:`rgba(180, 120, 240, 0.38)`,anim:`pulse`,icon:ui.stackTheme.icon},topicTags:[`hardware`,`math`,`graphics`],library:{own:na,anchors:ra,borrow:{from:`ring-3`,prefix:`cm`,upTo:20},density:3.4,anchorCount:2,far:.25},fog:[8,6,14],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#08060e`),ke(t,.45,28,(n,r)=>A(e,0,n,t.w,1,r%2?`#24989c`:`#9448d4`)),n()},setpiece:{base:({ctx:e,t,W:n,top:r,bot:i,cy:a,H:o})=>{for(let t=r+16;t<i-20;t+=44)T(e,10,t+6,n-20,8,`#24989c`);for(let t=24;t<n-20;t+=32){T(e,t+2,r+4,4,o-8,`#9448d4`);for(let n=r+24;n<i-20;n+=44)T(e,t+2,n+6,4,4,`#24989c`)}for(let r of[a-18,a+16])T(e,0,r+3,n,4,`#e88438`),T(e,w(t*20+r,n),r+3,12,4,`#24989c`)}},critters:{motions:[x.Scuttle,x.Float],count:4,exitLabels:M(`layers.cmos.exit`),draw:({px:e,ink:t,t:n,phase:r,perched:i})=>{let a=i?0:Math.floor(n*9+r)%2;e(1,0,4,1,`#e88438`),e(0,1,6,5,`#e88438`),e(1,1,2,1,`#ffd0a0`),e(1,2,1,1,t),e(4,2,1,1,t),e(-1,2+a,1,1,`#b85a1c`),e(-1,4-a,1,1,`#b85a1c`),e(6,2+a,1,1,`#b85a1c`),e(6,4-a,1,1,`#b85a1c`)},alt:{motions:[x.Float],draw:({px:e,ink:t,dir:n,tick:r})=>{e(1,0,4,1,`#24989c`),e(0,1,6,5,`#24989c`),e(1,1,2,1,`#8ff0ee`),e(1,3,1,1,t),e(4,3,1,1,t),e(n>0?-3:6,4,3,1,`#24989c`),e(n>0?-4:9,r?3:4,1,1,`#24989c`)}}},sound:{timbre:{wave:`triangle`,filterHz:3200,q:1.8,gainScale:.82,reverbWet:.18},root:`C1`,ambienceLevel:.06,drones:F(`C1`,8),critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.fmVoice({carrierHz:660,modRatio:3.1,modIndex:120,at:t,dur:.09,gain:.18,pan:n})}}},aa=mn({i:`#080412`,d:`#3a1876`,m:`#8e4ee8`,l:`#f4ecff`,h:`#f4ecff`,w:`#8e4ee8`,wl:`#f4ecff`,o:`#3a1876`,ol:`#8e4ee8`,a:`#f4ecff`,b:`#f4ecff`,g:`#8e4ee8`,c:`#f4ecff`,r:`#f4ecff`}),oa=[aa(`li-lattice`,[18,16],(e,t)=>{P(e,5,14,8,2,t.d,t.m,t.i),e.r(8,12,2,3,t.d),e.disc(9,7,7,t.m),e.disc(9,7,6,t.d);for(let n=2;n<13;n+=3)for(let r=4;r<15;r+=3)e.p(r,n,t.m);e.r(5,3,2,1,t.l),e.p(11,8,t.l),e.p(10,8,t.i)}),aa(`li-boule`,[34,16],(e,t)=>{P(e,10,13,18,3,t.d,t.m,t.i),e.r(12,11,2,2,t.d),e.r(24,11,2,2,t.d),P(e,12,2,20,10,t.m,t.l,t.d),e.r(8,3,4,8,t.m),e.r(5,5,3,4,t.m),e.r(3,6,2,2,t.l),e.r(0,7,3,1,t.l),e.r(8,3,4,1,t.l),e.r(14,5,1,4,t.l)}),aa(`li-grating`,[12,14],(e,t)=>{P(e,2,0,8,10,t.m,t.l,t.d);for(let n=3;n<9;n+=2)e.r(n,1,1,8,t.d);e.r(5,10,2,2,t.d),P(e,2,12,8,2,t.d,t.m,t.i)}),aa(`li-wafer-boat`,[20,18],(e,t)=>{P(e,1,15,18,3,t.d,t.m,t.i),e.r(1,2,2,13,t.d),e.r(17,2,2,13,t.d),e.r(2,2,16,1,t.m);for(let n=0;n<4;n++)P(e,5+n*3,1,2,13,t.m,t.l,t.d),e.p(5+n*3,1,t.l);e.r(2,12,16,1,t.d)}),aa(`li-coater`,[14,12],(e,t)=>{P(e,2,6,10,6,t.d,t.m,t.i),P(e,1,4,12,2,t.m,t.l,t.d),e.r(11,0,3,1,t.m),e.r(12,0,1,3,t.m),e.r(5,1,7,1,t.m),e.r(5,2,1,2,t.l)}),b(`li-mask`,[[18,18]],e=>{e.frame(0,0,18,18,`#aaaaaa`),e.r(3,3,5,5,`#555555`),e.r(10,9,5,6,`#555555`)}),b(`li-resist`,[[20,8]],e=>{e.r(0,4,20,4,`#555555`);for(let t=0;t<4;t++)e.r(2+t*5,0,3,5,`#aaaaaa`)})],sa=[b(`li-reticle`,[[48,48]],e=>{e.disc(24,24,22,`#555555`),e.disc(24,24,16,`#aaaaaa`),e.disc(24,24,10,`#000000`),e.disc(24,24,7,`#ffffff`),e.r(23,2,2,44,`#555555`),e.r(2,23,44,2,`#555555`)})],ca={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Photolithography`,blurb:j(`layers.litho.blurb`),palette:`euv`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#9a68f0`,hi:`#f4ecff`,tint:`rgba(154, 104, 240, 0.14)`,border:`rgba(154, 104, 240, 0.38)`,anim:`scan`,icon:Ii.stackTheme.icon},topicTags:[`hardware`,`math`,`graphics`],library:{own:oa,anchors:sa,borrow:{from:`ring-3`,prefix:`li`,upTo:22},density:2.8,anchorCount:1,far:.2},fog:[8,4,18],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),ke(t,.35,18,(n,r)=>{for(let i=r%2*8;i<t.w;i+=16)A(e,i,n,1,1,`#555555`)}),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o})=>{let s=S(n*.08),c=S(n*.92),l=i+12,u=a-12;k(e,s,l,c-s,u-l,`#555555`),k(e,s+2,l+2,c-s-4,u-l-4,`#555555`);for(let t=s+8;t<c-4;t+=24)T(e,t,l+4,2,2,`#aaaaaa`),T(e,t,u-6,2,2,`#aaaaaa`);let d=S(n*.2),f=o+18;D(e,d,f,18,`#555555`),O(e,d,f,18,`#aaaaaa`);for(let t=-60;t<=60;t+=6){let n=t*Math.PI/180;T(e,d-S(Math.cos(n)*12),f+S(Math.sin(n)*12),2,2,`#aaaaaa`)}D(e,d+2,f,2,`#aaaaaa`),T(e,d-4,f+18,8,u-4-(f+18),`#555555`);let p=[S(n*.34),l+26],m=[r,l+14],h=[S(n*.68),o-4],ee=S(Math.sin(t*.3)*Math.min(40,n*.08)),g=[r+30+ee,u-24];E(e,d,f,p[0],p[1],`#555555`),E(e,p[0],p[1],m[0],m[1]+4,`#555555`),E(e,m[0],m[1]+4,h[0],h[1],`#555555`),E(e,h[0],h[1],r+30,g[1],`#555555`);for(let[t,n]of[p,h])T(e,t-8,n-2,16,4,`#aaaaaa`),T(e,t-1,n+2,2,Math.max(4,u-4-(n+2)),`#555555`);T(e,m[0]-28,m[1],56,4,`#aaaaaa`);for(let t=0;t<6;t++)T(e,m[0]-22+t*8,m[1]+1,4,2,`#555555`);T(e,m[0]-32,m[1]-3,64,3,`#555555`),T(e,s+40,u-12,c-s-80,3,`#555555`),T(e,g[0]-30,g[1]+4,60,8,`#555555`),k(e,g[0]-30,g[1]+4,60,8,`#aaaaaa`),T(e,g[0]-22,g[1]+1,44,3,`#aaaaaa`)}},critters:{motions:[x.Fly,x.Float],count:3,exitLabels:M(`layers.litho.exit`),draw:({px:e,ink:t,t:n,phase:r})=>{let i=Math.floor(n*7+r)%2==0;e(1,0,4,1,`#ffffff`),e(0,1,6,5,i?`#aaaaaa`:`#555555`),e(1,2,1,1,t),e(4,2,1,1,t),e(2,4,2,1,`#ffffff`),e(-1,i?2:3,1,2,`#ffffff`),e(6,i?2:3,1,2,`#ffffff`)}},sound:{timbre:{wave:`sine`,filterHz:2600,q:1.2,gainScale:.76,reverbWet:.38},root:`C1`,ambienceLevel:.06,drones:F(`C1`,2),critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{let r=880+Math.random()*320;e.voice({freq:r,toFreq:r*1.12,at:t,dur:.14,wave:`sine`,gain:.16,pan:n,reverb:.35})}}},la=[xn(`bg-tunnel-wall`,[20,18],(e,t)=>{P(e,3,1,14,15,t.d,t.m,t.i),e.r(5,3,10,11,t.i),e.r(5,3,10,1,t.m),e.disc(10,9,2,t.l),e.disc(10,9,1,t.h),P(e,1,16,18,2,t.d,t.m,t.i)}),xn(`bg-wave-tank`,[32,22],(e,t)=>{P(e,2,2,28,16,t.d,t.m,t.i),e.r(4,4,24,12,t.i);for(let n=5;n<27;n+=4)e.r(n,7,2,1,t.l),e.r(n+2,7,1,5,t.l),e.r(n+2,12,2,1,t.l),e.r(n+4>26?26:n+4,7,1,5,t.l);e.r(0,8,3,2,t.m),e.r(0,6,1,6,t.l);for(let n of[4,10,22,27])e.r(n,18,2,4,t.d)}),xn(`bg-photon-lamp`,[16,20],(e,t)=>{P(e,5,16,6,4,t.d,t.m,t.i),e.r(6,13,4,3,t.m),e.r(7,5,2,1,t.l),e.r(6,6,4,1,t.l),e.r(5,7,6,2,t.m),e.r(4,9,8,2,t.m),e.r(3,11,10,2,t.d),e.r(3,11,10,1,t.m),e.r(9,3,6,1,t.m),e.disc(12,1,1,t.l)}),xn(`bg-led-bulb`,[10,14],(e,t)=>{e.r(3,0,4,1,t.m),e.r(2,1,6,1,t.m),e.r(1,2,8,5,t.m),e.r(2,7,6,1,t.m),e.r(2,2,1,5,t.l),e.r(4,3,2,3,t.l),e.p(5,2,t.h),P(e,2,8,6,2,t.d,t.m,t.i),e.r(3,10,1,4,t.d),e.r(6,10,1,4,t.d)}),xn(`bg-fermi-gauge`,[8,14],(e,t)=>{e.r(0,0,8,2,t.m),e.r(0,12,8,2,t.m),e.r(2,2,4,10,t.i),e.r(2,7,4,5,t.m),e.r(2,6,4,1,t.l)}),xn(`bg-dopant-cruet`,[10,12],(e,t)=>{P(e,2,0,6,3,t.l,t.h,t.m),e.p(3,1,t.i),e.p(6,1,t.i),P(e,1,3,8,8,t.m,t.l,t.d),e.r(3,7,4,3,t.l),e.r(2,11,6,1,t.d)}),xn(`bg-zener-gate`,[8,14],(e,t)=>{e.r(1,1,6,2,t.m),e.r(1,11,6,2,t.m),e.r(2,3,4,8,t.d),e.r(2,3,1,8,t.m),e.p(3,4,t.l),e.p(4,5,t.l),e.p(3,6,t.l),e.p(4,7,t.l),e.p(3,8,t.l),e.p(4,9,t.l)}),b(`bg-hole`,[[10,10]],e=>{e.disc(5,5,4,`#aaaaaa`),e.disc(5,5,2,`#000000`)})],ua=[xn(`bg-diagram`,[52,40],(e,t)=>{e.r(0,8,3,22,t.d),e.r(49,8,3,22,t.d),P(e,0,2,52,6,t.d,t.m,t.i),P(e,0,30,52,6,t.d,t.m,t.i);for(let n of[2,24,46])e.r(n,36,4,4,t.d);for(let n=0;n<5;n++){let r=8+n*9;e.r(r,8,4,22,t.m),e.r(r+1,8,2,22,t.i),e.r(r+1,11+n*7%15,2,2,t.l)}})],da={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Band_gap`,blurb:j(`layers.bandgap.blurb`),palette:`abyss`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#64bce6`,hi:`#e6f8ff`,tint:`rgba(100, 188, 230, 0.14)`,border:`rgba(100, 188, 230, 0.38)`,anim:`pulse`,icon:Ii.stackTheme.icon},topicTags:[`hardware`,`math`],library:{own:la,anchors:ua,borrow:{from:`ring-3`,prefix:`bg`,upTo:21},density:2.4,anchorCount:1,far:.15},fog:[3,4,10],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#000000`),Ae(e,t,t.top,t.bottom+14,[[0,`rgba(76,168,214,0.18)`],[.5,`rgba(3,4,10,0)`],[1,`rgba(76,168,214,0.22)`]]),n()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a})=>{let o=a-22;T(e,20,o,n-40,6,`#555555`),T(e,20,o,n-40,1,`#aaaaaa`);for(let t of[40,n-48]){for(let n=o+6;n<a-6;n+=3)T(e,t+((n>>1)%2?0:3),n,6,1,`#555555`);T(e,t-4,a-6,14,3,`#555555`)}let s=Math.min(n-120,220),c=r-S(s/2),l=o-10;T(e,c,l,s,10,`#555555`),k(e,c,l,s,10,`#aaaaaa`);for(let t=c+6;t<c+s-4;t+=10)D(e,t,l-3,4,`#555555`),O(e,t,l-3,4,`#aaaaaa`);let u=S(i+(o-i)*.25);for(let t of[c-14,c+s+8])T(e,t,u,6,o-u,`#555555`),T(e,t,u,1,o-u,`#aaaaaa`);T(e,c-14,u-6,s+28,6,`#555555`),T(e,c-14,u-6,s+28,1,`#aaaaaa`);let d=S(r+Math.sin(t*.3)*(s/2-12));T(e,d-8,u,16,8,`#555555`),k(e,d-8,u,16,8,`#aaaaaa`);let f=l-14;T(e,d-4,u+8,8,f-u-8,`#555555`);for(let t=u+12;t<f-4;t+=8)T(e,d-4,t,8,1,`#aaaaaa`);for(let t=0;t<6;t++)T(e,d-3+S(t/2),f+t,6-t,1,`#aaaaaa`)}},critters:{motions:[x.Float,x.Grid],count:3,exitLabels:M(`layers.bandgap.exit`),draw:({px:e})=>{e(0,0,6,6,`#555555`),e(2,2,2,2,`#ffffff`),e(0,2,1,2,`#aaaaaa`),e(5,2,1,2,`#aaaaaa`)}},sound:{timbre:{wave:`sine`,filterHz:2600,q:1.2,gainScale:.76,reverbWet:.38},root:`C1`,ambienceLevel:.06,drones:F(`C1`,7),critterExit:{freq:520,crush:!1},critterCall:ca.sound.critterCall}},fa={R:40,diskIn:1.35,diskOut:3.7,tilt:.5,idleSpin:.35},pa=(()=>{let e=7,t=()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};return Array.from({length:900},()=>({f:t()**1.6,a:t()*Math.PI*2}))})();function ma(e,t,n){let r=t*(fa.diskIn+(fa.diskOut-fa.diskIn)*e.f);return{r,a:e.a+n*(t*fa.diskIn/r)**1.5}}function ha(){return!1}let ga=[xn(`la-thermometer`,[8,14],(e,t)=>{P(e,0,0,8,14,t.m,t.l,t.d),e.r(3,2,2,8,t.i),e.disc(4,11,2,t.i),e.r(3,2,2,1,t.l),e.p(4,11,t.d)}),xn(`la-bellows`,[16,22],(e,t)=>{P(e,4,19,8,3,t.d,t.m,t.i),e.r(2,1,12,3,t.m),e.r(0,0,3,2,t.l),e.r(13,0,3,2,t.l);for(let n=4;n<19;n+=2){let r=n%4==0?12:8;e.r(8-r/2,n,r,1,t.m),e.r(8-r/2,n+1,r,1,t.d)}}),xn(`la-demon`,[12,10],(e,t)=>{P(e,0,2,12,8,t.d,t.m,t.i),e.r(5,2,2,8,t.m),e.r(5,5,2,2,t.i),e.r(5,4,2,1,t.l),e.r(5,0,2,2,t.l)}),xn(`la-szilard`,[26,18],(e,t)=>{P(e,6,13,12,5,t.d,t.m,t.i),P(e,1,5,21,8,t.m,t.l,t.d),e.r(2,6,19,6,t.i),e.r(11,5,2,8,t.l),e.disc(23,3,1,t.m),e.r(24,4,1,7,t.l),e.r(22,11,4,4,t.l)}),xn(`la-radiator`,[30,30],(e,t)=>{P(e,1,2,24,3,t.m,t.l,t.d),P(e,1,23,24,3,t.m,t.l,t.d);for(let n=0;n<6;n++)e.r(2+n*4,5,3,18,t.m),e.r(2+n*4,5,1,18,t.l),e.r(4+n*4,5,1,18,t.d);for(let n of[2,20])e.r(n,26,3,4,t.d);e.r(25,13,2,2,t.m),e.disc(27,14,2,t.l),e.p(27,14,t.d)}),xn(`la-pendulum`,[12,14],(e,t)=>{e.l(6,0,1,12,t.m),e.l(6,0,11,12,t.m),e.r(6,2,1,7,t.l),e.disc(6,10,2,t.l),e.r(0,12,12,2,t.d)}),xn(`la-calorimeter`,[14,12],(e,t)=>{P(e,2,3,10,8,t.m,t.l,t.d),P(e,1,2,12,2,t.l,t.h,t.m),e.p(2,3,t.i),e.p(11,3,t.i),e.r(0,5,2,3,t.d),e.r(12,5,2,3,t.d),e.r(5,0,4,2,t.m),e.p(6,0,t.l),e.r(2,11,10,1,t.d)}),b(`la-lonebit`,[[8,8]],e=>{e.r(1,1,6,6,`#aaaaaa`),e.r(3,3,2,2,`#ffffff`)})],_a=[b(`la-horizon`,[[48,36]],e=>{e.disc(24,18,14,`#555555`),e.disc(24,18,10,`#000000`),e.disc(24,18,6,`#aaaaaa`),e.disc(24,18,4,`#000000`),e.r(2,17,44,2,`#555555`)},{anim:(e,t,n,r,i)=>{let a=i*.9;e.r(24+S(Math.cos(a)*6),18+S(Math.sin(a)*6),2,2,`#ffffff`)},noFlip:!0})];function va(e,t,n,r){let{R:i,tilt:a}=fa,o=r*fa.idleSpin,s=r=>{if(!ha())for(let s of pa){let{r:c,a:l}=ma(s,i,o);Math.sin(l)>0===r&&(e.fillStyle=qe(s.f<.35&&Math.cos(l)<0?`#555555`:s.f<.6?`#333333`:`#222222`),e.fillRect(Math.round(t+c*Math.cos(l)),Math.round(n+c*Math.sin(l)*a),1,1))}};s(!1),D(e,t,n,i,`#000000`),O(e,t,n,i+1,`#555555`),s(!0)}let ya={family:`ring-3`,wiki:`https://en.wikipedia.org/wiki/Landauer%27s_principle`,blurb:j(`layers.landauer.blurb`),palette:`abyss`,form:`raw`,cursor:`bit`,stackTheme:{accent:`#9ce0ff`,hi:`#ffffff`,tint:`rgba(156, 224, 255, 0.14)`,border:`rgba(156, 224, 255, 0.42)`,anim:`beat`,icon:Ii.stackTheme.icon},topicTags:[`math`,`hardware`],library:{own:ga,anchors:_a,borrow:{from:`ring-3`,prefix:`la`,upTo:21},density:1.8,anchorCount:1,far:0},open:`bottom`,fog:[3,4,10],background:(e,t,{T:n,entities:r})=>{let[i,a]=y(t);if(A(e,0,i,t.w,a-i,`#000000`),!t.reduced&&!ha()){let r=Math.floor(n*.6);if(v(r*31)>.55){let n=v(r*17)*t.w,o=i+v(r*23)*Math.max(20,a-i);for(let t=0;t<12;t++)A(e,n+t,o+t,1,1,t>8?`#ffffff`:`#555555`)}}r()},setpiece:{base:({ctx:e,t,W:n,cx:r,top:i,bot:a,cy:o})=>{va(e,r,a+46,t);let s=w(t*.28,1),c=o-18;if(s<.65)Math.floor(t*.28)%2==1?(T(e,r-2,c-9,4,18,`#ffffff`),T(e,r-5,c-6,3,2,`#ffffff`),T(e,r-6,c+7,12,2,`#ffffff`)):(k(e,r-6,c-9,12,18,`#ffffff`),k(e,r-5,c-8,10,16,`#ffffff`));else{let t=(s-.65)/.35;O(e,r,c,6+S(t*36),`#ffffff`),O(e,r,c,3+S(t*22),`#aaaaaa`);for(let n=0;n<8;n++){let i=n*C/8+t*.4;T(e,r+Math.cos(i)*(8+t*32),c+Math.sin(i)*(8+t*32),2,2,`#ffffff`)}}let l=Math.floor(t*.55);if(t>0&&!ha()&&v(l*47+3)>.58){let t=S(v(l*13)*n*.55),r=i+12;E(e,t,r,t+130,r+130,`#aaaaaa`),T(e,t+128,r+128,5,5,`#ffffff`)}},detail:({ctx:e,t,W:n,top:r,H:i})=>{if(!ha())for(let a=0;a<10;a++)Math.floor(t*.8+a*2.1)%4==0&&T(e,v(a*41+1)*n,r+v(a*43+2)*i,2,2,`#aaaaaa`)}},critters:{motions:[x.Float],count:2,exitLabels:M(`layers.landauer.exit`),draw:({px:e,ink:t,t:n,phase:r})=>{let i=Math.floor(n*2+r)%2==0;e(0,0,6,6,`#aaaaaa`),e(2,1,i?2:3,4,`#ffffff`),i||e(3,2,1,2,t)}},sound:{timbre:{wave:`sine`,filterHz:2600,q:1.2,gainScale:.76,reverbWet:.38},root:`C1`,ambienceLevel:.06,drones:F(`C1`,0),critterExit:{freq:520,crush:!1},critterCall:(e,t,n)=>{e.voice({freq:110,toFreq:110*1.12,at:t,dur:.14,wave:`sine`,gain:.16,pan:n,reverb:.35})}}},ba=[b(`spa-sauna`,[[22,22]],e=>{e.r(0,0,22,22,`#2d1c14`),e.r(1,1,20,3,`#c87e4b`),e.r(1,4,20,17,`#a86234`),e.r(2,4,18,1,`#e6a670`),e.r(3,6,8,14,`#7a4221`),e.r(4,7,6,4,`#ffd080`),e.r(4,12,6,8,`#8f502a`),e.r(9,13,1,2,`#f0d8a0`),e.r(13,6,7,5,`#f0e8d8`),e.t(`SLAB`,13,10,`#2d1c14`);for(let t=12;t<19;t+=2)e.r(13,t,7,1,`#7a4221`);e.r(1,20,20,1,`#683619`)},{text:!0}),b(`spa-towels`,[[14,16]],e=>{e.r(0,0,14,16,`#2d1c14`),e.r(1,1,12,14,`#8f502a`),e.r(2,2,10,3,`#e8f4f2`),e.r(2,2,10,1,`#ffffff`),e.r(2,6,10,3,`#9ad9d4`),e.r(2,6,10,1,`#d4f5f0`),e.r(2,10,10,3,`#f0d8a0`),e.r(1,14,2,2,`#683619`),e.r(11,14,2,2,`#683619`)}),b(`spa-lantern`,[[10,18]],e=>{e.r(2,0,6,3,`#2d1c14`),e.r(3,1,4,1,`#a8b0b8`),e.r(0,3,10,3,`#2d1c14`),e.r(1,4,8,1,`#cfd6dc`),e.r(2,6,6,6,`#2d1c14`),e.r(3,7,4,4,`#ffd080`),e.r(1,12,8,6,`#2d1c14`),e.r(3,12,4,4,`#8f98a0`),e.r(2,15,6,2,`#727a82`)},{anim:(e,t,n,r,i)=>{Math.floor(i*4)%2==0&&e.r(4,8,2,2,`#fff6cc`)}}),b(`spa-bucket`,[[12,12]],e=>{e.r(1,3,10,9,`#2d1c14`),e.r(2,4,8,7,`#c87e4b`),e.r(2,4,8,1,`#e6a670`),e.r(2,6,8,1,`#7a4221`),e.r(2,9,8,1,`#7a4221`),e.r(7,0,2,4,`#2d1c14`),e.r(8,1,1,3,`#e6a670`)}),b(`spa-rocks`,[[18,11]],e=>{e.r(2,6,14,5,`#2d1c14`),e.r(3,7,12,3,`#727a82`),e.r(4,7,8,1,`#a8b0b8`),e.r(4,3,10,4,`#2d1c14`),e.r(5,4,8,2,`#8f98a0`),e.r(6,0,6,3,`#2d1c14`),e.r(7,1,4,1,`#cfd6dc`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*3)%3;e.glow(9,2-a,3,`rgba(232,248,246,0.45)`)}}),b(`spa-fountain`,[[16,16]],e=>{e.r(0,9,16,7,`#2d1c14`),e.r(1,10,14,5,`#727a82`),e.r(2,10,12,2,`#5cc8c0`),e.r(9,2,5,8,`#2d1c14`),e.r(10,3,3,6,`#629e54`),e.r(4,3,7,3,`#2d1c14`),e.r(5,4,5,1,`#84c472`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*6)%4;e.r(4,6+a,1,2,`#a8f0ea`)}}),b(`spa-robe`,[[12,18]],e=>{e.r(4,0,4,3,`#2d1c14`),e.r(5,1,2,16,`#8f502a`),e.r(1,3,10,11,`#2d1c14`),e.r(2,4,8,9,`#d4f5f0`),e.r(2,4,8,1,`#ffffff`),e.r(2,8,8,1,`#5cc8c0`),e.r(3,16,6,2,`#2d1c14`),e.r(4,16,4,1,`#683619`)}),b(`spa-stool`,[[12,10]],e=>{e.r(0,0,12,4,`#2d1c14`),e.r(1,1,10,2,`#c87e4b`),e.r(1,1,10,1,`#e6a670`),e.r(1,4,3,6,`#2d1c14`),e.r(2,4,1,5,`#8f502a`),e.r(8,4,3,6,`#2d1c14`),e.r(9,4,1,5,`#8f502a`)}),b(`spa-slippers`,[[10,8]],e=>{e.r(0,1,4,7,`#2d1c14`),e.r(1,2,2,5,`#e8f4f2`),e.r(1,3,2,2,`#5cc8c0`),e.r(6,1,4,7,`#2d1c14`),e.r(7,2,2,5,`#e8f4f2`),e.r(7,3,2,2,`#5cc8c0`)}),b(`spa-teapot`,[[12,10]],e=>{e.r(1,8,10,2,`#2d1c14`),e.r(2,2,7,6,`#2d1c14`),e.r(3,3,5,4,`#585e66`),e.r(4,1,3,1,`#8f98a0`),e.r(9,3,2,2,`#585e66`),e.r(0,4,2,2,`#585e66`)}),b(`spa-candle`,[[8,12]],e=>{e.r(1,5,6,7,`#2d1c14`),e.r(2,6,4,5,`#f0e8d8`),e.r(3,2,2,3,`#ffb84d`),e.r(3,1,1,2,`#fff4b8`)}),b(`spa-bamboo`,[[10,20]],e=>{e.r(1,13,8,7,`#2d1c14`),e.r(2,14,6,5,`#727a82`),e.r(4,1,2,12,`#629e54`),e.r(2,4,2,2,`#84c472`),e.r(6,7,2,2,`#84c472`)}),b(`spa-incense`,[[12,10]],e=>{e.r(1,6,10,4,`#2d1c14`),e.r(2,7,8,2,`#8f98a0`),e.r(4,4,4,2,`#c87e4b`),e.r(5,1,1,3,`#d4f5f0`)}),b(`spa-mat`,[[18,8]],e=>{e.r(0,1,18,6,`#2d1c14`),e.r(1,2,16,4,`#c8b882`),e.r(1,2,2,4,`#5cc8c0`),e.r(15,2,2,4,`#5cc8c0`)}),b(`spa-basin`,[[14,12]],e=>{e.r(0,3,14,9,`#2d1c14`),e.r(1,4,12,7,`#727a82`),e.r(2,4,10,2,`#5cc8c0`),e.r(4,4,4,1,`#a8f0ea`)}),b(`spa-gong`,[[14,18]],e=>{e.r(1,0,12,3,`#2d1c14`),e.r(2,1,10,1,`#8f502a`),e.r(1,3,2,15,`#683619`),e.r(11,3,2,15,`#683619`),e.r(3,4,8,8,`#2d1c14`),e.r(4,5,6,6,`#e0a040`),e.r(6,7,2,2,`#fff4b8`)}),b(`spa-oil`,[[8,12]],e=>{e.r(1,10,6,2,`#2d1c14`),e.r(2,4,4,6,`#2d1c14`),e.r(3,5,2,4,`#5cc8c0`),e.r(3,2,2,2,`#8f502a`)}),b(`spa-pillow`,[[12,8]],e=>{e.r(0,1,12,6,`#2d1c14`),e.r(1,2,10,4,`#e8f4f2`),e.r(1,2,10,1,`#ffffff`),e.r(5,2,2,4,`#5cc8c0`)}),b(`spa-screen`,[[16,20]],e=>{e.r(0,0,16,20,`#2d1c14`),e.r(1,1,6,18,`#e8f4f2`),e.r(9,1,6,18,`#d4f5f0`),e.r(7,1,2,18,`#683619`);for(let t=5;t<18;t+=5)e.r(1,t,14,1,`#8f502a`)}),b(`spa-slab`,[[18,10]],e=>{e.r(0,1,18,9,`#2d1c14`),e.r(1,2,16,3,`#8f98a0`),e.r(1,2,16,1,`#cfd6dc`),e.r(2,5,3,4,`#585e66`),e.r(13,5,3,4,`#585e66`)})],xa=[b(`spa-pool-anchor`,[[44,28]],e=>{e.r(0,8,44,20,`#2d1c14`),e.r(1,9,42,18,`#8f98a0`),e.r(2,9,40,2,`#cfd6dc`),e.r(3,12,38,12,`#3baea8`),e.r(4,13,36,9,`#5cc8c0`),e.r(6,14,14,2,`#a8f0ea`),e.r(24,17,12,2,`#a8f0ea`),e.r(34,4,8,6,`#2d1c14`),e.r(35,5,6,4,`#c87e4b`),e.r(4,2,14,7,`#2d1c14`),e.r(5,3,12,5,`#f0e8d8`),e.t(`POOL`,6,7,`#2d1c14`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*2)%4,o=Math.floor(i*2+2)%4;e.glow(12,7-a,4,`rgba(232,248,246,0.4)`),e.glow(28,8-o,4,`rgba(232,248,246,0.35)`)},text:!0})],Sa={family:`libraries`,wiki:`https://en.wikipedia.org/wiki/Slab_allocation`,blurb:j(`layers.slab-spa.blurb`),palette:`full`,form:`repl`,cursor:`ibeam`,stackTheme:{accent:`#5cc8c0`,hi:`#d4f5f0`,tint:`rgba(92, 200, 192, 0.16)`,border:`rgba(92, 200, 192, 0.44)`,anim:`pulse`,icon:[`  +   +  `,`   +   + `,`         `,`#########`,`#+++++++#`,`#+#+++#+#`,`#########`,` #     # `,`#########`]},topicTags:[`os`,`dsa`,`hardware`],library:{own:ba,anchors:xa,density:2.8,anchorCount:1,far:0},open:`top`,floors:(e,t,n)=>{let r=Math.max(e,t-260),i=t-6,a=Math.max(120,i-r),o=S(r+a*.44),s=Math.min(n*.72,260),c=Math.max(18,S(n*.08)),l=Math.min(n-18,S(n*.92)),u=i-14,d=(l-c)*.5/s,f=(u-o)/s,p=2.75,m=S(n/2-d*s/p),h=S(n/2+d*s/p);return[{kind:`trapezoid`,yTop:S(o+f*s/p)+4,yBottom:u-2,xTopLeft:m+4,xTopRight:h-4,xBottomLeft:c+4,xBottomRight:l-4},{kind:`ledge`,y:u,xLeft:4,xRight:n-4}]},fog:[24,52,54],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#1e3c3e`),Ae(e,t,t.top,t.bottom+14,[[0,`rgba(168,240,234,0.2)`],[.55,`rgba(42,92,94,0.12)`],[1,`rgba(120,66,38,0.22)`]]),n()},setpiece:{base:({ctx:e,W:t,cx:n,top:r,bot:i,H:a})=>{let o=S(r+a*.44),s=Math.min(t*.72,260),c=(e,t,r)=>[S(n+e*s/r),S(o+t*s/r)];T(e,0,r,t,a,`#182b2e`);for(let n=r;n<i;n+=10){T(e,0,n,t,1,`#101d20`);let i=(n-r)/10%2==0?0:12;for(let r=i;r<t;r+=24)T(e,r,n+1,1,9,`#101d20`),T(e,r+1,n+1,22,1,`#233b3f`)}let l=Math.max(18,S(t*.08)),u=Math.min(t-18,S(t*.92)),d=r+12,f=i-14,p=u-l,m=f-d,h=p*.5/s,ee=(d-o)/s,g=(f-o)/s,te=2.75,[_,ne]=c(-h,ee,te),[re,ie]=c(h,g,te);T(e,l,d,p,m,`#5c341c`);for(let t=d;t<ne;t++){let r=ee*s/Math.min(-1,t-o),i=Math.max(l,S(n-s/r*h)),a=Math.min(u,S(n+s/r*h)),c=Math.floor(r*4)%2==0;T(e,i,t,a-i,1,c?`#4a2612`:`#351a0c`)}for(let t of[-.65,-.32,0,.32,.65]){let[n,r]=c(t*h,ee,1),[i,a]=c(t*h,ee,te);E(e,n,r,i,a,`#683619`)}for(let t=ie;t<f;t++){let r=g*s/Math.max(1,t-o),i=Math.max(l,S(n-s/r*h)),a=Math.min(u,S(n+s/r*h)),c=Math.floor(r*5)%2==0;T(e,i,t,a-i,1,c?`#4d5b60`:`#3e4a4f`),Math.abs(r*5%1)<.08&&T(e,i,t,a-i,1,`#2a3336`)}for(let t=-3;t<=3;t++){let[n,r]=c(t*h/3,g,1),[i,a]=c(t*h/3,g,te);E(e,n,r,i,a,`#2a3336`),E(e,n+1,r,i+1,a,`#5b6b70`)}for(let t of[-1,1]){let[n,r]=c(t*h,g*.35,1),[i,a]=c(t*h,g*.35,te);E(e,n,r,i,a,`#8f502a`),E(e,n,r+1,i,a+1,`#3b2112`);for(let n of[1.25,1.55,1.9,2.3]){let[r,i]=c(t*h,ee,n),[,a]=c(t*h,g,n);E(e,r,i,r,a,`#432412`)}}T(e,_,ne,re-_,ie-ne,`#7a4a2b`),T(e,_,ne,re-_,3,`#a86234`),T(e,_,ne+3,re-_,1,`#58321b`),T(e,_,ie-3,re-_,3,`#3b2112`);for(let t=ne+8;t<ie-6;t+=6)for(let n=_+8;n<re-8;n+=14)v(n*7+t*13)>.5&&Dt(e,n,t,`#6a3e22`);let ae=Math.max(12,S((re-_)*.14)),oe=Math.max(18,S((ie-ne)*.68)),se=_+Math.max(6,S((re-_)*.08)),ce=ie-oe;se+ae<n-S((re-_)*.18)&&(T(e,se-1,ce-1,ae+2,oe+1,`#3b2112`),T(e,se,ce,ae,oe,`#9c5a30`),T(e,se+1,ce+1,ae-2,1,`#c87e4b`),T(e,se+3,ce+3,ae-6,Math.max(5,S(oe*.3)),`#ffd080`),T(e,se+ae-3,ce+S(oe*.55),2,2,`#f0d8a0`));let le=re-Math.max(6,S((re-_)*.08))-ae;le>n+S((re-_)*.18)&&(T(e,le,ce+4,ae,Math.max(10,S(oe*.48)),`#3b2112`),T(e,le+1,ce+5,ae-2,Math.max(8,S(oe*.48)-2),`#58321b`),T(e,le+2,ce+8,ae-4,2,`#e8f4f2`),T(e,le+2,ce+12,ae-4,2,`#9ad9d4`));let ue=Math.max(26,S((re-_)*.28)),de=Math.max(26,S((ie-ne)*.64)),fe=S(n-ue/2),pe=ie-de,me=S(ue*.56);T(e,n-S(me/2),ne,me,pe-ne+2,`#585e66`),T(e,n-S(me/2),ne,2,pe-ne+2,`#727a82`),T(e,fe,pe,ue,de,`#636b73`);for(let t=pe;t<ie;t+=5)T(e,fe,t,ue,1,`#444a50`),T(e,fe+1,t+1,ue-2,1,`#828b94`);T(e,fe-2,pe+6,ue+4,3,`#a86234`),T(e,fe-2,pe+6,ue+4,1,`#d8945e`),T(e,fe+4,pe+10,ue-8,de-10,`#2b3036`),T(e,fe+5,pe+11,ue-10,de-11,`#140c08`),T(e,fe+7,ie-6,ue-14,2,`#585258`),T(e,fe+8,ie-4,ue-16,3,`#784222`),T(e,fe+7,ie-3,ue-14,2,`#e86820`),T(e,fe-2,ie,ue+4,3,`#8f98a0`),T(e,fe-2,ie,ue+4,1,`#cfd6dc`),T(e,fe+1,ie+3,ue-2,4,`#6e4c36`);for(let t=1.48;t<=2.32;t+=.03){let[n,r]=c(-h*.42,g,t),[i]=c(h*.42,g,t),a=t<1.56||t>2.24;T(e,n,r,i-n,2,a?`#8f98a0`:`#3baea8`),a?(T(e,n,r,3,2,`#cfd6dc`),T(e,i-3,r,3,2,`#585e66`)):(T(e,n+4,r,Math.max(2,i-n-8),1,`#5cc8c0`),S(t*20)%3==0&&T(e,n+8,r,Math.max(2,S((i-n)*.3)),1,`#a8f0ea`))}let[he,ge]=c(-h*.42,g,1.48),[_e]=c(h*.42,g,1.48);T(e,he,ge,_e-he,4,`#cfd6dc`),T(e,he,ge+4,_e-he,3,`#585e66`);for(let t=he+10;t<_e-6;t+=14)T(e,t,ge,1,7,`#444a50`);for(let t of[-1,1])for(let n=0;n<5;n++){let r=1.55+n*.13,i=t*h*.54,a=t*h*.86,[o,s]=c(Math.min(i,a),g,r),[l]=c(Math.max(i,a),g,r),u=s-5;T(e,o+1,s-1,Math.max(2,l-o-2),2,`#222a2e`),T(e,o,u,l-o,3,`#c87e4b`),T(e,o,u,l-o,1,`#e6a670`),T(e,o+2,u-1,Math.max(2,l-o-4),1,`#e8f4f2`),(n===0||n===4)&&(T(e,o+1,u+3,2,3,`#683619`),T(e,l-3,u+3,2,3,`#683619`)),n>=3&&(T(e,o,u-7,l-o,6,`#a86234`),T(e,o+1,u-6,Math.max(2,l-o-2),4,`#d4f5f0`),n===4&&T(e,o+2,u-8,Math.max(2,l-o-4),2,`#ffffff`))}k(e,l-2,d-2,p+4,m+4,`#2d1c14`),T(e,l-4,d-5,p+8,5,`#8f502a`),T(e,l-4,d-5,p+8,1,`#c87e4b`);for(let[t,n]of[[l-2,d-2],[u-4,d-2],[l-2,f-4],[u-4,f-4]])T(e,t,n,6,6,`#683619`),T(e,t+1,n+1,2,2,`#c87e4b`);T(e,l+S(p*.22),d,3,m,`#4a2612`),T(e,l+S(p*.22),d,1,m,`#8f502a`),T(e,u-S(p*.22)-3,d,3,m,`#4a2612`),T(e,u-S(p*.22)-3,d,1,m,`#8f502a`),T(e,l+4,d+4,6,1,`#a8f0ea`),T(e,l+4,d+6,3,1,`#a8f0ea`),T(e,u-10,d+4,6,1,`#a8f0ea`),T(e,0,f,t,i-f+6,`#7a4221`),T(e,0,f,t,2,`#c87e4b`),T(e,0,f+2,t,1,`#4a2612`)},detail:({ctx:e,t,W:n,cx:r,top:i,bot:a,H:o})=>{let s=S(i+o*.44),c=Math.min(n*.72,260),l=i+12,u=a-14,d=Math.min(n-18,S(n*.92))-Math.max(18,S(n*.08)),f=(u-s)/c,p=S(s+f*c/2.75),m=Math.floor(t*7)%3;if(T(e,r-5+m,p-12,8,7,`#ffb84d`),T(e,r-3+m%2,p-10,4,4,`#fff4b8`),d>80){let n=S(s+f*c/1.85);for(let i=0;i<10;i++){let a=w(t*.45+i*.37,1),o=n-2-S(a*28);if(o<=l+6)continue;let s=S(Math.sin(t*2.2+i*1.7+a*4)*3),c=r-42+i*19%84+s,u=a<.3?4:a<.7?3:1;T(e,c,o,u,1,a<.45?`#d4f5f0`:`#9ad9d4`),a<.6&&T(e,c+1,o-1,Math.max(1,u-1),1,`#a8f0ea`)}}}},critters:{motions:[x.Float,x.Hop],count:3,exitLabels:M(`layers.slab-spa.exit`),draw:({px:e,ink:t,t:n,phase:r})=>{e(1,0+Math.floor(n*4+r)%2,4,1,`#d4f5f0`),e(0,1,6,5,`#5cc8c0`),e(1,1,4,2,`#a8f0ea`),e(1,3,1,1,t),e(4,3,1,1,t)}},sound:{timbre:{wave:`sine`,filterHz:1800,q:1,gainScale:.78,reverbWet:.45},root:`C4`,ambienceLevel:.06,drones:F(`C4`,4),critterExit:{freq:520,crush:!1},critterCall:sr.sound.critterCall}},Ca=[b(`kabin-woodpile`,[[20,14]],e=>{e.r(0,0,20,4,`#24140c`),e.r(1,1,18,2,`#784222`),e.r(1,4,18,10,`#24140c`);for(let t=5;t<=10;t+=3)for(let n=2;n<=14;n+=4)e.r(n,t,3,3,`#c87e4b`),e.r(n+1,t+1,1,1,`#f0d098`)}),b(`kabin-stump`,[[14,14]],e=>{e.r(2,6,10,8,`#24140c`),e.r(3,7,8,6,`#8f502a`),e.r(3,7,8,2,`#e6b87c`),e.r(5,3,4,4,`#24140c`),e.r(6,4,2,2,`#cfd6dc`),e.r(8,0,3,5,`#24140c`),e.r(9,1,1,3,`#c87e4b`)}),b(`kabin-lantern`,[[10,16]],e=>{e.r(3,10,4,6,`#24140c`),e.r(4,11,2,4,`#784222`),e.r(1,2,8,9,`#24140c`),e.r(2,3,6,1,`#585258`),e.r(3,4,4,5,`#ffb84d`),e.r(2,9,6,1,`#585258`),e.r(3,0,4,2,`#585258`)},{anim:(e,t,n,r,i)=>{Math.floor(i*5)%2==0&&e.r(4,5,2,2,`#fff4b8`)}}),b(`kabin-antlers`,[[18,12]],e=>{e.r(4,4,10,8,`#24140c`),e.r(5,5,8,6,`#8f502a`),e.r(6,6,6,4,`#f0e8d8`),e.t(`RCU`,6,10,`#24140c`),e.r(1,0,3,5,`#e6d8c0`),e.r(0,1,2,2,`#e6d8c0`),e.r(14,0,3,5,`#e6d8c0`),e.r(16,1,2,2,`#e6d8c0`)},{text:!0}),b(`kabin-rocker`,[[16,18]],e=>{e.r(2,0,12,16,`#24140c`),e.r(3,1,10,8,`#a86234`),e.r(4,2,2,6,`#683619`),e.r(7,2,2,6,`#683619`),e.r(10,2,2,6,`#683619`),e.r(2,9,12,2,`#e6a670`),e.r(3,11,2,5,`#784222`),e.r(11,11,2,5,`#784222`),e.r(0,16,16,2,`#683619`)}),b(`kabin-kettle`,[[12,12]],e=>{e.r(1,0,10,12,`#24140c`),e.r(2,8,2,4,`#585258`),e.r(8,8,2,4,`#585258`),e.r(2,3,8,6,`#3c383e`),e.r(3,4,6,1,`#78727c`),e.r(4,1,4,2,`#585258`)}),b(`kabin-pine`,[[16,24]],e=>{e.r(6,18,4,6,`#24140c`),e.r(7,19,2,4,`#784222`),e.r(1,13,14,6,`#24140c`),e.r(2,14,12,4,`#2d6838`),e.r(2,14,12,1,`#e8f4f8`),e.r(3,7,10,6,`#24140c`),e.r(4,8,8,4,`#3a8448`),e.r(4,8,8,1,`#e8f4f8`),e.r(5,1,6,6,`#24140c`),e.r(6,2,4,4,`#4ca25c`),e.r(6,2,4,1,`#ffffff`)})],wa=[b(`kabin-hearth-anchor`,[[46,30]],e=>{e.r(0,0,46,30,`#24140c`),e.r(2,1,42,6,`#727a82`),e.r(1,7,44,3,`#a86234`),e.r(1,7,44,1,`#e6a670`),e.r(3,10,40,19,`#585e66`),e.r(19,2,8,5,`#f0e8d8`),e.t(`IRQ`,20,6,`#24140c`),e.r(12,14,22,14,`#140c08`),e.r(15,23,16,4,`#784222`),e.r(16,19,14,5,`#e86820`),e.r(19,17,8,5,`#ffb84d`)},{anim:(e,t,n,r,i)=>{let a=Math.floor(i*6)%3;e.r(20+a,16,4,3,`#fff4b8`),e.glow(23,16-a,6,`rgba(255,184,77,0.35)`)},text:!0})],Ta={internet:On,browser:jn,application:on,bytecode:Gn,jit:Jn,runtime:Hn,libraries:sr,linker:dr,userspace:mr,"kernel-entry":Cr,"kernel-vfs":Ir,"kernel-mm":zr,"kernel-block":Gr,"kernel-sched":Yr,kernel:br,"kernel-arch":Qr,drivers:ni,"bus-fabric":oi,firmware:ui,vmm:_i,"ring-1":mi,ept:bi,"ring-2":Di,smram:ji,"ring-3":Ii,"me-minix-user":zi,"me-minix-kern":Hi,microcode:Zi,uarch:Gi,rtl:ea,cmos:ia,litho:ca,bandgap:da,landauer:ya,"slab-spa":Sa,"kthread-kabin":{family:`kernel`,wiki:`https://en.wikipedia.org/wiki/Thread_(computing)`,blurb:j(`layers.kthread-kabin.blurb`),palette:`rgb4`,form:`serial`,cursor:`underscore`,stackTheme:{accent:`#e88438`,hi:`#fff4b8`,tint:`rgba(232, 132, 56, 0.16)`,border:`rgba(232, 132, 56, 0.44)`,anim:`blink`,icon:[`    #    `,`   ###   `,`  #####  `,` ####### `,`#########`,` #     # `,` # +++ # `,` # +#+ # `,` ####### `]},topicTags:[`os`,`concurrency`,`dsa`],library:{own:Ca,anchors:wa,borrow:{from:`userspace`,prefix:`kabin`,upTo:20},density:2.8,anchorCount:1,far:0},open:`bottom`,floors:(e,t,n)=>[{kind:`ledge`,y:Math.min(t,e+340)-6-16,xLeft:8,xRight:n-8}],fog:[26,16,12],background:(e,t,{entities:n})=>{let[r,i]=y(t);A(e,0,r,t.w,i-r,`#1c100a`),Ae(e,t,t.top,t.bottom+14,[[0,`rgba(42,68,94,0.25)`],[.5,`rgba(120,66,34,0.16)`],[1,`rgba(232,104,32,0.2)`]]),n()},setpiece:{base:({ctx:e,W:t,cx:n,top:r,bot:i,H:a})=>{T(e,0,r,t,a,`#24140c`);for(let n=r+10;n<i-18;n+=12)T(e,0,n,t,10,`#683619`),T(e,0,n,t,2,`#8f502a`);for(let i of[18,n-84,n+74,t-28])T(e,i,r+4,10,a-14,`#4a2410`),T(e,i,r+4,2,a-14,`#a86234`);T(e,n-64,r+34,42,34,`#24140c`),T(e,n-60,r+38,34,26,`#2a4a68`),T(e,n-44,r+38,2,26,`#8f502a`),T(e,n-60,r+50,34,2,`#8f502a`),T(e,n+22,r+12,40,a-22,`#585e66`),T(e,n+24,r+12,36,a-22,`#727a82`),T(e,n+30,i-44,24,34,`#140c08`),T(e,n+34,i-22,16,10,`#e86820`),T(e,0,i-16,t,16,`#4a2410`),T(e,0,i-16,t,2,`#a86234`)},detail:({ctx:e,t,cx:n,bot:r})=>{for(let i=0;i<5;i++){let a=r-22-Math.floor(w(t*9+i*4,16));T(e,n+36+(i*5+Math.floor(t*3))%12,a,2,2,i%2?`#fff4b8`:`#ffb84d`)}}},critters:{motions:[x.Hop,x.Perch],count:3,exitLabels:M(`layers.kthread-kabin.exit`),draw:({px:e,ink:t,t:n,phase:r,perched:i})=>{let a=i?0:Math.floor(n*6+r)%2;e(1,0-a,4,2,`#e86820`),e(0,2-a,6,4,`#c87e4b`),e(1,3-a,1,1,t),e(4,3-a,1,1,t),e(1,5,1,1,`#784222`),e(4,5,1,1,`#784222`)}},sound:{timbre:{wave:`triangle`,filterHz:2e3,q:1.4,gainScale:.8,reverbWet:.28},root:`G3`,ambienceLevel:.06,drones:F(`G3`,4),critterExit:{freq:520,crush:!1},critterCall:br.sound.critterCall}}};for(let[e,t]of Object.entries(Ta))n(!t.setpiece.event==!t.sound.setpiece,`layer ${e}: setpiece.event and sound.setpiece come together`);function Ea(e,t){return gt(r=>{let i=e[r],a=t[r];n(a.length>0,`v4: layer ${r} has no default topic tags`);let o=e=>e.tags?e:{...e,tags:a},s=i.own.map(o);if(i.borrow){let{from:t,prefix:a,upTo:c}=i.borrow;n(t!==r,`v4: layer ${r} borrows from itself`),n(c>=20,`v4: layer ${r} borrows up to ${c} types, below the 20 minimum`);let l=e[t].own,u=Math.max(0,c-s.length);n(l.length>=u,`v4: layer ${r} needs ${u} props from ${t}, which has ${l.length}`);let d=(i.borrow.pick??[]).map(e=>{let i=l.find(t=>t.id===e);return n(i,`v4: layer ${r} picks '${e}', which ${t} does not have`),i});n(d.length<=u,`v4: layer ${r} picks ${d.length} props from ${t} but needs only ${u}`);let f=[...d,...l.filter(e=>!d.includes(e))];for(let e of f.slice(0,u)){let{floor:n,...r}=e;s.push(o({...r,id:`${a}-${e.id}`,copyOf:{layer:t,id:e.id}}))}}for(let e of i.events??[])n(!e.floor,`v4: event prop ${e.id} in ${r} cannot stand on a floor`),s.push(o(e));at(`v4 ${r}`,s,20);let c=i.anchors.map(o);at(`v4 ${r} anchors`,c,1);let l=[...s,...c].map(e=>e.id);n(new Set(l).size===l.length,`v4: layer ${r} has an id shared by a prop and an anchor`);let u=s.filter(e=>e.floor).map(e=>e.id);return n(u.length>0==(i.floorOffset!==void 0),`v4: layer ${r} ${u.length?`has floor props but no floorOffset`:`sets floorOffset but has no floor props`}`),{near:s,anchors:c,density:i.density,anchorCount:i.anchorCount,far:i.far,...i.floorOffset===void 0?{}:{floor:{offset:i.floorOffset,ids:new Set(u)}}}})}let Da=Ea(gt(e=>({...Ta[e].library,events:Et(e)})),gt(e=>Ta[e].topicTags));window.NULLION={pal:r,kit:Re,V4_LIBRARIES:Da,LAYER_ART:Ta}})();
