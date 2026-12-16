"""Crude value sketches of each set-piece concept's centrepiece options (env/concepts/setpieces.json).

    blender1.sh -b --factory-startup --python blender/concept_sketches.py   -> env/concepts/<setpiece>-<centre>.png

Ideas, not designs: one grey render per centrepiece, with three islands orbiting it, from the set-piece camera.
Reuses the black hole's block-out helpers (bh_thumbs.py).
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import bh_thumbs as K  # noqa: E402  (helpers only; its main() runs only as a script)

OUT = os.path.join(K.ROOT, "env", "concepts")
CON = json.load(open(os.path.join(OUT, "setpieces.json")))


def wheel():
    K.ring((0, 0, 0), 14, 0.5, "prop", rot=(math.pi / 2, 0, 0))
    K.ring((0, 0, 0), 2, 0.6, "prop", rot=(math.pi / 2, 0, 0))
    for k in range(16):
        a = k / 16 * 6.28
        K.cyl((math.cos(a) * 7, 0, math.sin(a) * 7), 0.15, 14, "prop", rot=(0, math.pi / 2 - a, 0))
        K.box((math.cos(a) * 14, -0.6, math.sin(a) * 14 - 0.8), (0.9, 0.9, 0.9), "prop")
    for k in range(9):   # the queue of lanterns at the bottom
        K.ball((-9 + k * 1.4, -2, -16), 0.35, "lamp")


def cloud():
    import random
    rnd = random.Random(2)
    for k in range(26):
        K.ball((rnd.uniform(-11, 11), rnd.uniform(-3, 3), rnd.uniform(-3, 5) - abs(k % 7 - 3)), rnd.uniform(2.5, 5), "top")
    for k in range(5):
        K.box((-6 + k * 3, -6.5, -1), (1.4, 0.4, 3.2), "prop")
        K.box((-6 + k * 3, -6.75, -0.5), (1.0, 0.05, 0.12), "lamp")
    for k in range(24):   # rain of packets
        K.box((rnd.uniform(-10, 10), rnd.uniform(-3, 3), rnd.uniform(-20, -6)), (0.25, 0.25, 0.25), "glow")


def cursor():
    K.box((0, 0, 0), (2.2, 2.2, 26), "lamp")


def orrery():
    K.ball((0, 0, 0), 3, "prop")
    for k, r in enumerate((9, 15, 21)):
        K.ring((0, 0, -0.5 * k), r, 0.25, "prop")
        K.cyl((r / 2, 0, -0.5 * k), 0.2, r, "prop", rot=(0, math.pi / 2, k * 1.9))
    for k in range(24):   # gear teeth on the hub
        a = k / 24 * 6.28
        K.box((math.cos(a) * 3.3, math.sin(a) * 3.3, 0), (0.5, 0.5, 0.8), "prop", rot=(0, 0, a))
    K.cone((0, -9, 22), 0.3, 6, 40, "glow", rot=(0.4, 0, 0))   # the spotlight


def storm():
    import random
    rnd = random.Random(3)
    for k in range(30):
        K.ball((rnd.uniform(-14, 14), rnd.uniform(-4, 4), rnd.uniform(6, 12)), rnd.uniform(2.5, 5.5), "rock")
    for s in range(3):   # bolts: jagged chains of thin boxes
        x, z = -10 + s * 9, 6
        for k in range(6):
            nx, nz = x + rnd.uniform(-2, 2), z - 3
            K.box(((x + nx) / 2, -2, (z + nz) / 2), (0.25, 0.25, 3.4), "lamp", rot=(0, math.atan2(nx - x, 3), 0))
            x, z = nx, nz


def rings():
    K.ball((0, 0, 0), 2.2, "lamp")
    for k, r in enumerate((5, 10, 15, 20)):
        K.ring((0, 0, -1), r, 0.35, "prop" if k in (0, 3) else "top", flat=4 + k)   # a standing wall (a torus stretched tall)
    K.box((0, -20, 0.5), (2.5, 1.6, 2.6), "lamp")   # a gate in the outer wall


CENTRES = {"wheel": wheel, "cloud": cloud, "cursor": cursor, "orrery": orrery, "storm": storm, "rings": rings}


def sketch(sp, c):
    K.reset(640, 360, 16)
    CENTRES[c["id"]]()
    for k, (r, a, h) in enumerate(((26, -2.0, 6), (22, -1.0, 0), (19, -0.2, -6))):
        p = (math.cos(a) * r, math.sin(a) * r, h)
        K.island(p, 3.2 - k * 0.4, seed=k)
        K.ball((p[0], p[1] - 0.6, p[2] + 0.4), 0.22, "lamp")
    K.sun((math.radians(60), 0, math.radians(-30)), 2.2)
    K.sun((math.radians(120), 0, math.radians(30)), 0.4)
    K.camera((8, -78, 14), (0, 0, -1))
    K.render(os.path.join(OUT, f"{sp['id']}-{c['id']}.png"))


if __name__ == "__main__":
    only = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []   # e.g. -- rings
    for sp in CON:
        for c in sp["centres"]:
            if not only or c["id"] in only:
                sketch(sp, c)
