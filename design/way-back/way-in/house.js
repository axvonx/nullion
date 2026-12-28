// The big house and the little one, drawn in art pixels (1 art px = 2 screen px at rest).
// Takes: T1 a frame that holds each room (Oortman) · T2 solid parts stay dark, a stair threads them (Roxy) · T3 shingles, each its own tone (roof photo)
// T4 a small house on a hill, the workings under it (Annaberg altar) · T5 warm dusk (Tarnyagin) · T6 two chains (sign) · T7 steep roof, wide eaves (cuckoo clocks) · T8 rock in upright strokes, light from openings (Porter)
const MAT = { // what each part of the stack is built of: dark, base, light, seam
  clap: ['#3b4a5e', '#6f8aa3', '#a9c1d1', '#2a3444'], timber: ['#4a2f22', '#7d5234', '#b07e4c', '#2e1c15'], walnut: ['#3a1f17', '#6b3a22', '#a56a35', '#22110d'], brick: ['#5a2a26', '#8f4636', '#bd6f4e', '#371a1a'],
  iron: ['#2b2530', '#4d4450', '#81727c', '#19151d'], steel: ['#39362f', '#6b6455', '#a89c7e', '#211f1a'], board: ['#10372a', '#1e6145', '#3fa06c', '#0a211a'], ice: ['#1d3350', '#34598a', '#6f9cc8', '#121f33'], slate: ['#2a2a30', '#50505a', '#8c8c98', '#17171b'], bone: ['#3f3f4a', '#8e8e9c', '#e4e4ee', '#1c1c22'], crystal: ['#2a1f4a', '#54408a', '#9a83d8', '#181030'],
};
const BUILT = { internet: 'clap', browser: 'clap', application: 'clap', bytecode: 'timber', jit: 'timber', runtime: 'timber', libraries: 'walnut', linker: 'walnut', userspace: 'brick', drivers: 'steel', 'bus-fabric': 'steel', firmware: 'board', vmm: 'board', 'ring-1': 'ice', ept: 'ice', 'ring-2': 'slate', smram: 'slate', 'ring-3': 'bone', 'me-minix-user': 'bone', 'me-minix-kern': 'bone' };
const matOf = (id) => BUILT[id] ?? (id.startsWith('kernel') ? 'iron' : 'crystal');
const hash = (a, b = 0) => { let t = Math.imul(a * 374761393 + b * 668265263, 1274126177); t ^= t >>> 15; t = Math.imul(t, 2246822519); return ((t ^ (t >>> 13)) >>> 0) / 4294967296; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const mixHex = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const DUSK = ['#131a30', '#1c2440', '#2c2e50', '#4a3a5c', '#7a4a5a', '#b06a50', '#dc9a5c'];
// below ground: soil, then clay, slate, and blue-black by the end
const EARTH = [['#2a1c18', '#3a2720', '#1b1210'], ['#241a1f', '#33252a', '#161014'], ['#1b1a24', '#282633', '#111018'], ['#141825', '#1f2536', '#0c0e17'], ['#120f22', '#1e1836', '#0a0815']];

/** The little one: the same house on its own lump of rock, a window for each layer. Drawn round x = 0, hanging from y = 0. Art px. */
function littleHouse(ids, tint, stills) {
  const ground = ids.findIndex((i) => i.startsWith('kernel')), up = Math.ceil(ground / 2), N = ids.length, big = N <= 12, wh = big ? 5 : 2, st = wh + (big ? 2 : 1), ww = 10, rows = Math.ceil(N / 2), Wd = 34, H = 17 + rows * st + 9, [c, g] = cv(48, H + 6), r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, cx = 24, top = 15, gy = top + up * st + 1, wins = [];
  // rock first: it narrows to a point, chipped at the edge
  const bot = H; for (let y = gy; y < bot; y++) { const f = (y - gy) / (bot - gy), need = y < top + rows * st + 1 ? 14 : 0, w = Math.max(need, Math.round(20 * Math.pow(1 - f, 0.42) + (hash(y >> 1, 3) - 0.5) * 3)); r(cx - w - 1, y, w * 2 + 2, 1, '#08070b'); for (let x = -w; x < w; x++) { const u = hash((x + 40) >> 1, (y + ((x + 40) % 5)) >> 2); g.fillStyle = x < -w + 2 ? '#6b5560' : x > w - 3 ? '#221a24' : u > 0.75 ? '#574550' : u < 0.25 ? '#2e2430' : '#40323d'; g.fillRect(cx + x, y, 1, 1); } }
  for (let x = -20; x < 20; x++) { const h = hash(x + 50, 5) > 0.6 ? 2 : 1; r(cx + x, gy - h + 1, 1, h + 1, hash(x + 50, 6) > 0.5 ? '#6f8a42' : '#4f6634'); } r(cx - 21, gy, 1, 2, '#08070b'); r(cx + 20, gy, 1, 2, '#08070b');
  // walls
  r(cx - 15, top - 2, 30, gy - top + 2, '#08070b'); r(cx - 14, top - 2, 28, gy - top + 2, '#8d6340'); r(cx - 14, top - 2, 1, gy - top + 2, '#c79a62'); r(cx + 13, top - 2, 1, gy - top + 2, '#5a3a28');
  // chimney, roof
  r(cx + 8, 0, 6, 10, '#08070b'); r(cx + 9, 1, 4, 9, '#a5604a'); r(cx + 9, 1, 4, 1, '#d8a088'); r(cx + 12, 2, 1, 8, '#6f3a32');
  for (let y = 0; y < 13; y++) { const w = 2 + Math.round(y * 1.35), Y = 1 + y; r(cx - w - 1, Y, w * 2 + 2, 1, '#08070b'); for (let x = -w; x < w; x++) { const row = (y / 3) | 0, px = (x + 60 + (row % 2) * 2) % 4, u = hash(Math.floor((x + 60 + (row % 2) * 2) / 4), row); g.fillStyle = y % 3 === 2 ? '#4a2a2a' : px === 3 ? '#5e3834' : x < 0 ? (u > 0.6 ? '#b4704e' : '#9a5c44') : u > 0.6 ? '#86503e' : '#744236'; g.fillRect(cx + x, Y, 1, 1); } r(cx - w, Y, 1, 1, '#e0b070'); } r(cx - 20, 13, 40, 3, '#08070b'); r(cx - 19, 13, 38, 1, '#e0b070'); r(cx - 19, 14, 38, 1, '#9f6f42'); r(cx - 2, 7, 4, 4, '#4a2a2a'); r(cx - 1, 7, 2, 3, '#ffd070'); r(cx - 1, 7, 2, 1, '#fff0b0');
  // the stair, then a window for each layer: its own colour, over a very small picture of the room
  r(cx - 2, top + 2, 4, rows * st - 1, '#08070b'); for (let y = top + 3; y < top + rows * st; y += 2) r(cx - 1 + ((y >> 1) % 2), y, 2, 1, '#8d704e');
  ids.forEach((id, i) => { const x = i % 2 ? cx + 2 : cx - ww - 2, y = top + 2 + (i >> 1) * st, w = ww; r(x - 1, y - 1, w + 2, wh + 2, '#08070b'); r(x, y, w, wh, tint[id]); { g.imageSmoothingEnabled = true; g.globalAlpha = big ? 0.45 : 0.62; g.drawImage(stills[id], x, y, w, wh); g.globalAlpha = 1; g.imageSmoothingEnabled = false; if (big) r(x, y, w, 1, '#ffffff66'); } wins.push({ x: x - cx, y, w, h: wh }); });
  return { c, cx, wins, H: bot, smoke: { x: 11, y: -1 } };
}
