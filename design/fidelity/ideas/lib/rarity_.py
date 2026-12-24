# The section at the top of critter-ideas.html (owner, 2026-12-24, second message: "other ideas for potentially changing the way we do rarities and percentages"): the new critters to pick, four ways of drawing a day's critters (one to three guests is the owner's)
# with a day to roll (roll.js; figures from rollstats.mjs), critters that would be true in other places too (shares.json), days that call one (occasions.json), and a rarity for every critter. Used by build.py.
import json, html, pathlib, subprocess, tempfile, re
R = pathlib.Path(__file__).resolve().parent.parent; e = lambda t: html.escape(str(t), quote=True)
STEPS = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error']
WAYS = [('few', 'One to three guests', 'Your idea. Most days one guest, often two, now and then three. A guest is epic, legendary or mythic; only when three come can one be rare. The more there are, the likelier each is an epic. Ordinary spots can bring anything too, the grand ones just seldom.', 'My pick.'),
        ('luck', 'Quiet, lively and wild days', 'No guests. The day itself has luck: about half are quiet, a third or so lively, and one in fourteen is wild, when every spot is more likely to be something grand.', 'Good for surprise, but half the days bring nothing special.'),
        ('purse', 'A purse for the day', 'Each day gets a sum to spend on critters, and rarer ones cost more. A day buys one mythic, or two or three epics, or a crowd of rare ones.', 'The fairest from day to day, and the least surprising.'),
        ('guest', 'One guest a day', 'The one from last time, to compare: one epic, legendary or mythic guest, and nothing above rare anywhere else.', '')]
LIKE = {'few': [], 'luck': [('the director in Left 4 Dead, which alternates peaks and calm', 'https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf')], 'purse': [], 'guest': []}
def section(C, NAME, B, partial):
    fam = json.loads(subprocess.run(['node', '--input-type=module', '-e', f"import {{NEAR}} from '{(R / 'lib/roll.js').as_uri()}'; console.log(JSON.stringify(NEAR))"], capture_output=True, text=True, check=True).stdout)
    at = {l['sketch']: (c, l) for c in C for l in c['layers']}; bad = []; live = {k: q for k, q in at.items() if B['live'](*q)}
    SH = json.loads((R / 'shares.json').read_text()); OC = json.loads((R / 'occasions.json').read_text()); alt = {k: a for k, a, _ in SH}
    for k in [x[0] for x in SH] + [x[1] for x in OC]:
        if k not in live: bad.append(f'rarity section: {k} is not in play')
    for k, a, _ in SH:
        for p in a:
            if p not in NAME or k in at and at[k][1]['layer'] == p: bad.append(f'rarity section: {k} shared with {p}')
    ros = [dict(k=k, r=l['rarity'], l=l['layer'], a=alt.get(k, []), n=B['called'](c, l), s='ideas/' + B['tile_src'](c, l), t=B['key'](c, l)) for k, (c, l) in live.items()]
    with tempfile.NamedTemporaryFile('w', suffix='.json') as f: json.dump(ros, f); f.flush(); ST = json.loads(subprocess.run(['node', str(R / 'lib/rollstats.mjs'), f.name], capture_output=True, text=True, check=True).stdout)
    lab = lambda r: f'<span class="r {r}" data-t="{r}">{r}</span>'; img = lambda k, w=150: f'<img class="sp" loading="lazy" width="150" height="120" src="ideas/{e(B["tile_src"](*at[k]))}" alt="">'
    go = lambda k, t: f'<a href="#" data-go="{e(B["key"](*at[k]))}">{t}</a>'
    fresh = sorted([k for k, q in live.items() if B['fresh'](*q)], key=lambda k: (STEPS.index(at[k][1]['rarity']), k))
    cell = lambda k: f'<div class="rc">{lab(at[k][1]["rarity"])}{img(k)}<h4>{e(B["called"](*at[k]))}</h4><p class="wh">{e(NAME[at[k][1]["layer"]])}</p><p>{e(B["txt"](*at[k]))}</p><div class="rk" data-for="{e(B["key"](*at[k]))}">' + ''.join(f'<button type="button" data-v="{v}">{v.capitalize()}</button>' for v in ('keep', 'change', 'drop')) + f'</div>{go(k, "All about it")}</div>'
    home = {l['sketch']: f.parent.name for f in R.glob('h[0-9]*/final.json') for c in json.loads(f.read_text()) for l in c['layers']}
    home |= {x['sketch']: 'h24' for x in json.loads((R / 'h24/redo.json').read_text())}
    groups = [('They have a face now', {'h24'}), ('Your ideas', {'h19', 'h20', 'h21', 'h22', 'h23'}), ('For the holes', {'h15', 'h16', 'h17', 'h18'}), ('From last round', {f'h{i}' for i in range(9, 15)})]
    lost = [k for k in fresh if not any(home.get(k) in g for _, g in groups)]; bad += [f'rarity section: {k} is new but in no group' for k in lost]
    new = ''.join(f'<h3 class="big">{t}</h3><div class="rr wide">{"".join(map(cell, L))}</div>' for t, g in groups if (L := [k for k in fresh if home.get(k) in g]))
    ev = lambda x: 'never' if x > 400 else f'every {x:.0f} days'; pct = lambda x: 'none' if x < 1 else f'{x} in 100'
    ways = ''.join(f'<tr data-w="{w}"><th><label><input type="radio" name="way" value="{w}"{" checked" if w == "few" else ""}> {n}</label></th><td class="hw">{e(how)}{" " + e(but) if but else ""}{" As in " + " and ".join(f"""<a href="{u}" target="_blank" rel="noopener">{e(t)}</a>""" for t, u in LIKE[w]) + "." if LIKE[w] else ""}</td><td data-h="Days with nothing above rare">{pct(ST[w]["none"])}</td><td data-h="A legendary">{ev(ST[w]["legendary"])}</td><td data-h="A mythic">{ev(ST[w]["mythic"])}</td><td data-h="Three grand ones in one day">{ev(ST[w]["three"])}</td></tr>' for w, n, how, but in WAYS)
    demo = f'<table class="ways"><thead><tr><th>Way</th><th>How it works</th><th>Days with nothing above rare</th><th>A legendary</th><th>A mythic</th><th>Three grand ones in one day</th></tr></thead><tbody>{ways}</tbody></table><p class="cap">Grand means epic, legendary or mythic. Counted by playing the Daily every day with the critters on this page, three to six in each place, mostly down to the Kernel; how often players get deeper is my guess. In all four, a grand critter does not come back until the others that could stand in its place have been, as <a href="https://harddrop.com/wiki/Random_Generator" target="_blank" rel="noopener">Tetris deals its pieces</a>.</p><div class="dayh"><h3 class="big">Roll a day: <span id="wn"></span></h3><button type="button" id="roll">Another day</button></div><p class="cap" id="mix"></p><div id="day"></div>'
    pick = lambda q: f'<li class="shr">{img(q[2])}<b>{e(q[1])}</b><p>{q[3]}</p></li>'
    shares = ''.join(pick(('Also lives in', B['called'](*at[k]) + ' → ' + ', '.join(re.sub(r' \(.*', '', NAME[p]) for p in a), k, e(why))) for k, a, why in SH if k in live)
    occ = ''.join(pick(('Called by the day', n, k, e(when))) for n, k, when in OC if k in live)
    opt = lambda k: f'<select data-n="{e(B["called"](*at[k]))}" data-was="{at[k][1]["rarity"]}" aria-label="Rarity of {e(B["called"](*at[k]))}">' + ''.join(f'<option{" selected" if s == at[k][1]["rarity"] else ""}>{s}</option>' for s in STEPS) + '</select>'
    small = lambda k: f'<div class="rs">{img(k)}<div>{go(k, e(B["called"](*at[k])))}<p>{e(B["why"](k) or NAME[at[k][1]["layer"]])}</p>{opt(k)}</div></div>'
    lists = ''
    for s in reversed(STEPS):
        K = sorted([k for k in live if at[k][1]['rarity'] == s], key=lambda k: list(NAME).index(at[k][1]['layer'])); lists += f'<details class="off st"><summary>{lab(s)} {len(K)}</summary><div class="rsg">{"".join(map(small, K))}</div></details>'
    if bad: print('\n'.join(bad))
    assert partial or not bad
    js = re.sub(r'(?m)^export ', '', (R / 'lib/roll.js').read_text()); names = {p: re.sub(r' \(.*', '', NAME[p]) for p in NAME}
    fr = set(fresh); cnt = lambda p, s: [k for k in live if at[k][1]['rarity'] == s and at[k][1]['layer'] in fam[p]]
    hole = lambda p, s: (lambda L: f'<td data-h="{s}" class="{"z" if not L else ""}">{len(L)}{f"""<b> +{sum(k in fr for k in L)}</b>""" if any(k in fr for k in L) else ""}</td>')(cnt(p, s))
    holes = '<table class="ways holes"><thead><tr><th>Place in the Daily</th>' + ''.join(f'<th>{lab(s)}</th>' for s in STEPS) + '</tr></thead><tbody>' + ''.join(f'<tr><th>{e(names[p])}</th>{"".join(hole(p, s) for s in STEPS)}</tr>' for p in fam) + '</tbody></table>'
    return f'''<section id="rarity"><header><h2>Rarities</h2></header>{new}
<h3 class="big">Where the holes {"were" if fr else "are"}</h3><p class="lede">Each place in the Daily counts the critters of its Endless neighbours too.{' Green is what the new ones add.' if fr else ''}</p>{holes}
<h3 class="big">Four ways to draw a day’s critters</h3>{demo}
<h3 class="big">Settled</h3><details class="off"><summary>{len(SH)} critters that also live elsewhere</summary><ul class="share pics">{shares}</ul></details><details class="off"><summary>{len(OC)} critters with a day of their own</summary><ul class="share pics">{occ}</ul></details>
<h3 class="big">Every critter by rarity</h3><p class="lede">Change any of them here.</p>{lists}</section><script>window.ROLL=(()=>{{{js}
return{{day,DAILY,R:{json.dumps(ros, ensure_ascii=False).replace("</", "<" + chr(92) + "/")},N:{json.dumps(names, ensure_ascii=False)}}}}})();</script>'''
