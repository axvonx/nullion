#!/usr/bin/env python3
"""The oak of the Field Manual's cabinet: a drawn texture (no photograph, so no licence), two boards high, that repeats both ways.

    python3 scripts/field-manual/oak.py        writes src/assets/manual/oak.webp

Its grain runs across. Everything is made of noise that wraps, so no seam shows where the picture repeats. Light comes from the upper left, as
everywhere in the cabinet (docs/field-manual.md): each board has a bright upper edge and a dark gap under it.
"""
from pathlib import Path

import numpy as np
from PIL import Image

W, H, BOARDS = 640, 256, 2
OUT = Path(__file__).resolve().parents[2] / 'src/assets/manual/oak.webp'
RAMP = [(0.0, '#2f1908'), (0.28, '#57341a'), (0.55, '#7f5229'), (0.8, '#9c6b39'), (1.0, '#b98a52')]

rng = np.random.default_rng(1225)


def noise(along: float, across: float, h: int = H) -> np.ndarray:
    """Noise that wraps, its blots about `along` px wide and `across` px high; mean 0, deviation 1."""
    fy, fx = np.fft.fftfreq(h)[:, None], np.fft.fftfreq(W)[None, :]
    soft = np.exp(-2 * np.pi**2 * ((fx * along / 2) ** 2 + (fy * across / 2) ** 2))
    n = np.fft.ifft2(np.fft.fft2(rng.standard_normal((h, W))) * soft).real
    return (n - n.mean()) / n.std()


def board(h: int) -> np.ndarray:
    """One plain-sawn board: year rings that widen into tongues at its middle, pores in the early wood, and a slow change of tone."""
    y = np.linspace(-1, 1, h)[:, None]
    middle = rng.uniform(-0.25, 0.25)
    rings = 6.5 * np.abs(y - middle) ** 1.15 + 0.62 * noise(230, 46, h) + 0.05 * noise(90, 7, h)
    phase = np.mod(rings * 1.25, 1)
    late = np.clip((phase - 0.55) / 0.4, 0, 1) ** 2 * (phase < 0.95)  # each ring darkens slowly and ends at once
    pores = np.clip(noise(26, 1.1, h) - 1.15, 0, 1.6) * (0.35 + 0.65 * (phase < 0.4))
    fibre = noise(90, 1.3, h)
    v = 0.62 + rng.uniform(-0.05, 0.05) - 0.27 * late - 0.2 * pores + 0.035 * fibre + 0.05 * noise(260, 70, h)
    edge = np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]
    v -= 0.1 * np.exp(-edge / 5)  # hands and dust along the joints
    v[0] = 0.1
    v[1] = 0.2
    v[2] += 0.2
    v[3] += 0.1
    v[-1] -= 0.16
    return v


def main() -> None:
    v = np.clip(np.vstack([board(H // BOARDS) for _ in range(BOARDS)]), 0, 1)
    stops = [s for s, _ in RAMP]
    rgb = np.stack([np.interp(v, stops, [int(c[i : i + 2], 16) for _, c in RAMP]) for i in (1, 3, 5)], -1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(np.uint8(rgb.round())).save(OUT, quality=62, method=6)
    print(f'{OUT.name}: {W} x {H}, {OUT.stat().st_size / 1024:.1f} KB')


if __name__ == '__main__':
    main()
