"""Forest spirits, round 8: the language's own helpers (geometry, textures, animation in world axes).

Geometry: dense profiles and limbs (edge loops every few cm so automatic weights bend them), the nautilus coil, a
sheet builder with its own UVs (cloth: veils, shawls, swatches), roots.
Textures (value + height, multiplied over the vertex colour so palettes still recolour): stalk fibre, inkcap
striation that blackens toward the rim, the veiled lady's lace net (Haeckel plate 63) with ink drips, a knit whose
rows drift out of register, riveted bark panels, cow hide blotches, a wound yarn ball.
Animation: `Anim` takes rotations about WORLD axes (degrees; +X bows forward toward -y, +Y leans toward +x, +Z turns
counter-clockwise seen from above) and world-space offsets, and converts them to rig.py's bone-local keys, so a
clip reads the same whatever way a bone points.
"""
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Euler, Vector, noise

import proc
from rig import Clip

TAU = 2 * math.pi


# ---------------------------------------------------------------- geometry
def dense(pts, step):
    """Resample a 2D polyline so no segment is longer than `step` (edge loops for bending)."""
    out = [tuple(pts[0])]
    for a, b in zip(pts, pts[1:]):
        n = max(1, math.ceil(math.dist(a, b) / step))
        for i in range(1, n + 1):
            t = i / n
            out.append(tuple(a[k] + (b[k] - a[k]) * t for k in range(len(a))))
    return out


def limb(m, c, pts, r0, r1, node="body", name="limb", step=0.03, sides=8):
    """A tapering tube through 3D points, resampled densely so an elbow bends smoothly."""
    d = dense([tuple(p) for p in pts], step)
    L = [0.0]
    for a, b in zip(d, d[1:]):
        L.append(L[-1] + math.dist(a, b))
    radii = [r0 + (r1 - r0) * l / L[-1] for l in L]
    return m.tube(c, d, radii, sides=sides, node=node, name=name)


def coil(m, c, base, up, side, r0, turns=1.5, k=0.4, stem=0.0, thick=(0.04, 0.015), per_turn=12, sides=6,
         node="body", glow=False, name="coil"):
    """A nautilus spiral (radius shrinks by k per turn) out of `base`: a stem along `up`, then a curl toward `side`."""
    up, side = Vector(up).normalized(), Vector(side).normalized()
    if abs(up.dot(side)) > 1e-3:
        raise SystemExit(f"coil {name}: up and side must be perpendicular")
    base = Vector(base)
    ctr = base + up * stem + side * r0
    pts = [base] if stem > 0 else []
    n = max(4, int(turns * per_turn))
    for i in range(n + 1):
        t = TAU * turns * i / n
        r = r0 * k ** (t / TAU)
        pts.append(ctr + (-side * math.cos(t) + up * math.sin(t)) * r)
    radii = [thick[0] + (thick[1] - thick[0]) * i / (len(pts) - 1) for i in range(len(pts))]
    return m.tube(c, [tuple(p) for p in pts], radii, sides=sides, node=node, glow=glow, name=name)


def turn(p, rot, about):
    a = Vector(about)
    return tuple(Euler([math.radians(v) for v in rot]).to_matrix() @ (Vector(p) - a) + a)


def sheet(m, c, fn, rows, cols, closed=False, node="body", name="sheet"):
    """A single-layer grid sheet: fn(u, v) -> (x, y, z), u in 0..1 across, v 0 (top) .. 1 (bottom). UVs are (u, 1-v),
    so a texture's top row lies along the sheet's top edge."""
    bm = bmesh.new()
    nu = cols if closed else cols + 1
    vs = [[bm.verts.new(fn(i / cols, j / rows)) for i in range(nu)] for j in range(rows + 1)]
    uvl = bm.loops.layers.uv.new("UVMap")
    for j in range(rows):
        for i in range(cols):
            i1 = (i + 1) % nu
            f = bm.faces.new((vs[j][i], vs[j + 1][i], vs[j + 1][i1], vs[j][i1]))
            for loop, (uu, vv) in zip(f.loops, ((i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j))):
                loop[uvl].uv = (uu / cols, 1 - vv / rows)
    o = m._obj(bm, f"{m.id}-{name}")
    return m._done(o, c, node, smooth=True)


def uv_planar(o, axes=(0, 2)):
    """Planar UVs from two world axes (x, z by default), normalised to the part's bounds."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    cs = [v.co for v in me.vertices]
    lo = [min(c[a] for c in cs) for a in axes]
    hi = [max(c[a] for c in cs) for a in axes]
    for li, loop in enumerate(me.loops):
        co = me.vertices[loop.vertex_index].co
        uv.data[li].uv = tuple((co[a] - l) / max(h - l, 1e-6) for a, l, h in zip(axes, lo, hi))
    return uv


def roots(m, c, angles, r_in, r_out, z_in, thick, node="roots", tip=None, tip_c=None, seed=0, name="root"):
    """The root base: roots leave the stalk low, arch, and taper over the ground; each wanders a little."""
    rnd = random.Random(seed)
    for i, a in enumerate(angles):
        a = math.radians(a)
        wob = rnd.uniform(-0.25, 0.25)
        pts = []
        for t in (0.0, 0.25, 0.5, 0.75, 1.0):
            r = r_in + (r_out - r_in) * t
            aa = a + wob * t * t
            z = z_in * (1 - t) ** 1.6 + thick * 0.4 * t
            pts.append((r * math.cos(aa), r * math.sin(aa), z))
        d = dense(pts, 0.06)
        m.tube(c, d, [thick * (1 - 0.7 * j / (len(d) - 1)) for j in range(len(d))], sides=6, node=node,
               name=f"{name}{i}")
        if tip:
            x, y, _ = pts[-1]
            m.ball(tip_c, (x, y, thick * 0.5), thick * 0.75, scale=(1.25, 1.25, 0.8), node=node, sides=8,
                   name=f"{name}{i}-tip")


# ---------------------------------------------------------------- textures
def _norm(a):
    return (a - a.min()) / max(np.ptp(a), 1e-9)


def _fbm(size, sx, sy, seed, octaves=3):
    """Fractal noise tiling in u (sampled on a cylinder), size x size."""
    y, x = np.mgrid[0:size, 0:size] / size
    out = np.zeros((size, size))
    for j in range(size):
        for i in range(size):
            a = TAU * x[j, i]
            p = Vector((math.cos(a) * sx / TAU, math.sin(a) * sx / TAU, y[j, i] * sy + seed * 3.1))
            out[j, i] = noise.fractal(p, 0.6, 2.0, octaves)
    return _norm(out)


def tex_fibre(size=128, seed=0):
    """Stalk fibre: fine vertical streaks that wander, like a mushroom stem split lengthwise."""
    y, x = np.mgrid[0:size, 0:size] / size
    n = _fbm(size, 6, 2, seed, 2)
    h = 0.5 + 0.25 * np.sin(TAU * (x * 29 + n * 0.6)) + 0.15 * np.sin(TAU * (x * 71 + n * 1.3)) + 0.2 * (n - 0.5)
    h = _norm(h)
    return 0.84 + 0.16 * h, h


def tex_inkcap(size=256, seed=0, streaks=30):
    """Shaggy inkcap: gill striations running up the bell, and the rim already turning to ink (dark at the bottom)."""
    y, x = np.mgrid[0:size, 0:size] / size        # row 0 = top of the bell
    n = _fbm(size, 10, 3, seed, 2)
    n2 = _fbm(size, 24, 6, seed + 3, 2)
    h = _norm(np.abs(np.sin(np.pi * (x * streaks + n * 1.75))) ** 0.7 * (0.6 + 0.4 * n2))
    rim = np.clip((y - 0.45) / 0.55, 0, 1) ** 1.2 * (0.7 + 0.6 * n)
    val = (0.9 + 0.1 * h) * (1 - 0.85 * np.clip(rim, 0, 1))
    return val, h


def tex_lace(size=256, seed=0, cells=150, drips=11):
    """The veiled lady's net (Haeckel, plate 63): a Voronoi lace, solid where it hangs from the bell, ending in a
    ragged hem with a few long ink drips. Returns value, height, alpha."""
    rnd = np.random.default_rng(seed)
    pts = rnd.random((cells, 2))
    pts[:, 1] = pts[:, 1] ** 0.8
    y, x = np.mgrid[0:size, 0:size] / size
    d = []
    for dx in (-1, 0, 1):              # tile in u
        px, py = pts[:, 0] + dx, pts[:, 1]
        d.append(np.sqrt((x[..., None] - px) ** 2 + ((y[..., None] - py) * 1.4) ** 2))
    d = np.sort(np.concatenate(d, axis=2), axis=2)
    edge = d[..., 1] - d[..., 0]
    width = 0.008 + 0.014 * y           # strands thicken toward the hem
    net = (edge < width).astype(float)
    top = (y < 0.12).astype(float)
    # hem: ragged, with drips
    col = np.arange(size) / size
    hem = 0.86 + 0.05 * np.sin(TAU * col * 7 + 1.3) + 0.03 * np.sin(TAU * col * 17)
    for k in range(drips):
        c0 = rnd.random(); w = 0.008 + 0.01 * rnd.random(); L = 0.04 + 0.1 * rnd.random()
        dd = np.minimum(np.abs(col - c0), 1 - np.abs(col - c0))
        hem = np.maximum(hem, np.where(dd < w, 0.88 + L * np.sqrt(np.clip(1 - dd / w, 0, 1)), 0))
    band = (np.abs(y - hem[None, :]) < 0.025).astype(float)
    alpha = np.clip(np.maximum(np.maximum(net, top), band), 0, 1) * (y < hem[None, :] + 0.02)
    drip = (y > 0.86) * (y < hem[None, :] + 0.02)
    alpha = np.maximum(alpha, drip * 1.0)
    h = _norm(np.exp(-(edge / (width + 1e-4)) ** 2))
    val = 0.75 + 0.25 * h
    return val, h, alpha


def tex_knit(size=256, cols=28, rows=22, drift=0.22, seed=0, drop=0.03):
    """Stocking stitch whose rows slip out of register (NaN: the pattern drifts) with the odd dropped stitch."""
    rnd = np.random.default_rng(seed)
    y, x = np.mgrid[0:size, 0:size] / size
    row = np.floor(y * rows).astype(int)
    shift = np.cumsum(rnd.normal(0, drift, rows + 1))
    cx = (x * cols + shift[row]) % 1
    cy = (y * rows) % 1
    def lobe(dx):
        return np.exp(-(dx / 0.17) ** 2)
    slant = (cy - 0.5) * 0.45
    h = np.maximum(lobe(cx - 0.27 - slant), lobe(cx - 0.73 + slant)) * np.sin(np.pi * cy) ** 0.6
    fuzz = _fbm(size, 20, 20, int(seed) + 5, 2)
    h = _norm(h + 0.15 * fuzz)
    cell = (np.floor(x * cols + shift[row]).astype(int) % cols) + row * cols
    dropped = rnd.random(cols * (rows + 1)) < drop
    val = (0.68 + 0.32 * h) * np.where(dropped[cell], 0.72, 1.0)
    return val, h


def fringe_alpha(size, teeth, depth=0.18, seed=0):
    """Tassels at the bottom edge (row size-1 = bottom): an alpha that is 1 above the fringe, tongues below."""
    rnd = random.Random(seed)
    y, x = np.mgrid[0:size, 0:size] / size
    t = x * teeth
    f = t - np.floor(t)
    L = np.array([depth * (0.6 + 0.4 * rnd.random()) for _ in range(teeth)])[np.floor(t).astype(int) % teeth]
    tongue = np.abs(f - 0.5) < 0.28
    return np.where(y < 1 - depth, 1.0, np.where(tongue & (y < 1 - depth + L), 1.0, 0.0))


def tex_panels(size=256, nx=8, ny=6, seed=0):
    """Bark-grey panels on a strict grid, a rivet at every corner, and wear where the same motion repeats (the
    middle columns, where the arms swing): lighter and smoother there."""
    y, x = np.mgrid[0:size, 0:size] / size
    gx, gy = (x * nx) % 1, (y * ny) % 1
    groove = np.minimum(np.minimum(gx, 1 - gx), np.minimum(gy, 1 - gy))
    h = np.clip(groove / 0.05, 0, 1)
    rx, ry = np.minimum(gx, 1 - gx), np.minimum(gy, 1 - gy)
    rivet = np.exp(-(((rx - 0.1) ** 2 + (ry - 0.1) ** 2) / 0.0012))
    grain = _fbm(size, 34, 4, seed, 3)                    # bark grain, running up the trunk
    h = _norm(h * 0.8 + rivet * 0.6 + grain * 0.4)
    side = np.abs(((x * 4) % 1) - 0.5)               # four faces: wear toward each face's outer edges (arms)
    wear = np.clip((side - 0.3) / 0.2, 0, 1) * np.clip((0.75 - np.abs(y - 0.45)) / 0.3, 0, 1)
    val = (0.72 + 0.28 * h) * (1 + 0.3 * wear)
    return np.clip(val, 0, 1), h


def tex_hide(size=256, seed=0, cut=0.62, dark=0.22):
    """Cow hide on a stalk: soft blotches (a different cut per copy, so patches never line up) over a short-hair
    grain."""
    blot = _fbm(size, 5, 4, seed, 3)
    hair = _fbm(size, 60, 6, seed + 9, 2)                 # streaks run down the stalk, as cow hair does
    t = np.clip((blot - (cut - 0.015)) / 0.03, 0, 1)
    patch = t * t * (3 - 2 * t)                            # smoothstep: soft patch edges, no stair-steps
    val = (1.0 + (dark - 1.0) * patch) * (0.94 + 0.06 * hair)
    return val, _norm(hair * 0.5 + patch * 0.5)


def tex_wound(size=128, seed=0):
    """A wound yarn ball: crossing bands of strands."""
    y, x = np.mgrid[0:size, 0:size] / size
    n = _fbm(size, 6, 6, seed, 2)
    a = np.abs(np.sin(np.pi * (x * 44 + y * 28 + n)))
    b = np.abs(np.sin(np.pi * (x * 36 - y * 32 - n)))
    h = _norm(np.maximum(a ** 3, b ** 3))               # both windings everywhere, crossing about 70 degrees apart
    return 0.9 + 0.1 * h, h


def tex_zones(size=256, seed=0, zones=7):
    """Bracket-fungus growth zones (turkey tail, Trametes): bands parallel to a square cap's edges, each zone a
    slightly different value, the rim zone palest. UVs: planar over the cap's footprint."""
    y, x = np.mgrid[0:size, 0:size] / size
    n = _fbm(size, 5, 5, seed, 3)
    d = np.maximum(np.abs(x - 0.5), np.abs(y - 0.5)) * 2 + 0.08 * (n - 0.5)     # 0 centre .. 1 edge
    band = np.floor(d * zones)
    rnd = np.random.default_rng(seed)
    tone = rnd.uniform(0.82, 1.0, zones + 2)[np.clip(band.astype(int), 0, zones + 1)]
    edge = np.abs(((d * zones) % 1) - 0.5)
    h = _norm(np.clip(edge * 3, 0, 1) + 0.2 * n)
    val = tone * (0.9 + 0.1 * h) + 0.08 * np.clip((d - 0.85) / 0.15, 0, 1)
    return np.clip(val, 0, 1), h


def tex_gloss(size=64, seed=0):
    """Blade: brushed grain along the edge."""
    y, x = np.mgrid[0:size, 0:size] / size
    h = _norm(_fbm(size, 40, 2, seed, 2))
    return 0.85 + 0.15 * h, h


# ---------------------------------------------------------------- animation in world axes
def rest_frames(bones):
    """Each bone's rest orientation (armature space), from a throwaway armature with rig.py's construction."""
    ad = bpy.data.armatures.new("spirits-tmp")
    ob = bpy.data.objects.new("spirits-tmp", ad)
    bpy.context.scene.collection.objects.link(ob)
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode="EDIT")
    for name, head, tail, _ in bones:
        b = ad.edit_bones.new(name)
        b.head, b.tail = Vector(head), Vector(tail)
    bpy.ops.object.mode_set(mode="OBJECT")
    R = {b.name: b.matrix_local.to_3x3().copy() for b in ad.bones}
    bpy.data.objects.remove(ob, do_unlink=True)
    bpy.data.armatures.remove(ad)
    return R


class Anim:
    """Clip keys in world axes: rot(bone, (frame, (rx, ry, rz)), ...) and loc(bone, (frame, (x, y, z)), ...)."""

    def __init__(self, bones):
        self.R = rest_frames(bones)

    def clip(self, length, keys, interp="BEZIER", loop=True):
        out = {}
        for bone, ks in keys.items():
            if bone not in self.R:
                raise SystemExit(f"clip: no bone {bone}")
            Rr = self.R[bone]; Ri = Rr.inverted()
            lst, prev = [], None
            for k in ks:
                if k[0] == "loc":
                    lst.append(("loc", k[1], tuple(Ri @ Vector(k[2]))))
                else:
                    f, rw = k
                    L = Ri @ Euler([math.radians(a) for a in rw], "XYZ").to_matrix() @ Rr
                    e = L.to_euler("XYZ", prev) if prev else L.to_euler("XYZ")
                    prev = e
                    lst.append((f, tuple(math.degrees(a) for a in e)))
            out[bone] = lst
        if loop:
            for bone, lst in out.items():
                rs = [k for k in lst if k[0] != "loc"]
                if rs and (rs[0][0] != 1 or rs[-1][0] != length or
                           any(abs(a - b) > 1e-3 for a, b in zip(rs[0][1], rs[-1][1]))):
                    raise SystemExit(f"looping clip: bone {bone} must start at frame 1 and end at {length} on the "
                                     f"same pose")
        return Clip(length, out, interp=interp, loop=loop)


def seq(*pairs):
    """seq((1, a), (12, b), ...) -> the same list; for readability where keys repeat (cycles)."""
    return list(pairs)


def cycle(pattern, period, times, offset=0):
    """Repeat [(frame, value), ...] (frames from 0) `times` times, `period` apart, starting at frame 1 + offset."""
    out = []
    for t in range(times):
        for f, v in pattern:
            fr = 1 + offset + t * period + f
            if out and out[-1][0] == fr:
                continue
            out.append((fr, v))
    return out


def tex_capzones(size=256, seed=0, zones=7):
    """The shelf cap in one image for uv_cap: the top half is the cap's top seen from above (growth zones parallel to
    its square edges), the bottom half its walls (row = height; a few thin pale bands near the lower edge, the way a
    bracket fungus's zones show from the side)."""
    top_v, top_h = tex_zones(size, seed, zones)
    h2 = size // 2
    import numpy as _np
    top_v = top_v[::2, :]; top_h = top_h[::2, :]          # squeeze into the top half (rows 0..h2 = v 1..0.5)
    y, x = _np.mgrid[0:h2, 0:size] / h2                   # y: 0 top of wall .. 1 bottom
    n = _fbm(size, 8, 2, seed + 4, 2)[:h2, :]
    bands = _np.zeros_like(y)
    for c in (0.62, 0.74, 0.84, 0.93):
        bands = _np.maximum(bands, _np.exp(-((y - c + 0.015 * (n - 0.5)) / 0.018) ** 2))
    rnd = _np.random.default_rng(seed)
    tone = 0.86 + 0.06 * n
    wall_v = _np.clip(tone + 0.16 * bands, 0, 1)
    wall_h = _norm(bands + 0.2 * n)
    return _np.vstack((top_v, wall_v)), _np.vstack((top_h, wall_h))


def uv_cap(o):
    """UVs for a box-like cap: faces facing up get a top-down projection into v 0.5..1; every other face (walls,
    chamfers, underside) gets the perimeter (u, by angle round the footprint) by height into v 0..0.5. No smearing
    on the walls."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    cs = [v.co for v in me.vertices]
    lo = [min(c[i] for c in cs) for i in range(3)]
    hi = [max(c[i] for c in cs) for i in range(3)]
    cx, cy = (lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2
    hx, hy = (hi[0] - lo[0]) / 2, (hi[1] - lo[1]) / 2
    for poly in me.polygons:
        lis = list(poly.loop_indices)
        cos = [me.vertices[me.loops[li].vertex_index].co for li in lis]
        if poly.normal.z > 0.55:
            for li, c in zip(lis, cos):
                uv.data[li].uv = ((c.x - lo[0]) / (2 * hx), 0.5 + 0.5 * (c.y - lo[1]) / (2 * hy))
        else:
            us = [(math.atan2((c.y - cy) / hy, (c.x - cx) / hx) / TAU) % 1.0 for c in cos]
            if max(us) - min(us) > 0.5:
                us = [u + 1 if u < 0.5 else u for u in us]
            for li, c, u in zip(lis, cos, us):
                uv.data[li].uv = (u * 4, 0.5 * (c.z - lo[2]) / (hi[2] - lo[2]))
    return uv


def uv_lathe_arc(o, prof, repeat=1):
    """Cylindrical UVs whose v follows the profile's arc length (not z), so a flared base keeps its panels square."""
    arc = [0.0]
    for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
        arc.append(arc[-1] + math.hypot(r1 - r0, z1 - z0))
    def v_of(z):
        for i, ((r0, z0), (r1, z1)) in enumerate(zip(prof, prof[1:])):
            if min(z0, z1) - 1e-6 <= z <= max(z0, z1) + 1e-6:
                t = (z - z0) / ((z1 - z0) or 1e-9)
                return (arc[i] + t * (arc[i + 1] - arc[i])) / arc[-1]
        raise SystemExit(f"uv_lathe_arc: z {z} outside the profile")
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        lis = list(poly.loop_indices)
        cos = [me.vertices[me.loops[li].vertex_index].co for li in lis]
        us = [(math.atan2(c.y, c.x) / TAU) % 1.0 for c in cos]
        if max(us) - min(us) > 0.5:
            us = [u + 1 if u < 0.5 else u for u in us]
        for li, c, u in zip(lis, cos, us):
            uv.data[li].uv = (u * repeat, v_of(c.z))
    return uv
