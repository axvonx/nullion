# compare.mjs's second half: the drawn moments against the accepted webp, by share of pixels that differ clearly
import sys, json, io, base64, pathlib
from PIL import Image, ImageChops
F = pathlib.Path(__file__).resolve().parents[2]; L = json.load(open(F / 'props3t/critters/manifest.json'))[sys.argv[1]]; G = json.load(open(sys.argv[2])); L = [c for c in L if c['k'] in G]; bad = 0
for c in L:
    im = Image.open(F / c['webp']); g = G[c['k']]; worst = 0
    if 'error' in g: print(c['k'], c['src'], g['error'][:260]); bad += 1; continue
    ends, t = [], 0 # a webp keeps one picture for equal neighbours, for longer: find a moment by its time
    for i in range(im.n_frames): im.seek(i); im.load(); t += im.info['duration']; ends.append(t)
    if abs(t - g['N'] * 1000 / 60) > 0.03 * t: print(c['k'], f"loop {t} ms, drawn {g['N'] * 1000 / 60:.0f}"); bad += 1; continue
    for f, url in g['pics']:
        at = (f + 0.5) * t / g['N']; im.seek(next(i for i, e in enumerate(ends) if e > at)); a = im.convert('RGBA'); b = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGBA')
        bg = Image.new('RGBA', a.size, '#30343c'); A = Image.alpha_composite(bg, a).convert('RGB'); B = Image.alpha_composite(bg, b).convert('RGB')
        d = ImageChops.difference(A, B).convert('L').point(lambda v: 255 if v > 48 else 0); worst = max(worst, d.histogram()[255] / (150 * 120))
    if worst > 0.01: print(f"{c['k']}: {worst:.1%} of the picture differs"); bad += 1
print(f'{len(L) - bad} of {len(L)} are the accepted drawings'); sys.exit(bool(bad))
