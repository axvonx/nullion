// ---- page ----------------------------------------------------------------------------------------------------------
const STAGES = [
  { key: 'v1', name: 'v1 forms', flags: { light: false, tex: false, motion: false }, note: 'Shapes and flat colour only.' },
  { key: 'v2', name: 'v2 light', flags: { light: true, tex: false, motion: false }, note: 'Bevel normals, key light, point lights, haze.' },
  { key: 'v3', name: 'v3 texture + motion', flags: { light: true, tex: true, motion: true }, note: 'Textures, shafts and glows, the one motion, effects.' },
  { key: 'props', name: 'v3 behind real props', flags: { light: true, tex: true, motion: true, s2: true }, note: 'Dimmed for rule S2, with the layer’s own baked props on top.' },
];

function makeCanvas(w, h, scale) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w * scale + 'px'; c.style.height = h * scale + 'px'; return c; }

function propsLayer(sc) {
  // the layer's real props, scattered like a band would (deterministic), drawn on top
  kit.setPaint(sc.mode === 'full' ? 'full' : sc.mode, undefined);
  const defs = V4_LIBRARIES[sc.layer].near.filter((d) => !d.text);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  let placed = [];
  for (let k = 0, tries = 0; placed.length < 11 && tries < 200; tries++, k++) {
    const def = defs[Math.floor(hash2(k, 77) * defs.length)], b = kit.baked(def, 0, 0);
    const x = Math.round(hash2(k, 13) * (W - b.width)), y = Math.round(10 + hash2(k, 29) * (H - b.height - 14));
    if (Math.abs(x + b.width / 2 - W / 2) < 22) continue; // cursor lane
    if (placed.some(([px, py, pw, ph]) => x < px + pw + 4 && px < x + b.width + 4 && y < py + ph + 4 && py < y + b.height + 4)) continue;
    placed.push([x, y, b.width, b.height]); g.drawImage(b, x, y);
  }
  return c;
}

function sceneBlock(host, id) {
  const sc = SCENES[id];
  const sec = document.createElement('section'); sec.className = 'sp';
  sec.innerHTML = `<h3>${sc.title}</h3>`;
  // now
  const now = document.createElement('figure'); now.innerHTML = `<img src="${ASSETS[id]}" style="width:${W * S}px;display:block"><figcaption>Now: the game today (screenshot at ×3, props included).</figcaption>`;
  sec.append(now);
  // takes
  const tk = document.createElement('table'); tk.className = 'takes';
  tk.innerHTML = '<tr><th>take</th><th>seen</th><th>applied as</th><th>landed?</th></tr>' + sc.takes.map(([k, n, seen, apply]) => `<tr><td><b>${k}</b> ${n}</td><td>${seen}</td><td>${apply}</td><td class="landed">${sc.landed?.[k] ?? ''}</td></tr>`).join('');
  sec.append(tk);
  // thumbnails
  const th = document.createElement('div'); th.className = 'thumbs';
  const thTitle = document.createElement('p'); thTitle.className = 'note'; thTitle.innerHTML = `Value thumbnails (click one to rebuild below from it). My pick: <b>#${sc.pick + 1}</b>. ${sc.pickWhy}`;
  sec.append(thTitle, th);
  const F = new Frame(), RC = compileRamps(sc);
  sc.thumbs.forEach((P, k) => {
    RID = RC.ids; F.clear(); const tf = { light: true, tex: false, motion: false }; const ex = sc.render(F, tf, P, 0); lightPass(F, tf, ex.L); sc.post?.call(sc, F, tf, P, 0, ex);
    const c = makeCanvas(W, H, 1); const g = c.getContext('2d'), img = g.createImageData(W, H);
    snap(F, img, RC, tf, ex.L); sc.postSnap?.call(sc, img, tf, P, 0, ex, sc);
    for (let i = 0; i < W * H; i++) { const l = (0.3 * img.data[i * 4] + 0.59 * img.data[i * 4 + 1] + 0.11 * img.data[i * 4 + 2]) / 255; const v = Math.round(clamp01(l * 1.2) * 3) * 85; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; }
    g.putImageData(img, 0, 0); c.title = `thumbnail ${k + 1}`;
    const f = document.createElement('figure'); f.className = 'thumb' + (k === sc.pick ? ' picked' : ''); f.append(c); const cap = document.createElement('figcaption'); cap.textContent = `#${k + 1}`; f.append(cap);
    f.onclick = () => { sc.pick = k; for (const e of th.children) e.classList.remove('picked'); f.classList.add('picked'); rebuild(); };
    th.append(f);
  });
  // builds
  const row = document.createElement('div'); row.className = 'builds';
  sec.append(row); host.append(sec);
  const views = STAGES.map((st) => {
    const fig = document.createElement('figure'); const stack = document.createElement('div'); stack.className = 'stack';
    const cv = makeCanvas(W, H, S), fx = makeCanvas(W * 2, H * 2, S / 2);
    stack.append(cv, fx); fig.append(stack); const cap = document.createElement('figcaption'); cap.innerHTML = `<b>${st.name}</b>: ${st.note}`; fig.append(cap); row.append(fig);
    return { st, cv, fx, g: cv.getContext('2d'), gf: fx.getContext('2d'), img: cv.getContext('2d').createImageData(W, H) };
  });
  let props = null;
  function draw(v, t) {
    const P = sc.thumbs[sc.pick];
    RID = RC.ids; F.clear(); const ex = sc.render(F, v.st.flags, P, t); lightPass(F, v.st.flags, ex.L); sc.post?.call(sc, F, v.st.flags, P, t, ex);
    snap(F, v.img, RC, v.st.flags, ex.L); sc.postSnap?.call(sc, v.img, v.st.flags, P, t, ex, sc); v.g.putImageData(v.img, 0, 0);
    if (v.st.key === 'props') { props ??= propsLayer(sc); v.g.drawImage(props, 0, 0); }
    v.gf.clearRect(0, 0, W * 2, H * 2); sc.fx?.call(sc, v.gf, v.st.flags, P, t, ex);
  }
  function rebuild() { for (const v of views) draw(v, 0); }
  rebuild();
  let visible = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(row);
  return { tick(t) { if (!visible) return; for (const v of views) if (v.st.flags.motion) draw(v, t); } };
}

const host = document.getElementById('sp-host');
const blocks = ['kernel', 'jit', 'application'].map((id) => sceneBlock(host, id));
let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (now - last < 1000 / 12 - 1) return; last = now;
  const t0 = performance.now();
  for (const b of blocks) b.tick(now / 1000);
  window.spMs = performance.now() - t0;
}
requestAnimationFrame(loop);
window.SP_SCENES = SCENES;
