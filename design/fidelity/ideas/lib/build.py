# python3 -I ideas/lib/build.py [--partial]: critter-ideas.html from every ideas/[abce]*/final.json (a: first round; b: abstract beings; c: simple ones; e: added after the verdicts) with every
# version of every sketch: ideas/versions/<sketch>/v<n>.webp (index.json), plus the simpler redraws in c*/simple.json. The default and the comments come from
# ideas/reviews/final.json. The reviewers' keep or drop, what each critter
# stands for and what was done about a note come from ideas/verdicts/final.json, the owner's own picks from ideas/reviews/picks.json. Fails unless every critter has all of that, and one default version.
import json, html, pathlib, sys, hashlib, re
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; F = R.parent; e = lambda t: html.escape(str(t), quote=True); partial = '--partial' in sys.argv
LAYERS = re.findall(r"(?:'([\w-]+)'|(\w+)): '((?:[^'\\]|\\.)*)'", re.search(r"const LAYER_NAMES = \{(.*?)\};", (F / 'page.js').read_text(), re.S)[1])
LAYERS = [((a or b), n) for a, b, n in LAYERS]; NAME = dict(LAYERS); assert len(LAYERS) == 34, len(LAYERS)
bad, C, by, seen = [], [], {l: [] for l in NAME}, {}
GONE = json.loads((R / 'replaced.json').read_text()); VI = json.loads((R / 'versions/index.json').read_text())
SIMPLE = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('c[0-9]*/simple.json') for x in json.loads(f.read_text())}
SIGN = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('d[0-9]*/signs.json') for x in json.loads(f.read_text())} # the redraws with a symbol or effect (BRIEF-SIGNS.md)
REVD = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('e[0-9]*/revised.json') for x in json.loads(f.read_text())} # redraws after the verdicts (BRIEF-REVISE.md)
VD = json.loads((R / 'verdicts/final.json').read_text()); MOVES = json.loads((R / 'verdicts/moves.json').read_text()); PICK = json.loads((R / 'reviews/picks.json').read_text()) # sketch -> the reviewers' verdict; card -> the owner's pick
RV = json.loads((R / 'reviews/final.json').read_text()) if (R / 'reviews/final.json').exists() else {} # sketch -> { default, comments: { v1: ..., simple: ... } }
REV = {x['sketch'] for f in R.glob('revise/a*.json') for x in json.loads(f.read_text())} # yesterday's redraws: only their pick keys need this now
def versions(d, l): # [(key, label, picture)] oldest first, the simple redraw last
    sk = l['sketch']; v = [(f"v{x['v']}", f"Version {x['v']}", f"versions/{sk}/v{x['v']}.webp") for x in VI.get(sk, [])] or [('v1', 'Version 1', f'{d}/{sk}.webp')]
    if sk in SIMPLE: v.append(('simple', 'Simpler', f"{SIMPLE[sk]['dir']}/{SIMPLE[sk]['simple']}.webp"))
    if sk in SIGN: v.append(('sign', 'With a sign', f"{SIGN[sk]['dir']}/{SIGN[sk]['sign']}.webp"))
    if sk in REVD: v.append(('rev', 'Revised', f"{REVD[sk]['dir']}/{REVD[sk]['rev']}.webp"))
    return v
PROPER = {'Bob', "Bob's", 'Lazarus', 'MINIX'}
def sc(t): # sentence case: the owner's rule for all page text
    return re.sub(r'(?<=[ -])([A-Z][a-z][\w\'’]*)', lambda m: m[1] if m[1] in PROPER else m[1].lower(), t)
RAR = ['common', 'uncommon', 'rare', 'mythic']
HEAD = {}
for d in sorted(R.glob('[abce][0-9]*/'), key=lambda p: (p.name[0], int(p.name[1:]))):
    f = d / 'final.json'
    if not f.exists():
        if d.name[0] != 'e': bad.append(f'{d.name}: no final.json') # an e set may hold redraws only
        continue
    for c in json.loads(f.read_text()):
        for l in c['layers']: l['home'] = l['layer']; l['layer'] = MOVES.get(l['sketch'], l['layer']); l['form'] = REVD.get(l['sketch'], {}).get('name') or l['form'] # home: where it was when the owner picked
        for k in ('id', 'name', 'tagline', 'look', 'why', 'dup'):
            if not str(c.get(k) or '').strip(): bad.append(f"{d.name} {c.get('id')}: no {k}")
        if c['id'] in {x['id'] for x in C}: bad.append(f"{c['id']}: two creatures with this id")
        for l in c['layers']:
            if l['form'][0].islower(): bad.append(f"{l['sketch']}: heading '{l['form']}' is a motion, not a name")
            if HEAD.setdefault(l['form'].lower(), c['id']) != c['id']: bad.append(f"{l['sketch']}: heading '{l['form']}' is also on {HEAD[l['form'].lower()]}")
        c['name'] = sc(c['name']); [l.update(form=sc(l['form'])) for l in c['layers']]
        for l in c['layers']: t = l['differs'].strip(); l['differs'] = t[0].upper() + t[1:] + ('' if t[-1] in '.!?' else '.')
        c['dir'] = d.name; C.append(c); names = [l['form'] for l in c['layers']]
        if len(set(names)) < len(names): bad.append(f"{c['id']}: two forms share a name")
        for l in c['layers']:
            if l['layer'] not in by: bad.append(f"{c['id']}: unknown layer {l['layer']}"); continue
            if l['rarity'] not in RAR: bad.append(f"{c['id']}: rarity {l['rarity']}")
            p = d / (l['sketch'] + '.webp')
            if not p.exists(): bad.append(f"{c['id']} {l['layer']}: no sketch {l['sketch']}"); continue
            for key, _, pic_ in versions(d.name, l):
                q = R / pic_; im = Image.open(q); assert im.size == (150, 120), (q, im.size); N = im.n_frames
                if N < 90: bad.append(f'{pic_}: only {N} pictures, not drawn at 60 a second')
                still = q.with_name(q.stem + '-still.png')
                if not still.exists() or still.stat().st_mtime < q.stat().st_mtime: im.seek(N // 3); im.convert('RGBA').save(still) # for readers who ask for less motion
                h = hashlib.sha1(q.read_bytes()).hexdigest()
                if h in seen: bad.append(f'{pic_} is the same picture as {seen[h]}')
                seen[h] = pic_
            vd = VD.get(l['sketch'], {})
            if l['sketch'] not in GONE:
                for k in ('means', 'reason'):
                    if not (vd.get(k) or '').strip(): bad.append(f"{l['sketch']}: no {k}")
                if vd.get('verdict') not in ('keep', 'drop'): bad.append(f"{l['sketch']}: no verdict")
                if vd.get('version') not in [x[0] for x in versions(d.name, l)]: bad.append(f"{l['sketch']}: no default version")
            by[l['layer']].append((c, l))
        for r in c.get('refs', []):
            if not (d / 'refs' / pathlib.Path(r['file']).name).exists() and not (d / r['file']).exists() and not (R / 'refs' / pathlib.Path(r['file']).name).exists(): bad.append(f"{c['id']}: no picture {r['file']}")
ALLSK = {x['sketch'] for v in by.values() for _, x in v}; bad += [f'simple.json: no sketch {k}' for k in set(SIMPLE) - ALLSK] + [f'signs.json: no sketch {k}' for k in set(SIGN) - ALLSK] + [f'review of an unknown sketch {k}' for k in set(RV) - ALLSK] + [f'verdict on an unknown sketch {k}' for k in set(VD) - ALLSK] + [f'revised.json: no sketch {k}' for k in set(REVD) - ALLSK]
n = sum(map(len, by.values())); print(f'{len(C)} creatures, {n} placements, layers {min(map(len, by.values()))} to {max(map(len, by.values()))}')
print('\n'.join(bad) or 'done-when met by the script')
if bad and not partial: sys.exit(1)
def pic(c, r):
    for p in (c['dir'] + '/' + r['file'], c['dir'] + '/refs/' + pathlib.Path(r['file']).name, 'refs/' + pathlib.Path(r['file']).name):
        if (R / p).exists(): return 'ideas/' + str((R / p).resolve().relative_to(R))
def tile(c, l):
    others = ''.join(f'<a href="#{o["layer"]}">{e(NAME[o["layer"]])}: {e(o["form"])}</a>' for o in c['layers'] if o is not l and o['layer'] in NAME)
    rf = ''.join(f'<a href="{e(r["url"])}" target="_blank" rel="noopener"><img loading="lazy" src="{e(pic(c, r))}" alt="{e(r["title"])}"></a>' for r in c.get('refs', []) if pic(c, r))
    cr = '; '.join(f'{e(r["author"])}, {e(r["licence"])}' for r in c.get('refs', []) if pic(c, r))
    sk = l['sketch']; k = key_of(c, l); V = versions(c['dir'], l); com = RV.get(sk, {}).get('comments', {}); vd = VD.get(sk, {}); own = PICK.get(k); was = [x[0] for x in V if x[0] not in ('simple', 'sign', 'rev')][-1]
    dv = own['version'] if own and own['pick'] == 'keep' else vd.get('version') or RV.get(sk, {}).get('default') or V[-1][0]; cur = next(x for x in V if x[0] == dv); new = c['dir'][0] == 'e'
    tags = ' '.join(filter(None, ['differ' if differ(c, l) else '', 'new' if new or sk in REVD else '', 'open' if not own or own['pick'] == 'change' else '', 'gone' if gone(c, l) else '']))
    txt = lambda key: REVD[sk]['differs'] if key == 'rev' else SIGN[sk]['differs'] if key == 'sign' else SIMPLE[sk]['differs'] if key == 'simple' else l['differs'] if key == was else '' # what happens is only written down for some versions
    strip = '' if len(V) == 1 else '<div class="vs" role="group" aria-label="Versions">' + ''.join(f'<button type="button" data-v="{key}" data-src="ideas/{e(p)}" data-c="{e(com.get(key, ""))}" data-t="{e(txt(key))}" aria-pressed="{str(key == dv).lower()}"><img loading="lazy" width="150" height="120" src="ideas/{e(p)}" alt=""><span>{lab}{" (yours)" if own and own["pick"] != "drop" and own["version"] == key else " (reviewers’)" if key == vd.get("version") != dv else ""}</span></button>' for key, lab, p in V) + '</div>'
    WORD = {'keep': 'keep', 'drop': 'drop', 'change': 'change'}; badge = lambda who, what: f'<span class="b {what}" title="{"You" if who == "you" else "Reviewers"}: {WORD[what]}"><svg aria-hidden="true"><use href="#i-{who}"/></svg><svg aria-hidden="true"><use href="#i-{what}"/></svg></span>'
    badges = (badge('you', own['pick']) if own else '') + (badge('bot', vd['verdict']) if vd else '')
    said = f'<p class="said">{badge("you", own["pick"])}You: {WORD[own["pick"]]}{f". “{e(own["note"])}”" if own["note"] else ""}</p>' if own and own['note'] else ''
    done = ' '.join(filter(None, [f'Moved here from {NAME[l["home"]]}.' if l['home'] != l['layer'] else '', REVD.get(sk, {}).get('done', '')]))
    did = f'<p class="did"><b>{"Changed" if sk in REVD else "Moved"}</b> {e(done)}</p>' if done else ''
    verdict = f'<p class="vd">{badge("bot", vd["verdict"])}{"Keep" if vd["verdict"] == "keep" else "Drop"}. {e(vd["reason"])}</p>' if vd else ''
    return f'''<article class="t{" gone" if gone(c, l) else ""}" data-k="{e(k)}" data-n="{e(l["form"])}" data-l="{e(NAME[l["layer"]])}" data-r="{l["rarity"]}" data-s="{tags}" data-v="{dv}" data-own="{own["pick"] if own else ""}" data-note="{e(own["note"]) if own else ""}" data-fill="{vd.get("verdict", "")}"><div class="pw"><img class="sp" loading="lazy" width="150" height="120" src="ideas/{e(cur[2])}" alt="{e(l["form"])}"><div class="bs">{badges}</div></div>{strip}
<h3><span>{e(l["form"])}{" <i>your idea</i>" if c.get("idea") == "owner" else " <i>new</i>" if new else " <i>revised</i>" if sk in REVD else ""}</span><span class="r {l["rarity"]}">{l["rarity"]}</span></h3>{f'<p class="means"><b>What it means</b> {e(vd["means"])}</p>' if vd else ""}<p class="does">{e(txt(dv))}</p>{said}{did}{verdict}{f'<p class="also"><b>{e(c["name"])}</b>, also in {others}</p>' if others else ''}
<details><summary>More about it</summary><p class="com">{e(com.get(dv, ""))}</p><p>{e(REVD.get(sk, {}).get("look") or c["look"])}</p><p>{e(REVD.get(sk, {}).get("why") or c["why"])}</p><p><b>Duplicate check.</b> {e(c["dup"])}</p>{f'<div class="refs">{rf}</div><p class="cap">{e(c.get("took") or "")} Pictures: {cr}.</p>' if rf else '<p class="cap">Drawn without a reference picture.</p>'}</details>
<div class="pick"><label><input type="radio" name="{e(k)}" value="keep"><span>Keep</span></label><label><input type="radio" name="{e(k)}" value="change"><span>Change</span></label><label><input type="radio" name="{e(k)}" value="drop"><span>Drop</span></label></div><details class="nd"><summary>Add a note</summary><input class="note" aria-label="Note on {e(l["form"])}" placeholder="Note"></details></article>'''
def key_of(c, l): return f'{c["id"]}@{l["home"]}' + ('+2' if c['dir'][0] == 'a' and l['sketch'] in REV else '') # the same keys as before, so marks already made stay
def differ(c, l): o, v = PICK.get(key_of(c, l)), VD.get(l['sketch'], {}).get('verdict'); return bool(o and v and o['pick'] != 'change' and o['pick'] != v)
def gone(c, l): o = PICK.get(key_of(c, l)); return VD.get(l['sketch'], {}).get('verdict') == 'drop' and (not o or o['pick'] != 'keep') # removed: nobody wants to keep it
order = lambda q: (not differ(*q), q[0]['dir'][0] != 'e' and q[1]['sketch'] not in REVD, RAR.index(q[1]['rarity']))
def sec(l, nm):
    on = sorted([x for x in by[l] if x[1]['sketch'] not in GONE], key=order); off = [x for x in by[l] if x[1]['sketch'] in GONE]; out = [x for x in on if gone(*x)]; on = [x for x in on if not gone(*x)]
    rem = f'<h4>Removed</h4><div class="g rem">' + ''.join(tile(c, x) for c, x in out) + '</div>' if out else ''
    went = [f'<a href="#{x["layer"]}">{e(x["form"])}, now in {e(NAME[x["layer"]])}</a>' for v in by.values() for _, x in v if x['home'] == l != x['layer']]; rem += f'<p class="went">Moved out: {"; ".join(went)}</p>' if went else ''
    fold = f'<details class="off"><summary>{len(off)} taken off in earlier rounds</summary><div class="g">' + ''.join(tile(c, x) for c, x in off) + '</div></details>' if off else ''
    return f'<section id="{l}"><header><img loading="lazy" src="critters-page/{l}.png" alt=""><h2>{e(nm)}</h2><button class="all" type="button">Agree with all here</button></header><div class="g">' + ''.join(tile(c, x) for c, x in on) + f'</div>{rem}{fold}</section>'
secs = ''.join(sec(l, nm) for l, nm in LAYERS)
share = re.search(r'<ul class="share">.*?</ul>', (R / 'a0' / 'share.html').read_text(), re.S)[0]
page = (R / 'lib' / 'page.tpl.html').read_text().replace('%%SECS%%', secs).replace('%%NAV%%', ''.join(f'<a href="#{l}">{e(nm)}</a>' for l, nm in LAYERS)).replace('%%SHARE%%', share).replace('%%N%%', str(n)).replace('%%C%%', str(len(C)))
(F / ('critter-ideas-draft.html' if partial else 'critter-ideas.html')).write_text(page); print('wrote', len(page))
