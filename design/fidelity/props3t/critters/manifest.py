# python3 -I props3t/critters/manifest.py: which drawing each critter of a daily layer uses, read from the critter page (its draw list and the
# owner's picks) -> manifest.json { layer: [{ k, name, r, l, a, src, id, webp }] }. A drawing the owner picked over a later one is taken from git (OLD).
import json, re, glob, pathlib, os
F = pathlib.Path(__file__).resolve().parents[2]; os.chdir(F)
LAYERS = json.loads(re.sub(r"'", '"', re.sub(r"([{,]\s*)([a-z]\w*):", r'\1"\2":', re.search(r'export const NEAR = (\{.*?\});', open('ideas/lib/roll.js').read(), re.S)[1]))) # every daily layer: who may turn up there, from the draw itself
PROPS = {'bouncing-slab-application', 'self-ladder-runtime', 'endless-roll-browser'} # owner, 2026-12-24: these stay in their place, so they are props
MEANS = {k: v.get('means', '') for k, v in json.load(open('ideas/verdicts/final.json')).items()}
OLD = {('fetch-dog-browser', 'v1'): 'a1-v1', ('angler-browser', 'v2'): 'a1-v2', ('hoop-snake-browser', 'v2'): 'a1-2', ('ant-libraries', 'v2'): 'a3-2', ('tick-clock-kernel-arch', 'v2'): 'a5-2', ('hedgehog-kernel-block', 'v2'): 'a5-2'} # props3t/critters/old/<file>.js
R = json.loads(re.search(r'\{day,DAILY,R:(\[.*?\]),N:', open('critter-ideas.html').read())[1].replace('<\\/', '</'))
src = {}
for f in sorted(glob.glob('ideas/[a-h][0-9]*/sketches.js')):
    for m in re.finditer(r"sketch\(\s*['\"`]([\w-]+)['\"`]", open(f).read()): src.setdefault(m[1], []).append(f)
for f in sorted(glob.glob('ideas/[a-h][0-9]*/*.js')): # some redraws keep a file per hand
    if f.endswith('/sketches.js'): continue
    for m in re.finditer(r"sketch\(\s*['\"`]([\w-]+)['\"`]", open(f).read()):
        if not any(x.endswith('/sketches.js') for x in src.get(m[1], [])): src.setdefault(m[1], []).append(f)
VI = json.load(open('ideas/versions/index.json')); out, bad = {}, []
for layer, near in LAYERS.items():
    out[layer] = []
    for c in R:
        asprop = (c['k'], layer) in (('bouncing-slab-application', 'application'), ('self-ladder-runtime', 'runtime')) # its drawing, for the prop
        if c['k'] in PROPS and not asprop or not (c['l'] in near or any(x in near for x in c['a'])): continue
        st = os.path.basename(c['s'])[:-5]; old = 'versions/' in c['s']; sk = c['k'] if old else st
        f = f"props3t/critters/old/{OLD[(sk, st)]}.js" if old and (sk, st) in OLD else None
        if not f:
            L = src.get(sk, [])
            if len(L) != 1: bad.append(f"{c['s']}: drawn in {L}"); continue
            f = L[0]
        out[layer].append(dict(k=c['k'], name=c['n'], r=c['r'], l=c['l'], a=c['a'], src=f, id=sk, webp=c['s'], how=MEANS.get(c['k'], ''), **({'prop': True} if asprop else {})))
print('\n'.join(bad)); json.dump({**out, 'pool': [{q: c[q] for q in 'krla'} for c in R if c['k'] not in PROPS]}, open('props3t/critters/manifest.json', 'w'), indent=1, ensure_ascii=False); print({k: len(v) for k, v in out.items()})
