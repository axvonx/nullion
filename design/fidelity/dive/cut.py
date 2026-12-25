# python3 dive/cut.py [--phone] <film.mp4> ...: one-sided jumps (a hard cut), which flash.py cannot see: how much of the picture changes at once between two drawn pictures.
# The picture is taken in 48x32 fields, lightly blurred so that moving edges count little; a field has jumped when its brightness changes by more than 24 of 255. A crossing you can follow
# changes a slice of the picture at a time; a cut changes most of it in one. Fails when over 25 % of the fields jump at once. --phone: only the upright picture above the answer box is looked at.
import subprocess, sys
import numpy as np
bad = 0; a = sys.argv[1:]; phone = '--phone' in a; raw_only = '--room' in a  # --room: a film of the room alone (cross.mjs), nothing to crop
for f in [x for x in a if not x.startswith('--')]:
    crop = '' if raw_only else 'crop=iw:ih*0.7:0:ih*0.03,' if phone else 'crop=iw*0.84:ih*0.78:0:ih*0.03,'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', crop + 'scale=48:32:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.uint8).reshape(-1, 32, 48).astype(float); p = np.pad(v, ((0, 0), (1, 1), (1, 1)), 'edge')
    v = sum(p[:, 1 + dy:33 + dy, 1 + dx:49 + dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1)) / 9
    keep = [0]
    for i in range(1, len(v)):
        if np.abs(v[i] - v[keep[-1]]).mean() > 0.25: keep.append(i)
    d = np.abs(np.diff(v[keep], axis=0)); share = (d > 24).mean((1, 2)) * 100; mean = d.mean((1, 2)); o = np.argsort(-share)[:40]; seen = []
    for i in o:
        if all(abs(keep[i + 1] - k) > 6 for k, *_ in seen): seen.append((keep[i + 1], share[i], mean[i]))
        if len(seen) == 3: break
    cut = bool(share.max() > 25); bad |= cut
    print(f"{f.split('/')[-1]:18}{len(keep):4} drawn, {'CUT ' if cut else 'ok  '} largest jumps: " + ', '.join(f'{s:.0f} % of the picture at {k / 60:.2f} s (mean {m:.0f})' for k, s, m in seen))
sys.exit(int(bad))
