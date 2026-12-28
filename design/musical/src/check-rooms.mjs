// slot.sh node check-rooms.mjs <workshop> <src/audio/music/tracks.json> <application|userspace> <out folder>: over 730 days, who plays the tune in this room
// (days.json, for check-days.mjs), that they always have a place, that nothing else about any day changes; and pictures of it playing.
import fs from 'node:fs'; const [F, tracks, layer, out] = process.argv.slice(2), { open } = await import(`${F}/tools/props/cdp.mjs`), B = await open(`${F}/layer-${layer}.html`, true), bad = [];
const made = JSON.parse(fs.readFileSync(tracks)), who = { application: ['squeezebox-internet', 'squeeze'], userspace: ['barrel-organ-me-minix-user', 'organ'] }[layer], N = 730;
try {
  for (let i = 0; i < 300 && !(await B.ev('!!window.SP_FINE').catch(() => false)); i++) await new Promise((r) => setTimeout(r, 100));
  const turns = JSON.stringify(Object.fromEntries([['squeezebox-internet', 'squeeze'], ['barrel-organ-me-minix-user', 'organ']].map(([k, p]) => [k, made[p + '-daisy'].turns])));
  const days = await B.ev(`(() => { const P = SP_PLAYER, all = [], M = { turns: ${turns}, secs: { 'squeezebox-internet': ${made['squeeze-daisy'].secs}, 'barrel-organ-me-minix-user': ${made['organ-daisy'].secs} } };
    for (let n = 1; n <= ${N}; n++) { delete window.SP_MUSIC; const was = P.out(n); window.SP_MUSIC = M; P.cur().day = n; const star = P.musician(), now = P.out(n); all.push({ star, was: was.o, now: now.o, same: JSON.stringify(was) === JSON.stringify(now) }); }
    M.who = '${who[0]}'; let forced = 0; for (let n = 1; n <= ${N}; n++) { P.cur().day = n; if (P.musician() === M.who && P.out(n).o[0].k === M.who) forced++; } delete M.who; return { all, forced }; })()`);
  if (days.forced !== N) bad.push(`asked for by name it comes on ${days.forced} of ${N} days`);
  days.all.forEach((d, i) => { const n = i + 1;
    if (d.star && d.now[0]?.k !== who[0]) bad.push(`day ${n}: ${who[0]} plays but is not first`); if (d.star && !d.now[0].spot) bad.push(`day ${n}: no place`); if (d.star && layer === 'application' && d.now.some((e) => e.spot === 'l3')) bad.push(`day ${n}: somebody stands before it`);
    if (!d.star && !d.same) bad.push(`day ${n}: changed without a tune`); if (d.now.length < 3 || d.now.length > 6) bad.push(`day ${n}: ${d.now.length} critters`);
    if (new Set(d.now.map((e) => e.k)).size !== d.now.length) bad.push(`day ${n}: somebody twice`); const s = d.now.map((e) => e.spot).filter(Boolean); if (new Set(s).size !== s.length) bad.push(`day ${n}: one place twice`); });
  fs.writeFileSync(`${out}/days-${layer}.json`, JSON.stringify(days.all.map((d) => !!d.star))); console.log(layer, 'plays on', days.all.filter((d) => d.star).length, 'of', N, 'days with a tune every day; was about on', days.all.filter((d) => d.was.some((e) => e.k === who[0])).length);
  const T = made[`${who[1]}-daisy`].turns, at = [T[0].a + 0.2, T[0].a + 6, T[0].a + 12, T[0].b - 0.6, T[0].b + 0.35, T[0].b + 1.5, T[0].to - 1.2, T[1].a + 5, T[1].a + 15], day = days.all.findIndex((d) => d.star) + 1;
  for (const kind of ['hi', 'phone']) { const r = await B.ev(`(async () => { const L = SP_LAYERS['${layer}'], P = SP_PLAYER, W = ${kind === 'hi' ? 480 : 240}, H = ${kind === 'hi' ? 272 : 520}, at = ${JSON.stringify(at)}, k = document.createElement('canvas'); k.width = W * ${kind === 'hi' ? 3 : 9}; k.height = H * ${kind === 'hi' ? 3 : 1}; const g = k.getContext('2d'); SP_FULL_ON = true;
    P.showDay(${day}, false); const t0 = performance.now() / 1000; P.S.out.forEach((e) => { e.at = t0 - 5; }); const px = [];
    for (let i = 0; i < at.length; i++) { for (const s of [at[i] - 0.05, at[i]]) { window.SP_SONG = () => s; const o = { ...SP_FULL.get(), px: 4, outline: 1 }; const r = ${kind === 'hi' ? "L.paintHi(performance.now() / 1000, W, o)" : "L.paintPhone(performance.now() / 1000, W, H, o)"}; g.drawImage(r.canvas, (i % ${kind === 'hi' ? 3 : 9}) * W, Math.floor(i / ${kind === 'hi' ? 3 : 9}) * H, W, H); } const e = P.S.out.find((q) => q.k === '${who[0]}'); px.push(e?.px && [e.px.x, e.px.y, e.px.w, e.px.h].map((v) => Math.round(v))); }
    return { png: k.toDataURL('image/png'), px, out: P.S.out.map((e) => e.k + '@' + e.spot), errs: window.SP_ERRORS }; })()`);
    fs.writeFileSync(`${out}/${layer}-${kind}.png`, Buffer.from(r.png.split(',')[1], 'base64')); console.log(kind, 'day', day, r.out.join(' '), JSON.stringify(r.px)); if (r.errs?.length) bad.push(...r.errs.slice(0, 3)); if (r.px.some((p) => !p)) bad.push(`${kind}: not in the picture`); }
  bad.push(...B.errs.slice(0, 3));
} finally { await B.close(); }
if (bad.length) { console.error(bad.slice(0, 12).join('\n'), bad.length); process.exit(1); } console.log(layer, 'ok');
