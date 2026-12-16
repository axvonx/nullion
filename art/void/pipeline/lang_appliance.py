"""Language `appliance` (round 6/7): every resident is a wind-up tin toy or a mid-century appliance.

Vocabulary (from the tin Robby robot, the Braun SK 5, the IBM 360 console, the ECC82 valve, the Turk, Bauhaus chess):
- bodies are either stacked DRUMS (few-sided lathe with bevelled rims) or chamfered SLAB boxes (carved from two
  chamfered outlines); which one is the per-character parameter;
- every joint (neck, shoulder, hip, axle, a prop's socket) is capped with a red enamel ring, like Robby's shoulders;
- faces are control panels: lamp-dot eyes, a dial or two, a grille of slots for a mouth;
- feet are flat wheels or rounded red tin feet; some bodies are a valve's glass capsule with the inner object shown;
- every member has a brass wind-up key on its back (the cast constant).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

TINRED = "#d23a3a"   # the joint caps and tin feet (Robby's red)
BRASS = "#d9a441"    # the wind-up key
GLASS = "#c4e4ec"    # the valve's glass


# ---------------------------------------------------------------- the vocabulary
def st(m, *a, **k):
    """m.stick after refreshing the depsgraph: the kit's ray otherwise misses parts built just before it."""
    import bpy
    bpy.context.view_layer.update()
    return m.stick(*a, **k)


def chamfer(x0, x1, z0, z1, c):
    """A chamfered rectangle outline (the slab box's corner cut)."""
    return [(x0 + c, z0), (x1 - c, z0), (x1, z0 + c), (x1, z1 - c), (x1 - c, z1), (x0 + c, z1), (x0, z1 - c), (x0, z0 + c)]


def slabbox(m, c, xs, ys, zs, ch=0.05, chy=None, **kw):
    """A slab box: carved from a chamfered front outline and a chamfered side outline."""
    return m.carve(c, chamfer(xs[0], xs[1], zs[0], zs[1], ch), chamfer(ys[0], ys[1], zs[0], zs[1], chy or ch), **kw)


def drum(m, c, r, z0, z1, b=0.03, bulge=0.0, **kw):
    """A tin drum: a lathe with bevelled rims; bulge > 0 makes a barrel."""
    if not b:
        return m.lathe(c, [(0.0, z0), (r, z0), (r, z1), (0.0, z1)], **kw)
    prof = [(0.0, z0), (r - b, z0), (r, z0 + b)]
    if bulge:
        prof.append((r + bulge, (z0 + z1) / 2))
    prof += [(r, z1 - b), (r - b, z1), (0.0, z1)]
    return m.lathe(c, prof, **kw)


def cap_x(m, x0, x1, y, z, r, node="body", name="cap"):
    """A red joint cap whose axis runs along x (shoulders, axles)."""
    a, b = min(x0, x1), max(x0, x1)
    w = b - a
    m.lathe(TINRED, [(0, 0), (r, 0), (r, w), (0, w)], loc=(a, y, z), rot=(0, 90, 0), node=node, name=name,
            sides=6 if r < 0.12 else 8)


def cap_z(m, x, y, z0, z1, r, node="body", name="ring"):
    """A red joint cap around a vertical joint (neck, waist, hip, a socket)."""
    drum(m, TINRED, r, z0, z1, b=0, loc=(x, y, 0), node=node, name=name, sides=6 if r < 0.12 else 8)


def wheel(m, x, y, z, r, w=0.07, name="wheel"):
    """A flat tin wheel, axis along x, with a red hub on its outer face."""
    s = 1 if x >= 0 else -1
    m.lathe(INK, [(0, -w / 2), (r, -w / 2), (r, w / 2), (0, w / 2)], loc=(x, y, z), rot=(0, 90, 0), name=name)
    st(m, TINRED, (x + s * 1.5, y + 0.003, z + 0.003), (-s, 0, 0), r * 0.45, disc=True, name=name + "hub")


def tinfoot(m, x, h=0.12, l=0.3, w=0.2, name="foot"):
    """Robby's rounded red tin foot, toe forward."""
    front = rounded(chamfer(x - w / 2, x + w / 2, 0.0, h, 0.035), 1)
    side = rounded([(-l * 0.62, 0.0), (l * 0.38, 0.0), (l * 0.38, h), (-l * 0.3, h), (-l * 0.62, h * 0.45)], 1)
    m.carve(TINRED, front, side, name=name)


def windkey(m, x, y_in, z, s=1.0, tilt=20, yaw=40, name="key"):
    """The cast constant: a brass wind-up key in the back. (x, y_in, z) is on the back surface; the shaft leaves
    it turned `yaw` degrees out toward +x (negative: toward -x), so the bow, a pinched figure-eight standing
    upright, shows past the body from the front and three-quarter views as well as the side."""
    L = 0.17 * s
    d = (math.sin(math.radians(yaw)), math.cos(math.radians(yaw)))
    m.tube(BRASS, [(x - d[0] * 0.05, y_in - d[1] * 0.05, z), (x + d[0] * L, y_in + d[1] * L, z)], 0.026 * s, sides=6,
           name=name + "shaft")
    pts = []
    for k in range(18):
        t = 2 * math.pi * k / 18
        f = 0.40 + 0.60 * abs(math.sin(t))
        pts.append((0.075 * s + 0.075 * s * math.cos(t) * f, 0.16 * s * math.sin(t)))
    k = L - 0.06 * s
    m.slab(BRASS, pts, 0.032 * s, loc=(x + d[0] * k, y_in + d[1] * k, z), rot=(tilt, 0, 90 - yaw), name=name + "bow")


def panelface(m, cx, cz, s=1.0, eye=AMBER, y0=-1.5, name="face", lens=None):
    """A control-panel face on whatever is in front: two lamp-dot eyes, a two-slot grille mouth.
    lens: a colour for spectacle-rims (discs) behind the lamps."""
    for k, sx in enumerate((-1, 1)):
        if lens:
            st(m, lens, (cx + sx * 0.068 * s, y0, cz + 0.05 * s), (0, 1, 0), 0.052 * s, disc=True, name=f"{name}lens{k}")
        st(m, eye, (cx + sx * 0.068 * s, y0, cz + 0.05 * s), (0, 1, 0), 0.026 * s, glow=True, name=f"{name}eye{k}")
    for k, dz in enumerate((-0.045, -0.085)):
        st(m, INK, (cx, y0, cz + dz * s), (0, 1, 0), 0.05 * s, scale=(1.3 - 0.25 * k, 0.22, 0.4), sides=4, name=f"{name}grille{k}")


def hood(m, cx, cy, z0, s=1.0, name="hood"):
    """The reaper's hood: a tin cowl carved from a domed front and a forward-leaning side; a dark face window
    with lamp eyes and a grille; the chauffeur's flat cap with a chrome peak on top. Returns the cap's top z."""
    W, H, D = 0.2 * s, 0.44 * s, 0.19 * s
    front = rounded(mirror_x([(0.0, z0 + H), (0.12 * s, z0 + H - 0.015 * s), (W, z0 + H - 0.12 * s),
                              (W * 1.03, z0 + 0.14 * s), (W * 0.8, z0)]), 1)
    side = rounded([(-D, z0 + 0.16 * s), (-D * 0.8, z0 + H - 0.08 * s), (-0.02 * s, z0 + H), (D * 0.9, z0 + H - 0.14 * s),
                    (D, z0), (-D * 0.85, z0)], 1)
    m.carve(ROBE, front, side, loc=(cx, cy, 0), name=name)
    st(m, HOLLOW, (cx, cy - 1.5, z0 + 0.2 * s), (0, 1, 0), 0.125 * s, scale=(0.95, 1.1, 1), disc=True, name=name + "win")
    panelface(m, cx, z0 + 0.2 * s, s * 0.95, name=name + "f")
    # the chauffeur's cap: a flat turned crown, a chrome peak, a brass badge
    zt = z0 + H
    m.lathe(INK, [(0.0, zt - 0.07 * s), (0.15 * s, zt - 0.07 * s), (0.185 * s, zt + 0.01 * s), (0.245 * s, zt + 0.07 * s),
                  (0.245 * s, zt + 0.11 * s), (0.0, zt + 0.12 * s)], loc=(cx, cy, 0), name=name + "cap")
    m.slab(STEEL, rounded([(-0.15 * s, zt + 0.02 * s), (0.15 * s, zt + 0.02 * s), (0.1 * s, zt - 0.025 * s),
                           (-0.1 * s, zt - 0.025 * s)], 1), 0.13 * s, loc=(cx, cy - 0.2 * s, 0), rot=(-14, 0, 0),
           about=(cx, cy - 0.2 * s, zt), name=name + "peak")
    st(m, BRASS, (cx, cy - 1.5, zt + 0.065 * s), (0, 1, 0), 0.03 * s, glow=False, name=name + "badge")
    return zt + 0.12 * s


def scythe(m, x, y, z0, z1, reach=0.98, hand=None):
    """The focal prop: a wooden shaft set in a red socket ring, a chrome crescent blade sweeping across over the
    head (in the front plane, so it reads from the front), with a lit edge."""
    m.tube(WOOD, [(x, y, z0), (x, y, z1)], 0.027, sides=6, node="scythe", name="shaft")
    cap_z(m, x, y, z1 - 0.1, z1 - 0.04, 0.045, node="scythe", name="bladering")
    L = reach
    blade = rounded([(x + 0.05, z1 + 0.03), (x - 0.18 * L, z1 + 0.09), (x - 0.48 * L, z1 + 0.07), (x - 0.78 * L, z1 - 0.02),
                     (x - 0.98 * L, z1 - 0.19), (x - 0.7 * L, z1 - 0.08), (x - 0.38 * L, z1 - 0.03), (x - 0.02, z1 - 0.05)], 2)
    m.slab(STEEL, blade, 0.03, loc=(0, y, 0), node="scythe", name="blade")
    edge = rounded([(x - 0.96 * L, z1 - 0.18), (x - 0.7 * L, z1 - 0.075), (x - 0.38 * L, z1 - 0.025), (x - 0.15 * L, z1 - 0.02),
                    (x - 0.38 * L, z1 - 0.005), (x - 0.72 * L, z1 - 0.05)], 1)
    m.slab(WHITE, edge, 0.034, loc=(0, y, 0), node="scythe", glow=True, name="edge")
    if hand:
        m.pivot("scythe", hand)


# ---------------------------------------------------------------- reaper
def reaper(m):
    """A: the coffin-cabinet. A tall slab case cut as a coffin (widest at the shoulders), rolling on four tin wheels,
    a tin cowl on top with a face-window and a chauffeur's cap; the scythe in the right claw."""
    slabbox(m, BOTDARK, (-0.2, 0.2), (-0.14, 0.14), (0.05, 0.16), ch=0.03, name="chassis")
    for sx in (-1, 1):
        for sy in (-1, 1):
            wheel(m, sx * 0.225, sy * 0.09, 0.07, 0.07, w=0.06, name=f"wheel{sx}{sy}")
    front = rounded(mirror_x([(0.17, 1.17), (0.3, 0.96), (0.22, 0.14)]), 1)
    side = rounded([(-0.16, 1.17), (0.14, 1.17), (0.18, 0.96), (0.15, 0.14), (-0.18, 0.14), (-0.21, 0.96)], 1)
    m.carve(ROBE, front, side, name="coffin")
    # a lid seam: a second, inset coffin panel on the front, and two rows of brass buttons (the uniform)
    inner = rounded(mirror_x([(0.11, 1.08), (0.21, 0.93), (0.15, 0.24)]), 1)
    m.slab(VIOLET, inner, 0.03, loc=(0, -0.2, 0), rot=(-1.5, 0, 0), about=(0, -0.2, 0.6), name="lid")
    for k, z in enumerate((0.86, 0.7, 0.54)):
        for sx in (-1, 1):
            st(m, BRASS, (sx * 0.07, -1.5, z), (0, 1, 0), 0.026, sides=4, name=f"btn{k}{sx}")
    cap_z(m, 0, 0, 1.13, 1.2, 0.13, name="neck")
    hood(m, 0, 0, 1.17)
    # arms: red shoulder caps on the coffin's shoulders, tin tubes, black claws
    for sx in (-1, 1):
        cap_x(m, sx * 0.27, sx * 0.35, 0.0, 0.95, 0.075, name=f"shoulder{sx}")
    hand = (0.47, -0.12, 0.8)
    m.tube(ROBE, [(0.33, 0, 0.95), (0.42, -0.06, 0.87), hand], [0.055, 0.05, 0.045], name="armR")
    m.ball(INK, hand, 0.055, sides=6, name="handR")
    m.tube(ROBE, [(-0.33, 0, 0.95), (-0.41, -0.04, 0.76), (-0.39, -0.1, 0.6)], [0.055, 0.05, 0.045], name="armL")
    m.ball(INK, (-0.39, -0.1, 0.58), 0.055, sides=6, name="handL")
    scythe(m, 0.47, -0.12, 0.02, 1.9, reach=1.0, hand=hand)
    windkey(m, 0.1, 0.15, 0.72, s=1.25, yaw=50)


def reaper__b(m):
    """B: the Turk at the wheel. Driver and bus are one piece of furniture: a wide slab dashboard-cabinet on two
    big wheels with a grille and headlamps, the hooded half-figure on top steering, the scythe socketed like a flag."""
    slabbox(m, ROBE, (-0.5, 0.5), (-0.28, 0.28), (0.14, 0.72), ch=0.07, name="cabinet")
    m.slab(CREAM, rounded(chamfer(-0.34, 0.34, 0.24, 0.52, 0.04), 1), 0.04, loc=(0, -0.285, 0), name="grillepanel")
    for k, z in enumerate((0.3, 0.355, 0.41, 0.465)):
        m.box(INK, (0, -0.307, z), (0.54, 0.012, 0.022), name=f"slot{k}")
    for sx in (-1, 1):
        st(m, AMBER, (sx * 0.41, -1.5, 0.6), (0, 1, 0), 0.05, glow=True, name=f"lamp{sx}")
        wheel(m, sx * 0.535, 0.0, 0.2, 0.2, w=0.08, name=f"wheel{sx}")
    # the driver: a tapering tin drum torso, red neck cap, the hood
    m.lathe(ROBE, [(0, 0.7), (0.21, 0.7), (0.23, 0.75), (0.19, 0.95), (0.15, 1.06), (0, 1.06)], loc=(0, 0.08, 0), name="torso")
    cap_z(m, 0, 0.08, 1.03, 1.09, 0.11, name="neck")
    hood(m, 0, 0.08, 1.06, s=0.85)
    # the steering wheel on its column, the left claw on the rim
    m.tube(STEEL, [(0, -0.22, 0.7), (0, -0.17, 0.88)], 0.025, sides=6, name="column")
    m.lathe(STEEL, [(0, -0.025), (0.12, -0.025), (0.14, 0.0), (0.12, 0.025), (0, 0.025)], loc=(0, -0.16, 0.89),
            rot=(-50, 0, 0), sides=10, name="steer")
    cap_x(m, -0.24, -0.17, 0.08, 0.98, 0.06, name="shoulderL")
    cap_x(m, 0.17, 0.24, 0.08, 0.98, 0.06, name="shoulderR")
    m.tube(ROBE, [(-0.22, 0.08, 0.98), (-0.2, -0.04, 0.93), (-0.12, -0.15, 0.92)], 0.045, name="armL")
    m.ball(INK, (-0.11, -0.16, 0.92), 0.045, sides=6, name="handL")
    hand = (0.37, -0.02, 1.02)
    m.tube(ROBE, [(0.22, 0.08, 0.98), (0.31, 0.04, 1.01), hand], 0.045, name="armR")
    m.ball(INK, hand, 0.05, sides=6, name="handR")
    cap_z(m, 0.37, -0.02, 0.68, 0.79, 0.05, name="socket")
    scythe(m, 0.37, -0.02, 0.7, 1.92, reach=0.95, hand=hand)
    windkey(m, -0.3, 0.27, 0.46, s=1.45, yaw=-50)


# ---------------------------------------------------------------- nan
def _nan_head(m, z0, s=1.0):
    """Nan's tin-can head: a skin drum, a white hair dome, a knob of a bun set off-centre; spectacle lamps, rouge
    dials, a grille mouth."""
    drum(m, SKIN, 0.19 * s, z0, z0 + 0.3 * s, b=0.04, name="head")
    m.lathe(HAIR, [(0.0, z0 + 0.22 * s), (0.2 * s, z0 + 0.22 * s), (0.21 * s, z0 + 0.3 * s), (0.16 * s, z0 + 0.39 * s),
                   (0.0, z0 + 0.42 * s)], name="hair")
    drum(m, HAIR, 0.085 * s, z0 + 0.36 * s, z0 + 0.5 * s, b=0.025, loc=(0.06 * s, 0.03, 0), rot=(0, 14, 0),
         about=(0.06 * s, 0.03, z0 + 0.36 * s), name="bun")
    panelface(m, 0, z0 + 0.11 * s, s * 0.95, eye=BLUE, lens=STEEL, name="f")
    for k, sx in enumerate((-1, 1)):
        st(m, BLUSH, (sx * 0.135 * s, -1.5, z0 + 0.06 * s), (0, 1, 0), 0.034 * s, disc=True, name=f"dial{k}")


def _knitting(m, cz, y, w=0.25, yarn_to=None, swatch=GREEN):
    """Two steel needles crossed in an X with red knob ends, the swatch hanging from the cross, the yarn running off.
    Returns the two hand points."""
    a0, a1 = (-w, y, cz - 0.17), (w * 0.9, y - 0.02, cz + 0.18)
    b0, b1 = (w, y, cz - 0.17), (-w * 0.8, y - 0.02, cz + 0.19)
    m.tube(STEEL, [a0, a1], 0.02, sides=4, node="knit", name="needleA")
    m.tube(STEEL, [b0, b1], 0.02, sides=4, node="knit", name="needleB")
    for k, p in enumerate((a1, b1)):
        m.ball(TINRED, p, 0.03, sides=6, node="knit", name=f"knob{k}")
    sw = rounded([(-0.1, cz + 0.01), (0.1, cz + 0.01), (0.12, cz - 0.17), (0.06, cz - 0.21), (0.0, cz - 0.17),
                  (-0.06, cz - 0.21), (-0.12, cz - 0.17)], 1)
    m.slab(swatch, sw, 0.03, loc=(0, y - 0.01, 0), node="knit", name="swatch")
    if yarn_to:
        m.tube(swatch, [(0.07, y - 0.01, cz - 0.17)] + yarn_to, 0.022, sides=4, node="knit", name="yarn")
    t = 0.3
    return (a0[0] + (a1[0] - a0[0]) * t, y, a0[2] + (a1[2] - a0[2]) * t), (b0[0] + (b1[0] - b0[0]) * t, y, b0[2] + (b1[2] - b0[2]) * t)


def nan(m):
    """A: the tin granny. Stacked drums: a two-tier tin skirt, a barrel cardigan, a tin-can head, each joint capped
    red; red tin feet; knitting in front, the yarn running down to a turned ball at her feet."""
    for sx in (-1, 1):
        tinfoot(m, sx * 0.13, h=0.11, l=0.34, w=0.17, name=f"foot{sx}")
    drum(m, PINK, 0.5, 0.08, 0.27, b=0.05, name="skirt1")
    cap_z(m, 0, 0, 0.25, 0.3, 0.4, name="tier")
    drum(m, PINK, 0.37, 0.28, 0.6, b=0.04, name="skirt2")
    cap_z(m, 0, 0, 0.58, 0.63, 0.27, name="waist")
    drum(m, CREAM, 0.23, 0.61, 0.98, b=0.05, bulge=0.02, name="cardigan")
    for k, z in enumerate((0.76, 0.86)):
        st(m, TINRED, (0.0, -1.5, z), (0, 1, 0), 0.022, sides=4, name=f"btn{k}")
    cap_z(m, 0, 0, 0.96, 1.01, 0.12, name="neck")
    _nan_head(m, 0.99)
    # the yarn ball: a turned ball with two wound bands, at her right foot
    bc = (0.5, -0.36, 0.0)
    m.lathe(GREEN, [(0, 0), (0.09, 0.015), (0.135, 0.12), (0.09, 0.225), (0, 0.24)], loc=bc, name="ball")
    m.lathe(GREEN, [(0.14, 0.09), (0.145, 0.12), (0.14, 0.15)], loc=bc, rot=(60, 0, 30), about=(bc[0], bc[1], 0.12),
            name="wind")
    hl, hr = _knitting(m, 0.86, -0.38, yarn_to=[(0.3, -0.48, 0.55), (0.48, -0.4, 0.24)])
    for sx, h in ((-1, hl), (1, hr)):
        cap_x(m, sx * 0.21, sx * 0.28, 0.0, 0.9, 0.065, name=f"shoulder{sx}")
        m.tube(CREAM, [(sx * 0.25, 0, 0.9), (sx * 0.26, -0.2, 0.82), h], [0.055, 0.05, 0.045], name=f"arm{sx}")
        m.ball(SKIN, h, 0.045, sides=6, name=f"hand{sx}")
    m.pivot("knit", ((hl[0] + hr[0]) / 2, hl[1], hl[2]))
    windkey(m, -0.12, 0.2, 0.82, s=1.1, yaw=-50)


def nan__b(m):
    """B: the valve granny. Her body is a radio valve: a glass capsule cage on pin feet with the yarn ball inside
    it like the valve's electrode, a chrome collar, and the granny on top knitting from the yarn it feeds her."""
    for k in range(5):
        a = 2 * math.pi * (k + 0.5) / 5
        m.tube(STEEL, [(0.16 * math.cos(a), 0.16 * math.sin(a), 0.0), (0.16 * math.cos(a), 0.16 * math.sin(a), 0.15)],
               0.022, sides=4, name=f"pin{k}")
    drum(m, BOTDARK, 0.3, 0.12, 0.26, b=0.03, name="base")
    for k in range(6):
        a = 2 * math.pi * k / 6
        c, s_ = math.cos(a), math.sin(a)
        m.tube(GLASS, [(0.27 * c, 0.27 * s_, 0.24), (0.31 * c, 0.31 * s_, 0.42), (0.31 * c, 0.31 * s_, 0.66),
                       (0.27 * c, 0.27 * s_, 0.87)], 0.022, sides=4, name=f"glass{k}")
    m.tube(STEEL, [(0, 0, 0.24), (0, 0, 0.36)], 0.04, sides=6, name="stem")
    m.lathe(GREEN, [(0, 0.33), (0.12, 0.36), (0.19, 0.47), (0.19, 0.57), (0.12, 0.68), (0, 0.71)], name="ball")
    drum(m, STEEL, 0.31, 0.84, 0.95, b=0.03, name="collar")
    cap_z(m, 0, 0, 0.93, 0.98, 0.25, name="waist")
    drum(m, CREAM, 0.22, 0.96, 1.17, b=0.04, bulge=0.02, name="shawl")
    cap_z(m, 0, 0, 1.15, 1.2, 0.1, name="neck")
    _nan_head(m, 1.18, s=0.92)
    hl, hr = _knitting(m, 1.02, -0.33, w=0.22, swatch=PINK,
                       yarn_to=[(0.08, -0.3, 0.78), (0.08, -0.2, 0.62), (0.05, -0.1, 0.56)])
    for sx, h in ((-1, hl), (1, hr)):
        cap_x(m, sx * 0.2, sx * 0.27, 0.0, 1.09, 0.055, name=f"shoulder{sx}")
        m.tube(CREAM, [(sx * 0.24, 0, 1.09), (sx * 0.25, -0.18, 1.0), h], [0.048, 0.044, 0.04], name=f"arm{sx}")
        m.ball(SKIN, h, 0.04, sides=6, name=f"hand{sx}")
    m.pivot("knit", ((hl[0] + hr[0]) / 2, hl[1], hl[2]))
    windkey(m, 0.13, 0.27, 0.895, s=1.05, tilt=-20, yaw=50)


# ---------------------------------------------------------------- bot
def bot(m):
    """A: the console. An IBM-360 slab with a sloped lamp panel and three square buttons, rolling on two wheels;
    a Braun radio for a head (off-white case, wooden cheeks) whose screen is the face; one arm waving."""
    for sx in (-1, 1):
        wheel(m, sx * 0.3, 0.02, 0.15, 0.15, w=0.07, name=f"wheel{sx}")
    side = rounded([(-0.26, 0.1), (0.2, 0.1), (0.2, 0.95), (-0.12, 0.95), (-0.26, 0.6)], 1)
    m.carve(BOT, rounded(chamfer(-0.27, 0.27, 0.1, 0.95, 0.06), 1), side, name="console")
    for i, z in enumerate((0.64, 0.72, 0.8)):
        for j, x in enumerate((-0.165, -0.055, 0.055, 0.165)):
            st(m, AMBER if (i + j) % 2 else GREEN, (x, -1.5, z), (0, 1, 0), 0.026, glow=True, sides=4, name=f"lamp{i}{j}")
    for k, (x, c) in enumerate(((-0.11, TINRED), (0.0, BLUE), (0.11, GREEN))):
        m.box(c, (x, -0.27, 0.34), (0.08, 0.04, 0.08), name=f"button{k}")
    m.box(BOTDARK, (0, -0.265, 0.2), (0.36, 0.03, 0.05), name="kick")
    cap_z(m, 0, 0.0, 0.93, 1.02, 0.1, name="neck")
    # the head: a Braun case with wooden cheeks, a screen face set left, a grille and a dial on the right
    slabbox(m, CREAM, (-0.33, 0.33), (-0.17, 0.15), (1.0, 1.4), ch=0.07, chy=0.05, name="head")
    for sx in (-1, 1):
        m.carve(WOOD, [(sx * 0.32, 0.97), (sx * 0.38, 0.97), (sx * 0.38, 1.43), (sx * 0.32, 1.43)],
                rounded(chamfer(-0.19, 0.17, 0.98, 1.42, 0.05), 1), name=f"cheek{sx}")
    m.slab(HOLLOW, rounded(chamfer(-0.25, 0.1, 1.07, 1.33, 0.04), 1), 0.03, loc=(0, -0.175, 0), name="screen")
    for k, x in enumerate((-0.15, -0.01)):
        m.box(GREEN, (x, -0.193, 1.23), (0.04, 0.01, 0.07), glow=True, name=f"eye{k}")
    m.box(GREEN, (-0.08, -0.193, 1.14), (0.14, 0.01, 0.02), glow=True, name="mouth")
    for k, x in enumerate((0.16, 0.2, 0.24)):
        m.box(INK, (x, -0.178, 1.28), (0.012, 0.02, 0.13), name=f"slot{k}")
    st(m, STEEL, (0.2, -1.5, 1.12), (0, 1, 0), 0.045, name="dial")
    m.tube(STEEL, [(0.14, 0.0, 1.38), (0.17, 0.01, 1.55), (0.21, 0.02, 1.68)], 0.016, sides=4, name="antenna")
    m.ball(TINRED, (0.21, 0.02, 1.7), 0.035, sides=6, name="antennaball")
    # the arms: red caps, dark tin tubes, steel claws; the left one waving
    for sx in (-1, 1):
        cap_x(m, sx * 0.25, sx * 0.33, 0.0, 0.75, 0.075, node="arms", name=f"shoulder{sx}")
    m.tube(BOTDARK, [(0.31, 0, 0.75), (0.39, -0.04, 0.6), (0.41, -0.1, 0.45)], 0.04, node="arms", name="armR")
    m.ball(STEEL, (0.41, -0.1, 0.43), 0.05, sides=6, node="arms", name="clawR")
    m.tube(BOTDARK, [(-0.31, 0, 0.75), (-0.44, -0.06, 0.8), (-0.56, -0.12, 0.84)], 0.04, node="arms", name="armL")
    m.ball(STEEL, (-0.58, -0.12, 0.85), 0.05, sides=6, node="arms", name="clawL")
    m.pivot("arms", (0, 0, 0.75))
    windkey(m, -0.16, 0.2, 0.55, s=1.2, yaw=-45)


def bot__b(m):
    """B: the Robby. Stacked drums on red tin feet: a dark enamel barrel with big red shoulder rings and a chrome
    chest box, a valve's glass dome for a head with the screen face inside it, ring ears, a pinched tip."""
    for sx in (-1, 1):
        tinfoot(m, sx * 0.15, h=0.13, l=0.32, w=0.19, name=f"foot{sx}")
        drum(m, BOTDARK, 0.085, 0.1, 0.43, b=0, loc=(sx * 0.15, 0, 0), name=f"leg{sx}")
        cap_z(m, sx * 0.15, 0, 0.38, 0.44, 0.1, name=f"hip{sx}")
    m.lathe(BOTDARK, [(0, 0.4), (0.26, 0.4), (0.3, 0.46), (0.33, 0.66), (0.3, 0.9), (0.24, 0.95), (0, 0.95)], sides=10, name="barrel")
    slabbox(m, STEEL, (-0.12, 0.12), (-0.36, -0.2), (0.56, 0.8), ch=0.025, name="chest")
    for k, x in enumerate((-0.055, 0.055)):
        st(m, AMBER, (x, -1.5, 0.74), (0, 1, 0), 0.025, glow=True, name=f"lamp{k}")
    m.box(TINRED, (0.0, -0.37, 0.64), (0.03, 0.03, 0.1), rot=(0, 18, 0), name="lever")
    cap_z(m, 0, 0, 0.93, 0.99, 0.22, name="collar")
    m.lathe(GLASS, [(0.2, 0.97), (0.235, 1.06), (0.235, 1.24), (0.18, 1.36), (0.08, 1.43), (0, 1.44)], sides=10, name="dome")
    m.lathe(STEEL, [(0.04, 1.41), (0.025, 1.47), (0.035, 1.51), (0, 1.53)], sides=6, name="tip")
    st(m, HOLLOW, (0, -1.5, 1.17), (0, 1, 0), 0.11, scale=(1.25, 0.9, 1), disc=True, name="screen")
    for k, x in enumerate((-0.05, 0.05)):
        st(m, GREEN, (x, -1.5, 1.19), (0, 1, 0), 0.024, glow=True, name=f"eye{k}")
    st(m, GREEN, (0, -1.5, 1.12), (0, 1, 0), 0.04, scale=(1.2, 0.2, 0.4), glow=True, name="mouth")
    for sx, dz in ((-1, 0.0), (1, 0.06)):
        cx, cz = sx * 0.33, 1.2 + dz
        m.tube(STEEL, [(sx * 0.21, 0, 1.17 + dz * 0.5), (sx * 0.27, 0, cz)], 0.018, sides=4, name=f"earstem{sx}")
        m.tube(STEEL, [(cx + 0.065 * math.cos(t) * -sx, 0, cz + 0.065 * math.sin(t))
                       for t in [2 * math.pi * k / 7 for k in range(8)]], 0.018, sides=4, name=f"ear{sx}")
    for sx in (-1, 1):
        cap_x(m, sx * 0.27, sx * 0.39, 0.0, 0.8, 0.105, node="arms", name=f"shoulder{sx}")
    m.tube(STEEL, [(0.37, 0, 0.8), (0.47, -0.06, 0.72), (0.5, -0.12, 0.6)], 0.04, node="arms", name="armR")
    m.ball(INK, (0.5, -0.13, 0.57), 0.055, sides=6, node="arms", name="clawR")
    m.tube(STEEL, [(-0.37, 0, 0.8), (-0.48, -0.06, 0.82), (-0.56, -0.12, 0.9)], 0.04, node="arms", name="armL")
    m.ball(INK, (-0.57, -0.13, 0.92), 0.055, sides=6, node="arms", name="clawL")
    m.pivot("arms", (0, 0, 0.8))
    windkey(m, 0.14, 0.29, 0.66, s=1.2, yaw=50)


# ---------------------------------------------------------------- cow
def _horns(m, cx, cy, ztop, spread=0.14, node="head"):
    for sx in (-1, 1):
        cap_z(m, cx + sx * spread, cy, ztop - 0.04, ztop + 0.02, 0.045, node=node, name=f"horncap{sx}")
        m.tube(STEEL, [(cx + sx * spread, cy, ztop), (cx + sx * (spread + 0.1), cy - 0.01, ztop + 0.05),
                       (cx + sx * (spread + 0.19), cy + 0.01, ztop + 0.1), (cx + sx * (spread + 0.22), cy + 0.03, ztop + 0.2)],
               [0.04, 0.034, 0.026, 0.016], sides=6,
               node=node, name=f"horn{sx}")


def cow(m):
    """A: the copier cow (copy-on-write). A Braun-white slab box on four steel legs with red hip caps, its lid
    propped up on one side with the scan light glowing out, a copy sliding out of the side tray, spots painted
    on; a box head with a pink grille muzzle, lamp eyes and steel horns."""
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = sx * 0.19, sy * 0.27
            drum(m, INK, 0.075, 0.0, 0.08, b=0, sides=6, loc=(x, y, 0), name=f"hoof{sx}{sy}")
            drum(m, STEEL, 0.06, 0.06, 0.36, b=0, sides=6, loc=(x, y, 0), name=f"leg{sx}{sy}")
            cap_z(m, x, y, 0.28, 0.34, 0.08, name=f"hip{sx}{sy}")
    slabbox(m, CREAM, (-0.3, 0.3), (-0.4, 0.42), (0.32, 0.79), ch=0.06, chy=0.07, name="body")
    # the lid, hinged on the left, propped up on the right, the scan light glowing in the gap
    slabbox(m, BOTDARK, (-0.3, 0.3), (-0.38, 0.4), (0.78, 0.83), ch=0.015, rot=(0, -12, 0), about=(-0.3, 0, 0.79), name="lid")
    m.slab(GREEN, [(-0.28, 0.785), (0.28, 0.785), (0.28, 0.895)], 0.66, loc=(0, 0.01, 0), glow=True, name="scan")
    # spots: flat painted patches on the sides and back
    for k, (o, d, r, sc) in enumerate((((1, 0.12, 0.58), (-1, 0, 0), 0.13, (1.3, 1.0, 1)),
                                       ((1, -0.22, 0.45), (-1, 0, 0), 0.07, (1, 1, 1)),
                                       ((-1, -0.05, 0.6), (1, 0, 0), 0.11, (1.4, 0.9, 1)),
                                       ((0.12, 1, 0.5), (0, -1, 0), 0.09, (1, 1.2, 1)))):
        st(m, INK, o, d, r, scale=sc, disc=True, name=f"spot{k}")
    # the copy: a steel tray out of the left side, a white sheet on it printed with a spot
    m.carve(STEEL, [(-0.28, 0.49), (-0.5, 0.56), (-0.5, 0.6), (-0.28, 0.53)], chamfer(-0.18, 0.18, 0.4, 0.7, 0.02), name="tray")
    m.carve(WHITE, [(-0.29, 0.525), (-0.54, 0.6), (-0.54, 0.635), (-0.29, 0.56)], chamfer(-0.14, 0.14, 0.4, 0.7, 0.02), name="copy")
    st(m, INK, (-0.43, 0.02, 1.5), (0, 0, -1), 0.05, scale=(1.2, 1, 1), disc=True, name="copyspot")
    # the head
    m.lathe(TINRED, [(0, 0), (0.15, 0), (0.16, 0.01), (0.16, 0.05), (0.15, 0.06), (0, 0.06)], loc=(0, -0.37, 0.68),
            rot=(90, 0, 0), node="head", name="neck")
    slabbox(m, CREAM, (-0.19, 0.19), (-0.66, -0.42), (0.56, 0.95), ch=0.05, chy=0.05, node="head", name="head")
    slabbox(m, PINK, (-0.165, 0.165), (-0.73, -0.55), (0.53, 0.72), ch=0.04, node="head", name="muzzle")
    for k, z in enumerate((0.58, 0.625, 0.67)):
        m.box(INK, (0, -0.735, z), (0.22, 0.02, 0.016), node="head", name=f"slot{k}")
    for sx in (-1, 1):
        st(m, AMBER, (sx * 0.095, -1.5, 0.84), (0, 1, 0), 0.032, glow=True, node="head", name=f"eye{sx}")
        m.slab(CREAM, rounded([(sx * 0.17, 0.9), (sx * 0.33, 0.93), (sx * 0.34, 0.87), (sx * 0.17, 0.82)], 1), 0.04,
               loc=(0, -0.5, 0), rot=(0, 0, sx * -8), about=(sx * 0.18, -0.5, 0.86), node="head", name=f"ear{sx}")
    _horns(m, 0, -0.5, 0.95)
    m.pivot("head", (0, -0.4, 0.7))
    # the tail, a tuft of ink at the end
    m.tube(STEEL, [(-0.1, 0.4, 0.7), (-0.12, 0.52, 0.62), (-0.08, 0.55, 0.44)], 0.018, sides=4, node="tail", name="tail")
    m.ball(INK, (-0.08, 0.55, 0.42), 0.04, sides=6, node="tail", name="tuft")
    m.pivot("tail", (-0.1, 0.41, 0.7))
    windkey(m, 0.2, 0.42, 0.58, s=1.1, yaw=55)


def cow__b(m):
    """B: the pull-toy churn. A white barrel body bound with red hoops, on short legs on a wooden board with four
    tin wheels and a pull-string; a tin-can head nosing forward with a pink drum muzzle."""
    slabbox(m, WOOD, (-0.32, 0.32), (-0.44, 0.44), (0.08, 0.15), ch=0.02, name="board")
    for sx in (-1, 1):
        for sy in (-1, 1):
            wheel(m, sx * 0.35, sy * 0.3, 0.09, 0.09, w=0.07, name=f"wheel{sx}{sy}")
            drum(m, STEEL, 0.055, 0.14, 0.4, b=0, sides=6, loc=(sx * 0.17, sy * 0.24, 0), name=f"leg{sx}{sy}")
    prof = [(0, -0.45), (0.22, -0.45), (0.27, -0.39), (0.31, 0.0), (0.27, 0.39), (0.22, 0.45), (0, 0.45)]
    m.lathe(CREAM, prof, loc=(0, 0, 0.6), rot=(90, 0, 0), sides=10, name="barrel")
    for k, z in enumerate((-0.28, 0.28)):
        m.lathe(TINRED, [(0.296, z - 0.03), (0.296, z + 0.03)], loc=(0, 0, 0.6), rot=(90, 0, 0), sides=10, name=f"hoop{k}")
    for k, (o, d, r, sc) in enumerate((((1, 0.06, 0.62), (-1, 0, 0), 0.1, (1.2, 1, 1)),
                                       ((-1, -0.12, 0.55), (1, 0, 0), 0.09, (1, 1.2, 1)),
                                       ((0.06, 0.1, 1.5), (0, 0, -1), 0.1, (1.3, 1, 1)))):
        st(m, INK, o, d, r, scale=sc, disc=True, name=f"spot{k}")
    # the head: a horizontal tin can poking forward and up
    m.lathe(TINRED, [(0, 0), (0.13, 0), (0.14, 0.01), (0.14, 0.05), (0.13, 0.06), (0, 0.06)], loc=(0, -0.4, 0.8),
            rot=(90, 0, 0), node="head", name="neck")
    m.lathe(CREAM, [(0, 0), (0.15, 0), (0.17, 0.03), (0.17, 0.25), (0.15, 0.28), (0, 0.28)], loc=(0, -0.44, 0.84),
            rot=(90, 0, 0), node="head", name="head")
    m.lathe(PINK, [(0, 0), (0.11, 0), (0.12, 0.02), (0.12, 0.09), (0.11, 0.11), (0, 0.11)], loc=(0, -0.7, 0.77),
            rot=(90, 0, 0), oval=(1.25, 0.85), node="head", name="muzzle")
    for k, x in enumerate((-0.05, 0.05)):
        st(m, INK, (x, -1.5, 0.76), (0, 1, 0), 0.022, sides=4, node="head", name=f"nostril{k}")
    for sx in (-1, 1):
        st(m, AMBER, (sx * 0.075, -1.5, 0.92), (0, 1, 0), 0.03, glow=True, node="head", name=f"eye{sx}")
        m.slab(CREAM, rounded([(sx * 0.15, 0.93), (sx * 0.3, 0.97), (sx * 0.31, 0.91), (sx * 0.15, 0.86)], 1), 0.04,
               loc=(0, -0.58, 0), rot=(0, 0, sx * 10), about=(sx * 0.16, -0.58, 0.9), node="head", name=f"ear{sx}")
    _horns(m, 0, -0.56, 0.99, spread=0.1)
    m.pivot("head", (0, -0.42, 0.8))
    # the tail curls up, the pull-string runs off to a red bead
    m.tube(STEEL, [(-0.06, 0.44, 0.7), (-0.08, 0.55, 0.78), (-0.04, 0.6, 0.92)], 0.018, sides=4, node="tail", name="tail")
    m.ball(INK, (-0.04, 0.6, 0.94), 0.04, sides=6, node="tail", name="tuft")
    m.pivot("tail", (-0.06, 0.45, 0.7))
    m.tube(INK, [(0.0, -0.43, 0.11), (0.06, -0.6, 0.06), (0.2, -0.74, 0.04)], 0.022, sides=4, name="string")
    m.ball(TINRED, (0.22, -0.76, 0.05), 0.05, sides=6, name="bead")
    windkey(m, 0.12, 0.44, 0.52, s=1.1, tilt=-15, yaw=50)


kit.run("appliance", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Appliance toys")
