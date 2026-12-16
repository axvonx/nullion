"""Helpers for the cloak language's round-8 rigs (lang_cloak_r8.py): edge loops cut into carved masses, cloth
sheets with cut hems, the language's own value patterns, and poses sampled on twos (Reiniger's stepped cut-outs).
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector, noise

import kit
import proc


# ---------------------------------------------------------------- geometry
def slice_loops(o, c, axis, levels):
    """Cut edge loops through a carved part along planes axis = level (axis 0 x, 1 y, 2 z). The carved silhouette is
    kept exactly (the cuts are planar), but the mass gets the loops automatic weights need to bend it."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    for lv in levels:
        co, no = [0, 0, 0], [0, 0, 0]
        co[axis], no[axis] = lv, 1
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(bm, geom=geom, plane_co=co, plane_no=no)
    bm.to_mesh(o.data); bm.free()
    # the cuts make new corners: repaint the part's one colour so no corner is left unset
    a = o.data.color_attributes["Col"]
    r, g, b = kit.hex_rgb(c)
    a.data.foreach_set("color_srgb", [r, g, b, 1.0] * len(a.data))
    o.data.update()
    return o


def sheet(m, c, rows, cols, at, node, name, uv_repeat=(1.0, 1.0)):
    """A single-layer cloth sheet: at(u, v, i, j) -> (x, y, z), u across 0..1, v down 0..1 (j == rows is the hem).
    UVs follow (u, v) so a woven texture lies along the cloth."""
    bm = bmesh.new()
    vs = [[bm.verts.new(at(i / cols, j / rows, i, j)) for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    uvs = {}
    for j in range(rows + 1):
        for i in range(cols + 1):
            uvs[(j, i)] =(i / cols * uv_repeat[0], (1 - j / rows) * uv_repeat[1])
    o = m._obj(bm, f"{m.id}-{name}")
    if len(o.data.vertices) != (rows + 1) * (cols + 1):
        raise SystemExit(f"sheet {name}: vertices merged ({len(o.data.vertices)}); the sheet folds onto itself")
    uv = o.data.uv_layers.new(name="UVMap")
    for poly in o.data.polygons:
        for li in poly.loop_indices:
            vi = o.data.loops[li].vertex_index
            j, i = divmod(vi, cols + 1)
            uv.data[li].uv = uvs[(j, i)]
    return m._done(o, c, node, smooth=True)


def uv_cube(o, size=1.0):
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.cube_project(cube_size=size); bpy.ops.object.mode_set(mode="OBJECT")
    return o


def path(pts, n):
    """n points evenly along a polyline (so a tube has a loop at every bend)."""
    pts = [Vector(p) for p in pts]
    segs = [(a, b, (b - a).length) for a, b in zip(pts, pts[1:])]
    total = sum(s[2] for s in segs)
    out = []
    for k in range(n):
        d = total * k / (n - 1)
        for a, b, L in segs:
            if d <= L + 1e-9:
                out.append(tuple(a.lerp(b, d / L if L else 0)))
                break
            d -= L
    return out


# ---------------------------------------------------------------- value patterns (value + height, 0..1)
def knit(size=128, rows=14, cols=10, seed=0):
    """Stocking-stitch Vs whose rows drift out of register (a random walk per row) with pilled fuzz: NaN's knit,
    'slightly wrong'."""
    rnd = random.Random(seed)
    y, x = np.mgrid[0:size, 0:size] / size
    r = np.floor(y * rows).astype(int)
    drift, walk = [], 0.0
    for _ in range(rows):
        walk += rnd.uniform(-0.18, 0.22)
        drift.append(walk)
    off = np.array(drift)[r % rows]
    u = (x * cols + off) % 1.0
    w = (y * rows) % 1.0
    d = np.abs(np.abs(u - 0.5) * 2 - w)
    hgt = np.clip(1 - d * 2.6, 0, 1)
    fuzz = np.array([[noise.noise(Vector((i * 0.31, j * 0.31, seed))) for i in range(size)] for j in range(size)])
    hgt = np.clip(hgt + 0.25 * (fuzz > 0.45), 0, 1)
    return 0.72 + 0.28 * hgt, hgt


def panels(size=128, n=4, seed=0):
    """Riveted panels on a grid, one deliberate exception (a panel left blank), worn bright down one band where the
    same motion repeats: the bot's shell."""
    y, x = np.mgrid[0:size, 0:size] / size
    cx, cy = (x * n) % 1, (y * n) % 1
    seam = (np.minimum(cx, 1 - cx) < 0.04) | (np.minimum(cy, 1 - cy) < 0.04)
    hgt = np.where(seam, 0.0, 0.7)
    for px, py in ((0.12, 0.12), (0.88, 0.12), (0.12, 0.88), (0.88, 0.88)):
        rv = (cx - px) ** 2 + (cy - py) ** 2 < 0.06 ** 2
        blank = (np.floor(x * n) == 2) & (np.floor(y * n) == 1)
        hgt = np.where(rv & ~blank, 1.0, hgt)
    grain = np.array([[noise.noise(Vector((i * 0.09, j * 0.9, seed))) for i in range(size)] for j in range(size)])
    wear = np.exp(-((x - 0.62) / 0.08) ** 2) * (0.6 + 0.4 * grain)
    val = 0.78 + 0.16 * hgt + 0.12 * wear
    return np.clip(val, 0, 1), hgt


def weave(size=128, count=28):
    """The reaper's close weave: proc's basket weave, finer, with a faint diagonal twill so it reads as cloth."""
    val, hgt = proc.pattern("weave", size=size, count=count)
    y, x = np.mgrid[0:size, 0:size] / size
    twill = 0.5 + 0.5 * np.sin((x + y) * 2 * math.pi * count / 2)
    hgt = 0.8 * hgt + 0.2 * twill
    return 0.86 + 0.14 * hgt, hgt


# ---------------------------------------------------------------- poses on twos
def _ease(t, kind):
    if kind == "lin":
        return t
    if kind == "snap":       # almost all of the move in the first frames, then a soft landing
        return 1 - (1 - t) ** 4
    if kind == "out":
        return 1 - (1 - t) ** 2
    if kind == "in":
        return t * t
    if kind == "hold":
        return 0.0
    return t * t * (3 - 2 * t)


def _at(poses, f):
    if f <= poses[0][0]:
        return poses[0][1]
    for a, b in zip(poses, poses[1:]):
        if a[0] <= f <= b[0]:
            kind = b[2] if len(b) > 2 else "io"
            t = (f - a[0]) / max(b[0] - a[0], 1e-6)
            e = _ease(t, kind)
            return tuple(x + (y - x) * e for x, y in zip(a[1], b[1]))
    return poses[-1][1]


def twos(length, rot=None, loc=None, step=2, stutter=()):
    """Key every bone on twos from a few drawn poses: rot/loc map bone -> [(frame, (x, y, z), ease?), ...]. Each
    sampled pose is held for `step` frames (Clip interp CONSTANT). `stutter` frames repeat the previous drawing,
    so a move catches like a jammed cut-out."""
    frames = list(range(1, length + 1, step))
    if frames[-1] != length:
        frames.append(length)
    keys = {}
    for kind, tracks in (("rot", rot or {}), ("loc", loc or {})):
        for bone, poses in tracks.items():
            out, prev = [], None
            for f in frames:
                v = prev if (f in stutter and prev is not None) else _at(poses, f)
                out.append(("loc", f, v) if kind == "loc" else (f, v))
                prev = v
            keys.setdefault(bone, []).extend(out)
    return keys


# ---------------------------------------------------------------- debugging only: other strip views
def patch_strip_view():
    """CLOAK_VIEW=<azimuth degrees> re-aims rig's strip camera (0 = from the front, 90 = from the right, 180 = from
    behind), writing <char>-strip-<az>.png beside the real strip. Debugging aid; the real strip is unchanged."""
    import os
    import rig
    az = os.environ.get("CLOAK_VIEW")
    if az is None:
        return
    az = float(az)
    orig = rig._strip

    def strip(arm, rg, p, per=6, size=260):
        orig(arm, rg, p, per, size)

        # _strip sets cam.location after creating it, so re-aim it after that via a frame-change handler
        def fix(scene, *_):
            cam = scene.camera
            if cam is not None and cam.name.startswith("cam"):
                d = 6.4
                cam.location = (d * math.sin(math.radians(az)), -d * math.cos(math.radians(az)), 1.6)
                cam.rotation_euler = (math.radians(84), 0, math.radians(az))
        bpy.app.handlers.frame_change_post.append(fix)
        orig(arm, rg, p.replace(".png", f"-{int(az)}.png"), per, size)
        bpy.app.handlers.frame_change_post.remove(fix)
    rig._strip = strip
