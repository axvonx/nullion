"""Value thumbnails (and colour keys) for the black-hole set piece and its island pool.

    blender1.sh -b --factory-startup --python blender/bh_thumbs.py -- setpiece        -> env/blackhole/thumbs/sp-NN.png
    blender1.sh -b --factory-startup --python blender/bh_thumbs.py -- islands         -> env/blackhole/islands/thumbs/NN.png
    blender1.sh -b --factory-startup --python blender/bh_thumbs.py -- color sp N      -> env/blackhole/thumbs/color-sp-N.png
    blender1.sh -b --factory-startup --python blender/bh_thumbs.py -- color island N  -> env/blackhole/islands/thumbs/color-N.png

Block-outs are deliberately crude (boxes, cones, rings): they test composition and value, not form. Value renders
use grey materials and white light; colour keys use the card's palette. Then blender/bh_sheet.py lays out the sheets.
RAM rule: one Blender at a time (through the lock script), Cycles at 16-24 samples, small frames.
"""
import json
import math
import os
import random
import sys

import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV = os.path.join(ROOT, "env", "blackhole")
CARD = json.load(open(os.path.join(ENV, "card.json")))
POOL = json.load(open(os.path.join(ENV, "islands", "pool.json")))
COLOR = False   # set by the "color" mode: palette materials instead of greys


def hexrgb(h):
    h = h.lstrip("#")
    srgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb)


PAL = {k: hexrgb(v) for k, v in CARD["palette"].items()}


def reset(w, h, samples=20):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    p = bpy.context.preferences.addons["cycles"].preferences
    p.compute_device_type = "METAL"
    p.get_devices()
    if not [d for d in p.devices if d.type == "METAL"]:
        raise RuntimeError("no METAL device for Cycles")
    for d in p.devices:
        d.use = d.type == "METAL"
    sc.cycles.device = "GPU"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.exposure = 0.0
    wd = bpy.data.worlds.new("w")
    sc.world = wd
    wd.use_nodes = True
    wd.node_tree.nodes["Background"].inputs[0].default_value = (*(PAL["sky"] if COLOR else (0.003, 0.003, 0.003)), 1)
    return sc


def mat(name, col, emit=0.0, ecol=None):
    key = f"{name}-{'c' if COLOR else 'v'}"
    m = bpy.data.materials.get(key)
    if m:
        return m
    m = bpy.data.materials.new(key)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Roughness"].default_value = 0.9
    if col == (0, 0, 0):   # the hole: no highlight at all
        b.inputs["Specular IOR Level"].default_value = 0.0
        b.inputs["Roughness"].default_value = 1.0
    if emit:
        b.inputs["Emission Color"].default_value = (*(ecol or col), 1)
        b.inputs["Emission Strength"].default_value = emit
    return m


def M(kind):
    """The few materials a block-out needs; greys for value, the palette for colour."""
    if kind == "rock":
        return mat("rock", PAL["rock"] if COLOR else (0.18, 0.18, 0.18))
    if kind == "rock2":
        return mat("rock2", PAL["rock_inner"] if COLOR else (0.12, 0.12, 0.12))
    if kind == "top":
        return mat("top", (0.32, 0.31, 0.3) if COLOR else (0.35, 0.35, 0.35))
    if kind == "prop":
        return mat("prop", (0.22, 0.22, 0.25) if COLOR else (0.25, 0.25, 0.25))
    if kind == "hole":
        return mat("hole", (0, 0, 0))
    if kind == "lamp":
        return mat("lamp", PAL["lamp"] if COLOR else (1, 1, 1), 8.0)
    if kind == "ember":
        return mat("ember", PAL["ember"] if COLOR else (0.8, 0.8, 0.8), 5.0)
    if kind == "disk":
        return mat("disk", PAL["disk_cold"] if COLOR else (1, 1, 1), 1.6)
    if kind == "disk2":
        return mat("disk2", PAL["disk_warm"] if COLOR else (0.8, 0.8, 0.8), 2.5)
    if kind == "glow":
        return mat("glow", PAL["disk_cold"] if COLOR else (0.9, 0.9, 0.9), 2.5)
    raise KeyError(kind)


def put(obj, m, name=None):
    obj.data.materials.append(M(m))
    if name:
        obj.name = name
    return obj


def box(loc, size, m="prop", rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.scale = size
    return put(o, m)


def cyl(loc, r, d, m="prop", v=16, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, vertices=v, rotation=rot)
    return put(bpy.context.active_object, m)


def cone(loc, r1, r2, d, m="prop", v=16, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=d, location=loc, vertices=v, rotation=rot)
    return put(bpy.context.active_object, m)


def ball(loc, r, m="lamp"):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=16, ring_count=8)
    return put(bpy.context.active_object, m)


def ring(loc, R, r, m="disk", rot=(0, 0, 0), flat=1.0):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot, major_segments=96, minor_segments=12)
    o = bpy.context.active_object
    o.scale = (1, 1, flat)
    return put(o, m)


def island(loc, r, depth=None, seed=0, m="rock"):
    """A flat top on a craggy cone, tip down."""
    rnd = random.Random(seed)
    x, y, z = loc
    depth = depth or r * 1.4
    cyl((x, y, z - 0.15), r, 0.3, "top", v=20, rot=(0, 0, rnd.random()))
    cone((x, y, z - 0.3 - depth / 2), r * 0.98, 0.05, depth, m, v=9, rot=(0, 0, rnd.random()))
    for _ in range(3):   # a few lumps on the underside so it isn't a perfect cone
        a = rnd.random() * 6.28
        cone((x + math.cos(a) * r * 0.5, y + math.sin(a) * r * 0.5, z - 0.4 - depth * 0.3), r * 0.4, 0.02, depth * 0.6, m, v=7)


def hole_and_disk(c, R, tilt=0.35, halo=True, inner=1.4, outer=4.2):
    """The black hole, its disk (two rings: cold outer, warm inner) and, optionally, the lensed halo over the top."""
    ball(c, R, "hole")
    rot = (math.pi / 2 - tilt, 0, 0)   # tilt: pi/2 = the disk in the ground plane (edge-on from a level camera)
    mid = (inner + outer) / 2 * R
    ring(c, mid, (outer - inner) / 2 * R, "disk", rot=rot, flat=0.03)
    ring(c, inner * R * 1.05, R * 0.18, "disk2", rot=rot, flat=0.3)
    if halo:   # the disk's far side, bent up over the hole (seen from near the disk plane)
        ring(c, R * 1.25, R * 0.07, "glow", rot=(math.pi / 2 - 0.05, 0, 0))


def camera(loc, look, lens=35):
    bpy.ops.object.camera_add(location=loc)
    cam = bpy.context.active_object
    d = Vector(look) - Vector(loc)
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    cam.data.clip_end = 2000
    bpy.context.scene.camera = cam


def sun(rot, strength=2.0, col=(1, 1, 1)):
    bpy.ops.object.light_add(type="SUN", rotation=rot)
    l = bpy.context.active_object
    l.data.energy = strength
    l.data.color = col
    return l


def point(loc, energy=200, col=(1, 1, 1), r=0.3):
    bpy.ops.object.light_add(type="POINT", location=loc)
    l = bpy.context.active_object
    l.data.energy = energy
    l.data.color = col
    l.data.shadow_soft_size = r
    return l


def render(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("wrote", path)


# ---------------------------------------------------------------- the set piece: ten compositions
def orbit_islands(c, radii, heights, angles, sizes, seed=1):
    for i, (rr, h, a, s) in enumerate(zip(radii, heights, angles, sizes)):
        p = (c[0] + math.cos(a) * rr, c[1] + math.sin(a) * rr, c[2] + h)
        island(p, s, seed=seed + i, m="rock" if i < 2 else "rock2")
        ball((p[0] + s * 0.2, p[1] - s * 0.2, p[2] + 0.4), 0.18 * s ** 0.5, "lamp")


SP = [
    # what each composition tries, in one line (it goes on the sheet)
    ("edge-on disk, the islands ring the hole at its height; halo over the top", dict(tilt=1.48, R=6, cam=((0, -95, 6), (0, 0, 2)), radii=[34, 27, 21, 15], heights=[3, 1, -1, -2], angles=[-1.2, -0.3, 0.6, 1.6], sizes=[4.5, 4, 3.5, 3])),
    ("tilted disk, the islands spiral inward and down toward it", dict(tilt=1.1, R=6, cam=((0, -90, 30), (0, 0, -2)), radii=[36, 28, 21, 14], heights=[10, 5, 0, -4], angles=[-1.9, -1.0, -0.2, 0.7], sizes=[4.5, 4, 3.5, 3])),
    ("a whirlpool below: the disk nearly face-on, the islands above, looking down into it", dict(tilt=1.45, R=5, cam=((0, -60, 62), (0, 0, 0)), radii=[30, 24, 18, 12], heights=[14, 11, 8, 5], angles=[-2.2, -1.0, 0.3, 1.5], sizes=[4.5, 4, 3.5, 3])),
    ("the hole fills the sky; the islands small in front of it", dict(tilt=1.35, R=22, cam=((0, -110, 0), (0, 0, 14)), radii=[70, 62, 56, 50], heights=[-14, -10, -7, -4], angles=[-1.7, -1.45, -1.25, -1.05], sizes=[4.5, 4, 3.5, 3])),
    ("the hole small and far; the islands big; the disk a thin line of light", dict(tilt=1.5, R=2.5, cam=((0, -40, 4), (0, 40, 2)), radii=[0, 0, 0, 0], heights=[0, -2, -4, -6], angles=[0, 0, 0, 0], sizes=[4.5, 4, 3.5, 3], fixed=[(-6, -8, 0), (5, 2, -2), (-3, 14, -3), (8, 24, -4)], c=(0, 70, 0))),
    ("a staircase round the hole: each island a step lower, all on one side", dict(tilt=1.25, R=6, cam=((-25, -85, 25), (0, 0, -4)), radii=[30, 27, 24, 21], heights=[12, 4, -4, -12], angles=[-1.9, -1.4, -0.9, -0.4], sizes=[4.5, 4, 3.5, 3])),
    ("riding the disk: the islands sit in its plane, lit from below by it", dict(tilt=1.3, R=6, cam=((0, -90, 18), (0, 0, 0)), radii=[30, 24, 19, 14], heights=[0, 0, 0, 0], angles=[-1.5, -0.6, 0.3, 1.1], sizes=[4.5, 4, 3.5, 3], on_disk=True)),
    ("both sides of the disk: two islands above its plane, two below", dict(tilt=1.4, R=6, cam=((10, -95, 8), (0, 0, 0)), radii=[32, 26, 22, 17], heights=[10, -9, 7, -6], angles=[-1.4, -0.8, 0.2, 0.9], sizes=[4.5, 4, 3.5, 3])),
    ("a jet: a beam of light up out of the pole, the islands strung along it", dict(tilt=1.45, R=5, cam=((0, -95, 10), (0, 0, 16)), radii=[10, 9, 8, 7], heights=[44, 32, 21, 11], angles=[-2.4, -0.8, -2.6, -0.5], sizes=[4.5, 4, 3.5, 3], jet=True)),
    ("streams: each island trails a thin stream of debris falling into the hole", dict(tilt=1.2, R=6, cam=((0, -90, 22), (0, 0, 0)), radii=[34, 27, 21, 15], heights=[8, 4, 0, -3], angles=[-1.6, -0.7, 0.3, 1.2], sizes=[4.5, 4, 3.5, 3], streams=True)),
]


def setpiece(i):
    line, v = SP[i]
    reset(640, 360, 20)
    c = v.get("c", (0, 0, 0))
    hole_and_disk(c, v["R"], tilt=v["tilt"], halo=v["tilt"] > 1.0)
    if "fixed" in v:
        for k, (p, s) in enumerate(zip(v["fixed"], v["sizes"])):
            island(p, s, seed=k)
            ball((p[0] + s * 0.2, p[1] - s * 0.2, p[2] + 0.4), 0.2, "lamp")
    else:
        orbit_islands(c, v["radii"], v["heights"], v["angles"], v["sizes"])
    if v.get("jet"):
        cone((c[0], c[1], c[2] + 35), 1.6, 0.2, 70, "glow", v=12)
    if v.get("streams"):
        rnd = random.Random(5)
        for rr, h, a in zip(v["radii"], v["heights"], v["angles"]):
            for t in range(28):   # a spiral of small rocks from the island inward
                f = t / 28
                r2 = rr * (1 - f) + v["R"] * 1.3 * f
                a2 = a + f * 1.8
                ball((c[0] + math.cos(a2) * r2, c[1] + math.sin(a2) * r2, c[2] + h * (1 - f) + rnd.uniform(-0.4, 0.4)), 0.25 * (1 - f) + 0.05, "rock")
    # the disk is the key: a sun from below and behind the islands, plus a weak fill
    sun((math.radians(115), 0, 0), 2.5, PAL["disk_cold"] if COLOR else (1, 1, 1))
    sun((math.radians(30), 0, math.radians(30)), 0.25, (0.6, 0.7, 1.0) if COLOR else (1, 1, 1))
    camera(*v["cam"])
    render(os.path.join(ENV, "thumbs", ("color-sp-%d.png" % (i + 1)) if COLOR else "sp-%02d.png" % (i + 1)))
    return line


# ---------------------------------------------------------------- the islands: one block-out each, from the stage camera
def stalls(n, r, h, m="prop"):
    for k in range(n):
        a = k / n * 6.28
        box((math.cos(a) * r, math.sin(a) * r, h / 2), (0.15, 1.0, h), m, rot=(0, 0, a))


def isl_post_orchard():
    for row in range(3):
        for k in range(4):
            x, y = -3 + k * 2, -1 + row * 1.6
            cyl((x, y, 0.5), 0.08, 1.0)
            cone((x, y, 1.3), 0.6, 0.1, 0.9, "prop", v=8)
            for b in range(3):
                ball((x + (b - 1) * 0.35, y - 0.3, 1.0), 0.09, "lamp" if (row, k) != (1, 2) else "ember")
    ball((3.5, 6, 5.5), 0.9, "glow")          # the coin-cell moon
    box((1.6, -2.6, 0.05), (0.5, 0.25, 0.1))   # the CLEAR jumper


def isl_flash_quarry():
    for t in range(3):
        box((0, 1.5 - t * 0.2, -0.3 * t), (5 - t, 1.2, 0.6 - 0.0 * t), "rock")
    for k in range(9):
        box((-3 + (k % 3) * 0.8, -1.8 + (k // 3) * 0.7, 0.25 + (k // 3) * 0.0), (0.7, 0.5, 0.5))
    cyl((1.5, -0.8, 1.1), 0.25, 2.2, "prop")   # the write-protect post
    for k in range(2):
        cyl((-3.6 + k * 6.5, 0.5, 1.5), 0.05, 3.0)
        ball((-3.6 + k * 6.5, 0.5, 3.0), 0.18)


def isl_option_rom_bazaar():
    stalls(7, 2.6, 1.6)
    for k in range(7):
        a = k / 7 * 6.28
        ball((math.cos(a) * 2.2, math.sin(a) * 2.2, 1.7), 0.1)
    box((0, 0, 0.6), (0.2, 1.2, 1.2))          # the turnstile
    cyl((0, 0, 0.6), 0.5, 0.1, "lamp", rot=(math.pi / 2, 0, 0))


def isl_microcode_scriptorium():
    box((-1, 0.5, 1.0), (3, 2, 2), "prop")
    cone((-1, 0.5, 2.5), 2.2, 0.2, 1.2, "prop", v=4, rot=(0, 0, 0.785))
    box((1.6, 0.3, 2.0), (0.7, 0.9, 4.0), "top")    # the errata stack, taller than the roof
    box((1.2, 0.0, 2.0), (0.12, 0.12, 4.2), "prop", rot=(0, 0.25, 0))
    box((-1, -0.52, 0.9), (0.6, 0.05, 1.0), "lamp")  # a warm window
    box((2.6, -1.4, 0.5), (1.4, 1.0, 1.0), "rock2")  # the chip with its slot
    box((2.6, -1.95, 0.7), (0.6, 0.05, 0.1), "lamp")


def isl_guest_house():
    for k in range(6):
        a = k / 6 * 6.28 + 0.3
        x, y = math.cos(a) * 2.6, math.sin(a) * 2.2
        box((x, y, 0.5), (0.9, 0.9, 1.0), "prop", rot=(0, 0, a))
        cone((x, y, 1.25), 0.8, 0.05, 0.5, "prop", v=4, rot=(0, 0, a + 0.785))
        box((x - math.cos(a) * 0.46, y - math.sin(a) * 0.46, 0.55), (0.25, 0.25, 0.3), "lamp", rot=(0, 0, a))
    cyl((0, 0, 0.4), 0.6, 0.8, "prop")
    island((0, 0, 1.05), 0.4, seed=9)      # the island on the table, and a smaller one on that
    island((0, 0, 1.15), 0.12, seed=10)


def isl_vm_exit_customs():
    box((0, 0, 1.4), (5.5, 1.4, 0.2), "prop")
    for k in range(4):
        box((-2 + k * 1.3, 0, 0.6), (0.7, 0.9, 1.2), "prop")
        ball((-2 + k * 1.3, -0.5, 1.2), 0.1)
    box((0, -1.6, 0.6), (4, 0.06, 0.06), "ember")   # the barrier
    for k in range(10):
        box((-3.5 + k * 0.3, 1.6, 0.25), (0.22, 0.22, 0.22))   # the queue of parcels


def isl_balloon_field():
    rnd = random.Random(3)
    for k in range(7):
        x, y = rnd.uniform(-3, 3), rnd.uniform(-1.5, 2)
        s = [0.3, 0.5, 0.9, 1.2, 0.7, 0.4, 0.0][k]
        cyl((x, y, 1.0 + s), 0.01, 2.0 + 2 * s)
        if s:
            ball((x, y, 2.0 + 2 * s), s, "lamp")
        else:
            box((x, y, 0.05), (0.8, 0.8, 0.05), "prop")
    ball((3.8, 3, 4.5), 0.5, "lamp")   # the one that got away


def isl_smram_vault():
    box((0, 0.5, 1.0), (2.6, 2.2, 2.0), "rock2")
    box((0, -0.62, 1.0), (0.12, 0.05, 1.2), "lamp")   # the lit slot
    box((2.3, 0.8, 2.4), (0.8, 0.8, 4.8), "prop")
    cone((2.3, 0.8, 5.2), 0.7, 0.05, 0.8, "prop", v=4)
    ball((2.3, 0.45, 4.3), 0.22, "lamp")              # the bell


def isl_town_inside():
    box((0, 0.5, 0.9), (2.4, 2.4, 1.8), "rock2")
    box((0, -0.72, 0.9), (2.0, 0.05, 1.4), "prop")    # the cut-away front
    rnd = random.Random(4)
    for k in range(14):
        box((rnd.uniform(-0.9, 0.9), rnd.uniform(-0.4, 1.2), 0.15 + rnd.random() * 0.2), (0.2, 0.2, 0.3 + rnd.random() * 0.4))
        ball((rnd.uniform(-0.9, 0.9), rnd.uniform(-0.5, 0.0), 0.3 + rnd.random() * 0.5), 0.04)
    box((0, 0.3, 0.9), (0.15, 0.15, 1.1), "prop")     # the clock tower
    box((-3, -1, 0.6), (1.0, 0.05, 0.6), "prop")      # POP. EVERY PC


def isl_standby_lighthouse():
    cyl((1.5, 0.5, 2.6), 0.55, 5.2, "prop")
    cyl((1.5, 0.5, 5.4), 0.7, 0.5, "lamp")
    cone((7, 0.5, 5.4), 0.1, 3.0, 11, "glow", v=16, rot=(0, math.pi / 2, 0))   # the beam
    cyl((-1.5, -0.5, 0.05), 0.05, 6, "prop", rot=(0, math.pi / 2, 0.3))         # the plug cable


def isl_landauer_abyss():
    rnd = random.Random(8)
    for k in range(7):
        x = -3.6 + k * 1.2
        box((x, 1.8 + rnd.uniform(-0.3, 0.3), 1.6 + rnd.random()), (0.6, 0.6, 3.2 + rnd.random() * 2), "rock")
    for k in range(4):
        cyl((-2 + k * 1.3, -0.4, 0.6), 0.3, 1.2, "prop")
        ball((-2 + k * 1.3, -0.65, 0.9), 0.1)
    for k in range(5):
        for s in range(4):
            cyl((-3.2 + k * 1.6 + s * 0.1, -1.8, 0.3), 0.02, 0.6, "glow")


def isl_fencepost_ledge():
    for k in range(10):
        box((-2 + k * 0.55, -1.5 - k * 0.2, -0.2 - k * 0.25), (0.5, 0.6, 0.1), "top")
        cyl((-2 + k * 0.55, -1.15 - k * 0.2, 0.15 - k * 0.25), 0.04, 0.7)
        if k < 9:
            ball((-2 + k * 0.55, -1.15 - k * 0.2, 0.52 - k * 0.25), 0.06)
    box((-2 + 10 * 0.55, -1.5 - 10 * 0.2, -0.2 - 10 * 0.25), (0.5, 0.6, 0.01), "glow")   # the painted step


def isl_bitflip_reef():
    rnd = random.Random(6)
    for k in range(22):
        ball((rnd.uniform(-3.4, 3.4), rnd.uniform(-1.8, 2.2), 0.25), 0.25 + rnd.random() * 0.25, "lamp" if k in (4, 15) else "prop")
    box((-3.5, -2.4, 0.5), (0.9, 0.05, 0.5), "prop")   # ECC IN USE


def isl_heisenbug_pool():
    cyl((0, 0, -0.02), 2.0, 0.1, "glow", v=32)
    for k in range(3):
        ring((0.6, 0.2, 0.05), 0.4 + k * 0.35, 0.02, "prop", flat=0.5)
    cyl((-2.6, 0.6, 1.0), 0.3, 2.0, "prop")   # the reaper, holding still


def isl_leak_spring():
    cyl((0, 0.5, 0.3), 1.3, 0.6, "prop", v=20)
    cyl((0, 0.5, 0.5), 1.15, 0.1, "glow", v=20)
    for k in range(14):   # the stream: over the edge and down
        f = k / 14
        ball((1.3 + f * 3.4, 0.5 - f * 1.2, 0.5 - (f ** 1.8) * 6), 0.12, "glow")


ISL = {
    "post-orchard": isl_post_orchard, "flash-quarry": isl_flash_quarry, "option-rom-bazaar": isl_option_rom_bazaar,
    "microcode-scriptorium": isl_microcode_scriptorium, "guest-house": isl_guest_house, "vm-exit-customs": isl_vm_exit_customs,
    "balloon-field": isl_balloon_field, "smram-vault": isl_smram_vault, "town-inside": isl_town_inside,
    "standby-lighthouse": isl_standby_lighthouse, "landauer-abyss": isl_landauer_abyss, "fencepost-ledge": isl_fencepost_ledge,
    "bitflip-reef": isl_bitflip_reef, "heisenbug-pool": isl_heisenbug_pool, "leak-spring": isl_leak_spring,
}


def one_island(entry):
    reset(480, 300, 16)
    island((0, 0, 0), 4.6, depth=5.5, seed=entry["n"], m="rock" if entry["layer"] in ("Firmware", "any") else "rock2")
    ISL[entry["id"]]()
    # the disk lights it from below and behind; a far glimpse of the hole and disk behind
    hole_and_disk((-14, 60, -4), 3.5, tilt=1.35, halo=True)
    # redshift (card rule): the deeper the layer, the warmer and dimmer the disk's light on it
    depth = {"Firmware": 0, "Ring −1": 1, "Ring −2": 2, "Ring −3": 3}.get(entry["layer"], 0) / 3
    key = tuple(c * (1 - depth) + w * depth for c, w in zip(PAL["disk_cold"], PAL["disk_warm"]))
    sun((math.radians(118), 0, math.radians(-20)), 3.0 * (1 - 0.35 * depth), key if COLOR else (1, 1, 1))
    sun((math.radians(40), 0, math.radians(25)), 0.35, (0.7, 0.75, 1.0) if COLOR else (1, 1, 1))
    camera((0, -13.5, 5.2), (0, 0, 0.4), lens=30)
    d = os.path.join(ENV, "islands", "thumbs")
    render(os.path.join(d, ("color-%02d.png" if COLOR else "%02d.png") % entry["n"]))


def main():
    global COLOR
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if not args:
        raise SystemExit("usage: -- setpiece | islands | color sp N | color island N")
    if args[0] == "setpiece":
        lines = [setpiece(i) for i in range(len(SP))]
        json.dump(lines, open(os.path.join(ENV, "thumbs", "lines.json"), "w"), indent=1)
    elif args[0] == "islands":
        missing = [e["id"] for e in POOL if e["id"] not in ISL]
        if missing:
            raise SystemExit(f"no block-out for {missing}")
        for e in POOL:
            one_island(e)
    elif args[0] == "color":
        COLOR = True
        for n in args[2:]:
            if args[1] == "sp":
                setpiece(int(n) - 1)
            else:
                one_island(next(e for e in POOL if e["n"] == int(n)))
    else:
        raise SystemExit(f"unknown mode {args[0]}")


if __name__ == "__main__":
    main()
