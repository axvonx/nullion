// Endless's little house: at rest one of four faces, on hover the same house grown a little, its floors scrolling behind the opening.
// Everything here is in art pixels (2 screen pixels each) unless a name ends in S.
const TOTAL = LAYERS.length;
// figures three pixels wide, so a sign can be small
const DIG = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 6: [7, 4, 7, 5, 7], 7: [7, 1, 1, 2, 2], 8: [7, 5, 7, 5, 7], 9: [7, 5, 7, 1, 7], '/': [1, 1, 2, 4, 4] };
const IDEAS = { plate: { body: 19, rock: 9 }, shaft: { body: 8, rock: 30 }, window: { body: 15, rock: 15 }, dial: { body: 11, rock: 16 } };
const OPEN = { hw: 41, view: 76, rock: 9, rw: 35, rh: 21, step: 14, shaft: 8 };

/** The scrolling part, at screen size: rooms zigzag down a stair, timber above the kernel and rock below. */
function endlessStrip(ids, tint, stills) {
  const o = OPEN, N = ids.length, Hs = 4 + (N - 1) * o.step + o.rh + 16, [c, g] = cv(o.hw * 4, Hs * 2), r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x * 2), Math.round(y * 2), Math.round(w * 2), Math.round(h * 2)); }, Wd = o.hw * 2, gi = ids.findIndex((i) => i.startsWith('kernel')), gy = gi < 0 ? Hs : 4 + gi * o.step - 3;
  for (let y = 0; y < Hs; y++) for (let x = 0; x < Wd; x++) { if (y < gy) { const p = y % 6; g.fillStyle = p === 0 ? '#5a3a28' : p === 1 ? '#a8764c' : hash(x >> 3, (y / 6) | 0) > 0.6 ? '#855a3a' : '#7a5134'; } else { const v = (y + x * 0.4 + 3 * Math.sin(x / 9)) / 13, b = Math.floor(v), u = hash(b, 9); g.fillStyle = v - b < 0.1 ? '#5a4a56' : u > 0.55 ? '#3a303a' : u > 0.3 ? '#332a34' : '#2b232e'; } g.fillRect(x * 2, y * 2, 2, 2); }
  if (gi >= 0) for (let x = 0; x < Wd; x++) { const h = hash(x, 5) > 0.6 ? 2 : 1; r(x, gy - h, 1, h + 1, hash(x, 6) > 0.5 ? '#6f8a42' : '#4f6634'); }
  const sx = o.hw - o.shaft / 2; r(sx, 0, o.shaft, Hs - 3, '#08070b'); for (let y = 0; y < Hs - 4; y++) { const f = y % 16, x = f < 8 ? f : 15 - f; r(sx + 1 + x, y, 1, 1, '#c08a54'); r(sx + 1 + x, y + 1, 1, 1, '#4a2f22'); }
  const at = ids.map((id, i) => { const x = i % 2 ? o.hw + o.shaft / 2 + 1 : o.hw - o.shaft / 2 - 1 - o.rw, y = 4 + i * o.step; return { x, y }; });
  at.forEach(({ x, y }, i) => { const id = ids[i], im = stills[id], a = o.rw / o.rh, ih = im.height, iw = Math.min(im.width, ih * a), jh = Math.min(ih, iw / a); r(x - 1, y - 1, o.rw + 2, o.rh + 2, '#08070b'); g.fillStyle = tint[id]; g.fillRect(x * 2 - 1, y * 2 - 1, o.rw * 2 + 2, o.rh * 2 + 2); g.imageSmoothingEnabled = true; g.drawImage(im, (im.width - iw) / 2, (ih - jh) * 0.32, iw, jh, x * 2, y * 2, o.rw * 2, o.rh * 2); g.imageSmoothingEnabled = false; r(i % 2 ? sx + o.shaft - 1 : sx, y + o.rh - 8, 1, 8, '#ffd98a'); });
  return { c, H: Hs, at };
}

class EndlessHouse {
  constructor(st, idea) { this.st = st; this.idea = idea; this.k = 0; this.want = 0; this.y = 0; this.v = 0; this.n = 0; this.strip = endlessStrip(st.ids.slice(0, st.N), TINT, st.stills); [this.c, this.g] = cv(240, 420); this.smoke = { x: 6, y: -1 }; }
  dims(k = ease(this.k)) { const i = IDEAS[this.idea], roof = Math.round(mix(11, 14, k)); return { k, hw: Math.round(mix(10, OPEN.hw, k)), roof, body: Math.round(mix(i.body, OPEN.view, k)), rock: Math.round(mix(i.rock, OPEN.rock, k)) }; }
  get H() { const d = this.dims(); return d.roof + 2 + d.body + d.rock; }
  /** Where the open part shows room i, or which room is under a point (screen pixels from the house's top middle). */
  roomAt(x, y) { const d = this.dims(); if (d.k < 0.9) return undefined; const X = x / 2 + OPEN.hw, Y = y / 2 - d.roof - 2; if (Y < 0 || Y > d.body) return undefined; const i = this.strip.at.findIndex((a) => X >= a.x && X < a.x + OPEN.rw && Y + this.y >= a.y && Y + this.y < a.y + OPEN.rh); return i < 0 ? undefined : i; }
  arrowAt(x, y) { const d = this.dims(), Y = y / 2 - d.roof - 2; if (d.k < 0.9 || Math.abs(x) > 18) return 0; return Y >= 0 && Y < 14 && this.y > 1 ? -1 : Y > d.body - 17 && Y <= d.body - 3 && this.y < this.max() - 1 ? 1 : 0; }
  max() { return this.strip.H - OPEN.view; }
  centre(i) { return clamp(this.strip.at[i].y + OPEN.rh / 2 - OPEN.view / 2, 0, this.max()); }
  open(on) { if (on && !this.want) { const to = this.centre(this.st.here()); this.y = STILL ? to : Math.max(0, to - 40); this.v = STILL ? 0 : (to - this.y) * 7; } this.want = on ? 1 : 0; }
  step(dt) { const s = dt * 5; this.k = STILL ? this.want : this.want ? Math.min(1, this.k + s) : Math.max(0, this.k - s); if (!this.drag) { this.y += this.v * dt; this.v *= Math.exp(-dt * 7); } this.y = clamp(this.y, 0, this.max()); const h = this.st.here() + 1; this.n = STILL || !this.n ? h : this.n + (h - this.n) * Math.min(1, dt * 7); }
  num(s, x, y, px, col, align = 'center') { const g = this.g; g.font = `${px}px Silkscreen`; g.textAlign = align; g.fillStyle = col; g.fillText(s, Math.round(x), Math.round(y)); }
  still(hot) { const d = this.dims(), key = [this.idea, hot ? 1 : 0, d.hw, d.roof, d.body, d.rock, d.k < 0.5].join(); if (this.key !== key) { this.key = key; [this.sc, this.sg] = this.sc ? [this.sc, this.sg] : cv(240, 420); this.shell(this.sg, d, hot); } return this.sc; }
  shell(g, d, hot) {
    const { hw, roof, body, rock, k } = d, cx = 60, edge = hot && k < 0.5 ? '#ffb000' : '#08070b', r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x) * 2, Math.round(y) * 2, Math.round(w) * 2, Math.round(h) * 2); }; g.clearRect(0, 0, 240, 420);
    const top = roof + 2, foot = top + body, end = foot + rock, rw = Math.round(mix(13, OPEN.hw, k));
    tinyRock(r, cx, foot, end, 0, rw, edge, mix(this.idea === 'shaft' ? 0.16 : 0.5, 0.6, k));
    r(cx - hw - 1, top - 1, hw * 2 + 2, body + 2, edge); for (let y = top - 1; y < foot; y++) for (let x = -hw; x < hw; x++) r(cx + x, y, 1, 1, x === -hw ? '#c79a62' : hash(x + 90, y) > 0.8 ? '#a8764c' : (x + 90) % 4 === 0 ? '#75492f' : '#91633f');
    tinyRoof(r, cx, roof, hw + (k < 0.5 ? 2 : 3), edge); if (k < 0.5) tinyGarden(r, cx, foot, 13, hw);
  }
  paint(hot, hover, blink) {
    const g = this.g, { k, hw, roof, body, rock } = this.dims(), cx = 60, top = roof + 2, foot = top + body, end = foot + rock, r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x) * 2, Math.round(y) * 2, Math.round(w) * 2, Math.round(h) * 2); }; g.clearRect(0, 0, 240, 420); g.drawImage(this.still(hot), 0, 0);
    if (k < 0.45) { g.globalAlpha = 1 - k / 0.45; this.face(r, cx, top, foot, end, blink); g.globalAlpha = 1; }
    if (k > 0.15) { const S = this.strip, y = Math.round(this.y * 2), x0 = (cx - hw + 1) * 2, w = (hw - 1) * 4, h = body * 2; g.globalAlpha = clamp((k - 0.15) / 0.4); g.save(); g.beginPath(); g.rect(x0, top * 2, w, h); g.clip(); g.drawImage(S.c, (cx - OPEN.hw) * 2, top * 2 - y);
      const mark = (i, col, e) => { const a = S.at[i], X = (cx - OPEN.hw + a.x) * 2, Y = top * 2 - y + a.y * 2; g.fillStyle = col; for (const [p, q, ww, hh] of [[-e, -e, OPEN.rw * 2 + 2 * e, e], [-e, OPEN.rh * 2, OPEN.rw * 2 + 2 * e, e], [-e, 0, e, OPEN.rh * 2], [OPEN.rw * 2, 0, e, OPEN.rh * 2]]) g.fillRect(X + p, Y + q, ww, hh); return [X, Y]; };
      const me = this.st.at, [mx, my] = mark(me, '#ffb000', 2); if (blink) { g.fillStyle = '#000'; g.fillRect(mx + 28, my + 11, 14, 20); g.fillStyle = '#ebe6d6'; g.fillRect(mx + 32, my + 14, 6, 14); } if (hover !== undefined) mark(hover, '#ffe2a0', 4);
      for (let i = 0; i < 6; i++) { g.fillStyle = '#08070b'; g.globalAlpha = 0.75 - i * 0.12; if (this.y > 1) g.fillRect(x0, top * 2 + i * 2, w, 2); if (this.y < this.max() - 1) g.fillRect(x0, foot * 2 - 2 - i * 2, w, 2); } g.globalAlpha = clamp((k - 0.6) * 3); for (const [on, up] of [[this.y > 1, 1], [this.y < this.max() - 1, 0]]) if (on) { const bob = STILL ? 0 : blink ? 1 : 0, Y = up ? top + 2 - bob : foot - 15 + bob; r(cx - 6, Y, 12, 9, '#08070b'); r(cx - 5, Y + 1, 10, 7, '#ffb000'); for (let q = 0; q < 3; q++) r(cx - 1 - q, up ? Y + 3 + q : Y + 5 - q, 2 + q * 2, 1, '#241510'); } g.restore(); g.globalAlpha = 1;
      if (k > 0.9) { const my = this.strip.at[this.st.at].y - this.y, s = hover ?? (my >= 0 && my + OPEN.rh <= OPEN.view + 6 ? this.st.at : this.mid()), name = LAYERS[s][1]; g.font = '16px Silkscreen'; const W2 = (t) => g.measureText(t).width, cutAt = name.lastIndexOf(' '), L = W2(name) > 176 && cutAt > 0 ? [name.slice(0, cutAt), name.slice(cutAt + 1)] : [name], nw = Math.round(Math.max(...L.map(W2)) / 2) * 2 + 14, nh = 4 + L.length * 16, Y = foot * 2 + 12 - nh; g.fillStyle = '#08070b'; g.fillRect(120 - nw / 2 - 2, Y - 2, nw + 4, nh + 4); g.fillStyle = '#d8a868'; g.fillRect(120 - nw / 2, Y, nw, nh); g.fillStyle = '#ffe2a0'; g.fillRect(120 - nw / 2, Y, nw, 2); L.forEach((t, q) => this.num(t, 120, Y + 15 + q * 16, 16, '#241510')); } }
  }
  mid() { let b = 0; this.strip.at.forEach((a, i) => { if (Math.abs(this.centre(i) - this.y) < Math.abs(this.centre(b) - this.y) - 0.01) b = i; }); const c = this.y + OPEN.view / 2 - OPEN.rh / 2; this.strip.at.forEach((a, i) => { if (Math.abs(a.y - c) < Math.abs(this.strip.at[b].y - c)) b = i; }); return b; }
  /** Figures in art pixels; returns nothing, centred on cx. s: one size up. */
  fig(r, s, cx, y, col, z = 1) { s = String(s); const w = s.length * 4 * z - z; let x = Math.round(cx - w / 2); for (const ch of s) { DIG[ch].forEach((row, j) => { for (let q = 0; q < 3; q++) if (row & (4 >> q)) r(x + q * z, y + j * z, z, z, col); }); x += 4 * z; } }
  sign(r, cx, y, s) { s = String(s); const w = Math.ceil((s.length * 4 - 1) / 2) + 2; r(cx - w - 1, y, w * 2 + 2, 11, '#2a1a1e'); r(cx - w, y + 1, w * 2, 9, '#d8a868'); r(cx - w, y + 1, w * 2, 1, '#ffe2a0'); r(cx - w, y + 9, w * 2, 1, '#a5764a'); this.fig(r, s, cx, y + 3, '#3a2018'); }
  /** The four summaries. All say the same thing: which layer of how many. */
  face(r, cx, top, foot, end, blink) {
    const g = this.g, n = Math.round(this.n), f = (this.n - 1) / (TOTAL - 1), here = this.st.here();
    const small = String(n);
    if (this.idea === 'plate') { const y = top + 1; r(cx - 8, y, 16, 17, '#2a1a1e'); r(cx - 7, y + 1, 14, 15, '#f2ecd8'); r(cx - 6, y + 2, 12, 13, '#24489a'); r(cx - 6, y + 2, 12, 1, '#5f86d8'); this.fig(r, n, cx, y + 3, '#fffbe6'); r(cx - 5, y + 9, 10, 1, '#f2ecd8'); this.fig(r, TOTAL, cx, y + 10, '#a9c0ee'); }
    if (this.idea === 'shaft') { const a = top, b = end - 2, X = cx - 8, Y = Math.round(a + 1 + f * (b - a - 7)); r(X - 1, a, 8, b - a, '#2a1a1e'); r(X, a, 6, b - a - 1, '#91633f'); r(X, a, 1, b - a - 1, '#c79a62'); r(X + 1, a, 4, b - a - 2, '#150f16'); for (let y = a + 3; y < b - 2; y += 4) r(X + 1, y, 4, 1, '#2e2028'); r(X + 2, a, 1, Y - a, '#a89fb6'); r(X, Y, 6, 6, '#ffb000'); r(X + 1, Y + 1, 4, 4, blink ? '#fffbe6' : '#ffd98a'); r(X + 2, Y + 3, 2, 2, '#6e4600');
      const ly = clamp(Y - 3, top, end - 12); r(X + 6, ly + 5, 2, 1, '#a89fb6'); this.sign(r, cx + 5, ly, small); if (ly + 11 < end - 8) this.fig(r, TOTAL, cx + 5, end - 7, '#b5a0aa'); }
    if (this.idea === 'window') { const y = top, im = this.st.stills[LAYERS[here][0]], ih = im.height, iw = Math.min(im.width, ih * 1.33), jh = iw / 1.33, put = () => g.drawImage(im, (im.width - iw) / 2, (ih - jh) * 0.32, iw, jh, (cx - 8) * 2, (y + 1) * 2, 32, 24); r(cx - 9, y, 18, 14, '#2a1a1e'); g.imageSmoothingEnabled = true; put(); g.globalCompositeOperation = 'lighter'; const ga = g.globalAlpha; g.globalAlpha = ga * 0.45; put(); g.globalAlpha = ga; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; r(cx - 9, y + 13, 18, 1, '#d8a868'); for (let q = -8; q < 8; q += 2) r(cx + q, y + 12, 1, 1, hash(q + 20, 4) > 0.5 ? '#e07a6a' : '#86a552'); this.sign(r, cx, foot + 2, `${n}/${TOTAL}`); }
    if (this.idea === 'dial') { const y = top + 9; for (let q = -9; q <= 0; q++) { const w = (R) => Math.round(Math.sqrt(Math.max(0, R * R - q * q))); r(cx - w(9.4), y + q, w(9.4) * 2, 1, '#2a1a1e'); if (q > -9) r(cx - w(8.4), y + q, w(8.4) * 2, 1, '#d8a030'); if (q > -8) r(cx - w(7.4), y + q, w(7.4) * 2, 1, '#f7f0dc'); } r(cx - 9, y + 1, 18, 1, '#2a1a1e'); const a = Math.PI * (1 - f); for (let i = 0; i <= 4; i++) { const t = Math.PI * (1 - i / 4); g.fillStyle = '#8a7a68'; g.fillRect(Math.round(cx * 2 + Math.cos(t) * 12) - 1, Math.round((y + 0.5) * 2 - Math.sin(t) * 12) - 1, 2, 2); } for (let t = 0; t < 12; t++) { g.fillStyle = '#c0392b'; g.fillRect(Math.round(cx * 2 + Math.cos(a) * t) - 1, Math.round((y + 0.5) * 2 - Math.sin(a) * t) - 1, 2, 2); } r(cx - 1, y, 2, 1, '#2a1a1e'); this.sign(r, cx, foot + 2, `${n}/${TOTAL}`); }
  }
}
