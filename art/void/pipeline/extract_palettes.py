"""Extract each design language's palette from its reference photos (median cut), 2026-12-16.

    python3 -I blender/extract_palettes.py   -> env/worlds/palettes.json

Per image: the 8 median-cut colours with their share of the picture, darkest first. Mapping colours to material
roles is a design step, done by hand in env/worlds/languages.json, citing these.
"""
import json
import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = {
    "photo": ["env/blackhole/refs/eht-m87.jpg"],
    "engraving": ["env/blackhole/refs/piranesi-carceri-xiv.jpg"],
    "woodblock": ["env/eventloop/refs/hokusai-onden-waterwheel.jpg", "env/eventloop/refs/hokusai-temma-lanterns.jpg"],
    "brass": ["env/scheduler/refs/wright-orrery.jpg", "env/scheduler/refs/pope-grand-orrery.jpg"],
    "lantern": ["env/eventloop/refs/sargent-carnation-lily.jpg"],
    "board": ["env/blackhole/islands/refs/zeptobars-k586ru1-sram.jpg", "env/blackhole/islands/refs/phoenixbios-chip.jpg",
              "env/blackhole/islands/refs/award-bios-setup.png"],
}


def palette(path, n=8):
    im = Image.open(os.path.join(ROOT, path)).convert("RGB")
    im.thumbnail((400, 400))
    q = im.quantize(colors=n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: n * 3]
    counts = sorted(q.getcolors(), key=lambda c: -c[0])
    total = sum(c for c, _ in counts)
    out = []
    for c, i in counts:
        r, g, b = pal[i * 3: i * 3 + 3]
        out.append({"hex": "#%02x%02x%02x" % (r, g, b), "share": round(c / total, 3),
                    "lum": round((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, 3)})
    return sorted(out, key=lambda c: c["lum"])


def accents(path, n=5, sat=0.35):
    """Median cut over the saturated pixels only: small vivid things (a lantern, a red bar) that area-weighted
    median cut drowns."""
    import colorsys
    im = Image.open(os.path.join(ROOT, path)).convert("RGB")
    im.thumbnail((400, 400))
    px = [p for p in im.getdata() if colorsys.rgb_to_hsv(*(c / 255 for c in p))[1] > sat and max(p) > 60]
    if len(px) < 50:
        return []
    side = int(len(px) ** 0.5)
    sub = Image.new("RGB", (side, side))
    sub.putdata(px[: side * side])
    q = sub.quantize(colors=n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: n * 3]
    total = side * side
    return [{"hex": "#%02x%02x%02x" % tuple(pal[i * 3: i * 3 + 3]), "share_of_vivid": round(c / total, 3),
             "vivid_share_of_image": round(len(px) / (im.width * im.height), 3)}
            for c, i in sorted(q.getcolors(), key=lambda c: -c[0])]


def main():
    missing = [p for ps in SOURCES.values() for p in ps if not os.path.exists(os.path.join(ROOT, p))]
    assert not missing, f"missing reference images: {missing}"
    res = {lang: {p: {"area": palette(p), "accents": accents(p)} for p in ps} for lang, ps in SOURCES.items()}
    with open(os.path.join(ROOT, "env/worlds/palettes.json"), "w") as f:
        json.dump(res, f, indent=1)
    for lang, d in res.items():
        for p, cols in d.items():
            print(lang, os.path.basename(p), "area:", " ".join(c["hex"] for c in cols["area"]),
                  "| accents:", " ".join(c["hex"] for c in cols["accents"]))


if __name__ == "__main__":
    sys.exit(main())
