// The cutaway's way in: something that hangs off the real top panel. One canvas at the game's own size (1280x800, or 390x844).
// Rooms: the game's stills; the room you are in plays a short loop filmed in the game. The HUD is cut out of the real one.
const PHONE = innerWidth < 720, FR = PHONE ? 'phone' : 'wide', W = PHONE ? 390 : 1280, H = PHONE ? 844 : 800;
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
const rnd = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
const pic = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('missing picture ' + src)); i.src = src; });

const DAY = ['application', 'runtime', 'libraries', 'userspace', 'kernel', 'drivers', 'firmware'];
// [tier icon, the layer that answer landed in]
const ANSWERS = [['race', 1], ['npe', 2], ['heisenbug', 4], ['womm', 4], ['leak', 4], ['bitflip', 6], ['off-by-one', 6]];
const ICONS = ANSWERS.map((a) => a[0]);
const PANEL = PHONE ? { x: 119, y: 52, w: 152, h: 25 } : { x: 556, y: 12, w: 168, h: 25 }, ROOM_TOP = PHONE ? 228 : 188, SW = PHONE ? 195 : 480, SH = PHONE ? 422 : 300;

class Stage {
  constructor(root) {
    this.root = root; this.c = root.querySelector('canvas'); this.c.width = W; this.c.height = H; this.g = this.c.getContext('2d'); this.g.imageSmoothingEnabled = false;
    Object.assign(this, { t: 0, hang: 'house', run: 'daily', z: 0, wantz: 0, card: 1, wantcard: 1, sway: 0, swayv: 0, pull: 0, drop: 0, v: 0, page: 0, flash: 0, on: false, dash: 0 });
    this.S0 = PHONE ? 0.43 : 0.36; this.shaft = PHONE ? 62 : 190; this.gap = PHONE ? 46 : 96;
    const p = (e) => { const b = this.c.getBoundingClientRect(); return { x: (e.clientX - b.x) * W / b.width, y: (e.clientY - b.y) * H / b.height }; };
    this.c.addEventListener('pointerdown', (e) => { this.down = this.last = p(e); this.moved = 0; this.held = this.over(this.down) === 'hang'; this.v = 0; this.glide = undefined; try { this.c.setPointerCapture(e.pointerId); } catch (x) { if (x.name !== 'NotFoundError') throw x; } });
    this.c.addEventListener('pointermove', (e) => { const q = p(e); this.ptr = q; this.c.style.cursor = this.over(q) ? 'pointer' : this.wantz ? 'grab' : 'default'; if (!this.last) return; const dy = q.y - this.last.y; this.moved += Math.abs(q.x - this.last.x) + Math.abs(dy);
      if (this.held) { if (this.hang === 'cord') this.pull = clamp(q.y - this.down.y, 0, 46); } else if (this.wantz && !this.card) { this.pan -= dy / this.scale; this.v = mix(this.v, -dy / this.scale * 60, 0.5); } this.last = q; });
    const up = (e) => { if (!this.last) return; const q = p(e), was = this.held, far = this.pull > 20; this.last = undefined; this.held = false; if (e.type !== 'pointerup') return; if (was && (this.moved < 9 || far)) this.press(); else if (!was && this.moved < 9) this.tap(q); };
    this.c.addEventListener('pointerup', up); this.c.addEventListener('pointercancel', up); this.c.addEventListener('pointerleave', () => { this.ptr = undefined; });
    this.c.addEventListener('wheel', (e) => { if (!this.wantz || this.card) return; e.preventDefault(); this.glide = undefined; this.v += e.deltaY * 9; }, { passive: false });
  }
  async load() {
    const hud = await pic(`hud/${FR}-hud-card.png`), cut = (im, x, y, w, h) => { const [c, g] = cv(w, h); g.drawImage(im, -x, -y); return c; };
    this.cardAt = PHONE ? [15, 62, 313, 782] : [378, 54, 524, 730]; this.cardPic = cut(hud, ...this.cardAt);
    this.left = cut(hud, 0, 0, PHONE ? 130 : 160, PHONE ? 50 : 56); this.right = cut(hud, W - (PHONE ? 90 : 110), 0, PHONE ? 90 : 110, PHONE ? 50 : 56);
    this.showPic = await pic(`hud/${FR}-show.png`); this.showAt = PHONE ? [18, 775, 306, 47] : [382, 725, 516, 47];
    this.icon = Object.fromEntries(await Promise.all(ICONS.map(async (k) => [k, await pic(`hud/icon-${k}.png`)])));
    this.loops = Object.fromEntries(await Promise.all(DAY.map(async (id) => [id, await pic(`loops/${id}-${FR}.webp`)])));
    this.stills = {}; await this.setRun('daily');
    new IntersectionObserver((es) => { const on = es.at(-1).isIntersecting; if (on && !this.on) { this.on = true; this.prev = undefined; requestAnimationFrame((n) => this.frame(n)); } else if (!on) this.on = false; }, { threshold: 0.1 }).observe(this.c);
  }
  async setRun(run) {
    const ids = run === 'daily' ? DAY : LAYERS.map((l) => l[0]);
    await Promise.all(ids.map(async (id) => { if (this.stills[id]) return; const im = await pic(`stills/${id}-${FR}.webp`), [c, g] = cv(SW, SH); g.drawImage(im, 0, 0); this.stills[id] = c; }));
    this.run = run; this.ids = ids; this.N = ids.length; this.LAST = this.N - 1; this.at = run === 'daily' ? this.LAST : 21; this.end = this.at;
    if (run === 'daily') this.answers = ANSWERS; else { const R = rnd(11), n = 38; this.answers = Array.from({ length: n }, (_, i) => [ICONS[Math.floor(R() * 7)], Math.min(this.at, Math.round(this.at * Math.pow((i + 1) / n, 0.9)))]); this.N = this.at + 1; this.LAST = this.at; }
    this.page = 0; this.z = this.wantz = 0; this.pan = this.mid(this.at); this.v = 0; this.glide = undefined; this.card = this.wantcard = run === 'daily' ? 1 : 0; this.dash = 0; this.dropIn();
  }
  setHang(h) { this.hang = h; this.dropIn(); }
  dropIn() { this.drop = 0; this.swayv = 1.6; }
  cell(i) { return { x: i % 2 ? W + this.shaft : 0, y: i * (H / 2 + this.gap) }; }
  mid(i) { return this.cell(i).y + H / 2; }
  /** The hanging thing is the way in and the way out. */
  press() { this.swayv += 2.4; this.pull = Math.max(this.pull, 14); const up = this.wantcard; this.wantcard = 0; if (this.wantz && !up) this.enter(this.at); else { this.wantz = 1; this.pan = this.mid(this.at); this.v = 0; this.glide = undefined; } }
  enter(i) { this.at = i; this.wantz = 0; this.v = 0; this.glide = undefined; }
  slots() { const per = this.run === 'daily' ? 7 : PHONE ? 7 : 14, n = this.answers.length, to = n - this.page * per, from = Math.max(0, to - per); return this.answers.slice(from, to).map((a, k) => ({ icon: a[0], room: a[1], k })); }
  panel() { if (this.run === 'daily') return PANEL; const w = PHONE ? 226 : 380; return { x: Math.round((W - w) / 2), y: PANEL.y, w, h: 25 }; }
  slotX(k) { const p = this.panel(); return this.run === 'daily' ? p.x + 10 + k * (PHONE ? 20 : 22) : p.x + (PHONE ? 52 : 62) + k * 21; }
  hangBox() { const b = this.hangBase(); return this.card > 0.5 ? { x: b.x - 18, y: b.y, w: b.w + 36, h: this.hang === 'tab' ? 64 : this.hang === 'cord' ? 80 : 96 } : b; }
  hangBase() { const p = this.panel(), cx = p.x + p.w / 2, y = p.y + p.h + 6; return this.hang === 'house' ? { x: cx - 34, y, w: 68, h: 66 } : this.hang === 'cord' ? { x: cx - 24, y, w: 48, h: 66 } : { x: cx - 34, y: y - 4, w: 68, h: 40 }; }
  over(q) { const inn = (b) => q.x >= b.x && q.x < b.x + b.w && q.y >= b.y && q.y < b.y + b.h; if (inn(this.hangBox())) return 'hang'; const p = this.panel();
    if (inn({ ...p, y: p.y - 8, h: p.h + 12 })) { if (this.run !== 'daily') { if (q.x < this.slotX(0) - 2 && q.x > this.slotX(0) - 24) return 'older'; if (q.x > p.x + p.w - 24) return 'newer'; } const s = this.slots().find((s) => q.x >= this.slotX(s.k) - 3 && q.x < this.slotX(s.k) + 18); return s && !this.card ? s : undefined; }
    const [x, y, w, h] = this.showAt; if (this.run === 'daily' && !this.wantcard && inn({ x, y, w, h })) return 'show'; if (this.wantcard) return undefined; const r = this.roomAt(q); return this.wantz && r !== undefined ? { room: r, in: 1 } : undefined; }
  roomAt(q) { const X = (q.x - W / 2) / this.scale + this.cx, Y = (q.y - H / 2) / this.scale + this.cy; for (let i = 0; i < this.N; i++) { const c = this.cell(i); if (X >= c.x && X <= c.x + W && Y >= c.y && Y <= c.y + H) return i; } }
  tap(q) { const o = this.over(q); if (o === undefined) return; if (o === 'show') { this.wantcard = 1; return; } const last = Math.ceil(this.answers.length / (PHONE ? 7 : 14)) - 1; if (o === 'older') { this.page = Math.min(last, this.page + 1); return; } if (o === 'newer') { this.page = Math.max(0, this.page - 1); return; }
    if (o.in) return this.enter(o.room); if (!this.wantz) { this.wantz = 1; this.pan = this.mid(this.at); } this.glide = o.room; this.lit = o.room; this.flash = 1; this.v = 0; }
  frame(n) { if (!this.on) return; const dt = Math.min(0.05, (n - (this.prev ?? n)) / 1000); this.prev = n; this.step(dt); this.draw(); requestAnimationFrame((m) => this.frame(m)); }
  step(dt) {
    this.t += dt; const ta = this.wantz ? 'none' : 'pan-y'; if (this.c.style.touchAction !== ta) this.c.style.touchAction = ta; const go = (v, w, s) => (STILL ? w : v < w ? Math.min(w, v + dt * s) : Math.max(w, v - dt * s));
    this.card = go(this.card, this.wantcard, 3.2); this.z = go(this.z, this.wantz, 1 / 1.05); this.drop = go(this.drop, 1, 2.2); this.flash = Math.max(0, this.flash - dt / 1.6); if (!this.held) this.pull *= Math.exp(-dt * 11);
    this.swayv += (-this.sway * 46 - this.swayv * 1.7) * dt; this.sway = STILL ? 0 : this.sway + this.swayv * dt;
    if (this.glide !== undefined) { const d = this.mid(this.glide) - this.pan; this.pan += d * (STILL ? 1 : Math.min(1, dt * 4.5)); if (Math.abs(d) < 2) this.glide = undefined; }
    if (!this.last) { this.pan += this.v * dt; this.v *= Math.exp(-dt * 3.2); } this.pan = clamp(this.pan, this.mid(0) - H * 0.12, this.mid(this.LAST) + H * 0.12);
    const k = ease(this.z), c = this.cell(this.at); this.scale = Math.exp(mix(0, Math.log(this.S0), k)); const tight = (this.scale - this.S0) / (1 - this.S0);
    this.cx = mix((2 * W + this.shaft) / 2, c.x + W / 2, tight); this.cy = mix(this.pan, c.y + H / 2, tight);
  }
  draw() {
    const g = this.g, s = this.scale, sx = (x) => (x - this.cx) * s + W / 2, sy = (y) => (y - this.cy) * s + H / 2, k = ease(this.z);
    const box = (x, y, w, h, c) => { const X = Math.round(sx(x)), Y = Math.round(sy(y)); g.fillStyle = c; g.fillRect(X, Y, Math.round(sx(x + w)) - X, Math.round(sy(y + h)) - Y); };
    const T = 2 * W + this.shaft, bot = this.cell(this.LAST).y + H; g.fillStyle = '#17141d'; g.fillRect(0, 0, W, H);
    if (k > 0.01) {
      this.rock ??= (() => { const [c, q] = cv(W / 2, 256), R = rnd(4); q.fillStyle = '#17141d'; q.fillRect(0, 0, W / 2, 256); for (let n = 0; n < W * 40; n++) { q.fillStyle = R() > 0.4 ? '#231f2c' : '#0c0a10'; q.fillRect((R() * W / 2) | 0, (R() * 256) | 0, 1, 1); } for (let n = 0; n < W / 14; n++) { const x = (R() * W / 2) | 0, y = (R() * 246) | 0, l = (6 + R() * 20) | 0; q.fillStyle = R() > 0.5 ? '#292433' : '#110f16'; q.fillRect(x, y, l, 4); q.fillRect(x + 2, y - 1, l - 4, 1); } return c; })();
      const o = ((sy(0) % 512) + 512) % 512; for (let y = o - 512; y < H; y += 512) g.drawImage(this.rock, 0, Math.round(y), W, 512);
      const gy = Math.round(sy(-60)); if (gy > 0) { g.fillStyle = '#10182c'; g.fillRect(0, 0, W, gy); const R = rnd(8); g.fillStyle = '#cfd8f4'; for (let n = 0; n < 46; n++) g.fillRect(((R() * W) >> 1) << 1, Math.round(gy - R() * 420), 2, 2);
        const step = 34, rise = 26; for (let i = 0; i * step * 2 < T + 260; i++) box(-130 + i * step, -60 - (i + 1) * rise, T + 260 - i * step * 2, rise + 2, i % 2 ? '#4b3426' : '#5a3f2d'); box(T * 0.8, -560, 130, 420, '#4a4356'); box(T * 0.8 - 16, -590, 162, 40, '#655c74'); }
      box(W + 14, -40, this.shaft - 28, bot + 60, '#08070b');
      for (let i = 0; i < this.LAST; i++) { const y0 = this.cell(i).y + H - 40, y1 = this.cell(i + 1).y + H - 40; if (sy(y1) < 0 || sy(y0) > H) continue; for (let j = 0; j < 10; j++) { const q = i % 2 ? 1 - j / 9 : j / 9; box(W + 14 + q * (this.shaft - 58), mix(y0, y1, j / 9), 30, 16, '#8d704e'); } }
    }
    for (let i = 0; i < this.N; i++) { const c = this.cell(i), X = sx(c.x), Y = sy(c.y); if (Y > H || Y + H * s < 0 || X > W || X + W * s < 0) continue; const hot = this.wantz && !this.card && this.ptr && this.roomAt(this.ptr) === i, lit = this.lit === i && this.flash > 0;
      if (k > 0.01) { box(c.x - 34, c.y - 34, W + 68, H + 68, '#050408'); box(c.x - 26, c.y - 26, W + 52, H + 52, lit && Math.sin(this.flash * 26) > 0 ? '#ffb000' : hot ? '#c79a62' : '#694f33'); box(c.x - 18, c.y - 18, W + 36, 7, '#9f7f57'); box(c.x - 10, c.y - 10, W + 20, H + 20, '#050408'); }
      g.imageSmoothingEnabled = s < 0.9; const id = this.ids[i], alive = i === this.at && this.loops[id] && this.z < 0.4, x = Math.round(X), y = Math.round(Y), w = Math.round(X + W * s) - x, h = Math.round(Y + H * s) - y;
      g.drawImage(this.stills[id], x, y, w, h); if (alive) { const L = this.loops[id], n = Math.round(L.height / SH), f = Math.floor(this.t * 5) % Math.max(1, 2 * n - 2), fr = f < n ? f : 2 * n - 2 - f; g.globalAlpha = clamp((0.4 - this.z) * 4); g.drawImage(L, 0, fr * SH, SW, SH, x, y, w, h); g.globalAlpha = 1; } g.imageSmoothingEnabled = false;
      if (i === this.at && k > 0.5) this.cursor(X + W * s / 2, Y + H * s * 0.5); }
    this.hud();
  }
  /** You are here: the game's cursor in its bracket. */
  cursor(x, y) { const g = this.g; x = Math.round(x) - 14; y = Math.round(y) - 14; g.fillStyle = '#000'; g.fillRect(x, y, 28, 28); g.fillStyle = '#ffb000'; for (const [a, b, w, h] of [[0, 0, 8, 2], [0, 0, 2, 8], [20, 0, 8, 2], [26, 0, 2, 8], [0, 26, 8, 2], [0, 20, 2, 8], [20, 26, 8, 2], [26, 20, 2, 8]]) g.fillRect(x + a, y + b, w, h); if (Math.sin(this.t * 6) > -0.3) { g.fillStyle = '#ebe6d6'; g.fillRect(x + 11, y + 7, 6, 14); } }
  chip(x, y, w, h) { const g = this.g; g.fillStyle = '#000'; g.fillRect(x - 2, y - 2, w + 4, h + 10); g.fillStyle = '#34303f'; g.fillRect(x - 2, y + h + 3, w + 4, 2); g.fillRect(x, y, w, h); g.fillStyle = '#131118'; g.fillRect(x + 1, y + 1, w - 2, h - 2); }
  hud() {
    const g = this.g, c = ease(this.card), p = this.panel(); g.drawImage(this.left, 0, 0); g.drawImage(this.right, W - this.right.width, 0);
    const [cx, cy] = this.cardAt, room = PHONE ? 112 : 88; if (c > 0) { g.globalAlpha = clamp(c * 1.6); const y = Math.round(cy + room + (1 - c) * 260); g.drawImage(this.cardPic, cx, y); g.globalAlpha = 1; }
    if (c < 1 && this.run === 'daily') { g.globalAlpha = 1 - c; g.drawImage(this.showPic, this.showAt[0], this.showAt[1] + Math.round(c * 60)); g.globalAlpha = 1; }
    this.hanging(p); this.chip(p.x, p.y, p.w, p.h); const seen = this.wantz ? this.glide ?? this.nearest() : this.at;
    if (this.run !== 'daily') { g.fillStyle = '#544e66'; for (let i = 0; i < 3; i++) g.fillRect(p.x + 7 + i * (PHONE ? 11 : 14), p.y + 8, PHONE ? 8 : 11, 8); this.text('<', this.slotX(0) - 9, p.y + 17, this.page * (PHONE ? 7 : 14) + (PHONE ? 7 : 14) < this.answers.length ? '#ebe6d6' : '#544e66', 'center', 8); this.text('>', p.x + p.w - 11, p.y + 17, this.page ? '#ebe6d6' : '#544e66', 'center', 8); }
    for (const s of this.slots()) { const x = this.slotX(s.k), here = s.room === seen; g.globalAlpha = this.card || here ? 1 : 0.55; g.drawImage(this.icon[s.icon], x, p.y + 4); g.globalAlpha = 1; if (here && !this.card) { g.fillStyle = '#ffb000'; g.fillRect(x, p.y + 21, 16, 2); } }
  }
  nearest() { let b = 0; for (let i = 1; i < this.N; i++) if (Math.abs(this.mid(i) - this.pan) < Math.abs(this.mid(b) - this.pan)) b = i; return b; }
  hanging(p) {
    const g = this.g, hot = this.ptr && this.over(this.ptr) === 'hang', X = Math.round(p.x + p.w / 2), Y = p.y + p.h + 6, d = ease(this.drop); g.save(); g.beginPath(); g.rect(X - 90, Y - 6, 180, 190); g.clip(); g.translate(X, Y); g.rotate(this.sway * 0.09); g.translate(0, Math.round(-70 * (1 - d))); const r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    if (this.hang === 'house') { // the cutaway itself, tiny: a window for each layer, the one you are in blinks
      for (let y = -4; y < 10; y += 4) { r(-22, y, 2, 3, '#a29cb0'); r(20, y, 2, 3, '#a29cb0'); } const rows = Math.ceil(this.N / 2), ch = this.run === 'daily' ? 9 : 3, gp = this.run === 'daily' ? 2 : 1, h = rows * (ch + gp) + gp + 2;
      for (let i = 0; i < 5; i++) { r(-32 + i * 6, 16 - i * 3 - 2, 64 - i * 12, 5, '#000'); } for (let i = 0; i < 5; i++) r(-30 + i * 6, 16 - i * 3, 60 - i * 12, 3, hot ? '#c98a4e' : i % 2 ? '#7d5636' : '#8d6340');
      r(-28, 19, 56, h + 4, '#000'); r(-26, 19, 52, h + 2, hot ? '#a97f4e' : '#694f33'); r(-2, 21, 4, h - 2, '#08070b');
      for (let i = 0; i < this.N; i++) { const x = i % 2 ? 3 : -24, y = 21 + (i >> 1) * (ch + gp), here = i === (this.wantz ? this.nearest() : this.at); r(x, y, 21, ch, TINT[this.ids[i]]); if (ch > 5) r(x, y + ch - 2, 21, 2, '#0006'); if (here && Math.sin(this.t * 5) > -0.2) { r(x, y, 21, ch, '#fff'); } }
    } else if (this.hang === 'cord') { const l = Math.round(26 + this.pull); for (let y = -4; y < l; y += 4) r(-1, y, 2, 3, '#cfc6ae'); r(-9, l - 2, 18, 24, '#000'); r(-7, l, 14, 20, hot ? '#ffd257' : '#ffb000'); r(-7, l + 16, 14, 4, '#a96f00'); r(-4, l + 5, 8, 2, '#6e4600'); r(-4, l + 9, 8, 2, '#6e4600');
    } else { const y = Math.round(-2 + this.pull * 0.3); r(-26, y - 4, 52, 28, '#000'); r(-24, y - 4, 48, 26, '#34303f'); r(-23, y - 4, 46, 25, hot ? '#2c2738' : '#131118'); const c = hot ? '#ffd257' : '#ffb000'; for (const [a, b] of [[-14, 3], [-14, 9], [-14, 15]]) r(a, y + b - 1, 14, 3, c); const up = this.wantz; for (let i = 0; i < 4; i++) r(6 + i, y + (up ? 11 - i : 5 + i), 8 - i * 2, 1.5, c); }
    // until it has been used, a plank says what it does; it goes with the card
    if (this.card > 0) { const y = this.hang === 'house' ? 70 : this.hang === 'cord' ? Math.round(54 + this.pull) : 34; g.globalAlpha = clamp(this.card * 2); r(-22, y - 6, 2, 8, '#a29cb0'); r(20, y - 6, 2, 8, '#a29cb0'); r(-50, y, 100, 24, '#000'); r(-48, y + 2, 96, 17, hot ? '#ffd257' : '#ffb000'); r(-48, y + 19, 96, 3, '#a96f00'); this.text('Look around', 0, y + 14, '#131118', 'center', 11); g.globalAlpha = 1; }
    g.restore();
  }
  text(s, x, y, col, align, px) { const g = this.g; g.font = `${px}px Silkscreen`; g.textAlign = align; g.fillStyle = col; g.fillText(s, x, y); }
}
let STAGE;
