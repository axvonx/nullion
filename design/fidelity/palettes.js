// Muted palettes for the layers whose game palette is a few pure colours (owner, 2026-12-20: the cga4, wafer and
// cga16 set pieces read as "oversaturated deep fried blobs" next to the moody and realistic ones; fix: a colour
// repaint only, each layer keeping its own hues). Each palette is its layer's few colours, each turned into a ramp from
// a deep shade to a soft highlight (OKLCH, chroma lowest at both ends, highlights never pure). A scene names one as its
// `mode`; the review page's palettes bundle (base.html: addPalette) snaps to it like cga16. Scenes and props read
// the colours as SP_PAL[mode][family][step], dark to light.
const SP_PAL = window.SP_PAL = {
  // Transistors: the wafer five (ink, teal, violet, orange, cream) as muted ramps
  'wafer-muted': {
    ink: ["#0c0913", "#201b2a"],
    violet: ["#312748", "#4f3c6e", "#705394", "#9473af", "#b89cc4"],
    teal: ["#0c2e34", "#194d53", "#287376", "#549694", "#92bfb9"],
    orange: ["#5d3326", "#8c4d31", "#ba6d3a", "#d6945c", "#e4bc8f"],
    cream: ["#cec2af", "#e2dacb", "#f0ede3"],
  },
  // Bus fabric (a): cga4 black, cyan, magenta, white as muted ramps
  'pcie-neon': {
    ink: ["#05070d", "#101924"],
    cyan: ["#18383f", "#285e65", "#3b8b8f", "#66b8b6", "#a0dbd6"],
    magenta: ["#3c2340", "#623864", "#8f538a", "#b478a8", "#d3a3c2"],
    white: ["#5c646b", "#919a9f", "#c3cdce", "#e2eae9"],
  },
  // Bus fabric (b): the woodblock four (indigo, grey-blue, cream, vermilion) as ramps
  'pcie-woodblock': {
    indigo: ["#0c1628", "#182b48", "#28456a", "#416081", "#5f7b92"],
    grey: ["#7a898f", "#9ba7aa", "#b5c0c1"],
    cream: ["#e1ceb0", "#efe1c5", "#f8f0db"],
    red: ["#501f1b", "#712c24", "#903b2c", "#a85d45", "#bb8369"],
  },
  // Drivers (a): shadow, slate, gold, cream as ramps
  'drv-museum': {
    dark: ["#0d0805", "#1a130d", "#29231c"],
    slate: ["#3b3731", "#534f48", "#6a665e", "#848078", "#9f9b92"],
    gold: ["#6e4e2c", "#926830", "#b28536", "#cda047", "#dab970"],
    cream: ["#dfcfb0", "#ecdfc2", "#f6eeda"],
  },
  // Drivers (b): dark, gold, madder, cream as ramps
  'drv-cabaret': {
    dark: ["#0b0905", "#1b1812", "#2e2820"],
    gold: ["#725030", "#966b34", "#b7873a", "#d2a24b", "#dfbc73"],
    madder: ["#3f1915", "#5e251d", "#823123", "#a44530", "#b7684c"],
    cream: ["#e1d1b2", "#efe2c4", "#f7f0db"],
  },
  // Drivers (c): ink, indigo, ochre, cream as ramps
  'drv-indigo': {
    ink: ["#0e0f16", "#1c1d27"],
    indigo: ["#222d47", "#304367", "#3f5b86", "#58779d", "#7593b0"],
    ochre: ["#79512c", "#a06e34", "#c08e41", "#d4ae6c"],
    cream: ["#decfb4", "#efe4ca", "#f7f0dd"],
  },
  // Landauer (c): the abyss four (black water, deep blue, cyan, ice white) plus the hole's own heat, from the game's finale
  // ramp: dark red at the disk's rim up to white-gold at its inner edge (owner, 2026-12-21: "bring back color to the hole")
  'abyss-hot': {
    ink: ["#03040a", "#070b1c"],
    blue: ["#101c40", "#1c3468", "#2d5a94"],
    cyan: ["#4ca8d6", "#8cd0ea", "#e6f8ff"],
    heat: ["#2e0c14", "#6a1410", "#a82a12", "#dc5a1a", "#f2922a", "#ffc260", "#fff0c8"],
  },
  // The kernel cluster: cga16's hues as muted ramps (grey, blue, cyan, green, red, magenta, brown to yellow)
  'cga16-muted': {
    grey: ["#08090c", "#1f2227", "#3c4046", "#595e64", "#81878c", "#b3b1aa", "#e1ded5"],
    blue: ["#0f1836", "#1e2f60", "#334c8c", "#5270af", "#7797c7"],
    cyan: ["#12333a", "#1f565e", "#367e84", "#5ba7a9", "#93cecc"],
    green: ["#15301b", "#29522f", "#437746", "#6e9e63", "#a6c78e"],
    red: ["#451816", "#702722", "#993a31", "#bd6251", "#d6917a"],
    magenta: ["#3c1a38", "#633360", "#8c4f8a", "#b074aa", "#d29ec5"],
    warm: ["#4c2817", "#79421e", "#a36328", "#c68b39", "#deb95c", "#efdf91"],
  },
};
const SP_PAL_SPREAD = { 'wafer-muted': 40, 'pcie-neon': 40, 'pcie-woodblock': 40, 'drv-museum': 40, 'drv-cabaret': 40, 'drv-indigo': 40, 'cga16-muted': 40, 'abyss-hot': 40 };
for (const [mode, fams] of Object.entries(SP_PAL)) {
  const hexRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  window.NULLION.pal.addPalette(mode, Object.values(fams).flat().map(hexRGB), SP_PAL_SPREAD[mode]);
}
// Where a colour sits in its palette: [family name, step]; a colour outside the palette is a bug.
function spWhere(mode, hex) {
  const fams = SP_PAL[mode]; if (!fams) throw new Error(`palettes: no palette ${mode}`);
  for (const [f, cols] of Object.entries(fams)) { const k = cols.indexOf(hex); if (k >= 0) return [f, k]; }
  throw new Error(`palettes: ${hex} is not in ${mode}`);
}
// spSteps(mode, ramps): every run of one repeated colour in a ramp (a flat posterised step, [K, K, S, S, S]) becomes a
// short walk through that colour's own family, darkest first: two in a row step down once, three or more go one step
// down and one up (the repainted layers' four-colour ramps get real steps without changing length or meaning).
function spSteps(mode, ramps) {
  const out = {};
  for (const [name, ramp] of Object.entries(ramps)) {
    const r = [];
    for (let i = 0; i < ramp.length;) {
      let j = i; while (j < ramp.length && ramp[j] === ramp[i]) j++;
      const n = j - i, [f, k] = spWhere(mode, ramp[i]), cols = SP_PAL[mode][f];
      const offs = n === 1 ? [0] : n === 2 ? [-1, 0] : [-1, ...Array(n - 2).fill(0), 1];
      const lo = Math.min(...offs), hi = Math.max(...offs), shift = k + lo < 0 ? -(k + lo) : k + hi >= cols.length ? cols.length - 1 - (k + hi) : 0;
      for (const o of offs) r.push(cols[Math.max(0, Math.min(cols.length - 1, k + o + shift))]);
      i = j;
    }
    out[name] = r;
  }
  return out;
}
// spSpan(mode, colours): the colours plus their neighbours within one step in their families, dark to light per family
// (a 3T band: the rendered colour then finds a near step instead of jumping between a few far ones).
function spSpan(mode, colours) {
  const set = new Set();
  for (const c of colours) { const [f, k] = spWhere(mode, c), cols = SP_PAL[mode][f]; for (const d of [-1, 0, 1]) if (cols[k + d]) set.add(cols[k + d]); }
  return [...set];
}
// The kernel cluster's game palette is cga16. CGA_MUTED: each of its sixteen colours -> its step in cga16-muted.
const CGA_MUTED = (() => {
  const m = SP_PAL['cga16-muted'], at = (f, k) => m[f][k];
  return {
    '#000000': at('grey', 0), '#555555': at('grey', 3), '#aaaaaa': at('grey', 5), '#ffffff': at('grey', 6),
    '#0000aa': at('blue', 1), '#5555ff': at('blue', 3), '#00aaaa': at('cyan', 3), '#55ffff': at('cyan', 4),
    '#00aa00': at('green', 2), '#55ff55': at('green', 4), '#aa0000': at('red', 2), '#ff5555': at('red', 3),
    '#aa00aa': at('magenta', 2), '#ff55ff': at('magenta', 4), '#aa5500': at('warm', 2), '#ffff55': at('warm', 5),
  };
})();
// spCga(ramps): a cga16 version's ramps in cga16-muted. Each colour is first snapped to cga16 (what the game drew),
// then moved to that colour's muted step; then spSteps turns each repeated step into a short walk in its family.
function spCgaColour(hex) {
  const c = window.NULLION.pal.snapColor(hex.toLowerCase(), 'cga16'), m = CGA_MUTED[c];
  if (!m) throw new Error(`palettes: cga16 snap of ${hex} gave ${c}, not a cga16 colour`);
  return m;
}
function spCga(ramps) {
  return spSteps('cga16-muted', Object.fromEntries(Object.entries(ramps).map(([n, r]) => [n, r.map(spCgaColour)])));
}
// spWiden(mode, bands, ramps): a 3T scene's bands, each ramp widened by spSpan (one step either side in its family), so a
// rendered colour lands on a near step. A band first records which scene ramp it stands for (the kit would otherwise
// find it by the band's first ramp, which widening changes).
function spWiden(mode, bands, ramps) {
  for (const b of bands) {
    if (b.ramp === undefined && !(b.name in ramps)) {
      const n = Object.keys(ramps).find((k) => ramps[k] === b.ramps[0]);
      if (n !== undefined) b.ramp = n;
    }
    b.ramps = b.ramps.map((r) => spSpan(mode, r));
  }
  return bands;
}
