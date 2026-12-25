#!/usr/bin/env python3
"""check.py <layer> [--full] [--fresh]: every check a layer needs, in one command (owner, 2026-12-24: "scripts ... and other things").

Without --full, for use while placing (well under a minute): build, days, places, scenery in front of critters, critters and props in front of each other on any of 1500 days, feet that grip.
With --full, before anybody looks at it: also whether anything glitches out of view, and its tab on the layers page (every tab at once: shellcheck.mjs without a layer, when all layers are in). The slow ones are cut in parts that run side by side;
slot.sh keeps it to four browsers on the whole machine, so several layers at once take turns.
The two long ones, scenery and vanish, remember what every critter came to in every place (out/check-<layer>/known.json) and look again only at what changed since: a critter whose size, act or way changed, a place
that moved; anything else in the page or in the checks themselves, and all of it is looked at again (changed.mjs). --fresh forgets that and looks at everything: for the last run before the owner sees a layer.
One line per check (its seconds include waiting for a browser), then what it found. Findings that were looked at and accepted stand in tools/props/accepted.json with their reason:
{ layer: { check: { who: { "most": the largest per cent accepted (scenery and overlap), "why": the reason } } } }; they are printed as accepted, never hidden. Exit 1 when anything else was found or a check broke.
"""
import concurrent.futures as cf, hashlib, json, os, pathlib, re, subprocess, sys, time
F = pathlib.Path(__file__).resolve().parents[2]; T = 'tools/props'; ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(ARGS) != 1 or set(sys.argv[1:]) - set(ARGS) - {'--full', '--fresh'}: raise SystemExit(__doc__)
layer, full, fresh = ARGS[0], '--full' in sys.argv, '--fresh' in sys.argv; page = f'layer-{layer}.html'; out = F / T / 'out' / f'check-{layer}'; out.mkdir(parents=True, exist_ok=True)
if not (F / 'props3t' / f'{layer}.play.js').exists(): raise SystemExit(f'{layer}: no props3t/{layer}.play.js yet')
ok = json.loads((F / T / 'accepted.json').read_text()).get(layer, {}); t0 = time.time()
def run(cmd, env={}):
    t = time.time(); p = subprocess.run(cmd, cwd=F, env={**os.environ, **env}, capture_output=True, text=True); return p.returncode, p.stdout + p.stderr, time.time() - t
code, text, dt = run(['python3', '-I', 'build.py', '--props3t', '--only', layer, '--play', '--out', page])
if code: print(text); raise SystemExit(f'{layer}: the build broke')
print(f'build      {dt:5.1f} s')
slot = [f'{T}/slot.sh', 'node']; walks = re.search(r'^\s*walk:', (F / 'props3t' / f'{layer}.play.js').read_text(), re.M)
# what is known already, and what has to be looked at again
code, text, _ = run(['node', f'{T}/changed.mjs', layer])
if code: print(text); raise SystemExit(f'{layer}: what changed could not be told')
P = json.loads(text); mine = lambda f: hashlib.sha256((F / T / f).read_bytes()).hexdigest()[:16]; H = lambda *a: hashlib.sha256('|'.join(a).encode()).hexdigest()[:16]
# who may not stand beside whom (clash.mjs): the page deals its days round that list, so it is measured again when anything it rests on has changed
pf = F / 'props3t' / f'{layer}.js'; ck, cf_, cl = H(P['all'], json.dumps([P['k'], P['spot'], P['only']], sort_keys=True), pf.read_text() if pf.exists() else '', mine('clash.mjs')), out / 'clash.key', F / 'props3t/critters/clash' / f'{layer}.json'
if fresh or not cl.exists() or not cf_.exists() or cf_.read_text() != ck:
    cf_.unlink(missing_ok=True); code, text, dt = run(slot + [f'{T}/clash.mjs', layer]); print(f'who clashes {dt:3.1f} s  {text.strip()[-300:]}')
    if code: raise SystemExit(f'{layer}: who clashes with whom could not be measured')
    code, text, dt = run(['python3', '-I', 'build.py', '--props3t', '--only', layer, '--play', '--out', page])
    if code: print(text); raise SystemExit(f'{layer}: the build broke')
    cf_.write_text(ck)
kf = out / 'known.json'; KNOWN = json.loads(kf.read_text()) if kf.exists() and not fresh else {}; crit = [c['k'] for c in json.loads((F / 'props3t/critters/manifest.json').read_text())[layer] if not c.get('prop')]
folk = crit + [k for k in P['mine'] if k not in crit]; who = {k: H(P['all'], P['k'].get(k, '')) for k in folk}; # the game's own critters have no drawing of the critter page: only `vanish` looks at them
every = json.dumps(P['spot'], sort_keys=True)
sk, vk = mine('cutcheck.mjs'), mine('blinkcheck.mjs'); S, V = KNOWN.get('scenery', {}), KNOWN.get('vanish', {})
skey = {f'{k} {p}': H(sk, who[k], P['spot'].get(p, '')) for k in crit for p in ([P['only'][k]] if k in P['only'] else P['spot'])}; vkey = {k: H(vk, who[k], every) for k in folk}; vspot = lambda k, p: H(vk, who[k], P['spot'].get(p, ''))
stodo = [q.split(' ') for q in skey if S.get(q, {}).get('key') != skey[q]]
vtodo = {k: [p for p, e in V.get(k, {}).get('at', {}).items() if e['key'] == vspot(k, p)] for k in folk if V.get(k, {}).get('key') != vkey[k]}
jobs = [('days', ['dealcheck.mjs', page], {}), ('places', ['roomcheck.mjs', page], {})]
def part(name, cmd, todo, n, each):
    """the work in as many browsers as it is worth: at most n, each with at least `each` things to do"""
    n = min(n, -(-len(todo) // each)); (out / f'{name}-todo.json').write_text(json.dumps(todo))
    for i in range(1, n + 1): (out / f'{name}-{i}.json').unlink(missing_ok=True); jobs.append((name, [*cmd, f'{i}/{n}'], {'ALL': json.dumps(folk), 'TODO': str(out / f'{name}-todo.json'), 'OUT': str(out / f'{name}-{i}.json')}))
part('scenery', ['cutcheck.mjs', page], stodo, 2, 40)
jobs.append(('overlap', ['overlapcheck.mjs', page], {}))
if walks: jobs.append(('feet', ['gripcheck.mjs', layer], {}))
if full: part('vanish', ['blinkcheck.mjs', page, str(out), layer], vtodo, 3, 5); jobs.append(('tabs', ['shellcheck.mjs', 'layers.html', str(out), layer], {}))
bad = 0
with cf.ThreadPoolExecutor(len(jobs)) as X:
    got = list(X.map(lambda j: (j[0], *run(slot + [f'{T}/{j[1][0]}'] + j[1][1:], j[2])), jobs))
broke = lambda t: re.search(r'^\s*(fail\b|.*Error)', t, re.M)
def news(name): # what the parts wrote; a part that broke writes nothing, and its text is reported below
    R = {}
    for f in out.glob(f'{name}-[0-9].json'):
        if any(j[0] == name and j[2]['OUT'] == str(f) for j in jobs): R.update(json.loads(f.read_text()))
    return R
if not any(g[0] == 'scenery' and broke(g[2]) for g in got):
    for q, v in news('scenery').items(): S[q] = {'key': skey[q], 'v': v}
    S = {q: e for q, e in S.items() if skey.get(q) == e['key']}
if not any(g[0] == 'vanish' and broke(g[2]) for g in got):
    for k, at in news('vanish').items():
        old = V.get(k, {}).get('at', {}); V[k] = {'key': vkey[k], 'at': {p: old[p] if b is None else {'key': vspot(k, p), 'bad': b} for p, b in at.items()}}
    V = {k: e for k, e in V.items() if e['key'] == vkey.get(k) or not full}
kf.write_text(json.dumps({'scenery': S, 'vanish': V}, ensure_ascii=False))
def told(name): # everything known now, in the lines the checks print themselves; it takes the place of their own text unless one broke
    if name == 'scenery':
        L = {}
        for q, e in S.items():
            k, p = q.split(' ')
            if e['v'] == 'unseen' or e['v'] < 0: L.setdefault(p, []).append(f'{k} 100%' if e['v'] == 'unseen' else f"{k} {-e['v']}%")
        return '\n'.join([f'{page} {len(S)} places known, {len(stodo)} looked at now'] + [f'  {p} {len(l)} ' + ', '.join(l) for p, l in L.items()])
    lines = []
    for k, e in V.items():
        by = {}
        for a in e['at'].values():
            for p, n, t, w, *_ in a['bad']: b = w == 'on the border'; by.setdefault(f"{p} {n}{' border' if b else ''}", []).append(t if b else f'{t}s {w}')
        if by: lines.append(f'{k} ' + json.dumps(by, separators=(',', ':'))[:420])
    return '\n'.join(lines)
for name in ('scenery', 'vanish') if full else ('scenery',):
    G = [g for g in got if g[0] == name]
    if any(broke(g[2]) for g in G): continue
    t = told(name); got = [g for g in got if g[0] != name] + [(name, 1 if name == 'scenery' and '%' in t or name == 'vanish' and t else 0, t, max([g[3] for g in G], default=0))]
def found(name, code, text):
    """-> [(who, how much, the line)]: one entry for each thing found, so that accepting one never hides another."""
    lines = [l.strip() for l in text.splitlines() if l.strip()]; broke = [l for l in lines if re.match(r'fail|.*Error', l)]
    if broke: return [('broke', None, l) for l in broke]
    if name == 'places': return [(l.split()[0], None, l) for l in lines[1:] if not re.search(r'without floor 0%', l)] # what is hidden of the empty room is not a finding: `scenery` looks at the critters themselves
    if name == 'scenery': return [(f'{l.split()[0]} {k}', int(q), f'{l.split()[0]} {k} {q}% hidden') for l in lines[1:] for k, q in re.findall(r'([\w-]+) (\d+)%', l)]
    if name == 'feet' and code: return [(l.split()[1].rstrip(':'), None, l) for l in lines if l.startswith('FINDING')] or [('-', None, l) for l in lines]
    if name == 'overlap': return [(l.split(':')[0], int(re.search(r'(\d+)%', l)[1]), l) for l in lines[1:] if not l.startswith('passing')] if code else []
    if name == 'vanish': return [(l.split()[0], None, l) for l in lines if '{' in l]
    return [('-', None, l) for l in lines] if code else []
used = set()
for name in [n for n in ('days', 'places', 'scenery', 'overlap', 'feet', 'vanish', 'tabs') if any(g[0] == n for g in got)]:
    R = [g for g in got if g[0] == name]; (out / f'{name}.txt').write_text('\n'.join(g[2] for g in R)); hits, known = [], []
    for g in R:
        H = found(name, g[1], g[2]); 
        if g[1] and not H and name not in ('places',): H = [('broke', None, g[2][-400:] or 'it ended with an error and said nothing')]
        for who, n, line in H:
            a = ok.get(name, {}).get(who)
            if a and (n is None or n <= a['most']): known.append(f"{line} ({a['why']})"); used.add((name, who))
            else: hits.append(line)
    bad += len(hits); print(f'{name:10} {max(g[3] for g in R):5.1f} s  ' + (f'{len(hits)} found' if hits else 'ok') + (f', {len(known)} accepted' if known else '') + (f'  ({len(stodo)} of {len(skey)} looked at again)' if name == 'scenery' else f'  ({len(vtodo)} of {len(folk)} critters looked at again)' if name == 'vanish' else ''))
    for l in hits[:25]: print('    FOUND ' + l[:400])
    for l in known: print('    accepted ' + l[:300])
ran = {g[0] for g in got}; stale = [(n, w) for n, G in ok.items() if n in ran for w in G if (n, w) not in used]
for n, w in stale: print(f'    no longer found, take it out of accepted.json: {n}: {w}')
print(f'{layer}: ' + (f'{bad} to look at' if bad else 'nothing found') + f', {time.time() - t0:.0f} s' + ('' if full else ' (the short set: --full before anybody looks at it)')); sys.exit(1 if bad else 0)
