# python3 dive/flash.py <film.mp4> ...: pictures that jump away from both their neighbours (a slab crossed at close range, a pop): the brightness of 6x4 fields against the line between the pictures before and after.
import subprocess, sys
import numpy as np
for f in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'crop=iw*0.72:ih*0.76:0:ih*0.05,scale=60:40:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.uint8).reshape(-1, 40, 60).astype(float); keep = [0]
    for i in range(1, len(v)):
        if np.abs(v[i] - v[keep[-1]]).mean() > 0.35: keep.append(i)
    p = v[keep].reshape(len(keep), 4, 10, 6, 10).mean((2, 4)); out = []
    for w in (1, 2):  # flashes of one or two drawn pictures
        for i in range(1, len(p) - w):
            a, b = p[i - 1], p[i + w]; mid = p[i:i + w].mean(0); lo, hi = np.minimum(a, b), np.maximum(a, b); off = np.maximum(mid - hi, lo - mid).clip(0); out.append((off.max() + 2 * off.mean(), keep[i], w))
    out.sort(reverse=True); seen = []
    for s, k, w in out:
        if all(abs(k - q[1]) > 4 for q in seen): seen.append((s, k, w))
        if len(seen) == 4: break
    print(f.split('/')[-1].ljust(14), len(keep), 'pictures; strongest:', ', '.join(f'{s:.0f} at {k / 60:.2f} s' for s, k, w in seen))
