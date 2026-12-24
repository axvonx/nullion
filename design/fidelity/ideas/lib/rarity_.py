# The section at the top of critter-ideas.html (owner, 2026-12-24, second message: "other ideas for potentially changing the way we do rarities and percentages"): the new critters to pick, four ways of drawing a day's critters
# with a day to roll (roll.js; figures from rollstats.mjs), critters that would be true in other places too (shares.json), days that call one (occasions.json), and a rarity for every critter. Used by build.py.
import json, html, pathlib, subprocess, tempfile, re
R = pathlib.Path(__file__).resolve().parent.parent; e = lambda t: html.escape(str(t), quote=True)
STEPS = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error']
WAYS = [('own', 'Every spot rolls', 'What I assumed so far: each spot rolls your odds, among the critters of that place only.', ''),
        ('near', 'Neighbours drop in', 'The same rolls, but a place also takes critters from the places around it and from those that would be true there. The Kernel then has the cast of all its parts.', 'Hardly any drawing. The rolls stay, so with about 22 critters on a day’s way down, even 1% comes round often.'),
        ('guest', 'One guest a day', 'Neighbours drop in, and ordinary spots go up to rare at most. Once a day a single guest turns up in one place: epic, legendary or mythic. ', 'My pick. Few rare critters are enough, and as everybody’s day is the same, “did you see today’s guest?” is something to talk about.'),
        ('look', 'Any critter, rarer looks', 'Rarity belongs to the visit, not the critter: a common pigeon can turn up golden.', 'The most variety for the least drawing, but it gives up your idea that rarer critters have more of a story.')]
LIKE = {'own': [], 'near': [], 'guest': [('Magic’s card packs keep set places for each rarity', 'https://mtg.wiki/page/Play_Booster')], 'look': [('shiny Pokémon', 'https://bulbapedia.bulbagarden.net/wiki/Shiny_Pok%C3%A9mon'), ('the boons in Hades', 'https://hades.wiki.fextralife.com/Boons')]}
def section(C, NAME, B, partial):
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
    new = f'<h3 class="big">The new ones</h3><div class="rr wide">{"".join(map(cell, fresh))}</div>' if fresh else ''
    ways = ''.join(f'<tr data-w="{w}"><th><label><input type="radio" name="way" value="{w}"{" checked" if w == "guest" else ""}> {n}</label></th><td class="hw">{e(how)}{" " + e(but) if but else ""}{" As in " + " and ".join(f"""<a href="{u}" target="_blank" rel="noopener">{e(t)}</a>""" for t, u in LIKE[w]) + "." if LIKE[w] else ""}</td><td data-h="Different critters in a month">{ST[w]["met30"]}</td><td data-h="Seen already that week">{ST[w]["again"]}%</td><td data-h="A mythic">every {ST[w]["myth"]:.0f} days</td></tr>' for w, n, how, but in WAYS)
    own = {p: sum(x['l'] == p for x in ros) for p in NAME}; mean = lambda f: round(sum(map(f, own)) / len(own))
    demo = f'<table class="ways"><thead><tr><th>Way</th><th>How it works</th><th>Different critters in a month</th><th>Seen already that week</th><th>A mythic</th></tr></thead><tbody>{ways}</tbody></table><p class="cap">Counted by playing the Daily every day with the critters on this page, three to five in each place, mostly down to the Kernel. How often players get deeper is my guess.</p><div class="dayh"><h3 class="big">Roll a day: <span id="wn"></span></h3><button type="button" id="roll">Another day</button></div><div id="day"></div>'
    pick = lambda q: f'<li class="s shr" data-p="{q[0]}" data-n="{e(q[1])}">{img(q[2])}<label><input type="checkbox"> <b>{e(q[1])}</b></label><p>{q[3]}</p></li>'
    shares = ''.join(pick(('Also lives in', B['called'](*at[k]) + ' → ' + ', '.join(re.sub(r' \(.*', '', NAME[p]) for p in a), k, e(why))) for k, a, why in SH if k in live)
    occ = ''.join(pick(('Called by the day', n, k, e(when))) for n, k, when in OC if k in live)
    opt = lambda k: f'<select data-n="{e(B["called"](*at[k]))}" data-was="{at[k][1]["rarity"]}" aria-label="Rarity of {e(B["called"](*at[k]))}">' + ''.join(f'<option{" selected" if s == at[k][1]["rarity"] else ""}>{s}</option>' for s in STEPS) + '</select>'
    small = lambda k: f'<div class="rs">{img(k)}<div>{go(k, e(B["called"](*at[k])))}<p>{e(B["why"](k) or NAME[at[k][1]["layer"]])}</p>{opt(k)}</div></div>'
    lists = ''
    for s in reversed(STEPS):
        K = sorted([k for k in live if at[k][1]['rarity'] == s], key=lambda k: list(NAME).index(at[k][1]['layer'])); lists += f'<details class="off st"{" open" if s in ("mythic", "legendary") else ""}><summary>{lab(s)} {len(K)}</summary><div class="rsg">{"".join(map(small, K))}</div></details>'
    if bad: print('\n'.join(bad))
    assert partial or not bad
    js = re.sub(r'(?m)^export ', '', (R / 'lib/roll.js').read_text()); names = {p: re.sub(r' \(.*', '', NAME[p]) for p in NAME}
    return f'''<section id="rarity"><header><h2>Rarities</h2></header>{new}
<h3 class="big">Four ways to draw a day’s critters</h3><p class="lede">You were right about the volume. With only its own critters, a place shows the same faces all week. A bigger cast fixes most of it, and the Daily has one already: its ten places can use what we drew for all of Endless.</p>{demo}
<h3 class="big">Critters that could live in other places too</h3><p class="lede">Each of these would be true there as well. In the Daily they mostly bring the rarer ones around more often. In Endless they matter more: a place has about {mean(lambda p: own[p])} critters of its own and shows three to five, so you see half the cast in one visit. Tick the ones you like.</p><button type="button" class="tall" data-in="shl">Tick all</button><ul class="share pics" id="shl">{shares}</ul>
<h3 class="big">Days that call a critter</h3><p class="lede">On top of any of the four: a few critters have a day of their own, or come when you name the right answer. <a href="https://nekoatsume.fandom.com/wiki/Cats" target="_blank" rel="noopener">Neko Atsume’s rare cats</a> work like this: they come for the right thing, not by luck.</p><button type="button" class="tall" data-in="ocl">Tick all</button><ul class="share pics" id="ocl">{occ}</ul>
<h3 class="big">A rarity for every critter</h3><p class="lede">My suggestions. Change any of them here.</p>{lists}</section><script>window.ROLL=(()=>{{{js}
return{{day,DAILY,R:{json.dumps(ros, ensure_ascii=False).replace("</", "<" + chr(92) + "/")},N:{json.dumps(names, ensure_ascii=False)}}}}})();</script>'''
