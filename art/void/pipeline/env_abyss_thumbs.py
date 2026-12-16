"""Value thumbnails for env `abyss` (the Landauer abyss): ten quick block-outs from the stage camera.

    Blender -b --factory-startup --python blender/env_abyss_thumbs.py -- thumbs        -> env/abyss/thumbs/NN.png + marks.json
    Blender -b --factory-startup --python blender/env_abyss_thumbs.py -- color N       -> env/abyss/thumbs/color-N.png + marks

Then `python3 blender/env_abyss_sheet.py` lays out thumbs.png and colorkey.png (numbers, cast marks, light marks).
Block-outs are deliberately crude (boxes, cones, a ring): they test composition and value, not form.
"""
import json
import math
import os
import random
import sys

import bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import env_abyss_set as S  # noqa: E402

OUT = os.path.join(S.ENV_DIR, "thumbs")
CAST_X = S.CAST_X


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    S.use_gpu(sc)
    sc.cycles.samples = 24
    sc.cycles.use_denoising = True
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.exposure = 2.5
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.002, 0.0025, 0.004, 1)
    return sc


def mat(name, col, emit=0.0):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*col, 1)
    b.inputs["Roughness"].default_value = 0.9
    if emit:
        b.inputs["Emission Color"].default_value = (*col, 1)
        b.inputs["Emission Strength"].default_value = emit
    return m


ROCK = (0.06, 0.065, 0.075)
SED = (0.12, 0.12, 0.13)


def box(loc, size, rot=(0, 0, 0), m=None):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object
    o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    o.data.materials.append(m or mat("rock", ROCK))
    return o


def cone(loc, r, h, m=None, r2=0.0):
    bpy.ops.mesh.primitive_cone_add(location=(loc[0], loc[1], loc[2] + h / 2), radius1=r, radius2=r2, depth=h, vertices=10)
    o = bpy.context.object
    o.data.materials.append(m or mat("rock", ROCK))
    return o


def floor(y_edge=5.0, m=None):
    box((0, (y_edge - 14) / 2, -0.25), (60, y_edge + 14, 0.5), m=m or mat("sed", SED))


def fins(x0, x1, y0, y1, h0, h1, z0=-0.5, step=0.6, seed=0):
    """A row of slab fins from (x0,y0) to (x1,y1): heights ramp h0->h1 with noise (the radiator, as a cliff)."""
    rnd = random.Random(seed)
    n = max(2, int(math.hypot(x1 - x0, y1 - y0) / step))
    ang = math.atan2(y1 - y0, x1 - x0)
    for i in range(n):
        t = i / (n - 1)
        h = (h0 + (h1 - h0) * t) * (0.75 + 0.5 * rnd.random())
        x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
        box((x, y, z0 + h / 2), (0.18, 2.4, h), rot=(0, 0, ang))


def ring(loc, r, emit, col=(0.55, 0.85, 1.0)):
    bpy.ops.mesh.primitive_circle_add(location=loc, radius=r * 0.9, fill_type="NGON", rotation=(math.pi / 2, 0, 0))
    d = bpy.context.object
    d.data.materials.append(mat("void", (0, 0, 0)))
    bpy.ops.mesh.primitive_torus_add(location=loc, major_radius=r, minor_radius=r * 0.09, rotation=(math.pi / 2, 0, 0))
    o = bpy.context.object
    o.data.materials.append(mat(f"ring{emit}", col, emit))
    a = bpy.data.lights.new("spill", "AREA"); a.shape = "DISK"; a.size = r * 3; a.energy = 20000; a.color = col
    lo = bpy.data.objects.new("spill", a); bpy.context.scene.collection.objects.link(lo)
    lo.location = (loc[0], loc[1] - 2, loc[2]); S.look_at(lo, (0, 0, 1))
    return o


def plight(loc, col, w, r=0.1):
    d = bpy.data.lights.new("l", "POINT")
    d.color = col
    d.energy = w
    d.shadow_soft_size = r
    o = bpy.data.objects.new("l", d)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    return o


def ember(loc, w=40):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc, radius=0.12)
    bpy.context.object.data.materials.append(mat("ember", (1.0, 0.25, 0.06), 12))
    plight(loc, (1.0, 0.35, 0.12), w)


def bit(loc, w=60):
    box(loc, (0.25, 0.25, 0.25), m=mat("bit", (1, 1, 1), 40))
    plight(loc, (0.85, 0.95, 1.0), w)


def cast_glow():
    """Each creature as a dim glowing core: in the thumbnail they are part of the value plan."""
    for x in CAST_X:
        plight((x, 0, 1.2), (1.0, 0.6, 0.2), 4, 0.15)


# ------------------------------------------------------------------ the ten compositions
def v1():  # open void: ledge only, the ring far back and high
    floor(4.0); ring((0, 70, 14), 7, 6)
    return [("ring", (0, 70, 14))]


def v2():  # Böcklin gap: fin walls both sides converge, the ring framed in the notch
    floor(5.0)
    fins(-6.5, -6, -8, 4, 5, 9, seed=1); fins(-6, -2.6, 4, 12, 9, 13, z0=-20, seed=2)
    fins(6.5, 6, -8, 4, 5, 9, seed=3); fins(6, 2.8, 4, 12, 9, 13, z0=-20, seed=4)
    ring((0.6, 60, 4.5), 5.5, 8)
    return [("ring", (0.6, 60, 4.5))]


def v3():  # closed cavern: back wall of fins, ceiling slab, an ember vent left is the brightest
    floor(9.0)
    fins(-7, -7, -8, 8, 6, 6, seed=5); fins(7, 7, -8, 8, 6, 6, seed=6); fins(-7, 7, 8, 8, 5, 7, seed=7)
    box((0, 2, 5.5), (16, 16, 0.6))
    cone((-5.0, 3.5, 0), 0.7, 3.2); ember((-5.0, 3.5, 3.25), 90)
    return [("ember", (-5.0, 3.5, 3.25))]


def v4():  # overhang lip: a dark ceiling slab close to camera crops the top; ring low in the gap
    floor(5.0)
    fins(-6.5, -4, -6, 12, 6, 10, seed=8); fins(6.5, 4, -6, 12, 6, 10, seed=9)
    box((0, -4.5, 3.6), (16, 3, 1.2), rot=(0.25, 0, 0))
    ring((0, 60, -1.0), 6, 8)
    return [("ring", (0, 60, -1.0))]


def v5():  # asymmetric: one tall cliff right, the left side falls away; the lone bit hangs high left
    floor(5.0)
    box((-14, 0, -6), (12, 30, 10), m=mat("void", (0, 0, 0)))
    fins(6, 5, -8, 10, 8, 12, seed=10)
    bit((-3.5, 9, 4.5), 120)
    return [("bit", (-3.5, 9, 4.5))]


def v6():  # causeway: the stage on a narrow spine, abyss in front and behind, glow rising from below
    box((0, 0, -0.5), (60, 3.6, 1.0), m=mat("sed", SED))
    fins(-9, -9, -6, 10, 5, 8, z0=-20, seed=11); fins(9, 9, -6, 10, 5, 8, z0=-20, seed=12)
    plight((0, 6, -8), (0.6, 0.85, 1.0), 4000, 3)
    return [("below", (0, 6, -8))]


def v7():  # chimney forest: dead vents behind the cast, two embers at mid depth
    floor(9.0)
    rnd = random.Random(13)
    for _ in range(26):
        x = rnd.uniform(-12, 12); y = rnd.uniform(2.2, 9)
        cone((x, y, 0), rnd.uniform(0.3, 0.8), rnd.uniform(1.5, 6.5), r2=0.15)
    ember((-2.6, 3.4, 2.4), 70); ember((3.8, 5.0, 3.6), 70)
    return [("ember", (-2.6, 3.4, 2.4)), ("ember", (3.8, 5.0, 3.6))]


def v8():  # low slot cave: ceiling at 3.4, a crack above lets a cold shaft down behind the cast
    floor(9.0)
    box((-6, 2, 3.8), (12, 16, 0.8)); box((6.6, 2, 3.8), (11, 16, 0.8))
    fins(-7, 7, 8, 8, 4, 4, seed=14)
    a = bpy.data.lights.new("shaft", "SPOT"); a.energy = 3000; a.spot_size = 0.25; a.color = (0.6, 0.85, 1.0)
    o = bpy.data.objects.new("shaft", a); bpy.context.scene.collection.objects.link(o)
    o.location = (0.3, 3.5, 9); o.rotation_euler = (0, 0, 0)
    return [("shaft", (0.3, 3.5, 4.2))]


def v9():  # corner framing: low fin stubs in both foreground corners, ring offset high right
    floor(5.0)
    fins(-7, -6, -8, 6, 5, 9, seed=15); fins(7, 6, -8, 6, 5, 9, seed=16)
    fins(-3.4, -2.4, -3.9, -3.3, 0.7, 0.45, z0=-0.1, step=0.3, seed=17); fins(3.4, 2.5, -3.8, -3.4, 0.6, 0.4, z0=-0.1, step=0.3, seed=18)
    ring((9, 70, 12), 6, 8)
    return [("ring", (9, 70, 12))]


def v10():  # eclipse: the hole fills the back; the cast silhouetted against its ring
    floor(5.0)
    fins(-8, -6, -8, 6, 6, 9, seed=19); fins(8, 6, -8, 6, 6, 9, seed=20)
    ring((0, 45, 2.5), 13, 6)
    return [("ring", (0, 45, 2.5))]


def color_extras():
    """The pick in colour, with everything the set keeps: two dying ember vents, the lone bit, the cast's amber cores."""
    for (x, y, h) in ((-3.9, 3.4, 2.6), (3.9, 3.9, 3.0)):
        cone((x, y, 0), 0.6, h, m=mat("vent", (0.05, 0.045, 0.045)), r2=0.25)
        ember((x, y, h - 0.05), 45)
    bit((-1.7, 8.0, 3.3), 70)
    for x, c in zip(CAST_X, ((1.0, 0.62, 0.1), (1.0, 0.45, 0.8), (0.5, 1.0, 0.8), (1.0, 0.9, 0.4))):
        bpy.ops.mesh.primitive_uv_sphere_add(location=(x, 0, 1.0), radius=0.07)
        bpy.context.object.data.materials.append(mat(f"core{x}", c, 6))
        plight((x, 0, 1.0), c, 10, 0.15)
    return [("ember", (-3.9, 3.4, 2.55)), ("ember", (3.9, 3.9, 2.95)), ("bit", (-1.7, 8.0, 3.3))]


VARIANTS = [v1, v2, v3, v4, v5, v6, v7, v8, v9, v10]


def marks(sc, cam, lights):
    pts = []
    for x in CAST_X:
        a = world_to_camera_view(sc, cam, Vector((x, 0, 0)))
        b = world_to_camera_view(sc, cam, Vector((x, 0, 2.0)))
        pts.append([[a.x, 1 - a.y], [b.x, 1 - b.y]])
    ls = []
    for kind, p in lights:
        q = world_to_camera_view(sc, cam, Vector(p))
        ls.append([kind, q.x, 1 - q.y])
    return {"cast": pts, "lights": ls}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    os.makedirs(OUT, exist_ok=True)
    mode = argv[0]
    if mode == "thumbs":
        todo, color, res = [int(a) for a in argv[1:]] or list(range(1, len(VARIANTS) + 1)), False, (480, 180)
    elif mode == "color":
        todo, color, res = [int(argv[1])], True, (1600, 600)
    else:
        raise SystemExit(f"unknown mode {mode}")
    path = os.path.join(OUT, "marks-color.json" if color else "marks.json")
    allm = json.load(open(path)) if os.path.exists(path) else {}
    for n in todo:
        sc = reset()
        sc.render.resolution_x, sc.render.resolution_y = res
        cam = S.stage_camera(sc, res)
        lights = VARIANTS[n - 1]()
        if color:
            sc.view_settings.exposure = 1.0
            lights += color_extras()
            for m in bpy.data.materials:   # the key's values: cores, embers and ring short of white
                b = m.node_tree.nodes.get("Principled BSDF")
                if b and b.inputs["Emission Strength"].default_value > 0:
                    b.inputs["Emission Strength"].default_value = {"ember": 2.5, "bit": 6}.get(m.name, 1.6)
            for l in bpy.data.lights:
                if l.name.startswith("spill"):
                    l.energy = 3000
            mat("rock", ROCK).node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.035, 0.04, 0.055, 1)
            mat("sed", SED).node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.16, 0.17, 0.19, 1)
        else:
            cast_glow()
        if not color:
            sc.view_settings.look = "AgX - Base Contrast"
        sc.render.filepath = os.path.join(OUT, f"color-{n:02d}.png" if color else f"{n:02d}.png")
        bpy.ops.render.render(write_still=True)
        allm[str(n)] = marks(sc, cam, lights)
    json.dump(allm, open(path, "w"), indent=1)
    print("wrote", path)


main()
