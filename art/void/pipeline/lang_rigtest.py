"""Proof of blender/rig.py: a robed figure with a rigid staff and a cloth cape."""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh, bpy
import kit
import proc
from kit import *
import rig
from rig import Rig, Clip, Cloth


def cape_sheet(m, c, top_z, bottom_z, width, y, rows=10, cols=8, node="cape"):
    """A subdivided sheet hanging behind the body: cloth needs vertices to bend."""
    bm = bmesh.new()
    vs = [[bm.verts.new(((i / cols - 0.5) * width * (1 + 0.6 * j / rows), y + 0.02 * j / rows, top_z - (top_z - bottom_z) * j / rows))
           for i in range(cols + 1)] for j in range(rows + 1)]
    for j in range(rows):
        for i in range(cols):
            bm.faces.new((vs[j][i], vs[j][i + 1], vs[j + 1][i + 1], vs[j + 1][i]))
    o = m._obj(bm, f"{m.id}-cape")
    return m._done(o, c, node, smooth=True)


def reaper(m):
    robe = m.lathe(ROBE, rounded([(0.0, 0.0), (0.32, 0.0), (0.28, 0.5), (0.2, 1.1), (0.16, 1.3), (0.0, 1.32)], 1, closed=False), name="robe")
    proc.displace(robe, amp=0.03, scale=1.6, seed=3, along="radial", keep_below=0.2)
    val, hgt = proc.pattern("pleats", count=1)
    proc.texture(robe, "robe-pleats", val, hgt, normal_strength=5.0, roughness=0.95, uv=(0.0, 1.3, 14))
    m.ball(BONE, (0, -0.02, 1.45), 0.16, name="head")
    m.tube(ROBE, [(0.15, 0, 1.15), (0.3, -0.1, 0.95), (0.36, -0.14, 0.8)], [0.06, 0.05, 0.045], name="arm")
    m.tube(WOOD, [(0.38, -0.16, 0.05), (0.38, -0.16, 1.8)], 0.025, node="staff", name="staff")
    cape_sheet(m, ROBE, 1.26, 0.15, 0.5, 0.17)
    m.ball(ROBE, (0.0, -0.35, 0.6), 0.08, node="probe", name="probe")
    return Rig(
        bones=[("root", (0, 0, 0), (0, 0, 0.3), None), ("spine", (0, 0, 0.3), (0, 0, 1.0), "root"),
               ("chest", (0, 0, 1.0), (0, 0, 1.3), "spine"), ("head", (0, 0, 1.3), (0, 0, 1.6), "chest"),
               ("arm.R", (0.15, 0, 1.15), (0.36, -0.14, 0.8), "chest")],
        deform=["body"], rigid={"staff": "arm.R"},
        cloth={"cape": Cloth(pin="chest", pin_z=1.2, pin_fade=0.35, wind=(0, 1.5, 0), gust=3.0, air=2.0)},
        colliders={"probe": "root"}, carry=["arm.R"], fill_unweighted=True,
        clips={
            "idle": Clip(48, {"chest": [(1, (0, 0, 0)), (24, (3, 0, 0)), (48, (0, 0, 0))]}),
            "signature": Clip(36, {"root": [(1, (0, 0, 0)), (12, (0, 0, 0)), (16, (0, 70, 0)), (36, (0, 70, 0))],
                                   "arm.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (15, (-40, 0, 0)), (36, (-40, 0, 0))]}, loop=False),
            "react": Clip(24, {"head": [(1, (0, 0, 0)), (6, (0, 35, 0)), (24, (0, 0, 0))],
                               "spine": [(1, (0, 0, 0)), (5, (-8, 0, 0)), (24, (0, 0, 0))]}, loop=False),
        })


rig.main("rigtest", {"reaper": reaper})
