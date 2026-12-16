"""Language `turned` (round 6): every resident is a turned object, like a kokeshi doll, a matryoshka or a chess
piece. ONE lathe profile is the whole body, head included, standing on the same turned base disc and collar
(Staunton's shared foot). Clothes and faces are painted: the profile is split into colour bands, accent rings sit
flush on the surface, and features are flat dabs sunk into it. Arms are pegs or flat paddles at most. The profile
is the design: reaper a tall bell under a flat crown, nan a matryoshka egg, bot a square-turned rook, cow two
stacked beads.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

# the cast constant: every piece stands on this foot (radius, z), then its own profile begins at the collar
FOOT = [(0.0, 0.0), (0.40, 0.0), (0.42, 0.035), (0.40, 0.075), (0.33, 0.095), (0.31, 0.12)]
FOOT_TOP = 0.11  # where the foot's colour ends and the body's paint begins
LACQUER = "#5a2f2a"  # the shared turned-wood foot


def _interp(pts, h, start):
    """First crossing of height h going up from index start: returns (index after, point)."""
    for i in range(start, len(pts) - 1):
        (r0, z0), (r1, z1) = pts[i], pts[i + 1]
        if z0 < h <= z1:
            t = (h - z0) / (z1 - z0)
            return i + 1, (r0 + (r1 - r0) * t, h)
    raise SystemExit(f"turned: no crossing of z={h} after point {start}")


def curve(keys, n):
    """A smooth run of a profile: a Catmull-Rom spline through the drawn keys, n points spaced by chord length,
    so long sweeps get the points and the ends stay exactly where they were drawn (crisp corners join runs)."""
    import math
    P = [keys[0]] + list(keys) + [keys[-1]]
    L = [math.dist(keys[i], keys[i + 1]) for i in range(len(keys) - 1)]
    tot = sum(L)
    out = []
    for k in range(n):
        d, i = tot * k / (n - 1), 0
        while i < len(L) - 1 and d > L[i]:
            d -= L[i]; i += 1
        t = min(d / L[i], 1.0)
        p0, p1, p2, p3 = P[i], P[i + 1], P[i + 2], P[i + 3]
        out.append(tuple(0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t
                                + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t ** 3) for a in (0, 1)))
    return out


def turn(m, profile, bands, top, smooth_n=0, node="body", sides=None, twist=0.0, oval=(1.0, 1.0), name="body",
         loc=(0, 0, 0)):
    """One drawn profile (bottom to top, the foot included) turned and painted in bands.
    bands: [(z_top, colour), ...] from the bottom; `top` is the colour above the last band.
    Returns the rounded profile so rings and dabs can find the surface."""
    pts = rounded(profile, smooth_n, closed=False)
    segs, cur, i = [], [pts[0]], 0
    for h, c in bands:
        j, p = _interp(pts, h, i)
        cur += pts[i + 1:j] + [p]
        segs.append((c, cur))
        cur, i = [p], j - 1
        if pts[j][1] == h:
            i = j
    cur += pts[i + 1:]
    segs.append((top, cur))
    for k, (c, seg) in enumerate(segs):
        seg = [s for n_, s in enumerate(seg) if n_ == 0 or s != seg[n_ - 1]]
        if len(seg) >= 2:
            m.lathe(c, seg, loc=loc, node=node, sides=sides, twist=twist, oval=oval, name=f"{name}{k}")
    return pts


def radius_at(pts, h):
    return _interp(pts, h, 0)[1][0]


def ring(m, pts, z, c, w=0.018, proud=0.008, node="body", sides=None, twist=0.0, oval=(1.0, 1.0), name="ring"):
    """A painted line around the body: a thin band standing a hair proud of the turned surface."""
    r0, r1 = radius_at(pts, z - w), radius_at(pts, z + w)
    m.lathe(c, [(r0 + proud, z - w), (r1 + proud, z + w)], node=node, sides=sides, twist=twist, oval=oval, name=name)


def dab(m, c, x, z, r, sx=1.0, sz=1.0, glow=False, node="body", name="dab", d=(0, 1, 0), y=-1.5):
    """Paint on the front: a flat dab where a ray from the front hits the body."""
    if r <= 0.05:  # small dabs: a cheap flat disc
        m.stick(c, (x, y, z), d, r, scale=(sx, sz, 1.0), glow=glow, node=node, name=name, sides=8, disc=True)
    else:
        m.stick(c, (x, y, z), d, r, scale=(sx, sz, 0.14), sink=0.5, glow=glow, node=node, name=name,
                sides=8 if r > 0.12 else 6)


# ---------------------------------------------------------------- reaper: a tall bell under a flat crown
@kit.sides(10)
def reaper(m):
    prof = FOOT + [(0.35, 0.13)] + curve([
        (0.37, 0.19),                          # the hem flares out over the foot like a bell's lip
        (0.31, 0.42), (0.22, 0.78),            # the bell narrows
        (0.17, 0.98), (0.21, 1.10),            # waist, then the hood's shoulders
        (0.22, 1.26), (0.19, 1.40),            # the hood round the face
        (0.165, 1.46)], 14) + [                # the cap's band sits in the hood
        (0.18, 1.50), (0.20, 1.555), (0.31, 1.60),   # the crown juts out flat and wide (the chauffeur's top)
        (0.31, 1.65), (0.27, 1.68), (0.0, 1.69),
    ]
    pts = turn(m, prof, [(FOOT_TOP, LACQUER), (0.20, VIOLET), (1.46, ROBE), (1.56, INK)], ROBE, name="robe")
    ring(m, pts, 0.26, AMBER, name="hemline")
    ring(m, pts, 1.52, AMBER, w=0.012, name="capband")
    # the face: a bone oval painted in the hood, hollow eyes, amber pupils
    dab(m, BONE, 0.0, 1.27, 0.13, sx=0.85, sz=1.1, name="face")
    dab(m, HOLLOW, -0.055, 1.30, 0.036, sx=1.0, sz=1.2, name="sockL", y=-0.5)
    dab(m, HOLLOW, 0.055, 1.30, 0.036, sx=1.0, sz=1.2, name="sockR", y=-0.5)
    dab(m, AMBER, -0.055, 1.30, 0.016, glow=True, name="eyeL", y=-0.5)
    dab(m, AMBER, 0.055, 1.30, 0.016, glow=True, name="eyeR", y=-0.5)
    # the chauffeur's peak and badge, and a double row of brass buttons down the robe
    m.slab(INK, rounded([(-0.17, 1.50), (0.17, 1.50), (0.12, 1.455), (-0.12, 1.455)], 1), 0.16,
           loc=(0, -0.2, 0), rot=(-12, 0, 0), name="peak")
    dab(m, AMBER, 0.0, 1.625, 0.03, glow=True, name="badge", y=-0.8)
    for k, z in enumerate((0.92, 0.66)):
        for s in (-1, 1):
            dab(m, AMBER, s * 0.065, z, 0.022, name=f"btn{k}{s}")
    # one peg arm out to the right, a bone hand on the shaft
    hand = (0.47, -0.08, 0.98)
    m.tube(ROBE, [(0.12, -0.02, 1.07), (0.30, -0.06, 1.02), (0.43, -0.08, 0.99)], [0.065, 0.06, 0.055], name="arm")
    m.ball(BONE, hand, 0.06, sides=6, name="hand")
    # the scythe (focal): a long shaft, a crescent sweeping over the crown
    m.tube(WOOD, [(0.47, -0.08, 0.18), (0.47, -0.08, 1.98)], 0.026, sides=6, node="scythe", name="shaft")
    blade = rounded([(0.50, 2.02), (0.30, 2.08), (0.0, 2.06), (-0.30, 1.96), (-0.50, 1.78),
                     (-0.20, 1.90), (0.10, 1.95), (0.46, 1.93)], 2)
    m.slab(STEEL, blade, 0.03, loc=(0, -0.08, 0), node="scythe", name="blade")
    m.slab(WHITE, rounded([(-0.48, 1.79), (-0.20, 1.91), (0.10, 1.955), (0.30, 1.955), (0.10, 1.97),
                           (-0.22, 1.93)], 1), 0.034, loc=(0, -0.08, 0), node="scythe", glow=True, name="edge")
    m.pivot("scythe", hand)


# ---------------------------------------------------------------- nan: a matryoshka pear with a bun
@kit.sides(10)
def nan(m):
    prof = FOOT + curve([
        (0.33, 0.13), (0.43, 0.30), (0.45, 0.52),   # a low, heavy belly: the matryoshka's egg
        (0.42, 0.80), (0.35, 1.03),                 # one long curve up the back
        (0.31, 1.16), (0.30, 1.28), (0.25, 1.46),   # the faintest neck, the head is the egg's top
        (0.13, 1.57), (0.06, 1.60)], 15) + curve([  # crown of the head into the bun
        (0.06, 1.60), (0.11, 1.64), (0.12, 1.70), (0.08, 1.77), (0.0, 1.79)], 6)[1:]   # the bun, one bead
    pts = turn(m, prof, [(FOOT_TOP, LACQUER), (0.42, RED), (1.06, PINK), (1.60, RED)], HAIR, name="doll")
    ring(m, pts, 0.42, CREAM, w=0.016, name="hem")
    ring(m, pts, 0.25, YELLOW, w=0.012, name="hem2")
    # the face is a big painted oval in the scarf, white hair parted on top; spectacles as two blue glints
    dab(m, SKIN, 0.0, 1.27, 0.165, sx=0.95, sz=1.05, name="face")
    dab(m, HAIR, 0.0, 1.40, 0.11, sx=1.25, sz=0.45, name="fringe", y=-0.6)
    dab(m, BLUE, -0.07, 1.29, 0.045, glow=True, name="lensL", y=-0.6)
    dab(m, BLUE, 0.07, 1.29, 0.045, glow=True, name="lensR", y=-0.6)
    dab(m, INK, -0.07, 1.29, 0.018, name="eyeL", y=-0.6)
    dab(m, INK, 0.07, 1.29, 0.018, name="eyeR", y=-0.6)
    dab(m, BLUSH, -0.12, 1.21, 0.03, name="blushL", y=-0.6)
    dab(m, BLUSH, 0.12, 1.21, 0.03, name="blushR", y=-0.6)
    dab(m, INK, 0.0, 1.18, 0.022, sx=1.4, sz=0.5, name="mouth", y=-0.6)
    # stubby peg arms bring the hands to the front of the belly
    lh, rh = (-0.16, -0.50, 0.64), (0.17, -0.49, 0.70)
    m.tube(PINK, [(-0.38, -0.14, 0.80), (-0.34, -0.38, 0.70), lh], [0.075, 0.07, 0.06], name="armL")
    m.tube(PINK, [(0.38, -0.14, 0.82), (0.34, -0.38, 0.75), rh], [0.075, 0.07, 0.06], name="armR")
    m.ball(SKIN, lh, 0.065, sides=6, name="handL")
    m.ball(SKIN, rh, 0.065, sides=6, name="handR")
    # knitting (focal): two long needles crossing in an X above the hands, a swatch hanging from them
    m.tube(STEEL, [(-0.40, -0.53, 0.44), (0.46, -0.53, 1.06)], 0.024, sides=6, node="knit", name="needle1")
    m.tube(STEEL, [(0.40, -0.54, 0.50), (-0.44, -0.54, 1.10)], 0.024, sides=6, node="knit", name="needle2")
    m.ball(AMBER, (0.46, -0.53, 1.06), 0.045, sides=6, node="knit", name="knob1")
    m.ball(AMBER, (-0.44, -0.54, 1.10), 0.045, sides=6, node="knit", name="knob2")
    sw = rounded([(-0.15, 0.68), (0.15, 0.74), (0.13, 0.50), (0.02, 0.44), (-0.12, 0.47)], 1)
    m.slab(GREEN, sw, 0.04, loc=(0, -0.52, 0), node="knit", name="swatch")
    # the yarn ball (the other focal): turned too, wound in bands, on the floor by her foot
    yb = (-0.50, -0.14, 0.16)
    turn(m, curve([(0.0, -0.17), (0.12, -0.12), (0.17, 0.0), (0.12, 0.12), (0.0, 0.17)], 7),
         [(-0.05, RED), (0.05, PINK)], RED, sides=8, name="yarn", loc=yb)
    m.tube(RED, [(yb[0] + 0.05, yb[1] - 0.10, yb[2] + 0.10), (-0.42, -0.45, 0.30), (-0.12, -0.53, 0.46)], 0.014,
           sides=5, name="strand")
    m.pivot("knit", (0.0, -0.51, 0.67))


# ---------------------------------------------------------------- bot: a square-turned rook with a screen face
@kit.sides(4)
def bot(m):
    hw = 1 / 0.7071  # a square section: radius = half-width / cos 45
    m.lathe(LACQUER, FOOT + [(0.0, 0.12)], sides=10, name="foot")
    prof = [(0.24 * hw, 0.10), (0.27 * hw, 0.12), (0.22 * hw, 0.22),     # the rook's skirt and waist
            (0.23 * hw, 0.70), (0.30 * hw, 0.76), (0.30 * hw, 0.80),       # column up to a collar ledge
            (0.19 * hw, 0.84), (0.33 * hw, 0.90),                          # a pinched neck, then the head
            (0.34 * hw, 1.28), (0.38 * hw, 1.32), (0.38 * hw, 1.38), (0.0, 1.39)]
    pts = turn(m, prof, [(0.24, BOTDARK), (0.73, BOT), (0.86, AMBER)], BOT, smooth_n=1, twist=45, name="rook")
    ring(m, pts, 0.45, BOTDARK, w=0.02, twist=45, name="belt")
    # rook crenels on the four corners of the crown
    for k, (x, y) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
        m.box(BOT, (x * 0.30, y * 0.30, 1.44), (0.13, 0.13, 0.12), name=f"crenel{k}")
    # the screen face (focal), flush on the front of the head, with glowing eyes and a cursor mouth
    face_y = -0.34
    m.slab(BOTDARK, rounded([(-0.26, 1.24), (0.26, 1.24), (0.26, 0.95), (-0.26, 0.95)], 1), 0.03,
           loc=(0, face_y, 0), name="screen")
    for k, x in enumerate((-0.11, 0.11)):
        m.box(GREEN, (x, face_y - 0.016, 1.13), (0.07, 0.02, 0.09 if k else 0.035), glow=True, name=f"eye{k}")
    m.box(GREEN, (0.0, face_y - 0.016, 1.02), (0.16, 0.02, 0.025), glow=True, name="mouth")
    # a front panel of studs, like the bonsho's shoulder
    for k, (x, z) in enumerate(((-0.08, 0.6), (0.0, 0.6), (0.08, 0.6), (-0.08, 0.52), (0.08, 0.52))):
        dab(m, AMBER if k == 1 else STEEL, x, z, 0.025, name=f"stud{k}")
    # antenna off-centre, a glowing bead on top
    m.tube(STEEL, [(0.12, 0.05, 1.37), (0.14, 0.05, 1.62)], 0.018, sides=6, name="antenna")
    m.ball(RED, (0.14, 0.05, 1.66), 0.05, glow=True, sides=8, name="bead")
    # flat paddle arms: the left hangs, the right is raised to wave
    left = rounded([(-0.20, 0.74), (-0.30, 0.76), (-0.40, 0.56), (-0.38, 0.40), (-0.30, 0.38), (-0.28, 0.55),
                    (-0.20, 0.62)], 1)
    right = rounded([(0.20, 0.74), (0.30, 0.78), (0.48, 0.92), (0.56, 1.06), (0.48, 1.10), (0.38, 0.95),
                     (0.20, 0.64)], 1)
    m.slab(BOTDARK, left, 0.14, node="arms", bevel=0.015, name="armL")
    m.slab(BOTDARK, right, 0.14, node="arms", bevel=0.015, name="armR")
    m.pivot("arms", (0.0, 0.0, 0.72))


# ---------------------------------------------------------------- cow: two stacked beads, a turned snout, a bell
@kit.sides(10)
def cow(m):
    prof = FOOT + [(0.25, 0.16)] + curve([
        (0.32, 0.21),                              # a pinched foot: painted hooves
        (0.49, 0.30), (0.58, 0.42), (0.53, 0.55),  # the belly: one wide, squat bead
        (0.36, 0.65), (0.21, 0.71)], 12)           # in hard to the neck
    pts = turn(m, prof, [(FOOT_TOP, LACQUER), (0.21, INK)], WHITE, name="belly")
    ring(m, pts, 0.27, PINK, w=0.014, name="udderline")
    # spots, painted, off-balance on purpose
    dab(m, INK, -0.22, 0.45, 0.15, sx=1.1, sz=0.75, name="spot1")
    dab(m, INK, 0.30, 0.36, 0.08, name="spot2")
    m.stick(INK, (1.5, 0.1, 0.46), (-1, 0, 0), 0.14, scale=(0.8, 1, 0.14), sink=0.5, name="spot3", sides=8)
    m.stick(INK, (-0.2, 1.5, 0.42), (0, -1, 0), 0.16, scale=(1, 0.8, 0.14), sink=0.5, name="spot4", sides=8)
    # the head bead (the head node), turned
    turn(m, curve([(0.22, 0.69), (0.29, 0.77), (0.32, 0.89), (0.29, 1.01), (0.19, 1.09), (0.0, 1.12)], 9),
         [], WHITE, node="head", name="head")
    dab(m, INK, 0.15, 1.01, 0.10, sx=1.0, sz=0.8, node="head", name="spot5")
    dab(m, INK, -0.11, 0.98, 0.028, node="head", name="eyeL")
    dab(m, INK, 0.11, 0.98, 0.028, node="head", name="eyeR")
    # the snout: a small turned drum pointing forward
    m.lathe(PINK, [(0.0, 0.0), (0.12, 0.0), (0.145, 0.05), (0.145, 0.11), (0.12, 0.16), (0.0, 0.17)],
            loc=(0, -0.21, 0.82), rot=(90, 0, 0), oval=(1.45, 1.0), sides=8, node="head", name="snout")
    m.stick(INK, (-0.07, -1, 0.83), (0, 1, 0), 0.028, scale=(1, 1.3, 0.3), sink=0.5, node="head", name="nostrilL",
            sides=6)
    m.stick(INK, (0.07, -1, 0.83), (0, 1, 0), 0.028, scale=(1, 1.3, 0.3), sink=0.5, node="head", name="nostrilR",
            sides=6)
    # horns are long pegs (the widest thing on her), ears are paddles; one ear droops
    m.tube(CREAM, [(-0.18, 0.0, 1.03), (-0.46, 0.0, 1.07), (-0.70, 0.0, 1.19)], [0.055, 0.045, 0.02], sides=6,
           node="head", name="hornL")
    m.tube(CREAM, [(0.18, 0.0, 1.03), (0.46, 0.0, 1.08), (0.68, 0.0, 1.22)], [0.055, 0.045, 0.02], sides=6,
           node="head", name="hornR")
    m.slab(PINK, rounded([(-0.26, 0.99), (-0.50, 1.02), (-0.54, 0.94), (-0.30, 0.92)], 1), 0.04,
           loc=(0, 0.04, 0), node="head", name="earL")
    m.slab(PINK, rounded([(0.26, 0.97), (0.46, 0.88), (0.50, 0.80), (0.30, 0.88)], 1), 0.04,
           loc=(0, 0.04, 0), node="head", name="earR")
    m.pivot("head", (0.0, 0.0, 0.72))
    # the cow bell: a little bonsho on a red collar
    ring(m, pts, 0.68, RED, w=0.02, proud=0.012, name="collar")
    m.lathe(AMBER, [(0.0, -0.13), (0.085, -0.13), (0.075, -0.10), (0.06, -0.02), (0.045, 0.0), (0.0, 0.0)],
            loc=(0, -0.27, 0.665), sides=8, name="bell")
    # the tail: a tube down the back with an ink tuft
    m.tube(WHITE, [(0.0, 0.46, 0.50), (0.12, 0.58, 0.42), (0.18, 0.60, 0.24)], [0.035, 0.03, 0.025], sides=6,
           node="tail", name="tail")
    m.ball(INK, (0.18, 0.60, 0.21), 0.055, sides=6, node="tail", name="tuft")
    m.pivot("tail", (0.0, 0.46, 0.50))



# ================================================================ variants (round 7)
def _scythe(m, shaft_x, hand, flip=False):
    """The scythe: a shaft and a crescent blade over the crown; flip sends the blade the other way."""
    f = -1 if flip else 1
    m.tube(WOOD, [(shaft_x, -0.08, 0.18), (shaft_x, -0.08, 2.02)], 0.026, sides=6, node="scythe", name="shaft")
    sx = lambda pts, dz=0.0: [(shaft_x + f * (x - 0.47), z + dz) for x, z in pts]
    blade = rounded(sx([(0.50, 2.02), (0.30, 2.08), (0.0, 2.06), (-0.30, 1.96), (-0.50, 1.78),
                        (-0.20, 1.90), (0.10, 1.95), (0.46, 1.93)], 0.04), 2)
    m.slab(STEEL, blade, 0.03, loc=(0, -0.08, 0), node="scythe", name="blade")
    m.slab(WHITE, rounded(sx([(-0.48, 1.79), (-0.20, 1.91), (0.10, 1.955), (0.30, 1.955), (0.10, 1.97),
                              (-0.22, 1.93)], 0.04), 1), 0.034, loc=(0, -0.08, 0), node="scythe", glow=True, name="edge")
    m.pivot("scythe", hand)


@kit.sides(10)
def reaper__b(m):
    """The hourglass: the robe pinches to a waist between two bulbs, time running out; the scythe in the left hand."""
    prof = FOOT + [(0.36, 0.13)] + curve([
        (0.38, 0.18), (0.31, 0.40), (0.17, 0.66), (0.11, 0.80),   # the lower bulb pinches to the neck of the glass
        (0.16, 0.93), (0.28, 1.07), (0.30, 1.16),                 # the upper bulb: a cape over the shoulders
        (0.24, 1.27), (0.20, 1.37), (0.20, 1.47), (0.165, 1.53)], 16) + [
        (0.18, 1.56), (0.20, 1.60), (0.30, 1.64), (0.30, 1.69), (0.26, 1.72), (0.0, 1.73)]
    pts = turn(m, prof, [(FOOT_TOP, LACQUER), (0.20, VIOLET), (0.62, ROBE), (0.80, AMBER), (1.53, ROBE), (1.60, INK)],
               ROBE, name="robe")
    ring(m, pts, 0.26, AMBER, name="hemline")
    ring(m, pts, 0.86, AMBER, w=0.012, name="waist")
    ring(m, pts, 1.565, AMBER, w=0.012, name="capband")
    dab(m, BONE, 0.0, 1.38, 0.12, sx=0.85, sz=1.1, name="face")
    dab(m, HOLLOW, -0.05, 1.41, 0.034, sz=1.2, name="sockL", y=-0.5)
    dab(m, HOLLOW, 0.05, 1.41, 0.034, sz=1.2, name="sockR", y=-0.5)
    dab(m, AMBER, -0.05, 1.41, 0.015, glow=True, name="eyeL", y=-0.5)
    dab(m, AMBER, 0.05, 1.41, 0.015, glow=True, name="eyeR", y=-0.5)
    m.slab(INK, rounded([(-0.17, 1.55), (0.17, 1.55), (0.12, 1.505), (-0.12, 1.505)], 1), 0.16,
           loc=(0, -0.2, 0), rot=(-12, 0, 0), about=(0, -0.2, 1.53), name="peak")
    dab(m, AMBER, 0.0, 1.665, 0.03, glow=True, name="badge", y=-0.8)
    for k, z in enumerate((1.10, 0.98)):
        dab(m, AMBER, 0.0, z, 0.026, name=f"clasp{k}")
    hand = (-0.42, -0.08, 1.04)
    m.tube(ROBE, [(-0.18, -0.02, 1.12), (-0.32, -0.06, 1.06), (-0.38, -0.08, 1.04)], [0.065, 0.06, 0.055], name="arm")
    m.ball(BONE, hand, 0.06, sides=6, name="hand")
    _scythe(m, -0.42, hand, flip=True)


@kit.sides(10)
def nan__b(m):
    """The kokeshi: no arms, a plain column wound in yarn stripes under a big round head; her knitting needles are
    the hairpins crossed through her bun."""
    prof = FOOT + [(0.24, 0.13)] + curve([
        (0.26, 0.18), (0.25, 0.50), (0.24, 0.80),                 # the straight kokeshi column
        (0.20, 0.88), (0.13, 0.92)], 8) + curve([                 # a turned shoulder into the head
        (0.13, 0.92), (0.27, 0.97), (0.34, 1.12), (0.33, 1.30),   # the big round head (wider than the body)
        (0.22, 1.46), (0.08, 1.51)], 10)[1:] + curve([
        (0.08, 1.51), (0.14, 1.55), (0.15, 1.62), (0.10, 1.69), (0.0, 1.71)], 6)[1:]   # the topknot
    bands = [(FOOT_TOP, LACQUER)]
    for k, z in enumerate((0.22, 0.30, 0.38, 0.46, 0.54, 0.62, 0.70, 0.78)):
        bands.append((z, RED if k % 2 == 0 else PINK))   # the yarn wound round her, red and pink turns
    bands += [(0.90, PINK), (1.28, SKIN)]
    pts = turn(m, prof, bands, HAIR, name="doll")
    ring(m, pts, 0.86, YELLOW, w=0.014, name="collar")
    dab(m, HAIR, 0.0, 1.30, 0.13, sx=1.3, sz=0.45, name="fringe", y=-0.7)
    dab(m, BLUE, -0.09, 1.17, 0.048, glow=True, name="lensL", y=-0.7)
    dab(m, BLUE, 0.09, 1.17, 0.048, glow=True, name="lensR", y=-0.7)
    dab(m, INK, -0.09, 1.17, 0.03, sx=1.4, sz=0.35, name="eyeL", y=-0.7)
    dab(m, INK, 0.09, 1.17, 0.03, sx=1.4, sz=0.35, name="eyeR", y=-0.7)
    dab(m, BLUSH, -0.17, 1.08, 0.035, name="blushL", y=-0.7)
    dab(m, BLUSH, 0.17, 1.08, 0.035, name="blushR", y=-0.7)
    dab(m, RED, 0.0, 1.05, 0.02, sx=1.3, sz=0.6, name="mouth", y=-0.7)
    # knitting (focal): two long needles through the topknot in an X, a swatch hanging off them
    m.tube(STEEL, [(-0.42, -0.02, 1.42), (0.30, -0.02, 1.86)], 0.024, sides=6, node="knit", name="needle1")
    m.tube(STEEL, [(0.44, -0.04, 1.40), (-0.26, -0.04, 1.86)], 0.024, sides=6, node="knit", name="needle2")
    m.ball(AMBER, (0.30, -0.02, 1.86), 0.045, sides=6, node="knit", name="knob1")
    m.ball(AMBER, (-0.26, -0.04, 1.86), 0.045, sides=6, node="knit", name="knob2")
    sw = rounded([(0.20, 1.60), (0.40, 1.48), (0.46, 1.30), (0.34, 1.26), (0.26, 1.40), (0.14, 1.52)], 1)
    m.slab(GREEN, sw, 0.04, loc=(0, -0.03, 0), node="knit", name="swatch")
    m.pivot("knit", (0.0, -0.03, 1.62))
    # the yarn runs from the swatch down to the wound body
    m.tube(RED, [(0.38, -0.05, 1.30), (0.38, -0.14, 1.00), (0.14, -0.17, 0.76)], 0.02, sides=5, name="strand")


@kit.sides(4)
def bot__b(m):
    """The television: one square-turned profile, flattened front to back, a thin stem under a wide screen head,
    rabbit-ear antennas."""
    hw = 1 / 0.7071
    ov = (1.0, 0.62)
    m.lathe(LACQUER, FOOT + [(0.0, 0.12)], sides=10, name="foot")
    prof = [(0.26 * hw, 0.10), (0.24 * hw, 0.14), (0.12 * hw, 0.24),   # a turned plinth narrows into the stem
            (0.11 * hw, 0.58), (0.17 * hw, 0.64), (0.11 * hw, 0.70),   # a knuckle on the stem
            (0.44 * hw, 0.76), (0.47 * hw, 0.82),                      # the screen head flares wide
            (0.47 * hw, 1.26), (0.43 * hw, 1.32), (0.0, 1.33)]
    pts = turn(m, prof, [(0.20, BOTDARK), (0.61, BOT), (0.68, AMBER), (0.80, BOTDARK)], BOT, twist=45, oval=ov,
               name="tv")
    ring(m, pts, 0.40, BOTDARK, w=0.02, twist=45, oval=ov, name="belt")
    fy = -0.47 * 0.62
    m.slab(BOTDARK, rounded([(-0.36, 1.22), (0.26, 1.22), (0.26, 0.86), (-0.36, 0.86)], 1), 0.03,
           loc=(0, fy, 0), name="screen")
    for k, x in enumerate((-0.17, 0.03)):
        m.box(GREEN, (x, fy - 0.016, 1.08), (0.08, 0.02, 0.10 if k else 0.04), glow=True, name=f"eye{k}")
    m.box(GREEN, (-0.07, fy - 0.016, 0.95), (0.22, 0.02, 0.025), glow=True, name="mouth")
    for k, z in enumerate((1.14, 1.02, 0.90)):   # the dial column beside the screen
        dab(m, AMBER if k == 0 else STEEL, 0.37, z, 0.035, name=f"knob{k}")
    m.tube(STEEL, [(-0.04, 0.0, 1.32), (-0.40, 0.0, 1.78)], 0.018, sides=6, name="earL")
    m.tube(STEEL, [(0.04, 0.0, 1.32), (0.24, 0.0, 1.66)], 0.018, sides=6, name="earR")
    m.ball(RED, (-0.40, 0.0, 1.78), 0.05, glow=True, sides=8, name="bead")
    m.ball(STEEL, (0.24, 0.0, 1.66), 0.035, sides=6, name="tip")
    left = rounded([(-0.07, 0.52), (-0.07, 0.42), (-0.30, 0.22), (-0.40, 0.24), (-0.32, 0.36)], 1)
    right = rounded([(0.07, 0.42), (0.07, 0.52), (0.36, 0.60), (0.50, 0.70), (0.52, 0.60), (0.38, 0.48)], 1)
    m.slab(BOTDARK, left, 0.12, node="arms", bevel=0.015, name="armL")
    m.slab(BOTDARK, right, 0.12, node="arms", bevel=0.015, name="armR")
    m.pivot("arms", (0.0, 0.0, 0.47))


@kit.sides(10)
def cow__b(m):
    """The milk churn: a tall turned churn painted as a cow, hooped like a pail, her head the churn's lid with
    lyre horns."""
    prof = FOOT + [(0.30, 0.13)] + curve([
        (0.32, 0.18), (0.37, 0.30), (0.38, 0.58), (0.35, 0.78),    # the churn's straight barrel
        (0.25, 0.92), (0.16, 1.00), (0.14, 1.08)], 13)             # the shoulder into the churn's neck
    pts = turn(m, prof, [(FOOT_TOP, LACQUER), (0.20, INK)], WHITE, name="churn")
    ring(m, pts, 0.30, STEEL, w=0.02, name="hoop1")
    ring(m, pts, 0.74, STEEL, w=0.02, name="hoop2")
    ring(m, pts, 0.50, PINK, w=0.012, name="udderline")
    dab(m, INK, -0.17, 0.56, 0.13, sx=0.9, sz=1.1, name="spot1")
    dab(m, INK, 0.20, 0.40, 0.08, name="spot2")
    m.stick(INK, (1.5, 0.05, 0.60), (-1, 0, 0), 0.13, scale=(1, 0.8, 0.14), sink=0.5, name="spot3", sides=6)
    m.stick(INK, (0.1, 1.5, 0.46), (0, -1, 0), 0.14, scale=(0.8, 1, 0.14), sink=0.5, name="spot4", sides=6)
    # the lid is her head
    turn(m, curve([(0.15, 1.05), (0.24, 1.11), (0.27, 1.21), (0.24, 1.31), (0.14, 1.37), (0.0, 1.39)], 8),
         [], WHITE, node="head", name="head")
    dab(m, INK, -0.13, 1.28, 0.08, sx=1.0, sz=0.8, node="head", name="spot5")
    dab(m, INK, -0.09, 1.24, 0.026, node="head", name="eyeL")
    dab(m, INK, 0.09, 1.24, 0.026, node="head", name="eyeR")
    m.lathe(PINK, [(0.0, 0.0), (0.10, 0.0), (0.12, 0.05), (0.12, 0.10), (0.10, 0.14), (0.0, 0.15)],
            loc=(0, -0.17, 1.14), rot=(90, 0, 0), oval=(1.4, 1.0), sides=8, node="head", name="snout")
    m.stick(INK, (-0.06, -1, 1.15), (0, 1, 0), 0.025, scale=(1, 1.3, 1), node="head", name="nostrilL", sides=6, disc=True)
    m.stick(INK, (0.06, -1, 1.15), (0, 1, 0), 0.025, scale=(1, 1.3, 1), node="head", name="nostrilR", sides=6, disc=True)
    # lyre horns: up and curling in; ears flat paddles
    m.tube(CREAM, [(-0.14, 0.0, 1.30), (-0.32, 0.0, 1.46), (-0.34, 0.0, 1.62), (-0.24, 0.0, 1.72)],
           [0.05, 0.042, 0.032, 0.016], sides=6, node="head", name="hornL")
    m.tube(CREAM, [(0.14, 0.0, 1.30), (0.30, 0.0, 1.44), (0.33, 0.0, 1.58), (0.25, 0.0, 1.66)],
           [0.05, 0.042, 0.032, 0.016], sides=6, node="head", name="hornR")
    m.slab(PINK, rounded([(-0.20, 1.24), (-0.42, 1.30), (-0.46, 1.22), (-0.24, 1.18)], 1), 0.04,
           loc=(0, 0.03, 0), node="head", name="earL")
    m.slab(PINK, rounded([(0.20, 1.22), (0.40, 1.14), (0.44, 1.06), (0.24, 1.14)], 1), 0.04,
           loc=(0, 0.03, 0), node="head", name="earR")
    m.pivot("head", (0.0, 0.0, 1.06))
    ring(m, pts, 1.02, RED, w=0.02, proud=0.012, name="collar")
    m.lathe(AMBER, [(0.0, -0.13), (0.085, -0.13), (0.075, -0.10), (0.06, -0.02), (0.045, 0.0), (0.0, 0.0)],
            loc=(0, -0.19, 1.00), sides=8, name="bell")
    m.tube(WHITE, [(0.0, 0.34, 0.62), (0.12, 0.46, 0.54), (0.18, 0.48, 0.34)], [0.035, 0.03, 0.025], sides=6,
           node="tail", name="tail")
    m.ball(INK, (0.18, 0.48, 0.31), 0.055, sides=6, node="tail", name="tuft")
    m.pivot("tail", (0.0, 0.34, 0.62))


kit.run("turned", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Turned and painted: one lathe profile per resident, painted in bands, on a shared turned foot")
