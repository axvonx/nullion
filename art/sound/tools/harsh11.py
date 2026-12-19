#!/usr/bin/env python3
"""Score how harsh every rendered r11 option is (owner, round 11: "certain sounds are rather jarring and can be overly
loud or bothersome, add this as a gate to prevent such noises from coming in").

  <venv with mosqito>/bin/python harsh11.py <render dir from render11.mjs> <r11/harsh.json>

Scores only renders the file does not hold yet (keyed by fingerprint), and merges them in. Run it through
harsh-gate.sh, which renders, scores and rebuilds until nothing new is left.

Harsh means Zwicker's psychoacoustic annoyance (Zwicker & Fastl, Psychoacoustics, 3rd ed., §16.3), from MoSQITo:
  N5  loudness exceeded 5% of the time (sone, ISO 532-1 time-varying)
  S   sharpness (acum, DIN 45692), loudness-weighted over the sound
  R   roughness (asper, Daniel & Weber), the loudest 200 ms frame
  PA = N5 · (1 + sqrt(wS² + wR²)), wS = (S − 1.75) · 0.25 · log10(N5 + 10) when S > 1.75, wR = 2.18 / N5^0.4 · 0.6 R
(fluctuation strength, PA's fourth term, is left out: these are one-shot sounds under 3 s, not modulated beds).
Samples are taken as pascals as rendered (full scale 1 Pa = 91 dB SPL peak), so scores compare options, not rooms.
Fails loudly on a missing, silent or unreadable render.
"""
import json, os, sys, wave
from multiprocessing import Pool
import numpy as np
from scipy.signal import resample_poly

from mosqito.sq_metrics import loudness_zwtv, sharpness_din_from_loudness, roughness_dw


def read(path):
    with wave.open(path) as w:
        sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
        raw = w.readframes(n)
    if sw == 2:
        x = np.frombuffer(raw, '<i2').astype(np.float64) / 32768
    elif sw == 4:
        x = np.frombuffer(raw, '<f4').astype(np.float64)
    else:
        raise SystemExit(f'harsh11: {path}: {sw}-byte samples')
    x = x.reshape(-1, ch).mean(1)
    # The world bus leaves a constant offset after any sound (the crusher curve, round 11): take it out, or every
    # render looks 3 s long.
    x = x - np.median(x[-4410:])
    if sr != 48000:
        assert sr == 44100, f'{path}: rate {sr}'
        x = resample_poly(x, 160, 147)
    return x


def score(path):
    x = read(path)
    peak = np.abs(x).max()
    if peak < 1e-5:
        raise SystemExit(f'harsh11: {path}: silent render')
    # Keep the sound: 20 ms before the first sample within 50 dB of the peak, to where it last is.
    above = np.nonzero(np.abs(x) > peak * 10 ** (-50 / 20))[0]
    x = x[max(0, above[0] - 960): above[-1] + 960]
    if len(x) < 48000 * 0.25:
        x = np.pad(x, (0, int(48000 * 0.25) - len(x)))
    N, N_spec, _, t = loudness_zwtv(x, 48000, field_type='free')
    N5 = float(np.percentile(N, 95))
    S_t = sharpness_din_from_loudness(N, N_spec, 'din')
    w = np.maximum(N, 0)
    S = float((S_t * w).sum() / max(w.sum(), 1e-9))
    i = int(np.argmax(N))
    c = int(t[i] * 48000)
    seg = x[max(0, c - 4800): max(0, c - 4800) + 9600]
    if len(seg) < 9600:
        seg = np.pad(seg, (0, 9600 - len(seg)))
    R = float(np.max(roughness_dw(seg, 48000, overlap=0)[0]))
    wS = (S - 1.75) * 0.25 * np.log10(N5 + 10) if S > 1.75 else 0.0
    wR = 2.18 / max(N5, 1e-3) ** 0.4 * 0.6 * R
    PA = N5 * (1 + np.sqrt(wS ** 2 + wR ** 2))
    ring = len(x) / 48000
    return {'N5': round(N5, 3), 'S': round(S, 3), 'R': round(R, 3), 'PA': round(float(PA), 3), 'dur': round(ring, 2)}


def main():
    root, out = sys.argv[1], sys.argv[2]
    known = json.load(open(out)) if os.path.exists(out) else {}
    files = sorted(os.path.join(d, f) for d, _, fs in os.walk(root) for f in fs if f.endswith('.wav'))
    files = [f for f in files if '/answers/' not in f and os.path.relpath(f, root)[:-4] not in known]
    if files:
        with Pool(max(1, (os.cpu_count() or 4) - 2)) as p:
            res = p.map(score, files, chunksize=4)
        known.update({os.path.relpath(f, root)[:-4]: r for f, r in zip(files, res)})
    with open(out, 'w') as fh:
        json.dump(dict(sorted(known.items())), fh, indent=0)
    print(f'harsh11: {len(files)} new renders scored, {len(known)} in {out}')


if __name__ == '__main__':
    main()
