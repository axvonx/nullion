"""Set-piece drafts built from named reference takes (env/concepts/takes.json), 2026-12-16.

    blender1.sh -b --factory-startup --python blender/concept_takes.py [-- id ...]   -> env/concepts/v2/<id>.png

Every draft lists the takes it uses (USES); the script fails if a draft names a take that doesn't exist, and prints
the takes no draft uses, so a take that never reaches a render is visible.
"""
import json
import math
import os
import random
import sys

import bmesh
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import bh_thumbs as K  # noqa: E402

OUT = os.path.join(K.ROOT, "env", "concepts", "v2")
TAKES = {t["id"]: t for t in json.load(open(os.path.join(K.ROOT, "env", "concepts", "takes.json")))["takes"]}


# ---------------------------------------------------------------- materials by value (greys; emission for light)
def mk(name, grey, emit=0.0):
    """A grey surface, or (emit > 0) a light: near-black base so the sun can't brighten it, only its own glow."""
    if emit:   # and no specular: grazing sunlight glints off a flat lane and hides its own glow
        m = K.mat("t-" + name, (0.02, 0.02, 0.02), emit, ecol=(grey, grey, grey))
        b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
        b.inputs["Specular IOR Level"].default_value = 0.0
        return m
    return K.mat("t-" + name, (grey, grey, grey))


def paint(o, name, grey, emit=0.0):
    o.data.materials.clear()
    o.data.materials.append(mk(name, grey, emit))
    return o


def last():
    return bpy.context.active_object


# ---------------------------------------------------------------- grammar helpers the takes need
def arc_ring(c, R, r, keep, mat, rot=(0, 0, 0), flat=1.0):
    """A torus with only the vertices where keep(x, y) holds (local coords before rotation): a partial ring."""
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=128, minor_segments=8)
    o = last()
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(v.co.x, v.co.y)], context="VERTS")
    bm.to_mesh(o.data)
    bm.free()
    o.location, o.rotation_euler, o.scale = c, rot, (1, 1, flat)
    o.data.materials.append(mat)
    return o


def lanes(c, r0, r1, n, hi=1.6, lo=0.06):
    """take lanes + doppler-side: thin rings with gaps; the left half of each brighter."""
    for i in range(n):
        R = r0 + (r1 - r0) * i / (n - 1)
        w = 0.18 + 0.25 * random.Random(i).random()
        f = 1 - i / n
        arc_ring(c, R, w, lambda x, y: x <= 0, mk(f"lh{i}", 1, hi * f + 0.2), flat=0.05)
        arc_ring(c, R, w, lambda x, y: x > 0, mk(f"ll{i}", 1, lo * f + 0.01), flat=0.05)


def hole(c, R, cam):
    """lopsided-ring + folded-disk: the hole, an over-arc bright on the left, the lensed under-arc.

    The under-arc is the disk's underside seen through the hole's lensing: an optical image, so it is drawn on the
    camera's ray in front of the near lanes (scaled to keep its apparent size), not hidden behind them."""
    K.ball(c, R, "hole")
    face = (math.pi / 2, 0, 0)   # a ring in the XZ plane, facing a camera on -Y
    arc_ring(c, R * 1.3, R * 0.09, lambda x, y: y > 0 and x < -R * 0.4, mk("halo-hi", 1, 4.0), rot=face)
    arc_ring(c, R * 1.3, R * 0.06, lambda x, y: y > 0 and x >= -R * 0.4, mk("halo-lo", 1, 0.25), rot=face)
    near = (c[1] - cam[1]) * 0.42   # put it 58% of the way from the hole toward the camera
    t = 1 - near / (c[1] - cam[1])
    at = tuple(cc + (k - cc) * (1 - t) for cc, k in zip(c, cam))
    at = tuple(cam[i] + (c[i] - cam[i]) * t for i in range(3))
    arc_ring(at, R * 1.12 * t, R * 0.07 * t, lambda x, y: y < -R * 0.35 * t, mk("under", 1, 1.4), rot=face)
    for k, s in enumerate((1.03, 1.08, 1.14)):   # a soft rim: the edge is a gradient (rings, never over the hole)
        arc_ring(c, R * s, R * 0.025, lambda x, y: True, mk(f"rim{k}", 1, 0.06 / (k + 1)), rot=face)


def horseshoe(p, r, face_angle, seed=0, cliff=0.62, core=0.06, dots=True):
    """horseshoe-isle + dotted-light: pale cliffs in a U open toward face_angle, a dark tall core, a dotted rim."""
    rnd = random.Random(seed)
    x, y, z = p
    K.cyl((x, y, z - 0.2), r, 0.4, "top", v=24)
    paint(last(), "isle-top", 0.42)
    K.cone((x, y, z - 0.4 - r * 0.7), r, 0.1, r * 1.4, "rock", v=9)
    n = 13
    for k in range(n):
        a = face_angle + math.radians(55) + k / (n - 1) * math.radians(250)   # leave ~110° open toward the camera
        h = r * (0.9 + 0.8 * rnd.random())
        K.box((x + math.cos(a) * r * 0.8, y + math.sin(a) * r * 0.8, z + h / 2), (r * 0.42, r * 0.3, h), "prop",
              rot=(0, 0, a))
        paint(last(), "cliff", cliff)
    for k in range(5):   # the dark vertical heart, taller than the cliffs
        a, d = rnd.random() * 6.28, rnd.random() * r * 0.3
        h = r * (2.0 + rnd.random())
        K.cone((x + math.cos(a) * d, y + math.sin(a) * d, z + h / 2), r * 0.13, 0.02, h, "prop", v=8)
        paint(last(), "cypress", core)
    if dots:
        for k in range(28):
            a = k / 28 * 6.28
            K.ball((x + math.cos(a) * r * 1.02, y + math.sin(a) * r * 1.02, z + 0.05), r * 0.035, "lamp")


def chain(p1, p2, sag, n=26, size=0.09, name="cable", grey=0.5, emit=0.0):
    """stairs-into-dark / die-city / patch-cords: a hanging line of beads between two points."""
    for k in range(n + 1):
        t = k / n
        x, y, z = (a + (b - a) * t for a, b in zip(p1, p2))
        K.ball((x, y, z - sag * 4 * t * (1 - t)), size, "lamp")
        paint(last(), name, grey, emit)


def ferry(p, scale=1.0, heading=0.0):
    """the-ferry: a low boat, one standing pale figure, a cargo of small lit frames."""
    x, y, z = p
    K.box((x, y, z + 0.15 * scale), (2.2 * scale, 0.7 * scale, 0.3 * scale), "prop", rot=(0, 0, heading))
    paint(last(), "boat", 0.12)
    K.cyl((x + 0.6 * scale, y, z + 0.9 * scale), 0.16 * scale, 1.2 * scale, "prop", v=10)
    paint(last(), "robe", 0.9, 0.8)
    K.ball((x + 0.6 * scale, y, z + 1.6 * scale), 0.15 * scale, "lamp")
    paint(last(), "robe", 0.9, 0.8)
    for k in range(4):
        K.box((x - 0.7 * scale + k * 0.3 * scale, y, z + 0.4 * scale), (0.22 * scale,) * 3, "lamp")


def stairs(p1, p2, steps, w=0.9, grey=0.5, name="stair"):
    for k in range(steps):
        t = (k + 0.5) / steps
        x, y, z = (a + (b - a) * t for a, b in zip(p1, p2))
        K.box((x, y, z), (abs(p2[0] - p1[0]) / steps + 0.25, w, 0.12), "prop")
        paint(last(), name, grey)


def dial(c, R, rot, hand=0.0, grey=0.7, name="dial"):
    face = K.cyl(c, R, 0.15, "prop", v=32, rot=rot)
    paint(face, name + "-face", 0.18)
    K.ring(c, R, R * 0.06, "prop", rot=rot)
    paint(last(), name, grey)
    return face


# ---------------------------------------------------------------- the drafts
DRAFTS = {}


def draft(id, title, uses, layers):
    def wrap(fn):
        DRAFTS[id] = {"fn": fn, "title": title, "uses": uses, "layers": layers}
        return fn
    return wrap


@draft("bh-takes", "Below the horizon, with the takes", ["lopsided-ring", "folded-disk", "lanes", "doppler-side",
       "horseshoe-isle", "dotted-light", "the-ferry", "die-city", "stairs-into-dark"], "Firmware to Ring −3")
def bh_takes():
    c = (0, 0, 0)
    hole(c, 4, (6, -70, 9))
    lanes(c, 6.5, 30, 16)
    isles = [((-24, -6, 0.6), 3.4, 0), ((-11, -13, 0.4), 2.8, 1), ((9, -15, 0.3), 2.4, 2), ((19, -4, 0.2), 2.0, 3)]
    for p, r, s in isles:
        horseshoe(p, r, math.atan2(-70 - p[1], 6 - p[0]), seed=s)
    for (p1, r1, _), (p2, r2, _) in zip(isles, isles[1:]):   # bond wires hang from island to island
        chain((p1[0] + r1 * 0.9, p1[1], p1[2] + r1 * 1.3), (p2[0] - r2 * 0.9, p2[1], p2[2] + r2 * 1.3), 1.6, n=60,
              size=0.16, name="wire", grey=0.02)   # dark against the bright lanes, hung above the disk
    ferry((-14, -34, 0.1), 2.2, 0.3)
    K.sun((math.radians(115), 0, 0), 1.4)
    K.sun((math.radians(40), 0, math.radians(30)), 0.15)
    K.camera((6, -70, 9), (0, 0, 0.5), 35)


@draft("bh-ferry", "The ferry (new)", ["the-ferry", "horseshoe-isle", "lanes", "folded-disk", "lopsided-ring",
       "doppler-side"], "Firmware to Ring −3")
def bh_ferry():
    c = (0, 40, 3)
    hole(c, 6, (-10, -32, 2.2))
    lanes((0, 40, 0), 9, 60, 18)
    horseshoe((9, 10, 0.4), 3.0, math.atan2(-40, -19), seed=4)
    horseshoe((-14, 24, 0.4), 2.4, math.atan2(-58, 4), seed=5)
    horseshoe((20, 34, 0.4), 2.0, math.atan2(-70, -30), seed=6)
    ferry((-2, -14, 0.0), 1.6, -0.4)
    K.sun((math.radians(100), 0, math.radians(180)), 1.2)
    K.camera((-10, -32, 2.2), (0, 20, 3), 30)


@draft("el-takes", "The event loop, with the takes", ["wheel-behind", "pouring", "belts", "lantern-bridge",
       "lantern-dusk", "inverted-dome"], "Application to OS userspace")
def el_takes():
    hub = (0, 22, 9)
    K.ring(hub, 15, 0.45, "prop", rot=(math.pi / 2, 0, 0))
    paint(last(), "wheel", 0.38)
    for k in range(20):
        a = k / 20 * 6.28
        K.cyl((hub[0] + math.cos(a) * 7.5, hub[1], hub[2] + math.sin(a) * 7.5), 0.12, 15, "prop", rot=(0, math.pi / 2 - a, 0))
        paint(last(), "wheel", 0.38)
        K.box((hub[0] + math.cos(a) * 15, hub[1] - 0.8, hub[2] + math.sin(a) * 15 - 1), (1.1, 1.1, 1.1), "prop")
        paint(last(), "cabin", 0.3)
    K.box((0, -3, -0.5 + 1.5), (3.4, 3, 3), "prop")   # wheel-behind: one ordinary house in front, for scale
    paint(last(), "house", 0.6)
    K.cone((0, -3, -0.5 + 3.9), 2.8, 0.1, 1.8, "prop", v=4, rot=(0, 0, math.pi / 4))
    paint(last(), "house", 0.6)
    domes = [(-14, 6, 1.0, 6.5), (0, 0, -0.5, 7.5), (14, 8, 1.5, 6.0)]
    for x, y, z, r in domes:   # inverted-dome: a flat top with a fringe of town, a dome underneath
        K.ball((x, y, z), r, "rock")
        o = last()
        o.scale = (1, 1, 0.6)
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > 0.01], context="VERTS")
        bm.to_mesh(o.data)
        bm.free()
        paint(o, "dome", 0.22)
        K.cyl((x, y, z), r, 0.12, "top", v=28)
        paint(last(), "isle-top", 0.4)
        rnd = random.Random(int(x))
        for k in range(14):
            a = k / 14 * 6.28
            h = 0.6 + rnd.random() * 1.4
            K.box((x + math.cos(a) * r * 0.8, y + math.sin(a) * r * 0.8, z + h / 2), (0.8, 0.8, h), "prop", rot=(0, 0, a))
            paint(last(), "town", 0.45)
        for side in (-0.6, 0.6):   # belts: two straight runs from the hub to the island's back
            chain((hub[0] + side, hub[1] - 1, hub[2]), (x + side, y + r * 0.5, z + 2.5), 0.4, n=60, size=0.12, name="belt", grey=0.75)
    for k in range(26):   # lantern-bridge: an arched procession of lanterns to the boarding point
        t = k / 25
        x = -34 + t * 26
        K.ball((x, 12 + t * 8, -2 + 9 * math.sin(t * math.pi)), 0.32, "lamp")
        K.cyl((x, 12 + t * 8, -2 + 9 * math.sin(t * math.pi) - 0.9), 0.04, 1.4, "prop")
    for k in range(5):   # pouring: a lantern dropping off the rim onto the right island
        K.ball((11 + k * 0.3, 14 - k * 2, 16 - k * 3.1), 0.3 - k * 0.03, "lamp")
    K.sun((math.radians(60), 0, math.radians(-30)), 2.2)
    K.sun((math.radians(110), 0, math.radians(40)), 0.4)
    K.camera((0, -62, 4), (0, 8, 6), 32)


@draft("el-tower", "The tower (new)", ["babel-tiers", "spiral-stair", "underside-machinery"], "Application to OS userspace")
def el_tower():
    tiers = [(14, 4.5, 0.72), (11.5, 4.5, 0.6), (9, 4.5, 0.5), (6.8, 4.0, 0.32)]   # pale old base, dark new top
    z = -4
    for i, (r, h, g) in enumerate(tiers):
        K.cyl((0, 0, z + h / 2), r, h, "prop", v=40)
        paint(last(), f"tier{i}", g)
        for k in range(22 - i * 3):   # arches: dark recesses round each tier, offset per tier (each tier turns)
            a = k / (22 - i * 3) * 6.28 + i * 0.4
            K.box((math.cos(a) * r, math.sin(a) * r, z + h * 0.45), (1.0, 0.3, h * 0.55), "prop", rot=(0, 0, a + math.pi / 2))
            paint(last(), "arch", 0.05)
        for k in range(40):   # the spiral ramp up the outside
            a = k / 40 * 6.28 + i * 1.5
            K.box((math.cos(a) * (r + 0.7), math.sin(a) * (r + 0.7), z + k / 40 * h), (1.2, 1.0, 0.2), "prop", rot=(0, 0, a))
            paint(last(), "ramp", g + 0.08)
        z += h
    for k in range(16):   # scaffold round the unfinished top (Application, always under construction)
        a = k / 16 * 6.28
        K.cyl((math.cos(a) * 7.6, math.sin(a) * 7.6, z + 2.5), 0.07, 5, "prop")
        paint(last(), "scaffold", 0.8)
    for h in (1.2, 2.6, 4.0):
        K.ring((0, 0, z + h), 7.6, 0.05, "prop")
        paint(last(), "scaffold", 0.8)
    K.box((3, 0, z + 6), (9, 0.3, 0.3), "prop")   # a crane jib
    paint(last(), "scaffold", 0.8)
    K.cyl((0, 0, z + 3), 0.2, 6, "prop")
    paint(last(), "scaffold", 0.8)
    for k in range(18):   # underside-machinery: the rock it stands on is gears and pins underneath
        a = k / 18 * 6.28
        K.cyl((math.cos(a) * 9, math.sin(a) * 9, -6), 0.15, 4, "prop")
        paint(last(), "pin", 0.55)
    K.cone((0, 0, -9), 15, 2, 10, "rock", v=14)
    for p, r in (((-24, 6, 6), 2.2), ((22, -4, 10), 1.8), ((18, 10, -2), 2.6)):   # chunks of terrace orbiting off
        K.island(p, r, seed=int(r * 10))
    for k in range(30):
        K.ball((math.cos(k) * 7, math.sin(k) * 7, z + 0.4), 0.18, "lamp")
    K.sun((math.radians(60), 0, math.radians(-50)), 2.4)
    K.sun((math.radians(110), 0, math.radians(120)), 0.4)
    K.camera((6, -52, -8), (0, 0, 8), 30)


@draft("sc-takes", "The scheduler, with the takes", ["one-lamp", "vitrine", "offset-dials"], "Kernel, Drivers")
def sc_takes():
    K.ball((0, 0, 2), 1.4, "lamp")
    K.point((0, 0, 2), 60000, r=0.8)
    for k in range(10):   # vitrine: a glass-dome cage of ribs over the hub
        K.ring((0, 0, 2), 4.2, 0.05, "prop", rot=(math.pi / 2, 0, k / 10 * math.pi))
        paint(last(), "rib", 0.5)
    K.cyl((0, 0, -0.5), 4.6, 1.2, "prop", v=32)
    paint(last(), "cabinet", 0.2)
    K.box((0, -5.5, 2.2), (1.6, 1.0, 4.4), "prop")   # one-lamp: a dark silhouette in front of the lamp
    paint(last(), "silhouette", 0.02)
    K.ball((0, -5.5, 5.0), 0.8, "prop")
    paint(last(), "silhouette", 0.02)
    tracks = [((1.5, 0.5, 0), 10), ((-2.0, 1.5, -0.5), 16), ((3.0, -1.0, -1.0), 22)]   # offset-dials: eccentric tracks
    for (cx, cy, cz), R in tracks:
        K.ring((cx, cy, cz), R, 0.12, "prop")
        paint(last(), "track", 0.45)
    isles = [(-9.5, -2, 0.6, 2.2), (14, 6, 0.1, 2.6), (-18, 10, -0.4, 2.4), (21, -8, -0.8, 2.8)]
    for x, y, z, r in isles:
        K.island((x, y, z), r, seed=int(r * 7))
        K.box((x / 2, y / 2, z), (math.hypot(x, y), 0.25, 0.25), "prop", rot=(0, 0, math.atan2(y, x)))   # gear arm
        paint(last(), "arm", 0.35)
    x, y, z, r = isles[1]   # the reaper's bell on a gantry (OOM killer strikes)
    K.box((x, y, z + 2), (0.25, 0.25, 4), "prop")
    K.box((x - 0.8, y, z + 4), (1.8, 0.25, 0.25), "prop")
    K.cone((x - 1.5, y, z + 3.4), 0.6, 0.15, 1.0, "prop", v=12)
    paint(last(), "bell", 0.6)
    K.sun((math.radians(50), 0, 0), 0.04)
    K.camera((4, -48, 16), (0, 0, 0), 35)


@draft("sc-clock", "The clock (new)", ["tiers-of-dials", "open-frame", "counter-wall", "offset-dials"], "Kernel, Drivers")
def sc_clock():
    z = -8
    for i, (w, h) in enumerate([(14, 6), (11, 7), (9, 6), (6, 5)]):
        K.box((0, 0, z + h / 2), (w, 5, h), "prop")
        paint(last(), f"case{i}", 0.3 + i * 0.05)
        if i == 0:   # counter-wall: a grid of small dials on the base
            for r in range(3):
                for c in range(8):
                    dial((-5.6 + c * 1.6, -2.6, z + 1.2 + r * 1.6), 0.6, (math.pi / 2, 0, 0), name="ctr", grey=0.8)
        elif i == 1:   # offset-dials: a ring inside a ring, off-centre
            dial((0, -2.6, z + h / 2), 3.0, (math.pi / 2, 0, 0), grey=0.85)
            dial((0.9, -2.75, z + h / 2 + 0.7), 1.6, (math.pi / 2, 0, 0), grey=0.95, name="inner")
        elif i == 2:   # open-frame: the works showing, gears in an iron frame
            K.box((0, -2.55, z + h / 2), (8, 0.1, h - 0.6), "hole")
            for k, (gx, gz, gr) in enumerate([(-2, 0.6, 1.6), (0.9, -0.6, 1.1), (2.6, 1.0, 0.8), (-0.4, 1.9, 0.6)]):
                K.ring((gx, -2.7, z + h / 2 + gz), gr, 0.18, "prop", rot=(math.pi / 2, 0, 0))
                paint(last(), "gear", 0.7)
        else:
            dial((0, -2.6, z + h / 2), 1.8, (math.pi / 2, 0, 0), grey=0.9)
        K.box((0, -3.4, z + h), (w + 1.2, 2.0, 0.3), "prop")   # a gallery round each tier: the islands
        paint(last(), "gallery", 0.5)
        if i == 1:   # figures parade along the gallery at the tick (scheduled processes)
            for k in range(9):
                K.cyl((-4 + k, -3.6, z + h + 0.7), 0.2, 1.1, "prop", v=8)
                paint(last(), "figure", 0.85)
        z += h
    K.cyl((8.5, 0, 4), 1.6, 24, "prop", v=16)   # the stair turret
    paint(last(), "turret", 0.25)
    K.cone((8.5, 0, 17.5), 2.0, 0.1, 4, "prop", v=16)
    paint(last(), "turret", 0.25)
    for p, r in (((-20, -6, 2), 2.4), ((19, -10, -4), 2.0), ((-15, 8, 12), 1.8)):
        K.island(p, r, seed=int(r * 9))
    K.sun((math.radians(55), 0, math.radians(-25)), 2.2)
    K.sun((math.radians(100), 0, math.radians(60)), 0.3)
    K.camera((10, -58, 2), (0, 0, 4), 32)


@draft("sc-carceri", "The carceri (new)", ["stairs-into-dark", "patch-cords", "lamp-wall", "endless-drawers"], "Kernel, Drivers")
def sc_carceri():
    for x in (-8.5, 8.5):   # a near dark arch frames a lighter distance
        K.box((x, -18, 4), (4, 3, 30), "prop")
        paint(last(), "near", 0.03)
    K.box((0, -18, 14), (21, 3, 5), "prop")
    paint(last(), "near", 0.03)
    plats = [(-9, 10, 0), (7, 18, 6), (-4, 30, 12), (11, 36, -4), (-14, 26, 8)]
    for i, (x, y, z) in enumerate(plats):
        K.box((x, y, z), (6, 5, 0.6), "prop")
        paint(last(), "plat", 0.55 + i * 0.06)
        K.box((x, y, z - 6), (1.2, 1.2, 12), "prop")
        paint(last(), "pier", 0.45 + i * 0.06)
    for a, b in ((0, 1), (1, 2), (0, 4), (3, 1)):
        p, q = plats[a], plats[b]
        stairs((p[0] + 2, p[1], p[2] + 0.3), (q[0] - 2, q[1], q[2] + 0.3), 16, grey=0.6)
    for a, b, s in ((0, 2, 4), (1, 3, 3), (4, 1, 5), (2, 3, 6)):   # patch cords looping between platforms
        chain(plats[a], plats[b], s, n=40, size=0.08, name="cord", grey=0.7)
    x, y, z = plats[2]   # lamp-wall on the far platform
    for r in range(6):
        for c in range(18):
            K.ball((x - 4 + c * 0.45, y + 2.4, z + 0.8 + r * 0.45), 0.09, "lamp")
    x, y, z = plats[3]   # endless-drawers: rows on another
    for r in range(5):
        K.box((x, y - 2 + r, z + 0.6), (5, 0.4, 0.6), "prop")
        paint(last(), "drawers", 0.75)
    K.box((0, 80, 10), (200, 1, 120), "prop")   # the far reads light: a pale lit distance behind everything
    paint(last(), "distance", 1, 0.5)
    K.sun((math.radians(115), 0, math.radians(180)), 2.4)
    K.camera((0, -30, 6), (0, 20, 5), 30)


def main():
    for d in DRAFTS.values():
        bad = [u for u in d["uses"] if u not in TAKES]
        assert not bad, f"{d['title']} names unknown takes {bad}"
    used = {u for d in DRAFTS.values() for u in d["uses"]}
    print("takes no draft uses:", sorted(set(TAKES) - used))
    only = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    for id, d in DRAFTS.items():
        if only and id not in only:
            continue
        K.reset(800, 450, 16)
        d["fn"]()
        K.render(os.path.join(OUT, f"{id}.png"))
    with open(os.path.join(OUT, "drafts.json"), "w") as f:
        json.dump([{"id": i, "title": d["title"], "uses": d["uses"], "layers": d["layers"]} for i, d in DRAFTS.items()],
                  f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
