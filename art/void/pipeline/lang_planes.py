"""Fewest planes (round 6): Charley Harper, Isotype, a fluorite crystal, Bauhaus chess, Braun.

Every character is reduced to the fewest flat planes that still read: crystal-cut bodies carved from angular
outlines (no rounded()), lathes of 3-5 sides, wedges and triangles, colour as flat blocks on whole parts, and
exactly ONE circle per character (Harper's eye): the reaper's lamp eye, Nan's yarn ball, the bot's lens, the
cow's one spot. What varies is the body's crystal: its section and the angle it presents to the viewer.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

LIVERY, CAPINK = "#2f5d50", "#1f2230"   # the reaper's chauffeur green, not purple-black
SKIRT = "#3f6e8c"


def disc(m, c, x, y_face, z, r, node="body", glow=False, t=0.022, name="circle"):
    """The one circle: a flat 16-sided disc facing the front (-y), sunk half its thickness into a face at y_face."""
    m.lathe(c, [(r, 0), (r, t)], loc=(x, y_face + t / 2, z), rot=(90, 0, 0), sides=16, smooth=True,
            node=node, glow=glow, name=name)


@kit.flat
@kit.sides(4)
def reaper(m):
    # robe: a square frustum turned 45 degrees, an edge to the viewer (the sharpest crystal in the cast)
    half = [(0.12, 1.14), (0.22, 0.62), (0.33, 0.06), (0.31, 0.0)]
    m.carve(LIVERY, mirror_x(half), mirror_x(half), rot=(0, 0, 45), name="robe")
    # hood: a flat-faced block, the face a vertical plane at y = -0.2
    m.carve(LIVERY, [(-0.2, 1.0), (0.2, 1.0), (0.24, 1.3), (0.15, 1.52), (-0.15, 1.52), (-0.24, 1.3)],
            [(-0.2, 1.0), (0.18, 0.96), (0.3, 1.24), (0.1, 1.52), (-0.2, 1.52)], name="hood")
    # the hollow: one downward triangle, and in it the one circle, off-centre
    m.slab(HOLLOW, [(-0.16, 1.43), (0.16, 1.43), (0.0, 1.07)], 0.03, loc=(0, -0.2, 0), name="hollow")
    disc(m, AMBER, 0.045, -0.215, 1.32, 0.048, glow=True, name="eye")
    # chauffeur cap: a square crown flaring up, a band, a wedge peak
    m.lathe(CAPINK, [(0.24, 1.46), (0.26, 1.55), (0.33, 1.66)], twist=45, name="crown")
    m.lathe(AMBER, [(0.27, 1.5), (0.275, 1.55)], twist=45, name="band")
    m.carve(INK, [(-0.19, 1.46), (0.19, 1.46), (0.17, 1.5), (-0.17, 1.5)],
            [(-0.36, 1.45), (-0.12, 1.52), (-0.1, 1.46)], name="peak")
    # arm to the hand, the scythe on the right: a shaft and a blade of two triangles hooking over the cap
    m.tube(LIVERY, [(0.1, -0.04, 1.0), (0.3, -0.18, 0.9), (0.47, -0.3, 0.86)], [0.075, 0.065, 0.055], name="arm")
    m.box(BONE, (0.48, -0.3, 0.86), (0.08, 0.08, 0.08), name="hand")
    m.tube(WOOD, [(0.48, -0.3, 0.02), (0.48, -0.3, 1.9)], 0.026, node="scythe", name="shaft")
    m.slab(STEEL, [(0.54, 1.98), (0.44, 1.84), (0.05, 1.78), (-0.25, 1.64), (-0.42, 1.47), (-0.45, 1.53), (-0.2, 1.77),
            (0.1, 1.91)], 0.03, loc=(0, -0.3, 0), node="scythe", name="blade")
    m.pivot("scythe", (0.48, -0.3, 0.86))


@kit.flat
@kit.sides(5)
def nan(m):
    # a pentagonal bell (five facets, a flat face to the front), a bone shawl as a second block
    m.lathe(SKIRT, [(0.5, 0), (0.47, 0.08), (0.3, 0.6), (0.17, 0.88), (0.07, 0.98)], twist=-54, name="skirt")
    m.lathe(BONE, [(0.36, 0.5), (0.31, 0.62), (0.19, 0.88), (0.09, 0.99)], twist=-54, name="shawl")
    # head: a cut octahedron with a flat skin band facing front, a hair cap above, a diamond bun at the back
    m.lathe(SKIN, [(0.04, 0.88), (0.24, 0.99), (0.24, 1.15)], sides=4, twist=45, name="face")
    m.lathe(HAIR, [(0.255, 1.13), (0.255, 1.17), (0.12, 1.29)], sides=4, twist=45, name="hair")
    m.lathe(HAIR, [(0.0, 1.2), (0.11, 1.31), (0.0, 1.45)], sides=3, twist=30, loc=(-0.05, 0.1, 0), name="bun")
    # arms to the work; the needles splay out in a V past the body's edge (the knitting reads in silhouette)
    m.tube(BONE, [(-0.14, 0.0, 0.84), (-0.2, -0.22, 0.72), (-0.15, -0.37, 0.71)], [0.06, 0.055, 0.05], name="armL")
    m.tube(BONE, [(0.14, 0.0, 0.84), (0.21, -0.2, 0.7), (0.16, -0.37, 0.69)], [0.06, 0.055, 0.05], name="armR")
    m.tube(STEEL, [(0.06, -0.38, 0.56), (-0.52, -0.36, 1.02)], 0.024, node="knit", name="needleL")
    m.tube(STEEL, [(-0.05, -0.39, 0.55), (0.5, -0.37, 0.96)], 0.024, node="knit", name="needleR")
    m.slab(RED, [(-0.15, 0.6), (0.15, 0.6), (0.15, 0.38), (0.075, 0.3), (0.0, 0.38), (-0.075, 0.3), (-0.15, 0.38)],
           0.04, loc=(0, -0.38, 0), node="knit", name="scarf")
    # the one circle: the yarn ball at her feet, its strand running up to the scarf
    m.ball(RED, (-0.52, -0.28, 0.2), 0.2, sides=12, smooth=True, name="yarn")
    m.tube(RED, [(-0.07, -0.38, 0.32), (-0.22, -0.4, 0.2), (-0.38, -0.36, 0.26)], 0.022, name="strand")
    m.pivot("knit", (0.0, -0.37, 0.7))


@kit.flat
@kit.sides(4)
def bot(m):
    # a Bauhaus pawn: square plinth, an inverted-wedge body, a Braun box head with wooden end cheeks
    m.lathe(BOTDARK, [(0.42, 0), (0.42, 0.08), (0.3, 0.11), (0.25, 0.3)], twist=45, name="plinth")
    m.carve(BOT, mirror_x([(0.29, 1.0), (0.18, 0.26)]), mirror_x([(0.2, 1.0), (0.14, 0.26)]), name="body")
    m.carve(CREAM, [(-0.34, 0.95), (0.34, 0.95), (0.34, 1.52), (-0.34, 1.52)],
            [(-0.24, 0.95), (0.22, 0.95), (0.22, 1.52), (-0.24, 1.52)], name="head")
    for s in (-1, 1):
        m.carve(WOOD, [(s * 0.33, 0.93), (s * 0.39, 0.93), (s * 0.39, 1.55), (s * 0.33, 1.55)],
                [(-0.26, 0.93), (0.24, 0.93), (0.24, 1.55), (-0.26, 1.55)], name=f"cheek{s}")
    # the screen, and on it the one circle: a lens, off-centre
    m.slab(INK, [(-0.26, 1.03), (0.26, 1.03), (0.26, 1.45), (-0.26, 1.45)], 0.03, loc=(0, -0.24, 0), name="screen")
    disc(m, GREEN, 0.07, -0.255, 1.25, 0.1, glow=True, name="lens")
    # antenna: a three-sided spike, off-centre
    m.lathe(STEEL, [(0.06, 1.48), (0.0, 1.8)], sides=3, loc=(0.17, 0.0, 0), name="antenna")
    # arms: one hanging, one raised (a wave); claw hands are pyramids
    m.tube(BOTDARK, [(-0.26, 0.0, 0.9), (-0.4, -0.04, 0.68), (-0.42, -0.06, 0.48)], 0.055, node="arms", name="armL")
    m.lathe(BOTDARK, [(0.08, 0.36), (0.0, 0.5)], sides=3, loc=(-0.42, -0.06, 0), node="arms", name="handL")
    m.tube(BOTDARK, [(0.26, 0.0, 0.9), (0.44, -0.06, 0.92), (0.52, -0.1, 1.12)], 0.055, node="arms", name="armR")
    m.lathe(BOTDARK, [(0.0, 1.06), (0.08, 1.18)], sides=3, loc=(0.52, -0.1, 0), node="arms", name="handR")
    m.pivot("arms", (0.0, 0.0, 0.9))


@kit.flat
@kit.sides(4)
def cow(m):
    dx = -0.05
    X = lambda pts: [(x + dx, z) for x, z in pts]
    # body: an Isotype profile, a hexagonal section (flat flanks), one facet break at the shoulder
    m.carve(CREAM, X([(-0.6, 0.52), (0.42, 0.52), (0.48, 0.98), (0.02, 1.06), (-0.58, 1.0)]),
            [(-0.27, 0.52), (0.27, 0.52), (0.27, 0.92), (0.15, 1.06), (-0.15, 1.06), (-0.27, 0.92)], name="body")
    # the one circle: a single black spot on the near flank
    disc(m, INK, -0.2 + dx, -0.27, 0.74, 0.19, name="spot")
    # legs: tapered square posts, the near front one striding; hooves are dark frustums
    for x, y, foot in ((0.3, -0.15, 0.4), (0.26, 0.15, 0.3), (-0.44, -0.15, -0.44), (-0.46, 0.15, -0.48)):
        m.tube(CREAM, [(x + dx, y, 0.6), (foot + dx, y, 0.1)], [0.075, 0.058], name="leg")
        m.lathe(INK, [(0.085, 0.0), (0.075, 0.12)], twist=45, loc=(foot + dx, y, 0), name="hoof")
    m.lathe(PINK, [(0.0, 0.4), (0.1, 0.5), (0.09, 0.56)], twist=45, loc=(-0.24 + dx, 0, 0), name="udder")
    # head: a wedge snout pointing down-forward, a blush muzzle block, triangle horns, sleepy triangle eyes
    m.carve(CREAM, X([(0.38, 0.86), (0.5, 1.08), (0.66, 1.06), (0.78, 0.74), (0.66, 0.62), (0.48, 0.7)]),
            [(-0.17, 0.58), (0.17, 0.58), (0.17, 1.16), (-0.17, 1.16)], node="head", name="head")
    m.carve(BLUSH, X([(0.62, 0.58), (0.86, 0.64), (0.84, 0.82), (0.66, 0.8)]),
            [(-0.18, 0.55), (0.18, 0.55), (0.18, 0.84), (-0.18, 0.84)], node="head", name="muzzle")
    for y, sx in ((-0.11, 0.0), (0.11, -0.07)):
        m.slab(BONE, X([(0.5 + sx, 1.0), (0.63 + sx, 1.0), (0.68 + sx, 1.22), (0.63 + sx, 1.22)]), 0.06, loc=(0, y, 0),
               node="head", name="horn")
    # ears: one flat drooping bar through the head, wedge tips out to both sides (reads head-on and in 3/4)
    m.carve(CREAM, X([(0.46, 0.9), (0.6, 0.9), (0.6, 1.02), (0.46, 1.02)]),
            [(-0.16, 0.95), (-0.36, 0.89), (-0.39, 0.93), (-0.16, 1.02), (0.16, 1.02), (0.39, 0.93), (0.36, 0.89),
             (0.16, 0.95)], node="head", name="ears")
    for y in (-0.175, 0.175):
        m.slab(INK, X([(0.6, 0.94), (0.7, 0.94), (0.65, 0.88)]), 0.02, loc=(0, y, 0), node="head", name="eye")
    # tail: a hanging line ending in an octahedron tuft
    m.tube(CREAM, [(-0.56 + dx, 0, 0.98), (-0.68 + dx, 0, 0.82), (-0.72 + dx, 0, 0.56)], 0.03, node="tail", name="tail")
    m.lathe(INK, [(0.0, 0.38), (0.07, 0.5), (0.0, 0.6)], twist=45, loc=(-0.72 + dx, 0, 0), node="tail", name="tuft")
    m.pivot("head", (0.4 + dx, 0, 0.9))
    m.pivot("tail", (-0.56 + dx, 0, 0.98))


# ================================================================ variants (round 7)
@kit.flat
@kit.sides(3)
def reaper__b(m):
    """B: an Isotype pyramid in a pointed cowl, a bone skull plane, the scythe slung across him on a diagonal."""
    m.lathe(LIVERY, [(0.5, 0), (0.47, 0.05), (0.2, 1.05), (0.12, 1.2)], twist=-30, name="robe")
    # cowl: a pointed hood, the skull plane set forward of it
    m.carve(LIVERY, [(-0.26, 1.02), (0.26, 1.02), (0.27, 1.4), (0.02, 1.78), (-0.25, 1.42)],
            [(-0.12, 1.02), (0.26, 0.98), (0.3, 1.4), (0.02, 1.78), (-0.12, 1.6)], name="cowl")
    m.carve(BONE, [(-0.2, 1.5), (0.2, 1.5), (0.0, 1.06)], [(-0.18, 1.06), (0.1, 1.06), (0.1, 1.52), (-0.18, 1.52)],
            name="skull")
    disc(m, AMBER, -0.06, -0.18, 1.36, 0.055, glow=True, name="eye")
    # a small chauffeur cap perched askew on the cowl's point
    m.lathe(CAPINK, [(0.15, 1.62), (0.2, 1.72), (0.2, 1.75)], sides=4, twist=45, rot=(0, 14, 0),
            about=(0.02, 0, 1.68), name="crown")
    m.carve(INK, [(-0.12, 1.6), (0.12, 1.6), (0.12, 1.64), (-0.12, 1.64)], [(-0.3, 1.6), (-0.08, 1.66), (-0.08, 1.6)],
            rot=(0, 14, 0), about=(0.02, 0, 1.68), name="peak")
    # the scythe across the body, in front of it, blade hooked down behind his right side
    m.tube(LIVERY, [(-0.14, -0.08, 1.0), (-0.12, -0.2, 0.92), (-0.05, -0.27, 0.9)], [0.065, 0.06, 0.055], name="arm")
    m.box(BONE, (-0.05, -0.27, 0.9), (0.08, 0.08, 0.08), name="hand")
    m.tube(WOOD, [(-0.5, -0.4, 0.3), (0.57, -0.1, 1.73)], 0.026, node="scythe", name="shaft")
    m.slab(STEEL, [(0.48, 1.74), (0.6, 1.77), (0.82, 1.42), (0.8, 1.3), (0.76, 1.3), (0.66, 1.5)], 0.03,
           loc=(0, -0.1, 0), node="scythe", name="blade")
    m.pivot("scythe", (-0.05, -0.27, 0.9))


@kit.flat
@kit.sides(4)
def reaper__c(m):
    """C: the driver. Malevich shoulders over a narrow robe; the one circle is the steering wheel he carries."""
    m.carve(LIVERY, mirror_x([(0.15, 0.8), (0.29, 0.0)]), mirror_x([(0.15, 0.8), (0.24, 0.0)]), name="robe")
    m.carve(LIVERY, [(-0.5, 1.2), (0.46, 1.24), (0.0, 0.5)], [(-0.2, 1.24), (0.22, 1.24), (0.18, 0.6), (-0.16, 0.6)],
            name="cape")
    m.carve(LIVERY, [(-0.17, 1.12), (0.17, 1.12), (0.2, 1.44), (-0.2, 1.44)],
            [(-0.18, 1.12), (0.18, 1.12), (0.2, 1.44), (-0.18, 1.44)], name="hood")
    m.slab(HOLLOW, [(-0.16, 1.4), (0.16, 1.4), (0.13, 1.18), (-0.13, 1.18)], 0.03, loc=(0, -0.18, 0), name="hollow")
    m.slab(AMBER, [(-0.11, 1.3), (0.12, 1.31), (0.11, 1.27), (-0.1, 1.26)], 0.02, loc=(0, -0.2, 0), glow=True,
           name="slit")
    # a big flat chauffeur cap: the widest thing on top
    m.lathe(CAPINK, [(0.24, 1.42), (0.27, 1.5), (0.4, 1.6)], twist=45, name="crown")
    m.lathe(AMBER, [(0.28, 1.46), (0.29, 1.51)], twist=45, name="band")
    m.carve(INK, [(-0.22, 1.41), (0.22, 1.41), (0.2, 1.46), (-0.2, 1.46)],
            [(-0.42, 1.4), (-0.15, 1.47), (-0.12, 1.41)], name="peak")
    # the one circle: a steering wheel held in front of the chest, three Bauhaus spokes
    cz, cy, r = 0.86, -0.36, 0.27
    ring = [(math.cos(2 * math.pi * k / 16) * r, cy, cz + math.sin(2 * math.pi * k / 16) * r) for k in range(17)]
    m.tube(AMBER, ring, 0.03, name="wheel")
    for a in (90, 210, 330):
        m.tube(STEEL, [(0, cy, cz), (math.cos(R(a)) * r, cy, cz + math.sin(R(a)) * r)], 0.018, name="spoke")
    m.lathe(STEEL, [(0.06, 0), (0.06, 0.04)], loc=(0, cy + 0.02, cz), rot=(90, 0, 0), sides=6, name="hub")
    for s in (-1, 1):
        m.tube(LIVERY, [(s * 0.38, -0.05, 1.12), (s * 0.34, -0.22, 1.0), (s * 0.24, -0.34, 1.05)], [0.065, 0.06, 0.05],
               name="arm")
        m.box(BONE, (s * 0.24, -0.36, 1.05), (0.08, 0.08, 0.08), name="hand")
    # the scythe strapped on his back, its blade over his head
    m.tube(WOOD, [(-0.46, 0.2, 0.15), (0.34, 0.2, 1.86)], 0.026, node="scythe", name="shaft")
    m.slab(STEEL, [(0.4, 1.92), (0.3, 1.8), (-0.08, 1.76), (-0.32, 1.64), (-0.36, 1.69), (-0.02, 1.9)], 0.03,
           loc=(0, 0.2, 0), node="scythe", name="blade")
    m.pivot("scythe", (-0.05, 0.2, 0.9))


@kit.flat
@kit.sides(3)
def nan__b(m):
    """B: a square-cut matryoshka grandmother whose bun IS the yarn ball, the needles stuck through it as hairpins."""
    m.lathe(SKIRT, [(0.5, 0), (0.48, 0.06), (0.36, 0.86), (0.2, 0.94)], sides=4, twist=45, name="dress")
    m.lathe(BONE, [(0.4, 0.46), (0.39, 0.54), (0.34, 0.88), (0.16, 0.98)], sides=4, twist=45, name="shawl")
    m.lathe(SKIN, [(0.04, 0.9), (0.2, 0.99), (0.2, 1.14)], sides=4, twist=45, name="face")
    m.lathe(HAIR, [(0.215, 1.12), (0.215, 1.16), (0.11, 1.27)], sides=4, twist=45, name="hair")
    # the one circle on top, needles crossed through it
    m.ball(RED, (0.04, 0.04, 1.4), 0.17, sides=12, smooth=True, name="yarn")
    m.tube(STEEL, [(-0.27, 0.02, 1.24), (0.26, 0.06, 1.64)], 0.022, name="pinL")
    m.tube(STEEL, [(0.28, 0.02, 1.28), (-0.22, 0.06, 1.62)], 0.022, name="pinR")
    # both hands off to one side, paying out a finished scarf that runs down and pools out on the floor
    m.tube(BONE, [(0.1, 0.0, 0.88), (-0.06, -0.2, 0.76), (-0.22, -0.3, 0.7)], [0.055, 0.05, 0.045], name="armR")
    m.tube(BONE, [(-0.12, 0.0, 0.88), (-0.3, -0.16, 0.76), (-0.38, -0.3, 0.7)], [0.055, 0.05, 0.045], name="armL")
    m.slab(RED, [(-0.2, 0.74), (-0.24, 0.3), (-0.42, 0.1), (-0.36, 0.0), (-0.7, 0.0), (-0.68, 0.1), (-0.42, 0.34),
                 (-0.4, 0.74)], 0.04, loc=(0, -0.3, 0), node="knit", name="scarf")
    m.pivot("knit", (-0.3, -0.3, 0.7))


@kit.flat
@kit.sides(4)
def bot__b(m):
    """B: the kernel crystal. A cut octahedron balanced on a small plinth, the screen on its one vertical band."""
    m.lathe(BOTDARK, [(0.26, 0), (0.26, 0.06), (0.12, 0.1), (0.08, 0.3)], twist=45, name="plinth")
    m.lathe(CREAM, [(0.08, 0.26), (0.54, 0.8), (0.54, 1.24)], twist=45, name="body")
    m.lathe(WOOD, [(0.55, 1.22), (0.55, 1.26), (0.14, 1.7)], twist=45, name="lid")
    m.slab(INK, [(-0.28, 0.84), (0.28, 0.84), (0.28, 1.2), (-0.28, 1.2)], 0.03, loc=(0, -0.382, 0), name="screen")
    disc(m, GREEN, -0.07, -0.397, 1.02, 0.11, glow=True, name="lens")
    m.lathe(STEEL, [(0.06, 1.68), (0.0, 1.96)], sides=3, loc=(-0.05, 0.0, 0), name="antenna")
    m.tube(BOTDARK, [(-0.36, 0.0, 1.0), (-0.56, -0.04, 0.8), (-0.6, -0.06, 0.56)], 0.055, node="arms", name="armL")
    m.lathe(BOTDARK, [(0.08, 0.44), (0.0, 0.58)], sides=3, loc=(-0.6, -0.06, 0), node="arms", name="handL")
    m.tube(BOTDARK, [(0.36, 0.0, 1.0), (0.56, -0.06, 1.1), (0.62, -0.1, 1.36)], 0.055, node="arms", name="armR")
    m.lathe(BOTDARK, [(0.0, 1.3), (0.08, 1.44)], sides=3, loc=(0.62, -0.1, 0), node="arms", name="handR")
    m.pivot("arms", (0.0, 0.0, 1.0))


@kit.flat
@kit.sides(4)
def cow__b(m):
    """B: Harper's head-on cow. A triangle face toward you, wide horns, and the one spot as a mask round one eye."""
    m.carve(CREAM, [(-0.3, 0.5), (0.3, 0.5), (0.32, 0.9), (0.18, 1.0), (-0.18, 1.0), (-0.32, 0.9)],
            [(-0.36, 0.5), (0.55, 0.5), (0.6, 0.95), (0.1, 1.02), (-0.36, 0.98)], name="body")
    for x, y in ((-0.2, -0.22), (0.2, -0.22), (-0.2, 0.42), (0.21, 0.46)):
        m.tube(CREAM, [(x, y, 0.6), (x * 1.1, y, 0.1)], [0.075, 0.058], name="leg")
        m.lathe(INK, [(0.085, 0.0), (0.075, 0.12)], twist=45, loc=(x * 1.1, y, 0), name="hoof")
    m.lathe(PINK, [(0.0, 0.4), (0.1, 0.5), (0.09, 0.56)], twist=45, loc=(0, 0.2, 0), name="udder")
    # head: a downward wedge with a vertical face plane at y = -0.5
    m.carve(CREAM, [(-0.28, 1.22), (0.28, 1.22), (0.13, 0.62), (-0.13, 0.62)],
            [(-0.5, 0.62), (-0.2, 0.62), (-0.2, 1.22), (-0.5, 1.22)], node="head", name="head")
    m.carve(BLUSH, [(-0.16, 0.55), (0.16, 0.55), (0.17, 0.76), (-0.17, 0.76)],
            [(-0.6, 0.55), (-0.42, 0.55), (-0.42, 0.78), (-0.57, 0.78)], node="head", name="muzzle")
    for s in (-1, 1):
        k = 1.0 if s < 0 else 0.92
        m.slab(BONE, [(s * 0.2, 1.1), (s * 0.2, 1.2), (s * 0.48 * k, 1.3), (s * 0.56 * k, 1.46), (s * 0.61 * k, 1.44),
                      (s * 0.58 * k, 1.24)], 0.06, loc=(0, -0.34, 0), node="head", name="horn")
        m.slab(CREAM, [(s * 0.2, 1.0), (s * 0.2, 1.1), (s * 0.47, 1.0), (s * 0.45, 0.93)], 0.05, loc=(0, -0.3, 0),
               node="head", name="ear")
    disc(m, INK, -0.1, -0.5, 1.0, 0.14, node="head", name="spot")
    m.slab(CREAM, [(-0.15, 1.03), (-0.05, 1.03), (-0.1, 0.97)], 0.02, loc=(0, -0.52, 0), node="head", name="eyeL")
    m.slab(INK, [(0.05, 1.03), (0.15, 1.03), (0.1, 0.97)], 0.02, loc=(0, -0.505, 0), node="head", name="eyeR")
    m.tube(CREAM, [(0.0, 0.56, 0.96), (0.04, 0.66, 0.8), (0.05, 0.68, 0.56)], 0.03, node="tail", name="tail")
    m.lathe(INK, [(0.0, 0.38), (0.07, 0.5), (0.0, 0.6)], twist=45, loc=(0.05, 0.68, 0), node="tail", name="tuft")
    m.pivot("head", (0.0, -0.35, 0.9))
    m.pivot("tail", (0.0, 0.56, 0.96))


kit.run("planes", [reaper, reaper__b, reaper__c, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Fewest planes: crystal bodies, one circle each")
