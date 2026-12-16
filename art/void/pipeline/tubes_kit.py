"""Soft tubes, round 8: the language's own builders on top of kit.py / proc.py.

- Bean: a fat tube swept along a curved Bezier spine with a radius profile (from lang_tubes.py, round 6).
- bean_mesh(): ONE continuous closed mesh for a bean, painted face by face along the spine (the language's rule:
  colour is paint along one bean), with proud steps for hoods and hair, noise lumps, and UVs that run around (u)
  and along (v) the spine, so the gouache, knit, panel and hide textures follow the tube.
- textures: value + height fields drawn from this language's sources (Blair's dry gouache, a knit that drifts out of
  register, riveted panels, combed hide), seamless around the tube.
- chain(): a rubber-hose limb's bones: n bones laid along the limb's own Bezier, so the limb bends as one curve.
- Keys(): animation keys written in WORLD axes (degrees) and converted to rig.py's bone-local eulers.
"""
import math
import bisect
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector, Euler, Quaternion, noise

import kit
import proc


# ---------------------------------------------------------------- the bean
def bez(ctrl, t):
    pts = [Vector(p) for p in ctrl]
    while len(pts) > 1:
        pts = [a.lerp(b, t) for a, b in zip(pts, pts[1:])]
    return pts[0]


class Bean:
    """A curved spine (Bezier control points) with a radius profile keyed along its arc length (s in 0..1).
    top/bottom "round" end in a half-dome; "flat" ends in a flat cap."""

    def __init__(self, ctrl, keys, top="round", bottom="flat", n=16, caps=4):
        dense = [bez(ctrl, i / 400) for i in range(401)]
        cum = [0.0]
        for a, b in zip(dense, dense[1:]):
            cum.append(cum[-1] + (b - a).length)
        self.L = cum[-1]
        self.dense, self.cum, self.keys, self.n, self.caps = dense, [c / self.L for c in cum], keys, n, caps
        self.ct = keys[-1][1] / self.L if top == "round" else 0.0
        self.cb = keys[0][1] / self.L if bottom == "round" else 0.0

    def pos(self, s):
        s = min(max(s, 0.0), 1.0)
        i = min(max(bisect.bisect_left(self.cum, s), 1), len(self.cum) - 1)
        a, b = self.cum[i - 1], self.cum[i]
        return self.dense[i - 1].lerp(self.dense[i], 0 if b == a else (s - a) / (b - a))

    def tan(self, s):
        return (self.pos(min(1, s + 0.005)) - self.pos(max(0, s - 0.005))).normalized()

    def _key(self, s):
        ks = self.keys
        if s <= ks[0][0]:
            return ks[0][1]
        for (s0, r0), (s1, r1) in zip(ks, ks[1:]):
            if s <= s1:
                u = (s - s0) / (s1 - s0)
                return r0 + (r1 - r0) * u * u * (3 - 2 * u)
        return ks[-1][1]

    def r(self, s):
        if self.ct and s > 1 - self.ct:
            u = (s - (1 - self.ct)) / self.ct
            return self._key(1 - self.ct) * math.sqrt(max(0.0, 1 - u * u))
        if self.cb and s < self.cb:
            u = (self.cb - s) / self.cb
            return self._key(self.cb) * math.sqrt(max(0.0, 1 - u * u))
        return self._key(s)

    def stations(self, a=0.0, b=1.0, extra=()):
        ss = {a, b} | {a + (b - a) * i / self.n for i in range(self.n + 1)}
        for k in range(self.caps + 1):
            th = math.radians(90 * k / self.caps)
            if self.ct:
                ss.add(1 - self.ct + self.ct * math.sin(th))
            if self.cb:
                ss.add(self.cb - self.cb * math.sin(th))
        ss |= set(extra)
        out = []
        for s in sorted(x for x in ss if a - 1e-9 <= x <= b + 1e-9):
            if not out or s - out[-1] > 1e-4:
                out.append(s)
        return out

    def side(self, s, d, k=0.9):
        return self.pos(s) + Vector(d).normalized() * self.r(s) * k

    def frames(self, ss):
        out, prev = [], None
        for s in ss:
            t = self.tan(s)
            if prev is None:
                a = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
                nrm = t.cross(a).normalized()
            else:
                nrm = (prev - t * prev.dot(t)).normalized()
            prev = nrm
            out.append((t, nrm, t.cross(nrm)))
        return out


def bean_mesh(m, bean, paint, *, a=0.0, b=1.0, sides=16, grow=(), amp=0.0, nscale=3.0, seed=0, scale=1.0,
              vrep=1.0, node="body", name="bean", glow=False, extra=(), vpaint=False):
    """One closed mesh for the stretch a..b of `bean`.
    paint(s, p) -> hex colour for a face (s along the spine, p its centre): bands, spots, anything.
    grow: [(s0, s1, g)] stretches that sit proud by factor g, with a real step at their edges (a hood, a hair helmet).
    vpaint: paint per vertex instead of per face (soft-edged dabs like the cow's patches; still two colours).
    amp: noise lumps along the radius (bouba wobble); scale shrinks the whole bean about its spine (a copy).
    UVs: u around the tube (0..1, seamless), v = arc length * vrep (so textures keep their aspect)."""
    def g_at(s, side):
        for s0, s1, g in grow:
            if (s0 < s < s1) or (side > 0 and s == s0) or (side < 0 and s == s1) or (s0 == s1 == s):
                return g
        return 1.0
    ss = bean.stations(a, b, extra=[x for s0, s1, _ in grow for x in (s0, s1)] + list(extra))
    rings = []   # (s, radius factor, colour-sample s)
    for s in ss:
        lo, hi = g_at(s, -1), g_at(s, +1)
        if abs(lo - hi) > 1e-6:
            rings.append((s, lo, s - 1e-6)); rings.append((s, hi, s + 1e-6))
        else:
            rings.append((s, lo, s))
    fr = bean.frames([r[0] for r in rings])
    off = Vector((seed * 5.1, seed * 2.3, seed * 7.7))
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new("UVMap")
    vr, meta = [], []
    for (s, g, cs), (t, nrm, bn) in zip(rings, fr):
        c = bean.pos(s)
        rad = bean.r(s) * g * scale
        if rad < 1e-4:
            vr.append([bm.verts.new(c)] * sides); meta.append((s, cs)); continue
        ring = []
        for k in range(sides):
            ph = 2 * math.pi * k / sides
            d = nrm * math.cos(ph) + bn * math.sin(ph)
            p = c + d * rad
            if amp:
                p = p + d * amp * noise.fractal(p * nscale + off, 0.6, 2.0, 3) * min(1.0, rad / 0.05)
            ring.append(bm.verts.new(p))
        vr.append(ring); meta.append((s, cs))
    faces = []
    for i in range(len(vr) - 1):
        A, B = vr[i], vr[i + 1]
        for k in range(sides):
            q = [A[k], A[(k + 1) % sides], B[(k + 1) % sides], B[k]]
            uq = [(k / sides, meta[i][0]), ((k + 1) / sides, meta[i][0]), ((k + 1) / sides, meta[i + 1][0]),
                  (k / sides, meta[i + 1][0])]
            if A[0] is A[1]:          # pole ring: a triangle
                q, uq = q[1:], uq[1:]
            elif B[0] is B[1]:
                q, uq = q[:3], uq[:3]
            f = bm.faces.new(q)
            for lp, (u, v) in zip(f.loops, uq):
                lp[uvl].uv = (u, v * bean.L * vrep)
            faces.append((f, meta[i + 1][1] if meta[i + 1][1] > meta[i][1] else meta[i][1]))
    # flat ends: a fan to a centre vertex (deforms better than an n-gon)
    for idx, last in ((0, False), (len(vr) - 1, True)):
        ring = vr[idx]
        if ring[0] is ring[1]:
            continue
        cv = bm.verts.new(bean.pos(meta[idx][0]))
        for k in range(sides):
            tri = [ring[k], ring[(k + 1) % sides], cv] if last else [ring[(k + 1) % sides], ring[k], cv]
            f = bm.faces.new(tri)
            for lp in f.loops:
                lp[uvl].uv = (0.5, meta[idx][0] * bean.L * vrep)
            faces.append((f, meta[idx][1]))
    bm.faces.index_update()
    colmap = [paint(cs, f.calc_center_median()) for f, cs in faces]
    order = [f.index for f, _ in faces]
    vcols = None
    if vpaint:
        vs_of = {}
        for ring, (s, cs) in zip(vr, meta):
            for v in ring:
                vs_of[v] = s
        bm.verts.index_update()
        vcols = {}
        for v in bm.verts:
            vcols[v.index] = paint(vs_of.get(v, 0.0), v.co.copy())
    o = m._obj(bm, f"{m.id}-{name}")
    o.data.uv_layers.active = o.data.uv_layers["UVMap"]
    m._done(o, colmap[0], node, glow, True)
    repaint(o, dict(zip(order, colmap)))
    if vcols is not None:
        if len(o.data.vertices) != len(vcols):
            raise SystemExit(f"bean_mesh {name}: vertex count changed ({len(o.data.vertices)} vs {len(vcols)})")
        col = o.data.color_attributes["Col"]
        for lp in o.data.loops:
            r, g, b_ = kit.hex_rgb(vcols[lp.vertex_index])
            col.data[lp.index].color_srgb = (r, g, b_, 1.0)
    return o


def repaint(o, face_col):
    """Set each face's corners to its colour (face index -> hex)."""
    me = o.data
    col = me.color_attributes["Col"]
    if len(me.polygons) != len(face_col):
        raise SystemExit(f"repaint {o.name}: {len(me.polygons)} faces, {len(face_col)} colours (mesh changed)")
    for p in me.polygons:
        r, g, b = kit.hex_rgb(face_col[p.index])
        for li in p.loop_indices:
            col.data[li].color_srgb = (r, g, b, 1.0)


def bands(*spec):
    """paint() from [(s_end, colour), ...] ascending."""
    def paint(s, p):
        for s1, c in spec:
            if s <= s1 + 1e-9:
                return c
        return spec[-1][1]
    return paint


def planar_uv(o, axes=(0, 2), scale=1.0):
    """Planar UVs from two world axes (for slabs, carved heads)."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for lp in me.loops:
        co = me.vertices[lp.vertex_index].co
        uv.data[lp.index].uv = (co[axes[0]] * scale, co[axes[1]] * scale)
    return uv


def finish(o, roughness, metallic=0.0, name=None):
    """A plain vertex-colour material with its own roughness (gloss differs per material, not per character)."""
    mat = bpy.data.materials["MAT-vc"].copy()
    mat.name = name or f"MAT-vc-r{roughness:.2f}-m{metallic:.1f}"
    bs = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bs.inputs["Roughness"].default_value = roughness
    bs.inputs["Metallic"].default_value = metallic
    o.data.materials.clear(); o.data.materials.append(mat)
    return mat


# ---------------------------------------------------------------- textures (value, height), seamless in u
def _field(size, fn):
    return np.array([[fn(i / size, j / size) for i in range(size)] for j in range(size)])


def _norm01(a):
    return (a - a.min()) / max(np.ptp(a), 1e-6)


def gouache(size=128, seed=0, streak=(1.0, 9.0), turns=1.0):
    """Blair's dry gouache: brush streaks running along the tube (v), some bristle tracks and a lighter drag where the
    brush ran dry. Seamless around the tube."""
    def f(u, v):
        a = 2 * math.pi * u * turns
        p = Vector((math.cos(a) * streak[1] * 0.25, math.sin(a) * streak[1] * 0.25, v * streak[0] + seed * 1.3))
        return noise.fractal(p, 0.7, 2.2, 4)
    h = _norm01(_field(size, f))
    dry = (h > 0.78).astype(float)
    val = 0.9 + 0.1 * h - 0.06 * dry
    return val, h


def knit(size=128, cols=16, rows=22, drift=0.35, seed=0):
    """Stockinette: columns of V stitches. NaN's version drifts out of register: each row slides a little further
    sideways (`drift` stitches over the whole height), with a few rows jumping (a dropped count)."""
    rnd = random.Random(seed)
    jumps = np.cumsum([0.0] + [rnd.choice((0, 0, 0, 0, 0.5)) for _ in range(rows)])
    y, x = np.mgrid[0:size, 0:size] / size
    r = np.floor(y * rows).astype(int)
    fy = y * rows - r
    shift = drift * y + jumps[np.clip(r, 0, rows)] / cols
    xs = (x + shift / 1.0) * cols
    fx = xs - np.floor(xs)
    # a V: two leaning loops per stitch
    vlean = np.abs(fx - 0.5) * 2 - (1 - fy)          # ~0 along the V's arms
    h = np.clip(1 - np.abs(vlean) * 2.2, 0, 1) * (0.6 + 0.4 * np.sin(fy * math.pi))
    h = np.where(fy < 0.08, h * 0.3, h)              # the row gap
    pill = _norm01(np.array([[noise.noise(Vector((math.cos(2 * math.pi * i / size) * 6, math.sin(2 * math.pi * i / size) * 6, j / size * 20 + seed)))
                              for i in range(size)] for j in range(size)]))
    h = np.clip(h + 0.25 * (pill > 0.85), 0, 1)
    val = 0.72 + 0.28 * h
    return val, h


def panels(size=128, cols=6, rows=4, wear_u=0.2, wear_v=0.65, seed=0):
    """Riveted panels on a grid: grooves between plates, a rivet at each plate corner, and one worn bright patch
    where the arm rubs (the bot repeats one motion forever)."""
    y, x = np.mgrid[0:size, 0:size] / size
    gx, gy = (x * cols) % 1, (y * rows) % 1
    groove = np.minimum(np.minimum(gx, 1 - gx) * cols, np.minimum(gy, 1 - gy) * rows * 1.5)
    h = np.clip(groove * 8, 0, 1)
    cx, cy = np.abs(gx - 0.12), np.abs(gy - 0.15)
    rivet = ((cx * cols) ** 2 + (cy * rows) ** 2) < 0.012
    h = np.where(rivet, 1.0, h * 0.85)
    du = np.minimum(np.abs(x - wear_u), 1 - np.abs(x - wear_u))
    wear = np.exp(-((du / 0.12) ** 2 + ((y - wear_v) / 0.2) ** 2))
    grain = _norm01(np.array([[noise.noise(Vector((i * 0.6, j * 0.05, seed))) for i in range(size)] for j in range(size)]))
    val = (0.8 + 0.12 * h + 0.06 * grain) * (h > 0.05) + 0.45 * (h <= 0.05)
    val = np.clip(val + 0.12 * wear, 0, 1)
    return val, h


def hide(size=128, seed=0):
    """A soft hide: short combed hair strokes running along the body, faint and low."""
    def f(u, v):
        a = 2 * math.pi * u
        return noise.fractal(Vector((math.cos(a) * 14, math.sin(a) * 14, v * 2.5 + seed)), 0.5, 2.0, 3)
    h = _norm01(_field(size, f))
    val = 0.9 + 0.1 * h
    return val, h


def fuzz(size=64, seed=0):
    """Wool fuzz for the yarn ball: dense fine noise."""
    def f(u, v):
        a = 2 * math.pi * u
        return noise.fractal(Vector((math.cos(a) * 9, math.sin(a) * 9, v * 18 + seed)), 0.8, 2.4, 4)
    h = _norm01(_field(size, f))
    return 0.75 + 0.25 * h, h


# ---------------------------------------------------------------- rig helpers
def chain(name, ctrl, n, parent, s0=0.0, s1=1.0):
    """A rubber-hose limb's bones: n bones along the Bezier ctrl (arc length s0..s1), named name.0 .. name.<n-1>.
    s0 > 0 starts the chain out of the body, so the torso is not pulled by the shoulder."""
    b = Bean(ctrl, [(0, 0.01), (1, 0.01)], top="flat", bottom="flat")
    pts = [b.pos(s0 + (s1 - s0) * i / n) for i in range(n + 1)]
    out, par = [], parent
    for i in range(n):
        out.append((f"{name}.{i}", tuple(pts[i]), tuple(pts[i + 1]), par))
        par = f"{name}.{i}"
    return out


def _rest_q(head, tail):
    v = (Vector(tail) - Vector(head)).normalized()
    if v.y < -0.99:
        raise SystemExit(f"bone along -y ({head}->{tail}): Blender's roll special case; tilt it")
    return Vector((0, 1, 0)).rotation_difference(v)


class Keys:
    """Write keys in world axes and get rig.py's bone-local keys.
    k.rot(bone, [(frame, (rx, ry, rz))...]): rotation about WORLD x, y, z (degrees, applied x then y then z) at the
    bone's head, relative to rest. k.loc(bone, [(frame, (x, y, z))...]): offset in world axes.
    k.spread(name, n, keys): the same bend split across a chain's n bones (a rubber hose curls, it doesn't hinge)."""

    def __init__(self, bones):
        self.q = {b[0]: _rest_q(b[1], b[2]) for b in bones}
        self.out = {}

    def rot(self, bone, ks):
        if bone not in self.q:
            raise SystemExit(f"keys: no bone {bone}")
        q = self.q[bone]
        prev = None
        lst = self.out.setdefault(bone, [])
        for f, r in ks:
            qw = Euler([math.radians(x) for x in r], "XYZ").to_quaternion()
            ql = q.inverted() @ qw @ q
            e = ql.to_euler("XYZ", prev) if prev else ql.to_euler("XYZ")
            prev = e
            lst.append((f, tuple(math.degrees(x) for x in e)))
        return self

    def loc(self, bone, ks):
        q = self.q[bone]
        lst = self.out.setdefault(bone, [])
        for f, v in ks:
            lst.append(("loc", f, tuple(q.inverted() @ Vector(v))))
        return self

    def spread(self, name, n, ks, weights=None):
        w = weights or [1.0 / n] * n
        for i in range(n):
            self.rot(f"{name}.{i}", [(f, tuple(x * w[i] for x in r)) for f, r in ks])
        return self


def check_bone_convention():
    """Fail loudly if Blender's rest bone frame is not the shortest arc from +Y (what Keys assumes)."""
    ad = bpy.data.armatures.new("conv-test")
    ob = bpy.data.objects.new("conv-test", ad)
    bpy.context.scene.collection.objects.link(ob)
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode="EDIT")
    tests = [((0, 0, 0), (0, 0, 1)), ((0, 0, 0), (1, 0, 0)), ((0, 0, 0), (0.3, -0.5, 0.8)), ((0, 0, 0), (-1, 0.2, -0.3))]
    for i, (h, t) in enumerate(tests):
        b = ad.edit_bones.new(f"b{i}"); b.head, b.tail = Vector(h), Vector(t)
    bpy.ops.object.mode_set(mode="OBJECT")
    for i, (h, t) in enumerate(tests):
        got = ad.bones[f"b{i}"].matrix_local.to_3x3()
        want = _rest_q(h, t).to_matrix()
        err = max(abs(got[r][c] - want[r][c]) for r in range(3) for c in range(3))
        if err > 1e-3:
            raise SystemExit(f"bone convention mismatch for {h}->{t}: blender {got} vs {want}")
    bpy.data.objects.remove(ob); bpy.data.armatures.remove(ad)


def wound(size=128, strands=26, seed=0):
    """A wound yarn ball: parallel strands running on a slant around the ball, a soft fuzz over them."""
    y, x = np.mgrid[0:size, 0:size] / size
    t = (x * 3 + y * 1.0) * strands / 3
    h = 0.5 + 0.5 * np.cos(2 * math.pi * t)
    fz, _ = fuzz(size, seed)
    h = np.clip(0.8 * h + 0.2 * _norm01(fz), 0, 1)
    return 0.82 + 0.18 * h, h


def ink_patches(bean, off, scale=3.8, cut=0.24, s_max=0.85, size=256, ink=0.09):
    """Ink patches dabbed onto a bean, as a value map in the bean's own UVs (u around, v = s; build the mesh with
    vrep = 1 / bean.L). The patches are 3D noise sampled on the bean's real surface, so they wrap round it without a
    seam, with a soft painted edge. Value: 1 on hide, `ink` inside a patch (the vertex colour is multiplied)."""
    ss = [j / (size - 1) for j in range(size)]
    fr = bean.frames(ss)
    val = np.ones((size, size))
    for j, (s, (t, nrm, bn)) in enumerate(zip(ss, fr)):
        if s > s_max:
            continue
        c, r = bean.pos(s), bean.r(s)
        for i in range(size):
            ph = 2 * math.pi * i / size
            p = c + (nrm * math.cos(ph) + bn * math.sin(ph)) * r
            n = noise.noise(p * scale + off)
            w = min(1.0, max(0.0, (n - cut) / 0.04))
            val[j, i] = 1.0 - (1.0 - ink) * w
    return val
