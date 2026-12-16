"""Fewest planes, round 8: the four residents rigged and animated.

The language (round 6, lang_planes.py): every body is cut like a crystal from as few flat planes as still read
(Harper, Isotype, a fluorite octahedron, Hartwig's Bauhaus chess set, the Braun SK 5), colour is one flat block per
part, and each character carries exactly ONE circle, the place you look. Round 8 keeps those rules and makes them
move:

- Bodies that bend are prisms of 4-5 sides turned on many rings (`polylathe`): the planes stay flat (each side is
  subdivided along a straight edge), but there are edge loops for the bones. Hard crystals (hoods, heads, caps,
  hands, needles, horns) ride one bone.
- Detail comes from the language's own sources, as print and material, not ornament: serigraph grain (Harper's
  screen prints), wool twill on the livery, a stocking stitch that drifts out of register on Nan, wood grain on the
  SK 5's cheeks and grille slots on its lid, a riveted panel grid on the bot, short-hair grain on the cow. Roughness
  differs per material (patent cap peak and steel blade glossy, wool and knit matte, wet muzzle).
- Each character's procedural parameter is its personality: the reaper's planes are exact; Nan's facets are pushed
  out of true by noise (lumps, slightly wrong); the bot's rivets are a perfect grid with one rivet turned 45 degrees
  (the deliberate exception); the cow carries an Isotype copy of itself, one flat plane, offset like a misregistered
  print (copy-on-write: touch it and there are two).
- Motion: Schlemmer's Triadic Ballet. Geometric costume-bodies, limbs as hinged rigid parts, pose to pose on a
  measured beat with held poses (LINEAR keys with holds); the cow alone is eased (BEZIER), it is the heavy one.

Run: Blender -b --factory-startup --python blender/lang_planes_r8.py -- r8 [char]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

import kit
import proc
import rig
from kit import *
from rig import Clip, Cloth, Rig

LIVERY, CAPINK = "#2f5d50", "#1f2230"   # the reaper's chauffeur green
SKIRT = "#3f6e8c"
COPY = "#bfcbc6"                        # the cow's Isotype copy: a misregistered second impression


# ================================================================ bone frames: author keys in world axes
def bone_matrix(head, tail):
    """A bone's rest orientation (roll 0), as Blender computes it (vec_roll_to_mat3): columns are its local X, Y, Z."""
    y = (Vector(tail) - Vector(head)).normalized()
    x, yy, z = y
    theta = 1.0 + yy
    if theta < 1e-5:
        return Matrix(((-1, 0, 0), (0, -1, 0), (0, 0, 1)))
    X = Vector((1 - x * x / theta, -x, -x * z / theta))
    Z = Vector((-x * z / theta, -z, 1 - z * z / theta))
    return Matrix((X, y, Z)).transposed()


def _verify_bone_matrix():
    """Our bone frames must match Blender's, or every key would turn the wrong way: check against a real armature."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ad = bpy.data.armatures.new("chk"); ob = bpy.data.objects.new("chk", ad)
    bpy.context.scene.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode="EDIT")
    rnd = random.Random(1)
    dirs = [(0, 0, 1), (0, 0, -1), (1, 0, 0), (0, -1, 0), (0.3, -0.5, -0.8)] + \
           [(rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1)) for _ in range(8)]
    for i, d in enumerate(dirs):
        b = ad.edit_bones.new(f"b{i}"); b.head = (0, 0, 0); b.tail = d
    bpy.ops.object.mode_set(mode="OBJECT")
    for i, d in enumerate(dirs):
        got = ad.bones[f"b{i}"].matrix_local.to_3x3()
        want = bone_matrix((0, 0, 0), d)
        err = max(abs(got[r][c] - want[r][c]) for r in range(3) for c in range(3))
        if err > 1e-3:
            raise SystemExit(f"bone_matrix disagrees with Blender for direction {d}: err {err}")


_verify_bone_matrix()


class Pose:
    """Keys written in world terms at rest: rotations about the world X (tips forward, toward the viewer at -y),
    Y (rolls toward +x... sideways) and Z (turns), and offsets in world metres; converted to each bone's local frame."""

    def __init__(self, bones):
        self.m = {n: bone_matrix(h, t) for n, h, t, _ in bones}

    def rot(self, bone, w):
        wx, wy, wz = w
        Rw = (Matrix.Rotation(math.radians(wz), 3, "Z") @ Matrix.Rotation(math.radians(wy), 3, "Y") @
              Matrix.Rotation(math.radians(wx), 3, "X"))
        M = self.m[bone]
        e = (M.transposed() @ Rw @ M).to_euler("XYZ")
        return tuple(math.degrees(a) for a in e)

    def loc(self, bone, v):
        return tuple(self.m[bone].transposed() @ Vector(v))

    def clip(self, length, rot, loc=None, interp="LINEAR", loop=True):
        """rot: bone -> [(frame, (wx, wy, wz))]; loc: bone -> [(frame, (dx, dy, dz))], all world-axis."""
        keys = {}
        for b, ks in rot.items():
            keys.setdefault(b, []).extend((f, self.rot(b, w)) for f, w in ks)
        for b, ks in (loc or {}).items():
            keys.setdefault(b, []).extend(("loc", f, self.loc(b, v)) for f, v in ks)
        return Clip(length, keys, interp=interp, loop=loop)


# ================================================================ geometry helpers (planes kept flat, loops added)
def dense(profile, step):
    """Insert points along a (r, z) profile so no two are more than `step` apart in z: edge loops for the bones."""
    out = [profile[0]]
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        n = max(1, math.ceil(abs(z1 - z0) / step))
        out += [(r0 + (r1 - r0) * k / n, z0 + (z1 - z0) * k / n) for k in range(1, n + 1)]
    return out


def dense_pts(pts, step):
    out = [Vector(pts[0])]
    for a, b in zip(pts, pts[1:]):
        a, b = Vector(a), Vector(b)
        n = max(1, math.ceil((b - a).length / step))
        out += [a.lerp(b, k / n) for k in range(1, n + 1)]
    return [tuple(p) for p in out]


def dense_radii(pts, radii, step):
    """Radii for dense_pts(pts, step): interpolated per inserted point."""
    out = [radii[0]]
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        n = max(1, math.ceil((Vector(b) - Vector(a)).length / step))
        out += [radii[i] + (radii[i + 1] - radii[i]) * k / n for k in range(1, n + 1)]
    return out


def polylathe(m, c, profile, sides, per=3, twist=0.0, oval=(1.0, 1.0), node="body", name="polylathe"):
    """A lathe of `sides` flat faces, each face cut into `per` strips along straight lines (so the faces stay planar
    but noise and saw cuts have vertices to work on). Profile (r, z) bottom to top; r is the corner radius."""
    bm = bmesh.new()
    rings = []
    for r, z in profile:
        r = max(r, 1e-4)
        corners = [Vector((math.cos(2 * math.pi * k / sides + math.radians(twist)) * r * oval[0],
                           math.sin(2 * math.pi * k / sides + math.radians(twist)) * r * oval[1], z)) for k in range(sides)]
        ring = []
        for k in range(sides):
            a, b = corners[k], corners[(k + 1) % sides]
            ring += [a.lerp(b, j / per) for j in range(per)]
        rings.append(ring)
    kit.Model._rings(bm, rings, cap0=profile[0][0] > 1e-3, cap1=profile[-1][0] > 1e-3)
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=False)


def r_at(profile, z):
    """The profile's radius at height z (linear)."""
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        if z0 <= z <= z1:
            return r0 + (r1 - r0) * (z - z0) / max(z1 - z0, 1e-9)
    raise SystemExit(f"r_at: z {z} outside the profile {profile[0][1]}..{profile[-1][1]}")


def sheet(m, c, grid, node, name):
    """A single-layer cloth sheet from a grid of points [row][col] (row 0 at the top), with grid UVs."""
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in row] for row in grid]
    R_, C_ = len(grid) - 1, len(grid[0]) - 1
    for j in range(R_):
        for i in range(C_):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    uvl = bm.loops.layers.uv.new("UVMap")
    idx = {v: (i, j) for j, row in enumerate(vs) for i, v in enumerate(row)}
    for f in bm.faces:
        for lp in f.loops:
            i, j = idx[lp.vert]
            lp[uvl].uv = (i / C_, 1 - j / R_)
    o = m._obj(bm, f"{m.id}-{name}")
    return m._done(o, c, node, smooth=False)


def cone_sheet(m, c, profile, sides, per, twist, node, name):
    """A single-layer closed band (a skirt): polylathe rings, top first, no caps, columns wrapping round. UVs run
    0..1 around (the seam column duplicated in UV space) and 0..1 top to bottom."""
    bm = bmesh.new()
    rings = []
    for r, z in reversed(profile):            # top first
        corners = [Vector((math.cos(2 * math.pi * k / sides + math.radians(twist)) * r,
                           math.sin(2 * math.pi * k / sides + math.radians(twist)) * r, z)) for k in range(sides)]
        ring = []
        for k in range(sides):
            a, b = corners[k], corners[(k + 1) % sides]
            ring += [a.lerp(b, j / per) for j in range(per)]
        rings.append([bm.verts.new(p) for p in ring])
    n, R_ = len(rings[0]), len(rings) - 1
    uvl = bm.loops.layers.uv.new("UVMap")
    for j in range(R_):
        for i in range(n):
            q = (rings[j][i], rings[j][(i + 1) % n], rings[j + 1][(i + 1) % n], rings[j + 1][i])
            f = bm.faces.new(q)
            for lp, (u, v) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))):
                lp[uvl].uv = (u / n, 1 - v / R_)
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=False)


def uv_box(o, scale=1.0):
    """Box-projected UVs: each face takes the two world axes it faces least along."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            u, v = ((co.y, co.z), (co.x, co.z), (co.x, co.y))[ax]
            uv.data[li].uv = (u * scale, v * scale)
    return uv


# ================================================================ textures (value + height, tileable, numpy)
S = 128
_y, _x = np.mgrid[0:S, 0:S] / S


def _blur(a, n, axis=None):
    """A tileable box blur (np.roll), n passes; along one axis for streaks."""
    for _ in range(n):
        if axis in (None, 0):
            a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0)) / 3
        if axis in (None, 1):
            a = (a + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 3
    return a


def _norm01(a):
    return (a - a.min()) / max(np.ptp(a), 1e-9)


def tex_serigraph(seed, depth=0.08):
    """Harper's screen-print: ink laid flat with a fine, slightly clumped grain and the odd pinhole."""
    rng = np.random.default_rng(seed)
    g = _norm01(_blur(rng.random((S, S)), 2))
    holes = (_blur(rng.random((S, S)), 1) > 0.78).astype(float)
    hgt = g * 0.7 + holes * 0.3 * min(1.0, depth / 0.1)
    return 1 - depth * g - 1.2 * depth * holes, hgt


def tex_plain():
    """No pattern: a material that is only its roughness (enamel, patent leather, a clean plinth)."""
    return np.ones((S, S)), None


def tex_twill(count=24, seed=3):
    """Wool twill (the livery's cloth): diagonal ribs, 2/2, with a little slub."""
    rng = np.random.default_rng(seed)
    rib = 0.5 + 0.5 * np.sin(2 * math.pi * count * (_x + _y))
    slub = _norm01(_blur(rng.random((S, S)), 3, axis=1))
    hgt = rib * 0.8 + slub * 0.2
    return 0.86 + 0.14 * hgt, hgt


def tex_knit(cols=12, rows=16, drift=0.3, seed=5):
    """Stocking stitch: rows of V's. Each row is shifted at random (out of register): Nan's 'slightly wrong'."""
    rng = np.random.default_rng(seed)
    off = rng.random(rows) * drift
    row = np.floor(_y * rows).astype(int) % rows
    cx = (_x * cols + off[row]) % 1.0
    cy = (_y * rows) % 1.0
    d = cy - 0.5 * np.abs(2 * cx - 1)
    hgt = 0.5 + 0.5 * np.cos(2 * math.pi * d)
    hgt *= 0.85 + 0.15 * _norm01(_blur(rng.random((S, S)), 1))      # fuzz
    pills = (_blur(rng.random((S, S)), 1) > 0.8).astype(float)
    hgt = np.maximum(hgt, pills)
    return 0.72 + 0.28 * hgt, hgt


def tex_yarn():
    """A wound ball: bands of strands crossing at two angles."""
    a = 0.5 + 0.5 * np.sin(2 * math.pi * (9 * _x + 5 * _y))
    b = 0.5 + 0.5 * np.sin(2 * math.pi * (-7 * _x + 6 * _y))
    hgt = np.maximum(a, b) ** 2
    return 0.7 + 0.3 * hgt, hgt


def tex_wood(count=7, seed=2):
    """SK 5 end cheeks: straight, quiet grain running up the board, with a slow wander."""
    rng = np.random.default_rng(seed)
    wob = _norm01(_blur(rng.random((S, S)), 10, axis=0)) * 0.6
    ring = 0.5 + 0.5 * np.sin(2 * math.pi * (count * _x + wob))
    fibre = _norm01(_blur(rng.random((S, S)), 6, axis=0))
    hgt = ring * 0.6 + fibre * 0.4
    return 0.78 + 0.22 * hgt, hgt


def tex_slots(count=10):
    """The SK 5's grille: parallel slots; the rest a smooth enamel."""
    s = ((_x * count) % 1.0 > 0.62).astype(float)
    hgt = 1 - s
    return 1 - 0.35 * s, hgt


def tex_panels(seed=7):
    """Bot body: panel seams on a grid, brushed vertical grain, and wear (brighter, smoother) near the top where
    the arms swing the same arc forever."""
    rng = np.random.default_rng(seed)
    seam = (((_y * 4) % 1.0) < 0.04) | (((_x * 2) % 1.0) < 0.02)
    brush = _norm01(_blur(rng.random((S, S)), 6, axis=0)) * 0.3
    wear = np.clip(((1 - _y) - 0.72) / 0.28, 0, 1)   # image row 0 is the top of the body * (0.5 + 0.5 * np.cos(2 * math.pi * 4 * _x))
    hgt = 1 - seam * 1.0 + brush * 0.15
    val = 0.9 + 0.08 * brush - 0.3 * seam + 0.12 * wear
    return np.clip(val, 0, 1), hgt


def tex_hide(seed=11):
    """Short cow hair: fine streaks combed one way, a soft serigraph mottle."""
    rng = np.random.default_rng(seed)
    hair = _norm01(_blur(rng.random((S, S)), 5, axis=1))
    mottle = _norm01(_blur(rng.random((S, S)), 8))
    hgt = hair * 0.7 + mottle * 0.3
    return 0.9 + 0.1 * hgt, hgt


def tex_rings(count=10):
    """Horn: growth rings across it."""
    hgt = 0.5 + 0.5 * np.sin(2 * math.pi * count * _y) ** 3
    return 0.85 + 0.15 * hgt, hgt


def soft(pat, contrast):
    """Scale a pattern's value contrast toward white (1 = as drawn, 0 = flat)."""
    val, hgt = pat
    return 1 - (1 - val) * contrast, hgt


def scale_uv(o, su, sv):
    for d in o.data.uv_layers["UVMap"].data:
        d.uv = (d.uv[0] * su, d.uv[1] * sv)


def tex(o, name, pat, normal=3.0, rough=0.9, uv=None, box=None, contrast=1.0):
    """Texture one part with a (val, hgt) pattern; uv=(z0, z1, repeat) cylindrical, or box=scale. Scale is set so a
    stitch, rib or grain reads at the character's size (a stitch ~1.5 cm on a 1 m figure); contrast and normal stay
    quiet so the planes read first."""
    if box is not None:
        uv_box(o, box)
    val, hgt = soft(pat, contrast)
    return proc.texture(o, name, val, hgt, normal_strength=normal, roughness=rough, uv=uv, interp="Linear")


def disc(m, c, x, y_face, z, r, node, glow=False, t=0.022, name="circle"):
    """The one circle: a flat 16-sided disc facing the front (-y), sunk half its thickness into a face at y_face."""
    return m.lathe(c, [(r, 0), (r, t)], loc=(x, y_face + t / 2, z), rot=(90, 0, 0), sides=16, smooth=True,
                   node=node, glow=glow, name=name)


def pyramid_out(m, c, at, r, h, node, name, turn=45.0, sides=4):
    """A small square pyramid on a front face, pointing toward the viewer (-y): a stud, rivet or button."""
    return m.lathe(c, [(r, 0), (0.0, h)], loc=at, rot=(90, 0, 0), sides=sides, twist=turn, smooth=False, node=node,
                   name=name)


# ================================================================ the reaper
def reaper(m):
    """The chauffeur: a square robe turned edge-on, a peaked cap, one amber lamp eye in a triangle hollow, the scythe
    planted upright. A shoulder cape of heavy wool, cut with a sawtooth hem: his one ragged edge."""
    m.flat = True
    prof = dense([(0.44, 0.0), (0.46, 0.06), (0.31, 0.62), (0.17, 1.14)], 0.08)
    robe = polylathe(m, LIVERY, prof, 4, per=3, name="robe")
    tex(robe, "reaper-twill", tex_twill(count=12), normal=1.2, rough=0.96, uv=(0.0, 1.14, 10, 7), contrast=0.35)
    # livery buttons: four brass pyramids down the edge that faces you (regular: he is exact)
    for k, z in enumerate((1.0, 0.86, 0.72, 0.58)):
        r = r_at(prof, z)
        pyramid_out(m, AMBER, (0, -r + 0.012, z), 0.03, 0.035, "buttons", f"button{k}")
    # hood: a flat-faced block; the hollow one downward triangle; the one circle, off-centre
    hood = m.carve(LIVERY, [(-0.2, 1.0), (0.2, 1.0), (0.24, 1.3), (0.15, 1.52), (-0.15, 1.52), (-0.24, 1.3)],
                   [(-0.2, 1.0), (0.18, 0.96), (0.3, 1.24), (0.1, 1.52), (-0.2, 1.52)], node="hood", name="hood")
    tex(hood, "reaper-hood", tex_twill(count=12, seed=4), normal=1.2, rough=0.96, box=4.0, contrast=0.35)
    m.slab(HOLLOW, [(-0.16, 1.43), (0.16, 1.43), (0.0, 1.07)], 0.03, loc=(0, -0.2, 0), node="hood", name="hollow")
    disc(m, AMBER, 0.045, -0.215, 1.32, 0.048, node="hood", glow=True, name="eye")
    # chauffeur cap: square felt crown, brass band, a patent-leather peak (the only shine besides the blade)
    crown = m.lathe(CAPINK, [(0.24, 1.46), (0.26, 1.55), (0.33, 1.66)], sides=4, twist=45, smooth=False, node="hood",
                    name="crown")
    tex(crown, "reaper-felt", tex_serigraph(21, depth=0.06), normal=0.5, rough=1.0, box=3.0)
    m.lathe(AMBER, [(0.27, 1.5), (0.275, 1.55)], sides=4, twist=45, smooth=False, node="hood", name="band")
    peak = m.carve(INK, [(-0.19, 1.46), (0.19, 1.46), (0.17, 1.5), (-0.17, 1.5)],
                   [(-0.36, 1.45), (-0.12, 1.52), (-0.1, 1.46)], node="hood", name="peak")
    tex(peak, "reaper-patent", tex_plain(), normal=0.0, rough=0.15, box=3.0)
    # arms: four-sided sleeves with loops; the right holds the scythe, the left hangs, its hand tucked
    armR = [(0.1, -0.04, 1.0), (0.3, -0.18, 0.9), (0.47, -0.3, 0.86)]
    m.tube(LIVERY, dense_pts(armR, 0.05), dense_radii(armR, [0.075, 0.065, 0.055], 0.05), sides=4, smooth=False,
           name="armR")
    m.box(BONE, (0.48, -0.3, 0.86), (0.08, 0.08, 0.08), node="handR", name="handR")
    armL = [(-0.1, -0.02, 1.02), (-0.22, -0.1, 0.82), (-0.17, -0.2, 0.68)]
    m.tube(LIVERY, dense_pts(armL, 0.05), dense_radii(armL, [0.075, 0.065, 0.055], 0.05), sides=4, smooth=False,
           name="armL")
    m.box(BONE, (-0.17, -0.21, 0.66), (0.07, 0.07, 0.07), rot=(0, 45, 0), node="handL", name="handL")
    # the scythe: a straight shaft, a blade of two facets hooking over the cap
    shaft = m.tube(WOOD, [(0.48, -0.3, 0.02), (0.48, -0.3, 1.9)], 0.026, sides=4, smooth=False, node="scythe",
                   name="shaft")
    tex(shaft, "reaper-shaft", tex_wood(count=3, seed=8), normal=0.8, rough=0.6, box=4.0, contrast=0.5)
    blade = m.slab(STEEL, [(0.54, 1.98), (0.44, 1.84), (0.05, 1.78), (-0.25, 1.64), (-0.42, 1.47), (-0.45, 1.53),
                           (-0.2, 1.77), (0.1, 1.91)], 0.03, loc=(0, -0.3, 0), node="scythe", name="blade")
    tex(blade, "reaper-blade", tex_serigraph(23, depth=0.02), normal=0.3, rough=0.18, box=2.0)
    # the cape: a heavy wool sheet over the robe's two back faces, a sawtooth hem (one ragged edge, regular)
    rows, cols, top, bot_z = 12, 12, 1.12, 0.36
    grid = []
    for j in range(rows + 1):
        z = top - (top - bot_z) * j / rows
        r = r_at(prof, z) + 0.05
        row = []
        for i in range(cols + 1):
            u = -0.75 + 1.5 * i / cols
            if u <= 0:
                a, b, t = (-r, 0.0), (0.0, r), u + 1
            else:
                a, b, t = (0.0, r), (r, 0.0), u
            zz = z - (0.09 if j == rows and i % 2 else 0.0)
            row.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zz))
        grid.append(row)
    cape = sheet(m, LIVERY, grid, "cape", "cape")
    # a havelock: the felt neck-flap of a chauffeur's cap, hanging from the cap band down the back of the hood
    hv = []
    for j in range(9):
        t = j / 8
        z = 1.5 - 0.36 * t
        yb = 0.19 + 0.17 * math.sin(min(t * 1.4, 1.0) * math.pi / 2)    # follows the hood's back, offset outward
        hv.append([(-0.21 + 0.42 * i / 8, yb, z) for i in range(9)])
    hav = sheet(m, CAPINK, hv, "havelock", "havelock")
    scale_uv(cape, 6, 6)
    proc.texture(cape, "reaper-cape", *soft(tex_twill(count=32, seed=6), 0.35), normal_strength=1.2, roughness=0.97,
                 interp="Linear")

    B = [("root", (0, 0, 0), (0, 0, 0.3), None),
         ("spine", (0, 0, 0.3), (0, 0, 0.85), "root"),
         ("chest", (0, 0, 0.85), (0, 0, 1.12), "spine"),
         ("head", (0, 0, 1.12), (0, 0, 1.45), "chest"),
         ("arm.R", (0.1, -0.04, 1.0), (0.3, -0.18, 0.9), "chest"),
         ("fore.R", (0.3, -0.18, 0.9), (0.47, -0.3, 0.86), "arm.R"),
         ("scythe", (0.48, -0.3, 0.86), (0.48, -0.3, 1.25), "fore.R"),
         ("arm.L", (-0.1, -0.02, 1.02), (-0.22, -0.1, 0.82), "chest"),
         ("fore.L", (-0.22, -0.1, 0.82), (-0.17, -0.2, 0.68), "arm.L")]
    P = Pose(B)
    Z = (0, 0, 0)
    # idle: perfectly still; once a cycle the head turns a few degrees, holds, and comes back. The cape keeps going.
    idle = P.clip(72, {
        "head": [(1, Z), (30, Z), (34, (0, 0, -6)), (56, (0, 0, -6)), (62, Z), (72, Z)],
        "chest": [(1, Z), (36, (1.2, 0, 0)), (72, Z)],
    })
    # signature: still, a small wind-up, ONE fast stroke (four frames), then he holds while the cape follows through
    sig = P.clip(60, {
        "spine": [(1, Z), (12, Z), (18, (-3, 0, 4)), (21, (7, 0, -10)), (23, (6, 0, -9)), (60, (6, 0, -9))],
        "chest": [(1, Z), (12, Z), (18, (-2, 0, 4)), (21, (4, 0, -8)), (23, (3, 0, -7)), (60, (3, 0, -7))],
        "head": [(1, Z), (12, Z), (18, (0, 0, 6)), (21, (12, 0, -6)), (60, (12, 0, -6))],
        "arm.R": [(1, Z), (12, Z), (18, (-15, 0, 10)), (21, (30, 0, -25)), (23, (27, 0, -22)), (60, (27, 0, -22))],
        "fore.R": [(1, Z), (12, Z), (18, (-10, 0, 0)), (21, (20, 0, 0)), (60, (20, 0, 0))],
        "scythe": [(1, Z), (12, Z), (18, (-20, 0, 0)), (21, (78, 0, 30)), (23, (72, 0, 28)), (60, (72, 0, 28))],
        "arm.L": [(1, Z), (60, Z)],
    }, loop=False)
    # react: the head snaps to you in three frames and holds; the robe stays planted; a slow return
    react = P.clip(40, {
        "head": [(1, Z), (4, (-4, 0, -28)), (5, (-3, 0, -25)), (26, (-3, 0, -25)), (40, Z)],
        "chest": [(1, Z), (4, (-4, 0, -6)), (26, (-4, 0, -6)), (40, Z)],
        "scythe": [(1, Z), (4, (0, -6, 0)), (26, (0, -6, 0)), (40, Z)],
    }, loop=False)
    return Rig(bones=B, deform=["body"],
               rigid={"hood": "head", "hood_glow": "head", "buttons": "chest", "handR": "fore.R", "handL": "fore.L",
                      "scythe": "scythe"},
               cloth={"cape": Cloth(pin="chest", pin_z=1.04, mass=0.4, stiffness=15.0, bending=2.0,
                                    wind=(0.0, 0.25, 0.0), gust=1.5, air=3.0),
                      "havelock": Cloth(pin="head", pin_z=1.46, mass=0.15, stiffness=20.0, bending=4.0,
                                        gust=1.0, air=4.0)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ NaN
def nan(m):
    """A pentagonal bell knocked slightly out of true, a pilled bone shawl with knitted tassels, a cut-octahedron
    head, needles splayed past her outline, the work hanging off the left needle, the yarn ball her one circle."""
    m.flat = True
    sk = dense([(0.5, 0.0), (0.47, 0.08), (0.3, 0.6), (0.17, 0.88), (0.07, 0.98)], 0.07)
    # the skirt is cloth: a five-sided band of heavy knit, held at the waist (under the shawl), swinging at the hem,
    # over a collider bell a little inside it
    # it starts just under the shawl's closed hem (cloth must not start inside a collider)
    top = 0.497
    sk = [(r, z) for r, z in sk if z < top - 0.02] + [(r_at(sk, top), top)]
    sk[0] = (sk[0][0], 0.03)
    skirt = cone_sheet(m, SKIRT, sk, 5, 4, -54, "skirt", "skirt")
    proc.displace(skirt, amp=0.02, scale=3.0, seed=7, along="normal")  # lumps: never a clean bell
    polylathe(m, SKIRT, [(r * 0.86, z) for r, z in sk], 5, per=1, twist=-54, node="bell", name="bell")
    scale_uv(skirt, 8, 2)                      # a stitch ~1.2 cm: small beside her face, quiet relief
    proc.texture(skirt, "nan-knit", *soft(tex_knit(cols=24, rows=24, drift=0.35, seed=5), 0.3), normal_strength=1.0,
                 interp="Linear",
                 roughness=1.0)
    sh = dense([(0.36, 0.5), (0.31, 0.62), (0.19, 0.88), (0.09, 0.99)], 0.07)
    shawl = polylathe(m, BONE, sh, 5, per=2, twist=-54, name="shawl")
    proc.displace(shawl, amp=0.018, scale=4.0, seed=8, along="normal")
    tex(shawl, "nan-shawl", tex_knit(cols=16, rows=14, drift=0.5, seed=9), normal=1.0, rough=1.0,
        uv=(0.5, 0.99, 8, 3), contrast=0.3)
    # pills on the shawl: dense, erratic, three-sided, blunt
    proc.scatter(m, BONE, shawl, count=15, length=0.02, radius=0.016, tip=0.45, sides=3, min_dist=0.04, jitter=0.6,
                 region=lambda p, n: n.z > -0.2 and p.z > 0.55, seed=12, sink=0.5, node="pills", name="pills")
    # knitted tassels round the shawl's hem (alpha-cut)
    fr = proc.fringe(m, BONE, ring_z=0.53, radius=0.345, height=0.12, teeth=20, seed=4, jitter=0.6, sides=5,
                     node="fringe", name="tassels")
    fr.data.transform(Matrix.Rotation(math.radians(-54), 4, "Z")); fr.data.update()
    for nd in fr.data.materials[0].node_tree.nodes:      # smooth tassel edges (proc.fringe samples Closest)
        if nd.type == "TEX_IMAGE":
            nd.interpolation = "Linear"
    # head: a cut octahedron with a flat skin band, a hair cap, a three-sided bun
    m.lathe(SKIN, [(0.04, 0.88), (0.24, 0.99), (0.24, 1.15)], sides=4, twist=45, smooth=False, node="head", name="face")
    m.lathe(HAIR, [(0.255, 1.13), (0.255, 1.17), (0.12, 1.29)], sides=4, twist=45, smooth=False, node="head",
                   name="hair")
    m.lathe(HAIR, [(0.0, 1.2), (0.11, 1.31), (0.0, 1.45)], sides=3, twist=30, loc=(-0.05, 0.1, 0), smooth=False,
            node="head", name="bun")
    # two little triangle eyes on the skin band, one higher than the other (slightly wrong)
    m.slab(INK, [(-0.12, 1.1), (-0.05, 1.1), (-0.085, 1.06)], 0.02, loc=(0, -0.172, 0), node="head", name="eyeL")
    m.slab(INK, [(0.05, 1.085), (0.12, 1.085), (0.085, 1.045)], 0.02, loc=(0, -0.172, 0), node="head", name="eyeR")
    # arms
    for s, nm in ((-1, "L"), (1, "R")):
        pts = [(s * 0.14, 0.0, 0.84), (s * 0.2, -0.22, 0.72), (s * 0.155, -0.37, 0.70)]
        m.tube(BONE, dense_pts(pts, 0.05), dense_radii(pts, [0.06, 0.055, 0.05], 0.05), sides=4, smooth=False,
               name=f"arm{nm}")
    # needles: steel, each ends in an octahedron knob; they cross past her outline
    nl = [(0.06, -0.38, 0.56), (-0.52, -0.36, 1.02)]
    nr = [(-0.05, -0.39, 0.55), (0.5, -0.37, 0.96)]
    for nm, (a, b) in (("L", nl), ("R", nr)):
        m.tube(STEEL, [a, b], [0.0, 0.022], sides=4, smooth=False, node=f"needle{nm}", name=f"needle{nm}")
        m.lathe(STEEL, [(0.0, -0.035), (0.04, 0.0), (0.0, 0.035)], sides=4, loc=b, smooth=False, node=f"needle{nm}",
                name=f"knob{nm}")
    # the work: a knitted panel hanging off the left needle (cloth), a zigzag cast-on hem
    a, b = Vector(nl[0]), Vector(nl[1])
    rows, cols = 12, 9
    grid = []
    for j in range(rows + 1):
        row = []
        for i in range(cols + 1):
            t = 0.08 + 0.42 * i / cols
            top = a.lerp(b, t)
            z = top.z - (top.z - 0.22) * j / rows
            if j == rows and i % 2:
                z -= 0.06
            row.append((top.x, top.y - 0.005 * j, z))
        grid.append(row)
    work = sheet(m, RED, grid, "scarf", "scarf")
    proc.texture(work, "nan-work", *soft(tex_knit(cols=24, rows=34, drift=0.45, seed=14), 0.3), normal_strength=1.0,
                 interp="Linear",
                 roughness=1.0)
    # the yarn: a strand from the needle tip that loops once and does not close, down to the ball
    # it rides the left hand (the work) and ends inside the ball, so the ball can turn without tearing it off
    strand = [(0.0, -0.385, 0.58), (-0.12, -0.42, 0.45), (-0.24, -0.46, 0.36), (-0.3, -0.52, 0.42),
              (-0.36, -0.46, 0.46), (-0.38, -0.4, 0.38), (-0.46, -0.32, 0.26), (-0.52, -0.28, 0.2)]
    m.tube(RED, dense_pts(strand, 0.04), 0.016, sides=4, smooth=False, node="strand", name="strand")
    ball = m.ball(RED, (-0.52, -0.28, 0.2), 0.2, sides=12, smooth=True, node="yarn", name="yarn")
    tex(ball, "nan-yarn", tex_yarn(), normal=1.2, rough=1.0, uv=(0.0, 0.4, 4, 1), contrast=0.5)

    B = [("root", (0, 0, 0.02), (0, 0, 0.25), None),
         ("spine", (0, 0, 0.25), (0, 0, 0.6), "root"),
         ("chest", (0, 0, 0.6), (0, 0, 0.9), "spine"),
         ("head", (0, 0, 0.9), (0, 0, 1.25), "chest"),
         ("arm.L", (-0.14, 0, 0.84), (-0.2, -0.22, 0.72), "chest"),
         ("fore.L", (-0.2, -0.22, 0.72), (-0.155, -0.37, 0.7), "arm.L"),
         ("arm.R", (0.14, 0, 0.84), (0.2, -0.22, 0.72), "chest"),
         ("fore.R", (0.2, -0.22, 0.72), (0.155, -0.37, 0.7), "arm.R"),
         ("yarn", (-0.52, -0.28, 0.06), (-0.52, -0.28, 0.34), "root")]
    P = Pose(B)
    Z = (0, 0, 0)

    def knit(f0, f1, beats, amp=1.0, irregular=(0,)):
        """Needle strokes: left and right forearms trade a small in-out, at uneven intervals (the stutter)."""
        L, R = [], []
        f, k = f0, 0
        steps = [5, 4, 6, 4, 5, 3, 6]
        while f < f1:
            s = 1 if k % 2 else -1
            L.append((f, (6 * s * amp, 0, -5 * s * amp)))
            R.append((f, (-6 * s * amp, 0, -6 * s * amp)))
            if k in irregular:   # a stutter: the same stroke twice
                L.append((f + 1, (5 * s * amp, 0, -4 * s * amp)))
            f += steps[k % len(steps)]
            k += 1
        return L, R

    L, Rr = knit(1, 44, 0, 1.0, irregular=(2, 5))
    idle = P.clip(48, {
        "fore.L": [(1, Z)] + L[1:] + [(48, Z)], "fore.R": [(1, Z)] + Rr[1:] + [(48, Z)],
        "head": [(1, (0, 3, 0)), (13, (0, 3, 0)), (14, (2, -2, 5)), (30, (2, -2, 5)), (31, (0, 3, -3)), (48, (0, 3, 0))],
        "chest": [(1, (0, -2, 0)), (24, (1, 2, 2)), (48, (0, -2, 0))],
        "yarn": [(1, Z), (18, Z), (20, (0, 0, -15)), (38, (0, 0, -15)), (40, (0, 0, -30)), (48, (0, 0, -30))],
    })
    # signature: the knitting speeds up and stutters; then the right needle jabs out at the world, twice (the
    # second a stutter of the first), the head cocks and the body leans after it, the ball spins as yarn pays out;
    # the left hand never lets go of the work. Back to knitting, not quite where she was.
    L2, R2 = knit(1, 24, 0, 1.4, irregular=(1, 3, 4))
    jabA, jabF = (-25, 30, 0), (-30, 0, -45)
    sig = P.clip(66, {
        "fore.L": [(1, Z)] + L2[1:] + [(26, (-6, 0, 0)), (54, (-6, 0, 0)), (66, Z)],
        "fore.R": [(1, Z)] + R2[1:] + [(25, (10, 0, 5)), (28, jabF), (36, jabF), (39, (-10, 0, -15)), (41, jabF),
                                       (42, (-28, 0, -42)), (54, (-28, 0, -42)), (62, (3, 0, -2)), (66, Z)],
        "arm.R": [(1, Z), (25, (5, -5, 0)), (28, jabA), (36, jabA), (39, (-10, 10, 0)), (41, jabA), (54, jabA),
                  (62, (2, 0, 0)), (66, Z)],
        "chest": [(1, Z), (24, (4, 0, 0)), (28, (-2, 7, -6)), (30, (-2, 6, -5)), (41, (-2, 8, -7)), (54, (-2, 8, -7)),
                  (62, (1, -1, 0)), (66, Z)],
        "spine": [(1, Z), (24, (2, 0, 0)), (29, (0, 4, 0)), (54, (0, 4, 0)), (66, Z)],
        "head": [(1, Z), (24, (6, 0, 0)), (29, (-4, -14, -14)), (31, (-4, -10, -12)), (41, (-4, -16, -16)),
                 (54, (-4, -16, -16)), (60, (2, 3, 0)), (66, Z)],
        "yarn": [(1, Z), (24, (0, 0, -30)), (30, (0, 0, -120)), (44, (0, 0, -150)), (66, (0, 0, -170))],
    }, loop=False)
    # react: a start (head up, arms in, needles up to the chest), then a double take left-right, then back to it
    react = P.clip(40, {
        "head": [(1, Z), (3, (-10, 0, 0)), (8, (-8, 0, -18)), (12, (-8, 0, 14)), (13, (-8, 0, 10)), (24, (-4, 0, 10)),
                 (34, (0, 0, 0)), (40, Z)],
        "chest": [(1, Z), (3, (-4, 0, 0)), (24, (-3, 0, 0)), (34, Z), (40, Z)],
        "arm.L": [(1, Z), (3, (-5, 0, 3)), (24, (-4, 0, 3)), (34, Z), (40, Z)],   # the work hand barely moves
        "arm.R": [(1, Z), (3, (-20, 0, -6)), (24, (-18, 0, -6)), (34, Z), (40, Z)],
        "fore.L": [(1, Z), (3, (-4, 0, 0)), (24, (-4, 0, 0)), (34, Z), (40, Z)],
        "fore.R": [(1, Z), (3, (-15, 0, 0)), (24, (-15, 0, 0)), (34, Z), (40, Z)],
    }, loop=False)
    return Rig(bones=B, deform=["body"],
               rigid={"head": "head", "needleL": "fore.L", "needleR": "fore.R", "yarn": "yarn", "pills": "chest",
                      "fringe": "spine", "strand": "fore.L"},
               colliders={"bell": "spine"}, carry=["yarn"],
               cloth={"skirt": Cloth(pin="spine", pin_z=0.45, pin_fade=0.3, mass=0.5, stiffness=30.0, bending=6.0,
                                     gust=0.5, air=2.0, collide_rigid=False),
                      "scarf": Cloth(pin="fore.L", pin_fn=lambda co: co.z > _line_z(a, b, co.x) - 0.04, mass=0.3, collide_rigid=False,
                                     stiffness=6.0, bending=0.3)},
               clips={"idle": idle, "signature": sig, "react": react})


def _line_z(a, b, x):
    """z of the segment a-b at x (the needle the work hangs from)."""
    t = (x - a.x) / (b.x - a.x)
    return a.z + (b.z - a.z) * t


# ================================================================ the kernel bot
def bot(m):
    """A Bauhaus pawn: square plinth, a tapering square body on a grid of rivets (one turned: the exception), a Braun
    SK 5 head (cream lid with grille slots, wooden cheeks), the screen with one green lens, a metronome antenna."""
    m.flat = True
    plinth = m.lathe(BOTDARK, [(0.42, 0), (0.42, 0.08), (0.3, 0.11), (0.25, 0.3)], sides=4, twist=45, smooth=False,
                     node="plinth", name="plinth")
    tex(plinth, "bot-plinth", tex_plain(), normal=0.0, rough=0.45, box=3.0)
    w = lambda z: 0.18 + (0.29 - 0.18) * (z - 0.26) / (1.0 - 0.26)
    prof = dense([(0.18 * math.sqrt(2), 0.26), (0.29 * math.sqrt(2), 1.0)], 0.06)
    body = polylathe(m, BOT, prof, 4, per=2, twist=45, oval=(1.0, 0.69), name="body")
    tex(body, "bot-panels", tex_panels(), normal=1.5, rough=0.5, uv=(0.26, 1.0, 4))
    # rivets: a 3 x 4 grid on the front face, exact; the one deliberate exception is turned 45 degrees
    for i, x in enumerate((-0.1, 0.0, 0.1)):
        for j, z in enumerate((0.42, 0.56, 0.7, 0.84)):
            yf = -w(z) * 0.69
            odd = (i, j) == (2, 1)
            pyramid_out(m, STEEL, (x, yf + 0.008, z), 0.022, 0.02, "rivets", f"rivet{i}{j}", turn=0.0 if odd else 45.0)
    # head: the SK 5
    head = m.carve(CREAM, [(-0.34, 0.95), (0.34, 0.95), (0.34, 1.52), (-0.34, 1.52)],
                   [(-0.24, 0.95), (0.22, 0.95), (0.22, 1.52), (-0.24, 1.52)], node="head", name="head")
    tex(head, "bot-enamel", tex_plain(), normal=0.0, rough=0.3, box=3.0)
    for s in (-1, 1):
        ch = m.carve(WOOD, [(s * 0.33, 0.93), (s * 0.39, 0.93), (s * 0.39, 1.55), (s * 0.33, 1.55)],
                     [(-0.26, 0.93), (0.24, 0.93), (0.24, 1.55), (-0.26, 1.55)], node="head", name=f"cheek{s}")
        tex(ch, f"bot-wood{s}", tex_wood(count=10), normal=0.6, rough=0.55, box=2.5, contrast=0.6)
    m.slab(INK, [(-0.26, 1.03), (0.26, 1.03), (0.26, 1.45), (-0.26, 1.45)], 0.03, loc=(0, -0.24, 0), node="head",
           name="screen")
    disc(m, GREEN, 0.07, -0.255, 1.25, 0.1, node="head", glow=True, name="lens")
    # the SK 5's grille: one framed panel of horizontal slots under the screen; the rest of the shell plain enamel
    gr = m.slab(CREAM, [(-0.22, 0.965), (0.22, 0.965), (0.22, 1.015), (-0.22, 1.015)], 0.02, loc=(0, -0.245, 0),
                node="head", name="grille")
    sv, sh = tex_slots(count=5)
    tex(gr, "bot-grille", (sv.T, sh.T), normal=1.0, rough=0.35, box=1 / 0.05, contrast=0.6)
    # a pennant of stiff card on the antenna: it lags each tick and settles
    pen = []
    for j in range(7):
        row = []
        for i in range(9):
            x = 0.165 + 0.24 * i / 8
            half = 0.075 * (1 - 0.85 * i / 8)
            row.append((x, 0.0, 1.70 + half - 2 * half * j / 6))
        pen.append(row)
    pennant = sheet(m, RED, pen, "pennant", "pennant")
    m.lathe(STEEL, [(0.06, 1.48), (0.0, 1.8)], sides=3, loc=(0.17, 0.0, 0), smooth=False, node="antenna",
            name="antenna")
    # arms: square-section, hanging; claw hands are three-sided pyramids
    for s, nm in ((-1, "L"), (1, "R")):
        pts = [(s * 0.24, 0.0, 0.9), (s * 0.4, -0.04, 0.68), (s * 0.42, -0.06, 0.5)]
        m.tube(BOTDARK, dense_pts(pts, 0.045), 0.055, sides=4, smooth=False, name=f"arm{nm}")
        m.lathe(BOTDARK, [(0.08, 0.38), (0.0, 0.52)], sides=3, loc=(s * 0.42, -0.06, 0), smooth=False,
                node=f"hand{nm}", name=f"hand{nm}")

    B = [("root", (0, 0, 0.0), (0, 0, 0.26), None),
         ("waist", (0, 0, 0.26), (0, 0, 0.62), "root"),
         ("chest", (0, 0, 0.62), (0, 0, 0.95), "waist"),
         ("head", (0, 0, 0.95), (0, 0, 1.45), "chest"),
         ("antenna", (0.17, 0, 1.48), (0.17, 0, 1.8), "head"),
         ("arm.L", (-0.3, -0.01, 0.86), (-0.4, -0.04, 0.68), "chest"),   # shoulders at the surface: the panels
         ("fore.L", (-0.4, -0.04, 0.68), (-0.42, -0.06, 0.5), "arm.L"),  # must not stretch when an arm moves
         ("arm.R", (0.3, -0.01, 0.86), (0.4, -0.04, 0.68), "chest"),
         ("fore.R", (0.4, -0.04, 0.68), (0.42, -0.06, 0.5), "arm.R")]
    P = Pose(B)
    Z = (0, 0, 0)
    # idle: the antenna ticks like a metronome, 12 frames a beat; on every fourth beat the head nods once. Exact.
    idle = P.clip(48, {
        "antenna": [(1, (0, 20, 0)), (12, (0, -20, 0)), (24, (0, 20, 0)), (36, (0, -20, 0)), (48, (0, 20, 0))],
        "head": [(1, Z), (42, Z), (44, (5, 0, 0)), (46, Z), (48, Z)],
    })
    # signature: the scheduler loop. The right hand traces a square in the air, one corner per beat, 12 frames a
    # side, linear, no easing; the lens head follows the hand; a dip of the chest on every corner. Forever.
    corners = [(-5, -30, 0), (-5, -85, 0), (-55, -85, 0), (-55, -30, 0)]
    rs, cs, hs, ans = [], [], [], []
    for k in range(4):
        f = 1 + 12 * k
        rs += [(f, corners[k])]
        cs += [(f, (3, 0, 0)), (f + 3, Z)]
        hs += [(f, (4 if k >= 2 else 0, 0, -10 if k in (1, 2) else -4))]
        ans += [(f, (0, 12 if k % 2 else -12, 0))]
    sig = P.clip(48, {"arm.R": rs + [(48, corners[0])], "fore.R": [(1, (-20, 0, 0)), (48, (-20, 0, 0))],
                      "chest": cs + [(48, (3, 0, 0))], "head": hs + [(48, hs[0][1])], "antenna": ans + [(48, ans[0][1])]})
    # react: to attention. Everything stops, chest up, head snaps square to you, right hand up in a salute, held for
    # exactly two beats, then down, in the same number of frames each way
    sal_a, sal_f = (-15, -80, 0), (0, -115, 0)
    react = P.clip(48, {
        "chest": [(1, Z), (4, (-5, 0, 0)), (40, (-5, 0, 0)), (44, Z), (48, Z)],
        "head": [(1, Z), (4, (-3, 0, 20)), (40, (-3, 0, 20)), (44, Z), (48, Z)],
        "antenna": [(1, Z), (48, Z)],
        "arm.R": [(1, Z), (4, Z), (8, sal_a), (32, sal_a), (36, Z), (48, Z)],
        "fore.R": [(1, Z), (4, Z), (8, sal_f), (32, sal_f), (36, Z), (48, Z)],
        "arm.L": [(1, Z), (4, (0, 6, 0)), (40, (0, 6, 0)), (44, Z), (48, Z)],
    }, loop=False)
    return Rig(bones=B, deform=["body"],
               rigid={"plinth": "root", "rivets": "chest", "head": "head", "head_glow": "head", "antenna": "antenna",
                      "handL": "fore.L", "handR": "fore.R"},
               cloth={"pennant": Cloth(pin="antenna", pin_fn=lambda co: co.x < 0.19, mass=0.08, stiffness=40.0,
                                       bending=10.0, air=5.0, gust=0.5, collide_rigid=False)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ COW
def cow(m):
    """An Isotype profile: a hexagon-section body lofted along its length, square-post legs, a wedge head with a wet
    pink muzzle block, ringed horns, the one spot. Inside her, a flat Isotype copy of the whole cow: one plane,
    offset a hair like a misregistered print; when touched it slides out, and there are two."""
    m.flat = True
    dx = -0.05
    top = [(-0.6, 1.0), (0.02, 1.06), (0.48, 0.98)]

    def topz(x):
        for (x0, z0), (x1, z1) in zip(top, top[1:]):
            if x0 <= x <= x1:
                return z0 + (z1 - z0) * (x - x0) / (x1 - x0)
        raise SystemExit(f"topz {x}")

    # body: hexagon rings along x (flat flanks, a facet break at the back), loops every ~6 cm
    xs = [-0.6 + k * (0.46 + 0.6) / 18 for k in range(19)]
    bm = bmesh.new()
    rings = []
    for x in xs:
        tz = topz(x)
        h = tz - 0.52
        ramp = max(0.0, min(1.0, (x - 0.26) / 0.2), min(1.0, (-0.38 - x) / 0.2))
        hw = 0.27 * (1 - 0.14 * ramp)
        ring = [(-hw, 0.52), (hw, 0.52), (hw, 0.52 + h * 0.74), (hw * 0.55, tz), (-hw * 0.55, tz), (-hw, 0.52 + h * 0.74)]
        rings.append([Vector((x + dx, y, z)) for y, z in ring])
    kit.Model._rings(bm, rings)
    body = m._done(m._obj(bm, f"{m.id}-body"), CREAM, "body", smooth=False)
    tex(body, "cow-hide", tex_hide(), normal=1.2, rough=0.85, box=2.5, contrast=0.6)
    # the one circle: a single black spot on the near flank
    disc(m, INK, -0.2 + dx, -0.27, 0.76, 0.19, node="spot", name="spot")
    # legs and hooves
    legs = {"FR": (0.3, -0.15, 0.4), "FL": (0.26, 0.15, 0.3), "BR": (-0.44, -0.15, -0.44), "BL": (-0.46, 0.15, -0.48)}
    for nm, (x, y, foot) in legs.items():
        pts = [(x + dx, y, 0.62), (foot + dx, y, 0.1)]
        m.tube(CREAM, dense_pts(pts, 0.05), dense_radii(pts, [0.075, 0.058], 0.05), sides=4, smooth=False,
               name=f"leg{nm}")
        hoof = m.lathe(INK, [(0.085, 0.0), (0.075, 0.12)], sides=4, twist=45, loc=(foot + dx, y, 0), smooth=False,
                       node=f"hoof{nm}", name=f"hoof{nm}")
        tex(hoof, f"cow-hoof{nm}", tex_serigraph(40, depth=0.05), normal=1.0, rough=0.3, box=4.0)
    m.lathe(PINK, [(0.0, 0.4), (0.1, 0.5), (0.09, 0.56)], sides=4, twist=45, loc=(-0.24 + dx, 0, 0), smooth=False,
            node="udder", name="udder")
    # head: a wedge snout pointing down-forward, a wet muzzle, ringed horns, drooping ear bar, sleepy triangle eyes
    X = lambda pts: [(x + dx, z) for x, z in pts]
    hd = m.carve(CREAM, X([(0.38, 0.86), (0.5, 1.08), (0.66, 1.06), (0.78, 0.74), (0.66, 0.62), (0.48, 0.7)]),
                 [(-0.17, 0.58), (0.17, 0.58), (0.17, 1.16), (-0.17, 1.16)], node="head", name="head")
    tex(hd, "cow-headhide", tex_hide(seed=12), normal=1.2, rough=0.85, box=2.5, contrast=0.6)
    mz = m.carve(BLUSH, X([(0.62, 0.58), (0.86, 0.64), (0.84, 0.82), (0.66, 0.8)]),
                 [(-0.18, 0.55), (0.18, 0.55), (0.18, 0.84), (-0.18, 0.84)], node="head", name="muzzle")
    tex(mz, "cow-muzzle", tex_serigraph(41, depth=0.12), normal=1.0, rough=0.3, box=4.0)
    for y in (-0.06, 0.06):   # nostrils: two small triangles on the muzzle's front face
        m.slab(INK, X([(0.855, 0.7), (0.865, 0.76), (0.84, 0.73)]), 0.04, loc=(0, y, 0), node="head", name="nostril")
    for y, sx in ((-0.11, 0.0), (0.11, -0.07)):
        hn = m.slab(BONE, X([(0.5 + sx, 1.0), (0.63 + sx, 1.0), (0.68 + sx, 1.22), (0.63 + sx, 1.22)]), 0.06,
                    loc=(0, y, 0), node="head", name="horn")
        tex(hn, f"cow-horn{y}", tex_rings(count=6), normal=1.0, rough=0.5, box=5.0, contrast=0.4)
    # ears: two flat flaps of hide as stiff cloth, rooted inside the head, drooping out to the sides
    for sgn, nm in ((-1, "earL"), (1, "earR")):
        g = []
        for j in range(6):                        # along the ear, root to tip
            yy = 0.12 + 0.27 * j / 5
            droop = 0.07 * (j / 5) ** 1.3
            g.append([(0.46 + 0.14 * i / 6 + dx, sgn * yy, 0.985 - droop - 0.02 * abs(i / 6 - 0.5)) for i in range(7)])
        sheet(m, CREAM, g, nm, nm)
    for y in (-0.175, 0.175):
        m.slab(INK, X([(0.6, 0.94), (0.7, 0.94), (0.65, 0.88)]), 0.02, loc=(0, y, 0), node="head", name="eye")
    # tail: a hanging square line, an octahedron tuft
    tail = [(-0.58 + dx, 0, 0.96), (-0.68 + dx, 0, 0.82), (-0.72 + dx, 0, 0.56)]
    m.tube(CREAM, dense_pts(tail, 0.04), 0.03, sides=4, smooth=False, name="tail")
    m.lathe(INK, [(0.0, 0.38), (0.07, 0.5), (0.0, 0.6)], sides=4, twist=45, loc=(-0.72 + dx, 0, 0), smooth=False,
            node="tuft", name="tuft")
    # the copy: one flat Isotype plane of the whole cow (legs and all), standing inside her at y = 0.02
    # its legs follow the far legs exactly, and it stands on their line (y = 0.15): at rest the legs hide inside them
    sil = [(-0.6, 0.52), (-0.515, 0.52), (-0.525, 0.1), (-0.435, 0.1), (-0.405, 0.52), (0.205, 0.52), (0.255, 0.1),
           (0.345, 0.1), (0.315, 0.52), (0.42, 0.56), (0.48, 0.7), (0.66, 0.62), (0.8, 0.7), (0.7, 1.02), (0.56, 1.06),
           (0.48, 0.98), (0.02, 1.04), (-0.56, 0.98)]
    cp = m.slab(COPY, X(sil), 0.016, loc=(0, 0.15, 0), node="copy", name="copy")
    tex(cp, "cow-copy", tex_serigraph(42, depth=0.06), normal=0.3, rough=0.9, box=2.0)

    B = [("root", (-0.1 + dx, 0, 0.6), (-0.1 + dx, 0, 0.75), None),
         ("spine.0", (-0.58 + dx, 0, 0.8), (-0.1 + dx, 0, 0.8), "root"),
         ("spine.1", (-0.1 + dx, 0, 0.8), (0.36 + dx, 0, 0.84), "spine.0"),
         ("head", (0.36 + dx, 0, 0.84), (0.7 + dx, 0, 0.84), "spine.1"),
         ("tail.0", (-0.58 + dx, 0, 0.96), (-0.68 + dx, 0, 0.82), "spine.0"),
         ("tail.1", (-0.68 + dx, 0, 0.82), (-0.72 + dx, 0, 0.56), "tail.0"),
         ("copy", (-0.05 + dx, 0.02, 0.62), (-0.05 + dx, 0.02, 0.92), "root")]   # a carry bone: no body weights
    for nm, (x, y, foot) in legs.items():
        B.append((f"leg.{nm}", (x + dx, y, 0.62), (foot + dx, y, 0.1), "spine.1" if nm[0] == "F" else "spine.0"))
    P = Pose(B)
    Z = (0, 0, 0)
    # idle: chewing (the head rolls a little on a slow beat), a slow tail swing, weight settling between hips
    idle = P.clip(96, {
        "head": [(1, Z), (24, (3, 4, -3)), (48, (0, -3, 0)), (72, (3, 4, 3)), (96, Z)],
        "tail.0": [(1, (0, 8, 0)), (48, (0, -8, 0)), (96, (0, 8, 0))],
        "tail.1": [(1, (0, 6, 0)), (56, (0, -10, 0)), (96, (0, 6, 0))],
        "spine.1": [(1, Z), (48, (0, 0, 1.5)), (96, Z)],
    }, interp="BEZIER")
    # signature: touched. A long lag; the head lifts; then the copy splits off behind her, a step back and aside,
    # and she turns her head to look at it. Two cows.
    split = (-0.8, 0.42, 0.0)
    sig = P.clip(72, {
        "head": [(1, Z), (16, Z), (26, (-6, 0, 0)), (40, (-4, 0, 28)), (72, (-4, 0, 30))],
        "spine.1": [(1, Z), (26, Z), (34, (0, 0, 4)), (72, (0, 0, 5))],
        "tail.0": [(1, Z), (30, Z), (36, (0, 25, 0)), (44, (0, -10, 0)), (52, (0, 4, 0)), (72, Z)],
        "tail.1": [(1, Z), (32, Z), (38, (0, 30, 0)), (46, (0, -15, 0)), (54, (0, 4, 0)), (72, Z)],
    }, loc={"copy": [(1, Z), (22, Z), (32, (split[0] * 1.08, split[1] * 1.08, 0)), (40, split), (72, split)]},
        interp="BEZIER", loop=False)
    # react: a beat of nothing, then a jolt: the head comes up, the copy jumps out and back (a double exposure that
    # flickers), the tail flicks; she settles as if nothing happened
    react = P.clip(40, {
        "head": [(1, Z), (8, Z), (12, (-12, 0, -5)), (22, (-8, 0, -4)), (40, Z)],
        "tail.0": [(1, Z), (10, Z), (14, (0, 30, 0)), (20, (0, -12, 0)), (30, Z), (40, Z)],
        "spine.0": [(1, Z), (8, Z), (12, (0, 0, 0)), (40, Z)],
        "leg.FR": [(1, Z), (9, Z), (12, (-12, 0, 0)), (18, Z), (40, Z)],
    }, loc={"copy": [(1, Z), (9, Z), (12, (-0.18, 0.2, 0.04)), (15, Z), (17, (-0.1, 0.12, 0)), (20, Z), (40, Z)]},
        interp="BEZIER", loop=False)
    rigid = {"spot": "spine.0", "udder": "spine.0", "head": "head", "tuft": "tail.1", "copy": "copy"}
    for nm in legs:
        rigid[f"hoof{nm}"] = f"leg.{nm}"
    ear = Cloth(pin="head", pin_fn=lambda co: abs(co.y) < 0.175, mass=0.12, stiffness=25.0, bending=6.0, air=3.0,
                gust=0.5)
    return Rig(bones=B, deform=["body"], rigid=rigid, carry=["copy"], cloth={"earL": ear, "earR": ear},
               clips={"idle": idle, "signature": sig, "react": react})


rig.main("planes", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})
