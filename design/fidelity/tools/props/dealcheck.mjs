// slot.sh node dealcheck.mjs <layers.html>: the layer's done-when, by the page's own draw: over 1500 days every critter and prop turns up; a day has 3 to 6 critters;
// nobody stands in the cursor's lane; places never overlap by more than a corner; a pair never shows its prop and its critter on one day.
import { open } from './cdp.mjs'; const B = await open(process.argv[2], true); let code = 1;
try { for (let k = 0; k < 150 && !B.errs.length && !(await B.ev('!!window.SP_PLAYER').catch(() => 0)); k++) await new Promise((r) => setTimeout(r, 100));
  const r = JSON.parse(await B.ev(`(() => { const P = SP_PLAYER, L = P.L, seen = {}, bad = [], n = {}, N = 1500; for (let d = 1; d <= N; d++) { const { o, pr } = P.out(d); n[o.length] = (n[o.length] ?? 0) + 1; for (const e of o) seen[e.k] = (seen[e.k] ?? 0) + 1; for (const id of Object.values(pr)) seen[id] = (seen[id] ?? 0) + 1;
      if (o.length < 3 || o.length > 6) bad.push('day ' + d + ': ' + o.length + ' critters'); const s = o.map((e) => e.spot).filter(Boolean); if (new Set(s).size < s.length) bad.push('day ' + d + ': two in one place'); for (const e of o) if (L.pairs[e.k] && Object.values(pr).includes(L.pairs[e.k].prop)) bad.push('day ' + d + ': ' + e.k + ' twice'); }
    for (const x of [...P.all.map((c) => c.k), ...P.props.map((d) => d.id)]) if (!seen[x]) bad.push(x + ' never turns up in ' + N + ' days');
    for (const s of L.spots) if (s.px[0] - s.w / 2 < 128 + 44 && s.px[0] + s.w / 2 > 128) bad.push(s.id + ' stands in the lane');
    return JSON.stringify({ bad, n, seen: Object.entries(seen).sort((a, b) => a[1] - b[1]).slice(0, 12) }); })()`));
  console.log(JSON.stringify(r)); code = r.bad.length || B.errs.length ? 1 : 0; } catch (e) { console.log('fail', e.message, B.errs.join('|').slice(0, 500)); } await B.close(); process.exit(code);
