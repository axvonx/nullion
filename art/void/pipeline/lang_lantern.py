"""Lantern creatures (round 6): the Void as a deep sea, its residents soft glowing lanterns.

Every body is a turned lantern (a drawn (radius, height) profile on the lathe) wrapped by raised rib bands, with one
lit core: the reaper's lure, NaN's yarn ball, the bot's screen, the cow's bulb. The lantern's profile is what
varies (a tilted hood shade, a round chochin, a glass valve, a wide Akari dome); its outline detail is the fringe
below it (tendrils, needles, pins, wire legs). One prop breaks the radial symmetry of each.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

R = math.radians


# ---------------------------------------------------------------- the language's helpers
def prof_r(profile, z):
    """The outer radius of a (radius, z) profile at height z."""
    best = 0.0
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        if min(z0, z1) <= z <= max(z0, z1) and z0 != z1:
            best = max(best, r0 + (r1 - r0) * (z - z0) / (z1 - z0))
    assert best > 0, f"profile has no surface at z={z}"
    return best


def ribs(m, c, profile, zs, loc=(0, 0, 0), rot=(0, 0, 0), oval=(1.0, 1.0), out=0.02, h=0.022, node="body",
         twist=0.0, sides=None):
    """Raised rib bands (the lantern's bamboo hoops) at local heights zs, hugging the body's profile."""
    for i, z in enumerate(zs):
        r = prof_r(profile, z)
        m.lathe(c, [(r - 0.015, z - h), (r + out, z), (r - 0.015, z + h)],
                loc=loc, rot=rot, oval=oval, node=node, twist=twist, sides=sides, name=f"rib{i}")


def xf(p, loc=(0, 0, 0), rot=(0, 0, 0)):
    """A local point through Blender's XYZ Euler rotation, then moved to loc."""
    x, y, z = p
    a, b, c = (R(v) for v in rot)
    y, z = y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a)
    x, z = x * math.cos(b) + z * math.sin(b), -x * math.sin(b) + z * math.cos(b)
    x, y = x * math.cos(c) - y * math.sin(c), x * math.sin(c) + y * math.cos(c)
    return (x + loc[0], y + loc[1], z + loc[2])


# ---------------------------------------------------------------- the cast
@kit.sides(8)
def reaper(m):
    """A dark lantern shade for a hood, tipped back; his scythe is an anglerfish's rod with the light on its end."""
    robe = rounded([(0.0, 0.17), (0.36, 0.17), (0.39, 0.26), (0.31, 0.52), (0.22, 0.82), (0.17, 1.0), (0.15, 1.1)],
                   1, closed=False)
    m.lathe(ROBE, robe, name="robe")
    ribs(m, INK, robe, [0.36, 0.62, 0.86])
    # jellyfish fringe: the hem's tendrils are his feet
    for k in range(7):
        a = R(12 + k * 360 / 7)
        sway = 0.06 if k % 2 else -0.05
        ca, sa = math.cos(a), math.sin(a)
        m.tube(ROBE, [(0.3 * ca, 0.3 * sa, 0.22), (0.37 * ca, 0.37 * sa, 0.11),
                      (0.39 * ca - sway * sa, 0.39 * sa + sway * ca, 0.04), (0.43 * ca, 0.43 * sa, 0.0)],
               [0.045, 0.04, 0.032, 0.026], sides=5, name=f"tendril{k}")
    # the hood: a ribbed lantern shade, tipped back so its rim lifts off the face
    hood_loc, hood_rot = (0, 0.02, 0.98), (-18, 0, 0)
    shade = rounded([(0.2, 0.06), (0.35, 0.0), (0.34, 0.08), (0.28, 0.28), (0.19, 0.46), (0.12, 0.56)], 1, closed=False)
    m.lathe(ROBE, shade, loc=hood_loc, rot=hood_rot, name="hood")
    ribs(m, INK, shade, [0.14, 0.3, 0.44], loc=hood_loc, rot=hood_rot)
    # the chauffeur's cap is the lantern's top ring, with a peak
    m.lathe(INK, [(0.11, 0.52), (0.15, 0.56), (0.155, 0.66), (0.13, 0.68), (0, 0.69)], loc=hood_loc, rot=hood_rot,
            name="cap")
    m.slab(INK, rounded([(-0.14, 0.0), (-0.12, 0.1), (0.0, 0.15), (0.12, 0.1), (0.14, 0.0)], 1), 0.025,
           loc=xf((0, -0.11, 0.56), hood_loc, hood_rot), rot=(90 + hood_rot[0] + 12, 0, 0), name="peak")
    bx, by, bz = xf((0.0, -0.15, 0.61), hood_loc, hood_rot)
    m.stick(AMBER, (bx, by - 0.5, bz), (0, 1, 0), 0.035, glow=True, name="badge")
    # the dark under the shade, and two lit eyes
    m.ball(HOLLOW, (0, -0.1, 1.04), 0.15, scale=(1.0, 0.75, 0.9), name="hollow")
    m.stick(YELLOW, (-0.06, -1, 1.07), (0, 1, 0), 0.028, glow=True, name="eyeL")
    m.stick(YELLOW, (0.055, -1, 1.06), (0, 1, 0), 0.028, glow=True, name="eyeR")
    # arms: soft tendrils, one on the rod, one hanging
    hand = (0.43, -0.15, 0.8)
    m.tube(ROBE, [(0.12, -0.02, 0.96), (0.28, -0.1, 0.86), hand], [0.07, 0.06, 0.05], sides=6, name="armR")
    m.ball(BONE, hand, 0.05, sides=6, name="handR")
    m.tube(ROBE, [(-0.12, -0.04, 0.95), (-0.24, -0.12, 0.8), (-0.24, -0.16, 0.68)], [0.07, 0.06, 0.05], sides=6,
           name="armL")
    m.ball(BONE, (-0.24, -0.17, 0.66), 0.045, sides=6, name="handL")
    # the scythe: a rod that bends over his head, the blade drooping forward, the lure hanging off its tip
    m.tube(WOOD, [(0.43, -0.15, 0.04), (0.43, -0.15, 1.5), (0.41, -0.15, 1.74), (0.33, -0.15, 1.86)], 0.03,
           sides=6, node="scythe", name="shaft")
    blade = rounded([(0.36, 1.9), (0.15, 1.98), (-0.08, 1.93), (-0.26, 1.76), (-0.1, 1.82), (0.12, 1.83),
                     (0.36, 1.77)], 1)
    m.slab(STEEL, blade, 0.03, loc=(0, -0.15, 0), node="scythe", name="blade")
    m.tube(STEEL, [(-0.16, -0.15, 1.82), (-0.21, -0.2, 1.71), (-0.21, -0.24, 1.6)], [0.032, 0.03, 0.03], sides=5,
           node="scythe", name="illicium")
    m.ball(AMBER, (-0.21, -0.25, 1.54), 0.065, node="scythe", glow=True, name="lure")
    m.pivot("scythe", hand)


@kit.sides(8)
def nan(m):
    """A round paper lantern in a purple dress; the lit core is her yarn ball, knitting needles are her spines."""
    DRESS, DEEP, YARN = "#8a5fb8", "#5a3a80", "#a8327e"
    m.lathe(DEEP, [(0.21, 0.0), (0.24, 0.02), (0.24, 0.09), (0.17, 0.11)], name="foot")
    body = rounded([(0.14, 0.07), (0.3, 0.12), (0.42, 0.28), (0.45, 0.46), (0.4, 0.66), (0.27, 0.8), (0.14, 0.86)],
                   1, closed=False)
    m.lathe(DRESS, body, name="lantern")
    ribs(m, DEEP, body, [0.24, 0.46, 0.66])
    m.lathe(DEEP, [(0.13, 0.82), (0.17, 0.84), (0.17, 0.9), (0.11, 0.92)], name="collar")
    # head: a small lantern of its own, under a cap of white hair and a bun set off to one side
    head = rounded([(0.08, 0.88), (0.16, 0.94), (0.185, 1.04), (0.165, 1.14), (0.08, 1.2), (0.0, 1.21)], 1,
                   closed=False)
    m.lathe(SKIN, head, name="head")
    m.lathe(HAIR, rounded([(0.19, 1.06), (0.2, 1.13), (0.15, 1.22), (0.0, 1.26)], 1, closed=False),
            loc=(0, 0.025, 0), name="hair")
    m.ball(HAIR, (0.07, 0.09, 1.3), 0.095, name="bun")
    m.tube(VIOLET, [(-0.04, 0.1, 1.36), (0.2, 0.08, 1.26)], 0.026, sides=5, name="hairpin")
    for s in (-1, 1):
        m.stick("#d8e4f0", (s * 0.065, -1, 1.03), (0, 1, 0), 0.045, scale=(1, 1, 0.3), name=f"lens{s}")
        m.stick(INK, (s * 0.065, -1, 1.03), (0, 1, 0), 0.02, name=f"eye{s}")
    # arms from the lantern's sides to the needles
    for s in (-1, 1):
        m.tube(DRESS, [(s * 0.36, -0.1, 0.62), (s * 0.34, -0.36, 0.56), (s * 0.12, -0.5, 0.56)], [0.06, 0.055, 0.05],
               sides=6, name=f"arm{s}")
    # knitting (a node: the needles click): two needles crossed like a radiolarian's spines, the swatch between
    m.ball(SKIN, (-0.12, -0.5, 0.56), 0.045, sides=6, node="knit", name="handL")
    m.ball(SKIN, (0.12, -0.5, 0.56), 0.045, sides=6, node="knit", name="handR")
    m.tube(STEEL, [(-0.16, -0.5, 0.52), (0.42, -0.46, 1.02)], [0.032, 0.024], sides=5, node="knit", name="needleR")
    m.tube(STEEL, [(0.16, -0.5, 0.5), (-0.38, -0.47, 0.96)], [0.032, 0.024], sides=5, node="knit", name="needleL")
    m.slab(PINK, rounded([(-0.1, 0.7), (0.1, 0.7), (0.11, 0.55), (0.06, 0.5), (0.0, 0.54), (-0.06, 0.49),
                          (-0.11, 0.55)], 1), 0.03, loc=(0, -0.5, 0), node="knit", name="swatch")
    m.pivot("knit", (0, -0.5, 0.56))
    # the lit core: the yarn ball, wound with darker bands, the yarn running up to the swatch
    ball_c = (-0.5, -0.3, 0.2)
    m.ball(PINK, ball_c, 0.2, glow=True, sides=10, name="yarnball")
    for i, rot in enumerate([(70, 20, 0), (-25, 55, 30)]):
        m.lathe(YARN, [(0.17, -0.04), (0.235, -0.014), (0.235, 0.014), (0.17, 0.04)], loc=ball_c, rot=rot, sides=10,
                name=f"wind{i}")
    m.tube(YARN, [(-0.47, -0.36, 0.3), (-0.44, -0.42, 0.38), (-0.4, -0.5, 0.48), (-0.24, -0.52, 0.52), (-0.08, -0.5, 0.56)],
           0.032, sides=5, name="yarn")


@kit.sides(8)
def bot(m):
    """A vacuum tube: a glass valve on its pins, the lit core is the screen-face behind the glass."""
    GLASS, tw = "#a9bdd6", 22.5  # the twist puts a flat face to the front
    m.lathe(BOTDARK, [(0.24, 0.12), (0.3, 0.14), (0.3, 0.26), (0.25, 0.28)], twist=tw, name="base")
    for k in range(7):  # the pins are its legs
        a = R(90 + k * 360 / 7 + 8)
        m.tube(STEEL, [(0.18 * math.cos(a), 0.18 * math.sin(a), 0.16), (0.21 * math.cos(a), 0.21 * math.sin(a), 0.0)],
               [0.032, 0.024], sides=5, name=f"pin{k}")
    glass = rounded([(0.25, 0.26), (0.33, 0.32), (0.34, 0.6), (0.34, 1.02), (0.31, 1.18), (0.2, 1.3), (0.05, 1.35)],
                    1, closed=False)
    m.lathe(GLASS, glass, twist=tw, name="glass")
    ribs(m, BOTDARK, glass, [0.42, 0.62, 1.14], twist=tw)
    # the pinched tip, with the old red light on it
    m.lathe(STEEL, [(0.06, 1.32), (0.035, 1.4), (0.05, 1.44), (0.03, 1.48)], name="tip")
    m.ball(RED, (0.0, 0.0, 1.52), 0.055, glow=True, name="light")
    # the screen: the lit core, flush with the front face
    m.slab(GREEN, rounded([(-0.19, 1.04), (0.19, 1.04), (0.19, 0.72), (-0.19, 0.72)], 2), 0.1, loc=(0, -0.285, 0),
           glow=True, name="screen")
    m.stick(INK, (-0.07, -1, 0.9), (0, 1, 0), 0.034, name="eyeL")
    m.stick(INK, (0.07, -1, 0.91), (0, 1, 0), 0.034, name="eyeR")
    m.slab(INK, [(-0.05, 0.8), (0.05, 0.8), (0.04, 0.785), (-0.04, 0.785)], 0.02, loc=(0, -0.335, 0), name="mouth")
    # arms (a node): filament wires, one raised
    m.tube(STEEL, [(0.3, 0.0, 0.7), (0.46, -0.04, 0.62), (0.56, -0.08, 0.82), (0.58, -0.1, 0.96)], 0.03, sides=5,
           node="arms", name="armR")
    m.ball(BOTDARK, (0.58, -0.1, 1.0), 0.06, sides=6, node="arms", name="handR")
    m.tube(STEEL, [(-0.3, 0.0, 0.7), (-0.46, -0.02, 0.58), (-0.5, -0.06, 0.42)], 0.03, sides=5, node="arms",
           name="armL")
    m.ball(BOTDARK, (-0.5, -0.06, 0.38), 0.06, sides=6, node="arms", name="handL")
    m.pivot("arms", (0, 0, 0.7))


def cow_head(m, d):
    """The cow's head (a node: it lowers to graze): a little lantern on its side, muzzle out; d moves it."""
    SPOT = "#2a2530"
    P = lambda x, y, z: (x + d[0], y + d[1], z + d[2])
    hl, hr = P(0, -0.48, 0.96), (90, 0, 0)
    m.lathe(CREAM, rounded([(0.1, 0.0), (0.18, 0.06), (0.2, 0.17), (0.17, 0.27), (0.15, 0.3)], 1, closed=False),
            loc=hl, rot=hr, oval=(1.15, 0.9), node="head", name="head")
    m.lathe(BLUSH, rounded([(0.12, 0.25), (0.14, 0.32), (0.12, 0.39), (0.06, 0.42), (0.0, 0.43)], 1, closed=False),
            loc=(hl[0], hl[1], hl[2] - 0.05), rot=hr, oval=(1.3, 0.8), node="head", name="muzzle")
    for s in (-1, 1):
        m.stick("#a8546a", P(s * 0.06, -2, 0.9), (0, 1, 0), 0.025, scale=(1, 1, 0.4), node="head", name=f"nostril{s}")
        m.stick(INK, P(s * 0.1, -2, 1.04), (0, 1, 0), 0.032, node="head", name=f"eye{s}")
        m.tube(BONE, [P(s * 0.12, -0.68, 1.1), P(s * 0.22, -0.66, 1.2), P(s * 0.25, -0.64, 1.32)], [0.045, 0.035, 0.026],
               sides=5, node="head", name=f"horn{s}")
    # ears: one perked, one drooping
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=P(0.15, -0.64, 1.04), rot=(0, 75, 0),
            oval=(1, 0.45), sides=6, node="head", name="earR")
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=P(-0.15, -0.64, 1.02), rot=(0, -120, 0),
            oval=(1, 0.45), sides=6, node="head", name="earL")
    m.stick(YELLOW, P(2, -0.64, 1.0), (-1, 0, 0), 0.035, scale=(1, 1.2, 0.4), node="head", name="tag")
    m.pivot("head", P(0, -0.42, 0.92))


@kit.sides(8)
def cow(m):
    """An Akari lamp on wire legs: the shade is the cow's body (spots and all), the bulb glows underneath."""
    SPOT, LEG, OV = "#2a2530", "#3a3036", (0.86, 1.15)
    shade = rounded([(0.22, 0.5), (0.56, 0.47), (0.58, 0.53), (0.55, 0.68), (0.46, 0.86), (0.3, 0.98), (0.13, 1.03)],
                    1, closed=False)
    m.lathe(CREAM, shade, oval=OV, name="shade")
    upper = [p for p in shade if p[1] >= 0.55]
    ribs(m, "#d6cbb0", upper, [0.66, 0.86], oval=OV, out=0.016)
    m.lathe(WOOD, [(0.1, 1.0), (0.14, 1.02), (0.14, 1.08), (0.11, 1.1)], oval=(1, 1.15), name="ring")
    # the lit core: a bulb hanging under the shade
    m.lathe(YELLOW, rounded([(0.0, 0.28), (0.12, 0.31), (0.16, 0.4), (0.13, 0.5), (0.09, 0.53)], 1, closed=False),
            glow=True, name="bulb")
    # wire legs, splayed like the lamp's, with little hooves
    for i, (x, y, fx, fy) in enumerate([(0.2, -0.3, 0.4, -0.46), (-0.2, -0.3, -0.38, -0.5),
                                        (0.2, 0.32, 0.36, 0.52), (-0.2, 0.3, -0.42, 0.48)]):
        m.tube(LEG, [(x, y, 0.52), ((x + fx) / 2, (y + fy) / 2, 0.26), (fx, fy, 0.05)], 0.032, sides=5,
               name=f"leg{i}")
        m.lathe(SPOT, [(0.05, 0.0), (0.06, 0.03), (0.045, 0.08)], loc=(fx, fy, 0), sides=5, name=f"hoof{i}")
    # spots: dark patches on the shade, uneven on purpose
    for i, (o, d, r) in enumerate([((1, -0.1, 0.72), (-1, 0, 0), 0.15), ((-1, 0.25, 0.66), (1, 0, 0), 0.13),
                                   ((0.2, 0.3, 2), (0, 0, -1), 0.12), ((-1, -0.3, 0.8), (1, 0, 0), 0.09)]):
        m.stick(SPOT, o, d, r, scale=(1, 1.3, 0.3), sink=0.5, name=f"spot{i}")
    cow_head(m, (0, 0, 0))
    # tail (a node: it swishes)
    m.tube(CREAM, [(0.0, 0.55, 0.72), (0.06, 0.76, 0.62), (0.12, 0.82, 0.38)], [0.045, 0.04, 0.036], sides=5,
           node="tail", name="tail")
    m.ball(SPOT, (0.12, 0.83, 0.33), 0.06, sides=6, node="tail", name="tuft")
    m.pivot("tail", (0, 0.55, 0.72))


# ---------------------------------------------------------------- variants (round 7)
@kit.sides(8)
def reaper__b(m):
    """B: a jellyfish. The hood is a wide flat bell, the robe a curtain of tendrils trailing to the floor."""
    bell = rounded([(0.16, 1.3), (0.5, 1.22), (0.54, 1.28), (0.47, 1.43), (0.3, 1.53), (0.1, 1.57)], 1, closed=False)
    m.lathe(ROBE, bell, name="bell")
    ribs(m, INK, bell, [1.36, 1.47])
    m.lathe(INK, [(0.1, 1.55), (0.15, 1.58), (0.155, 1.68), (0.13, 1.7), (0, 1.71)], name="cap")
    m.slab(INK, rounded([(-0.14, 0.0), (-0.12, 0.1), (0.0, 0.15), (0.12, 0.1), (0.14, 0.0)], 1), 0.025,
           loc=(0, -0.11, 1.58), rot=(80, 0, 0), name="peak")
    m.stick(AMBER, (0, -1, 1.645), (0, 1, 0), 0.035, glow=True, name="badge")
    # the body is the bell's stalk, ribbed, with the dark face under the rim
    stalk = rounded([(0.0, 0.42), (0.1, 0.46), (0.15, 0.7), (0.17, 1.0), (0.2, 1.2), (0.18, 1.3)], 1, closed=False)
    m.lathe(ROBE, stalk, name="stalk")
    ribs(m, INK, stalk, [0.72, 0.96])
    m.ball(HOLLOW, (0, -0.13, 1.13), 0.13, scale=(1.0, 0.7, 0.9), name="hollow")
    m.stick(YELLOW, (-0.05, -1, 1.15), (0, 1, 0), 0.026, glow=True, name="eyeL")
    m.stick(YELLOW, (0.05, -1, 1.14), (0, 1, 0), 0.026, glow=True, name="eyeR")
    # the robe: tendrils from the rim to the floor, none in front of the face
    for k, deg in enumerate([235, 305, 195, 345, 155, 25, 115, 65]):
        a = R(deg)
        ca, sa = math.cos(a), math.sin(a)
        sw = 0.05 if k % 2 else -0.05
        m.tube(ROBE, [(0.46 * ca, 0.46 * sa, 1.26), ((0.44 * ca - sw * sa), (0.44 * sa + sw * ca), 0.9),
                      ((0.41 * ca + sw * sa), (0.41 * sa - sw * ca), 0.48), (0.45 * ca, 0.45 * sa, 0.0)],
               [0.045, 0.038, 0.032, 0.027], sides=5, name=f"tendril{k}")
    hand = (0.64, -0.3, 0.82)
    m.tube(ROBE, [(0.12, -0.04, 0.95), (0.4, -0.24, 0.86), hand], [0.06, 0.05, 0.045], sides=6, name="arm")
    m.ball(BONE, hand, 0.05, sides=6, name="hand")
    m.tube(WOOD, [(0.64, -0.3, 0.04), (0.64, -0.3, 1.5), (0.62, -0.3, 1.7), (0.54, -0.3, 1.8)], 0.03, sides=6,
           node="scythe", name="shaft")
    blade = rounded([(0.56, 1.84), (0.36, 1.93), (0.12, 1.9), (-0.1, 1.76), (0.1, 1.8), (0.32, 1.81), (0.56, 1.76)], 1)
    m.slab(STEEL, blade, 0.03, loc=(0, -0.3, 0), node="scythe", name="blade")
    m.tube(STEEL, [(-0.02, -0.3, 1.79), (-0.08, -0.36, 1.68), (-0.09, -0.4, 1.58)], 0.03, sides=5, node="scythe",
           name="illicium")
    m.ball(AMBER, (-0.09, -0.41, 1.52), 0.065, node="scythe", glow=True, name="lure")
    m.pivot("scythe", hand)


@kit.sides(8)
def nan__b(m):
    """B: a gourd lantern holding her yarn ball up on a needle like a lamp on a pole; her knitting trails below."""
    DRESS, DEEP, YARN = "#8a5fb8", "#5a3a80", "#a8327e"
    m.lathe(DEEP, [(0.21, 0.0), (0.24, 0.02), (0.24, 0.09), (0.17, 0.11)], name="foot")
    gourd = rounded([(0.14, 0.07), (0.3, 0.12), (0.37, 0.3), (0.33, 0.5), (0.2, 0.64), (0.19, 0.7), (0.27, 0.8),
                     (0.28, 0.92), (0.2, 1.02), (0.12, 1.06)], 1, closed=False)
    m.lathe(DRESS, gourd, name="gourd")
    ribs(m, DEEP, gourd, [0.22, 0.4, 0.86])
    m.lathe(DEEP, [(0.11, 1.02), (0.15, 1.04), (0.15, 1.1), (0.1, 1.12)], name="collar")
    head = rounded([(0.08, 1.08), (0.16, 1.14), (0.185, 1.24), (0.165, 1.34), (0.08, 1.4), (0.0, 1.41)], 1,
                   closed=False)
    m.lathe(SKIN, head, name="head")
    m.lathe(HAIR, rounded([(0.19, 1.26), (0.2, 1.33), (0.15, 1.42), (0.0, 1.46)], 1, closed=False),
            loc=(0, 0.025, 0), name="hair")
    m.ball(HAIR, (-0.07, 0.09, 1.5), 0.095, name="bun")
    m.tube(VIOLET, [(0.04, 0.1, 1.56), (-0.2, 0.08, 1.46)], 0.026, sides=5, name="hairpin")
    for s in (-1, 1):
        m.stick("#d8e4f0", (s * 0.065, -1, 1.23), (0, 1, 0), 0.045, scale=(1, 1, 0.3), name=f"lens{s}")
        m.stick(INK, (s * 0.065, -1, 1.23), (0, 1, 0), 0.02, name=f"eye{s}")
    # arms: the right one raised with the lamp-needle, the left one down with the knitting
    m.tube(DRESS, [(0.22, -0.04, 0.86), (0.36, -0.12, 0.98), (0.4, -0.16, 1.1)], [0.06, 0.055, 0.05], sides=6,
           name="armR")
    m.tube(DRESS, [(-0.22, -0.04, 0.84), (-0.34, -0.22, 0.74), (-0.3, -0.38, 0.66)], [0.06, 0.055, 0.05], sides=6,
           name="armL")
    # knitting (a node: the needles click)
    m.ball(SKIN, (0.4, -0.16, 1.12), 0.05, sides=6, node="knit", name="handR")
    m.ball(SKIN, (-0.3, -0.39, 0.66), 0.05, sides=6, node="knit", name="handL")
    m.tube(STEEL, [(0.38, -0.16, 1.04), (0.5, -0.2, 1.74)], [0.032, 0.026], sides=5, node="knit", name="needleR")
    m.tube(STEEL, [(-0.42, -0.4, 0.62), (0.02, -0.42, 0.78)], [0.032, 0.026], sides=5, node="knit", name="needleL")
    m.slab(PINK, rounded([(-0.36, 0.64), (-0.08, 0.74), (-0.1, 0.3), (-0.16, 0.24), (-0.2, 0.3), (-0.26, 0.06),
                          (-0.32, 0.14), (-0.38, 0.06)], 1), 0.03, loc=(0, -0.41, 0), node="knit", name="knitting")
    # the lit core: the yarn ball, hung from the needle's tip like a lantern
    m.tube(YARN, [(0.5, -0.2, 1.72), (0.6, -0.22, 1.66), (0.64, -0.22, 1.5)], 0.03, sides=5, node="knit", name="yarn")
    ball_c = (0.64, -0.22, 1.38)
    m.ball(PINK, ball_c, 0.14, glow=True, sides=10, node="knit", name="yarnball")
    for i, rot in enumerate([(70, 20, 0), (-25, 55, 30)]):
        m.lathe(YARN, [(0.12, -0.03), (0.165, -0.011), (0.165, 0.011), (0.12, 0.03)], loc=ball_c, rot=rot, sides=10,
                node="knit", name=f"wind{i}")
    m.pivot("knit", (0.05, -0.3, 0.9))


@kit.sides(8)
def bot__b(m):
    """B: a light bulb: a glass pear on a threaded screw base, two stub legs, the screen inside the glass."""
    GLASS, THREAD, tw = "#a9bdd6", "#7f8aa0", 22.5
    for s in (-1, 1):
        m.tube(BOTDARK, [(s * 0.07, 0.0, 0.24), (s * 0.13, -0.02, 0.08)], 0.05, sides=6, name=f"leg{s}")
        m.box(BOTDARK, (s * 0.14, -0.05, 0.04), (0.14, 0.22, 0.08), bevel=0.02, name=f"foot{s}")
    m.lathe(BOTDARK, [(0.0, 0.16), (0.08, 0.18), (0.11, 0.24), (0.14, 0.28)], name="contact")
    screw = [(0.14, 0.26), (0.16, 0.28), (0.16, 0.5), (0.15, 0.52)]
    m.lathe(STEEL, screw, name="screw")
    ribs(m, THREAD, screw, [0.32, 0.39, 0.46], out=0.025)
    bulb = rounded([(0.13, 0.5), (0.2, 0.6), (0.36, 0.8), (0.42, 0.98), (0.39, 1.16), (0.24, 1.3), (0.05, 1.34)], 1,
                   closed=False)
    m.lathe(GLASS, bulb, twist=tw, name="bulb")
    ribs(m, BOTDARK, bulb, [0.66, 1.22], twist=tw)
    m.lathe(STEEL, [(0.06, 1.3), (0.035, 1.37), (0.05, 1.4), (0.03, 1.43)], name="tip")
    m.ball(RED, (0.0, 0.0, 1.47), 0.055, glow=True, name="light")
    m.slab(GREEN, rounded([(-0.2, 1.12), (0.2, 1.12), (0.2, 0.84), (-0.2, 0.84)], 2), 0.1, loc=(0, -0.355, 0),
           glow=True, name="screen")
    m.stick(INK, (-0.07, -1, 1.0), (0, 1, 0), 0.034, name="eyeL")
    m.stick(INK, (0.07, -1, 0.99), (0, 1, 0), 0.034, name="eyeR")
    m.slab(INK, [(-0.05, 0.9), (0.05, 0.9), (0.04, 0.885), (-0.04, 0.885)], 0.02, loc=(0, -0.41, 0), name="mouth")
    # arms (a node): one on the hip, one up
    m.tube(STEEL, [(0.18, 0.0, 0.62), (0.4, -0.02, 0.56), (0.24, -0.04, 0.42)], 0.03, sides=5, node="arms",
           name="armR")
    m.ball(BOTDARK, (0.22, -0.04, 0.42), 0.06, sides=6, node="arms", name="handR")
    m.tube(STEEL, [(-0.18, 0.0, 0.62), (-0.42, -0.04, 0.72), (-0.5, -0.06, 0.96)], 0.03, sides=5, node="arms",
           name="armL")
    m.ball(BOTDARK, (-0.5, -0.06, 1.0), 0.06, sides=6, node="arms", name="handL")
    m.pivot("arms", (0, 0, 0.62))


@kit.sides(8)
def cow__b(m):
    """B: a chochin on its side: a long ribbed barrel on four legs; the lit core is the cowbell at its throat."""
    SPOT = "#2a2530"
    bl, br = (0, 0.48, 0.66), (90, 0, 0)
    barrel = rounded([(0.12, 0.0), (0.24, 0.03), (0.31, 0.18), (0.32, 0.48), (0.3, 0.78), (0.23, 0.93), (0.12, 0.96)],
                     1, closed=False)
    m.lathe(CREAM, barrel, loc=bl, rot=br, name="barrel")
    ribs(m, "#d6cbb0", barrel, [0.24, 0.48, 0.72], loc=bl, rot=br, out=0.016)
    for i, z in enumerate((0.0, 0.96)):
        m.lathe(WOOD, [(0.08, z - 0.03), (0.15, z - 0.02), (0.15, z + 0.02), (0.08, z + 0.03)], loc=bl, rot=br,
                name=f"end{i}")
    for i, (x, y) in enumerate([(0.17, -0.3), (-0.17, -0.3), (0.17, 0.3), (-0.17, 0.3)]):
        m.tube(CREAM, [(x, y, 0.46), (x * 1.1, y * 1.05, 0.06)], [0.065, 0.055], sides=6, name=f"leg{i}")
        m.lathe(SPOT, [(0.06, 0.0), (0.07, 0.04), (0.055, 0.1)], loc=(x * 1.1, y * 1.05, 0), sides=6, name=f"hoof{i}")
    for i, (o, d, r) in enumerate([((1, -0.15, 0.72), (-1, 0, 0), 0.14), ((-1, 0.2, 0.62), (1, 0, 0), 0.15),
                                   ((0.1, 0.1, 2), (0, 0, -1), 0.13), ((1, 0.3, 0.56), (-1, 0, 0), 0.08)]):
        m.stick(SPOT, o, d, r, scale=(1, 1.3, 0.3), sink=0.5, name=f"spot{i}")
    cow_head(m, (0, 0, -0.12))
    m.tube(BOTDARK, [(0, -0.62, 0.72), (0, -0.62, 0.55)], 0.025, sides=5, node="head", name="strap")
    m.lathe(AMBER, rounded([(0.11, 0.0), (0.1, 0.05), (0.08, 0.12), (0.04, 0.17), (0.0, 0.18)], 1, closed=False),
            loc=(0, -0.62, 0.4), glow=True, node="head", name="cowbell")
    m.ball(BOTDARK, (0, -0.62, 0.39), 0.035, sides=6, node="head", name="clapper")
    # tail (a node): up in a curl
    m.tube(CREAM, [(0.0, 0.48, 0.78), (0.04, 0.62, 0.95), (0.08, 0.7, 1.05), (0.1, 0.74, 0.98)], 0.04, sides=5,
           node="tail", name="tail")
    m.ball(SPOT, (0.1, 0.74, 0.95), 0.06, sides=6, node="tail", name="tuft")
    m.pivot("tail", (0, 0.48, 0.78))


kit.run("lantern", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1], title="Lantern creatures")
