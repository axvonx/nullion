import sys
# Build the Lavish page (index.html) or a one-scene preview, inlining everything (Lavish can't load sibling files).
#   python3 -I build.py                          -> index.html, every scene in ORDER, plus the fire lab
#   python3 -I build.py --only ring-3/b --out P  -> a page with just that version (or a whole layer: --only ring-3)
#   python3 -I build.py --only kernel,libraries --props --out P  -> those layers plus the props section (props/*.js)
import fnmatch, argparse, base64, io, json, pathlib, re
from PIL import Image
d = pathlib.Path(__file__).parent
# every layer, top to bottom; the full page wants every one of them
ORDER = ['internet', 'browser', 'application', 'bytecode', 'jit', 'runtime', 'libraries', 'linker', 'userspace', 'kernel',
         'kernel-entry', 'kernel-vfs', 'kernel-mm', 'kernel-block', 'kernel-sched', 'kernel-arch', 'drivers', 'bus-fabric',
         'firmware', 'vmm', 'ring-1', 'ept', 'ring-2', 'smram', 'ring-3', 'me-minix-user', 'me-minix-kern', 'microcode',
         'uarch', 'rtl', 'cmos', 'litho', 'bandgap', 'landauer']  # the Endless stack, with Daily's kernel before its six parts
ap = argparse.ArgumentParser(); ap.add_argument('--only'); ap.add_argument('--out'); ap.add_argument('--props', action='store_true')
ap.add_argument('--skip', help='comma list of versions to leave out, globs allowed (e.g. kernel-*/c3*): drafts still being written')
ap.add_argument('--titles', action='store_true', help='the titles page (round 15): each layer\'s accepted version only (SETTLED in grade.js), with its title variants')
ap.add_argument('--props3t', action='store_true', help='the props page (round 18): the layers with props3t/<layer>.js, each at its accepted version and title, with its props as three.js objects on seats')
ap.add_argument('--play', action='store_true', help='the layers page: one finished layer with its props and critters to play with (needs --props3t --only <layer> --out layer-<layer>.html; writes the tabs, layers.html, too)')
ap.add_argument('--critters', action='store_true', help='the critters page: the props page showing and marking only the critters, with an overview from critters-page/<layer>.png; writes critters.html unless --out')
ap.add_argument('--index', action='store_true', help='with --only: write index.html anyway (a preliminary owner page); layers left out show as being drafted')
a = ap.parse_args()
if a.critters: a.props3t = True; a.out = a.out or str(d / 'critters.html')
OUT_DIR = (pathlib.Path(a.out).resolve().parent if a.out and not a.index else d)
strays = sorted(p.name for p in (d / 'scenes').iterdir() if p.is_dir() and p.name not in ORDER)
if strays: raise SystemExit(f'scenes/ has layers not in ORDER: {strays}')
order = a.only.split(',') if a.only else ORDER
if a.props3t:
    a.titles = True  # accepted versions only, as on the titles page
    if not a.only: order = [l for l in ORDER if (d / 'props3t' / f'{l}.js').exists() or (d / 'props3t' / f'{l}.critters.js').exists()]  # props, critters or both
if a.only and not a.out and not a.index: raise SystemExit('--only needs --out, or --index for a preliminary owner page')
KINDS = {'real', 'master', 'cg', 'material'}

# Images are written once, resized, into assets/ (named by content) and referenced by relative path: Lavish serves
# the page's sibling files, so the page stays small however many boards it shows.
ASSETS_DIR = d / 'assets'
def uri(path, width):
    import hashlib, os
    raw = pathlib.Path(path).read_bytes()
    name = hashlib.sha1(raw + str(width).encode()).hexdigest()[:16] + '.jpg'
    dst = ASSETS_DIR / name
    if not dst.exists():
        ASSETS_DIR.mkdir(exist_ok=True)
        im = Image.open(io.BytesIO(raw)).convert('RGB')
        if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(dst, 'JPEG', quality=82)
    return os.path.relpath(dst, OUT_DIR)

# A scene is a version of a layer's set piece: scenes/<layer>/<v>.js registers SCENES['<layer>/<v>'] and keeps its
# board in scenes/<layer>/<v>/ (refs.json, refs/); scenes/<layer>/now.jpg is the game today, shared by its versions.
def versions_of(layer):
    return sorted(p.stem for p in (d / 'scenes' / layer).glob('*.js'))
wanted = {}  # layer -> [versions]
for item in order:
    layer, _, v = item.partition('/')
    vs = [v] if v else versions_of(layer)
    if a.skip: vs = [x for x in vs if not any(fnmatch.fnmatch(f'{layer}/{x}', pat) for pat in a.skip.split(','))]
    if not vs and v: raise SystemExit(f'no version {item}')
    wanted.setdefault(layer, []).extend(vs)  # a layer with no versions yet shows today's shot as "being drafted"; the checker fails on it
if a.titles:  # the titles page: only what the owner accepted, one version per layer
    _g = (d / 'grade.js').read_text(); _blk = _g[_g.index('const SETTLED'):_g.index('\n};', _g.index('const SETTLED'))]
    _acc = dict(re.findall(r'"([a-z0-9-]+)": \{ version: "[a-z0-9-]+/([^"]+)", shot: \d+, mark: "accept"', _blk))
    for _l in list(wanted):
        if _l not in _acc: raise SystemExit(f'--titles: {_l} has no accepted version in SETTLED')
        if _acc[_l] not in wanted[_l]: raise SystemExit(f'--titles: {_l}/{_acc[_l]} is accepted but not built')
    # every version's code stays in (some borrow a sibling's: jit/y3t reads jit/a3d), but only the accepted one is shown
ENDLESS = json.loads((d / 'props3t/critters/endless.json').read_text())  # the 24 layers that only Endless has: name, who it counts with it, its own critters (props3t/critters/manifest.py)
assets, js = {}, [(d / 'palettes.js').read_text(), (d / 'engine.js').read_text(), (d / 'grade.js').read_text()]  # palettes.js: the muted layer palettes; grade.js: the in-game grade and effects
# Textured versions (<v>3t.js, see THREE-PORT.md) render with three.js through three/kit.js. Both are inlined as
# blob modules: Lavish serves the page sandboxed (opaque origin), where importing a sibling file is a CORS request
# its server refuses, and that killed the whole page. The kit's `./three.module.js` import is rewritten to the blob.
import os
if a.props3t or any(v.endswith('3t') for vs in wanted.values() for v in vs):  # props and critters are three.js objects
    three_src = (d / 'three' / 'three.module.min.js').read_text()
    kit_src = (d / 'three' / 'kit.js').read_text()
    spec = "'./three.module.js'"
    if kit_src.count(spec) != 1: raise SystemExit(f'three/kit.js must import {spec} exactly once')
    js.append('const T3 = await (async () => {\n'
              f'  const u3 = URL.createObjectURL(new Blob([{json.dumps(three_src)}], {{ type: "text/javascript" }}));\n'
              f'  const kit = {json.dumps(kit_src)}.replace({json.dumps(spec)}, JSON.stringify(u3));\n'
              '  return import(URL.createObjectURL(new Blob([kit], { type: "text/javascript" })));\n'
              '})(); window.SP_T3 = T3;')
# Title lettering fonts (fonts/: the game's own Silkscreen and VT323, plus Courier Prime, Caveat, TeX Gyre Termes; all
# OFL or GUST, from node_modules/@fontsource and src/assets/fonts), inlined and loaded before any scene builds so a
# canvas can draw with them. A family that fails to load throws: a title silently drawn in a fallback font is a lie.
import base64
FONTS = [('Silkscreen', '400', 'silkscreen-latin-400-normal.woff2'), ('Silkscreen', '700', 'silkscreen-latin-700-normal.woff2'),
         ('VT323', '400', 'vt323-latin-400-normal.woff2'), ('Courier Prime', '400', 'courier-prime-latin-400-normal.woff2'),
         ('Courier Prime', '700', 'courier-prime-latin-700-normal.woff2'), ('Caveat', '400', 'caveat-latin-400-normal.woff2'),
         ('Caveat', '700', 'caveat-latin-700-normal.woff2'), ('TeX Gyre Termes', '400', 'texgyretermes-regular.woff'),
         ('TeX Gyre Termes', '700', 'texgyretermes-bold.woff')]
font_js = ',\n'.join(f"  [{json.dumps(fam)}, {json.dumps(w)}, 'data:font/{f.rsplit('.', 1)[1]};base64,{base64.b64encode((d / 'fonts' / f).read_bytes()).decode()}']" for fam, w, f in FONTS)
js.append('await Promise.all([\n' + font_js + '\n].map(async ([fam, w, url]) => { const ff = new FontFace(fam, `url(${url})`, { weight: w }); await ff.load(); document.fonts.add(ff); }));\n'
          f'window.SP_FONTS = {json.dumps(sorted({fam for fam, _, _ in FONTS}))};')
js.append((d / 'titles-kit.js').read_text())  # the title lettering kit (window.TK), after the fonts, before the scenes
js.append((d / 'props3t-kit.js').read_text())  # props as three.js objects on seats (window.P3); a scene's paint calls P3.furnish in props mode
js.append((d / 'props3t-fx.js').read_text())  # the in-world indicators for props and critters (window.P3FX), after the kit
js.append((d / 'props3t-react.js').read_text())  # tier reactions acted out by the room's props (window.P3R)
if a.play: js.append((d / 'props3t-critters.js').read_text())
for layer, vs in wanted.items():
    assets[layer] ={'now': uri(d / 'scenes' / layer / 'now.jpg', 900), 'versions': {}}
    for v in vs:
        sid, sd, src = f'{layer}/{v}', d / 'scenes' / layer / v, d / 'scenes' / layer / f'{v}.js'
        if not src.exists(): raise SystemExit(f'missing {src}')
        refs = json.loads((sd / 'refs.json').read_text())
        out = []
        for r in refs:
            for k in ('id', 'file', 'title', 'author', 'licence', 'url', 'kind'):
                if not r.get(k): raise SystemExit(f'{sid}: ref {r.get("id")} has no {k}')
            if r['kind'] not in KINDS: raise SystemExit(f'{sid}: ref {r["id"]} kind {r["kind"]!r} not in {sorted(KINDS)}')
            if a.titles and _acc[layer] != v: continue  # the titles page shows no reference boards; only the accepted version's are kept
            out.append({**{k: r[k] for k in ('id', 'title', 'author', 'licence', 'url', 'kind')}, 'src': uri(sd / 'refs' / r['file'], 420)})
        assets[layer]['versions'][v] = {'refs': out}
        js.append(f'// ==== scenes/{sid}.js ====\n' + src.read_text())
if a.props3t:
    for f in sorted((d / 'props3t' / 'species').glob('*.js')):  # species shared by several layers (a parent's critter in its sublayers): before the layers
        js.append(f'// ==== props3t/species/{f.name} ====\n' + f.read_text())
    for layer in wanted:
        pf, cf = d / 'props3t' / f'{layer}.js', d / 'props3t' / f'{layer}.critters.js'  # its props; its critters (mount roam)
        if not pf.exists() and not cf.exists(): raise SystemExit(f'--props3t: {layer} has neither {pf.name} nor {cf.name}')
        if pf.exists(): js.append(f'// ==== props3t/{layer}.js ====\n' + pf.read_text())
        if cf.exists(): js.append(f'// ==== props3t/{layer}.critters.js ====\n' + cf.read_text())
        if layer in ENDLESS and cf.exists(): js.append(f"{{ const V = '{layer}/{_acc[layer]}', S = P3.seats[V]; for (const s of P3.PROP_SEATS?.[V] ?? []) {{ if (S.some((q) => q.id === s.id)) throw new Error('two seats called ' + s.id); S.push(s); }} }}")  # its props' seats join its critters' routes here (a Daily layer's critters.js does it itself)
        if a.play: # the critter page's drawings, who they are, and where they stand
            import subprocess, tempfile
            with tempfile.TemporaryDirectory() as td:
                subprocess.run(['node', str(d / 'props3t/critters/build.mjs'), layer, td + '/s.js'], check=True, stdout=subprocess.DEVNULL); _s = pathlib.Path(td + '/s.js').read_text() + ''.join((d / 'props3t' / f).read_text() for f in (['dj.data.js', 'dj.js'] if layer == 'drivers' else [])); js.append(_s.replace('</script', '<\\/script'))
            if layer in ('application', 'userspace'):  # where the day's musician may stand (props3t/music/index.js); after the drawings, and not among what they measure: its place is the plain drawing's
                with tempfile.TemporaryDirectory() as td:
                    subprocess.run(['node', str(d / 'props3t/music/build.mjs'), td + '/m.js'], check=True); js.append(pathlib.Path(td + '/m.js').read_text().replace('</script', '<\\/script'))
            _m = json.loads((d / 'props3t/critters/manifest.json').read_text()); js.append('window.SP_ROSTER = ' + json.dumps({layer: [c for c in _m[layer] if not c.get('prop') and not c.get('stage')] + ([{'k': 'audio-driver-drivers', 'name': 'Audio Driver', 'r': 'epic', 'a': [], 'how': 'A blob disc jockey in headphones, on a stage of its own: the kick moves it, the speakers and the lights.'}] if layer == 'drivers' else [])}, ensure_ascii=False) + '; window.SP_POOL = ' + json.dumps(_m['pool']) + ';')
            _cl = d / 'props3t/critters/clash' / f'{layer}.json'; js.append('window.SP_CLASH = ' + (_cl.read_text().strip() if _cl.exists() else '[]') + ';')  # who may not stand beside whom (tools/props/clash.mjs)
            # what each critter takes up over its loop, measured once (tools/props/measure.mjs) and kept until a drawing, a pair or the measuring changes; without it the page measures on opening, which took seconds
            import hashlib
            _play = (d / 'props3t' / f'{layer}.play.js').read_text()  # only what stands before its places (how its pairs move): changing a place measures nothing again
            _c = (d / 'props3t-critters.js').read_text(); _key = hashlib.sha256((_s + _c[_c.index('/** The room a drawing takes'):_c.index('/** A dark or tinted room')] + _play[:_play.index('P3C.layer(')]).encode()).hexdigest()
            _mf = d / 'props3t/critters/measured' / f'{layer}.json'; _have = json.loads(_mf.read_text()) if _mf.exists() else {}; measure = None if _have.get('key') == _key else (_mf, _key)
            if not measure: js.append('window.SP_MEASURED = ' + json.dumps(_have['m']) + ';')
            js.append((d / 'props3t' / f'{layer}.play.js').read_text())
            js.append((d / 'phone.js').read_text())  # the upright phone's shot of each finished room (window.P3PHONE)
            _ph = d / 'props3t' / f'{layer}.phone.js'  # an Endless layer's own, in a file of its own: P3PHONE.views[layer] = { ... }, as in phone.js
            if _ph.exists(): js.append(f'// ==== props3t/{_ph.name} ====\n' + _ph.read_text())
    _ts = json.loads((d / 'titles-settled.json').read_text())['titles']
    js.append('window.SP_MODE = "props"; window.SP_TITLE = ' + json.dumps({k: v for k, v in _ts.items() if v}) + ';')
    if a.critters: js.append('window.SP_CRITTERS = true;')
elif a.titles: js.append('window.SP_MODE = "titles";')
js.append((d / 'page.js').read_text())
if a.play: js.insert(0, 'window.SP_PLAY = true; window.SP_PAGE = "layers.html";')
if a.props3t: js.append((d / 'full.js').read_text())  # fullscreen (owner, 2026-12-22): one layer redrawn at the screen's own pixels
# the props section (props/*.js, owned by the props work): only with --props (settled, off the owner page since 2026-12-21)
# The props kit (props/0*-3*.js) is always in, since every version's "In the game, new props" pass uses it; each built
# layer's own props (props/layers/<layer>.js: materials, 4-5 models, a map per version) come with it; the props section
# itself (props/90-page.js) only on the full page or with --props.
if a.play:
    _roll, _pl = re.sub(r'^export ', '', (d / 'ideas/lib/roll.js').read_text(), flags=re.M), (d / 'play.js').read_text()
    if layer in ENDLESS:  # dealt alone (ideas/lib/roll-endless.js); its own critters are the game's, read from the page
        if _pl.count('own = MINE[layer]') != 1: raise SystemExit('play.js no longer takes a layer\'s own critters from MINE in the one place build.py knows')
        _pl = _pl.replace('own = MINE[layer]', 'own = OWN'); _roll = 'window.SP_ROLL = (() => {\n' + _roll + '\nreturn { rng, pick, STEPS, GUESTS, QUIET }; })();\n' + (d / 'ideas/lib/roll-endless.js').read_text()
    js.append('{ const window_ = window;\n' + _roll + '\n' + _pl + '}')
for f in sorted((d / 'props').glob('*.js')):
    if f.name.startswith('9') and not a.props: continue  # the props section: settled (owner, 2026-12-21), off the page; --props for its check
    js.append(f'// ==== props/{f.name} ====\n' + f.read_text())
for layer in wanted:
    lf = d / 'props' / 'layers' / f'{layer}.js'
    if lf.exists(): js.append(f'// ==== props/layers/{layer}.js ====\n' + lf.read_text())
js = '\n'.join(js)
if '</script' in js.lower(): raise SystemExit('a scene contains </script')
frag = (d / 'setpieces.html').read_text()
sp_order = {l: [f'{l}/{v}' for v in vs] for l, vs in wanted.items()}
if a.index: sp_order = {l: sp_order.get(l, []) for l in ORDER}
else: sp_order = {l: vs for l, vs in sp_order.items() if vs or not a.only}  # empty = being drafted (the checker fails on it)
if a.titles: sp_order = {l: [f'{l}/{_acc[l]}'] for l in sp_order}
frag = frag.replace('__ASSETS__', json.dumps({'layers': assets})).replace('__ORDER__', json.dumps(sp_order)).replace('__JS__', js)
base = (d / 'base.html').read_text()
if base.count('<!--SETPIECES-->') != 1: raise SystemExit('base.html needs exactly one <!--SETPIECES--> marker')
if a.only and not a.index:
    bundle = re.search(r'<script>/\* nullion palettes.*?</script>', base, re.S).group(0)
    head = base.split('<body>')[0]
    if a.play: head = head.replace('</head>', '<style>' + (d / 'play.css').read_text() + '</style></head>'); head = re.sub(r'<title>.*?</title>', f'<title>Finished layers: {layer}</title>' + ('' if 'name="viewport"' in head else '<meta name="viewport" content="width=device-width,initial-scale=1">'), head)
    page = f'{head}<body{" class=play-page" if a.play else ""}>\n<div id="err"></div>\n{bundle}\n{frag}\n</body></html>'
    pathlib.Path(a.out).write_text(page)
    if a.play:
        _T = [('application', 'Application'), ('runtime', 'Runtime'), ('libraries', 'Libraries'), ('userspace', 'Userspace'), ('kernel', 'Kernel'), ('drivers', 'Drivers'), ('firmware', 'Firmware'), ('ring-1', 'Ring \u22121'), ('ring-2', 'Ring \u22122'), ('ring-3', 'Ring \u22123')] + [(l, e['name']) for l, e in ENDLESS.items()]
        _T = [t for t in _T if (d / 'props3t' / f'{t[0]}.play.js').exists() and ((d / f'layer-{t[0]}.html').exists() or t[0] in wanted)]
        (d / 'layers.html').write_text((d / 'play-shell.html').read_text().replace('/*LAYERS*/', json.dumps(_T, ensure_ascii=False)[1:-1]))  # the tabs: one page, a file for each layer beside it (layer-<layer>.html)
    print('built', a.out, len(page), 'bytes')
    if a.play and measure: # a drawing changed: measure on the page just built, then build again with the numbers in it
        measure[0].parent.mkdir(exist_ok=True); subprocess.run([str(d / 'tools/props/slot.sh'), 'node', str(d / 'tools/props/measure.mjs'), str(pathlib.Path(a.out).resolve()), str(measure[0]), measure[1]], check=True)
        if json.loads(measure[0].read_text())['key'] != measure[1]: raise SystemExit('measured something else')
        subprocess.run([sys.executable, '-I', *sys.argv], check=True)
else:
    # a full page goes to --out when given (a scratch copy for checks), else to the owner's index.html
    dest = pathlib.Path(a.out) if a.out and not a.index else d / 'index.html'
    if a.critters:  # its own title and opening line in place of the spike page's
        for old, new in (('<title>Fire lab</title>', '<title>Critters</title>'), ('<h1>Set pieces</h1>', '<h1>Critters</h1>')):
            if base.count(old) != 1: raise SystemExit(f'base.html: expected one {old}')
            base = base.replace(old, new)
        base, n = re.subn(r'<p>Spike page: .*?</p>', '', base, count=1, flags=re.S)
        if n != 1: raise SystemExit('base.html: the opening line moved')
        base = base.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">', 1)
        i = base.rindex('</body>'); base = base[:i] + '<style>\n' + (d / 'critters-phone.css').read_text() + '</style>\n' + base[i:]  # last, so it wins over the page's own
    dest.write_text(base.replace('<!--SETPIECES-->', frag))
    print('built', dest, dest.stat().st_size, 'bytes')
