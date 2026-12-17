"""Frames -> the lantern sprite: box-downsample 4x, map value through the lantern palette (take "paper": the
hole's violet in the shade, then img/15's coral to yellow, white-hot at the flame) with a 4x4 Bayer dither.
Writes sprite.png: rows are tilts, columns breath phases; each cell CELL x CELL dither pixels."""
import glob, json, re, sys
import numpy as np
from PIL import Image
PAL = [(0x5a, 0x2e, 0x6e), (0xdc, 0x71, 0x6f), (0xf1, 0x8e, 0x7c), (0xfc, 0xa7, 0x7a), (0xfc, 0xc3, 0x74), (0xfd, 0xe2, 0x87), (0xff, 0xf6, 0xd8)]
B = np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4)
SS, LO, HI = 4, 0.40, 0.92  # measured: the render's values run 0.42 (crown) to 0.86
fs = sorted(glob.glob('frames/t*_b*.png'))
tilts = sorted({int(re.search(r't([+-]\d+)', f).group(1)) for f in fs}); br = sorted({int(re.search(r'_b(\d)', f).group(1)) for f in fs})
CELL = Image.open(fs[0]).size[0] // SS
sheet = np.zeros((len(tilts) * CELL, len(br) * CELL, 4), 'uint8')
for f in fs:
    t = tilts.index(int(re.search(r't([+-]\d+)', f).group(1))); b = br.index(int(re.search(r'_b(\d)', f).group(1)))
    a = np.asarray(Image.open(f).convert('RGBA').resize((CELL, CELL), Image.BOX)).astype(float) / 255
    v = np.clip((a[:, :, :3].mean(2) - LO) / (HI - LO), 0, 1) * (len(PAL) - 1)
    lo = np.floor(v).astype(int); fr = v - lo
    th = (B[np.arange(CELL)[:, None] % 4, np.arange(CELL)[None, :] % 4] + 0.5) / 16
    idx = np.minimum(len(PAL) - 1, lo + (fr > th))
    al = a[:, :, 3] > 0.5  # a crisp outline (take "shoulders"): no dithered edge
    # the ring (take "shoulders": a crisp straight edge): each column's lowest pixel, a shade darker than the paper
    cols = np.nonzero(al.any(0))[0]; bottom = {x: np.nonzero(al[:, x])[0].max() for x in cols}
    for x, y in bottom.items(): idx[y, x] = 1
    # the flame (take "flame"): one white-hot cluster at the bottom centre, just above the ring
    xs = sorted(bottom); mid = xs[len(xs) // 2]; yb = bottom[mid]
    for dx, dy, c in ((0, -1, 6), (-1, -1, 6), (0, -2, 6), (-1, -2, 5), (1, -1, 5), (-2, -1, 5), (0, -3, 5)):
        if al[yb + dy, mid + dx]: idx[yb + dy, mid + dx] = max(idx[yb + dy, mid + dx], c)
    out = np.zeros((CELL, CELL, 4), 'uint8'); out[:, :, :3] = np.array(PAL)[idx]; out[:, :, 3] = np.where(al, 255, 0)
    sheet[t * CELL:(t + 1) * CELL, b * CELL:(b + 1) * CELL] = out
Image.fromarray(sheet).save('sprite.png')
json.dump({'cell': CELL, 'tilts': tilts, 'breath': len(br)}, open('sprite.json', 'w'))
print('sprite', sheet.shape, 'cell', CELL, 'tilts', tilts)
