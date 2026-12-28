// Bakes the loading screen's drawings (public/loading/): for each room, in both shapes, its things, lines, clay and finished
// picture, taken from the room's own 3D shapes in a debug build, then packed by pack.py. Run it again when a room that has a
// drawing gets new stills (src/loading/drawing.test.ts fails until then).
//   npm run build:debug && node scripts/loading/bake.mjs [room…]          (macOS, Google Chrome; one browser, a few minutes for all of them)
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { build } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '../..'), DIST = path.join(ROOT, 'dist-debug'), PORT = 9741, CDP = 9742;
/** Every room of Endless, where a saved run may stand (Application, the day's first, is one of them), and the page that stands in it. */
const load = async (file) => {
  const [made] = await build({ configFile: false, publicDir: false, logLevel: 'warn', build: { write: false, lib: { entry: path.join(ROOT, file), formats: ['es'] } } });
  return import(`data:text/javascript;base64,${Buffer.from(made.output[0].code).toString('base64')}`);
};
const { ENDLESS_LAYERS } = await load('src/core/layers.ts');
/** How large the drawings are, and where in them the middle of the view lies. */
const { DRAWN } = await load('src/render/world3d/picture.ts');
const only = process.argv.slice(2);
const ROOMS = Object.fromEntries(ENDLESS_LAYERS.filter((l) => !only.length || only.includes(l.id)).map((l) => [l.id, `&endless=1&depth=${l.from}`]));
for (const id of only) if (!ROOMS[id]) throw new Error(`no room ${id} in Endless`);
// where the kit draws a scene: the bake looks at the same scene there, with other materials
const HOOK = [/(r\.setRenderTarget\(S\.rtColor\);r\.setClearColor\(0,1\);paint\(scene,camera\)\})/, '$1globalThis.__BAKE&&globalThis.__BAKE({scene,camera,r,meshes,sw,sh});'];
// the upright camera at the size it was framed at, however much more of the room the drawing takes in round it
const LENS = ['const k=Math.min(w/REF.w,hf/REF.h)', 'const k=globalThis.__BAKE?1:Math.min(w/REF.w,hf/REF.h)'];
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', json: 'application/json', svg: 'image/svg+xml' };
if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error('no debug build: npm run build:debug first');
let hooked = 0, lens = 0;
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIST, p);
  if (!f.startsWith(DIST) || !fs.existsSync(f)) return void r.writeHead(404).end();
  let b = fs.readFileSync(f);
  if (/^\/world\/start\./.test(p)) {
    const s = b.toString();
    if (HOOK[0].test(s)) hooked++;
    b = Buffer.from(s.replace(...HOOK));
  }
  if (/^\/world\/phone\./.test(p)) {
    const s = b.toString();
    if (s.includes(LENS[0])) lens++;
    b = Buffer.from(s.replace(...LENS));
  }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f).slice(1)] ?? 'application/octet-stream' }).end(b);
}).listen(PORT, '127.0.0.1');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'nullion-bake-')), passes = path.join(tmp, 'passes');
fs.mkdirSync(passes);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--mute-audio', `--remote-debugging-port=${CDP}`, `--user-data-dir=${tmp}/profile`, '--window-size=1280,800', '--use-angle=metal', '--enable-gpu', 'about:blank'], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let tab;
  for (let i = 0; i < 60 && !tab; i++) {
    await wait(200);
    tab = await fetch(`http://127.0.0.1:${CDP}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page'), () => undefined);
  }
  if (!tab) throw new Error('Chrome did not start');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let n = 0;
  const waiting = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); waiting.get(d.id)?.(d); waiting.delete(d.id); };
  const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++n, (d) => (d.error ? no(new Error(`${method}: ${d.error.message}`)) : ok(d.result))); ws.send(JSON.stringify({ id: n, method, params })); });
  const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result?.value; };
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  for (const [id, query] of Object.entries(ROOMS)) {
    await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/?look.motion=full${query}` });
    for (let i = 0; !(await ev(`(f=>!!f?.contentWindow.SP_FULL_ON&&!!f.contentWindow.P3FX)([...document.querySelectorAll('iframe')].find(f=>f.title==='${id}'))`)); i++) { if (i > 200) throw new Error(`${id} never stood`); await wait(200); }
    await wait(2500);
    const r = await ev(`(async()=>{const W=[...document.querySelectorAll('iframe')].find(f=>f.title==='${id}').contentWindow;const L=W.SP_LAYERS['${id}'];const T=W.SP_T3?.THREE??W.SP_T3;if(!T)return 'no THREE '+Object.keys(W).filter(k=>/T3|THREE|^P3/.test(k));
 const o={...W.SP_FULL.get(),px:4,outline:1};const out={};
 for(const [tag,kind,w,h] of [['wide','hi',${DRAWN.wide.w},${DRAWN.wide.h}],['phone','phone',${DRAWN.phone.w},${DRAWN.phone.h}]]){
  W.SP_FRAMED=kind==='phone'?${(2 * DRAWN.phone.cy) / DRAWN.phone.h}:1;W.SP_PLAYER.S.out=[];W.SP_NUDGE=undefined;W.SP_DOWN=0;let done=false;
  W.__BAKE=({scene,camera,r,meshes,sw,sh})=>{if(done)return;done=true;const was=meshes.map(m=>m.material);const fog=scene.fog,bg=scene.background;scene.fog=null;scene.background=null;
   const rt=new T.WebGLRenderTarget(sw,sh,{magFilter:T.NearestFilter,minFilter:T.NearestFilter});
   const grab=(n)=>{const b=new Uint8Array(sw*sh*4);r.readRenderTargetPixels(rt,0,0,sw,sh,b);const c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d'),im=g.createImageData(sw,sh);for(let y=0;y<sh;y++)im.data.set(b.subarray((sh-1-y)*sw*4,(sh-y)*sw*4),y*sw*4);for(let i=3;i<im.data.length;i+=4)im.data[i]=255;g.putImageData(im,0,0);out[tag+'-'+n]=c.toDataURL()};
   const one=m=>Array.isArray(m)?m[0]:m;const cut=(m)=>{const x=one(m.userData.mat);return x.userData?.cut||(x.map&&(x.transparent||x.alphaTest>0))?{map:x.map,alphaTest:.5,side:2}:{side:x.side??0}};
   const sky=m=>m.frustumCulled===false&&m.renderOrder<0||one(m.userData.mat).side===1&&one(m.userData.mat).isShaderMaterial;
   const set=f=>meshes.forEach(m=>{m.material=f(m)});const vis=meshes.map(m=>m.visible);
   const draw=()=>{r.setRenderTarget(rt);r.setClearColor(0x000000,1);r.clear();r.render(scene,camera)};
   const ids=new Map(),names=[];const top=m=>{let x=m;while(x.parent&&x.parent!==scene)x=x.parent;return x};
   set(m=>{const k=top(m);if(!ids.has(k)){ids.set(k,ids.size+1);names.push(k.name||k.type)}const i=ids.get(k);return new T.ShaderMaterial({uniforms:{c:{value:new T.Vector3((i&255)/255,(i>>8)/255,sky(m)?1:0)},map:{value:cut(m).map??null},u:{value:cut(m).map?1:0}},side:cut(m).side,vertexShader:'varying vec2 v;void main(){v=uv;vec4 p=vec4(position,1.);\\n#ifdef USE_INSTANCING\\np=instanceMatrix*p;\\n#endif\\ngl_Position=projectionMatrix*modelViewMatrix*p;}',fragmentShader:'uniform vec3 c;uniform sampler2D map;uniform float u;varying vec2 v;void main(){if(u>.5&&texture2D(map,v).a<.5)discard;gl_FragColor=vec4(c,1.);}'})});
   draw();grab('id');
   set(m=>sky(m)?new T.MeshBasicMaterial({color:0x9a9a9a,side:2}):new T.MeshLambertMaterial({color:0xd8d4cc,...cut(m),map:null}));meshes.forEach((m,i)=>{if(cut(m).map)m.visible=false});draw();grab('clay');meshes.forEach((m,i)=>m.visible=vis[i]);
   const add=[];set(m=>new T.MeshBasicMaterial({color:0x000000,...cut(m),map:null,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2}));
   meshes.forEach(m=>{if(sky(m)||cut(m).map){m.visible=false;return}const e=new T.EdgesGeometry(m.geometry,28);const mat=new T.LineBasicMaterial({color:0xffffff});if(m.isInstancedMesh){for(let i=0;i<Math.min(m.count,400);i++){const l=new T.LineSegments(e,mat);const M=new T.Matrix4();m.getMatrixAt(i,M);l.matrixAutoUpdate=false;l.matrix.copy(M);m.add(l);add.push(l)}}else{const l=new T.LineSegments(e,mat);m.add(l);add.push(l)}});
   scene.updateMatrixWorld(true);draw();grab('wire');add.forEach(l=>l.parent.remove(l));meshes.forEach((m,i)=>{m.visible=vis[i];m.material=was[i]});scene.fog=fog;scene.background=bg;out[tag+'-n']=ids.size;out[tag+'-names']=names.slice(0,30).join(',');r.setRenderTarget(null);};
  const p=kind==='hi'?L.paintHi(W.performance.now()/1000,w,o):L.paintPhone(W.performance.now()/1000,w,h,o);W.__BAKE=null;
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(p.canvas,0,0,w,h);out[tag+'-final']=c.toDataURL();
 }return JSON.stringify(out)})()`);
    if (r[0] !== '{') throw new Error(`${id}: ${r}`);
    for (const [k, v] of Object.entries(JSON.parse(r))) if (String(v).startsWith('data:')) fs.writeFileSync(path.join(passes, `${id}-${k}.png`), Buffer.from(v.split(',')[1], 'base64'));
  }
  if (!lens) throw new Error("the upright shot (phone.js) takes its size in other words now: mend LENS");
  if (!hooked) throw new Error("the rooms' start script draws its scene in other words now: mend HOOK");
  ws.close();
  const out = path.join(ROOT, 'public/loading');
  const ids = Object.keys(ROOMS);
  const packer = async () => {
    for (let id; (id = ids.shift()); ) console.log((await promisify(execFile)('python3', [path.join(import.meta.dirname, 'pack.py'), passes, out, id])).stdout.trim());
  };
  await Promise.all([packer(), packer(), packer(), packer()]);
  const { stills } = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/render/world3d/rooms.json'), 'utf8'));
  const FROM = path.join(ROOT, 'src/loading/drawn-from.json');
  const from = { ...JSON.parse(fs.readFileSync(FROM, 'utf8')), ...Object.fromEntries(Object.keys(ROOMS).map((id) => [id, stills[id]])) };
  fs.writeFileSync(FROM, JSON.stringify(Object.fromEntries(ENDLESS_LAYERS.filter((l) => from[l.id]).map((l) => [l.id, from[l.id]])), null, 2) + '\n');
} finally {
  chrome.kill();
  server.close();
  await wait(500);
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
}
