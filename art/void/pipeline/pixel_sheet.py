"""Pixelation side-by-side (owner, 2026-12-16, round 4 (8)): each world in its paired look at three pixel sizes, ink
lines drawn after the pixelation so they stay crisp.

    blender1.sh -b --factory-startup --python blender/pixel_sheet.py -- <world>
    -> env/worlds/pixel/<world>-base.png (no lines), <world>-lines.png (lines on white, when the look has lines)
Then `python3 -I blender/pixel_compose.py` makes the sheet.
"""
import importlib
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import worlds_kit as W  # noqa: E402

PAIR = {"userspace": "woodblock", "kernel": "brass", "blackhole": "brass-deep"}   # owner, 2026-12-16
world = sys.argv[sys.argv.index("--") + 1]
mod = importlib.import_module("world_" + world)
lang = PAIR[world]
out = os.path.join(W.ROOT, "env", "worlds", "pixel")

W.reset(960, 540)
mod.build()
if hasattr(mod, "hero_lensing"):
    mod.hero_lensing()
W.apply_language(lang)
W.camera(*mod.CAM, name="hero")
sc = bpy.context.scene
has_lines = bool(W.LANGS[lang].get("line"))
sc.render.use_freestyle = False
W.render(os.path.join(out, f"{world}-base.png"))
if has_lines:   # the same frame, every surface flat white, the sky white, only the ink left
    for m in bpy.data.materials:
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Color"].default_value = (1, 1, 1, 1)
        em.inputs["Strength"].default_value = 1.0
        nt.links.new(em.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (1, 1, 1, 1)
    bg.inputs[1].default_value = 1.0
    sc.view_settings.view_transform = "Standard"
    sc.render.use_freestyle = True
    W.render(os.path.join(out, f"{world}-lines.png"))
