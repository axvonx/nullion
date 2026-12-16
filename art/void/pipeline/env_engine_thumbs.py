"""Value thumbnails for env/engine (round 10): ten greyscale block-outs of the drowned machine room, rendered from the
viewer's stage camera, then laid out on one numbered sheet by env_engine_sheet.py.

    Blender -b --factory-startup --python blender/env_engine_thumbs.py

Each variant is a list of block-out elements (water, deck, walls, gears, cabinets, bells, pipes) plus its lights. The
four creature marks are small emissive capsules at the stage positions. Writes renders and light positions (projected
into the frame) to env/engine/thumbs/ for the sheet script.
"""
import json
import math
import os
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "env", "engine", "thumbs")
STAGE_X = (-3.15, -1.05, 1.05, 3.15)
CAM = (0, -7.7, 1.3)
LOOK = (0, 0, 0.9)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.samples = 24
    s.cycles.use_denoising = True
    s.render.resolution_x, s.render.resolution_y = 400, 150
    s.view_settings.view_transform = "Standard"
    w = bpy.data.worlds.new("w"); w.use_nodes = True
    w.node_tree.nodes["Background"].inputs["Color"].default_value = (0, 0, 0, 1)
    s.world = w
    bpy.ops.mesh.primitive_cube_add(size=60, location=(0, 10, 10))
    v = bpy.context.object; vm = bpy.data.materials.new("haze"); vm.use_nodes = True
    nt = vm.node_tree; nt.nodes.remove(next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"))
    sc = nt.nodes.new("ShaderNodeVolumeScatter"); sc.inputs["Density"].default_value = 0.025
    nt.links.new(sc.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Volume"])
    v.data.materials.append(vm)
    return s


def mat(name, grey, rough=0.8, emit=0.0):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (grey, grey, grey, 1)
    b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = (1, 1, 1, 1)
        b.inputs["Emission Strength"].default_value = emit
    return m


def put(o, m):
    o.data.materials.append(m)
    return o


def box(loc, size, g=0.25, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    return put(o, mat(f"g{g}", g))


def gear(loc, r, g=0.3, depth=0.5):
    bpy.ops.mesh.primitive_cylinder_add(vertices=max(12, int(r * 10)), radius=r, depth=depth, location=loc, rotation=(math.pi / 2, 0, 0))
    o = put(bpy.context.object, mat(f"g{g}", g))
    teeth = max(10, int(r * 9))
    for k in range(teeth):
        a = 2 * math.pi * k / teeth
        bpy.ops.mesh.primitive_cube_add(location=(loc[0] + math.cos(a) * r, loc[1], loc[2] + math.sin(a) * r), rotation=(0, -a, 0))
        t = bpy.context.object; t.scale = (0.18, depth / 2, 0.12)
        put(t, mat(f"g{g}", g))
    return o


def bell(loc, r=0.5, g=0.45):
    bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r * 0.35, depth=r * 1.3, location=loc)
    put(bpy.context.object, mat(f"g{g}", g, 0.4))
    box((loc[0], loc[1], loc[2] + 2), (0.04, 0.04, 3.4), 0.2)


def pipe(a, b, r=0.25, g=0.3):
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2)
    o = bpy.context.object
    o.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    return put(o, mat(f"g{g}", g))


def water(z=-0.04, g=0.02):
    bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 10, z))
    o = put(bpy.context.object, mat("water", g, 0.06))
    b = next(n for n in o.active_material.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Transmission Weight"].default_value = 0.85
    return o


def deck(x0=-5.5, x1=5.5, y0=-3, y1=2.2, g=0.18):
    return box(((x0 + x1) / 2, (y0 + y1) / 2, -0.1), (x1 - x0, y1 - y0, 0.2), g)


def light(kind, loc, energy, size=0.5, rot=None, spot=None):
    d = bpy.data.lights.new("L", kind); d.energy = energy
    if kind == "AREA":
        d.size = size
    elif kind in ("POINT", "SPOT"):
        d.shadow_soft_size = size
    if spot:
        d.spot_size = spot
    o = bpy.data.objects.new("L", d); o.location = loc
    if rot:
        o.rotation_euler = rot
    bpy.context.scene.collection.objects.link(o)
    return o


def glow(loc, size, e=8.0):
    """A visible emitting block (furnace mouth, lit gate) that is also a light source."""
    o = box(loc, size, 1.0)
    o.data.materials.clear(); o.data.materials.append(mat(f"emit{e}", 1.0, 0.5, e))
    return o


def cast():
    for x in STAGE_X:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.2, depth=1.7, location=(x, 0, 0.85), vertices=16)
        put(bpy.context.object, mat("mark", 0.3, 0.5))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.1, location=(x, -0.2, 1.1))
        put(bpy.context.object, mat("core", 1.0, 0.5, 8.0))
        light("POINT", (x, -0.35, 1.1), 18, 0.1)


def camera():
    d = bpy.data.cameras.new("cam"); d.sensor_fit = "HORIZONTAL"; d.angle = math.radians(67)
    o = bpy.data.objects.new("cam", d); o.location = CAM
    o.rotation_euler = (Vector(LOOK) - Vector(CAM)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    return o


# --------------------------------------------------------------- the ten variants
def v1():   # deep hall: far gears, drowned furnace glow back-centre
    water(); deck(); box((0, 16, 4), (40, 1, 12), 0.12)
    for x, y, r in ((-7, 10, 4), (0.5, 12, 5), (7, 9, 3.5)):
        gear((x, y, 0.5), r, 0.22)
    glow((0, 15.2, 0.4), (3, 0.4, 1.4), 60); light("AREA", (0, 14.5, 0.6), 9000, 3, (math.radians(90), 0, 0))


def v2():   # low vault: close back wall, hatch shaft from the ceiling
    water(); deck(); box((0, 4.5, 2), (30, 0.6, 6), 0.2); box((0, 2, 3.6), (30, 12, 0.3), 0.15)
    for x in range(-12, 13, 3):
        box((x, 1, 3.3), (0.35, 12, 0.4), 0.12)
    for x in (-6, -3, 3.5, 6.5):
        box((x, 3.6, 1.2), (1.6, 1, 2.4), 0.3)
    light("SPOT", (1.5, 3, 3.4), 900, 0.2, (0, 0, 0), math.radians(30))


def v3():   # gear wall: one giant gear fills the back, its rim catches a side lamp
    water(); deck(); box((0, 6, 3), (30, 0.6, 9), 0.1)
    gear((0.4, 4.2, 0.2), 4.6, 0.32, 0.8); gear((-7.2, 4.6, 2.5), 2.4, 0.25)
    light("SPOT", (-6, 1, 5), 1800, 0.3, (math.radians(40), math.radians(-35), 0), math.radians(40))


def v4():   # syscall gate: bulkhead with the lit gate dead centre, cabinets at the sides
    water(); deck(); box((0, 9, 3), (30, 0.8, 9), 0.18)
    glow((0, 8.55, 1.6), (1.6, 0.1, 3.2), 18)
    for s in (-1, 1):
        for k in range(5):
            box((s * (5.5 + k * 0.1), 2.5 + k * 1.3, 1.4), (1.4, 1.1, 2.8 + 0.3 * (k % 2)), 0.28)
    light("AREA", (0, 8.3, 1.6), 600, 1.6, (math.radians(90), 0, 0))


def v5():   # cabinet canyon: rows of cabinets recede to a light at the far end
    water(); deck()
    for s in (-1, 1):
        for k in range(10):
            h = 3.2 + (k * 37 % 5) * 0.3
            box((s * 5.2, 2.5 + k * 1.6, h / 2 - 0.4), (1.2, 1.4, h), 0.3 - 0.015 * k, (0, math.radians(s * (k % 3) * 2), 0))
    box((0, 19, 3), (20, 0.5, 8), 0.1)
    glow((0, 18.6, 1.0), (2.5, 0.2, 2.0), 25)
    light("AREA", (0, 18.2, 1), 2500, 2.5, (math.radians(90), 0, 0))


def v6():   # framed: heavy dark foreground pipe and gear segment, the cast is the brightest thing
    water(); deck(); box((0, 7, 3), (30, 0.6, 9), 0.08)
    pipe((-6, -3.2, -0.5), (-3.3, -3.2, 4.5), 0.45, 0.06); gear((6.4, -2.5, 0.6), 2.8, 0.06)
    for x, r in ((-3, 2.5), (3.5, 3)):
        gear((x, 5.5, 0.3), r, 0.12)
    pipe((-15, -3.2, 2.6), (15, -3.2, 2.6), 0.25, 0.05)
    light("AREA", (0, 6.4, 4), 1200, 8, (math.radians(-60), 0, 0))


def v7():   # bells: a row of bells over the water, a cold side light from a high window
    water(); deck(); box((0, 7, 3), (30, 0.6, 9), 0.15); box((0, 3, 5.3), (30, 10, 0.3), 0.12)
    for k, x in enumerate((-6, -3.8, -1.5, 1.2, 3.9, 6.4)):
        bell((x, 3.2 + (k % 2) * 1.3, 2.3 + (k % 3) * 0.35), 0.45 + (k % 2) * 0.15)
    light("SPOT", (10, 3, 4.5), 5000, 0.3, (0, math.radians(70), 0), math.radians(25))


def v8():   # furnace left: the scheduler's firebox glows at the left, a gear train stands right
    water(); deck(); box((0, 7, 3), (30, 0.6, 9), 0.14)
    box((-6.5, 3.6, 1.4), (2.8, 2.2, 3.4), 0.2); glow((-6.5, 2.45, 0.6), (1.6, 0.1, 0.9), 30)
    light("AREA", (-6.5, 2.1, 0.6), 700, 1.5, (math.radians(-90), 0, 0))
    for x, z, r in ((4.5, 1.8, 2.2), (7.6, 3.6, 1.6), (6, -0.6, 1.4)):
        gear((x, 4, z), r, 0.28)


def v9():   # collapsed: a fallen roof beam, cold light falls through the hole behind the cast
    water(); deck(); box((0, 7, 3), (30, 0.6, 9), 0.13); box((-6, 3, 5), (14, 10, 0.3), 0.12)
    box((8, 3, 5), (6, 10, 0.3), 0.12)
    box((1.5, 4, 2.4), (0.5, 0.5, 7), 0.22, (0, math.radians(55), math.radians(10)))
    light("SPOT", (2.5, 3, 9), 6000, 0.4, (math.radians(-8), math.radians(10), 0), math.radians(22))


def v10():  # under-glow: catwalk over deep black water lit from below by a drowned furnace
    water(-0.25, 0.03); deck(-5.5, 5.5, -2.5, 1.9)
    for x in (-5, -2, 2, 5):
        box((x, 1.9, -1), (0.2, 0.2, 2), 0.2)
    box((0, 12, 3), (40, 0.6, 9), 0.1)
    for x, y, z, r in ((-5, 6, -0.5, 3.2), (4.5, 7, 0.3, 4)):
        gear((x, y, z), r, 0.18)
    glow((0.5, 5, -1.2), (3, 2, 0.4), 60); light("AREA", (0.5, 5, -0.9), 4000, 3)


VARIANTS = [v1, v2, v3, v4, v5, v6, v7, v8, v9, v10]
NAMES = ["deep hall, furnace far back", "low vault, ceiling hatch", "gear wall, rim light", "syscall gate", "cabinet canyon", "dark foreground frame", "bells, side window", "furnace left, gears right", "collapsed roof shaft", "catwalk, glow from below"]


def cmat(name, hexs, rough=0.7, emit=0.0):
    h = hexs.lstrip("#")
    c = [((int(h[i:i + 2], 16) / 255 + 0.055) / 1.055) ** 2.4 for i in (0, 2, 4)]
    m = mat(name, 0.5, rough, emit)
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*c, 1)
    if emit:
        b.inputs["Emission Color"].default_value = (*c, 1)
    return m


def colorkey():
    """The picked thumbnail (1, deep hall) in colour: rust and iron gears on a sooty back wall, black water, the
    furnace's coals as the one warm source low and far, userspace's cold light down through a roof grate onto the
    catwalk, the semaphore's green lamp and the run-queue pegs as small coloured accents, the cast's cores."""
    s = reset(); cam = camera()
    s.render.resolution_x, s.render.resolution_y = 1000, 375
    s.cycles.samples = 64
    s.view_settings.view_transform = "AgX"
    water()
    for o in [o for o in s.objects if o.type == "MESH" and o.active_material and o.active_material.name == "water"]:
        o.data.materials[0] = cmat("cwater", "#0b1214", 0.05)
    d = deck(-5.6, 5.6, -4.6, 2.0); d.data.materials[0] = cmat("cdeck", "#2a2a2d", 0.5)
    w = box((0, 16, 3), (40, 1, 12), 0.1); w.data.materials[0] = cmat("cwall", "#262a2e")
    for x, y, z, r, c in ((-6.0, 10.4, 0.5, 2.6, "#5e3a22"), (6.0, 10.4, 0.5, 2.6, "#3a3a40"), (0, 15.3, 4.9, 2.2, "#3a3a40"),
                          (-4.9, 6.6, 0.3, 1.3, "#3a3a40"), (5.2, 6.6, 0.0, 1.1, "#3a3a40")):
        g = gear((x, y, z), r, 0.3)
        for o in s.objects:
            if o.type == "MESH" and o.active_material and o.active_material.name == "g0.3":
                o.data.materials[0] = cmat("cgear" + c, c, 0.6)
    f = box((0, 15.2, 1.4), (4.6, 2.2, 3.4), 0.2); f.data.materials[0] = cmat("cbrick", "#4b2016", 0.9)
    m = box((0, 14.1, 0.3), (1.6, 0.1, 1.0), 1.0); m.data.materials[0] = cmat("cfire", "#ff7a2a", 0.5, 25)
    light("AREA", (0, 13.8, 0.4), 2600, 1.4, (math.radians(90), 0, 0)).data.color = (1.0, 0.45, 0.15)
    light("AREA", (0, 12.6, 0.05), 160, 4.0, (math.radians(-60), 0, 0)).data.color = (1.0, 0.5, 0.2)
    k = light("SPOT", (-1.5, -2.6, 7.9), 1700, 0.6, None, math.radians(48))
    k.rotation_euler = (Vector((0.2, 0.6, 0)) - k.location).to_track_quat("-Z", "Y").to_euler(); k.data.color = (0.55, 0.75, 0.73)
    g = light("POINT", (6.7, 4.65, 2.43), 14, 0.08); g.data.color = (0.1, 1.0, 0.1)
    sm = box((6.7, 4.8, 2.43), (0.2, 0.05, 0.2), 1.0); sm.data.materials[0] = cmat("cgreen", "#55ff55", 0.5, 8)
    for i, c in enumerate(("#ff5555", "#55ff55", "#ffff55", "#55ffff", "#ff55ff", "#5555ff")):
        a = 2 * math.pi * i / 6 + 0.3
        q = (-6.6 + 1.6 * math.cos(a), 7.4, 0.55 + 1.6 * math.sin(a))
        if q[2] > 0:
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.07, location=q)
            put(bpy.context.object, cmat("cpeg" + c, c, 0.5, 10))
    cores = ("#ffb000", "#ff8fc8", "#d8f4f0", "#ffe25a")
    for x, c in zip(STAGE_X, cores):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.22, depth=1.7, location=(x, 0, 0.85), vertices=16)
        put(bpy.context.object, cmat("cmark", "#2a2530", 0.6))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.1, location=(x, -0.2, 1.1))
        put(bpy.context.object, cmat("ccore" + c, c, 0.5, 10))
        L = light("POINT", (x, -0.35, 1.1), 40, 0.1)
        h = c.lstrip("#"); L.data.color = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    s.render.filepath = os.path.join(OUT, "colorkey_raw.png")
    bpy.ops.render.render(write_still=True)
    labels = {"furnace coals": (0, 14.0, 0.4), "userspace grate (key)": (-1.5, -2.6, 7.9), "semaphore": (6.7, 4.65, 2.43),
              "run-queue pegs": (-6.6, 7.4, 2.0), "creature cores": (STAGE_X[0], -0.3, 1.1)}
    out = {k: [round(v, 3) for v in (lambda p: (p.x, 1 - p.y))(world_to_camera_view(s, cam, Vector(q)))] for k, q in labels.items()}
    json.dump(out, open(os.path.join(OUT, "colorkey.json"), "w"), indent=1)


def main():
    if "--colorkey" in sys.argv:
        os.makedirs(OUT, exist_ok=True)
        colorkey()
        return
    os.makedirs(OUT, exist_ok=True)
    meta = {}
    for i, fn in enumerate(VARIANTS, 1):
        s = reset(); cam = camera(); fn(); cast()
        s.render.filepath = os.path.join(OUT, f"t{i:02d}.png")
        bpy.ops.render.render(write_still=True)
        lights = []
        for o in s.objects:
            if o.type == "LIGHT" and o.data.energy > 100:
                p = world_to_camera_view(s, cam, o.location)
                lights.append([round(p.x, 3), round(1 - p.y, 3)])
        meta[i] = {"name": NAMES[i - 1], "lights": lights}
        print("thumb", i, lights)
    json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
