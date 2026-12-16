"""The geode (round 10, Bandgap layer): a crystal cavern grown from rules. Shared by env_geode.py (the full set) and
env_geode_thumbs.py (value thumbnails, colour key), so the thumbnails are the same generator at low detail.

The rules, in growth order:
  floor     a height field quantised into rimstone terraces (gours): f(x, y) rises away from the stage; each level is
            a basin with a raised lip on its downhill edge and still water held behind the lip. The stage itself is
            level 0, flat at z = 0. In front of the stage the floor drops one level into a pool.
  shell     the geode's wall: an ellipsoid pushed by two octaves of noise, faces pointing inward. Its colour is agate
            banding (strata warped by noise) and two glowing strata, the valence band (low) and the conduction band
            (high), with the dark gap between them where the creatures drift.
  druse     quartz points scattered over the wall by area, sized by a "pocket" noise field (big crystals cluster in
            pockets, the rest is a fine glittering lining), grown along the wall's inward normal.
  clusters  quartz sprays on the terraces: a nucleation site sends 5-14 hexagonal prisms with rhombohedral tips in a
            cone around the up vector; length is log-normal, radius follows length.
  fluorite  cubes that grow by stacking: each new cube sits on a face or corner of an earlier one, smaller, on the
            cluster's shared lattice; a few clusters fluoresce (the set's static lights).
  beams     Naica-style silicon beams: anchored in the wall, aimed across the cavity; kept if they stay out of the
            stage box and out of the camera's view of the cast.
Every placement is tested against the stage contract: nothing enters the clear box, and nothing in front of the cast
covers its projected silhouettes from the stage camera.
"""
import math
import os
import random

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector, noise

R = math.radians
CLEAR = ((-4.3, 4.3), (-1.6, 1.6), (0.0, 2.8))
STAGE_X = (-3.15, -1.05, 1.05, 3.15)
CAM_LOC, CAM_TARGET, CAM_HFOV = Vector((0, -7.7, 1.3)), Vector((0, 0, 0.9)), 67.0
ASPECT = 2.4
ORBIT = [Vector((7.7 * math.sin(R(a)), -7.7 * math.cos(R(a)), 1.3)) for a in range(-40, 41, 5)]

# Default design (the pick); thumbnail variants override keys.
DEFAULT = dict(
    seed=7,
    shell=dict(rx=10.5, ry_back=10.0, ry_front=13.0, rz=6.8, cy=1.0, amp=0.16, open_roof=None),
    floor=dict(step=0.26, rise_y=0.24, rise_x=0.30, y0=2.0, x0=4.7, noise=0.55, rim=0.07, depth=0.06,
               front=True, dry=0.35),
    bands=dict(valence=2.5, conduction=4.4, width=0.16, valence_glow=6.0, conduction_glow=8.0, warp=0.55),
    druse=dict(len=0.22, pocket=1.0),
    clusters=dict(count=16, len=0.9),
    fluorite=dict(count=9, glow=[(7.6, 3.6, "blue"), (-6.4, 3.6, "violet"), (-3.4, 8.6, "blue")], glow_power=0.5),
    beams=dict(count=7, zmin=3.0, zone="roof"),
    frame=dict(clusters=True, arch=False),
    key=dict(power=350.0, loc=(0.0, 3.5, 5.3), size=9.0, color="#64bce6"),
)

DETAIL = {
    "low": dict(grid=0.18, shell=(72, 36), druse=900, band_pts=500, sides=6, cubes=6),
    "high": dict(grid=0.06, shell=(220, 110), druse=5200, band_pts=2600, sides=6, cubes=9),
}


def deep(base, over):
    out = {k: (dict(v) if isinstance(v, dict) else v) for k, v in base.items()}
    for k, v in over.items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k].update(v)
        else:
            out[k] = v
    return out


def smooth(a, b, x):
    t = min(max((x - a) / (b - a), 0.0), 1.0)
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- the stage camera and the contract
def cam_basis():
    fwd = (CAM_TARGET - CAM_LOC).normalized()
    right = fwd.cross(Vector((0, 0, 1))).normalized()
    up = right.cross(fwd)
    return fwd, right, up


def project(p):
    """Stage-camera screen coords: x, y in -1..1 across the frame, plus depth; None if behind the camera."""
    fwd, right, up = cam_basis()
    d = Vector(p) - CAM_LOC
    z = d.dot(fwd)
    if z <= 0.05:
        return None
    t = math.tan(R(CAM_HFOV) / 2)
    return d.dot(right) / (z * t), d.dot(up) / (z * t / ASPECT), z


def cast_boxes():
    """Screen boxes (with margin) of the four stage creatures: cylinders r 0.6, 0..2.4 m."""
    boxes = []
    for x in STAGE_X:
        pts = [project((x + dx, dy, z)) for dx in (-0.6, 0.6) for dy in (-0.6, 0.6) for z in (0.0, 2.4)]
        xs, ys, zs = [p[0] for p in pts], [p[1] for p in pts], [p[2] for p in pts]
        boxes.append((min(xs) - 0.03, max(xs) + 0.03, min(ys) - 0.05, max(ys) + 0.05, min(zs)))
    return boxes


BOXES = None


def hides_cast(pts):
    """True if any point lies in front of a creature and inside its screen box."""
    global BOXES
    if BOXES is None:
        BOXES = cast_boxes()
    for p in pts:
        s = project(p)
        if s is None:
            continue
        for x0, x1, y0, y1, zmin in BOXES:
            if x0 < s[0] < x1 and y0 < s[1] < y1 and s[2] < zmin + 1.2:
                return True
    return False


def in_clear(p, pad=0.0):
    (x0, x1), (y0, y1), (z0, z1) = CLEAR
    return x0 - pad < p[0] < x1 + pad and y0 - pad < p[1] < y1 + pad and 0.08 < p[2] < z1 + pad


def near_orbit(pts, clear):
    """True if any point comes within `clear` m of the viewer's camera path (dragged +-40 degrees around Z)."""
    return any((Vector(p) - a).length < clear for p in pts for a in ORBIT)


def legal(pts, pad=0.05):
    return not any(in_clear(p, pad) for p in pts) and not hides_cast(pts)


# ---------------------------------------------------------------- meshes
def mesh_obj(name, verts, faces, coll, smooth_shade=False, mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    me.validate(clean_customdata=False)
    me.update()
    o = bpy.data.objects.new(name, me)
    coll.objects.link(o)
    if smooth_shade:
        me.shade_smooth()
    else:
        me.shade_flat()
    if mat:
        me.materials.append(mat)
    return o


class Builder:
    """Collects many small solids into one mesh (one object per material)."""

    def __init__(self):
        self.v, self.f = [], []

    def add(self, verts, faces):
        o = len(self.v)
        self.v.extend(verts)
        self.f.extend([tuple(i + o for i in fc) for fc in faces])


def frame_from(axis):
    axis = axis.normalized()
    a = Vector((0, 0, 1)) if abs(axis.z) < 0.9 else Vector((1, 0, 0))
    u = axis.cross(a).normalized()
    w = axis.cross(u)
    return u, w, axis


def quartz(b, base, axis, length, radius, sides=6, tip=1.0, rot=0.0, taper=0.85):
    """A quartz point: a hexagonal prism (slightly tapered) and a pyramidal termination, root sunk into the host."""
    u, w, a = frame_from(axis)
    base = base - a * radius * 0.6
    tip_h = radius * 1.6 * tip
    body = max(length - tip_h, radius * 0.3)
    ring0, ring1 = [], []
    for k in range(sides):
        t = rot + 2 * math.pi * k / sides
        d = u * math.cos(t) + w * math.sin(t)
        ring0.append(base + d * radius)
        ring1.append(base + a * body + d * radius * taper)
    apex = base + a * (body + tip_h)
    verts = ring0 + ring1 + [apex]
    faces = [tuple(reversed(range(sides)))]
    for k in range(sides):
        k1 = (k + 1) % sides
        faces.append((k, k1, sides + k1, sides + k))
        faces.append((sides + k, sides + k1, 2 * sides))
    b.add(verts, faces)
    return [base, apex, ring1[0], ring1[sides // 2]]


def cube(b, centre, size, rot):
    h = size / 2
    corners = [rot @ Vector((sx * h, sy * h, sz * h)) + centre for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    faces = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    b.add(corners, faces)
    return corners


# ---------------------------------------------------------------- floor: rimstone terraces
class Floor:
    def __init__(self, P, rnd):
        self.P = P["floor"]
        self.seed = P["seed"]
        self.off = Vector((self.seed * 1.37, self.seed * 0.71, 0.0))

    def f(self, x, y):
        F = self.P
        n = noise.fractal(Vector((x * 0.32, y * 0.32, 0.5)) + self.off, 0.6, 2.0, 3) * F["noise"]
        lobes = 0.25 * noise.noise(Vector((x * 1.1, y * 1.1, 2.5)) + self.off)
        v = F["rise_y"] * max(0.0, y - F["y0"]) + F["rise_x"] * max(0.0, abs(x) - F["x0"])
        v = v / F["step"] + (n + lobes) * smooth(0.0, 1.5, v / F["step"] + 0.6)
        if F["front"]:
            v -= 1.0 * smooth(-1.75, -2.6, y) * smooth(-9.0, -6.0, y) * (1 - smooth(5.5, 7.5, abs(x)))
        # the stage: level 0, whole
        ins = smooth(0.4, 0.0, max(CLEAR[0][0] - x, x - CLEAR[0][1], CLEAR[1][0] - y, y - CLEAR[1][1], 0.0))
        if ins > 0:
            v = v * (1 - ins) + 0.5 * ins
        return v

    def level(self, x, y):
        q = self.f(x, y)
        L = math.floor(q)
        return L, q - L

    def z(self, x, y):
        F = self.P
        L, fr = self.level(x, y)
        if in_clear((x, y, 0.5), pad=-0.0):
            return 0.012 * noise.noise(Vector((x * 6, y * 6, 1.0))) - 0.004
        crust = 0.012 * noise.noise(Vector((x * 7, y * 7, 3.0)))
        rim = F["rim"] * math.exp(-fr / 0.08) + F["rim"] * 0.6 * math.exp(-(1 - fr) / 0.03)
        basin = -F["depth"] * math.sin(math.pi * min(fr, 1.0)) ** 0.5
        # the riser between levels is a short slope, not a cliff (a cliff aliases into pickets on the grid)
        z = (L + smooth(0.88, 1.0, fr)) * F["step"] + rim * (1 - smooth(0.85, 1.0, fr)) + basin + crust
        # near the stage keep the lip low so the floor stays under 0.08 at the box edge
        return z

    def wet(self, L):
        """Which levels hold water: a hash per level, the front pool always."""
        if L < 0:
            return True
        if L == 0:
            return False
        return random.Random(int(self.seed * 131 + L)).random() > self.P["dry"]

    def water_z(self, L):
        return L * self.P["step"] + self.P["rim"] * 0.55

    def build(self, D, coll, mats):
        g = D["grid"]
        xs = np.arange(-13.0, 13.0 + 1e-6, g)
        ys = np.arange(-10.5, 12.5 + 1e-6, g)
        nx, ny = len(xs), len(ys)
        Z = np.zeros((ny, nx)); Lv = np.zeros((ny, nx), dtype=int)
        for j, y in enumerate(ys):
            for i, x in enumerate(xs):
                Z[j, i] = self.z(x, y)
                Lv[j, i] = self.level(x, y)[0] if not in_clear((x, y, 0.5)) else 0
        verts = [(xs[i], ys[j], Z[j, i]) for j in range(ny) for i in range(nx)]
        faces = []
        idx = lambda i, j: j * nx + i
        for j in range(ny - 1):
            for i in range(nx - 1):
                faces.append((idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)))
        floor = mesh_obj("geode-floor", verts, faces, coll, smooth_shade=True, mat=mats["floor"])
        # water: one sheet per wet level, only where the floor is under the surface
        wv, wf = [], []
        for j in range(ny - 1):
            for i in range(nx - 1):
                ls = {Lv[j, i], Lv[j, i + 1], Lv[j + 1, i], Lv[j + 1, i + 1]}
                L = int(min(ls))
                if not self.wet(L):
                    continue
                wz = self.water_z(L)
                cs = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                if all(Z[jj, ii] > wz for ii, jj in cs):
                    continue
                o = len(wv)
                wv.extend([(xs[ii], ys[jj], wz) for ii, jj in cs])
                wf.append((o, o + 1, o + 2, o + 3))
        water = None
        if wv:
            water = mesh_obj("geode-water", wv, wf, coll, mat=mats["water"])
            bpy.context.view_layer.objects.active = water
            m = water.modifiers.new("weld", "WELD"); m.merge_threshold = 1e-4
            with bpy.context.temp_override(object=water, active_object=water):
                bpy.ops.object.modifier_apply(modifier="weld")
        self.Z, self.xs, self.ys = Z, xs, ys
        return floor, water

    def height(self, x, y):
        return self.z(x, y)


# ---------------------------------------------------------------- shell: the geode wall
class Shell:
    def __init__(self, P):
        self.S = P["shell"]
        self.seed = P["seed"]

    def radius_dir(self, d):
        S = self.S
        ry = S["ry_back"] if d.y > 0 else S["ry_front"]
        base = 1.0 / math.sqrt((d.x / S["rx"]) ** 2 + (d.y / ry) ** 2 + (d.z / S["rz"]) ** 2)
        off = Vector((self.seed * 3.1, 0.3, 0.7))
        n = noise.fractal(d * 1.6 + off, 0.55, 2.0, 3) * S["amp"] + noise.noise(d * 5.0 + off) * S["amp"] * 0.35
        return base * (1 + n)

    def build(self, D, floor, coll, mats):
        S = self.S
        nu, nv = D["shell"]
        verts, faces = [], []
        centre = Vector((S.get("cx", 0.0), S["cy"], -0.6))
        grid = []
        for j in range(nv + 1):
            th = math.pi * j / nv          # 0 top .. pi bottom
            row = []
            for i in range(nu):
                ph = 2 * math.pi * i / nu
                d = Vector((math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)))
                p = centre + d * self.radius_dir(d)
                if S.get("open_roof"):
                    ox, oy, orad = S["open_roof"]
                    if d.z > 0.5 and math.hypot(p.x - ox, p.y - oy) < orad:
                        p = None
                if p is not None:
                    fz = floor.height(p.x, p.y) if abs(p.x) < 13 and -10.5 < p.y < 12.5 else -1.0
                    if p.z < fz - 0.6:
                        p.z = fz - 0.6
                    # keep out of the stage box
                    if in_clear(p, 0.3):
                        p.y = max(p.y, CLEAR[1][1] + 0.4)
                row.append(None if p is None else len(verts))
                if p is not None:
                    verts.append(p)
            grid.append(row)
        for j in range(nv):
            for i in range(nu):
                a, b_, c, d = grid[j][i], grid[j][(i + 1) % nu], grid[j + 1][(i + 1) % nu], grid[j + 1][i]
                q = [a, d, c, b_]                      # inward-facing winding
                if None in q:
                    continue
                pts = [verts[k] for k in q]
                if all(p.y < -8.6 for p in pts):
                    continue
                if all(p.z < -0.5 for p in pts):
                    continue
                faces.append(tuple(dict.fromkeys(q)))
        faces = [f for f in faces if len(f) >= 3]
        o = mesh_obj("geode-shell", verts, faces, coll, smooth_shade=True, mat=mats["wall"])
        return o


def sample_faces(o, count, rnd, accept):
    """Area-weighted points on a mesh's faces, with their normals; accept(p, n) filters."""
    me = o.data
    me.calc_loop_triangles()
    tris = []
    for t in me.loop_triangles:
        a, b, c = (me.vertices[i].co for i in t.vertices)
        cr = (b - a).cross(c - a)
        if cr.length > 1e-9:
            tris.append((a.copy(), b.copy(), c.copy(), cr.normalized(), cr.length / 2))
    w = np.array([t[4] for t in tris]); w /= w.sum()
    out, tries = [], 0
    picks = np.random.default_rng(rnd.randrange(1 << 30)).choice(len(tris), size=count * 30, p=w)
    for ti in picks:
        if len(out) >= count:
            break
        a, b, c, n, _ = tris[ti]
        r1, r2 = rnd.random(), rnd.random()
        if r1 + r2 > 1:
            r1, r2 = 1 - r1, 1 - r2
        p = a + (b - a) * r1 + (c - a) * r2
        if accept(p, n):
            out.append((p, n))
    return out


# ---------------------------------------------------------------- the whole set
def build(P, detail, coll, mats):
    """Grow the set into `coll`. mats: wall, floor, water, quartz, silicon, fluorite, glow_blue, glow_violet, rimstone."""
    D = DETAIL[detail]
    rnd = random.Random(P["seed"])
    floor = Floor(P, rnd)
    fobj, water = floor.build(D, coll, mats)
    shell = Shell(P).build(D, floor, coll, mats)
    sides = D["sides"]
    objs = {"floor": fobj, "water": water, "shell": shell}

    # druse lining on the wall: pocket noise sizes the points
    poff = Vector((P["seed"] * 0.9, 4.0, 1.0))
    def pocket(p):
        v = noise.fractal(p * 0.45 + poff, 0.5, 2.0, 2)
        return smooth(-0.1, 0.55, v) * P["druse"]["pocket"]
    qz = Builder()
    bandb = {"valence": Builder(), "conduction": Builder()}
    Bd = P["bands"]
    boff = Vector((P["seed"] * 0.4, 1.0, 2.0))
    def band_of(p):
        """Which glowing stratum a wall point is in: the band heights warped by noise, like bedding planes."""
        zb = p.z + Bd["warp"] * noise.noise(p * 0.18 + boff)
        for name in ("valence", "conduction"):
            if Bd[name + "_glow"] > 0 and abs(zb - Bd[name]) < Bd["width"]:
                return name
        return None

    def wall_ok(p, n):
        fz = floor.height(p.x, p.y) if abs(p.x) < 13 and -10.5 < p.y < 12.5 else -1
        return p.z > fz + 0.05 and p.y > -8.0
    def grow(b, p, n, L, rough=0.25):
        axis = (n + Vector((rnd.gauss(0, rough), rnd.gauss(0, rough), rnd.gauss(0, rough)))).normalized()
        pts = quartz(b, p, axis, L, L * rnd.uniform(0.12, 0.2), sides=sides, rot=rnd.random())
        if not legal(pts):
            b.v = b.v[:-(2 * sides + 1)]; b.f = b.f[:-(1 + 2 * sides)]
    for p, n in sample_faces(shell, D["druse"], rnd, wall_ok):
        k = pocket(p)
        L = P["druse"]["len"] * (0.35 + 2.8 * k * k) * math.exp(rnd.gauss(0, 0.35))
        if k > 0.5 and rnd.random() < 0.5:
            n = (n + Vector((0, 0, -0.6 if p.z > 3 else 0.4))).normalized()   # stalactitic in the roof pockets
        bd = band_of(p)
        grow(bandb[bd] if bd and L < 0.4 else qz, p, n, L)
    # the strata: dense small points that fluoresce, like glow-worm lights in rows
    for p, n in sample_faces(shell, D["band_pts"], rnd, lambda p, n: wall_ok(p, n) and band_of(p) is not None):
        grow(bandb[band_of(p)], p, n, P["druse"]["len"] * 0.45 * math.exp(rnd.gauss(0, 0.4)), rough=0.4)
    # quartz sprays on the terraces and rims
    sp = Builder()
    placed = 0; tries = 0
    while placed < P["clusters"]["count"] and tries < 4000:
        tries += 1
        x, y = rnd.uniform(-9.5, 9.5), rnd.uniform(-6.0, 9.0)
        if -4.9 < x < 4.9 and -2.2 < y < 2.2:
            continue
        L0, fr = floor.level(x, y)
        if floor.wet(L0) and fr > 0.15:
            continue                      # sprays grow on dry shelves and lips, not under water
        base = Vector((x, y, floor.height(x, y)))
        n = rnd.randint(5, 14)
        size = min(P["clusters"]["len"] * math.exp(rnd.gauss(0, 0.4)) * (1 + 0.08 * max(0, y)), 2.2)
        if abs(x) < 5.5 and y < 6.5:
            size = min(size, 0.45)        # low behind the cast, so their silhouettes stay clear
        mark = (len(sp.v), len(sp.f))
        pts_all = []
        for k in range(n):
            tilt = R(rnd.uniform(0, 38))
            az = rnd.uniform(0, 2 * math.pi)
            axis = Vector((math.sin(tilt) * math.cos(az), math.sin(tilt) * math.sin(az), math.cos(tilt)))
            L = min(size * math.exp(rnd.gauss(0, 0.45)) * (1.0 if k else 1.5), 3.2)
            off = Vector((rnd.gauss(0, 0.08), rnd.gauss(0, 0.08), 0)) * size
            pts_all += quartz(sp, base + off, axis, L, L * rnd.uniform(0.1, 0.16), sides=sides, rot=rnd.random())
        if not legal(pts_all, pad=0.15) or near_orbit(pts_all, 1.2):
            sp.v = sp.v[:mark[0]]; sp.f = sp.f[:mark[1]]
            continue
        placed += 1
    # fluorite: stacked cubes; some fluoresce
    fl, glows = Builder(), {"blue": Builder(), "violet": Builder()}
    sites = []
    for gx, gy, col in P["fluorite"]["glow"]:
        sites.append((gx, gy, col))
    while len(sites) < P["fluorite"]["count"] + len(P["fluorite"]["glow"]):
        x, y = rnd.uniform(-9.0, 9.0), rnd.uniform(-5.0, 9.0)
        if -5.0 < x < 5.0 and -2.4 < y < 2.4:
            continue
        sites.append((x, y, None))
    for x, y, col in sites:
        tgt = glows[col] if col else fl
        base = Vector((x, y, floor.height(x, y)))
        rot = Matrix.Rotation(rnd.uniform(0, 6.28), 3, "Z") @ Matrix.Rotation(rnd.uniform(-0.5, 0.5), 3, "X")
        s0 = rnd.uniform(0.35, 0.7) * (1.3 if col else 1.0)
        cubes = [(base + Vector((0, 0, s0 * 0.3)), s0)]
        for _ in range(D["cubes"] + (4 if col else 0)):
            c, s = cubes[rnd.randrange(len(cubes))]
            d = rot @ Vector([rnd.choice((-1, 1)) * rnd.choice((0.5, 0.5, 0.35)) for _ in range(3)])
            ns = s * rnd.uniform(0.45, 0.85)
            nc = c + d * s * 0.9
            nc.z = max(nc.z, base.z + ns * 0.15)
            cubes.append((nc, ns))
        mark = (len(tgt.v), len(tgt.f))
        pts = []
        for c, s in cubes:
            pts += cube(tgt, c, s, rot)
        if col is None and not legal(pts, pad=0.15):
            tgt.v = tgt.v[:mark[0]]; tgt.f = tgt.f[:mark[1]]
        elif col and not legal(pts, pad=0.0):
            raise SystemExit(f"glowing fluorite at {x},{y} breaks the stage contract; move it")
    # silicon beams across the cavity (Naica)
    bm_ = Builder()
    placed = 0; tries = 0
    B = P["beams"]
    while placed < B["count"] and tries < 3000:
        tries += 1
        az = rnd.uniform(0, 2 * math.pi)
        el = rnd.uniform(0.15, 0.75) if B["zone"] == "roof" else rnd.uniform(-0.2, 0.35)
        d = Vector((math.cos(el) * math.cos(az), math.cos(el) * math.sin(az), math.sin(el)))
        start = Vector((P["shell"].get("cx", 0.0), P["shell"]["cy"], -0.6)) + d * (Shell(P).radius_dir(d) - 0.2)
        if start.y < -6.5:
            continue
        aim = Vector((rnd.uniform(-5, 5), rnd.uniform(-1, 6), rnd.uniform(B["zmin"], B["zmin"] + 2.5)))
        axis = (aim - start).normalized()
        L = rnd.uniform(4.0, 9.0)
        r = rnd.uniform(0.18, 0.42)
        samples = [start + axis * (L * t / 12) for t in range(13)]
        if any(s.z < B["zmin"] - (0 if abs(s.x) < 5 and s.y < 3 else 2.4) for s in samples[3:]):
            continue
        if not legal(samples, pad=r + 0.1):
            continue
        if near_orbit(samples, r + 1.6):
            continue                      # keep clear of the viewer's camera as it is dragged +-40 degrees
        quartz(bm_, start, axis, L, r, sides=6, rot=rnd.random(), taper=0.94)
        placed += 1
    # foreground framing: low quartz sprays near the camera, outside the cast's silhouettes
    if P["frame"]["clusters"]:
        placed, tries = 0, 0
        while placed < 5 and tries < 3000:
            tries += 1
            x, y = rnd.uniform(-3.4, 3.4), rnd.uniform(-5.4, -3.2)
            base = Vector((x, y, floor.height(x, y)))
            mark = (len(sp.v), len(sp.f))
            pts_all = []
            for k in range(rnd.randint(4, 9)):
                tilt = R(rnd.uniform(10, 50)); az = rnd.uniform(0, 6.28)
                axis = Vector((math.sin(tilt) * math.cos(az), math.sin(tilt) * math.sin(az), math.cos(tilt)))
                L = rnd.uniform(0.25, 0.8)
                pts_all += quartz(sp, base, axis, L, L * 0.14, sides=sides, rot=rnd.random())
            if not legal(pts_all, pad=0.05):
                sp.v = sp.v[:mark[0]]; sp.f = sp.f[:mark[1]]
                continue
            placed += 1
    if P["frame"]["arch"]:
        objs["arch"] = arch(P, D, coll, mats)
    objs["druse"] = mesh_obj("geode-druse", qz.v, qz.f, coll, mat=mats["quartz"])
    for k, b in bandb.items():
        if b.v:
            objs[f"band_{k}"] = mesh_obj(f"geode-band-{k}", b.v, b.f, coll, mat=mats[f"band_{k}"])
    objs["sprays"] = mesh_obj("geode-sprays", sp.v, sp.f, coll, mat=mats["quartz"])
    objs["fluorite"] = chamfer(mesh_obj("geode-fluorite", fl.v, fl.f, coll, mat=mats["fluorite"]), 0.025)
    for k, b in glows.items():
        if b.v:
            objs[f"glow_{k}"] = chamfer(mesh_obj(f"geode-fluoresce-{k}", b.v, b.f, coll, mat=mats[f"glow_{k}"]), 0.025)
    if bm_.v:
        objs["beams"] = mesh_obj("geode-beams", bm_.v, bm_.f, coll, mat=mats["silicon"])
    objs["_floor"] = floor
    return objs


def chamfer(o, w):
    """Cut every edge of the cubes: fluorite's cleavage catches light on its edges."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=w, segments=1, affect="EDGES")
    bm.to_mesh(o.data); bm.free(); o.data.update()
    return o


def arch(P, D, coll, mats):
    """A near rock arch framing the frame's corners (Wright of Derby), a displaced sheet with an elliptic hole."""
    g = D["grid"] * 1.5
    y = -4.6
    xs = np.arange(-6, 6 + 1e-6, g); zs = np.arange(-0.5, 6 + 1e-6, g)
    verts, idx = [], {}
    for j, z in enumerate(zs):
        for i, x in enumerate(xs):
            e = (x / 1.68) ** 2 + ((z - 0.1) / 1.75) ** 2
            if e < 1.0:
                continue
            dy = noise.fractal(Vector((x * 0.6, z * 0.6, 9.0)), 0.6, 2.0, 3) * 0.6 - 0.5 * smooth(1.0, 1.6, e)
            idx[(i, j)] = len(verts); verts.append((x + 0.15 * noise.noise(Vector((x, z, 2))), y + dy, z))
    faces = []
    for j in range(len(zs) - 1):
        for i in range(len(xs) - 1):
            q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            if all(k in idx for k in q):
                faces.append(tuple(idx[k] for k in q))
    return mesh_obj("geode-arch", verts, faces, coll, smooth_shade=True, mat=mats["wall"])


# ---------------------------------------------------------------- materials
def hexlin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


PAL = dict(
    void="#03040a", agate_dark="#0e0c14", agate_mid="#221f2e", agate_pale="#433f55", agate_blue="#172433",
    crust="#3b3846", crust_dark="#1d1b25", water="#010205", quartz="#5f7488", silicon="#8a95a6",
    fluorite="#4b3a86", conduction="#64bce6", valence="#9a6bd0", hi="#e6f8ff",
)


def _mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    return m, nt, next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")


def _ramp(nt, stops):
    r = nt.nodes.new("ShaderNodeValToRGB")
    el = r.color_ramp.elements
    while len(el) < len(stops):
        el.new(0.5)
    for e, (pos, col) in zip(el, stops):
        e.position = pos; e.color = hexlin(col)
    return r


def _band_mask(nt, pos_socket, height, width, warp, seed):
    """Emission mask of a glowing stratum at `height` (world z warped by noise)."""
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(pos_socket, sep.inputs[0])
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 0.18; nz.inputs["Detail"].default_value = 3
    nz.noise_dimensions = "4D"
    nz.inputs["W"].default_value = seed
    nt.links.new(pos_socket, nz.inputs["Vector"])
    w = nt.nodes.new("ShaderNodeMath"); w.operation = "MULTIPLY_ADD"
    nt.links.new(nz.outputs["Fac"], w.inputs[0]); w.inputs[1].default_value = warp * 2; w.inputs[2].default_value = -warp
    s = nt.nodes.new("ShaderNodeMath"); s.operation = "ADD"
    nt.links.new(sep.outputs["Z"], s.inputs[0]); nt.links.new(w.outputs[0], s.inputs[1])
    d = nt.nodes.new("ShaderNodeMath"); d.operation = "SUBTRACT"; nt.links.new(s.outputs[0], d.inputs[0]); d.inputs[1].default_value = height
    a = nt.nodes.new("ShaderNodeMath"); a.operation = "ABSOLUTE"; nt.links.new(d.outputs[0], a.inputs[0])
    m = nt.nodes.new("ShaderNodeMapRange"); m.inputs["From Min"].default_value = width; m.inputs["From Max"].default_value = 0.0
    nt.links.new(a.outputs[0], m.inputs["Value"])
    # broken, not a neon line: a second noise thins it into seams
    n2 = nt.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 1.3; n2.inputs["Detail"].default_value = 2
    nt.links.new(pos_socket, n2.inputs["Vector"])
    m2 = nt.nodes.new("ShaderNodeMapRange"); m2.inputs["From Min"].default_value = 0.47; m2.inputs["From Max"].default_value = 0.64
    nt.links.new(n2.outputs["Fac"], m2.inputs["Value"])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
    nt.links.new(m.outputs[0], mul.inputs[0]); nt.links.new(m2.outputs[0], mul.inputs[1])
    return mul.outputs[0]


TEX = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "refs", "textures")


def _photo(nt, asset, tile, colour, strength, bump_node=None):
    """A CC0 photo surface (refs/textures/ambientcg-<asset>) under a palette colour: its value only (so the palette
    still sets the hue), box-projected in world space at `tile` metres per repeat, multiplied in by `strength`; its
    displacement map feeds the bump. Returns the new colour socket."""
    d = os.path.join(TEX, f"ambientcg-{asset}")
    paths = {k: os.path.join(d, f"{asset}_1K-JPG_{k}.jpg") for k in ("Color", "Displacement")}
    for p in paths.values():
        if not os.path.exists(p):
            raise SystemExit(f"missing texture {p}")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1 / tile,) * 3
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    out = {}
    for k, p in paths.items():
        im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(p, check_existing=True)
        im.projection = "BOX"; im.projection_blend = 0.25
        if k != "Color":
            im.image.colorspace_settings.name = "Non-Color"
        nt.links.new(mp.outputs["Vector"], im.inputs["Vector"])
        out[k] = im
    bw = nt.nodes.new("ShaderNodeRGBToBW"); nt.links.new(out["Color"].outputs["Color"], bw.inputs["Color"])
    # normalise the photo's value around 1 so it modulates rather than darkens: v / mean(v)
    mean = float(np.asarray(out["Color"].image.pixels[:], dtype=np.float32).reshape(-1, 4)[:, :3].mean())
    k = nt.nodes.new("ShaderNodeMath"); k.operation = "MULTIPLY"; k.inputs[1].default_value = 1.0 / max(mean, 1e-3)
    nt.links.new(bw.outputs["Val"], k.inputs[0])
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = strength
    nt.links.new(colour, mix.inputs[6]); nt.links.new(k.outputs[0], mix.inputs[7])
    if bump_node is not None:
        nt.links.new(out["Displacement"].outputs["Color"], bump_node.inputs["Height"])
    return mix.outputs[2]


def materials(P):
    B = P["bands"]
    mats = {}
    # wall: agate strata, two glowing bands
    m, nt, b = _mat("geode-wall")
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    wave = nt.nodes.new("ShaderNodeTexWave"); wave.wave_type = "BANDS"; wave.bands_direction = "Z"
    wave.inputs["Scale"].default_value = 0.55; wave.inputs["Distortion"].default_value = 9.0
    wave.inputs["Detail"].default_value = 4.0; wave.inputs["Detail Scale"].default_value = 1.2
    nt.links.new(geo.outputs["Position"], wave.inputs["Vector"])
    ramp = _ramp(nt, [(0.0, PAL["agate_dark"]), (0.45, PAL["agate_mid"]), (0.62, PAL["agate_blue"]), (0.8, PAL["agate_pale"]), (1.0, PAL["agate_dark"])])
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    b.inputs["Roughness"].default_value = 0.55
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.3; bump.inputs["Distance"].default_value = 0.04
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    nt.links.new(_photo(nt, "Rock035", 2.5, ramp.outputs["Color"], 0.85, bump), b.inputs["Base Color"])
    mats["wall"] = m
    # floor: chalcedony crust, darker in the basins
    m, nt, b = _mat("geode-floor")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.2; nz.inputs["Detail"].default_value = 6
    ramp = _ramp(nt, [(0.3, PAL["crust_dark"]), (0.7, PAL["crust"])])
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    b.inputs["Roughness"].default_value = 0.45
    bump = nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.3; bump.inputs["Distance"].default_value = 0.015
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    nt.links.new(_photo(nt, "Rock020", 1.5, ramp.outputs["Color"], 0.8, bump), b.inputs["Base Color"])
    mats["floor"] = m
    m, nt, b = _mat("geode-water")
    b.inputs["Base Color"].default_value = hexlin(PAL["water"]); b.inputs["Roughness"].default_value = 0.03
    b.inputs["IOR"].default_value = 1.33
    mats["water"] = m
    m, nt, b = _mat("geode-quartz")
    b.inputs["Base Color"].default_value = hexlin(PAL["quartz"]); b.inputs["Roughness"].default_value = 0.16
    b.inputs["Coat Weight"].default_value = 0.6
    mats["quartz"] = m
    m, nt, b = _mat("geode-silicon")
    b.inputs["Base Color"].default_value = hexlin(PAL["silicon"]); b.inputs["Metallic"].default_value = 0.85
    b.inputs["Roughness"].default_value = 0.24
    mats["silicon"] = m
    m, nt, b = _mat("geode-fluorite")
    b.inputs["Base Color"].default_value = hexlin(PAL["fluorite"]); b.inputs["Roughness"].default_value = 0.14
    b.inputs["Coat Weight"].default_value = 0.5
    mats["fluorite"] = m
    for k, col in (("valence", PAL["valence"]), ("conduction", PAL["conduction"])):
        m, nt, b = _mat(f"geode-band-{k}")
        b.inputs["Base Color"].default_value = hexlin(col)
        b.inputs["Emission Color"].default_value = hexlin(col)
        b.inputs["Emission Strength"].default_value = B[k + "_glow"]
        b.inputs["Roughness"].default_value = 0.2
        mats[f"band_{k}"] = m
    for k in ("blue", "violet"):
        m, nt, b = _mat(f"geode-glow-{k}")
        c = PAL["conduction"] if k == "blue" else PAL["valence"]
        b.inputs["Base Color"].default_value = tuple(x * 0.12 for x in hexlin(c)[:3]) + (1.0,)
        b.inputs["Emission Color"].default_value = hexlin(c)
        b.inputs["Emission Strength"].default_value = P["fluorite"]["glow_power"]
        b.inputs["Roughness"].default_value = 0.2
        mats[f"glow_{k}"] = m
    return mats


def fill(scene, P):
    """The conduction band's light as a whole: a wide, weak, cold area light under the roof (static: baked in)."""
    K = P["key"]
    if not K.get("power"):
        return None
    l = bpy.data.objects.new("geode-fill", bpy.data.lights.new("geode-fill", "AREA"))
    l.data.shape = "DISK"; l.data.size = K["size"]; l.data.energy = K["power"]; l.data.color = hexlin(K["color"])[:3]
    l.location = K["loc"]
    scene.collection.objects.link(l)
    return l


def stage_camera(scene, name="stage"):
    cam = bpy.data.objects.new(name, bpy.data.cameras.new(name))
    scene.collection.objects.link(cam)
    cam.data.sensor_fit = "HORIZONTAL"
    cam.data.angle = R(CAM_HFOV)
    aim(cam, CAM_LOC, CAM_TARGET)
    return cam


def aim(cam, loc, target):
    cam.location = Vector(loc)
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def cycles(scene, samples, res, gpu=True):
    scene.render.engine = "CYCLES"
    if gpu:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "METAL"
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.threads_mode = "FIXED"     # shared machine: one Blender at a time, 4 threads, small memory
    scene.render.threads = 4
    scene.cycles.max_bounces = 6
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    w = bpy.data.worlds.new("geode-void"); w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = hexlin(PAL["void"])
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.4
    scene.world = w
