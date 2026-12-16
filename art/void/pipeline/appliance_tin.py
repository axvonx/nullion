"""Appliance toys, round 8: the language's own vocabulary and procedural detail, shaped for rigging.

Tin is rigid. A wind-up toy moves at its hinges, so every tin shell (drum, slab, cap, foot) is a rigid part riding
one bone, and the only things that bend are the parts a toy maker would make soft: rubber bellows hoses (arms, a
neck), a rubber cord tail, a strand of yarn. Those are the deforming meshes, built with a rib per ring so automatic
weights bend them like an accordion, not a tube of jelly.

Detail comes from how these objects are made and finished:
- lithographed tin (offset-printed in halftone, so prints sit slightly out of register): litho_knit, litho_panel;
- crinkle enamel (the wrinkled matte paint of mid-century instrument cases): crinkle;
- chrome and glass gloss, enamel half-gloss, rubber and crepe matte: finish() sets roughness and metal per part;
- rivets in regular rows, pilled bobbles scattered (proc.scatter), a crepe streamer with a cut, ragged end (alpha).
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector, noise

import kit
import proc
from kit import rounded, INK, STEEL

TINRED = "#d23a3a"   # joint caps and tin feet (Robby's red)
BRASS = "#e8b850"    # the wind-up key: painted brass tin
GLASS = "#c4e4ec"    # valve glass
RUBBER = "#26222b"   # bellows hoses and cords


# ---------------------------------------------------------------- materials
def finish(o, rough, metal=0.0):
    """Give a part its own roughness/metal (vertex colour stays the base colour, so palettes still apply)."""
    key = f"MAT-fin-r{rough:.2f}-m{metal:.2f}"
    mat = bpy.data.materials.get(key)
    if mat is None:
        mat = bpy.data.materials["MAT-vc"].copy()
        mat.name = key
        b = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
        b.inputs["Roughness"].default_value = rough
        b.inputs["Metallic"].default_value = metal
    o.data.materials.clear()
    o.data.materials.append(mat)
    return o


def tex(o, name, val, hgt, nstr, rough, metal=0.0, alpha=None, interp="Linear"):
    """proc.texture plus metal; the part must already have UVs. Normal strength stays near 1: the form reads first."""
    mat = proc.texture(o, name, val, hgt, normal_strength=nstr, roughness=rough, alpha=alpha, interp=interp)
    b = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Metallic"].default_value = metal
    return mat


# ---------------------------------------------------------------- UVs
def uv_box(o, scale=1.0):
    """Box projection in world units * scale: each face takes the plane its normal faces most."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for p in me.polygons:
        n = p.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        a, b = {0: (1, 2), 1: (0, 2), 2: (0, 1)}[ax]
        for li in p.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = (co[a] * scale, co[b] * scale)
    return uv


def uv_cyl(o, cx, cy, z0, z1, repeat=1.0, v_repeat=1.0):
    """Cylindrical UVs about a vertical axis through (cx, cy): u around (`repeat` tiles), v up (`v_repeat` tiles, so a
    pattern keeps its proportions instead of stretching up the body); seam faces fixed."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        us = []
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            us.append(((math.atan2(co.y - cy, co.x - cx) / (2 * math.pi)) % 1.0, (co.z - z0) / max(z1 - z0, 1e-6)))
        if max(u for u, _ in us) - min(u for u, _ in us) > 0.5:
            us = [(u + 1 if u < 0.5 else u, v) for u, v in us]
        for li, (u, v) in zip(poly.loop_indices, us):
            uv.data[li].uv = (u * repeat, v * v_repeat)
    return uv


def uv_grid(o, cols, rows):
    """For a sheet built row-major by sheet(): u across, v down (v=1 at the top row)."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        for li in poly.loop_indices:
            vi = me.loops[li].vertex_index
            j, i = divmod(vi, cols + 1)
            uv.data[li].uv = (i / cols, 1 - j / rows)
    return uv


# ---------------------------------------------------------------- patterns (value, height), 0..1
def _fractal(size, scale, seed, octaves=4):
    return np.array([[noise.fractal(Vector((i / size * scale, j / size * scale, seed * 0.71)), 0.55, 2.0, octaves)
                      for i in range(size)] for j in range(size)])


def _norm01(a):
    return (a - a.min()) / max(np.ptp(a), 1e-6)


def crinkle(size=128, scale=14.0, seed=0):
    """Crinkle-finish enamel: a dense wrinkle (ridged noise), matte, barely changing the value."""
    h = _norm01(1 - np.abs(_fractal(size, scale, seed, 3)))
    return 0.9 + 0.1 * h, h ** 2


def litho_knit(size=128, cols=6, rows=4, drift=0.12, seed=0):
    """Stockinette printed on tin, carried in ink, not relief: vertical columns of V stitches (taller than wide, a dark
    gap between columns). Two passes: the light key print in register, and a darker shadow pass printed out of
    register, its offset drifting across the sheet (the pattern slides off its own stitches: NaN's 'slightly wrong').
    Returns (value, height); the height is the key print, for a faint normal only."""
    y, x = np.mgrid[0:size, 0:size] / size
    def stitch(xx, yy):
        cx, cy = (xx * cols) % 1, (yy * rows) % 1
        leg = 0.36 - 0.26 * cy                          # each V: legs wide at the top, meeting at the bottom
        v = np.exp(-((np.abs(cx - 0.5) - leg) ** 2) / 0.006)
        gap = np.clip((np.abs(cx - 0.5) - 0.44) / 0.06, 0, 1)
        return np.clip(v * (1 - gap), 0, 1), gap
    key, gap = stitch(x, y)
    off = drift * (0.4 + 0.6 * x) + 0.02 * np.sin(y * 9 + seed)
    shadow, _ = stitch(x + off, y + off * 0.6)
    val = 0.6 + 0.4 * key - 0.22 * shadow * (1 - key) - 0.15 * gap
    return np.clip(val, 0, 1), key


def litho_panel(size=256, seams=(0.25, 0.75), rivet_cols=10, wear_u=(), wear_w=0.06):
    """Printed tin panel: embossed horizontal seams with a printed rivet row along each, and lighter rubbed bands
    (worn print) at wear_u, where a limb has swung past the same place forever."""
    y, x = np.mgrid[0:size, 0:size] / size
    v = 1 - y
    h = np.zeros((size, size))
    val = np.ones((size, size)) * 0.92
    for s in seams:
        h += np.clip(1 - np.abs(v - s) * size / 3.0, 0, 1)
        for k in range(rivet_cols):
            d = np.hypot((x - (k + 0.5) / rivet_cols) * 2.2, v - s - 0.04)
            dot = np.clip(1 - d * size / 5.0, 0, 1)
            h += dot
            val -= 0.25 * (dot > 0.2)
    for u in wear_u:
        du = np.minimum(np.abs(x - u), 1 - np.abs(x - u))
        val += 0.12 * np.clip(1 - du / wear_w, 0, 1) * (0.6 + 0.4 * _norm01(_fractal(size, 30, 3, 2)))
    return np.clip(val, 0, 1), np.clip(h, 0, 1)


def hide(size=128, seed=0):
    """Soft enamel 'hide': a slow orange-peel undulation only (smooth enamel, like the SK 5 case)."""
    a = _norm01(_fractal(size, 4.0, seed, 2))
    return 0.95 + 0.05 * a, a


def crepe(size=128, seed=0):
    """Mourning crepe: fine crimped ridges running down the cloth, crossed by irregular crinkles."""
    y, x = np.mgrid[0:size, 0:size] / size
    n = _fractal(size, 18.0, seed, 3)
    h = _norm01(np.sin((x * 46 + n * 2.0) * math.pi) * 0.6 + n)
    return 0.85 + 0.15 * h, h


def grain(size=64, scale=10.0, seed=0):
    return proc.pattern("grain", size=size, scale=scale, seed=seed)


def ragged_end(size=128, teeth=5, depth=0.22, seed=0):
    """Alpha for a strip cut with scissors at its free end: v=0 is the bottom; a few uneven notches."""
    rnd = random.Random(seed)
    y, x = np.mgrid[0:size, 0:size] / size
    v = 1 - y
    t = x * teeth
    i, f = np.floor(t).astype(int) % teeth, t - np.floor(t)
    d = np.array([depth * (0.5 + rnd.random()) for _ in range(teeth)])[i]
    edge = d * np.abs(f * 2 - 1) ** 0.7
    return (v > edge).astype(float)


# ---------------------------------------------------------------- the vocabulary (r6 helpers, with nodes)
def st(m, *a, **k):
    """m.stick after refreshing the depsgraph (the kit's ray otherwise misses parts built just before it)."""
    bpy.context.view_layer.update()
    return m.stick(*a, **k)


def chamfer(x0, x1, z0, z1, c):
    return [(x0 + c, z0), (x1 - c, z0), (x1, z0 + c), (x1, z1 - c), (x1 - c, z1), (x0 + c, z1), (x0, z1 - c), (x0, z0 + c)]


def slabbox(m, c, xs, ys, zs, ch=0.05, chy=None, n=0, **kw):
    f, s = chamfer(xs[0], xs[1], zs[0], zs[1], ch), chamfer(ys[0], ys[1], zs[0], zs[1], chy or ch)
    if n:
        f, s = rounded(f, n), rounded(s, n)
    return m.carve(c, f, s, **kw)


def drum(m, c, r, z0, z1, b=0.03, bulge=0.0, **kw):
    if not b:
        return m.lathe(c, [(0.0, z0), (r, z0), (r, z1), (0.0, z1)], **kw)
    prof = [(0.0, z0), (r - b, z0), (r, z0 + b)]
    if bulge:
        prof.append((r + bulge, (z0 + z1) / 2))
    prof += [(r, z1 - b), (r - b, z1), (0.0, z1)]
    return m.lathe(c, prof, **kw)


def cap_x(m, x0, x1, y, z, r, node, name="cap"):
    a, b = min(x0, x1), max(x0, x1)
    o = m.lathe(TINRED, [(0, 0), (r, 0), (r, b - a), (0, b - a)], loc=(a, y, z), rot=(0, 90, 0), node=node, name=name,
                sides=8 if r < 0.12 else 10)
    return finish(o, 0.3)


def cap_z(m, x, y, z0, z1, r, node, name="ring"):
    o = drum(m, TINRED, r, z0, z1, b=0, loc=(x, y, 0), node=node, name=name, sides=8 if r < 0.12 else 12)
    return finish(o, 0.3)


def wheel(m, x, y, z, r, w, node, name="wheel"):
    """A flat tin wheel, axis along x, a red hub on its outer face, a ring of spokes printed on as studs."""
    s = 1 if x >= 0 else -1
    o = m.lathe(INK, [(0, -w / 2), (r * 0.92, -w / 2), (r, -w / 4), (r, w / 4), (r * 0.92, w / 2), (0, w / 2)],
                loc=(x, y, z), rot=(0, 90, 0), sides=12, node=node, name=name)
    finish(o, 0.6)
    finish(st(m, TINRED, (x + s * 1.5, y + 0.003, z + 0.003), (-s, 0, 0), r * 0.45, disc=True, node=node,
              name=name + "hub"), 0.3)
    for k in range(6):
        a = 2 * math.pi * k / 6
        st(m, STEEL, (x + s * 1.5, y + r * 0.7 * math.cos(a), z + r * 0.7 * math.sin(a)), (-s, 0, 0), r * 0.1,
           sides=4, node=node, name=f"{name}stud{k}")


def tinfoot(m, x, h, l, w, node, name="foot", y=0.0):
    front = rounded(chamfer(x - w / 2, x + w / 2, 0.0, h, 0.035), 1)
    side = rounded([(y - l * 0.62, 0.0), (y + l * 0.38, 0.0), (y + l * 0.38, h), (y - l * 0.3, h), (y - l * 0.62, h * 0.45)], 1)
    return finish(m.carve(TINRED, front, side, node=node, name=name), 0.3)


def windkey(m, x, y_in, z, s=1.0, tilt=20, yaw=40, node="key", name="key"):
    """The cast constant: a brass key leaving the back turned `yaw` degrees out. Returns (head, tail) for its bone:
    the shaft axis, so turning the bone about its own Y turns the key."""
    L = 0.17 * s
    d = (math.sin(math.radians(yaw)), math.cos(math.radians(yaw)))
    finish(m.tube(BRASS, [(x - d[0] * 0.05, y_in - d[1] * 0.05, z), (x + d[0] * L, y_in + d[1] * L, z)], 0.026 * s,
                  sides=6, node=node, name=name + "shaft"), 0.25, 0.0)
    pts = []
    for k in range(20):
        t = 2 * math.pi * k / 20
        f = 0.40 + 0.60 * abs(math.sin(t))
        pts.append((0.075 * s + 0.075 * s * math.cos(t) * f, 0.16 * s * math.sin(t)))
    k = L - 0.06 * s
    finish(m.slab(BRASS, pts, 0.032 * s, loc=(x + d[0] * k, y_in + d[1] * k, z), rot=(tilt, 0, 90 - yaw), node=node,
                  name=name + "bow"), 0.25, 0.0)
    return (x, y_in, z), (x + d[0] * L, y_in + d[1] * L, z)


def panelface(m, cx, cz, s=1.0, eye=kit.AMBER, y0=-1.5, node="head", name="face", lens=None):
    for k, sx in enumerate((-1, 1)):
        if lens:
            finish(st(m, lens, (cx + sx * 0.068 * s, y0, cz + 0.05 * s), (0, 1, 0), 0.052 * s, disc=True, node=node,
                      name=f"{name}lens{k}"), 0.2, 0.9)
        st(m, eye, (cx + sx * 0.068 * s, y0, cz + 0.05 * s), (0, 1, 0), 0.026 * s, glow=True, node=node,
           name=f"{name}eye{k}")
    for k, dz in enumerate((-0.045, -0.085)):
        st(m, INK, (cx, y0, cz + dz * s), (0, 1, 0), 0.05 * s, scale=(1.3 - 0.25 * k, 0.22, 0.4), sides=4, node=node,
           name=f"{name}grille{k}")


# ---------------------------------------------------------------- bending parts
def _catmull(pts, n):
    """n points along a Catmull-Rom curve through pts (3D)."""
    P = [Vector(p) for p in pts]
    P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]
    seg = len(P) - 3
    out = []
    for k in range(n):
        t = k / (n - 1) * seg
        i = min(int(t), seg - 1)
        u = t - i
        p0, p1, p2, p3 = P[i], P[i + 1], P[i + 2], P[i + 3]
        out.append(0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u
                          + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3))
    return out


def bellows(m, c, pts, r, ribs, depth=0.22, taper=0.85, sides=10, node="flex", name="bellows", rough=0.75):
    """A rubber bellows hose through pts: `ribs` ridges, each one ring out and one ring in, so it has an edge loop
    every half-rib to bend on. Radius tapers from r to r*taper."""
    n = ribs * 2 + 1
    path = _catmull(pts, n)
    radii = []
    for k in range(n):
        rr = r * (1 + (taper - 1) * k / (n - 1))
        radii.append(rr * (1 - depth) if k % 2 else rr)
    radii[0] = radii[-1] = r * (1 - depth * 0.5) * (1 + (taper - 1) * 0.5)
    return finish(m.tube(c, path, radii, sides=sides, node=node, name=name), rough)


def cord(m, c, pts, r, n=14, taper=1.0, sides=8, node="flex", name="cord", rough=0.7):
    """A smooth rubber cord (tail, strand): n rings along a curve."""
    path = _catmull(pts, n)
    radii = [r * (1 + (taper - 1) * k / (n - 1)) for k in range(n)]
    return finish(m.tube(c, path, radii, sides=sides, node=node, name=name), rough)


def sheet(m, c, rows, cols, at, node):
    """A single-layer cloth sheet: at(i/cols, j/rows) -> (x, y, z), row 0 at the top. Row-major vertices."""
    bm = bmesh.new()
    vs = [[bm.verts.new(at(i / cols, j / rows)) for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    bm.verts.index_update()
    me = bpy.data.meshes.new(f"{m.id}-{node}")
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(f"{m.id}-{node}", me)
    bpy.context.scene.collection.objects.link(o)
    return m._done(o, c, node, smooth=True)


def lathe_r(profile, z):
    """The radius of a lathe profile [(r, z), ...] at height z (linear between points)."""
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        if z0 <= z <= z1 and z1 > z0:
            return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    raise SystemExit(f"lathe_r: z {z} outside the profile")
