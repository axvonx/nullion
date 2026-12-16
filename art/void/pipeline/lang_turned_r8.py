"""Language `turned`, round 8: the four residents as turned and painted wooden figures that are rigged like
Sophie Taeuber-Arp's turned-wood marionettes (Koenig Hirsch, 1918): each lathe body is one continuous profile with
edge loops all the way up, so it bends at the narrow places a turner would leave (the hourglass waist, a neck), and
the hard pieces (scythe, needles, screen head, horns, the matryoshka lid) ride bones like pinned wooden parts.

Paint is per-face vertex colour on the turned surface (colour is paint, not parts): bands, rokuro-moyo rings,
kokeshi chrysanthemum petals, hourglass sand, a face oval. Surfaces carry turning marks, grain under lacquer, knit,
guilloche, each with its own roughness.

Run: Blender -b --factory-startup --python blender/lang_turned_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *
import rig
from rig import Rig, Clip, Cloth
import proc
import turned_kit as tk
from mathutils import Vector
from turned_kit import oval, petal, hashf

LACQUER = "#5a2f2a"     # the shared turned foot (urushi over wood)
GOLD = "#c8962e"        # the gilt line every foot carries
WOODLIGHT = "#d9b48a"   # bare turned wood (inside a matryoshka, the bot's worn spots)


def M():
    """This language's materials, made once per character build (each build resets the scene)."""
    return {
        # urushi: glassy, so almost no relief; the coat gives the wet depth
        "lacquer": tk.material("lacquer", *tk.pat_lacquer(size=128), normal_strength=0.3, roughness=0.2, coat=0.6),
        # gouache on turned wood: the tool rings just catch the light
        "paint": tk.material("paint", *tk.pat_turned(size=128, lines=100), normal_strength=0.6, roughness=0.55),
        # the reaper's sumi-black robe: matte, close-weave, the turning rings barely there
        "matte": tk.material("matte", *tk.pat_turned(size=128, lines=110, seed=9), normal_strength=0.5, roughness=0.9),
        "wood": tk.material("wood", *tk.pat_turned(size=128, lines=40, seed=4), normal_strength=1.5, roughness=0.75),
        "knit": tk.material("knit", *tk.pat_knit(size=128, cols=14, rows=10), normal_strength=1.2, roughness=0.97),
        "guilloche": tk.material("guilloche", *tk.pat_guilloche(lines=140, waves=16, amp=0.03), normal_strength=1.0,
                                 roughness=0.35, metallic=0.4),
        # flat-sectioned lacquer (the bot's square faces, paddles, ears): no relief, or big facets smear the gloss
        "lacquer_flat": tk.material("lacquer_flat", *tk.pat_lacquer(size=128), normal_strength=0.0, roughness=0.3, coat=0.6),
        "hide": tk.material("hide", *tk.pat_hide(size=128, spread=0.03), normal_strength=0.15, roughness=0.5, coat=0.3),
        "silk": tk.material("silk", *tk.pat_silk(size=128), normal_strength=0.8, roughness=0.25, sheen=0.5),
        "yarn": tk.material("yarn", *tk.pat_turned(size=128, lines=60, seed=14), normal_strength=0.8, roughness=0.95),
        "cotton": tk.material("cotton", *tk.pat_silk(size=128, seed=12), normal_strength=0.5, roughness=0.85),
        "tin": tk.material("tin", *tk.pat_brass(seed=13), normal_strength=0.4, roughness=0.4, metallic=0.6),
        "steel": tk.material("steel", *tk.pat_brass(), normal_strength=0.6, roughness=0.15, metallic=0.9),
        "brass": tk.material("brass", *tk.pat_brass(seed=8), normal_strength=0.6, roughness=0.3, metallic=0.8),
    }


def foot(m, mats, node="foot", r=1.0):
    """Every piece stands on the same turned foot: a lacquered disc and collar with one gilt line (Staunton)."""
    prof = tk.profile(("l", [(0.0, 0.0), (0.40 * r, 0.0)]),
                      ("c", [(0.40 * r, 0.0), (0.42 * r, 0.035), (0.40 * r, 0.075), (0.33 * r, 0.095), (0.31 * r, 0.12)]),
                      ("l", [(0.31 * r, 0.12), (0.0, 0.125)]), step=0.015)
    paint = lambda p: GOLD if abs(p.z - 0.072) < 0.005 else LACQUER
    return tk.lathe(m, LACQUER, prof, paint, sides=48, node=node, name="foot", mats={"lacquer": mats["lacquer"]}, refine=2)


def bone_basis(head, tail):
    """A bone's rest axes as Blender builds them with roll 0: the smallest rotation taking Y onto the bone."""
    from mathutils import Matrix
    y = Vector((0, 1, 0)); d = (Vector(tail) - Vector(head)).normalized()
    ax = y.cross(d)
    if ax.length < 1e-6:
        return Matrix.Identity(3) if d.y > 0 else Matrix.Rotation(math.pi, 3, "Z")
    return Matrix.Rotation(y.angle(d), 3, ax.normalized())


def W(bone, *turns):
    """A pose key written in world terms: turns = ((axis, degrees), ...) about world axes through the bone's head
    (applied in order), returned as the bone-local XYZ euler (degrees) that rig.Clip wants."""
    from mathutils import Matrix
    head, tail = bone
    B = bone_basis(head, tail)
    R = Matrix.Identity(3)
    for axis, deg in turns:
        R = Matrix.Rotation(math.radians(deg), 3, Vector(axis)) @ R
    e = (B.transposed() @ R @ B).to_euler("XYZ")
    return tuple(round(math.degrees(v), 2) for v in e)


# ================================================================ reaper: the hourglass chauffeur
REAPER_PROF = tk.profile(
    ("l", [(0.0, 0.10), (0.30, 0.10), (0.36, 0.13)]),
    ("c", [(0.36, 0.13), (0.38, 0.18), (0.31, 0.40), (0.17, 0.66), (0.11, 0.80),     # the lower bulb pinches
           (0.16, 0.93), (0.28, 1.07), (0.30, 1.16),                                 # the upper bulb: shoulders
           (0.24, 1.27), (0.20, 1.37), (0.20, 1.47), (0.165, 1.53)]),                # the hood round the face
    ("l", [(0.165, 1.53), (0.18, 1.56), (0.20, 1.60), (0.30, 1.64), (0.30, 1.69), (0.26, 1.72), (0.0, 1.73)]),
    step=0.02)
REAPER_PROF = tk.groove(tk.groove(tk.groove(REAPER_PROF, 0.20), 0.80, depth=0.006), 1.53, depth=0.006)


def reaper_paint(p):
    z, s, a = p.z, p.s, abs(p.a)
    if a < 1.3 and 1.22 < z < 1.53:          # the face: a bone oval brushed into the hood
        for sx in (-0.045, 0.045):
            if oval(p, sx, 1.405, 0.032, 0.040) < 1:
                return HOLLOW
        if oval(p, 0, 1.345, 0.011, 0.02) < 1:
            return HOLLOW
        if abs(s) < 0.05 and (abs(z - 1.300) < 0.005 or (abs(z - 1.300) < 0.017 and abs((s + 0.05) % 0.02 - 0.01) < 0.003)):
            return INK                         # a stitched mouth
        e = oval(p, 0, 1.38, 0.10, 0.125)
        if e < 1:
            return BONE
        if e < 1.3:
            return VIOLET
    if z < 0.20:                               # the hem: rokuro-moyo, rings painted while the lathe turns
        if abs(z - 0.150) < 0.006:
            return AMBER
        if abs(z - 0.172) < 0.004:
            return INK
        return VIOLET
    if abs(z - 0.26) < 0.006:
        return AMBER
    if z < 0.80:                               # the lower bulb holds the fallen sand, heaped at the front
        top = 0.33 + 0.12 * max(0.0, 1 - abs(s) / 0.32) ** 1.5
        if z < top:
            return AMBER
        if abs(s) < 0.007 and z > top:         # the falling stream
            return AMBER
    if 0.74 < z < 0.86:                        # the glass neck of the hourglass
        return INK if abs(z - 0.745) < 0.006 or abs(z - 0.855) < 0.006 else AMBER
    if 0.86 <= z < 0.955 - 0.07 * max(0.0, 1 - abs(s) / 0.16):   # what is left above, draining in a dip
        return AMBER
    if oval(p, 0, 1.13, 0.024, 0.024) < 1:
        return AMBER
    if 1.53 <= z < 1.60:                       # the chauffeur's cap
        return AMBER if abs(z - 1.565) < 0.006 else INK
    if 1.64 < z < 1.69 and oval(p, 0, 1.665, 0.03, 0.022) < 1:
        return AMBER
    return ROBE


def reaper(m):
    mats = M()
    foot(m, mats)
    face = lambda p: "paint" if (abs(p.a) < 1.3 and 1.22 < p.z < 1.53 and oval(p, 0, 1.38, 0.10, 0.125) < 1.3) else (
        "lacquer" if p.z >= 1.53 or p.z < 0.2 else "matte")
    tk.lathe(m, ROBE, REAPER_PROF, reaper_paint, sides=48, name="robe",
             mats={"matte": mats["matte"], "paint": mats["paint"], "lacquer": mats["lacquer"]}, mat_of=face)
    # amber pupils glow in the painted sockets
    for sx in (-0.045, 0.045):
        m.stick(AMBER, (sx, -1, 1.40), (0, 1, 0), 0.013, glow=True, name=f"eye{sx}", disc=True)
    # the cap's peak: a crisp lacquered slab, pinned to the head
    m.slab(INK, rounded([(-0.17, 1.55), (0.17, 1.55), (0.12, 1.505), (-0.12, 1.505)], 1), 0.16,
           loc=(0, -0.2, 0), rot=(-12, 0, 0), about=(0, -0.2, 1.53), node="peak", name="peak")
    # one peg arm (left), a turned bone hand
    sh, el, hand = (-0.12, -0.02, 1.14), (-0.30, -0.06, 1.06), (-0.42, -0.08, 1.04)
    tk.tube(m, ROBE, [sh, (-0.22, -0.04, 1.10), el, (-0.37, -0.07, 1.045)], [0.07, 0.066, 0.06, 0.055], sides=14,
            name="arm", mats={"matte": mats["matte"]})
    hb = m.ball(BONE, hand, 0.062, sides=10, node="hand", name="hand")
    # the scythe: a turned shaft with lathe rings, a steel crescent over the crown, a glowing edge
    sx0 = hand[0]
    shaft = tk.profile(("l", [(0.0, 0.15), (0.026, 0.16), (0.026, 1.96), (0.04, 1.98), (0.04, 2.02), (0.0, 2.04)]), step=0.02)
    tk.lathe(m, WOOD, shaft, lambda p: GOLD if any(abs(p.z - zz) < 0.008 for zz in (0.5, 0.95, 1.15, 1.6)) else WOOD,
             sides=10, node="scythe", name="shaft", loc=(sx0, -0.08, 0), mats={"wood": mats["wood"]})
    f = lambda pts, dz=0.04: [(sx0 - (x - 0.47), z + dz) for x, z in pts]
    blade = rounded(f([(0.50, 2.02), (0.30, 2.08), (0.0, 2.06), (-0.30, 1.96), (-0.50, 1.78),
                       (-0.20, 1.90), (0.10, 1.95), (0.46, 1.93)]), 2)
    b = m.slab(STEEL, blade, 0.03, loc=(0, -0.08, 0), node="scythe", name="blade")
    tk.finish(b, None, {"steel": mats["steel"]}, uv=(1.7, 2.2, 1.0))
    m.slab(WHITE, rounded(f([(-0.48, 1.79), (-0.20, 1.91), (0.10, 1.955), (0.30, 1.955), (0.10, 1.97),
                             (-0.22, 1.93)]), 1), 0.034, loc=(0, -0.08, 0), node="scythe", glow=True, name="edge")
    # a silk mourning cape from the hood down the back, one ragged hem (the only ragged edge he has)
    rows, cols, a0, a1, ztop = 16, 14, math.radians(118), math.radians(242), 1.29
    hem = [0.60 + 0.10 * hashf(i, 3.0, 1.0) * (1 if i % 2 else 0.4) for i in range(cols + 1)]

    def cape(i, j):
        a = a0 + (a1 - a0) * i / cols
        z = ztop - (ztop - hem[i]) * j / rows
        if j == 0:
            r = tk.radius_at(REAPER_PROF, z) - 0.006
        else:
            r = max(rr for rr, zz in REAPER_PROF if z <= zz <= ztop) + 0.022
        return (r * math.sin(a), -r * math.cos(a), z)
    tk.sheet(m, ROBE, cape, rows, cols, "cape", "cape",
             paint=lambda p: VIOLET if p.z < 0.72 else INK,
             mats={"silk": mats["silk"]})

    # the cap's two silk ribbons, hanging from the back of the band (a chauffeur in mourning)
    for k, a in enumerate((math.radians(135), math.radians(225))):
        def rib(i, j, a=a, k=k):
            z = 1.565 - 0.30 * j / 10 - (0.03 if k else 0.0) * j / 10
            r = (tk.radius_at(REAPER_PROF, z) - 0.005 if j == 0 else
                 max(rr for rr, zz in REAPER_PROF if z - 0.01 <= zz <= 1.57) + 0.015)
            aa = a + (i - 0.5) * 0.24
            return (r * math.sin(aa), -r * math.cos(aa), z)
        tk.sheet(m, INK, rib, 10, 1, "ribbons", f"ribbon{k}", paint=lambda p: AMBER if p.z < 1.45 else INK,
                 mats={"silk": mats["silk"]})
    return Rig(
        bones=[("root", (0, 0, 0), (0, 0, 0.12), None),
               ("hips", (0, 0, 0.12), (0, 0, 0.66), "root"),
               ("waist", (0, 0, 0.66), (0, 0, 0.94), "hips"),
               ("chest", (0, 0, 0.94), (0, 0, 1.26), "waist"),
               ("head", (0, 0, 1.26), (0, 0, 1.72), "chest"),
               ("arm.L", sh, el, "chest"),
               ("hand.L", el, (-0.46, -0.09, 1.035), "arm.L")],
        deform=["body"],
        rigid={"foot": "root", "glow": "head", "peak": "head", "hand": "hand.L", "scythe": "hand.L"},
        cloth={"cape": Cloth(pin="chest", pin_z=1.275, pin_fade=0.08, step=3, mass=0.15, stiffness=8.0, bending=0.08,
                             wind=(0.03, 0.18, 0.0), gust=1.5, air=2.5),
               "ribbons": Cloth(pin="head", pin_z=1.535, step=3, mass=0.05, stiffness=10.0, bending=0.15,
                                wind=(0.02, 0.12, 0.0), gust=2.0, air=2.0)},
        clips={
            # still as a chess piece; once, the head turns on its peg to look, and turns back
            "idle": Clip(72, {
                "head": [(1, (0, 0, 0)), (20, (0, 0, 0)), (27, (0, -16, 0)), (48, (0, -16, 0)), (56, (0, 0, 0)), (72, (0, 0, 0))],
                "chest": [(1, (0, 0, 0)), (24, (0, 0, 0)), (29, (0, -3, 0)), (50, (0, -3, 0)), (58, (0, 0, 0)), (72, (0, 0, 0))]}),
            # finishes things, quietly: a small lean back, ONE fast reap of the scythe, a held bow, a slow return
            "signature": Clip(72, {
                "hand.L": [(1, (0, 0, 0)), (12, (0, 14, 0)), (17, (0, -82, 0)), (19, (0, -88, 0)), (22, (0, -84, 0)),
                           (50, (0, -84, 0)), (66, (0, 0, 0)), (72, (0, 0, 0))],
                "arm.L": [(1, (0, 0, 0)), (12, (0, 0, 10)), (17, (0, 0, -14)), (50, (0, 0, -14)), (66, (0, 0, 0)), (72, (0, 0, 0))],
                "chest": [(1, (0, 0, 0)), (12, (-7, 0, 0)), (17, (9, 0, 0)), (20, (10, 0, 0)), (50, (9, 0, 0)), (66, (0, 0, 0)), (72, (0, 0, 0))],
                "waist": [(1, (0, 0, 0)), (12, (-4, 0, 0)), (17, (6, 0, 0)), (50, (6, 0, 0)), (66, (0, 0, 0)), (72, (0, 0, 0))],
                "head": [(1, (0, 0, 0)), (13, (-8, 0, 0)), (19, (6, 0, 0)), (26, (13, 0, 0)), (50, (13, 0, 0)), (66, (0, 0, 0)), (72, (0, 0, 0))]},
                loop=False),
            # clicked: the head snaps round on its peg toward you, holds, and turns back slowly
            "react": Clip(40, {
                "head": [(1, (0, 0, 0)), (4, (0, 34, 0)), (6, (0, 38, 0)), (9, (0, 35, 0)), (24, (0, 35, 0)), (38, (0, 0, 0)), (40, (0, 0, 0))],
                "chest": [(1, (0, 0, 0)), (4, (-5, 6, 0)), (9, (-3, 8, 0)), (24, (-3, 8, 0)), (38, (0, 0, 0)), (40, (0, 0, 0))],
                "hand.L": [(1, (0, 0, 0)), (5, (0, 6, 0)), (12, (0, 3, 0)), (30, (0, 0, 0)), (40, (0, 0, 0))]},
                loop=False),
        })




# ================================================================ nan: the matryoshka who knits, slightly wrong
LEAN = 0.035   # she never stood quite straight on the lathe
NAN_PROF = tk.profile(
    ("l", [(0.0, 0.10), (0.30, 0.10), (0.33, 0.13)]),
    ("c", [(0.33, 0.13), (0.43, 0.30), (0.45, 0.52), (0.42, 0.80), (0.35, 1.03),   # a low heavy egg
           (0.31, 1.16), (0.30, 1.28), (0.25, 1.46), (0.13, 1.57), (0.06, 1.60)]),  # the head is the egg's top
    ("c", [(0.06, 1.60), (0.11, 1.64), (0.12, 1.70), (0.08, 1.77), (0.0, 1.79)]),  # the bun, one bead
    step=0.03)
NAN_PROF = tk.groove(tk.groove(NAN_PROF, 0.42, depth=0.006), 1.06, depth=0.005)


def _nan_flower(p, s0, z0, size, fill, line, center):
    """A kokeshi chrysanthemum: ten brush-stroke petals, the ink keyline printed out of register with the fill."""
    for k in range(10):
        ang = 2 * math.pi * k / 10 + 0.15
        if petal(p, s0, z0, ang, size, size * 0.22):
            return fill
    if oval(p, s0, z0, size * 0.22, size * 0.22) < 1:
        return center
    for k in range(10):
        ang = 2 * math.pi * k / 10 + 0.15
        if petal(p, s0 + size * 0.10, z0 + size * 0.07, ang, size * 1.10, size * 0.30):
            return line
    return None


def nan_paint(p):
    z, s, a = p.z - 0.0, p.s, p.a
    wob = 0.012 * math.sin(3 * a + 0.7) + 0.006 * math.sin(7 * a)        # bands painted by a hand that wanders
    if z < 0.42 + wob:                                                    # the red skirt
        if abs(z - 0.405 - wob) < 0.012:
            return CREAM
        if abs(z - 0.17) < 0.006 or abs(z - 0.205) < 0.004:
            return YELLOW if abs(z - 0.17) < 0.006 else CREAM
        for s0, z0, sz in ((0.0, 0.28, 0.12), (0.42, 0.29, 0.07), (-0.43, 0.30, 0.075), (1.25, 0.29, 0.09)):
            c = _nan_flower(p, s0, z0, sz, YELLOW, INK, GREEN)
            if c:
                return c
        return RED
    if z < 1.06 + wob * 0.6:                                              # the pink cardigan, knitted
        k = (z - 0.50 - 0.05 * (a / (2 * math.pi))) % 0.11                # a stripe that spirals and never meets
        if k < 0.014:
            return RED
        if abs(s) < 0.12 and abs(z - 0.95) < 0.02 and abs((s + 0.12) % 0.06 - 0.03) < 0.012:
            return CREAM                                                  # three buttons, not quite in line
        return PINK
    if z >= 1.60:
        return HAIR
    # the headscarf with the face oval painted into it
    if abs(a) < 1.4:
        if oval(p, 0.0, 1.40, 0.12, 0.045) < 1:
            return HAIR                                                   # white hair, parted
        for sx in (-0.07, 0.07):
            e = oval(p, sx, 1.29, 0.048, 0.044)
            if e < 0.28:
                return INK                                                # the eye
            if 0.70 < e < 1.0:
                return INK                                                # spectacle rim
        if abs(z - 1.30) < 0.005 and abs(s) < 0.025:
            return INK                                                    # the bridge
        if oval(p, -0.12, 1.21, 0.032, 0.026) < 1 or oval(p, 0.125, 1.215, 0.032, 0.026) < 1:
            return BLUSH
        if oval(p, 0.004, 1.175, 0.024, 0.009, rot=0.12) < 1:
            return RED                                                    # a mouth, a little crooked
        if oval(p, 0.0, 1.275, 0.16, 0.165) < 1:
            return SKIN
    # cream polka dots on the scarf, on a grid that drifts as it goes round
    gs, gz = (s + 0.015 * z) / 0.085, (z - 1.06) / 0.085
    if (gs - round(gs)) ** 2 + (gz - round(gz)) ** 2 < 0.045 and (round(gs) + round(gz)) % 2 == 0:
        return CREAM
    return RED


def nan(m):
    mats = M()
    foot(m, mats)
    kind = lambda p: "knit" if 0.43 < p.z < 1.05 else "paint"
    body = tk.lathe(m, PINK, NAN_PROF, nan_paint, sides=36, name="doll", refine=1,
                    fine=[(lambda p: abs(p.a) < 0.75 and 1.17 < p.z < 1.42, 3), (lambda p: 0.12 < p.z < 0.40, 3)], shear=(LEAN, 0.0),
                    mats={"paint": mats["paint"], "knit": mats["knit"]}, mat_of=kind,
                    uv=(0.0, 0.2, 10.0))
    proc.displace(body, amp=0.012, scale=3.0, seed=11, along="radial", keep_below=0.14)   # lumpy, never clean round
    # spectacle glints (glass), pinned to the head
    for sx in (-0.07, 0.07):
        m.stick(BLUE, (sx + 0.025 + LEAN * 1.3, -1, 1.305), (0, 1, 0), 0.014, glow=True, name=f"glint{sx}", disc=True)
    # stubby knitted peg arms with an elbow, turned hands
    arms = {"L": ((-0.30 + LEAN * 0.86, -0.10, 0.86), (-0.38, -0.36, 0.73), (-0.17, -0.53, 0.65)),
            "R": ((0.30 + LEAN * 0.86, -0.10, 0.88), (0.38, -0.35, 0.77), (0.18, -0.52, 0.71))}
    for sd, (sh, el, wr) in arms.items():
        tk.tube(m, PINK, [sh, el, wr], [0.08, 0.075, 0.065], step=0.02, sides=14, name=f"arm{sd}",
                mats={"knit": mats["knit"]})
        m.ball(SKIN, wr, 0.068, sides=10, node=f"hand{sd}", name=f"hand{sd}")
    # the needles: each hand holds one, so the hands knit; amber turned knobs
    n1 = ((-0.40, -0.575, 0.44), (0.46, -0.575, 1.06))
    n2 = ((0.40, -0.595, 0.50), (-0.44, -0.595, 1.10))
    for k, (a, b), nd in ((1, n1, "needleL"), (2, n2, "needleR")):
        m.tube(STEEL, [a, b], [0.012, 0.022], sides=8, node=nd, name=f"needle{k}")
        m.ball(AMBER, b, 0.045, sides=8, node=nd, name=f"knob{k}")
    # the knitting hangs off the right needle: wool, heavy, a cloth that keeps moving while she does
    a, b = Vector(n2[0]), Vector(n2[1])
    xa, xb = 0.31, -0.02            # along the needle from the right end toward the crossing
    rows, cols = 12, 10

    def sw(i, j):
        x = xa + (xb - xa) * i / cols
        t = (n2[0][0] - x) / (n2[0][0] - n2[1][0])
        top = a + (b - a) * t
        drop = 0.24 + 0.03 * math.sin(i * 1.3)     # a ragged cast-on, uneven rows
        return (top.x + 0.01 * j / rows, top.y - 0.03 * j / rows, top.z - drop * j / rows)
    tk.sheet(m, GREEN, sw, rows, cols, "swatch", "swatch",
             paint=lambda p: (CREAM if (p.z * 14 + p.x * 5) % 1 < 0.28 else GREEN), mats={"knit": mats["knit"]})
    # the headscarf's point, tied at the nape and hanging down her back: printed cotton, the same red and dots
    kr, kc, a0 = 12, 12, math.radians(180)

    def kerchief(i, j):
        t = j / kr
        z = 1.44 - 0.46 * t
        half = math.radians(58) * (1 - t) ** 0.9 + math.radians(2)
        a = a0 + (i / kc - 0.5) * 2 * half
        r = (tk.radius_at(NAN_PROF, z) - 0.008) if j == 0 else (tk.radius_at(NAN_PROF, z) + 0.028)
        return (r * math.sin(a) + LEAN * z, -r * math.cos(a), z)
    tk.sheet(m, RED, kerchief, kr, kc, "kerchief", "kerchief",
             paint=lambda p: CREAM if ((p.x * 14) % 1 < 0.25 and (p.z * 14) % 1 < 0.25) else (YELLOW if p.z < 1.0 else RED),
             mats={"cotton": mats["cotton"]})
    # the yarn ball, turned and wound, with a loose end that wanders off and does not close
    yb = (-0.52, -0.16, 0.16)
    yprof = tk.profile(("c", [(0.0, -0.165), (0.12, -0.12), (0.17, 0.0), (0.12, 0.12), (0.0, 0.165)]), step=0.012)
    tk.lathe(m, RED, yprof, lambda p: PINK if (math.atan2(p.y - yb[1], p.x - yb[0]) * 2 + (p.z - yb[2]) * 40) % 3 < 1 else RED,
             sides=12, node="yarn", name="yarn", loc=yb, refine=0, mats={"yarn": mats["yarn"]})
    tk.tube(m, RED, [(yb[0] + 0.12, yb[1] - 0.10, 0.10), (-0.30, -0.42, 0.012), (-0.05, -0.50, 0.012),
                     (0.10, -0.38, 0.012), (0.02, -0.30, 0.012), (0.20, -0.36, 0.012)], [0.014] * 6, step=0.02, sides=6,
            node="yarn", name="strand")

    sx = lambda z: LEAN * z
    return Rig(
        bones=[("root", (0, 0, 0), (0, 0, 0.12), None),
               ("hips", (sx(0.12), 0, 0.12), (sx(0.55), 0, 0.55), "root"),
               ("spine", (sx(0.55), 0, 0.55), (sx(0.98), 0, 0.98), "hips"),
               ("chest", (sx(0.98), 0, 0.98), (sx(1.18), 0, 1.18), "spine"),
               ("head", (sx(1.18), 0, 1.18), (sx(1.78), 0, 1.78), "chest"),
               ("arm.L", arms["L"][0], arms["L"][1], "spine"), ("fore.L", arms["L"][1], arms["L"][2], "arm.L"),
               ("arm.R", arms["R"][0], arms["R"][1], "spine"), ("fore.R", arms["R"][1], arms["R"][2], "arm.R")],
        deform=["body"],
        rigid={"foot": "root", "yarn": "root", "glow": "head", "handL": "fore.L", "handR": "fore.R",
               "needleL": "fore.L", "needleR": "fore.R"},
        cloth={"swatch": Cloth(pin="fore.R", step=4, pin_fn=lambda co: _near_line(co, n2) < 0.012, mass=0.3, stiffness=40.0,
                               bending=6.0, wind=(0.0, -0.03, 0.0), gust=1.0, air=3.0, collide_rigid=False),
               "kerchief": Cloth(pin="head", step=4, pin_z=1.40, pin_fade=0.12, mass=0.10, stiffness=40.0, bending=2.0,
                                 wind=(0.0, 0.05, 0.0), gust=1.0, air=2.0)},
        clips=_nan_clips(arms))


def _nan_clips(arms):
    AL, FL = (arms["L"][0], arms["L"][1]), (arms["L"][1], arms["L"][2])
    AR, FR = (arms["R"][0], arms["R"][1]), (arms["R"][1], arms["R"][2])
    X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
    z0 = (0, 0, 0)
    # one stitch: each needle scissors in the picture plane and dips in toward her (world axes, so it reads)
    stL = lambda k=1.0: W(FL, (Y, -18 * k), (Z, -9 * k))
    stR = lambda k=1.0: W(FR, (Y, 18 * k), (Z, 9 * k))
    up = lambda bone, deg, side=0: W(bone, (X, -deg), (Z, side))
    idle = {
        "fore.L": [(1, z0), (6, stL()), (12, z0), (18, stL()), (24, z0), (26, stL(0.6)), (27, stL(0.6)), (28, stL()),
                   (34, z0), (40, stL()), (48, z0)],
        "fore.R": [(1, stR(0.3)), (3, z0), (9, stR()), (15, z0), (21, stR()), (27, z0), (33, stR()), (39, z0),
                   (45, stR()), (48, stR(0.3))],
        "head": [(1, z0), (10, (0, 0, -5)), (22, (0, 6, -5)), (24, (0, 6, -2)), (36, (3, -4, 3)), (48, z0)],
        "chest": [(1, z0), (16, (2, 0, -2)), (32, (0, 2, 1)), (48, z0)],
    }
    sig = {
        "fore.L": [(1, z0), (5, stL()), (9, z0), (12, stL()), (15, z0), (17, stL()), (19, z0), (21, stL()), (23, z0),
                   (34, up(FL, 14, 14)), (37, up(FL, 18, 16)), (56, up(FL, 16, 16)), (68, z0), (72, z0)],
        "fore.R": [(1, z0), (3, stR()), (7, z0), (10, stR()), (13, z0), (16, stR()), (18, z0), (20, stR()), (22, z0),
                   (34, up(FR, 14, -14)), (37, up(FR, 18, -16)), (56, up(FR, 16, -16)), (68, z0), (72, z0)],
        "arm.L": [(1, z0), (24, z0), (34, up(AL, 18)), (37, up(AL, 22)), (56, up(AL, 20)), (68, z0), (72, z0)],
        "arm.R": [(1, z0), (24, z0), (34, up(AR, 18)), (37, up(AR, 22)), (56, up(AR, 20)), (68, z0), (72, z0)],
        "spine": [(1, z0), (20, (7, 0, 0)), (28, (-3, 0, 0)), (36, (8, 0, 3)), (56, (8, 0, 3)), (68, z0), (72, z0)],
        "head": [(1, z0), (20, (8, 0, 0)), (34, (-4, 0, 14)), (44, (-4, 0, 14)), (45, (-4, 0, 5)), (47, (-4, 0, 14)),
                 (56, (-4, 0, 12)), (68, z0), (72, z0)],
    }
    react = {
        "arm.L": [(1, z0), (4, up(AL, 16, -6)), (8, up(AL, 13, -5)), (20, up(AL, 4)), (30, up(AL, -2)), (40, z0)],
        "arm.R": [(1, z0), (4, up(AR, 17, 6)), (8, up(AR, 14, 5)), (20, up(AR, 4)), (30, up(AR, -2)), (40, z0)],
        "fore.L": [(1, z0), (4, up(FL, 28)), (8, up(FL, 22)), (20, stL(0.5)), (30, z0), (40, z0)],
        "fore.R": [(1, z0), (4, up(FR, 28)), (8, up(FR, 22)), (22, stR(0.5)), (32, z0), (40, z0)],
        "spine": [(1, z0), (4, (-10, 0, 0)), (9, (-7, 0, 2)), (22, (2, 0, -1)), (32, z0), (40, z0)],
        "head": [(1, z0), (3, (-14, 0, 0)), (5, (-10, 0, 6)), (7, (-12, 0, -4)), (16, (-4, 0, 6)), (28, (1, 0, -2)), (40, z0)],
    }
    return {"idle": Clip(48, idle), "signature": Clip(72, sig, loop=False), "react": Clip(40, react, loop=False)}


def _near_line(co, seg):
    a, b = Vector(seg[0]), Vector(seg[1])
    ab = b - a
    t = max(0.0, min(1.0, (Vector(co) - a).dot(ab) / ab.length_squared))
    return (a + ab * t - Vector(co)).length


# ================================================================ bot: the rook, turned on a rose engine
SQ = tk.squircle(5.0)   # a rounded-square section: the rose engine's rosette pushes the cutter out at the corners
BOT_PROF = tk.profile(
    ("l", [(0.0, 0.10), (0.24, 0.10), (0.27, 0.125)]),
    ("c", [(0.27, 0.125), (0.255, 0.17), (0.22, 0.24)]),            # the rook's skirt flares over the foot
    ("l", [(0.22, 0.24), (0.225, 0.70)]),                          # the column, dead straight
    ("l", [(0.225, 0.70), (0.225, 0.76), (0.19, 0.835)]),          # under the collar ledge (a separate turned ring)
    ("c", [(0.19, 0.835), (0.165, 0.87), (0.17, 0.93)]),           # the pinched neck
    ("l", [(0.17, 0.93), (0.0, 0.95)]), step=0.02)
BOT_PROF = tk.groove(tk.groove(BOT_PROF, 0.24, depth=0.006), 0.45, depth=0.007, width=0.02)
BOTWORN = "#c9d0da"     # where the paddles rub, the paint is worn pale


def _bot_corner(p):
    """Distance in angle from the nearest corner of the rounded square."""
    q = (p.a + math.pi / 4) % (math.pi / 2)
    return abs(q - math.pi / 4)


def bot_paint(p):
    z, a = p.z, p.a
    if z < 0.24:
        return GOLD if abs(z - 0.16) < 0.005 else BOTDARK
    if abs(z - 0.45) < 0.022:
        return BOTDARK                                                   # the belt in its groove
    if z >= 0.72:
        return BOTDARK
    c = _bot_corner(p)
    if c < 0.03:
        return INK                                                       # panel seams down each corner
    # rivet rows beside each seam, like the studs on a bonsho's shoulder
    if 0.05 < c < 0.11 and abs(((z - 0.28) % 0.075) - 0.0375) < 0.012 and abs(c - 0.08) < 0.022:
        return STEEL
    if abs(abs(a) - math.pi / 2) < 0.38 and 0.50 < z < 0.70:
        return BOTWORN                                                   # worn by the same swing, forever
    for k, (x, zz) in enumerate(((-0.07, 0.62), (0.0, 0.62), (0.07, 0.62), (-0.07, 0.55), (0.07, 0.55))):
        if oval(p, x, zz, 0.022, 0.022) < 1:
            return AMBER if k == 1 else STEEL
    return BOT


HEAD_PROF = tk.profile(("l", [(0.0, 0.86), (0.30, 0.875), (0.335, 0.90)]),
                       ("l", [(0.335, 0.90), (0.34, 1.28), (0.38, 1.315), (0.38, 1.38), (0.30, 1.39), (0.0, 1.395)]),
                       step=0.02)


def bot_head_paint(p):
    z, s = p.z, p.s
    if abs(z - 1.30) < 0.012:
        return AMBER
    if z > 1.30:
        return BOT
    if abs(p.a) < 0.75 and 0.94 < z < 1.25:
        e = max(abs(s) / 0.27, abs(z - 1.095) / 0.155)
        if e < 1:
            return BOTDARK                                               # the screen
        if e < 1.12:
            return INK
    if _bot_corner(p) < 0.025:
        return INK
    return BOT


def bot(m):
    mats = M()
    foot(m, mats)
    tk.lathe(m, BOT, BOT_PROF, bot_paint, sides=48, name="rook", section=SQ,
             mats={"guilloche": mats["guilloche"], "lacquer": mats["lacquer_flat"]},
             mat_of=lambda p: "lacquer" if (p.z < 0.24 or p.z > 0.72) else "guilloche")
    # the collar ledge: a turned ring the paddles hang from, riding the chest
    tk.lathe(m, AMBER, tk.profile(("l", [(0.0, 0.70), (0.21, 0.70), (0.30, 0.745), (0.30, 0.80), (0.18, 0.835), (0.0, 0.835)]),
                                  step=0.02),
             lambda p: INK if abs(p.z - 0.772) < 0.004 else AMBER, sides=48, node="collar", name="collar", section=SQ,
             mats={"brass": mats["brass"]})
    # the screen head rides the head bone whole: it does not bend, it turns and nods on the neck
    tk.lathe(m, BOT, HEAD_PROF, bot_head_paint, sides=48, node="head", name="head", section=SQ,
             mats={"lacquer": mats["lacquer_flat"]})
    for k, (x, y) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
        m.box(BOT, (x * 0.30, y * 0.30, 1.43), (0.12, 0.12, 0.11), node="head", name=f"crenel{k}")
    fy = -0.345
    m.box(GREEN, (-0.11, fy, 1.13), (0.075, 0.02, 0.035), node="head", glow=True, name="eye0")
    m.box(GREEN, (0.11, fy, 1.13), (0.075, 0.02, 0.09), node="head", glow=True, name="eye1")
    m.box(GREEN, (0.0, fy, 1.02), (0.17, 0.02, 0.025), node="head", glow=True, name="mouth")
    # the one deliberate exception: an antenna off the grid, on its own bone, with a red bead
    ant = ((0.13, 0.06, 1.38), (0.15, 0.06, 1.64))
    m.tube(STEEL, [ant[0], ant[1]], [0.02, 0.014], sides=8, node="antenna", name="antenna")
    m.ball(RED, (0.15, 0.06, 1.67), 0.05, sides=10, glow=True, node="antenna", name="bead")
    # a tin pennant on the antenna (stiff: it swings with the head and settles, it does not stream)
    def pen(i, j):
        t = i / 10
        h = 0.12 * (1 - t) + 0.008
        return (ant[0][0] + 0.012 + 0.24 * t, 0.06, 1.59 - h * j / 8 - (0.12 - h) / 2)
    tk.sheet(m, RED, pen, 8, 10, "pennant", "pennant",
             paint=lambda p: GOLD if abs(p.z - 1.535) < 0.008 else RED, mats={"tin": mats["tin"]})
    # flat paddle arms on pins at the collar, cut like a toy's
    shL, shR = (-0.30, 0.0, 0.77), (0.30, 0.0, 0.77)
    left = rounded([(-0.26, 0.81), (-0.36, 0.82), (-0.44, 0.60), (-0.44, 0.36), (-0.33, 0.33), (-0.31, 0.56), (-0.27, 0.70)], 1)
    for nm, outl in (("armL", left), ("armR", [(-x, z) for x, z in left])):
        pd = m.slab(BOTDARK, outl, 0.10, node=nm, bevel=0.015, name=nm)
        tk.finish(pd, None, {"lacquer": mats["lacquer_flat"]}, uv=(0.3, 0.85, 1.0))
        m.stick(GOLD, (shL[0] if nm == "armL" else shR[0], -1, 0.755), (0, 1, 0), 0.03, node=nm, name=nm + "pin", disc=True)
    # paddle bones point out from their pins; they carry the paddles and take no body weight (the column never
    # bends toward a paddle)
    AL, AR = (shL, (-0.42, 0.0, 0.80)), (shR, (0.42, 0.0, 0.80))
    HD = ((0, 0, 0.84), (0, 0, 1.40))
    return Rig(
        bones=[("root", (0, 0, 0), (0, 0, 0.12), None),
               ("hips", (0, 0, 0.12), (0, 0, 0.45), "root"),
               ("chest", (0, 0, 0.45), (0, 0, 0.84), "hips"),
               ("head", HD[0], HD[1], "chest"),
               ("antenna", ant[0], ant[1], "head"),
               ("arm.L", AL[0], AL[1], "chest"), ("arm.R", AR[0], AR[1], "chest")],
        deform=["body"],
        carry=["arm.L", "arm.R", "antenna"],
        cloth={"pennant": Cloth(pin="antenna", pin_fn=lambda co: 1.0 if co.x < ant[0][0] + 0.03 else 0.0, mass=0.06,
                                stiffness=120.0, bending=60.0, wind=(0.0, 0.0, 0.0), gust=0.0, air=5.0,
                                collide_rigid=False)},
        rigid={"foot": "root", "head": "head", "collar": "chest", "antenna": "antenna", "armL": "arm.L", "armR": "arm.R"},
        clips=_bot_clips(AL, AR))


def _bot_clips(AL, AR):
    X, Y = (1, 0, 0), (0, 1, 0)
    z0 = (0, 0, 0)
    side = lambda b, d: W(b, (Y, d if b[0][0] < 0 else -d))   # a paddle swung out sideways, in the picture plane
    fwd = lambda b, d: W(b, (X, -d))      # a paddle swung forward
    # idle: tick, tock. The head turns a fixed 15 degrees on the beat and the paddles swing like a pendulum,
    # 12 frames a beat, no easing, exactly the same every time
    idle = {
        "head": [(1, z0), (4, (0, 15, 0)), (12, (0, 15, 0)), (16, z0), (24, z0), (28, (0, -15, 0)), (36, (0, -15, 0)),
                 (40, z0), (48, z0)],
        "arm.L": [(1, fwd(AL, 10)), (12, fwd(AL, -10)), (24, fwd(AL, 10)), (36, fwd(AL, -10)), (48, fwd(AL, 10))],
        "arm.R": [(1, fwd(AR, -10)), (12, fwd(AR, 10)), (24, fwd(AR, -10)), (36, fwd(AR, 10)), (48, fwd(AR, -10))],
        "antenna": [(1, z0), (48, z0)],
    }
    # signature: the same stamp, perfectly, forever. Raise the right paddle, bow, stamp, back: twice a loop
    stamp = []
    for o in (0, 24):
        stamp += [(1 + o, z0), (7 + o, fwd(AR, 135)), (10 + o, fwd(AR, 135)), (13 + o, fwd(AR, 10)), (16 + o, fwd(AR, 10)),
                  (22 + o, z0)]
    sig = {
        "arm.R": stamp + [(48, z0)],
        "arm.L": [(1, z0), (48, z0)],
        "chest": sum(([(1 + o, z0), (10 + o, (-4, 0, 0)), (13 + o, (8, 0, 0)), (16 + o, (8, 0, 0)), (22 + o, z0)]
                      for o in (0, 24)), []) + [(48, z0)],
        "head": sum(([(1 + o, z0), (10 + o, (-5, 0, 0)), (13 + o, (5, 0, 0)), (16 + o, (5, 0, 0)), (22 + o, z0)]
                     for o in (0, 24)), []) + [(48, z0)],
        "antenna": sum(([(1 + o, z0), (13 + o, z0), (15 + o, (0, 0, 14)), (17 + o, (0, 0, -8)), (19 + o, z0)]
                        for o in (0, 24)), []) + [(48, z0)],
    }
    # react: stop dead, snap round to face you, then a proud salute with the left paddle; the antenna rings
    react = {
        "head": [(1, z0), (3, (0, 25, 0)), (30, (0, 25, 0)), (36, z0), (42, z0)],
        "chest": [(1, z0), (8, z0), (11, (-8, 0, 0)), (30, (-8, 0, 0)), (36, z0), (42, z0)],
        "arm.L": [(1, z0), (8, z0), (12, side(AL, 125)), (30, side(AL, 125)), (36, z0), (42, z0)],
        "arm.R": [(1, z0), (42, z0)],
        "antenna": [(1, z0), (3, (0, 0, -22)), (5, (0, 0, 18)), (7, (0, 0, -13)), (9, (0, 0, 9)), (11, (0, 0, -5)),
                    (13, (0, 0, 3)), (15, z0), (42, z0)],
    }
    return {"idle": Clip(48, idle, interp="LINEAR"), "signature": Clip(48, sig, interp="LINEAR"),
            "react": Clip(42, react, interp="LINEAR", loop=False)}


# ================================================================ cow: a matryoshka cow, with a second cow inside
CUP_OUT = [(0.25, 0.16), (0.32, 0.21), (0.49, 0.30), (0.58, 0.42)]
LID_OUT = [(0.575, 0.42), (0.58, 0.43), (0.53, 0.55), (0.36, 0.65), (0.21, 0.71)]
CUP_PROF = tk.profile(("l", [(0.0, 0.10), (0.24, 0.10), (0.25, 0.16)]), ("c", CUP_OUT),
                      ("l", [(0.58, 0.42), (0.545, 0.425), (0.53, 0.40)]),
                      ("c", [(0.53, 0.40), (0.45, 0.30), (0.30, 0.235), (0.0, 0.215)]), step=0.02)
LID_PROF = tk.profile(("c", [(0.0, 0.60), (0.30, 0.565), (0.48, 0.48), (0.53, 0.425)]),
                      ("l", [(0.53, 0.425), (0.575, 0.42)]), ("c", LID_OUT),
                      ("l", [(0.21, 0.71), (0.17, 0.745), (0.0, 0.75)]), step=0.02)
HEAD_COW = tk.profile(("l", [(0.0, 0.64), (0.19, 0.645)]),
                      ("c", [(0.19, 0.645), (0.21, 0.70), (0.22, 0.745), (0.29, 0.80), (0.32, 0.89), (0.29, 1.01),
                             (0.19, 1.09), (0.0, 1.12)]), step=0.02)
# her spots: (angle from the front, height, size). The lid wears the same spots turned a little: when she is
# closed they do not quite line up across the seam (the copy is never exact)
SPOTS = [(-0.55, 0.40, 0.16), (0.70, 0.33, 0.09), (1.9, 0.38, 0.15), (-2.3, 0.35, 0.13), (3.0, 0.45, 0.10),
         (-1.4, 0.50, 0.08), (0.35, 0.55, 0.07)]
LID_TWIST = 0.13


def _spot(p, spots, twist=0.0, squash=1.0):
    for a0, z0, sz in spots:
        da = (p.a - a0 - twist + math.pi) % (2 * math.pi) - math.pi
        ds = da * max(p.r, 0.05)
        # a cow spot: a blob with a bitten edge, made of three overlapping ovals
        for k, (ox, oz, f) in enumerate(((0, 0, 1.0), (0.45, 0.25, 0.65), (-0.4, -0.3, 0.6))):
            if (ds - ox * sz) ** 2 / (sz * f) ** 2 + (p.z - z0 - oz * sz * squash) ** 2 / (sz * f * 0.8 * squash) ** 2 < 1:
                return True
    return False


def _inside(p, out_keys, tol=0.012):
    rr = None
    for (r0, z0), (r1, z1) in zip(out_keys, out_keys[1:]):
        if min(z0, z1) <= p.z <= max(z0, z1) and z1 != z0:
            rr = r0 + (r1 - r0) * (p.z - z0) / (z1 - z0)
    return rr is None or p.r < rr - tol


def cup_paint(p):
    if p.z > 0.405 and p.r < 0.585:
        if abs(p.z - 0.41) < 0.006 and not _inside(p, CUP_OUT, 0.03):
            return GOLD
    if _inside(p, CUP_OUT, 0.02) and p.z > 0.2:
        return WOODLIGHT                                                 # bare wood inside, as in a real matryoshka
    if p.z < 0.215:
        q = (p.a + math.pi / 4) % (math.pi / 2) - math.pi / 4          # four painted hooves round the base
        return INK if abs(q) < 0.32 or p.z < 0.165 else WHITE
    if abs(p.z - 0.27) < 0.007:
        return PINK
    if abs(p.z - 0.405) < 0.006:
        return GOLD
    return INK if _spot(p, SPOTS) else WHITE


def lid_paint(p):
    if p.z < 0.60 and _inside(p, LID_OUT, 0.02):
        return WOODLIGHT
    if abs(p.z - 0.43) < 0.006:
        return GOLD
    return INK if _spot(p, SPOTS, LID_TWIST) else WHITE


def head_paint(p):
    z, s = p.z, p.s
    if z < 0.745:
        return WHITE
    if z < 0.785:
        return GOLD if abs(z - 0.749) < 0.004 or abs(z - 0.781) < 0.004 else RED   # the collar
    if abs(p.a) < 1.2:
        for sx in (-0.125, 0.125):
            e = oval(p, sx, 1.035, 0.05, 0.03)
            if 0.40 < e < 1.0 and z < 1.035:
                return INK                                               # sleepy, contented eyes: kokeshi crescents
            if 1.045 < z < 1.052 and 0.018 < abs(p.s - sx) < 0.045:
                return INK                                               # two lashes each
        if oval(p, -0.20, 0.93, 0.04, 0.024) < 1 or oval(p, 0.20, 0.93, 0.04, 0.024) < 1:
            return BLUSH
    if oval(p, 0.30, 1.04, 0.08, 0.055, rot=0.4) < 1 or oval(p, -2.6 * 0.3, 0.92, 0.08, 0.07) < 1:
        return INK
    return WHITE


TWIN_PROF = tk.profile(("c", [(0.0, 0.205), (0.10, 0.21), (0.16, 0.28), (0.165, 0.33), (0.13, 0.385), (0.075, 0.41)]),
                       ("c", [(0.075, 0.41), (0.10, 0.44), (0.11, 0.48), (0.09, 0.52), (0.0, 0.535)]), step=0.012)


def twin_paint(p):
    if p.z < 0.23:
        return INK
    if abs(p.z - 0.405) < 0.008:
        return RED
    if abs(p.a) < 1.0 and p.z > 0.41:
        if oval(p, 0, 0.445, 0.04, 0.022) < 1:
            return PINK
        for sx in (-0.04, 0.04):
            if oval(p, sx, 0.485, 0.012, 0.012) < 1:
                return INK
    sm = [(a + 0.4, 0.30 + (z - 0.4) * 0.3, sz * 0.38) for a, z, sz in SPOTS]
    return INK if _spot(p, sm, squash=0.8) else WHITE


def cow(m):
    mats = M()
    foot(m, mats)
    tk.lathe(m, WHITE, CUP_PROF, cup_paint, sides=48, node="cup", name="cup", refine=1,
             mats={"hide": mats["hide"], "wood": mats["wood"]},
             mat_of=lambda p: "wood" if (_inside(p, CUP_OUT, 0.02) and p.z > 0.2) else "hide")
    tk.lathe(m, WHITE, LID_PROF, lid_paint, sides=48, node="lid", name="lid", refine=1,
             mats={"hide": mats["hide"], "wood": mats["wood"]},
             mat_of=lambda p: "wood" if (p.z < 0.60 and _inside(p, LID_OUT, 0.02)) else "hide")
    tk.lathe(m, WHITE, HEAD_COW, head_paint, sides=48, name="head", mats={"hide": mats["hide"]})
    # the snout: a turned pink drum
    sn = m.lathe(PINK, [(0.0, 0.0), (0.12, 0.0), (0.145, 0.05), (0.145, 0.11), (0.12, 0.16), (0.0, 0.17)],
                 loc=(0, -0.20, 0.85), rot=(90, 0, 0), oval=(1.45, 1.0), sides=20, node="snout", name="snout")
    tk.finish(sn, None, {"lacquer": mats["lacquer"]}, uv=(0.7, 1.0, 1.0))
    for sx in (-0.07, 0.07):
        m.stick(INK, (sx, -1, 0.86), (0, 1, 0), 0.03, scale=(1, 1.3, 1), node="snout", name=f"nostril{sx}", disc=True)
    # horn pegs, the widest thing on her, with gilt turned tips
    for sd in (-1, 1):
        m.tube(CREAM, [(sd * 0.18, 0.0, 1.03), (sd * 0.46, 0.0, 1.08), (sd * 0.70, 0.0, 1.20)], [0.055, 0.045, 0.022],
               sides=12, node="horns", name=f"horn{sd}")
        m.ball(GOLD, (sd * 0.70, 0.0, 1.20), 0.03, sides=8, node="horns", name=f"tip{sd}")
    # paddle ears on their own pins, so they can flick
    earL = rounded([(-0.25, 0.99), (-0.50, 1.02), (-0.55, 0.95), (-0.30, 0.92)], 1)
    for nm, outl in (("earL", earL), ("earR", [(-x, z - 0.02) for x, z in earL])):
        e = m.slab(PINK, outl, 0.04, loc=(0, 0.05, 0), node=nm, name=nm, bevel=0.012)
        tk.finish(e, None, {"paint": mats["paint"]}, uv=(0.9, 1.05, 1.0))
    # the bell: a little bonsho in brass on the collar
    b = m.lathe(AMBER, [(0.0, -0.13), (0.085, -0.13), (0.078, -0.11), (0.06, -0.03), (0.045, 0.0), (0.0, 0.005)],
                loc=(0, -0.25, 0.75), sides=16, node="bell", name="bell")
    tk.finish(b, None, {"brass": mats["brass"]}, uv=(0.6, 0.76, 1.0))
    # the tail: a bending peg with an ink tuft
    tail = [(0.0, 0.48, 0.56), (0.08, 0.60, 0.50), (0.14, 0.66, 0.37), (0.16, 0.67, 0.24)]
    tk.tube(m, WHITE, tail, [0.035, 0.03, 0.026, 0.022], step=0.015, sides=10, name="tail", mats={"hide": mats["hide"]})
    m.ball(INK, (0.16, 0.67, 0.21), 0.055, sides=10, node="tuft", name="tuft")
    # the second cow, inside: the same doll at a smaller size, waiting
    tk.lathe(m, WHITE, TWIN_PROF, twin_paint, sides=24, node="twin", name="twin", refine=1, mats={"hide": mats["hide"]})
    for sd in (-1, 1):
        m.tube(CREAM, [(sd * 0.05, 0.0, 0.50), (sd * 0.13, 0.0, 0.53), (sd * 0.17, 0.0, 0.57)], [0.018, 0.014, 0.006],
               sides=8, node="twin", name=f"twinhorn{sd}")
    EL, ER = ((-0.27, 0.05, 0.965), (-0.50, 0.05, 0.99)), ((0.27, 0.05, 0.945), (0.50, 0.05, 0.97))
    return Rig(
        bones=[("root", (0, 0, 0), (0, 0, 0.12), None),
               ("lid", (0, 0, 0.42), (0, 0, 0.62), "root"),
               ("neck", (0, 0, 0.62), (0, 0, 0.80), "lid"),
               ("head", (0, 0, 0.80), (0, 0, 1.12), "neck"),
               ("ear.L", EL[0], EL[1], "head"), ("ear.R", ER[0], ER[1], "head"),
               ("tail1", tail[0], tail[1], "lid"), ("tail2", tail[1], tail[2], "tail1"), ("tail3", tail[2], tail[3], "tail2"),
               ("twin", (0, 0, 0.21), (0, 0, 0.50), "root")],
        deform=["body"],
        carry=["twin", "ear.L", "ear.R"],
        rigid={"foot": "root", "cup": "root", "lid": "lid", "snout": "head", "horns": "head", "earL": "ear.L",
               "earR": "ear.R", "bell": "neck", "tuft": "tail3", "twin": "twin"},
        clips=_cow_clips(EL, ER, tail))


def _cow_clips(EL, ER, tail):
    Y, Z = (0, 1, 0), (0, 0, 1)
    z0 = (0, 0, 0)
    flick = lambda b, d: W(b, (Y, d if b[0][0] < 0 else -d))
    T1, T2, T3 = (tail[0], tail[1]), (tail[1], tail[2]), (tail[2], tail[3])
    swish = lambda b, d: W(b, (Z, d))

    def tailswish(f0, amp, n=1, period=24):
        out = {"tail1": [], "tail2": [], "tail3": []}
        for k in range(n):
            for j, (bn, b, lag) in enumerate((("tail1", T1, 0), ("tail2", T2, 3), ("tail3", T3, 6))):
                f = f0 + k * period + lag
                out[bn] += [(f, swish(b, amp * (1 + 0.3 * j))), (f + period // 2, swish(b, -amp * (1 + 0.3 * j)))]
        return out

    # idle: chewing the cud, a slow sway of the head on its neck; one ear flicks; the tail swings, heavy and late
    idle = {"head": [(1, z0), (12, (2, 5, 2)), (24, (0, -3, -1)), (36, (2, 5, 2)), (48, (0, -3, -1)), (60, (1, 3, 1)), (72, z0)],
            "neck": [(1, z0), (36, (2, 0, 0)), (72, z0)],
            "ear.L": [(1, z0), (40, z0), (42, flick(EL, 35)), (45, flick(EL, -5)), (49, flick(EL, 6)), (54, z0), (72, z0)],
            "ear.R": [(1, z0), (72, z0)]}
    ts = tailswish(1, 14, 2, 36)
    for k, v in ts.items():
        idle[k] = [(1, swish(T1 if k == "tail1" else (T2 if k == "tail2" else T3), 0))] + [x for x in v if x[0] < 72] + [(72, z0)]
    # signature: doesn't change until you touch it, then there are two. The lid unscrews (her face keeps facing you,
    # unbothered, while her body turns), lifts, and the second cow inside rises and looks round; then it all closes
    tw = [(1, 0), (10, -8), (24, 45), (34, 70), (70, 70), (82, 12), (88, -4), (94, 0), (96, 0)]
    lift = [(1, 0), (10, -0.008), (24, 0.10), (34, 0.34), (38, 0.36), (70, 0.36), (82, 0.04), (86, 0.0), (96, 0.0)]
    sig = {"lid": [(f, (0, d, 0)) for f, d in tw] + [("loc", f, (0, h, 0)) for f, h in lift],
           "neck": [(f, (0, -d, 0)) for f, d in tw],
           "head": [(1, z0), (30, z0), (40, (14, 0, 0)), (66, (14, 0, 0)), (76, z0), (96, z0)],
           "twin": [(1, z0), (30, z0), (44, (0, 0, 0)), (50, (0, 30, 0)), (58, (0, -25, 0)), (66, (0, 0, 0)), (96, z0),
                    ("loc", 1, (0, 0, 0)), ("loc", 30, (0, 0, 0)), ("loc", 38, (0, 0.13, 0)), ("loc", 41, (0, 0.145, 0)),
                    ("loc", 44, (0, 0.135, 0)), ("loc", 68, (0, 0.135, 0)), ("loc", 76, (0, 0, 0)), ("loc", 96, (0, 0, 0))],
           "ear.L": [(1, z0), (34, z0), (37, flick(EL, 30)), (42, z0), (96, z0)],
           "ear.R": [(1, z0), (35, z0), (38, flick(ER, 30)), (43, z0), (96, z0)]}
    ts = tailswish(36, 18, 1, 30)
    for k, v in ts.items():
        sig[k] = [(1, z0), (30, z0)] + v + [(80, z0), (96, z0)]
    # react: a lag (she has not noticed yet), then the lid jolts a little off its seam, a double exposure of
    # herself, and settles; the head turns slowly to see who it was; ears, then the tail, catch up
    jt = [(1, 0), (10, 0), (12, 9), (16, 6), (21, -2), (28, 0), (48, 0)]
    jl = [(1, 0), (10, 0), (12, 0.05), (15, 0.01), (18, 0.0), (48, 0.0)]
    react = {"lid": [(f, (0, d, 0)) for f, d in jt] + [("loc", f, (0, h, 0)) for f, h in jl],
             "neck": [(f, (0, -d, 0)) for f, d in jt],
             "head": [(1, z0), (14, z0), (30, (0, 22, -4)), (40, (0, 22, -4)), (48, (0, 18, -3))],
             "ear.L": [(1, z0), (13, z0), (15, flick(EL, 40)), (19, flick(EL, -6)), (24, z0), (48, z0)],
             "ear.R": [(1, z0), (14, z0), (16, flick(ER, 40)), (20, flick(ER, -6)), (25, z0), (48, z0)]}
    ts = tailswish(16, 20, 1, 24)
    for k, v in ts.items():
        react[k] = [(1, z0), (14, z0)] + v + [(46, z0), (48, z0)]
    return {"idle": Clip(72, idle), "signature": Clip(96, sig, loop=False), "react": Clip(48, react, loop=False)}


CAST = {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow}
rig.main("turned", CAST)
