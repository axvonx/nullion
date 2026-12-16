"""Build a world, export it for the viewer, render its hero still in design languages.

    blender1.sh -b --factory-startup --python blender/world_run.py -- <world> [export] [langs...|all]

    -> env/worlds/<world>/<world>.glb, env/worlds/<world>/<lang>.png
"""
import importlib
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import worlds_kit as W  # noqa: E402

args = sys.argv[sys.argv.index("--") + 1:]
assert args, "usage: -- <world> [export] [langs...|all]"
world = args[0]
mod = importlib.import_module("world_" + world)
langs = [a for a in args[1:] if a != "export"]
if langs == ["all"]:
    langs = list(W.LANGS)
unknown = [l for l in langs if l not in W.LANGS]
assert not unknown, f"unknown languages {unknown}"

W.reset(960, 540)
mod.build()
out = os.path.join(W.ROOT, "env", "worlds", world)
if "export" in args:
    W.apply_language("photo")
    W.export(os.path.join(out, f"{world}.glb"))
if hasattr(mod, "hero_lensing"):
    mod.hero_lensing()
cams = {"hero": mod.CAM, "close": getattr(mod, "CLOSE", None)}
cams.update(getattr(mod, "SHOTS", {}))   # a world's extra close-ups, e.g. the black hole's reef
for l in langs:
    W.apply_language(l)
    for shot, c in cams.items():
        if c is None:
            continue
        W.camera(*c, name=shot)
        W.render(os.path.join(out, f"{l}-{shot}.png"))
