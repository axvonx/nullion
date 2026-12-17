"""Round 10, "10 · WIP": the blended language. Lantern creatures (silhouette and form) printed like a screen print
(surface), with cloak's flowing cloth and acting and the forest spirits' aliveness, and more play of light.

- Form (lantern): turned paper and glass lantern bodies, rib bands, one lit core, a deep-sea drift.
- Surface (planes' Screen print): few flat inks per part, a shadow plate off-register, halftone tone, ink skips
  (wip_print.py).
- Flow and action (cloak): cloth that follows the acting (capes, hems, aprons, a saddle cloth), bold poses, a
  signature with anticipation, a fast action and a hold.
- Aliveness (spirits): breathing, small twitches, feelers and yarn ends that curl and uncurl, pods that open and
  close, lights that pulse.
- Light: the cores are declared lights (card.json); light travels (a spark climbs the reaper's shaft, a tick climbs
  the bot's post), opens (pods and flaps) and dims (eyes sink, shutters drop) inside the clips.

Run: Blender -b --factory-startup --python blender/lang_wip_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import bpy
import kit
import proc
import rig
from kit import *
from rig import Rig, Cloth
from lantern_tools import Keys, curtain, dens, prof_r, ribs, uv_box, xf
import cloak_tools
import wip_print as wp
import wip_debug

wip_debug.install()

R = math.radians

# inks shared by the cast (each part prints in one of these; the shadow plates are their own inks)
PLUM, PLUM_SH = "#3a2c4a", "#241a30"
LAMP, SPARK = "#f0a040", "#fff2b8"



# CC0 photographed materials under the inks (refs/textures/manifest.jsonl): tiled at each asset's real size
def WOOL():
    return wp.photo("polyhaven-caban", "Diffuse.jpg", "Displacement.jpg", 0.274, val=0.2, hgt=0.55)


def KNIT():
    return wp.photo("polyhaven-wool_boucle", "Diffuse.jpg", "Displacement.jpg", 0.35, val=0.2, hgt=0.6)


def WASHI():   # the asset gives no size: 0.3 m (guessed)
    return wp.photo("ambientcg-Paper001", "Paper001_1K-JPG_Color.jpg", "Paper001_1K-JPG_Displacement.jpg", 0.3,
                    val=0.16, hgt=0.5)


def DENIM():
    return wp.photo("polyhaven-denim_fabric", "Diffuse.jpg", "Displacement.jpg", 0.1, val=0.2, hgt=0.55)

def chain(m, c, pts, radii, *, node, name, sides=6, bead=None, bead_c=None):
    """A feeler or yarn end as rigid segments, one node per segment (each rides its own bone), joints hidden by a
    small ball so the chain stays in contact when it curls. Returns the segment node names."""
    nodes = []
    for k in range(len(pts) - 1):
        nd = f"{node}{k + 1}"
        m.tube(c, [pts[k], pts[k + 1]], [radii[k], radii[k + 1]], sides=sides, node=nd, name=f"{name}{k}")
        if k:
            m.ball(c, pts[k], radii[k] * 1.15, sides=6, node=nd, name=f"{name}j{k}")
        nodes.append(nd)
    if bead:
        m.ball(bead_c or c, pts[-1], bead, sides=8, node=nodes[-1], glow=True, name=f"{name}bead")
    return nodes


def glow_strengths(m, char):
    """Each declared light's glow part shines at 2.0 x its card intensity (kit's shared glow material is 2.0), so a
    faint light (the reaper's eyes, the cow's copy bulb) is faint in Blender and in the GLB, not as hot as a core."""
    import wip_card
    for L in wip_card.CHARACTERS[char]["lights"]:
        key = L["node"].split("_", 1)[1]
        if key not in m.nodes:
            raise SystemExit(f"{char}: light node {L['node']} was not built")
        mat = bpy.data.materials["MAT-glow"].copy(); mat.name = f"MAT-glow-{char}-{key}"
        em = next(n for n in mat.node_tree.nodes if n.type == "EMISSION")
        em.inputs["Strength"].default_value = 2.0 * L["intensity"]
        for o in m.nodes[key]:
            o.data.materials.clear(); o.data.materials.append(mat)


def seq(*pairs):
    return [(f, v) for f, v in pairs]


# ================================================================ the reaper
def reaper(m):
    """Thumb 8: the ribbed lantern shade worn as a hood, a band of it lit from inside; two eyes in the dark hollow;
    a long cape off a collar band, trailing behind to his left; a skirt torn into tongues; the scythe an anglerfish
    rod whose lure sits in a seed pod that opens. Two feelers curl off the cap like fiddleheads."""
    # robe: one lathe with many rings so the spine bends it; the shadow plate and a printed tone that darkens to
    # the hem and gathers under each rib, a few millimetres off register
    robe_prof = dens(rounded([(0.0, 0.2), (0.33, 0.2), (0.35, 0.3), (0.3, 0.52), (0.22, 0.82), (0.17, 1.0),
                              (0.15, 1.1)], 1, closed=False), 22)
    robe = m.lathe(PLUM, robe_prof, sides=20, name="robe")
    proc.displace(robe, amp=0.02, scale=1.6, seed=3, along="radial", keep_below=0.25)
    wp.plates(robe, PLUM_SH)
    wp.cyl_print(robe, "reaper-robe", h0=0.2, h1=1.1, radius=0.25, repeat=3, seed=1, photo=WOOL(),
                 shade=lambda U, H: np.maximum(wp.band_tone(H, [0.5, 0.68], 0.07, 0.6), np.clip((0.45 - H) / 0.4, 0, 0.5)))
    ribs(m, INK, robe_prof, [0.7, 0.88], sides=20)
    # the waist band: a rigid cast-on row the skirt hangs from, so the skirt's free rows start clear of the robe
    m.lathe(INK, [(0.27, 0.555), (0.35, 0.565), (0.35, 0.615), (0.27, 0.625)], sides=20, node="waist", name="waist")
    sk = curtain(m, PLUM, 0.6, 0.0, 0.34, 0.47, cols=36, rows=16, split=0.38, tongue=3, seed=7, cut_max=4,
                 taper=0.8, name="skirt", node="skirt")
    wp.cyl_print(sk, "reaper-skirt", h0=0.0, h1=0.6, radius=0.4, repeat=3, seed=2, photo=WOOL(),
                 shade=lambda U, H: np.clip((0.42 - H) / 0.42, 0, 1) * 0.75)
    # the collar band and the cape: a long single sheet off the band, trailing behind and to his left
    m.lathe(INK, [(0.16, 0.9), (0.25, 0.915), (0.26, 0.965), (0.17, 0.985)], sides=20, node="collar", name="collar")

    def cape_at(u, v, i, j):
        a = R(15 + 150 * u)                       # 15..165 degrees: the back half (+y)
        r = 0.255 + 0.5 * v ** 1.2
        z = 0.94 - 0.88 * v
        sweep = -0.34 * v ** 1.5                  # trails to his left
        return (r * math.cos(a) + sweep, r * math.sin(a) + 0.03 * v, z)
    cape = cloak_tools.sheet(m, PLUM, 16, 12, cape_at, node="cape", name="cape")
    wp.zones(cape, lambda c, n: PLUM_SH if c.x < -0.18 or c.z < 0.3 else None)    # the far side prints dark
    wp.sheet_print(cape, "reaper-cape", 1.6, 0.9, seed=3, photo=WOOL(),
                   shade=lambda U, V: np.clip(0.15 + 0.6 * (1 - V) ** 2 + 0.35 * np.abs(U - 0.5) ** 2, 0, 0.85))
    # the hood: a ribbed shade tipped back; one band of it lit from inside; a crest of uneven spines
    hood_loc, hood_rot = (0, 0.02, 0.98), (-18, 0, 0)
    shade = dens(rounded([(0.2, 0.06), (0.35, 0.0), (0.34, 0.08), (0.28, 0.28), (0.19, 0.46), (0.12, 0.56)], 1,
                         closed=False), 12)
    hood = m.lathe(PLUM, shade, loc=hood_loc, rot=hood_rot, sides=16, node="hood", name="hood")
    wp.plates(hood, PLUM_SH, cut=-0.15)
    hz = [v.co.z for v in hood.data.vertices]
    wp.cyl_print(hood, "reaper-hood", origin=(0, 0.02, 0), h0=min(hz), h1=max(hz), radius=0.28, repeat=2, seed=4, photo=WASHI(),
                 shade=lambda U, H: wp.band_tone(H, [0.13, 0.28, 0.42], 0.05, 0.7))
    ribs(m, INK, shade, [0.14, 0.3, 0.44], loc=hood_loc, rot=hood_rot, node="hood", sides=16)
    band = [(prof_r(shade, z) + 0.006, z) for z in np.linspace(0.185, 0.255, 4)]
    m.lathe(LAMP, band, loc=hood_loc, rot=hood_rot, sides=16, node="hood", glow=True, name="lampband")
    proc.scatter(m, INK, hood, count=6, length=0.28, radius=0.045, tip=0.0, jitter=0.45, size_noise=0.6, min_dist=0.08,
                 region=lambda p, n: n.y > 0.3 and p.z > 1.12 and abs(p.x) < 0.24, comb=(0, 0.6, 1), comb_mix=0.55,
                 sink=0.6, sides=6, seed=11, node="hood", name="crest")
    m.lathe(INK, [(0.11, 0.52), (0.15, 0.56), (0.155, 0.66), (0.13, 0.68), (0, 0.69)], loc=hood_loc, rot=hood_rot,
            node="hood", name="cap")
    m.slab(INK, rounded([(-0.14, 0.0), (-0.12, 0.1), (0.0, 0.15), (0.12, 0.1), (0.14, 0.0)], 1), 0.025,
           loc=xf((0, -0.12, 0.56), hood_loc, hood_rot), rot=(90 + hood_rot[0] + 12, 0, 0), node="hood", name="peak")
    m.ball(HOLLOW, (0, -0.1, 1.04), 0.15, scale=(1.0, 0.75, 0.9), node="hood", name="hollow")
    # the eyes ride their own bone: they sink back into the hollow when he is startled (the light dims)
    m.stick(YELLOW, (-0.06, -1, 1.07), (0, 1, 0), 0.03, glow=True, node="eyes", name="eyeL")
    m.stick(YELLOW, (0.055, -1, 1.06), (0, 1, 0), 0.03, glow=True, node="eyes", name="eyeR")
    m.ball(HOLLOW, (0, -0.15, 1.065), 0.05, scale=(1.4, 0.6, 0.6), node="eyes", name="socket")
    # feelers: two fiddleheads off the cap, each three rigid segments that curl, tipped with a lit bead
    top = xf((0, 0, 0.66), hood_loc, hood_rot)
    fL = [top, (top[0] - 0.05, top[1] + 0.02, top[2] + 0.1), (top[0] - 0.13, top[1] + 0.05, top[2] + 0.17),
          (top[0] - 0.22, top[1] + 0.06, top[2] + 0.15)]
    fR = [top, (top[0] + 0.05, top[1] + 0.03, top[2] + 0.08), (top[0] + 0.11, top[1] + 0.07, top[2] + 0.12),
          (top[0] + 0.17, top[1] + 0.09, top[2] + 0.07)]
    nL = chain(m, INK, fL, [0.022, 0.017, 0.012, 0.008], node="feelL", name="feelL", bead=0.022, bead_c=AMBER)
    nR = chain(m, INK, fR, [0.02, 0.015, 0.011, 0.007], node="feelR", name="feelR", bead=0.018, bead_c=AMBER)
    # arms: soft sleeves, bony hands
    shR, elR, hand = (0.12, -0.02, 0.96), (0.28, -0.1, 0.86), (0.43, -0.15, 0.8)
    shL, elL, handL = (-0.12, -0.04, 0.95), (-0.24, -0.12, 0.8), (-0.24, -0.16, 0.68)
    m.tube(PLUM, dens([shR, elR, hand], 9), [0.07 - 0.025 * k / 8 for k in range(9)], sides=8, name="armR")
    m.ball(BONE, hand, 0.05, sides=8, name="handR")
    m.tube(PLUM, dens([shL, elL, handL], 9), [0.07 - 0.025 * k / 8 for k in range(9)], sides=8, name="armL")
    m.ball(BONE, (-0.24, -0.17, 0.66), 0.045, sides=8, name="handL")
    # the scythe on the right hand; the blade the only shine
    m.tube(WOOD, [(0.43, -0.15, 0.04), (0.43, -0.15, 1.5), (0.41, -0.15, 1.74), (0.33, -0.15, 1.86)], 0.03,
           sides=6, node="scythe", name="shaft")
    blade = rounded([(0.36, 1.9), (0.15, 1.98), (-0.08, 1.93), (-0.26, 1.76), (-0.1, 1.82), (0.12, 1.83),
                     (0.36, 1.77)], 1)
    b = m.slab(STEEL, blade, 0.03, loc=(0, -0.15, 0), node="scythe", name="blade")
    wp.box_print(b, "reaper-blade", 0.5, seed=5, base=0.95, skip=0.03, rough=0.25,
                 shade=lambda U, V: np.clip((0.55 - V) * 0.9, 0, 0.5))
    m.tube(STEEL, [(-0.16, -0.15, 1.82), (-0.21, -0.2, 1.71), (-0.21, -0.24, 1.6)], [0.032, 0.03, 0.03], sides=5,
           node="scythe", name="illicium")
    # the lure in its seed pod: the lure swings on its bone, the two halves of the pod on their own hinges
    LC = (-0.21, -0.245, 1.5)
    m.tube(STEEL, [(-0.21, -0.24, 1.62), (-0.21, -0.245, 1.565)], 0.014, sides=5, node="lure", name="stalk")
    m.ball(AMBER, LC, 0.068, sides=12, node="lure", glow=True, name="lure")
    cup = [(0.0, 0.0), (0.055, 0.012), (0.08, 0.045), (0.086, 0.08), (0.077, 0.08), (0.071, 0.048), (0.05, 0.02),
           (0.0, 0.01)]
    m.lathe(INK, cup, loc=(LC[0] - 0.085, LC[1], LC[2]), rot=(0, 90, 0), sides=12, node="podL", name="podL")
    m.lathe(INK, cup, loc=(LC[0] + 0.085, LC[1], LC[2]), rot=(0, -90, 0), sides=12, node="podR", name="podR")
    m.ball(INK, (LC[0], LC[1], LC[2] + 0.07), 0.018, sides=6, node="lure", name="hinge")
    # the spark: hidden in the hand at rest; in the signature it climbs the shaft and the blade into the lure
    m.ball(SPARK, hand, 0.04, sides=8, node="spark", glow=True, name="spark")
    m.ball(BONE, hand, 0.012, sides=6, node="spark", name="sparkseed")
    m.pivot("scythe", hand)

    hinge = (LC[0], LC[1], LC[2] + 0.07)
    bones = [("root", (0, 0, 0), (0, 0, 0.3), None),
             ("spine", (0, 0, 0.3), (0, 0, 0.72), "root"),
             ("chest", (0, 0, 0.72), (0, 0.005, 0.98), "spine"),
             ("head", (0, 0.01, 0.98), (0, 0.06, 1.42), "chest"),
             ("eyes", (0, -0.12, 1.06), (0, -0.12, 1.16), "head"),
             ("arm.R", shR, elR, "chest"), ("forearm.R", elR, hand, "arm.R"),
             ("arm.L", shL, elL, "chest"), ("forearm.L", elL, handL, "arm.L"),
             ("spark", hand, (hand[0], hand[1], hand[2] + 0.08), "forearm.R"),
             ("lure", (-0.21, -0.24, 1.62), (-0.21, -0.245, 1.5), "forearm.R"),
             ("podL", hinge, (hinge[0] - 0.08, hinge[1], hinge[2] - 0.05), "lure"),
             ("podR", hinge, (hinge[0] + 0.08, hinge[1], hinge[2] - 0.05), "lure")]
    for side, pts in (("L", fL), ("R", fR)):
        for k in range(3):
            bones.append((f"feel{side}{k + 1}", pts[k], pts[k + 1], "head" if k == 0 else f"feel{side}{k}"))
    K = Keys(bones)
    carry = ["eyes", "spark", "lure", "podL", "podR"] + [f"feel{s}{k}" for s in "LR" for k in (1, 2, 3)]
    POD = 28   # the pod's resting half-open angle

    def pods(*fa):
        """pod keys from (frame, angle open) pairs: the halves swing up and out about the front-back axis"""
        return {"podL": [(f, (0, a, 0)) for f, a in fa], "podR": [(f, (0, -a, 0)) for f, a in fa]}

    def curl(side, fs):
        """feeler keys from (frame, curl) pairs: each segment turns a little more than the last (a fiddlehead)"""
        s = -1 if side == "L" else 1
        return {f"feel{side}{k}": [(f, (0, s * c * w, 0)) for f, c in fs] for k, w in ((1, 0.4), (2, 0.8), (3, 1.3))}

    # idle: perfectly still at the core; at the edges it lives: a breath, the feelers curl and uncurl out of
    # phase, the pod breathes open and shut, the lure drifts
    idle = K.clip(96, {
        "chest": [(1, (0, 0, 0)), (48, (1.5, 0, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (40, (0, 0, 0)), (60, (2, 0, -3)), (96, (0, 0, 0))],
        "lure": [(1, (6, 4, 0)), (30, (-6, -2, 0)), (62, (5, -4, 0)), (96, (6, 4, 0))],
        **pods((1, POD), (30, POD + 14), (60, POD - 6), (96, POD)),
        **curl("L", [(1, 0), (36, 14), (70, -6), (96, 0)]),
        **curl("R", [(1, 6), (24, -6), (58, 16), (96, 6)]),
    })
    # signature: hold; the wind-up (he leans back and lifts the scythe while the spark climbs the shaft and the
    # blade); the pod opens as it arrives and the lure flares; one fast cut; a long hold while cape, skirt and
    # feelers keep moving; the slow return
    climb = [(14, (0, 0, 0)), (18, (0, 0, 0.35)), (22, (0, 0, 0.75)), (25, (-0.02, 0, 0.94)), (27, (-0.1, 0, 1.06)),
             (29, (-0.28, 0, 1.17)), (31, (-0.51, 0, 1.13)), (33, (-0.63, -0.02, 0.98)), (35, (-0.64, -0.095, 0.74)),
             (36, (-0.64, -0.095, 0.7)), (37, (0, 0, 0))]
    sig = K.clip(100, {
        "chest": [(1, (0, 0, 0)), (12, (0, 0, 0)), (30, (-10, 0, 26)), (36, (-11, 0, 28)), (40, (12, 0, -12)),
                  (42, (11, 0, -10)), (70, (11, 0, -10)), (100, (0, 0, 0))],
        "spine": [(1, (0, 0, 0)), (12, (0, 0, 0)), (32, (-6, 0, 8)), (40, (7, 0, -4)), (70, (7, 0, -4)), (100, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (12, (0, 0, 0)), (30, (-6, 0, -14)), (39, (6, 0, 10)), (70, (6, 0, 10)),
                 (100, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (32, (-30, 0, 14)), (36, (-32, 0, 15)), (40, (14, 0, -10)),
                  (42, (13, 0, -9)), (70, (13, 0, -9)), (100, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (32, (-30, 0, 8)), (36, (-32, 0, 8)), (40, (40, 0, -8)),
                      (42, (37, 0, -7)), (70, (37, 0, -7)), (100, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (12, (0, 0, 0)), (34, (-16, -14, 0)), (40, (16, 8, 0)), (70, (16, 8, 0)),
                  (100, (0, 0, 0))],
        "lure": [(1, (0, 0, 0)), (30, (18, 0, 10)), (41, (-40, 0, -10)), (48, (28, 0, 8)), (56, (-16, 0, 0)),
                 (66, (8, 0, 0)), (78, (-4, 0, 0)), (100, (0, 0, 0))],
        "spark": [("loc", f, v) for f, v in climb],
        **pods((1, POD), (30, POD), (36, 95), (40, 100), (70, 92), (90, POD), (100, POD)),
        **curl("L", [(1, 0), (12, 0), (30, -10), (41, 30), (48, -12), (58, 8), (72, 0), (100, 0)]),
        **curl("R", [(1, 0), (12, 0), (30, -12), (41, 34), (49, -10), (60, 6), (74, 0), (100, 0)]),
    }, loop=False)
    # react: the eyes sink into the hollow and the pod snaps shut (the light goes in); the hood snaps round to
    # look at you, the feelers recoil; then, slowly, the eyes come back and the pod reopens
    react = K.clip(60, {
        "head": [(1, (0, 0, 0)), (4, (0, 0, 0)), (7, (-10, 0, -32)), (30, (-10, 0, -32)), (60, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (4, (0, 0, 0)), (7, (-5, 0, -10)), (30, (-5, 0, -10)), (60, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (-8, 0, 6)), (30, (-8, 0, 6)), (60, (0, 0, 0))],
        "eyes": [("loc", 1, (0, 0, 0)), ("loc", 4, (0, 0, 0)), ("loc", 6, (0, 0.07, 0)), ("loc", 34, (0, 0.07, 0)),
                 ("loc", 52, (0, 0, 0)), ("loc", 60, (0, 0, 0))],
        "lure": [(1, (0, 0, 0)), (6, (0, 0, 0)), (9, (-30, 0, 12)), (16, (22, 0, -8)), (24, (-12, 0, 4)),
                 (34, (6, 0, 0)), (60, (0, 0, 0))],
        **pods((1, POD), (4, POD), (6, 0), (36, 0), (56, POD), (60, POD)),
        **curl("L", [(1, 0), (4, 0), (7, 40), (34, 36), (56, 0), (60, 0)]),
        **curl("R", [(1, 0), (5, 0), (8, 42), (34, 38), (57, 0), (60, 0)]),
    }, loop=False)
    rigid = {"hood": "head", "eyes": "eyes", "scythe": "forearm.R", "lure": "lure", "podL": "podL", "podR": "podR",
             "spark": "spark", "waist": "spine", "collar": "chest"}
    rigid.update({n: n for n in nL + nR})
    glow_strengths(m, "reaper")
    return Rig(bones=bones, deform=["body"], rigid=rigid, carry=carry,
               # wool skirt: heavy and damped, held at the band and freer toward the tongues; the cape a lighter
               # wool off the collar band, a breath of air so it hangs and sways, and the cut swings it
               cloth={"skirt": Cloth(pin="spine", pin_z=0.57, pin_fade=0.2, mass=0.4, stiffness=20.0, bending=4.0,
                                     air=3.0, step=2),
                      "cape": Cloth(pin="chest", pin_z=0.9, pin_fade=0.12, mass=0.3, stiffness=16.0, bending=1.0,
                                    air=1.6, wind=(-0.4, 0.6, 0.0), gust=2.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react}, rubber=0.8)


# ================================================================ NaN
def knit_key(cols, row_h, drift, seed, width=0.13):
    """A printed stocking stitch: one chevron line per stitch, each row slipping a little further out of register
    (a random walk), so the pattern never quite adds up. Returns key(U, H) for the printers."""
    rnd = np.random.default_rng(seed)
    walk = np.cumsum(rnd.normal(0.0, drift, 4096))

    def key(U, H):
        r = np.floor(H / row_h).astype(int)
        cx = (U * cols + walk[r % 4096]) % 1.0
        cy = (H / row_h) % 1.0
        return np.abs(cy - np.abs(2 * cx - 1)) < width
    return key


def nan(m):
    """Thumb 7: a round chochin that never comes out round, printed knit slipping out of register, needles through
    her like a radiolarian's spines; the swatch she knits hangs to the floor like an apron; a window in her belly
    where the light shows through the knit, under a flap that opens and shuts; the yarn-ball core at her side;
    three yarn ends curl off her bun."""
    DRESS, DRESS_SH, DEEP, YARN, LEAN = "#8a5fb8", "#5f3f8a", "#5a3a80", "#a8327e", (0, 5, 0)
    m.lathe(DEEP, [(0.21, 0.0), (0.24, 0.02), (0.24, 0.09), (0.17, 0.11)], sides=16, node="foot", name="foot")
    body = dens(rounded([(0.14, 0.07), (0.3, 0.12), (0.42, 0.28), (0.45, 0.46), (0.4, 0.66), (0.27, 0.8),
                         (0.14, 0.86)], 1, closed=False), 20)
    lan = m.lathe(DRESS, body, sides=22, rot=LEAN, node="lantern", name="lantern")
    proc.displace(lan, amp=0.05, scale=2.4, seed=8, along="radial", keep_below=0.1)   # lumps: never a clean round
    wp.plates(lan, DRESS_SH, cut=-0.1)
    wp.cyl_print(lan, "nan-knit", h0=0.07, h1=0.86, radius=0.4, repeat=2, seed=6, reg=(0.006, 0.004), dot=0.76,
                 key=knit_key(56, 0.017, 0.09, 3), photo=KNIT(),
                 shade=lambda U, H: np.maximum(wp.band_tone(H, [0.17, 0.39, 0.59], 0.06, 0.55),
                                               wp.glow_tone(H, 0.3, 0.25, 0.0, 0.45)))
    for rb in ribs(m, DEEP, body, [0.24, 0.46, 0.66], rot=LEAN, sides=22, out=0.03, node="lantern"):
        proc.displace(rb, amp=0.05, scale=2.4, seed=8, along="radial")                   # the hoops ride the lumps
    # the window: a patch of thin knit lit from inside, a hair off the middle; a knitted flap hinged above it
    WX = 0.21
    win = m.stick(LAMP, (WX, -1, 0.35), (0, 1, 0), 0.085, scale=(1.15, 0.9, 0.18), node="lantern", glow=True,
                  name="window")
    wy = min(v.co.y for v in win.data.vertices)
    flap = m.stick(DRESS, (WX, -1, 0.35), (0, 1, 0), 0.112, scale=(1.3, 1.05, 0.28), node="flap", name="flap")
    wp.box_print(flap, "nan-flap", 0.3, seed=9, shade=lambda U, V: 0.0 * U)
    m.ball(DEEP, (WX, wy + 0.014, 0.452), 0.026, sides=6, node="flap", name="flaphinge")
    for lo, hi, node, sd in ((0.16, 0.5, "pillsLow", 5), (0.5, 0.82, "pillsHigh", 6)):
        proc.scatter(m, VIOLET, lan, count=26, length=0.09, radius=0.03, tip=0.5, jitter=0.6, size_noise=0.6,
                     min_dist=0.08, sides=6, sink=0.5, seed=sd,
                     region=lambda p, n, lo=lo, hi=hi: lo < p.z < hi and not (abs(p.x - 0.21) < 0.17 and p.y < -0.15 and 0.22 < p.z < 0.5),
                     node=node, name=node)
    m.lathe(DEEP, [(0.13, 0.82), (0.17, 0.84), (0.17, 0.9), (0.11, 0.92)], sides=16, node="collar", name="collar")
    from lantern_tools import spines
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
    # three yarn ends sprout off the bun and curl like fiddleheads
    curls = {"cA": [(0.05, 0.11, 1.37), (0.01, 0.15, 1.45), (-0.04, 0.18, 1.5), (-0.1, 0.2, 1.5), (-0.13, 0.2, 1.45)],
             "cB": [(0.12, 0.1, 1.37), (0.17, 0.13, 1.43), (0.23, 0.15, 1.45), (0.27, 0.15, 1.41), (0.27, 0.14, 1.36)],
             "cC": [(0.08, 0.16, 1.35), (0.09, 0.23, 1.39), (0.1, 0.29, 1.38), (0.11, 0.32, 1.33), (0.09, 0.31, 1.29)]}
    cnodes = []
    for nm, pts in curls.items():
        cnodes += chain(m, YARN, pts, [0.021, 0.019, 0.017, 0.014, 0.011], node=nm, name=nm, sides=8)
    # arms, each to its own needle
    shR, elR, hR = (0.36, -0.1, 0.62), (0.34, -0.36, 0.56), (0.12, -0.5, 0.56)
    shL, elL, hL = (-0.36, -0.1, 0.62), (-0.34, -0.36, 0.56), (-0.12, -0.5, 0.56)
    for nm, pts in (("armR", (shR, elR, hR)), ("armL", (shL, elL, hL))):
        arm = m.tube(DRESS, dens(pts, 9), [0.065 - 0.015 * k / 8 for k in range(9)], sides=8, name=nm)
        wp.plates(arm, DRESS_SH, cut=-0.2)
        wp.box_print(arm, f"nan-{nm}", 0.4, seed=7, shade=lambda U, V: 0.0 * U)   # plate only: the arms separate
    m.ball(SKIN, hR, 0.048, sides=8, name="handR")
    m.ball(SKIN, hL, 0.048, sides=8, name="handL")
    m.tube(STEEL, [(0.16, -0.5, 0.52), (0.12, -0.5, 0.56), (-0.4, -0.46, 1.0)], [0.03, 0.028, 0.0], sides=6,
           node="needleR", name="needleR")
    m.ball(YARN, (0.17, -0.5, 0.51), 0.035, sides=6, node="needleR", name="knobR")
    m.tube(STEEL, [(-0.16, -0.5, 0.5), (-0.12, -0.5, 0.56), (0.44, -0.47, 1.02)], [0.03, 0.028, 0.0], sides=6,
           node="needleL", name="needleL")
    m.ball(YARN, (-0.17, -0.5, 0.49), 0.035, sides=6, node="needleL", name="knobL")
    # the cast-on row rides the right needle; the swatch hangs from it nearly to the floor (cloth), an apron
    m.tube(PINK, [(0.12, -0.52, 0.55), (0.04, -0.6, 0.535), (-0.12, -0.6, 0.53)], 0.018, sides=5, node="needleR",
           name="caston")

    def apron(u, v, i, j):
        return (-0.11 + 0.22 * u + 0.03 * (u - 0.5) * v, -0.6 - 0.07 * v, 0.53 - 0.44 * v)
    sw = cloak_tools.sheet(m, PINK, 14, 8, apron, node="swatch", name="swatch")
    wp.sheet_print(sw, "nan-swatch", 0.24, 0.44, seed=10, photo=KNIT(), reg=(0.008, 0.005), key=knit_key(9, 0.028, 0.12, 9, 0.16),
                   shade=lambda U, V: np.clip(0.35 * (1 - V) + 0.2 * np.abs(U - 0.5), 0, 0.6))
    # a knitted scarf from her collar down her back (cloth), off its own knot
    m.ball(YARN, (0.0, 0.13, 0.9), 0.045, sides=8, node="collar", name="knot")

    def scarf(u, v, i, j):
        return (-0.06 + 0.13 * u + 0.05 * v, 0.17 + 0.3 * v, 0.88 - 0.25 * v - 0.05 * u * v)
    sc = cloak_tools.sheet(m, YARN, 12, 5, scarf, node="scarf", name="scarf")
    wp.sheet_print(sc, "nan-scarf", 0.15, 0.4, seed=11, photo=KNIT(), reg=(-0.006, 0.004), key=knit_key(6, 0.03, 0.15, 12, 0.16),
                   shade=lambda U, V: np.clip(0.4 * (1 - V), 0, 0.5))
    # the lit core: the yarn ball at her side, wound with dark bands, the yarn running up to her left hand
    ball_c = (-0.5, -0.3, 0.2)
    m.ball(PINK, ball_c, 0.2, glow=True, sides=14, node="yarn", name="yarnball")
    for i, rot in enumerate([(70, 20, 0), (-25, 55, 30), (10, -60, 80), (40, 80, 10), (-60, -30, 50), (85, -15, -40)]):
        m.lathe(YARN, [(0.17, -0.02), (0.21, -0.007), (0.21, 0.007), (0.17, 0.02)], loc=ball_c, rot=rot, sides=14,
                node="yarn", name=f"wind{i}")
    ypath = [(-0.42, -0.42, 0.3), (-0.4, -0.5, 0.42), (-0.3, -0.54, 0.5), (-0.14, -0.51, 0.55)]
    m.tube(YARN, dens(ypath, 8), 0.022, sides=5, name="yarn")
    # the spark: hidden in the ball; in the signature it runs up the yarn into her hands
    sp0 = (-0.44, -0.39, 0.27)
    m.ball(SPARK, sp0, 0.03, sides=8, node="spark", glow=True, name="spark")
    m.ball(PINK, sp0, 0.015, sides=6, node="spark", name="sparkseed")

    hinge = (WX, wy + 0.014, 0.452)
    bones = [("root", (0, 0, 0), (0, 0, 0.12), None),
             ("body", (0, 0, 0.12), (0, 0, 0.5), "root"),
             ("chest", (0, 0, 0.5), (0, 0, 0.86), "body"),
             ("head", (0, 0, 0.88), (0, 0.01, 1.28), "chest"),
             ("arm.R", shR, elR, "chest"), ("forearm.R", elR, hR, "arm.R"),
             ("arm.L", shL, elL, "chest"), ("forearm.L", elL, hL, "arm.L"),
             ("yarn", (-0.5, -0.3, 0.2), (-0.5, -0.3, 0.42), "root"),
             ("spark", sp0, (sp0[0], sp0[1], sp0[2] + 0.1), "root"),
             ("flap", hinge, (hinge[0], hinge[1] - 0.02, hinge[2] - 0.09), "body")]
    for nm, pts in curls.items():
        for k in range(4):
            bones.append((f"{nm}{k + 1}", pts[k], pts[k + 1], "head" if k == 0 else f"{nm}{k}"))
    K = Keys(bones)

    def curl(nm, fs, axis=(1, 0, 0)):
        return {f"{nm}{k}": [(f, tuple(a * c * w for a in axis)) for f, c in fs]
                for k, w in ((1, 0.3), (2, 0.6), (3, 0.9), (4, 1.2))}

    def flapk(*fa):
        return {"flap": [(f, (-a, 0, 0)) for f, a in fa]}     # open = the flap's free edge lifts out and up

    clickR = [(1, (0, 0, 0)), (6, (10, 0, -4)), (9, (-4, 0, 2)), (17, (12, 0, -6)), (20, (0, 0, 0)), (29, (9, 0, -3)),
              (31, (11, 0, -5)), (40, (-3, 0, 0)), (47, (10, 0, -4)), (55, (0, 0, 0)), (63, (8, 0, -2)), (72, (0, 0, 0))]
    clickL = [(1, (8, 0, 3)), (8, (-4, 0, 0)), (13, (12, 0, 5)), (22, (-2, 0, 0)), (26, (10, 0, 4)), (36, (0, 0, 0)),
              (43, (12, 0, 4)), (50, (-3, 0, 0)), (58, (11, 0, 3)), (66, (2, 0, 0)), (72, (8, 0, 3))]
    # idle: never at rest. The needles click on uneven beats, the head tics, the flap breathes open and shut a
    # little out of step with her, the yarn ends curl and catch
    idle = K.clip(72, {
        "forearm.R": clickR, "forearm.L": clickL,
        "head": [(1, (0, 0, 0)), (14, (4, 6, 5)), (17, (4, 7, 6)), (34, (-2, -5, -2)), (52, (3, 8, 7)), (55, (3, 6, 7)),
                 (72, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (20, (2, 3, 0)), (44, (0, -2, 2)), (72, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (36, (0, 2, 0)), (72, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (26, (0, 0, 0)), (31, (0, 0, 6)), (36, (0, 0, 0)), (72, (0, 0, 0))],
        **flapk((1, 40), (20, 52), (23, 46), (44, 30), (60, 50), (72, 40)),
        **curl("cA", [(1, 0), (18, 22), (21, 18), (44, -8), (72, 0)]),
        **curl("cB", [(1, 8), (28, -14), (31, -10), (58, 18), (72, 8)], (0, 1, 0)),
        **curl("cC", [(1, -6), (24, 14), (50, -16), (53, -12), (72, -6)]),
    })
    # signature: she spreads. Faster double clicks; the spark runs up the yarn from the ball into her hands; she
    # flings her arms wide, the flap swings fully open and the light shows; a stutter, then she comes back to it
    run = [(16, (0, 0, 0)), (19, (0.02, -0.03, 0.03)), (22, (0.04, -0.11, 0.15)), (25, (0.14, -0.15, 0.23)),
           (28, (0.3, -0.12, 0.28)), (30, (0.32, -0.11, 0.29)), (31, (0, 0, 0))]
    sig = K.clip(96, {
        "forearm.R": [(1, (0, 0, 0)), (6, (14, 0, -4)), (10, (-4, 0, 0)), (15, (14, 0, -4)), (19, (-4, 0, 0)),
                      (24, (14, 0, -4)), (34, (6, 0, 16)), (64, (4, 0, 14)), (70, (2, 0, 4)), (96, (0, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (8, (14, 0, 4)), (12, (-4, 0, 0)), (17, (14, 0, 4)), (21, (-4, 0, 0)),
                      (24, (8, 0, 2)), (34, (-24, 0, -14)), (64, (-20, 0, -12)), (70, (-6, 0, -4)), (96, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (24, (4, 0, -4)), (33, (10, 0, 40)), (64, (8, 0, 37)), (72, (2, 0, 6)),
                  (96, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (24, (4, 0, 4)), (35, (-36, 0, -34)), (64, (-33, 0, -32)), (72, (-6, 0, -4)),
                  (96, (0, 0, 0))],
        "chest": [(1, (0, 0, 0)), (24, (3, 0, 0)), (34, (-5, 3, 0)), (64, (-4, 3, 0)), (72, (1, -1, 0)), (96, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (24, (1, 0, 0)), (34, (-2, 2, 0)), (64, (-2, 2, 0)), (96, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (24, (6, 0, 0)), (36, (-8, 24, 12)), (64, (-6, 26, 14)), (66, (-3, 12, 6)),
                 (69, (-3, 15, 8)), (72, (0, 4, 0)), (75, (0, 6, 2)), (96, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (16, (0, 0, 0)), (20, (0, 0, 8)), (30, (0, 20, 0)), (42, (0, -8, 0)), (54, (0, 4, 0)),
                 (96, (0, 0, 0))],
        "spark": [("loc", f, v) for f, v in run],
        **flapk((1, 40), (28, 40), (32, 110), (36, 104), (64, 108), (66, 80), (68, 96), (76, 60), (96, 40)),
        **curl("cA", [(1, 0), (30, 0), (36, -30), (44, 26), (54, -6), (64, 0), (96, 0)]),
        **curl("cB", [(1, 8), (30, 8), (36, 40), (46, -20), (56, 12), (96, 8)], (0, 1, 0)),
        **curl("cC", [(1, -6), (31, -6), (37, 30), (45, -24), (56, 6), (96, -6)]),
    }, loop=False)
    # react: she flinches; the flap slams shut (the light goes in) and the curls recoil; the needles jab, the
    # head shakes off the stutter; the flap creeps open again, crooked
    react = K.clip(56, {
        "chest": [(1, (0, 0, 0)), (4, (-6, 0, 0)), (12, (-5, 0, 0)), (24, (2, 0, 0)), (34, (-1, 1, 0)), (56, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (4, (-2, 0, 0)), (16, (1, 0, 0)), (56, (0, 0, 0))],
        "forearm.R": [(1, (0, 0, 0)), (4, (-34, 0, 0)), (12, (-28, 0, 0)), (26, (6, 0, 0)), (34, (-4, 0, 0)),
                      (40, (8, 0, -3)), (56, (0, 0, 0))],
        "forearm.L": [(1, (0, 0, 0)), (5, (-30, 0, 0)), (13, (-24, 0, 0)), (27, (6, 0, 0)), (36, (-3, 0, 0)), (56, (0, 0, 0))],
        "head": [(1, (0, 0, 0)), (4, (-6, 0, 20)), (10, (-6, 0, -16)), (15, (-4, 0, 12)), (22, (0, 6, -4)), (30, (0, 8, 2)),
                 (56, (0, 0, 0))],
        "yarn": [(1, (0, 0, 0)), (5, (0, 0, 0)), (8, (6, 0, 0)), (14, (-3, 0, 0)), (20, (0, 0, 0)), (56, (0, 0, 0))],
        **flapk((1, 40), (3, 40), (5, 0), (30, 0), (38, 14), (41, 10), (50, 36), (56, 40)),
        **curl("cA", [(1, 0), (4, 0), (7, 46), (30, 40), (50, 0), (56, 0)]),
        **curl("cB", [(1, 8), (4, 8), (7, -40), (30, -36), (52, 8), (56, 8)], (0, 1, 0)),
        **curl("cC", [(1, -6), (5, -6), (8, 44), (30, 40), (52, -6), (56, -6)]),
    }, loop=False)
    rigid = {"head": "head", "pins": "body", "pillsLow": "body", "pillsHigh": "body", "lantern": "body",
             "foot": "root", "collar": "chest", "needleR": "forearm.R", "needleL": "forearm.L", "yarn": "yarn",
             "spark": "spark", "flap": "flap"}
    rigid.update({n: n for n in cnodes})
    glow_strengths(m, "nan")
    return Rig(bones=bones, deform=["body"], rigid=rigid,
               carry=["yarn", "spark", "flap"] + cnodes,
               # heavy wool: the apron swings with her hands and settles; the scarf flops after her head and chest
               cloth={"swatch": Cloth(pin="forearm.R", pin_z=0.505, mass=0.5, stiffness=25.0, bending=2.0, air=3.0,
                                      collide_rigid=False, step=2),
                      "scarf": Cloth(pin="chest", pin_z=0.87, pin_fade=0.04, mass=0.45, stiffness=25.0, bending=1.5,
                                     air=3.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react}, rubber=0.9)


# ================================================================ the kernel bot
def bot(m):
    """Thumb 2: a square andon. A framed paper box on four feet, three tiers of panes printed with a kumiko lattice
    (everything on the grid); the top front pane is the green screen-face, the lit core; a red light on the roof's
    tip; an awning-shutter over the face that drops when it is startled; a tick of light that climbs the corner
    post one tier per beat. Wire arms, the right one raised: the one exception on the grid."""
    PAPER, PAPER_SH, POST, TW = CREAM, "#c9c2b0", BOTDARK, 45.0
    HW = 0.29                                   # half-width of the paper box
    r_of = lambda hw: hw * math.sqrt(2)         # a 4-sided lathe turned 45 degrees: corner radius for a half-width
    # the base plate and four feet
    m.lathe(POST, [(r_of(0.3), 0.1), (r_of(0.34), 0.12), (r_of(0.34), 0.19), (r_of(0.31), 0.21)], sides=4, twist=TW,
            node="base", name="plate")
    for sx in (-1, 1):
        for sy in (-1, 1):
            m.tube(STEEL, [(sx * 0.26, sy * 0.26, 0.12), (sx * 0.29, sy * 0.29, 0.05), (sx * 0.3, sy * 0.3, 0.0)],
                   [0.04, 0.03, 0.022], sides=4, smooth=False, node="base", name=f"foot{sx}{sy}")
    # three tiers of panes, each its own printed lattice; dividing bars between them; corner posts
    tiers = [(0.21, 0.53), (0.55, 0.87), (0.89, 1.19)]

    def pane_print(o, k, z0, z1):
        h = z1 - z0
        def key(U, V):
            Vm = V * 0.58                                     # metres up from the tier's bottom
            col = np.abs(((U * 3) % 1.0) - 0.0) < 0.022
            col |= np.abs(((U * 3) % 1.0) - 1.0) < 0.022
            row = np.abs(Vm - h / 2) < 0.007
            return (col | row) & (Vm < h)
        def shade(U, V):
            Vm = V * 0.58
            du = np.abs(((U * 3) % 1.0) - 0.5) * 2              # 0 at a pane's middle, 1 at its bars
            dv = np.abs(((Vm / (h / 2)) % 1.0) - 0.5) * 2
            return np.clip(0.05 + 0.65 * np.maximum(du, dv) ** 3, 0, 0.75)
        wp.box_print(o, f"bot-pane{k}", 0.58, origin=(-HW + 0.006, -HW + 0.006, z0 - 0.004), seed=20 + k, dot=0.72, photo=WASHI(),
                     key=key, shade=shade)
    for k, (z0, z1) in enumerate(tiers):
        pn = m.lathe(PAPER, [(r_of(HW - 0.004), z0), (r_of(HW), z0 + 0.01), (r_of(HW), z1 - 0.01),
                             (r_of(HW - 0.004), z1)], sides=4, twist=TW, node="frame", name=f"tier{k}")
        wp.plates(pn, PAPER_SH, light=(-0.6, -1.0, 0.5), cut=-0.05)
        pane_print(pn, k, z0, z1)
    for z in (0.2, 0.54, 0.88, 1.2):
        m.lathe(POST, [(r_of(HW - 0.01), z - 0.02), (r_of(HW + 0.025), z - 0.015), (r_of(HW + 0.025), z + 0.015),
                       (r_of(HW - 0.01), z + 0.02)], sides=4, twist=TW, node="frame", name=f"bar{z}")
    for sx in (-1, 1):
        for sy in (-1, 1):
            m.box(POST, (sx * (HW + 0.005), sy * (HW + 0.005), 0.7), (0.05, 0.05, 1.02), node="frame",
                  name=f"post{sx}{sy}")
    # rivets at every crossing of bar and post: an exact grid
    for z in (0.2, 0.54, 0.88, 1.2):
        for sx in (-1, 1):
            for sy in (-1, 1):
                m.ball(STEEL, (sx * (HW + 0.02), sy * (HW + 0.02), z), 0.017, sides=6, node="frame",
                       name=f"rivet{z}{sx}{sy}")
    # the face: the top front pane is the screen, the lit core
    m.box(GREEN, (0, -HW - 0.006, 1.04), (0.5, 0.014, 0.27), node="frame", glow=True, name="screen")
    m.box(INK, (-0.08, -HW - 0.016, 1.06), (0.06, 0.01, 0.06), node="frame", name="eyeL")
    m.box(INK, (0.08, -HW - 0.016, 1.06), (0.06, 0.01, 0.06), node="frame", name="eyeR")
    m.box(INK, (0, -HW - 0.016, 0.96), (0.12, 0.01, 0.016), node="frame", name="mouth")
    for k in range(4):
        m.box(POST, (0, -HW - 0.014, 0.925 + k * 0.075), (0.5, 0.006, 0.005), node="frame", name=f"scan{k}")
    # the roof: a flared square cap and the tip with its red light
    m.lathe(INK, [(r_of(0.3), 1.2), (r_of(0.4), 1.22), (r_of(0.38), 1.25), (r_of(0.2), 1.32), (r_of(0.07), 1.36)],
            sides=4, twist=TW, node="frame", name="roof")
    m.lathe(STEEL, [(0.05, 1.34), (0.03, 1.42), (0.045, 1.46), (0.028, 1.5)], sides=8, node="tip", name="tip")
    m.ball(RED, (0.0, 0.0, 1.54), 0.055, glow=True, sides=10, node="tip", name="light")
    # the shutter: an awning hinged under the roof's front eave, raised; it drops over the face when startled
    SH0 = (0, -HW - 0.035, 1.2)
    sh = m.box(POST, (0, -HW - 0.035 - 0.135, 1.2), (0.46, 0.27, 0.014), node="shutter", name="shutter")
    wp.box_print(sh, "bot-shutter", 0.58, seed=30, shade=lambda U, V: 0.15 + 0.5 * (np.abs(((U * 6) % 1.0) - 0.5) < 0.08))
    m.tube(STEEL, [(-0.24, SH0[1], SH0[2]), (0.24, SH0[1], SH0[2])], 0.016, sides=6, node="shutter", name="hingebar")
    # the tick: a bead of light that climbs the front-left post one tier per beat (hidden in the base at rest)
    T0 = (-HW + 0.03, -HW + 0.03, 0.155)            # inside the base plate at rest: hidden
    m.ball(SPARK, T0, 0.036, sides=8, node="tick", glow=True, name="tick")
    m.tube(POST, [T0, (T0[0], T0[1], 0.09)], 0.006, sides=5, node="tick", name="tickstalk")   # reaches the underside
    # arms: filament wires with an elbow each; the right one up (the exception)
    shR, elR, hR = (0.32, 0.0, 0.72), (0.48, -0.04, 0.66), (0.57, -0.09, 0.96)
    shL, elL, hL = (-0.32, 0.0, 0.72), (-0.47, -0.02, 0.6), (-0.5, -0.06, 0.44)
    m.tube(STEEL, dens([(0.28, 0.0, 0.72), shR, elR, hR], 12), 0.03, sides=6, node="arms", name="armR")
    m.tube(STEEL, dens([(-0.28, 0.0, 0.72), shL, elL, hL], 12), 0.03, sides=6, node="arms", name="armL")
    for nm, h, d in (("handR", hR, (0.0, -0.01, 0.05)), ("handL", hL, (0.0, 0.0, -0.05))):
        m.box(POST, tuple(a + b for a, b in zip(h, d)), (0.1, 0.07, 0.09), bevel=0.012, node="arms", name=nm)
    # punched paper tape fed out of a slot in its left side: stiff paper cloth, holes on a grid
    m.box(POST, (-HW - 0.03, 0.09, 1.1), (0.06, 0.12, 0.04), node="frame", name="slot")

    def tape(u, v, i, j):
        return (-HW - 0.045 - 0.02 * v, 0.05 + 0.08 * u, 1.1 - 0.56 * v)
    tp = cloak_tools.sheet(m, CREAM, 16, 3, tape, node="tape", name="tape")
    yy, xx = np.mgrid[0:64, 0:16] / np.array([64, 16])[:, None, None]
    holes = (((xx * 3) % 1 - 0.5) ** 2 + ((yy * 24) % 1 - 0.5) ** 2) < 0.09
    holes &= np.random.default_rng(2).random((64, 16)) < 0.6          # the data: which holes are punched
    proc.texture(tp, "wip-bot-tape", np.full((64, 16), 0.95), alpha=(~holes).astype(float), roughness=0.8)

    bones = [("root", (0, 0, 0), (0, 0, 0.21), None),
             ("torso", (0, 0, 0.21), (0, 0, 1.3), "root"),
             ("tip", (0, 0, 1.33), (0, 0, 1.56), "torso"),
             ("shutter", (-0.24, SH0[1], SH0[2]), (0.24, SH0[1], SH0[2]), "torso"),
             ("tick", T0, (T0[0], T0[1], T0[2] + 0.1), "torso"),
             ("arm.R", shR, elR, "torso"), ("forearm.R", elR, hR, "arm.R"),
             ("arm.L", shL, elL, "torso"), ("forearm.L", elL, hL, "arm.L")]
    K = Keys(bones)
    UP = 82   # the awning raised (degrees from hanging down over the face)
    awn = lambda *fa: {"shutter": [(f, (UP - a, 0, 0)) for f, a in fa]}
    # idle: a metronome. The box rocks on its feet on an exact beat, the raised hand ticks with it; the tick
    # holds in the base
    idle = K.clip(48, {
        "torso": [(1, (0, -3, 0)), (25, (0, 3, 0)), (48, (0, -2.75, 0))],
        "tip": [(1, (0, 6, 0)), (25, (0, -6, 0)), (48, (0, 5.5, 0))],
        "forearm.R": [(1, (0, 0, -12)), (25, (0, 0, 12)), (48, (0, 0, -11))],
        "forearm.L": [(1, (0, 0, 0)), (48, (0, 0, 0))],
        **awn((1, UP), (48, UP)),
    }, interp="LINEAR")
    # signature: the same task, perfectly, three times: raise, tap the screen, back; on each tap the tick steps
    # up one tier and the tip nods; on the third it reaches the roof and drops home
    cyc = {"arm.R": [(0, (0, 0, 0)), (6, (0, 0, -36)), (12, (8, 0, -66)), (18, (0, 0, -36)), (24, (0, 0, 0))],
           "forearm.R": [(0, (0, 0, 0)), (6, (0, 0, -10)), (12, (14, 0, -18)), (18, (0, 0, -10)), (24, (0, 0, 0))],
           "torso": [(0, (0, 0, 0)), (6, (0, 0, 0)), (12, (3, 0, 0)), (18, (0, 0, 0)), (24, (0, 0, 0))],
           "tip": [(0, (0, 0, 0)), (10, (0, 0, 0)), (12, (-16, 0, 0)), (14, (0, 0, 0)), (24, (0, 0, 0))],
           "arm.L": [(0, (0, 0, 0)), (12, (0, 8, 0)), (24, (0, 0, 0))]}
    keys = {b: [(1 + c * 24 + f, r) for c in range(3) for f, r in ks if not (c and f == 0)] for b, ks in cyc.items()}
    steps = [0.0, 0.37, 0.71, 1.05]
    tick = [("loc", 1, (0, 0, 0))]
    for c in range(3):
        f = 1 + c * 24 + 12
        out = lambda z: (-0.067, -0.067, z) if z else (0, 0, 0)
        tick += [("loc", f, out(steps[c])), ("loc", f + 1, out(steps[c + 1]))]
    tick += [("loc", 72, (-0.067, -0.067, steps[3])), ("loc", 73, (0, 0, 0))]
    keys["tick"] = tick
    keys.update(awn((1, UP), (73, UP)))
    sig = K.clip(73, keys, interp="LINEAR", loop=False)
    # react: it halts. The awning slams down over the face (the light goes out), one snapped frame back, arms
    # locked; then it re-centres and the awning rises, both in exact equal steps
    react = K.clip(48, {
        "torso": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (-12, 0, 0)), (14, (-12, 0, 0)), (20, (-8, 0, 0)), (26, (-4, 0, 0)),
                  (32, (0, 0, 0)), (48, (0, 0, 0))],
        "arm.R": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (0, 30, 0)), (14, (0, 30, 0)), (32, (0, 0, 0)), (48, (0, 0, 0))],
        "arm.L": [(1, (0, 0, 0)), (3, (0, 0, 0)), (4, (0, 54, 0)), (14, (0, 54, 0)), (32, (0, 0, 0)), (48, (0, 0, 0))],
        "tip": [(1, (0, 0, 0)), (4, (0, 0, 0)), (5, (0, 30, 0)), (14, (0, 30, 0)), (20, (0, 20, 0)), (26, (0, 10, 0)),
                (32, (0, 0, 0)), (48, (0, 0, 0))],
        **awn((1, UP), (2, UP), (4, 0), (30, 0), (31, UP / 3), (35, UP / 3), (36, 2 * UP / 3), (40, 2 * UP / 3),
              (41, UP), (48, UP)),
    }, interp="LINEAR", loop=False)
    glow_strengths(m, "bot")
    return Rig(bones=bones, deform=["arms"],
               rigid={"base": "root", "frame": "torso", "tip": "tip", "shutter": "shutter", "tick": "tick"},
               carry=["shutter", "tick"],
               # card stock: stiff, light, very damped; it only swings when the box rocks
               cloth={"tape": Cloth(pin="torso", pin_z=1.07, mass=0.15, stiffness=40.0, bending=4.0, air=6.0, step=2)},
               clips={"idle": idle, "signature": sig, "react": react}, rubber=0.4)


# ================================================================ COW
def cow(m):
    """Thumb 6: a chochin on its side. One long ribbed paper drum is her body, spotted in a second ink; the bulb
    hangs glowing under her belly; an indigo saddle cloth over her back off a ridge pole; a little lantern for a
    head, one ear perked and one drooping; wire legs. A faint second drum sits a hair behind and above the first:
    the copy, with a bulb of its own, waiting."""
    SPOT, LEG, GHOST, PAPER_SH, INDIGO = "#2a2530", "#3a3036", "#d6cbb0", "#d2c7ae", "#2f4466"
    C, ROT, OV = (0, 0, 0.72), (90, 0, 0), (1.05, 0.9)      # the drum's axis runs front (-y) to back (+y)
    drum = dens(rounded([(0.14, -0.56), (0.28, -0.5), (0.355, -0.32), (0.37, 0.0), (0.355, 0.32), (0.28, 0.5),
                         (0.14, 0.56)], 1, closed=False), 34)
    # spots: blotches printed in the second ink, each a flat dab of its own size and stretch; the copy's set is
    # the same screen laid a few centimetres off register
    spots = [((1, -0.1, 0.68), (-1, 0, 0), 0.15, (1, 1.4, 0.13)), ((-1, 0.2, 0.66), (1, 0, 0), 0.13, (1.3, 1, 0.13)),
             ((0.15, 0.3, 2), (0, 0, -1), 0.12, (1, 1.5, 0.13)), ((-1, -0.3, 0.78), (1, 0, 0), 0.09, (1, 1, 0.13)),
             ((1, 0.36, 0.6), (-1, 0, 0), 0.1, (1.2, 1, 0.13)), ((-0.25, -0.05, 2), (0, 0, -1), 0.07, (1, 1, 0.13))]

    def print_drum(o, name, seed, origin):
        wp.cyl_print(o, name, origin=origin, axis="y", h0=-0.56, h1=0.56, radius=0.36, repeat=1, seed=seed,
                     reg=(0.006, 0.008), dot=0.76, caps=False, photo=WASHI(),
                     shade=lambda U, H: np.clip(0.3 * np.sin(2 * math.pi * U) + 0.12, 0, 0.5)
                     + wp.band_tone(H, [0.18 + 0.11 * k for k in range(9)], 0.025, 0.35))
    # (the copy is built first, so its spots land on it and not on her)
    # the copy: the same drum a hair smaller, set back and up, spots out of register, its own dim bulb
    CO = (-0.012, 0.035, 0.018)
    cc = (C[0] + CO[0], C[1] + CO[1], C[2] + CO[2])
    cp = m.lathe(GHOST, [(r * 0.97, z) for r, z in drum], loc=cc, rot=ROT, oval=OV, sides=44, node="copy",
                 name="copy")
    print_drum(cp, "cow-copy", 41, cc)
    for i, (o, d, r, sc) in enumerate(spots[:4]):
        off = (0.0, -0.07, 0.06)
        m.stick(SPOT, tuple(a + b + c for a, b, c in zip(o, off, CO)), d, r * 0.95, scale=sc, sink=0.5, sides=12,
                node="copy", name=f"cspot{i}", )
    # its bulb sits inside hers at rest (no lobe); it only shows when the copy slides out
    m.lathe("#f3dc9a", rounded([(0.025, 0.36), (0.065, 0.335), (0.082, 0.28), (0.065, 0.23), (0.0, 0.215)], 1,
                               closed=False)[::-1], sides=14, node="copy", glow=True, name="cbulb")
    m.lathe(WOOD, [(0.035, 0.355), (0.038, 0.43)], sides=10, node="copy", name="csocket")
    # the copy's head: the same little lantern, paler, a hair off, so when it slides out there are two cows
    chl = (CO[0], -0.5 + CO[1], 0.9 + CO[2])
    m.lathe(GHOST, rounded([(0.1, 0.0), (0.18, 0.06), (0.2, 0.17), (0.17, 0.27), (0.15, 0.3)], 1, closed=False),
            loc=chl, rot=ROT, oval=(1.15, 0.9), sides=16, node="copy", name="chead")
    m.lathe("#e8c6c0", rounded([(0.12, 0.25), (0.14, 0.32), (0.12, 0.39), (0.06, 0.42), (0.0, 0.43)], 1,
                               closed=False), loc=(chl[0], chl[1], chl[2] - 0.05), rot=ROT, oval=(1.3, 0.8), sides=14,
            node="copy", name="cmuzzle")
    for s_ in (-1, 1):
        m.tube(GHOST, [(s_ * 0.12 + CO[0], -0.62 + CO[1], 1.04 + CO[2]), (s_ * 0.2 + CO[0], -0.62 + CO[1], 1.11 + CO[2]),
                       (s_ * 0.25 + CO[0], -0.64 + CO[1], 1.24 + CO[2])], [0.05, 0.036, 0.012], sides=8, node="copy",
               name=f"chorn{s_}")
    body = m.lathe(CREAM, drum, loc=C, rot=ROT, oval=OV, sides=44, node="shade", name="drum")
    wp.plates(body, PAPER_SH, light=(-0.5, -0.8, 0.9), cut=-0.25)
    print_drum(body, "cow-drum", 40, C)
    ribs(m, GHOST, drum, [-0.43 + 0.11 * k for k in range(9)], loc=C, rot=ROT, oval=OV, out=0.012, h=0.012, sides=44,
         node="shade")
    for i, (o, d, r, sc) in enumerate(spots):
        m.stick(SPOT, o, d, r, scale=sc, sink=0.05, sides=12, node="shade", name=f"spot{i}")   # proud of the ribs
    m.lathe(WOOD, [(0.1, -0.58), (0.15, -0.575), (0.15, -0.545), (0.1, -0.54)], loc=C, rot=ROT, oval=OV, sides=16,
            node="shade", name="rim")       # the back rim only: the head covers the front end
    # the collider: the drum, for the saddle cloth (the copy must not push it when it slides out)
    m.lathe(CREAM, [(r + 0.012, z) for r, z in drum], loc=C, rot=ROT, oval=OV, sides=28, node="drumcol",
            name="drumcol")
    # the bulb under her belly, on its own bone: it sways, and draws up into her when she is startled
    m.lathe(WOOD, [(0.045, 0.36), (0.05, 0.4), (0.04, 0.45)], sides=10, node="bulb", name="socket")
    m.lathe(YELLOW, rounded([(0.03, 0.37), (0.09, 0.34), (0.115, 0.28), (0.09, 0.21), (0.0, 0.19)], 1,
                            closed=False)[::-1], sides=14, node="bulb", glow=True, name="bulb")
    # the saddle cloth: an indigo sheet laid over the drum off a ridge pole, its free rows clear of the paper
    m.tube(WOOD, [(0, -0.26, 1.075), (0, 0.32, 1.075)], 0.022, sides=8, node="ridge", name="ridge")
    for y in (-0.26, 0.32):
        m.ball(WOOD, (0, y, 1.075), 0.034, sides=8, node="ridge", name=f"knob{y}")

    def saddle(u, v, i, j):
        ph = R(-78 + 156 * u)
        rr = 0.42
        return (rr * math.sin(ph) * OV[0], -0.22 + 0.5 * v, C[2] + 0.36 * math.cos(ph) + 0.015)
    sd = cloak_tools.sheet(m, INDIGO, 10, 14, saddle, node="saddle", name="saddle")
    wp.sheet_print(sd, "cow-saddle", 1.0, 0.5, seed=42, photo=DENIM(), reg=(0.01, -0.006),
                   key=lambda U, V: (np.abs(np.abs(U - 0.5) - 0.42) < 0.008) | (np.abs(np.abs(U - 0.5) - 0.38) < 0.004),
                   shade=lambda U, V: np.clip(0.15 + 0.5 * np.abs(U - 0.5) ** 2, 0, 0.5))
    # wire legs, splayed like the lamp's, little hooves
    legs = [(0.2, -0.3, 0.36, -0.42), (-0.2, -0.3, -0.36, -0.42), (0.2, 0.32, 0.34, 0.46), (-0.2, 0.3, -0.38, 0.44)]
    leg_bones = []
    for i, (x, y, fx, fy) in enumerate(legs):
        hip, knee, foot = (x, y, 0.52), ((x + fx) / 2, (y + fy) / 2, 0.27), (fx, fy, 0.06)
        m.tube(LEG, dens([hip, knee, foot], 10), [0.036 - 0.008 * k / 9 for k in range(10)], sides=6, name=f"leg{i}")
        m.lathe(SPOT, [(0.05, 0.0), (0.065, 0.03), (0.05, 0.09)], loc=(fx, fy, 0), sides=8, name=f"hoof{i}")
        leg_bones += [(f"thigh{i}", hip, knee, "root"), (f"shin{i}", knee, (fx, fy, 0.03), f"thigh{i}")]
    # head: a little lantern on its side, muzzle out
    hl, hr = (0, -0.5, 0.9), (90, 0, 0)
    dy, dz = hl[1] + 0.48, hl[2] - 0.96
    hd = m.lathe(CREAM, dens(rounded([(0.1, 0.0), (0.18, 0.06), (0.2, 0.17), (0.17, 0.27), (0.15, 0.3)], 1,
                                     closed=False), 9), loc=hl, rot=hr, oval=(1.15, 0.9), sides=16, node="head",
                 name="head")
    wp.plates(hd, PAPER_SH, light=(-0.5, -0.8, 0.9), cut=-0.25)
    m.lathe(BLUSH, rounded([(0.12, 0.25), (0.14, 0.32), (0.12, 0.39), (0.06, 0.42), (0.0, 0.43)], 1, closed=False),
            loc=(hl[0], hl[1], hl[2] - 0.05), rot=hr, oval=(1.3, 0.8), sides=14, node="head", name="muzzle")
    for s in (-1, 1):
        m.stick("#a8546a", (s * 0.06, -2, 0.9 + dz), (0, 1, 0), 0.025, scale=(1, 1, 0.4), node="head",
                name=f"nostril{s}")
        m.stick(INK, (s * 0.1, -2, 1.04 + dz), (0, 1, 0), 0.032, node="head", name=f"eye{s}")
        m.tube(BONE, [(s * 0.12, -0.6 + dy, 1.1 + dz), (s * 0.2, -0.6 + dy, 1.17 + dz), (s * 0.25, -0.62 + dy, 1.3 + dz)],
               [0.05, 0.036, 0.012], sides=8, node="head", name=f"horn{s}")
    m.stick(YELLOW, (2, -0.64 + dy, 1.0 + dz), (-1, 0, 0), 0.035, scale=(1, 1.2, 0.4), node="head", name="tag")
    eR, eL = (0.15, -0.62 + dy, 1.04 + dz), (-0.15, -0.62 + dy, 1.02 + dz)
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=eR, rot=(0, 75, 0), oval=(1, 0.45),
            sides=8, node="earR", name="earR")
    m.lathe(SPOT, [(0.02, 0.0), (0.07, 0.06), (0.07, 0.14), (0.03, 0.21)], loc=eL, rot=(0, -120, 0), oval=(1, 0.45),
            sides=8, node="earL", name="earL")
    # tail: a soft rope with a tuft
    tail = [(0.0, 0.5, 0.86), (0.05, 0.7, 0.74), (0.1, 0.78, 0.48)]
    m.tube(CREAM, dens(tail, 9), [0.04 - 0.01 * k / 8 for k in range(9)], sides=6, name="tail")
    tuft = m.ball(SPOT, (0.1, 0.79, 0.43), 0.06, sides=8, node="tuft", name="tuft")
    proc.displace(tuft, amp=0.03, scale=12, seed=4)

    bones = [("root", (0, 0, 0), (0, 0, 0.3), None),
             ("body", (0, 0, 0.5), (0, 0, 1.0), "root"),
             ("neck", (0, -0.36, 0.86), (0, -0.62, 0.92), "body"),
             ("earR.b", eR, (eR[0] + 0.17, eR[1], eR[2] + 0.04), "neck"),
             ("earL.b", eL, (eL[0] - 0.15, eL[1], eL[2] - 0.1), "neck"),
             ("bulb", (0, 0, 0.44), (0, 0, 0.22), "body"),
             ("tail1", tail[0], tail[1], "body"), ("tail2", tail[1], (0.1, 0.79, 0.41), "tail1"),
             ("copy", (0, 0.04, 0.3), (0, 0.04, 0.7), "root")] + leg_bones
    K = Keys(bones)
    # idle: placid. A slow chew, the tail swinging long, a breath in the drum, the bulb swaying under her like a
    # lamp on a cord; the droopy ear flicks once
    idle = K.clip(120, {
        "neck": [(1, (0, 0, 0)), (20, (4, 0, 0)), (30, (2, 0, 0)), (40, (4, 0, 0)), (50, (2, 0, 0)), (60, (4, 0, 0)),
                 (90, (0, 0, 2)), (120, (0, 0, 0))],
        "tail1": [(1, (0, 0, 12)), (60, (0, 0, -12)), (120, (0, 0, 12))],
        "tail2": [(1, (0, 0, 4)), (20, (0, 0, 14)), (80, (0, 0, -14)), (120, (0, 0, 4))],
        "earL.b": [(1, (0, 0, 0)), (78, (0, 0, 0)), (82, (0, -25, 0)), (86, (0, 4, 0)), (92, (0, 0, 0)), (120, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (60, (-1.2, 0, 0)), (120, (0, 0, 0))],
        "bulb": [(1, (5, 0, 3)), (40, (-5, 0, -2)), (80, (4, 0, -4)), (120, (5, 0, 3))],
    })
    # signature: nothing happens; then a slow lag, and the copy slides out of her with its own bulb, a double
    # exposure, two lights; she looks round at it, unbothered; it slides back
    sig = K.clip(132, {
        "copy": [("loc", 1, (0, 0, 0)), ("loc", 24, (0, 0, 0)), ("loc", 30, (0.06, 0.02, 0)), ("loc", 56, (0.92, 0.12, 0)),
                 ("loc", 62, (0.9, 0.11, 0)), ("loc", 92, (0.9, 0.11, 0)), ("loc", 124, (0, 0, 0)), ("loc", 132, (0, 0, 0))],
        "neck": [(1, (0, 0, 0)), (40, (0, 0, 0)), (60, (2, -4, 34)), (92, (2, -4, 34)), (120, (0, 0, 0)), (132, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (30, (0, 0, 0)), (44, (0, -3, 0)), (92, (0, -3, 0)), (124, (0, 0, 0)), (132, (0, 0, 0))],
        "earR.b": [(1, (0, 0, 0)), (52, (0, 0, 0)), (58, (0, 0, -20)), (92, (0, 0, -20)), (120, (0, 0, 0)), (132, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (60, (0, 0, 16)), (100, (0, 0, -10)), (132, (0, 0, 0))],
        "tail2": [(1, (0, 0, 0)), (70, (0, 0, 18)), (110, (0, 0, -12)), (132, (0, 0, 0))],
        "bulb": [(1, (0, 0, 0)), (44, (0, 0, 0)), (54, (0, 10, 0)), (70, (0, -6, 0)), (90, (0, 2, 0)), (132, (0, 0, 0))],
    }, loop=False)
    # react: a beat of nothing; the bulb draws up into her (the light goes in); a slow look at you, the droopy
    # ear lifts, one front hoof stamps, the tail flicks; the bulb lets itself down again
    react = K.clip(72, {
        "bulb": [("loc", 1, (0, 0, 0)), ("loc", 8, (0, 0, 0)), ("loc", 12, (0, 0, 0.18)), ("loc", 46, (0, 0, 0.18)),
                 ("loc", 66, (0, 0, 0)), ("loc", 72, (0, 0, 0))],
        "neck": [(1, (0, 0, 0)), (10, (0, 0, 0)), (26, (-6, 0, 22)), (54, (-6, 0, 22)), (72, (0, 0, 0))],
        "earL.b": [(1, (0, 0, 0)), (14, (0, 0, 0)), (22, (0, 40, 0)), (54, (0, 36, 0)), (72, (0, 0, 0))],
        "thigh0": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (-28, 0, 0)), (30, (2, 0, 0)), (34, (0, 0, 0)), (72, (0, 0, 0))],
        "shin0": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (40, 0, 0)), (30, (-2, 0, 0)), (34, (0, 0, 0)), (72, (0, 0, 0))],
        "body": [(1, (0, 0, 0)), (16, (0, 0, 0)), (24, (2, -2, 0)), (32, (-1, 1, 0)), (44, (0, 0, 0)), (72, (0, 0, 0))],
        "tail1": [(1, (0, 0, 0)), (12, (0, 0, 0)), (18, (-10, 0, 24)), (28, (0, 0, -10)), (44, (0, 0, 4)), (72, (0, 0, 0))],
        "tail2": [(1, (0, 0, 0)), (14, (0, 0, 0)), (21, (0, 0, 30)), (32, (0, 0, -14)), (48, (0, 0, 4)), (72, (0, 0, 0))],
    }, loop=False)
    glow_strengths(m, "cow")
    return Rig(bones=bones, deform=["body"],
               carry=["copy", "bulb"],
               rigid={"shade": "body", "copy": "copy", "head": "neck", "earR": "earR.b", "earL": "earL.b",
                      "tuft": "tail2", "bulb": "bulb", "ridge": "body"},
               colliders={"drumcol": "body"},
               # heavy wool on a ridge pole: it hangs, sways with her and settles; the copy passes under it
               cloth={"saddle": Cloth(pin="body", pin_fn=lambda co: 1.0 if co.z > 1.04 else 0.0, mass=0.5,
                                      stiffness=22.0, bending=2.0, air=3.0, collide_rigid=False, step=2)},
               clips={"idle": idle, "signature": sig, "react": react}, rubber=1.0)


CAST = {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow}
rig.main("wip", CAST)
