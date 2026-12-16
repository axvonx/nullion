"""Costume constructivism, round 8: the four residents as rigged, animated Triadic Ballet marionettes.

The language's rule is that the costume stays rigid and only the joints move, so each character is built the way
Taeuber-Arp built the König Hirsch marionettes: hard turned or cut pieces, each riding one bone (Rig.rigid), hinged at
red ball joints. The ball sits on the pivot, so a hinge never opens a gap. What really bends is what would be soft
on a marionette: the reaper's hood, nan's unwound yarn tail, the bot's bellows neck, the cow's neck and rope tail
(Rig.deform, automatic weights). Cloth: the reaper's back cape (wool) and nan's knitted swatch (heavy knit).

Run: Blender -b --factory-startup --python blender/lang_costume_r8.py -- r8 [char]
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
import bpy
import numpy as np
from mathutils import Euler, Vector, noise

import kit
import proc
import rig
from kit import rounded
from rig import Clip, Cloth, Rig

# the costume palette: primaries on black (as drafted in round 6)
K = "#2e2a35"      # lacquer black: rods, robe
RD = "#d6262b"     # red: every joint, plus one accent each
YL = "#f3c01a"
BL = "#2554c0"
WT = "#f2ece0"
SCREEN = "#141b3a"
GOLD = "#c48a0a"   # yarn winding
CB = "#142e6a"     # the cow's copy: her blue pushed into shadow (0.55), so at rest it is a thin dark rim

JR = 0.045         # ball-joint radius (cast constant)
LR = 0.024         # rod radius (cast constant)


# ---------------------------------------------------------------- small geometry helpers
def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def bez(p0, c, p1, n=8):
    out = []
    for i in range(n + 1):
        t = i / n
        out.append(tuple((1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * d for a, b, d in zip(p0, c, p1)))
    return out


def spin_y(p, c, deg):
    """p turned by deg about a y-axis line through c, the same sense as Blender's Y rotation."""
    a = math.radians(deg)
    x, z = p[0] - c[0], p[2] - c[2]
    return (c[0] + x * math.cos(a) + z * math.sin(a), p[1], c[2] - x * math.sin(a) + z * math.cos(a))


def resample(pts, n):
    """n points evenly spaced along a polyline."""
    P = [Vector(p) for p in pts]
    seg = [(a - b).length for a, b in zip(P[1:], P)]
    tot = sum(seg)
    out = []
    for i in range(n):
        d = tot * i / (n - 1)
        for k, s in enumerate(seg):
            if d <= s or k == len(seg) - 1:
                out.append(tuple(P[k].lerp(P[k + 1], min(d / s, 1.0))))
                break
            d -= s
    return out


def prof_r(profile, z):
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        if z0 <= z <= z1:
            return r0 + (r1 - r0) * (z - z0) / max(z1 - z0, 1e-9)
    raise SystemExit(f"prof_r: z {z} outside the profile")


def hex_r(a, twist=0.0):
    """The polar radius of a unit-corner hexagon (corners at twist + k*60deg) in direction a."""
    s = math.pi / 3
    f = (a - twist) % s - s / 2
    return math.cos(s / 2) / math.cos(f)


def spiral(m, c, profile, z0, z1, turns, r, a0=0.0, node="body", name="spiral", n=90):
    """Schlemmer's spiral: a thin tube wound around a 6-sided lathe, hugging its flats."""
    pts = []
    for i in range(n):
        t = i / (n - 1)
        z = z0 + (z1 - z0) * t
        a = a0 + 2 * math.pi * turns * t
        R = prof_r(profile, z) * hex_r(a) + r * 0.3
        pts.append((R * math.cos(a), R * math.sin(a), z))
    return m.tube(c, pts, r, sides=4, node=node, name=name)


def pleat_disc(m, c, center, r0, r1, n, amp, thick, node="body", name="ruff", tilt=None):
    """A pleated ruff: an annulus whose outer edge folds up and down n times (Schlemmer's collars)."""
    bm = bmesh.new()
    cx, cy, cz = center
    N = 2 * n
    ti, to, bi, bo = [], [], [], []
    for k in range(N):
        a = 2 * math.pi * k / N
        dz = amp if k % 2 else -amp
        ca, sa = math.cos(a), math.sin(a)
        ti.append(bm.verts.new((cx + r0 * ca, cy + r0 * sa, cz + thick / 2)))
        bi.append(bm.verts.new((cx + r0 * ca, cy + r0 * sa, cz - thick / 2)))
        to.append(bm.verts.new((cx + r1 * ca, cy + r1 * sa, cz + dz + thick / 2)))
        bo.append(bm.verts.new((cx + r1 * ca, cy + r1 * sa, cz + dz - thick / 2)))
    for k in range(N):
        j = (k + 1) % N
        bm.faces.new((ti[k], to[k], to[j], ti[j]))
        bm.faces.new((bi[j], bo[j], bo[k], bi[k]))
        bm.faces.new((to[k], bo[k], bo[j], to[j]))
        bm.faces.new((ti[j], bi[j], bi[k], ti[k]))
    o = m._obj(bm, f"{m.id}-{name}")
    if tilt:
        kit._place(o, (0, 0, 0), tilt, about=center)
    return m._done(o, c, node, smooth=False)


def uv_planar(o, axes="xz", repeat=1.0):
    """Planar UVs from two world axes, square texels."""
    me = o.data
    ia, ib = "xyz".index(axes[0]), "xyz".index(axes[1])
    cos = [v.co for v in me.vertices]
    lo_a, lo_b = min(c[ia] for c in cos), min(c[ib] for c in cos)
    span = max(max(c[ia] for c in cos) - lo_a, max(c[ib] for c in cos) - lo_b, 1e-6)
    uv = me.uv_layers.new(name="UVMap")
    for loop in me.loops:
        co = me.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = ((co[ia] - lo_a) / span * repeat, (co[ib] - lo_b) / span * repeat)


def uv_box(o, repeat=1.0):
    """Box UVs: each face projected along its dominant normal axis, one world scale for all, so a pattern keeps its
    size on every side (planar xz smeared the bot's and cow's side faces)."""
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = max(range(3), key=lambda i: abs(n[i]))
        a, b = [(1, 2), (0, 2), (0, 1)][ax]
        if abs(n[ax]) < 0.85:
            # a chamfer: any projection slides along it, so it samples one texel (a flat panel centre)
            for li in poly.loop_indices:
                uv.data[li].uv = (0.125, 0.125)
            continue
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv = (co[a] * repeat, co[b] * repeat)


def ruff_sheet(m, c, z, r0, r1, n, amp, rings=5, node="ruff", name="ruff"):
    """A Schlemmer collar as stiff cloth: a single-layer annulus whose outer edge folds up and down n times."""
    N = 2 * n
    grid = []
    for j in range(rings + 1):
        t = j / rings
        r = r0 + (r1 - r0) * t
        row = [(r * math.cos(2 * math.pi * k / N), r * math.sin(2 * math.pi * k / N),
                z + (amp if k % 2 else -amp) * t) for k in range(N + 1)]
        grid.append(row)
    return sheet(m, c, grid, node, name)


def flat_val(size=8):
    return np.ones((size, size)), None


def sheet(m, c, grid, node, name):
    """A single-layer cloth sheet from a grid of points grid[j][i] (rows top to bottom), with UVs."""
    bm = bmesh.new()
    uvl = bm.loops.layers.uv.new("UVMap")
    rows, cols = len(grid) - 1, len(grid[0]) - 1
    vs = [[bm.verts.new(p) for p in row] for row in grid]
    for j in range(rows):
        for i in range(cols):
            f = bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
            for loop, (u, v) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))):
                loop[uvl].uv = (u / cols, 1 - v / rows)
    return m._done(m._obj(bm, f"{m.id}-{name}"), c, node, smooth=True)


# ---------------------------------------------------------------- textures from the language's own sources
def knit(size=128, rows=14, cols=12, drift=0.35, seed=0):
    """Stocking stitch whose columns drift out of register row by row (nan: 'the pattern drifts')."""
    rnd = random.Random(seed)
    shifts = np.array([drift * (rnd.random() * 2 - 1) for _ in range(rows)])
    y, x = np.mgrid[0:size, 0:size] / size
    r = np.floor(y * rows).astype(int)
    fy = y * rows - r
    u = x * cols + shifts[r % rows]
    fu = u - np.floor(u)
    chev = np.abs(fu - 0.5) * 2               # a V per stitch
    h = np.sin(np.clip(fy + chev * 0.5, 0, 1) * math.pi) * np.sin(fu * math.pi)
    hgt = 0.3 + 0.7 * h
    val = 0.8 + 0.2 * hgt
    return val, hgt


def panels(size=128, n=4, seed=1):
    """Tin plate: a grid of panels with dark seams and faint wear lighter toward the panel centres (bot)."""
    y, x = np.mgrid[0:size, 0:size] / size
    fx, fy = (x * n) % 1, (y * n) % 1
    seam = (np.minimum(np.minimum(fx, 1 - fx), np.minimum(fy, 1 - fy)) < 0.035).astype(float)
    wear = np.array([[noise.fractal(Vector((i / size * 5, j / size * 5, seed)), 0.5, 2.0, 3)
                      for i in range(size)] for j in range(size)])
    wear = (wear - wear.min()) / max(np.ptp(wear), 1e-6)
    hgt = 1 - seam
    val = np.where(seam > 0, 0.6, 0.86 + 0.14 * wear)
    return val, hgt


def scanlines(size=128, n=40):
    y, x = np.mgrid[0:size, 0:size] / size
    hgt = 0.5 + 0.5 * np.sin(y * n * 2 * math.pi)
    return 0.85 + 0.15 * hgt, hgt


def finish(o, name, val, hgt=None, nstr=0.0, rough=0.9, uv=None, axes=None, repeat=1.0, interp="Closest"):
    """A part's own material (proc.texture): cylindrical uv=(z0, z1, repeat) or planar axes."""
    if axes == "box":
        uv_box(o, repeat)
    elif axes:
        uv_planar(o, axes, repeat)
    return proc.texture(o, name, val, hgt, normal_strength=nstr, roughness=rough, uv=uv, interp=interp)


# ---------------------------------------------------------------- marionette limbs and the rig builder
def rod_chain(m, pts, names, parent, bones, end=True, root_ball=True, jc=RD, jr=JR, end_r=None):
    """A marionette limb: a straight black rod per bone, a red ball on every pivot riding the child bone, a ball
    hand or foot at the end. Each segment is rigid on its own bone: the limb hinges, it never bends."""
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        n = names[i]
        bones.append((n, a, b, parent if i == 0 else names[i - 1]))
        m.tube(K, [a, b], LR, node=n, name=f"{n}-rod")
        if i > 0 or root_ball:
            m.ball(jc, a, jr, node=n, name=f"{n}-pivot")
    if end:
        m.ball(jc, pts[-1], end_r or jr * 1.1, node=names[-1], name=f"{names[-1]}-end")


class Poser:
    """Clips posed in world terms: a pose gives each bone a rotation about the world axes through its own head (deg,
    XYZ) and optionally a world translation; Poser turns them into rig.py's bone-local keys. Every bone named in
    any pose is keyed at every pose of the clip (rest where a pose leaves it out), so poses are explicit."""

    def __init__(self, bones):
        self.B = {}
        for n, h, t, _ in bones:
            d = (Vector(t) - Vector(h)).normalized()
            if d.y < -0.999:
                raise SystemExit(f"bone {n} points along -y: Blender's roll differs there; tilt it")
            self.B[n] = Vector((0, 1, 0)).rotation_difference(d).to_matrix()

    def clip(self, length, poses, interp="BEZIER", loop=True):
        names = sorted({n for _, p in poses for n in p})
        for n in names:
            if n not in self.B:
                raise SystemExit(f"pose names unknown bone {n}")
        locs = {n for _, p in poses for n, v in p.items() if isinstance(v, dict) and "loc" in v}
        keys, prev = {n: [] for n in names}, {}
        for f, p in poses:
            if not 1 <= f <= length:
                raise SystemExit(f"key frame {f} outside 1..{length}")
            for n in names:
                v = p.get(n, (0, 0, 0))
                r, loc = (v.get("r", (0, 0, 0)), v.get("loc", (0, 0, 0))) if isinstance(v, dict) else (v, (0, 0, 0))
                B = self.B[n]
                L = B.transposed() @ Euler([math.radians(a) for a in r], "XYZ").to_matrix() @ B
                e = L.to_euler("XYZ", prev[n]) if n in prev else L.to_euler("XYZ")
                prev[n] = e
                keys[n].append((f, tuple(math.degrees(a) for a in e)))
                if n in locs:
                    keys[n].append(("loc", f, tuple(B.transposed() @ Vector(loc))))
        if loop and poses[0][1] != poses[-1][1]:
            raise SystemExit("a looping clip must end on its first pose")
        return Clip(length, keys, interp, loop)


def make_rig(m, bones, deform, cloth, clips, extra=None):
    """Rigid parts: every node named after a bone rides that bone; `extra` maps the other nodes."""
    names = {b[0] for b in bones}
    rigid = dict(extra or {})
    for key in m.nodes:
        base = key.removesuffix("_glow")
        if base in deform or base in cloth or base in rigid:
            continue
        if base not in names:
            raise SystemExit(f"{m.id}: node {key} has no bone")
        rigid[base] = base
    return Rig(bones=bones, deform=deform, rigid=rigid, cloth=cloth, clips=clips)


def H(pose, **more):
    """A copy of a pose with some bones changed."""
    out = dict(pose)
    out.update(more)
    return out


# ---------------------------------------------------------------- reaper: the crescent
def reaper(m):
    """A: the scythe's white crescent wider than he is; a black faceted drop cape, point down, on compass legs; a
    soft cone hood with a white mask; the red chauffeur cap is his one accent; a wool cape behind with one ragged
    hem. Still, exact, then one fast stroke."""
    m.sides, m.flat = 6, True
    bones = [("root", (0, 0, 0), (0, 0, 0.25), None), ("body", (0, 0, 0.3), (0, 0, 1.16), "root"),
             ("neck", (0, 0, 1.17), (0, 0, 1.27), "body"), ("head", (0, 0, 1.27), (0, 0, 1.5), "neck")]
    # the drop: a 6-sided black cone, point down, matte close weave
    drop = [(0, 0.3), (0.06, 0.36), (0.13, 0.52), (0.2, 0.68), (0.25, 0.84), (0.3, 1.0), (0.31, 1.1), (0.2, 1.18),
            (0, 1.2)]
    d = m.lathe(K, drop, node="body", name="drop")
    val, hgt = proc.pattern("weave", count=32)
    val = 0.9 + 0.1 * hgt
    finish(d, "drop-weave", val, hgt, nstr=0.8, rough=0.97, uv=(0.3, 1.2, 6, 4))
    # Schlemmer's spiral cone, inverted: one thin white spiral wound down to the point
    spiral(m, WT, drop, 0.4, 1.06, 2.25, 0.011, a0=math.radians(-60), node="body", name="spiral")
    ruff_sheet(m, RD, 1.215, 0.04, 0.31, 14, 0.014, rings=7, node="ruff", name="ruff")
    # the hood bends at the neck: the one soft part
    m.lathe(K, [(0.15, 1.15), (0.152, 1.21), (0.15, 1.27), (0.135, 1.34), (0.12, 1.4), (0.09, 1.46), (0.06, 1.5),
                (0, 1.53)], node="hood", name="hood")
    m.stick(WT, (0.01, -1, 1.34), (0, 1, 0), 0.09, scale=(0.85, 1.15, 0.45), node="head", name="mask")
    m.stick(YL, (-0.035, -1, 1.36), (0, 1, 0), 0.022, glow=True, node="head", name="eyeL")
    m.stick(YL, (0.045, -1, 1.36), (0, 1, 0), 0.022, glow=True, node="head", name="eyeR")
    cap = m.lathe(RD, [(0.1, 1.42), (0.11, 1.47), (0.18, 1.52), (0.18, 1.56), (0, 1.57)], node="head", name="cap")
    finish(cap, "cap-lacquer", *flat_val(), rough=0.3, uv=(1.42, 1.57, 1))
    m.slab(RD, rounded([(-0.13, 0), (-0.1, 0.08), (0, 0.12), (0.1, 0.08), (0.13, 0)], 1), 0.025,
           loc=(0, -0.08, 1.45), rot=(90, 0, 0), node="head", name="peak")
    # compass legs out of the point
    for s, n in ((-1, "L"), (1, "R")):
        rod_chain(m, [(0.04 * s, 0, 0.42), (0.14 * s, -0.01, 0.2), (0.13 * s, -0.03, 0.06)],
                  [f"leg{n}1", f"leg{n}2"], "body", bones, end=False, root_ball=False)
        kit_shoe(m, K, (0.13 * s, -0.03, 0), 0.06, 0.06, node=f"leg{n}2", name=f"shoe{n}")
    rod_chain(m, [(0.3, -0.02, 1.04), (0.41, -0.08, 0.84), (0.505, -0.12, 0.98)], ["armR1", "armR2"], "body", bones)
    rod_chain(m, [(-0.3, -0.02, 1.04), (-0.37, -0.03, 0.82), (-0.35, -0.06, 0.6)], ["armL1", "armL2"], "body", bones)
    # the scythe: a yellow shaft and a white crescent far wider than he is; the blade is the only shine
    m.tube(YL, [(0.56, -0.12, 0.03), (0.46, -0.12, 1.8)], 0.032, node="scythe", name="shaft")
    outer = bez((0.5, 1.86), (-0.12, 2.3), (-0.78, 1.24), 10)
    inner = bez((-0.78, 1.24), (-0.1, 1.95), (0.43, 1.72), 10)[1:-1]
    b = m.slab(WT, outer + inner, 0.035, loc=(0, -0.12, 0), node="scythe", name="blade")
    gv, gh = proc.pattern("grain", size=64, scale=14.0, seed=2)
    finish(b, "blade-steel", *flat_val(), rough=0.12, axes="xz")
    m.lathe(RD, [(0.045, 1.66), (0.05, 1.7), (0.05, 1.8), (0.045, 1.84)], loc=(0.465, -0.12, 0), node="scythe",
            name="tang")
    # the cape: wool, hung from the shoulders behind the drop, its hem the one ragged edge
    rows, cols, rnd = 14, 10, random.Random(7)
    teeth = [1 + 0.5 * (rnd.random() * 2 - 1) for _ in range(5)]
    grid = []
    for j in range(rows + 1):
        t = j / rows
        z = 1.1 - 0.74 * t
        r = 0.265 + 0.13 * t
        row = []
        for i in range(cols + 1):
            a = math.radians(35 + 110 * i / cols)
            u = i / cols * 5
            saw = 1 - abs((u % 1) * 2 - 1)
            zz = z - (0.09 * teeth[min(int(u), 4)] * (1 - saw)) * t ** 3
            row.append((r * math.cos(a), r * math.sin(a), zz))
        grid.append(row)
    cape = sheet(m, K, grid, "cape", "cape")
    uv_box(cape, 3.0)
    finish(cape, "cape-weave", val, hgt, nstr=0.8, rough=0.98)
    top = grid[0][0][2]

    P = Poser(bones)
    rest = {}
    # idle: dead still; once, the head turns a few degrees and back. The cape keeps moving in the draught.
    idle = P.clip(96, [(1, {"head": (0, 0, 0)}), (34, {"head": (0, 0, 0)}), (48, {"head": (2, 0, -7)}),
                       (70, {"head": (2, 0, -7)}), (84, {"head": (0, 0, 0)}), (96, {"head": (0, 0, 0)})])
    # signature: hold; the arm draws back a little; one fast stroke brings the blade down across the front; hold;
    # slowly upright again
    wind = {"armR1": (10, 0, -6), "armR2": (0, 14, 0), "body": (0, 0, -8), "head": (0, 0, 6)}
    strike = {"armR1": (-55, 0, 10), "armR2": (0, -90, 0), "body": (0, 0, 12), "head": (8, 0, -12),
              "armL1": (-10, 0, -6), "armL2": (-14, 0, 0)}
    over = H(strike, armR1=(-60, 0, 12), armR2=(0, -100, 0), body=(0, 0, 15))
    sig = P.clip(64, [(1, rest), (14, rest), (20, wind), (23, over), (25, strike), (46, strike),
                      (60, rest), (64, rest)], loop=False)
    # react: the head snaps round to the viewer and stops; the free hand lifts a finger: wait
    look = {"head": (4, 0, 34), "neck": (0, 0, 8), "armL1": (-38, 0, -14), "armL2": (-62, 0, 0)}
    react = P.clip(36, [(1, rest), (4, look), (22, look), (34, rest), (36, rest)], loop=False)
    return make_rig(m, bones, ["hood"], {"cape": Cloth(pin="body", pin_z=top - 0.03, pin_fade=0.12, mass=0.5,
                                                       stiffness=18.0, bending=1.5, wind=(0.05, 0.25, 0.0), gust=2.0,
                                                       air=3.0),
                                       "ruff": Cloth(pin="body", pin_fn=lambda co: min(1.0, max(0.0, (0.26 - co.xy.length) / 0.08)),
                                                     mass=0.1, stiffness=60.0, bending=20.0, air=8.0)},
                    {"idle": idle, "signature": sig, "react": react}, extra={"scythe": "armR2"})


def kit_shoe(m, c, at, r, h, node, name):
    x, y, z = at
    return m.lathe(c, [(r, z), (r * 1.08, z + h * 0.45), (r * 0.7, z + h), (0, z + h * 1.05)], loc=(x, y, 0),
                   oval=(0.8, 1.45), node=node, name=name)


# ---------------------------------------------------------------- nan: the sphere
def nan(m):
    """A: her body is the yarn ball, lumpy, wound with threads that never line up and pilled with fuzz; a tiny white
    egg head on a pleated ruff; two red needles crossed in front, a red knitted swatch hanging off one; an unwound
    gold tail trailing on the floor. Never still."""
    m.sides, m.flat = 6, True
    cz, R = 0.86, 0.48
    bones = [("root", (0, 0, 0), (0, 0, 0.25), None), ("body", (0, 0, 0.4), (0, 0, 1.3), "root"),
             ("head", (0, 0, 1.32), (0, 0, 1.62), "body")]
    prof = [(R * math.cos(math.radians(-90 + 180 * k / 12)), cz + R * math.sin(math.radians(-90 + 180 * k / 12)))
            for k in range(13)]
    ball = m.lathe(YL, prof, sides=10, node="body", name="ball")
    proc.displace(ball, amp=0.03, scale=2.2, seed=5, along="normal")
    kv, kh = knit(seed=3)
    finish(ball, "ball-knit", 0.94 + 0.06 * kh, kh, nstr=0.5, rough=0.95, uv=(cz - R, cz + R, 4, 2), interp="Linear")
    rnd = random.Random(11)
    for i in range(7):
        tx, tz = rnd.uniform(-70, 70), rnd.uniform(0, 180)
        rr = R + rnd.uniform(-0.005, 0.02)
        ring = []
        for k in range(41):
            a = 2 * math.pi * k / 40
            x, y, z = math.cos(a) * rr, math.sin(a) * rr, 0.0
            bx, bz = math.radians(tx), math.radians(tz)
            x, z = x * math.cos(bx), -x * math.sin(bx)
            x, y = x * math.cos(bz) - y * math.sin(bz), x * math.sin(bz) + y * math.cos(bz)
            ring.append((x, y, cz + z))
        m.tube(GOLD, ring, 0.014 + 0.006 * rnd.random(), sides=4, node="body", name=f"thread{i}")
    # pills: round fuzz bobbles, dense, unevenly sized (bouba), three in the wrong colour
    proc.scatter(m, GOLD, ball, count=34, length=0.035, radius=0.026, tip=1.0, jitter=0.6, sides=5, sink=0.5,
                 min_dist=0.09, seed=4, node="body", name="pills", region=lambda p, n: p.z > 0.5)
    proc.scatter(m, BL, ball, count=3, length=0.04, radius=0.03, tip=1.0, sides=5, sink=0.5, min_dist=0.2, seed=9,
                 node="body", name="wrongpills", region=lambda p, n: p.z > 0.7 and n.y > 0.0)
    ruff_sheet(m, WT, 1.37, 0.03, 0.23, 11, 0.025, rings=7, node="ruff", name="ruff")
    # head (rides `head`): egg, blue cap, bun off-centre, two black dot eyes
    m.lathe(WT, [(0.04, 1.32), (0.075, 1.38), (0.095, 1.44), (0.09, 1.51), (0.06, 1.56), (0, 1.58)], node="head",
            name="egg")
    m.lathe(BL, [(0.098, 1.47), (0.1, 1.52), (0.075, 1.58), (0, 1.6)], loc=(0, 0.012, 0), node="head", name="hair")
    m.lathe(BL, [(0, 1.57), (0.05, 1.6), (0.055, 1.64), (0.035, 1.68), (0, 1.69)], loc=(0.035, 0.02, 0), node="head",
            name="bun")
    m.stick(K, (-0.035, -1, 1.46), (0, 1, 0), 0.02, node="head", name="eyeL")
    m.stick(K, (0.035, -1, 1.46), (0, 1, 0), 0.02, node="head", name="eyeR")
    for s, n in ((-1, "L"), (1, "R")):
        rod_chain(m, [(0.1 * s, 0, 0.46), (0.15 * s, -0.01, 0.22), (0.12 * s, -0.03, 0.06)],
                  [f"leg{n}1", f"leg{n}2"], "body", bones, end=False, root_ball=False)
        kit_shoe(m, RD, (0.12 * s, -0.03, 0), 0.07, 0.07, node=f"leg{n}2", name=f"shoe{n}")
        rod_chain(m, [(0.4 * s, -0.18, 1.05), (0.56 * s, -0.36, 0.86), (0.2 * s, -0.56, 0.98)],
                  [f"arm{n}1", f"arm{n}2"], "body", bones)
        # her needle, held at its knob end, crossing the other above her hands
        a, b = (0.26 * s, -0.56, 0.9), (-0.2 * s, -0.64, 1.6)
        m.tube(RD, [a, b], [0.022, 0.014], sides=4, node=f"arm{n}2", name=f"needle{n}")
        m.ball(WT, a, 0.034, node=f"arm{n}2", name=f"knob{n}")
    # the swatch: heavy knit, cast on the right needle just above her hand, hanging below both hands
    rows, cols = 10, 8
    tops = [(-0.1 + 0.2 * i / cols, -0.62, 1.02) for i in range(cols + 1)]
    # its cast-on edge: a rigid row of stitches running onto the needle (cloth collides with rigid parts, so the
    # sheet hangs clear of the hand and needles at rest)
    m.tube(RD, [(-0.11, -0.62, 1.02), (0.11, -0.62, 1.02), (0.195, -0.575, 1.0)], 0.014, sides=4, node="armR2",
           name="caston")
    rnd = random.Random(2)
    grid = []
    for j in range(rows + 1):
        t = j / rows
        row = []
        for i, p in enumerate(tops):
            jag = (0.03 * rnd.random() if j == rows and i % 2 else 0.0)
            row.append((p[0], p[1] - 0.02 * math.sin(t * math.pi), p[2] - 0.36 * t - jag))
        grid.append(row)
    sw = sheet(m, RD, grid, "swatch", "swatch")
    sv, sh = knit(rows=10, cols=8, drift=0.5, seed=8)
    finish(sw, "swatch-knit", 0.92 + 0.08 * sh, sh, nstr=1.2, rough=0.98, interp="Linear")
    # the unwound tail: soft yarn, bends along three bones
    path = resample(rounded([(-0.2, -0.28, 0.56), (-0.32, -0.4, 0.36), (-0.4, -0.45, 0.16), (-0.46, -0.42, 0.05),
                             (-0.62, -0.32, 0.035), (-0.76, -0.16, 0.06)], 2, closed=False), 22)
    m.tube(GOLD, path, 0.026, sides=6, smooth=False, node="yarn", name="yarn")
    bones += [("yarn1", path[0], path[7], "body"), ("yarn2", path[7], path[14], "yarn1"),
              ("yarn3", path[14], path[21], "yarn2")]

    P = Poser(bones)
    rest = {}
    # knitting: hands circle against each other, one beat stutters (held a frame too long, then a jump)
    k1 = {"armR1": (-6, 0, 0), "armR2": (-22, 0, 16), "armL2": (16, 0, 12), "head": (0, -8, 6), "yarn2": (8, 0, 0)}
    k2 = {"armL1": (-6, 0, 0), "armR2": (16, 0, -12), "armL2": (-22, 0, -16), "head": (0, 8, -5), "yarn2": (-7, 0, 0),
          "legR1": (-14, 0, 0), "legR2": (22, 0, 0)}
    idle = P.clip(32, [(1, rest), (5, k1), (9, rest), (13, k2), (17, rest), (21, k1), (24, k1), (25, k2),
                       (29, rest), (32, rest)])
    # signature: knit fast, faster; then fling the work wide open (everything she touches spreads), stall on a
    # wrong frame, jerk, and settle back to knitting
    f1 = {"armR2": (-10, 0, 8), "armL2": (12, 0, 10)}
    f2 = {"armR2": (8, 0, -8), "armL2": (-14, 0, -12)}
    wide = {"armR1": (-10, 0, 60), "armR2": (-10, 0, 10), "armL1": (-10, 0, -60), "armL2": (-10, 0, -10),
            "body": (0, -6, 0), "legL1": (0, 6, 0), "legR1": (0, 6, 0), "head": (-10, 12, 8),
            "yarn1": (-14, 0, 0), "yarn2": (10, 0, 0)}
    wrong = H(wide, body=(0, 8, 0), legL1=(0, -8, 0), legR1=(0, -8, 0), head=(-6, -14, -10),
              armR1=(-16, 0, 70), armL1=(-4, 0, -50))
    sig = P.clip(60, [(1, rest), (5, f1), (9, f2), (12, f1), (15, f2), (17, f1), (19, f2), (27, wide), (31, wide),
                      (32, wrong), (38, wrong), (39, H(wide, head=(0, 4, 0))), (48, f1), (54, f2), (60, rest)],
                 loop=False)
    # react: a startled hop: crouch, up with needles flung, land, a stutter, back to it
    crouch = {"root": {"loc": (0, 0, -0.05)}, "legL1": (-30, 0, 0), "legL2": (58, 0, 0), "legR1": (-30, 0, 0),
              "legR2": (58, 0, 0), "armR1": (8, 0, 0), "armL1": (8, 0, 0), "head": (8, 0, 0)}
    air = {"root": {"loc": (0, 0, 0.22)}, "legL1": (10, 0, -6), "legL2": (10, 0, 0), "legR1": (10, 0, 6),
           "legR2": (10, 0, 0), "armR1": (-40, -30, 0), "armL1": (-40, 30, 0), "armR2": (-20, 0, 0),
           "armL2": (-20, 0, 0), "head": (-12, 0, 10), "yarn1": (20, 0, 0), "yarn2": (-16, 0, 0)}
    land = H(crouch, root={"loc": (0, 0, -0.04)}, head=(10, 0, -6), yarn1=(-8, 0, 0))
    stut = H(land, head=(0, 0, 14), armR2=(-12, 0, 10))
    react = P.clip(36, [(1, rest), (5, crouch), (9, air), (13, air), (17, land), (21, land), (22, stut), (26, stut),
                        (32, rest), (36, rest)], loop=False)
    return make_rig(m, bones, ["yarn"],
                    {"swatch": Cloth(pin="armR2", pin_fn=lambda co: 1.0 if co.z >= 1.015 else max(0.0, (co.z - 0.88) / 0.135) ** 2,
                                     mass=0.6, stiffness=40.0, bending=8.0, air=4.0,
                                     collide_rigid=False),
                     "ruff": Cloth(pin="body", pin_fn=lambda co: min(1.0, max(0.0, (0.2 - co.xy.length) / 0.06)),
                                   mass=0.1, stiffness=300.0, bending=200.0, air=8.0)},
                    {"idle": idle, "signature": sig, "react": react})


# ---------------------------------------------------------------- bot: the square
def bot(m):
    """A: a yellow tin CRT carved square-front, taper-back, riveted on a grid and tilted 7 degrees (Malevich's square:
    the one deliberate exception); a black bellows neck; a ribbed blue drum torso with the red Saturn hoop; big red
    tin feet. Metronomic: linear, on a fixed beat."""
    m.sides, m.flat = 6, True
    bones = [("root", (0, 0, 0), (0, 0, 0.25), None), ("body", (0, 0, 0.42), (0, 0, 0.76), "root"),
             ("neck1", (0, 0, 0.77), (0, 0, 0.87), "body"), ("neck2", (0, 0, 0.87), (0, 0, 0.97), "neck1"),
             ("head", (0, 0, 0.97), (0, 0, 1.45), "neck2")]
    dr = m.lathe(BL, [(0.15, 0.42), (0.17, 0.45), (0.17, 0.7), (0.13, 0.76), (0, 0.78)], sides=12, node="body",
                 name="drum")
    pv, ph = proc.pattern("pleats", count=1)
    finish(dr, "drum-ribs", 0.8 + 0.2 * ph, ph, nstr=1.5, rough=0.3, uv=(0.42, 0.78, 24))
    hoop = m.lathe(RD, [(0.1, 0.54), (0.3, 0.55), (0.3, 0.58), (0.1, 0.59)], node="body", name="hoop")
    finish(hoop, "hoop-lacquer", *flat_val(), rough=0.25, uv=(0.54, 0.59, 1))
    # bellows neck: the soft part
    bel = [(0.06, 0.74)] + [((0.1 if k % 2 else 0.07), 0.76 + 0.022 * k) for k in range(10)] + [(0.06, 0.98)]
    m.lathe(K, bel, sides=8, node="bellows", name="bellows")
    # the screen
    c, tilt = (0, 0, 1.18), -7
    front = rounded([(-0.43, 0.84), (0.43, 0.84), (0.43, 1.52), (-0.43, 1.52)], 1)
    side = [(-0.13, 0.84), (-0.13, 1.52), (0.28, 1.42), (0.28, 0.94)]
    sx = math.sin(math.radians(tilt))
    loc = (-c[2] * sx, 0, c[2] * (1 - math.cos(math.radians(tilt))))
    crt = m.carve(YL, front, side, loc=loc, rot=(0, tilt, 0), node="head", name="crt")
    pnv, pnh = panels()
    finish(crt, "crt-panels", pnv, pnh, nstr=0.6, rough=0.35, axes="box", repeat=1.0)
    glass = rounded([(-0.34, 0.93), (0.34, 0.93), (0.34, 1.43), (-0.34, 1.43)], 1)
    g = m.slab(SCREEN, glass, 0.04, loc=(loc[0], -0.135, loc[2]), rot=(0, tilt, 0), node="head", name="glass")
    slv, slh = scanlines()
    finish(g, "glass-scan", slv, slh, nstr=1.0, rough=0.06, axes="xz")
    at = lambda p: spin_y(p, c, tilt)
    for p, size, nm in (((-0.14, -0.16, 1.24), (0.1, 0.02, 0.11), "eyeL"), ((0.14, -0.16, 1.24), (0.1, 0.02, 0.11), "eyeR"),
                        ((0.06, -0.16, 1.04), (0.2, 0.02, 0.04), "cursor")):
        m.box(YL, at(p), size, rot=(0, tilt, 0), glow=True, node="head", name=nm)
    # rivets on a strict grid round the bezel
    k = 0
    for x in np.linspace(-0.21, 0.21, 6):
        for z in (0.885, 1.475):
            m.ball(K, at((x, -0.132, z)), 0.016, sides=6, node="head", name=f"rivet{k}"); k += 1
    for z in np.linspace(1.02, 1.34, 5):
        for x in (-0.387, 0.387):
            m.ball(K, at((x, -0.132, z)), 0.016, sides=6, node="head", name=f"rivet{k}"); k += 1
    a0, a1 = at((0.18, 0.06, 1.46)), at((0.24, 0.06, 1.72))
    bones.append(("ant", a0, a1, "head"))
    m.tube(K, [a0, a1], LR, node="ant", name="antenna")
    m.ball(RD, a1, 0.05, glow=True, node="ant", name="tip")
    for s, n in ((-1, "L"), (1, "R")):
        rod_chain(m, [(0.08 * s, 0, 0.46), (0.16 * s, -0.01, 0.25), (0.13 * s, -0.03, 0.08)],
                  [f"leg{n}1", f"leg{n}2"], "body", bones, end=False, root_ball=False)
        f = kit_shoe(m, RD, (0.13 * s, -0.03, 0), 0.1, 0.09, node=f"leg{n}2", name=f"foot{n}")
        rod_chain(m, [(0.17 * s, 0, 0.64), (0.38 * s, -0.02, 0.52), (0.46 * s, -0.06, 0.32)],
                  [f"arm{n}1", f"arm{n}2"], "body", bones)

    P = Poser(bones)
    rest = {}
    # idle: a metronome. Head ticks side to side on a fixed beat, arms swing as counter pendulums, antenna ticks
    tl = {"neck2": (0, 4, 0), "head": (0, 2, 0), "armL1": (10, 0, 0), "armR1": (-10, 0, 0), "ant": (0, 14, 0)}
    tr = {"neck2": (0, -4, 0), "head": (0, -2, 0), "armL1": (-10, 0, 0), "armR1": (10, 0, 0), "ant": (0, -14, 0)}
    idle = P.clip(49, [(1, rest), (13, tl), (25, rest), (37, tr), (49, rest)], interp="LINEAR")
    # signature: march in place, forever, exactly: knee up, down, other knee, down; arms swing; head stays level
    stepL = {"legL1": (-80, 0, 0), "legL2": (85, 0, 0), "armR1": (-55, 0, 0), "armR2": (-30, 0, 0),
             "armL1": (40, 0, 0), "ant": (0, 12, 0)}
    stepR = {"legR1": (-80, 0, 0), "legR2": (85, 0, 0), "armL1": (-55, 0, 0), "armL2": (-30, 0, 0),
             "armR1": (40, 0, 0), "ant": (0, -12, 0)}
    sig = P.clip(33, [(1, rest), (9, stepL), (17, rest), (25, stepR), (33, rest)], interp="LINEAR")
    # react: a literal, proud salute: snap, hold exactly, snap back
    salute = {"armR1": (-25, -80, 0), "armR2": (-35, -70, 0), "head": (-6, 0, 0), "neck2": (-4, 0, 0),
              "legL1": (0, 0, 0)}
    react = P.clip(30, [(1, rest), (4, salute), (22, salute), (26, rest), (30, rest)], interp="LINEAR", loop=False)
    return make_rig(m, bones, ["bellows"], {}, {"idle": idle, "signature": sig, "react": react})


# ---------------------------------------------------------------- cow: the cylinder
def cow(m):
    """A: a white hexagonal barrel lying on four rod legs, big black hex spots, a small carved head turned to us
    under a white crescent of horns, a Schlemmer bell on a red ruff. Behind her, flush with her outline, a flat
    blue cut-out of herself (Malevich's painted plane): the copy. Touch her and it slides out; there are two."""
    m.sides, m.flat = 6, True
    bx, bz = 0.12, 0.78
    bones = [("root", (bx, 0, 0), (bx, 0, 0.25), None), ("body", (bx + 0.5, 0, bz), (bx - 0.5, 0, bz), "root")]
    drum = m.lathe(WT, [(0.26, -0.6), (0.31, -0.5), (0.34, 0), (0.31, 0.5), (0.26, 0.6)], loc=(bx, 0, bz),
                   rot=(0, 90, 0), twist=30, node="body", name="drum")
    gv, gh = proc.pattern("grain", size=96, scale=9.0, seed=6)
    finish(drum, "hide", 0.95 + 0.05 * gv, gh, nstr=0.25, rough=0.7, axes="box", repeat=1.2)
    for nm, o, d, r in (("spot0", (-0.05, -1, 0.78), (0, 1, 0), 0.14), ("spot1", (0.45, -1, 0.78), (0, 1, 0), 0.1),
                        ("spot2", (0.3, 0.05, 2), (0, 0, -1), 0.16), ("spot3", (0.05, 1, 0.8), (0, -1, 0), 0.17)):
        m.stick(K, o, d, r, scale=(1.15, 0.9, 0.3), sink=0.3, node="body", name=nm)
    # the neck bends (deform); ruff and bell ride its first bone
    neck = [(-0.36, 0, 0.9), (-0.44, -0.03, 0.94), (-0.52, -0.06, 0.98), (-0.57, -0.08, 1.0)]
    m.tube(WT, resample(neck, 7), [0.13, 0.125, 0.12, 0.115, 0.11, 0.105, 0.1], node="neck", name="neck")
    bones += [("neck1", neck[0], (-0.46, -0.04, 0.95), "body"), ("neck2", (-0.46, -0.04, 0.95), neck[3], "neck1"),
              ("head", neck[3], (-0.56, -0.12, 1.24), "neck2")]
    m.lathe(RD, [(0.05, -0.02), (0.17, -0.015), (0.17, 0.015), (0.05, 0.02)], loc=(-0.44, -0.03, 0.95),
            rot=(0, 90, 18), node="neck1", name="ruff")
    bell = m.lathe(YL, [(0.12, 0.58), (0.115, 0.62), (0.07, 0.7), (0.055, 0.8), (0, 0.87)], loc=(-0.5, -0.12, 0),
                   node="neck1", name="bell")
    finish(bell, "bell-brass", *flat_val(), rough=0.2, uv=(0.58, 0.87, 1))
    hx = -0.56
    front = rounded([(hx - 0.15, 1.2), (hx + 0.15, 1.2), (hx + 0.11, 0.84), (hx - 0.11, 0.84)], 1)
    side = rounded([(-0.3, 0.84), (-0.3, 1.0), (-0.12, 1.22), (0.08, 1.2), (0.06, 0.88)], 1)
    m.carve(WT, front, side, node="head", name="skull")
    m.stick(RD, (hx, -1, 0.9), (0, 1, 0), 0.12, scale=(1.1, 0.6, 0.4), node="head", name="muzzle")
    m.stick(K, (hx - 0.07, -1, 1.06), (0, 1, 0), 0.025, node="head", name="eyeL")
    m.stick(K, (hx + 0.07, -1, 1.06), (0, 1, 0), 0.025, node="head", name="eyeR")
    outer = bez((hx - 0.28, 1.36), (hx, 0.98), (hx + 0.26, 1.4), 8)
    inner = bez((hx + 0.24, 1.45), (hx, 1.26), (hx - 0.26, 1.41), 8)
    m.slab(WT, outer + inner, 0.05, loc=(0, -0.02, 0), node="head", name="horns")
    for e, n in ((-1, "L"), (1, "R")):
        ear = rounded([(0.1 * e, 1.15), (0.27 * e, 1.13), (0.3 * e, 1.06), (0.1 * e, 1.03)], 1)
        m.slab(WT, [(hx + x, z) for x, z in ear], 0.04, loc=(0, -0.04, 0), node=f"ear{n}", name=f"ear{n}")
        bones.append((f"ear{n}", (hx + 0.1 * e, -0.04, 1.09), (hx + 0.29 * e, -0.04, 1.1), "head"))
    # legs: rods hinged at red knees
    for lx, F in ((-0.3, "F"), (0.52, "B")):
        for ly, S in ((-0.14, "n"), (0.14, "f")):
            nm = f"leg{F}{S}"
            rod_chain(m, [(lx, ly, 0.6), (lx + 0.04, ly, 0.28), (lx, ly, 0.08)], [nm + "1", nm + "2"], "body", bones,
                      end=False, root_ball=False)
            kit_shoe(m, K, (lx, ly - 0.01, 0), 0.06, 0.08, node=nm + "2", name=f"hoof{F}{S}")
    # the rope tail
    tail = resample(rounded([(bx + 0.5, 0, 0.92), (bx + 0.66, 0.01, 0.9), (bx + 0.72, 0.02, 0.8),
                             (bx + 0.7, 0.03, 0.6), (bx + 0.68, 0.03, 0.46)], 2, closed=False), 16)
    m.tube(K, tail, 0.03, node="tail", name="tail")
    bones += [("tail1", tail[0], tail[5], "body"), ("tail2", tail[5], tail[10], "tail1"),
              ("tail3", tail[10], tail[15], "tail2")]
    m.ball(RD, tail[-1], 0.05, node="tail3", name="tuft")
    # the copy: a flat blue cut-out of her, a hair larger and a hair back, so a second outline shows
    py, g = 0.14, 0.007
    cp = lambda pts: pts
    body_out = [(bx - 0.6 - g, bz - 0.26), (bx - 0.5, bz - 0.31 - g), (bx + 0.5, bz - 0.31 - g),
                (bx + 0.6 + g, bz - 0.26), (bx + 0.6 + g, bz + 0.26), (bx + 0.5, bz + 0.31 + g),
                (bx - 0.5, bz + 0.31 + g), (bx - 0.6 - g, bz + 0.26)]
    m.slab(CB, cp(body_out), 0.03, loc=(0, py, 0), node="copy", name="copy-body")
    m.slab(CB, cp([(hx - 0.16, 1.21), (hx + 0.16, 1.21), (hx + 0.12, 0.83), (hx - 0.12, 0.83)]), 0.03,
           loc=(0, py, 0), node="copy", name="copy-head")
    m.slab(CB, cp([(-0.62, 0.86), (-0.4, 0.86), (-0.4, 1.02), (-0.62, 1.02)]), 0.03, loc=(0, py, 0), node="copy",
           name="copy-neck")
    m.slab(CB, cp(outer + inner), 0.03, loc=(0, py, 0), node="copy", name="copy-horns")
    for lx in (-0.3, 0.52):
        m.slab(CB, cp([(lx - 0.03, 0.04), (lx + 0.03, 0.04), (lx + 0.03, 0.52), (lx - 0.03, 0.52)]), 0.03,
               loc=(0, py, 0), node="copy", name=f"copy-leg{lx}")
    # its spots, out of register with hers
    hexo = lambda cx, cz, r: [(cx + r * math.cos(math.radians(30 + 60 * k)), cz + r * math.sin(math.radians(30 + 60 * k)))
                              for k in range(6)]
    for i, (sx_, sz_, sr) in enumerate(((0.06, 0.9, 0.16), (0.5, 0.66, 0.12), (-0.3, 0.76, 0.1))):
        m.slab(K, hexo(sx_, sz_, sr), 0.012, loc=(0, py - 0.017, 0), node="copy", name=f"copy-spot{i}")
    bones.append(("copy", (bx, py, 0.5), (bx, py, 0.9), "root"))

    P = Poser(bones)
    rest = {}
    # idle: slow and settled: the head sinks a little and comes back, the tail swings, one ear flicks
    low = {"neck1": (0, -5, 0), "neck2": (0, -6, 0), "head": (0, 4, 4), "tail1": (8, 0, 0), "tail2": (6, 0, 0)}
    idle = P.clip(120, [(1, rest), (40, low), (64, low), (70, H(low, earR=(-30, 0, 0))), (74, low),
                        (104, {"tail1": (-6, 0, 0), "tail2": (-4, 0, 0)}), (120, rest)])
    # signature: nothing, a shiver of the outline, then the copy slides out: two of her; she looks over at it,
    # unbothered; it slides home
    out = {"copy": {"loc": (0.34, 0.5, 0.0)}}
    sig = P.clip(100, [(1, rest), (14, rest), (18, {"copy": {"loc": (0.02, 0.03, 0)}}), (20, rest),
                       (40, out), (52, out), (62, H(out, neck2=(0, 0, -18), head=(0, 0, -30))),
                       (74, H(out, neck2=(0, 0, -18), head=(0, 0, -30), earL=(0, 0, 25))),
                       (80, H(out, neck2=(0, 0, -18), head=(0, 0, -30))), (92, rest), (100, rest)], loop=False)
    # react: a lag, then the split jolts (double exposure), tail flick, slow look round to the viewer, settle
    jolt = {"copy": {"loc": (0.1, 0.14, 0.03)}, "tail1": (18, 0, 0), "tail2": (12, 0, 0), "earL": (0, 0, 25),
            "earR": (-25, 0, 0)}
    seen = {"copy": {"loc": (0.04, 0.06, 0.0)}, "neck2": (0, 0, 10), "head": (0, 6, 22), "tail1": (-6, 0, 0)}
    react = P.clip(64, [(1, rest), (14, rest), (18, jolt), (24, H(jolt, tail1=(-10, 0, 0))), (40, seen), (50, seen),
                        (64, rest)], loop=False)
    return make_rig(m, bones, ["neck", "tail"], {}, {"idle": idle, "signature": sig, "react": react})


rig.main("costume", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})
