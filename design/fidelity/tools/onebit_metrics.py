import sys
import numpy as np
from PIL import Image
from collections import deque

def load(path, scale=3):
    im = np.asarray(Image.open(path).convert('L'), dtype=np.float32)
    im = im[::scale, ::scale]  # nearest back to native pixels
    return (im > 127).astype(np.uint8)  # 1 = light

def largest_cc(mask):
    h, w = mask.shape; seen = np.zeros_like(mask, bool); best = 0
    for y in range(h):
        for x in range(w):
            if mask[y, x] and not seen[y, x]:
                q = deque([(y, x)]); seen[y, x] = True; n = 0
                while q:
                    cy, cx = q.popleft(); n += 1
                    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny, nx = cy+dy, cx+dx
                        if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                            seen[ny, nx] = True; q.append((ny, nx))
                best = max(best, n)
    return best

def solid(b, v, r=1):
    # pixel whose (2r+1)^2 neighbourhood is all value v
    h, w = b.shape; p = np.pad(b, r, mode='edge'); m = np.ones_like(b, bool)
    for dy in range(2*r+1):
        for dx in range(2*r+1):
            m &= p[dy:dy+h, dx:dx+w] == v
    return m

def boxblur(a, k):
    h, w = a.shape; p = np.pad(a.astype(np.float32), k, mode='edge'); out = np.zeros((h, w), np.float32)
    for dy in range(2*k+1):
        for dx in range(2*k+1):
            out += p[dy:dy+h, dx:dx+w]
    return out / (2*k+1)**2

def metrics(path):
    b = load(path); N = b.size; h, w = b.shape
    light = b.mean()
    sw, sb = solid(b, 1), solid(b, 0)
    mixed = ~(sw | sb)  # pixels touching both colours within 3x3: line, edge or pattern
    # pattern = mixed area where colour flips on most neighbour pairs (dither/hatch), measured over 5x5
    flips = (np.abs(np.diff(b.astype(int), axis=1)) [:, :-0 or None])
    fx = np.zeros_like(b, np.float32); fx[:, 1:] += np.abs(np.diff(b.astype(np.int8), axis=1))
    fy = np.zeros_like(b, np.float32); fy[1:, :] += np.abs(np.diff(b.astype(np.int8), axis=0))
    dens = boxblur(fx + fy, 2)  # transitions per pixel in a 5x5 window
    pattern = dens > 0.6
    # squint: blur at 1/4 scale, then how much low-frequency contrast is left
    sq = boxblur(b, 4)
    small = b[:h//4*4, :w//4*4].reshape(h//4, 4, w//4, 4).mean(axis=(1, 3))
    small_bin = small > 0.5
    return dict(
        size=f'{w}x{h}', light_share=round(float(light), 3),
        largest_solid_light=round(largest_cc(sw)/N, 3), largest_solid_dark=round(largest_cc(sb)/N, 3),
        solid_light=round(float(sw.mean()), 3), solid_dark=round(float(sb.mean()), 3),
        pattern_share=round(float(pattern.mean()), 3),
        squint_contrast=round(float(sq.std()), 3),
        squint_mid_share=round(float(((sq > 0.25) & (sq < 0.75)).mean()), 3),
        down4_light=round(float(small_bin.mean()), 3),
    )

for p in sys.argv[1:]:
    print(p.split('/')[-1], metrics(p))
