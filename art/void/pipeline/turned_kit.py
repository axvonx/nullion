"""Helpers for language `turned`, round 8: lathe bodies dense enough to bend, painted with vertex colour per face
(colour is paint, not parts), plus the language's own surface textures (turning lines, wood grain under lacquer,
knit, rose-engine guilloche, hide) as value + normal maps with per-material roughness.

Coordinates: a character faces -y. Around the body, `a` is the angle from the front (radians, + toward +x) and
`s` the arc length from the front centre line at that height, so painted shapes are drawn on the surface in (s, z).
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector, noise

import kit
import proc


# ---------------------------------------------------------------- profiles
def _catmull(keys, step):
    P = [keys[0]] + list(keys) + [keys[-1]]
    L = [math.dist(keys[i], keys[i + 1]) for i in range(len(keys) - 1)]
    tot = sum(L)
    n = max(2, int(math.ceil(tot / step)) + 1)
    out = []
    for k in range(n):
        d, i = tot * k / (n - 1), 0
        while i < len(L) - 1 and d > L[i]:
            d -= L[i]; i += 1
        t = min(d / L[i], 1.0) if L[i] > 0 else 0.0
        p0, p1, p2, p3 = P[i], P[i + 1], P[i + 2], P[i + 3]
        out.append(tuple(0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t
                                + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t ** 3) for a in range(len(keys[0]))))
    return out


def _line(pts, step):
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        # loops are for bending and for bands, which both run up the piece: a flat run (a disc's top or bottom)
        # needs none, so a run gets one loop per `step` of height
        n = max(1, int(math.ceil(abs(b[1] - a[1]) / step)))
        out += [tuple(a[k] + (b[k] - a[k]) * j / n for k in range(len(a))) for j in range(1, n + 1)]
    return out


def profile(*segs, step=0.01):
    """segs: ("c", keys) a smooth spline run, ("l", pts) straight runs. Joins between runs stay crisp (a turned step).
    Every run is sampled at about `step`, so the lathe has edge loops all the way up (it bends anywhere)."""
    out = []
    for kind, pts in segs:
        run = _catmull(pts, step) if kind == "c" else _line(pts, step)
        if out and math.dist(out[-1], run[0]) < 1e-6:
            run = run[1:]
        out += run
    return out


def groove(prof, z, depth=0.008, width=0.012):
    """An incised line turned into the body (a kokeshi's cut ring): the radius dips around height z."""
    out = list(prof)
    for zz in (z - width, z - width / 2, z, z + width / 2, z + width):   # make sure the groove has its own loops
        for i in range(len(out) - 1):
            (r0, z0), (r1, z1) = out[i], out[i + 1]
            if min(z0, z1) < zz < max(z0, z1) and abs(z0 - zz) > 1e-4 and abs(z1 - zz) > 1e-4:
                t = (zz - z0) / (z1 - z0)
                out.insert(i + 1, (r0 + (r1 - r0) * t, zz))
                break
    return [(max(r - depth * max(0.0, 1 - abs(zz - z) / width), 0.0) if r > 1e-4 else r, zz) for r, zz in out]


def radius_at(prof, z):
    for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
        if min(z0, z1) <= z <= max(z0, z1) and z1 != z0:
            return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    raise SystemExit(f"turned: profile has no height {z}")


def squircle(p):
    """A rose-engine section: a rounded square (superellipse of power p) with flat faces front, back and sides;
    the profile radius is the half-width."""
    def f(a):
        return (abs(math.cos(a)) ** p + abs(math.sin(a)) ** p) ** (-1 / p)
    return f


# ---------------------------------------------------------------- painted lathe
class P:
    """A face being painted: world position, angle from the front, arc length from the front, height."""
    __slots__ = ("x", "y", "z", "a", "s", "r")

    def __init__(self, x, y, z):
        self.x, self.y, self.z = x, y, z
        self.r = math.hypot(x, y)
        self.a = math.atan2(x, -y)
        self.s = self.a * self.r


def oval(p, s0, z0, rs, rz, rot=0.0):
    """Value of a painted ellipse centred (s0, z0): < 1 inside."""
    ds, dz = p.s - s0, p.z - z0
    c, s = math.cos(rot), math.sin(rot)
    u, v = ds * c + dz * s, -ds * s + dz * c
    return (u / rs) ** 2 + (v / rz) ** 2


def petal(p, s0, z0, ang, length, width):
    """A brush stroke: a teardrop from (s0, z0) out along `ang` (radians, 0 = up), fat at the far end like a kokeshi
    chrysanthemum petal. True inside."""
    ds, dz = p.s - s0, p.z - z0
    u = ds * math.sin(ang) + dz * math.cos(ang)
    v = ds * math.cos(ang) - dz * math.sin(ang)
    if not 0 <= u <= length:
        return False
    t = u / length
    w = width * math.sin(math.pi * min(t * 0.75, 1.0)) * (0.35 + 0.65 * t)
    return abs(v) < w


def grain(p, scale=8.0, seed=0.0):
    return noise.noise(Vector((p.x * scale, p.y * scale, p.z * scale + seed)))


def lathe(m, base, prof, paint=None, sides=72, node="body", name="body", section=None, loc=(0, 0, 0),
          shear=(0.0, 0.0), mats=None, mat_of=None, uv=None, refine=2, angle_cuts=(), fine=None):
    """Turn `prof` [(r, z)] (r 0 at an end is a pole: the mesh is closed). paint(P) -> hex per face; mats: {key:
    material}, mat_of(P) -> key per face. section(a) scales the radius around (rose-engine turning). shear (sx, sy)
    leans the turned piece: x += sx*z (a doll that never stood quite straight)."""
    if paint:
        prof = align_bands(prof, paint, loc, shear, section)
    # extra meridians exactly on paint edges that run straight up the piece (seams), so they need no subdividing
    angs = sorted({round((2 * math.pi * k / sides) % (2 * math.pi), 6) for k in range(sides)} |
                  {round(a % (2 * math.pi), 6) for a in angle_cuts})
    sides = len(angs)
    bm = bmesh.new()
    rings = []
    for r, z in prof:
        if r < 1e-4:
            rings.append(bm.verts.new((loc[0] + shear[0] * z, loc[1] + shear[1] * z, loc[2] + z)))
            continue
        ring = []
        for k in range(sides):
            a = angs[k]
            rr = r * (section(a) if section else 1.0)
            ring.append(bm.verts.new((loc[0] + rr * math.sin(a) + shear[0] * z, loc[1] - rr * math.cos(a) + shear[1] * z,
                                      loc[2] + z)))
        rings.append(ring)
    for A, B in zip(rings, rings[1:]):
        la, lb = isinstance(A, list), isinstance(B, list)
        for k in range(sides):
            k1 = (k + 1) % sides
            if la and lb:
                bm.faces.new((A[k], A[k1], B[k1], B[k]))
            elif la:
                bm.faces.new((A[k], A[k1], B))
            elif lb:
                bm.faces.new((A, B[k1], B[k]))
    if isinstance(rings[0], list):
        bm.faces.new(list(reversed(rings[0])))
    if isinstance(rings[-1], list):
        bm.faces.new(rings[-1])
    if paint:
        refine_paint(bm, paint, refine, fine)
        snap_paint(bm, paint)
    o = m._obj(bm, f"{m.id}-{name}")
    m._done(o, base, node, smooth=True)
    finish(o, paint, mats, mat_of, uv or (prof[0][1] + loc[2], prof[-1][1] + loc[2], 1.0))
    return o


def align_bands(prof, paint, loc, shear, section, probes=8, dz=0.0015):
    """Find the paint edges that run straight round the body (bands, rings, hems) by probing the paint up several
    meridians, and put an edge loop exactly on each, so they are crisp without subdividing anything."""
    zs = [z for _, z in prof]
    z0, z1 = min(zs), max(zs)
    n = int((z1 - z0) / dz)
    changes = []
    for k in range(probes):
        a = 2 * math.pi * (k + 0.5) / probes
        prev, cz = None, []
        for i in range(1, n):
            z = z0 + i * dz
            r = radius_at(prof, z)
            if r < 1e-3:
                prev = None
                continue
            rr = r * (section(a) if section else 1.0)
            at = lambda zz: paint(P(loc[0] + rr * math.sin(a) + shear[0] * zz, loc[1] - rr * math.cos(a) + shear[1] * zz,
                                    loc[2] + zz))
            c = at(z)
            if prev is not None and c != prev:
                lo, hi = z - dz, z            # bisect to the exact edge
                for _ in range(12):
                    mid = (lo + hi) / 2
                    if at(mid) == prev:
                        lo = mid
                    else:
                        hi = mid
                cz.append((lo + hi) / 2)
            prev = c
        changes.append(cz)
    cuts = [z for z in changes[0] if all(any(abs(z - w) < 0.003 for w in other) for other in changes[1:])]
    out = list(prof)
    for zc in cuts:
        i = 0
        while i < len(out) - 1:
            (r0, za), (r1, zb) = out[i], out[i + 1]
            if min(za, zb) < zc < max(za, zb) and abs(za - zc) > 4e-4 and abs(zb - zc) > 4e-4:
                t = (zc - za) / (zb - za)
                out.insert(i + 1, (r0 + (r1 - r0) * t, zc))
                i += 1
            i += 1
    return out


def snap_paint(bm, paint, iters=10):
    """Slide vertices along their edges onto paint edges (a marching-squares snap), so the faces' borders follow a
    painted outline instead of stair-stepping across it. Each vertex moves once, never more than half an edge."""
    col = {v: paint(P(*v.co)) for v in bm.verts}
    moved = set()
    for e in bm.edges:
        a, b = e.verts
        if col[a] == col[b] or (a in moved and b in moved):
            continue
        pa, pb = a.co.copy(), b.co.copy()
        lo, hi = 0.0, 1.0
        for _ in range(iters):
            mid = (lo + hi) / 2
            if paint(P(*(pa.lerp(pb, mid)))) == col[a]:
                lo = mid
            else:
                hi = mid
        t = (lo + hi) / 2
        v, tt = (a, t) if t < 0.5 else (b, t)
        if v in moved:
            v, tt = (b, t) if v is a else (a, t)
            if abs(tt - (0.0 if v is a else 1.0)) > 0.5:
                continue
        if len(v.link_edges) < 3:
            continue
        v.co = pa.lerp(pb, tt)
        moved.add(v)


def refine_paint(bm, paint, passes, fine=None):
    """Where a paint edge crosses a face (its corners and centre would take different colours), split the face, so
    brush strokes get fine faces and plain fields stay coarse. Each pass halves the faces along the edges."""
    fines = [fine] if fine and callable(fine[0]) else list(fine or [])
    total = max([passes] + [n for _, n in fines])
    for k in range(total):
        edges = set()
        for f in bm.faces:
            c = f.calc_center_median()
            if k >= passes and not any(k < n and pred(P(*c)) for pred, n in fines):
                continue   # extra passes only where fine detail is painted (a face, a flower)
            # corners pulled a little toward the centre, so a loop lying exactly on a paint edge does not count
            cs = {paint(P(*(c + (v.co - c) * 0.9))) for v in f.verts} | {paint(P(*c))}
            if len(cs) > 1:
                edges.update(f.edges)
        if not edges:
            return
        bmesh.ops.subdivide_edges(bm, edges=list(edges), cuts=1, use_grid_fill=True)


def finish(o, paint=None, mats=None, mat_of=None, uv=None):
    """Paint the faces of a finished part and give it its materials (one per key, chosen per face)."""
    me = o.data
    cent = [(me.polygons[i].center) for i in range(len(me.polygons))]
    if paint:
        col = me.color_attributes["Col"]
        buf = [0.0] * (len(me.loops) * 4)
        cache = {}
        for poly, c in zip(me.polygons, cent):
            h = paint(P(c.x, c.y, c.z))
            if h not in cache:
                cache[h] = kit.hex_rgb(h)
            rgb = cache[h]
            for li in poly.loop_indices:
                buf[li * 4:li * 4 + 4] = (*rgb, 1.0)
        col.data.foreach_set("color_srgb", buf)
    if mats:
        if uv and not me.uv_layers:
            proc._uv_cylinder(o, *uv)
        keys = list(mats)
        me.materials.clear()
        for k in keys:
            me.materials.append(mats[k])
        for poly, c in zip(me.polygons, cent):
            k = mat_of(P(c.x, c.y, c.z)) if mat_of else keys[0]
            poly.material_index = keys.index(k)
    return o


def tube(m, c, keys, radii, step=0.025, sides=12, node="body", name="tube", paint=None, mats=None):
    """kit.tube through a spline of `keys`, resampled every `step` so it bends; radii are given per key."""
    pts = _catmull([tuple(k) for k in keys], step)
    L = [0.0]
    for a, b in zip(keys, keys[1:]):
        L.append(L[-1] + math.dist(a, b))
    rr = []
    for p in pts:
        d = min(range(len(keys)), key=lambda i: math.dist(p, keys[i]))
        # interpolate radius by nearest segment fraction
        best = None
        for i in range(len(keys) - 1):
            a, b = Vector(keys[i]), Vector(keys[i + 1])
            ab = b - a
            t = max(0.0, min(1.0, (Vector(p) - a).dot(ab) / ab.length_squared))
            dist = (a + ab * t - Vector(p)).length
            if best is None or dist < best[0]:
                best = (dist, radii[i] + (radii[i + 1] - radii[i]) * t)
        rr.append(best[1])
    o = m.tube(c, pts, rr, sides=sides, node=node, smooth=True, name=name)
    if paint or mats:
        finish(o, paint, mats, None, (min(p[2] for p in pts), max(p[2] for p in pts), 1.0))
    return o


def sheet(m, c, fn, rows, cols, node, name, paint=None, mats=None):
    """A single-layer cloth sheet: fn(i, j) -> (x, y, z) for column i in 0..cols, row j in 0..rows (0 = top)."""
    bm = bmesh.new()
    vs = [[bm.verts.new(fn(i, j)) for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    me_uv = [(i / cols, 1 - j / rows) for j in range(rows + 1) for i in range(cols + 1)]
    o = m._obj(bm, f"{m.id}-{name}")
    m._done(o, c, node, smooth=True)
    if mats:
        uvl = o.data.uv_layers.new(name="UVMap")
        for poly in o.data.polygons:
            for li in poly.loop_indices:
                vi = o.data.loops[li].vertex_index
                uvl.data[li].uv = me_uv[vi]
    finish(o, paint, mats)
    return o


# ---------------------------------------------------------------- materials (the language's surfaces)
def material(name, val, hgt=None, normal_strength=0.0, roughness=0.6, metallic=0.0, coat=0.0, sheen=0.0):
    """Vertex colour x a value image, an optional normal map, per-material roughness (lacquer is glossy, bare wood
    is not). Same node layout as proc.texture, so the exporter and the palettes treat it the same way."""
    rgba = np.dstack((val, val, val, np.ones_like(val)))
    mat = bpy.data.materials.new(f"MAT-turned-{name}"); mat.use_nodes = True
    nt = mat.node_tree; bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    vc = nt.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "Col"
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = proc._image(f"turned-{name}-val", rgba); tx.interpolation = "Linear"
    mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
    mul.inputs["Factor"].default_value = 1.0
    nt.links.new(vc.outputs["Color"], mul.inputs[6]); nt.links.new(tx.outputs["Color"], mul.inputs[7])
    nt.links.new(mul.outputs[2], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
    if sheen:
        bsdf.inputs["Sheen Weight"].default_value = sheen
    if hgt is not None and normal_strength:
        nm = nt.nodes.new("ShaderNodeTexImage")
        n = proc.height_to_normal(hgt, normal_strength)
        nm.image = proc._image(f"turned-{name}-nrm", np.dstack((n, np.ones_like(hgt))))
        nm.image.colorspace_settings.name = "Non-Color"; nm.interpolation = "Linear"
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nt.links.new(nm.outputs["Color"], nmap.inputs["Color"]); nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def _fbm(size, sx, sy, seed, octaves=4):
    y, x = np.mgrid[0:size, 0:size] / size
    out = np.zeros((size, size))
    amp, fx, fy = 1.0, sx, sy
    rnd = np.random.default_rng(seed)
    for _ in range(octaves):
        ph = rnd.random(4) * 6.28
        out += amp * (np.sin(2 * np.pi * (x * fx) + ph[0] + 2.0 * np.sin(2 * np.pi * y * fy + ph[1]))
                      * np.cos(2 * np.pi * (y * fy) + ph[2] + 1.5 * np.sin(2 * np.pi * x * fx + ph[3])))
        amp *= 0.5; fx *= 2; fy *= 2
    return (out - out.min()) / max(np.ptp(out), 1e-6)


def pat_turned(size=256, lines=140, seed=1):
    """Turning marks (fine horizontal tool rings, the chisel's chatter) over vertical wood grain seen through paint."""
    y, x = np.mgrid[0:size, 0:size] / size
    rings = 0.5 + 0.5 * np.sin(2 * np.pi * y * lines) ** 2
    g = _fbm(size, 3, 0.5, seed)          # long grain: stretched up the piece
    streak = 0.5 + 0.5 * np.sin(2 * np.pi * (x * 18 + g * 2.5))
    hgt = 0.6 * rings + 0.4 * streak
    val = 0.90 + 0.10 * streak
    return val, hgt


def pat_lacquer(size=256, seed=2):
    """Urushi lacquer: almost no texture, a soft orange-peel from the brush, faint deep grain."""
    g = _fbm(size, 9, 9, seed, octaves=3)
    return 0.95 + 0.05 * g, g


def pat_knit(size=256, cols=26, rows=34, seed=3):
    """Stockinette: rows of V stitches, each V two leaning loops, with pills of fuzz out of register."""
    y, x = np.mgrid[0:size, 0:size] / size
    fu, fv = (x * cols) % 1, (y * rows) % 1
    v = np.abs(fu - 0.5) * 2                          # 0 in the middle of the stitch column, 1 at its edges
    loop = np.cos(np.pi * (fv - v * 0.55 + 0.25)) ** 2  # the V: rises toward the column edges
    edge = np.sin(np.pi * np.clip(1 - v, 0, 1)) ** 0.5
    pill = (_fbm(size, 20, 20, seed, octaves=2) > 0.78).astype(float)
    hgt = loop * edge * 0.85 + 0.15 * pill
    val = 0.90 + 0.10 * hgt
    return val, hgt


def pat_guilloche(size=256, lines=60, waves=12, amp=0.06, seed=4):
    """Rose-engine turning: concentric lines pushed into waves by the rosette, cut into the metal (a watch dial)."""
    y, x = np.mgrid[0:size, 0:size] / size
    hgt = 0.5 + 0.5 * np.sin(2 * np.pi * (y * lines + amp * lines * np.sin(2 * np.pi * x * waves)))
    val = 0.88 + 0.12 * hgt
    return val, hgt


def pat_hide(size=256, seed=5, spread=0.03):
    """A cow's painted hide: soft short-hair noise under the lacquer."""
    g = _fbm(size, 40, 14, seed, octaves=3)
    return 1.0 - spread + spread * g, g


def pat_silk(size=256, seed=6):
    """Silk: a fine twill diagonal and a soft sheen variation."""
    y, x = np.mgrid[0:size, 0:size] / size
    tw = 0.5 + 0.5 * np.sin(2 * np.pi * (x + y) * 70)
    g = _fbm(size, 2, 6, seed, octaves=2)
    return 0.88 + 0.07 * tw + 0.05 * g, tw * 0.5


def pat_brass(size=128, seed=7):
    g = _fbm(size, 30, 2, seed, octaves=3)
    return 0.9 + 0.1 * g, g


def hashf(*v):
    """A stable 0..1 hash for scattering painted grains."""
    h = math.sin(sum(x * k for x, k in zip(v, (127.1, 311.7, 74.7)))) * 43758.5453
    return h - math.floor(h)
