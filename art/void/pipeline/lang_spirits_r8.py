"""Forest spirits, round 8: the four residents rigged and animated.

The language (r6): spirits grown, not built. A soft stalk out of a root base, a cap wider than the body, a
three-hole kodama face, one nautilus spiral, fuzz on one edge only, the agaric's ring worn as clothing.

Motion idiom: the mushrooms of Disney's Fantasia (1940, "Chinese Dance", animated by Art Babbitt): a stalk bends
from its root and the cap arrives late and settles (overlapping action down a bone chain, the roots never move),
plus the kodama's head-rattle from Princess Mononoke (1997): a head that turns in quick clicks while the body
stays still. Each resident plays that idiom in its own temper: the reaper holds and strikes once, NaN fidgets and
stutters, the bot keeps a linear metronome beat, the cow lags and then splits.

Run: Blender -b --factory-startup --python blender/lang_spirits_r8.py -- r8 [char]
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
import proc
import rig
from kit import mirror_x, rounded
from rig import Cloth, Rig
from spirits_kit import (Anim, coil, cycle, dense, fringe_alpha, limb, roots, sheet, tex_fibre, tex_gloss,
                         tex_hide, tex_inkcap, tex_knit, tex_lace, tex_panels, tex_wound, tex_zones, turn, uv_planar, tex_capzones, uv_cap,
                         uv_lathe_arc)

# ---------------------------------------------------------------- the language's drafted colours
HOLE, EMBER = "#08070b", "#ffb454"
INKS, BELL, SCALE, PALE, TWIG, BLADE = "#1d1924", "#3d3549", "#5b5066", "#e8e0cc", "#6b4a2f", "#c4c9d0"
NSKIN, SHAWL, BONNET, BOBBLE, YARN, YARN2, BUN, NEEDLE = ("#e5cdb1", "#7a5a9a", "#e49ab3", "#f3c3d2", "#ee9f3a",
                                                          "#f4ad4c", "#f1ebe0", "#b9bdc5")
BARK, SHELF, CABLE, SCREEN, PHOS, RIVET, FUNGUS = "#a0a9a6", "#3d4653", "#2a2f37", "#0c1411", "#8df0a6", "#d0d5d6", "#c98a4b"
TAG = "#e6dcc0"
HIDE, STALKC, SPOT, MUZZLE, HORN, HOOF = "#efe7d5", "#e0d6c0", "#211b1f", "#eb9ca6", "#d8c9a4", "#2b2427"


def kodama(m, x, z, gap, r, drop, c=HOLE, glow=False, node="face", mouth_dx=0.014, mouth=0.8, y0=-3.0):
    """Two tall eye holes and one mouth hole a touch off-centre, dropped onto whatever is in front."""
    for s, nm in ((-1, "eyeR"), (1, "eyeL")):
        m.stick(c, (x + s * gap, y0, z), (0, 1, 0), r, scale=(0.8, 1.25, 1), disc=True, glow=glow, node=node, name=nm)
    m.stick(c, (x + mouth_dx, y0, z - drop), (0, 1, 0), r * mouth, scale=(1.0, 1.15, 1), disc=True, glow=glow,
            node=node, name="mouth")


# ================================================================ reaper: the inkcap
def reaper(m):
    """The shaggy inkcap (reaper B): a tall drooping bell whose tip curls; the inkcap digests itself from the rim
    down, so under the bell hangs a lace veil (Haeckel's veiled lady) dripping ink. Long verticals, one hard
    diagonal (the scythe), one ragged edge (the veil's hem)."""
    bones = [("root", (0, 0, 0), (0, 0, 0.18), None),
             ("spine", (0, 0, 0.18), (0, 0, 0.5), "root"),
             ("chest", (0, 0, 0.5), (0, 0, 0.8), "spine"),
             ("head", (0, 0, 0.8), (0, 0, 1.4), "chest"),
             ("curl", (0, 0, 1.78), (0, 0, 1.95), "head"),
             ("arm.R", (-0.1, -0.02, 0.76), (-0.32, -0.08, 0.74), "chest"),
             ("fore.R", (-0.32, -0.08, 0.74), (-0.52, -0.1, 0.72), "arm.R"),
             ("arm.L", (0.1, -0.02, 0.76), (0.27, -0.06, 0.63), "chest"),
             ("fore.L", (0.27, -0.06, 0.63), (0.29, -0.11, 0.48), "arm.L")]
    A = Anim(bones)
    # the stalk: one turned body, edge loops every 4 cm, faint fibre
    prof = dense(rounded([(0.3, 0.0), (0.22, 0.06), (0.165, 0.2), (0.15, 0.45), (0.162, 0.72), (0.15, 0.95),
                          (0.11, 1.06), (0.0, 1.08)], 1, closed=False), 0.04)
    stalk = m.lathe(INKS, prof, sides=14, name="stalk")
    proc.displace(stalk, amp=0.01, scale=3.0, seed=2, along="radial", keep_below=0.04)
    val, hgt = tex_fibre(seed=1)
    proc.texture(stalk, "reaper-stalk", 0.94 + 0.06 * val, hgt, normal_strength=1.2, roughness=0.93, uv=(0.0, 1.08, 1))
    roots(m, INKS, [-140, -60, 15, 95], 0.12, 0.46, 0.16, 0.06, seed=3)
    # the bell: an inkcap, striated, its rim already turning to ink
    bell_p = rounded([(0.12, 0.86), (0.36, 0.84), (0.41, 0.89), (0.4, 1.1), (0.35, 1.38), (0.25, 1.62),
                      (0.13, 1.78), (0.05, 1.84)], 1, closed=False)
    bell = m.lathe(BELL, dense(bell_p, 0.06), sides=20, oval=(1.0, 0.95), node="bell", name="bell")
    proc.displace(bell, amp=0.012, scale=4.0, seed=5)
    val, hgt = tex_inkcap(seed=2)
    proc.texture(bell, "reaper-bell", val, hgt, normal_strength=1.2, roughness=0.97, uv=(0.84, 1.84, 1), interp="Linear")
    # a few shaggy scales, combed down like shingles (sparse, regular: the reaper is not furry)
    proc.scatter(m, SCALE, bell, count=6, length=0.13, radius=0.035, tip=0.0, jitter=0.1, min_dist=0.14,
                 region=lambda p, n: p.z > 1.22 and p.z < 1.68 and n.y > -0.35, comb=(0, 0, -1), comb_mix=0.72,
                 sink=0.5, sides=5, seed=7, node="bell", name="scales")
    coil(m, BELL, (0.0, 0.0, 1.8), (0, 0, 1), (1, 0, 0), 0.1, turns=1.5, stem=0.07, thick=(0.05, 0.016),
         node="curl", name="curl")
    # the face: a dark opening under a brow, three lit holes
    m.stick(HOLE, (0, -3, 1.08), (0, 1, 0), 0.15, scale=(1.0, 1.25, 0.5), disc=True, sides=14, node="face", name="opening")
    kodama(m, 0.0, 1.13, 0.065, 0.034, 0.12, c=EMBER, glow=True)
    # arms out from under the bell; the right hand holds the snath
    limb(m, INKS, [(-0.08, -0.02, 0.76), (-0.32, -0.08, 0.74), (-0.5, -0.1, 0.72)], 0.055, 0.045, name="armR")
    m.ball(PALE, (-0.53, -0.1, 0.72), 0.058, sides=8, name="handR")
    limb(m, INKS, [(0.08, -0.02, 0.76), (0.27, -0.06, 0.63), (0.29, -0.1, 0.5)], 0.055, 0.042, name="armL")
    m.ball(PALE, (0.29, -0.11, 0.47), 0.05, sides=8, name="handL")
    # the scythe: a crooked twig snath, the blade the only shine on him
    m.tube(TWIG, dense([(-0.57, -0.1, 0.06), (-0.535, -0.1, 0.6), (-0.505, -0.1, 1.2), (-0.47, -0.1, 1.68)], 0.1),
           0.028, sides=6, node="scythe", name="snath")
    blade = m.slab(BLADE, rounded([(-0.45, 1.7), (-0.6, 1.73), (-0.74, 1.65), (-0.83, 1.48), (-0.84, 1.3),
                                   (-0.77, 1.45), (-0.66, 1.58), (-0.5, 1.6)], 1), 0.022, loc=(0, -0.1, 0),
                   node="scythe", name="blade")
    uv_planar(blade)
    val, hgt = tex_gloss(seed=4)
    proc.texture(blade, "reaper-blade", val, hgt, normal_strength=1.0, roughness=0.18)
    # the veil: lace that hangs behind and around from under the bell rim (open at the front for face and arms)
    def veil_fn(u, v):
        a = math.radians(12 + 156 * u)
        r = 0.33 + 0.05 * v
        return (r * math.cos(a), r * math.sin(a) * 0.95, 0.875 - 0.56 * v)
    veil = sheet(m, INKS, veil_fn, rows=16, cols=22, node="veil", name="veil")
    val, hgt, alpha = tex_lace(seed=6)
    proc.texture(veil, "reaper-veil", val, hgt, normal_strength=1.2, alpha=alpha, roughness=0.9)
    # the inkcap's movable ring, low on the stalk: a ragged membrane skirt (cloth, felt-stiff)
    def ring_fn(u, v):
        a = 2 * math.pi * u
        r = 0.158 + 0.09 * v ** 0.8
        return (r * math.cos(a), r * math.sin(a), 0.41 - 0.15 * v)
    ring = sheet(m, SCALE, ring_fn, rows=7, cols=28, closed=True, node="ring", name="ring")
    val, hgt = tex_fibre(seed=9)
    proc.texture(ring, "reaper-ring", val, hgt, normal_strength=1.0, alpha=fringe_alpha(128, 13, 0.3, seed=4),
                 roughness=0.95)

    still = 0
    clips = {
        # breathing so slow it is almost nothing; the curled tip hangs and sways, the veil moves in a draught
        "idle": A.clip(96, {
            "chest": [(1, (0, 0, 0)), (48, (1.5, 0, 0)), (96, (0, 0, 0))],
            "head": [(1, (0, 0, 0)), (56, (1.0, 0, 0)), (96, (0, 0, 0))],
            "curl": [(1, (0, 0, 0)), (30, (6, -5, 0)), (70, (-3, 4, 0)), (96, (0, 0, 0))],
        }),
        # one reap: still, a slow lift, a held beat, one fast diagonal cut (3 frames), then nothing moves but cloth
        "signature": A.clip(84, {
            "spine": [(1, (0, 0, still)), (12, (0, 0, 0)), (24, (-2, 0, 8)), (31, (-2, 0, 8)), (34, (3, 0, -14)),
                      (60, (3, 0, -14)), (84, (0, 0, 0))],
            "chest": [(1, (0, 0, 0)), (12, (0, 0, 0)), (24, (-5, 0, 6)), (31, (-5, 0, 6)), (34, (6, 0, -8)),
                      (60, (6, 0, -8)), (84, (0, 0, 0))],
            "head": [(1, (0, 0, 0)), (12, (0, 0, 0)), (24, (-6, 0, 4)), (31, (-6, 0, 4)), (35, (8, 0, -6)),
                     (60, (8, 0, -6)), (84, (0, 0, 0))],
            "curl": [(1, (0, 0, 0)), (24, (-10, 6, 0)), (31, (-10, 6, 0)), (35, (-25, -18, 0)), (39, (28, 12, 0)),
                     (44, (-12, -5, 0)), (50, (5, 2, 0)), (56, (0, 0, 0)), (84, (0, 0, 0))],
            "arm.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (24, (-30, 30, 0)), (31, (-30, 30, 0)), (34, (22, -12, 0)),
                      (60, (22, -12, 0)), (84, (0, 0, 0))],
            "fore.R": [(1, (0, 0, 0)), (12, (0, 0, 0)), (24, (-35, 0, 0)), (31, (-35, 0, 0)), (34, (40, -22, 0)),
                       (60, (40, -22, 0)), (84, (0, 0, 0))],
            "arm.L": [(1, (0, 0, 0)), (24, (0, 0, 0)), (34, (-10, -10, 0)), (60, (-10, -10, 0)), (84, (0, 0, 0))],
        }, loop=False),
        # clicked: the head turns to you in one snap and stays there, then turns back slowly
        "react": A.clip(48, {
            "head": [(1, (0, 0, 0)), (3, (0, 0, 32)), (30, (0, 0, 32)), (46, (0, 0, 0)), (48, (0, 0, 0))],
            "chest": [(1, (0, 0, 0)), (3, (0, 0, 6)), (30, (0, 0, 6)), (46, (0, 0, 0)), (48, (0, 0, 0))],
            "curl": [(1, (0, 0, 0)), (4, (0, -20, -10)), (8, (0, 10, 4)), (13, (0, -4, 0)), (18, (0, 0, 0)),
                     (30, (0, 0, 0)), (40, (0, 8, 0)), (48, (0, 0, 0))],
            "fore.R": [(1, (0, 0, 0)), (3, (-8, 0, 0)), (30, (-8, 0, 0)), (46, (0, 0, 0)), (48, (0, 0, 0))],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"roots": "root", "bell": "head", "face": "head", "curl": "curl", "scythe": "fore.R"},
               cloth={"veil": Cloth(pin="head", pin_z=0.86, pin_fade=0.06, mass=0.12, stiffness=8.0, bending=0.05,
                                    wind=(0.04, 0.12, 0.0), gust=1.5, air=1.5),
                      "ring": Cloth(pin="spine", pin_z=0.39, pin_fade=0.05, mass=0.08, stiffness=14.0, bending=1.2,
                                    air=3.0)},
               clips=clips)


# ================================================================ nan: the bonnet granny
def wrap(m, c, ctr, R, turns=2.2, th0=1.25, th1=0.12, thick=0.02, node="ball", name="wrap"):
    """A spiral of yarn wound on a ball's front face, riding on its surface (the nautilus, in yarn)."""
    pts = []
    n = int(turns * 14)
    for i in range(n + 1):
        s = i / n
        th, ph = th0 + (th1 - th0) * s, 2 * math.pi * turns * s
        pts.append((ctr[0] + R * math.sin(th) * math.cos(ph), ctr[1] - R * math.cos(th),
                    ctr[2] + R * math.sin(th) * math.sin(ph)))
    return m.tube(c, pts, [thick] * len(pts), sides=5, node=node, name=name)


def nan(m):
    """NaN (A): a lumpy pear of a stalk in a knitted shawl (the agaric's ring, cloth), under a rolled bonnet wider
    than her with a spiral bun; she knits a swatch that dangles off her needles, the strand running to a wound
    ball at her side. Round but never clean: lumps, a lean, a knit that slips out of register."""
    bones = [("root", (0, 0, 0), (0, 0, 0.2), None),
             ("spine", (0, 0, 0.2), (0, 0, 0.55), "root"),
             ("chest", (0, 0, 0.55), (0, 0, 0.88), "spine"),
             ("head", (0, 0, 0.88), (0, 0, 1.3), "chest"),
             ("arm.R", (-0.2, -0.06, 0.66), (-0.33, -0.3, 0.58), "chest"),
             ("fore.R", (-0.33, -0.3, 0.58), (-0.15, -0.45, 0.56), "arm.R"),
             ("arm.L", (0.2, -0.06, 0.66), (0.33, -0.3, 0.58), "chest"),
             ("fore.L", (0.33, -0.3, 0.58), (0.15, -0.45, 0.56), "arm.L"),
             ("ball", (0.52, -0.16, 0.0), (0.52, -0.16, 0.19), "root"),
             ("yarn.0", (0.42, -0.3, 0.26), (0.28, -0.46, 0.33), "ball"),
             ("yarn.1", (0.28, -0.46, 0.33), (0.06, -0.49, 0.45), "fore.R")]
    A = Anim(bones)
    prof = dense(rounded([(0.4, 0.0), (0.36, 0.06), (0.41, 0.22), (0.42, 0.4), (0.34, 0.6), (0.22, 0.8),
                          (0.2, 1.08), (0.15, 1.2), (0.0, 1.22)], 1, closed=False), 0.04)
    body = m.lathe(NSKIN, prof, sides=18, oval=(1.0, 0.9), name="body")
    proc.displace(body, amp=0.028, scale=2.4, seed=11, along="radial", keep_below=0.03)
    val, hgt = proc.pattern("grain", size=96, scale=14.0, seed=3)
    proc.texture(body, "nan-skin", 0.96 + 0.04 * val, hgt, normal_strength=0.8, roughness=0.8, uv=(0.0, 1.22, 1))
    roots(m, NSKIN, [-150, -70, 60, 125], 0.26, 0.58, 0.16, 0.065, seed=12)
    kodama(m, 0.0, 1.0, 0.07, 0.03, 0.085)
    # bonnet: rolled brim, tipped (the lean), knitted, five bobbles on one edge only, the bun a spiral
    rot, about = (-6, -7, 0), (0, 0, 1.1)
    bon = m.lathe(BONNET, dense(rounded([(0.15, 1.06), (0.36, 1.05), (0.44, 1.08), (0.46, 1.14), (0.41, 1.26),
                                         (0.3, 1.38), (0.16, 1.45), (0.0, 1.47)], 1, closed=False), 0.05),
                  sides=22, oval=(1.0, 0.94), rot=rot, about=about, node="bonnet", name="bonnet")
    val, hgt = tex_knit(seed=4, cols=72, rows=20)
    proc.texture(bon, "nan-bonnet", 0.88 + 0.12 * val, hgt, normal_strength=1.0, roughness=0.97, uv=(1.04, 1.47, 1))
    for i, a in enumerate((130, 152, 171, 193, 214)):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        p = turn((0.462 * ca, 0.462 * 0.94 * sa, 1.13 + 0.01 * (i % 2)), rot, about)
        m.ball(BOBBLE, p, 0.04 + 0.006 * (i % 3), sides=8, node="bonnet", name=f"bobble{i}")
    coil(m, BUN, (0.07, 0.04, 1.42), (0, 0, 1), (1, 0, 0), 0.09, turns=1.6, stem=0.05, thick=(0.05, 0.02), sides=6,
         node="bonnet", name="bun")
    # arms out under the shawl to the hands in front
    for s, nm in ((-1, "R"), (1, "L")):
        limb(m, NSKIN, [(s * 0.2, -0.06, 0.66), (s * 0.33, -0.3, 0.58), (s * 0.15, -0.45, 0.56)], 0.062, 0.05,
             name=f"arm{nm}")
        m.ball(NSKIN, (s * 0.13, -0.45, 0.56), 0.056, sides=8, name=f"hand{nm}")
    # the needles cross; each rides its hand
    m.tube(NEEDLE, [(-0.13, -0.45, 0.56), (0.17, -0.5, 0.86)], 0.018, sides=6, node="needleR", name="needle1")
    m.ball(BOBBLE, (0.17, -0.5, 0.86), 0.032, sides=6, node="needleR", name="knob1")
    m.tube(NEEDLE, [(0.13, -0.45, 0.56), (-0.18, -0.51, 0.83)], 0.018, sides=6, node="needleL", name="needle2")
    m.ball(BOBBLE, (-0.18, -0.51, 0.83), 0.032, sides=6, node="needleL", name="knob2")
    # the swatch: knitted cloth hanging off the needles
    sw = sheet(m, YARN, lambda u, v: (-0.11 + 0.22 * u, -0.48 - 0.01 * math.sin(math.pi * u), 0.695 - 0.25 * v),
               rows=9, cols=7, node="swatch", name="swatch")
    val, hgt = tex_knit(size=128, cols=11, rows=12, seed=8, drift=0.35)
    proc.texture(sw, "nan-swatch", 0.85 + 0.15 * val, hgt, normal_strength=1.2, alpha=fringe_alpha(128, 7, 0.12, seed=2),
                 roughness=0.97)
    # the shawl: the agaric's ring, knitted and tasselled, heavy wool resting on her shoulders (cloth). It follows
    # the body's own profile a little proud of it, so it settles instead of collapsing, and stops above the arms
    def body_r(z):
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            if z0 <= z <= z1 or z1 <= z <= z0:
                return r0 + (r1 - r0) * (z - z0) / ((z1 - z0) or 1e-9)
        raise SystemExit(f"nan shawl: z {z} outside the body profile")

    def shawl_fn(u, v):
        a = 2 * math.pi * u
        z = 0.885 - 0.19 * v
        r = body_r(z) + 0.012 + 0.05 * v ** 0.7
        return (r * math.cos(a), r * math.sin(a) * 0.9, z)
    sh = sheet(m, SHAWL, shawl_fn, rows=10, cols=40, closed=True, node="shawl", name="shawl")
    val, hgt = tex_knit(seed=5, cols=84, rows=16, drift=0.3)
    proc.texture(sh, "nan-shawl", 0.85 + 0.15 * val, hgt, normal_strength=1.2, alpha=fringe_alpha(256, 40, 0.16, seed=3),
                 roughness=0.98)
    # bonnet ties: two silk ribbons hanging from under the brim beside her cheeks
    tops = {}
    for s_, nm in ((-1, "R"), (1, "L")):
        tx, ty, tz = turn((s_ * 0.3, -0.12, 1.05), rot, about)
        tz += 0.03
        tops[s_] = tz
        sheet(m, BOBBLE, lambda u, v, tx=tx, ty=ty, tz=tz: (tx + (u - 0.5) * 0.05, ty - 0.01 * v, tz - 0.2 * v),
              rows=8, cols=2, node="ties", name=f"tie{nm}")

    # the ball at her side, wound in a spiral, and the strand up to the swatch
    ball = m.ball(YARN, (0.52, -0.16, 0.19), 0.19, sides=24, node="ball", name="ball")
    val, hgt = tex_wound()
    proc.texture(ball, "nan-ball", val, hgt, normal_strength=1.0, roughness=0.97, uv=(0.0, 0.38, 1))
    wrap(m, YARN2, (0.52, -0.16, 0.19), 0.192, turns=2.2, thick=0.018)
    limb(m, YARN, [(0.42, -0.3, 0.26), (0.28, -0.46, 0.33), (0.06, -0.49, 0.45)], 0.016, 0.016, name="strand",
         sides=6)

    Z = (0, 0, 0)
    clips = {
        # knitting: the needles go turn about, with a stutter (a double tap) where the count slips; a head tic
        "idle": A.clip(48, {
            "fore.R": [(1, Z), (7, (10, 0, -6)), (13, Z), (19, (10, 0, -6)), (25, Z), (27, (7, 0, -4)),
                       (29, Z), (31, (7, 0, -4)), (37, (10, 0, -6)), (48, Z)],
            "fore.L": [(1, Z), (4, (-8, 0, 6)), (10, Z), (16, (-8, 0, 6)), (22, Z), (34, (-8, 0, 6)), (42, Z),
                       (48, Z)],
            "head": [(1, Z), (14, (0, 4, 0)), (29, (0, -2, 0)), (31, (2, -2, 6)), (33, (0, -2, -3)), (36, (0, -2, 0)),
                     (42, (2, 1, 0)), (48, Z)],
            "chest": [(1, Z), (24, (0, -2.5, 0)), (48, Z)],
            "spine": [(1, Z), (30, (0, 1.5, 0)), (48, Z)],
        }),
        # she reaches out and touches; then nothing adds up: her head rattles, the ball unwinds a quarter turn
        "signature": A.clip(72, {
            "spine": [(1, Z), (10, (-3, 0, 0)), (20, (7, 0, -6)), (26, (7, 0, -6)), (44, (2, 2, 0)), (60, Z), (72, Z)],
            "chest": [(1, Z), (10, (-4, 0, 0)), (20, (8, 0, -8)), (26, (8, 0, -8)), (29, (8, 2, -6)),
                      (32, (8, -2, -9)), (44, (0, 3, 0)), (60, Z), (72, Z)],
            "arm.R": [(1, Z), (10, (10, 0, 5)), (20, (-40, 0, 12)), (26, (-40, 0, 12)), (40, (-10, 0, 0)), (54, Z),
                      (72, Z)],
            "fore.R": [(1, Z), (10, (8, 0, 0)), (20, (-20, 0, -50)), (26, (-20, 0, -50)), (40, (0, 0, -10)), (54, Z),
                       (72, Z)],
            "arm.L": [(1, Z), (20, (-8, 0, 0)), (40, Z), (72, Z)],
            "head": [(1, Z), (10, (-4, 0, 0)), (20, (6, 0, -10)), (26, (6, 0, -10)), (28, (4, 6, 14)),
                     (30, (2, -4, -8)), (33, (6, 8, 16)), (35, (2, -2, -5)), (38, (4, 5, 9)), (42, (-4, 14, 0)),
                     (52, (-4, 14, 0)), (62, Z), (72, Z)],
            "ball": [(1, Z), (22, Z), (34, (0, 0, -40)), (38, (0, 0, -34)), (72, (0, 0, -34))],
            # knitting resumes at the end
            "fore.L": [(1, Z), (54, Z), (60, (-8, 0, 6)), (66, Z), (72, Z)],
        }, loop=False),
        # clicked: a start (bonnet thrown back, needles up), an overshoot, then she fidgets back into place
        "react": A.clip(40, {
            "head": [(1, Z), (4, (-14, 0, 0)), (9, (6, 0, 0)), (14, (-3, 0, 0)), (20, (0, 0, 6)), (24, (0, 0, -4)),
                     (30, (0, 2, 0)), (40, Z)],
            "chest": [(1, Z), (4, (-7, 0, 0)), (9, (3, 0, 0)), (16, Z), (40, Z)],
            "arm.R": [(1, Z), (4, (-50, 0, 0)), (9, (-28, 0, 0)), (18, (-6, 0, 0)), (28, Z), (40, Z)],
            "arm.L": [(1, Z), (4, (-55, 0, 0)), (9, (-32, 0, 0)), (18, (-4, 0, 0)), (28, Z), (40, Z)],
            "fore.R": [(1, Z), (24, Z), (27, (8, 0, -4)), (30, Z), (40, Z)],
            "ball": [(1, Z), (4, (0, -6, 0)), (8, (0, 4, 0)), (14, Z), (40, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"roots": "root", "face": "head", "bonnet": "head", "needleR": "fore.R", "needleL": "fore.L",
                      "ball": "ball"},
               carry=["ball"],
               cloth={"shawl": Cloth(pin="chest", pin_z=0.86, pin_fade=0.05, mass=0.3, stiffness=18.0, bending=2.5,
                                     air=2.0),
                      "swatch": Cloth(pin="fore.R", pin_z=0.68, mass=0.15, stiffness=12.0, bending=0.3, air=2.0,
                                      collide_rigid=False),
                      "ties": Cloth(pin="head", pin_fn=lambda co: 1.0 if co.z > tops[1 if co.x > 0 else -1] - 0.03
                                    else 0.0, mass=0.05, stiffness=10.0, bending=0.1, air=1.5,
                                    wind=(0.02, 0.05, 0.0), gust=1.0)},
               clips=clips)


# ================================================================ bot: the shelf-cap terminal
def spike(m, c, at, d, length, r, node, name):
    """One spine (soot-sprite fuzz, Haeckel's radial spines): a cone along d."""
    from mathutils import Vector
    at, d = Vector(at), Vector(d).normalized()
    m.tube(c, [tuple(at), tuple(at + d * length * 0.55), tuple(at + d * length)], [r, r * 0.6, 0.0], sides=5,
           node=node, name=name)


def bot(m):
    """Kernel bot (A): a square trunk of riveted bark panels on a root base of cables, a screen with the kodama face
    lit on it, under a square shelf cap with gills in rows underneath. Everything on a grid; the one exception is the
    fiddlehead antenna (and a bracket fungus that has taken hold of one side)."""
    bones = [("root", (0, 0, 0), (0, 0, 0.15), None),
             ("spine", (0, 0, 0.15), (0, 0, 0.52), "root"),
             ("chest", (0, 0, 0.52), (0, 0, 1.0), "spine"),
             ("cap", (0, 0.2, 1.06), (0, 0.2, 1.3), "chest"),
             ("ant", (-0.2, 0.06, 1.36), (-0.2, 0.06, 1.5), "cap"),
             ("arm.R", (-0.18, -0.02, 0.7), (-0.36, -0.05, 0.6), "chest"),
             ("fore.R", (-0.36, -0.05, 0.6), (-0.4, -0.1, 0.44), "arm.R"),
             ("arm.L", (0.18, -0.02, 0.7), (0.36, -0.05, 0.6), "chest"),
             ("fore.L", (0.36, -0.05, 0.6), (0.4, -0.1, 0.44), "arm.L")]
    A = Anim(bones)
    # the trunk is two modules: a root-flared base that flexes, and the screen block above a collar, which turns
    # like a turret (a clean seam, no twisted box)
    prof = dense([(0.5, 0.0), (0.46, 0.04), (0.39, 0.12), (0.35, 0.25), (0.34, 0.5), (0.0, 0.52)], 0.045)
    trunk = m.lathe(BARK, prof, sides=4, twist=45, oval=(1.0, 0.8), smooth=False, name="trunk")
    uv_lathe_arc(trunk, prof)
    val, hgt = tex_panels(seed=2, ny=4)
    proc.texture(trunk, "bot-panels", val, hgt, normal_strength=1.5, roughness=0.6, interp="Linear")
    m.lathe(CABLE, [(0.0, 0.49), (0.365, 0.49), (0.365, 0.555), (0.0, 0.555)], sides=4, twist=45, oval=(1.0, 0.8),
            smooth=False, node="rivets", name="collar")
    block = m.lathe(BARK, dense([(0.34, 0.54), (0.34, 0.9), (0.33, 1.06), (0.0, 1.08)], 0.06), sides=4, twist=45,
                    oval=(1.0, 0.8), smooth=False, node="face", name="block")
    val, hgt = tex_panels(seed=3, ny=3)
    proc.texture(block, "bot-block", val, hgt, normal_strength=1.5, roughness=0.6, uv=(0.54, 1.08, 1), interp="Linear")
    roots(m, CABLE, [-125, -40, 20, 160], 0.18, 0.52, 0.13, 0.05, tip=True, tip_c=SHELF, seed=21, name="cable")
    # the screen, its bezel and a grid of rivets around it
    m.slab(SHELF, rounded([(-0.185, 0.51), (0.185, 0.51), (0.185, 0.94), (-0.185, 0.94)], 1), 0.03,
           loc=(0, -0.19, 0), node="face", name="bezel")
    m.slab(SCREEN, rounded([(-0.15, 0.55), (0.15, 0.55), (0.15, 0.9), (-0.15, 0.9)], 1), 0.03, loc=(0, -0.2, 0),
           node="face", name="screen")
    kodama(m, 0.0, 0.78, 0.06, 0.032, 0.13, c=PHOS, glow=True)
    for i, z in enumerate((0.25, 0.4, 0.58, 0.73, 0.88, 1.0)):
        for s in (-1, 1):
            m.stick(RIVET, (s * 0.212, -3, z), (0, 1, 0), 0.018, scale=(1, 1, 0.6), sides=6,
                    node="face" if z > 0.5 else "rivets", name=f"rivet{i}{'LR'[s > 0]}")
    # the shelf cap: square, chamfered, tipped; gills in strict rows under its overhang; three bristles on its back
    rot, about = (0, -5, 0), (0, 0, 1.05)
    cap_f = rounded(mirror_x([(0.0, 1.4), (0.42, 1.38), (0.56, 1.26), (0.6, 1.12), (0.52, 1.03), (0.2, 1.0),
                              (0.0, 1.0)]), 1)
    cap_s = rounded([(-0.5, 1.12), (-0.46, 1.26), (-0.34, 1.38), (0.36, 1.38), (0.48, 1.26), (0.5, 1.12),
                     (0.44, 1.03), (-0.44, 1.03)], 1)
    cap = m.carve(SHELF, cap_f, cap_s, rot=rot, about=about, node="cap", name="cap")
    uv_cap(cap)
    val, hgt = tex_capzones(seed=5)
    proc.texture(cap, "bot-cap", val, hgt, normal_strength=1.0, roughness=0.7, interp="Linear")
    for i in range(18):
        x = -0.5 + i * (1.0 / 17)
        if abs(x) < 0.28:
            continue
        zb = 1.035 if abs(x) < 0.45 else 1.05
        m.box(CABLE, turn((x, 0.0, zb), rot, about), (0.014, 0.8, 0.05), rot=rot, name=f"gill{i}", node="cap")
    for i, (x, y) in enumerate(((0.28, 0.3), (0.38, 0.22), (0.16, 0.33))):
        spike(m, SHELF, turn((x, y, 1.33), rot, about), (0.25, 0.7, 0.9), 0.15 - 0.025 * i, 0.035, node="cap",
              name=f"bristle{i}")
    coil(m, RIVET, (-0.2, 0.06, 1.34), (0, 0, 1), (-1, 0, 0), 0.1, turns=1.5, stem=0.16, thick=(0.03, 0.016),
         node="antenna", name="antenna")
    m.ball(PHOS, (-0.3, 0.06, 1.5), 0.035, glow=True, node="antenna", name="bud")
    # a bracket fungus on the left flank: the trunk is wood after all
    shelf = rounded([(0.0, 0.0), (0.12, 0.0), (0.15, 0.03), (0.13, 0.07), (0.06, 0.09), (0.0, 0.1)], 1,
                    closed=False)
    for i, (z, sc) in enumerate(((0.3, 1.0), (0.42, 0.7))):
        m.lathe(FUNGUS, [(r * sc, zz * sc) for r, zz in shelf], loc=(0.235, 0.02, z), oval=(1.0, 0.8), sides=10,
                node="rivets", name=f"bracket{i}")
    # a paper tag strung from the lid's front gill: its inventory label (stiff card cloth)
    tag = sheet(m, TAG, lambda u, v: (0.335 + 0.095 * u, -0.38, 1.065 - 0.22 * v), rows=6, cols=3, node="tag",
                name="tag")
    val, hgt = tex_fibre(size=64, seed=12)
    proc.texture(tag, "bot-tag", 0.92 + 0.08 * val, hgt, normal_strength=1.0, roughness=0.9)
    # arms: hattifattener arms at mid-height, small mitts
    for s, nm in ((-1, "R"), (1, "L")):
        limb(m, SHELF, [(s * 0.17, -0.02, 0.7), (s * 0.36, -0.05, 0.6), (s * 0.4, -0.1, 0.46)], 0.042, 0.036,
             name=f"arm{nm}")
        m.ball(BARK, (s * 0.4, -0.1, 0.42), 0.06, sides=8, name=f"hand{nm}")

    Z = (0, 0, 0)
    # one beat = 12 frames (120 bpm); LINEAR keys: no easing, exact repeats
    tock = [(0, (0, -14, 0)), (12, (0, 14, 0)), (24, (0, -14, 0))]
    tap = [(0, Z), (3, (-14, 0, 0)), (6, Z), (12, Z)]
    stamp = [(0, Z), (6, Z), (12, (-70, 0, 0)), (15, (-28, 0, 0)), (18, (-70, 0, 0)), (24, Z), (48, Z)]
    turret = [(0, Z), (6, (0, 0, 22)), (18, (0, 0, 22)), (24, Z), (30, (0, 0, -22)), (42, (0, 0, -22)), (48, Z)]
    clips = {
        # a metronome: the antenna ticks, one hand taps the trunk on every beat
        "idle": A.clip(49, {"ant": cycle(tock, 24, 2), "fore.L": cycle(tap, 12, 4) + [(49, Z)]}, interp="LINEAR"),
        # the routine, twice, identically: turn, stamp, turn back; turn the other way, stamp with the other hand.
        # The lid clacks on each stamp, the antenna jumps
        "signature": A.clip(97, {
            "chest": cycle(turret, 48, 2),
            "arm.R": cycle(stamp, 48, 2),
            "arm.L": cycle([(0, Z), (30, Z), (36, (-70, 0, 0)), (39, (-28, 0, 0)), (42, (-70, 0, 0)), (48, Z)],
                           48, 2),
            "cap": cycle([(0, Z), (15, Z), (16, (-4, 0, 0)), (18, Z), (39, Z), (40, (-4, 0, 0)), (42, Z), (48, Z)],
                         48, 2),
            "ant": cycle([(0, Z), (15, Z), (16, (0, 10, 0)), (19, Z), (39, Z), (40, (0, -10, 0)), (43, Z),
                          (48, Z)], 48, 2),
        }, interp="LINEAR"),
        # clicked: proud. It lifts its cap to you like a hat, leans back, holds, and puts it back exactly
        "react": A.clip(48, {
            "arm.R": [(1, Z), (8, (-120, 0, -20)), (30, (-120, 0, -20)), (40, Z), (48, Z)],
            "fore.R": [(1, Z), (8, (-30, 0, 0)), (30, (-30, 0, 0)), (40, Z), (48, Z)],
            "cap": [(1, Z), (8, Z), (14, (-32, 0, 0)), (28, (-32, 0, 0)), (34, Z), (48, Z)],
            "chest": [(1, Z), (8, (-5, 0, 0)), (34, (-5, 0, 0)), (40, Z), (48, Z)],
            "ant": [(1, Z), (14, Z), (15, (0, 18, 0)), (17, (0, -18, 0)), (19, (0, 18, 0)), (21, Z), (48, Z)],
        }, interp="LINEAR", loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"roots": "root", "face": "chest", "rivets": "spine", "cap": "cap", "antenna": "ant"},
               cloth={"tag": Cloth(pin="cap", pin_z=1.04, mass=0.06, stiffness=20.0, bending=6.0, air=5.0)},
               clips=clips)


# ================================================================ cow: the spotted dome
def cow(m):
    """COW (A): the cap is the head, the widest dome of the cast, ink-spotted, gills underneath, the muzzle jutting
    from its rim, spiral horns; a squat hide-patched stalk on four hoofed root-legs; a tail with a soot-sprite tuft.
    Inside the stalk waits a smaller copy, its patches placed differently: copy-on-write, it only comes out when the
    cow is written to."""
    bones = [("root", (0, 0, 0), (0, 0, 0.15), None),
             ("spine", (0, 0, 0.15), (0, 0, 0.5), "root"),
             ("neck", (0, 0, 0.5), (0, 0, 0.78), "spine"),
             ("head", (0, 0, 0.78), (0, 0, 1.0), "neck"),
             ("jaw", (0, -0.5, 0.8), (0, -0.72, 0.8), "head"),
             ("tail.0", (0.04, 0.2, 0.42), (0.06, 0.42, 0.5), "spine"),
             ("tail.1", (0.06, 0.42, 0.5), (0.08, 0.54, 0.3), "tail.0"),
             ("twin", (0, 0, -0.5), (0, 0, -0.3), "root")]   # below ground: no body vertex takes it as nearest
    A = Anim(bones)
    # the copy first, so its spots and face land on it and not on the cow around it
    m.lathe(STALKC, dense([(0.11, -0.012), (0.1, 0.05), (0.1, 0.2), (0.08, 0.28), (0.0, 0.3)], 0.05), sides=12,
            node="twin", name="twin-stalk")
    tcap = m.lathe(HIDE, dense(rounded([(0.06, 0.26), (0.2, 0.27), (0.25, 0.31), (0.24, 0.36), (0.15, 0.41),
                                        (0.0, 0.43)], 1, closed=False), 0.04), sides=16, oval=(1.0, 0.8),
                   node="twin", name="twin-cap")
    for i, (x, y, r) in enumerate(((0.12, 0.05, 0.05), (-0.1, -0.08, 0.045), (-0.04, 0.12, 0.04))):
        m.stick(SPOT, (x, y, 3), (0, 0, -1), r, scale=(1.3, 1.0, 1), disc=True, sides=8, node="twin",
                name=f"twin-spot{i}")
    m.ball(MUZZLE, (0, -0.19, 0.29), 0.045, scale=(1.3, 0.9, 0.8), sides=8, node="twin", name="twin-muzzle")
    for s in (-1, 1):
        m.stick(HOLE, (s * 0.07, -3, 0.34), (0, 1, 0), 0.014, scale=(0.8, 1.25, 1), disc=True, node="twin",
                name=f"twin-eye{s}")
    # the stalk: squat, hide-patched (texture, so the patches bend with it)
    prof = dense(rounded([(0.38, 0.0), (0.31, 0.06), (0.3, 0.25), (0.33, 0.48), (0.3, 0.7), (0.22, 0.8),
                          (0.0, 0.82)], 1, closed=False), 0.04)
    stalk = m.lathe(STALKC, prof, sides=18, oval=(1.1, 0.95), name="stalk")
    proc.displace(stalk, amp=0.012, scale=2.0, seed=31, along="radial", keep_below=0.03)
    val, hgt = tex_hide(seed=4, cut=0.66)
    proc.texture(stalk, "cow-stalk", val, hgt, normal_strength=1.0, roughness=0.72, uv=(0.0, 0.82, 1), interp="Linear")
    roots(m, STALKC, [40, 140, 222, 318], 0.22, 0.7, 0.22, 0.09, tip=True, tip_c=HOOF, seed=32, name="leg")
    # the cap: the widest dome, spotted, with gills under its rim
    cprof = rounded([(0.14, 0.74), (0.56, 0.76), (0.77, 0.82), (0.8, 0.88), (0.7, 0.97), (0.45, 1.04), (0.0, 1.07)],
                    1, closed=False)
    cap = m.lathe(HIDE, dense(cprof, 0.05), sides=28, oval=(1.0, 0.8), node="head", name="cap")
    proc.displace(cap, amp=0.01, scale=3.0, seed=33)
    val, hgt = tex_hide(seed=7, cut=2.0)
    proc.texture(cap, "cow-cap", val, hgt, normal_strength=1.0, roughness=0.7, uv=(0.74, 1.07, 1))
    for i, (x, y, r, sc) in enumerate(((0.4, -0.3, 0.12, (1.3, 0.9)), (-0.5, -0.12, 0.11, (1.0, 1.3)),
                                       (0.05, 0.12, 0.12, (1.4, 1.0)), (-0.2, -0.42, 0.075, (1.2, 0.9)),
                                       (0.62, 0.1, 0.09, (1.0, 1.2)), (-0.55, 0.32, 0.1, (1.3, 1.0)),
                                       (0.22, 0.42, 0.08, (1.0, 1.0)))):
        m.stick(SPOT, (x, y, 3), (0, 0, -1), r, scale=(*sc, 1), disc=True, sides=10, node="head", name=f"spot{i}")
    under = [(r, z) for r, z in cprof if z < 0.86]
    def z_under(r):
        for (r0, z0), (r1, z1) in zip(under, under[1:]):
            if r0 <= r <= r1:
                return z0 + (z1 - z0) * (r - r0) / (r1 - r0)
        raise SystemExit(f"cow gills: r {r} outside the cap underside")
    for i in range(36):
        th = 2 * math.pi * (i + 0.5) / 36
        d = (math.cos(th), 0.8 * math.sin(th))
        r0, r1 = 0.36, 0.74
        p0 = (r0 * d[0], r0 * d[1], z_under(r0) - 0.014)
        p1 = (r1 * d[0], r1 * d[1], z_under(r1) - 0.014)
        m.tube(SPOT, [p0, p1], [0.012, 0.008], sides=4, node="head", name=f"gill{i}")
    for s, nm in ((-1, "eyeR"), (1, "eyeL")):
        m.stick(HOLE, (s * 0.2, -3, 0.955), (0, 1, 0), 0.036, scale=(0.8, 1.25, 1), disc=True, node="head", name=nm)
    # the muzzle chews on its own bone; the third hole of the face is its mouth
    m.ball(MUZZLE, (0.0, -0.64, 0.8), 0.16, scale=(1.3, 0.9, 0.8), sides=14, node="jaw", name="muzzle")
    for s in (-1, 1):
        m.stick(HOLE, (s * 0.07, -3, 0.83), (0, 1, 0), 0.024, scale=(0.8, 1.1, 1), disc=True, node="jaw",
                name=f"nostril{s}")
    m.stick(HOLE, (0.015, -3, 0.75), (0, 1, 0), 0.03, scale=(1.3, 0.9, 1), disc=True, node="jaw", name="mouth")
    coil(m, HORN, (-0.3, -0.04, 1.0), (-0.9, 0, 0.44), (0.44, 0, 0.9), 0.085, turns=1.1, stem=0.2,
         thick=(0.07, 0.022), node="head", name="hornL")
    coil(m, HORN, (0.3, -0.04, 0.99), (0.92, 0, 0.38), (-0.38, 0, 0.92), 0.075, turns=1.1, stem=0.17,
         thick=(0.065, 0.02), node="head", name="hornR")
    # the agaric's ring at her collar: a white membrane hanging under the cap, ragged at the hem (cloth)
    def stalk_r(z):
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            if z0 <= z <= z1:
                return r0 + (r1 - r0) * (z - z0) / ((z1 - z0) or 1e-9)
        raise SystemExit(f"cow ring: z {z} outside the stalk profile")

    def cring_fn(u, v):
        a = 2 * math.pi * u
        z = 0.66 - 0.2 * v
        r = stalk_r(z) - 0.012 + 0.15 * v ** 0.7
        return (1.1 * r * math.cos(a), 0.95 * r * math.sin(a), z)
    cr = sheet(m, HIDE, cring_fn, rows=8, cols=36, closed=True, node="collar", name="collar")
    val, hgt = tex_fibre(size=256, seed=14)
    proc.texture(cr, "cow-collar", 0.96 + 0.04 * val, hgt, normal_strength=0.3,
                 alpha=fringe_alpha(256, 22, 0.25, seed=6), roughness=0.85)
    # tail: bends on two bones; the tuft is the one fuzzy edge
    limb(m, STALKC, [(0.04, 0.22, 0.42), (0.06, 0.42, 0.5), (0.075, 0.52, 0.38), (0.08, 0.54, 0.31)], 0.04, 0.026,
         name="tail")
    for i, dd in enumerate(((0.3, 0.3, -1), (-0.3, 0.5, -1), (0.0, -0.1, -1), (0.4, 0.8, -0.5), (-0.5, 0.1, -0.8))):
        spike(m, SPOT, (0.08, 0.54, 0.32), dd, 0.11 + 0.02 * (i % 2), 0.028, node="tuft", name=f"tuft{i}")

    Z = (0, 0, 0)
    O = ("loc", 1, (0, 0, 0))
    chew = [(0, Z), (12, (0, 0, 7)), (24, Z), (36, (0, 0, -7)), (48, Z)]
    clips = {
        # chewing cud; the cap drifts a beat behind the stalk; a slow tail swish
        "idle": A.clip(97, {
            "jaw": cycle(chew, 48, 2),
            "neck": [(1, Z), (48, (0, 2, 0)), (97, Z)],
            "head": [(1, Z), (14, (0, -0.5, 0)), (60, (0, 2.5, 0)), (97, Z)],
            "tail.0": [(1, Z), (30, (0, 0, 18)), (70, (0, 0, -14)), (97, Z)],
            "tail.1": [(1, Z), (40, (0, 0, 22)), (80, (0, 0, -18)), (97, Z)],
        }),
        # written to: she stops mid-chew; a lag; then the copy slides out of her side like a double exposure,
        # settles, looks at her, both chew out of step; then it slides back in
        "signature": A.clip(132, {
            "jaw": cycle(chew, 48, 1)[:3] + [(22, (0, 0, 5)), (60, (0, 0, 5)), (72, (0, 0, -6)), (84, (0, 0, 6)),
                                             (96, (0, 0, -6)), (108, Z), (132, Z)],
            "twin": [O, ("loc", 30, (0, 0, 0)), ("loc", 48, (0.82, -0.12, 0)), ("loc", 53, (0.86, -0.13, 0)),
                     ("loc", 60, (0.82, -0.12, 0)), ("loc", 104, (0.82, -0.12, 0)), ("loc", 126, (0, 0, 0)),
                     (1, Z), (56, Z), (64, (0, 0, -28)), (70, (0, 0, -20)), (90, (0, 0, -20)), (100, Z), (132, Z)],
            "spine": [(1, Z), (30, Z), (42, (0, -4, 0)), (56, (0, 1, 0)), (66, Z), (132, Z)],
            "neck": [(1, Z), (32, Z), (46, (0, -3, 0)), (60, (0, 1, 4)), (70, (0, 0, 8)), (96, (0, 0, 8)),
                     (112, Z), (132, Z)],
            "head": [(1, Z), (36, Z), (50, (0, -4, 0)), (62, (0, 2, 6)), (74, (0, 0, 10)), (98, (0, 0, 10)),
                     (116, Z), (132, Z)],
            "tail.0": [(1, Z), (44, Z), (52, (0, 14, 0)), (62, (0, -6, 0)), (72, Z), (132, Z)],
            "tail.1": [(1, Z), (48, Z), (56, (0, 20, 0)), (66, (0, -8, 0)), (76, Z), (132, Z)],
        }, loop=False),
        # clicked: nothing, nothing, then a slow heavy turn toward you, the cap arriving late; for a moment a
        # second outline slips out of her side and back
        "react": A.clip(64, {
            "neck": [(1, Z), (10, Z), (28, (0, 0, 8)), (44, (0, 0, 8)), (64, Z)],
            "head": [(1, Z), (14, Z), (34, (2, 0, 13)), (40, (1, 0, 11)), (48, (1, 0, 11)), (64, Z)],
            "jaw": [(1, Z), (24, Z), (30, (0, 0, 6)), (36, Z), (64, Z)],
            "tail.0": [(1, Z), (12, Z), (18, (0, 25, 0)), (28, (0, -8, 0)), (38, Z), (64, Z)],
            "tail.1": [(1, Z), (14, Z), (21, (0, 32, 0)), (32, (0, -10, 0)), (42, Z), (64, Z)],
            "twin": [O, ("loc", 12, (0, 0, 0)), ("loc", 18, (0.3, -0.04, 0)), ("loc", 26, (0.3, -0.04, 0)), ("loc", 38, (0, 0, 0)),
                     ("loc", 64, (0, 0, 0)), (1, Z), (64, Z)],
        }, loop=False),
    }
    return Rig(bones=bones, deform=["body"],
               rigid={"roots": "root", "twin": "twin", "head": "head", "jaw": "jaw", "tuft": "tail.1"},
               carry=["twin"],
               cloth={"collar": Cloth(pin="neck", pin_z=0.64, pin_fade=0.05, mass=0.08, stiffness=18.0, bending=5.0,
                                      air=2.5)},
               clips=clips)


CAST = {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow}
_last = {}


def _keep(fn):
    def wrapped(m):
        _last["rig"] = fn(m)
        return _last["rig"]
    return wrapped


rig.main("spirits", {k: _keep(f) for k, f in CAST.items()})
if os.environ.get("SPIRITS_BIG"):   # an inspection strip at twice the size, for the last character built
    import bpy
    arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    rig._strip(arm, _last["rig"], os.environ["SPIRITS_BIG"], per=int(os.environ.get("SPIRITS_PER", "6")), size=520)
