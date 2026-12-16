"""Appliance toys, round 8: the four residents as rigged, animated wind-up tin toys.

Run: Blender -b --factory-startup --python blender/lang_appliance_r8.py -- r8 [char]

How they are built (see appliance_tin.py): tin shells are rigid and ride one bone each, the way a tin toy's
pressed parts ride its axles and hinges; only rubber bellows, cords and yarn bend. Every joint wears a red enamel
cap; every resident has the brass key in its back, and the key turns while the spring runs.

How they move: like their mechanism. Keys are LINEAR (a cam or a crank does not ease in and out), beats are fixed,
a spring runs down and stops dead with one small tip, a ratchet advances in clicks. Each character's tempo and
cadence come from its personality card: the reaper holds and strikes once, NaN stutters, the bot keeps an exact
beat, the cow lags and then moves slowly.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import kit
import proc
import rig
from kit import *
from rig import Rig, Clip, Cloth
from appliance_tin import (TINRED, BRASS, GLASS, RUBBER, finish, tex, uv_box, uv_cyl, uv_grid, crinkle, litho_knit,
                           litho_panel, hide, crepe, grain, ragged_end, st, chamfer, slabbox, drum, cap_x, cap_z, wheel,
                           tinfoot, windkey, panelface, bellows, cord, sheet, lathe_r)

L = "LINEAR"




def still(n, v=(0, 0, 0)):
    return [(1, v), (n, v)]


def spin(n, turns=1.0, axis=1, steps=None):
    """A key or ring turning steadily (or in `steps` ratchet clicks) over n frames."""
    def rot(a):
        r = [0, 0, 0]; r[axis] = a; return tuple(r)
    if not steps:
        return [(1, rot(0)), (n, rot(360 * turns))]
    out, per = [], (n - 1) / steps
    for k in range(steps):
        f0 = 1 + round(k * per)
        out += [(f0, rot(360 * turns * k / steps)), (f0 + max(1, round(per * 0.7)), rot(360 * turns * k / steps)),
                (f0 + round(per), rot(360 * turns * (k + 1) / steps))]
    return sorted(dict((f, v) for f, v in out).items())


# ================================================================ reaper: the coffin-cabinet chauffeur
def reaper(m):
    """A tall crinkle-enamel coffin case on four tin wheels, a tin cowl with lamp eyes, a chauffeur's cap trailing a
    crepe mourning weeper, rubber bellows arms, the scythe held upright."""
    # base: chassis on the root, wheels on their axles
    finish(slabbox(m, BOTDARK, (-0.2, 0.2), (-0.15, 0.15), (0.05, 0.17), ch=0.03, node="base", name="chassis"), 0.5)
    for sy, ax in ((-1, "axleF"), (1, "axleB")):
        for sx in (-1, 1):
            wheel(m, sx * 0.225, sy * 0.095, 0.07, 0.07, 0.06, node=ax, name=f"wheel{sx}{sy}")
    # the coffin case: widest at the shoulders, crinkle enamel (the matte, close-wrinkled paint of instrument cases)
    front = rounded(mirror_x([(0.17, 1.17), (0.3, 0.96), (0.22, 0.15)]), 1)
    side = rounded([(-0.16, 1.17), (0.14, 1.17), (0.18, 0.96), (0.15, 0.15), (-0.18, 0.15), (-0.21, 0.96)], 1)
    case = m.carve(ROBE, front, side, node="case", name="coffin")
    uv_box(case, 3.0)
    v, h = crinkle(128, 24.0, 2)
    tex(case, "crinkle", v, h, 0.7, 0.95)
    inner = rounded(mirror_x([(0.11, 1.08), (0.21, 0.93), (0.15, 0.25)]), 1)
    lid = m.slab(VIOLET, inner, 0.03, loc=(0, -0.2, 0), rot=(-1.5, 0, 0), about=(0, -0.2, 0.6), node="case", name="lid")
    uv_box(lid, 2.0)
    # tufted coffin satin pressed into the tin: a diamond grid of shallow seams (the brass studs sit at the tufts)
    import numpy as np
    yy, xx = np.mgrid[0:128, 0:128] / 128
    d1, d2 = np.abs(((xx + yy) * 3) % 1 - 0.5), np.abs(((xx - yy) * 3) % 1 - 0.5)
    h = np.clip(np.minimum(d1, d2) * 5, 0, 1) ** 0.6
    tex(lid, "tuft", 0.9 + 0.1 * h, h, 1.0, 0.5)
    for k, z in enumerate((5 / 6, 4 / 6, 3 / 6, 2 / 6)):
        for sx in (-1, 1):
            finish(st(m, BRASS, (sx / 12, -1.5, z), (0, 1, 0), 0.024, sides=6, node="case", name=f"btn{k}{sx}"), 0.25, 0.0)
    cap_z(m, 0, 0, 1.13, 1.2, 0.13, node="case", name="neck")
    for sx in (-1, 1):
        cap_x(m, sx * 0.27, sx * 0.355, 0.0, 0.95, 0.075, node="case", name=f"shoulder{sx}")
    # the cowl: a tin hood with a dark face window, lamp eyes and a grille
    z0, W, H, D = 1.17, 0.2, 0.44, 0.19
    hf = rounded(mirror_x([(0.0, z0 + H), (0.12, z0 + H - 0.015), (W, z0 + H - 0.12), (W * 1.03, z0 + 0.14), (W * 0.8, z0)]), 1)
    hs = rounded([(-D, z0 + 0.16), (-D * 0.8, z0 + H - 0.08), (-0.02, z0 + H), (D * 0.9, z0 + H - 0.14), (D, z0),
                  (-D * 0.85, z0)], 1)
    cowl = m.carve(ROBE, hf, hs, node="head", name="cowl")
    uv_box(cowl, 3.0)
    cv_, ch_ = crinkle(128, 24.0, 2)
    tex(cowl, "crinkle-cowl", cv_, ch_, 0.7, 0.95)
    st(m, HOLLOW, (0, -1.5, z0 + 0.2), (0, 1, 0), 0.125, scale=(0.95, 1.1, 1), disc=True, node="head", name="win")
    panelface(m, 0, z0 + 0.2, 0.95, node="head", name="f")
    # the chauffeur's cap: its own bone, so it can be lifted
    zt = z0 + H
    finish(m.lathe(INK, [(0.0, zt - 0.07), (0.15, zt - 0.07), (0.185, zt + 0.01), (0.245, zt + 0.07), (0.245, zt + 0.11),
                         (0.0, zt + 0.12)], sides=12, node="cap", name="crown"), 0.8)
    finish(m.slab(STEEL, rounded([(-0.15, zt + 0.02), (0.15, zt + 0.02), (0.1, zt - 0.025), (-0.1, zt - 0.025)], 1), 0.13,
                  loc=(0, -0.2, 0), rot=(-14, 0, 0), about=(0, -0.2, zt), node="cap", name="peak"), 0.12, 1.0)
    finish(m.lathe(STEEL, [(0.0, zt + 0.035), (0.222, zt + 0.035), (0.238, zt + 0.06), (0.0, zt + 0.06)], sides=12,
                   node="cap", name="band"), 0.2, 0.8)
    finish(st(m, BRASS, (0, -1.5, zt + 0.08), (0, 1, 0), 0.03, node="cap", name="badge"), 0.25, 0.0)
    # the weeper: a crepe streamer from the back of the cap, its free end cut ragged (his one ragged edge)
    rows, cols = 18, 6
    wp = sheet(m, INK, rows, cols, lambda u, w: ((u - 0.5) * (0.13 + 0.05 * w), 0.23 + 0.06 * w + 0.02 * w * w,
                                                    zt + 0.07 - 0.66 * w), node="weeper")
    uv_grid(wp, cols, rows)
    cv, ch = crepe(128, 4)
    tex(wp, "crepe", cv, ch, 1.2, 1.0, alpha=ragged_end(128, teeth=4, depth=0.16, seed=7))
    # arms: rubber bellows from the shoulder caps; black claws; the scythe in the right claw
    hand_r, hand_l = (0.46, -0.3, 0.66), (-0.42, -0.1, 0.6)
    bellows(m, RUBBER, [(0.31, 0, 0.95), (0.42, -0.12, 0.84), (0.46, -0.27, 0.69)], 0.05, 7, node="arms", name="armR")
    bellows(m, RUBBER, [(-0.31, 0, 0.95), (-0.42, -0.03, 0.78), (-0.42, -0.09, 0.63)], 0.05, 7, node="arms", name="armL")
    finish(m.ball(INK, hand_r, 0.058, sides=8, node="handR", name="clawR"), 0.4)
    finish(m.ball(INK, hand_l, 0.058, sides=8, node="handL", name="clawL"), 0.4)
    x, y = hand_r[0], hand_r[1]
    sh = m.tube(WOOD, [(x, y, 0.03), (x, y, 1.9)], 0.026, sides=6, node="scythe", name="shaft")
    uv_box(sh, 6.0)
    gv, gh = grain(64, 12.0, 4)
    tex(sh, "shaftgrain", 0.88 + 0.12 * gv, gh, 1.0, 0.7)
    cap_z(m, x, y, 1.8, 1.86, 0.045, node="scythe", name="bladering")
    z1, R_ = 1.9, 1.0
    blade = rounded([(x + 0.05, z1 + 0.03), (x - 0.18 * R_, z1 + 0.09), (x - 0.48 * R_, z1 + 0.07), (x - 0.78 * R_, z1 - 0.02),
                     (x - 0.98 * R_, z1 - 0.19), (x - 0.7 * R_, z1 - 0.08), (x - 0.38 * R_, z1 - 0.03), (x - 0.02, z1 - 0.05)], 2)
    bl = m.slab(STEEL, blade, 0.03, loc=(0, y, 0), node="scythe", name="blade")
    uv_box(bl, 4.0)
    tex(bl, "blade", 0.94 + 0.06 * gv, gh, 0.5, 0.12, metal=0.6)          # the only shine
    edge = rounded([(x - 0.96 * R_, z1 - 0.18), (x - 0.7 * R_, z1 - 0.075), (x - 0.38 * R_, z1 - 0.025), (x - 0.15 * R_, z1 - 0.02),
                    (x - 0.38 * R_, z1 - 0.005), (x - 0.72 * R_, z1 - 0.05)], 1)
    m.slab(WHITE, edge, 0.034, loc=(0, y, 0), node="scythe", glow=True, name="edge")
    # a crepe mourning ribbon tied under the blade ring: two tails, one hanging in front of the shaft, one behind
    finish(m.ball(INK, (x, y, 1.8), 0.042, scale=(1, 1, 0.8), sides=8, node="scythe", name="knot"), 1.0)
    for nd, dy, dx in (("ribbonA", -0.048, 0.012), ("ribbonB", 0.048, -0.01)):
        rb = sheet(m, INK, 14, 5, lambda u, v, dy=dy, dx=dx: (x + dx + (u - 0.5) * 0.05 + 0.03 * v * (1 if dx > 0 else -1),
                                                             y + dy + 0.01 * v * (1 if dy > 0 else -1), 1.8 - 0.36 * v),
                   node=nd)
        uv_grid(rb, 5, 14)
        tex(rb, "ribbon" + nd, cv, ch, 1.2, 1.0, alpha=ragged_end(128, teeth=1, depth=0.25, seed=3))
    kh, kt = windkey(m, 0.1, 0.15, 0.72, s=1.25, yaw=50)

    bones = [
        ("root", (0, 0, 0), (0, 0, 0.12), None),
        ("axle.F", (-0.27, -0.095, 0.07), (0.27, -0.095, 0.07), "root"),
        ("axle.B", (-0.27, 0.095, 0.07), (0.27, 0.095, 0.07), "root"),
        ("spine", (0, 0, 0.17), (0, 0, 1.13), "root"),
        ("head", (0, 0, 1.15), (0, 0, 1.55), "spine"),
        ("cap", (0, 0, 1.56), (0, 0, 1.76), "head"),
        ("key", kh, kt, "spine"),
        ("upperarm.R", (0.31, 0, 0.95), (0.42, -0.12, 0.84), "spine"),
        ("forearm.R", (0.42, -0.12, 0.84), (0.46, -0.27, 0.69), "upperarm.R"),
        ("hand.R", (0.46, -0.3, 0.66), (0.46, -0.3, 0.56), "forearm.R"),
        ("upperarm.L", (-0.31, 0, 0.95), (-0.42, -0.03, 0.78), "spine"),
        ("forearm.L", (-0.42, -0.03, 0.78), (-0.42, -0.09, 0.63), "upperarm.L"),
        ("hand.L", (-0.42, -0.1, 0.62), (-0.42, -0.1, 0.52), "forearm.L"),
    ]
    rigid = {"base": "root", "axleF": "axle.F", "axleB": "axle.B", "case": "spine", "head": "head", "cap": "cap",
             "key": "key", "handR": "hand.R", "handL": "hand.L", "scythe": "hand.R"}
    # idle: utterly still; only the spring runs (the key clicks round) and the crepe stirs
    idle = Clip(96, {"key": spin(96, 1, steps=4)}, interp=L)
    # signature: one stroke. Hold; the scythe lifts a little (the cam winding up); a three-frame stroke down across
    # him to a hard diagonal; hold dead still; one small nod: done. The weeper keeps swinging after he stops.
    sig = Clip(72, {
        "hand.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (26, (0, 0, 14)), (29, (0, 0, -52)), (72, (0, 0, -52))],
        "forearm.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (26, (8, 0, 0)), (29, (-6, 0, 0)), (72, (-6, 0, 0))],
        "head": [(1, (0, 0, 0)), (29, (0, 0, 0)), (31, (0, 12, 0)), (48, (0, 12, 0)), (52, (14, 12, 0)), (72, (14, 12, 0))],
        "spine": [(1, (0, 0, 0)), (29, (0, 0, 0)), (31, (2, 0, 0)), (34, (0, 0, 0)), (72, (0, 0, 0))],
    }, interp=L, loop=False)
    # react: the cap pops up off his head on its spring and tips forward, then drops back with a click
    react = Clip(36, {
        "cap": [(1, (0, 0, 0)), ("loc", 1, (0, 0, 0)), (4, (8, 0, 0)), ("loc", 4, (0, 0.12, 0.0)), (20, (8, 0, 0)),
                ("loc", 20, (0, 0.12, 0.0)), (24, (0, 0, 0)), ("loc", 24, (0, 0, 0)), (36, (0, 0, 0)), ("loc", 36, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (4, (10, 0, 0)), (20, (10, 0, 0)), (24, (0, 0, 0)), (36, (0, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (4, (-35, 0, 0)), (20, (-35, 0, 0)), (24, (0, 0, 0)), (36, (0, 0, 0))],
    }, interp=L, loop=False)
    # arrive: rolls in on its wheels, stops dead with a small forward tip, settles
    d = 0.5
    turn = math.degrees(d / 0.07)
    arrive = Clip(48, {
        "root": [("loc", 1, (0, 0, -d)), ("loc", 24, (0, 0, 0)), ("loc", 48, (0, 0, 0))],
        "axle.F": [(1, (0, -turn, 0)), (24, (0, 0, 0)), (48, (0, 0, 0))],
        "axle.B": [(1, (0, -turn, 0)), (24, (0, 0, 0)), (48, (0, 0, 0))],
        "spine": [(1, (0, 0, 0)), (24, (0, 0, 0)), (27, (6, 0, 0)), (31, (-1.5, 0, 0)), (34, (0, 0, 0)), (48, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (25, (0, 0, 0)), (29, (5, 0, 0)), (33, (0, 0, 0)), (48, (0, 0, 0))],
        "key": spin(48, 0.5),
    }, interp=L, loop=False)
    return Rig(bones=bones, deform=["arms"], rigid=rigid,
               cloth={"weeper": Cloth(pin="cap", pin_z=zt + 0.03, mass=0.12, stiffness=10.0, bending=0.08,
                                      wind=(0.0, 0.25, 0.0), gust=2.0, air=2.5),
                      "ribbonA": Cloth(pin="hand.R", pin_z=1.765, mass=0.06, stiffness=10.0, bending=0.1, air=2.0),
                      "ribbonB": Cloth(pin="hand.R", pin_z=1.765, mass=0.06, stiffness=10.0, bending=0.1, air=2.0)},
               clips={"idle": idle, "signature": sig, "react": react, "arrive": arrive})


# ================================================================ NaN: the tin granny
def tri(n, amp, period, phase=0, axis=0, start=1):
    """A cam's triangle wave on one axis: exact, unsmoothed, looping (n-1 divisible by period keeps the loop)."""
    out = []
    f = start
    k = 0
    while f <= n:
        a = amp if (k + phase) % 2 == 0 else -amp
        r = [0, 0, 0]; r[axis] = a
        out.append((f, tuple(r)))
        f += period / 2; k += 1
    return [(round(f), v) for f, v in out]


def nan(m):
    """Stacked tin drums stepped like a cake, each set a little off true (a lean that never resolves): two pink tiers
    printed with knitting that has slid out of register, a pilled cardigan drum, a tin-can head with spectacle lamps
    and a radio-knob bun; ribbed sleeves; needles in each hand, the swatch hanging off them, the yarn to a ball."""
    for sx in (-1, 1):
        tinfoot(m, sx * 0.13, 0.11, 0.34, 0.17, node="base", name=f"foot{sx}")
    s1 = drum(m, PINK, 0.5, 0.08, 0.27, b=0.02, sides=16, node="hips", name="skirt1")
    uv_cyl(s1, 0, 0, 0.08, 0.27, 9.0)                    # 54 columns: stitches about 6 x 6.5 cm, carried in ink
    kv, kh = litho_knit(128, cols=6, rows=3, drift=0.18, seed=1)
    tex(s1, "knit1", kv, kh, 0.15, 0.45)
    cap_z(m, 0, 0, 0.25, 0.3, 0.4, node="hips", name="tier")
    s2 = drum(m, PINK, 0.37, 0.28, 0.6, b=0.04, sides=14, rot=(0, 3, 0), about=(0, 0, 0.28), node="skirt", name="skirt2")
    uv_cyl(s2, 0, 0, 0.28, 0.6, 7.0)
    kv, kh = litho_knit(128, cols=6, rows=5, drift=0.3, seed=2)
    tex(s2, "knit2", kv, kh, 0.15, 0.45)
    cap_z(m, 0.015, 0, 0.58, 0.63, 0.27, node="skirt", name="waist")
    card = drum(m, CREAM, 0.23, 0.61, 0.98, b=0.05, bulge=0.025, sides=14, rot=(-2, -4, 0), about=(0, 0, 0.61),
                node="torso", name="cardigan")
    uv_cyl(card, 0, 0, 0.61, 0.98, 6.0, 1.0)
    cv, chh = litho_knit(128, cols=6, rows=8, drift=0.4, seed=3)
    tex(card, "cardigan", 1 - (1 - cv) * 0.8, chh, 0.2, 0.9)
    proc.scatter(m, CREAM, card, count=40, length=0.022, radius=0.016, tip=0.85, jitter=0.6, min_dist=0.04, sides=5,
                 sink=0.5, region=lambda p, n: abs(n.z) < 0.6 and p.z > 0.66, seed=5, node="torso", name="pills")
    for k, z in enumerate((0.74, 0.84, 0.93)):
        finish(st(m, TINRED, (0.01 * k, -1.5, z), (0, 1, 0), 0.022, sides=6, node="torso", name=f"btn{k}"), 0.3)
    for sx in (-1, 1):
        cap_x(m, sx * 0.205, sx * 0.28, 0.0, 0.9, 0.065, node="torso", name=f"shoulder{sx}")
    # the head, set a touch off its neck
    cap_z(m, 0, 0, 0.96, 1.01, 0.12, node="head", name="neck")
    z0 = 0.99
    hd = drum(m, SKIN, 0.19, z0, z0 + 0.3, b=0.04, sides=14, rot=(0, -3, 0), about=(0, 0, z0), node="head", name="head")
    finish(hd, 0.35)
    finish(m.lathe(HAIR, [(0.0, z0 + 0.22), (0.2, z0 + 0.22), (0.21, z0 + 0.3), (0.16, z0 + 0.39), (0.0, z0 + 0.42)],
                   sides=14, node="head", name="hair"), 0.8)
    panelface(m, 0, z0 + 0.11, 0.95, eye=BLUE, lens=STEEL, node="head", name="f")
    for k, sx in enumerate((-1, 1)):
        st(m, BLUSH, (sx * 0.135, -1.5, z0 + 0.06), (0, 1, 0), 0.034, disc=True, node="head", name=f"dial{k}")
        finish(st(m, INK, (sx * 0.135 + 0.012, -1.5, z0 + 0.065), (0, 1, 0), 0.008, sides=4, node="head",
                  name=f"needle{k}"), 0.3)
    # the bun: a radio knob, knurled, with a brass pointer: it turns when the numbers stop adding up
    bx, bz = 0.06, z0 + 0.35
    knob = [(0.0, bz), (0.07, bz), (0.085, bz + 0.03)] + [(0.085 + (0.008 if k % 2 else 0), bz + 0.03 + 0.008 * k) for k in range(12)] + \
           [(0.075, bz + 0.13), (0.0, bz + 0.14)]
    finish(m.lathe(HAIR, knob, loc=(bx, 0.03, 0), rot=(0, 14, 0), about=(bx, 0.03, bz), sides=16, node="bun", name="bun"), 0.6)
    finish(st(m, BRASS, (bx + 0.05, 0.03 - 0.02, bz + 0.6), (0, 0, -1), 0.016, scale=(2.6, 0.7, 0.6), sides=4,
              node="bun", name="pointer"), 0.25, 0.0)
    # knitting: needles in each hand (red knob ends), the swatch (cloth) off their cross, the yarn to the ball
    cz, y, w = 0.86, -0.38, 0.25
    a0, a1 = (-w, y, cz - 0.17), (w * 0.9, y - 0.02, cz + 0.18)
    b0, b1 = (w, y, cz - 0.17), (-w * 0.8, y - 0.02, cz + 0.19)
    lerp = lambda p, q, t: tuple(p[i] + (q[i] - p[i]) * t for i in range(3))
    hl, hr = lerp(a0, a1, 0.3), lerp(b0, b1, 0.3)
    finish(m.tube(STEEL, [a0, a1], 0.016, sides=6, node="handL", name="needleA"), 0.15, 1.0)
    finish(m.tube(STEEL, [b0, b1], 0.016, sides=6, node="handR", name="needleB"), 0.15, 1.0)
    finish(m.ball(TINRED, a1, 0.028, sides=8, node="handL", name="knobA"), 0.3)
    finish(m.ball(TINRED, b1, 0.028, sides=8, node="handR", name="knobB"), 0.3)
    finish(m.ball(SKIN, hl, 0.045, sides=8, node="handL", name="handL"), 0.4)
    finish(m.ball(SKIN, hr, 0.045, sides=8, node="handR", name="handR"), 0.4)
    for sx, h in ((-1, hl), (1, hr)):
        el = (sx * 0.27, -0.2, 0.8)
        bellows(m, CREAM, [(sx * 0.25, 0, 0.9), el, h], 0.05, 6, depth=0.18, taper=0.8, node="arms", name=f"sleeve{sx}",
                rough=0.95)
    rows, cols = 10, 8
    # the cast-on row: knitting gathered on needle B, the swatch hangs from it, clear of the hands
    finish(m.tube(GREEN, [(-0.11, -0.46, 0.875), (0.11, -0.46, 0.875)], 0.024, sides=8, node="handR", name="caston"), 1.0)
    finish(m.tube(GREEN, [(0.0, -0.46, 0.875), (0.0, -0.395, 0.87)], 0.02, sides=6, node="handR", name="loop"), 1.0)
    sw = sheet(m, GREEN, rows, cols, lambda u, v: ((u - 0.5) * (0.2 - 0.03 * v), -0.46 - 0.03 * min(1.0, v * 4),
                                                   0.875 - 0.26 * v), node="swatch")
    uv_grid(sw, cols, rows)
    sv, sh_ = litho_knit(128, cols=6, rows=7, drift=0.0)
    tex(sw, "swatch", sv, sh_, 0.4, 1.0)
    ball_c = (0.5, -0.36, 0.0)
    bl = m.lathe(GREEN, [(0, 0), (0.09, 0.015), (0.135, 0.12), (0.09, 0.225), (0, 0.24)], loc=ball_c, sides=12,
                 node="base", name="ball")
    finish(bl, 1.0)
    for k, (rx, rz) in enumerate(((60, 30), (-50, 80), (20, -40))):
        finish(m.lathe(GREEN, [(0.137, 0.1), (0.142, 0.12), (0.137, 0.14)], loc=ball_c, rot=(rx, 0, rz),
                       about=(ball_c[0], ball_c[1], 0.12), sides=12, node="base", name=f"wind{k}"), 1.0)
    cord(m, GREEN, [b0, (0.4, -0.5, 0.5), (0.52, -0.46, 0.3), (0.5, -0.38, 0.2)], 0.012, n=16, node="yarn", name="yarn",
         rough=1.0)
    # a knitted shawl over her shoulders, open at the front where she knits
    a0s, a1s = math.radians(-12), math.radians(192)
    def shawl_at(u, v):
        a = a0s + (a1s - a0s) * u
        r = 0.2 + 0.13 * math.sqrt(v)
        return (r * math.cos(a), r * math.sin(a), 0.985 - 0.11 * v)
    shw = sheet(m, BLUSH, 8, 24, shawl_at, node="shawl")
    uv_grid(shw, 28, 8)
    shv, shh = litho_knit(128, cols=36, rows=4, drift=0.0)      # columns about 2.5 cm
    tex(shw, "shawl", 1 - (1 - shv) * 0.5, shh, 0.3, 1.0)
    kh0, kt0 = windkey(m, -0.12, 0.2, 0.82, s=1.1, yaw=-50)
    fwd = lambda p: (p[0], p[1] - 0.1, p[2])
    bones = [
        ("root", (0, 0, 0), (0, 0, 0.08), None),
        ("hips", (0, 0, 0.08), (0, 0, 0.28), "root"),
        ("waist", (0, 0, 0.28), (0, 0, 0.61), "hips"),
        ("chest", (0, 0, 0.61), (0, 0, 0.98), "waist"),
        ("head", (0, 0, 0.99), (0, 0, 1.38), "chest"),
        ("bun", (bx, 0.03, bz), (bx + 0.14 * math.sin(math.radians(14)), 0.03, bz + 0.14 * math.cos(math.radians(14))), "head"),
        ("key", kh0, kt0, "chest"),
        ("upperarm.L", (-0.25, 0, 0.9), (-0.27, -0.2, 0.8), "chest"),
        ("forearm.L", (-0.27, -0.2, 0.8), hl, "upperarm.L"),
        ("hand.L", hl, fwd(hl), "forearm.L"),
        ("upperarm.R", (0.25, 0, 0.9), (0.27, -0.2, 0.8), "chest"),
        ("forearm.R", (0.27, -0.2, 0.8), hr, "upperarm.R"),
        ("hand.R", hr, fwd(hr), "forearm.R"),
        ("yarn.lo", (0.5, -0.38, 0.2), (0.48, -0.47, 0.4), "root"),
        ("yarn.hi", (0.45, -0.48, 0.47), (0.27, -0.39, 0.68), "hand.R"),
    ]
    rigid = {"base": "root", "hips": "hips", "skirt": "waist", "torso": "chest", "head": "head", "bun": "bun",
             "key": "key", "handL": "hand.L", "handR": "hand.R"}
    # idle: needles always going, on an uneven beat (6, 5, 7, 6 frames: the stutter); a head tick; a fidget
    beats = [1, 7, 12, 19, 25, 30, 37, 43, 48]
    idle = Clip(48, {
        "hand.R": [(f, (5 if k % 2 else -3, 0, 2 if k % 2 else -1)) for k, f in enumerate(beats)][:-1] + [(48, (-3, 0, -1))],
        "hand.L": [(f, (-8 if k % 2 else 14, 0, -6 if k % 2 else 4)) for k, f in enumerate(beats)][:-1] + [(48, (14, 0, 4))],
        "forearm.R": [(1, (0, 0, 0)), (19, (0, 0, 0)), (21, (-6, 0, 0)), (25, (0, 0, 0)), (48, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (14, (0, 0, 0)), (16, (0, 0, 5)), (31, (0, 0, 5)), (33, (0, 0, -2)), (44, (0, 0, -2)), (48, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (24, (2, 2, 0)), (26, (2, -1, 0)), (48, (0, 0, 0))],
        "key": spin(48, 1),
    }, interp=L)
    # signature: the knitting speeds up, then her drums turn against each other like a combination lock being
    # scrambled (tiers, cardigan, head, the knob); nothing lines up; they click back in jerks, and the last one late
    fast = [1, 4, 7, 9, 12, 14, 17, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 50, 54, 58, 62, 66, 72]
    sig = Clip(72, {
        "hand.R": [(f, (16 if k % 2 else -10, 0, 0)) for k, f in enumerate(fast)][:-1] + [(72, (0, 0, 0))],
        "hand.L": [(f, (-10 if k % 2 else 16, 0, 0)) for k, f in enumerate(fast)][:-1] + [(72, (0, 0, 0))],
        "hips": [(1, (0, 0, 0)), (14, (0, 0, 0)), (24, (0, 20, 0)), (34, (0, -15, 0)), (48, (0, -15, 0)), (52, (0, 0, 0)), (72, (0, 0, 0))],
        "waist": [(1, (0, 0, 0)), (14, (0, 0, 0)), (26, (0, -45, 0)), (36, (0, 30, 0)), (50, (0, 30, 0)), (55, (0, 0, 0)), (72, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (16, (0, 0, 0)), (28, (0, 60, 0)), (38, (0, -40, 0)), (54, (0, -40, 0)), (58, (0, -8, 0)),
                  (62, (0, 0, 0)), (72, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (16, (0, 0, 0)), (30, (0, -80, 8)), (40, (0, 70, -6)), (58, (0, 70, -6)), (62, (0, 20, 0)),
                 (66, (0, 20, 0)), (68, (0, 0, 0)), (72, (0, 0, 0))],
        "bun": [(1, (0, 0, 0)), (16, (0, 0, 0)), (40, (0, 540, 0)), (62, (0, 540, 0)), (68, (0, 720, 0)), (72, (0, 720, 0))],
        "key": spin(72, 1.5),
    }, interp=L, loop=False)
    # react: a start: needles fly up, the head pops up on its spring, the drums chatter, then a stuttering settle
    react = Clip(36, {
        "upperarm.L": [(1, (0, 0, 0)), (4, (-35, 0, 0)), (14, (-35, 0, 0)), (20, (0, 0, 0)), (23, (-6, 0, 0)), (26, (0, 0, 0)), (36, (0, 0, 0))],
        "upperarm.R": [(1, (0, 0, 0)), (4, (-35, 0, 0)), (14, (-35, 0, 0)), (20, (0, 0, 0)), (24, (-5, 0, 0)), (27, (0, 0, 0)), (36, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), ("loc", 1, (0, 0, 0)), (4, (-12, 0, 4)), ("loc", 4, (0, 0.09, 0)), (14, (-12, 0, 4)),
                 ("loc", 14, (0, 0.09, 0)), (18, (0, 0, 0)), ("loc", 18, (0, 0, 0)), (21, (0, 0, -3)), (24, (0, 0, 0)),
                 (36, (0, 0, 0)), ("loc", 36, (0, 0, 0))],
        "waist": [(1, (0, 0, 0))] + [(f, (0, 4 if k % 2 else -4, 0)) for k, f in enumerate(range(4, 16, 2))] + [(16, (0, 0, 0)), (36, (0, 0, 0))],
        "chest": [(1, (0, 0, 0))] + [(f, (0, -5 if k % 2 else 5, 0)) for k, f in enumerate(range(5, 17, 2))] + [(17, (0, 0, 0)), (36, (0, 0, 0))],
    }, interp=L, loop=False)
    return Rig(bones=bones, deform=["arms", "yarn"], rigid=rigid,
               cloth={"swatch": Cloth(pin="hand.R", pin_z=0.84, mass=0.8, stiffness=15.0, bending=1.0, air=2.5,
                                      collide_rigid=False),
                      "shawl": Cloth(pin="chest", pin_z=0.96, pin_fade=0.04, mass=0.3, stiffness=15.0, bending=2.0,
                                     air=3.0)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ bot: the Robby walker
def bot(m):
    """Robby as a tin walker: stacked drums on red tin feet, a dark printed-tin barrel riveted in exact rows and rubbed
    pale where the arms swing past, big red shoulder rings, chrome bellows arms with pincers, a chest box with lamps
    and the one red lever (the deliberate exception), a glass valve dome with the screen face inside, gyro ears."""
    for sx, nd in ((-1, "legL"), (1, "legR")):
        tinfoot(m, sx * 0.15, 0.13, 0.32, 0.19, node=nd, name=f"foot{sx}")
        lg = drum(m, BOTDARK, 0.085, 0.1, 0.43, b=0, sides=10, loc=(sx * 0.15, 0, 0), node=nd, name=f"leg{sx}")
        finish(lg, 0.35)
        cap_z(m, sx * 0.15, 0, 0.38, 0.44, 0.1, node=nd, name=f"hip{sx}")
    prof = [(0, 0.4), (0.26, 0.4), (0.3, 0.46), (0.33, 0.66), (0.3, 0.9), (0.24, 0.95), (0, 0.95)]
    bar = m.lathe(BOTDARK, prof, sides=10, node="chest", name="barrel")
    uv_cyl(bar, 0, 0, 0.4, 0.95, 1.0)
    pv, ph = litho_panel(256, seams=(0.35, 0.62), rivet_cols=10, wear_u=(0.0, 0.5))
    tex(bar, "barrel", pv, ph, 1.5, 0.15, metal=0.3)
    for k in range(10):
        if k in (7, 8):
            continue
        a = 2 * math.pi * k / 10
        for z in (0.5, 0.86):
            r = lathe_r(prof[1:-1], z)
            finish(m.ball(STEEL, (r * math.cos(a), r * math.sin(a), z), 0.018, sides=6, node="chest", name=f"rivet{k}{z}"), 0.2, 1.0)
    cb = slabbox(m, STEEL, (-0.12, 0.12), (-0.36, -0.2), (0.56, 0.8), ch=0.025, node="chest", name="chestbox")
    uv_box(cb, 4.0)
    gv, gh = grain(64, 16.0, 9)
    tex(cb, "brushed", 0.97 + 0.03 * gv, gh, 0.25, 0.2, metal=0.7)
    for k, x in enumerate((-0.055, 0.0, 0.055)):
        st(m, AMBER if k != 1 else GREEN, (x, -1.5, 0.74), (0, 1, 0), 0.02, glow=True, node="chest", name=f"lamp{k}")
    finish(m.box(TINRED, (0.0, -0.375, 0.64), (0.03, 0.03, 0.11), node="lever", name="lever"), 0.3)
    finish(m.ball(INK, (0.0, -0.37, 0.6), 0.025, sides=6, node="lever", name="leverpivot"), 0.4)
    cap_z(m, 0, 0, 0.93, 0.99, 0.22, node="chest", name="collar")
    for sx in (-1, 1):
        cap_x(m, sx * 0.27, sx * 0.39, 0.0, 0.8, 0.105, node="chest", name=f"shoulder{sx}")
    # the head: a valve's glass dome; the screen face sits inside it
    dome = m.lathe(GLASS, [(0.2, 0.97), (0.235, 1.06), (0.235, 1.24), (0.18, 1.36), (0.08, 1.43), (0, 1.44)], sides=16,
                   node="head", name="dome")
    finish(dome, 0.04)
    finish(m.lathe(STEEL, [(0.04, 1.41), (0.025, 1.47), (0.035, 1.51), (0, 1.53)], sides=8, node="head", name="tip"), 0.15, 1.0)
    st(m, HOLLOW, (0, -1.5, 1.17), (0, 1, 0), 0.11, scale=(1.25, 0.9, 1), disc=True, node="head", name="screen")
    for k, x in enumerate((-0.05, 0.05)):
        st(m, GREEN, (x, -1.5, 1.19), (0, 1, 0), 0.024, glow=True, node="head", name=f"eye{k}")
    st(m, GREEN, (0, -1.5, 1.12), (0, 1, 0), 0.04, scale=(1.2, 0.2, 0.4), glow=True, node="head", name="mouth")
    for sx, nd in ((-1, "earL"), (1, "earR")):
        cx, cz = sx * 0.33, 1.2
        finish(m.tube(STEEL, [(sx * 0.21, 0, 1.18), (sx * 0.27, 0, cz)], 0.018, sides=6, node=nd, name=f"earstem{sx}"), 0.15, 1.0)
        finish(m.tube(STEEL, [(cx + 0.065 * math.cos(t) * -sx, 0, cz + 0.065 * math.sin(t)) for t in
                              [2 * math.pi * k / 10 for k in range(11)]], 0.016, sides=6, node=nd, name=f"ear{sx}"), 0.15, 1.0)
    # arms: chrome bellows; pincer claws
    hands = {}
    for sx, s in ((1, "R"), (-1, "L")):
        sh_, el, hd = (sx * 0.37, 0, 0.8), (sx * 0.47, -0.06, 0.68), (sx * 0.5, -0.12, 0.56)
        bellows(m, STEEL, [sh_, el, hd], 0.045, 8, depth=0.25, taper=0.9, node="arms", name=f"arm{s}", rough=0.3)
        finish(m.ball(INK, hd, 0.05, sides=8, node=f"hand{s}", name=f"claw{s}"), 0.4)
        for k, dx in enumerate((-0.03, 0.03)):
            finish(m.tube(INK, [hd, (hd[0] + dx, hd[1] - 0.02, hd[2] - 0.08), (hd[0] + dx * 0.4, hd[1] - 0.04, hd[2] - 0.13)],
                          [0.018, 0.016, 0.006], sides=6, node=f"hand{s}", name=f"pincer{s}{k}"), 0.4)
        hands[s] = (sh_, el, hd)
    kh0, kt0 = windkey(m, 0.14, 0.29, 0.66, s=1.2, yaw=50)
    bones = [("root", (0, 0, 0), (0, 0, 0.1), None),
             ("leg.L", (-0.15, 0, 0.42), (-0.15, 0, 0.08), "root"),
             ("leg.R", (0.15, 0, 0.42), (0.15, 0, 0.08), "root"),
             ("chest", (0, 0, 0.42), (0, 0, 0.95), "root"),
             ("head", (0, 0, 0.97), (0, 0, 1.45), "chest"),
             ("ear.L", (-0.21, 0, 1.2), (-0.33, 0, 1.2), "head"),
             ("ear.R", (0.21, 0, 1.2), (0.33, 0, 1.2), "head"),
             ("lever", (0, -0.36, 0.6), (0, -0.44, 0.6), "chest"),
             ("key", kh0, kt0, "chest")]
    for s in ("R", "L"):
        sh_, el, hd = hands[s]
        bones += [(f"upperarm.{s}", sh_, el, "chest"), (f"forearm.{s}", el, hd, f"upperarm.{s}"),
                  (f"hand.{s}", hd, (hd[0], hd[1], hd[2] - 0.1), f"forearm.{s}")]
    rigid = {"legL": "leg.L", "legR": "leg.R", "chest": "chest", "head": "head", "earL": "ear.L", "earR": "ear.R",
             "lever": "lever", "key": "key", "handL": "hand.L", "handR": "hand.R"}
    # idle: a metronome. Ears turn at a constant rate; the head clicks 15 degrees left, holds, back, right, holds; the
    # claws pinch on every beat (12 frames). No easing anywhere.
    head_steps = [(1, (0, 0, 0)), (6, (0, 0, 0)), (8, (0, 15, 0)), (18, (0, 15, 0)), (20, (0, 0, 0)), (30, (0, 0, 0)),
                  (32, (0, -15, 0)), (42, (0, -15, 0)), (44, (0, 0, 0)), (48, (0, 0, 0))]
    pinch = lambda sgn: [(f, (0, 0, 0) if k % 2 == 0 else (0, 0, 0)) for k, f in enumerate((1,))] + \
        [(f, (0, 0, 0)) for f in (12, 24, 36, 48)] + [(f, (-8 * sgn, 0, 0)) for f in (6, 18, 30, 42)]
    idle = Clip(48, {
        "ear.L": [(1, (0, 0, 0)), (48, (0, 360, 0))], "ear.R": [(1, (0, 0, 0)), (48, (0, -360, 0))],
        "head": head_steps,
        "forearm.L": sorted(pinch(1)), "forearm.R": sorted(pinch(1)),
        "key": spin(48, 1),
    }, interp=L)
    # signature: the walk it will do forever. Legs on a crank (constant speed, exact), arms opposite, the barrel
    # rocking side to side over the stepping leg, the tin buzzing (a 2-frame chatter on the head); loops exactly
    sw = 14
    sig = Clip(48, {
        "leg.L": [(1, (sw, 0, 0)), (25, (-sw, 0, 0)), (48, (sw, 0, 0))],
        "leg.R": [(1, (-sw, 0, 0)), (25, (sw, 0, 0)), (48, (-sw, 0, 0))],
        "upperarm.L": [(1, (-22, 0, 0)), (25, (22, 0, 0)), (48, (-22, 0, 0))],
        "upperarm.R": [(1, (22, 0, 0)), (25, (-22, 0, 0)), (48, (22, 0, 0))],
        "chest": [(1, (0, 0, 0)), (13, (0, 0, 5)), (25, (0, 0, 0)), (37, (0, 0, -5)), (48, (0, 0, 0))],
        "head": [(f, (1.5 if k % 2 else 0, 0, 0)) for k, f in enumerate(range(1, 49, 2))] + [(48, (0, 0, 0))],
        "ear.L": [(1, (0, 0, 0)), (48, (0, 720, 0))], "ear.R": [(1, (0, 0, 0)), (48, (0, -720, 0))],
        "key": spin(48, 1),
    }, interp=L)
    # react: stops dead; the lever drops; the dome turns one full revolution at a constant rate (the toy's 'scan'),
    # arms up in a fixed salute; back to position, exactly
    react = Clip(40, {
        "lever": [(1, (0, 0, 0)), (3, (0, -55, 0)), (32, (0, -55, 0)), (34, (0, 0, 0)), (40, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (4, (0, 0, 0)), (28, (0, 360, 0)), (40, (0, 360, 0))],
        "upperarm.L": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (-70, 0, 0)), (28, (-70, 0, 0)), (31, (0, 0, 0)), (40, (0, 0, 0))],
        "upperarm.R": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (-70, 0, 0)), (28, (-70, 0, 0)), (31, (0, 0, 0)), (40, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (3, (-4, 0, 0)), (6, (0, 0, 0)), (40, (0, 0, 0))],
        "ear.L": still(40), "ear.R": still(40),
    }, interp=L, loop=False)
    return Rig(bones=bones, deform=["arms"], rigid=rigid, clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ cow: the copier
def cow(m):
    """COW as a copier: a heavy, rounded Braun-white slab on four steel legs with red hip caps, its lid hinged and
    propped with the scan light glowing out, a copy on the side tray (on its right, toward the viewer) printed with the cow's spot slightly off; a
    box head on a rubber bellows neck, a pink grille muzzle that chews, steel horns, a rubber cord tail."""
    legs = {}
    for sx, a in ((-1, "L"), (1, "R")):
        for sy, b in ((-1, "F"), (1, "B")):
            x, y, nd = sx * 0.19, sy * 0.27, f"leg{b}{a}"
            finish(drum(m, INK, 0.075, 0.0, 0.08, b=0.015, sides=8, loc=(x, y, 0), node=nd, name=f"hoof{b}{a}"), 0.5)
            finish(drum(m, STEEL, 0.055, 0.06, 0.36, b=0, sides=8, loc=(x, y, 0), node=nd, name=f"leg{b}{a}"), 0.15, 1.0)
            cap_z(m, x, y, 0.28, 0.34, 0.08, node=nd, name=f"hip{b}{a}")
            legs[nd] = (x, y)
    hull = slabbox(m, CREAM, (-0.3, 0.3), (-0.4, 0.42), (0.32, 0.79), ch=0.09, chy=0.1, n=1, node="hull", name="hull")
    uv_box(hull, 3.0)
    hv, hh = hide(128, 4)
    tex(hull, "hide", hv, hh, 0.2, 0.4)
    lid = slabbox(m, BOTDARK, (-0.3, 0.3), (-0.38, 0.4), (0.78, 0.83), ch=0.015, rot=(0, -12, 0), about=(-0.3, 0, 0.79),
                  node="lid", name="lid")
    finish(lid, 0.35)
    m.slab(GREEN, [(-0.28, 0.785), (0.28, 0.785), (0.28, 0.895)], 0.66, loc=(0, 0.01, 0), glow=True, node="hull", name="scan")
    for k, (o, d, r, sc) in enumerate((((1, 0.27, 0.66), (-1, 0, 0), 0.1, (1.3, 1.0, 1)),
                                       ((1, -0.25, 0.42), (-1, 0, 0), 0.07, (1, 1, 1)),
                                       ((-1, -0.05, 0.62), (1, 0, 0), 0.11, (1.4, 0.9, 1)),
                                       ((0.12, 1, 0.5), (0, -1, 0), 0.09, (1, 1.2, 1)))):
        st(m, INK, o, d, r, scale=sc, disc=True, node="hull", name=f"spot{k}")
    finish(m.carve(STEEL, [(0.28, 0.56), (0.5, 0.49), (0.5, 0.53), (0.28, 0.6)], chamfer(-0.18, 0.18, 0.4, 0.7, 0.02),
                   node="hull", name="tray"), 0.15, 1.0)
    cp = sheet(m, WHITE, 8, 16, lambda u, v: (0.25 + 0.36 * u, (v - 0.5) * 0.26, 0.607 - (0.25 + 0.36 * u - 0.28) * 0.318),
               node="copy")
    uv_grid(cp, 14, 8)
    import numpy as np
    yy, xx = np.mgrid[0:128, 0:128] / 128
    blot = np.hypot((xx - 0.66) * 1.3, yy - 0.42) < 0.16 + 0.03 * np.sin(xx * 19 + yy * 7)
    pv_ = np.where(blot, 0.12, 0.97) - 0.03 * (np.sin(yy * 128 * 0.9) > 0.6)        # the spot, and faint toner lines
    tex(cp, "copy", pv_, None, 0.0, 0.6)
    # head on a bellows neck
    bellows(m, RUBBER, [(0, -0.34, 0.64), (0, -0.46, 0.67), (0, -0.58, 0.7)], 0.12, 4, depth=0.15, taper=0.9, node="neck",
            name="neck")
    hd = slabbox(m, CREAM, (-0.19, 0.19), (-0.8, -0.55), (0.56, 0.95), ch=0.07, n=1, node="head", name="head")
    uv_box(hd, 3.0)
    tex(hd, "hide-head", hv, hh, 0.2, 0.4)
    finish(slabbox(m, PINK, (-0.165, 0.165), (-0.88, -0.7), (0.5, 0.69), ch=0.045, n=1, node="jaw", name="muzzle"), 0.4)
    for k, z in enumerate((0.555, 0.595, 0.635)):
        m.box(INK, (0, -0.875, z), (0.2, 0.03, 0.014), node="jaw", name=f"slot{k}")
    for sx in (-1, 1):
        st(m, AMBER, (sx * 0.095, -1.5, 0.84), (0, 1, 0), 0.032, glow=True, node="head", name=f"eye{sx}")
    for sx, nd in ((-1, "earL"), (1, "earR")):
        m.slab(CREAM, rounded([(sx * 0.17, 0.9), (sx * 0.33, 0.93), (sx * 0.34, 0.87), (sx * 0.17, 0.82)], 1), 0.04,
               loc=(0, -0.62, 0), rot=(0, 0, sx * -8), about=(sx * 0.18, -0.62, 0.86), node=nd, name=f"ear{sx}")
    for sx in (-1, 1):
        cap_z(m, sx * 0.13, -0.66, 0.91, 0.97, 0.045, node="head", name=f"horncap{sx}")
        finish(m.tube(STEEL, [(sx * 0.13, -0.66, 0.95), (sx * 0.23, -0.67, 1.0), (sx * 0.32, -0.65, 1.05), (sx * 0.35, -0.63, 1.15)],
                      [0.04, 0.034, 0.026, 0.014], sides=8, node="head", name=f"horn{sx}"), 0.15, 1.0)
    # tail: a rubber cord, an ink tuft
    tail = [(-0.1, 0.4, 0.7), (-0.12, 0.52, 0.62), (-0.08, 0.56, 0.44)]
    cord(m, RUBBER, tail, 0.02, n=14, taper=0.8, node="tail", name="tail")
    finish(m.ball(INK, (-0.08, 0.56, 0.42), 0.04, sides=8, node="tuft", name="tuft"), 1.0)
    kh0, kt0 = windkey(m, 0.2, 0.4, 0.58, s=1.1, yaw=55)
    bones = [("root", (0, 0, 0), (0, 0, 0.1), None),
             ("body", (0, 0.35, 0.55), (0, -0.35, 0.55), "root"),
             ("lid", (-0.3, 0.4, 0.8), (-0.3, -0.4, 0.8), "body"),
             ("copy", (0.3, 0, 0.6), (0.5, 0, 0.536), "body"),
             ("neck", (0, -0.32, 0.64), (0, -0.56, 0.7), "body"),
             ("head", (0, -0.56, 0.7), (0, -0.8, 0.74), "neck"),
             ("jaw", (0, -0.7, 0.6), (0, -0.86, 0.6), "head"),
             ("ear.L", (-0.17, -0.62, 0.86), (-0.33, -0.62, 0.9), "head"),
             ("ear.R", (0.17, -0.62, 0.86), (0.33, -0.62, 0.9), "head"),
             ("tail.0", tail[0], tail[1], "body"),
             ("tail.1", tail[1], tail[2], "tail.0"),
             ("key", kh0, kt0, "body")]
    for nd, (x, y) in legs.items():
        bones.append((f"leg.{nd[3:]}", (x, y, 0.34), (x, y, 0.05), "root"))
    rigid = {"hull": "body", "lid": "lid", "head": "head", "jaw": "jaw", "earL": "ear.L", "earR": "ear.R",
             "tuft": "tail.1", "key": "key"}
    rigid.update({nd: f"leg.{nd[3:]}" for nd in legs})
    # idle: chewing, slow; the tail swings on a long period; one ear flick; the key turns a quarter at a time
    chew = [(1, (0, 0, 0))]
    for k in range(4):
        b0 = 1 + 24 * k
        chew += [(b0 + 6, (0, 0, 7)), (b0 + 18, (0, 0, -7)), (b0 + 24, (0, 0, 0))]
    idle = Clip(97, {
        "jaw": chew,
        "tail.0": [(1, (0, 0, -14)), (49, (0, 0, 14)), (97, (0, 0, -14))],
        "tail.1": [(1, (0, 0, 0)), (13, (0, 0, -18)), (61, (0, 0, 18)), (97, (0, 0, 0))],
        "ear.L": [(1, (0, 0, 0)), (60, (0, 0, 0)), (62, (25, 0, 0)), (66, (0, 0, 0)), (97, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (49, (-4, 0, 0)), (97, (0, 0, 0))],
        "key": spin(97, 1, steps=4),
    }, interp=L)
    # signature: nothing changes until touched; then the lid lifts, the scan runs, she turns to watch, and a second
    # copy ratchets out of the tray, click by click; lid down, head back, the copy feeds back in
    out = [(1, (0, 0, 0))]
    for k in range(6):
        f = 30 + 5 * k
        out += [("loc", f, (0, 0.045 * k, 0)), ("loc", f + 2, (0, 0.045 * (k + 1), 0))]
    sig = Clip(96, {
        "lid": [(1, (0, 0, 0)), (12, (0, 0, 0)), (22, (0, 30, 0)), (60, (0, 30, 0)), (66, (0, 0, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (16, (0, 0, 0)), (30, (-8, 0, -30)), (72, (-8, 0, -30)), (86, (0, 0, 0)), (96, (0, 0, 0))],
        "neck": [(1, (0, 0, 0)), (16, (0, 0, 0)), (30, (0, 0, -14)), (72, (0, 0, -14)), (86, (0, 0, 0)), (96, (0, 0, 0))],
        "copy": [("loc", 1, (0, 0, 0))] + [k for k in out if k[0] == "loc"] + [("loc", 80, (0, 0.27, 0)), ("loc", 92, (0, 0, 0)),
                                                                                ("loc", 96, (0, 0, 0))],
        "ear.R": [(1, (0, 0, 0)), (24, (0, 0, 0)), (28, (20, 0, 0)), (72, (20, 0, 0)), (80, (0, 0, 0)), (96, (0, 0, 0))],
        "key": still(96),
    }, interp=L, loop=False)
    # react: the lag, then the split. Ten frames of nothing; a jolt (head up, ears up, tail up, lid pops, front legs
    # brace); then a slow settle in even steps, the tail last
    react = Clip(60, {
        "head": [(1, (0, 0, 0)), (10, (0, 0, 0)), (13, (20, 0, 6)), (24, (20, 0, 6)), (44, (0, 0, 0)), (60, (0, 0, 0))],
        "ear.L": [(1, (0, 0, 0)), (10, (0, 0, 0)), (12, (35, 0, 0)), (30, (35, 0, 0)), (46, (0, 0, 0)), (60, (0, 0, 0))],
        "ear.R": [(1, (0, 0, 0)), (11, (0, 0, 0)), (13, (35, 0, 0)), (32, (35, 0, 0)), (48, (0, 0, 0)), (60, (0, 0, 0))],
        "tail.0": [(1, (0, 0, 0)), (11, (0, 0, 0)), (13, (45, 0, 0)), (34, (45, 0, 0)), (58, (0, 0, 0)), (60, (0, 0, 0))],
        "tail.1": [(1, (0, 0, 0)), (12, (0, 0, 0)), (15, (30, 0, 0)), (40, (30, 0, 0)), (60, (0, 0, 0))],
        "lid": [(1, (0, 0, 0)), (10, (0, 0, 0)), (12, (0, 18, 0)), (20, (0, 18, 0)), (30, (0, 0, 0)), (60, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (10, (0, 0, 0)), (12, (3, 0, 0)), (20, (3, 0, 0)), (36, (0, 0, 0)), (60, (0, 0, 0))],
        "leg.FL": [(1, (0, 0, 0)), (10, (0, 0, 0)), (12, (-8, 0, 0)), (22, (-8, 0, 0)), (36, (0, 0, 0)), (60, (0, 0, 0))],
        "leg.FR": [(1, (0, 0, 0)), (10, (0, 0, 0)), (12, (-8, 0, 0)), (22, (-8, 0, 0)), (36, (0, 0, 0)), (60, (0, 0, 0))],
    }, interp=L, loop=False)
    return Rig(bones=bones, deform=["neck", "tail"], rigid=rigid, carry=["copy"],
               cloth={"copy": Cloth(pin="copy", pin_fn=lambda co: 1.0 if co.x <= 0.36 else (0.4 if co.x <= 0.4 else 0.0),
                                    mass=0.05, stiffness=30.0, bending=8.0, air=6.0)},
               clips={"idle": idle, "signature": sig, "react": react})


CAST = {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow}
rig.main("appliance", CAST)
