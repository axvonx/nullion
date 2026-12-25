# python3 -I ideas/lib/rundown.py: critter-rundown.html, what the recommended version of every critter is modelled on (ideas/lib/taxa.py, sorted by eye from the
# recommended pictures), by animal group, by what is not an animal, and by real habitat against depth. Fails if a critter is unsorted.
import json, html, pathlib, re, sys, collections
L_ = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(L_)); from taxa import A, B
R = L_.parent; F = R.parent; e = lambda t: html.escape(str(t), quote=True)
LY = [((a or b), n.split(' (')[0]) for a, b, n in re.findall(r"(?:'([\w-]+)'|(\w+)): '((?:[^'\\]|\\.)*)'", re.search(r"const LAYER_NAMES = \{(.*?)\};", (F / 'page.js').read_text(), re.S)[1])]
NAME = dict(LY); IDS = [k for k, _ in LY]; assert len(IDS) == 34
CUT = [('Your programs', 'internet', 'runtime'), ('Shared system code', 'libraries', 'userspace'), ('Kernel', 'kernel', 'kernel-arch'), ('Hardware edge', 'drivers', 'firmware'), ('Below the system', 'vmm', 'me-minix-kern'), ('Inside the chip', 'microcode', 'landauer')]
BAND = {k: n for n, a, b in CUT for k in IDS[IDS.index(a):IDS.index(b) + 1]}; assert set(BAND) == set(IDS), set(IDS) - set(BAND)
RV = json.loads((R / 'reviews/final.json').read_text()); STAR = {k: v['default'] for k, v in RV.items()}
for k_, v_ in json.loads((R / 'reviews/owner.json').read_text()).items(): RV[k_]['default'] = v_ # the owner's choice of version
VI = json.loads((R / 'versions/index.json').read_text())
SI = {x['sketch']: (f.parent.name, x['simple']) for f in R.glob('c[0-9]*/simple.json') for x in json.loads(f.read_text())}
SG = {x['sketch']: (f.parent.name, x['sign']) for f in R.glob('d[0-9]*/signs.json') for x in json.loads(f.read_text())}
def pic(d, sk):
    k = RV[sk]['default']
    if k == 'sign': return f'{SG[sk][0]}/{SG[sk][1]}.webp'
    if k == 'simple': return f'{SI[sk][0]}/{SI[sk][1]}.webp'
    return f'versions/{sk}/{k}.webp' if VI.get(sk) else f'{d}/{sk}.webp'
C = []
for f in sorted(R.glob('[abc][0-9]*/final.json'), key=lambda p: (-ord(p.parent.name[0]), int(p.parent.name[1:]))):
    for c in json.loads(f.read_text()):
        L = sorted([l for l in c['layers'] if l['sketch'] in RV], key=lambda l: IDS.index(l['layer']))
        if L: C.append(dict(id=c['id'], name=c['name'][0] + re.sub(r'(?<=[ -])([A-Z])(?=[a-z])', lambda m: m[1].lower(), c['name'][1:]), L=L, p=[pic(f.parent.name, l['sketch']) for l in L]))
def peak(p): # the moment that shows most of the critter, for still pictures: a mole down its hole says nothing
    from PIL import Image
    q = R / 'peak' / (p.replace('/', '_')[:-5] + '.png'); f = R / p
    if q.exists() and q.stat().st_mtime > f.stat().st_mtime: return
    im = Image.open(f); best = (-1, None)
    for j in range(24):
        im.seek(j * im.n_frames // 24); a = im.convert('RGBA'); n = sum(a.getchannel('A').histogram()[128:]) + 12 * len(a.getcolors(20000))
        if n > best[0]: best = (n, a)
    best[1].save(q)
if __name__ == '__main__':
    import multiprocessing as mp; (R / 'peak').mkdir(exist_ok=True)
    with mp.get_context('fork').Pool(6) as po: po.map(peak, [p for c in C for p in c['p']], 4)
ids = {c['id'] for c in C}; assert ids == set(A) | set(B), ids ^ (set(A) | set(B)); assert not set(A) & set(B)
for c in C:
    for p in c['p']: assert (R / p).exists(), p
G = {c['id']: (A.get(c['id']) or B[c['id']]) for c in C}; nA = sum(G[c['id']][0] != 'Plants and fungi' for c in C if c['id'] in A); nB = len(B)
def tile(c, i=0, big=True):
    an = G[c['id']][1]; where = ', '.join(dict.fromkeys(NAME[l['layer']] for l in c['L']))
    return f'<figure><img src="ideas/{e(c["p"][i])}" alt="{e(c["name"])}" loading="lazy" width="150" height="120"><figcaption><b>{e(an or c["name"])}</b><span>{e(where)}</span></figcaption></figure>'
TXT = {
 'Mammals': 'Mostly small, furry and familiar: pets, farm animals, burrowers and sleepers. The big ones are the giraffe, elephant and walrus. The only sea mammals are the walrus and the dolphin.',
 'Birds': 'About half are small round town and garden birds. The rest are wading birds, farm birds and a few sea birds. Many carry one small object: a bell, a letter, a whistle, a leg ring.',
 'Insects and spiders': 'Beetles and moths lead. Most would be found under leaves, in meadows or around a lamp. The centipede is a cousin rather than an insect.',
 'Reptiles and amphibians': 'Warm-country reptiles and pond amphibians. No crocodile, no dinosaur.',
 'Crabs, shells and other small sea life': 'Animals without backbones, mostly from the shore: crabs, shells, an octopus, a jellyfish. The snails and the woodlouse are the ones that live on land; the water bear lives in wet moss.',
 'Fish': 'The smallest animal group. Most are from reefs and coasts.',
 'Plants and fungi': 'Only three, and the mushroom is neither plant nor animal.'}
TXB = {
 'Tools and machines': 'Clocks, keys, scissors, a teapot, an accordion: things with one job, on legs.',
 'Furniture, boxes and buildings': 'Things that hold or hide something: doors, chests, screens, small houses.',
 'Pure shapes, light and spirits': 'Balls, rings, sparks, shadows and small ghosts. About half live inside the chip, where there is nothing left to be an object.',
 'Robots and gadgets': 'Closest to the kernel bot you named as a good example.',
 'Toys and people-shaped things': 'Slinkies, dice, spinning tops, and the few figures that stand like a person.'}
cnt = collections.Counter(G[c['id']][0] for c in C)
def group(names, T): return ''.join(f'<section class="grp" id="{re.sub("[^a-z]+", "-", n.lower())}"><h3>{e(n)} <i>{cnt[n]}</i></h3><p>{e(T[n])}</p><div class="g">{"".join(tile(c) for c in C if G[c["id"]][0] == n)}</div></section>' for n in sorted(names, key=lambda n: (n == 'Plants and fungi', -cnt[n])))
HAB = ['Home and town', 'Grassland and farm', 'Forest', 'Underground', 'Savanna and desert', 'Mountain and cold', 'River and pond', 'Coast and sea', 'Deep sea']
assert {v[2] for v in A.values()} == set(HAB)
def cell(h, b):
    return ''.join(f'<img src="ideas/peak/{e(p.replace("/", "_")[:-5])}.png" alt="{e(G[c["id"]][1])}" title="{e(G[c["id"]][1])}, {e(NAME[l["layer"]])}" loading="lazy" width="150" height="120">' for c in C if G[c['id']][2] == h for l, p in zip(c['L'], c['p']) if BAND[l['layer']] == b)
span = {n: f'{NAME[a]} to {NAME[b]}' for n, a, b in CUT}
MAP = '<div class="scroll"><table><thead><tr><th></th>' + ''.join(f'<th scope="col">{n}<span>{e(span[n])}</span></th>' for n, *_ in CUT) + '</tr></thead><tbody>' + ''.join(f'<tr><th scope="row">{h}</th>' + ''.join(f'<td data-at="{n}">{cell(h, n)}</td>' for n, *_ in CUT) + '</tr>' for h in HAB) + '</tbody></table></div>'
rep = sorted([c for c in C if len(c['L']) >= 4], key=lambda c: -len(c['L']))
REP = ''.join(f'<div class="row"><p><b>{e(G[c["id"]][1])}</b></p><div class="g">' + ''.join(f'<figure><img src="ideas/{e(p)}" alt="" loading="lazy" width="150" height="120"><figcaption><span>{e(NAME[l["layer"]])}</span></figcaption></figure>' for l, p in zip(c['L'], c['p'])) + '</div></div>' for c in rep)
REVISED = {x['sketch'] for f in R.glob('revise/a*.json') for x in json.loads(f.read_text())}; W = {'earlier': [], 'simple': [], 'latest': []}; ab = collections.Counter()
for c in C:
    for l in c['L']:
        sk = l['sketch']; d = pathlib.Path(c['p'][c['L'].index(l)]); V = [(f"v{x['v']}", f"Version {x['v']}", f"versions/{sk}/v{x['v']}.webp") for x in VI.get(sk, [])] or [('v1', 'Version 1', None)]
        if V[0][2] is None: V[0] = ('v1', 'Version 1', next(str(q.relative_to(R)) for q in R.glob(f'[abc][0-9]*/{sk}.webp')))
        last = V[-1][0]; V += [('simple', 'Simpler', f'{SI[sk][0]}/{SI[sk][1]}.webp')] if sk in SI else []; V += [('sign', 'With a sign', f'{SG[sk][0]}/{SG[sk][1]}.webp')] if sk in SG else []
        if len(V) < 2: continue
        b, com = STAR[sk], RV[sk]['comments']; k = 'simple' if b == 'simple' else 'latest' if b == last else 'earlier'
        if sk in REVISED: ab[k] += 1
        im = ''.join(f'<figure class="{"best" if v == b else ""}"><img src="ideas/{e(q)}" alt="{e(n)}" loading="lazy" width="150" height="120"><figcaption><span>{n}{" ★" if v == b else ""}</span></figcaption></figure>' for v, n, q in V)
        other = '' if b == last else f'<p class="q"><b>{"Version " + last[1:]}:</b> {e(com[last])}</p>'
        W[k].append(f'<article><h4>{e(G[c["id"]][1] or c["name"])} <span>{e(NAME[l["layer"]])}</span></h4><div class="v">{im}</div><p class="q"><b>★:</b> {e(com[b])}</p>{other}</article>')
nV = sum(map(len, W.values())); assert sum(ab.values()) == 72, ab
CH = f'''<section id="changes"><h2>How they changed</h2><p>{nV} sketches have been drawn more than once. A critter has one sketch for each layer it lives in. All versions are here, oldest first, with the reviewers’ favourite outlined.</p><ul>
<li><b>First drawings.</b> Plain animals doing one thing, sometimes with a prop.</li>
<li><b>Redrawn to be understood.</b> Agents who had not seen them said what they looked like, and the misread ones got bigger gestures, smoother motion and clearer props. The props also started to pile up.</li>
<li><b>Yesterday’s abstract redraw.</b> I had 72 of them rebuilt with impossible bodies: the opossum as pigeonholes, the anglerfish as a shop front, the walrus as a telescope. This is where most of the readability went. The reviewers chose an earlier version for {ab["earlier"]} of the 72, today’s simpler one for {ab["simple"]}, and yesterday’s for only {ab["latest"]}.</li>
<li><b>Today’s simpler redraw.</b> One body, a face, one small thing that happens, and the scenery gone. It won most often against the tools and objects, which had started out as small stage sets.</li></ul>
<p>The complaints about the losing versions are nearly always the same: too many parts, numbers and ticks that explain the joke, and props that hide the critter. The praise is for a whole body you can name, one gag, and a face that reacts.</p></section>''' + ''.join(f'<section class="ch" id="ch-{k}"><h3>{t} <i>{len(W[k])}</i></h3><p>{x}</p><div class="cmp">{"".join(W[k])}</div></section>' for k, t, x in (('earlier', 'An earlier version won', 'Mostly animals. The later version usually added a machine or turned the body into one.'), ('simple', 'Today’s simpler version won', 'Mostly objects and small robots. The simpler one keeps the character and drops the set around it.'), ('latest', 'The latest full version won', 'Here the added detail helped: it made the goal or the payoff clearer.')))
by = {c['id']: c for c in C}; pickd = lambda s: ''.join(tile(by[i]) for i in s.split())
PAGE = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>What the critters are</title><style>
body{{margin:0;background:#0c0f16;color:#c9d1de;font:15px/1.5 -apple-system,system-ui,sans-serif}}main{{max-width:1240px;margin:0 auto;padding:24px 20px 80px}}h1{{font-size:26px;color:#eef2f8;margin:0 0 6px}}h2{{font-size:21px;color:#eef2f8;margin:44px 0 6px}}h3{{font-size:16px;color:#eef2f8;margin:22px 0 2px}}h3 i{{font-style:normal;font-weight:400;color:#6fd08c;margin-left:4px}}p{{max-width:72ch;margin:0 0 10px}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:12px}}figure{{margin:0;min-width:0}}img{{display:block;width:100%;height:auto;aspect-ratio:150/120;background:#2b3042;image-rendering:pixelated;border-radius:4px}}figcaption{{font-size:13px;line-height:1.35;margin-top:4px}}figcaption b{{display:block;color:#eef2f8;font-weight:600}}figcaption span{{color:#a9b2c4;font-size:12.5px}}
.scroll{{overflow-x:auto}}table{{border-collapse:collapse;width:100%;min-width:980px;table-layout:fixed}}th,td{{border-top:1px solid #263044;padding:8px;vertical-align:top;text-align:left}}th{{color:#eef2f8;font-weight:600;font-size:14px}}th span{{display:block;font-weight:400;font-size:12.5px;color:#a9b2c4}}td img{{display:inline-block;width:46px;margin:0 4px 4px 0}}li{{max-width:72ch;margin-bottom:6px}}ul{{padding-left:20px;margin:0}}.row{{margin-top:14px}}.row p{{margin-bottom:4px}}a{{color:#7cc7d8}}
h4{{font-size:14px;color:#eef2f8;margin:0 0 5px}}h4 span{{font-weight:400;color:#a9b2c4;margin-left:4px}}.cmp{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,430px),1fr));gap:26px 28px;margin-top:12px}}article{{min-width:0}}.v{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:6px}}.v img{{border:2px solid transparent;box-sizing:border-box}}.best img{{border-color:#6fd08c}}.best figcaption span{{color:#6fd08c}}.q{{font-size:13.5px;margin:0 0 3px;color:#a9b2c4}}.q b{{color:#c9d1de;font-weight:600}}
nav{{position:sticky;top:0;z-index:2;background:#0c0f16;border-bottom:1px solid #263044;padding:9px 20px;display:flex;gap:16px;overflow-x:auto;white-space:nowrap;font-size:13.5px}}html{{scroll-padding-top:52px}}
@media screen and (max-width:720px){{.scroll table{{display:block;min-width:0}}.scroll thead{{display:none}}.scroll tbody,.scroll tr,.scroll td,.scroll tbody th{{display:block}}.scroll tbody th{{font-size:16px;border:0;padding:0 0 4px}}.scroll tr{{border-top:1px solid #263044;padding:14px 0 6px}}.scroll td{{border:0;padding:0 0 8px}}.scroll td:empty{{display:none}}.scroll td::before{{content:attr(data-at);display:block;font-size:13px;color:#a9b2c4;margin-bottom:4px}}.scroll td img{{width:64px;margin:0 6px 6px 0}}nav a{{padding:6px 0}}}}
</style></head><body><nav aria-label="Sections"><a href="#map">Where they live</a><a href="#notice">What stands out</a><a href="#animals">Animals</a><a href="#things">Not animals</a><a href="#repeat">Change with depth</a><a href="#leads">Your two ideas</a><a href="#changes">How they changed</a></nav><main>
<section id="top"><h1>What the critters are</h1><p>The recommended set: the version of each critter that the reviewers (agents who drew none of them) liked best. Of {len(C)} critters, {nA} are animals, {cnt["Plants and fungi"]} are plants or fungi, and {nB} are not modelled on a living thing. One picture for each critter here, and every earlier version further down; some live in several layers. Nothing here is in the game yet.</p></section>
<section id="map"><h2>Where the animals come from, and where they ended up</h2><p>Grouped by where the real animal lives, then by how deep it is in nullion, from your programs down to the inside of the chip.</p>{MAP}</section>
<section id="notice"><h2>What stands out</h2><ul>
<li>It is a set of land animals. Forests and towns supply the most; the shore comes next.</li>
<li>Only three come from deeper water, and they are not kept together: the anglerfish is up in the browser, the nautilus is in the MINIX 3 microkernel and the coelacanth is in the microcode. None lives in the hadal zone, the ocean trenches below about 6,000 metres.</li>
<li>Sea animals are most common in Ring −3 and the microarchitecture. The rest are scattered, so depth in the game does not yet feel like depth in the sea.</li>
<li>The band gap has the fewest animals, two. Most of what lives there is made of light, beads and glass.</li>
<li>Several animals come up more than once as different critters: beetles, moths, hens, pigeons, ducks, finches, swifts, toads, snails, mice, dogs and snakes. If you want to trim, start there.</li>
<li>Not here at all: sharks, squid, starfish, sea cucumbers, shrimp, worms, corals, crocodiles, bears, deer, big cats, dinosaurs.</li></ul></section>
<section id="animals"><h2>Animals</h2></section>{group([n for n in cnt if n in TXT], TXT)}
<section id="things"><h2>Not animals</h2><p>These have eyes or feet, but no creature behind them.</p></section>{group([n for n in cnt if n in TXB], TXB)}
<section id="repeat"><h2>Animals that change with depth</h2><p>These live in four or five layers each, in a different form every time.</p>{REP}</section>
<section id="leads"><h2>For your two ideas</h2><h3>Hadal creatures</h3><p>Four real ones, none of them in the set. They are starting points, not proposals.</p><ul>
<li><b>Snailfish.</b> Pale, soft and tadpole-shaped. The deepest fish ever filmed, at <a href="https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html">8,336 metres</a>.</li>
<li><b>Hirondellea gigas.</b> A shrimp-like amphipod from the deepest place there is. It <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6449124">coats its shell in aluminium</a> taken from the mud, so it already sounds like something from a chip.</li>
<li><b>Sea cucumbers.</b> Among the <a href="https://cambridge.org/core/product/identifier/CBO9781139061384A014/type/BOOK_PART">most common trench animals</a>, often in large herds.</li>
<li><b>Xenophyophores.</b> <a href="https://wp.geneseo.edu/gerringerlab/?p=682">One single cell</a>, sometimes over ten centimetres wide, that builds itself a house.</li></ul>
<h3>Transistors</h3><p>These already come from how transistors and electrons behave.</p><div class="g">{pickd('fin-swimmer hole-queue hover-gate cm-leak cm-antenna cm-darkblock wall-ghost spare-bead')}</div></section>
{CH}
</main></body></html>'''
(F / 'critter-rundown.html').write_text(PAGE); print({k: len(v) for k, v in W.items()}, ab); print(len(C), nA, nB, dict(cnt), [G[c['id']][1] + str(len(c['L'])) for c in rep])
for h in HAB: print(h, sum(len(c['L']) for c in C if G[c['id']][2] == h))

# critter-rundown-phone.html: the same page for a phone-sized PDF (ideas/lib/topdf.mjs): still pictures, and the wide habitat table as one block per habitat
ps = lambda q: 'ideas/peak/' + q.replace('/', '_')[:-5] + '.png'
src = sorted(set(re.findall(r'src="ideas/([^"]+\.webp)"', PAGE)))
if __name__ == '__main__':
    with mp.get_context('fork').Pool(6) as po: po.map(peak, src, 4)
def hab(h):
    rows = ''.join(f'<div class="hb"><b>{n}</b><div class="g">' + ''.join(f'<figure><img src="{e(ps(p))}" alt=""><figcaption><b>{e(G[c["id"]][1])}</b><span>{e(NAME[l["layer"]])}</span></figcaption></figure>' for c in C if G[c['id']][2] == h for l, p in zip(c['L'], c['p']) if BAND[l['layer']] == n) + '</div></div>' for n, *_ in CUT if any(G[c['id']][2] == h and BAND[l['layer']] == n for c in C for l in c['L']))
    return f'<h3>{h}</h3>{rows}'
PH = PAGE.replace(MAP, ''.join(map(hab, HAB)))
PH = re.sub(r'src="ideas/([^"]+\.webp)"', lambda m: f'src="{ps(m[1])}"', PH).replace(' loading="lazy"', '')
PH = re.sub(r'<nav.*?</nav>', '', PH, flags=re.S)
toc = ''.join(f'<li><a href="#{i}">{t}</a></li>' for i, t in (('map', 'Where they live'), ('notice', 'What stands out'), ('animals', 'Animals'), ('things', 'Not animals'), ('repeat', 'Animals that change with depth'), ('leads', 'Your two ideas'), ('changes', 'How they changed')))
PH = PH.replace('Nothing here is in the game yet.</p></section>', f'Nothing here is in the game yet. These are still pictures; the critters move on the page itself.</p><ul>{toc}</ul></section>', 1); assert toc in PH
PH = PH.replace('</style>', """@page{size:390px 844px;margin:18px 0 14px;background:#0c0f16}html{background:#0c0f16;-webkit-print-color-adjust:exact}main{padding:0 16px}h2{margin-top:26px}#animals h2,#things h2,#repeat h2,#changes h2{margin-top:0}p{break-inside:avoid}.row>p{break-after:avoid}.row{margin-top:16px}h1{font-size:25px}.g{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 10px}figure,article,li,.row>p{break-inside:avoid}h2,h3,h4,.hb>b{break-after:avoid}h3+p,h2+p{break-after:avoid}.hb{margin:8px 0 14px}.hb>b{display:block;font-size:13.5px;color:#a9b2c4;font-weight:600;margin-bottom:5px}.cmp{display:block}article{margin-bottom:22px}.v{grid-template-columns:repeat(3,minmax(0,1fr))}#animals,#things,#repeat,#changes{break-before:page}
</style>""", 1)
(F / 'critter-rundown-phone.html').write_text(PH)
