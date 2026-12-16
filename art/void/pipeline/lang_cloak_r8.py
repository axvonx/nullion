"""Design language `cloak` (round 8): shadow theatre in 3D, rigged and animated.

Each resident is still ONE carved dark mass (kit.carve from a front and a side drawing) with a pale flat mask and
all its ornament on the outline edge. What is new: the carved mass is sliced with planar edge loops
(cloak_tools.slice_loops) so automatic weights can bend it without changing its drawn silhouette; masks, caps,
props and hands are hard cut-outs riding one bone each, like the pinned card joints of Lotte Reiniger's puppets; and
the reaper's windblown cape is a real simulated sheet with a spiked hem.

Motion is Reiniger's: hinged parts posed and held on twos (every pose held 2 frames, CONSTANT keys sampled from a
few drawn poses by cloak_tools.twos). Each resident keeps its personality inside that idiom: the reaper holds and
then moves once, fast; NaN fidgets and stutters (repeated drawings); the bot moves linearly on a fixed beat; the
cow eases slowly and lags.

Run: Blender -b --factory-startup --python blender/lang_cloak_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
import proc
from kit import *  # noqa: F401,F403
import rig
from rig import Rig, Clip, Cloth
from cloak_tools import patch_strip_view, slice_loops, sheet, uv_cube, path, knit, panels, weave, twos

MASS_REAPER, MASS_NAN, MASS_BOT, MASS_COW = "#2a2238", "#4a2638", "#26313f", "#33291f"
MASK = BONE
COPY = "#6b5a48"
SHAWL = "#33182a"     # NaN's shawl: a darker knit laid over the mound     # the cow's second shadow


def hem(x0, n, h, kind):
    """The bottom edge of a half outline, from x0 to the centre, as n teeth of height h (spike / scallop / square)."""
    w = x0 / n
    pts = []
    for i in range(n):
        a = x0 - i * w
        if kind == "spike":
            pts += [(a, 0.0), (a - w / 2, h)]
        elif kind == "scallop":
            pts += [(a, h)] + [(a - w * t, h - h * math.sin(math.pi * t)) for t in (0.2, 0.4, 0.6, 0.8)]
        else:
            pts += [(a, 0.0), (a - w / 2, 0.0), (a - w / 2, h), (a - w, h)]
    pts.append((0.0, 0.0 if kind == "spike" else h))
    return pts


def oval(cx, cz, rx, rz, n=12, pinch=0.0):
    out = []
    for k in range(n):
        a = 2 * math.pi * k / n + math.pi / 2
        s = math.sin(a)
        out.append((cx + math.cos(a) * rx * (1 - pinch * max(0.0, -s)), cz + s * rz))
    return out


def eyes(m, cx, z, dx, r, scale, node, tilt=0.0, name="eye", color=HOLLOW, y_from=-1):
    for sgn in (-1, 1):
        m.stick(color, (cx + sgn * dx, y_from, z + sgn * tilt), (0, 1, 0), r, scale=scale, node=node,
                name=f"{name}{sgn}")


def probe():
    """Debugging only: CLOAK_PROBE=bone,bone adds a clip per bone posing it +-50 degrees about X, Y, Z in turn."""
    out = {}
    for bn in filter(None, os.environ.get("CLOAK_PROBE", "").split(",")):
        poses = [(50, 0, 0), (-50, 0, 0), (0, 50, 0), (0, -50, 0), (0, 0, 50), (0, 0, -50)]
        out["probe-" + bn] = Clip(6, {bn: list(zip(range(1, 7), poses))}, interp="CONSTANT")
    return out


def textured(o, name, pat, strength, roughness, uv=None):
    """Smooth (Linear) texels: Closest texels shimmer as moire on fine weaves at strip size."""
    val, hgt = pat
    proc.texture(o, name, val, hgt, normal_strength=strength, roughness=roughness, uv=uv, interp="Linear")
    return o


def frange(a, b, step):
    out, x = [], a
    while x <= b + 1e-9:
        out.append(round(x, 4)); x += step
    return out


# ================================================================ the reaper: Reiniger's windblown cape (B)
def reaper(m):
    """reaper__b kept: a narrow conductor-like column with a chauffeur cap and a long Noh mask, the scythe planted
    beside him like a staff, and a cape that the wind tears out to one side in a spiked flag, now real cloth."""
    # one carved column, B's own drawings: tapering from the shoulders, flaring a little to a spiked hem
    front = mirror_x([(0.0, 1.70), (0.12, 1.66), (0.15, 1.52), (0.13, 1.40), (0.20, 1.30), (0.18, 0.90),
                      (0.20, 0.40), (0.23, 0.08)] + hem(0.23, 2, 0.10, "spike"))
    side = [(-0.02, 1.71), (0.10, 1.68), (0.16, 1.56), (0.15, 1.38), (0.14, 1.0), (0.17, 0.40), (0.21, 0.0),
            (-0.20, 0.0), (-0.16, 0.50), (-0.12, 0.95), (-0.12, 1.25), (-0.19, 1.34), (-0.19, 1.62), (-0.12, 1.70)]
    cloak = m.carve(MASS_REAPER, front, side, name="cloak", bevel=0.02, smooth=False)
    slice_loops(cloak, MASS_REAPER, 2, frange(0.14, 1.66, 0.06))
    uv_cube(cloak, 0.35)
    _, wh = weave(count=40)
    textured(cloak, "cloak-weave", (0.96 + 0.04 * wh, wh), 0.5, 0.97)     # near invisible: the outline carries it
    # the mask, cap and badge ride the head
    m.carve(MASK, oval(0, 1.46, 0.105, 0.15, 12, pinch=0.35),
            [(-0.235, 1.48), (-0.215, 1.59), (-0.15, 1.62), (-0.15, 1.30), (-0.215, 1.33)], node="head", name="mask")
    eyes(m, 0, 1.49, 0.048, 0.03, (1.7, 0.5, 0.4), "head", tilt=-0.008)
    m.stick(HOLLOW, (0.0, -1, 1.37), (0, 1, 0), 0.02, scale=(1.3, 0.3, 0.4), node="head", name="mouth")
    z0 = 1.66
    m.carve(INK, [(-0.19, z0 + 0.16), (0.19, z0 + 0.16), (0.14, z0), (-0.14, z0)],
            [(-0.19, z0 + 0.16), (0.14, z0 + 0.16), (0.11, z0), (-0.14, z0)], node="head", name="cap")
    m.carve(INK, [(-0.15, z0 + 0.06), (0.15, z0 + 0.06), (0.14, z0 - 0.08), (-0.14, z0 - 0.08)],
            [(-0.12, z0 + 0.03), (-0.29, z0 - 0.04), (-0.29, z0 - 0.06), (-0.12, z0 - 0.01)], node="head", name="visor")
    m.stick(AMBER, (0, -1, 1.76), (0, 1, 0), 0.03, glow=True, node="head", name="badge")
    # the arm: a sleeve that bends at the elbow, a long pale hand on the shaft
    sh, el, wr = (0.15, -0.02, 1.24), (0.31, -0.12, 1.10), (0.39, -0.25, 1.05)
    m.tube(MASS_REAPER, path([sh, el, wr], 9), [0.062, 0.06, 0.058, 0.056, 0.054, 0.052, 0.05, 0.048, 0.046],
           name="sleeve")
    m.tube(MASK, [(0.38, -0.26, 1.06), (0.42, -0.30, 1.05), (0.45, -0.29, 1.10)], [0.04, 0.035, 0.02], sides=6,
           node="hand", name="hand")
    # the scythe, planted: a straight shaft and a glossy blade hooked outward
    top = (0.36, -0.28, 1.88)
    m.tube(WOOD, [(0.48, -0.28, 0.0), top], 0.028, sides=6, node="scythe", name="shaft")
    blade = rounded([(-0.02, 0.04), (0.10, 0.06), (0.30, 0.0), (0.46, -0.14), (0.44, -0.36), (0.36, -0.14),
                     (0.22, -0.04), (0.02, -0.04)], 1)
    b = m.slab(STEEL, [(top[0] + x, top[2] + z) for x, z in blade], 0.035, loc=(0, top[1], 0), rot=(0, 0, -25),
               about=top, node="scythe", name="blade")
    uv_cube(b)
    gval, ghgt = proc.pattern("grain", size=64, scale=10.0, seed=2)
    proc.texture(b, "cloak-blade", 0.85 + 0.15 * gval, ghgt, normal_strength=2.0, roughness=0.18)

    # the cape: B's flag, cut already swept out to his left. Its top runs across the shoulders; its spiked lower
    # edge is B's diagonal, from the floor behind him up to the flag's tip at (-0.80, 0.52)
    rows, cols = 16, 14

    def cape(u, v, i, j):
        tx, tz = 0.15 - 0.35 * u, 1.32 - 0.04 * u                    # top: right shoulder -> left shoulder
        bx, bz = 0.08 - 0.88 * u, 0.04 + 0.48 * u ** 1.3             # bottom: B's rising diagonal
        x, z = tx + (bx - tx) * v, tz + (bz - tz) * v
        x -= 0.10 * math.sin(math.pi * v) * u                        # the flag bellies out
        if j == rows:                                                # spikes: tips on the line, notches cut up
            z += 0.0 if i % 2 == 0 else 0.08
        y = 0.13 + 0.055 * min(v * rows, 1.0) + 0.09 * v + 0.05 * u * v
        return (x, y, z)
    c = sheet(m, MASS_REAPER, rows, cols, cape, node="cape", name="cape", uv_repeat=(4, 6))
    _, ch = weave(count=40)
    textured(c, "cape-weave", (0.96 + 0.04 * ch, ch), 0.5, 0.97)

    bones = [("root", (0, 0, 0), (0, 0, 0.35), None),
             ("spine", (0, 0, 0.35), (0, 0, 0.95), "root"),
             ("chest", (0, 0, 0.95), (0, 0, 1.34), "spine"),
             ("head", (0, -0.02, 1.36), (0, -0.04, 1.72), "chest"),
             ("upperarm.R", sh, el, "chest"),
             ("forearm.R", el, wr, "upperarm.R"),
             ("hand.R", wr, (0.43, -0.29, 1.07), "forearm.R"),
             ("scythe", (0.413, -0.28, 1.05), (0.40, -0.28, 1.30), "hand.R")]
    # Motion: still, then once, fast, then still again. The cape keeps going (wind + follow-through).
    idle = twos(96, rot={
        "head": [(1, (0, 0, 0)), (36, (0, 0, 0), "hold"), (40, (-3, 22, 0), "snap"), (72, (-3, 22, 0), "hold"),
                 (76, (0, 0, 0), "snap"), (96, (0, 0, 0), "hold")],
        "chest": [(1, (0, 0, 0)), (36, (0, 0, 0), "hold"), (40, (0, 4, 0), "snap"), (72, (0, 4, 0), "hold"),
                  (76, (0, 0, 0), "snap"), (96, (0, 0, 0), "hold")]})
    sig = twos(64, rot={
        # hold; draw back (anticipation); one cut, fast; hold while the cape settles; plant the scythe again
        "chest": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (20, (-4, -12, 0)), (24, (6, 16, 0), "snap"),
                  (46, (6, 16, 0), "hold"), (58, (0, 0, 0)), (64, (0, 0, 0), "hold")],
        "head": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (20, (-6, -4, 0)), (24, (8, 8, 0), "snap"),
                 (46, (8, 8, 0), "hold"), (58, (0, 0, 0)), (64, (0, 0, 0), "hold")],
        "upperarm.R": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (20, (-20, 0, 15)), (24, (25, 0, 0), "snap"),
                       (46, (25, 0, 0), "hold"), (58, (0, 0, 0)), (64, (0, 0, 0), "hold")],
        "scythe": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (20, (0, 0, -25)), (24, (0, 0, 115), "snap"),
                   (46, (0, 0, 115), "hold"), (58, (0, 0, 0)), (64, (0, 0, 0), "hold")],
        "spine": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (20, (-3, 0, 0)), (24, (6, 0, 0), "snap"),
                  (46, (6, 0, 0), "hold"), (58, (0, 0, 0)), (64, (0, 0, 0), "hold")]})
    react = twos(60, rot={
        # clicked: nothing for a beat, then the mask turns to you at once and looks up from under the visor; the
        # scythe hand lifts an inch; he holds it, then turns back
        "head": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (11, (-10, 30, 4), "snap"), (38, (-10, 30, 4), "hold"),
                 (50, (0, 0, 0)), (60, (0, 0, 0), "hold")],
        "chest": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (11, (-4, 8, 0), "snap"), (38, (-4, 8, 0), "hold"),
                  (50, (0, 0, 0)), (60, (0, 0, 0), "hold")],
        "upperarm.R": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (11, (-8, 0, 6), "snap"), (38, (-8, 0, 6), "hold"),
                       (50, (0, 0, 0)), (60, (0, 0, 0), "hold")]})
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "hand": "hand.R", "scythe": "scythe"}, carry=["scythe"],
               # close-weave wool: a light breeze with gusts for idle; the cut and the turns do the rest
               # close-weave wool cut as a flag: stiff enough to keep its sweep, a gentle gusting breeze to hold it
               # out, and his cut and turns to move it
               cloth={"cape": Cloth(pin="chest", pin_fn=lambda co: co.z > 1.27, mass=0.25, stiffness=15.0,
                                    bending=8.0, wind=(-4.0, 1.2, 1.5), gust=2.0, air=1.4)},
               clips={"idle": Clip(96, idle, interp="CONSTANT"),
                      "signature": Clip(64, sig, interp="CONSTANT", loop=False),
                      "react": Clip(60, react, interp="CONSTANT", loop=False)})

# ================================================================ NaN: the hunched shawl mound (A)
def nan(m):
    """A squat hunched shawl mound with a bun and a scalloped hem, a round haniwa mask with a startled O mouth,
    two crossed needles whose tips break the outline, a wool swatch hanging from them (cloth) and a yarn ball."""
    half = [(0, 1.34), (0.05, 1.33), (0.075, 1.27), (0.05, 1.21), (0.14, 1.18), (0.21, 1.09), (0.235, 0.96),
            (0.22, 0.86), (0.37, 0.76), (0.47, 0.55), (0.51, 0.30), (0.53, 0.17)] + hem(0.53, 3, 0.13, "scallop")
    side = [(0.04, 1.34), (0.12, 1.30), (0.15, 1.20), (0.20, 1.08), (0.31, 0.95), (0.37, 0.70), (0.37, 0.35),
            (0.35, 0.10), (0.31, 0.0), (-0.31, 0.0), (-0.34, 0.20), (-0.32, 0.45), (-0.24, 0.62), (-0.24, 0.80),
            (-0.29, 0.95), (-0.26, 1.10), (-0.13, 1.21), (-0.04, 1.29)]
    shawl = m.carve(MASS_NAN, mirror_x(half), side, name="shawl", bevel=0.03, smooth=False)
    slice_loops(shawl, MASS_NAN, 2, frange(0.16, 1.30, 0.06))
    textured(shawl, "shawl-knit", knit(seed=3), 1.0, 1.0, uv=(0.0, 0.30, 10))
    # the shawl: a knitted triangle over the hump, held at the neck, its point and scalloped edge loose
    def lerp_pts(pts, z):
        pts = sorted(pts, key=lambda p: p[1])
        for (a, za), (b, zb) in zip(pts, pts[1:]):
            if za <= z <= zb:
                return a + (b - a) * (z - za) / (zb - za)
        raise SystemExit(f"shawl: z {z} outside the outline")
    half_x = [(0.21, 1.09), (0.235, 0.96), (0.22, 0.86), (0.37, 0.76), (0.47, 0.55), (0.51, 0.30)]
    back_y = [(0.20, 1.08), (0.31, 0.95), (0.37, 0.70), (0.37, 0.35)]
    front_y = [(0.24, 1.08), (0.29, 0.95), (0.24, 0.80), (0.24, 0.62), (0.32, 0.45), (0.34, 0.20)]
    rows_s, cols_s = 12, 22

    def shawl_at(u, v, i, j):
        th = math.radians(-65 + 310 * u)          # from the right front, round the back, to the left front
        point = max(0.0, 1 - abs(2 * u - 1) * 1.6)   # 1 at the back centre: the shawl's point
        z = 1.06 - (0.42 + 0.28 * point) * v
        rx, ry = lerp_pts(half_x, z) + 0.035, lerp_pts(back_y, z) + 0.035
        if j == rows_s:
            z -= 0.03 if i % 2 == 0 else 0.0       # scallops
        fy = lerp_pts(front_y, z) + 0.035
        # the carved mound's section is a rounded rectangle, not an oval: follow it with a superellipse
        c, s_ = math.cos(th), math.sin(th)
        sq = lambda t: math.copysign(abs(t) ** 0.25, t)
        return (rx * sq(c), (ry if s_ > 0 else fy) * sq(s_), z)
    sh_ = sheet(m, SHAWL, rows_s, cols_s, shawl_at, node="shawl", name="shawlcloth", uv_repeat=(9, 2))
    textured(sh_, "shawl-cloth-knit", knit(seed=5), 1.0, 1.0)     # the mound's stitch size
    m.carve(MASK, oval(0, 0.97, 0.14, 0.13, 12, pinch=0.15),
            [(-0.335, 0.97), (-0.315, 1.08), (-0.24, 1.11), (-0.24, 0.83), (-0.315, 0.86)], node="head", name="mask")
    eyes(m, 0, 1.0, 0.058, 0.03, (1.0, 1.0, 0.4), "head", tilt=-0.006)
    m.stick(HOLLOW, (0.0, -1, 0.9), (0, 1, 0), 0.024, scale=(0.9, 1.1, 0.4), node="head", name="mouth")
    hands = {}
    for s, lab in ((-1, "L"), (1, "R")):
        sh, el, wr = (s * 0.22, -0.12, 0.78), (s * 0.28, -0.27, 0.63), (s * 0.12, -0.39, 0.60)
        hands[lab] = (sh, el, wr)
        m.tube(MASS_NAN, path([sh, el, wr], 8), [0.065, 0.064, 0.062, 0.06, 0.058, 0.055, 0.052, 0.05],
               name=f"sleeve{lab}")
        m.ball(MASK, (s * 0.12, -0.40 - (0.01 if s > 0 else 0), 0.60), 0.05, scale=(1.1, 0.9, 0.9), sides=6,
               node=f"hand{lab}", name=f"hand{lab}")
    # the needles: each through its hand, crossing above the swatch; tips break the outline
    for s, lab, y in ((-1, "L", -0.40), (1, "R", -0.42)):
        hx, hz = s * 0.12, 0.60
        dx, dz = -s * 0.679, 0.734
        a = (hx - 0.08 * dx, y, hz - 0.08 * dz)
        b = (hx + 0.72 * dx, y, hz + 0.72 * dz)
        m.tube(STEEL, [a, b], [0.022, 0.018], sides=6, node=f"hand{lab}", name=f"needle{lab}")
        m.ball(YELLOW, b, 0.045, sides=6, node=f"hand{lab}", name=f"knob{lab}")
    # the swatch: heavy wool hanging from between the needles, scalloped at the bottom (her edge alphabet)
    rows, cols = 10, 8

    def swatch(u, v, i, j):
        z = 0.585 - 0.40 * v
        if j == rows:
            z += 0.035 * math.sin(math.pi * (i % 2))  - (0.03 if i % 2 == 0 else -0.01)
        return ((u - 0.5) * (0.20 + 0.04 * v), -0.41 - 0.05 * v, z)
    sw = sheet(m, PINK, rows, cols, swatch, node="swatch", name="swatch", uv_repeat=(2, 3))
    textured(sw, "swatch-knit", knit(seed=8, rows=10, cols=7), 2.0, 1.0)
    # the yarn ball on the floor, wound in a darker strand, a loose strand up to the swatch
    m.lathe(PINK, rounded([(0.0, 0.0), (0.12, 0.01), (0.16, 0.14), (0.12, 0.29), (0.0, 0.30)], 1, closed=False),
            loc=(0.6, -0.25, 0), node="yarn", name="yarn")
    for tilt in (35, -50):
        ring = [(0.6 + 0.155 * math.cos(t), -0.25 + 0.155 * math.sin(t) * math.cos(math.radians(tilt)),
                 0.15 + 0.155 * math.sin(t) * math.sin(math.radians(tilt))) for t in
                [2 * math.pi * k / 9 for k in range(10)]]
        m.tube(RED, ring, 0.014, sides=4, node="yarn", name=f"wind{tilt}")
    m.tube(PINK, [(0.55, -0.33, 0.22), (0.40, -0.46, 0.18), (0.22, -0.47, 0.26), (0.08, -0.445, 0.30)], 0.013,
           sides=4, node="yarn", name="strand")

    (shL, elL, wrL), (shR, elR, wrR) = hands["L"], hands["R"]
    bones = [("root", (0, 0, 0), (0, 0, 0.2), None),
             ("spine", (0, 0.04, 0.2), (0, 0.0, 0.78), "root"),
             ("head", (0, -0.02, 0.80), (0, -0.06, 1.28), "spine"),
             ("upperarm.L", shL, elL, "spine"), ("forearm.L", elL, wrL, "upperarm.L"),
             ("hand.L", wrL, (-0.05, -0.41, 0.63), "forearm.L"),
             ("upperarm.R", shR, elR, "spine"), ("forearm.R", elR, wrR, "upperarm.R"),
             ("hand.R", wrR, (0.05, -0.42, 0.63), "forearm.R"),
             ("knit", (0, -0.41, 0.48), (0, -0.41, 0.62), "spine"),
             ("yarn", (0.6, -0.25, 0.02), (0.6, -0.25, 0.3), "root")]

    def needles(t0, t1, period=8, amp=18):
        """Needles always going: the hands work in counter-phase, one click per `period` frames."""
        kl, kr, f, k = [], [], t0, 0
        while f <= t1:
            a = amp if k % 2 else 0
            kl.append((f, (a, 0, 0), "lin")); kr.append((f, (amp - a, 0, 0), "lin"))
            f += period // 2; k += 1
        return kl, kr
    kl, kr = needles(1, 48)
    idle = twos(48, rot={
        "hand.L": [(1, (0, 0, 0))] + kl[1:] + [(48, (0, 0, 0))],
        "hand.R": [(1, (18, 0, 0))] + kr[1:] + [(48, (18, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (12, (0, 0, 6)), (24, (0, 0, 0)), (36, (0, 0, 6)), (48, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (12, (0, 0, -6)), (24, (0, 0, 0)), (36, (0, 0, -6)), (48, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (10, (0, 0, 5), "snap"), (22, (0, 0, 5), "hold"), (26, (3, -6, -3), "snap"),
                 (40, (3, -6, -3), "hold"), (44, (0, 0, 0), "snap"), (48, (0, 0, 0), "hold")],
        "spine": [(1, (0, 0, 0)), (24, (3, 0, 1)), (48, (0, 0, 0))]}, stutter=(9, 27, 41))
    kl2, kr2 = needles(56, 72, period=4, amp=22)
    sig = twos(72, rot={
        # she stops, leans in and touches the world with a needle; her head ticks to an angle that doesn't add
        # up, in jammed steps; then she knits on, faster
        "spine": [(1, (0, 0, 0)), (10, (0, 0, 0), "hold"), (20, (14, 0, 0)), (46, (14, 0, 0), "hold"),
                  (56, (0, 0, 0)), (72, (0, 0, 0), "hold")],
        "upperarm.R": [(1, (0, 0, 0)), (14, (0, 0, 0), "hold"), (24, (-30, 0, 20)), (30, (-48, 0, 32), "snap"),
                       (46, (-48, 0, 32), "hold"), (56, (0, 0, 0)), (72, (0, 0, 0), "hold")],
        "forearm.R": [(1, (0, 0, 0)), (24, (0, 0, -15)), (30, (0, 0, 10), "snap"), (46, (0, 0, 10), "hold"),
                      (56, (0, 0, 0)), (72, (0, 0, 0), "hold")],
        "head": [(1, (0, 0, 0)), (32, (0, 0, 0), "hold"), (34, (0, 0, 8), "snap"), (38, (0, 0, 8), "hold"),
                 (40, (0, 6, 18), "snap"), (44, (0, 2, 12), "snap"), (48, (6, 12, 30), "snap"),
                 (58, (6, 12, 30), "hold"), (62, (0, 0, 0), "snap"), (72, (0, 0, 0), "hold")],
        "hand.L": [(1, (0, 0, 0)), (56, (0, 0, 0), "hold")] + kl2[1:],
        "hand.R": [(1, (0, 0, 0)), (20, (0, 0, 0), "hold"), (28, (-20, 0, 0)), (30, (-35, 0, 0), "snap"),
                   (34, (-15, 0, 0), "out"), (36, (-35, 0, 0), "snap"), (46, (-35, 0, 0), "hold"), (56, (0, 0, 0))]
                  + kr2[1:]}, stutter=(37, 43, 51))
    react = twos(44, rot={
        # startled: everything flies up at once (needles, head, shoulders; the yarn ball hops and rolls), then she settles in fits
        "head": [(1, (0, 0, 0)), (3, (-20, 0, -6), "snap"), (12, (-20, 0, -6), "hold"), (18, (-8, 0, 4)),
                 (24, (-10, 0, -2), "snap"), (34, (0, 0, 0)), (44, (0, 0, 0), "hold")],
        "spine": [(1, (0, 0, 0)), (3, (-10, 0, 0), "snap"), (12, (-10, 0, 0), "hold"), (30, (0, 0, 0)),
                  (44, (0, 0, 0), "hold")],
        "upperarm.L": [(1, (0, 0, 0)), (3, (-45, 0, -25), "snap"), (12, (-45, 0, -25), "hold"), (30, (0, 0, 0)),
                       (44, (0, 0, 0), "hold")],
        "upperarm.R": [(1, (0, 0, 0)), (3, (-45, 0, 25), "snap"), (12, (-45, 0, 25), "hold"), (30, (0, 0, 0)),
                       (44, (0, 0, 0), "hold")],
        "yarn": [(1, (0, 0, 0)), (4, (0, 0, 0), "hold"), (14, (0, 0, -40)), (22, (0, 0, -55), "out"),
                 (44, (0, 0, -55), "hold")]},
        loc={"yarn": [(1, (0, 0, 0)), (4, (0, 0, 0), "hold"), (9, (0, 0.10, 0), "out"), (14, (0, 0, 0), "in"),
                      (18, (0, 0.03, 0), "out"), (22, (0, 0, 0), "in"), (44, (0, 0, 0), "hold")]},
        stutter=(15, 25))
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "handL": "hand.L", "handR": "hand.R", "yarn": "yarn"},
               carry=["yarn", "knit"],
               cloth={"swatch": Cloth(pin="knit", pin_fn=lambda co: co.z > 0.575, mass=0.6, stiffness=8.0,
                                      bending=2.0, air=2.0, collide_rigid=False),
                      "shawl": Cloth(pin="spine", pin_z=1.0, pin_fade=0.18, mass=0.45, stiffness=10.0, bending=1.4,
                                     air=2.2, collide_rigid=False)},
               clips={"idle": Clip(48, idle, interp="CONSTANT"),
                      "signature": Clip(72, sig, interp="CONSTANT", loop=False),
                      "react": Clip(44, react, interp="CONSTANT", loop=False), **probe()})

# ================================================================ the kernel bot: the upright chip (A)
def bot(m):
    """Bolt upright: a chip-shaped shell whose edges are square pins, a pale screen for a mask with sleepy slit eyes
    and a green cursor, square-toothed feet on short square legs, claw hands (the right one cocked: the one
    deliberate exception), the antenna the diagonal."""
    half = [(0, 1.33), (0.27, 1.33), (0.34, 1.26)]
    for z in (1.13, 0.97, 0.81):
        half += [(0.34, z + 0.05), (0.43, z + 0.05), (0.43, z - 0.02), (0.34, z - 0.02)]
    half += [(0.34, 0.39), (0.29, 0.32), (0.0, 0.32)]
    side = [(-0.27, 1.31), (-0.22, 1.35), (0.22, 1.35), (0.27, 1.29), (0.27, 0.38), (0.22, 0.32), (-0.24, 0.32),
            (-0.29, 0.38), (-0.29, 1.23)]
    shell = m.carve(MASS_BOT, mirror_x(half), side, node="shell", name="shell", bevel=0.02, smooth=False)
    uv_cube(shell, 1.3)                              # panels about a third of the shell tall: the grid stays quiet
    textured(shell, "shell-panels", panels(seed=4), 2.0, 0.7)
    m.slab(MASK, rounded([(-0.24, 1.21), (0.24, 1.21), (0.25, 0.71), (-0.25, 0.71)], 2), 0.05, loc=(0, -0.29, 0),
           node="shell", name="screen", bevel=0.01)
    for s_, dz in ((-1, 0.0), (1, 0.02)):
        m.box(HOLLOW, (s_ * 0.095, -0.315, 1.01 + dz), (0.11, 0.02, 0.04), node="shell", name=f"slit{s_}")
    m.box(HOLLOW, (0.02, -0.31, 0.83), (0.13, 0.02, 0.04), node="shell", name="slot")
    m.box(GREEN, (0.02, -0.318, 0.83), (0.11, 0.02, 0.028), glow=True, node="cursor", name="cursor")
    m.box(HOLLOW, (0.02, -0.305, 0.83), (0.10, 0.01, 0.02), node="cursor", name="cursor-back")
    legs = {}
    for s_, lab in ((-1, "L"), (1, "R")):
        hip, kn, an = (s_ * 0.13, 0.0, 0.42), (s_ * 0.15, -0.04, 0.22), (s_ * 0.14, 0.0, 0.06)
        legs[lab] = (hip, kn, an)
        m.tube(MASS_BOT, path([hip, kn, an], 7), 0.05, sides=4, name=f"leg{lab}")
        m.box(MASS_BOT, (s_ * 0.14, -0.04, 0.03), (0.17, 0.24, 0.06), node=f"foot{lab}", name=f"foot{lab}")
        for k in (-1, 0, 1):
            m.box(MASS_BOT, (s_ * 0.14 + k * 0.055, -0.175, 0.02), (0.035, 0.05, 0.04), node=f"foot{lab}",
                  name=f"toe{lab}{k}")
    arms = {"L": ((-0.30, 0.0, 0.63), (-0.48, -0.06, 0.53), (-0.50, -0.12, 0.37)),
            "R": ((0.30, 0.0, 0.63), (0.50, -0.06, 0.61), (0.56, -0.12, 0.75))}
    for lab, (sh, el, wr) in arms.items():
        m.tube(MASS_BOT, path([sh, el, wr], 7), [0.05, 0.048, 0.046, 0.044, 0.042, 0.041, 0.04], sides=6,
               name=f"arm{lab}")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, -0.08), (0.0, -0.04), (-0.05, -0.08)], 0.05,
           loc=(-0.50, -0.12, 0.38), node="clawL", name="clawL")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, 0.08), (0.0, 0.04), (-0.05, 0.08)], 0.05,
           loc=(0.56, -0.12, 0.74), node="clawR", name="clawR")
    a0, a1, a2 = (0.14, 0.0, 1.30), (0.36, 0.02, 1.57), (0.58, 0.04, 1.73)
    m.tube(STEEL, path([a0, a1, a2], 8), [0.026, 0.025, 0.023, 0.021, 0.019, 0.017, 0.016, 0.015], sides=6,
           name="antenna")
    m.ball(STEEL, (0.59, 0.04, 1.74), 0.03, sides=6, node="bead", name="collar")
    m.ball(GREEN, (0.61, 0.04, 1.76), 0.05, glow=True, sides=6, node="bead", name="bead")

    bones = [("root", (0, 0, 0), (0, 0, 0.2), None),
             ("hips", (0, 0, 0.2), (0, 0, 0.42), "root"),
             ("chest", (0, 0, 0.42), (0, 0, 1.3), "hips"),
             ("cursor", (0.02, -0.31, 0.80), (0.02, -0.31, 0.86), "chest"),
             ("ant1", a0, a1, "chest"), ("ant2", a1, a2, "ant1")]
    for lab in ("L", "R"):
        hip, kn, an = legs[lab]
        bones += [(f"thigh.{lab}", hip, kn, "hips"), (f"shin.{lab}", kn, an, f"thigh.{lab}"),
                  (f"foot.{lab}", an, (an[0], -0.16, 0.04), f"shin.{lab}")]
        sh, el, wr = arms[lab]
        tip = (wr[0], wr[1] - 0.02, wr[2] + (0.06 if lab == "R" else -0.06))
        bones += [(f"upperarm.{lab}", sh, el, "chest"), (f"forearm.{lab}", el, wr, f"upperarm.{lab}"),
                  (f"hand.{lab}", wr, tip, f"forearm.{lab}")]

    def tick(length, beat=12, amp=10):
        """The metronome: the antenna swings linearly from side to side, one beat per `beat` frames."""
        ks, f, k = [], 1, 0
        while f <= length:
            ks.append((f, (0, 0, amp if k % 2 == 0 else -amp), "lin")); f += beat; k += 1
        if ks[-1][0] != length:
            ks.append((length, (0, 0, amp), "lin"))
        return ks

    def blink(length, beat=12):
        ks, f, k = [], 1, 0
        while f <= length:
            ks.append((f, (0, 0, 0 if k % 2 == 0 else -0.03), "hold")); f += beat; k += 1
        return ks + [(length, (0, 0, 0), "hold")]
    idle = twos(48, rot={"ant1": tick(49, amp=20)[:-1] + [(48, (0, 0, 20), "lin")]}, loc={"cursor": blink(48)})
    def beats(poses, length=48, beat=12, snap=2):
        """Metronomic: each pose arrives in `snap` frames, linearly, on its beat, and holds to the next beat."""
        ks = [(1, poses[-1])]
        for k, p in enumerate(poses):
            f = 1 + k * beat
            ks += [(f + snap, p, "lin"), (f + beat - 1, p, "hold")]
        return ks[:1] + [k for k in ks[1:] if k[0] <= length]
    # signature: the same four beats, exact, forever: hammer, goose-step, hammer, goose-step
    up, down = (0, 0, 0), (-60, 0, 0)
    sig = twos(48, rot={
        "ant1": tick(49, amp=20)[:-1] + [(48, (0, 0, 20), "lin")],
        "upperarm.R": beats([down, up, down, up]),
        "forearm.R": beats([(-40, 0, 0), (0, 0, 0), (-40, 0, 0), (0, 0, 0)]),
        "thigh.L": beats([(0, 0, 0), (-70, 0, 0), (0, 0, 0), (0, 0, 0)]),
        "thigh.R": beats([(0, 0, 0), (0, 0, 0), (0, 0, 0), (-70, 0, 0)])},
        loc={"cursor": blink(48)})
    # react: it halts mid-beat, then salutes, exactly, for exactly two bars, and resumes
    react = twos(48, rot={
        "ant1": [(1, (0, 0, 20)), (8, (0, 0, 20), "hold"), (10, (0, 0, 0), "lin"), (34, (0, 0, 0), "hold"),
                 (36, (0, 0, 20), "lin"), (48, (0, 0, 20), "hold")],
        "upperarm.R": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (10, (55, 0, 0), "lin"), (34, (55, 0, 0), "hold"),
                       (36, (0, 0, 0), "lin"), (48, (0, 0, 0), "hold")],
        "forearm.R": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (10, (45, 0, 0), "lin"), (34, (45, 0, 0), "hold"),
                      (36, (0, 0, 0), "lin"), (48, (0, 0, 0), "hold")],
        "chest": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (10, (-5, 0, 0), "lin"), (34, (-5, 0, 0), "hold"),
                  (36, (0, 0, 0), "lin"), (48, (0, 0, 0), "hold")]},
        loc={"cursor": [(1, (0, 0, 0)), (8, (0, 0, 0), "hold"), (10, (0, 0, -0.03), "hold"),
                        (34, (0, 0, -0.03), "hold"), (36, (0, 0, 0), "hold"), (48, (0, 0, 0), "hold")]})
    return Rig(bones=bones, deform=["body"],
               rigid={"shell": "chest", "cursor": "cursor", "footL": "foot.L", "footR": "foot.R",
                      "clawL": "hand.L", "clawR": "hand.R", "bead": "ant2"}, carry=["cursor"],
               clips={"idle": Clip(48, idle, interp="CONSTANT"),
                      "signature": Clip(48, sig, interp="CONSTANT"),
                      "react": Clip(48, react, interp="CONSTANT", loop=False), **probe()})

# ================================================================ COW: the standing barrel (A), and its copy
def cow_head(m, cx, dz):
    """The head, turned to the viewer: horns curl out of the outline, one up and one down; a long pale shield mask."""
    hf = [(cx + dx, z + dz) for dx, z in (
        (0.0, 1.18), (0.10, 1.18), (0.14, 1.17), (0.18, 1.20), (0.21, 1.25), (0.23, 1.33), (0.27, 1.27),
        (0.25, 1.17), (0.19, 1.11), (0.14, 1.08), (0.24, 1.05), (0.25, 1.00), (0.14, 1.00), (0.12, 0.88),
        (0.08, 0.77), (0.0, 0.75), (-0.08, 0.77), (-0.12, 0.88), (-0.14, 1.02), (-0.19, 1.04), (-0.23, 1.00),
        (-0.24, 0.94), (-0.28, 0.97), (-0.29, 1.05), (-0.25, 1.13), (-0.18, 1.17), (-0.10, 1.18))]
    hs = [(y, z + dz) for y, z in ((-0.12, 1.36), (0.02, 1.36), (0.08, 1.05), (0.04, 0.85), (-0.12, 0.74),
                                   (-0.28, 0.76), (-0.31, 0.90), (-0.27, 1.10), (-0.16, 1.18))]
    hd = m.carve(MASS_COW, hf, hs, node="head", name="head", smooth=False)
    uv_cube(hd, 0.9)                      # the barrel's hide, at about the barrel's scale, so the head is the same stuff
    gv, gh = proc.pattern("grain", size=96, scale=5.0, seed=6)
    textured(hd, "cow-head-hide", (0.85 + 0.15 * gv, gh), 1.5, 0.8)
    mf = rounded([(cx + dx, z + dz) for dx, z in ((-0.09, 1.12), (0.09, 1.12), (0.07, 0.94), (0.11, 0.82),
                                                  (0.07, 0.76), (-0.07, 0.76), (-0.11, 0.82), (-0.07, 0.94))], 1)
    ms = [(y, z + dz) for y, z in ((-0.35, 0.80), (-0.34, 0.98), (-0.31, 1.13), (-0.25, 1.13), (-0.27, 0.77),
                                   (-0.33, 0.77))]
    m.carve(MASK, mf, ms, node="head", name="mask")
    eyes(m, cx, 1.03 + dz, 0.05, 0.028, (1.5, 0.6, 0.4), "head", tilt=0.01)
    eyes(m, cx, 0.82 + dz, 0.045, 0.02, (1.0, 1.2, 0.4), "head", name="nostril")


def cow(m):
    """A low horizontal barrel carved with four legs, pale spots like copies of its shield mask, one horn up and one
    down, the tail rising as the diagonal into a cut brush; and, hidden inside it, its copy: a second cut-out
    shadow that only comes out when it is touched."""
    front = rounded([(-0.58, 0.95), (-0.30, 0.90), (-0.05, 0.86), (0.20, 0.90), (0.42, 0.98), (0.53, 0.90),
                     (0.53, 0.62), (0.47, 0.42), (0.45, 0.0), (0.28, 0.0), (0.28, 0.36), (-0.32, 0.36),
                     (-0.36, 0.0), (-0.53, 0.0), (-0.60, 0.42), (-0.66, 0.70), (-0.64, 0.88)], 1)
    side = [(0.0, 0.99), (0.22, 0.93), (0.30, 0.70), (0.26, 0.45), (0.24, 0.38), (0.24, 0.0), (0.10, 0.0),
            (0.10, 0.36), (-0.10, 0.36), (-0.10, 0.0), (-0.24, 0.0), (-0.24, 0.38), (-0.26, 0.45), (-0.30, 0.70),
            (-0.22, 0.93)]
    barrel = m.carve(MASS_COW, front, side, name="barrel", bevel=0.03, smooth=False)
    slice_loops(barrel, MASS_COW, 0, frange(-0.62, 0.50, 0.07))
    slice_loops(barrel, MASS_COW, 2, frange(0.06, 0.34, 0.07))
    gv, gh = proc.pattern("grain", size=96, scale=5.0, seed=6)
    textured(barrel, "cow-hide", (0.85 + 0.15 * gv, gh), 1.5, 0.8, uv=(0.0, 1.0, 4))
    for (x, z, r, sx) in ((-0.38, 0.68, 0.12, 1.3), (0.04, 0.58, 0.09, 1.1), (0.30, 0.76, 0.08, 1.0)):
        m.stick(MASK, (x, -1, z), (0, 1, 0), r, scale=(sx, 1.0, 0.3), sides=8, name=f"spot{x}")
    m.stick(MASK, (-0.12, 0.0, 2), (0, 0, -1), 0.12, scale=(1.4, 1.0, 0.3), sides=8, name="spot-top")
    m.stick(MASK, (-0.2, 1, 0.62), (0, -1, 0), 0.11, scale=(1.2, 1.0, 0.3), sides=8, name="spot-back")
    m.lathe(PINK, [(0.0, 0.25), (0.08, 0.27), (0.09, 0.34), (0.06, 0.40)], loc=(-0.14, 0.04, 0), sides=6,
            name="udder")
    cow_head(m, 0.56, 0.0)
    t0, t1, t2, t3 = (-0.60, 0.05, 0.84), (-0.70, 0.05, 0.98), (-0.77, 0.05, 1.14), (-0.76, 0.05, 1.27)
    m.tube(MASS_COW, path([t0, t1, t2, t3], 8), [0.03, 0.028, 0.026, 0.024, 0.022, 0.021, 0.02, 0.018], sides=6,
           name="tail")
    tuft = [(-0.76, 1.23), (-0.715, 1.29), (-0.70, 1.40), (-0.735, 1.36), (-0.75, 1.44), (-0.77, 1.37),
            (-0.80, 1.41), (-0.80, 1.33), (-0.80, 1.28)]
    m.slab(MASS_COW, tuft, 0.06, loc=(0, 0.05, 0), node="tuft", name="tuft")
    # the copy: the same drawing cut again, thin, kept inside the barrel until something touches it
    # (shrunk a little toward the barrel's middle, so no edge of it shows past the bevelled barrel at rest)
    m.slab(COPY, [(-0.05 + (x + 0.05) * 0.92, 0.5 + (z - 0.5) * 0.92) for x, z in front], 0.03, loc=(0, 0.17, 0),
           node="copy", name="copy")

    bones = [("root", (0, 0, 0), (0, 0, 0.25), None),
             ("hips", (-0.55, 0, 0.62), (-0.05, 0, 0.64), "root"),
             ("chest", (-0.05, 0, 0.64), (0.40, 0, 0.70), "hips"),
             ("neck", (0.40, 0, 0.70), (0.52, -0.03, 0.85), "chest"),
             ("head", (0.52, -0.05, 0.88), (0.56, -0.12, 1.12), "neck"),
             ("tail1", t0, t1, "hips"), ("tail2", t1, t2, "tail1"), ("tail3", t2, t3, "tail2"),
             ("copy", (0, 0.17, 0.30), (0, 0.17, 0.60), "root")]
    for lab, x, y, par in (("FL", 0.37, 0.17, "chest"), ("FR", 0.37, -0.17, "chest"),
                           ("BL", -0.44, 0.17, "hips"), ("BR", -0.44, -0.17, "hips")):
        bones += [(f"leg.{lab}", (x, y, 0.50), (x, y, 0.22), par), (f"shin.{lab}", (x, y, 0.22), (x, y, 0.03),
                                                                   f"leg.{lab}")]
    idle = twos(96, rot={
        # chewing, nothing else: the head grinds slowly side to side, the tail swings late
        "neck": [(1, (0, 0, 0)), (24, (0, 5, 0)), (48, (0, 0, 0)), (72, (0, -4, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (12, (0, 5, 0)), (24, (0, -3, 0)), (36, (0, 5, 0)), (48, (0, -3, 0)),
                 (60, (0, 5, 0)), (72, (0, -3, 0)), (84, (0, 5, 0)), (96, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (30, (0, 0, 18)), (60, (0, 0, -12)), (96, (0, 0, 0))],
        "tail2": [(1, (0, 0, -6)), (36, (0, 0, 14)), (68, (0, 0, -14)), (96, (0, 0, -6))],
        "tail3": [(1, (0, 0, -10)), (42, (0, 0, 18)), (76, (0, 0, -16)), (96, (0, 0, -10))]})
    copy_out = (-0.42, 0.18, -0.28)        # bone-local: world (-0.42, +0.28, +0.18), behind, back and up
    sig = twos(96, rot={
        # nothing changes for a long beat; then the copy steps out of her like a second shadow, and she turns,
        # slowly, to look at it; both stay
        "neck": [(1, (0, 0, 0)), (40, (0, 0, 0), "hold"), (64, (0, 28, 6)), (96, (0, 28, 6), "hold")],
        "head": [(1, (0, 0, 0)), (44, (0, 0, 0), "hold"), (70, (0, 15, 0)), (96, (0, 15, 0), "hold")],
        "tail1": [(1, (0, 0, 0)), (30, (0, 0, 0), "hold"), (34, (0, 0, 10), "out"), (48, (0, 0, -8)),
                  (80, (0, 0, 0)), (96, (0, 0, 0), "hold")]},
        loc={"copy": [(1, (0, 0, 0)), (24, (0, 0, 0), "hold"), (48, copy_out, "out"), (96, copy_out, "hold")]})
    react = twos(64, rot={
        # touched: a lag; then the picture slips like a double exposure (the copy jolts out and back, twice);
        # she turns her head to you slowly and flicks her tail once
        "neck": [(1, (0, 0, 0)), (12, (0, 0, 0), "hold"), (36, (0, -20, 0)), (52, (0, -20, 0), "hold"),
                 (64, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (14, (0, 0, 0), "hold"), (36, (-14, 0, 0)), (52, (-14, 0, 0), "hold"),
                 (64, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (22, (0, 0, 0), "hold"), (28, (0, 0, 25), "out"), (40, (0, 0, -10)),
                  (56, (0, 0, 0)), (64, (0, 0, 0), "hold")],
        "tail2": [(1, (0, 0, 0)), (24, (0, 0, 0), "hold"), (30, (0, 0, 20), "out"), (44, (0, 0, -12)),
                  (60, (0, 0, 0)), (64, (0, 0, 0), "hold")]},
        loc={"copy": [(1, (0, 0, 0)), (10, (0, 0, 0), "hold"), (14, (-0.26, 0.11, -0.18), "snap"),
                      (20, (-0.26, 0.11, -0.18), "hold"), (22, (0, 0, 0), "snap"), (26, (0, 0, 0), "hold"),
                      (28, (-0.14, 0.06, -0.12), "snap"), (32, (-0.14, 0.06, -0.12), "hold"), (34, (0, 0, 0), "snap"),
                      (64, (0, 0, 0), "hold")]})
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "tuft": "tail3", "copy": "copy"}, carry=["copy"],
               clips={"idle": Clip(96, idle, interp="CONSTANT"),
                      "signature": Clip(96, sig, interp="CONSTANT", loop=False),
                      "react": Clip(64, react, interp="CONSTANT", loop=False), **probe()})


patch_strip_view()
rig.main("cloak", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})
