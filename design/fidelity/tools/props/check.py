#!/usr/bin/env python3
"""check.py <layer> [--full]: every check a layer needs, in one command (owner, 2026-12-24: "scripts ... and other things").

Without --full, for use while placing (well under a minute): build, days, places, scenery in front of critters, feet that grip.
With --full, before anybody looks at it: also whether anything glitches out of view, and the tab page. The slow ones are cut in parts that run side by side;
slot.sh keeps it to four browsers on the whole machine, so several layers at once take turns.
One line per check (its seconds include waiting for a browser), then what it found. Findings that were looked at and accepted stand in tools/props/accepted.json with their reason:
{ layer: { check: { who: { "most": the largest per cent accepted (scenery only), "why": the reason } } } }; they are printed as accepted, never hidden. Exit 1 when anything else was found or a check broke.
"""
import concurrent.futures as cf, json, pathlib, re, subprocess, sys, time
F = pathlib.Path(__file__).resolve().parents[2]; T = 'tools/props'; ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(ARGS) != 1 or set(sys.argv[1:]) - set(ARGS) - {'--full'}: raise SystemExit(__doc__)
layer, full = ARGS[0], '--full' in sys.argv; page = f'layer-{layer}.html'; out = F / T / 'out' / f'check-{layer}'; out.mkdir(parents=True, exist_ok=True)
if not (F / 'props3t' / f'{layer}.play.js').exists(): raise SystemExit(f'{layer}: no props3t/{layer}.play.js yet')
ok = json.loads((F / T / 'accepted.json').read_text()).get(layer, {}); t0 = time.time()
def run(cmd):
    t = time.time(); p = subprocess.run(cmd, cwd=F, capture_output=True, text=True); return p.returncode, p.stdout + p.stderr, time.time() - t
code, text, dt = run(['python3', '-I', 'build.py', '--props3t', '--only', layer, '--play', '--out', page])
if code: print(text); raise SystemExit(f'{layer}: the build broke')
print(f'build      {dt:5.1f} s')
slot = [f'{T}/slot.sh', 'node']; walks = re.search(r'^\s*walk:', (F / 'props3t' / f'{layer}.play.js').read_text(), re.M)
jobs = [('days', ['dealcheck.mjs', page]), ('places', ['roomcheck.mjs', page])] + [('scenery', ['cutcheck.mjs', page, f'{i}/2']) for i in (1, 2)]
if walks: jobs.append(('feet', ['gripcheck.mjs', layer]))
if full: jobs += [('vanish', ['blinkcheck.mjs', page, str(out), layer, f'{i}/3']) for i in (1, 2, 3)] + [('tabs', ['shellcheck.mjs', 'layers.html', str(out)])]
bad = 0
with cf.ThreadPoolExecutor(len(jobs)) as X:
    got = list(X.map(lambda j: (j[0], *run(slot + [f'{T}/{j[1][0]}'] + j[1][1:])), jobs))
def found(name, code, text):
    """-> [(who, how much, the line)]: one entry for each thing found, so that accepting one never hides another."""
    lines = [l.strip() for l in text.splitlines() if l.strip()]; broke = [l for l in lines if re.match(r'fail|.*Error', l)]
    if broke: return [('broke', None, l) for l in broke]
    if name == 'places': return [(l.split()[0], None, l) for l in lines[1:] if not re.search(r'without floor 0%', l)] # what is hidden of the empty room is not a finding: `scenery` looks at the critters themselves
    if name == 'scenery': return [(f'{l.split()[0]} {k}', int(q), f'{l.split()[0]} {k} {q}% hidden') for l in lines[1:] for k, q in re.findall(r'([\w-]+) (\d+)%', l)]
    if name == 'feet' and code: return [(l.split()[1].rstrip(':'), None, l) for l in lines if l.startswith('FINDING')] or [('-', None, l) for l in lines]
    if name == 'vanish': return [(l.split()[0], None, l) for l in lines if '{' in l]
    return [('-', None, l) for l in lines] if code else []
used = set()
for name in dict.fromkeys(j[0] for j in jobs):
    R = [g for g in got if g[0] == name]; (out / f'{name}.txt').write_text('\n'.join(g[2] for g in R)); hits, known = [], []
    for g in R:
        H = found(name, g[1], g[2]); 
        if g[1] and not H and name not in ('places',): H = [('broke', None, g[2][-400:] or 'it ended with an error and said nothing')]
        for who, n, line in H:
            a = ok.get(name, {}).get(who)
            if a and (n is None or n <= a['most']): known.append(f"{line} ({a['why']})"); used.add((name, who))
            else: hits.append(line)
    bad += len(hits); print(f'{name:10} {max(g[3] for g in R):5.1f} s  ' + (f'{len(hits)} found' if hits else 'ok') + (f', {len(known)} accepted' if known else ''))
    for l in hits[:25]: print('    FOUND ' + l[:400])
    for l in known: print('    accepted ' + l[:300])
ran = {j[0] for j in jobs}; stale = [(n, w) for n, G in ok.items() if n in ran for w in G if (n, w) not in used]
for n, w in stale: print(f'    no longer found, take it out of accepted.json: {n}: {w}')
print(f'{layer}: ' + (f'{bad} to look at' if bad else 'nothing found') + f', {time.time() - t0:.0f} s' + ('' if full else ' (the short set: --full before anybody looks at it)')); sys.exit(1 if bad else 0)
