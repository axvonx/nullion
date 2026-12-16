"""Design language `cloak` (round 6): shadow theatre and storybook gothic.

Every body is ONE dark mass carved from a front and a side drawing (Reiniger's cut paper, Gorey's column), so it reads
first as a solid black silhouette. The face is a flat pale MASK on that mass (Noh, No-Face, haniwa) with hollow slit or
round eyes. All detail lives on the drawn OUTLINE edge, and each member has its own edge alphabet: the reaper's hem is
spikes, NaN's shawl is scallops, the bot's shell is square chip pins, the cow's edge is curls (horns, tail tuft). One
long prop or limb gives the only strong diagonal. The mass's lean varies: reaper leans forward (a C), NaN hunches, the
bot stands bolt upright, the cow lies horizontal.

Run: Blender -b --factory-startup --python lang_cloak.py -- <out_dir>
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *  # noqa: F401,F403

# the cast's dark masses: one near-black each, told apart by hue only in the light
MASS_REAPER, MASS_NAN, MASS_BOT, MASS_COW = "#2a2238", "#4a2638", "#26313f", "#33291f"
MASK = BONE


def hem(x0, n, h, kind):
    """The bottom edge of a half outline, from the outer corner x0 to the centre x = 0, as `n` teeth of height h.
    spike: points on the ground, notches up; scallop: round lobes; square: square teeth (chip pins, feet)."""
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


def oval(cx, cz, rx, rz, n=10, pinch=0.0):
    """A closed oval outline; pinch > 0 narrows the bottom (a mask's chin)."""
    out = []
    for k in range(n):
        a = 2 * math.pi * k / n + math.pi / 2
        s = math.sin(a)
        out.append((cx + math.cos(a) * rx * (1 - pinch * max(0.0, -s)), cz + s * rz))
    return out


def eyes(m, cx, z, dx, y_from, r, scale, color=HOLLOW, tilt=0.0, name="eye"):
    for sgn in (-1, 1):
        m.stick(color, (cx + sgn * dx, y_from, z + sgn * tilt), (0, 1, 0), r, scale=scale, name=f"{name}{sgn}")


def reaper(m):
    """Gorey's column: tall, thin, leaning forward in a C; a spiked hem; a chauffeur cap; the scythe the diagonal."""
    half = [(0, 1.80), (0.13, 1.77), (0.18, 1.66), (0.17, 1.50), (0.15, 1.40), (0.21, 1.30), (0.20, 1.00),
            (0.23, 0.60), (0.29, 0.25), (0.35, 0.10)] + hem(0.35, 3, 0.12, "spike")
    front = mirror_x(half)
    # side: the cowl juts forward over a hollow chest, the cape trails behind in two spikes
    side = [(-0.02, 1.81), (0.10, 1.78), (0.16, 1.66), (0.15, 1.45), (0.12, 1.28), (0.12, 0.90), (0.17, 0.45),
            (0.26, 0.14), (0.40, 0.0), (0.36, 0.0), (0.26, 0.10), (0.24, 0.0), (0.20, 0.0), (0.12, 0.07), (-0.22, 0.0), (-0.18, 0.40),
            (-0.13, 0.90), (-0.13, 1.30), (-0.20, 1.40), (-0.20, 1.70), (-0.12, 1.79)]
    m.carve(MASS_REAPER, front, side, name="cloak", bevel=0.03, smooth=False)
    # the mask: a long Noh oval, narrowing to the chin, shallow-carved so it bulges
    m.carve(MASK, oval(0, 1.53, 0.115, 0.165, 12, pinch=0.35),
            [(-0.245, 1.55), (-0.225, 1.67), (-0.16, 1.70), (-0.16, 1.36), (-0.225, 1.39)], name="mask")
    eyes(m, 0, 1.565, 0.052, -1, 0.032, (1.7, 0.5, 0.4), tilt=0.008)
    m.stick(HOLLOW, (0.01, -1, 1.43), (0, 1, 0), 0.025, scale=(1.4, 0.35, 0.4), name="mouth")
    # chauffeur cap: a crown wider at the top, leaning forward, and a visor shading the mask
    m.carve(INK, [(-0.21, 1.93), (0.21, 1.93), (0.15, 1.76), (-0.15, 1.76)],
            [(-0.21, 1.93), (0.15, 1.93), (0.12, 1.76), (-0.15, 1.76)], name="cap")
    m.carve(INK, [(-0.165, 1.83), (0.165, 1.83), (0.15, 1.68), (-0.15, 1.68)],
            [(-0.13, 1.79), (-0.31, 1.72), (-0.31, 1.70), (-0.13, 1.75)], name="visor")
    m.stick(AMBER, (0, -1, 1.85), (0, 1, 0), 0.032, glow=True, name="badge")
    # one arm: a sleeve from the shoulder to a long pale hand on the shaft
    m.tube(MASS_REAPER, [(0.17, -0.02, 1.27), (0.28, -0.14, 1.12), (0.14, -0.24, 1.04)], [0.065, 0.055, 0.045],
           name="sleeve")
    m.tube(MASK, [(0.15, -0.24, 1.04), (0.09, -0.27, 1.04), (0.05, -0.26, 1.08)], [0.04, 0.035, 0.02], sides=6,
           name="hand")
    # the scythe: the only diagonal, lower left to upper right, blade sweeping back over the cap
    a, b = (-0.52, -0.25, 0.10), (0.50, -0.25, 1.74)
    m.tube(WOOD, [a, b], 0.028, sides=6, node="scythe", name="shaft")
    # the blade is drawn around the shaft's top and turned 25 degrees toward the viewer, so the side view keeps it
    blade = rounded([(0.02, -0.04), (0.0, 0.08), (-0.20, 0.21), (-0.48, 0.23), (-0.76, 0.14), (-0.48, 0.17),
                     (-0.20, 0.12), (-0.06, -0.02)], 1)
    m.slab(STEEL, blade, 0.035, loc=(b[0], b[1], b[2]), rot=(0, 0, 25), node="scythe", name="blade")
    m.pivot("scythe", (0.09, -0.25, 1.05))


def nan(m):
    """Squat and hunched: a shawl mound with a bun, a scalloped hem; crossed needles poke out of the silhouette."""
    half = [(0, 1.34), (0.05, 1.33), (0.075, 1.27), (0.05, 1.21), (0.14, 1.18), (0.21, 1.09), (0.235, 0.96),
            (0.22, 0.86), (0.37, 0.76), (0.47, 0.55), (0.51, 0.30), (0.53, 0.17)] + hem(0.53, 3, 0.13, "scallop")
    front = mirror_x(half)
    # side: the head pushed forward, a big hump behind (the line of action is one hunched C)
    side = [(0.04, 1.34), (0.12, 1.30), (0.15, 1.20), (0.20, 1.08), (0.31, 0.95), (0.37, 0.70), (0.37, 0.35),
            (0.35, 0.10), (0.31, 0.0), (-0.31, 0.0), (-0.34, 0.20), (-0.32, 0.45), (-0.24, 0.62), (-0.24, 0.80),
            (-0.29, 0.95), (-0.26, 1.10), (-0.13, 1.21), (-0.04, 1.29)]
    m.carve(MASS_NAN, front, side, name="shawl", bevel=0.03, smooth=False)
    # the mask: a round haniwa face, two round hollows and an O mouth
    m.carve(MASK, oval(0, 0.97, 0.14, 0.13, 12, pinch=0.15),
            [(-0.335, 0.97), (-0.315, 1.08), (-0.24, 1.11), (-0.24, 0.83), (-0.315, 0.86)], name="mask")
    eyes(m, 0, 1.0, 0.058, -1, 0.03, (1.0, 1.0, 0.4), tilt=-0.006)
    m.stick(HOLLOW, (0.0, -1, 0.9), (0, 1, 0), 0.024, scale=(0.9, 1.1, 0.4), name="mouth")
    # stub sleeves and hands holding the knitting in the lap
    for s in (-1, 1):
        m.tube(MASS_NAN, [(s * 0.2, -0.2, 0.70), (s * 0.13, -0.34, 0.62)], [0.06, 0.05], name=f"sleeve{s}")
        m.ball(MASK, (s * 0.11, -0.37, 0.6), 0.05, scale=(1.1, 0.9, 0.9), sides=6, name=f"hand{s}")
    # knitting: a swatch with a scalloped edge and two crossed needles whose tips break the outline
    sw = [(-0.13, 0.62), (0.13, 0.62)] + [(0.13 - 0.26 * t, 0.44 + 0.03 * math.cos(math.pi * 6 * t)) for t in
                                          (0, 0.17, 0.33, 0.5, 0.67, 0.83, 1.0)]
    m.slab(PINK, sw, 0.03, loc=(0, -0.38, 0), node="knit", name="swatch")
    for (x0, z0, x1, z1, y, nm) in ((-0.16, 0.50, 0.46, 1.17, -0.40, "needleA"), (0.17, 0.50, -0.43, 1.12, -0.41, "needleB")):
        m.tube(STEEL, [(x0, y, z0), (x1, y, z1)], [0.026, 0.022], sides=6, node="knit", name=nm)
        m.ball(YELLOW, (x1, y, z1), 0.05, node="knit", sides=6, name=nm + "-knob")
    m.pivot("knit", (0, -0.38, 0.6))
    # the yarn ball on the floor (the focal colour), wound in a darker strand, tied to the swatch
    m.lathe(PINK, rounded([(0.0, 0.0), (0.12, 0.01), (0.16, 0.14), (0.12, 0.29), (0.0, 0.30)], 1, closed=False),
            loc=(0.6, -0.25, 0), name="yarn")
    for tilt in (35, -50):
        ring = [(0.6 + 0.155 * math.cos(t), -0.25 + 0.155 * math.sin(t) * math.cos(math.radians(tilt)),
                 0.15 + 0.155 * math.sin(t) * math.sin(math.radians(tilt))) for t in
                [2 * math.pi * k / 9 for k in range(10)]]
        m.tube(RED, ring, 0.014, sides=4, name=f"wind{tilt}")
    m.tube(PINK, [(0.55, -0.33, 0.22), (0.46, -0.47, 0.24), (0.26, -0.46, 0.38), (0.11, -0.39, 0.47)], 0.013,
           sides=4, name="strand")


def bot(m):
    """Bolt upright: a chip-shaped shell whose edge is square pins; a pale screen for a mask; an antenna diagonal."""
    half = [(0, 1.22), (0.27, 1.22), (0.34, 1.15)]
    for z in (1.02, 0.86, 0.70):  # chip pins down each side
        half += [(0.34, z + 0.05), (0.43, z + 0.05), (0.43, z - 0.02), (0.34, z - 0.02)]
    half += [(0.34, 0.28), (0.29, 0.21)] + [(0.24, 0.21), (0.24, 0.0), (0.07, 0.0), (0.07, 0.21), (0.0, 0.21)]
    front = mirror_x(half)
    side = [(-0.27, 1.20), (-0.22, 1.24), (0.22, 1.24), (0.27, 1.18), (0.27, 0.27), (0.22, 0.21), (0.15, 0.21),
            (0.15, 0.0), (-0.22, 0.0), (-0.22, 0.07), (-0.12, 0.21), (-0.24, 0.21), (-0.29, 0.27), (-0.29, 1.12)]
    m.carve(MASS_BOT, front, side, name="shell", bevel=0.025, smooth=False)
    # the screen is the mask: pale, flat, set in the shell, with two hollow slits and a glowing cursor
    scr = rounded([(-0.24, 1.10), (0.24, 1.10), (0.25, 0.60), (-0.25, 0.60)], 2)
    m.slab(MASK, scr, 0.05, loc=(0, -0.29, 0), name="screen", bevel=0.01)
    for s, dz in ((-1, 0.0), (1, 0.02)):  # the family's hollow slit eyes, one set higher
        m.box(HOLLOW, (s * 0.095, -0.315, 0.90 + dz), (0.11, 0.02, 0.04), name=f"slit{s}")
    m.box(GREEN, (0.02, -0.315, 0.72), (0.12, 0.02, 0.03), glow=True, name="cursor")
    # arms: short claws hanging off the sides, one cocked up
    m.tube(MASS_BOT, [(-0.32, 0.0, 0.52), (-0.48, -0.06, 0.42), (-0.50, -0.12, 0.26)], [0.05, 0.045, 0.04],
           node="arms", name="armL")
    m.tube(MASS_BOT, [(0.32, 0.0, 0.52), (0.50, -0.06, 0.50), (0.56, -0.12, 0.64)], [0.05, 0.045, 0.04],
           node="arms", name="armR")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, -0.08), (0.0, -0.04), (-0.05, -0.08)], 0.05,
           loc=(-0.50, -0.12, 0.27), node="arms", name="clawL")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, 0.08), (0.0, 0.04), (-0.05, 0.08)], 0.05,
           loc=(0.56, -0.12, 0.63), node="arms", name="clawR")
    m.pivot("arms", (0, 0, 0.52))
    # antenna: the diagonal, leaning off one corner, a glowing bead at the tip
    m.tube(STEEL, [(0.14, 0.0, 1.2), (0.36, 0.02, 1.46), (0.58, 0.04, 1.62)], [0.025, 0.02, 0.015], sides=6,
           name="antenna")
    m.ball(GREEN, (0.6, 0.04, 1.64), 0.05, glow=True, sides=6, name="bead")


def cow_head(m, cx, dz):
    """The cow's head, turned to the viewer: horns curl out of the outline, one up and one down (the asymmetry);
    a long pale shield mask, narrow between the eyes, wide at the muzzle. dz lowers it (the lying variant)."""
    hf = [(cx + dx, z + dz) for dx, z in (
        (0.0, 1.18), (0.10, 1.18), (0.14, 1.17), (0.18, 1.20), (0.21, 1.25), (0.23, 1.33), (0.27, 1.27),
        (0.25, 1.17), (0.19, 1.11), (0.14, 1.08), (0.24, 1.05), (0.25, 1.00), (0.14, 1.00), (0.12, 0.88),
        (0.08, 0.77), (0.0, 0.75), (-0.08, 0.77), (-0.12, 0.88), (-0.14, 1.02), (-0.19, 1.04), (-0.23, 1.00),
        (-0.24, 0.94), (-0.28, 0.97), (-0.29, 1.05), (-0.25, 1.13), (-0.18, 1.17), (-0.10, 1.18))]
    hs = [(y, z + dz) for y, z in ((-0.12, 1.36), (0.02, 1.36), (0.08, 1.05), (0.04, 0.85), (-0.12, 0.74),
                                   (-0.28, 0.76), (-0.31, 0.90), (-0.27, 1.10), (-0.16, 1.18))]
    m.carve(MASS_COW, hf, hs, node="head", name="head", smooth=False)
    mf = rounded([(cx + dx, z + dz) for dx, z in ((-0.09, 1.12), (0.09, 1.12), (0.07, 0.94), (0.11, 0.82), (0.07, 0.76),
                                                  (-0.07, 0.76), (-0.11, 0.82), (-0.07, 0.94))], 1)
    ms = [(y, z + dz) for y, z in ((-0.35, 0.80), (-0.34, 0.98), (-0.31, 1.13), (-0.25, 1.13), (-0.27, 0.77),
                                   (-0.33, 0.77))]
    m.carve(MASK, mf, ms, node="head", name="mask")
    eyes(m, cx, 1.03 + dz, 0.05, -1, 0.028, (1.5, 0.6, 0.4), tilt=0.01)
    eyes(m, cx, 0.82 + dz, 0.045, -1, 0.02, (1.0, 1.2, 0.4), name="nostril")
    m.pivot("head", (cx - 0.06, -0.05, 0.9 + dz))


def cow(m):
    """Horizontal: a long dark barrel carved with four legs, pale spots, a pale long mask, curled horns, and the
    tail rising as the diagonal."""
    front = rounded([(-0.58, 0.95), (-0.30, 0.90), (-0.05, 0.86), (0.20, 0.90), (0.42, 0.98), (0.53, 0.90),
                     (0.53, 0.62), (0.47, 0.42), (0.45, 0.0), (0.28, 0.0), (0.28, 0.36), (-0.32, 0.36),
                     (-0.36, 0.0), (-0.53, 0.0), (-0.60, 0.42), (-0.66, 0.70), (-0.64, 0.88)], 1)
    side = [(0.0, 0.99), (0.22, 0.93), (0.30, 0.70), (0.26, 0.45), (0.24, 0.38), (0.24, 0.0), (0.10, 0.0),
            (0.10, 0.36), (-0.10, 0.36), (-0.10, 0.0), (-0.24, 0.0), (-0.24, 0.38), (-0.26, 0.45), (-0.30, 0.70),
            (-0.22, 0.93)]
    m.carve(MASS_COW, front, side, name="barrel", bevel=0.03, smooth=False)
    # spots: pale copies of the mask, pressed onto the dark mass
    for (x, z, r, sx) in ((-0.38, 0.68, 0.12, 1.3), (0.04, 0.58, 0.09, 1.1), (0.30, 0.76, 0.08, 1.0)):
        m.stick(MASK, (x, -1, z), (0, 1, 0), r, scale=(sx, 1.0, 0.3), sides=8, name=f"spot{x}")
    m.stick(MASK, (-0.12, 0.0, 2), (0, 0, -1), 0.12, scale=(1.4, 1.0, 0.3), sides=8, name="spot-top")
    m.stick(MASK, (-0.2, 1, 0.62), (0, -1, 0), 0.11, scale=(1.2, 1.0, 0.3), sides=8, name="spot-back")
    m.lathe(PINK, [(0.0, 0.25), (0.08, 0.27), (0.09, 0.34), (0.06, 0.40)], loc=(-0.14, 0.04, 0), sides=6,
            name="udder")
    cow_head(m, 0.56, 0.0)
    # the tail: the rising diagonal, ending in a spiky tuft cut as an outline
    m.tube(MASS_COW, [(-0.60, 0.05, 0.84), (-0.70, 0.05, 0.98), (-0.77, 0.05, 1.14), (-0.76, 0.05, 1.27)],
           [0.03, 0.025, 0.02, 0.018], sides=6, node="tail", name="tail")
    tuft = [(-0.76, 1.23), (-0.715, 1.29), (-0.70, 1.40), (-0.735, 1.36), (-0.75, 1.44), (-0.77, 1.37),
            (-0.80, 1.41), (-0.80, 1.33), (-0.80, 1.28)]  # a brush, its spikes cut into the outline
    m.slab(MASS_COW, tuft, 0.06, loc=(0, 0.05, 0), node="tail", name="tuft")
    m.pivot("tail", (-0.60, 0.05, 0.84))


# ---------------------------------------------------------------- variants (round 7): other ideas, same language


def cap(m, z0, tilt=0.0, about=(0, 0, 0)):
    """The chauffeur cap: a crown wider at the top leaning forward, a visor, a glowing badge."""
    m.carve(INK, [(-0.19, z0 + 0.16), (0.19, z0 + 0.16), (0.14, z0), (-0.14, z0)],
            [(-0.19, z0 + 0.16), (0.14, z0 + 0.16), (0.11, z0), (-0.14, z0)], name="cap", rot=(0, tilt, 0), about=about)
    m.carve(INK, [(-0.15, z0 + 0.06), (0.15, z0 + 0.06), (0.14, z0 - 0.08), (-0.14, z0 - 0.08)],
            [(-0.12, z0 + 0.03), (-0.29, z0 - 0.04), (-0.29, z0 - 0.06), (-0.12, z0 - 0.01)], name="visor",
            rot=(0, tilt, 0), about=about)


def teeth_line(p0, p1, n, h, inward):
    """Spikes along a slanted edge from p0 to p1 (exclusive of p1): tips on the line, notches h toward `inward`."""
    (x0, z0), (x1, z1) = p0, p1
    dx, dz = x1 - x0, z1 - z0
    ln = math.hypot(dx, dz)
    nx, nz = -dz / ln, dx / ln
    if nx * inward[0] + nz * inward[1] < 0:
        nx, nz = -nx, -nz
    pts = []
    for i in range(n):
        t0, tm = i / n, (i + 0.5) / n
        pts += [(x0 + dx * t0, z0 + dz * t0), (x0 + dx * tm + nx * h, z0 + dz * tm + nz * h)]
    return pts


def reaper__b(m):
    """B, Reiniger's windblown cape: a narrow figure whose cape tears out to one side in a spiked diagonal flag;
    the scythe planted upright like a staff, its blade hooked outward."""
    front = ([(0.0, 1.70), (0.12, 1.66), (0.15, 1.52), (0.13, 1.40), (0.20, 1.30), (0.18, 0.90), (0.20, 0.40),
              (0.23, 0.08)] + hem(0.23, 2, 0.10, "spike")[:-1]
             + [(-x, z) for x, z in reversed(hem(0.16, 2, 0.10, "spike"))][1:]
             + teeth_line((-0.16, 0.0), (-0.80, 0.52), 6, 0.09, (1, 0.3))
             + [(-0.80, 0.52), (-0.70, 0.78), (-0.42, 1.08), (-0.20, 1.30), (-0.13, 1.40), (-0.15, 1.52), (-0.12, 1.66)])
    side = [(-0.02, 1.71), (0.10, 1.68), (0.16, 1.56), (0.15, 1.38), (0.14, 1.0), (0.24, 0.40), (0.34, 0.0),
            (-0.20, 0.0), (-0.16, 0.50), (-0.12, 0.95), (-0.12, 1.25), (-0.19, 1.34), (-0.19, 1.62), (-0.12, 1.70)]
    m.carve(MASS_REAPER, front, side, name="cloak", bevel=0.03, smooth=False)
    m.carve(MASK, oval(0, 1.46, 0.105, 0.15, 12, pinch=0.35),
            [(-0.235, 1.48), (-0.215, 1.59), (-0.15, 1.62), (-0.15, 1.30), (-0.215, 1.33)], name="mask")
    eyes(m, 0, 1.49, 0.048, -1, 0.03, (1.7, 0.5, 0.4), tilt=-0.008)
    cap(m, 1.66)
    m.stick(AMBER, (0, -1, 1.76), (0, 1, 0), 0.03, glow=True, name="badge")
    m.tube(MASS_REAPER, [(0.17, -0.02, 1.22), (0.32, -0.12, 1.08), (0.40, -0.24, 1.04)], [0.06, 0.05, 0.045],
           name="sleeve")
    m.tube(MASK, [(0.39, -0.26, 1.06), (0.42, -0.30, 1.05), (0.44, -0.29, 1.10)], [0.04, 0.035, 0.02], sides=6,
           name="hand")
    top = (0.36, -0.28, 1.88)
    m.tube(WOOD, [(0.48, -0.28, 0.0), top], 0.028, sides=6, node="scythe", name="shaft")
    blade = rounded([(-0.02, 0.04), (0.10, 0.06), (0.30, 0.0), (0.46, -0.14), (0.44, -0.36), (0.36, -0.14),
                     (0.22, -0.04), (0.02, -0.04)], 1)
    m.slab(STEEL, [(top[0] + x, top[2] + z) for x, z in blade], 0.035, loc=(0, top[1], 0), rot=(0, 0, -25),
           about=top, node="scythe", name="blade")
    m.pivot("scythe", (0.42, -0.28, 1.05))


def reaper__c(m):
    """C, No-Face's capsule: one round-topped bell with no shoulders, a big mask high up, a little cap perched
    askew, stub hands holding the scythe across the body as a low diagonal."""
    front = mirror_x([(0, 1.74), (0.14, 1.71), (0.24, 1.58), (0.28, 1.38), (0.28, 1.00), (0.31, 0.50),
                      (0.34, 0.10)] + hem(0.34, 4, 0.09, "spike"))
    side = rounded([(0.0, 1.74), (0.14, 1.70), (0.22, 1.52), (0.24, 1.00), (0.28, 0.30), (0.31, 0.0), (-0.27, 0.0),
                    (-0.24, 0.50), (-0.20, 1.00), (-0.22, 1.50), (-0.14, 1.69)], 1)
    m.carve(MASS_REAPER, front, side, name="capsule", bevel=0.03, smooth=False)
    m.carve(MASK, oval(0, 1.42, 0.15, 0.2, 12, pinch=0.3),
            [(-0.275, 1.44), (-0.255, 1.58), (-0.17, 1.62), (-0.17, 1.22), (-0.255, 1.26)], name="mask")
    eyes(m, 0, 1.47, 0.065, -1, 0.034, (1.6, 0.55, 0.4), tilt=0.01)
    m.stick(HOLLOW, (0.0, -1, 1.30), (0, 1, 0), 0.03, scale=(1.3, 0.4, 0.4), name="mouth")
    cap(m, 1.66, tilt=14, about=(0, 0, 1.70))
    m.stick(AMBER, (0.03, -1, 1.77), (0, 1, 0), 0.028, glow=True, name="badge")
    a, b = (0.72, -0.34, 0.52), (-0.60, -0.34, 1.18)
    hands = [(0.15, -0.34, 0.805), (-0.15, -0.34, 0.955)]
    for i, h in enumerate(hands):
        sx = 1 if h[0] > 0 else -1
        m.tube(MASS_REAPER, [(sx * 0.2, -0.10, h[2] + 0.06), h], [0.055, 0.045], name=f"stub{i}")
        m.ball(MASK, h, 0.05, sides=6, name=f"hand{i}")
    m.tube(WOOD, [a, b], 0.028, sides=6, node="scythe", name="shaft")
    blade = rounded([(0.02, 0.04), (-0.12, 0.03), (-0.22, -0.10), (-0.24, -0.28), (-0.16, -0.44), (-0.16, -0.28),
                     (-0.12, -0.12), (0.0, -0.04)], 1)
    m.slab(STEEL, [(b[0] + x, b[2] + z) for x, z in blade], 0.035, loc=(0, b[1], 0), rot=(0, 0, 25), about=b,
           node="scythe", name="blade")
    m.pivot("scythe", hands[0])


def nan__b(m):
    """B, the babushka: a pointed headscarf leaning back as if in a rocking chair, its knot tails flicking out
    under the chin; the scarf she is knitting falls from the needles to the floor as the diagonal."""
    hr = hem(0.42, 3, 0.12, "scallop")
    front = ([(0.05, 1.52), (0.12, 1.38), (0.20, 1.20), (0.24, 1.04), (0.21, 0.90), (0.30, 0.84), (0.37, 0.74),
              (0.29, 0.75), (0.26, 0.70), (0.36, 0.42), (0.42, 0.16)] + hr
             + [(-x, z) for x, z in reversed(hr)][1:]
             + [(-0.42, 0.16), (-0.36, 0.42), (-0.27, 0.72), (-0.22, 0.88), (-0.25, 1.04), (-0.20, 1.22),
                (-0.09, 1.42)])
    side = [(0.12, 1.52), (0.21, 1.34), (0.26, 1.00), (0.31, 0.60), (0.35, 0.20), (0.35, 0.0), (-0.36, 0.0),
            (-0.36, 0.15), (-0.30, 0.40), (-0.20, 0.55), (-0.16, 0.80), (-0.22, 0.94), (-0.20, 1.15), (-0.04, 1.42)]
    m.carve(MASS_NAN, front, side, name="scarf", bevel=0.03, smooth=False)
    m.carve(MASK, oval(0, 1.03, 0.13, 0.125, 12, pinch=0.15),
            [(-0.285, 1.03), (-0.265, 1.13), (-0.17, 1.16), (-0.17, 0.90), (-0.265, 0.92)], name="mask")
    eyes(m, 0, 1.06, 0.055, -1, 0.028, (1.0, 1.0, 0.4), tilt=0.006)
    m.stick(HOLLOW, (0.0, -1, 0.96), (0, 1, 0), 0.022, scale=(0.9, 1.1, 0.4), name="mouth")
    for s in (-1, 1):
        m.tube(MASS_NAN, [(s * 0.18, -0.16, 0.66), (s * 0.1, -0.32, 0.56)], [0.055, 0.045], name=f"sleeve{s}")
        m.ball(MASK, (s * 0.1, -0.34, 0.55), 0.048, sides=6, name=f"hand{s}")
    for (x0, z0, x1, z1, y, nm) in ((-0.30, 0.46, 0.26, 0.70, -0.36, "needleA"), (0.30, 0.46, -0.26, 0.68, -0.37, "needleB")):
        m.tube(STEEL, [(x0, y, z0), (x1, y, z1)], [0.024, 0.02], sides=6, node="knit", name=nm)
        m.ball(YELLOW, (x1, y, z1), 0.045, node="knit", sides=6, name=nm + "-knob")
    strip = [(-0.10, 0.60), (0.10, 0.60), (0.84, 0.10), (0.82, 0.0), (0.76, 0.05), (0.72, 0.0), (0.66, 0.05),
             (0.62, 0.0), (0.58, 0.03)]
    piv = (0.0, -0.365, 0.58)
    m.slab(PINK, strip, 0.03, loc=(0, piv[1], 0), rot=(0, 0, -28), about=piv, node="knit", name="scarf-knit")
    m.pivot("knit", piv)
    m.lathe(PINK, rounded([(0.0, 0.0), (0.09, 0.01), (0.12, 0.11), (0.09, 0.22), (0.0, 0.23)], 1, closed=False),
            loc=(-0.55, -0.22, 0), sides=6, name="yarn")
    m.tube(PINK, [(-0.50, -0.27, 0.16), (-0.40, -0.40, 0.22), (-0.22, -0.40, 0.42), (-0.14, -0.36, 0.52)], 0.013,
           sides=4, name="strand")


def bot__b(m):
    """B, the chip that walks: a DIP package lying flat, its pins bent down as a row of square-toothed legs, a wide
    pale visor screen along the front edge, the antenna the diagonal."""
    half = [(0, 0.64), (0.50, 0.64), (0.56, 0.58), (0.56, 0.38), (0.50, 0.33)]
    for c in (0.42, 0.28, 0.14):
        half += [(c + 0.035, 0.33), (c + 0.035, 0.0), (c - 0.035, 0.0), (c - 0.035, 0.33)]
    half += [(0.035, 0.33), (0.035, 0.0), (0.0, 0.0)]
    side = [(-0.28, 0.64), (0.28, 0.64), (0.30, 0.60), (0.30, 0.42), (0.38, 0.35), (0.38, 0.0), (0.31, 0.0),
            (0.31, 0.30), (0.20, 0.33), (-0.20, 0.33), (-0.31, 0.30), (-0.31, 0.0), (-0.38, 0.0), (-0.38, 0.35),
            (-0.30, 0.42), (-0.30, 0.60)]
    m.carve(MASS_BOT, mirror_x(half), side, name="package", smooth=False)
    m.slab(MASK, rounded([(-0.40, 0.62), (0.40, 0.62), (0.40, 0.43), (-0.40, 0.43)], 2), 0.05, loc=(0, -0.305, 0),
           name="visor", bevel=0.01)
    for s, dz in ((-1, 0.0), (1, 0.015)):
        m.box(HOLLOW, (s * 0.13, -0.33, 0.54 + dz), (0.11, 0.02, 0.035), name=f"slit{s}")
    m.box(GREEN, (0.05, -0.33, 0.47), (0.10, 0.02, 0.025), glow=True, name="cursor")
    m.stick(MASK, (0.42, -0.18, 2), (0, 0, -1), 0.05, disc=True, name="pin1")  # the pin-1 dot of a DIP package
    m.tube(MASS_BOT, [(-0.54, 0.0, 0.50), (-0.66, -0.08, 0.54), (-0.72, -0.16, 0.66)], [0.05, 0.045, 0.04],
           node="arms", name="armL")
    m.tube(MASS_BOT, [(0.54, 0.0, 0.48), (0.66, -0.08, 0.42), (0.70, -0.16, 0.30)], [0.05, 0.045, 0.04],
           node="arms", name="armR")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, 0.08), (0.0, 0.04), (-0.05, 0.08)], 0.05,
           loc=(-0.72, -0.16, 0.65), node="arms", name="clawL")
    m.slab(MASK, [(-0.04, 0.0), (0.04, 0.0), (0.05, -0.08), (0.0, -0.04), (-0.05, -0.08)], 0.05,
           loc=(0.70, -0.16, 0.31), node="arms", name="clawR")
    m.pivot("arms", (0, 0, 0.5))
    m.tube(STEEL, [(-0.30, 0.05, 0.62), (-0.40, 0.08, 0.90), (-0.56, 0.10, 1.16)], [0.025, 0.02, 0.015], sides=6,
           name="antenna")
    m.ball(GREEN, (-0.57, 0.10, 1.18), 0.05, glow=True, sides=6, name="bead")


def cow__b(m):
    """B, the cow lying down: a low loaf with legs folded under as bumps, head up and turned to the viewer, the
    tail curling off the ground as the diagonal."""
    front = rounded([(-0.60, 0.0), (-0.64, 0.24), (-0.56, 0.48), (-0.30, 0.58), (0.0, 0.54), (0.28, 0.60),
                     (0.44, 0.52), (0.50, 0.30), (0.66, 0.20), (0.70, 0.05), (0.66, 0.0)], 1)
    side = rounded([(-0.30, 0.0), (0.34, 0.0), (0.38, 0.20), (0.32, 0.46), (0.14, 0.60), (-0.14, 0.60),
                    (-0.32, 0.46), (-0.38, 0.24), (-0.46, 0.16), (-0.44, 0.02)], 1)
    m.carve(MASS_COW, front, side, name="loaf", bevel=0.03, smooth=False)
    for (x, z, r, sx) in ((-0.36, 0.34, 0.11, 1.3), (0.06, 0.30, 0.09, 1.1), (0.30, 0.40, 0.07, 1.0)):
        m.stick(MASK, (x, -1, z), (0, 1, 0), r, scale=(sx, 1.0, 0.3), sides=8, name=f"spot{x}")
    m.stick(MASK, (-0.16, 0.0, 2), (0, 0, -1), 0.12, scale=(1.4, 1.0, 0.3), sides=8, name="spot-top")
    cow_head(m, 0.50, -0.34)
    m.tube(MASS_COW, [(-0.58, 0.02, 0.22), (-0.74, -0.04, 0.24), (-0.80, -0.08, 0.42), (-0.74, -0.08, 0.62)],
           [0.03, 0.026, 0.022, 0.018], sides=6, node="tail", name="tail")
    tuft = [(-0.74, 0.58), (-0.695, 0.64), (-0.68, 0.75), (-0.715, 0.71), (-0.73, 0.79), (-0.75, 0.72),
            (-0.78, 0.76), (-0.78, 0.68), (-0.78, 0.63)]
    m.slab(MASS_COW, tuft, 0.06, loc=(0, -0.08, 0), node="tail", name="tuft")
    m.pivot("tail", (-0.58, 0.02, 0.22))


kit.run("cloak", [reaper, reaper__b, reaper__c, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Cloak and mask: dark carved masses, pale masks, detail on the edge")
