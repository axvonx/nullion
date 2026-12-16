"""Lantern creatures, round 8: the four residents rigged and animated.

The Void as a deep sea; every resident is a turned lantern with rib bands and one lit core. Motion is the
language's own: a deep-sea drift (a pulse, then a long glide that keeps settling), with the hanging parts (lure,
tongues, swatch, tail) lagging behind the joints that carry them, as in Jean Painlevé's underwater films.

Run: Blender -b --factory-startup --python blender/lang_lantern_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import kit
import proc
import rig
from kit import *
from rig import Rig, Cloth
from lantern_tools import (Keys, curtain, dens, knit, panels, prof_r, ribs, sheet, spines, uv_box, washi, xf)

R = math.radians


# ================================================================ the reaper
def reaper(m):
    """The lantern shade worn as a hood, tipped back over two lit eyes; a robe that frays into jellyfish tongues;
    the scythe an anglerfish's rod with the lure swinging off the blade's tip."""
    # the robe: one lathe with many rings so the spine can bend it; a slow sag (noise), pleats as a normal map
    robe_prof = dens(rounded([(0.0, 0.2), (0.33, 0.2), (0.35, 0.3), (0.3, 0.52), (0.22, 0.82), (0.17, 1.0),
                              (0.15, 1.1)], 1, closed=False), 22)
    robe = m.lathe(ROBE, robe_prof, sides=20, name="robe")
    proc.displace(robe, amp=0.03, scale=1.6, seed=3, along="radial", keep_below=0.25)
    val, hgt = proc.pattern("pleats", count=1)
    proc.texture(robe, "lantern-robe", val, hgt, normal_strength=5.0, roughness=0.95, uv=(0.2, 1.1, 14))
    ribs(m, INK, robe_prof, [0.7, 0.88], sides=20)
    # the fringe: a cloth curtain from the waist that tears into pointed tongues down to the floor (cloth)
    sk = curtain(m, ROBE, 0.6, 0.0, 0.335, 0.47, cols=36, rows=16, split=0.38, tongue=3, seed=7, cut_max=4,
                 taper=0.8, name="skirt", node="skirt")
    v2, h2 = proc.pattern("weave", size=256, count=80)
    proc.texture(sk, "lantern-skirt", 0.92 + 0.08 * v2, h2, normal_strength=0.8, roughness=0.97, uv=(0.0, 0.6, 3),
                 interp="Linear")
    # a short mantle down the back from under the hood: the same cloth, torn at its hem into three long tongues
    mn = curtain(m, ROBE, 0.97, 0.64, 0.17, 0.33, cols=12, rows=10, split=0.5, tongue=4, seed=3, cut_max=2,
                 taper=0.85, arc=(35, 145), name="mantle", node="mantle")
    proc.texture(mn, "lantern-mantle", 0.92 + 0.08 * v2, h2, normal_strength=0.8, roughness=0.97, uv=(0.64, 0.97, 1),
                 interp="Linear")
    # the hood: a ribbed lantern shade tipped back; a crest of conical spines of uneven length down its back
    hood_loc, hood_rot = (0, 0.02, 0.98), (-18, 0, 0)
    shade = dens(rounded([(0.2, 0.06), (0.35, 0.0), (0.34, 0.08), (0.28, 0.28), (0.19, 0.46), (0.12, 0.56)], 1,
                         closed=False), 12)
    hood = m.lathe(ROBE, shade, loc=hood_loc, rot=hood_rot, sides=16, node="hood", name="hood")
    hv, hh = washi(seed=2, ribs_n=0)
    proc.texture(hood, "lantern-hood", hv, hh, normal_strength=1.5, roughness=0.85,
                 uv=(min(v.co.z for v in hood.data.vertices), max(v.co.z for v in hood.data.vertices), 3))
    ribs(m, INK, shade, [0.14, 0.3, 0.44], loc=hood_loc, rot=hood_rot, node="hood", sides=16)
    proc.scatter(m, INK, hood, count=7, length=0.3, radius=0.05, tip=0.0, jitter=0.45, size_noise=0.6, min_dist=0.08,
                 region=lambda p, n: n.y > 0.25 and p.z > 1.08 and abs(p.x) < 0.26, comb=(0, 0.6, 1), comb_mix=0.55,
                 sink=0.6, sides=6, seed=11, node="hood", name="crest")
    m.lathe(INK, [(0.11, 0.52), (0.15, 0.56), (0.155, 0.66), (0.13, 0.68), (0, 0.69)], loc=hood_loc, rot=hood_rot,
            node="hood", name="cap")
    m.slab(INK, rounded([(-0.14, 0.0), (-0.12, 0.1), (0.0, 0.15), (0.12, 0.1), (0.14, 0.0)], 1), 0.025,
           loc=xf((0, -0.11, 0.56), hood_loc, hood_rot), rot=(90 + hood_rot[0] + 12, 0, 0), node="hood", name="peak")
    bx, by, bz = xf((0.0, -0.15, 0.61), hood_loc, hood_rot)
    m.stick(AMBER, (bx, by - 0.5, bz), (0, 1, 0), 0.035, glow=True, node="hood", name="badge")
    m.ball(HOLLOW, (0, -0.1, 1.04), 0.15, scale=(1.0, 0.75, 0.9), node="hood", name="hollow")
    m.stick(YELLOW, (-0.06, -1, 1.07), (0, 1, 0), 0.028, glow=True, node="hood", name="eyeL")
    m.stick(YELLOW, (0.055, -1, 1.06), (0, 1, 0), 0.028, glow=True, node="hood", name="eyeR")
    # arms: soft sleeves with loops at the elbow, bony hands
    shR, elR, hand = (0.12, -0.02, 0.96), (0.28, -0.1, 0.86), (0.43, -0.15, 0.8)
    shL, elL, handL = (-0.12, -0.04, 0.95), (-0.24, -0.12, 0.8), (-0.24, -0.16, 0.68)
    m.tube(ROBE, dens([shR, elR, hand], 9), [0.07 - 0.025 * k / 8 for k in range(9)], sides=8, name="armR")
    m.ball(BONE, hand, 0.05, sides=8, name="handR")
    m.tube(ROBE, dens([shL, elL, handL], 9), [0.07 - 0.025 * k / 8 for k in range(9)], sides=8, name="armL")
    m.ball(BONE, (-0.24, -0.17, 0.66), 0.045, sides=8, name="handL")
    # the scythe: shaft and blade ride the right hand; the blade is the only shine (low roughness, ground grain)
    m.tube(WOOD, [(0.43, -0.15, 0.04), (0.43, -0.15, 1.5), (0.41, -0.15, 1.74), (0.33, -0.15, 1.86)], 0.03,
           sides=6, node="scythe", name="shaft")
    blade = rounded([(0.36, 1.9), (0.15, 1.98), (-0.08, 1.93), (-0.26, 1.76), (-0.1, 1.82), (0.12, 1.83),
                     (0.36, 1.77)], 1)
    b = m.slab(STEEL, blade, 0.03, loc=(0, -0.15, 0), node="scythe", name="blade")
    uv_box(b)
    gval, ghgt = proc.pattern("grain", size=64, scale=10.0, seed=2)
    proc.texture(b, "lantern-blade", 0.85 + 0.15 * gval, ghgt, normal_strength=2.0, roughness=0.2)
    m.tube(STEEL, [(-0.16, -0.15, 1.82), (-0.21, -0.2, 1.71), (-0.21, -0.24, 1.6)], [0.032, 0.03, 0.03], sides=5,
           node="scythe", name="illicium")
    # the lure hangs on its own bone and swings
    m.tube(STEEL, [(-0.21, -0.24, 1.62), (-0.21, -0.245, 1.58)], 0.012, sides=5, node="lure", name="stalk")
    m.ball(AMBER, (-0.21, -0.25, 1.54), 0.065, node="lure", glow=True, name="lure")
    m.pivot("scythe", hand)

    bones = [("root", (0, 0, 0), (0, 0, 0.3), None),
             ("spine", (0, 0, 0.3), (0, 0, 0.72), "root"),
             ("chest", (0, 0, 0.72), (0, 0.005, 0.98), "spine"),
             ("head", (0, 0.01, 0.98), (0, 0.06, 1.42), "chest"),
             ("arm.R", shR, elR, "chest"), ("forearm.R", elR, hand, "arm.R"),
             ("arm.L", shL, elL, "chest"), ("forearm.L", elL, handL, "arm.L"),
             ("lure", (-0.21, -0.24, 1.62), (-0.21, -0.25, 1.5), "forearm.R")]
    K = Keys(bones)
    # idle: perfectly still but alive at the edges: a breath in the chest, the hood settles, the lure drifts
    idle = K.clip(96, {
        "chest": [(1, (0, 0, 0)), (48, (1.5, 0, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (40, (0, 0, 0)), (60, (2, 0, -3)), (96, (0, 0, 0))],
        "lure": [(1, (6, 4, 0)), (30, (-6, -2, 0)), (62, (5, -4, 0)), (96, (6, 4, 0))],
    })
    # signature: a long hold, one fast cut, hold again; the robe and lure keep moving after him
    sig = K.clip(84, {
        "chest": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-4, 0, 14)), (28, (10, 0, -16)), (30, (9, 0, -14)),
                  (60, (9, 0, -14)), (84, (0, 0, 0))],
        "spine": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-3, 0, 4)), (28, (6, 0, -6)), (60, (6, 0, -6)), (84, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (16, (0, 0, 0)), (22, (-6, 0, 10)), (28, (8, 0, -10)), (60, (8, 0, -10)),
                 (84, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-14, 0, 8)), (28, (12, 0, -10)), (30, (11, 0, -9)),
                  (60, (11, 0, -9)), (84, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-18, 0, 6)), (28, (34, 0, -8)), (30, (31, 0, -7)),
                      (60, (31, 0, -7)), (84, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-10, -10, 0)), (28, (14, 6, 0)), (60, (14, 6, 0)),
                  (84, (0, 0, 0))],
        "lure": [(1, (0, 0, 0)), (24, (20, 0, 10)), (29, (-40, 0, -10)), (36, (28, 0, 8)), (44, (-16, 0, 0)),
                 (54, (8, 0, 0)), (66, (-4, 0, 0)), (84, (0, 0, 0))],
    }, loop=False)
    # react: the hood snaps round to look at you, the lure jerks; then he lets it go, slowly
    react = K.clip(48, {
        "head": [(1, (0, 0, 0)), (4, (0, 0, 0)), (7, (-10, 0, -32)), (26, (-10, 0, -32)), (48, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (4, (0, 0, 0)), (7, (-5, 0, -10)), (26, (-5, 0, -10)), (48, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (-8, 0, 6)), (26, (-8, 0, 6)), (48, (0, 0, 0))],
        "lure": [(1, (0, 0, 0)), (6, (0, 0, 0)), (9, (-30, 0, 12)), (16, (22, 0, -8)), (24, (-12, 0, 4)),
                 (34, (6, 0, 0)), (48, (0, 0, 0))],
    }, loop=False)
    return Rig(bones=bones, deform=["body"],
               rigid={"hood": "head", "scythe": "forearm.R", "lure": "lure"}, carry=["lure"],
               # wool: heavy, damped, held at the waist and freer toward the tongues; no wind, the cut moves it
               cloth={"skirt": Cloth(pin="spine", pin_z=0.56, pin_fade=0.22, mass=0.4, stiffness=18.0, bending=2.0,
                                     air=3.0, step=2),
                      "mantle": Cloth(pin="chest", pin_z=0.93, pin_fade=0.12, mass=0.35, stiffness=18.0, bending=1.2,
                                      air=3.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ NaN
def nan(m):
    """A round chochin that never comes out round: lumpy, leaning, pilled knit that slips out of register, a
    halo of short blunt pills and a few long knitting needles stuck through her like a radiolarian's spines.
    Her lit core is the yarn ball at her feet; the swatch she is knitting hangs off the needles (cloth)."""
    DRESS, DEEP, YARN, LEAN = "#8a5fb8", "#5a3a80", "#a8327e", (0, 5, 0)
    m.lathe(DEEP, [(0.21, 0.0), (0.24, 0.02), (0.24, 0.09), (0.17, 0.11)], sides=16, node="foot", name="foot")
    body = dens(rounded([(0.14, 0.07), (0.3, 0.12), (0.42, 0.28), (0.45, 0.46), (0.4, 0.66), (0.27, 0.8),
                         (0.14, 0.86)], 1, closed=False), 20)
    lan = m.lathe(DRESS, body, sides=22, rot=LEAN, node="lantern", name="lantern")
    proc.displace(lan, amp=0.05, scale=2.4, seed=8, along="radial", keep_below=0.1)   # lumps: never a clean round
    kv, kh = knit(seed=3, cols=24, rows=36, drift=0.22)
    proc.texture(lan, "lantern-knit", 0.9 + 0.1 * kv, kh, normal_strength=1.5, roughness=1.0, uv=(0.07, 0.86, 4))
    for rb in ribs(m, DEEP, body, [0.24, 0.46, 0.66], rot=LEAN, sides=22, out=0.03, node="lantern"):
        proc.displace(rb, amp=0.05, scale=2.4, seed=8, along="radial")                   # the hoops ride the lumps
    # pills: short blunt cones all over the knit (bouba bristle: dense, erratic, round-tipped)
    for lo, hi, node, sd in ((0.16, 0.5, "pillsLow", 5), (0.5, 0.82, "pillsHigh", 6)):
        proc.scatter(m, VIOLET, lan, count=34, length=0.09, radius=0.03, tip=0.5, jitter=0.6, size_noise=0.6,
                     min_dist=0.07, sides=6, sink=0.5, seed=sd, region=lambda p, n, lo=lo, hi=hi: lo < p.z < hi,
                     node=node, name=node)
    m.lathe(DEEP, [(0.13, 0.82), (0.17, 0.84), (0.17, 0.9), (0.11, 0.92)], sides=16, node="collar", name="collar")
    # needles stuck through her: the Phaeodaria's spines, long, tapered to a point, uneven, each with its knob
    spines(m, STEEL, (0.02, 0.06, 0.5), 6, 0.95, 0.03, seed=4, jitter=0.35, tip=0.0, bend=0.06, sides=6,
           knob=0.04, knob_c=YARN, cone=lambda d: d.z > 0.0 and d.y > -0.12, min_angle=26, sink=0.0,
           node="pins", name="pin")
    # head: a small lantern under white hair, the bun off to one side, a hairpin through it
    head = dens(rounded([(0.08, 0.88), (0.16, 0.94), (0.185, 1.04), (0.165, 1.14), (0.08, 1.2), (0.0, 1.21)], 1,
                        closed=False), 10)
    m.lathe(SKIN, head, sides=12, node="head", name="head")
    hair = m.lathe(HAIR, rounded([(0.19, 1.06), (0.2, 1.13), (0.15, 1.22), (0.0, 1.26)], 1, closed=False),
                   loc=(0, 0.025, 0), sides=14, node="head", name="hair")
    proc.displace(hair, amp=0.02, scale=8, seed=2)
    bun = m.ball(HAIR, (0.07, 0.09, 1.3), 0.095, sides=10, node="head", name="bun")
    proc.displace(bun, amp=0.025, scale=9, seed=6)
    m.tube(VIOLET, [(-0.04, 0.1, 1.36), (0.2, 0.08, 1.26)], [0.026, 0.0], sides=6, node="head", name="hairpin")
    for s in (-1, 1):
        m.stick("#d8e4f0", (s * 0.065, -1, 1.03), (0, 1, 0), 0.045, scale=(1, 1, 0.3), node="head", name=f"lens{s}")
        m.stick(INK, (s * 0.065 + 0.012, -1, 1.03 + 0.008 * s), (0, 1, 0), 0.02, node="head", name=f"eye{s}")
    # arms, each to its own needle
    shR, elR, hR = (0.36, -0.1, 0.62), (0.34, -0.36, 0.56), (0.12, -0.5, 0.56)
    shL, elL, hL = (-0.36, -0.1, 0.62), (-0.34, -0.36, 0.56), (-0.12, -0.5, 0.56)
    for nm, pts in (("armR", (shR, elR, hR)), ("armL", (shL, elL, hL))):
        arm = m.tube(DRESS, dens(pts, 9), [0.065 - 0.015 * k / 8 for k in range(9)], sides=8, name=nm)
        uv_box(arm)        # sleeves knitted like the body, at about its stitch size
        av, ah = knit(seed=4, cols=40, rows=40, drift=0.22)
        proc.texture(arm, f"lantern-sleeve{nm}", 0.9 + 0.1 * av, ah, normal_strength=1.0, roughness=1.0)
    m.ball(SKIN, hR, 0.048, sides=8, name="handR")
    m.ball(SKIN, hL, 0.048, sides=8, name="handL")
    m.tube(STEEL, [(0.16, -0.5, 0.52), (0.12, -0.5, 0.56), (-0.4, -0.46, 1.0)], [0.03, 0.028, 0.0], sides=6,
           node="needleR", name="needleR")
    m.ball(YARN, (0.17, -0.5, 0.51), 0.035, sides=6, node="needleR", name="knobR")
    m.tube(STEEL, [(-0.16, -0.5, 0.5), (-0.12, -0.5, 0.56), (0.44, -0.47, 1.02)], [0.03, 0.028, 0.0], sides=6,
           node="needleL", name="needleL")
    m.ball(YARN, (-0.17, -0.5, 0.49), 0.035, sides=6, node="needleL", name="knobL")
    # the swatch hangs off the needles (cloth): heavy wool
    m.tube(PINK, [(0.1, -0.52, 0.55), (0.05, -0.58, 0.54), (-0.02, -0.6, 0.53)], 0.018, sides=5, node="needleR",
           name="caston")
    sw = sheet(m, PINK, [(-0.1, -0.6, 0.53), (0.1, -0.6, 0.53), (0.11, -0.63, 0.29), (-0.11, -0.63, 0.29)], 8, 10,
               node="swatch", name="swatch")
    sv, sh_ = knit(seed=9, cols=8, rows=10, drift=0.3)
    sw.data.uv_layers.new(name="UVMap")
    for poly in sw.data.polygons:
        for li in poly.loop_indices:
            co = sw.data.vertices[sw.data.loops[li].vertex_index].co
            sw.data.uv_layers[0].data[li].uv = ((co.x + 0.11) / 0.22, (co.z - 0.29) / 0.24)
    proc.texture(sw, "lantern-swatch", sv, sh_, normal_strength=5.0, roughness=1.0)
    # a knitted scarf from her collar down her back (cloth)
    sc = sheet(m, YARN, [(-0.06, 0.12, 0.89), (0.07, 0.12, 0.89), (0.09, 0.5, 0.66), (-0.05, 0.5, 0.66)], 5, 12,
               node="scarf", name="scarf")
    cv, ch = knit(seed=12, cols=5, rows=14, drift=0.35)
    sc.data.uv_layers.new(name="UVMap")
    for poly in sc.data.polygons:
        for li in poly.loop_indices:
            co = sc.data.vertices[sc.data.loops[li].vertex_index].co
            sc.data.uv_layers[0].data[li].uv = ((co.x + 0.06) / 0.15, (co.y - 0.12) / 0.38)
    proc.texture(sc, "lantern-scarf", cv, ch, normal_strength=2.0, roughness=1.0)
    # the lit core: the yarn ball at her side, wound with dark bands, the yarn running up to her left hand
    ball_c = (-0.5, -0.3, 0.2)
    yb = m.ball(PINK, ball_c, 0.2, glow=True, sides=14, node="yarn", name="yarnball")
    for i, rot in enumerate([(70, 20, 0), (-25, 55, 30), (10, -60, 80), (40, 80, 10), (-60, -30, 50), (85, -15, -40)]):
        m.lathe(YARN, [(0.17, -0.02), (0.21, -0.007), (0.21, 0.007), (0.17, 0.02)], loc=ball_c, rot=rot, sides=14,
                node="yarn", name=f"wind{i}")
    m.tube(YARN, dens([(-0.42, -0.42, 0.3), (-0.4, -0.5, 0.42), (-0.3, -0.54, 0.5), (-0.14, -0.51, 0.55)], 8),
           0.022, sides=5, name="yarn")

    bones = [("root", (0, 0, 0), (0, 0, 0.12), None),
             ("body", (0, 0, 0.12), (0, 0, 0.5), "root"),
             ("chest", (0, 0, 0.5), (0, 0, 0.86), "body"),
             ("head", (0, 0, 0.88), (0, 0.01, 1.28), "chest"),
             ("arm.R", shR, elR, "chest"), ("forearm.R", elR, hR, "arm.R"),
             ("arm.L", shL, elL, "chest"), ("forearm.L", elL, hL, "arm.L"),
             ("yarn", (-0.5, -0.3, 0.2), (-0.5, -0.3, 0.42), "root")]
    K = Keys(bones)
    clickR = [(1, (0, 0, 0)), (6, (10, 0, -4)), (9, (-4, 0, 2)), (17, (12, 0, -6)), (20, (0, 0, 0)), (29, (9, 0, -3)),
              (31, (11, 0, -5)), (40, (-3, 0, 0)), (47, (10, 0, -4)), (55, (0, 0, 0)), (63, (8, 0, -2)), (72, (0, 0, 0))]
    clickL = [(1, (8, 0, 3)), (8, (-4, 0, 0)), (13, (12, 0, 5)), (22, (-2, 0, 0)), (26, (10, 0, 4)), (36, (0, 0, 0)),
              (43, (12, 0, 4)), (50, (-3, 0, 0)), (58, (11, 0, 3)), (66, (2, 0, 0)), (72, (8, 0, 3))]
    idle = K.clip(72, {
        "forearm.R": clickR, "forearm.L": clickL,
        "head": [(1, (0, 0, 0)), (14, (4, 6, 5)), (17, (4, 7, 6)), (34, (-2, -5, -2)), (52, (3, 8, 7)), (55, (3, 6, 7)),
                 (72, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (20, (2, 3, 0)), (44, (0, -2, 2)), (72, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (36, (0, 2, 0)), (72, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (26, (0, 0, 0)), (31, (0, 0, 6)), (36, (0, 0, 0)), (72, (0, 0, 0))],
    })
    sig = K.clip(96, {
        "forearm.R": [(1, (0, 0, 0)), (6, (14, 0, -4)), (10, (-4, 0, 0)), (15, (14, 0, -4)), (19, (-4, 0, 0)),
                      (24, (14, 0, -4)), (34, (-24, 0, 14)), (64, (-20, 0, 12)), (70, (-6, 0, 4)), (96, (0, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (8, (14, 0, 4)), (12, (-4, 0, 0)), (17, (14, 0, 4)), (21, (-4, 0, 0)),
                      (24, (8, 0, 2)), (34, (-24, 0, -14)), (64, (-20, 0, -12)), (70, (-6, 0, -4)), (96, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (24, (4, 0, -4)), (33, (-36, 0, 34)), (64, (-33, 0, 32)), (72, (-6, 0, 4)),
                  (96, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (24, (4, 0, 4)), (35, (-36, 0, -34)), (64, (-33, 0, -32)), (72, (-6, 0, -4)),
                  (96, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (24, (3, 0, 0)), (34, (-5, 3, 0)), (64, (-4, 3, 0)), (72, (1, -1, 0)), (96, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (24, (1, 0, 0)), (34, (-2, 2, 0)), (64, (-2, 2, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (24, (6, 0, 0)), (36, (-8, 24, 12)), (64, (-6, 26, 14)), (66, (-3, 12, 6)),
                 (69, (-3, 15, 8)), (72, (0, 4, 0)), (75, (0, 6, 2)), (96, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (30, (0, 0, 0)), (40, (0, 20, 0)), (52, (0, -8, 0)), (60, (0, 4, 0)), (96, (0, 0, 0))],
    }, loop=False)
    react = K.clip(48, {
        "chest": [(1, (0, 0, 0)), (4, (-6, 0, 0)), (12, (-5, 0, 0)), (24, (2, 0, 0)), (34, (-1, 1, 0)), (48, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (4, (-2, 0, 0)), (16, (1, 0, 0)), (48, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (4, (-34, 0, 0)), (12, (-28, 0, 0)), (26, (6, 0, 0)), (34, (-4, 0, 0)), (40, (8, 0, -3)),
                      (48, (0, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (5, (-30, 0, 0)), (13, (-24, 0, 0)), (27, (6, 0, 0)), (36, (-3, 0, 0)), (48, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (4, (-6, 0, 20)), (10, (-6, 0, -16)), (15, (-4, 0, 12)), (22, (0, 6, -4)), (30, (0, 8, 2)),
                 (48, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (6, 0, 0)), (14, (-3, 0, 0)), (20, (0, 0, 0)), (48, (0, 0, 0))],
    }, loop=False)
    return Rig(bones=bones, deform=["body"],
               rigid={"head": "head", "pins": "body", "pillsLow": "body", "pillsHigh": "body", "lantern": "body",
                      "foot": "root", "collar": "chest", "needleR": "forearm.R", "needleL": "forearm.L", "yarn": "yarn"},
               carry=["yarn"],
               # heavy wool: damped, swings with her hands and settles; the scarf flops after her head and chest
               cloth={"swatch": Cloth(pin="forearm.R", pin_z=0.51, mass=0.5, stiffness=25.0, bending=2.0, air=3.0,
                                      collide_rigid=False, step=2),
                      "scarf": Cloth(pin="chest", pin_z=0.875, pin_fade=0.05, mass=0.45, stiffness=25.0, bending=1.5,
                                     air=3.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ the kernel bot
def bot(m):
    """A glass valve on seven pins: riveted panels on a grid, rib hoops, the green screen-face as its lit core and
    the old red light on the pinched tip. Wire arms, one raised: the one exception on the grid."""
    GLASS, tw = "#a9bdd6", 11.25
    base = [(0.22, 0.1), (0.3, 0.12), (0.31, 0.2), (0.3, 0.27), (0.25, 0.29)]
    m.lathe(BOTDARK, base, twist=tw, sides=16, node="base", name="base")
    # rivets on the base, an exact ring
    for k in range(16):
        a = R(k * 360 / 16 + tw)
        m.ball(STEEL, (0.312 * math.cos(a), 0.312 * math.sin(a), 0.2), 0.018, sides=6, node="base", name=f"rivet{k}")
    # the seven pins are its legs: tapered cones, a ring, one shorter (the worn one)
    for k in range(7):
        a = R(90 + k * 360 / 7 + 8)
        L = 0.0 if k != 3 else 0.02
        m.tube(STEEL, [(0.17 * math.cos(a), 0.17 * math.sin(a), 0.13), (0.2 * math.cos(a), 0.2 * math.sin(a), 0.06),
                       (0.21 * math.cos(a), 0.21 * math.sin(a), L)], [0.036, 0.026, 0.008], sides=6, smooth=False,
               node="base", name=f"pin{k}")
    glass = dens(rounded([(0.25, 0.26), (0.33, 0.32), (0.34, 0.6), (0.34, 1.02), (0.31, 1.18), (0.2, 1.3),
                          (0.05, 1.35)], 1, closed=False), 18)
    # the barrel carries the panel grid up to the top hoop; the dome above it is left plain
    top = 1.14
    barrel = [p for p in glass if p[1] < top] + [(prof_r(glass, top), top)]
    dome = [(prof_r(glass, top), top)] + [p for p in glass if p[1] > top]
    g = m.lathe(GLASS, barrel, twist=tw, sides=16, node="glass", name="glass")
    m.lathe(GLASS, dome, twist=tw, sides=16, node="glass", name="dome")
    pv, ph = panels(cols=8, rows=5, wear=0.6)      # 5 rows: the grooves fall under the hoops, not beside them
    proc.texture(g, "lantern-panels", pv, ph, normal_strength=4.0, roughness=0.35, uv=(0.26, top, 1))
    rz = [0.42, 0.62, 1.14]
    ribs(m, BOTDARK, glass, rz, twist=tw, sides=16, node="glass", out=0.025)
    for z in rz:   # rivets on every hoop, on the grid
        r = prof_r(glass, z) + 0.025
        for k in range(16):
            a = R(k * 360 / 16 + tw + 11.25)
            m.ball(STEEL, (r * math.cos(a), r * math.sin(a), z), 0.014, sides=6, node="glass", name=f"stud{z}-{k}")
    m.lathe(STEEL, [(0.06, 1.32), (0.035, 1.4), (0.05, 1.44), (0.03, 1.48)], sides=8, node="tip", name="tip")
    m.ball(RED, (0.0, 0.0, 1.52), 0.055, glow=True, sides=10, node="tip", name="light")
    m.slab(GREEN, rounded([(-0.19, 1.04), (0.19, 1.04), (0.19, 0.72), (-0.19, 0.72)], 2), 0.1, loc=(0, -0.285, 0),
           glow=True, node="glass", name="screen")
    # scanlines: a raised grid of thin bars over the screen
    for k in range(5):
        z = 0.75 + k * 0.065
        m.box(BOTDARK, (0, -0.338, z), (0.34, 0.008, 0.006), node="glass", name=f"scan{k}")
    m.box(INK, (-0.07, -0.342, 0.9), (0.05, 0.01, 0.05), node="glass", name="eyeL")
    m.box(INK, (0.07, -0.342, 0.9), (0.05, 0.01, 0.05), node="glass", name="eyeR")
    m.box(INK, (0, -0.342, 0.8), (0.1, 0.01, 0.015), node="glass", name="mouth")
    # arms: filament wires with an elbow loop each; the right one up (the exception)
    shR, elR, hR = (0.3, 0.0, 0.7), (0.47, -0.04, 0.64), (0.57, -0.09, 0.94)
    shL, elL, hL = (-0.3, 0.0, 0.7), (-0.46, -0.02, 0.58), (-0.5, -0.06, 0.42)
    m.tube(STEEL, dens([(0.26, 0.0, 0.71), shR, elR, hR], 12), 0.03, sides=6, node="arms", name="armR")
    m.tube(STEEL, dens([(-0.26, 0.0, 0.71), shL, elL, hL], 12), 0.03, sides=6, node="arms", name="armL")
    for nm, h, d in (("handR", hR, (0.0, -0.01, 0.05)), ("handL", hL, (0.0, 0.0, -0.05))):
        m.box(BOTDARK, tuple(a + b for a, b in zip(h, d)), (0.1, 0.07, 0.09), bevel=0.012, node="arms", name=nm)
    # punched paper tape fed out of a slot in its side: stiff paper cloth with alpha-cut holes on a grid
    tp = sheet(m, CREAM, [(-0.365, 0.05, 1.02), (-0.365, 0.13, 1.02), (-0.385, 0.13, 0.5), (-0.385, 0.05, 0.5)], 3, 16,
               node="tape", name="tape")
    m.box(BOTDARK, (-0.34, 0.09, 1.035), (0.06, 0.12, 0.04), node="glass", name="slot")
    import numpy as np
    yy, xx = np.mgrid[0:64, 0:16] / np.array([64, 16])[:, None, None]
    holes = (((xx * 3) % 1 - 0.5) ** 2 + ((yy * 24) % 1 - 0.5) ** 2) < 0.09
    holes &= np.random.default_rng(2).random((64, 16)) < 0.6          # the data: which holes are punched
    tp.data.uv_layers.new(name="UVMap")
    for poly in tp.data.polygons:
        for li in poly.loop_indices:
            co = tp.data.vertices[tp.data.loops[li].vertex_index].co
            tp.data.uv_layers[0].data[li].uv = ((co.y - 0.05) / 0.08, (co.z - 0.5) / 0.52)
    proc.texture(tp, "lantern-tape", np.full((64, 16), 0.95), alpha=(~holes).astype(float), roughness=0.8)
    bones = [("root", (0, 0, 0), (0, 0, 0.26), None),
             ("torso", (0, 0, 0.26), (0, 0, 1.3), "root"),
             ("tip", (0, 0, 1.3), (0, 0, 1.56), "torso"),
             ("arm.R", shR, elR, "torso"), ("forearm.R", elR, hR, "arm.R"),
             ("arm.L", shL, elL, "torso"), ("forearm.L", elL, hL, "arm.L")]
    K = Keys(bones)
    # idle: a metronome. The valve rocks on its base on an exact beat, the raised hand ticks with it
    idle = K.clip(48, {
        "torso": [(1, (0, -4, 0)), (25, (0, 4, 0)), (48, (0, -3.67, 0))],
        "tip": [(1, (0, 6, 0)), (25, (0, -6, 0)), (48, (0, 5.5, 0))],
        "forearm.R": [(1, (0, 0, -12)), (25, (0, 0, 12)), (48, (0, 0, -11))],
        "forearm.L": [(1, (0, 0, 0)), (48, (0, 0, 0))],
    }, interp="LINEAR")
    # signature: the same task, perfectly, three times: raise, tap the screen, back; the tip nods on each tap
    cyc = {"arm.R": [(0, (0, 0, 0)), (6, (0, 0, -36)), (12, (8, 0, -66)), (18, (0, 0, -36)), (24, (0, 0, 0))],
           "forearm.R": [(0, (0, 0, 0)), (6, (0, 0, -10)), (12, (14, 0, -18)), (18, (0, 0, -10)), (24, (0, 0, 0))],
           "torso": [(0, (0, 0, 0)), (6, (0, 0, 0)), (12, (4, 0, 0)), (18, (0, 0, 0)), (24, (0, 0, 0))],
           "tip": [(0, (0, 0, 0)), (10, (0, 0, 0)), (12, (-16, 0, 0)), (14, (0, 0, 0)), (24, (0, 0, 0))],
           "arm.L": [(0, (0, 0, 0)), (12, (0, 8, 0)), (24, (0, 0, 0))]}
    sig = K.clip(73, {b: [(1 + c * 24 + f, r) for c in range(3) for f, r in ks if not (c and f == 0)]
                      for b, ks in cyc.items()}, interp="LINEAR", loop=False)
    # react: halts. One snapped frame back, arms locked straight out, then it re-centres in exact equal steps
    react = K.clip(40, {
        "torso": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (-14, 0, 0)), (14, (-14, 0, 0)), (20, (-9, 0, 0)), (26, (-5, 0, 0)),
                  (32, (0, 0, 0)), (40, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (0, 30, 0)), (14, (0, 30, 0)), (32, (0, 0, 0)), (40, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (0, 0, 0)), (40, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (0, 54, 0)), (14, (0, 54, 0)), (32, (0, 0, 0)), (40, (0, 0, 0))],
        "tip": [(1, (0, 0, 0)), (4, (0, 0, 0)), (5, (0, 30, 0)), (14, (0, 30, 0)), (20, (0, 20, 0)), (26, (0, 10, 0)),
                (32, (0, 0, 0)), (40, (0, 0, 0))],
    }, interp="LINEAR", loop=False)
    return Rig(bones=bones, deform=["arms"], rigid={"base": "root", "glass": "torso", "tip": "tip"},
               # card stock: stiff, light, very damped; it only swings when the valve rocks
               cloth={"tape": Cloth(pin="torso", pin_z=0.99, mass=0.15, stiffness=40.0, bending=4.0, air=6.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react})


# ================================================================ COW
def cow(m):
    """An Akari dome on splayed wire legs, spotted washi, the bulb glowing underneath; the head a little lantern on
    its side, one ear perked and one drooping. A faint second shade sits just off the first: the copy, waiting."""
    SPOT, LEG, OV, GHOST = "#2a2530", "#3a3036", (0.86, 1.15), "#d6cbb0"
    shade = dens(rounded([(0.22, 0.5), (0.56, 0.47), (0.58, 0.53), (0.55, 0.68), (0.46, 0.86), (0.3, 0.98),
                          (0.13, 1.03)], 1, closed=False), 16)
    sh = m.lathe(CREAM, shade, oval=OV, sides=24, node="shade", name="shade")
    wv, wh = washi(seed=5, ribs_n=18, contrast=0.07, rib_h=0.25)
    proc.texture(sh, "lantern-washi", wv, wh, normal_strength=1.8, roughness=0.9, uv=(0.47, 1.03, 2))
    upper = [p for p in shade if p[1] >= 0.55]
    ribs(m, GHOST, upper, [0.62, 0.74, 0.86, 0.95], oval=OV, out=0.014, h=0.015, sides=24, node="shade")
    m.lathe(WOOD, [(0.1, 1.0), (0.14, 1.02), (0.14, 1.08), (0.11, 1.1)], oval=(1, 1.15), sides=12, node="shade",
            name="ring")
    m.lathe(YELLOW, rounded([(0.0, 0.28), (0.12, 0.31), (0.16, 0.4), (0.13, 0.5), (0.09, 0.53)], 1, closed=False),
            glow=True, sides=12, node="shade", name="bulb")
    # spots: blotches dropped on the paper, each a different size and stretch
    for i, (o, d, r, sc) in enumerate([((1, -0.1, 0.72), (-1, 0, 0), 0.16, (1, 1.4, 0.25)),
                                       ((-1, 0.25, 0.66), (1, 0, 0), 0.13, (1.3, 1, 0.25)),
                                       ((0.2, 0.3, 2), (0, 0, -1), 0.12, (1, 1.5, 0.25)),
                                       ((-1, -0.3, 0.8), (1, 0, 0), 0.09, (1, 1, 0.25)),
                                       ((0.25, 2, 0.75), (0, -1, 0), 0.11, (1.4, 1, 0.25)),
                                       ((-0.25, -0.1, 2), (0, 0, -1), 0.06, (1, 1, 0.25))]):
        m.stick(SPOT, o, d, r, scale=sc, sink=0.5, sides=10, node="shade", name=f"spot{i}")
    # the copy: the same shade a hair off, patches that don't line up; at rest it is the faint second outline
    # the copy: a touch smaller and set back, so at rest it only shows as a rim behind her, never on her front
    CO = (-0.02, 0.05, 0.0)
    cp = m.lathe(GHOST, [(r * 0.97, z) for r, z in shade], oval=OV, sides=24, loc=CO, node="copy", name="copy")
    proc.texture(cp, "lantern-copywashi", wv, wh, normal_strength=1.8, roughness=0.9,
                 uv=(0.47 + CO[2], 1.03 + CO[2], 2))
    hl0 = (CO[0], -0.48 + CO[1], 0.96 + CO[2])
    m.lathe(GHOST, rounded([(0.1, 0.0), (0.18, 0.06), (0.2, 0.17), (0.17, 0.27), (0.15, 0.3)], 1, closed=False),
            loc=hl0, rot=(90, 0, 0), oval=(1.15, 0.9), sides=16, node="copy", name="chead")
    m.lathe(GHOST, rounded([(0.12, 0.25), (0.14, 0.32), (0.12, 0.39), (0.06, 0.42), (0.0, 0.43)], 1, closed=False),
            loc=(hl0[0], hl0[1], hl0[2] - 0.05), rot=(90, 0, 0), oval=(1.3, 0.8), sides=14, node="copy", name="cmuzzle")
    for s_ in (-1, 1):
        m.tube(GHOST, [(s_ * 0.12 + CO[0], -0.6 + CO[1], 1.1 + CO[2]), (s_ * 0.2 + CO[0], -0.6 + CO[1], 1.17 + CO[2]),
                       (s_ * 0.25 + CO[0], -0.62 + CO[1], 1.3 + CO[2])], [0.05, 0.036, 0.012], sides=8, node="copy",
               name=f"chorn{s_}")
    for i, (o, d, r) in enumerate([((1, 0.05, 0.7), (-1, 0, 0), 0.14), ((-1, 0.1, 0.72), (1, 0, 0), 0.12),
                                   ((0.0, 0.4, 2), (0, 0, -1), 0.1)]):
        m.stick(SPOT, (o[0] + CO[0], o[1] + CO[1], o[2]), d, r, scale=(1.2, 1, 0.25), sink=0.5, sides=10, node="copy",
                name=f"cspot{i}")
    # wire legs, splayed like the lamp's, a knee loop each, little hooves
    legs = [(0.2, -0.3, 0.4, -0.46), (-0.2, -0.3, -0.38, -0.5), (0.2, 0.32, 0.36, 0.52), (-0.2, 0.3, -0.42, 0.48)]
    leg_bones = []
    for i, (x, y, fx, fy) in enumerate(legs):
        hip, knee, foot = (x, y, 0.56), ((x + fx) / 2, (y + fy) / 2, 0.28), (fx, fy, 0.06)
        m.tube(LEG, dens([hip, knee, foot], 10), [0.036 - 0.008 * k / 9 for k in range(10)], sides=6, name=f"leg{i}")
        m.lathe(SPOT, [(0.05, 0.0), (0.065, 0.03), (0.05, 0.09)], loc=(fx, fy, 0), sides=8, name=f"hoof{i}")
        leg_bones += [(f"thigh{i}", hip, knee, "root"), (f"shin{i}", knee, (fx, fy, 0.03), f"thigh{i}")]
    # head: a little lantern on its side, muzzle out
    hl, hr = (0, -0.48, 0.96), (90, 0, 0)
    head = m.lathe(CREAM, dens(rounded([(0.1, 0.0), (0.18, 0.06), (0.2, 0.17), (0.17, 0.27), (0.15, 0.3)], 1,
                                       closed=False), 9), loc=hl, rot=hr, oval=(1.15, 0.9), sides=16, node="head",
                   name="head")
    hv, hh = washi(seed=8, ribs_n=4, contrast=0.06)
    head.data.uv_layers.new(name="UVMap")
    for poly in head.data.polygons:
        for li in poly.loop_indices:
            co = head.data.vertices[head.data.loops[li].vertex_index].co
            head.data.uv_layers[0].data[li].uv = ((math.atan2(co.z - 0.96, co.x) / (2 * math.pi)) % 1, (-co.y - 0.48) / 0.3)
    proc.texture(head, "lantern-headwashi", hv, hh, normal_strength=1.5, roughness=0.9)
    m.lathe(BLUSH, rounded([(0.12, 0.25), (0.14, 0.32), (0.12, 0.39), (0.06, 0.42), (0.0, 0.43)], 1, closed=False),
            loc=(hl[0], hl[1], hl[2] - 0.05), rot=hr, oval=(1.3, 0.8), sides=14, node="head", name="muzzle")
    for s in (-1, 1):
        m.stick("#a8546a", (s * 0.06, -2, 0.9), (0, 1, 0), 0.025, scale=(1, 1, 0.4), node="head", name=f"nostril{s}")
        m.stick(INK, (s * 0.1, -2, 1.04), (0, 1, 0), 0.032, node="head", name=f"eye{s}")
        m.tube(BONE, [(s * 0.12, -0.6, 1.1), (s * 0.2, -0.6, 1.17), (s * 0.25, -0.62, 1.3)], [0.05, 0.036, 0.012],
               sides=8, node="head", name=f"horn{s}")
    m.stick(YELLOW, (2, -0.64, 1.0), (-1, 0, 0), 0.035, scale=(1, 1.2, 0.4), node="head", name="tag")
    # ears ride their own bones: one perked, one drooping
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=(0.15, -0.62, 1.04), rot=(0, 75, 0),
            oval=(1, 0.45), sides=8, node="earR", name="earR")
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=(-0.15, -0.62, 1.02), rot=(0, -120, 0),
            oval=(1, 0.45), sides=8, node="earL", name="earL")
    # tail: a soft rope with a tuft
    tail = [(0.0, 0.55, 0.74), (0.06, 0.76, 0.64), (0.12, 0.84, 0.4)]
    m.tube(CREAM, dens(tail, 9), [0.045 - 0.01 * k / 8 for k in range(9)], sides=6, name="tail")
    tuft = m.ball(SPOT, (0.12, 0.85, 0.35), 0.065, sides=8, node="tuft", name="tuft")
    proc.displace(tuft, amp=0.03, scale=12, seed=4)

    bones = [("root", (0, 0, 0), (0, 0, 0.3), None),
             ("body", (0, 0, 0.5), (0, 0, 1.0), "root"),
             ("neck", (0, -0.36, 0.9), (0, -0.6, 0.98), "body"),
             ("earR.b", (0.15, -0.62, 1.04), (0.32, -0.62, 1.08), "neck"),
             ("earL.b", (-0.15, -0.62, 1.02), (-0.3, -0.62, 0.92), "neck"),
             ("tail1", tail[0], tail[1], "body"), ("tail2", tail[1], (0.12, 0.85, 0.33), "tail1"),
             ("copy", (0, 0.04, 0.3), (0, 0.04, 0.7), "root")] + leg_bones
    K = Keys(bones)
    # idle: placid. A slow chew, the tail swinging long, the droopy ear flicks once
    idle = K.clip(120, {
        "neck": [(1, (0, 0, 0)), (20, (4, 0, 0)), (30, (2, 0, 0)), (40, (4, 0, 0)), (50, (2, 0, 0)), (60, (4, 0, 0)),
                 (90, (0, 0, 2)), (120, (0, 0, 0))],
        "tail1": [(1, (0, 0, 12)), (60, (0, 0, -12)), (120, (0, 0, 12))],
        "tail2": [(1, (0, 0, 4)), (20, (0, 0, 14)), (80, (0, 0, -14)), (120, (0, 0, 4))],
        "earL.b": [(1, (0, 0, 0)), (78, (0, 0, 0)), (82, (0, -25, 0)), (86, (0, 4, 0)), (92, (0, 0, 0)), (120, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (60, (-1, 0, 0)), (120, (0, 0, 0))],
    })
    # signature: nothing happens; then a slow lag and the copy slides out of her, a double exposure, and back
    sig = K.clip(132, {
        "copy": [("loc", 1, (0, 0, 0)), ("loc", 24, (0, 0, 0)), ("loc", 30, (0.06, 0.02, 0)), ("loc", 56, (0.62, 0.12, 0)),
                 ("loc", 62, (0.6, 0.11, 0)), ("loc", 92, (0.6, 0.11, 0)), ("loc", 124, (0, 0, 0)), ("loc", 132, (0, 0, 0))],
        "neck": [(1, (0, 0, 0)), (40, (0, 0, 0)), (60, (2, -4, 34)), (92, (2, -4, 34)), (120, (0, 0, 0)), (132, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (30, (0, 0, 0)), (44, (0, -3, 0)), (92, (0, -3, 0)), (124, (0, 0, 0)), (132, (0, 0, 0))],
        "earR.b": [(1, (0, 0, 0)), (52, (0, 0, 0)), (58, (0, 0, -20)), (92, (0, 0, -20)), (120, (0, 0, 0)), (132, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (60, (0, 0, 16)), (100, (0, 0, -10)), (132, (0, 0, 0))],
        "tail2": [(1, (0, 0, 0)), (70, (0, 0, 18)), (110, (0, 0, -12)), (132, (0, 0, 0))],
    }, loop=False)
    # react: a beat of nothing, then a slow look at you, the droopy ear lifts, one front hoof stamps, the tail flicks
    react = K.clip(72, {
        "neck": [(1, (0, 0, 0)), (10, (0, 0, 0)), (26, (-6, 0, 22)), (54, (-6, 0, 22)), (72, (0, 0, 0))],
        "earL.b": [(1, (0, 0, 0)), (14, (0, 0, 0)), (22, (0, 40, 0)), (54, (0, 36, 0)), (72, (0, 0, 0))],
        "thigh0": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-28, 0, 0)), (30, (2, 0, 0)), (34, (0, 0, 0)), (72, (0, 0, 0))],
        "shin0": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (40, 0, 0)), (30, (-2, 0, 0)), (34, (0, 0, 0)), (72, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (2, -2, 0)), (32, (-1, 1, 0)), (44, (0, 0, 0)), (72, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (12, (0, 0, 0)), (18, (-10, 0, 24)), (28, (0, 0, -10)), (44, (0, 0, 4)), (72, (0, 0, 0))],
        "tail2": [(1, (0, 0, 0)), (14, (0, 0, 0)), (21, (0, 0, 30)), (32, (0, 0, -14)), (48, (0, 0, 4)), (72, (0, 0, 0))],
    }, loop=False)
    return Rig(bones=bones, deform=["body"],
               carry=["copy"], rigid={"shade": "body", "copy": "copy", "head": "neck", "earR": "earR.b", "earL": "earL.b",
                      "tuft": "tail2"},
               clips={"idle": idle, "signature": sig, "react": react})


rig.main("lantern", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})
