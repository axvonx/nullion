#!/usr/bin/env python3
"""Measure a sound clip the same way for references and drafts (SFX lab round 10b).

  python3 analyze.py <audio> [--start S] [--dur D] [--png out.png] [--event]

Decodes with ffmpeg to mono 44.1 kHz float, then reports, as JSON on stdout:
  dur_s, peak_db, rms_db          the clip as cut
  attack_ms                       10% -> 90% of the peak envelope (5 ms window), from the first onset
  decay_ms                        peak -> 30 dB below the peak (the audible tail)
  centroid_hz                     spectral centroid over the loud part (brightness)
  flatness                        spectral flatness 0..1 (0 tonal, 1 noise)
  partials                        the 6 strongest spectral peaks over the loud part: Hz, dB, nearest note
  f0_hz, f0_note                  the lowest strong partial that the others sit on (a rough pitch), or null
  onsets_ms                       onset times (energy jumps), to see clusters (a disk seek, a double knock)
--event trims to the strongest onset: 50 ms before it to where it has decayed 40 dB (max 2 s).
--png writes a sox spectrogram of the analysed span (the agent looks at it).
Fails loudly on a missing file or an undecodable clip.
"""
import json
import math
import subprocess
import sys

import numpy as np

SR = 44100
NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


def note(hz: float) -> str:
    m = 69 + 12 * math.log2(hz / 440)
    r = round(m)
    return f"{NOTES[r % 12]}{r // 12 - 1}{'+' if m - r > 0 else '-'}{abs(m - r) * 100:.0f}c"


def decode(path: str, start: float | None, dur: float | None) -> np.ndarray:
    cmd = ["ffmpeg", "-v", "error", "-nostdin"]
    if start is not None:
        cmd += ["-ss", str(start)]
    cmd += ["-i", path]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += ["-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    out = subprocess.run(cmd, capture_output=True, check=True).stdout
    x = np.frombuffer(out, dtype=np.float32).astype(np.float64)
    if x.size < SR // 100:
        raise SystemExit(f"analyze: {path}: decoded {x.size} samples, too short")
    return x


def envelope(x: np.ndarray, win: int) -> np.ndarray:
    n = x.size // win
    return np.sqrt(np.mean(x[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)


def onsets(x: np.ndarray) -> list[float]:
    win = int(SR * 0.005)
    e = 20 * np.log10(envelope(x, win))
    d = np.diff(e)
    floor = np.max(e) - 45
    out, last = [], -1e9
    for i in np.where(d > 6)[0]:
        t = (i + 1) * 5.0
        if e[i + 1] > floor and t - last > 30:
            out.append(round(t, 1))
            last = t
    return out


def trim_event(x: np.ndarray) -> tuple[np.ndarray, float]:
    win = int(SR * 0.005)
    e = envelope(x, win)
    pk = int(np.argmax(e))
    # walk back to the onset: where the envelope first rose within 30 dB of the peak
    i = pk
    while i > 0 and e[i - 1] > e[pk] * 10 ** (-30 / 20):
        i -= 1
    j = pk
    while j < e.size - 1 and e[j] > e[pk] * 10 ** (-40 / 20) and (j - i) * 5 < 2000:
        j += 1
    a = max(0, i * win - int(SR * 0.05))
    b = min(x.size, (j + 1) * win)
    return x[a:b], a / SR


def measure(x: np.ndarray) -> dict:
    win = int(SR * 0.005)
    e = envelope(x, win)
    pk = int(np.argmax(e))
    peak = e[pk]
    on = pk
    while on > 0 and e[on - 1] > peak * 0.1:
        on -= 1
    a10 = next(i for i in range(on, pk + 1) if e[i] >= peak * 0.1)
    a90 = next(i for i in range(on, pk + 1) if e[i] >= peak * 0.9)
    k = pk
    while k < e.size - 1 and e[k] > peak * 10 ** (-30 / 20):
        k += 1
    # spectrum over the loud part (from the onset to -20 dB, at least 40 ms)
    m = pk
    while m < e.size - 1 and e[m] > peak * 0.1:
        m += 1
    seg = x[a10 * win : max((m + 1) * win, a10 * win + int(SR * 0.04))]
    n = 1 << max(12, int(math.ceil(math.log2(seg.size))))
    spec = np.abs(np.fft.rfft(seg * np.hanning(seg.size), n))
    freqs = np.fft.rfftfreq(n, 1 / SR)
    band = (freqs > 40) & (freqs < 16000)
    s, f = spec[band], freqs[band]
    p = s ** 2
    centroid = float(np.sum(f * p) / np.sum(p))
    flat = float(np.exp(np.mean(np.log(p + 1e-20))) / np.mean(p))
    db = 20 * np.log10(s / s.max() + 1e-12)
    peaks = [i for i in range(1, s.size - 1) if s[i] > s[i - 1] and s[i] >= s[i + 1] and db[i] > -30]
    peaks.sort(key=lambda i: -s[i])
    chosen: list[int] = []
    for i in peaks:
        if all(abs(f[i] - f[j]) > max(15, f[j] * 0.03) for j in chosen):
            chosen.append(i)
        if len(chosen) == 6:
            break
    partials = [{"hz": round(float(f[i]), 1), "db": round(float(db[i]), 1), "note": note(float(f[i]))} for i in chosen]
    f0 = None
    if flat < 0.2 and partials:
        low = min(partials, key=lambda q: q["hz"])
        f0 = low["hz"]
    return {
        "dur_s": round(x.size / SR, 3),
        "peak_db": round(20 * math.log10(np.max(np.abs(x)) + 1e-12), 1),
        "rms_db": round(20 * math.log10(np.sqrt(np.mean(x ** 2)) + 1e-12), 1),
        "attack_ms": round((a90 - a10) * 5.0, 1),
        "decay_ms": round((k - pk) * 5.0, 1),
        "centroid_hz": round(centroid),
        "flatness": round(flat, 3),
        "partials": partials,
        "f0_hz": f0,
        "f0_note": note(f0) if f0 else None,
        "onsets_ms": onsets(x),
    }


def main() -> None:
    a = sys.argv[1:]
    if not a:
        raise SystemExit(__doc__)
    path = a[0]
    opt = lambda k: float(a[a.index(k) + 1]) if k in a else None  # noqa: E731
    x = decode(path, opt("--start"), opt("--dur"))
    off = 0.0
    if "--event" in a:
        x, off = trim_event(x)
    r = measure(x)
    r["event_at_s"] = round((opt("--start") or 0) + off, 3)
    if "--png" in a:
        png = a[a.index("--png") + 1]
        raw = png + ".wav"
        import wave

        with wave.open(raw, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
        subprocess.run(["sox", raw, "-n", "spectrogram", "-x", "600", "-y", "257", "-z", "80", "-t", path.split("/")[-1][:60], "-o", png], check=True)
        subprocess.run(["rm", raw], check=True)
    print(json.dumps(r))


if __name__ == "__main__":
    main()
