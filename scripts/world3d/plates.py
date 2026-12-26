#!/usr/bin/env python3
"""The Field Manual's plates of the 3D rooms' cast: one still per critter and prop, cut to its drawing, in public/cast/<key>.webp,
and in src/render/models/cast-plates.json, for each: [w, h, x, y, at]: its size, the cut's corner in the 150 x 120 picture, and
the moment it shows (seconds into its motion).

    python3 -I scripts/world3d/plates.py [--workshop dir] [--stills dir] [--sheet out.png]     (needs Pillow)

--workshop: .lavish/fidelity, which only the main checkout has; --stills: where prop-stills.mjs wrote, .lavish/manual-cast/props
beside it by default.

The new critters' pictures are their animated sketches (150 x 120, clear background), named in .lavish/manual-cast/in-<n>.json;
the props' and the 2D game's own critters' are the stills scripts/world3d/prop-stills.mjs draws from the rooms (run it first).
Fails when anything in src/render/world3d/cast.json is left without one.
A first frame is often empty and an effect can fill a late one, so the still is the most typical frame: of those that show
at least three quarters as much as a full one, the one whose outline is nearest to all of theirs together. FRAME names
the few sketches that need another. --sheet draws all of them, to look at.
"""
import argparse
import glob
import json
import os

from PIL import Image, ImageChops, ImageDraw, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "public/cast")
SIZES = os.path.join(ROOT, "src/render/models/cast-plates.json")
CAST = os.path.join(ROOT, "src/render/world3d/cast.json")
# key -> the share of the way through its animation to stop at, where the typical frame is not the clear one.
FRAME: dict[str, float] = {
    "bolt-press-me-minix-kern": 0.53,
    "fin-swimmer-cmos": 0.72,
    "ghost-drawer-uarch": 0.22,
    "golem-firmware": 0.34,
    "hollow-bubble-uarch": 0.53,
    "stage-fish-uarch": 0.22,
    "tin-comeback-mouse-me-minix-user": 0.1,
    "trapdoor-spider-ring-1": 0.6,
}
STEP = 6


def still(path: str, at: float | None) -> tuple[Image.Image, float]:
    """The frame to show, and its moment in seconds. A frame that stayed the same for a while is stored once and lasts longer,
    so the moment is what the frames before it take together; the pictures were made 60 a second."""
    im = Image.open(path)
    n = im.n_frames

    def moment(i: int) -> float:
        ms = 0
        for k in range(i):
            im.seek(k)
            im.load()  # a frame's length is only known once it is read
            ms += im.info["duration"]
        return round(ms * 60 / 1000) / 60

    if at is not None:
        i = min(n - 1, int(at * n))
        im.seek(i)
        return im.convert("RGBA"), moment(i)
    frames = []
    for i in range(0, n, STEP):
        im.seek(i)
        f = im.convert("RGBA")
        mask = f.getchannel("A").point(lambda v: 255 if v > 127 else 0)
        frames.append((f, mask, ImageStat.Stat(mask).sum[0] / 255, i))
    areas = sorted(a for _, _, a, _ in frames)
    full = areas[int(0.9 * (len(areas) - 1))]
    if full == 0:
        raise SystemExit(f"plates: {path} is empty")
    good = [x for x in frames if x[2] >= 0.75 * full]
    mean = good[0][1]
    for k, (_, m, _, _) in enumerate(good[1:], 2):
        mean = Image.blend(mean, m, 1 / k)
    best = min(good, key=lambda x: ImageStat.Stat(ImageChops.difference(mean, x[1])).sum[0])
    return best[0], moment(best[3])


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--workshop", default=os.path.join(ROOT, ".lavish/fidelity"))
    ap.add_argument("--stills")
    ap.add_argument("--sheet")
    opt = ap.parse_args()
    lavish = os.path.dirname(os.path.abspath(opt.workshop))
    drawings = opt.stills or os.path.join(lavish, "manual-cast/props")
    src = {}
    for f in sorted(glob.glob(os.path.join(lavish, "manual-cast/in-*.json"))):
        with open(f, encoding="utf8") as h:
            src.update((c["key"], c["picture"]) for c in json.load(h) if c.get("kind") != "prop")  # a prop's picture is one of prop-stills.mjs's
    if not src:
        raise SystemExit(f"plates: no {lavish}/manual-cast/in-*.json")
    with open(CAST, encoding="utf8") as h:
        cast = {k for room in json.load(h).values() for k in room["critters"] + room["props"]}
    drawn = {f[:-4]: os.path.join(drawings, f) for f in os.listdir(drawings) if f.endswith(".png") and f[:-4] in cast}
    if bad := sorted((cast - set(src) - set(drawn)) | (set(src) & set(drawn))):
        raise SystemExit(f"plates: no picture, or two, for {', '.join(bad)}")
    os.makedirs(OUT, exist_ok=True)
    sizes, stills = {}, {}
    for key in sorted([*src, *drawn]):
        if key in drawn:
            im = Image.open(drawn[key]).convert("RGBA")
            with open(drawn[key][:-4] + ".json", encoding="utf8") as h:
                at = json.load(h)["t"]
        else:
            im, at = still(os.path.join(os.path.dirname(lavish), src[key]), FRAME.get(key))
        box = im.getchannel("A").getbbox()
        if box is None:
            raise SystemExit(f"plates: {key} is empty")
        im = im.crop(box)
        im.save(os.path.join(OUT, f"{key}.webp"), lossless=True, quality=100, method=6)
        sizes[key], stills[key] = [*im.size, box[0], box[1], round(at, 4)], im
    for f in os.listdir(OUT):
        if f[:-5] not in sizes:
            os.remove(os.path.join(OUT, f))
    with open(SIZES, "w", encoding="utf8") as h:
        h.write("{\n" + ",\n".join(f' "{k}": {json.dumps(v)}' for k, v in sizes.items()) + "\n}\n")
    print(f"{len(sizes)} plates, {sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024} KB")
    if opt.sheet:
        cols = 20
        sheet = Image.new("RGB", (cols * 152, -(-len(stills) // cols) * 134), (74, 84, 98))
        d = ImageDraw.Draw(sheet)
        for i, (key, im) in enumerate(stills.items()):
            x, y = i % cols * 152, i // cols * 134
            sheet.paste(im, (x + (150 - im.width) // 2, y + 120 - im.height), im)
            d.text((x + 2, y + 121), key[:24], fill=(255, 255, 255))
        sheet.save(opt.sheet)


main()
