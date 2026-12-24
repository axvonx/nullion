# The section at the top of critter-ideas.html (owner, 2026-12-24): the seven rarities with their odds, and four layers where all of them turn up. Used by build.py.
# Each picture here is also a tile further down in its layer; the three buttons are the tile's own Keep, Change and Drop.
import json, html, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; e = lambda t: html.escape(str(t), quote=True)
ODDS = [('common', '55%', 'Everyday animals and things, and what computers do all day.', 'One gag, short loop.'), ('uncommon', '25%', 'The same, with an odd twist.', 'A small sign beside it.'), ('rare', '10%', 'Something that seldom happens.', 'One short effect of its own.'),
        ('epic', '6%', 'A real oddity with a history.', 'Its big moment changes the whole body.'), ('legendary', '3%', 'A true story people in computing still tell.', 'It leaves a mark on its surroundings.'), ('mythic', '1%', 'A being from folklore.', 'Several movements, its own light, an entrance nobody else has.'),
        ('error', '1 in 256', 'Not on the ladder: the draw itself went wrong.', 'It never walks. It jumps by 1, 2, 4 or 8, like a flipped bit.')]
SHOW = {'runtime': ['whistle-bird-runtime', 'blobfish-runtime', 'hoop-snake-runtime', 'fern-runtime', None, 'leshy-runtime', 'heisenbug-runtime'], 'kernel-mm': ['mm-squeeze-kernel-mm', 'night-sweeper-kernel-mm', 'mm-wire-kernel-mm', 'cow-kernel-mm', None, 'hahakigami-kernel-mm', 'dead-beef-kernel-mm'],
        'drivers': ['gecko', 'backstep-tower-drivers', 'stuck-bell-drivers', None, 'relay-moth-drivers', 'gremlin-drivers', None], 'firmware': ['beep-wren-firmware', 'boot', 'tortoise-firmware', 'sun-beetle-firmware', 'barnacle-firmware', 'golem-firmware', None]}
def section(C, NAME, B, partial):
    at = {l['sketch']: (c, l) for c in C for l in c['layers']}; bad = []; rows = ''
    for L, ids in SHOW.items():
        extra = [l['sketch'] for c, l in at.values() if l['layer'] == L and l['rarity'] == 'error']; ids = ids[:6] + [ids[6] or (extra[0] if extra else None)]; cells = ''
        for (r, *_), k in zip(ODDS, ids):
            if not k:
                cells += f'<div class="rc none"><span class="r {r}" data-t="{r}">{r}</span><p>{"None here yet." if r != "error" else "None here."}</p></div>'; continue
            if k not in at or at[k][1]['rarity'] != r or at[k][1]['layer'] != L: bad.append(f'rarity section: {k} is not {r} in {L}'); continue
            c, l = at[k]; key = B['key'](c, l); new = B['fresh'](c, l); redo = B['redo'].get(k); pick = f'<div class="rk" data-for="{e(key)}">' + ''.join(f'<button type="button" data-v="{v}">{v.capitalize()}</button>' for v in ('keep', 'change', 'drop')) + '</div>' if new else '<p class="ok">Settled</p>'
            cells += f'<div class="rc {r}"><span class="r {r}" data-t="{r}">{r}</span><img class="sp" loading="lazy" width="150" height="120" src="ideas/{e(B["tile_src"](c, l))}" alt=""><h4>{e(B["called"](c, l))}{" <i>new</i>" if new and not redo else " <i>grander</i>" if redo else ""}</h4><p>{e(B["txt"](c, l))}</p>{pick}<a href="#{e(key)}" data-go="{e(key)}">All about it</a></div>'
        rows += f'<div class="rl"><h3>{e(NAME[L])}</h3><div class="rr">{cells}</div></div>'
    if bad: print('\n'.join(bad))
    assert partial or not bad
    odds = ''.join(f'<div class="ro {r}"><span class="r {r}" data-t="{r}">{r}</span><b>{o}</b><p>{e(a)}</p><p class="mv">{e(m)}</p></div>' for r, o, a, m in ODDS); x = R / 'rarity-ideas.html'
    return f'<section id="rarity"><header><h2>Rarities</h2></header><p class="lede">Your six steps and your odds. I read them as the odds each time the game fills a spot with a critter. If a place has none that rare yet, it takes the next step down. With two spots in each place, a typical day would show a legendary about every fourth day and a mythic about every tenth, once every place has one. Error sits outside the ladder.</p><div class="od">{odds}</div>{rows}{x.read_text() if x.exists() else ""}</section>'
