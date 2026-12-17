"""Lantern thumbnails: 12 flat silhouettes (black, with light cut out in white), and the same 12 at UI size,
dithered in the lantern palette (take "paper") at 2 screen px per dither pixel on the Void's dark.
Each variant lists the takes it uses."""
import json, math, sys
from PIL import Image, ImageDraw

def body(top_w, sh_w, sh_y, ring_w, crown=0.0, h=1.0):
    """Outline, x in -0.5..0.5 widths, y 0 (crown) .. h (ring). crown > 0 peaks the top, < 0 domes it."""
    pts = []
    n = 8
    for i in range(n + 1):  # crown, left to right
        t = i / n; x = -top_w / 2 + top_w * t
        y = -crown * (1 - (2 * t - 1) ** 2) if crown >= 0 else -crown * ((2 * t - 1) ** 2) + crown
        pts.append((x, y))
    pts += [(sh_w / 2, sh_y), (ring_w / 2, h), (-ring_w / 2, h), (-sh_w / 2, sh_y)]
    return pts

V = [
  dict(n=1, name='Pingxi classic', takes=['shoulders', 'mouth', 'flame'], shape=body(0.6, 0.9, 0.3, 0.6, 0.04), light='mouth'),
  dict(n=2, name='Squat khom loi', takes=['shoulders', 'mouth'], shape=body(0.8, 1.0, 0.25, 0.72, -0.12, 0.8), light='mouth'),
  dict(n=3, name='Tall column', takes=['seams', 'mouth'], shape=body(0.62, 0.66, 0.2, 0.58, 0.0, 1.25), light='seams'),
  dict(n=4, name='Balloon crown', takes=['paper', 'mouth'], shape=body(0.5, 0.95, 0.38, 0.5, -0.3), light='lower'),
  dict(n=5, name='Leaning, rising', takes=['launch', 'shoulders', 'mouth'], shape=body(0.6, 0.9, 0.3, 0.6, 0.04), light='mouth', tilt=-16),
  dict(n=6, name='Flame hanging below', takes=['flame', 'mouth'], shape=body(0.6, 0.88, 0.3, 0.62, 0.02), light='flame_below'),
  dict(n=7, name='Light through the seams', takes=['seams', 'paper'], shape=body(0.6, 0.9, 0.3, 0.6, 0.06), light='seam_lines'),
  dict(n=8, name='Tethered to its line', takes=['launch', 'mouth'], shape=body(0.6, 0.9, 0.3, 0.6, 0.04), light='mouth', tether=True),
  dict(n=9, name='With far siblings', takes=['field', 'shoulders'], shape=body(0.6, 0.9, 0.3, 0.6, 0.04), light='mouth', sibs=True),
  dict(n=10, name='Seen from below', takes=['flame', 'mouth'], shape=None, light='below'),
  dict(n=11, name='Peaked crown', takes=['seams', 'shoulders'], shape=body(0.5, 0.92, 0.36, 0.6, 0.22), light='lower'),
  dict(n=12, name='Trailing embers', takes=['field', 'flame'], shape=body(0.6, 0.9, 0.3, 0.6, 0.04), light='mouth', embers=True),
]

def rot(pts, deg, c):
    a = math.radians(deg); s, co = math.sin(a), math.cos(a)
    return [(c[0] + (x - c[0]) * co - (y - c[1]) * s, c[1] + (x - c[0]) * s + (y - c[1]) * co) for x, y in pts]

def draw(v, g, ox, oy, H, ink, lit, out=None):
    """Draw variant v into ImageDraw g, crown at (ox, oy), height H px. ink/lit are fill callables(kind)."""
    out = out or lit  # light outside the body: drawn as ink on the silhouette sheet
    tilt = v.get('tilt', 0)
    P = lambda pts: rot([(ox + x * H, oy + y * H) for x, y in pts], tilt, (ox, oy + 0.5 * H))
    if v['shape'] is None:  # from below: the ring as an ellipse, the body as a foreshortened band above it
        g.polygon(P(body(0.7, 0.98, 0.15, 0.96, -0.05, 0.42)), fill=ink('body'))
        g.ellipse([ox - 0.48 * H, oy + 0.25 * H, ox + 0.48 * H, oy + 0.62 * H], fill=lit('mouth'))
        g.line([ox - 0.48 * H, oy + 0.435 * H, ox + 0.48 * H, oy + 0.435 * H], fill=ink('wire'), width=max(1, int(H / 60)))
        g.line([ox, oy + 0.25 * H, ox, oy + 0.62 * H], fill=ink('wire'), width=max(1, int(H / 60)))
        g.rectangle([ox - 0.05 * H, oy + 0.39 * H, ox + 0.05 * H, oy + 0.48 * H], fill=lit('flame'))
        return
    h = max(y for _, y in v['shape'])
    g.polygon(P(v['shape']), fill=ink('body'))
    ring = [p for p in v['shape'] if abs(p[1] - h) < 1e-6]; rw = abs(ring[0][0] - ring[1][0])
    L = v['light']
    if L in ('mouth', 'flame_below'):
        g.polygon(P([(-rw / 2 + 0.06, h - 0.07), (rw / 2 - 0.06, h - 0.07), (rw / 2 - 0.1, h - 0.025), (-rw / 2 + 0.1, h - 0.025)]), fill=lit('mouth'))
        g.polygon(P([(-0.045, h - 0.08), (0.045, h - 0.08), (0.0, h - 0.22)]), fill=lit('flame'))
    if L == 'flame_below':
        g.ellipse([ox - 0.05 * H, oy + (h + 0.03) * H, ox + 0.05 * H, oy + (h + 0.17) * H], fill=out('flame'))
        g.line([ox, oy + (h - 0.02) * H, ox, oy + (h + 0.05) * H], fill=out('wire'), width=max(1, int(H / 70)))
    if L == 'lower':
        g.polygon(P([(-0.28, h * 0.6), (0.28, h * 0.6), (rw / 2 - 0.1, h - 0.06), (-rw / 2 + 0.1, h - 0.06)]), fill=lit('mouth'))
    if L == 'seams':
        for x in (-0.16, 0.0, 0.16):
            g.polygon(P([(x - 0.02, 0.08), (x + 0.02, 0.08), (x + 0.02, h - 0.02), (x - 0.02, h - 0.02)]), fill=lit('seam'))
    if L == 'seam_lines':
        for x0, x1 in ((-0.22, -0.18), (0.0, 0.0), (0.22, 0.18)):
            g.line(P([(x0, 0.05), (x1, h - 0.03)]), fill=lit('seam'), width=max(1, int(H / 45)))
        g.polygon(P([(-0.05, h - 0.02), (0.05, h - 0.02), (0.0, h - 0.14)]), fill=lit('flame'))
    if v.get('tether'):
        g.line([P([(0, h)])[0], (ox + 0.5 * H, oy + (h + 0.45) * H)], fill=ink('wire'), width=max(1, int(H / 70)))
    if v.get('sibs'):
        for dx, dy, s in ((0.62, -0.12, 0.26), (0.7, 0.42, 0.16)):
            sub = dict(v, sibs=False); sub['tilt'] = 0
            draw(sub, g, ox + dx * H, oy + dy * H, H * s, ink, lit, out)
    if v.get('embers'):
        for k, (dx, dy) in enumerate(((-0.08, 0.12), (0.06, 0.22), (-0.03, 0.34), (0.1, 0.42), (-0.1, 0.5))):
            r = 0.022 * H * (1 - k * 0.12)
            g.ellipse([ox + dx * H - r, oy + (h + dy) * H - r, ox + dx * H + r, oy + (h + dy) * H + r], fill=out('ember'))

def sheet(out):
    W, Hc, H = 260, 320, 150
    im = Image.new('RGB', (W * 4, Hc * 3), 'white'); g = ImageDraw.Draw(im)
    for i, v in enumerate(V):
        x, y = (i % 4) * W, (i // 4) * Hc
        draw(v, g, x + W * 0.36, y + 62, H, lambda k: 'black', lambda k: 'white', lambda k: 'black')
        g.text((x + 10, y + Hc - 26), f"{v['n']}. {v['name']}", fill='black')
    im.save(out)

# UI size: a small mask per lantern, then a dithered value ramp (take "mouth": dark crown, bright mouth) in the
# lantern palette (take "paper"), 2 screen px per dither pixel, on the Void's dark.
BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
PAL = [(0x5a, 0x2e, 0x6e), (0xdc, 0x71, 0x6f), (0xf1, 0x8e, 0x7c), (0xfc, 0xa7, 0x7a), (0xfc, 0xc3, 0x74), (0xfd, 0xe2, 0x87), (0xff, 0xf6, 0xd8)]
def ui(out, px=2, size=18):
    cw, chh = 46, 40
    im = Image.new('RGB', (cw * 12 * px, chh * px), (6, 4, 10))
    for i, v in enumerate(V):
        S = 4  # supersample the mask
        m = Image.new('L', (cw * S, chh * S), 0); g = ImageDraw.Draw(m)
        kinds = {'body': 120, 'wire': 40, 'mouth': 220, 'flame': 255, 'seam': 200, 'ember': 230}
        draw(v, g, cw * S * 0.42, 9 * S, size * S, lambda k: kinds[k], lambda k: kinds[k])
        m = m.resize((cw, chh), Image.BOX)
        small = Image.new('RGB', (cw, chh), (6, 4, 10)); p = small.load(); mp = m.load()
        for yy in range(chh):
            for xx in range(cw):
                a = mp[xx, yy]
                if a < 30: continue
                # value: body pixels ramp with height (crown dark, mouth bright); light parts stay hot
                ramp = min(1, max(0, (yy - 9) / size)) if a < 180 else 1.0
                val = (a / 255) * (0.35 + 0.65 * ramp)
                t = val * (len(PAL) - 1); lo = int(t); f = t - lo
                b = (BAYER[(yy & 3) * 4 + (xx & 3)] + 0.5) / 16
                p[xx, yy] = PAL[min(len(PAL) - 1, lo + (1 if f > b else 0))]
        im.paste(small.resize((cw * px, chh * px), Image.NEAREST), (i * cw * px, 0))
    im.save(out)

if __name__ == '__main__':
    d = sys.argv[1]
    sheet(f'{d}/thumbs.png'); ui(f'{d}/thumbs-ui.png')
    json.dump([{k: v[k] for k in ('n', 'name', 'takes')} for v in V], open(f'{d}/thumbs.json', 'w'), indent=1)
