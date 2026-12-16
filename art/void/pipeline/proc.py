"""Procedural tools for the Void's characters (round 8 spike). Rules instead of hand-placed coordinates: noise
displacement, scatter over a surface, jagged and fringed edges, and small generated textures.

Use with kit.py's Model `m`: every function adds or changes parts through the kit, so the contact and silhouette
checks still apply. Textures are value-only (greyscale) and multiply the vertex colours, so palettes still recolour
a textured part. Personality goes in as parameters: `count`/`min_dist` (sparse <-> dense), `jitter` (regular <->
erratic), the cone's `tip` (sharp <-> round), `amp` (smooth <-> rough).
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector, noise

import kit


# ---------------------------------------------------------------- geometry
def displace(o, amp, scale=2.0, seed=0, along="normal", keep_below=None):
    """Push every vertex of part `o` by fractal noise: along its normal, or radially from the z axis ("radial").
    keep_below: vertices under this z stay put (so a hem keeps touching the floor)."""
    off = Vector((seed * 7.31, seed * 3.17, seed * 1.93))
    me = o.data
    me.calc_normals_split() if hasattr(me, "calc_normals_split") else None
    for v in me.vertices:
        if keep_below is not None and v.co.z < keep_below:
            continue
        n = noise.fractal(v.co * scale + off, 0.6, 2.0, 3)
        if along == "radial":
            d = Vector((v.co.x, v.co.y, 0))
            d = d.normalized() if d.length > 1e-6 else Vector((0, 0, 0))
        else:
            d = v.normal
        v.co += d * n * amp
    me.update()
    return o


def _cone(bm, base, axis, r, length, sides, tip):
    """A cone from `base` along `axis`. tip 0 is a point (kiki); tip 1 ends in a cap as wide as the base (bouba)."""
    axis = axis.normalized()
    a = Vector((0, 0, 1)) if abs(axis.z) < 0.9 else Vector((1, 0, 0))
    u = axis.cross(a).normalized(); w = axis.cross(u)
    ring0 = [bm.verts.new(base + (u * math.cos(2 * math.pi * k / sides) + w * math.sin(2 * math.pi * k / sides)) * r) for k in range(sides)]
    end = base + axis * length
    if tip <= 1e-3:
        apex = bm.verts.new(end)
        for k in range(sides):
            bm.faces.new((ring0[k], ring0[(k + 1) % sides], apex))
    else:
        ring1 = [bm.verts.new(end + (u * math.cos(2 * math.pi * k / sides) + w * math.sin(2 * math.pi * k / sides)) * r * tip) for k in range(sides)]
        for k in range(sides):
            bm.faces.new((ring0[k], ring0[(k + 1) % sides], ring1[(k + 1) % sides], ring1[k]))
        bm.faces.new(ring1)
    bm.faces.new(list(reversed(ring0)))


def scatter(m, c, target, count, length, radius, *, region=None, min_dist=0.05, jitter=0.2, comb=None, comb_mix=0.0,
            tip=0.0, sides=5, sink=0.4, seed=1, node="body", name="spines", size_noise=0.0, size_scale=3.0):
    """Cones scattered over part `target`'s surface (area-weighted, Poisson-disk spaced by min_dist), each along the
    surface normal, bent toward `comb` by comb_mix (0 bristling, 1 combed flat like fur). region(p, n) -> bool keeps
    only some places. Length varies by `jitter` at random and by `size_noise` smoothly over the surface."""
    rnd = random.Random(seed)
    mw = target.matrix_world
    tris = []
    for p in target.data.polygons:
        vs = [mw @ target.data.vertices[i].co for i in p.vertices]
        for k in range(1, len(vs) - 1):
            a, b, cc = vs[0], vs[k], vs[k + 1]
            area = (b - a).cross(cc - a).length / 2
            if area > 1e-9:
                tris.append((a, b, cc, ((b - a).cross(cc - a)).normalized(), area))
    if not tris:
        raise SystemExit(f"scatter {name}: target {target.name} has no faces")
    total = sum(t[4] for t in tris)
    picks, tries = [], 0
    while len(picks) < count and tries < count * 400:
        tries += 1
        x = rnd.random() * total
        for a, b, cc, n, area in tris:
            x -= area
            if x <= 0:
                break
        r1, r2 = rnd.random(), rnd.random()
        if r1 + r2 > 1:
            r1, r2 = 1 - r1, 1 - r2
        p = a + (b - a) * r1 + (cc - a) * r2
        if region and not region(p, n):
            continue
        if any((p - q).length < min_dist for q, _ in picks):
            continue
        picks.append((p, n))
    if len(picks) < count:
        raise SystemExit(f"scatter {name}: placed {len(picks)} of {count}; loosen region or min_dist")
    bm = bmesh.new()
    off = Vector((seed * 1.7, seed * 2.9, seed * 0.3))
    for p, n in picks:
        axis = n.lerp(Vector(comb).normalized(), comb_mix) if comb else n
        f = 1 + jitter * (rnd.random() * 2 - 1) + size_noise * noise.noise(p * size_scale + off)
        L = max(length * f, length * 0.2)
        _cone(bm, p - axis.normalized() * radius * sink, axis, radius * (0.6 + 0.4 * f), L, sides, tip)
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=False)


def jag(o, zmax, depth, teeth, seed=0, jitter=0.5):
    """Cut a jagged hem: vertices below zmax drop or lift in a saw pattern around the z axis (`teeth` per turn),
    each tooth's depth varied by `jitter`. Geometry, so it shows in the silhouette."""
    rnd = random.Random(seed)
    tooth = [1 + jitter * (rnd.random() * 2 - 1) for _ in range(teeth)]
    for v in o.data.vertices:
        if v.co.z > zmax:
            continue
        a = (math.atan2(v.co.y, v.co.x) / (2 * math.pi)) % 1 * teeth
        i, f = int(a) % teeth, a - int(a)
        saw = 1 - abs(f * 2 - 1)            # 0 at the gaps, 1 at a tooth's point
        k = (zmax - v.co.z) / max(zmax, 1e-6)
        v.co.z -= depth * tooth[i] * (1 - saw) * k
    o.data.update()
    return o


# ---------------------------------------------------------------- textures (value only; colour stays in vertex colours)
def _uv_cylinder(o, z0, z1, repeat=1.0, v_repeat=1.0):
    """Cylindrical UVs about the z axis: u around (`repeat` times), v up (`v_repeat` times between z0 and z1).
    With the default v_repeat=1 a pattern repeats only around the body and stretches up it; for square texels pass
    v_repeat ~= repeat * (z1 - z0) / (2 * pi * mean radius). Fixes faces that cross the seam."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        us = []
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            us.append(((math.atan2(co.y, co.x) / (2 * math.pi)) % 1.0, (co.z - z0) / max(z1 - z0, 1e-6)))
        if max(u for u, _ in us) - min(u for u, _ in us) > 0.5:
            us = [(u + 1 if u < 0.5 else u, v) for u, v in us]
        for li, (u, v) in zip(poly.loop_indices, us):
            uv.data[li].uv = (u * repeat, v * v_repeat)
    return uv


def _image(name, arr):
    """A packed Blender image from an (h, w, 4) float array in 0..1."""
    h, w, _ = arr.shape
    im = bpy.data.images.new(name, w, h, alpha=True)
    im.pixels.foreach_set(arr[::-1].astype(np.float32).ravel())
    im.pack()
    return im


def height_to_normal(hgt, strength):
    """A tangent-space normal map (0..1 RGB) from a height field."""
    gy, gx = np.gradient(hgt)
    n = np.dstack((-gx * strength, gy * strength, np.ones_like(hgt)))
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return n * 0.5 + 0.5


def pattern(kind, size=128, seed=0, **k):
    """A value pattern and a height field, both (size, size) in 0..1.
    pleats: vertical folds (k: count); weave: a basket weave (k: count); spots: noise blotches (k: scale, cut);
    grain: fine fractal noise (k: scale)."""
    y, x = np.mgrid[0:size, 0:size] / size
    if kind == "pleats":
        hgt = 0.5 + 0.5 * np.sin(x * 2 * math.pi * k.get("count", 12)) ** 3
        val = 0.82 + 0.18 * hgt
    elif kind == "weave":
        n = k.get("count", 16)
        cx, cy = (x * n) % 1, (y * n) % 1
        checker = ((np.floor(x * n) + np.floor(y * n)) % 2).astype(float)
        hgt = np.where(checker > 0, np.sin(cx * math.pi), np.sin(cy * math.pi))
        val = 0.78 + 0.22 * hgt
    elif kind in ("spots", "grain"):
        s = k.get("scale", 6.0)
        hgt = np.array([[noise.fractal(Vector((i / size * s, j / size * s, seed * 0.37)), 0.55, 2.0, 4)
                         for i in range(size)] for j in range(size)])
        hgt = (hgt - hgt.min()) / max(np.ptp(hgt), 1e-6)
        val = np.where(hgt > k.get("cut", 0.6), 0.55, 1.0) if kind == "spots" else 0.8 + 0.2 * hgt
    else:
        raise SystemExit(f"pattern: unknown kind {kind}")
    return val, hgt


def texture(o, name, val, hgt=None, normal_strength=0.0, alpha=None, roughness=0.9, uv=None, interp="Closest"):
    """Give part `o` its own material: base colour = vertex colour x value image; an optional normal map from the
    height field; an optional alpha mask (clipped at 0.5, double-sided). uv: (z0, z1, repeat[, v_repeat]) for cylindrical
    UVs (see _uv_cylinder: without v_repeat the pattern stretches up the body). interp: "Closest" (crisp texels) or
    "Linear" (smooth edges, for large value maps like patches).
    Must be called after the part is made and before kit.build joins it (the join keeps material slots)."""
    if uv:
        _uv_cylinder(o, *uv)
    if not o.data.uv_layers:
        raise SystemExit(f"texture {name}: {o.name} has no UVs; pass uv=(z0, z1, repeat)")
    rgba = np.dstack((val, val, val, alpha if alpha is not None else np.ones_like(val)))
    mat = bpy.data.materials.new(f"MAT-tex-{name}"); mat.use_nodes = True
    nt = mat.node_tree; bsdf = nt.nodes["Principled BSDF"]
    vc = nt.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "Col"
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = _image(f"{name}-val", rgba); tx.interpolation = interp
    mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"; mul.inputs["Factor"].default_value = 1.0
    nt.links.new(vc.outputs["Color"], mul.inputs[6]); nt.links.new(tx.outputs["Color"], mul.inputs[7])
    nt.links.new(mul.outputs[2], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = roughness
    if alpha is not None:
        nt.links.new(tx.outputs["Alpha"], bsdf.inputs["Alpha"])
        mat.blend_method = "CLIP" if hasattr(mat, "blend_method") else None
        mat.use_backface_culling = False
        if hasattr(mat, "surface_render_method"):
            mat.surface_render_method = "DITHERED"
    if hgt is not None and normal_strength:
        nm = nt.nodes.new("ShaderNodeTexImage")
        n = height_to_normal(hgt, normal_strength)
        nm.image = _image(f"{name}-nrm", np.dstack((n, np.ones_like(hgt))))
        nm.image.colorspace_settings.name = "Non-Color"; nm.interpolation = "Linear"
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(nm.outputs["Color"], nmap.inputs["Color"]); nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    o.data.materials.clear(); o.data.materials.append(mat)
    return mat


def fringe(m, c, ring_z, radius, height, teeth, *, seed=0, jitter=0.5, sides=24, node="body", name="fringe", z_top=None,
           oval=(1.0, 1.0)):
    """A tattered hem: an open band (no caps) around the z axis from ring_z - height to ring_z, cut by an alpha mask
    of `teeth` ragged tongues. Alpha geometry is invisible to the kit's silhouette checks, so keep it a fringe on a
    body that already reads, not the shape itself."""
    rnd = random.Random(seed)
    zt = ring_z if z_top is None else z_top
    bm = bmesh.new()
    top = [bm.verts.new((radius * oval[0] * math.cos(2 * math.pi * k / sides), radius * oval[1] * math.sin(2 * math.pi * k / sides), zt)) for k in range(sides)]
    bot = [bm.verts.new((radius * 1.08 * oval[0] * math.cos(2 * math.pi * k / sides), radius * 1.08 * oval[1] * math.sin(2 * math.pi * k / sides), ring_z - height)) for k in range(sides)]
    for k in range(sides):
        bm.faces.new((bot[k], bot[(k + 1) % sides], top[(k + 1) % sides], top[k]))
    o = m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=True)
    size = 128
    y, x = np.mgrid[0:size, 0:size] / size        # y: 0 top of the image ... 1 bottom; the band's v runs bottom (0) to top (1)
    t = x * teeth
    i, f = np.floor(t).astype(int) % teeth, t - np.floor(t)
    depth = np.array([0.45 + jitter * 0.5 * (rnd.random() * 2 - 1) for _ in range(teeth)])[i]
    tongue = 1 - np.abs(f * 2 - 1) ** 1.5            # 1 at a tongue's middle
    v_up = 1 - y                                     # height above the band's bottom, 0..1
    alpha = (v_up > depth * (1 - tongue)).astype(float)
    val = 0.85 + 0.15 * v_up
    texture(o, name + f"-{m.id}", val, alpha=alpha, uv=(ring_z - height, zt, 1.0))
    return o
