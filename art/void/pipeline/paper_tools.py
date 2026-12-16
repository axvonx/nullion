"""Folded paper (round 8) helpers: paper surfaces, a loft for creased bodies, cloth sheets, and clips posed on twos.

Paper rules carried from round 6 (lang_paper.py): every form is flat planes meeting at creases (flat shaded), markings
are printed on (value textures), and one flap per resident shows the sheet's other side.
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Euler, Vector

import proc
from rig import Clip

R = math.radians


# ---------------------------------------------------------------- geometry
def normal_of(P):
    n = Vector((0.0, 0.0, 0.0))
    for i in range(len(P)):
        a, b = P[i], P[(i + 1) % len(P)]
        n.x += (a.y - b.y) * (a.z + b.z); n.y += (a.z - b.z) * (a.x + b.x); n.z += (a.x - b.x) * (a.y + b.y)
    return n.normalized()


def panels(m, c, polys, t=0.014, node="body", glow=False, name="panel"):
    """A folded sheet: flat 3D polygons sharing crease edges, each given paper thickness t."""
    bm = bmesh.new()
    for poly in polys:
        P = [Vector(p) for p in poly]
        nrm = normal_of(P)
        f = [bm.verts.new(p - nrm * t / 2) for p in P]
        b = [bm.verts.new(p + nrm * t / 2) for p in P]
        bm.faces.new(f); bm.faces.new(list(reversed(b)))
        for i in range(len(P)):
            bm.faces.new((f[i], f[(i + 1) % len(P)], b[(i + 1) % len(P)], b[i]))
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, glow, False)


def loft(m, c, rings, node="body", name="loft"):
    """A closed body through rings of 3D points (same count each): a creased card with an edge loop per ring."""
    bm = bmesh.new()
    m._rings(bm, [[Vector(p) for p in r] for r in rings])
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, False, False)


def pleat(m, c, profile, n=9, inner=0.84, twist=0.0, hem=None, node="body", name="pleat"):
    """An accordion: a lathe whose section is a star of n folds. hem(k) lifts the bottom ring's k-th vertex."""
    bm = bmesh.new()
    rings = []
    for j, (r, z) in enumerate(profile):
        ring = []
        for k in range(2 * n):
            a = math.pi * k / n + R(twist)
            rr = r * (1.0 if k % 2 == 0 else inner)
            ring.append(Vector((math.cos(a) * rr, math.sin(a) * rr, z + (hem(k) if (hem and j == 0) else 0.0))))
        rings.append(ring)
    m._rings(bm, rings, cap0=True, cap1=profile[-1][0] > 1e-3)
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, False, False)


def sheet(m, c, fn, rows, cols, node, name="sheet"):
    """A single-layer grid sheet for cloth: fn(u, v) -> point, u across 0..1, v down 0..1 (dress() gives it UVs)."""
    bm = bmesh.new()
    vs = [[bm.verts.new(fn(i / cols, j / rows)) for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, False, False)


def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def path(pts, n):
    """n+1 points evenly along a polyline (edge loops for bending)."""
    P = [Vector(p) for p in pts]
    L = [0.0]
    for a, b in zip(P, P[1:]):
        L.append(L[-1] + (b - a).length)
    out = []
    for i in range(n + 1):
        s = L[-1] * i / n
        k = max(j for j in range(len(L) - 1) if L[j] <= s + 1e-9) if s < L[-1] else len(L) - 2
        t = (s - L[k]) / max(L[k + 1] - L[k], 1e-9)
        out.append(tuple(P[k].lerp(P[k + 1], t)))
    return out


# ---------------------------------------------------------------- paper surfaces (value textures x vertex colour)
def box_uv(o, scale=4.0):
    """UVs by dominant normal axis (a box projection): each paper facet gets the sheet's grain flat on it."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for p in me.polygons:
        n = p.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        u, v = [(1, 2), (0, 2), (0, 1)][ax]
        for li in p.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = (co[u] * scale, co[v] * scale)
    return uv


def _blur(a, k=1):
    for _ in range(k):
        a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
    return a


def _noise(size, cells, rnd, blur=2):
    g = np.array([[rnd.random() for _ in range(cells)] for _ in range(cells)])
    a = np.kron(g, np.ones((size // cells, size // cells)))
    return _blur(a, blur * size // cells // 2)


def washi(size=128, seed=0, fibres=130, length=(4, 15), base=0.93, cloud=0.05, fibre=0.07, cells=16):
    """Mulberry paper: cloudy formation plus long, slightly curved fibres that catch the light (tileable)."""
    rnd = random.Random(seed)
    val = base + cloud * (_noise(size, cells, rnd, 2) - 0.5) * 2
    hgt = np.zeros((size, size))
    for _ in range(fibres):
        x, y, a = rnd.random() * size, rnd.random() * size, rnd.random() * math.pi * 2
        L, bend, s = rnd.uniform(*length), rnd.uniform(-0.06, 0.06), rnd.choice((1, 1, -1))
        for i in range(int(L)):
            a += bend
            x, y = x + math.cos(a), y + math.sin(a)
            hgt[int(y) % size, int(x) % size] = 1.0
            val[int(y) % size, int(x) % size] += s * fibre
    hgt = _blur(hgt, 1) + 0.25 * _noise(size, cells * 2, rnd, 1)
    return np.clip(val, 0, 1), hgt / max(hgt.max(), 1e-6)


def kraft(size=128, seed=0, panel=4, rivets=True):
    """Kraft card printed as a robot's plating: fine grain, a printed panel grid, rivet dots, scuffs on the edges."""
    rnd = random.Random(seed)
    val, hgt = washi(size, seed, fibres=500, length=(3, 9), base=0.9, cloud=0.04, fibre=0.06, cells=64)
    y, x = np.mgrid[0:size, 0:size] / size
    cx, cy = (x * panel) % 1, (y * panel) % 1
    line = (np.minimum(cx, 1 - cx) < 0.018) | (np.minimum(cy, 1 - cy) < 0.018)
    val = np.where(line, val * 0.62, val)
    hgt = hgt - 0.6 * line
    if rivets:
        for ox, oy in ((0.1, 0.1), (0.9, 0.1), (0.1, 0.9), (0.9, 0.9)):
            d = np.hypot(cx - ox, cy - oy)
            val = np.where(d < 0.045, val * 0.55, val)
            val = np.where((d < 0.03) & (d > 0.0), val * 1.15, val)
            hgt = hgt + 0.8 * np.clip(1 - d / 0.045, 0, 1)
    return np.clip(val, 0, 1), hgt


def seigaiha(size=128, waves=4, seed=0):
    """Printed chiyogami: the overlapping 'blue sea wave' arcs, as value on top of washi grain."""
    val, hgt = washi(size, seed, fibres=120, base=0.95, cloud=0.03)
    y, x = np.mgrid[0:size, 0:size] / size * waves
    best_y = np.full(x.shape, -1e9)
    ring = np.zeros(x.shape)
    Rr = 0.5
    for row in range(-1, int(waves * 2) + 2):
        cy = row * 0.25
        off = 0.25 * (row % 2)
        for col in range(-1, waves + 2):
            cx = col * 0.5 + off
            d = np.hypot(x - cx, y - cy)
            inside = (d < Rr * 0.5) & (cy > best_y)
            best_y = np.where(inside, cy, best_y)
            ring = np.where(inside, d / (Rr * 0.5), ring)
    stripe = ((ring * 4) % 1) < 0.28
    val = np.where(stripe, val * 0.45, val)   # printed: a strong value line, no relief
    return np.clip(val, 0, 1), hgt


def foil(size=128, seed=0):
    """Foil paper: brushed in one direction."""
    rnd = random.Random(seed)
    st = np.array([rnd.random() for _ in range(size)])
    st = _blur(np.tile(st, (size, 1)).T, 1)
    val = 0.86 + 0.14 * st
    return val, st


def wound(size=128, turns=10, seed=0):
    """Yarn wound round the ball: stripes, slightly wandering."""
    y, x = np.mgrid[0:size, 0:size] / size
    rnd = random.Random(seed)
    w = np.sin((y + 0.03 * np.sin(x * 2 * math.pi * 3 + rnd.random() * 6)) * 2 * math.pi * turns)
    return 0.86 + 0.14 * (w + 1) / 2, (w + 1) / 2


_MATS = {}


def dress(o, name, pat, normal=4.0, rough=0.85, scale=4.0, uv="box"):
    """Give a part a paper surface: box UVs unless it already has some, then proc.texture. Parts dressed under the
    same name share one material (one pair of images in the GLB): the first call's pattern and settings win."""
    if uv == "box":
        box_uv(o, scale)
    key = f"{bpy.context.scene.name}:{name}"
    mat = _MATS.get(key)
    if mat is not None and mat.name in bpy.data.materials:
        o.data.materials.clear(); o.data.materials.append(mat)
        return mat
    val, hgt = pat
    mat = proc.texture(o, name, val, hgt, normal_strength=normal, roughness=rough)
    _MATS[key] = mat
    return mat


# ---------------------------------------------------------------- animation on twos
def rest_frames(bones):
    """Each bone's rest orientation (3x3, armature space) from a throwaway armature."""
    ad = bpy.data.armatures.new("tmp-frames")
    ob = bpy.data.objects.new("tmp-frames", ad)
    bpy.context.scene.collection.objects.link(ob)
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode="EDIT")
    eb = {}
    for n, h, t, p in bones:
        b = ad.edit_bones.new(n); b.head, b.tail = Vector(h), Vector(t)
        if p:
            b.parent = eb[p]
        eb[n] = b
    bpy.ops.object.mode_set(mode="OBJECT")
    out = {b.name: b.matrix_local.to_3x3() for b in ad.bones}
    bpy.data.objects.remove(ob); bpy.data.armatures.remove(ad)
    return out


def _ease(kind, t):
    if kind == "lin":
        return t
    if kind == "in":        # slow start, fast finish: a strike
        return t ** 3
    if kind == "out":       # fast start, slow finish: settling
        return 1 - (1 - t) ** 3
    if kind == "snap":      # holds, then jumps on the key
        return 1.0 if t >= 1 else 0.0
    if kind == "back":      # overshoots and settles: follow-through
        s = 1.9
        t -= 1
        return t * t * ((s + 1) * t + s) + 1
    if kind == "io":
        return t * t * (3 - 2 * t)
    raise SystemExit(f"ease {kind}?")


def _sample(ks, f):
    if f <= ks[0][0]:
        return Vector(ks[0][1])
    for a, b in zip(ks, ks[1:]):
        if a[0] <= f <= b[0]:
            t = (f - a[0]) / max(b[0] - a[0], 1e-9)
            e = _ease(b[2] if len(b) > 2 else "io", t)
            return Vector(a[1]).lerp(Vector(b[1]), e)
    return Vector(ks[-1][1])


def twos(B, length, tracks, step=2, loop=True):
    """A Clip posed on twos: tracks = {bone: [(frame, (rx, ry, rz)[, ease]), ("loc", frame, (x, y, z)[, ease])]},
    rotations in degrees about the WORLD axes at rest (x: pitch, + leans toward the front (-y); y: + tips the top
    toward +x; z: + turns counter-clockwise seen from above), locations in world metres. Sampled with the given ease
    every `step` frames, converted to bone-local and held (CONSTANT): a figure moved by hand between exposures."""
    fs = list(range(1, length + 1, step))
    if fs[-1] != length:
        fs.append(length)
    keys = {}
    for bone, ks in tracks.items():
        if bone not in B:
            raise SystemExit(f"twos: no bone {bone}")
        Bm = B[bone]
        rot = sorted([k for k in ks if k[0] != "loc"], key=lambda k: k[0])
        loc = sorted([k[1:] for k in ks if k[0] == "loc"], key=lambda k: k[0])
        out, prev = [], None
        for f in fs if rot else []:
            v = _sample(rot, f)
            M = Bm.transposed() @ Euler([R(x) for x in v], "XYZ").to_matrix() @ Bm
            e = M.to_euler("XYZ", prev) if prev else M.to_euler("XYZ")
            prev = e
            out.append((f, tuple(math.degrees(x) for x in e)))
        for f in fs if loc else []:
            out.append(("loc", f, tuple(Bm.transposed() @ _sample(loc, f))))
        keys[bone] = out
    return Clip(length, keys, interp="CONSTANT", loop=loop)
