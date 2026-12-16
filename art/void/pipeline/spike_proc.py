"""Round 8 spike: the procedural kit (proc.py) proven on one character before agents get it.

`reaper` is the lantern language's reaper exactly as its agent left it (loaded from lang_lantern.py, which is not
modified). `reaper__p` is the same character rebuilt by rules, driven by a draft personality:
sharp, still, sparse, regular, smooth. So: a few long spines in a regular crest (sparse, sharp, regular), a robe
that sags under its own weight (noise, low amplitude: smooth), a tattered alpha hem (the one ragged edge), pleats as
a normal map and value pattern, a glossy blade among matte cloth (roughness), and no new props.

Run: Blender -b --factory-startup --python blender/spike_proc.py -- r6
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *
import proc

# the lantern reaper and its helpers, without running lang_lantern's own build
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lang_lantern.py")).read()
src = "\n".join(l for l in src.splitlines() if not l.startswith("kit.run("))
lantern = {"__name__": "lantern_src", "__file__": "lang_lantern.py"}
exec(compile(src, "lang_lantern.py", "exec"), lantern)
reaper = lantern["reaper"]
ribs, xf = lantern["ribs"], lantern["xf"]


@kit.sides(8)
def reaper__p(m):
    # the robe: one lathe, more sides so the sag has somewhere to go; pleats carry the regularity
    robe_prof = rounded([(0.0, 0.17), (0.36, 0.17), (0.39, 0.26), (0.31, 0.52), (0.22, 0.82), (0.17, 1.0), (0.15, 1.1)],
                        1, closed=False)
    robe = m.lathe(ROBE, robe_prof, sides=20, name="robe")
    proc.displace(robe, amp=0.035, scale=1.6, seed=3, along="radial", keep_below=0.2)
    val, hgt = proc.pattern("pleats", count=1)
    proc.texture(robe, "robe-pleats", val, hgt, normal_strength=5.0, roughness=0.95, uv=(0.17, 1.1, 14))
    ribs(m, INK, robe_prof, [0.36, 0.62, 0.86])
    # the hem: the lantern's tendril feet stay (the language); a tattered alpha fringe hangs between them
    for k in range(7):
        a = R(12 + k * 360 / 7)
        sway = 0.06 if k % 2 else -0.05
        ca, sa = math.cos(a), math.sin(a)
        m.tube(ROBE, [(0.3 * ca, 0.3 * sa, 0.22), (0.37 * ca, 0.37 * sa, 0.11),
                      (0.39 * ca - sway * sa, 0.39 * sa + sway * ca, 0.04), (0.43 * ca, 0.43 * sa, 0.0)],
               [0.045, 0.04, 0.032, 0.026], sides=5, name=f"tendril{k}")
    proc.fringe(m, ROBE, ring_z=0.3, radius=0.372, height=0.24, teeth=11, seed=5, jitter=0.15, name="fringe")
    # the hood: as before, then a crest of spines down its back. Sparse (5), regular (low jitter), sharp (tip 0),
    # combed back toward +y so they read as one gesture, not fur
    hood_loc, hood_rot = (0, 0.02, 0.98), (-18, 0, 0)
    shade = rounded([(0.2, 0.06), (0.35, 0.0), (0.34, 0.08), (0.28, 0.28), (0.19, 0.46), (0.12, 0.56)], 1, closed=False)
    hood = m.lathe(ROBE, shade, loc=hood_loc, rot=hood_rot, sides=12, name="hood")
    ribs(m, INK, shade, [0.14, 0.3, 0.44], loc=hood_loc, rot=hood_rot)
    proc.scatter(m, INK, hood, count=5, length=0.34, radius=0.055, tip=0.15, jitter=0.05, size_noise=0.3, min_dist=0.11,
                 region=lambda p, n: n.y > 0.3 and p.z > 1.1 and abs(p.x) < 0.22, comb=(0, 0.55, 1), comb_mix=0.6, sink=0.6,
                 seed=4, name="crest")
    m.lathe(INK, [(0.11, 0.52), (0.15, 0.56), (0.155, 0.66), (0.13, 0.68), (0, 0.69)], loc=hood_loc, rot=hood_rot,
            name="cap")
    m.slab(INK, rounded([(-0.14, 0.0), (-0.12, 0.1), (0.0, 0.15), (0.12, 0.1), (0.14, 0.0)], 1), 0.025,
           loc=xf((0, -0.11, 0.56), hood_loc, hood_rot), rot=(90 + hood_rot[0] + 12, 0, 0), name="peak")
    bx, by, bz = xf((0.0, -0.15, 0.61), hood_loc, hood_rot)
    m.stick(AMBER, (bx, by - 0.5, bz), (0, 1, 0), 0.035, glow=True, name="badge")
    m.ball(HOLLOW, (0, -0.1, 1.04), 0.15, scale=(1.0, 0.75, 0.9), name="hollow")
    m.stick(YELLOW, (-0.06, -1, 1.07), (0, 1, 0), 0.028, glow=True, name="eyeL")
    m.stick(YELLOW, (0.055, -1, 1.06), (0, 1, 0), 0.028, glow=True, name="eyeR")
    hand = (0.43, -0.15, 0.8)
    m.tube(ROBE, [(0.12, -0.02, 0.96), (0.28, -0.1, 0.86), hand], [0.07, 0.06, 0.05], sides=6, name="armR")
    m.ball(BONE, hand, 0.05, sides=6, name="handR")
    m.tube(ROBE, [(-0.12, -0.04, 0.95), (-0.24, -0.12, 0.8), (-0.24, -0.16, 0.68)], [0.07, 0.06, 0.05], sides=6,
           name="armL")
    m.ball(BONE, (-0.24, -0.17, 0.66), 0.045, sides=6, name="handL")
    # the scythe: a still, straight shaft (no bend: "still"), the blade glossy against the matte robe
    m.tube(WOOD, [(0.43, -0.15, 0.04), (0.43, -0.15, 1.5), (0.41, -0.15, 1.74), (0.33, -0.15, 1.86)], 0.03,
           sides=6, node="scythe", name="shaft")
    blade = rounded([(0.36, 1.9), (0.15, 1.98), (-0.08, 1.93), (-0.26, 1.76), (-0.1, 1.82), (0.12, 1.83),
                     (0.36, 1.77)], 1)
    b = m.slab(STEEL, blade, 0.03, loc=(0, -0.15, 0), node="scythe", name="blade")
    gval, ghgt = proc.pattern("grain", size=64, scale=10.0, seed=2)
    bpy.ops.object.select_all(action="DESELECT"); b.select_set(True); bpy.context.view_layer.objects.active = b
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.cube_project(cube_size=1.0); bpy.ops.object.mode_set(mode="OBJECT")
    proc.texture(b, "blade-grain", 0.85 + 0.15 * gval, ghgt, normal_strength=2.0, roughness=0.22)
    m.tube(STEEL, [(-0.16, -0.15, 1.82), (-0.21, -0.2, 1.71), (-0.21, -0.24, 1.6)], [0.032, 0.03, 0.03], sides=5,
           node="scythe", name="illicium")
    m.ball(AMBER, (-0.21, -0.25, 1.54), 0.065, node="scythe", glow=True, name="lure")
    m.pivot("scythe", hand)


kit.run("spike", [reaper, reaper__p], sys.argv[sys.argv.index("--") + 1], title="Spike: procedural reaper")
