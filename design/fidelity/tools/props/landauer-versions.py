#!/usr/bin/env python3
"""versions.py: the other two readings of the Landauer room as pages of their own, to look at beside layer-landauer.html (which shows the one grade.js names): layer-landauer-z6.html, layer-landauer-z7.html.
Takes the built page and names another version in it; z7 also gets the one line it asks of play.js (one critter a day). Run after build.py."""
import pathlib
F = pathlib.Path(__file__).resolve().parents[4]; s = (F / 'layer-landauer.html').read_text(); A = 'landauer/z5-3t'
def sub(t, a, b):
    if t.count(a) != 1: raise SystemExit(f'{t.count(a)} times in the page, not once: {a[:80]}')
    return t.replace(a, b)
for v in ('z6', 'z7'):
    B = f'landauer/{v}-3t'; t = sub(s, '{"landauer": ["' + A + '"]}', '{"landauer": ["' + B + '"]}'); t = sub(t, '"landauer": { version: "' + A, '"landauer": { version: "' + B); t = sub(t, "{ const V = '" + A + "', S = P3.seats[V]", "{ const V = '" + B + "', S = P3.seats[V]")
    if v == 'z7': t = sub(t, 'if (list.length < 3) list.push(common(0));', 'if (L.most ?? 1) list.splice(L.most ?? 1); else if (list.length < 3) list.push(common(0));')
    (F / f'layer-landauer-{v}.html').write_text(t); print('wrote', f'layer-landauer-{v}.html')
