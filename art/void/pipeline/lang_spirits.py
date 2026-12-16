"""Forest spirits (round 6/7): the Void's residents as woodland spirits and fungi.

Every resident is a mushroom-spirit: a soft stalk body that grows out of a root-like base (roots, never feet), under
a cap or hood WIDER than the body (the fly agaric's proportion), with a kodama face of three holes (two eyes and a
mouth, nothing else) and one logarithmic spiral somewhere (the nautilus): a fiddlehead on a scythe, a curled hood
tip, a hair bun, a yarn wrap, an antenna, horns, a tail. Fuzz is never all over: a few spikes on one edge only (the
soot sprite's outline, Haeckel's spines). What varies per member is the cap's shape (a peaked chauffeur agaric, a
drooping inkcap bell, a rolled bonnet, an upturned funnel, a square shelf, a bracket, a wide spotted dome) and where
the spiral sits.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *
from mathutils import Vector

TAU = 2 * math.pi


# ---------------------------------------------------------------- the language's helpers
def coil(m, c, base, up, side, r0, turns=1.5, k=0.4, stem=0.0, thick=(0.04, 0.015), per_turn=9, sides=6,
         node="body", glow=False, name="coil"):
    """A nautilus spiral (logarithmic: the radius shrinks by k per turn) growing out of `base`: a straight stem along
    `up`, then a curl that starts tangent to the stem and winds in toward `side` (a fiddlehead)."""
    up, side = Vector(up).normalized(), Vector(side).normalized()
    assert abs(up.dot(side)) < 1e-3, f"coil {name}: up and side must be perpendicular"
    base = Vector(base)
    top = base + up * stem
    ctr = top + side * r0
    pts = [base] if stem > 0 else []
    n = max(4, int(turns * per_turn))
    for i in range(n + 1):
        t = TAU * turns * i / n
        r = r0 * k ** (t / TAU)
        pts.append(ctr + (-side * math.cos(t) + up * math.sin(t)) * r)
    radii = [thick[0] + (thick[1] - thick[0]) * i / (len(pts) - 1) for i in range(len(pts))]
    return m.tube(c, [tuple(p) for p in pts], radii, sides=sides, node=node, glow=glow, name=name)


def wrap(m, c, ctr, R, turns=2.2, th0=1.25, th1=0.12, thick=0.022, node="body", name="wrap"):
    """A spiral of yarn wound on a ball's front face (centred on the -y pole), riding just on its surface."""
    pts = []
    n = int(turns * 9)
    for i in range(n + 1):
        s = i / n
        th, ph = th0 + (th1 - th0) * s, TAU * turns * s
        pts.append((ctr[0] + R * math.sin(th) * math.cos(ph), ctr[1] - R * math.cos(th),
                    ctr[2] + R * math.sin(th) * math.sin(ph)))
    return m.tube(c, pts, [thick] * len(pts), sides=4, node=node, name=name)


def roots(m, c, ctr, angles, r_in, r_out, z_in, thick, node="body", tip=None, name="root"):
    """The root base: tapering roots that leave the body low down and spread over the ground. tip: a colour for a
    dark dab at each root end (the cow's hooves)."""
    cx, cy = ctr
    for i, a in enumerate(angles):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        rm = r_in + (r_out - r_in) * 0.45
        pts = [(cx + r_in * ca, cy + r_in * sa, z_in), (cx + rm * ca, cy + rm * sa, max(z_in * 0.35, thick * 0.8)),
               (cx + r_out * ca, cy + r_out * sa, thick * 0.45)]
        m.tube(c, pts, [thick, thick * 0.78, thick * 0.32], sides=5, node=node, name=f"{name}{i}")
        if tip:
            m.ball(tip, (cx + r_out * ca, cy + r_out * sa, thick * 0.55), thick * 0.62, scale=(1.2, 1.2, 0.8),
                   node=node, sides=6, name=f"{name}{i}-tip")


def spike(m, c, at, d, length, r, node="body", name="spike"):
    """One spine (soot-sprite fuzz, Haeckel's radial spines): a cone along d."""
    at, d = Vector(at), Vector(d).normalized()
    m.tube(c, [tuple(at), tuple(at + d * length * 0.55), tuple(at + d * length)], [r, r * 0.62, 0.014], sides=4,
           node=node, name=name)


def turn(p, rot, about):
    """A point turned like a part placed with rot (degrees, XYZ Euler) about a point."""
    from mathutils import Euler
    a = Vector(about)
    return tuple(Euler([math.radians(v) for v in rot]).to_matrix() @ (Vector(p) - a) + a)


def kodama(m, x, z, gap, r, drop, c=HOLLOW, glow=False, node="body", mouth_dx=0.012, mouth=0.8):
    """The kodama face: two eye holes and one mouth hole, dropped onto the front surface. Tall ovals, the mouth a
    touch off-centre."""
    for s, nm in ((-1, "eyeL"), (1, "eyeR")):
        m.stick(c, (x + s * gap, -3, z), (0, 1, 0), r, scale=(0.8, 1.2, 1), disc=True, glow=glow, node=node, name=nm)
    m.stick(c, (x + mouth_dx, -3, z - drop), (0, 1, 0), r * mouth, scale=(1.0, 1.15, 1), disc=True, glow=glow,
            node=node, name="mouth")


# ---------------------------------------------------------------- reaper
def reaper(m):
    """A: the chauffeur agaric. A dark stalk in a cape (the fly agaric's ring), under a flat-crowned wide cap with a
    peak; the scythe's snath ends in a fiddlehead and its blade sweeps over the cap."""
    robe = rounded([(0.32, 0.0), (0.25, 0.07), (0.21, 0.2), (0.23, 0.5), (0.21, 0.82), (0.17, 1.1), (0.15, 1.3),
                    (0.13, 1.44), (0.0, 1.46)], 1, closed=False)
    m.lathe(ROBE, robe, oval=(1.0, 0.9), name="robe")
    roots(m, ROBE, (0, 0), [-120, -38, 30, 105, 170], 0.18, 0.46, 0.15, 0.065)
    # the cape: the agaric's ring, hanging from the collar, ragged at the hem
    m.lathe(INK, [(0.13, 1.13), (0.22, 1.1), (0.33, 0.98), (0.36, 0.92), (0.31, 0.93), (0.2, 1.02), (0.12, 1.05)],
            oval=(1.0, 0.9), name="cape")
    for i, a in enumerate((-150, -95, -30, 40, 120)):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        spike(m, INK, (0.32 * ca, 0.29 * sa, 0.935), (ca, sa, -1.3), 0.11 + 0.03 * (i % 2), 0.045, name=f"hem{i}")
    # face: a pale mask with three holes; the eyes glow
    m.stick(BONE, (0, -3, 1.24), (0, 1, 0), 0.1, scale=(0.95, 1.15, 1), disc=True, name="mask")
    m.stick(AMBER, (-0.04, -3, 1.27), (0, 1, 0), 0.026, scale=(0.8, 1.2, 1), disc=True, glow=True, name="eyeL")
    m.stick(AMBER, (0.04, -3, 1.27), (0, 1, 0), 0.026, scale=(0.8, 1.2, 1), disc=True, glow=True, name="eyeR")
    m.stick(HOLLOW, (0.01, -3, 1.185), (0, 1, 0), 0.022, scale=(1.0, 1.2, 1), disc=True, name="mouth")
    # the chauffeur cap: a wide flat-crowned agaric, tipped, with a peak and a lit badge
    cap = rounded([(0.12, 1.38), (0.4, 1.4), (0.52, 1.44), (0.54, 1.49), (0.47, 1.56), (0.42, 1.62), (0.0, 1.63)], 1,
                  closed=False)
    m.lathe(INK, cap, oval=(1.0, 0.92), rot=(0, 5, 0), about=(0, 0, 1.45), sides=10, name="cap")
    m.slab(INK, rounded([(-0.27, 0.0), (-0.2, 0.1), (0.0, 0.16), (0.2, 0.1), (0.27, 0.0)], 1), 0.045,
           loc=(0, -0.44, 1.45), rot=(112, 0, 0), name="peak")
    m.stick(AMBER, (-0.02, -3, 1.53), (0, 1, 0), 0.04, disc=True, glow=True, name="badge")
    # arms: the right one holds the scythe out at the side
    m.tube(ROBE, [(0.15, -0.02, 0.92), (0.36, -0.1, 0.88), (0.56, -0.12, 0.86)], [0.065, 0.058, 0.05], name="armR")
    m.ball(BONE, (0.6, -0.12, 0.86), 0.065, name="handR")
    m.tube(ROBE, [(-0.15, 0.0, 0.92), (-0.33, -0.06, 0.8), (-0.35, -0.1, 0.63)], [0.065, 0.055, 0.045], name="armL")
    m.ball(BONE, (-0.35, -0.11, 0.6), 0.055, name="handL")
    # the scythe: a crooked twig snath, a fiddlehead at its top, the blade sweeping over the cap
    m.tube(WOOD, [(0.63, -0.12, 0.06), (0.6, -0.12, 0.6), (0.63, -0.12, 1.25), (0.6, -0.12, 1.84)], 0.032, sides=6,
           node="scythe", name="snath")
    coil(m, WOOD, (0.6, -0.12, 1.83), (0, 0, 1), (1, 0, 0), 0.085, turns=1.4, thick=(0.034, 0.014), node="scythe",
         name="fiddle")
    blade = rounded([(0.63, 1.84), (0.45, 1.91), (0.2, 1.91), (-0.05, 1.83), (-0.24, 1.69), (-0.03, 1.76),
                     (0.2, 1.81), (0.42, 1.8), (0.62, 1.74)], 1)
    m.slab(STEEL, blade, 0.026, loc=(0, -0.12, 0), node="scythe", name="blade")
    m.pivot("scythe", (0.6, -0.12, 0.86))


def reaper__b(m):
    """B: the inkcap. A tall drooping bell hood (shaggy ink cap) whose tip curls into a spiral; the hem drips ink;
    the face is a dark opening under a peak; the scythe hangs off to the other side, blade turned out."""
    stalk = rounded([(0.3, 0.0), (0.23, 0.07), (0.17, 0.22), (0.15, 0.5), (0.17, 0.8), (0.15, 1.0), (0.0, 1.02)], 1,
                    closed=False)
    m.lathe(INK, stalk, name="stalk")
    roots(m, INK, (0, 0), [-140, -60, 15, 95], 0.15, 0.44, 0.14, 0.06)
    bell = rounded([(0.12, 0.88), (0.34, 0.86), (0.39, 0.9), (0.37, 1.15), (0.31, 1.4), (0.21, 1.6), (0.11, 1.73),
                    (0.05, 1.78)], 1, closed=False)
    m.lathe(ROBE, bell, oval=(1.0, 0.95), name="bell")
    coil(m, ROBE, (0.0, 0.0, 1.74), (0, 0, 1), (1, 0, 0), 0.1, turns=1.5, stem=0.06, thick=(0.055, 0.018),
         name="curl")
    # drips of ink off the hem, and a few shaggy scales: fuzz on the edges only
    for i, (a, ln) in enumerate(((-160, 0.2), (-110, 0.13), (-20, 0.17), (35, 0.11), (100, 0.19), (150, 0.12))):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        m.tube(INK, [(0.35 * ca, 0.33 * sa, 0.93), (0.375 * ca, 0.355 * sa, 0.88 - ln * 0.4),
                     (0.37 * ca, 0.35 * sa, 0.88 - ln)], [0.04, 0.03, 0.0], sides=5, name=f"drip{i}")
    for i, (a, z) in enumerate(((-150, 1.32), (160, 1.5), (20, 1.38), (110, 1.25), (60, 1.55))):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        r = 0.33 if z < 1.4 else 0.24
        spike(m, ROBE, (r * ca * 0.95, r * sa * 0.9, z), (ca, sa, -0.7), 0.11, 0.035, name=f"scale{i}")
    # face: a dark opening under a peak, three lit holes
    m.stick(HOLLOW, (0, -3, 1.12), (0, 1, 0), 0.17, scale=(1.0, 1.25, 1), disc=True, name="opening")
    m.stick(AMBER, (-0.065, -3, 1.17), (0, 1, 0), 0.034, scale=(0.8, 1.2, 1), disc=True, glow=True, name="eyeL")
    m.stick(AMBER, (0.065, -3, 1.17), (0, 1, 0), 0.034, scale=(0.8, 1.2, 1), disc=True, glow=True, name="eyeR")
    m.stick(AMBER, (0.015, -3, 1.04), (0, 1, 0), 0.026, scale=(1.0, 1.2, 1), disc=True, glow=True, name="mouth")
    m.slab(INK, rounded([(-0.22, 0.0), (-0.16, 0.09), (0.0, 0.13), (0.16, 0.09), (0.22, 0.0)], 1), 0.03,
           loc=(0, -0.3, 1.33), rot=(105, 0, 0), name="peak")
    # arms from under the bell; the left hand holds the snath
    m.tube(INK, [(-0.12, -0.02, 0.76), (-0.32, -0.08, 0.74), (-0.48, -0.1, 0.72)], [0.055, 0.05, 0.045], name="armL")
    m.ball(BONE, (-0.52, -0.1, 0.72), 0.06, name="handL")
    m.tube(INK, [(0.12, -0.02, 0.76), (0.28, -0.06, 0.62), (0.29, -0.1, 0.5)], [0.055, 0.05, 0.042], name="armR")
    m.ball(BONE, (0.29, -0.11, 0.47), 0.05, name="handR")
    m.tube(WOOD, [(-0.57, -0.1, 0.07), (-0.53, -0.1, 0.7), (-0.5, -0.1, 1.2), (-0.47, -0.1, 1.68)], 0.03, sides=6,
           node="scythe", name="snath")
    blade = rounded([(-0.45, 1.7), (-0.6, 1.73), (-0.74, 1.65), (-0.83, 1.48), (-0.84, 1.3), (-0.77, 1.45),
                     (-0.66, 1.58), (-0.5, 1.6)], 1)
    m.slab(STEEL, blade, 0.026, loc=(0, -0.1, 0), node="scythe", name="blade")
    m.pivot("scythe", (-0.52, -0.1, 0.72))


# ---------------------------------------------------------------- nan
def nan(m):
    """A: the bonnet. A plump stalk in a shawl (the agaric's ring), a rolled-brim bonnet wider than her, a spiral
    bun on top; she knits in front of her, the yarn running down to a spiral-wound ball at her side."""
    body = rounded([(0.4, 0.0), (0.36, 0.06), (0.41, 0.22), (0.42, 0.4), (0.34, 0.6), (0.22, 0.8),
                    (0.2, 1.08), (0.15, 1.2), (0.0, 1.22)], 1, closed=False)
    m.lathe(SKIN, body, oval=(1.0, 0.9), name="body")
    roots(m, SKIN, (0, 0), [-150, -70, 60, 125], 0.26, 0.56, 0.15, 0.065)
    m.lathe(VIOLET, [(0.2, 0.86), (0.3, 0.82), (0.41, 0.7), (0.43, 0.65), (0.37, 0.66), (0.27, 0.74), (0.19, 0.78)],
            oval=(1.0, 0.92), name="shawl")
    kodama(m, 0.0, 1.0, 0.07, 0.03, 0.085)
    bonnet = rounded([(0.15, 1.06), (0.36, 1.05), (0.44, 1.08), (0.46, 1.14), (0.41, 1.26), (0.3, 1.38), (0.16, 1.45),
                      (0.0, 1.47)], 1, closed=False)
    m.lathe(PINK, bonnet, oval=(1.0, 0.94), rot=(-6, -7, 0), about=(0, 0, 1.1), name="bonnet")
    coil(m, HAIR, (0.07, 0.04, 1.42), (0, 0, 1), (1, 0, 0), 0.09, turns=1.6, stem=0.05, thick=(0.05, 0.02),
         sides=5, name="bun")
    # arms out of the shawl to the hands in front
    for s, nm in ((-1, "L"), (1, "R")):
        m.tube(SKIN, [(s * 0.27, -0.08, 0.64), (s * 0.33, -0.3, 0.58), (s * 0.15, -0.44, 0.56)], [0.06, 0.055, 0.05],
               name=f"arm{nm}")
        m.ball(SKIN, (s * 0.13, -0.45, 0.56), 0.055, sides=6, name=f"hand{nm}")
    # the knitting: two needles crossed, the swatch hanging from them
    m.tube(STEEL, [(-0.13, -0.45, 0.56), (0.17, -0.5, 0.86)], 0.022, sides=5, node="knit", name="needle1")
    m.tube(STEEL, [(0.13, -0.45, 0.56), (-0.18, -0.51, 0.83)], 0.022, sides=5, node="knit", name="needle2")
    m.ball(PINK, (0.17, -0.5, 0.86), 0.035, sides=6, node="knit", name="knob1")
    m.ball(PINK, (-0.18, -0.51, 0.83), 0.035, sides=6, node="knit", name="knob2")
    m.slab(AMBER, rounded([(-0.11, 0.61), (0.11, 0.63), (0.12, 0.46), (0.06, 0.42), (0.0, 0.45), (-0.06, 0.41),
                           (-0.11, 0.45)], 1), 0.04, loc=(0, -0.47, 0), node="knit", name="swatch")
    m.pivot("knit", (0, -0.45, 0.56))
    # the yarn ball at her side, a spiral wound on its face, its strand running up to the swatch
    m.ball(AMBER, (0.52, -0.16, 0.19), 0.19, name="ball")
    wrap(m, YELLOW, (0.52, -0.16, 0.19), 0.192, turns=2.2, thick=0.02, name="ballwrap")
    m.tube(AMBER, [(0.44, -0.3, 0.26), (0.28, -0.45, 0.33), (0.06, -0.48, 0.43)], 0.022, sides=5, name="strand")


def nan__b(m):
    """B: the yarn-ball spirit. She grows out of her own yarn ball (wound in a spiral, its loose ends her roots),
    under an upturned funnel cap like a chanterelle's, wider than her; knitting in her lap."""
    m.ball(AMBER, (0, 0, 0.34), 0.34, name="ball")
    wrap(m, YELLOW, (0, 0, 0.34), 0.342, turns=2.4, th0=1.35, thick=0.024, name="ballwrap")
    roots(m, AMBER, (0, 0), [-160, -50, 20, 110], 0.2, 0.55, 0.12, 0.04, name="loose")
    stalk = rounded([(0.2, 0.5), (0.22, 0.68), (0.2, 0.82), (0.17, 0.98), (0.0, 1.0)], 1, closed=False)
    m.lathe(SKIN, stalk, name="body")
    m.lathe(VIOLET, [(0.19, 0.77), (0.27, 0.73), (0.36, 0.63), (0.37, 0.58), (0.32, 0.6), (0.23, 0.68), (0.18, 0.71)],
            name="shawl")
    kodama(m, 0.0, 0.92, 0.065, 0.028, 0.075)
    funnel = rounded([(0.1, 0.94), (0.26, 1.04), (0.46, 1.24), (0.6, 1.4), (0.59, 1.45), (0.5, 1.39), (0.3, 1.22),
                      (0.1, 1.14), (0.0, 1.13)], 1, closed=False)
    m.lathe(PINK, funnel, rot=(5, 6, 0), about=(0, 0, 1.0), name="funnel")
    # a few frilled points on the funnel's rim (fuzz on one edge)
    for i, a in enumerate((-160, -120, 170)):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        at = turn((0.53 * ca, 0.53 * sa, 1.375), (5, 6, 0), (0, 0, 1.0))
        spike(m, PINK, at, (ca, sa, 0.5), 0.1, 0.04, name=f"frill{i}")
    for s, nm in ((-1, "L"), (1, "R")):
        m.tube(SKIN, [(s * 0.16, -0.04, 0.8), (s * 0.27, -0.2, 0.72), (s * 0.13, -0.38, 0.68)], [0.05, 0.045, 0.042],
               name=f"arm{nm}")
        m.ball(SKIN, (s * 0.12, -0.39, 0.68), 0.05, sides=6, name=f"hand{nm}")
    m.tube(STEEL, [(-0.12, -0.39, 0.68), (0.18, -0.44, 0.94)], 0.022, sides=5, node="knit", name="needle1")
    m.tube(STEEL, [(0.12, -0.39, 0.68), (-0.2, -0.45, 0.9)], 0.022, sides=5, node="knit", name="needle2")
    m.ball(PINK, (0.18, -0.44, 0.94), 0.035, sides=6, node="knit", name="knob1")
    m.ball(PINK, (-0.2, -0.45, 0.9), 0.035, sides=6, node="knit", name="knob2")
    m.slab(VIOLET, rounded([(-0.1, 0.72), (0.1, 0.74), (0.11, 0.56), (0.04, 0.53), (-0.04, 0.55), (-0.1, 0.53)], 1),
           0.04, loc=(0, -0.4, 0), node="knit", name="swatch")
    m.pivot("knit", (0, -0.39, 0.68))
    m.tube(AMBER, [(0.03, -0.4, 0.55), (0.05, -0.36, 0.46), (0.04, -0.28, 0.4)], 0.02, sides=5, name="strand")


# ---------------------------------------------------------------- bot
def bot(m):
    """A: the shelf-cap terminal. A boxy carved trunk with a flared root base of cables, a screen with the kodama
    face lit on it, under a square table cap with chamfered edges; a fiddlehead antenna with a lit bud."""
    trunk_f = rounded(mirror_x([(0.0, 1.08), (0.22, 1.08), (0.24, 1.0), (0.23, 0.4), (0.27, 0.18), (0.36, 0.04),
                                (0.37, 0.0), (0.0, 0.0)]), 1)
    trunk_s = rounded([(-0.2, 1.08), (0.18, 1.08), (0.2, 0.4), (0.28, 0.0), (-0.3, 0.0), (-0.22, 0.4)], 1)
    m.carve(BOT, trunk_f, trunk_s, name="trunk")
    roots(m, BOTDARK, (0, 0), [-125, -40, 20, 160], 0.2, 0.5, 0.12, 0.05, name="cable")
    m.slab(INK, rounded([(-0.16, 0.52), (0.16, 0.52), (0.16, 0.88), (-0.16, 0.88)], 1), 0.04, loc=(0, -0.22, 0),
           name="screen")
    kodama(m, 0.0, 0.76, 0.065, 0.032, 0.12, c=GREEN, glow=True)
    cap_f = rounded(mirror_x([(0.0, 1.4), (0.42, 1.38), (0.56, 1.26), (0.6, 1.12), (0.52, 1.03), (0.2, 1.0),
                              (0.0, 1.0)]), 1)
    cap_s = rounded([(-0.5, 1.12), (-0.46, 1.26), (-0.34, 1.38), (0.36, 1.38), (0.48, 1.26), (0.5, 1.12),
                     (0.44, 1.03), (-0.44, 1.03)], 1)
    m.carve(BOTDARK, cap_f, cap_s, rot=(0, -5, 0), about=(0, 0, 1.05), name="cap")
    coil(m, STEEL, (-0.2, 0.06, 1.34), (0, 0, 1), (-1, 0, 0), 0.1, turns=1.5, stem=0.16, thick=(0.03, 0.016),
         name="antenna")
    m.ball(GREEN, (-0.3, 0.06, 1.5), 0.035, glow=True, name="bud")
    for i, (x, y) in enumerate(((0.28, 0.3), (0.38, 0.22), (0.16, 0.33))):
        spike(m, BOTDARK, turn((x, y, 1.33), (0, -5, 0), (0, 0, 1.05)), (0.25, 0.7, 0.9), 0.15 - 0.025 * i, 0.035,
              name=f"bristle{i}")
    # arms: one waving, one down
    m.tube(BOTDARK, [(0.2, -0.02, 0.7), (0.38, -0.05, 0.74), (0.46, -0.08, 0.93)], [0.04, 0.038, 0.035], node="arms",
           name="armR")
    m.ball(BOT, (0.47, -0.08, 0.97), 0.06, node="arms", name="handR")
    m.tube(BOTDARK, [(-0.2, -0.02, 0.7), (-0.36, -0.05, 0.6), (-0.4, -0.1, 0.45)], [0.04, 0.038, 0.035], node="arms",
           name="armL")
    m.ball(BOT, (-0.4, -0.1, 0.42), 0.06, node="arms", name="handL")
    m.pivot("arms", (0, 0, 0.7))


@kit.sides(6)
def bot__b(m):
    """B: the bracket stump. A hexagonal stump with bracket fungi stepping up its sides, under a big lopsided
    bracket for a cap that juts forward like a visor; the antenna curls the other way."""
    stump = [(0.36, 0.0), (0.28, 0.06), (0.24, 0.2), (0.24, 1.1), (0.23, 1.2), (0.0, 1.21)]
    m.lathe(BOT, stump, twist=30, name="stump")
    roots(m, BOTDARK, (0, 0), [-150, -30, 50, 130], 0.24, 0.52, 0.12, 0.055, name="cable")
    m.slab(INK, rounded([(-0.1, 0.62), (0.1, 0.62), (0.1, 0.95), (-0.1, 0.95)], 1), 0.04, loc=(0, -0.208, 0),
           name="screen")
    kodama(m, 0.0, 0.84, 0.045, 0.026, 0.11, c=GREEN, glow=True)
    # bracket fungi: thick half-moons stepping up the sides, lower edge flat, top domed
    shelf = rounded([(0.0, 0.0), (0.24, 0.0), (0.3, 0.05), (0.26, 0.13), (0.12, 0.18), (0.0, 0.19)], 1, closed=False)
    for i, (loc, sc) in enumerate((((0.22, 0.0, 0.5), 1.0), ((0.2, 0.04, 0.2), 0.7), ((-0.22, 0.02, 0.7), 0.85),
                                   ((-0.2, 0.0, 0.32), 0.6))):
        m.lathe(BOTDARK, [(r * sc, z * sc) for r, z in shelf], loc=loc, oval=(1.0, 0.75), sides=8, name=f"shelf{i}")
    top = rounded([(0.0, 0.0), (0.5, 0.0), (0.56, 0.06), (0.5, 0.16), (0.3, 0.25), (0.0, 0.28)], 1, closed=False)
    m.lathe(BOTDARK, top, loc=(0.3, -0.04, 1.14), rot=(9, 14, 0), oval=(1.0, 0.85), sides=8, name="bracket")
    coil(m, STEEL, (-0.08, 0.06, 1.3), (0, 0, 1), (-1, 0, 0), 0.1, turns=1.5, stem=0.16, thick=(0.03, 0.016),
         name="antenna")
    m.ball(GREEN, (-0.18, 0.06, 1.46), 0.035, glow=True, name="bud")
    m.tube(BOTDARK, [(-0.18, -0.08, 0.95), (-0.36, -0.14, 0.92), (-0.46, -0.18, 1.06)], 0.04, node="arms", name="armL")
    m.ball(BOT, (-0.47, -0.18, 1.1), 0.055, node="arms", name="handL")
    m.tube(BOTDARK, [(0.18, -0.08, 0.86), (0.3, -0.2, 0.8), (0.24, -0.32, 0.74)], 0.04, node="arms", name="armR")
    m.ball(BOT, (0.22, -0.34, 0.73), 0.055, node="arms", name="handR")
    m.pivot("arms", (0, 0, 0.9))


# ---------------------------------------------------------------- cow
def cow(m):
    """A: the spotted dome. A squat stalk on four splayed root-legs with dark hoof tips, under the widest cap of the
    cast: a cream dome with ink cow spots, the muzzle jutting from its rim, two spiral horns on top."""
    stalk = rounded([(0.38, 0.0), (0.3, 0.08), (0.3, 0.3), (0.33, 0.5), (0.29, 0.76), (0.0, 0.8)], 1, closed=False)
    m.lathe(BONE, stalk, oval=(1.1, 0.95), name="stalk")
    roots(m, BONE, (0, 0), [40, 140, 222, 318], 0.22, 0.7, 0.2, 0.09, tip=INK, name="leg")
    m.stick(INK, (-0.3, -3, 0.42), (0, 1, 0), 0.09, scale=(1.3, 0.9, 1), disc=True, sides=8, name="spot-s")
    cap = rounded([(0.14, 0.74), (0.56, 0.76), (0.77, 0.82), (0.8, 0.88), (0.7, 0.97), (0.45, 1.04), (0.0, 1.07)], 1,
                  closed=False)
    m.lathe(CREAM, cap, oval=(1.0, 0.8), rot=(0, 4, 0), about=(0, 0, 0.8), sides=10, node="head", name="cap")
    for i, (x, y, r, sc) in enumerate(((0.4, -0.3, 0.12, (1.3, 0.9)), (-0.5, -0.12, 0.11, (1.0, 1.3)),
                                       (0.05, 0.12, 0.12, (1.4, 1.0)), (-0.2, -0.42, 0.075, (1.2, 0.9)),
                                       (0.62, 0.1, 0.09, (1.0, 1.2)), (-0.55, 0.32, 0.1, (1.3, 1.0)),
                                       (0.22, 0.42, 0.08, (1.0, 1.0)))):
        m.stick(INK, (x, y, 3), (0, 0, -1), r, scale=(*sc, 1), disc=True, sides=8, node="head", name=f"spot{i}")
    m.ball(BLUSH, (0.0, -0.64, 0.8), 0.16, scale=(1.3, 0.9, 0.8), node="head", name="muzzle")
    m.stick(HOLLOW, (-0.2, -3, 0.95), (0, 1, 0), 0.034, scale=(0.8, 1.2, 1), disc=True, node="head", name="eyeL")
    m.stick(HOLLOW, (0.19, -3, 0.96), (0, 1, 0), 0.034, scale=(0.8, 1.2, 1), disc=True, node="head", name="eyeR")
    m.stick(HOLLOW, (0.015, -3, 0.78), (0, 1, 0), 0.032, scale=(1.3, 0.9, 1), disc=True, node="head", name="mouth")
    # horns: out sideways, then the tips curl up and in (a spiral that ends the horn, not a ring on top)
    coil(m, BONE, (-0.3, -0.04, 1.0), (-0.9, 0, 0.44), (0.44, 0, 0.9), 0.085, turns=1.1, stem=0.2,
         thick=(0.07, 0.022), node="head", name="hornL")
    coil(m, BONE, (0.3, -0.04, 0.99), (0.92, 0, 0.38), (-0.38, 0, 0.92), 0.075, turns=1.1, stem=0.17,
         thick=(0.065, 0.02), node="head", name="hornR")
    m.pivot("head", (0, -0.1, 0.76))
    # the tail: a switch with a soot-sprite tuft
    m.tube(BONE, [(0.04, 0.24, 0.42), (0.06, 0.42, 0.5), (0.08, 0.5, 0.36)], [0.04, 0.032, 0.025], node="tail",
           name="tail")
    for i, d in enumerate(((0.3, 0.3, -1), (-0.3, 0.5, -1), (0.0, -0.1, -1), (0.4, 0.8, -0.5))):
        spike(m, INK, (0.08, 0.5, 0.37), d, 0.12, 0.03, node="tail", name=f"tuft{i}")
    m.pivot("tail", (0.04, 0.24, 0.42))


def cow__b(m):
    """B: the lying cow. A long spotted body lies side-on on four root-legs, its head turned to us under a red fly
    agaric cap with white warts; the tail curls up over its back in a big spiral."""
    body = rounded([(0.1, -0.6), (0.24, -0.52), (0.3, -0.3), (0.3, 0.1), (0.26, 0.36), (0.16, 0.5), (0.0, 0.54)], 1,
                   closed=False)
    m.lathe(CREAM, body, loc=(0.0, 0.0, 0.58), rot=(0, 90, 0), name="body")
    for i, (x, z, r, sc) in enumerate(((-0.32, 0.62, 0.1, (1.3, 1.0)), (0.08, 0.72, 0.09, (1.0, 1.3)),
                                       (-0.08, 0.44, 0.07, (1.2, 0.9)))):
        m.stick(INK, (x, -3, z), (0, 1, 0), r, scale=(*sc, 1), disc=True, sides=8, name=f"spot{i}")
    for i, (x, y, r) in enumerate(((-0.15, 0.05, 0.1), (0.2, -0.05, 0.08))):
        m.stick(INK, (x, y, 3), (0, 0, -1), r, scale=(1.3, 1.0, 1), disc=True, sides=8, name=f"spotT{i}")
    for i, (x, y) in enumerate(((-0.36, -0.12), (0.3, -0.12), (-0.34, 0.12), (0.28, 0.12))):
        s = 1 if y > 0 else -1
        m.tube(CREAM, [(x, y, 0.42), (x * 1.02, y * 1.1, 0.16), (x * 1.12, y * 1.6, 0.04)], [0.085, 0.075, 0.045],
               sides=6, name=f"leg{i}")
        m.ball(INK, (x * 1.12, y * 1.6, 0.05), 0.055, scale=(1.2, 1.2, 0.8), sides=6, name=f"hoof{i}")
    # the head, turned to face us, under its fly agaric cap
    hx, hy = 0.42, -0.08
    m.lathe(CREAM, [(0.14, 0.0), (0.19, 0.08), (0.19, 0.2), (0.14, 0.28), (0.0, 0.3)], loc=(hx, hy, 0.72),
            node="head", name="head")
    m.ball(BLUSH, (hx + 0.02, hy - 0.17, 0.8), 0.11, scale=(1.25, 0.9, 0.85), node="head", name="muzzle")
    m.stick(HOLLOW, (hx - 0.07, -3, 0.94), (0, 1, 0), 0.028, scale=(0.8, 1.2, 1), disc=True, node="head", name="eyeL")
    m.stick(HOLLOW, (hx + 0.08, -3, 0.945), (0, 1, 0), 0.028, scale=(0.8, 1.2, 1), disc=True, node="head",
            name="eyeR")
    m.stick(HOLLOW, (hx + 0.03, -3, 0.79), (0, 1, 0), 0.026, scale=(1.3, 0.9, 1), disc=True, node="head", name="mouth")
    cap = rounded([(0.1, 0.98), (0.32, 1.0), (0.4, 1.05), (0.39, 1.12), (0.28, 1.24), (0.0, 1.3)], 1, closed=False)
    m.lathe(RED, cap, loc=(hx, hy, 0), rot=(0, -8, 0), about=(hx, hy, 1.0), sides=10, node="head", name="cap")
    for i, (dx, dy, r) in enumerate(((-0.2, -0.12, 0.045), (0.05, -0.22, 0.05), (0.22, -0.05, 0.04), (-0.05, 0.05,
                                                                                                         0.05),
                                     (0.12, 0.2, 0.04), (-0.25, 0.15, 0.04))):
        m.stick(WHITE, (hx + dx, hy + dy, 3), (0, 0, -1), r, scale=(1, 1, 0.6), node="head", name=f"wart{i}")
    m.pivot("head", (hx, hy, 0.76))
    coil(m, CREAM, (-0.55, 0.0, 0.62), (-0.45, 0, 0.89), (0.89, 0, 0.45), 0.11, turns=1.5, stem=0.18,
         thick=(0.05, 0.02), node="tail", name="tail")
    m.pivot("tail", (-0.55, 0.0, 0.62))


kit.run("spirits", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b],
        sys.argv[sys.argv.index("--") + 1], title="Forest spirits")
