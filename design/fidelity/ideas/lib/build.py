# python3 -I ideas/lib/build.py [--partial]: critter-ideas.html from every ideas/a*/final.json. Fails on the done-when: 2 to 5 proposals in
# each of the 34 layers, about 100 in all, each with its own sketch, rarity, reason and duplicate check, no two forms the same.
import json, html, pathlib, sys, hashlib, re
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; F = R.parent; e = lambda t: html.escape(str(t), quote=True); partial = '--partial' in sys.argv
LAYERS = re.findall(r"(?:'([\w-]+)'|(\w+)): '((?:[^'\\]|\\.)*)'", re.search(r"const LAYER_NAMES = \{(.*?)\};", (F / 'page.js').read_text(), re.S)[1])
LAYERS = [((a or b), n) for a, b, n in LAYERS]; NAME = dict(LAYERS); assert len(LAYERS) == 34, len(LAYERS)
bad, C, by, seen = [], [], {l: [] for l in NAME}, {}
PROPER = {'Bob', "Bob's", 'Lazarus', 'MINIX'}
def sc(t): # sentence case: the owner's rule for all page text
    return re.sub(r'(?<=[ -])([A-Z][a-z][\w\'’]*)', lambda m: m[1] if m[1] in PROPER else m[1].lower(), t)
RAR = ['common', 'uncommon', 'rare', 'mythic']
for d in sorted(R.glob('a*/'), key=lambda p: int(p.name[1:]) if p.name[1:].isdigit() else 99):
    f = d / 'final.json'
    if not f.exists(): bad.append(f'{d.name}: no final.json'); continue
    for c in json.loads(f.read_text()):
        for k in ('id', 'name', 'tagline', 'look', 'why', 'dup'):
            if not str(c.get(k) or '').strip(): bad.append(f"{d.name} {c.get('id')}: no {k}")
        if c['id'] in {x['id'] for x in C}: bad.append(f"{c['id']}: two creatures with this id")
        c['name'] = sc(c['name']); [l.update(form=sc(l['form'])) for l in c['layers']]
        c['dir'] = d.name; C.append(c); names = [l['form'] for l in c['layers']]
        if len(set(names)) < len(names): bad.append(f"{c['id']}: two forms share a name")
        for l in c['layers']:
            if l['layer'] not in by: bad.append(f"{c['id']}: unknown layer {l['layer']}"); continue
            if l['rarity'] not in RAR: bad.append(f"{c['id']}: rarity {l['rarity']}")
            p = d / (l['sketch'] + '.png')
            if not p.exists(): bad.append(f"{c['id']} {l['layer']}: no sketch {l['sketch']}"); continue
            im = Image.open(p); assert im.size == (3600, 120), (p, im.size); h = hashlib.sha1(im.tobytes()).hexdigest()
            if h in seen: bad.append(f"{l['sketch']} is the same picture as {seen[h]}")
            seen[h] = l['sketch']; fr = [im.crop((k * 150, 0, k * 150 + 150, 120)).tobytes() for k in range(24)]
            if len(set(fr)) < 6: bad.append(f"{l['sketch']}: hardly moves ({len(set(fr))} different frames)")
            by[l['layer']].append((c, l))
        for r in c.get('refs', []):
            if not (d / 'refs' / pathlib.Path(r['file']).name).exists() and not (d / r['file']).exists() and not (R / 'refs' / pathlib.Path(r['file']).name).exists(): bad.append(f"{c['id']}: no picture {r['file']}")
for l, v in by.items():
    if not 2 <= len(v) <= 5: bad.append(f'{l}: {len(v)} proposals')
n = sum(map(len, by.values())); print(f'{len(C)} creatures, {n} placements, layers {min(map(len, by.values()))} to {max(map(len, by.values()))}')
if not 90 <= n <= 120: bad.append(f'{n} placements, wanted about 100')
print('\n'.join(bad) or 'done-when met by the script')
if bad and not partial: sys.exit(1)
def pic(c, r):
    for p in (c['dir'] + '/' + r['file'], c['dir'] + '/refs/' + pathlib.Path(r['file']).name, 'refs/' + pathlib.Path(r['file']).name):
        if (R / p).exists(): return 'ideas/' + str((R / p).resolve().relative_to(R))
def tile(c, l):
    others = ''.join(f'<a href="#{o["layer"]}">{e(NAME[o["layer"]])}: {e(o["form"])}</a>' for o in c['layers'] if o is not l and o['layer'] in NAME)
    rf = ''.join(f'<a href="{e(r["url"])}" target="_blank" rel="noopener"><img loading="lazy" src="{e(pic(c, r))}" alt="{e(r["title"])}"></a>' for r in c.get('refs', []) if pic(c, r))
    cr = '; '.join(f'{e(r["author"])}, {e(r["licence"])}' for r in c.get('refs', []) if pic(c, r))
    k = f'{c["id"]}@{l["layer"]}'
    return f'''<article class="t" data-k="{e(k)}" data-n="{e(l["form"])}" data-l="{e(NAME[l["layer"]])}" data-r="{l["rarity"]}"><div class="sp" data-src="ideas/{c["dir"]}/{e(l["sketch"])}.png" role="img" aria-label="{e(l["form"])}"></div>
<h3>{e(l["form"])}<span class="r {l["rarity"]}">{l["rarity"]}</span></h3><p>{e(l["differs"])}</p>{f'<p class="also"><b>{e(c["name"])}</b>, also in {others}</p>' if others else ''}
<details><summary>Why, and the duplicate check</summary><p>{e(c["look"])}</p><p>{e(c["why"])}</p><p><b>Duplicate check.</b> {e(c["dup"])}</p>{f'<div class="refs">{rf}</div><p class="cap">{e(c.get("took") or "")} Pictures: {cr}.</p>' if rf else '<p class="cap">Drawn without a reference picture.</p>'}</details>
<div class="pick"><label><input type="radio" name="{e(k)}" value="keep"><span>Keep</span></label><label><input type="radio" name="{e(k)}" value="change"><span>Change</span></label><label><input type="radio" name="{e(k)}" value="drop"><span>Drop</span></label></div><input class="note" aria-label="Note on {e(l["form"])}" placeholder="Note" hidden></article>'''
secs = ''.join(f'<section id="{l}"><header><img loading="lazy" src="critters-page/{l}.png" alt=""><h2>{e(nm)}</h2><button class="all" type="button">Keep all here</button></header><div class="g">' + ''.join(tile(c, x) for c, x in sorted(by[l], key=lambda q: RAR.index(q[1]['rarity']))) + '</div></section>' for l, nm in LAYERS)
share = re.search(r'<ul class="share">.*?</ul>', (R / 'a0' / 'share.html').read_text(), re.S)[0]
page = (R / 'lib' / 'page.tpl.html').read_text().replace('%%SECS%%', secs).replace('%%NAV%%', ''.join(f'<a href="#{l}">{e(nm)}</a>' for l, nm in LAYERS)).replace('%%SHARE%%', share).replace('%%N%%', str(n)).replace('%%C%%', str(len(C)))
(F / ('critter-ideas-draft.html' if partial else 'critter-ideas.html')).write_text(page); print('wrote', len(page))
