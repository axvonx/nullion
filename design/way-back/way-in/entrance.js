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

const NAMES3 = { application: 'Application', runtime: 'Runtime', libraries: 'Libraries', userspace: 'OS userspace', kernel: 'Kernel', drivers: 'Drivers', firmware: 'Firmware' };

class Stage {
  constructor(root, idea = 'plate') {
    this.idea = idea;
    this.root = root; this.c = root.querySelector('canvas'); this.c.width = W; this.c.height = H; this.g = this.c.getContext('2d'); this.g.imageSmoothingEnabled = false;
    Object.assign(this, { t: 0, run: 'daily', z: 0, wantz: 0, card: 1, wantcard: 1, sway: 0, swayv: 0, pull: 0, drop: 0, v: 0, page: 0, flash: 0, on: false, dash: 0 });
    this.A = PHONE ? { rw: 84, rh: 182, shaft: 14, gap: 9, vw: 195, vh: 422 } : { rw: 240, rh: 150, shaft: 32, gap: 10, vw: 640, vh: 400 }; this.S0 = this.A.rw * 2 / W; this.U = 2 / this.S0; this.shaft = this.A.shaft * this.U; this.gap = this.A.gap * this.U; // U: one art pixel of the house, in room pixels
    const p = (e) => { const b = this.c.getBoundingClientRect(); return { x: (e.clientX - b.x) * W / b.width, y: (e.clientY - b.y) * H / b.height }; };
    this.c.addEventListener('pointerdown', (e) => { this.down = this.last = p(e); this.moved = 0; this.held = this.over(this.down) === 'hang' && !this.E; this.touch = e.pointerType === 'touch'; if (this.E) { this.onE = this.over(this.down) === 'hang'; this.E.drag = this.onE && this.E.want; if (!this.onE) this.E.open(false); } this.v = 0; this.glide = undefined; try { this.c.setPointerCapture(e.pointerId); } catch (x) { if (x.name !== 'NotFoundError') throw x; } });
    this.c.addEventListener('pointermove', (e) => { const q = p(e); this.ptr = q; if (this.E && e.pointerType !== 'touch' && !this.last) this.E.open(this.over(q) === 'hang'); this.c.style.cursor = this.over(q) ? 'pointer' : this.wantz ? 'grab' : 'default'; if (!this.last) return; const dy = q.y - this.last.y; this.moved += Math.abs(q.x - this.last.x) + Math.abs(dy);
      if (this.onE) { if (this.E.drag) { this.E.y -= dy / 2; this.E.v = mix(this.E.v, -dy / 2 * 60, 0.5); } } else if (this.held) this.pull = clamp(q.y - this.down.y, 0, 14); else if (this.wantz && !this.card) { this.pan -= dy / this.scale; this.v = mix(this.v, -dy / this.scale * 60, 0.5); } this.last = q; });
    const up = (e) => { if (!this.last) return; const q = p(e), was = this.held, far = this.pull > 10; this.last = undefined; this.held = false; if (this.E) this.E.drag = false; const mineE = this.onE; this.onE = false; if (e.type !== 'pointerup') return; if (mineE) { if (this.moved < 9) this.pressE(q); return; } if (was && (this.moved < 9 || far)) this.press(); else if (!was && this.moved < 9) this.tap(q); };
    this.c.addEventListener('pointerup', up); this.c.addEventListener('pointercancel', up); this.c.addEventListener('pointerleave', (e) => { this.ptr = undefined; if (this.E && e.pointerType !== 'touch') this.E.open(false); });
    this.c.addEventListener('wheel', (e) => { if (this.E?.want && this.ptr && this.over(this.ptr) === 'hang') { e.preventDefault(); this.E.v += e.deltaY * 2.2; return; } if (!this.wantz || this.card) return; e.preventDefault(); this.glide = undefined; this.v += e.deltaY * 9; }, { passive: false });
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
    const mine = this.ids.slice(0, this.N); this.big = buildHouse(mine, TINT, this.A); this.E = run === 'daily' ? undefined : new EndlessHouse(this, this.idea); this.small = this.E ?? littleHouse(mine, TINT, this.stills); this.page = 0; this.z = this.wantz = 0; this.pan = this.mid(this.at); this.v = 0; this.glide = undefined; this.card = this.wantcard = run === 'daily' ? 1 : 0; this.dash = 0; this.dropIn();
  }
  dropIn() { this.drop = 0; this.fall = 0; this.sway = 0; this.swayv = 0; this.hung = 0; this.kick = 0; }
  cell(i) { return { x: i % 2 ? W + this.shaft : 0, y: i * (H / 2 + this.gap) }; }
  mid(i) { return this.cell(i).y + H / 2; }
  /** The hanging thing is the way in and the way out. */
  press() { this.swayv += 5; this.fall += 2.2; this.hung = Math.max(this.hung, 9); const up = this.wantcard; this.wantcard = 0; if (this.wantz && !up) this.enter(this.at); else { this.wantz = 1; this.pan = this.mid(this.at); this.v = 0; this.glide = undefined; } }
  /** Which layer the Endless house speaks of: where you stand, or the room you are passing. */
  here() { return this.wantz ? this.nearest() : this.at; }
  setIdea(i) { this.idea = i; if (this.E) { this.E.idea = i; this.dropIn(); } }
  /** Endless: a finger opens it first; then a room takes you to that room in the big house, anything else opens and closes it. */
  pressE(q) { const E = this.E; if (this.touch && !E.want) { E.open(true); return; } const [x, y] = this.fromTop(q), way = E.arrowAt(x, y); if (way) { E.v += way * OPEN.step * 2 * 7; return; } const i = E.roomAt(x, y); this.swayv += 2; if (i === undefined) { E.open(false); return this.press(); } if (!this.wantz) { this.wantz = 1; this.pan = this.mid(this.at); } this.glide = i; this.lit = i; this.flash = 1; this.v = 0; E.open(false); }
  fromTop(q) { const p = this.panel(); return [q.x - (p.x + p.w / 2), q.y - (p.y + p.h + 14)]; }
  enter(i) { this.at = i; this.wantz = 0; this.v = 0; this.glide = undefined; }
  slots() { const per = this.run === 'daily' ? 7 : PHONE ? 7 : 14, n = this.answers.length, to = n - this.page * per, from = Math.max(0, to - per); return this.answers.slice(from, to).map((a, k) => ({ icon: a[0], room: a[1], k })); }
  panel() { if (this.run === 'daily') return PANEL; const w = PHONE ? 226 : 380; return { x: Math.round((W - w) / 2), y: PANEL.y, w, h: 25 }; }
  slotX(k) { const p = this.panel(); return this.run === 'daily' ? p.x + 10 + k * (PHONE ? 20 : 22) : p.x + (PHONE ? 52 : 62) + k * 21; }
  hangBox() { const p = this.panel(), h = this.small.H * 2; if (this.E) { const w = this.E.dims().hw * 4 + 24; return { x: p.x + p.w / 2 - w / 2, y: p.y + p.h + 6, w, h: h + 12 }; } return { x: p.x + p.w / 2 - 36, y: p.y + p.h + 6, w: 72, h: h + (this.card > 0.5 ? 42 : 10) - Math.round(ease(this.tuck ?? 0) * 16) }; }
  over(q) { const inn = (b) => q.x >= b.x && q.x < b.x + b.w && q.y >= b.y && q.y < b.y + b.h; if (inn(this.hangBox())) return 'hang'; const p = this.panel();
    if (inn({ ...p, y: p.y - 8, h: p.h + 12 })) { if (this.run !== 'daily') { if (q.x < this.slotX(0) - 2 && q.x > this.slotX(0) - 24) return 'older'; if (q.x > p.x + p.w - 24) return 'newer'; } const s = this.slots().find((s) => q.x >= this.slotX(s.k) - 3 && q.x < this.slotX(s.k) + 18); return s && !this.card ? s : undefined; }
    const [x, y, w, h] = this.showAt; if (this.run === 'daily' && !this.wantcard && inn({ x, y, w, h })) return 'show'; if (this.wantcard) return undefined; const r = this.roomAt(q); return this.wantz && r !== undefined ? { room: r, in: 1 } : undefined; }
  roomAt(q) { const X = (q.x - W / 2) / this.scale + this.cx, Y = (q.y - H / 2) / this.scale + this.cy; for (let i = 0; i < this.N; i++) { const c = this.cell(i); if (X >= c.x && X <= c.x + W && Y >= c.y && Y <= c.y + H) return i; } }
  tap(q) { const o = this.over(q); if (o === undefined) return; if (o === 'show') { this.wantcard = 1; return; } const last = Math.ceil(this.answers.length / (PHONE ? 7 : 14)) - 1; if (o === 'older') { this.page = Math.min(last, this.page + 1); return; } if (o === 'newer') { this.page = Math.max(0, this.page - 1); return; }
    if (o.in) return this.enter(o.room); if (!this.wantz) { this.wantz = 1; this.pan = this.mid(this.at); } this.glide = o.room; this.lit = o.room; this.flash = 1; this.v = 0; }
  frame(n) { if (!this.on) return; const dt = Math.min(0.05, (n - (this.prev ?? n)) / 1000); this.prev = n; this.step(dt); this.draw(); requestAnimationFrame((m) => this.frame(m)); }
  step(dt) {
    this.t += dt; const ta = this.wantz ? 'none' : 'pan-y'; if (this.c.style.touchAction !== ta) this.c.style.touchAction = ta; const go = (v, w, s) => (STILL ? w : v < w ? Math.min(w, v + dt * s) : Math.max(w, v - dt * s));
    this.card = go(this.card, this.wantcard, 3.2); this.z = go(this.z, this.wantz, 1 / 1.05); if (STILL) { this.drop = 1; this.hung = 9; } else { this.hung += dt; this.fall += ((1 - this.drop) * 210 - this.fall * 13) * dt; this.drop += this.fall * dt; } this.tuck = go(this.tuck ?? 0, PHONE && !this.wantcard && !this.E ? 1 : 0, 3); this.E?.step(dt); this.flash = Math.max(0, this.flash - dt / 1.6); if (!this.held) this.pull *= Math.exp(-dt * 11);
    if (this.hung > 0.16 && !this.kick) { this.kick = 1; this.swayv += 4.5; } this.swayv += (-this.sway * 30 - this.swayv * 1.5) * dt; this.sway = STILL ? 0 : this.sway + this.swayv * dt;
    if (this.glide !== undefined) { const d = this.mid(this.glide) - this.pan; this.pan += d * (STILL ? 1 : Math.min(1, dt * 4.5)); if (Math.abs(d) < 2) this.glide = undefined; }
    if (!this.last) { this.pan += this.v * dt; this.v *= Math.exp(-dt * 3.2); } this.pan = clamp(this.pan, (this.big.top - this.big.SKY - 26 + this.A.vh / 2) * this.U, this.mid(this.LAST) + H * 0.12);
    const k = ease(this.z), c = this.cell(this.at); this.scale = Math.exp(mix(0, Math.log(this.S0), k)); const tight = (this.scale - this.S0) / (1 - this.S0);
    this.cx = mix((2 * W + this.shaft) / 2, c.x + W / 2, tight); this.cy = mix(this.pan, c.y + H / 2, tight);
  }
  draw() {
    const g = this.g, s = this.scale, sx = (x) => (x - this.cx) * s + W / 2, sy = (y) => (y - this.cy) * s + H / 2, k = ease(this.z);
    g.fillStyle = '#0c0a11'; g.fillRect(0, 0, W, H); const B = this.big, u = this.U * s, near = this.nearest();
    if (k > 0.01) { const ox = sx(-B.X0 * this.U), oy = sy(-B.SKY * this.U), a = Math.max(0, Math.floor(-oy / u)), b = Math.min(B.H, Math.ceil((H - oy) / u)); if (b > a) g.drawImage(B.c, 0, a, this.A.vw, b - a, Math.round(ox), Math.round(oy + a * u), Math.round(this.A.vw * u), Math.round((b - a) * u)); if (oy + B.smoke.y * u > -60) this.smoke(ox + B.smoke.x * u, oy + B.smoke.y * u, Math.max(2, Math.round(u)), 9); }
    for (let i = 0; i < this.N; i++) { const c = this.cell(i), X = sx(c.x), Y = sy(c.y); if (Y > H || Y + H * s < 0 || X > W || X + W * s < 0) continue; const hot = this.wantz && !this.wantcard && this.ptr && this.roomAt(this.ptr) === i && this.over(this.ptr)?.in, lit = this.lit === i && this.flash > 0, x = Math.round(X), y = Math.round(Y), w = Math.round(X + W * s) - x, h = Math.round(Y + H * s) - y;
      if (k > 0.5 && (hot || lit)) { const e = Math.round(u * 4), on = hot || Math.sin(this.flash * 22) > 0; if (on) { g.fillStyle = '#ffb000'; g.fillRect(x - e, y - e, w + 2 * e, h + 2 * e); g.fillStyle = '#08070b'; g.fillRect(x - 2, y - 2, w + 4, h + 4); } }
      g.imageSmoothingEnabled = s < 0.9; const id = this.ids[i], alive = i === this.at && this.loops[id] && this.z < 0.4; g.drawImage(this.stills[id], x, y, w, h);
      if (alive) { const L = this.loops[id], n = Math.round(L.height / SH), f = Math.floor(this.t * 5) % Math.max(1, 2 * n - 2), fr = f < n ? f : 2 * n - 2 - f; g.globalAlpha = clamp((0.4 - this.z) * 4); g.drawImage(L, 0, fr * SH, SW, SH, x, y, w, h); g.globalAlpha = 1; } g.imageSmoothingEnabled = false;
      this.dim ??= {}; const want = hot || lit || i === near ? 0 : 0.34; this.dim[i] = mix(this.dim[i] ?? want, want, 0.14); if (k > 0) { g.globalAlpha = this.dim[i] * k; g.fillStyle = '#0a0812'; g.fillRect(x, y, w, h); g.globalAlpha = 1; }
      if (k > 0.6 && (hot || i === near)) this.plate(this.run === 'daily' ? NAMES3[id] : LAYERS.find((l) => l[0] === id)[1], X + W * s / 2, Y - u * 3, (k - 0.6) / 0.4, true);
      if (i === this.at && k > 0.5) this.cursor(X + W * s / 2, Y + H * s * 0.5); }
    this.hud();
  }
  /** A room's name on its lintel. */
  plate(name, x, y, a, on) { const g = this.g; g.font = '16px Silkscreen'; const max = this.A.rw * 2 - 8; let px = 16; while (g.measureText(name).width > max - 12 && px > 8) g.font = `${(px -= 8)}px Silkscreen`; const w = Math.round(g.measureText(name).width) + 14, X = Math.round(x - w / 2), Y = Math.round(y - 11); g.globalAlpha = a; g.fillStyle = '#08070b'; g.fillRect(X - 2, Y - 2, w + 4, 24); g.fillStyle = on ? '#d8a868' : '#6b4a32'; g.fillRect(X, Y, w, 20); g.fillStyle = on ? '#ffe2a0' : '#8f6a48'; g.fillRect(X, Y, w, 2); g.fillStyle = on ? '#8a5c34' : '#432c20'; g.fillRect(X, Y + 18, w, 2); this.text(name, Math.round(x), Y + 15, on ? '#241510' : '#e6d3b0', 'center', px); g.globalAlpha = 1; }
  /** Somebody is home: slow puffs, square ones. */
  smoke(x, y, p, n) { const g = this.g; for (let i = 0; i < n; i++) { const f = ((STILL ? 0.3 : this.t * 0.13) + i / n) % 1, r = p * (1 + Math.floor(f * 3)); g.globalAlpha = 0.55 * (1 - f); g.fillStyle = '#b9b2c6'; g.fillRect(Math.round((x + Math.sin(f * 5 + i) * p * 2.4 + f * p * 9) / p) * p, Math.round((y - f * p * 26) / p) * p, r, r); } g.globalAlpha = 1; }
  /** You are here: the game's cursor in its bracket. */
  cursor(x, y) { const g = this.g; x = Math.round(x) - 14; y = Math.round(y) - 14; g.fillStyle = '#000'; g.fillRect(x, y, 28, 28); g.fillStyle = '#ffb000'; for (const [a, b, w, h] of [[0, 0, 8, 2], [0, 0, 2, 8], [20, 0, 8, 2], [26, 0, 2, 8], [0, 26, 8, 2], [0, 20, 2, 8], [20, 26, 8, 2], [26, 20, 2, 8]]) g.fillRect(x + a, y + b, w, h); if (Math.sin(this.t * 6) > -0.3) { g.fillStyle = '#ebe6d6'; g.fillRect(x + 11, y + 7, 6, 14); } }
  chip(x, y, w, h) { const g = this.g; g.fillStyle = '#000'; g.fillRect(x - 2, y - 2, w + 4, h + 10); g.fillStyle = '#34303f'; g.fillRect(x - 2, y + h + 3, w + 4, 2); g.fillRect(x, y, w, h); g.fillStyle = '#131118'; g.fillRect(x + 1, y + 1, w - 2, h - 2); }
  hud() {
    const g = this.g, c = ease(this.card), p = this.panel(); g.drawImage(this.left, 0, 0); g.drawImage(this.right, W - this.right.width, 0);
    const [cx, cy] = this.cardAt, room = (this.panel().y + 31 + this.small.H * 2 + (PHONE ? 28 : 22)) - cy; if (c > 0) { g.globalAlpha = clamp(c * 1.6); const y = Math.round(cy + room + (1 - c) * 260); g.drawImage(this.cardPic, cx, y); g.globalAlpha = 1; }
    if (c < 1 && this.run === 'daily') { g.globalAlpha = 1 - c; g.drawImage(this.showPic, this.showAt[0], this.showAt[1] + Math.round(c * 60)); g.globalAlpha = 1; }
    this.hanging(p); this.chip(p.x, p.y, p.w, p.h); const seen = this.wantz ? this.glide ?? this.nearest() : this.at;
    if (this.run !== 'daily') { g.fillStyle = '#544e66'; for (let i = 0; i < 3; i++) g.fillRect(p.x + 7 + i * (PHONE ? 11 : 14), p.y + 8, PHONE ? 8 : 11, 8); this.text('<', this.slotX(0) - 9, p.y + 17, this.page * (PHONE ? 7 : 14) + (PHONE ? 7 : 14) < this.answers.length ? '#ebe6d6' : '#544e66', 'center', 8); this.text('>', p.x + p.w - 11, p.y + 17, this.page ? '#ebe6d6' : '#544e66', 'center', 8); }
    for (const s of this.slots()) { const x = this.slotX(s.k), here = s.room === seen; g.globalAlpha = this.card || here ? 1 : 0.55; g.drawImage(this.icon[s.icon], x, p.y + 4); g.globalAlpha = 1; if (here && !this.card) { g.fillStyle = '#ffb000'; g.fillRect(x, p.y + 21, 16, 2); } }
  }
  nearest() { let b = 0; for (let i = 1; i < this.N; i++) if (Math.abs(this.mid(i) - this.pan) < Math.abs(this.mid(b) - this.pan)) b = i; return b; }
  hanging(p) {
    const g = this.g, L = this.small, hot = this.ptr && this.over(this.ptr) === 'hang', cx = Math.round(p.x + p.w / 2), top = p.y + p.h + 6, dy = Math.round((-(1 - this.drop) * (L.H + 12) + this.pull * 0.5 - ease(this.tuck) * 8)) * 2 + 8, at = (y) => Math.round(this.sway * (y + 8) * 0.09) * 2;
    if (this.E) return this.hangingE(cx, top, hot);
    g.save(); g.beginPath(); g.rect(cx - 110, top - 4, 220, 400); g.clip();
    const plate = ease(this.z) * (1 - this.card); if (plate > 0) { const w = 80, h2 = L.H * 2 + 20 - Math.round(ease(this.tuck) * 8) * 2; g.globalAlpha = plate; g.fillStyle = '#000'; g.fillRect(cx - w / 2 - 2, top - 4, w + 4, h2 + 10); g.fillStyle = '#34303f'; g.fillRect(cx - w / 2, top - 4, w, h2); g.fillRect(cx - w / 2 - 2, top + h2 - 1, w + 4, 2); g.fillStyle = '#131118'; g.fillRect(cx - w / 2 + 1, top - 4, w - 2, h2 - 1); g.globalAlpha = 1; } // its own place, so it never sits brown on brown
    for (const s of [-1, 1]) for (let y = -L.H - 20; y < 11; y++) { const Y = top + dy + y * 2; if (Y < top - 4) continue; const m = ((y % 4) + 4) % 4, x = cx + s * 18 + at(y); g.fillStyle = '#08070b'; g.fillRect(x - 3, Y, 6, 2); if (m === 3) { g.fillStyle = '#a89fb6'; g.fillRect(x - 1, Y, 2, 2); } else { g.fillStyle = '#a89fb6'; g.fillRect(x - 2, Y, 4, 2); if (m === 1) { g.fillStyle = '#4a4458'; g.fillRect(x - 1, Y, 2, 2); } } } // links
    this.smoke(cx + L.smoke.x * 2 + at(0), top + dy + L.smoke.y * 2, 2, 5);
    const img = hot ? (L.hot ??= this.outline(L.c)) : L.c; for (let y = 0; y < L.c.height; y++) g.drawImage(img, 0, y, L.c.width, 1, cx - L.cx * 2 + at(y), top + dy + y * 2, L.c.width * 2, 2); // swung row by row, so it stays pixels
    const here = this.wantz ? this.nearest() : this.at, slow = Math.min(0.13, 1.3 / this.N); L.wins.forEach((w, i) => { const x = cx + w.x * 2 + at(w.y), y = top + dy + w.y * 2; if (this.hung < 0.75 + i * slow) { g.globalAlpha = 0.82; g.fillStyle = '#0c0a11'; g.fillRect(x, y, w.w * 2, w.h * 2); g.globalAlpha = 1; } else if (i === here && Math.sin(this.t * 5) > -0.2) { g.fillStyle = '#ffb000'; g.fillRect(x - 2, y - 2, w.w * 2 + 4, w.h * 2 + 4); g.fillStyle = '#fffbe6'; g.fillRect(x, y, w.w * 2, w.h * 2); } });
    if (this.card > 0) { const y = top + dy + (L.H + 3) * 2, x = cx + at(L.H - 8), s = 'Your whole stack'; g.globalAlpha = clamp(this.card * 2) * clamp(this.hung * 3); for (const q of [-16, 14]) { g.fillStyle = '#08070b'; g.fillRect(x + q - 2, y - 24, 6, 24); g.fillStyle = '#a89fb6'; for (let j = 0; j < 24; j += 6) g.fillRect(x + q, y - 24 + j, 2, 4); } g.font = '16px Silkscreen'; const w = Math.round(g.measureText(s).width / 2) * 2 + 24, X = x - w / 2; g.fillStyle = '#08070b'; g.fillRect(X - 2, y - 2, w + 4, 30); g.fillStyle = hot ? '#ffd257' : '#ffb000'; g.fillRect(X, y, w, 22); g.fillStyle = hot ? '#fff0b0' : '#ffd257'; g.fillRect(X, y, w, 2); g.fillStyle = '#a96f00'; g.fillRect(X, y + 22, w, 4); g.fillStyle = '#6e4600'; for (const q of [4, w - 6]) g.fillRect(X + q, y + 10, 2, 2); this.text(s, x, y + 17, '#131118', 'center', 16); g.globalAlpha = 1; }
    g.restore();
  }
  hangingE(cx, top, hot) {
    const g = this.g, E = this.E, d = E.dims(), H2 = E.H, dy = Math.round(-(1 - this.drop) * (H2 + 12)) * 2 + 8, at = (y) => Math.round(this.sway * (y + 8) * 0.09 * (1 - d.k)) * 2, hover = this.ptr && d.k > 0.9 ? E.roomAt(...this.fromTop(this.ptr)) : undefined; g.save(); g.beginPath(); g.rect(cx - 125, top - 4, 250, 440); g.clip();
    const pl = Math.max(ease(this.z) * (1 - this.card), d.k); if (pl > 0) { const w = d.hw * 4 + (d.k > 0.5 ? 24 : 40), h2 = H2 * 2 + 16; g.globalAlpha = pl; g.fillStyle = '#000'; g.fillRect(cx - w / 2 - 2, top - 4, w + 4, h2 + 8); g.fillStyle = '#34303f'; g.fillRect(cx - w / 2, top - 4, w, h2); g.fillStyle = '#131118'; g.fillRect(cx - w / 2 + 1, top - 4, w - 2, h2 - 1); g.globalAlpha = 1; }
    const sp = Math.round(mix(9, 30, d.k)) * 2; for (const s of [-1, 1]) for (let y = -H2 - 20; y < 13; y++) { const Y = top + dy + y * 2; if (Y < top - 4) continue; const m = ((y % 4) + 4) % 4, x = cx + s * sp + at(y); g.fillStyle = '#08070b'; g.fillRect(x - 3, Y, 6, 2); g.fillStyle = '#a89fb6'; g.fillRect(x - (m === 3 ? 1 : 2), Y, m === 3 ? 2 : 4, 2); if (m === 1) { g.fillStyle = '#4a4458'; g.fillRect(x - 1, Y, 2, 2); } }
    E.paint(hot, hover, Math.sin(this.t * 5) > -0.2); for (let y = 0; y < H2; y++) g.drawImage(E.c, 0, y * 2, 240, 2, cx - 120 + at(y), top + dy + y * 2, 240, 2); g.restore();
  }
  /** The same picture with an amber edge. */
  outline(c) { const [m, q] = cv(c.width, c.height), [n, f] = cv(c.width, c.height); q.drawImage(c, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#ffb000'; q.fillRect(0, 0, c.width, c.height); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) f.drawImage(m, x, y); f.drawImage(c, 0, 0); return n; }
  text(s, x, y, col, align, px) { const g = this.g; g.font = `${px}px Silkscreen`; g.textAlign = align; g.fillStyle = col; g.fillText(s, x, y); }
}
let STAGE;
