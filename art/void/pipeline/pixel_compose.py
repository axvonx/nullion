"""Compose the pixelation side-by-side from pixel_sheet.py's renders: each world at three block sizes (in pixels of
the 960-wide frame), the ink multiplied on at full resolution afterwards.

    python3 -I blender/pixel_compose.py  ->  env/worlds/pixel/<world>-px<N>.png
"""
import os

from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "env", "worlds", "pixel")
SIZES = (3, 5, 8)

for world in ("userspace", "kernel", "blackhole"):
    base = Image.open(os.path.join(D, f"{world}-base.png")).convert("RGB")
    lp = os.path.join(D, f"{world}-lines.png")
    lines = Image.open(lp).convert("RGB") if os.path.exists(lp) else None
    if lines is not None:
        assert lines.size == base.size, f"{world}: line pass {lines.size} vs base {base.size}"
    w, h = base.size
    for n in SIZES:
        small = base.resize((w // n, h // n), Image.BOX)
        px = small.resize((w // n * n, h // n * n), Image.NEAREST).resize((w, h), Image.NEAREST)
        if lines is not None:
            px = ImageChops.multiply(px, lines)
        px.save(os.path.join(D, f"{world}-px{n}.png"))
        print("wrote", f"{world}-px{n}.png")
