"""Called by bake.mjs: one room's baked passes (id, wire, clay, final) -> the loading screen's pictures, public/loading/<room>-<framing>-*.webp.
  map:   R + 256*B = which thing a pixel belongs to (biggest first), G = a line is here
  clay:  grey; flat: the colours in three steps; light: the finished picture
usage: pack.py <dir with the passes> <out dir>"""
import math, sys
from pathlib import Path
from PIL import Image
src, out = Path(sys.argv[1]), Path(sys.argv[2])
def rnd(n): s = math.sin(n * 127.1 + 311.7) * 43758.5453; return s - math.floor(s)
for room in ('application', 'internet'):
    for kind in ('wide', 'phone'):
        im = {n: Image.open(src / f'{room}-{kind}-{n}.png').convert('RGB') for n in ('id', 'wire', 'clay', 'final')}
        w, h = im['id'].size; n = w * h
        px = {k: list(v.getdata()) for k, v in im.items()}
        key = [0 if p[2] > 99 else p[0] + 1 for p in px['id']]
        reg, things = [-1] * n, []
        for s in range(n):
            if reg[s] >= 0: continue
            k, st, mine = key[s], [s], []; reg[s] = len(things)
            while st:
                i = st.pop(); mine.append(i); x = i % w
                for q in ((i - 1) if x else -1, (i + 1) if x < w - 1 else -1, i - w, i + w):
                    if 0 <= q < n and reg[q] < 0 and key[q] == k: reg[q] = len(things); st.append(q)
            things.append([k, mine])
        big, small, lone = [t for t in things if len(t[1]) >= 20], [t for t in things if len(t[1]) < 20], {}
        for k, mine in small:
            home = next((b for b in big if b[0] == k), None) or lone.get(k)
            if home: home[1].extend(mine)
            else: lone[k] = [k, mine]; big.append(lone[k])
        big.sort(key=lambda t: -len(t[1]) * (0.7 + 0.6 * rnd(min(t[1]) % 997)))
        which = [0] * n
        for j, (_, mine) in enumerate(big):
            for i in mine: which[i] = j
        F, flat = px['final'], [None] * n
        for i in range(n):
            x, y, m, c = i % w, i // w, [0, 0, 0], 0
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    X, Y = x + dx, y + dy
                    if 0 <= X < w and 0 <= Y < h and which[Y * w + X] == which[i]:
                        p = F[Y * w + X]; m = [a + b for a, b in zip(m, p)]; c += 1
            lu = (m[0] * .3 + m[1] * .59 + m[2] * .11) / c; q = min(1.6, (round(lu / 34) * 34 + 8) / max(6, lu))
            flat[i] = tuple(min(248, round(v / c * q / 8) * 8) for v in m)
        def save(name, data, **o):
            p = Image.new('RGB', (w, h)); p.putdata(data); f = out / f'{room}-{kind}-{name}.webp'; p.save(f, 'WEBP', method=6, **o); return f.stat().st_size // 1024
        def warm(p):  # one clay for everything, also what kept its own colour (leaves); no darker than a shadow
            v = max(74, round((p[0] * .3 + p[1] * .59 + p[2] * .11) / 6) * 6); return (v, round(v * .97), round(v * .88))
        clay = [(16, 42, 92) if k == 0 else warm(p) for k, p in zip(key, px['clay'])]  # the sky is still paper
        sizes = {'map': save('map', [(j & 255, 255 if a[1] > 90 else 0, j >> 8) for j, a in zip(which, px['wire'])], lossless=True, exact=True),
                 'clay': save('clay', clay, quality=80), 'flat': save('flat', flat, quality=85), 'light': save('light', F, quality=90)}
        print(room, kind, len(big), 'things, KB', sizes, 'sum', sum(sizes.values()))
