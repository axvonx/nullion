# python3 -I props3t/critters/manifest.py [--dry]: which drawing each critter of a daily layer uses, read from the critter page (its draw list and the
# owner's picks) -> manifest.json { layer: [{ k, name, r, l, a, src, id, webp }] }. A drawing the owner picked over a later one is taken from git (OLD).
#
# The 24 layers that only Endless has are in the same file, by the draw's own rule (ideas/lib/roll.js): a place has those that live there (l) or live there too (a), and a Daily place counts its Endless neighbours
# with it. An Endless place is only itself. A day has up to six critters, so one with fewer than SEVEN of its own is joined by the nearest Endless place filed under the same Daily place (`family` in
# src/layers/*.ts); two that have no such neighbour keep what they have. endless.json says, for each: its name, who it counts with it (near), the game's own critters that walk there (own).
import json, re, glob, pathlib, os, sys
if set(sys.argv[1:]) - {'--dry'}: raise SystemExit('manifest.py [--dry]: it writes manifest.json and endless.json')
F = pathlib.Path(__file__).resolve().parents[2]; G = pathlib.Path('/Users/axvon/nullion/src'); os.chdir(F)
LAYERS = json.loads(re.sub(r"'", '"', re.sub(r"([{,]\s*)([a-z]\w*):", r'\1"\2":', re.search(r'export const NEAR = (\{.*?\});', open('ideas/lib/roll.js').read(), re.S)[1]))) # every daily layer: who may turn up there, from the draw itself
DAILY = list(LAYERS)
PROPS = {'bouncing-slab-application', 'self-ladder-runtime', 'endless-roll-browser'} # owner, 2026-12-24: these stay in their place, so they are props
MEANS = {k: v.get('means', '') for k, v in json.load(open('ideas/verdicts/final.json')).items()}
OLD = {('fetch-dog-browser', 'v1'): 'a1-v1', ('angler-browser', 'v2'): 'a1-v2', ('hoop-snake-browser', 'v2'): 'a1-2', ('ant-libraries', 'v2'): 'a3-2', ('tick-clock-kernel-arch', 'v2'): 'a5-2'} # props3t/critters/old/<file>.js
STILL = {('hedgehog-kernel-block', 'v2'): 'ideas/a5/sketches.js'} # the owner's v2 is still that file's drawing
R = json.loads(re.search(r'\{day,DAILY,R:(\[.*?\]),N:', open('critter-ideas.html').read())[1].replace('<\\/', '</'))
src = {}
for f in sorted(glob.glob('ideas/[a-h][0-9]*/sketches.js')):
    for m in re.finditer(r"sketch\(\s*['\"`]([\w-]+)['\"`]", open(f).read()): src.setdefault(m[1], []).append(f)
for f in sorted(glob.glob('ideas/[a-h][0-9]*/*.js')): # some redraws keep a file per hand
    if f.endswith('/sketches.js'): continue
    for m in re.finditer(r"sketch\(\s*['\"`]([\w-]+)['\"`]", open(f).read()):
        if not any(x.endswith('/sketches.js') for x in src.get(m[1], [])): src.setdefault(m[1], []).append(f)
out, bad = {}, []
# the Endless layers, top to bottom
STACK = re.search(r'ENDLESS_LAYERS[^=]*= \[(.*?)\n\];', (G / 'core/layers.ts').read_text(), re.S)[1]; STACK = [(m[1], m[2]) for m in re.finditer(r"\{ id: '([^']+)', name: '([^']+)'", STACK)]; IDS = [i for i, _ in STACK]
def family(i): # a layer made from another ({ ...kernel, }) has that one's
    t = (G / 'layers' / f'{i}.ts').read_text(); m = re.search(r"^  family: '([^']+)'", t, re.M); up = re.search(r'LayerArt = \{\s*\.\.\.(\w+),', t)
    if not m and not up: raise SystemExit(f'{i}: no family in src/layers/{i}.ts')
    return m[1] if m else up[1]
FAM = {i: family(i) for i in IDS if i not in DAILY}; SEVEN = 7; ENDLESS = {}
lives = lambda p: [c for c in R if c['k'] not in PROPS and (c['l'] == p or p in c['a'])]
for i, name in STACK:
    if i in DAILY: continue
    near = [i]
    for n in sorted((j for j in FAM if j != i and FAM[j] == FAM[i]), key=lambda j: abs(IDS.index(j) - IDS.index(i))):
        if len({c['k'] for p in near for c in lives(p)}) >= SEVEN: break
        near.append(n)
    cf = F / f'props3t/{i}.critters.js'; t = cf.read_text(); own = re.findall(r"P3\.def\('([^']+)'", t) or re.findall(r"\bID = '([^']+)'", t) or ([f"crit-kernel-entry{q}{'' if i == 'kernel-entry' else '@' + i}" for q in ('', '-alt')] if 'P3Syscall' in t else [])
    if not own: raise SystemExit(f'{i}: none of the game\'s own critters found in {cf.name}')
    ENDLESS[i] = dict(name=name, near=near, own=own); LAYERS[i] = near
for layer, near in LAYERS.items():
    out[layer] = []
    for c in R:
        asprop = (c['k'], layer) in (('bouncing-slab-application', 'application'), ('self-ladder-runtime', 'runtime'), ('endless-roll-browser', 'browser')) # its drawing, for the prop
        if c['k'] in PROPS and not asprop or not (c['l'] in near or any(x in near for x in c['a'])): continue
        st = os.path.basename(c['s'])[:-5]; old = 'versions/' in c['s']; sk = c['k'] if old else st
        f = f"props3t/critters/old/{OLD[(sk, st)]}.js" if old and (sk, st) in OLD else STILL.get((sk, st)) if old else None
        if not f:
            L = src.get(sk, [])
            if len(L) != 1: bad.append(f"{c['s']}: drawn in {L}"); continue
            f = L[0]
        out[layer].append(dict(k=c['k'], name=c['n'], r=c['r'], l=c['l'], a=c['a'], src=f, id=sk, webp=c['s'], how=MEANS.get(c['k'], ''), **({'prop': True} if asprop else {})))
# two more for each of eight thin Endless layers (ideas/night/, owner 2026-12-25: yes to all sixteen). They come in here, after everybody's lists are made: in no Daily layer, not in the pool the Daily draw takes from, and not with a neighbour.
for c in json.load(open('ideas/night/cast.json')):
    if c['layer'] in DAILY or c['layer'] not in ENDLESS: raise SystemExit(f"{c['id']}: {c['layer']} is no Endless layer")
    out[c['layer']].append(dict(k=c['id'], name=c['name'], r=c['rarity'], l=c['layer'], a=[], src='ideas/night/sketches.js', id=c['id'], webp=f"ideas/night/{c['id']}.webp", how=c['means']))
# the Audio Driver (owner, 2026-12-26): its room draws it from dj.js on the music's clock (build.py); this entry is for the Field Manual's model
out['drivers'].append(dict(k='audio-driver-drivers', name='Audio Driver', r='epic', l='drivers', a=[], src='props3t/dj.sketch.js', id='audio-driver', how='Keeps the sound buffer filled.', stage=True))
if bad: raise SystemExit('nothing written, the drawing of these is not known:\n' + '\n'.join(sorted(set(bad))))
W = {'manifest.json': {**out, 'pool': [{q: c[q] for q in 'krla'} for c in R if c['k'] not in PROPS]}, 'endless.json': ENDLESS}
for f, v in W.items():
    if '--dry' not in sys.argv: (F / 'props3t/critters' / f).write_text(json.dumps(v, indent=1, ensure_ascii=False))
for i, e in ENDLESS.items(): print(f"{i:14} {sum(not c.get('prop') for c in out[i]):2} critters" + (f" (with {', '.join(e['near'][1:])})" if e['near'][1:] else '') + f"; own: {', '.join(e['own']) or 'NONE'}")
if '--dry' in sys.argv: was = json.loads((F / 'props3t/critters/manifest.json').read_text()); print('daily and pool unchanged:', all(was[k] == W['manifest.json'][k] for k in [*DAILY, 'pool']))
