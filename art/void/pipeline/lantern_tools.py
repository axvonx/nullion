"""Lantern creatures, round 8: the language's own helpers (profiles, ribs, cloth curtains, spines, the key builder).

Keys are written in the armature's axes and converted to each bone's local axes here, so a clip reads the same
for every bone: X pitches the bone's far end toward the front (-y), Y rolls it toward +x, Z yaws it so the front
turns toward +x. Values are degrees.
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector, noise

import kit
import proc
from rig import Clip

R = math.radians


# ---------------------------------------------------------------- profiles and the lantern's ribs
def dens(pts, n):
    """Resample an open polyline (2D or 3D) to n points evenly by arc length: edge loops for the joints to bend."""
    P = [Vector(p) if len(p) == 3 else Vector((p[0], p[1], 0.0)) for p in pts]
    L = [0.0]
    for a, b in zip(P, P[1:]):
        L.append(L[-1] + (b - a).length)
    out = []
    for k in range(n):
        s = L[-1] * k / (n - 1)
        i = max(j for j in range(len(L) - 1) if L[j] <= s + 1e-9) if s < L[-1] else len(L) - 2
        t = (s - L[i]) / max(L[i + 1] - L[i], 1e-9)
        p = P[i].lerp(P[i + 1], min(max(t, 0), 1))
        out.append(tuple(p) if len(pts[0]) == 3 else (p.x, p.y))
    return out


def prof_r(profile, z):
    best = 0.0
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        if min(z0, z1) <= z <= max(z0, z1) and z0 != z1:
            best = max(best, r0 + (r1 - r0) * (z - z0) / (z1 - z0))
    if best <= 0:
        raise SystemExit(f"prof_r: profile has no surface at z={z}")
    return best


def ribs(m, c, profile, zs, loc=(0, 0, 0), rot=(0, 0, 0), oval=(1.0, 1.0), out=0.02, h=0.022, node="body",
         twist=0.0, sides=None, notch=0, name="rib"):
    """Raised rib bands (the lantern's bamboo hoops). notch > 0 cuts that many radiolarian teeth into each band's
    outer edge (alternate ring vertices pushed out), so the hoop also notches the silhouette."""
    outs = []
    for i, z in enumerate(zs):
        r = prof_r(profile, z)
        o = m.lathe(c, [(r - 0.015, z - h), (r + out, z), (r - 0.015, z + h)], loc=loc, rot=rot, oval=oval,
                    node=node, twist=twist, sides=sides, name=f"{name}{i}")
        outs.append(o)
    return outs


def xf(p, loc=(0, 0, 0), rot=(0, 0, 0)):
    """A local point through Blender's XYZ Euler rotation, then moved to loc."""
    v = Euler([R(a) for a in rot], "XYZ").to_matrix() @ Vector(p)
    return tuple(v + Vector(loc))


def uv_box(o):
    """Cube-projected UVs, for flat props (blades, panels) that cylindrical UVs would smear."""
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.cube_project(cube_size=1.0); bpy.ops.object.mode_set(mode="OBJECT")


# ---------------------------------------------------------------- textures of the language
def washi(size=128, seed=0, ribs_n=0, fibre=(8.0, 14.0), contrast=0.14, rib_h=0.4):
    """Lantern paper: fibres (noise, a little stretched) and, optionally, the shadow of ribs behind the paper."""
    y, x = np.mgrid[0:size, 0:size] / size
    f = np.array([[noise.fractal(Vector((i / size * fibre[0], j / size * fibre[1], seed * 0.7)), 0.6, 2.2, 4)
                   for i in range(size)] for j in range(size)])
    f = (f - f.min()) / max(np.ptp(f), 1e-6)
    hgt = 0.6 * f
    if ribs_n:
        hgt = hgt + rib_h * (np.abs(np.sin(y * math.pi * ribs_n)) ** 8)
    val = 1 - contrast + contrast * f
    return val, hgt


def knit(size=128, cols=14, rows=18, seed=0, drift=0.18):
    """Stockinette: rows of V stitches whose columns drift out of register (NaN: the pattern doesn't add up)."""
    y, x = np.mgrid[0:size, 0:size] / size
    rnd = np.random.default_rng(seed)
    shift = np.cumsum(rnd.normal(0, drift, rows))           # each row slips a little further
    r = np.floor(y * rows).astype(int) % rows
    xx = x * cols + shift[r]
    fy = (y * rows) % 1
    fx = xx % 1
    v = 1 - np.abs((np.abs(fx - 0.5) * 2) - fy)            # the V of a stitch
    hgt = np.clip(v, 0, 1) ** 1.5
    pill = np.array([[noise.noise(Vector((i / size * 30, j / size * 30, seed))) for i in range(size)] for j in range(size)])
    hgt = hgt + 0.25 * (pill > 0.45)
    val = 0.8 + 0.2 * hgt
    return val, hgt


def panels(size=128, cols=6, rows=8, wear=0.5, seed=0):
    """Riveted panels on a grid, worn bright along one column (where the bot repeats its one motion)."""
    y, x = np.mgrid[0:size, 0:size] / size
    gx, gy = (x * cols) % 1, (y * rows) % 1
    seam = ((gx < 0.04) | (gy < 0.05)).astype(float)
    rv = (((gx - 0.12) ** 2 + (gy - 0.15) ** 2) < 0.004).astype(float)
    hgt = 0.5 - 0.5 * seam + 0.5 * rv
    worn = np.exp(-((x - 0.25) ** 2) / 0.004) * wear
    val = 0.82 + 0.12 * hgt + 0.2 * worn
    return np.clip(val, 0, 1), hgt


# ---------------------------------------------------------------- cloth: a curtain that splits into tongues
def curtain(m, c, z_top, z_bot, r_top, r_bot, *, cols=36, rows=14, split=0.45, tongue=3, seed=0, cut_max=4,
            taper=0.75, oval=(1.0, 1.0), yoff=0.0, node="skirt", name="skirt", arc=None):
    """A single-layer cloth band around the z axis, whole above `split` (fraction of rows) and below it torn into
    pointed tongues `tongue` columns wide (2 cloth, 1 gap), each a random 0..cut_max rows short. The jellyfish's
    fringe: one ragged edge, in the geometry (so it shows in the silhouette). arc=(a0, a1) degrees makes it an open
    sheet (a cape) instead of a ring."""
    rnd = random.Random(seed)
    ring = arc is None
    n = cols if ring else cols + 1
    a0, a1 = (0, 360) if ring else arc
    bm = bmesh.new()
    s_row = int(rows * split)
    ntong = math.ceil(cols / tongue)
    cut = [rnd.randint(0, cut_max) for _ in range(ntong)]
    V = {}
    for j in range(rows + 1):
        t = j / rows
        z = z_top + (z_bot - z_top) * t
        r = r_top + (r_bot - r_top) * t
        for i in range(n):
            a = R(a0 + (a1 - a0) * i / (cols if ring else cols))
            ti = i // tongue
            # inside a tongue, columns pull toward its middle as they near its tip
            if j > s_row:
                k = (j - s_row) / max(rows - cut[ti % ntong] - s_row, 1)
                mid = ti * tongue + (tongue - 1) / 2
                a = R(a0 + (a1 - a0) * (i + (mid - i) * taper * min(k, 1)) / cols)
            V[(j, i)] = bm.verts.new((r * oval[0] * math.cos(a), r * oval[1] * math.sin(a) + yoff, z))
    for j in range(rows):
        for i in range(cols):
            ti = i // tongue
            if j >= s_row:
                if i % tongue == tongue - 1:
                    continue                           # the gap between tongues
                if j >= rows - cut[ti % ntong]:
                    continue
            i1 = (i + 1) % n
            if not ring and i + 1 >= n:
                continue
            bm.faces.new((V[(j, i)], V[(j, i1)], V[(j + 1, i1)], V[(j + 1, i)]))
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context="VERTS")
    o = m._obj(bm, f"{m.id}-{name}")
    return m._done(o, c, node, smooth=True)


def sheet(m, c, corners, cols, rows, *, node, name, sag=0.0):
    """A flat cloth sheet from four corners (top-left, top-right, bottom-right, bottom-left): a swatch, a banner."""
    tl, tr, br, bl = (Vector(p) for p in corners)
    bm = bmesh.new()
    V = [[bm.verts.new(tl.lerp(tr, i / cols).lerp(bl.lerp(br, i / cols), j / rows)
                       + Vector((0, -sag * math.sin(math.pi * i / cols) * j / rows, 0)))
          for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=True)


# ---------------------------------------------------------------- spines: conical, varied (the radiolarian)
def spines(m, c, centre, n, length, radius, *, seed=0, jitter=0.5, tip=0.0, sides=6, bend=0.0, cone=None,
           axis_bias=(0, 0, 0), knob=None, knob_c=None, node="body", name="spine", sink=0.0, min_angle=18):
    """N tapered spines radiating from `centre` (Fibonacci directions, then jittered) like Haeckel's Phaeodaria:
    each a cone whose length and thickness vary (jitter), optionally curved (bend) and ending in a knob (a
    knitting needle's head). cone(dir) -> bool keeps only some directions. Returns the spine tips."""
    rnd = random.Random(seed)
    C = Vector(centre)
    dirs = []
    golden = math.pi * (3 - math.sqrt(5))
    N = n * 6
    for k in range(N):
        zz = 1 - 2 * (k + 0.5) / N
        rr = math.sqrt(1 - zz * zz)
        d = Vector((rr * math.cos(golden * k), rr * math.sin(golden * k), zz))
        d = (d + Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * 0.25 + Vector(axis_bias)).normalized()
        if cone and not cone(d):
            continue
        if any(d.angle(e) < R(min_angle) for e in dirs):
            continue
        dirs.append(d)
    rnd.shuffle(dirs)
    if len(dirs) < n:
        raise SystemExit(f"spines {name}: only {len(dirs)} directions fit; widen cone or lower min_angle")
    tips = []
    for i, d in enumerate(dirs[:n]):
        f = 1 + jitter * (rnd.random() * 2 - 1)
        L, r0 = length * f, radius * (0.7 + 0.3 * f)
        side = d.cross(Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))).normalized()
        b = bend * (rnd.random() * 2 - 1)
        p0 = C + d * sink
        pts = [p0 + d * (L * s) + side * (b * L * s * s) for s in (0, 0.33, 0.66, 1.0)]
        rad = [r0, r0 * 0.72, r0 * 0.42, r0 * tip]
        m.tube(c, pts, rad, sides=sides, node=node, smooth=False, name=f"{name}{i}")
        if knob:
            m.ball(knob_c or c, tuple(pts[-1]), knob * (0.8 + 0.4 * rnd.random()), sides=6, node=node,
                   name=f"{name}{i}k")
        tips.append(pts[-1])
    return tips


# ---------------------------------------------------------------- bones and keys
def rest_rot(head, tail):
    """A bone's rest rotation (armature space) for roll 0: Blender turns +Y onto the bone by the shortest arc."""
    d = (Vector(tail) - Vector(head)).normalized()
    if d.dot(Vector((0, -1, 0))) > 0.999:
        raise SystemExit("rest_rot: a bone pointing straight along -y has an ambiguous roll; tilt it a little")
    return Vector((0, 1, 0)).rotation_difference(d).to_matrix()


class Keys:
    """Collects keys written in armature axes and hands rig.Clip bone-local ones."""

    def __init__(self, bones):
        self.B = {}
        for name, head, tail, parent in bones:
            self.B[name] = rest_rot(head, tail)

    def local(self, bone, r):
        if bone not in self.B:
            raise SystemExit(f"keys: no bone {bone}")
        B = self.B[bone]
        W = Euler([R(a) for a in r], "XYZ").to_matrix()
        e = (B.inverted() @ W @ B).to_euler("XYZ")
        return tuple(math.degrees(a) for a in e)

    def clip(self, length, keys, interp="BEZIER", loop=True):
        out = {}
        for bone, ks in keys.items():
            lst = []
            for k in ks:
                if k[0] == "loc":
                    _, f, v = k
                    B = self.B[bone]
                    lst.append(("loc", f, tuple(B.inverted() @ Vector(v))))
                else:
                    f, r = k
                    if f < 1 or f > length:
                        raise SystemExit(f"keys: {bone} frame {f} outside 1..{length}")
                    lst.append((f, self.local(bone, r)))
            out[bone] = lst
        return Clip(length, out, interp=interp, loop=loop)
