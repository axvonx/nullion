"""Costume constructivism (rounds 6-7): the Void's cast as Triadic Ballet costumes.

Every character is a costume of a few bold turned or cut pieces, one of them blown up to absurd size (the hook),
worn by a stiff marionette: thin black tube limbs with red ball joints shown. Primary colours on black; faceted,
6 sides. Which piece is huge varies: reaper a crescent, nan a sphere, bot a square, cow a cylinder.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import rounded, mirror_x

# the costume palette: primaries on black
K = "#2e2a35"      # lacquer black: limbs, robe
RD = "#d6262b"     # red: every joint, plus one piece each
YL = "#f3c01a"     # yellow
BL = "#2554c0"     # blue
WT = "#f2ece0"     # white: masks, blades, the cow
SCREEN = "#141b3a"
GOLD = "#c48a0a"   # the yarn's winding: a darker yellow, so only the knitting is red

JR = 0.045         # ball-joint radius (cast constant)
LR = 0.024         # limb tube radius (cast constant)


def bez(p0, c, p1, n=8):
    """Quadratic Bezier from p0 to p1 bent toward c: n+1 points, ends included."""
    out = []
    for i in range(n + 1):
        t = i / n
        out.append(tuple((1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * d for a, b, d in zip(p0, c, p1)))
    return out


def limb(m, pts, node="body", name="limb", joints=True, end=False, jc=RD, jr=JR):
    """A marionette limb: straight black tubes between points, a red ball at every bend (and the end if asked)."""
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        m.tube(K, [a, b], LR, node=node, name=f"{name}-seg{i}")
    if joints:
        for i, p in enumerate(pts[1:-1]):
            m.ball(jc, p, jr, node=node, name=f"{name}-joint{i}")
    if end:
        m.ball(jc, pts[-1], jr * 1.1, node=node, name=f"{name}-end")


def shoe(m, c, x, y=-0.03, r=0.07, h=0.07, name="shoe"):
    m.lathe(c, [(r, 0), (r * 1.08, h * 0.45), (r * 0.7, h), (0, h * 1.05)], loc=(x, y, 0), oval=(0.8, 1.45),
            name=name)


def spin_y(p, c, deg):
    """p rotated by deg about a Y-axis line through c (the front view's tilt)."""
    a = math.radians(deg)
    x, z = p[0] - c[0], p[2] - c[2]
    return (c[0] + x * math.cos(a) + z * math.sin(a), p[1], c[2] - x * math.sin(a) + z * math.cos(a))


# ---------------------------------------------------------------- reaper: the huge piece is a crescent
@kit.sides(6)
@kit.flat
def reaper(m):
    # compass legs out of the point of an inverted-cone cape
    for s in (-1, 1):
        shoe(m, K, 0.13 * s, r=0.06, h=0.06, name=f"shoe{s}")
        limb(m, [(0.03 * s, 0, 0.42), (0.14 * s, -0.01, 0.2), (0.13 * s, -0.03, 0.05)], name=f"leg{s}")
    # the cape: a black drop, point down (Schlemmer's spiral cone, inverted), broad shoulders
    m.lathe(K, [(0, 0.3), (0.06, 0.36), (0.2, 0.68), (0.3, 1.0), (0.31, 1.1), (0.2, 1.18), (0, 1.2)], name="cape")
    # a red disc ruff at the neck
    m.lathe(RD, [(0.03, 1.16), (0.27, 1.17), (0.26, 1.2), (0.03, 1.21)], name="ruff")
    # hood: a narrow black cone; the white mask sits in it
    m.lathe(K, [(0.15, 1.19), (0.155, 1.3), (0.12, 1.42), (0.06, 1.5), (0, 1.53)], name="hood")
    m.stick(WT, (0.01, -1, 1.33), (0, 1, 0), 0.09, scale=(0.85, 1.15, 0.45), name="mask")
    m.stick(YL, (-0.035, -1, 1.35), (0, 1, 0), 0.022, glow=True, name="eyeL")
    m.stick(YL, (0.045, -1, 1.35), (0, 1, 0), 0.022, glow=True, name="eyeR")
    # chauffeur cap: a red drum flaring to a flat crown, its peak cut as a half-disc
    m.lathe(RD, [(0.1, 1.42), (0.11, 1.47), (0.18, 1.52), (0.18, 1.56), (0, 1.57)], name="cap")
    m.slab(RD, rounded([(-0.13, 0), (-0.1, 0.08), (0, 0.12), (0.1, 0.08), (0.13, 0)], 1), 0.025,
           loc=(0, -0.08, 1.45), rot=(90, 0, 0), name="peak")
    # arms: right one grips the scythe, left hangs stiff
    limb(m, [(0.26, -0.02, 1.05), (0.41, -0.08, 0.84), (0.505, -0.12, 0.98)], name="armR", end=True)
    limb(m, [(-0.26, -0.02, 1.05), (-0.37, -0.03, 0.82), (-0.35, -0.06, 0.6)], name="armL", end=True)
    # the scythe: a yellow shaft and a white crescent far wider than he is
    m.tube(YL, [(0.56, -0.12, 0.03), (0.46, -0.12, 1.8)], 0.032, node="scythe", name="shaft")
    outer = bez((0.5, 1.86), (-0.12, 2.3), (-0.78, 1.24), 10)
    inner = bez((-0.78, 1.24), (-0.1, 1.95), (0.43, 1.72), 10)[1:-1]
    m.slab(WT, outer + inner, 0.035, loc=(0, -0.12, 0), node="scythe", name="blade")
    m.lathe(RD, [(0.045, 1.66), (0.05, 1.7), (0.05, 1.8), (0.045, 1.84)], loc=(0.465, -0.12, 0), node="scythe",
            name="tang")
    m.pivot("scythe", (0.505, -0.12, 0.98))


# ---------------------------------------------------------------- nan: the huge piece is a sphere (her yarn ball)
@kit.sides(6)
@kit.flat
def nan(m):
    cz, R = 0.86, 0.48
    for s in (-1, 1):
        shoe(m, RD, 0.12 * s, name=f"shoe{s}")
        limb(m, [(0.1 * s, 0, 0.46), (0.15 * s, -0.01, 0.22), (0.12 * s, -0.03, 0.05)], name=f"leg{s}")
    # the body is the yarn ball: a faceted sphere, wound with two gold threads
    prof = []
    for k in range(13):
        a = math.radians(-90 + 180 * k / 12)
        prof.append((R * math.cos(a), cz + R * math.sin(a)))
    m.lathe(YL, prof, sides=8, name="ball")
    for i, (tx, tz) in enumerate(((32, 0), (-20, 55))):
        ring = []
        for k in range(17):
            a = 2 * math.pi * k / 16
            p = [math.cos(a) * (R + 0.005), math.sin(a) * (R + 0.005), 0.0]
            # tilt about y then z
            bx, bz = math.radians(tx), math.radians(tz)
            x, y, z = p[0] * math.cos(bx), p[1], -p[0] * math.sin(bx)
            x, y = x * math.cos(bz) - y * math.sin(bz), x * math.sin(bz) + y * math.cos(bz)
            ring.append((x, y, cz + z))
        m.tube(GOLD, ring, 0.026, sides=4, name=f"thread{i}")
    # a white disc ruff and a tiny head: egg mask, blue hair cap, bun off-centre
    m.lathe(WT, [(0.03, 1.3), (0.21, 1.31), (0.2, 1.35), (0.03, 1.36)], name="ruff")
    m.lathe(WT, [(0.04, 1.34), (0.075, 1.4), (0.095, 1.46), (0.09, 1.53), (0.06, 1.58), (0, 1.6)], name="head")
    m.lathe(BL, [(0.098, 1.49), (0.1, 1.54), (0.075, 1.6), (0, 1.62)], loc=(0, 0.012, 0), name="hair")
    m.lathe(BL, [(0, 1.59), (0.05, 1.62), (0.055, 1.66), (0.035, 1.7), (0, 1.71)], loc=(0.035, 0.02, 0), name="bun")
    m.stick(K, (-0.035, -1, 1.48), (0, 1, 0), 0.02, name="eyeL")
    m.stick(K, (0.035, -1, 1.48), (0, 1, 0), 0.02, name="eyeR")
    # arms out of the ball's shoulders, hands in front
    limb(m, [(-0.36, -0.2, 1.1), (-0.56, -0.32, 0.96), (-0.14, -0.497, 1.08)], name="armL", end=True)
    limb(m, [(0.36, -0.2, 1.1), (0.55, -0.3, 0.86), (0.19, -0.495, 1.0)], name="armR", end=True)
    # knitting: two long red needles crossed in an X above the head line, white knobs, a red swatch on them
    n1 = ((-0.26, -0.48, 0.92), (0.3, -0.56, 1.66))
    n2 = ((0.3, -0.48, 0.86), (-0.28, -0.56, 1.62))
    for i, (a, b) in enumerate((n1, n2)):
        m.tube(RD, [a, b], [0.024, 0.017], sides=4, node="knit", name=f"needle{i}")
        m.ball(WT, a, 0.035, node="knit", name=f"knob{i}")
    sw = [(-0.13, 1.27), (0.13, 1.27), (0.15, 0.92), (0.1, 0.87), (0.05, 0.92), (0.0, 0.87), (-0.05, 0.92),
          (-0.1, 0.87), (-0.15, 0.92)]
    m.slab(RD, sw, 0.03, loc=(0, -0.53, 0), node="knit", name="swatch")
    m.tube(RD, [(0.1, -0.53, 0.89), (0.16, -0.5, 0.74), (0.2, -0.4, 0.66)], 0.016, sides=4, node="knit",
           name="strand")
    m.pivot("knit", (0.02, -0.52, 1.04))


# ---------------------------------------------------------------- bot: the huge piece is a square (the screen)
@kit.sides(6)
@kit.flat
def bot(m):
    for s in (-1, 1):
        shoe(m, RD, 0.13 * s, r=0.1, h=0.09, name=f"foot{s}")
        limb(m, [(0.08 * s, 0, 0.46), (0.16 * s, -0.01, 0.25), (0.13 * s, -0.03, 0.06)], name=f"leg{s}")
    # a tiny blue drum torso with a red Saturn hoop
    m.lathe(BL, [(0.15, 0.42), (0.17, 0.45), (0.17, 0.7), (0.13, 0.76), (0, 0.78)], name="drum")
    m.lathe(RD, [(0.1, 0.54), (0.3, 0.55), (0.3, 0.58), (0.1, 0.59)], name="hoop")
    m.tube(K, [(0, 0, 0.75), (0, 0, 0.92)], 0.04, name="neck")
    # the screen: a CRT carved from a square front and a tapering side, tilted like Malevich's yellow square
    c, tilt = (0, 0, 1.18), -7
    front = rounded([(-0.43, 0.84), (0.43, 0.84), (0.43, 1.52), (-0.43, 1.52)], 1)
    side = [(-0.13, 0.84), (-0.13, 1.52), (0.28, 1.42), (0.28, 0.94)]
    sx = math.sin(math.radians(tilt))
    loc = (-c[2] * sx, 0, c[2] * (1 - math.cos(math.radians(tilt))))
    m.carve(YL, front, side, loc=loc, rot=(0, tilt, 0), name="crt")
    glass = rounded([(-0.34, 0.93), (0.34, 0.93), (0.34, 1.43), (-0.34, 1.43)], 1)
    m.slab(SCREEN, glass, 0.04, loc=(loc[0], -0.135, loc[2]), rot=(0, tilt, 0), name="glass")
    # the face: two square eyes and a cursor, glowing
    for p, size, nm in (((-0.14, -0.16, 1.24), (0.1, 0.02, 0.11), "eyeL"), ((0.14, -0.16, 1.24), (0.1, 0.02, 0.11), "eyeR"),
                        ((0.06, -0.16, 1.04), (0.2, 0.02, 0.04), "cursor")):
        m.box(YL, spin_y(p, c, -tilt), size, rot=(0, tilt, 0), glow=True, name=nm)
    # antenna
    a0, a1 = spin_y((0.18, 0.06, 1.48), c, -tilt), spin_y((0.24, 0.06, 1.72), c, -tilt)
    m.tube(K, [a0, a1], LR, name="antenna")
    m.ball(RD, a1, 0.05, glow=True, name="tip")
    # arms: one out and down, one raised forward
    limb(m, [(-0.16, 0, 0.68), (-0.38, -0.02, 0.58), (-0.46, -0.06, 0.38)], node="arms", name="armL", end=True)
    limb(m, [(0.16, 0, 0.68), (0.37, -0.06, 0.6), (0.47, -0.16, 0.76)], node="arms", name="armR", end=True)
    m.pivot("arms", (0, 0, 0.68))


# ---------------------------------------------------------------- cow: the huge piece is a cylinder (the body drum)
@kit.sides(6)
@kit.flat
def cow(m):
    bx, bz = 0.12, 0.78
    # the body: a white hexagonal barrel lying along x
    m.lathe(WT, [(0.26, -0.6), (0.31, -0.5), (0.34, 0), (0.31, 0.5), (0.26, 0.6)], loc=(bx, 0, bz),
            rot=(0, 90, 0), twist=30, name="drum")
    # four marionette legs, black hooves
    for lx in (-0.3, 0.52):
        for ly in (-0.14, 0.14):
            shoe(m, K, lx, y=ly - 0.01, r=0.06, h=0.07, name=f"hoof{lx}{ly}")
            limb(m, [(lx, ly, 0.6), (lx + 0.04, ly, 0.28), (lx, ly, 0.05)], name=f"leg{lx}{ly}")
    # spots: big black discs, the focal read
    for nm, o, d, r in (("spot0", (-0.05, -1, 0.86), (0, 1, 0), 0.19), ("spot1", (0.45, -1, 0.68), (0, 1, 0), 0.13),
                        ("spot2", (0.3, 0.05, 2), (0, 0, -1), 0.16), ("spot3", (0.05, 1, 0.8), (0, -1, 0), 0.17)):
        m.stick(K, o, d, r, scale=(1.15, 0.9, 0.3), sink=0.3, name=nm)
    # a Schlemmer bell under the neck
    m.tube(WT, [(bx - 0.5, 0, 0.92), (-0.5, -0.08, 0.98)], 0.1, name="neck")
    m.lathe(RD, [(0.05, -0.02), (0.17, -0.015), (0.17, 0.015), (0.05, 0.02)], loc=(-0.44, -0.03, 0.95), rot=(0, 90, 18),
            name="ruff")
    m.lathe(YL, [(0.12, 0.58), (0.115, 0.62), (0.07, 0.7), (0.055, 0.8), (0, 0.87)], loc=(-0.5, -0.12, 0),
            name="bell")
    # head, turned to us: carved from a coffin front and a muzzle-forward side
    hx = -0.56
    front = rounded([(hx - 0.15, 1.2), (hx + 0.15, 1.2), (hx + 0.11, 0.84), (hx - 0.11, 0.84)], 1)
    side = rounded([(-0.3, 0.84), (-0.3, 1.0), (-0.12, 1.22), (0.08, 1.2), (0.06, 0.88)], 1)
    m.carve(WT, front, side, node="head", name="skull")
    m.stick(RD, (hx, -1, 0.9), (0, 1, 0), 0.12, scale=(1.1, 0.6, 0.4), node="head", name="muzzle")
    m.stick(K, (hx - 0.07, -1, 1.06), (0, 1, 0), 0.025, node="head", name="eyeL")
    m.stick(K, (hx + 0.07, -1, 1.06), (0, 1, 0), 0.025, node="head", name="eyeR")
    # horns: one white crescent slab across the head, wider than it
    outer = bez((hx - 0.28, 1.36), (hx, 0.98), (hx + 0.26, 1.4), 8)
    inner = bez((hx + 0.24, 1.45), (hx, 1.26), (hx - 0.26, 1.41), 8)
    m.slab(WT, outer + inner, 0.05, loc=(0, -0.02, 0), node="head", name="horns")
    for e in (-1, 1):
        ear = rounded([(0.1 * e, 1.15), (0.27 * e, 1.13), (0.3 * e, 1.06), (0.1 * e, 1.03)], 1)
        m.slab(WT, [(hx + x, z) for x, z in ear], 0.04, loc=(0, -0.04, 0), node="head", name=f"ear{e}")
    m.pivot("head", (hx + 0.1, 0, 0.95))
    # tail: a stiff black rod with a red tuft
    tail = [(bx + 0.5, 0, 0.92), (bx + 0.66, 0.01, 0.9), (bx + 0.72, 0.02, 0.8), (bx + 0.7, 0.03, 0.6), (bx + 0.68, 0.03, 0.48)]
    m.tube(K, tail, [0.036, 0.034, 0.032, 0.03, 0.03], node="tail", name="tail")
    m.ball(RD, tail[-1], 0.05, node="tail", name="tuft")
    m.pivot("tail", tail[0])


def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


# ---------------------------------------------------------------- variants (round 7): another piece blown up
@kit.sides(6)
@kit.flat
def reaper__b(m):
    """B: the chauffeur. The cap is the huge piece, a red saucer wider than he is, on a slim column of turned
    spools (Taeuber-Arp); the scythe rides diagonally across him, blade hanging out to the right."""
    for s in (-1, 1):
        shoe(m, K, 0.1 * s, r=0.06, h=0.06, name=f"shoe{s}")
        limb(m, [(0.06 * s, 0, 0.5), (0.11 * s, -0.01, 0.26), (0.1 * s, -0.03, 0.05)], name=f"leg{s}")
    m.lathe(K, [(0.12, 0.45), (0.16, 0.52), (0.12, 0.6), (0.17, 0.7), (0.2, 0.9), (0.18, 1.05), (0.12, 1.12),
                (0.16, 1.18), (0.12, 1.24), (0, 1.26)], name="column")
    m.lathe(K, [(0.12, 1.22), (0.125, 1.3), (0.1, 1.4), (0, 1.46)], name="hood")
    m.stick(WT, (0.0, -1, 1.32), (0, 1, 0), 0.075, scale=(0.9, 1.1, 0.45), name="mask")
    m.stick(YL, (-0.03, -1, 1.33), (0, 1, 0), 0.02, glow=True, name="eyeL")
    m.stick(YL, (0.035, -1, 1.33), (0, 1, 0), 0.02, glow=True, name="eyeR")
    # the saucer cap, tipped forward and to one side
    cap_at = (0, 0, 1.42)
    m.lathe(K, [(0.1, 1.36), (0.12, 1.42), (0.13, 1.47)], about=cap_at, rot=(10, -7, 0), name="band")
    m.lathe(RD, [(0.12, 1.45), (0.5, 1.5), (0.6, 1.55), (0.6, 1.6), (0.42, 1.68), (0.14, 1.73), (0, 1.74)],
            about=cap_at, rot=(10, -7, 0), name="cap")
    m.stick(YL, (0.0, -1, 1.58), (0, 1, 0), 0.05, glow=True, name="badge")
    # the scythe across the body
    p0, p1 = (-0.32, -0.28, 0.08), (0.42, -0.28, 1.22)
    m.tube(YL, [p0, p1], 0.03, node="scythe", name="shaft")
    outer = bez((0.4, 1.3), (0.9, 1.24), (0.8, 0.68), 8)
    inner = bez((0.8, 0.68), (0.72, 1.06), (0.33, 1.13), 8)[1:-1]
    m.slab(WT, outer + inner, 0.035, loc=(0, -0.28, 0), node="scythe", name="blade")
    hr, hl = lerp(p0, p1, 0.66), lerp(p0, p1, 0.36)
    limb(m, [(0.16, -0.04, 1.08), (0.32, -0.16, 0.96), hr], name="armR", end=True)
    limb(m, [(-0.16, -0.04, 1.08), (-0.3, -0.18, 0.76), hl], name="armL", end=True)
    m.pivot("scythe", hr)


@kit.sides(6)
@kit.flat
def nan__b(m):
    """B: the needles are the huge piece, two batons longer than she is (Schlemmer's club), crossed through a
    small red yarn ball; she wears a blue disc skirt and a white ruff."""
    for s in (-1, 1):
        shoe(m, RD, 0.1 * s, name=f"shoe{s}")
        limb(m, [(0.07 * s, 0, 0.56), (0.12 * s, -0.01, 0.28), (0.1 * s, -0.03, 0.05)], name=f"leg{s}")
    # disc skirt: a wide plate brim on a cone
    m.lathe(BL, [(0.04, 0.5), (0.5, 0.5), (0.56, 0.53), (0.5, 0.57), (0.26, 0.66), (0.15, 0.85), (0, 0.86)],
            name="skirt")
    m.lathe(WT, [(0.13, 0.83), (0.17, 0.92), (0.15, 1.02), (0.1, 1.1), (0, 1.12)], name="bodice")
    m.lathe(WT, [(0.03, 1.08), (0.2, 1.09), (0.19, 1.13), (0.03, 1.14)], name="ruff")
    m.lathe(WT, [(0.04, 1.12), (0.075, 1.18), (0.095, 1.24), (0.09, 1.31), (0.06, 1.36), (0, 1.38)], name="head")
    m.lathe(BL, [(0.098, 1.27), (0.1, 1.32), (0.075, 1.38), (0, 1.4)], loc=(0, 0.012, 0), name="hair")
    m.lathe(BL, [(0, 1.37), (0.05, 1.4), (0.055, 1.44), (0.035, 1.48), (0, 1.49)], loc=(-0.03, 0.02, 0), name="bun")
    m.stick(K, (-0.035, -1, 1.26), (0, 1, 0), 0.02, name="eyeL")
    m.stick(K, (0.035, -1, 1.26), (0, 1, 0), 0.02, name="eyeR")
    # the needles: yellow batons, red knobs, crossed through the yarn ball
    n1 = ((-0.52, -0.32, 0.34), (0.5, -0.34, 1.62))
    n2 = ((0.54, -0.32, 0.38), (-0.46, -0.34, 1.66))
    for i, (a, b) in enumerate((n1, n2)):
        m.tube(YL, [a, lerp(a, b, 0.5), b], [0.06, 0.045, 0.026], node="knit", name=f"needle{i}")
        m.ball(RD, a, 0.07, node="knit", name=f"knob{i}")
    m.lathe(RD, [(0, 0.8), (0.11, 0.83), (0.16, 0.92), (0.16, 1.0), (0.11, 1.09), (0, 1.12)], loc=(0.01, -0.33, 0),
            node="knit", name="yarn")
    ha, hb = lerp(*n1, 0.66), lerp(*n2, 0.64)
    limb(m, [(-0.16, -0.04, 1.04), (-0.34, -0.2, 0.92), hb], name="armL", end=True)
    limb(m, [(0.16, -0.04, 1.04), (0.36, -0.22, 0.96), ha], name="armR", end=True)
    m.pivot("knit", (0.01, -0.33, 0.96))


@kit.sides(6)
@kit.flat
def bot__b(m):
    """B: the drum is the huge piece, a tin-toy barrel with the screen set in its chest, a tiny dome on top and
    long hanging marionette arms."""
    for s in (-1, 1):
        shoe(m, RD, 0.15 * s, r=0.11, h=0.1, name=f"foot{s}")
        limb(m, [(0.12 * s, 0, 0.36), (0.16 * s, -0.01, 0.2), (0.15 * s, -0.03, 0.06)], name=f"leg{s}")
    m.lathe(BL, [(0.3, 0.28), (0.35, 0.31), (0.35, 1.45), (0.31, 1.48), (0, 1.49)],
            name="drum")
    for i, z in enumerate((0.4, 1.36)):
        m.lathe(RD, [(0.3, z - 0.03), (0.38, z - 0.02), (0.38, z + 0.02), (0.3, z + 0.03)], name=f"band{i}")
    m.slab(YL, rounded([(-0.24, 0.62), (0.24, 0.62), (0.24, 1.22), (-0.24, 1.22)], 1), 0.06, loc=(0, -0.32, 0),
           name="frame")
    m.slab(SCREEN, rounded([(-0.18, 0.68), (0.18, 0.68), (0.18, 1.16), (-0.18, 1.16)], 1), 0.04, loc=(0, -0.355, 0),
           name="glass")
    for p, size, nm in (((-0.08, -0.38, 1.0), (0.07, 0.02, 0.1), "eyeL"), ((0.08, -0.38, 1.0), (0.07, 0.02, 0.1), "eyeR"),
                        ((0.04, -0.38, 0.8), (0.14, 0.02, 0.035), "cursor")):
        m.box(YL, p, size, glow=True, name=nm)
    m.lathe(WT, [(0.13, 1.46), (0.14, 1.52), (0.11, 1.59), (0.06, 1.63), (0, 1.64)], name="dome")
    m.tube(K, [(-0.03, 0, 1.62), (-0.1, 0, 1.84)], LR, name="antenna")
    m.ball(RD, (-0.1, 0, 1.84), 0.05, glow=True, name="tip")
    limb(m, [(-0.29, 0, 1.25), (-0.58, -0.04, 1.06), (-0.62, -0.08, 0.62)], node="arms", name="armL", end=True)
    limb(m, [(0.29, 0, 1.25), (0.58, -0.06, 1.34), (0.66, -0.12, 1.6)], node="arms", name="armR", end=True)
    m.pivot("arms", (0, 0, 1.25))


@kit.sides(6)
@kit.flat
def cow__b(m):
    """B: the cow as a costume: upright, her body a huge spotted Schlemmer bell with a red clapper between the
    legs, a small cow mask with a white crescent of horns on top."""
    for s in (-1, 1):
        shoe(m, K, 0.13 * s, r=0.07, h=0.08, name=f"hoof{s}")
        limb(m, [(0.1 * s, 0, 0.5), (0.15 * s, -0.01, 0.25), (0.13 * s, -0.03, 0.05)], name=f"leg{s}")
    m.lathe(WT, [(0.52, 0.4), (0.5, 0.45), (0.34, 0.6), (0.25, 0.85), (0.21, 1.05), (0.13, 1.15), (0, 1.17)],
            name="bell")
    m.ball(RD, (0.0, 0.0, 0.37), 0.09, name="clapper")
    for nm, o, d, r in (("spot0", (-0.18, -1, 0.62), (0, 1, 0), 0.15), ("spot1", (0.12, -1, 0.92), (0, 1, 0), 0.1),
                        ("spot2", (0.3, 1, 0.6), (0, -1, 0), 0.14), ("spot3", (1, 0, 0.7), (-1, 0, 0), 0.11)):
        m.stick(K, o, d, r, scale=(1.15, 0.9, 1.0), disc=True, name=nm)
    # mask head on top
    front = rounded([(-0.15, 1.5), (0.15, 1.5), (0.11, 1.12), (-0.11, 1.12)], 1)
    side = rounded([(-0.24, 1.12), (-0.24, 1.28), (-0.08, 1.5), (0.1, 1.48), (0.1, 1.14)], 1)
    m.carve(WT, front, side, node="head", name="skull")
    m.stick(RD, (0, -1, 1.18), (0, 1, 0), 0.12, scale=(1.1, 0.6, 0.4), node="head", name="muzzle")
    m.stick(K, (-0.07, -1, 1.35), (0, 1, 0), 0.025, node="head", name="eyeL")
    m.stick(K, (0.07, -1, 1.35), (0, 1, 0), 0.025, node="head", name="eyeR")
    outer = bez((-0.3, 1.66), (0.0, 1.26), (0.28, 1.7), 8)
    inner = bez((0.26, 1.75), (0.0, 1.54), (-0.28, 1.71), 8)
    m.slab(WT, outer + inner, 0.05, loc=(0, 0.0, 0), node="head", name="horns")
    for e in (-1, 1):
        ear = rounded([(0.1 * e, 1.44), (0.27 * e, 1.42), (0.3 * e, 1.35), (0.1 * e, 1.32)], 1)
        m.slab(WT, ear, 0.04, loc=(0, -0.02, 0), node="head", name=f"ear{e}")
    m.pivot("head", (0, 0, 1.14))
    # stiff arms with red ball hooves, one lifted
    limb(m, [(-0.2, 0, 1.0), (-0.42, -0.04, 0.9), (-0.5, -0.08, 0.66)], name="armL", end=True)
    limb(m, [(0.2, 0, 1.0), (0.42, -0.06, 1.06), (0.52, -0.12, 1.28)], name="armR", end=True)
    tail = [(0.0, 0.3, 0.6), (0.05, 0.5, 0.52), (0.08, 0.56, 0.3)]
    m.tube(K, tail, [0.034, 0.03, 0.03], node="tail", name="tail")
    m.ball(RD, tail[-1], 0.05, node="tail", name="tuft")
    m.pivot("tail", tail[0])


kit.run("costume", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Costume constructivism")
