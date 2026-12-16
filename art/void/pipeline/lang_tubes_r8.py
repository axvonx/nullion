"""Soft tubes, round 8: the four residents rigged and animated.

The language (round 6): every body is ONE fat bean swept along a curved spine and painted in bands; limbs are boneless
rubber-hose tubes ending in mittens; dot eyes, one bigger. Here each bean is one continuous mesh (tubes_kit.bean_mesh),
so it bends on its spine bones; each limb carries a chain of 3-4 bones laid along its own curve, so it curls like a
hose instead of hinging. Motion: rubber-hose animation (Iwerks/Disney, Steamboat Willie, 1928): limbs curl, there are
no elbows to break, holds are clean. Each character takes the idiom at its own tempo (see card.json).

Run: Blender -b --factory-startup --python blender/lang_tubes_r8.py -- r8 [char]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
import numpy as np
import bpy
from mathutils import Vector, Euler, noise

import kit
import proc
import rig
from kit import rounded
from rig import Rig, Clip, Cloth
import tubes_kit as tk
from tubes_kit import Bean, bean_mesh, bands, Keys, chain, finish

tk.check_bone_convention()

# drafted colours (this language's own; card.json's palettes remap them)
PLUM, HOODC, CAPEC, HOLLOWC, LAMP = "#3b2d55", "#1f1830", "#2a1f3d", "#0b0812", "#ffb347"
INKC, MITT, WOODC, BLADE = "#17131f", "#f1e6cf", "#8d5a33", "#cfd6de"
SKIRT, CARDI, SKINC, HAIRC, YARNC, YARNDK, SWATCH, NEEDLE, CHEEK = (
    "#d9a23c", "#df7c98", "#efc9a9", "#f4f1ea", "#e6474d", "#a32a36", "#86d3a4", "#bfc6cf", "#f29aa2")
TIN, TINDK, SCREENC, PHOSPHOR, BULB = "#9fabbf", "#3d4658", "#15232a", "#8af0b0", "#ffc24d"
SCARF, SHAWL = "#7d2f45", "#9b8cc9"
HIDE, SPOT, MUZZLE, HORN, HOOFC, BELL = "#f3ecdc", "#1b1820", "#ff97c4", "#eadfc2", "#2c2228", "#f3b23a"


def orient(t):
    """Euler degrees that turn +z onto direction t."""
    t = Vector(t).normalized()
    return (math.degrees(-math.asin(max(-1, min(1, t.y)))), math.degrees(math.atan2(t.x, t.z)), 0)


def hose(m, c, ctrl, r0, r1, n=14, sides=8, node="body", name="hose", glow=False, top="flat"):
    """A rubber-hose limb: one tube on a Bezier, tapering, enough rings to curl smoothly."""
    b = Bean(ctrl, [(0, r0), (1, r1)], top=top, bottom="flat", n=n)
    return bean_mesh(m, b, lambda s, p: c, sides=sides, node=node, name=name, glow=glow)


def mitten(m, c, at, d, r, thumb, node, name="mitt"):
    """A round mitten (a short capsule along d) with a thumb nub toward `thumb`."""
    at, d = Vector(at), Vector(d).normalized()
    b = Bean([at - d * r * 1.2, at + d * r * 1.2], [(0, r), (1, r * 0.95)], top="round", bottom="round", n=2, caps=3)
    bean_mesh(m, b, lambda s, p: c, sides=8, node=node, name=name)
    tv = Vector(thumb).normalized()
    m.ball(c, tuple(at - d * r * 0.2 + tv * r * 0.9), r * 0.45, sides=6, node=node, name=name + "-thumb")


def dot_eyes(m, c, x, z, dx, r, big=1.3, tilt=0.0, glow=False, ring=None, node="face", name="eye", y0=-3):
    for sgn, k in ((-1, 1.0), (1, big)):
        o = (x + sgn * dx, y0, z + sgn * tilt)
        if ring:
            m.stick(ring, o, (0, 1, 0), r * 1.9 * k, disc=True, sides=10, node=node, name=f"{name}-ring{sgn}")
        m.stick(c, o, (0, 1, 0), r * k, glow=glow, sides=8, node=node, name=f"{name}{sgn}")


def crescent(x0, z0, x1, z1, bulge, width, n=14):
    outer, inner = [], []
    for i in range(n + 1):
        t = i / n
        x, z = x0 + (x1 - x0) * t, z0 + (z1 - z0) * t + bulge * math.sin(math.pi * t ** 0.8)
        w = width * max((1 - t) ** 0.7, 0.08)
        outer.append((x, z + w * 0.5)); inner.append((x, z - w * 0.5))
    return outer + list(reversed(inner[:-1]))


def sheet(m, c, rows, cols, at, node, name, hem=None):
    """A single-layer cloth sheet: at(i/cols, j/rows) -> point; hem(i) -> extra drop of the bottom row (ragged)."""
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new("UVMap")
    vs = []
    for j in range(rows + 1):
        row = []
        for i in range(cols + 1):
            p = Vector(at(i / cols, j / rows))
            if hem and j == rows:
                p.z -= hem(i)
            row.append(bm.verts.new(p))
        vs.append(row)
    for j in range(rows):
        for i in range(cols):
            f = bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
            for lp, uv in zip(f.loops, ((i / cols, 1 - j / rows), ((i + 1) / cols, 1 - j / rows),
                                       ((i + 1) / cols, 1 - (j + 1) / rows), (i / cols, 1 - (j + 1) / rows))):
                lp[uvl].uv = uv
    o = m._obj(bm, f"{m.id}-{name}")
    o.data.uv_layers.active = o.data.uv_layers["UVMap"]
    return m._done(o, c, node, False, True)


def texture(o, name, vh, strength, rough):
    """Linear sampling everywhere: soft tubes are painted, not pixel-crisp."""
    val, hgt = vh
    return proc.texture(o, name, val, hgt, normal_strength=strength, roughness=rough, interp="Linear")


# ================================================================== the reaper
def reaper(m):
    """The lounging driver: a tall bean leaning back in a C under a proud hood and a cocked chauffeur cap, one arm
    akimbo, the other on a scythe whose shaft bends like a shepherd's crook; a short driver's cape with one ragged
    hem (his one rough edge)."""
    b = Bean([(0, 0, 0), (0, 0, 0.6), (0.0, 0.10, 1.1), (-0.09, 0.17, 1.58)],
             [(0, 0.36), (0.08, 0.39), (0.45, 0.27), (0.64, 0.21), (0.78, 0.25), (1.0, 0.24)], n=24)
    body = bean_mesh(m, b, bands((0.66, PLUM), (2, HOODC)), sides=18, grow=[(0.66, 1.5, 1.06)], amp=0.006,
                     nscale=2.0, seed=1, vrep=1.0, name="bean")
    texture(body, "tubes-reaper-gouache", tk.gouache(seed=1, streak=(1.0, 10.0), turns=2), 1.2, 0.95)
    hc = b.pos(0.84)
    m.stick(HOLLOWC, (hc.x, -3, hc.z - 0.02), (0, 1, 0), 0.15, scale=(0.95, 1.2, 1), disc=True, sides=14,
            node="face", name="face")
    dot_eyes(m, LAMP, hc.x, hc.z, 0.055, r=0.03, big=1.35, tilt=0.012, glow=True, node="face")
    # the chauffeur cap, cocked
    top = b.pos(0.95)
    t = b.tan(0.95)
    rot = orient(t); rot = (rot[0] + 10, rot[1] - 14, 0)
    cap = m.lathe(INKC, [(0.17, 0), (0.18, 0.06), (0.26, 0.12), (0.27, 0.15), (0.2, 0.175), (0, 0.18)], loc=top,
                  rot=rot, sides=16, node="cap", name="crown")
    finish(cap, 0.55)
    visor = m.slab(INKC, rounded([(-0.16, 0), (0.16, 0), (0.12, 0.11), (0, 0.14), (-0.12, 0.11)], 2), 0.025,
                   loc=(top.x - 0.02, top.y - 0.15, top.z + 0.02), rot=(112, -14, 0), about=(top.x, top.y - 0.15, top.z),
                   node="cap", name="visor")
    finish(visor, 0.25)
    m.stick(LAMP, (top.x - 0.03, -3, top.z + 0.08), (0, 1, 0), 0.03, glow=True, node="cap", name="badge")
    # arms: left akimbo, right on the shaft
    shL = b.side(0.58, (-1, 0, 0), 0.75)
    armL = [shL, shL + Vector((-0.24, -0.02, -0.08)), Vector((-0.42, -0.08, 0.62)), Vector((-0.28, -0.1, 0.62))]
    hose(m, PLUM, armL, 0.07, 0.052, name="armL")
    mitten(m, MITT, (-0.27, -0.11, 0.62), (1, 0, 0), 0.06, (0, 0, 1), node="mittL")
    shR = b.side(0.58, (1, 0, 0), 0.75)
    hand = Vector((0.47, -0.22, 0.86))
    armR = [shR, shR + Vector((0.2, 0, -0.08)), hand + Vector((0, 0.12, 0.05)), hand + Vector((0, 0.02, 0))]
    hose(m, PLUM, armR, 0.07, 0.052, name="armR")
    mitten(m, MITT, hand, (0, 0, 1), 0.065, (-1, 0, 0), node="mittR")
    # the scythe: crook shaft (rubber-hose too: nothing is a straight stick) and a glossy crescent
    shaft = Bean([(0.43, -0.22, 0.04), (0.52, -0.22, 1.0), (0.56, -0.22, 1.82), (0.26, -0.22, 1.88)],
                 [(0, 0.03), (1, 0.026)], top="flat", n=24)
    sh = bean_mesh(m, shaft, lambda s, p: WOODC, sides=8, node="scythe", name="shaft", vrep=4)
    texture(sh, "tubes-reaper-wood", tk.hide(seed=4), 2.0, 0.7)
    bl = m.slab(BLADE, crescent(0.30, 1.86, -0.52, 1.5, 0.12, 0.17), 0.03, loc=(0, -0.22, 0), node="scythe",
                name="blade", smooth=True)
    tk.planar_uv(bl, (0, 2), 1.5)
    gv, gh = proc.pattern("grain", size=64, scale=12.0, seed=2)
    proc.texture(bl, "tubes-reaper-blade", 0.95 + 0.05 * gv, gh, normal_strength=0.4, roughness=0.18, interp="Linear")
    m.ball(INKC, (0.13, -0.26, 0.06), 0.07, scale=(1, 1.6, 0.85), sides=8, node="toes", name="toeR")
    m.ball(INKC, (-0.13, -0.26, 0.06), 0.07, scale=(1, 1.6, 0.85), sides=8, node="toes", name="toeL")
    # the driver's cape: pinned round the shoulders, hanging behind to the knees, one ragged hem
    s_top = 0.62
    rnd = random.Random(7)
    hem = [0.0] + [rnd.uniform(0.0, 0.09) * (1 if i % 2 else 0.35) for i in range(1, 14)] + [0.0]

    def cape_at(u, v):
        z = 1.08 - v * 0.72
        s = min(range(400), key=lambda i: abs(b.pos(i / 400).z - z)) / 400
        c = b.pos(s)
        rr = b.r(s) + 0.015 + 0.03 * v
        ang = math.radians(-95 + 190 * u)          # around the back (+y), from the right shoulder to the left
        return (c.x + rr * math.sin(ang) * 1.05, c.y + rr * math.cos(ang), z)
    cape = sheet(m, CAPEC, 12, 14, cape_at, "cape", "cape", hem=lambda i: hem[i])
    texture(cape, "tubes-reaper-cape", tk.gouache(seed=9, streak=(3.0, 6.0)), 2.0, 1.0)
    # a driver's muffler: one long wool tail from the hood's step down his front, off-centre
    zs = [b.pos(i / 400).z for i in range(401)]

    def muff_at(u, v):
        z = 1.07 - v * 0.5
        s_ = min(range(401), key=lambda i: abs(zs[i] - z)) / 400
        c = b.pos(s_)
        x = c.x - 0.1 + 0.1 * u + 0.03 * v
        dx = x - c.x
        y = c.y - math.sqrt(max((b.r(s_) + (0.022 if v > 0 else -0.01)) ** 2 - dx * dx, 0.0))
        return (x, y, z)
    muff = sheet(m, SCARF, 12, 3, muff_at, "muffler", "muffler", hem=lambda i: 0.02 * (i % 2))
    texture(muff, "tubes-reaper-muffler", tk.knit(cols=4, rows=24, drift=0.0, seed=1), 2.0, 1.0)

    bones = [("root", (0, 0, 0), (0, 0, 0.2), None), ("spine", (0, 0, 0.2), tuple(b.pos(0.38)), "root"),
             ("chest", tuple(b.pos(0.38)), tuple(b.pos(0.62)), "spine"),
             ("head", tuple(b.pos(0.62)), tuple(b.pos(0.97)), "chest"),
             ("cap", tuple(top), tuple(top + t * 0.2), "head")]
    bones += chain("armL", armL, 3, "chest", s0=0.22) + chain("armR", armR, 3, "chest", s0=0.22)
    k = lambda: Keys(bones)

    idle = k()
    idle.rot("head", [(1, (0, 0, 0)), (30, (0, 0, 0)), (33, (2, 0, 18)), (60, (2, 0, 18)), (63, (0, 0, 0)), (72, (0, 0, 0))])
    idle.rot("cap", [(1, (0, 0, 0)), (31, (0, 0, 0)), (35, (0, 0, -4)), (38, (0, 0, 0)), (72, (0, 0, 0))])

    sig = k()
    sig.rot("chest", [(1, (0, 0, 0)), (16, (-7, 0, 0)), (22, (-8, 0, 0)), (25, (14, 0, 4)), (46, (14, 0, 4)), (62, (0, 0, 0)), (66, (0, 0, 0))])
    sig.rot("spine", [(1, (0, 0, 0)), (16, (-3, 0, 0)), (22, (-3, 0, 0)), (25, (6, 0, 0)), (46, (6, 0, 0)), (62, (0, 0, 0)), (66, (0, 0, 0))])
    sig.spread("armR", 3, [(1, (0, 0, 0)), (16, (-30, 0, 10)), (22, (-34, 0, 12)), (25, (70, 0, -20)), (46, (70, 0, -20)),
                           (62, (0, 0, 0)), (66, (0, 0, 0))], weights=[0.65, 0.25, 0.1])
    sig.rot("head", [(1, (0, 0, 0)), (16, (-6, 0, 0)), (22, (-6, 0, 0)), (25, (12, 0, 10)), (46, (12, 0, 10)), (62, (0, 0, 0)), (66, (0, 0, 0))])

    react = k()
    react.rot("head", [(1, (0, 0, 0)), (12, (0, 0, 16)), (40, (0, 0, 16)), (52, (0, 0, 0)), (56, (0, 0, 0))])
    for i, pose in enumerate(((-35, 100, -10), (-20, 40, -25), (-15, 30, -10))):
        react.rot(f"armL.{i}", [(1, (0, 0, 0)), (8, (0, 0, 0)), (18, pose), (34, pose), (48, (0, 0, 0)), (56, (0, 0, 0))])
    react.rot("cap", [(1, (0, 0, 0)), (18, (0, 0, 0)), (22, (18, 0, 0)), (30, (18, 0, 0)), (34, (0, 0, 0)), (56, (0, 0, 0))])
    react.loc("cap", [(1, (0, 0, 0)), (18, (0, 0, 0)), (22, (0, 0, 0.05)), (30, (0, 0, 0.05)), (34, (0, 0, 0)), (56, (0, 0, 0))])

    return Rig(bones=bones, deform=["body"],
               rigid={"face": "head", "cap": "cap", "mittL": "armL.2", "mittR": "armR.2", "scythe": "armR.2",
                      "toes": "root"},
               carry=["cap"],
               cloth={"cape": Cloth(pin="chest", pin_z=1.05, pin_fade=0.12, mass=0.35, stiffness=12.0, bending=0.6,
                                    wind=(0.05, 0.25, 0.0), gust=2.0, air=3.0),
                      "muffler": Cloth(pin="chest", pin_z=1.03, pin_fade=0.05, mass=0.3, stiffness=15.0, bending=1.0,
                                       gust=1.0, air=4.0)},
               clips={"idle": Clip(72, idle.out), "signature": Clip(66, sig.out, loop=False),
                      "react": Clip(56, react.out, loop=False)})


# ================================================================== NaN
def nan(m):
    """The pear who knits: a wide lumpy pear hunched over her work; skirt, cardigan, face and a white hair helmet are
    stretches of one bean. Each hand holds a needle (they cross in an X), a knitted swatch hangs from them,
    and the big yarn ball leans on her hem with a strand up to her hand."""
    b = Bean([(0, 0, 0), (0, 0, 0.45), (0.0, -0.1, 0.85), (0.07, -0.2, 1.3)],
             [(0, 0.42), (0.1, 0.47), (0.33, 0.42), (0.57, 0.25), (0.64, 0.205), (0.75, 0.235), (1, 0.225)], n=24)
    lump = dict(amp=0.02, nscale=2.6, seed=3, sides=18)
    sk = bean_mesh(m, b, lambda s, p: SKIRT, a=0.0, b=0.36, name="skirt", **lump)
    texture(sk, "tubes-nan-felt", tk.gouache(size=256, seed=5, streak=(2.0, 16.0), turns=3), 1.2, 1.0)
    cd = bean_mesh(m, b, lambda s, p: CARDI, a=0.36, b=0.64, name="cardigan", vrep=1.6, **lump)
    texture(cd, "tubes-nan-knit", tk.knit(cols=20, rows=22, drift=0.3, seed=2), 1.5, 1.0)
    hd = bean_mesh(m, b, bands((0.84, SKINC), (2, HAIRC)), a=0.64, b=1.0, grow=[(0.84, 1.5, 1.08)], name="head",
                   **dict(lump, amp=0.008))
    finish(hd, 0.7)          # skin and hair stay bare: a painted face, no brush texture across it
    tip = b.pos(0.97)
    m.ball(HAIRC, (tip.x - 0.03, tip.y + 0.12, tip.z + 0.05), 0.1, sides=12, node="face", name="bun")
    hc = b.pos(0.79)
    dot_eyes(m, INKC, hc.x, hc.z, 0.075, r=0.022, big=1.2, tilt=-0.01, ring="#ffffff", node="face")
    for sgn in (-1, 1):
        m.stick(CHEEK, (hc.x + sgn * 0.12, -3, hc.z - 0.07), (0, 1, 0), 0.035, disc=True, sides=10, node="face",
                name=f"blush{sgn}")
    hands = {-1: Vector((-0.09, -0.5, 0.6)), 1: Vector((0.1, -0.5, 0.62))}
    arms = {}
    for sgn, side in ((-1, "L"), (1, "R")):
        sh = b.side(0.55, (sgn, -0.3, 0), 0.75)
        h = hands[sgn]
        arms[side] = [sh, sh + Vector((0.18 * sgn, -0.05, -0.12)), h + Vector((0.12 * sgn, 0.08, -0.05)), h]
        a = hose(m, CARDI, arms[side], 0.065, 0.05, name=f"arm{side}")
        texture(a, f"tubes-nan-sleeve{side}", tk.knit(cols=8, rows=26, drift=0.3, seed=4 + sgn), 2.0, 1.0)
        mitten(m, SKINC, h, (-sgn * 0.3, -1, 0.3), 0.055, (0, 0, 1), node=f"mitt{side}")
    # the needles, one in each hand, crossing in an X; knobs on the ends
    for side, (p0, p1, p2) in (("L", ((-0.12, -0.52, 0.56), (0.12, -0.56, 0.8), (0.34, -0.58, 1.02))),
                               ("R", ((0.13, -0.52, 0.58), (-0.1, -0.56, 0.8), (-0.3, -0.58, 0.98)))):
        nb = Bean([p0, p1, p2], [(0, 0.018), (0.9, 0.016), (1, 0.004)], top="flat", n=8)
        nd = bean_mesh(m, nb, lambda s, p: NEEDLE, sides=8, node=f"needle{side}", name=f"needle{side}")
        finish(nd, 0.15, 0.8)
        m.ball(LAMP, p2, 0.035, sides=8, node=f"needle{side}", name=f"knob{side}")
    # the swatch: a knitted piece hanging off the needles (stiff knit cloth, pinned along its cast-on row)
    def sw(u, v):
        return (-0.13 + 0.26 * u + 0.02 * v * v, -0.548 - (0.06 if v > 0 else 0) - 0.04 * v,
                0.70 - 0.25 * v)
    swatch = sheet(m, SWATCH, 10, 9, sw, "swatch", "swatch", hem=lambda i: 0.015 * math.sin(i * 1.7))
    texture(swatch, "tubes-nan-swatch", tk.knit(cols=9, rows=10, drift=0.9, seed=11), 2.5, 1.0)
    # her shawl: a knitted triangle round the shoulders, its point hanging down her back
    zs = [b.pos(i / 400).z for i in range(401)]

    def shawl_at(u, v):
        z = 0.95 - v * 0.4
        s_ = min(range(401), key=lambda i: abs(zs[i] - z)) / 400
        c = b.pos(s_)
        a = math.radians((-115 + 230 * u) * (1 - 0.8 * v))
        rr = b.r(s_) + (-0.012 if v == 0 else 0.02 + 0.03 * v)
        return (c.x + rr * math.sin(a), c.y + rr * math.cos(a), z)
    shawl = sheet(m, SHAWL, 12, 16, shawl_at, "shawl", "shawl", hem=lambda i: 0.025 * (i % 2))
    texture(shawl, "tubes-nan-shawl", tk.knit(cols=26, rows=12, drift=0.25, seed=7), 2.5, 1.0)
    # the yarn ball, the focal: fuzzy, wrapped, with a lazy strand up to her right hand
    yb = Vector((0.52, -0.22, 0.22))
    ball = m.lathe(YARNC, [(0.0, -0.22), (0.12, -0.19), (0.2, -0.1), (0.22, 0.0), (0.2, 0.1), (0.12, 0.19), (0, 0.22)],
                   loc=yb, rot=(20, 30, 0), sides=28, node="yarn", name="ball")
    proc._uv_cylinder(ball, yb.z - 0.25, yb.z + 0.25, 3.0)
    texture(ball, "tubes-nan-yarn", tk.wound(seed=3), 1.5, 1.0)
    for k, (rx, ry) in enumerate(((70, 10), (40, 80), (100, -40))):
        pts = [Vector((math.cos(a) * 0.222, math.sin(a) * 0.222, 0)) for a in (2 * math.pi * i / 16 for i in range(17))]
        e = Euler((math.radians(rx), math.radians(ry), 0)).to_matrix()
        m.tube(YARNDK, [yb + e @ p for p in pts], 0.012, sides=5, node="yarn", name=f"wrap{k}")
    proc.scatter(m, YARNC, ball, count=110, length=0.014, radius=0.004, tip=0.0, jitter=0.7, min_dist=0.02, sides=4,
                 sink=0.5, seed=6, node="yarn", name="fuzz")
    hose(m, YARNC, [yb + Vector((-0.1, -0.16, 0.06)), Vector((0.38, -0.72, 0.3)), Vector((0.3, -0.62, 0.62)),
                    Vector((0.13, -0.53, 0.6))], 0.014, 0.014, n=12, sides=5, node="yarn", name="strand")
    m.ball(INKC, (0.16, -0.36, 0.06), 0.07, scale=(1, 1.6, 0.85), sides=8, node="toes", name="toeR")
    m.ball(INKC, (-0.16, -0.36, 0.06), 0.07, scale=(1, 1.6, 0.85), sides=8, node="toes", name="toeL")

    bones = [("root", (0, 0, 0), (0, 0, 0.2), None), ("spine", (0, 0, 0.2), tuple(b.pos(0.36)), "root"),
             ("chest", tuple(b.pos(0.36)), tuple(b.pos(0.62)), "spine"),
             ("head", tuple(b.pos(0.62)), tuple(b.pos(0.97)), "chest"),
             ("yarn", (0.52, -0.22, 0.0), (0.52, -0.22, 0.3), None)]
    bones += chain("armL", arms["L"], 3, "chest", s0=0.25) + chain("armR", arms["R"], 3, "chest", s0=0.25)
    k = lambda: Keys(bones)

    def knitting(kk, beats, sgn_start=1):
        """Needles going: the hands alternate, a stab and a pull; `beats` are the frames (uneven: the stutter)."""
        for side, sg in (("R", 1), ("L", -1)):
            ks = []
            for i, f in enumerate(beats):
                ph = (1 if i % 2 == 0 else -1) * sg * sgn_start
                ks.append((f, (-15 * ph, 0, 10 * ph * sg) if 0 < i < len(beats) - 1 else (0, 0, 0)))
            kk.spread(f"arm{side}", 3, ks, weights=[0.3, 0.35, 0.35])

    idle = k()
    knitting(idle, [1, 6, 11, 17, 20, 26, 33, 40])
    idle.rot("head", [(1, (3, -3, 0)), (14, (5, 3, 2)), (21, (5, 3, 2)), (27, (2, -2, -1)), (40, (3, -3, 0))])
    idle.rot("chest", [(1, (2, 0, 0)), (20, (4, 0, 1)), (40, (2, 0, 0))])

    sig = k()
    knitting(sig, [1, 4, 7, 10, 12, 15, 18, 21, 24, 28])
    for side, sg in (("L", -1), ("R", 1)):
        # shoulder and forearm lift; the mitten counter-turns so the swatch faces you
        for i, w, extra in ((0, 0.6, (0, 0, 0)), (1, 0.4, (0, 0, 0)), (2, 0.0, (45, 0, 0))):
            up = lambda a, b: tuple(x * w + e for x, e in zip((a, 0, b * sg), extra))
            sig.rot(f"arm{side}.{i}", [(28, (0, 0, 0)), (36, up(-85, -14)), (40, up(-78, -12)), (56, up(-78, -12)),
                                       (68, (0, 0, 0)), (72, (0, 0, 0))])
    sig.rot("head", [(1, (4, 0, 0)), (28, (6, 0, 0)), (36, (-10, 8, 6)), (40, (-8, 12, 8)), (56, (-8, 12, 8)),
                     (68, (3, 0, 0)), (72, (3, 0, 0))])
    sig.rot("chest", [(1, (2, 0, 0)), (28, (5, 0, 0)), (36, (-6, 0, 0)), (56, (-6, 0, 0)), (68, (2, 0, 0)), (72, (2, 0, 0))])
    sig.rot("yarn", [(1, (0, 0, 0)), (30, (0, 0, 0)), (40, (-30, 0, 0)), (60, (-30, 0, 0)), (72, (-30, 0, 0))])
    sig.loc("yarn", [(1, (0, 0, 0)), (30, (0, 0, 0)), (40, (0, -0.1, 0)), (72, (0, -0.1, 0))])

    react = k()
    react.rot("spine", [(1, (0, 0, 0)), (5, (8, 0, 0)), (10, (-6, 0, 0)), (16, (6, 0, 2)), (22, (-2, 0, 0)), (30, (0, 0, 0)), (40, (0, 0, 0))])
    react.loc("root", [(1, (0, 0, 0)), (5, (0, 0, -0.02)), (10, (0, 0, 0.14)), (15, (0, 0, 0)), (19, (0, 0, 0.03)), (23, (0, 0, 0)), (40, (0, 0, 0))])
    for side, sg in (("L", -1), ("R", 1)):
        react.spread(f"arm{side}", 3, [(1, (0, 0, 0)), (5, (5, 0, 0)), (10, (-60, 0, -25 * sg)), (16, (-30, 0, -10 * sg)),
                                      (24, (5, 0, 0)), (32, (0, 0, 0)), (40, (0, 0, 0))], weights=[0.45, 0.3, 0.25])
    react.rot("head", [(1, (0, 0, 0)), (5, (8, 0, 0)), (10, (-12, 0, 0)), (16, (8, 8, 0)), (21, (0, -6, 0)),
                       (27, (2, 4, 0)), (33, (0, -2, 0)), (40, (0, 0, 0))])

    return Rig(bones=bones, deform=["body"],
               rigid={"face": "head", "mittL": "armL.2", "mittR": "armR.2", "needleL": "armL.2", "needleR": "armR.2",
                      "yarn": "yarn", "toes": "root"},
               carry=["yarn"],
               cloth={"swatch": Cloth(pin="armR.2", pin_z=0.675, pin_fade=0.03, mass=0.3, stiffness=40.0, bending=5.0,
                                      air=6.0, collide_rigid=False),
                      "shawl": Cloth(pin="chest", pin_z=0.92, pin_fade=0.08, mass=0.25, stiffness=12.0, bending=0.8,
                                     air=3.0)},
               clips={"idle": Clip(40, idle.out), "signature": Clip(72, sig.out, loop=False),
                      "react": Clip(40, react.out, loop=False)})


# ================================================================== the kernel bot
def bot(m):
    """The box with a noodle arm: a soft panelled bean on two short hose legs under a carved TV head with a glowing
    face, one long noodle arm up overhead (its gesture), the other hanging in an S, a question-mark antenna.
    Riveted on a grid, with one deliberate exception: a single amber rivet."""
    b = Bean([(0, 0, 0.2), (0, 0, 0.45), (0.0, 0.0, 0.65), (0.03, 0.02, 0.95)],
             [(0, 0.3), (0.25, 0.37), (0.7, 0.34), (1, 0.3)], n=18)
    body = bean_mesh(m, b, bands((0.2, TINDK), (2, TIN)), sides=20, grow=[(-1, 0.2, 1.04)], name="body")
    texture(body, "tubes-bot-panels", tk.panels(cols=8, rows=4, wear_u=0.1, wear_v=0.75), 4.0, 0.45)
    m.stick(LAMP, (0.08, -3, 0.62), (0, 1, 0), 0.06, disc=True, sides=12, glow=True, name="led")
    legs = {}
    for sgn, side in ((-1, "L"), (1, "R")):
        legs[side] = [(0.13 * sgn, 0, 0.32), (0.16 * sgn, -0.02, 0.17), (0.2 * sgn, -0.02, 0.12), (0.18 * sgn, -0.04, 0.07)]
        hose(m, TINDK, legs[side], 0.06, 0.055, n=10, name=f"leg{side}")
        at = Vector((0.18 * sgn, -0.1, 0.06))
        bt = Bean([at + Vector((0, 0.13, 0)), at - Vector((0, 0.12, 0))], [(0, 0.07), (1, 0.075)], top="round",
                  bottom="round", n=3, caps=3)
        o = bean_mesh(m, bt, lambda s, p: INKC, sides=10, node=f"boot{side}", name=f"boot{side}")
        finish(o, 0.35)
    # the TV head, carved; panels and a bezel of rivets
    front = rounded([(-0.34, 0), (0.34, 0), (0.36, 0.44), (-0.33, 0.46)], 2)
    side = rounded([(-0.23, 0), (0.18, 0.04), (0.18, 0.42), (-0.23, 0.46)], 2)
    hdm = m.carve(TIN, front, side, loc=(0.0, 0.0, 0.88), rot=(0, -6, 0), node="head", name="tv")
    tk.planar_uv(hdm, (0, 2), 1.0)
    texture(hdm, "tubes-bot-tv", tk.panels(cols=3, rows=2, wear_u=0.8, wear_v=0.3, seed=2), 3.0, 0.4)
    scr = m.slab(SCREENC, rounded([(-0.26, 0.07), (0.26, 0.07), (0.27, 0.38), (-0.25, 0.39)], 2), 0.03,
                 loc=(0, -0.22, 0.88), rot=(0, -6, 0), about=(0, -0.22, 0.88), node="head", name="screen", smooth=True)
    finish(scr, 0.08)
    dot_eyes(m, PHOSPHOR, 0.02, 1.15, 0.1, r=0.04, big=1.3, tilt=0.015, glow=True, node="head")
    hose(m, PHOSPHOR, [(-0.08, -0.25, 1.03), (-0.02, -0.26, 0.98), (0.06, -0.26, 0.99), (0.12, -0.25, 1.05)], 0.016,
         0.016, n=8, sides=6, glow=True, node="head", name="smile")
    for row_z in (0.935, 1.255):
        for i in range(8):
            x = -0.21 + 0.06 * i
            odd = (row_z > 1 and i == 5)          # the one deliberate exception
            m.stick(LAMP if odd else TINDK, (x, -3, row_z + x * 0.105), (0, 1, 0), 0.018 if not odd else 0.024,
                    sides=8, node="head", name=f"rivet{row_z:.1f}-{i}", glow=odd)
    antenna = [(0.14, 0, 1.28), (0.12, 0, 1.5), (0.38, 0, 1.56), (0.3, 0, 1.4)]
    hose(m, TINDK, antenna, 0.024, 0.02, n=14, sides=8, name="antenna")
    m.ball(BULB, (0.3, 0, 1.37), 0.05, sides=10, glow=True, node="bulb", name="bulb")
    m.lathe(TINDK, [(0.0, 0.0), (0.03, 0.005), (0.035, 0.03), (0.0, 0.035)], loc=(0.3, 0, 1.385), sides=10, node="bulb",
            name="socket")
    armR = [(0.3, 0, 0.65), (0.72, -0.05, 0.6), (0.7, -0.08, 1.2), (0.6, -0.08, 1.36)]
    armL = [(-0.3, 0, 0.65), (-0.6, 0, 0.6), (-0.4, -0.05, 0.3), (-0.55, -0.1, 0.22)]
    for side, ctrl in (("R", armR), ("L", armL)):
        a = hose(m, TIN, ctrl, 0.055, 0.045, n=20, name=f"arm{side}")
        texture(a, f"tubes-bot-arm{side}", tk.panels(cols=4, rows=10, wear_u=0.5, wear_v=0.5, seed=3), 2.0, 0.45)
    mitten(m, INKC, (0.6, -0.08, 1.4), (0, 0, 1), 0.07, (-1, 0, 0), node="mittR")
    mitten(m, INKC, (-0.56, -0.105, 0.2), (-0.3, 0, -1), 0.07, (1, 0, 0), node="mittL")

    bones = [("root", (0, 0, 0), (0, 0, 0.2), None), ("pelvis", (0, 0, 0.2), (0, 0, 0.55), "root"),
             ("chest", (0, 0, 0.55), (0.03, 0.02, 0.9), "pelvis"), ("head", (0.03, 0.02, 0.9), (0.03, 0.0, 1.3), "chest")]
    bones += chain("antenna", antenna, 3, "head", s0=0.15)
    bones += chain("armR", armR, 4, "chest", s0=0.18) + chain("armL", armL, 3, "chest", s0=0.25)
    bones += chain("legL", legs["L"], 2, "pelvis", s0=0.3) + chain("legR", legs["R"], 2, "pelvis", s0=0.3)
    k = lambda: Keys(bones)
    BEAT = 12

    idle = k()
    wave = [(1 + BEAT * i, (0, 0 if i % 2 == 0 else 24, 0)) for i in range(5)]
    idle.spread("armR", 4, wave, weights=[0.15, 0.25, 0.3, 0.3])
    idle.spread("antenna", 3, [(1 + BEAT * i, (0, (6 if i % 2 else -6) if 0 < i < 4 else 0, 0)) for i in range(5)])
    idle.rot("head", [(1 + BEAT * i, (0, 0, (3 if i % 2 else 0))) for i in range(5)])

    sig = k()
    stepL = [(1, (0, 0, 0)), (7, (-60, 0, 0)), (13, (0, 0, 0)), (31, (-60, 0, 0)), (37, (0, 0, 0)), (49, (0, 0, 0))]
    stepR = [(1, (0, 0, 0)), (13, (0, 0, 0)), (19, (-60, 0, 0)), (25, (0, 0, 0)), (43, (-60, 0, 0)), (49, (0, 0, 0))]
    sig.spread("legL", 2, stepL, weights=[0.6, 0.4]); sig.spread("legR", 2, stepR, weights=[0.6, 0.4])
    sig.loc("legL.0", [(f, (0, 0, 0.07 if r[0] else 0)) for f, r in stepL])
    sig.loc("legR.0", [(f, (0, 0, 0.07 if r[0] else 0)) for f, r in stepR])
    sig.rot("pelvis", [(1, (0, 0, 0)), (7, (0, -3, 0)), (13, (0, 0, 0)), (19, (0, 3, 0)), (25, (0, 0, 0)),
                       (31, (0, -3, 0)), (37, (0, 0, 0)), (43, (0, 3, 0)), (49, (0, 0, 0))])
    sig.rot("chest", [(1, (0, 0, 0)), (7, (0, 3, 0)), (13, (0, 0, 0)), (19, (0, -3, 0)), (25, (0, 0, 0)),
                      (31, (0, 3, 0)), (37, (0, 0, 0)), (43, (0, -3, 0)), (49, (0, 0, 0))])
    sig.spread("armL", 3, [(1, (0, 0, 0)), (7, (25, 0, 0)), (13, (0, 0, 0)), (19, (-25, 0, 0)), (25, (0, 0, 0)),
                           (31, (25, 0, 0)), (37, (0, 0, 0)), (43, (-25, 0, 0)), (49, (0, 0, 0))])
    sig.spread("armR", 4, [(1, (0, 0, 0)), (13, (0, 14, 0)), (25, (0, 0, 0)), (37, (0, 14, 0)), (49, (0, 0, 0))],
               weights=[0.15, 0.25, 0.3, 0.3])
    sig.spread("antenna", 3, [(1 + 6 * i, (6 if i % 2 else 0, 0, 0)) for i in range(9)])

    react = k()
    react.rot("head", [(1, (0, 0, 0)), (4, (0, 0, 0)), (6, (0, 0, 22)), (30, (0, 0, 22)), (33, (0, 0, 0)), (36, (0, 0, 0))])
    react.spread("antenna", 3, [(1, (0, 0, 0)), (4, (0, 0, 0)), (6, (-28, 0, 0)), (9, (18, 0, 0)), (12, (-10, 0, 0)),
                                (15, (5, 0, 0)), (18, (0, 0, 0)), (36, (0, 0, 0))])
    for i, pose in enumerate(((0, -10, 0), (0, -15, 0), (-25, -25, 0), (-30, -35, 0))):
        react.rot(f"armR.{i}", [(1, (0, 0, 0)), (6, (0, 0, 0)), (10, pose), (28, pose), (33, (0, 0, 0)), (36, (0, 0, 0))])
    react.rot("chest", [(1, (0, 0, 0)), (6, (0, 0, 0)), (10, (-4, 0, 0)), (28, (-4, 0, 0)), (33, (0, 0, 0)), (36, (0, 0, 0))])

    return Rig(bones=bones, deform=["body"],
               rigid={"glow": "chest", "head": "head", "bulb": "antenna.2", "mittR": "armR.3", "mittL": "armL.2",
                      "bootL": "legL.1", "bootR": "legR.1"},
               clips={"idle": Clip(49, idle.out, interp="LINEAR"), "signature": Clip(49, sig.out, interp="LINEAR"),
                      "react": Clip(36, react.out, interp="LINEAR", loop=False)})


# ================================================================== COW
def cow(m):
    """The long bean: a horizontal cream bean with a sagging back on four hose legs, side-on, the head turned to face
    you with a big glossy muzzle and lyre horns; ink patches painted by noise straight onto the bean; an S tail with
    a combed tuft. Inside her head sits a copy of it, a little smaller, with its patch in the wrong place."""
    b = Bean([(-0.56, 0, 0.66), (-0.2, 0, 0.55), (0.2, 0, 0.56), (0.42, 0, 0.7)],
             [(0, 0.27), (0.25, 0.32), (0.7, 0.31), (1, 0.27)], top="round", bottom="round", n=52)
    off = Vector((3.1, 1.7, 0.4))

    body = bean_mesh(m, b, lambda s, p: HIDE, sides=40, amp=0.008, nscale=2.0, seed=2, name="body", vrep=1.0 / b.L)
    hv, hh = tk.hide(size=256, seed=2)
    hv, hh = np.kron(hv, np.ones((4, 4))), np.kron(hh, np.ones((4, 4)))     # the hair grain stays 256, upsampled
    patches = tk.ink_patches(b, off, size=1024)
    # image rows run top-down in proc's _image: flip so row j is v = j / (size - 1)
    proc.texture(body, "tubes-cow-hide", (0.97 + 0.03 * hv) * patches[::-1], hh, normal_strength=0.5, roughness=0.75, interp="Linear")
    m.stick(MUZZLE, (-0.02, 0.0, 0.0), (0, 0, 1), 0.06, scale=(1.2, 1, 0.8), sides=10, node="udder", name="udder")
    legs = []
    for i, (x, y) in enumerate(((-0.36, -0.13), (-0.32, 0.14), (0.24, -0.14), (0.28, 0.13))):
        ctrl = [(x, y, 0.5), (x + 0.04, y, 0.3), (x - 0.03, y, 0.12), (x, y, 0.0)]
        lb = Bean(ctrl, [(0, 0.075), (1, 0.07)], top="flat", bottom="flat", n=10)
        bean_mesh(m, lb, bands((0.8, HIDE), (2, HOOFC)), sides=10, grow=[(0.8, 1.5, 1.1)], name=f"leg{i}")
        legs.append(ctrl)
    neck = [(0.25, 0, 0.66), (0.4, 0, 0.74), (0.46, -0.04, 0.84), (0.5, -0.08, 0.92)]
    hose(m, HIDE, neck, 0.17, 0.13, n=10, sides=16, name="neck")
    h = Bean([(0.46, 0.04, 0.84), (0.52, -0.1, 1.0), (0.56, -0.24, 0.88), (0.57, -0.28, 0.72)],
             [(0, 0.16), (0.35, 0.2), (0.6, 0.17), (1, 0.17)], top="round", bottom="round", n=12, caps=4)
    sk = bean_mesh(m, h, lambda s, p: HIDE, a=0.0, b=0.66, sides=16, node="head", name="skull")
    finish(sk, 0.75)          # bare: hide streaks pinched into rings at the forehead pole
    mz = bean_mesh(m, h, lambda s, p: MUZZLE, a=0.66, b=1.0, sides=16, scale=1.05, node="head", name="muzzle")
    finish(mz, 0.3)
    eyes = []
    for sgn in (-1, 1):
        m.stick(INKC, (0.57 + sgn * 0.06, -3, 0.8), (0, 1, 0), 0.025, scale=(1, 1.4, 0.5), node="head", name=f"nostril{sgn}")
    for sgn, kk in ((-1, 1.0), (1, 1.2)):
        eyes.append(m.stick(INKC, (0.54 + sgn * 0.08, -3, 0.98 - sgn * 0.01), (0, 1, 0), 0.028 * kk, node="head",
                            name=f"eye{sgn}"))
    for sgn in (-1, 1):
        base = Vector((0.53 + sgn * 0.1, -0.06, 1.08))
        hn = hose(m, HORN, [base, base + Vector((0.12 * sgn, 0, 0.0)), base + Vector((0.2 * sgn, 0, 0.12)),
                            base + Vector((0.16 * sgn, -0.02, 0.24))], 0.042, 0.012, n=12, sides=8, node="head",
                  name=f"horn{sgn}", top="round")
        finish(hn, 0.4)
        ear = Vector((0.53 + sgn * 0.16, -0.02, 0.98))
        Bean_ = Bean([ear - Vector((0.05 * sgn, 0, 0)), ear + Vector((0.14 * sgn, 0, -0.04))], [(0, 0.04), (1, 0.055)],
                     top="round", n=3, caps=3)
        bean_mesh(m, Bean_, bands((0.45, HIDE), (2, MUZZLE)), sides=10, node=f"ear{'L' if sgn < 0 else 'R'}",
                  name=f"ear{sgn}")
    bell = m.lathe(BELL, [(0.02, 0.0), (0.07, 0.02), (0.06, 0.08), (0.03, 0.12), (0, 0.13)], loc=(0.42, -0.1, 0.55),
                   sides=14, node="bell", name="bell")
    finish(bell, 0.2, 0.9)
    # the copy: the same head at 93%, hidden inside the first (it touches only at the poles), its patch misplaced
    def copy_paint(s, p):
        return SPOT if (p - Vector((0.5, -0.05, 1.0))).length < 0.11 else HIDE
    bean_mesh(m, h, copy_paint, a=0.0, b=0.66, sides=16, scale=0.93, node="copy", name="copy-skull")
    bean_mesh(m, h, lambda s, p: MUZZLE, a=0.66, b=1.0, sides=16, scale=1.05 * 0.93, node="copy", name="copy-muzzle")
    for i, e in enumerate(eyes):
        ec = Vector([sum(v.co[j] for v in e.data.vertices) / len(e.data.vertices) for j in range(3)])
        sc = min((h.pos(i2 / 200) for i2 in range(201)), key=lambda q: (q - ec).length)
        m.ball(INKC, tuple(sc + (ec - sc) * 0.9), 0.026, scale=(1, 0.5, 1), sides=8, node="copy", name=f"copy-eye{i}")
    tail = [(-0.5, 0.02, 0.74), (-0.86, 0.03, 0.78), (-0.66, 0.03, 1.02), (-0.8, 0.03, 1.15)]
    hose(m, HIDE, tail, 0.034, 0.024, n=18, sides=8, name="tail")
    tuft = m.ball(SPOT, (-0.8, 0.03, 1.17), 0.045, sides=10, node="tuft", name="tuft")
    proc.scatter(m, SPOT, tuft, count=22, length=0.07, radius=0.012, tip=0.0, jitter=0.5, min_dist=0.012, sides=4,
                 comb=(-0.3, 0, 1), comb_mix=0.5, seed=3, node="tuft", name="tuft-hair",
                 region=lambda p, n: n.z > -0.2)

    hb = h.pos(0.0)
    bones = [("root", (0, 0, 0), (0, 0, 0.3), None), ("spine", (-0.45, 0, 0.62), (0.0, 0, 0.56), "root"),
             ("chest", (0.0, 0, 0.56), (0.3, 0, 0.64), "spine")]
    bones += chain("neck", neck, 2, "chest", s0=0.3)
    bones += [("head", tuple(Vector(neck[-1])), (0.54, -0.12, 1.12), "neck.1"),
              ("copy", (0.54, -0.14, 0.9), (0.54, -0.14, 1.1), "head"),
              ("earL", (0.42, -0.02, 0.98), (0.30, -0.02, 0.95), "head"),
              ("earR", (0.64, -0.02, 0.98), (0.76, -0.02, 0.95), "head")]
    bones += chain("tail", tail, 4, "spine", s0=0.1)
    for i, ctrl in enumerate(legs):
        bones += chain(f"leg{i}", ctrl, 2, "spine" if i < 2 else "chest", s0=0.3)
    k = lambda: Keys(bones)

    idle = k()
    idle.rot("head", [(1, (0, 0, 0)), (12, (0, 0, 2.5)), (24, (0, 0, -1)), (36, (0, 0, 2.5)), (48, (0, 0, 0)),
                      (60, (2, 0, 2)), (72, (0, 0, -1)), (84, (0, 0, 2)), (96, (0, 0, 0))])
    idle.spread("tail", 4, [(1, (0, 0, 0)), (32, (0, 14, 38)), (64, (0, -10, -32)), (96, (0, 0, 0))],
                weights=[0.1, 0.2, 0.3, 0.4])
    idle.rot("earR", [(1, (0, 0, 0)), (58, (0, 0, 0)), (61, (0, 0, -35)), (64, (0, 0, 5)), (68, (0, 0, 0)), (96, (0, 0, 0))])

    sig = k()
    sig.spread("tail", 4, [(1, (0, 0, 0)), (14, (0, 0, 0)), (20, (0, 25, -40)), (26, (0, 10, -10)), (34, (0, 0, 0)), (96, (0, 0, 0))],
               weights=[0.1, 0.2, 0.3, 0.4])
    sig.loc("copy", [(1, (0, 0, 0)), (30, (0, 0, 0)), (54, (-0.22, -0.12, 0.3)), (74, (-0.22, -0.12, 0.3)),
                     (92, (0, 0, 0)), (96, (0, 0, 0))])
    sig.rot("copy", [(1, (0, 0, 0)), (34, (0, 0, 0)), (56, (0, 12, -30)), (74, (0, 12, -30)), (90, (0, 0, 0)), (96, (0, 0, 0))])
    sig.rot("head", [(1, (0, 0, 0)), (40, (0, 0, 0)), (56, (-6, 0, -14)), (74, (-6, 0, -14)), (90, (0, 0, 0)), (96, (0, 0, 0))])
    sig.rot("earL", [(1, (0, 0, 0)), (44, (0, 0, 0)), (48, (0, 0, 25)), (54, (0, 0, 0)), (96, (0, 0, 0))])

    react = k()
    react.rot("head", [(1, (0, 0, 0)), (9, (0, 0, 0)), (12, (-14, 0, 10)), (16, (2, 0, 0)), (20, (-16, 0, -8)),
                       (26, (0, 0, 0)), (40, (2, 0, 0)), (48, (0, 0, 0))])
    for ear, sg in (("earL", 1), ("earR", -1)):
        react.rot(ear, [(1, (0, 0, 0)), (9, (0, 0, 0)), (12, (0, 0, 30 * sg)), (15, (0, 0, 0)), (20, (0, 0, 35 * sg)),
                        (24, (0, 0, -5 * sg)), (30, (0, 0, 0)), (48, (0, 0, 0))])
    react.spread("tail", 4, [(1, (0, 0, 0)), (9, (0, 0, 0)), (13, (0, 40, 0)), (28, (0, 40, 0)), (44, (0, 0, 0)), (48, (0, 0, 0))],
                 weights=[0.4, 0.3, 0.2, 0.1])
    react.rot("spine", [(1, (0, 0, 0)), (28, (0, 0, 0)), (36, (0, -3, 0)), (48, (0, 0, 0))])

    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "copy": "copy", "earL": "earL", "earR": "earR", "bell": "neck.1",
                      "udder": "spine", "tuft": "tail.3"},
               clips={"idle": Clip(96, idle.out), "signature": Clip(96, sig.out, loop=False),
                      "react": Clip(48, react.out, loop=False)})


CAST = {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow}
if __name__ == "__main__":
    rig.main("tubes", CAST)
