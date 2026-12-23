# python3 -I ideas/lib/build.py [--partial]: critter-ideas.html from every ideas/[ab]*/final.json (a: the first round; b: the abstract beings), without the
# sketches in replaced.json. Fails on the done-when: 4 to 7 proposals in each of the 34 layers, at least two of them from b, each with its own sketch, rarity, reason and duplicate check, no two forms the same.
import json, html, pathlib, sys, hashlib, re
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; F = R.parent; e = lambda t: html.escape(str(t), quote=True); partial = '--partial' in sys.argv
LAYERS = re.findall(r"(?:'([\w-]+)'|(\w+)): '((?:[^'\\]|\\.)*)'", re.search(r"const LAYER_NAMES = \{(.*?)\};", (F / 'page.js').read_text(), re.S)[1])
LAYERS = [((a or b), n) for a, b, n in LAYERS]; NAME = dict(LAYERS); assert len(LAYERS) == 34, len(LAYERS)
bad, C, by, seen = [], [], {l: [] for l in NAME}, {}
GONE = json.loads((R / 'replaced.json').read_text()); REV = {x['sketch'] for f in R.glob('revise/a*.json') for x in json.loads(f.read_text())}
PROPER = {'Bob', "Bob's", 'Lazarus', 'MINIX'}
def sc(t): # sentence case: the owner's rule for all page text
    return re.sub(r'(?<=[ -])([A-Z][a-z][\w\'’]*)', lambda m: m[1] if m[1] in PROPER else m[1].lower(), t)
MIS = json.loads((R / 'misread.json').read_text()) # sketch -> what fresh readers took it for, still true after the last rework
RAR = ['common', 'uncommon', 'rare', 'mythic']
for d in sorted(R.glob('[ab][0-9]*/'), key=lambda p: (p.name[0], int(p.name[1:]))):
    f = d / 'final.json'
    if not f.exists(): bad.append(f'{d.name}: no final.json'); continue
    for c in json.loads(f.read_text()):
        c['layers'] = [l for l in c['layers'] if l['sketch'] not in GONE]
        if not c['layers']: continue
        for k in ('id', 'name', 'tagline', 'look', 'why', 'dup'):
            if not str(c.get(k) or '').strip(): bad.append(f"{d.name} {c.get('id')}: no {k}")
        if c['id'] in {x['id'] for x in C}: bad.append(f"{c['id']}: two creatures with this id")
        c['name'] = sc(c['name']); [l.update(form=sc(l['form'])) for l in c['layers']]
        for l in c['layers']: t = l['differs'].strip(); l['differs'] = t[0].upper() + t[1:] + ('' if t[-1] in '.!?' else '.')
        c['dir'] = d.name; C.append(c); names = [l['form'] for l in c['layers']]
        if len(set(names)) < len(names): bad.append(f"{c['id']}: two forms share a name")
        for l in c['layers']:
            if l['layer'] not in by: bad.append(f"{c['id']}: unknown layer {l['layer']}"); continue
            if l['rarity'] not in RAR: bad.append(f"{c['id']}: rarity {l['rarity']}")
            p = d / (l['sketch'] + '.webp')
            if not p.exists(): bad.append(f"{c['id']} {l['layer']}: no sketch {l['sketch']}"); continue
            im = Image.open(p); assert im.size == (150, 120), (p, im.size); N = im.n_frames; fr = []
            for k in range(0, N, max(1, N // 24)): im.seek(k); fr.append(im.convert('RGBA').tobytes())
            if N < 90: bad.append(f"{l['sketch']}: only {N} pictures, not redrawn at 60 a second")
            im.seek(N // 3); still = d / (l['sketch'] + '-still.png'); im.convert('RGBA').save(still); h = hashlib.sha1(b''.join(fr)).hexdigest() # the still is for readers who ask for less motion
            if h in seen: bad.append(f"{l['sketch']} is the same picture as {seen[h]}")
            seen[h] = l['sketch']
            if len(set(fr)) < 12: bad.append(f"{l['sketch']}: hardly moves ({len(set(fr))} different pictures of {len(fr)})")
            by[l['layer']].append((c, l))
        for r in c.get('refs', []):
            if not (d / 'refs' / pathlib.Path(r['file']).name).exists() and not (d / r['file']).exists() and not (R / 'refs' / pathlib.Path(r['file']).name).exists(): bad.append(f"{c['id']}: no picture {r['file']}")
for l, v in by.items():
    if not 4 <= len(v) <= 7: bad.append(f'{l}: {len(v)} proposals')
    if sum(c['dir'][0] == 'b' for c, _ in v) < 2: bad.append(f'{l}: fewer than two new beings')
bad += [f'misread.json: no sketch {k}' for k in set(MIS) - set(seen.values())]
n = sum(map(len, by.values())); print(f'{len(C)} creatures, {n} placements, layers {min(map(len, by.values()))} to {max(map(len, by.values()))}')
bad += [f'revise: no sketch {k}' for k in REV - set(seen.values())]
print('\n'.join(bad) or 'done-when met by the script')
if bad and not partial: sys.exit(1)
def pic(c, r):
    for p in (c['dir'] + '/' + r['file'], c['dir'] + '/refs/' + pathlib.Path(r['file']).name, 'refs/' + pathlib.Path(r['file']).name):
        if (R / p).exists(): return 'ideas/' + str((R / p).resolve().relative_to(R))
def tile(c, l):
    others = ''.join(f'<a href="#{o["layer"]}">{e(NAME[o["layer"]])}: {e(o["form"])}</a>' for o in c['layers'] if o is not l and o['layer'] in NAME)
    rf = ''.join(f'<a href="{e(r["url"])}" target="_blank" rel="noopener"><img loading="lazy" src="{e(pic(c, r))}" alt="{e(r["title"])}"></a>' for r in c.get('refs', []) if pic(c, r))
    cr = '; '.join(f'{e(r["author"])}, {e(r["licence"])}' for r in c.get('refs', []) if pic(c, r))
    st = 'new' if c['dir'][0] == 'b' else 'redrawn' if l['sketch'] in REV else ''; k = f'{c["id"]}@{l["layer"]}' + ('+2' if st == 'redrawn' else '') # a redrawn sketch starts without its old pick
    return f'''<article class="t" data-k="{e(k)}" data-n="{e(l["form"])}" data-l="{e(NAME[l["layer"]])}" data-r="{l["rarity"]}" data-s="{st}"{" data-u" if l["sketch"] in MIS else ""}><picture><source media="(prefers-reduced-motion: reduce)" srcset="ideas/{c["dir"]}/{e(l["sketch"])}-still.png"><img class="sp" loading="lazy" width="150" height="120" src="ideas/{c["dir"]}/{e(l["sketch"])}.webp" alt="{e(l["form"])}"></picture>
<h3><span>{e(l["form"])}{f" <i>{st}</i>" if st else ""}</span><span class="r {l["rarity"]}">{l["rarity"]}</span></h3><p>{e(l["differs"])}</p>{f'<p class="mis">{e(MIS[l["sketch"]])}</p>' if l["sketch"] in MIS else ""}{f'<p class="also"><b>{e(c["name"])}</b>, also in {others}</p>' if others else ''}
<details><summary>Why, and the duplicate check</summary><p>{e(c["look"])}</p><p>{e(c["why"])}</p><p><b>Duplicate check.</b> {e(c["dup"])}</p>{f'<div class="refs">{rf}</div><p class="cap">{e(c.get("took") or "")} Pictures: {cr}.</p>' if rf else '<p class="cap">Drawn without a reference picture.</p>'}</details>
<div class="pick"><label><input type="radio" name="{e(k)}" value="keep"><span>Keep</span></label><label><input type="radio" name="{e(k)}" value="change"><span>Change</span></label><label><input type="radio" name="{e(k)}" value="drop"><span>Drop</span></label></div><input class="note" aria-label="Note on {e(l["form"])}" placeholder="Note" hidden></article>'''
secs = ''.join(f'<section id="{l}"><header><img loading="lazy" src="critters-page/{l}.png" alt=""><h2>{e(nm)}</h2><button class="all" type="button">Keep all here</button></header><div class="g">' + ''.join(tile(c, x) for c, x in sorted(by[l], key=lambda q: (q[0]['dir'][0] != 'b', RAR.index(q[1]['rarity'])))) + '</div></section>' for l, nm in LAYERS)
share = re.search(r'<ul class="share">.*?</ul>', (R / 'a0' / 'share.html').read_text(), re.S)[0]
page = (R / 'lib' / 'page.tpl.html').read_text().replace('%%SECS%%', secs).replace('%%NAV%%', ''.join(f'<a href="#{l}">{e(nm)}</a>' for l, nm in LAYERS)).replace('%%SHARE%%', share).replace('%%N%%', str(n)).replace('%%C%%', str(len(C)))
(F / ('critter-ideas-draft.html' if partial else 'critter-ideas.html')).write_text(page); print('wrote', len(page))
