"""Folded paper (round 7): residents folded from paper, like origami and papercraft (refs/paper/).

Every form is flat planes meeting at crisp creases: panels (a folded sheet: flat polygons sharing edges, each given
a paper's thickness), lathes of 3-4 sides, carves from angular outlines, and an accordion pleat (a star-section
lathe). Faces and markings are printed or folded on, never sculpted. Everything is flat-shaded so each crease is a
value break, as on a real fold. At most one round-ish part per character, and none of them is a sphere.

Cast constant: crease-and-plane construction, and a colour-change fold: somewhere on every resident a flap is turned
back and shows the paper's other side (the reaper's white lapels, Nan's white collar, the bot's white glue tabs,
the cow's spots, which are the black back of her sheet showing at turned-down corners).
Varies: the fold pattern. reaper = crane (wing points, a reverse-folded tip); nan = pleat (accordion skirt);
bot = box (a scored papercraft box with tabs); cow = tent (one card folded along the spine, legs cut from it).
"""
import math
import os
import sys

import bmesh
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

PAPER = "#f3ede0"      # the white back of the paper: the colour-change flaps
INDIGO = "#2b3152"     # the reaper's kami
CAPINK = "#1b1d2b"
KRAFT = "#b0844f"      # brown kraft paper: shafts, the bot's box
RED_P = "#c23b3d"      # crane-red washi
SKIRT = "#2f4d84"      # indigo washi for Nan's pleats
YARN = "#e9b23e"
COWP = "#ede4d0"
SPOT = "#1c1b22"
FOIL = "#c7ccd6"


# ---------------------------------------------------------------- paper builders (made from the kit's parts)
def _normal(P):
    n = Vector((0.0, 0.0, 0.0))
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]
        n.x += (a.y - b.y) * (a.z + b.z); n.y += (a.z - b.z) * (a.x + b.x); n.z += (a.x - b.x) * (a.y + b.y)
    return n.normalized()


def panels(m, c, polys, t=0.014, node="body", glow=False, name="panel"):
    """A folded sheet: flat 3D polygons (each planar) that share their crease edges, each thickened to t."""
    bm = bmesh.new()
    for poly in polys:
        P = [Vector(p) for p in poly]
        nrm = _normal(P)
        f = [bm.verts.new(p - nrm * t / 2) for p in P]
        b = [bm.verts.new(p + nrm * t / 2) for p in P]
        bm.faces.new(f); bm.faces.new(list(reversed(b)))
        k = len(P)
        for i in range(k):
            bm.faces.new((f[i], f[(i + 1) % k], b[(i + 1) % k], b[i]))
    o = m._obj(bm, f"{m.id}-{name}")
    return m._done(o, c, node, glow, False)


def pleat(m, c, profile, n=9, inner=0.84, twist=0.0, oval=(1.0, 1.0), loc=(0, 0, 0), hem=None, node="body",
          name="pleat", bellows=None):
    """An accordion: a lathe whose section is a star of n folds (outer radius r, inner r*inner).
    hem(k) lifts the bottom ring's k-th vertex (an uneven, hand-folded hem)."""
    bm = bmesh.new()
    rings = []
    for j, (r, z) in enumerate(profile):
        ring = []
        for k in range(2 * n):
            a = math.pi * k / n + math.radians(twist)
            rr = r * (1.0 if k % 2 == 0 else inner)
            zz = z + (hem(k) if (hem and j == 0) else 0.0)
            ring.append(Vector((math.cos(a) * rr * oval[0] + loc[0], math.sin(a) * rr * oval[1] + loc[1], zz + loc[2])))
        rings.append(ring)
    m._rings(bm, rings, cap0=True, cap1=profile[-1][0] > 1e-3)
    o = m._obj(bm, f"{m.id}-{name}")
    return m._done(o, c, node, False, False)


def tri_fan(pts_top, pts_bot):
    """Triangles between two polylines (a strip of creased facets)."""
    out = []
    for i in range(len(pts_top) - 1):
        out.append([pts_top[i], pts_top[i + 1], pts_bot[i]])
        out.append([pts_top[i + 1], pts_bot[i + 1], pts_bot[i]])
    return out


def wing(sx, root_hi, root_mid, root_lo, tip):
    """A crane wing: two facets meeting at a ridge from root_mid to the tip (the crease faces the viewer)."""
    f = lambda p: (sx * p[0], p[1], p[2])
    return [[f(root_hi), f(tip), f(root_mid)], [f(root_mid), f(tip), f(root_lo)]]


def blade(m, y, spine, fold, edge, node="scythe"):
    """A scythe blade folded down its middle: three polylines of (x, z) from the shaft to a cut (blunt) tip, the
    spine and the edge set back, the fold forward, so the crease faces the viewer. Foil above it, white below."""
    S = [(x, y + 0.03, z) for x, z in spine]
    F = [(x, y - 0.03, z) for x, z in fold]
    E = [(x, y + 0.03, z) for x, z in edge]
    panels(m, FOIL, tri_fan(S, F), t=0.014, node=node, name="bladeU")
    panels(m, PAPER, tri_fan(F, E), t=0.014, node=node, name="bladeL")


# ---------------------------------------------------------------- reaper: the crane
@kit.flat
@kit.sides(4)
def reaper(m):
    # robe: a diamond-section bell, a crease (not a face) to the viewer, turned a little off true
    m.lathe(INDIGO, [(0.44, 0), (0.40, 0.1), (0.24, 0.7), (0.15, 1.02)], oval=(1, 0.75), rot=(0, 0, 7), name="robe")
    # crane wings from the shoulders: the right raised like the crane's, the left let down (an imperfect fold)
    panels(m, INDIGO, wing(1, (0.06, -0.02, 1.0), (0.1, -0.05, 0.86), (0.07, 0.03, 0.74), (0.62, 0.1, 1.3)), name="wingR")
    panels(m, INDIGO, wing(-1, (0.06, -0.02, 1.0), (0.1, -0.05, 0.86), (0.07, 0.03, 0.74), (0.6, 0.1, 0.62)), name="wingL")
    # hood: a square frustum, a flat face forward
    m.lathe(INDIGO, [(0.17, 0.96), (0.23, 1.12), (0.2, 1.32), (0.14, 1.44)], twist=45, oval=(1, 0.95), name="hood")
    # the face: a dark folded-in flap, framed by two lapels turned back to show the white side
    hf = lambda x, z: (x, -0.152 - 0.02, z)
    panels(m, HOLLOW, [[hf(-0.09, 1.32), hf(0.09, 1.32), hf(0.07, 1.12), hf(0.0, 1.02), hf(-0.07, 1.12)]], name="face")
    panels(m, PAPER, [[hf(-0.09, 1.32), (-0.15, -0.16, 1.3), (-0.15, -0.155, 1.06), hf(0.0, 1.02), hf(-0.07, 1.12)]], name="lapelL")
    panels(m, PAPER, [[hf(0.09, 1.32), hf(0.07, 1.12), hf(0.0, 1.02), (0.15, -0.155, 1.06), (0.15, -0.16, 1.3)]], name="lapelR")
    for x, z, w in ((-0.04, 1.22, 0.035), (0.045, 1.235, 0.03)):
        panels(m, AMBER, [[(x - w, -0.185, z), (x, -0.185, z + 0.018), (x + w, -0.185, z), (x, -0.185, z - 0.012)]],
               t=0.01, glow=True, name="eye")
    # chauffeur cap folded from a square: a flaring crown cocked to one side, an amber band, a visor flap tipped down
    m.lathe(CAPINK, [(0.13, 1.4), (0.2, 1.46), (0.29, 1.55), (0.27, 1.59), (0.0, 1.595)], twist=45,
            rot=(0, -8, 0), about=(0, 0, 1.42), name="crown")
    m.lathe(AMBER, [(0.175, 1.43), (0.23, 1.49)], twist=45, rot=(0, -8, 0), about=(0, 0, 1.42), name="band")
    m.slab(CAPINK, [(-0.17, 0), (0.17, 0), (0.12, 0.15), (-0.12, 0.15)], 0.04, loc=(0, -0.1, 1.43), rot=(105, 0, 0),
           name="visor")
    # the arm out to the hand on the scythe
    m.tube(INDIGO, [(0.1, -0.02, 0.98), (0.28, -0.14, 0.88), (0.42, -0.24, 0.84)], [0.07, 0.06, 0.05], name="arm")
    m.box(BONE, (0.445, -0.25, 0.84), (0.08, 0.08, 0.08), rot=(0, 0, 30), name="hand")
    # scythe: a square rolled-kraft shaft, and a blade folded down its middle (foil above the crease, white below)
    y = -0.25
    m.tube(KRAFT, [(0.45, y, 0.04), (0.45, y, 1.92)], 0.022, node="scythe", name="shaft")
    blade(m, y, [(0.5, 1.96), (0.0, 1.88), (-0.44, 1.56)], [(0.45, 1.87), (0.0, 1.79), (-0.46, 1.52)],
          [(0.44, 1.77), (0.02, 1.71), (-0.47, 1.48)])
    m.pivot("scythe", (0.445, -0.25, 0.84))


@kit.flat
@kit.sides(3)
def reaper__b(m):
    # the waterbomb: one tall three-sided pyramid cloak, a flat face forward, the hood is its apex
    prof = [(0.62, 0.0), (0.56, 0.1), (0.1, 1.42), (0.0, 1.56)]
    m.lathe(INDIGO, prof, twist=90, name="cloak")

    def front(x, z, out=0.012):  # a point on the cloak's front face (y = -r/2 for a triangle section)
        r = 0.56 + (0.1 - 0.56) * (z - 0.1) / 1.32
        return (x, -0.5 * r - out, z)
    # the waterbomb's flap turned down at the chest shows the white side, one corner folded shorter
    panels(m, PAPER, [[front(-0.2, 0.98, 0.005), front(0.2, 0.98, 0.005), front(0.02, 0.66, 0.005), front(-0.16, 0.76, 0.005)]],
           name="flap")
    panels(m, HOLLOW, [[front(-0.08, 1.24, 0.006), front(0.08, 1.24, 0.006), front(0.0, 1.04, 0.006)]], name="face")
    for x, z in ((-0.03, 1.17), (0.035, 1.16)):
        panels(m, AMBER, [[front(x - 0.026, z, 0.014), front(x, z + 0.014, 0.014), front(x + 0.026, z, 0.014),
                           front(x, z - 0.01, 0.014)]], t=0.01, glow=True, name="eye")
    # cap perched on the apex, cocked the other way
    m.lathe(CAPINK, [(0.1, 1.38), (0.16, 1.44), (0.24, 1.52), (0.22, 1.56), (0.0, 1.565)], sides=4, twist=45,
            rot=(0, 10, 0), about=(0, 0, 1.4), name="crown")
    m.lathe(AMBER, [(0.13, 1.405), (0.185, 1.465)], sides=4, twist=45, rot=(0, 10, 0), about=(0, 0, 1.4), name="band")
    m.slab(CAPINK, [(-0.14, 0), (0.14, 0), (0.1, 0.13), (-0.1, 0.13)], 0.04, loc=(0, -0.06, 1.4), rot=(105, 0, 0),
           name="visor")
    # one sleeve flap from the left side to the scythe hand (held on the left this time)
    m.tube(INDIGO, [(-0.22, -0.05, 0.8), (-0.4, -0.2, 0.74), (-0.5, -0.3, 0.76)], [0.07, 0.06, 0.05], sides=4, name="arm")
    m.box(BONE, (-0.52, -0.31, 0.76), (0.08, 0.08, 0.08), rot=(0, 0, -20), name="hand")
    # a great folded blade sweeping over the apex, longer than the first reaper's
    y = -0.31
    m.tube(KRAFT, [(-0.52, y, 0.04), (-0.52, y, 1.86)], 0.022, sides=4, node="scythe", name="shaft")
    blade(m, y, [(-0.58, 1.9), (0.0, 1.9), (0.64, 1.47)], [(-0.52, 1.8), (0.02, 1.8), (0.66, 1.43)],
          [(-0.5, 1.7), (0.04, 1.71), (0.67, 1.39)])
    m.pivot("scythe", (-0.52, -0.31, 0.76))


# ---------------------------------------------------------------- nan: the pleat
@kit.flat
@kit.sides(4)
def nan(m):
    # an accordion-pleated skirt; the hem steps where a few pleats were folded short
    m_hem = lambda k: (0.035 if k in (3, 4, 11) else 0.0)
    pleat(m, SKIRT, [(0.46, 0.0), (0.42, 0.1), (0.23, 0.62)], n=9, inner=0.82, twist=7, hem=m_hem, name="skirt")
    # the kimono body, an obi band, and square hanging sleeves (the kimono's T)
    m.lathe(RED_P, [(0.225, 0.58), (0.2, 0.82), (0.12, 0.9)], twist=45, name="bodice")
    m.lathe(YARN, [(0.235, 0.57), (0.225, 0.67)], twist=45, name="obi")
    for s in (-1, 1):
        lo = 0.44 if s > 0 else 0.4  # one sleeve hangs lower
        m.carve(RED_P, [(s * 0.12, 0.88), (s * 0.44, 0.84), (s * 0.46, lo + 0.04), (s * 0.32, lo), (s * 0.14, 0.6)],
                [(0.06, 0.9), (-0.08, 0.88), (-0.3, 0.6), (-0.22, 0.5), (0.08, 0.66)], name=f"sleeve{s}")
    # the collar folded over in the paper's white side: a V on the chest
    bf = lambda x, z: (x, -0.2 * 0.707 + (z - 0.6) * 0.11 - 0.012, z)
    panels(m, PAPER, [[bf(-0.13, 0.84), bf(-0.07, 0.86), bf(0.02, 0.66), bf(-0.02, 0.62)]], name="collarL")
    panels(m, PAPER, [[bf(0.13, 0.84), bf(0.07, 0.86), bf(0.0, 0.7), bf(0.03, 0.64)]], name="collarR")
    # head: a cut block (hexagon front, wedge side), a folded white hair cap and a diamond bun set off-centre
    m.carve(SKIN, [(-0.12, 0.88), (0.12, 0.88), (0.15, 1.01), (0.12, 1.15), (-0.12, 1.15), (-0.15, 1.01)],
            [(-0.11, 0.88), (0.1, 0.88), (0.13, 1.02), (0.1, 1.15), (-0.12, 1.15)], name="head")
    m.lathe(HAIR, [(0.15, 1.08), (0.18, 1.14), (0.12, 1.25), (0.0, 1.27)], twist=45, oval=(1.0, 0.92), name="hair")
    m.lathe(HAIR, [(0.0, 1.18), (0.1, 1.3), (0.0, 1.43)], twist=20, loc=(0.05, 0.06, 0), name="bun")
    for x in (-0.055, 0.06):
        m.slab(INK, [(x - 0.03, 1.03), (x + 0.03, 1.03), (x, 1.01)], 0.01, loc=(0, -0.118, 0), name="eye")
    # hands and the knitting: two square needles crossing in an X past her outline, a swatch with a zigzag edge
    for s in (-1, 1):
        m.box(SKIN, (s * 0.1, -0.33, 0.62), (0.07, 0.07, 0.07), rot=(0, 0, 45), name="hand")
        m.tube(RED_P, [(s * 0.2, -0.16, 0.66), (s * 0.12, -0.31, 0.62)], 0.05, name="cuff")
    m.tube(STEEL, [(0.08, -0.36, 0.5), (-0.46, -0.36, 0.98)], 0.018, sides=4, node="knit", name="needleL")
    m.tube(STEEL, [(-0.08, -0.38, 0.5), (0.48, -0.38, 0.95)], 0.018, sides=4, node="knit", name="needleR")
    m.slab(YARN, [(-0.13, 0.66), (0.13, 0.66), (0.13, 0.5), (0.065, 0.44), (0.0, 0.5), (-0.065, 0.44), (-0.13, 0.5)],
           0.03, loc=(0, -0.37, 0), node="knit", name="swatch")
    # the yarn ball: a folded waterbomb balloon (her one round-ish part, still all facets) and its strand
    m.lathe(YARN, [(0.0, 0.0), (0.13, 0.05), (0.17, 0.17), (0.12, 0.3), (0.0, 0.33)], sides=5, twist=10,
            loc=(-0.44, -0.3, 0), name="yarnball")
    m.tube(YARN, [(-0.06, -0.38, 0.45), (-0.2, -0.42, 0.24), (-0.34, -0.36, 0.22)], 0.016, sides=4, name="strand")
    m.pivot("knit", (0.0, -0.37, 0.6))


@kit.flat
@kit.sides(4)
def nan__b(m):
    # the paper lantern: a body of horizontal accordion folds, wide in the middle, zigzag sides
    prof = []
    for i, (r, z) in enumerate([(0.2, 0.0), (0.3, 0.1), (0.36, 0.2), (0.4, 0.3), (0.4, 0.4), (0.37, 0.5),
                                (0.32, 0.6), (0.24, 0.7), (0.18, 0.78)]):
        prof.append((r, z))
        if i < 8:
            prof.append((r * 0.8 + 0.02, z + 0.05))
    m.lathe(SKIRT, prof, sides=6, twist=10, name="lantern")
    # a white shawl: two flaps folded over the shoulders, one longer
    panels(m, PAPER, [[(-0.02, -0.17, 0.8), (-0.3, -0.2, 0.62), (-0.18, -0.3, 0.48)],
                      [(-0.02, -0.17, 0.8), (-0.18, -0.3, 0.48), (0.0, -0.24, 0.6)]], name="shawlL")
    panels(m, PAPER, [[(0.02, -0.17, 0.8), (0.24, -0.26, 0.56), (0.3, -0.2, 0.66)]], name="shawlR")
    m.lathe(RED_P, [(0.19, 0.76), (0.14, 0.84)], sides=6, twist=10, name="collar")
    m.carve(SKIN, [(-0.11, 0.82), (0.11, 0.82), (0.14, 0.94), (0.11, 1.08), (-0.11, 1.08), (-0.14, 0.94)],
            [(-0.1, 0.82), (0.09, 0.82), (0.12, 0.95), (0.09, 1.08), (-0.11, 1.08)], name="head")
    m.lathe(HAIR, [(0.14, 1.01), (0.17, 1.07), (0.11, 1.17), (0.0, 1.19)], twist=45, name="hair")
    # a tall folded bun leaning back: two stacked diamonds
    m.lathe(HAIR, [(0.0, 1.12), (0.08, 1.22), (0.04, 1.27), (0.08, 1.32), (0.0, 1.44)], twist=0, loc=(-0.03, 0.07, 0),
            rot=(-12, 0, 0), about=(0, 0.07, 1.15), name="bun")
    for x in (-0.05, 0.055):
        m.slab(INK, [(x - 0.028, 0.96), (x + 0.028, 0.96), (x, 0.94)], 0.01, loc=(0, -0.108, 0), name="eye")
    # arms folded in to the chest; the needles rise from her hands in a tall V past her head
    m.tube(RED_P, [(-0.26, -0.05, 0.62), (-0.32, -0.24, 0.56), (-0.13, -0.37, 0.62)], [0.055, 0.05, 0.045], name="armL")
    m.tube(RED_P, [(0.26, -0.05, 0.62), (0.33, -0.23, 0.55), (0.13, -0.38, 0.6)], [0.055, 0.05, 0.045], name="armR")
    m.tube(STEEL, [(-0.12, -0.38, 0.58), (-0.44, -0.38, 1.36)], 0.018, sides=4, node="knit", name="needleL")
    m.tube(STEEL, [(0.12, -0.39, 0.56), (0.4, -0.39, 1.4)], 0.018, sides=4, node="knit", name="needleR")
    m.slab(YARN, [(-0.18, 0.68), (0.18, 0.68), (0.18, 0.54), (0.09, 0.48), (0.0, 0.54), (-0.09, 0.48), (-0.18, 0.54)],
           0.03, loc=(0, -0.38, 0), node="knit", name="swatch")
    m.lathe(YARN, [(0.0, 0.0), (0.12, 0.05), (0.15, 0.15), (0.11, 0.27), (0.0, 0.3)], sides=5, loc=(0.42, -0.2, 0),
            name="yarnball")
    m.tube(YARN, [(0.09, -0.39, 0.5), (0.3, -0.37, 0.32), (0.4, -0.3, 0.24)], 0.016, sides=4, name="strand")
    m.pivot("knit", (0.0, -0.38, 0.6))


# ---------------------------------------------------------------- bot: the box
@kit.flat
@kit.sides(4)
def bot(m):
    # a scored papercraft box on two folded feet
    for s in (-1, 1):
        m.carve(KRAFT, [(s * 0.06, 0.0), (s * 0.26, 0.0), (s * 0.22, 0.16), (s * 0.08, 0.16)],
                [(-0.2, 0.0), (0.12, 0.0), (0.1, 0.16), (-0.1, 0.16)], name="foot")
    m.carve(KRAFT, [(-0.22, 0.14), (0.22, 0.14), (0.25, 0.74), (-0.25, 0.74)],
            [(-0.17, 0.14), (0.15, 0.14), (0.17, 0.74), (-0.19, 0.74)], name="body")
    # head: a bigger box, knocked a little askew
    m.carve(CREAM, [(-0.34, 0.74), (0.34, 0.74), (0.34, 1.3), (-0.34, 1.3)],
            [(-0.24, 0.74), (0.24, 0.74), (0.24, 1.3), (-0.24, 1.3)], rot=(0, 3, 0), about=(0, 0, 0.74), name="head")
    # glue tabs left unglued: white trapezoids sticking out of the head's edges (the paper's back shows)
    def hr(x, y, z, a=math.radians(3)):  # a point on the head, which is turned 3 degrees about the neck
        return (x * math.cos(a) + (z - 0.74) * math.sin(a), y, -x * math.sin(a) + (z - 0.74) * math.cos(a) + 0.74)
    panels(m, PAPER, [[hr(-0.12, -0.235, 1.3), hr(0.24, -0.235, 1.3), hr(0.2, -0.33, 1.4), hr(-0.07, -0.33, 1.4)]],
           t=0.03, name="tabTop")
    panels(m, PAPER, [[(0.23, -0.17, 0.3), (0.245, -0.18, 0.6), (0.34, -0.27, 0.55), (0.33, -0.26, 0.35)]], t=0.03,
           name="tabSide")
    # the face is printed on, not modelled: a dark screen with a glowing face
    sy = -0.255
    m.slab(INK, [(-0.27, 0.82), (0.27, 0.82), (0.27, 1.22), (-0.27, 1.22)], 0.02, loc=(0, sy + 0.005, 0),
           rot=(0, 3, 0), about=(0, 0, 0.74), name="screen")
    for x, h in ((-0.12, 0.1), (0.13, 0.07)):
        m.slab(GREEN, [(x - 0.035, 1.04), (x + 0.035, 1.04), (x + 0.035, 1.04 + h), (x - 0.035, 1.04 + h)], 0.01,
               loc=(0, sy - 0.006, 0), rot=(0, 3, 0), about=(0, 0, 0.74), glow=True, name="eye")
    m.slab(GREEN, [(-0.12, 0.93), (0.12, 0.93), (0.0, 0.88)], 0.01, loc=(0, sy - 0.006, 0), rot=(0, 3, 0),
           about=(0, 0, 0.74), glow=True, name="mouth")
    # antenna: a rolled stick with a folded paper pennant
    m.tube(KRAFT, [(-0.16, 0.0, 1.28), (-0.17, 0.0, 1.6)], 0.016, name="antenna")
    panels(m, RED_P, [[(-0.17, 0.0, 1.6), (-0.17, 0.0, 1.47), (0.02, -0.02, 1.52)]], name="pennant")
    # accordion arms: square bellows of alternating folds, one hanging, one lifted
    def bellows(pts, r0=0.06, r1=0.035):
        return [r0 if i % 2 == 0 else r1 for i in range(len(pts))]
    L = [(-0.26, 0.0, 0.66), (-0.31, -0.01, 0.59), (-0.35, -0.02, 0.52), (-0.38, -0.03, 0.45), (-0.4, -0.04, 0.38),
         (-0.41, -0.05, 0.31), (-0.42, -0.05, 0.24)]
    Rr = [(0.26, 0.0, 0.66), (0.33, -0.02, 0.68), (0.4, -0.04, 0.72), (0.46, -0.06, 0.78), (0.5, -0.08, 0.85),
          (0.53, -0.1, 0.92), (0.55, -0.11, 0.99)]
    m.tube(BOT, L, bellows(L), node="arms", name="armL")
    m.tube(BOT, Rr, bellows(Rr), node="arms", name="armR")
    m.lathe(BOTDARK, [(0.07, 0.24), (0.0, 0.12)], loc=(-0.42, -0.05, 0), node="arms", name="handL")
    m.lathe(BOTDARK, [(0.07, 0.99), (0.0, 1.11)], loc=(0.55, -0.11, 0), node="arms", name="handR")
    m.pivot("arms", (0.0, 0.0, 0.66))


@kit.flat
@kit.sides(4)
def bot__b(m):
    # the fortune-teller bot: a box head crowned by the four pointed pods of a paper fortune teller
    for s, dz in ((-1, 0.0), (1, 0.0)):
        m.tube(KRAFT, [(s * 0.12, -0.02, 0.0), (s * 0.13, -0.02, 0.5)], [0.05, 0.04], sides=3, name="leg")
        m.carve(KRAFT, [(s * 0.04, 0.0), (s * 0.22, 0.0), (s * 0.18, 0.07), (s * 0.08, 0.07)],
                [(-0.18, 0.0), (0.06, 0.0), (0.04, 0.07), (-0.1, 0.07)], name="foot")
    m.carve(CREAM, [(-0.2, 0.46), (0.2, 0.46), (0.28, 0.98), (-0.28, 0.98)],
            [(-0.14, 0.46), (0.14, 0.46), (0.19, 0.98), (-0.19, 0.98)], name="body")
    sy = -0.19
    m.slab(INK, [(-0.21, 0.6), (0.21, 0.6), (0.23, 0.94), (-0.23, 0.94)], 0.02, loc=(0, sy - 0.004, 0), name="screen")
    m.slab(GREEN, [(-0.1, 0.8), (-0.04, 0.8), (-0.07, 0.86)], 0.01, loc=(0, sy - 0.016, 0), glow=True, name="eyeL")
    m.slab(GREEN, [(0.05, 0.8), (0.12, 0.8), (0.085, 0.87)], 0.01, loc=(0, sy - 0.016, 0), glow=True, name="eyeR")
    m.slab(GREEN, [(-0.1, 0.7), (0.1, 0.7), (0.1, 0.72), (-0.1, 0.72)], 0.01, loc=(0, sy - 0.016, 0), glow=True,
           name="mouth")
    # four square pyramid pods, one tipped further than the rest
    for i, (x, y, tilt) in enumerate(((-0.13, -0.09, -8), (0.13, -0.09, 8), (-0.13, 0.09, -4), (0.13, 0.09, 18))):
        m.lathe(RED_P if i in (0, 3) else PAPER, [(0.13, 0.96), (0.0, 1.3 if i != 3 else 1.24)], twist=45, loc=(x, y, 0),
                rot=(0, tilt, 0), about=(x, y, 0.97), name=f"pod{i}")
    # flat paddle arms folded from card, one up
    panels(m, BOT, [[(-0.26, 0.0, 0.9), (-0.44, -0.02, 0.6), (-0.36, -0.02, 0.56), (-0.24, 0.0, 0.8)]], t=0.03, node="arms",
           name="armL")
    panels(m, BOT, [[(0.26, 0.0, 0.9), (0.27, 0.0, 0.8), (0.48, -0.02, 1.1), (0.42, -0.02, 1.16)]], t=0.03, node="arms",
           name="armR")
    # an unglued white tab on the body's side
    panels(m, PAPER, [[(0.27, -0.12, 0.96), (0.27, 0.12, 0.96), (0.35, 0.08, 1.04), (0.35, -0.08, 1.04)]], name="tab")
    m.pivot("arms", (0.0, 0.0, 0.9))


# ---------------------------------------------------------------- cow: the tent
def _sheet(outline, zr, a, side, x0=0.0, out=0.0):
    """Map a 2D outline drawn as (x, drop below the spine) onto one side of a card folded along the spine (z = zr),
    each side leaning out by angle a. side=-1 is the near (front) side. out: offset along the sheet's normal."""
    s, c = math.sin(math.radians(a)), math.cos(math.radians(a))
    return [(x + x0, side * (d * s + out * c), zr - d * c + out * s) for x, d in outline]


@kit.flat
@kit.sides(4)
def cow(m):
    zr = 0.96
    # one card folded along the spine, closed at chest and rump by triangular gussets; the near side is folded a
    # little steeper than the far side (by hand)
    an, af = 17.0, 13.0
    body = [(-0.52, 0.0), (0.4, 0.0), (0.45, 0.32), (0.4, 0.6), (-0.5, 0.62), (-0.56, 0.3)]
    panels(m, COWP, [_sheet(body, zr, an, -1)], name="near")
    panels(m, COWP, [_sheet(body, zr, af, 1)], name="far")
    for x, d in ((0.4, 0.6), (-0.5, 0.62)):
        panels(m, COWP, [[(x, 0.0, zr), _sheet([(x, d)], zr, an, -1)[0], _sheet([(x, d)], zr, af, 1)[0]]],
               name="gusset")
    # legs cut from the card and folded lengthwise into a V (the crease faces out), so they stand
    for x0, x1, step, side, a, d in ((0.24, 0.38, 0.04, -1, an, 0.6), (0.22, 0.36, 0.0, 1, af, 0.6),
                                     (-0.46, -0.32, -0.03, -1, an, 0.61), (-0.44, -0.3, 0.02, 1, af, 0.61)):
        top = _sheet([(x0, d - 0.02), ((x0 + x1) / 2, d - 0.02), (x1, d - 0.02)], zr, a, side)
        yb = side * (abs(top[0][1]) + 0.05)
        P1, Ct, P2 = top[0], (top[1][0], top[1][1] + side * 0.06, top[1][2]), top[2]
        B1, Cb, B2 = (x0 + 0.03 + step, yb, 0.0), ((x0 + x1) / 2 + step, yb + side * 0.06, 0.0), (x1 - 0.03 + step, yb, 0.0)
        panels(m, COWP, [[P1, Ct, B1], [Ct, Cb, B1], [Ct, P2, B2], [Ct, B2, Cb]], name="leg")
        panels(m, SPOT, [[(B1[0], B1[1], 0.0), (Cb[0], Cb[1], 0.0), (Cb[0], Cb[1], 0.07), (B1[0], B1[1], 0.07)],
                         [(Cb[0], Cb[1], 0.0), (B2[0], B2[1], 0.0), (B2[0], B2[1], 0.07), (Cb[0], Cb[1], 0.07)]],
               t=0.02, name="hoof")
    # the spots: corners turned down to show the black back of the card
    panels(m, SPOT, [_sheet([(-0.52, 0.0), (-0.2, 0.0), (-0.55, 0.32)], zr, an, -1, out=0.012)], name="spotRump")
    panels(m, SPOT, [_sheet([(0.0, 0.12), (0.18, 0.18), (0.14, 0.4), (-0.06, 0.44), (-0.12, 0.26)], zr, an, -1,
                            out=0.012)], name="spotFlank")
    panels(m, SPOT, [_sheet([(-0.3, 0.0), (0.05, 0.0), (-0.12, 0.28)], zr, af, 1, out=0.012)], name="spotFar")
    # the head: a box-pleated block crimped on at the shoulder, nose down
    hx = 0.36
    m.carve(COWP, [(hx, 0.86), (hx + 0.16, 1.1), (hx + 0.3, 1.06), (hx + 0.38, 0.72), (hx + 0.26, 0.62), (hx + 0.08, 0.7)],
            [(-0.15, 0.6), (0.15, 0.6), (0.15, 1.12), (-0.15, 1.12)], node="head", name="head")
    m.carve(PINK, [(hx + 0.24, 0.6), (hx + 0.42, 0.66), (hx + 0.41, 0.8), (hx + 0.28, 0.79)],
            [(-0.16, 0.58), (0.16, 0.58), (0.16, 0.81), (-0.16, 0.81)], node="head", name="muzzle")
    # horns: folded points, the far one shorter; ears: flaps out to the sides, the white back turned up
    for s, h in ((-1, 0.22), (1, 0.16)):
        m.lathe(BONE, [(0.045, 0.0), (0.0, h)], sides=3, loc=(hx + 0.2, s * 0.1, 1.02), rot=(s * -28, 0, 0),
                about=(hx + 0.2, s * 0.1, 1.04), node="head", name="horn")
    for s in (-1, 1):
        panels(m, PAPER, [[(hx + 0.14, s * 0.14, 1.04), (hx + 0.14, s * 0.14, 0.9), (hx + 0.06, s * 0.36, 0.94)]],
               t=0.02, node="head", name="ear")
    for y in (-0.157, 0.157):
        m.slab(INK, [(hx + 0.24, 0.96), (hx + 0.31, 0.96), (hx + 0.27, 0.92)], 0.012, loc=(0, y, 0), node="head", name="eye")
    # tail: a twisted strip with a cut fringe tuft
    tl = [(-0.49, 0.0, 0.93), (-0.62, 0.0, 0.8), (-0.66, 0.0, 0.58)]
    panels(m, COWP, [[(tl[0][0], -0.03, tl[0][2]), (tl[0][0], 0.03, tl[0][2]), (tl[1][0], 0.0, tl[1][2] + 0.03),
                      (tl[1][0], 0.0, tl[1][2] - 0.03)],
                     [(tl[1][0], 0.0, tl[1][2] + 0.03), (tl[1][0], 0.0, tl[1][2] - 0.03), (tl[2][0] + 0.03, 0.0, tl[2][2]),
                      (tl[2][0] - 0.03, 0.0, tl[2][2])]], node="tail", name="tail")
    panels(m, SPOT, [[(-0.69, 0.0, 0.58), (-0.63, 0.0, 0.58), (-0.6, 0.0, 0.42), (-0.64, 0.0, 0.47), (-0.66, 0.0, 0.4),
                      (-0.68, 0.0, 0.47), (-0.72, 0.0, 0.42)]], t=0.03, node="tail", name="tuft")
    m.pivot("head", (hx + 0.06, 0.0, 0.88))
    m.pivot("tail", (-0.5, 0.0, 0.93))


@kit.flat
@kit.sides(4)
def cow__b(m):
    # the accordion cow (copy-on-write: one fold, copied): a square bellows body, folded strip legs
    xs = [-0.5 + 0.1 * i for i in range(10)]
    pts = [(x, 0.0, 0.66) for x in xs]
    rad = [0.24 if i % 2 == 0 else 0.19 for i in range(len(xs))]
    m.tube(COWP, pts, rad, sides=4, name="bellows")
    # spots: two of the folds are black on the outside (the card's back)
    for i in (2, 6):
        m.tube(SPOT, [pts[i], pts[i + 1]], [rad[i] + 0.006, rad[i + 1] + 0.006], sides=4, name="spot")
    for x, step in ((0.3, 0.06), (0.16, -0.03), (-0.36, 0.04), (-0.46, -0.04)):
        for y in (-0.12, 0.12):
            if (x, y) in ((0.16, -0.12), (-0.46, 0.12)):
                continue
            m.tube(COWP, [(x, y * 0.7, 0.6), (x + step, y, 0.0)], [0.06, 0.05], sides=3, name="leg")
    # head: a tall box-pleated block reaching forward, white-backed ears, horns as folded points
    hx = 0.38
    m.carve(COWP, [(hx, 0.72), (hx + 0.12, 1.06), (hx + 0.26, 1.06), (hx + 0.36, 0.72), (hx + 0.24, 0.6)],
            [(-0.15, 0.6), (0.15, 0.6), (0.15, 1.08), (-0.15, 1.08)], node="head", name="head")
    m.carve(PINK, [(hx + 0.26, 0.58), (hx + 0.42, 0.62), (hx + 0.42, 0.78), (hx + 0.3, 0.78)],
            [(-0.16, 0.56), (0.16, 0.56), (0.16, 0.8), (-0.16, 0.8)], node="head", name="muzzle")
    for s, h in ((-1, 0.17), (1, 0.22)):
        m.lathe(BONE, [(0.045, 0.0), (0.0, h)], sides=3, loc=(hx + 0.17, s * 0.1, 1.02), rot=(s * -45, -15, 0),
                about=(hx + 0.17, s * 0.1, 1.04), node="head", name="horn")
    for s in (-1, 1):
        panels(m, PAPER, [[(hx + 0.12, s * 0.14, 1.02), (hx + 0.12, s * 0.14, 0.88), (hx + 0.04, s * 0.34, 1.0)]],
               t=0.02, node="head", name="ear")
    for y in (-0.157, 0.157):
        m.slab(INK, [(hx + 0.2, 0.92), (hx + 0.27, 0.92), (hx + 0.23, 0.88)], 0.012, loc=(0, y, 0), node="head",
               name="eye")
    # tail: a folded strip curling up
    panels(m, COWP, [[(-0.46, -0.02, 0.8), (-0.46, 0.02, 0.8), (-0.66, 0.0, 0.98)]], t=0.03, node="tail", name="tail")
    panels(m, SPOT, [[(-0.66, 0.0, 0.98), (-0.72, 0.0, 1.08), (-0.62, 0.0, 1.06)]], t=0.03, node="tail", name="tuft")
    m.pivot("head", (hx + 0.04, 0.0, 0.8))
    m.pivot("tail", (-0.47, 0.0, 0.8))


kit.run("paper", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Folded paper: crane, pleat, box and tent")
