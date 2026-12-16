"""Geode value thumbnails and colour key: the set generator (env_geode_gen.py) at low detail, one variant per
composition, rendered from the stage camera with the four creatures as glowing marks.

  Blender -b --factory-startup --python blender/env_geode_thumbs.py -- thumbs <tile_dir>
  Blender -b --factory-startup --python blender/env_geode_thumbs.py -- colorkey <n> <out.png>
Then python3 blender/env_geode_sheet.py assembles tiles into env/geode/thumbs.png (and labels the colour key).
"""
import json
import os
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import env_geode_gen as G  # noqa: E402

OFF = dict(valence_glow=0.0, conduction_glow=0.0)
VARIANTS = {
    1: ("geode dome; two strata of fluorescing points, terraces behind", {}),
    2: ("low roof of beams; brightest is the front pool", dict(
        shell=dict(rz=4.4), beams=dict(count=11, zmin=2.9), bands=dict(valence_glow=0.0, conduction_glow=5.0, conduction=3.6),
        fluorite=dict(glow=[(-3.2, -4.4, "blue")]))),
    3: ("deep gallery; one fluorite glow far back on axis", dict(
        shell=dict(rx=7.0, ry_back=16.0), floor=dict(rise_y=0.12), bands=dict(OFF),
        fluorite=dict(glow=[(0.4, 10.8, "blue")], glow_power=30.0), key=dict(power=0))),
    4: ("near wall left, terraces open to the right", dict(
        shell=dict(cx=3.5, rx=8.5), bands=dict(valence_glow=0.0),
        fluorite=dict(glow=[(7.5, 4.0, "violet"), (9.0, 1.0, "blue")], glow_power=14.0))),
    5: ("dark rock arch frames the corners", dict(frame=dict(arch=True, clusters=False))),
    6: ("roof shaft; cold light falls on the stage", dict(
        shell=dict(open_roof=(0.0, 2.0, 2.2)), bands=dict(OFF), fluorite=dict(glow=[]), key=dict(power=0), shaft=True)),
    7: ("steep amphitheatre of lit pools", dict(
        floor=dict(rise_y=0.42, rise_x=0.4, dry=0.1), bands=dict(valence_glow=0.0, conduction_glow=4.0),
        fluorite=dict(glow=[(-5.5, 4.5, "blue"), (5.0, 5.5, "blue"), (0.0, 6.5, "violet")]))),
    8: ("Naica beams low behind the cast, backlit", dict(
        beams=dict(count=9, zone="back", zmin=1.0), bands=dict(valence=1.4, valence_glow=16.0, conduction_glow=0.0))),
    9: ("side light: a fluorescing wall on the right", dict(
        bands=dict(OFF), fluorite=dict(glow=[(7.8, 2.0, "blue"), (8.4, -1.0, "blue"), (7.2, 5.0, "violet")], glow_power=16.0), key=dict(power=0))),
    10: ("near-black: the creatures are the only light", dict(bands=dict(OFF), fluorite=dict(glow=[]), key=dict(power=0))),
}
LIGHTS = {
    1: [("valence seam (violet)", (-1.5, 10, 2.5)), ("conduction band (blue)", (2.0, 9.5, 4.4)),
        ("fluorescing fluorite", (7.6, 3.6, 0.9)), ("fluorite (violet)", (-6.4, 3.6, 0.8)), ("creature cores (amber)", (-1.05, 0, 0.72))], 2: [("front pool glow", (-3.2, -4.4, 0.2))], 3: [("far fluorite", (0.4, 10.8, 1.2))],
    4: [("fluorite shelves", (8, 3, 1.5))], 5: [("bands", (0, 10, 2.1))], 6: [("roof shaft", (0, 2, 6))],
    7: [("pool rims", (0, 6, 1.6))], 8: [("backlit seam", (0, 8, 1.4))], 9: [("fluorite wall", (7.8, 2, 1.2))], 10: [],
}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    G.BOXES = None


def marks(scene, strength=60.0):
    m, nt, b = G._mat("mark")
    b.inputs["Base Color"].default_value = G.hexlin("#ffb000")
    b.inputs["Emission Color"].default_value = G.hexlin("#ffb000")
    b.inputs["Emission Strength"].default_value = strength
    for x, h in zip(G.STAGE_X, (1.9, 1.2, 1.6, 1.4)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.13, location=(x, 0, h * 0.6))
        bpy.context.object.data.materials.append(m)


def scene_for(n, detail, samples, res, value=True):
    reset()
    scene = bpy.context.scene
    over = VARIANTS[n][1]
    P = G.deep(G.DEFAULT, {k: v for k, v in over.items() if k != "shaft"})
    coll = bpy.data.collections.new("set"); scene.collection.children.link(coll)
    G.build(P, detail, coll, G.materials(P))
    marks(scene)
    G.fill(scene, P)
    if over.get("shaft"):
        l = bpy.data.objects.new("shaft", bpy.data.lights.new("shaft", "SPOT"))
        l.data.energy = 4000; l.data.spot_size = G.R(28); l.data.color = G.hexlin("#bfe6ff")[:3]
        l.location = (0, 2.0, 9.0); l.rotation_euler = (G.R(10), 0, 0)
        scene.collection.objects.link(l)
    G.stage_camera(scene)
    scene.camera = bpy.data.objects["stage"]
    G.cycles(scene, samples, res, gpu=False)
    if value:
        # value study: a flat grey fill so the big shapes read; the set's own lights stay on top
        scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.03, 0.03, 0.035, 1)
        scene.world.node_tree.nodes["Background"].inputs[1].default_value = 1.0
    return scene


def main():
    argv = sys.argv[sys.argv.index("--") + 1:]
    if argv[0] == "thumbs":
        out = argv[1]
        os.makedirs(out, exist_ok=True)
        meta = {}
        only = [int(a) for a in argv[2:]] or list(VARIANTS)
        for n in only:
            scene = scene_for(n, "low", 24, (480, 200))
            scene.render.filepath = os.path.join(out, f"t{n:02d}.png")
            bpy.ops.render.render(write_still=True)
            meta[n] = dict(label=VARIANTS[n][0], lights=[(name, G.project(p)[:2]) for name, p in LIGHTS[n]],
                           marks=[G.project((x, 0, 0.9))[:2] for x in G.STAGE_X])
        json.dump(meta, open(os.path.join(out, "meta.json"), "w"), indent=1)
    elif argv[0] == "colorkey":
        n, path = int(argv[1]), argv[2]
        scene = scene_for(n, "low", 96, (1440, 600), value=False)
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        json.dump(dict(label=VARIANTS[n][0], lights=[(name, G.project(p)[:2]) for name, p in LIGHTS[n]]),
                  open(path + ".json", "w"))
    else:
        raise SystemExit(f"unknown mode {argv[0]}")


main()
