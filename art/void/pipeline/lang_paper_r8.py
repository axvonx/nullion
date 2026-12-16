"""Folded paper, round 8: the four residents re-sketched as rigged, animated paper models.

Language (round 6, lang_paper.py): every form is flat planes meeting at creases, flat shaded so each crease is a value
break; markings are printed on, never sculpted; one flap per resident is turned back to show the sheet's other side;
one fold per resident is imperfect. Fold patterns: crane (reaper), pleat (NaN), box (bot), tent (cow).

Rigging in paper: bodies that bend are closed, creased lofts (square tubes, a star-section accordion, a tent card) with
an edge loop at every fold, so a joint bends them at a crease. Flaps (wings, ears, the cow's copied side) are rigid card on
a hinge bone, as a paper model's flaps are. Sheets that hang (the reaper's cape and stoles, NaN's sleeves and swatch,
the bot's pennant) are cloth tuned stiff: heavy for their size, high bending stiffness, little wind, so they swing as
whole planes and crease rather than ripple.

Motion: stop-motion on twos (paper_tools.twos): every pose is held two frames, eased between key poses, the way a
paper model is moved by hand under a rostrum camera (Lotte Reiniger's hinged paper figures). Per character the ease
changes: the reaper holds and then snaps; NaN stutters; the bot moves linearly on a fixed beat; the cow eases slowly
and lags.

Run: Blender -b --factory-startup --python blender/lang_paper_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import AMBER, BONE, GREEN, HAIR, HOLLOW, INK, PINK, SKIN, STEEL
import rig
from rig import Rig, Cloth
from paper_tools import (panels, loft, pleat, sheet, path, dress, washi, kraft, seigaiha, foil, wound, twos,
                         rest_frames, lerp)

PAPER = "#f3ede0"      # the white back of the paper: the colour-change flaps
INDIGO = "#2b3152"     # the reaper's kami
CAPINK = "#1b1d2b"
KRAFT = "#b0844f"      # brown kraft card
RED_P = "#c23b3d"      # crane-red washi
SKIRT = "#2f4d84"      # indigo washi for NaN's pleats
YARN = "#e9b23e"
COWP = "#ede4d0"
SPOT = "#1c1b22"
FOIL = "#c7ccd6"
CREAM = "#f0ebde"
BOTG = "#9aa6b8"
BOTD = "#3a4150"


def flat(m):
    m.flat = True


# ================================================================ reaper: the crane
def reaper(m):
    flat(m)
    # the robe: a diamond-section bell (a crease, not a face, toward you), a loop at every fold so the spine bends it
    prof = [(0.44, 0.0), (0.41, 0.08), (0.37, 0.24), (0.32, 0.42), (0.27, 0.6), (0.22, 0.78), (0.18, 0.92),
            (0.15, 1.02), (0.12, 1.1)]
    robe = m.lathe(INDIGO, prof, sides=4, oval=(1, 0.75), rot=(0, 0, 7), name="robe")
    dress(robe, "reaper-washi", washi(seed=1, fibres=160, base=0.92, fibre=0.07), normal=0.6, rough=0.92, scale=3)
    # the arm: a square paper tube to the scythe hand
    arm = m.tube(INDIGO, path([(0.12, -0.02, 0.98), (0.28, -0.14, 0.88), (0.42, -0.24, 0.84)], 6),
                 [0.07, 0.068, 0.064, 0.06, 0.056, 0.053, 0.05], sides=4, name="arm")
    dress(arm, "reaper-washi", washi(seed=2, base=0.9), normal=0.6, rough=0.92)
    m.box(BONE, (0.445, -0.25, 0.84), (0.08, 0.08, 0.08), rot=(0, 0, 30), node="hand", name="hand")

    # crane wings from the shoulders: flat flaps to points, the right raised, the left let down (the imperfect fold)
    def wing(sx, hi, mid, lo, tip):
        f = lambda p: (sx * p[0], p[1], p[2])
        return [[f(hi), f(tip), f(mid)], [f(mid), f(tip), f(lo)]]
    for s, tip, nd in ((1, (0.62, 0.1, 1.3), "wingR"), (-1, (0.6, 0.1, 0.62), "wingL")):
        w = panels(m, INDIGO, wing(s, (0.06, -0.02, 1.0), (0.1, -0.05, 0.86), (0.07, 0.03, 0.74), tip), node=nd,
                   name=nd)
        dress(w, "reaper-washi", washi(seed=3 + s, base=0.88, fibre=0.12), normal=0.6, rough=0.9, scale=3)

    # hood, face and lapels (the white side turned back), eyes, the folded chauffeur cap cocked aside
    hood = m.lathe(INDIGO, [(0.17, 0.96), (0.23, 1.12), (0.2, 1.32), (0.14, 1.44)], sides=4, twist=45,
                   oval=(1, 0.95), node="head", name="hood")
    dress(hood, "reaper-washi", washi(seed=5, base=0.9), normal=0.6, rough=0.92, scale=3)
    hf = lambda x, z: (x, -0.172, z)
    panels(m, HOLLOW, [[hf(-0.09, 1.32), hf(0.09, 1.32), hf(0.07, 1.12), hf(0.0, 1.02), hf(-0.07, 1.12)]],
           node="head", name="face")
    for s in (-1, 1):
        lp = panels(m, PAPER, [[hf(s * 0.09, 1.32), (s * 0.15, -0.16, 1.3), (s * 0.15, -0.155, 1.06), hf(0.0, 1.02),
                                hf(s * 0.07, 1.12)]], node="head", name="lapel")
        dress(lp, "reaper-lapel", washi(seed=7, base=0.97, fibre=0.025, cloud=0.02), normal=0.3, rough=0.8, scale=5)
    for x, z, w in ((-0.04, 1.22, 0.035), (0.045, 1.235, 0.03)):
        panels(m, AMBER, [[(x - w, -0.185, z), (x, -0.185, z + 0.018), (x + w, -0.185, z), (x, -0.185, z - 0.012)]],
               t=0.01, glow=True, node="head", name="eye")
    m.lathe(CAPINK, [(0.13, 1.4), (0.2, 1.46), (0.29, 1.55), (0.27, 1.59), (0.0, 1.595)], sides=4, twist=45,
            rot=(0, -8, 0), about=(0, 0, 1.42), node="head", name="crown")
    m.lathe(AMBER, [(0.175, 1.43), (0.23, 1.49)], sides=4, twist=45, rot=(0, -8, 0), about=(0, 0, 1.42), node="head",
            name="band")
    m.slab(CAPINK, [(-0.17, 0), (0.17, 0), (0.12, 0.15), (-0.12, 0.15)], 0.04, loc=(0, -0.1, 1.43), rot=(105, 0, 0),
           node="head", name="visor")

    # the scythe: a rolled-kraft shaft and a blade folded down its middle (foil above the crease, white below)
    y = -0.25
    sh = m.tube(KRAFT, [(0.45, y, 0.04), (0.45, y, 1.92)], 0.022, sides=4, node="scythe", name="shaft")
    dress(sh, "reaper-shaft", washi(seed=4, fibres=300, length=(10, 30), base=0.9, fibre=0.1), normal=2.0, rough=0.85, scale=6)
    spine = [(0.5, 1.96), (0.0, 1.88), (-0.44, 1.56)]
    fold = [(0.45, 1.87), (0.0, 1.79), (-0.46, 1.52)]
    edge = [(0.44, 1.77), (0.02, 1.71), (-0.47, 1.48)]

    def fan(A, Bp):
        out = []
        for i in range(len(A) - 1):
            out += [[A[i], A[i + 1], Bp[i]], [A[i + 1], Bp[i + 1], Bp[i]]]
        return out
    S = [(x, y + 0.03, z) for x, z in spine]; F = [(x, y - 0.03, z) for x, z in fold]
    E = [(x, y + 0.03, z) for x, z in edge]
    bu = panels(m, FOIL, fan(S, F), node="scythe", name="bladeU")
    dress(bu, "reaper-foil", foil(seed=1), normal=2.0, rough=0.22, scale=3)
    panels(m, PAPER, fan(F, E), node="scythe", name="bladeL")

    # the cape: one stiff sheet behind, cut ragged at the hem (his one ragged edge)
    def depth(z):   # the robe's half-depth at height z (its back crease), plus a margin
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            if z0 <= z <= z1:
                return (r0 + (r1 - r0) * (z - z0) / (z1 - z0)) * 0.75
        return prof[-1][0] * 0.75

    def cape_pt(u, v):
        z = 1.0 - 0.72 * v
        w = 0.34 + 0.8 * v
        x = (u - 0.5) * w
        tooth = (abs(((u * 7) % 1) - 0.5) * 2) * 0.07 * v ** 6 * (1 + 0.6 * math.sin(u * 13))
        return (x, depth(z) - 0.01 + 0.06 * min(v * 4, 1) + 0.12 * v * v, z + tooth)
    cape = sheet(m, INDIGO, cape_pt, 12, 9, node="cape", name="cape")
    # two white stoles: the lapels' turned-back side carried on down the front as loose paper strips
    def robe_front(x, z):   # a point just in front of the robe's front slopes at (x, z), robe turned 7 degrees
        r = depth(z) / 0.75
        y = -0.75 * max(r - abs(x), 0.0)
        a = math.radians(7)
        return (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a) - 0.04, z)
    for s_, n_ in ((-1, "L"), (1, "R")):
        def stole(u, v, s_=s_):
            z = 1.0 - (0.5 if s_ < 0 else 0.42) * v
            return robe_front(s_ * (0.035 + 0.06 * u + 0.03 * v), z)
        st_ = sheet(m, PAPER, stole, 12, 3, node=f"stole{n_}", name="stole")
        dress(st_, "reaper-lapel", washi(seed=7, base=0.97, fibre=0.05), normal=0.3, rough=0.8, scale=5)
    dress(cape, "reaper-washi", washi(seed=9, base=0.88, fibre=0.1), normal=0.6, rough=0.92, scale=3)

    bones = [("root", (0, 0, 0), (0, 0, 0.2), None),
             ("hips", (0, 0, 0.2), (0, 0, 0.55), "root"),
             ("spine", (0, 0, 0.55), (0, 0, 0.85), "hips"),
             ("chest", (0, 0, 0.85), (0, 0, 1.04), "spine"),
             ("head", (0, 0, 1.04), (0, 0, 1.42), "chest"),
             ("arm.R", (0.14, -0.03, 0.97), (0.28, -0.14, 0.88), "chest"),
             ("fore.R", (0.28, -0.14, 0.88), (0.42, -0.24, 0.84), "arm.R"),
             ("hand.R", (0.42, -0.24, 0.84), (0.47, -0.27, 0.84), "fore.R"),
             ("wing.R", (0.1, 0.0, 0.87), (0.6, 0.1, 1.28), "chest"),
             ("wing.L", (-0.1, 0.0, 0.87), (-0.58, 0.1, 0.64), "chest")]
    B = rest_frames(bones)
    Z = (0, 0, 0)
    clips = {
        # still as a folded figure on a shelf; once, the head dips a few degrees and holds; the cape breathes
        "idle": twos(B, 48, {
            "head": [(1, Z), (22, Z), (26, (5, 0, -3), "snap"), (40, (5, 0, -3)), (44, Z, "snap"), (48, Z)],
            "chest": [(1, Z), (24, (1.5, 0, 0)), (48, Z)],
        }),
        # finishes things: a slow lift of the blade (anticipation), a held beat, one fast cut, then stillness
        "signature": twos(B, 48, {
            "arm.R": [(1, Z), (8, Z), (18, (-40, -15, 0), "io"), (26, (-40, -15, 0)), (30, (55, 10, -15), "in"),
                      (48, (50, 8, -12), "out")],
            "fore.R": [(1, Z), (8, Z), (18, (-25, 0, 0)), (26, (-25, 0, 0)), (30, (15, 0, 0), "in"), (48, (12, 0, 0))],
            "chest": [(1, Z), (8, Z), (18, (-6, 0, 4)), (26, (-6, 0, 4)), (30, (10, 0, -8), "in"), (48, (8, 0, -6), "out")],
            "head": [(1, Z), (18, (-4, 0, 0)), (26, (-4, 0, 0)), (30, (8, 0, 0), "in"), (48, (6, 0, 0))],
            "wing.R": [(1, Z), (18, (0, 8, 0)), (26, (0, 8, 0)), (30, (0, -12, 0), "in"), (36, (0, -6, 0), "back"),
                       (48, (0, -6, 0))],
            "wing.L": [(1, Z), (26, Z), (30, (0, 10, 0), "in"), (36, (0, 5, 0), "back"), (48, (0, 5, 0))],
        }, loop=False),
        # clicked: a hold, then the head turns to you in one move, the wings lift and settle, the cap rides along
        "react": twos(B, 32, {
            "head": [(1, Z), (4, Z), (8, (-8, 0, 40), "in"), (22, (-8, 0, 40)), (30, Z, "io"), (32, Z)],
            "chest": [(1, Z), (4, Z), (8, (0, 0, 10), "in"), (22, (0, 0, 10)), (30, Z), (32, Z)],
            "wing.R": [(1, Z), (4, Z), (8, (0, 14, 0), "in"), (14, (0, 6, 0), "back"), (30, Z), (32, Z)],
            "wing.L": [(1, Z), (4, Z), (8, (0, -16, 0), "in"), (14, (0, -7, 0), "back"), (30, Z), (32, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "hand": "hand.R", "scythe": "hand.R", "wingR": "wing.R", "wingL": "wing.L"},
               carry=["wing.R", "wing.L", "hand.R"],
               # stiff paper: heavy for its size, hard to bend, high air damping so it settles instead of streaming;
               # the pin fades over a few centimetres so the sheet hinges below the shoulders, not at a hard line
               cloth={"cape": Cloth(pin="chest", pin_z=0.985, pin_fade=0.12, mass=0.6, stiffness=80.0, bending=80.0,
                                    air=6.0, wind=(0, 0.25, 0), gust=1.5, collide_rigid=False),
                      "stoleL": Cloth(pin="chest", pin_z=0.97, pin_fade=0.08, mass=0.3, stiffness=80.0, bending=60.0,
                                      air=6.0, collide_rigid=False),
                      "stoleR": Cloth(pin="chest", pin_z=0.97, pin_fade=0.08, mass=0.3, stiffness=80.0, bending=60.0,
                                      air=6.0, collide_rigid=False)},
               clips=clips)



SLEEVE_TOP = {s: ((s * 0.2, -0.01, 0.745), (s * 0.4, -0.07, 0.7)) for s in (-1, 1)}


def sleeve_pin(s):
    """NaN's sleeve pin: weight 1 along the sleeve's top edge (held by the upper arm), fading to 0 over 7 cm below."""
    (x0, _, z0), (x1, _, z1) = SLEEVE_TOP[s]

    def fn(co):
        t = min(max((co.x - x0) / (x1 - x0), 0.0), 1.0)
        d = z0 + (z1 - z0) * t - co.z
        return max(0.0, min(1.0, 1 - (d - 0.005) / 0.07))
    return fn


# ================================================================ NaN: the pleat
def nan(m):
    flat(m)
    # an accordion-pleated skirt; the hem steps where a few pleats were folded short (the imperfect fold)
    hem = lambda k: (0.035 if k in (3, 4, 11) else 0.0)
    sk = pleat(m, SKIRT, [(0.46, 0.0), (0.44, 0.07), (0.4, 0.2), (0.34, 0.36), (0.28, 0.5), (0.23, 0.62)], n=9,
               inner=0.82, twist=7, hem=hem, name="skirt")
    dress(sk, "nan-washi", washi(seed=11, fibres=150, base=0.92, fibre=0.06), normal=0.5, rough=0.9, scale=3)
    bod = m.lathe(RED_P, [(0.225, 0.58), (0.215, 0.68), (0.205, 0.76), (0.19, 0.84), (0.12, 0.92)], sides=4,
                  twist=45, name="bodice")
    dress(bod, "nan-print", seigaiha(seed=12, waves=3), normal=0.3, rough=0.85, scale=2.5)
    obi = m.lathe(YARN, [(0.235, 0.57), (0.228, 0.62), (0.225, 0.67)], sides=4, twist=45, name="obi")
    dress(obi, "nan-washi", washi(seed=13, base=0.95), normal=0.5, rough=0.7)
    # arms: square tubes of the kimono's red, bent at the elbow toward the needles
    for s in (-1, 1):
        a = m.tube(RED_P, path([(s * 0.17, 0.0, 0.82), (s * 0.3, -0.12, 0.68), (s * 0.13, -0.31, 0.62)], 6),
                   [0.06, 0.058, 0.056, 0.054, 0.05, 0.048, 0.046], sides=4, name=f"arm{s}")
        dress(a, "nan-print", seigaiha(seed=14, waves=3), normal=0.3, rough=0.85, scale=2.5)
        m.box(SKIN, (s * 0.11, -0.33, 0.62), (0.07, 0.07, 0.07), rot=(0, 0, 45), node="handL" if s < 0 else "handR",
              name="hand")
    # the collar folded over to the paper's white side: a V on the chest (rides the spine)
    bf = lambda x, z: (x, -0.2 * 0.707 + (z - 0.6) * 0.11 - 0.012, z)
    for pts in ([bf(-0.13, 0.84), bf(-0.07, 0.86), bf(0.02, 0.66), bf(-0.02, 0.62)],
                [bf(0.13, 0.84), bf(0.07, 0.86), bf(0.0, 0.7), bf(0.03, 0.64)]):
        c = panels(m, PAPER, [pts], t=0.02, node="collar", name="collar")
        dress(c, "nan-white", washi(seed=15, base=0.97, fibre=0.03), normal=0.3, rough=0.8, scale=5)
    # head: a cut block, a folded white hair cap and a diamond bun set off-centre
    m.carve(SKIN, [(-0.12, 0.88), (0.12, 0.88), (0.15, 1.01), (0.12, 1.15), (-0.12, 1.15), (-0.15, 1.01)],
            [(-0.11, 0.88), (0.1, 0.88), (0.13, 1.02), (0.1, 1.15), (-0.12, 1.15)], node="head", name="head")
    hair = m.lathe(HAIR, [(0.15, 1.08), (0.18, 1.14), (0.12, 1.25), (0.0, 1.27)], sides=4, twist=45, oval=(1.0, 0.92),
                   node="head", name="hair")
    dress(hair, "nan-washi", washi(seed=16, base=0.96, fibres=500, length=(12, 40)), normal=0.5, rough=0.85, scale=4)
    m.lathe(HAIR, [(0.0, 1.18), (0.1, 1.3), (0.0, 1.43)], sides=4, twist=20, loc=(0.05, 0.06, 0), node="head",
            name="bun")
    for x in (-0.055, 0.06):
        m.slab(INK, [(x - 0.03, 1.03), (x + 0.03, 1.03), (x, 1.01)], 0.01, loc=(0, -0.118, 0), node="head", name="eye")
    m.slab(INK, [(-0.03, 0.95), (0.035, 0.955), (0.0, 0.94)], 0.01, loc=(0.01, -0.12, 0), node="head", name="mouth")
    # the knitting: each square needle rides its own hand; the zigzag swatch hangs from the left needle
    m.tube(STEEL, [(0.08, -0.34, 0.5), (-0.46, -0.34, 0.98)], 0.018, sides=4, node="knitL", name="needleL")
    m.tube(STEEL, [(-0.08, -0.36, 0.5), (0.48, -0.36, 0.95)], 0.018, sides=4, node="knitR", name="needleR")
    def swatch(u, v):   # a knitted strip hanging off the needles, its cast-off edge in a zigzag
        zig = 0.06 * abs(((u * 2) % 1) - 0.5) * 2 * v ** 3
        return (-0.13 + 0.26 * u, -0.372, 0.665 - 0.17 * v - zig)
    sw = sheet(m, YARN, swatch, 8, 8, node="swatch", name="swatch")
    dress(sw, "nan-yarn", wound(turns=14, seed=2), normal=2.0, rough=0.95, scale=6)
    # the yarn ball: a faceted waterbomb balloon at her hem, and a loop of yarn on the floor that never closes
    yb = m.lathe(YARN, [(0.0, 0.0), (0.13, 0.05), (0.17, 0.17), (0.12, 0.3), (0.0, 0.33)], sides=5, twist=10,
                 loc=(-0.46, -0.3, 0), node="yarn", name="yarnball")
    dress(yb, "nan-yarnball", wound(turns=9, seed=3), normal=2.5, rough=0.95, scale=9)
    loop = [(-0.46 + 0.2 * math.cos(a) - 0.02 * a, -0.3 + 0.2 * math.sin(a) - 0.01 * a, 0.015)
            for a in [math.radians(d) for d in range(-60, 230, 25)]]
    m.tube(YARN, [(-0.36, -0.2, 0.05)] + loop, 0.014, sides=4, node="strand", name="strand")
    # square hanging sleeves: the kimono's T, stiff paper sheets hung under the upper arms (cloth: they swing with
    # her arms and settle); the left one hangs a little longer (the imperfect fold)
    for s_, n_ in ((-1, "L"), (1, "R")):
        drop = 0.26 if s_ < 0 else 0.22
        A, E = SLEEVE_TOP[s_]   # from the shoulder, just under the arm, out past the elbow; faces the front

        def sleeve(u, v, A=A, E=E, s_=s_, drop=drop):
            t = lerp(A, E, u)
            return (t[0] + s_ * 0.03 * v, t[1] - 0.02 * v, t[2] - drop * v)
        sl = sheet(m, RED_P, sleeve, 10, 8, node=f"sleeve{n_}", name="sleeve")
        dress(sl, "nan-print", seigaiha(seed=17, waves=3), normal=0.3, rough=0.85, scale=2.5)

    bones = [("root", (0, 0, 0), (0, 0, 0.15), None),
             ("hips", (0, 0, 0.15), (0, 0, 0.5), "root"),
             ("spine", (0, 0, 0.5), (0, 0, 0.84), "hips"),
             ("head", (0, 0, 0.86), (0, 0, 1.2), "spine")]
    for s, n in ((-1, "L"), (1, "R")):
        bones += [(f"arm.{n}", (s * 0.17, 0, 0.82), (s * 0.3, -0.12, 0.68), "spine"),
                  (f"fore.{n}", (s * 0.3, -0.12, 0.68), (s * 0.13, -0.31, 0.62), f"arm.{n}"),
                  (f"hand.{n}", (s * 0.13, -0.31, 0.62), (s * 0.09, -0.35, 0.62), f"fore.{n}")]
    bones += [("yarn", (-0.46, -0.3, 0.165), (-0.46, -0.3, 0.4), "root")]
    B = rest_frames(bones)
    Z = (0, 0, 0)
    clips = {
        # never at rest: two stitches a loop, the right hand catches (a held beat) on the second, the head ticks
        "idle": twos(B, 24, {
            "fore.L": [(1, Z), (7, (-10, 0, 8)), (13, Z), (19, (-10, 0, 8)), (24, Z)],
            "fore.R": [(1, (-8, 0, -8)), (7, Z), (13, (-8, 0, -8)), (17, (-8, 0, -8)), (21, Z), (24, (-8, 0, -8))],
            "hand.L": [(1, Z), (7, (0, 0, 12)), (13, Z), (19, (0, 0, 12)), (24, Z)],
            "hand.R": [(1, (0, 0, -12)), (7, Z), (13, (0, 0, -12)), (17, (0, 0, -12)), (21, Z), (24, (0, 0, -12))],
            "head": [(1, (4, 5, 0)), (9, (4, 5, 0)), (11, (6, -3, 4), "snap"), (19, (6, -3, 4)), (21, (4, 5, 0), "snap"),
                     (24, (4, 5, 0))],
            "spine": [(1, (2, 2, 0)), (12, (3, -1, 0)), (24, (2, 2, 0))],
        }),
        # spreads: a wind-up, then she flings her arms wide and the yarn ball rolls off; she goes back to it a bit off
        "signature": twos(B, 48, {
            "fore.L": [(1, Z), (5, (-10, 0, 8)), (10, (5, 0, 15)), (16, (-35, 0, -80), "in"), (32, (-30, 0, -75)),
                       (42, Z, "io"), (48, (-6, 0, 4))],
            "fore.R": [(1, Z), (5, (-8, 0, -8)), (10, (5, 0, -15)), (16, (-35, 0, 80), "in"), (32, (-30, 0, 75)),
                       (42, Z, "io"), (48, (-6, 0, -4))],
            "arm.L": [(1, Z), (10, (8, -6, 0)), (16, (0, 40, 0), "in"), (32, (0, 36, 0)), (42, Z), (48, Z)],
            "arm.R": [(1, Z), (10, (8, 6, 0)), (16, (0, -40, 0), "in"), (32, (0, -36, 0)), (42, Z), (48, Z)],
            "spine": [(1, Z), (10, (10, 0, 0)), (16, (-8, 0, 0), "in"), (24, (-5, 3, 0), "back"), (40, (-4, 2, 0)),
                      (46, (2, 3, 0)), (48, (2, 3, 0))],
            "head": [(1, Z), (10, (8, 0, 0)), (16, (-14, 8, 6), "in"), (30, (-10, 10, 4)), (42, (6, -4, 0)),
                     (48, (6, -6, 3))],
            "yarn": [(1, Z), (16, Z), (34, (200, 0, 30), "out"), (48, (200, 0, 30)),
                     ("loc", 1, Z), ("loc", 16, Z), ("loc", 34, (-0.12, -0.32, 0), "out"), ("loc", 48, (-0.12, -0.32, 0))],
        }, loop=False),
        # clicked: shoulders up, head back, needles thrown up crossed; a trembling hold; she settles leaning wrong
        "react": twos(B, 30, {
            "spine": [(1, Z), (3, Z), (6, (-9, -3, 0), "in"), (16, (-8, -2, 0)), (26, (3, 4, 0), "io"), (30, (3, 4, 0))],
            "head": [(1, Z), (3, Z), (6, (-15, 6, 0), "in"), (8, (-12, 2, 0)), (10, (-15, 6, 0)), (12, (-12, 2, 0)),
                     (14, (-14, 5, 0)), (24, (4, -5, 2), "io"), (30, (4, -5, 2))],
            "fore.L": [(1, Z), (3, Z), (6, (-50, 0, 10), "in"), (16, (-48, 0, 10)), (26, Z, "io"), (30, Z)],
            "fore.R": [(1, Z), (3, Z), (6, (-50, 0, -10), "in"), (16, (-48, 0, -10)), (26, Z, "io"), (30, Z)],
            "arm.L": [(1, Z), (3, Z), (6, (0, 10, 0), "in"), (16, (0, 10, 0)), (26, Z), (30, Z)],
            "arm.R": [(1, Z), (3, Z), (6, (0, -10, 0), "in"), (16, (0, -10, 0)), (26, Z), (30, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "collar": "spine", "handL": "hand.L", "handR": "hand.R", "knitL": "hand.L",
                      "knitR": "hand.R", "yarn": "yarn", "strand": "root"},
               carry=["yarn", "hand.L", "hand.R"],
               # paper sleeves hinge just under the arm (the pin fades out over 8 cm) and swing as planes; the swatch
               # is softer (knitting) but still damped so it hangs and sways with her hands
               cloth={"sleeveL": Cloth(pin="arm.L", pin_fn=sleeve_pin(-1), mass=0.4, stiffness=80.0, bending=80.0,
                                       air=6.0, gust=0.5, collide_rigid=False),
                      "sleeveR": Cloth(pin="arm.R", pin_fn=sleeve_pin(1), mass=0.4, stiffness=80.0, bending=80.0,
                                       air=6.0, gust=0.5, collide_rigid=False),
                      "swatch": Cloth(pin="hand.L", pin_z=0.655, pin_fade=0.04, mass=0.3, stiffness=40.0, bending=15.0,
                                      air=4.0, collide_rigid=False)},
               clips=clips)



# ================================================================ kernel bot: the box
def bot(m):
    flat(m)
    # the body: a scored kraft box (a square tube with a loop at every score), on accordion legs
    body = m.lathe(KRAFT, [(0.3, 0.3), (0.31, 0.42), (0.325, 0.56), (0.335, 0.68), (0.345, 0.77)], sides=4, twist=45,
                   oval=(1, 0.75), node="torso", name="body")
    dress(body, "bot-kraft", kraft(seed=21, panel=2), normal=0.35, rough=0.8, scale=1.0)
    for s in (-1, 1):
        L = [(s * 0.12, 0.0, 0.36 - 0.03 * i) for i in range(11)]
        lg = m.tube(BOTG, L, [0.065 if i % 2 == 0 else 0.042 for i in range(11)], sides=4, name="leg")
        dress(lg, "bot-bellows", washi(seed=22, base=0.92, fibre=0.05), normal=0.5, rough=0.6, scale=6)
        ft = m.carve(KRAFT, [(s * 0.03, 0.0), (s * 0.21, 0.0), (s * 0.18, 0.08), (s * 0.06, 0.08)],
                     [(-0.2, 0.0), (0.1, 0.0), (0.08, 0.08), (-0.12, 0.08)], node=f"foot{'L' if s < 0 else 'R'}",
                     name="foot")
        dress(ft, "bot-foot", kraft(seed=23, panel=2, rivets=False), normal=0.5, rough=0.8, scale=4)
        # accordion arms: square bellows of alternating folds, a loop at every fold
        A = path([(s * 0.22, 0.0, 0.68), (s * 0.33, -0.03, 0.48), (s * 0.36, -0.05, 0.26)], 10)
        ar = m.tube(BOTG, A, [0.06 if i % 2 == 0 else 0.036 for i in range(11)], sides=4, name="arm")
        dress(ar, "bot-bellows", washi(seed=24, base=0.92, fibre=0.05), normal=0.5, rough=0.6, scale=6)
        m.lathe(BOTD, [(0.075, 0.27), (0.06, 0.2), (0.0, 0.12)], sides=4, loc=(s * 0.36, -0.05, 0),
                node=f"hand{'L' if s < 0 else 'R'}", name="hand")
    # the head: a bigger cream box knocked a little askew (the one exception on his grid)
    a3 = math.radians(3)

    def hr(x, y, z):  # a point on the head, turned 3 degrees about the neck
        return (x * math.cos(a3) + (z - 0.74) * math.sin(a3), y, -x * math.sin(a3) + (z - 0.74) * math.cos(a3) + 0.74)
    hd = m.carve(CREAM, [(-0.34, 0.74), (0.34, 0.74), (0.34, 1.3), (-0.34, 1.3)],
                 [(-0.24, 0.74), (0.24, 0.74), (0.24, 1.3), (-0.24, 1.3)], rot=(0, 3, 0), about=(0, 0, 0.74),
                 node="head", name="head")
    dress(hd, "bot-kraft", kraft(seed=25, panel=2), normal=0.35, rough=0.75, scale=1.0)
    # glue tabs left unglued: white trapezoids standing off the head's edges (the paper's back shows)
    panels(m, PAPER, [[hr(-0.12, -0.235, 1.3), hr(0.24, -0.235, 1.3), hr(0.2, -0.33, 1.4), hr(-0.07, -0.33, 1.4)]],
           t=0.03, node="head", name="tabTop")
    panels(m, PAPER, [[hr(0.34, 0.1, 1.2), hr(0.34, -0.1, 1.2), hr(0.42, -0.07, 1.14), hr(0.42, 0.07, 1.14)]], t=0.03,
           node="head", name="tabSide")
    # the face is printed on a dark screen, not modelled
    sy = -0.255
    m.slab(INK, [(-0.27, 0.82), (0.27, 0.82), (0.27, 1.22), (-0.27, 1.22)], 0.02, loc=(0, sy + 0.005, 0),
           rot=(0, 3, 0), about=(0, 0, 0.74), node="head", name="screen")
    for x, h in ((-0.12, 0.1), (0.13, 0.07)):
        m.slab(GREEN, [(x - 0.035, 1.04), (x + 0.035, 1.04), (x + 0.035, 1.04 + h), (x - 0.035, 1.04 + h)], 0.01,
               loc=(0, sy - 0.006, 0), rot=(0, 3, 0), about=(0, 0, 0.74), glow=True, node="head", name="eye")
    m.slab(GREEN, [(-0.12, 0.93), (0.12, 0.93), (0.0, 0.88)], 0.01, loc=(0, sy - 0.006, 0), rot=(0, 3, 0),
           about=(0, 0, 0.74), glow=True, node="head", name="mouth")
    # a row of printed status lights under the screen: the grid, repeated
    for i in range(5):
        x = -0.2 + 0.1 * i
        m.slab(GREEN if i != 3 else AMBER, [(x - 0.02, 0.775), (x + 0.02, 0.775), (x + 0.02, 0.8), (x - 0.02, 0.8)],
               0.012, loc=(0, -0.242, 0), rot=(0, 3, 0), about=(0, 0, 0.74), glow=True, node="head", name="led")
    # antenna: a rolled stick; its paper pennant is a stiff sheet
    m.tube(KRAFT, [(-0.16, 0.0, 1.28), (-0.17, 0.0, 1.62)], 0.016, sides=4, node="head", name="antenna")

    def flag(u, v):
        z = 1.615 - 0.17 * v * (1 - 0.85 * u) - 0.085 * 0.85 * u
        return (-0.165 + 0.34 * u, -0.004 * u, z)
    pn = sheet(m, RED_P, flag, 6, 10, node="pennant", name="pennant")
    dress(pn, "bot-bellows", washi(seed=26, base=0.94), normal=0.5, rough=0.85, scale=3)

    bones = [("pelvis", (0, 0, 0.3), (0, 0, 0.5), None),
             ("chest", (0, 0, 0.5), (0, 0, 0.76), "pelvis"),
             ("head", (0, 0, 0.76), (0, 0, 1.25), "chest")]
    for s, n in ((-1, "L"), (1, "R")):
        bones += [(f"thigh.{n}", (s * 0.12, 0, 0.36), (s * 0.12, 0, 0.21), "pelvis"),
                  (f"shin.{n}", (s * 0.12, 0, 0.21), (s * 0.12, 0, 0.06), f"thigh.{n}"),
                  (f"foot.{n}", (s * 0.12, 0.04, 0.04), (s * 0.12, -0.16, 0.04), f"shin.{n}"),
                  (f"arm.{n}", (s * 0.22, 0, 0.68), (s * 0.33, -0.03, 0.48), "chest"),
                  (f"fore.{n}", (s * 0.33, -0.03, 0.48), (s * 0.36, -0.05, 0.26), f"arm.{n}"),
                  (f"hand.{n}", (s * 0.36, -0.05, 0.26), (s * 0.36, -0.05, 0.14), f"fore.{n}")]
    B = rest_frames(bones)
    Z = (0, 0, 0)

    def step(n, f0, up=85):
        """One march step of leg n starting at frame f0, 12 frames long, linear (no easing: a mechanism)."""
        return {f"thigh.{n}": [(f0, Z, "lin"), (f0 + 6, (up, 0, 0), "lin"), (f0 + 12, Z, "lin")],
                f"shin.{n}": [(f0, Z, "lin"), (f0 + 6, (-up, 0, 0), "lin"), (f0 + 12, Z, "lin")]}
    march = {}
    for f0, n in ((1, "L"), (13, "R"), (25, "L"), (37, "R")):
        for k, v in step(n, f0).items():
            march.setdefault(k, []).extend(v)
    for n, sgn in (("L", 1), ("R", -1)):   # arms swing against the legs, exactly
        march[f"arm.{n}"] = [(f, ((-25 if (i % 2 == 0) == (n == "R") else 25), 0, 0), "lin")
                             for i, f in enumerate((7, 19, 31, 43))]
        march[f"arm.{n}"] = [(1, Z, "lin")] + march[f"arm.{n}"] + [(48, Z, "lin")]
    march["head"] = [(1, Z), (48, Z)]
    march["chest"] = [(1, (-3, 0, 0)), (48, (-3, 0, 0))]        # proud: chest out for the whole drill
    clips = {
        # a fixed beat: the head ticks left and right every six frames, the arms swing as pendulums, linear
        "idle": twos(B, 24, {
            "head": [(1, (0, 0, 4)), (6, (0, 0, 4)), (7, (0, 0, -4), "snap"), (18, (0, 0, -4)), (19, (0, 0, 4), "snap"),
                     (24, (0, 0, 4))],
            "arm.L": [(1, (8, 0, 0)), (13, (-8, 0, 0), "lin"), (24, (8, 0, 0), "lin")],
            "arm.R": [(1, (-8, 0, 0)), (13, (8, 0, 0), "lin"), (24, (-8, 0, 0), "lin")],
        }),
        # does the same thing perfectly, forever: a march in place, four identical steps, a loop with no seam
        "signature": twos(B, 48, march),
        # clicked: the screen turns to you, the chest puffs, a stiff salute held exactly, then back, all linear
        "react": twos(B, 36, {
            "head": [(1, Z), (5, (-6, 0, 25), "lin"), (28, (-6, 0, 25)), (34, Z, "lin"), (36, Z)],
            "chest": [(1, Z), (5, (-6, 0, 0), "lin"), (28, (-6, 0, 0)), (34, Z, "lin"), (36, Z)],
            "arm.R": [(1, Z), (5, Z), (11, (-60, -95, 0), "lin"), (28, (-60, -95, 0)), (34, Z, "lin"), (36, Z)],
            "fore.R": [(1, Z), (5, Z), (11, (-10, 0, 100), "lin"), (28, (-10, 0, 100)), (34, Z, "lin"), (36, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "torso": "chest", "footL": "foot.L", "footR": "foot.R", "handL": "hand.L", "handR": "hand.R"},
               carry=["foot.L", "foot.R", "hand.L", "hand.R"],
               # a card pennant: stiff enough to stand out from its stick, a light breeze with gusts, settled by air
               cloth={"pennant": Cloth(pin="head", pin_fn=lambda co: 1.0 if co.x < -0.16 else max(0.0, 1 - (co.x + 0.16) / 0.06),
                                       mass=0.3, stiffness=80.0, bending=200.0, air=5.0, wind=(0.35, 0.1, 0.0),
                                       gust=1.5)},
               clips=clips)


# ================================================================ COW: the tent
def cow(m):
    flat(m)
    zr, an, af = 0.96, 17.0, 13.0          # spine height; the near side folded a little steeper than the far (by hand)
    sn, cn, sf, cf = (math.sin(math.radians(an)), math.cos(math.radians(an)), math.sin(math.radians(af)),
                      math.cos(math.radians(af)))

    def side(x, d, near, out=0.0):
        """A point on the card at x, d below the spine, on the near (-y) or far side; out: off the sheet."""
        if near:
            return (x, -(d * sn + out * cn), zr - d * cn + out * sn)
        return (x, d * sf + out * cf, zr - d * cf + out * sf)
    # the body: one card folded along the spine, closed at chest and rump (the gussets are its end caps); a loop at
    # every station so the spine bones bend it
    st = [(-0.56, 0.3), (-0.53, 0.46), (-0.5, 0.62), (-0.36, 0.62), (-0.22, 0.62), (-0.08, 0.61), (0.06, 0.61),
          (0.2, 0.6), (0.32, 0.6), (0.4, 0.6), (0.425, 0.46), (0.45, 0.32)]
    rings = [[(x, 0.0, zr + 0.001), side(x, d, True), side(x, d, False)] for x, d in st]
    body = loft(m, COWP, rings, name="body")
    dress(body, "cow-card", washi(seed=31, fibres=120, base=0.95, fibre=0.04, cloud=0.03), normal=1.0, rough=0.7,
          scale=2.5)
    # legs cut from the card and creased lengthwise into a V (three-sided), a loop at every fold; dark hooves
    legs = {"FN": (0.31, True, 0.04), "FF": (0.29, False, 0.0), "HN": (-0.38, True, -0.03), "HF": (-0.36, False, 0.02)}
    for k, (x, near, stp) in legs.items():
        y0 = side(x, 0.48, near)[1]
        yb = y0 * 1.35
        top, bot_ = (x, y0, 0.5), (x + stp, yb, 0.07)
        lg = m.tube(COWP, path([top, bot_], 7), [0.058, 0.056, 0.054, 0.052, 0.05, 0.048, 0.046, 0.044], sides=3,
                    name=f"leg{k}")
        dress(lg, "cow-card", washi(seed=32, base=0.95, fibre=0.04), normal=1.0, rough=0.7, scale=2.5)
        m.tube(SPOT, [(x + stp, yb, 0.08), (x + stp, yb, 0.0)], [0.047, 0.05], sides=3, name=f"hoof{k}")
    # the tail: a three-sided strip with a cut fringe tuft
    tl = m.tube(COWP, path([(-0.5, 0.0, 0.92), (-0.61, 0.0, 0.8), (-0.66, 0.0, 0.58)], 6), 0.026, sides=3, name="tail")
    dress(tl, "cow-card", washi(seed=33, base=0.95), normal=1.0, rough=0.7)
    panels(m, SPOT, [[(-0.69, 0.0, 0.6), (-0.63, 0.0, 0.6), (-0.6, 0.0, 0.42), (-0.64, 0.0, 0.47), (-0.66, 0.0, 0.4),
                      (-0.68, 0.0, 0.47), (-0.72, 0.0, 0.42)]], t=0.03, node="tuft", name="tuft")
    # the original's spots: corners turned down to show the card's black back (they ride the spine)
    panels(m, SPOT, [[side(-0.52, 0.0, True, 0.012), side(-0.2, 0.0, True, 0.012), side(-0.55, 0.32, True, 0.012)]],
           t=0.02, node="spotsH", name="spotRump")
    panels(m, SPOT, [[side(x, d, True, 0.012) for x, d in ((0.02, 0.14), (0.2, 0.2), (0.15, 0.42), (-0.05, 0.45),
                                                            (-0.11, 0.27))]], t=0.02, node="spotsC", name="spotFlank")
    panels(m, SPOT, [[side(x, d, False, 0.012) for x, d in ((-0.3, 0.0), (0.05, 0.0), (-0.12, 0.28))]], t=0.02,
           node="spotsH", name="spotFar")
    # the copy: a second sheet laid over the near side, hinged at the spine. Black on its back (the colour-change
    # flap), its own spots a little off the original's, its edge a step inside the body's: the faint second outline
    cp_out = [(-0.47, 0.0), (0.37, 0.0), (0.37, 0.4), (0.25, 0.5), (0.0, 0.47), (-0.22, 0.52), (-0.47, 0.44)]
    panels(m, SPOT, [[side(x, d, True, 0.026) for x, d in cp_out]], t=0.014, node="copy", name="copyBack")
    cpf = panels(m, COWP, [[side(x, d, True, 0.04) for x, d in cp_out]], t=0.014, node="copy", name="copyFront")
    dress(cpf, "cow-card", washi(seed=34, fibres=200, base=0.95, fibre=0.05, cloud=0.03), normal=1.0, rough=0.7,
          scale=2.5)
    panels(m, SPOT, [[side(-0.47, 0.0, True, 0.052), side(-0.17, 0.0, True, 0.052), side(-0.47, 0.3, True, 0.052)]],
           t=0.014, node="copy", name="copySpotRump")
    panels(m, SPOT, [[side(x + 0.05, d + 0.03, True, 0.052) for x, d in ((0.02, 0.14), (0.2, 0.2), (0.15, 0.42),
                                                                          (-0.05, 0.45), (-0.11, 0.27))]],
           t=0.014, node="copy", name="copySpotFlank")
    # the head: a box-pleated block crimped on at the shoulder, nose down; folded horns; ears turned up white
    hx = 0.36
    hd = m.carve(COWP, [(hx, 0.86), (hx + 0.16, 1.1), (hx + 0.3, 1.06), (hx + 0.38, 0.72), (hx + 0.26, 0.62),
                        (hx + 0.08, 0.7)], [(-0.15, 0.6), (0.15, 0.6), (0.15, 1.12), (-0.15, 1.12)], node="head",
                 name="head")
    dress(hd, "cow-card", washi(seed=35, base=0.95, fibre=0.05), normal=1.0, rough=0.7, scale=2.5)
    m.carve(PINK, [(hx + 0.24, 0.6), (hx + 0.42, 0.66), (hx + 0.41, 0.8), (hx + 0.28, 0.79)],
            [(-0.16, 0.58), (0.16, 0.58), (0.16, 0.81), (-0.16, 0.81)], node="head", name="muzzle")
    for y in (-0.06, 0.06):
        m.slab(SPOT, [(hx + 0.4, 0.7), (hx + 0.42, 0.7), (hx + 0.42, 0.74), (hx + 0.4, 0.74)], 0.03, loc=(0, y, 0),
               rot=(0, 0, 0), node="head", name="nostril")
    for s_, h in ((-1, 0.22), (1, 0.16)):
        m.lathe(BONE, [(0.045, 0.0), (0.0, h)], sides=3, loc=(hx + 0.2, s_ * 0.1, 1.02), rot=(s_ * -28, 0, 0),
                about=(hx + 0.2, s_ * 0.1, 1.04), node="head", name="horn")
    for s_, n_ in ((-1, "N"), (1, "F")):
        panels(m, PAPER, [[(hx + 0.14, s_ * 0.14, 1.04), (hx + 0.14, s_ * 0.14, 0.9), (hx + 0.06, s_ * 0.36, 0.94)]],
               t=0.02, node=f"ear{n_}", name="ear")
    for y in (-0.157, 0.157):
        m.slab(INK, [(hx + 0.24, 0.96), (hx + 0.31, 0.96), (hx + 0.27, 0.92)], 0.012, loc=(0, y, 0), node="head",
               name="eye")

    bones = [("hips", (-0.48, 0, 0.62), (-0.05, 0, 0.64), None),
             ("chest", (-0.05, 0, 0.64), (0.36, 0, 0.66), "hips"),
             ("copy", (-0.47, 0, zr), (0.37, 0, zr), "hips"),
             ("head", (0.42, 0, 0.88), (0.72, 0, 0.8), "chest"),
             ("ear.N", (0.5, -0.14, 0.97), (0.42, -0.36, 0.94), "head"),
             ("ear.F", (0.5, 0.14, 0.97), (0.42, 0.36, 0.94), "head"),
             ("tail1", (-0.5, 0, 0.92), (-0.61, 0, 0.8), "hips"),
             ("tail2", (-0.61, 0, 0.8), (-0.66, 0, 0.58), "tail1")]
    for k, (x, near, stp) in legs.items():
        y0 = side(x, 0.48, near)[1]
        yb = y0 * 1.35
        knee = (x + stp * 0.5, (y0 + yb) / 2, 0.28)
        par = "chest" if k[0] == "F" else "hips"
        bones += [(f"leg.{k}", (x, y0, 0.5), knee, par), (f"shin.{k}", knee, (x + stp, yb, 0.02), f"leg.{k}")]
    B = rest_frames(bones)
    Z = (0, 0, 0)
    clips = {
        # placid: a slow chewing nod, the tail swings once each way, one ear flicks late; nothing else moves
        "idle": twos(B, 72, {
            "head": [(1, Z), (18, (4, 0, 0)), (36, Z), (54, (4, 0, 0)), (72, Z)],
            "tail1": [(1, (0, 0, 0)), (24, (0, 0, 18)), (48, (0, 0, -14)), (72, (0, 0, 0))],
            "tail2": [(1, Z), (30, (0, 0, 14)), (54, (0, 0, -10)), (72, Z)],
            "ear.N": [(1, Z), (44, Z), (46, (25, 0, 0), "snap"), (50, (25, 0, 0)), (56, Z, "io"), (72, Z)],
            "hips": [(1, Z), (36, (0, 0.8, 0)), (72, Z)],
        }),
        # then there are two: a long lag, the copied side peels off the spine and opens out like a page, she turns to
        # look at it, unbothered, and folds it back down
        "signature": twos(B, 84, {
            "copy": [(1, Z), (14, Z), (34, (-70, 0, 0), "io"), (58, (-70, 0, 0)), (76, Z, "io"), (84, Z)],
            "head": [(1, Z), (20, Z), (36, (6, 0, -30), "io"), (56, (6, 0, -30)), (74, Z, "io"), (84, Z)],
            "ear.N": [(1, Z), (36, Z), (40, (20, 0, 0), "io"), (56, (20, 0, 0)), (66, Z), (84, Z)],
            "tail1": [(1, Z), (30, Z), (44, (0, 0, -16)), (70, (0, 0, 10)), (84, Z)],
            "leg.HN": [(1, Z), (20, Z), (28, (0, -6, 0)), (36, Z), (84, Z)],
        }, loop=False),
        # touched: nothing for a beat (the lag), then the copy jumps a little off her side, her head swings round to
        # you, ears up, tail flicks; everything settles slowly back into one cow
        "react": twos(B, 48, {
            "copy": [(1, Z), (10, Z), (14, (-22, 0, 0), "in"), (20, (-12, 0, 0), "back"), (40, Z, "io"), (48, Z)],
            "head": [(1, Z), (10, Z), (18, (-8, 0, -25), "out"), (34, (-8, 0, -25)), (46, Z, "io"), (48, Z)],
            "ear.N": [(1, Z), (12, Z), (14, (-30, 0, 0), "snap"), (30, (-30, 0, 0)), (40, Z), (48, Z)],
            "ear.F": [(1, Z), (12, Z), (14, (30, 0, 0), "snap"), (30, (30, 0, 0)), (40, Z), (48, Z)],
            "tail1": [(1, Z), (12, Z), (16, (0, 20, 0), "in"), (22, (0, -8, 0)), (30, Z), (48, Z)],
            "tail2": [(1, Z), (14, Z), (18, (0, 25, 0), "in"), (26, (0, -10, 0)), (34, Z), (48, Z)],
            "chest": [(1, Z), (10, Z), (16, (0, 0, -4), "out"), (40, Z, "io"), (48, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "earN": "ear.N", "earF": "ear.F", "tuft": "tail2", "spotsH": "hips",
                      "spotsC": "chest", "copy": "copy"},
               carry=["copy", "ear.N", "ear.F"],
               clips=clips)

if __name__ == "__main__":
    rig.main("paper", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})
