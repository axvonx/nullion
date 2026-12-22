// The page check, split for speed: the per-scene shots run in two headless Chromes at once, then the page-wide tests
// run alone (their scroll timing must not share the machine). Same rules as tools/check.mjs; fails (exit 1) on any problem.
//   node tools/check-fast.mjs <page.html> <shots-dir> [--changed] [--shards N]
// --changed checks only the versions whose files changed since the last full pass (scenes/<layer>/<ver>.js and its
// folder, props/layers/<layer>.js); if any other file changed (page, grades, kit, core props...) it checks every scene.
// A full run (no --changed) that passes stamps tools/.last-full-pass.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2), flag = (f) => { const i = args.indexOf(f); if (i < 0) return null; args.splice(i, 1); return true; };
const changed = flag('--changed');
const si = args.indexOf('--shards'); let shards = 2; if (si >= 0) { shards = Number(args[si + 1]); args.splice(si, 2); }
const [pagePath, outDir] = args;
if (!pagePath || !outDir || !(shards >= 1)) { console.error('usage: node tools/check-fast.mjs <page.html> <shots-dir> [--changed] [--shards N]'); process.exit(2); }
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), STAMP = path.join(ROOT, 'tools/.last-full-pass');
fs.mkdirSync(outDir, { recursive: true });

const html = fs.readFileSync(pagePath, 'utf8'), m = html.match(/window\.SP_ORDER = (\{.*?\});/);
if (!m) throw new Error('check-fast: no window.SP_ORDER in ' + pagePath);
const ORDER = JSON.parse(m[1]);
let ids = Object.values(ORDER).flat();

if (changed) {
  if (!fs.existsSync(STAMP)) throw new Error('check-fast --changed: no full pass recorded yet (tools/.last-full-pass); run a full check first');
  const since = fs.statSync(STAMP).mtimeMs, newer = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (fs.statSync(f).mtimeMs > since) newer.push(path.relative(ROOT, f)); } };
  for (const d of ['scenes', 'props', 'three', 'tools']) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));
  for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) if (e.isFile() && e.name !== 'index.html' && fs.statSync(path.join(ROOT, e.name)).mtimeMs > since) newer.push(e.name);
  const own = (f) => /^scenes\//.test(f) || /^props\/layers\//.test(f) || f === 'tools/check-fast.mjs';
  const shared = newer.filter((f) => !own(f));
  if (shared.length) console.log(`check-fast: shared files changed since the last full pass (${shared.slice(0, 6).join(', ')}${shared.length > 6 ? ', …' : ''}): checking every scene`);
  else {
    const hit = (id) => { const [l, v] = id.split('/'); return newer.some((f) => f === `props/layers/${l}.js` || f === `scenes/${l}/${v}.js` || f.startsWith(`scenes/${l}/${v}/`)); };
    ids = ids.filter(hit);
    console.log(`check-fast: ${ids.length} changed versions: ${ids.join(', ') || '(none)'}`);
  }
}

// the RAM gate: each Chrome takes about 1.5 GB; wait until no other check is running before starting ours
const running = () => { try { return execFileSync('pgrep', ['-f', '^node tools/check.mjs'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean).length; } catch { return 0; } };
for (let k = 0; running() > 0; k++) { if (k % 12 === 0) console.log('check-fast: waiting for other checks to finish'); await new Promise((r) => setTimeout(r, 5000)); }

const run = (env, only, log) => new Promise((res) => {
  const a = ['tools/check.mjs', pagePath, outDir]; if (only) a.push(only.join(','));
  const p = spawn('node', a, { cwd: ROOT, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] }), out = [];
  p.stdout.on('data', (d) => out.push(d)); p.stderr.on('data', (d) => out.push(d));
  p.on('exit', (code) => { const text = Buffer.concat(out).toString(); fs.writeFileSync(path.join(outDir, log), text); res({ code, text, log }); });
});
const problemsOf = (r) => { const i = r.text.indexOf('PROBLEMS\n'); if (r.code === 0) return []; if (i < 0) return [`${r.log}: exited ${r.code} without a problem list: ${r.text.trim().split('\n').slice(-3).join(' / ')}`]; return r.text.slice(i + 9).split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2)); };

const t0 = Date.now(), all = [];
if (ids.length) {
  const parts = Array.from({ length: Math.min(shards, ids.length) }, () => []);
  ids.forEach((id, i) => parts[i % parts.length].push(id));
  const rs = await Promise.all(parts.map((p, k) => run({ CHECK_PART: 'scenes' }, p, `shard-${k + 1}.log`)));
  const found = rs.flatMap(problemsOf);
  console.log(`check-fast: ${ids.length} scenes in ${parts.length} shards, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  // frame cost is timed, and two Chromes slow each other: a version flagged only for cost is checked again alone, and
  // only that run's verdict counts (round 8: uarch/c3d and ring-3/d failed in shards, passed alone)
  const idOf = (p) => (p.match(/^([a-z0-9-]+\/[a-z0-9]+): /) ?? [])[1];
  const costOnly = [...new Set(found.map(idOf).filter(Boolean))].filter((id) => found.filter((p) => idOf(p) === id).every((p) => p.startsWith(id + ': cost: ')));
  all.push(...found.filter((p) => !costOnly.includes(idOf(p))));
  if (costOnly.length && parts.length > 1) {
    const t2 = Date.now(), again = await run({ CHECK_PART: 'scenes' }, costOnly, 'cost-again.log');
    all.push(...problemsOf(again));
    console.log(`check-fast: ${costOnly.length} versions flagged only for frame cost, checked again alone (${((Date.now() - t2) / 1000).toFixed(0)} s): ${again.code === 0 ? 'they pass' : 'still failing'}`);
  } else all.push(...found.filter((p) => costOnly.includes(idOf(p))));
}
const t1 = Date.now(), pr = await run({ CHECK_PART: 'page' }, null, 'page.log');
all.push(...problemsOf(pr));
for (const l of pr.text.split('\n')) if (/^(persist:|owner grade|scroll:)/.test(l)) console.log(l);
console.log(`check-fast: page tests ${((Date.now() - t1) / 1000).toFixed(0)} s`);

// Scroll smoothness is reported but does not block (owner, 2026-12-22: "scroll smoothness is no big deal"; it failed
// on unchanged pages all night, so it measures the machine's load as much as the page). Everything else blocks.
const uniq = [...new Set(all)], scroll = uniq.filter((p) => p.startsWith('scroll:')), blocking = uniq.filter((p) => !p.startsWith('scroll:'));
if (scroll.length) console.log('SCROLL (reported, not blocking)\n- ' + scroll.join('\n- '));
if (blocking.length) { console.log('PROBLEMS\n- ' + blocking.join('\n- ')); process.exit(1); }
if (!changed) { fs.writeFileSync(STAMP, new Date(t0).toISOString() + ' ' + path.resolve(pagePath) + '\n'); fs.utimesSync(STAMP, t0 / 1000, t0 / 1000); } // edits made during the run count as changed
console.log(`ok: no problems (${changed ? 'changed versions' : 'full'}); shots in ${outDir}`);
