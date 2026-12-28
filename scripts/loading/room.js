const q = new URLSearchParams(location.search), W = new URL('../../public/world/', location.href).href;
const say = (s) => (document.getElementById('say').textContent = s);
const g0 = document.createElement('canvas').getContext('webgl2');
const info = g0?.getExtension('WEBGL_debug_renderer_info');
say(g0 ? `webgl2: ${info ? g0.getParameter(info.UNMASKED_RENDERER_WEBGL) : g0.getParameter(g0.RENDERER)}` : 'no webgl2');
document.title = document.getElementById('say').textContent;
addEventListener("unhandledrejection",(e)=>say("FAILED "+e.reason));
if (q.has('id')) {
  const id = q.get('id'), m = await (await fetch('../../src/render/world3d/rooms.json')).json(), r = m.rooms[id];
  const text = async (n) => (await fetch(W + n)).text();
  const f = document.createElement('iframe'); f.src = `${W}${m.shell}?game`;
  await new Promise((ok) => { f.onload = ok; document.body.append(f); });
  const win = f.contentWindow;
  const run = (code, module) => new Promise((ok, no) => { const s = win.document.createElement('script'); if (module) s.type = 'module'; s.src = URL.createObjectURL(new Blob(code, { type: 'text/javascript' })); s.onload = ok; s.onerror = () => no(new Error('did not run')); win.document.head.append(s); });
  win.SP_REST = async () => {};
  const says = { layers: { [id]: { versions: Object.fromEntries(r.versions.map((v) => [v, { refs: [] }])) } } };
  await run([`window.SP_ASSETS=${JSON.stringify(says)};window.SP_ORDER=${JSON.stringify({ [id]: r.order })};\n`, await text(m.lib)], false);
  const parts = await Promise.all(r.parts.map(text));
  await run([parts[0], '\n', ...parts.slice(1, -1), '\n;window.SP_BUILD_ALL();\n', parts.at(-1)], true);
  for (let i = 0; !(win.SP_READY && win.SP_FINE); i++) { if (i > 1200) throw new Error('never ready'); await new Promise((k) => setTimeout(k, 50)); }
  win.SP_FULL_ON = true; win.SP_BUILD_ALL(); win.SP_PLAYER.showDay(+(q.get('day') ?? 1), false); win.SP_PLAYER.S.out = [];
  const o = { ...win.SP_FULL.get(), px: 4, outline: 1 }; let x = 0;
  for (const s of q.get('s').split(',')) {
    const [kind, w, h, framed] = s.split('x'); win.SP_FRAMED = +(framed ?? 1);
    const t0 = performance.now(), p = kind === 'p' ? win.SP_LAYERS[id].paintPhone(4, +w, +h, o) : win.SP_LAYERS[id].paintHi(4, +w, o);
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.left = `${x}px`; c.style.top = '0'; c.getContext('2d').drawImage(p.canvas, 0, 0, +w, +h); document.body.append(c); x += +w + 4;
    say(`${id} ${s} ${Math.round(performance.now() - t0)} ms`);
  }
  say(`done ${id} ${win.SP_ERRORS?.join('|') ?? ''}`);
}
