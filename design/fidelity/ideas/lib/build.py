# python3 -I ideas/lib/build.py [--partial]: critter-ideas.html from every ideas/[abce]*/final.json (a: first round; b: abstract beings; c: simple ones; e: added after the verdicts) with every
# version of every sketch (g: the rarity round, new ones in final.json and redraws in redo.json; what rarity a critter has now: ideas/rarities.json; the section at the top: rarity.py): ideas/versions/<sketch>/v<n>.webp (index.json), plus the simpler redraws in c*/simple.json. The default and the comments come from
# ideas/reviews/final.json. The reviewers' keep or drop, what each critter
# stands for and what was done about a note come from ideas/verdicts/final.json, the owner's own picks from ideas/reviews/picks.json. Fails unless every critter has all of that, and one default version.
import json, html, pathlib, sys, hashlib, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)) # python3 -I leaves it out
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; F = R.parent; e = lambda t: html.escape(str(t), quote=True); partial = '--partial' in sys.argv
LAYERS = re.findall(r"(?:'([\w-]+)'|(\w+)): '((?:[^'\\]|\\.)*)'", re.search(r"const LAYER_NAMES = \{(.*?)\};", (F / 'page.js').read_text(), re.S)[1])
LAYERS = [((a or b), n) for a, b, n in LAYERS]; NAME = dict(LAYERS); assert len(LAYERS) == 34, len(LAYERS)
bad, C, by, seen = [], [], {l: [] for l in NAME}, {}
GONE = json.loads((R / 'replaced.json').read_text()); VI = json.loads((R / 'versions/index.json').read_text())
SIMPLE = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('c[0-9]*/simple.json') for x in json.loads(f.read_text())}
SIGN = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('d[0-9]*/signs.json') for x in json.loads(f.read_text())} # the redraws with a symbol or effect (BRIEF-SIGNS.md)
REVD = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('e[0-9]*/revised.json') for x in json.loads(f.read_text())} # redraws after the verdicts (BRIEF-REVISE.md)
QUICK = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('f[0-9]*/quick.json') for x in json.loads(f.read_text())} # shorter ones for what read slowly (BRIEF-QUICK.md)
REDO = {x['sketch']: dict(x, dir=f.parent.name) for f in R.glob('[gh][0-9]*/redo.json') for x in json.loads(f.read_text())} # what the owner asked to change ('fix') and richer ones for the rarer critters ('grand') (BRIEF-RARITY.md)
RARE = {k: (r, why) for r, d in json.loads((R / 'rarities.json').read_text()).items() for k, why in d.items()} # sketch -> its new rarity and why; the rest keep theirs
READ = json.loads((R / 'readable/final.json').read_text()); SETTLED = json.loads((R / 'reviews/picks-1.json').read_text()) # sketch -> version -> what blind readers made of it (read_glance.py); the owner's picks a round earlier
VD = json.loads((R / 'verdicts/final.json').read_text()); MOVES = json.loads((R / 'verdicts/moves.json').read_text()); PICK = json.loads((R / 'reviews/picks.json').read_text()) # sketch -> the reviewers' verdict; card -> the owner's pick
RV = json.loads((R / 'reviews/final.json').read_text()) if (R / 'reviews/final.json').exists() else {} # sketch -> { default, comments: { v1: ..., simple: ... } }
REV = {x['sketch'] for f in R.glob('revise/a*.json') for x in json.loads(f.read_text())} # yesterday's redraws: only their pick keys need this now
def key_of(c, l): return f'{c["id"]}@{l["home"]}' + ('+2' if c['dir'][0] == 'a' and l['sketch'] in REV else '') # the same keys as before, so marks already made stay
def fresh_(c, l):
    if l['sketch'] not in REDO and c['dir'][0] not in 'gh': return False
    o = PICK.get(key_of(c, l)); return not o or o['pick'] == 'change' or l['sketch'] in REDO and o['version'] != REDO[l['sketch']]['kind'] # drawn this round: waits for a pick, whatever the owner said about the version before
def gone(c, l):
    if fresh_(c, l): return False
    o = PICK.get(key_of(c, l)); return o['pick'] == 'drop' if o and o['pick'] != 'change' else VD.get(l['sketch'], {}).get('verdict') == 'drop' # removed: the owner dropped it, or the reviewers did and the owner has not kept it
def versions(d, l): # [(key, label, picture)] oldest first, the simple redraw last
    sk = l['sketch']; v = [(f"v{x['v']}", f"Version {x['v']}", f"versions/{sk}/v{x['v']}.webp") for x in VI.get(sk, [])] or [('v1', 'Version 1', f'{d}/{sk}.webp')]
    if sk in SIMPLE: v.append(('simple', 'Simpler', f"{SIMPLE[sk]['dir']}/{SIMPLE[sk]['simple']}.webp"))
    if sk in SIGN: v.append(('sign', 'With a sign', f"{SIGN[sk]['dir']}/{SIGN[sk]['sign']}.webp"))
    if sk in REVD: v.append(('rev', 'Revised', f"{REVD[sk]['dir']}/{REVD[sk]['rev']}.webp"))
    if sk in QUICK: v.append(('quick', 'Quicker', f"{QUICK[sk]['dir']}/{QUICK[sk]['quick']}.webp"))
    if sk in REDO: v.append((REDO[sk]['kind'], 'Changed' if REDO[sk]['kind'] == 'fix' else 'Grander', f"{REDO[sk]['dir']}/{REDO[sk]['redo']}.webp"))
    return v
PROPER = {'Bob', "Bob's", 'Lazarus', 'MINIX'}
def sc(t): # sentence case: the owner's rule for all page text
    return re.sub(r'(?<=[ -])([A-Z][a-z][\w\'’]*)', lambda m: m[1] if m[1] in PROPER else m[1].lower(), t)
RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error']
HEAD = {}
HOLD = sys.argv[sys.argv.index('--hold') + 1].split(',') if '--hold' in sys.argv else [] # sets still being drawn, left off the page
if HOLD: print('left off the page for now:', ', '.join(HOLD))
for d in sorted([p for p in R.glob('[abcegh][0-9]*/') if p.name not in HOLD], key=lambda p: (p.name[0], int(p.name[1:]))):
    f = d / 'final.json'
    if not f.exists():
        if d.name[0] not in 'egh': bad.append(f'{d.name}: no final.json') # an e set may hold redraws only
        continue
    for c in json.loads(f.read_text()):
        c['dir'] = d.name
        if d.name[0] in 'gh': [VD.setdefault(l['sketch'], dict(verdict='keep', version='v1', means=l.get('means'), reason=l.get('reason'))) for l in c['layers']]
        for l in c['layers']: l['rarity'] = RARE.get(l['sketch'], (l['rarity'],))[0]
        for l in c['layers']: l['home'] = l['layer']; l['layer'] = MOVES.get(l['sketch'], l['layer']); l['form'] = REVD.get(l['sketch'], {}).get('name') or l['form']; l['old'] = l['form']; l['form'] = QUICK[l['sketch']].get('name') or l['form'] if l['sketch'] in QUICK and (PICK[key_of(c, l)]['version'] if PICK.get(key_of(c, l), {}).get('pick') == 'keep' else VD[l['sketch']]['version']) == 'quick' else l['form'] # home: where it was when the owner picked
        for k in ('id', 'name', 'tagline', 'look', 'why', 'dup'):
            if not str(c.get(k) or '').strip(): bad.append(f"{d.name} {c.get('id')}: no {k}")
        if c['id'] in {x['id'] for x in C}: bad.append(f"{c['id']}: two creatures with this id")
        for l in c['layers']:
            if l['form'][0].islower(): bad.append(f"{l['sketch']}: heading '{l['form']}' is a motion, not a name")
            if HEAD.setdefault(l['form'].lower(), c['id']) != c['id']: bad.append(f"{l['sketch']}: heading '{l['form']}' is also on {HEAD[l['form'].lower()]}")
        c['name'] = sc(c['name']); [l.update(form=sc(l['form']), old=sc(l['old'])) for l in c['layers']]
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
            if l['sketch'] in REDO: VD[l['sketch']].update(version=REDO[l['sketch']]['kind'], verdict='keep')
            vd = VD.get(l['sketch'], {})
            if l['sketch'] not in GONE:
                for k in ('means', 'reason'):
                    if not (vd.get(k) or '').strip(): bad.append(f"{l['sketch']}: no {k}")
                if vd.get('verdict') not in ('keep', 'drop'): bad.append(f"{l['sketch']}: no verdict")
                if vd.get('version') not in [x[0] for x in versions(d.name, l)]: bad.append(f"{l['sketch']}: no default version")
                own = PICK.get(key_of(c, l)); dv = own['version'] if own and own['pick'] == 'keep' and not fresh_(c, l) else vd.get('version')
                if not gone(c, l) and dv not in READ.get(l['sketch'], {}): bad.append(f"{l['sketch']}: version {dv} was never read")
            by[l['layer']].append((c, l))
        for r in c.get('refs', []):
            if not (d / 'refs' / pathlib.Path(r['file']).name).exists() and not (d / r['file']).exists() and not (R / 'refs' / pathlib.Path(r['file']).name).exists(): bad.append(f"{c['id']}: no picture {r['file']}")
ALLSK = {x['sketch'] for v in by.values() for _, x in v}; bad += [f'simple.json: no sketch {k}' for k in set(SIMPLE) - ALLSK] + [f'signs.json: no sketch {k}' for k in set(SIGN) - ALLSK] + [f'review of an unknown sketch {k}' for k in set(RV) - ALLSK] + [f'verdict on an unknown sketch {k}' for k in set(VD) - ALLSK] + [f'revised.json: no sketch {k}' for k in set(REVD) - ALLSK] + [f'quick.json: no sketch {k}' for k in set(QUICK) - ALLSK] + [f'redo.json: no sketch {k}' for k in set(REDO) - ALLSK] + [f'rarities.json: no sketch {k}' for k in set(RARE) - ALLSK]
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
    sk = l['sketch']; k = key_of(c, l); V = versions(c['dir'], l); com = RV.get(sk, {}).get('comments', {}); vd = VD.get(sk, {}); own = PICK.get(k); re_ = REDO.get(sk); now = fresh_(c, l); was = [x[0] for x in V if x[0] not in ('simple', 'sign', 'rev', 'quick', 'fix', 'grand')][-1]
    dv = own['version'] if own and own['pick'] == 'keep' and not now else vd.get('version') or RV.get(sk, {}).get('default') or V[-1][0]; cur = next(x for x in V if x[0] == dv); new = c['dir'][0] in 'gh' and now
    tags = ' '.join(filter(None, ['differ' if differ(c, l) else '', 'new' if now else '', 'hard' if not gone(c, l) and READ.get(sk, {}).get(dv, {}).get('rule') in ('mend', 'cut') and not whole(READ[sk][dv]) else '', 'open' if now else '', 'gone' if gone(c, l) else '']))
    txt = lambda key: re_['differs'] if key in ('fix', 'grand') else QUICK[sk]['differs'] if key == 'quick' else REVD[sk]['differs'] if key == 'rev' else SIGN[sk]['differs'] if key == 'sign' else SIMPLE[sk]['differs'] if key == 'simple' else l['differs'] if key == was else '' # what happens is only written down for some versions
    called = lambda key: sc(re_.get('name') or l['form']) if key in ('fix', 'grand') else sc(QUICK[sk].get('name') or l['old']) if key == 'quick' else l['old'] # a redraw may have its own name and meaning; both follow the version shown
    means = lambda key: re_.get('means') or (QUICK.get(sk, {}).get('means') if own and own['version'] == 'quick' else '') or vd['means'] if key in ('fix', 'grand') else QUICK[sk].get('means') or vd['means'] if key == 'quick' else vd.get('means', '')
    strip = '' if len(V) == 1 else '<div class="vs" role="group" aria-label="Versions">' + ''.join(f'<button type="button" data-v="{key}" data-src="ideas/{e(p)}" data-c="{e(com.get(key, ""))}" data-t="{e(txt(key))}" data-rd="{e(rd(sk, key))}" data-n="{e(called(key))}" data-m="{e(means(key))}" aria-pressed="{str(key == dv).lower()}"><img loading="lazy" width="150" height="120" src="ideas/{e(p)}" alt=""><span>{lab}{" (yours)" if own and own["pick"] != "drop" and own["version"] == key else " (theirs)" if key == vd.get("version") != dv else ""}</span></button>' for key, lab, p in V) + '</div>'
    WORD = {'keep': 'keep', 'drop': 'drop', 'change': 'change'}; badge = lambda who, what: f'<span class="b {what}" title="{"You" if who == "you" else "Reviewers"}: {WORD[what]}"><svg aria-hidden="true"><use href="#i-{who}"/></svg><svg aria-hidden="true"><use href="#i-{what}"/></svg></span>'
    badges = (badge('you', own['pick']) if own and not now else '') + (badge('bot', vd['verdict']) if vd else '')
    said = f'<p class="said">{badge("you", own["pick"])}You{", on the one before" if now else ""}: {WORD[own["pick"]]}{f". “{e(own["note"])}”" if own["note"] else ""}</p>' if own and (own['note'] or now) else ''
    done = re_['done'] if re_ else ''
    did = f'<p class="did"><b>Changed</b> {e(done)}</p>' if done else ''
    verdict = f'<p class="vd">{badge("bot", vd["verdict"])}{"Keep" if vd["verdict"] == "keep" else "Drop"}. {e(vd["reason"])}</p>' if vd else ''
    return f'''<article class="t{" gone" if gone(c, l) else ""}" data-k="{e(k)}" data-n="{e(l["form"])}" data-l="{e(NAME[l["layer"]])}" data-r="{l["rarity"]}" data-s="{tags}" data-v="{dv}" data-own="{own["pick"] if own and not now else ""}" data-note="{e(own["note"]) if own and not now else ""}" data-fill="{vd.get("verdict", "")}"><div class="pw"><img class="sp" loading="lazy" width="150" height="120" src="ideas/{e(cur[2])}" alt="{e(l["form"])}"><div class="bs">{badges}</div></div>{strip}
<h3><span><span class="nm">{e(l["form"])}</span>{" <i>your idea</i>" if c.get("idea") == "owner" else " <i>new</i>" if new else " <i>changed</i>" if now and re_["kind"] == "fix" else " <i>grander</i>" if now else ""}</span><span class="r {l["rarity"]}" data-t="{l["rarity"]}">{l["rarity"]}</span></h3>{f'<p class="rw">{e(RARE[sk][1])}</p>' if RARE.get(sk, (0, ""))[1] else ""}{f'<p class="means"><b>What it means</b> <span class="mn">{e(means(dv))}</span></p>' if vd else ""}<p class="does">{e(txt(dv))}</p><p class="rd">{rd(sk, dv)}</p>{said}{did}{verdict}{f'<p class="also"><b>{e(c["name"])}</b>, also in {others}</p>' if others else ''}
<details><summary>More about it</summary><p class="com">{e(com.get(dv, ""))}</p><p>{e(REVD.get(sk, {}).get("look") or c["look"])}</p><p>{e(REVD.get(sk, {}).get("why") or c["why"])}</p><p><b>Duplicate check.</b> {e(c["dup"])}</p>{f'<div class="refs">{rf}</div><p class="cap">{e(c.get("took") or "")} Pictures: {cr}.</p>' if rf else '<p class="cap">Drawn without a reference picture.</p>'}</details>
<div class="pick"><label><input type="radio" name="{e(k)}" value="keep"><span>Keep</span></label><label><input type="radio" name="{e(k)}" value="change"><span>Change</span></label><label><input type="radio" name="{e(k)}" value="drop"><span>Drop</span></label></div><details class="nd"><summary>Add a note</summary><input class="note" aria-label="Note on {e(l["form"])}" placeholder="Note"></details></article>'''
whole = lambda x: x['rule'] in ('mend', 'charm') and x['clicks'] == 'alone' # nobody needed the name, but a half-second look at a bad moment was not enough
def rd(sk, key): # how readable it was to people who knew the layer but had never heard of the critter
    x = READ.get(sk, {}).get(key)
    if not x: return ''
    if whole(x): return f'<span class="lv mid"><svg aria-hidden="true"><use href="#i-eye"/></svg>Clear from the whole loop, not from one glimpse</span> Readers took it for: {e(x["took_for"][0].lower() + x["took_for"][1:] if x["took_for"][1:2].islower() and x["took_for"].split()[0] not in PROPER else x["took_for"])}.'
    w = {'clear': 'Clear at a glance' if x['clicks'] == 'alone' else 'Clear once you know its name', 'quick': 'Makes its point quickly', 'charm': 'Fun to watch, but not clear at once'}.get(x['rule'], 'Hard to read'); lv = {'clear': 'good', 'quick': 'good', 'charm': 'mid'}.get(x['rule'], 'low')
    return f'<span class="lv {lv}"><svg aria-hidden="true"><use href="#i-eye"/></svg>{w}</span> Readers took it for: {e(x["took_for"][0].lower() + x["took_for"][1:] if x["took_for"][1:2].islower() and x["took_for"].split()[0] not in PROPER else x["took_for"])}{"" if x["took_for"][-1] == "." else "."}' + (f' The point can take {round(x["longest"])} seconds to come.' if x['rule'] in ('mend', 'cut', 'charm') and x['longest'] >= 5 else '')
def differ(c, l):
    k = key_of(c, l); o, v = PICK.get(k), VD.get(l['sketch'], {}).get('verdict')
    if o and (o['pick'] == 'drop' or SETTLED.get(k, {}).get('pick') == o['pick']): return False # dropped, or said twice: settled
    return bool(o and v and o['pick'] != 'change' and o['pick'] != v)
order = lambda q: (not fresh_(*q), RAR.index(q[1]['rarity']))
def sec(l, nm):
    on = sorted([x for x in by[l] if x[1]['sketch'] not in GONE], key=order); off = [x for x in by[l] if x[1]['sketch'] in GONE]; out = [x for x in on if gone(*x)]; on = [x for x in on if not gone(*x)]
    isset = lambda c, x: not fresh_(c, x) # the owner left the rest "as the reviewers filled in" (2026-12-24)
    done = [q for q in on if isset(*q)]; on = [q for q in on if not isset(*q)]; fresh = bool(on) # settled ones fold away; so does a layer where nothing changed
    fold = lambda cls, word, L: f'<details class="off {cls}"><summary>{len(L)} {word}</summary><div class="g">' + ''.join(tile(c, x) for c, x in L) + '</div></details>' if L else ''
    went = [f'<a href="#{x["layer"]}">{e(x["form"])}, now in {e(NAME[x["layer"]])}</a>' for v in by.values() for _, x in v if x['home'] == l != x['layer']]
    body = f'<div class="g m">' + ''.join(tile(c, x) for c, x in on) + '</div>' + fold('set', 'settled', done) + fold('rem', 'removed', out) + fold('', 'taken off in earlier rounds', off)
    head = f'<img loading="lazy" src="critters-page/{l}.png" alt=""><h2>{e(nm)}</h2>'
    if fresh: return f'<section id="{l}"><header>{head}<button class="all" type="button">Agree with all here</button></header>{body}</section>'
    say = f'Nothing changed. {len(on)} waiting for you' if on else 'Settled'
    return f'<section id="{l}" class="same"><details class="lay"><summary><header>{head}<span class="say">{say}</span></header></summary>' + ('<button class="all" type="button">Agree with all here</button>' if on else '') + f'{body}</details></section>'
import rarity_ as RA
secs = RA.section(C, NAME, dict(tile_src=lambda c, l: next(x for x in versions(c['dir'], l) if x[0] == ((PICK.get(key_of(c, l)) or {}).get('version') if (PICK.get(key_of(c, l)) or {}).get('pick') == 'keep' and not fresh_(c, l) else VD[l['sketch']]['version']))[2], key=key_of, fresh=fresh_, live=lambda c, l: l['sketch'] not in GONE and not gone(c, l), why=lambda k: RARE.get(k, ('', ''))[1], called=lambda c, l: sc(REDO.get(l['sketch'], {}).get('name') or l['form']), txt=lambda c, l: REDO[l['sketch']]['differs'] if l['sketch'] in REDO else (QUICK.get(l['sketch']) or REVD.get(l['sketch']) or SIGN.get(l['sketch']) or SIMPLE.get(l['sketch']) or l)['differs']), partial) + ''.join(sec(l, nm) for l, nm in LAYERS)
share = re.search(r'<ul class="share">.*?</ul>', (R / 'a0' / 'share.html').read_text(), re.S)[0]
share = re.sub(r'<input[^>]*>\s*', '', share).replace('class="s"', 'class="yes"') # all five ticked by the owner, 2026-12-24
page = (R / 'lib' / 'page.tpl.html').read_text().replace('%%SECS%%', secs).replace('%%NAV%%', ''.join(f'<a href="#{l}">{e(nm)}</a>' for l, nm in LAYERS)).replace('%%SHARE%%', share).replace('%%N%%', str(n)).replace('%%C%%', str(len(C)))
(F / ('critter-ideas-draft.html' if partial else 'critter-ideas.html')).write_text(page); print('wrote', len(page))
