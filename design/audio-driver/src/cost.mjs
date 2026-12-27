import { open } from '../../fidelity/tools/props/cdp.mjs';
const P = await open(new URL('render.html', import.meta.url).pathname);
try { for (const [n, o] of [['drop section, all', {}], ['no drone', { patch: "(s)=>{s.tracks.drone.mute=true;s.tracks.drone.arr.fill(null)}" }], ['no hook', { patch: "(s)=>{s.tracks.hook.arr.fill(null)}" }], ['no stab', { patch: "(s)=>{s.tracks.stab.arr.fill(null)}" }], ['no hats clap fx', { patch: "(s)=>{for(const k of ['hats','clap','fx'])s.tracks[k].arr.fill(null)}" }], ['nothing at all', { patch: "(s)=>{for(const t of Object.values(s.tracks))t.arr.fill(null)}" }]]) { const t = Date.now(); await P.ev(`wav(${JSON.stringify({ ...o, from: 256, to: 320 })}).then((r)=>r.pk)`); console.log(n, Date.now() - t, 'ms for 13.2 s'); }
} finally { await P.close(); }
