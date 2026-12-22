// ==== titles-kit.js (round 16, 2026-12-22) ====
// The title lettering kit for the set pieces' diegetic titles (window.TK), shared by every scene:
// - case: window.SP_TITLE_CASE[layer] is 'as' (as the scene designed it), 'upper', 'title' or 'lower' (the page sets it,
//   then rebuilds the layer); TK.cased(layer, text) applies it. Words written all in capitals in the source text
//   (JIT, PCI, SMRAM, MINIX, OS, UEFI) are acronyms and keep their capitals in Title Case and lower case.
// - faces: 'nullion' (the game's own title face, 7x9 pixel glyphs from src/ui/wordmark.ts, plus a lowercase drawn to
//   match below) or any inlined canvas font ('Silkscreen', 'VT323', 'Courier Prime', 'Caveat',
//   'TeX Gyre Termes'), rasterised at a chosen pixel size and thresholded: TK.mask(text, opts) -> { w, h, bits }.
// - the legibility exception (owner, round 16: "you can make text everywhere a small exception to truly being fully
//   rendered in world for legibility"): TK.stamp draws a mask flat to the screen, in game pixels, at a point projected
//   from the world (TK.project), so a sign seen at an angle still reads. The sign itself stays in the world.
// Any character a face lacks throws: a title with a silent gap is a bug.
const TK = (() => {
const NULLION_BASE = {
  n: [
    '       ',
    '       ',
    '## ### ',
    '###  ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
  ],
  u: [
    '       ',
    '       ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##  ###',
    ' ### ##',
  ],
  l: [
    '  ###  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '  #### ',
  ],
  i: [
    '   ##  ',
    '       ',
    '  ###  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '  #### ',
  ],
  o: [
    '       ',
    '       ',
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  /** Bit-flip & hex-corrupt alternates. */
  '0': [
    ' ##### ',
    '##   ##',
    '##  ###',
    '## # ##',
    '###  ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  '1': [
    '   ##  ',
    '  ###  ',
    ' ####  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    '   ##  ',
    ' ######',
  ],
  x: [
    '       ',
    '       ',
    '##   ##',
    ' ## ## ',
    '  ###  ',
    '  ###  ',
    ' ## ## ',
    '##   ##',
    '##   ##',
  ],
  F: [
    '#######',
    '##     ',
    '##     ',
    '#####  ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
  ],
  E: [
    '#######',
    '##     ',
    '##     ',
    '#####  ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '#######',
  ],
  '3': [
    ' ##### ',
    '##   ##',
    '     ##',
    '  #### ',
    '     ##',
    '     ##',
    '     ##',
    '##   ##',
    ' ##### ',
  ],
  '2': [
    ' ##### ',
    '##   ##',
    '     ##',
    '    ## ',
    '   ##  ',
    '  ##   ',
    ' ##    ',
    '##     ',
    '#######',
  ],
  '4': [
    '    ## ',
    '   ### ',
    '  #### ',
    ' ## ## ',
    '##  ## ',
    '#######',
    '    ## ',
    '    ## ',
    '    ## ',
  ],
  '5': [
    '#######',
    '##     ',
    '##     ',
    '###### ',
    '     ##',
    '     ##',
    '     ##',
    '##   ##',
    ' ##### ',
  ],
  '6': [
    '  #### ',
    ' ##    ',
    '##     ',
    '###### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  '7': [
    '#######',
    '##   ##',
    '    ## ',
    '   ##  ',
    '  ##   ',
    '  ##   ',
    '  ##   ',
    '  ##   ',
    '  ##   ',
  ],
  '8': [
    ' ##### ',
    '##   ##',
    '##   ##',
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  '9': [
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ######',
    '     ##',
    '     ##',
    '    ## ',
    ' ####  ',
  ],
  '#': [
    '       ',
    ' ## ## ',
    ' ## ## ',
    '#######',
    ' ## ## ',
    ' ## ## ',
    '#######',
    ' ## ## ',
    ' ## ## ',
  ],
  'N': [
    '##   ##',
    '###  ##',
    '#### ##',
    '## ####',
    '##  ###',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
  ],
  'I': [
    '#######',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '#######',
  ],
  'A': [
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '#######',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
  ],
  'B': [
    '###### ',
    '##   ##',
    '##   ##',
    '###### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '###### ',
  ],
  'C': [
    ' ##### ',
    '##   ##',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##   ##',
    ' ##### ',
  ],
  'D': [
    '#####  ',
    '##  ## ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##  ## ',
    '#####  ',
  ],
  'G': [
    ' ##### ',
    '##   ##',
    '##     ',
    '##     ',
    '##  ###',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  'H': [
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '#######',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
  ],
  'J': [
    '  #####',
    '    ## ',
    '    ## ',
    '    ## ',
    '    ## ',
    '    ## ',
    '##  ## ',
    '##  ## ',
    ' ####  ',
  ],
  'K': [
    '##   ##',
    '##  ## ',
    '## ##  ',
    '####   ',
    '###    ',
    '####   ',
    '## ##  ',
    '##  ## ',
    '##   ##',
  ],
  'L': [
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
    '#######',
  ],
  'M': [
    '##   ##',
    '### ###',
    '#######',
    '#######',
    '## # ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
  ],
  'O': [
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  'P': [
    '###### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '###### ',
    '##     ',
    '##     ',
    '##     ',
    '##     ',
  ],
  'Q': [
    ' ##### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '## # ##',
    '##  ###',
    '##  ## ',
    ' ### ##',
  ],
  'R': [
    '###### ',
    '##   ##',
    '##   ##',
    '##   ##',
    '###### ',
    '## ##  ',
    '##  ## ',
    '##   ##',
    '##   ##',
  ],
  'S': [
    ' ##### ',
    '##   ##',
    '##     ',
    ' ####  ',
    '  #### ',
    '     ##',
    '     ##',
    '##   ##',
    ' ##### ',
  ],
  'T': [
    '#######',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
  ],
  'U': [
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ##### ',
  ],
  'V': [
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    ' ## ## ',
    ' ## ## ',
    '  ###  ',
  ],
  'W': [
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '##   ##',
    '## # ##',
    '#######',
    '#######',
    ' ## ## ',
  ],
  'X': [
    '##   ##',
    '##   ##',
    ' ## ## ',
    ' ## ## ',
    '  ###  ',
    ' ## ## ',
    ' ## ## ',
    '##   ##',
    '##   ##',
  ],
  'Y': [
    '##   ##',
    '##   ##',
    ' ## ## ',
    ' ## ## ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
  ],
  'Z': [
    '#######',
    '     ##',
    '    ## ',
    '   ##  ',
    '  ##   ',
    '  ##   ',
    ' ##    ',
    '##     ',
    '#######',
  ],
  '.': [
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
    '  ###  ',
    '  ###  ',
  ],
  ':': [
    '       ',
    '       ',
    '  ###  ',
    '  ###  ',
    '       ',
    '       ',
    '  ###  ',
    '  ###  ',
    '       ',
  ],
  '-': [
    '       ',
    '       ',
    '       ',
    '       ',
    '#######',
    '       ',
    '       ',
    '       ',
    '       ',
  ],
  '!': [
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '  ###  ',
    '       ',
    '  ###  ',
    '  ###  ',
  ],
  '?': [
    ' ##### ',
    '##   ##',
    '     ##',
    '    ## ',
    '   ##  ',
    '   ##  ',
    '       ',
    '   ##  ',
    '   ##  ',
  ],
  '/': [
    '     ##',
    '     ##',
    '    ## ',
    '    ## ',
    '   ##  ',
    '  ##   ',
    '  ##   ',
    '##     ',
    '##     ',
  ],
  "'": [
    '   ##  ',
    '   ##  ',
    '  ##   ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
  ],
  '’': [
    '   ##  ',
    '   ##  ',
    '  ##   ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
    '       ',
  ],
};
  const NULLION_LOWER = {
    a: ["       ", "       ", " ##### ", "     ##", " ######", "##   ##", "##   ##", "##  ###", " ### ##"],
    b: ["##     ", "##     ", "## ### ", "###  ##", "##   ##", "##   ##", "##   ##", "###  ##", "## ### "],
    c: ["       ", "       ", " ##### ", "##   ##", "##     ", "##     ", "##     ", "##   ##", " ##### "],
    d: ["     ##", "     ##", " ### ##", "##  ###", "##   ##", "##   ##", "##   ##", "##  ###", " ### ##"],
    e: ["       ", "       ", " ##### ", "##   ##", "##   ##", "#######", "##     ", "##   ##", " ##### "],
    f: ["  #### ", " ##    ", " ##    ", "#####  ", " ##    ", " ##    ", " ##    ", " ##    ", " ##    "],
    g: ["       ", "       ", " ### ##", "##  ###", "##   ##", "##  ###", " ### ##", "     ##", " ##### "],
    h: ["##     ", "##     ", "## ### ", "###  ##", "##   ##", "##   ##", "##   ##", "##   ##", "##   ##"],
    j: ["    ## ", "       ", "   ### ", "    ## ", "    ## ", "    ## ", "    ## ", "##  ## ", " ####  "],
    k: ["##     ", "##     ", "##   ##", "##  ## ", "## ##  ", "####   ", "## ##  ", "##  ## ", "##   ##"],
    m: ["       ", "       ", "### ## ", "## # ##", "## # ##", "## # ##", "## # ##", "## # ##", "## # ##"],
    p: ["       ", "       ", "## ### ", "###  ##", "##   ##", "###  ##", "## ### ", "##     ", "##     "],
    q: ["       ", "       ", " ### ##", "##  ###", "##   ##", "##  ###", " ### ##", "     ##", "     ##"],
    r: ["       ", "       ", "## ### ", "###  ##", "##     ", "##     ", "##     ", "##     ", "##     "],
    s: ["       ", "       ", " ######", "##     ", "##     ", " ##### ", "     ##", "     ##", "###### "],
    t: [" ##    ", " ##    ", "#####  ", " ##    ", " ##    ", " ##    ", " ##    ", " ##  ##", "  #### "],
    v: ["       ", "       ", "##   ##", "##   ##", "##   ##", "##   ##", " ## ## ", " ## ## ", "  ###  "],
    w: ["       ", "       ", "##   ##", "##   ##", "## # ##", "## # ##", "## # ##", "#######", " ## ## "],
    y: ["       ", "       ", "##   ##", "##   ##", "##   ##", "##  ###", " ### ##", "     ##", " ##### "],
    z: ["       ", "       ", "#######", "     ##", "    ## ", "   ##  ", "  ##   ", " ##    ", "#######"],
  }; // drawn round 16 to match the title's n u l i o x (x-height 7 rows; g p q y fold their tails into the last two rows)
  const NULLION = { ...NULLION_BASE, ...NULLION_LOWER };
  for (const [k, rows] of Object.entries(NULLION)) if (rows.length !== 9 || rows.some((r) => r.length !== 7)) throw new Error(`titles kit: nullion glyph ${k} is not 7x9`);
  const CASES = ['as', 'upper', 'title', 'lower'];
  function caseOf(layer) {
    const c = window.SP_TITLE_CASE?.[layer] ?? 'as';
    if (!CASES.includes(c)) throw new Error(`titles kit: case ${c} for ${layer}, want one of ${CASES.join(' ')}`);
    return c;
  }
  const isAcronym = (w) => w.length > 1 && /[A-Z]/.test(w) && w === w.toUpperCase();
  function applyCase(text, c) {
    if (c === 'as') return text;
    if (c === 'upper') return text.toUpperCase();
    const words = text.split(' ');
    if (c === 'lower') return words.map((w) => (isAcronym(w) ? w : w.toLowerCase())).join(' ');
    return words.map((w) => (isAcronym(w) ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())).join(' ');
  }
  /** The layer's name in the owner's chosen case. `name` is the name with its real capitals (acronyms in capitals,
   *  e.g. 'Dynamic linker', 'JIT compiler'); `designed` is the case the variant was designed in, used for 'as'. */
  const cased = (layer, name, designed = 'as') => { const c = caseOf(layer); return applyCase(name, c === 'as' ? designed : c); };
  // the nullion face: 7x9 cells, a gap of `gap` font pixels (2 in the title), a space of 4
  // prop (default): each glyph keeps only its inked columns, so i, l, t and j don't leave gaps (the title screen's
  // word is monospace; names in signs read better set close)
  function nullionMask(text, { gap = 2, space = 4, prop = true } = {}) {
    let w = 0; const cells = [];
    for (const ch of text) {
      if (ch === ' ') { w += space; continue; }
      let g = NULLION[ch];
      if (!g) throw new Error(`titles kit: the nullion face has no ${JSON.stringify(ch)} (in ${JSON.stringify(text)})`);
      let c0 = 0, c1 = 6;
      if (prop) { const ink = (c) => g.some((r) => r[c] === '#'); while (c0 < 6 && !ink(c0)) c0++; while (c1 > c0 && !ink(c1)) c1--; }
      cells.push([w - c0, g]); w += c1 - c0 + 1 + gap;
    }
    w = Math.max(1, w - gap); const bits = new Uint8Array(w * 9);
    for (const [x0, g] of cells) for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) if (g[r][c] === '#' && x0 + c >= 0 && x0 + c < w) bits[r * w + x0 + c] = 1;
    return { w, h: 9, bits };
  }
  // a canvas font at `px` pixels (cap height roughly 0.7 px), thresholded; checks the font loaded and each glyph inked
  function fontMask(text, { font, px, weight = 400, threshold = 0.5, spacing = 0 }) {
    if (!(px >= 4)) throw new Error(`titles kit: px ${px} for ${font}`);
    const spec = `${weight} ${px}px "${font}"`;
    if (!document.fonts.check(spec)) throw new Error(`titles kit: font ${spec} is not loaded`);
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
    g.font = spec; if (spacing) g.letterSpacing = spacing + 'px';
    const m = g.measureText(text), w = Math.ceil(m.width) + 2, h = Math.ceil(px * 1.4) + 2;
    c.width = w; c.height = h; g.font = spec; if (spacing) g.letterSpacing = spacing + 'px';
    g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fillText(text, 1, Math.round(px * 1.05) + 1);
    const d = g.getImageData(0, 0, w, h).data, bits = new Uint8Array(w * h);
    let x0 = w, x1 = -1, y0 = h, y1 = -1;
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] >= threshold * 255) { bits[i] = 1; const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < 0) throw new Error(`titles kit: ${spec} drew nothing for ${JSON.stringify(text)}`);
    const tw = x1 - x0 + 1, th = y1 - y0 + 1, out = new Uint8Array(tw * th);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) out[y * tw + x] = bits[(y + y0) * w + x + x0];
    return { w: tw, h: th, bits: out };
  }
  const mask = (text, o = {}) => ((o.font ?? 'nullion') === 'nullion' ? nullionMask(text, o) : fontMask(text, o));
  /** Lines of text, each centred, `lead` font pixels apart. */
  function lines(texts, o = {}, lead = 2) {
    const ms = texts.map((t) => mask(t, o)), w = Math.max(...ms.map((m) => m.w)), h = ms.reduce((a, m) => a + m.h, 0) + lead * (ms.length - 1);
    const bits = new Uint8Array(w * h); let y = 0;
    for (const m of ms) { const x0 = Math.floor((w - m.w) / 2); for (let r = 0; r < m.h; r++) for (let c = 0; c < m.w; c++) bits[(y + r) * w + x0 + c] = m.bits[r * m.w + c]; y += m.h + lead; }
    return { w, h, bits };
  }
  /** Scale a mask up by whole numbers (sx, sy). */
  function scale(m, sx, sy = sx) {
    const w = m.w * sx, h = m.h * sy, bits = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) bits[y * w + x] = m.bits[((y / sy) | 0) * m.w + ((x / sx) | 0)];
    return { w, h, bits };
  }
  /** A world point to game pixels through a three.js camera (the frame is W x H). */
  function project(camera, v, W = 300, H = 170) {
    const p = v.clone().project(camera);
    return { x: (p.x * 0.5 + 0.5) * W, y: (1 - (p.y * 0.5 + 0.5)) * H, behind: p.z > 1 || p.z < -1 };
  }
  /** Draw a mask into an ImageData (game pixels) with its centre at (cx, cy): ink, then an optional 1-px outline and a
   *  drop shadow (dx, dy). Colours are [r, g, b]; use the layer's own palette colours (the frame is already snapped).
   *  shear: pixels of horizontal shift per row (a slight slant to sit with a sign seen at an angle). */
  function stamp(img, m, cx, cy, { ink, outline = null, shadow = null, shadowAt = [1, 1], shear = 0, slope = 0 } = {}) {
    if (!ink) throw new Error('titles kit: stamp needs an ink colour');
    const W = img.width, H = img.height, d = img.data, x0 = Math.round(cx - m.w / 2), y0 = Math.round(cy - m.h / 2);
    const on = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1;
    const put = (x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
    const sx0 = (y) => Math.round(shear * (y - m.h / 2)), sy = (x) => Math.round(slope * (x - m.w / 2));
    const sx = sx0;
    if (shadow) for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (on(x, y)) put(x0 + x + sx(y) + shadowAt[0], y0 + y + sy(x) + shadowAt[1], shadow);
    if (outline) for (let y = -1; y <= m.h; y++) for (let x = -1; x <= m.w; x++) {
      if (on(x, y)) continue;
      if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1) || on(x - 1, y - 1) || on(x + 1, y + 1) || on(x - 1, y + 1) || on(x + 1, y - 1)) put(x0 + x + sx(y), y0 + y + sy(x), outline);
    }
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (on(x, y)) put(x0 + x + sx(y), y0 + y + sy(x), ink);
  }
  /** A canvas of a mask, one canvas pixel per mask pixel, padded: ink, optional outline and shadow, ground. Colours are CSS. */
  function canvasOf(m, { ink = '#fff', ground = null, outline = null, shadow = null, pad = 2, border = null } = {}) {
    const c = document.createElement('canvas'); c.width = m.w + pad * 2; c.height = m.h + pad * 2; const g = c.getContext('2d');
    if (ground) { g.fillStyle = ground; g.fillRect(0, 0, c.width, c.height); }
    if (border) { g.fillStyle = border; g.fillRect(0, 0, c.width, 1); g.fillRect(0, c.height - 1, c.width, 1); g.fillRect(0, 0, 1, c.height); g.fillRect(c.width - 1, 0, 1, c.height); }
    const on = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1;
    if (shadow) { g.fillStyle = shadow; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (on(x, y)) g.fillRect(pad + x + 1, pad + y + 1, 1, 1); }
    if (outline) { g.fillStyle = outline; for (let y = -1; y <= m.h; y++) for (let x = -1; x <= m.w; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) g.fillRect(pad + x, pad + y, 1, 1); }
    g.fillStyle = ink; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (on(x, y)) g.fillRect(pad + x, pad + y, 1, 1);
    return c;
  }
  /** A crisp three.js texture of a canvas (nearest filtering, no mips, sRGB). */
  function texture(THREE, c) { const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true; return t; }
  /** The colour already in the frame nearest to rgb, so stamped letters keep to the layer's palette. */
  function nearest(img, rgb) {
    const d = img.data; let best = null, bd = Infinity;
    for (let i = 0; i < d.length; i += 4 * 7) { const e = (d[i] - rgb[0]) ** 2 + (d[i + 1] - rgb[1]) ** 2 + (d[i + 2] - rgb[2]) ** 2; if (e < bd) { bd = e; best = [d[i], d[i + 1], d[i + 2]]; } }
    if (!best) throw new Error('titles kit: an empty frame');
    return best;
  }
  /** The legibility exception: draw a mask flat to the screen at a world point (a THREE.Vector3) seen through camera,
   *  scaled to the frame's pixel density; ink/outline/shadow are [r,g,b], snapped to colours already in the frame. */
  function stampAt(img, camera, v, m, o) {
    const k = Math.max(1, Math.round(img.width / 300)), p = project(camera, v, img.width, img.height);
    if (p.behind) return;
    const snap = (c) => c && nearest(img, c);
    stamp(img, k > 1 ? scale(m, k) : m, p.x, p.y, { ...o, ink: snap(o.ink), outline: snap(o.outline), shadow: snap(o.shadow), shadowAt: (o.shadowAt ?? [1, 1]).map((q) => q * k) });
  }
  /** stampAt along a line of text whose left and right ends are the world points a and b: centred between them,
   *  each column lifted to follow the line's slope on screen (a sign on a wall seen at an angle). */
  function stampAlong(img, camera, a, b, m, o) {
    const pa = project(camera, a, img.width, img.height), pb = project(camera, b, img.width, img.height);
    if (pa.behind || pb.behind) return;
    const slope = (pb.y - pa.y) / (pb.x - pa.x);
    stampAt(img, camera, a.clone().add(b).multiplyScalar(0.5), m, { ...o, slope });
  }
  /** Scenes keep built worlds; a case change must rebuild them: onCase(layer, () => worlds.clear()). */
  function onCase(layer, fn) { window.addEventListener('sp-titlecase', (e) => { if (e.detail === layer) fn(); }); }
  return { stampAlong, onCase, canvasOf, texture, nearest, stampAt, CASES, caseOf, applyCase, cased, mask, lines, scale, project, stamp, faces: () => ['nullion', ...(window.SP_FONTS ?? [])], nullionHas: (ch) => ch === ' ' || !!NULLION[ch] };
})();
window.TK = TK;
