"""Design language `tubes` (round 6/7): soft tubes.

Mary Blair's dolls, Tove Jansson's Hattifatteners, Leger's tubular figures, Charley Harper's beans. Every form is ONE
fat tube swept along a curved spine: a bean. The body and head are the same bean, split into painted bands along the
spine (the head is its top third), so nothing is a ball stacked on a cone. Limbs are thin bendy tubes with no wrists
or knees, ending in mittens; legs only when a character walks on them, otherwise the bean stands on its own flat
bottom with two mitten toes peeking out. Dot eyes. Each member gets ONE exaggerated curve, its gesture: the reaper
leans back like a lounging driver under a crook-shaped scythe, NaN hunches into her knitting, the bot waves one
noodle arm overhead, the cow's back sags into a long bean with an S tail.

Run: Blender -b --factory-startup --python lang_tubes.py -- <out_dir>
"""
import bisect
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *  # noqa: F401,F403
from mathutils import Euler, Vector

HOOD, CARDI, YARN, YARN2, SCREEN, HOOF = "#251c30", "#d8708f", "#e0484f", "#b8323c", "#18262a", "#2a2026"


def bez(ctrl, t):
    pts = [Vector(p) for p in ctrl]
    while len(pts) > 1:
        pts = [a.lerp(b, t) for a, b in zip(pts, pts[1:])]
    return pts[0]


def orient(t):
    """Euler degrees that turn +z onto the direction t (for lathe parts set on a curved spine)."""
    t = Vector(t).normalized()
    return (math.degrees(-math.asin(max(-1, min(1, t.y)))), math.degrees(math.atan2(t.x, t.z)), 0)


class Bean:
    """A bean: a curved spine (Bezier control points) and a radius profile keyed along its length (s in 0..1).
    top/bottom "round" end it in a half-dome whose radius is the last/first key; "flat" leaves a flat cap."""

    def __init__(self, ctrl, keys, top="round", bottom="flat", n=16, caps=4):
        dense = [bez(ctrl, i / 300) for i in range(301)]
        cum = [0.0]
        for a, b in zip(dense, dense[1:]):
            cum.append(cum[-1] + (b - a).length)
        self.L = cum[-1]
        self.dense, self.cum, self.keys, self.n, self.caps = dense, [c / self.L for c in cum], keys, n, caps
        self.ct = keys[-1][1] / self.L if top == "round" else 0.0
        self.cb = keys[0][1] / self.L if bottom == "round" else 0.0

    def pos(self, s):
        i = min(max(bisect.bisect_left(self.cum, s), 1), len(self.cum) - 1)
        a, b = self.cum[i - 1], self.cum[i]
        return self.dense[i - 1].lerp(self.dense[i], 0 if b == a else (s - a) / (b - a))

    def tan(self, s):
        return (self.pos(min(1, s + 0.01)) - self.pos(max(0, s - 0.01))).normalized()

    def _key(self, s):
        ks = self.keys
        if s <= ks[0][0]:
            return ks[0][1]
        for (s0, r0), (s1, r1) in zip(ks, ks[1:]):
            if s <= s1:
                u = (s - s0) / (s1 - s0)
                return r0 + (r1 - r0) * u * u * (3 - 2 * u)
        return ks[-1][1]

    def r(self, s):
        if self.ct and s > 1 - self.ct:
            u = (s - (1 - self.ct)) / self.ct
            return self._key(1 - self.ct) * math.sqrt(max(0.0, 1 - u * u))
        if self.cb and s < self.cb:
            u = (self.cb - s) / self.cb
            return self._key(self.cb) * math.sqrt(max(0.0, 1 - u * u))
        return self._key(s)

    def _ss(self):
        ss = {i / self.n for i in range(self.n + 1) if self.cb <= i / self.n <= 1 - self.ct}
        for k in range(self.caps + 1):
            th = math.radians(90 * k / self.caps)
            if self.ct:
                ss.add(1 - self.ct + self.ct * math.sin(th))
            if self.cb:
                ss.add(self.cb - self.cb * math.sin(th))
        return sorted(ss)

    def side(self, s, d, k=0.9):
        """A point on (k=1) or just inside the surface at s, toward direction d."""
        return self.pos(s) + Vector(d).normalized() * self.r(s) * k

    def band(self, m, c, a=0.0, b=1.0, grow=1.0, name="bean", **kw):
        """Paint: the stretch of the bean between s=a and s=b as its own part (grow > 1 sits proud, like a hood)."""
        ss = [a] + [s for s in self._ss() if a + 1e-4 < s < b - 1e-4] + [b]
        return m.tube(c, [self.pos(s) for s in ss], [self.r(s) * grow for s in ss], name=name, **kw)


def limb(m, c, ctrl, r0, r1=None, n=6, sides=6, name="limb", **kw):
    """A bendy tube with no joints: a Bezier through ctrl, tapering from r0 to r1."""
    Bean(ctrl, [(0, r0), (1, r1 if r1 is not None else r0)], top="flat", bottom="flat", n=n).band(
        m, c, sides=sides, name=name, **kw)


def mitten(m, c, at, d, r=0.07, thumb=(0, 0, 1), name="mitt", **kw):
    """A mitten: a short round-ended capsule along d centred at `at`, and a thumb nub toward `thumb`."""
    at, d = Vector(at), Vector(d).normalized()
    Bean([at - d * r * 1.3, at + d * r * 1.3], [(0, r), (1, r)], top="round", bottom="round", n=1, caps=2).band(
        m, c, sides=6, name=name, **kw)
    tv = Vector(thumb).normalized()
    m.ball(c, tuple(at - d * r * 0.3 + tv * r * 0.85), r * 0.45, sides=6, name=name + "-thumb", **kw)


def toes(m, c, x, y, r=0.07, z=None, name="toe"):
    """Two mitten toes peeking out from under a bean's hem, pointing forward (-y)."""
    for sgn in (-1, 1):
        m.ball(c, (x * sgn, y, z if z is not None else r * 0.8), r, scale=(1, 1.6, 0.85), sides=6, name=f"{name}{sgn}")


def dot_eyes(m, c, x, z, dx, r=0.035, big=1.25, tilt=0.0, glow=False, ring=None, name="eye"):
    """Two dot eyes, one a little bigger (never a mirror). ring: a pale disc behind each dot (Jansson's eyes)."""
    for sgn, k in ((-1, 1.0), (1, big)):
        o = (x + sgn * dx, -3, z + sgn * tilt)
        if ring:
            m.stick(ring, o, (0, 1, 0), r * 1.9 * k, disc=True, sides=8, name=f"{name}-ring{sgn}")
        m.stick(c, o, (0, 1, 0), r * k, glow=glow, sides=6, name=f"{name}{sgn}")


def crescent(x0, z0, x1, z1, bulge, width, n=9):
    """A crescent outline (scythe blade) from (x0, z0) to the tip (x1, z1), bowed up by `bulge`, `width` thick."""
    outer, inner = [], []
    for i in range(n + 1):
        t = i / n
        x, z = x0 + (x1 - x0) * t, z0 + (z1 - z0) * t + bulge * math.sin(math.pi * t ** 0.8)
        w = width * max((1 - t) ** 0.7, 0.25)
        outer.append((x, z + w * 0.5))
        inner.append((x, z - w * 0.5))
    return outer + list(reversed(inner[:-1]))


# ================================================================== the reaper
def reaper(m):
    """A: the lounging driver. A tall bean leaning back in a C, its top third a proud hood with a chauffeur cap;
    one arm akimbo (a loop of negative space), the other holding a crook-curved scythe that arcs over his head."""
    b = Bean([(0, 0, 0), (0, 0, 0.6), (0.0, 0.10, 1.1), (-0.09, 0.17, 1.58)],
             [(0, 0.36), (0.08, 0.39), (0.45, 0.27), (0.64, 0.21), (0.78, 0.25), (1.0, 0.24)], n=14)
    b.band(m, ROBE, 0, 0.66, name="robe", sides=8)
    b.band(m, HOOD, 0.66, 1.0, grow=1.06, name="hood", sides=8)
    hc = b.pos(0.84)
    m.stick(HOLLOW, (hc.x, -3, hc.z - 0.02), (0, 1, 0), 0.15, scale=(0.95, 1.2, 1), disc=True, sides=10, name="face")
    dot_eyes(m, AMBER, hc.x, hc.z, 0.055, r=0.03, big=1.35, tilt=0.012, glow=True)
    # chauffeur cap: a turned crown wider than its band, cocked to one side, with a visor and a badge
    top = b.pos(0.95)
    rot = orient(b.tan(0.95))
    rot = (rot[0] + 10, rot[1] - 14, 0)
    cap = [(0.17, 0), (0.18, 0.06), (0.26, 0.12), (0.27, 0.15), (0.2, 0.175), (0, 0.18)]
    m.lathe(INK, cap, loc=top, rot=rot, sides=8, name="cap")
    m.slab(INK, rounded([(-0.16, 0), (0.16, 0), (0.12, 0.11), (0, 0.14), (-0.12, 0.11)], 1), 0.025,
           loc=(top.x - 0.02, top.y - 0.15, top.z + 0.02), rot=(112, -14, 0), about=(top.x, top.y - 0.15, top.z), name="visor")
    m.stick(AMBER, (top.x - 0.03, -3, top.z + 0.08), (0, 1, 0), 0.03, glow=True, name="badge")
    # arm akimbo (left), its mitten on the hip
    sh = b.side(0.58, (-1, 0, 0), 0.8)
    limb(m, ROBE, [sh, sh + Vector((-0.24, -0.02, -0.08)), Vector((-0.42, -0.08, 0.62)), Vector((-0.27, -0.1, 0.62))],
         0.07, 0.055, name="armL")
    mitten(m, BONE, (-0.27, -0.12, 0.62), (1, 0, 0), 0.06, thumb=(0, 0, 1), name="mittL")
    # scythe arm (right): out and forward to the shaft
    sh = b.side(0.58, (1, 0, 0), 0.8)
    hand = Vector((0.47, -0.22, 0.86))
    limb(m, ROBE, [sh, sh + Vector((0.2, 0, -0.08)), hand + Vector((0, 0.12, 0.05)), hand], 0.07, 0.055, name="armR")
    mitten(m, BONE, hand, (0, 0, 1), 0.065, thumb=(-1, 0, 0), name="mittR")
    # the scythe: a shaft bent like a shepherd's crook, the blade sweeping over the cap
    limb(m, WOOD, [(0.43, -0.22, 0.04), (0.52, -0.22, 1.0), (0.56, -0.22, 1.82), (0.26, -0.22, 1.88)], 0.03, 0.026,
         n=8, node="scythe", name="shaft")
    m.slab(STEEL, crescent(0.30, 1.86, -0.52, 1.5, 0.12, 0.17), 0.03, loc=(0, -0.22, 0), node="scythe", name="blade")
    m.pivot("scythe", tuple(hand))
    toes(m, INK, 0.13, -0.28, 0.07)


def reaper__b(m):
    """B: the Hattifattener. One tall featureless capsule, hood and cap, mitten hands splayed at mid-height
    holding the scythe level across the body like the bus's grab rail; the blade hangs at the far end."""
    b = Bean([(0, 0, 0), (0, 0, 0.6), (0.02, 0.02, 1.2), (0.07, -0.06, 1.62)],
             [(0, 0.27), (0.08, 0.30), (0.5, 0.28), (0.8, 0.26), (1, 0.25)], n=16)
    b.band(m, ROBE, 0, 0.72, name="body", sides=8)
    b.band(m, HOOD, 0.72, 1.0, grow=1.05, name="hood", sides=8)
    hc = b.pos(0.86)
    m.stick(HOLLOW, (hc.x, -3, hc.z), (0, 1, 0), 0.12, scale=(1.6, 0.75, 1), disc=True, sides=8, name="slit")
    dot_eyes(m, AMBER, hc.x, hc.z, 0.07, r=0.032, big=1.3, glow=True)
    top = b.pos(0.96)
    rot = orient(b.tan(0.96))
    m.lathe(INK, [(0.15, 0), (0.16, 0.05), (0.24, 0.10), (0.25, 0.13), (0.18, 0.155), (0, 0.16)], loc=top,
            rot=(rot[0] + 6, rot[1] + 10, 0), sides=8, name="cap")
    m.slab(INK, rounded([(-0.15, 0), (0.15, 0), (0.11, 0.1), (0, 0.13), (-0.11, 0.1)], 1), 0.025,
           loc=(top.x, top.y - 0.14, top.z + 0.02), rot=(110, 10, 0), about=(top.x, top.y - 0.14, top.z), name="visor")
    m.stick(AMBER, (top.x + 0.02, -3, top.z + 0.08), (0, 1, 0), 0.028, glow=True, name="badge")
    # splayed arms, short and bendy, mittens around the level shaft
    zL, zR = 0.98, 0.92
    for sgn, z in ((-1, zL), (1, zR)):
        sh = b.side(0.55, (sgn, 0, 0), 0.8)
        hand = Vector((0.44 * sgn, -0.3, z))
        limb(m, ROBE, [sh, sh + Vector((0.16 * sgn, 0, 0.06)), hand + Vector((0, 0.1, 0.04)), hand], 0.065, 0.05,
             name=f"arm{sgn}")
        mitten(m, BONE, hand, (0, 0, 1), 0.065, thumb=(0, -1, 0), name=f"mitt{sgn}")
    limb(m, WOOD, [(-0.82, -0.3, 1.02), (-0.2, -0.3, 1.04), (0.3, -0.3, 0.9), (0.76, -0.3, 0.9)], 0.028, n=12,
         node="scythe", name="shaft")
    m.slab(STEEL, crescent(0.74, 0.98, 0.28, 0.24, -0.2, 0.17), 0.03, loc=(0, -0.3, 0), node="scythe", name="blade")
    m.pivot("scythe", (0.44, -0.3, zR))
    toes(m, INK, 0.11, -0.2, 0.065)


# ================================================================== NaN
def nan(m):
    """A: the pear who knits. A wide pear hunched forward, head tilted; skirt, cardigan, face and a white hair
    helmet are bands of one bean. Needles cross in an X over a swatch; the big yarn ball leans on her hem."""
    b = Bean([(0, 0, 0), (0, 0, 0.45), (0.0, -0.1, 0.85), (0.07, -0.2, 1.3)],
             [(0, 0.42), (0.1, 0.47), (0.33, 0.42), (0.57, 0.25), (0.64, 0.205), (0.75, 0.235), (1, 0.225)], n=11)
    b.band(m, YARN2, 0, 0.36, name="skirt", sides=8)
    b.band(m, CARDI, 0.36, 0.64, name="cardigan", sides=8)
    b.band(m, SKIN, 0.64, 1.0, name="face", sides=8)
    b.band(m, HAIR, 0.84, 1.0, grow=1.08, name="hair", sides=8)
    tip = b.pos(0.97)
    m.ball(HAIR, (tip.x - 0.03, tip.y + 0.12, tip.z + 0.05), 0.1, name="bun")
    hc = b.pos(0.79)
    dot_eyes(m, INK, hc.x, hc.z, 0.075, r=0.022, big=1.2, tilt=-0.01, ring=WHITE)
    for sgn in (-1, 1):
        m.stick(BLUSH, (hc.x + sgn * 0.12, -3, hc.z - 0.07), (0, 1, 0), 0.035, disc=True, sides=8, name=f"blush{sgn}")
    # arms come forward from the cardigan to hands meeting in front of the chest
    hands = {-1: Vector((-0.09, -0.5, 0.6)), 1: Vector((0.1, -0.5, 0.62))}
    for sgn in (-1, 1):
        sh = b.side(0.55, (sgn, -0.3, 0), 0.75)
        h = hands[sgn]
        limb(m, CARDI, [sh, sh + Vector((0.18 * sgn, -0.05, -0.12)), h + Vector((0.12 * sgn, 0.08, -0.05)), h],
             0.065, 0.05, name=f"arm{sgn}")
        mitten(m, SKIN, h, (-sgn * 0.3, -1, 0.3), 0.055, thumb=(0, 0, 1), name=f"mitt{sgn}")
    # the knitting: two needles crossed in an X, knobs on the ends, a swatch hanging below
    limb(m, STEEL, [(-0.12, -0.52, 0.56), (0.12, -0.56, 0.8), (0.34, -0.58, 1.02)], 0.02, n=4, sides=5,
         node="knit", name="needle1")
    limb(m, STEEL, [(0.13, -0.52, 0.58), (-0.1, -0.56, 0.8), (-0.3, -0.58, 0.98)], 0.02, n=4, sides=5,
         node="knit", name="needle2")
    m.ball(AMBER, (0.34, -0.58, 1.02), 0.035, sides=6, node="knit", name="knob1")
    m.ball(AMBER, (-0.3, -0.58, 0.98), 0.035, sides=6, node="knit", name="knob2")
    m.slab(GREEN, rounded([(-0.16, 0.62), (0.17, 0.64), (0.15, 0.4), (0.0, 0.36), (-0.14, 0.41)], 1), 0.04,
           loc=(0, -0.52, 0), node="knit", name="swatch")
    m.pivot("knit", (0, -0.5, 0.6))
    # the yarn ball, the focal: big, leaning on the hem, with a wrap and a lazy strand up to the swatch
    yb = Vector((0.52, -0.22, 0.22))
    m.lathe(YARN, [(0.0, -0.22), (0.12, -0.19), (0.2, -0.1), (0.22, 0.0), (0.2, 0.1), (0.12, 0.19), (0, 0.22)],
            loc=yb, rot=(20, 30, 0), sides=8, name="yarn")
    for k, (rx, ry) in enumerate(((70, 10),)):
        pts = [Vector((math.cos(a) * 0.222, math.sin(a) * 0.222, 0)) for a in (2 * math.pi * i / 8 for i in range(9))]
        e = Euler((math.radians(rx), math.radians(ry), 0))
        m.tube(YARN2, [yb + (p @ e.to_matrix().transposed()) for p in pts], 0.014, sides=4, name=f"wrap{k}")
    limb(m, YARN, [yb + Vector((-0.1, -0.15, 0.1)), Vector((0.42, -0.6, 0.5)), Vector((0.1, -0.6, 0.2)),
                   Vector((0.05, -0.53, 0.4))], 0.018, n=7, sides=4, name="strand")
    toes(m, INK, 0.16, -0.36, 0.07)


def nan__b(m):
    """B: the Blair doll. A tall bell skirt pinched at the waist, a big wide head tilted under a wide-brim hat worn
    like a halo; the needles held high, a striped scarf pouring from them in one S to the yarn ball on the floor."""
    b = Bean([(0, 0, 0), (0, 0, 0.4), (0.0, 0.02, 0.7), (0.0, 0.03, 1.0)],
             [(0, 0.43), (0.06, 0.44), (0.4, 0.27), (0.72, 0.15), (0.86, 0.14), (1, 0.12)], top="flat", n=8)
    b.band(m, YARN2, 0, 0.62, name="skirt", sides=8)
    b.band(m, CARDI, 0.62, 1.0, name="bodice", sides=8)
    # the big Blair head: a wide oval turned bean, tilted
    h = Bean([(0, 0.03, 0.94), (0.02, 0.03, 1.2), (0.08, 0.02, 1.5)], [(0, 0.12), (0.2, 0.27), (0.6, 0.3), (1, 0.28)],
             n=9)
    h.band(m, SKIN, 0, 1.0, name="head", sides=9)
    h.band(m, HAIR, 0.62, 1.0, grow=1.06, name="hair", sides=9)
    hc = h.pos(0.45)
    dot_eyes(m, INK, hc.x, hc.z + 0.02, 0.1, r=0.03, big=1.15, tilt=0.01)
    for sgn in (-1, 1):
        m.stick(BLUSH, (hc.x + sgn * 0.16, -3, hc.z - 0.07), (0, 1, 0), 0.04, disc=True, sides=8, name=f"blush{sgn}")
    # the hat: a wide brim worn far back, like a halo behind the face
    top = h.pos(0.85)
    m.lathe(CREAM, [(0.0, 0), (0.34, 0.0), (0.36, 0.025), (0.3, 0.045), (0.22, 0.06), (0.2, 0.16), (0, 0.18)],
            loc=(top.x, top.y, top.z - 0.03), rot=(-8, 14, 0), sides=10, name="hat")
    # arms: both up, the needles held high above the right shoulder
    hands = {-1: Vector((0.1, -0.34, 0.86)), 1: Vector((0.36, -0.3, 0.9))}
    for sgn in (-1, 1):
        sh = b.side(0.85, (sgn, 0, 0), 0.7)
        hd = hands[sgn]
        limb(m, CARDI, [sh, sh + Vector((0.2 * sgn, -0.05, -0.15)), hd + Vector((0.05, 0.05, -0.2)), hd], 0.055, 0.045,
             name=f"arm{sgn}")
        mitten(m, SKIN, hd, (0, 0, 1), 0.05, thumb=(-1, 0, 0), name=f"mitt{sgn}")
    limb(m, STEEL, [(0.04, -0.36, 0.78), (0.26, -0.36, 0.96), (0.5, -0.34, 1.12)], 0.02, n=4, sides=5, node="knit",
         name="needle1")
    limb(m, STEEL, [(0.44, -0.32, 0.8), (0.3, -0.34, 1.0), (0.16, -0.36, 1.16)], 0.02, n=4, sides=5, node="knit",
         name="needle2")
    m.ball(AMBER, (0.5, -0.34, 1.12), 0.035, sides=6, node="knit", name="knob1")
    m.ball(AMBER, (0.16, -0.36, 1.16), 0.035, sides=6, node="knit", name="knob2")
    m.pivot("knit", (0.23, -0.32, 0.88))
    # the striped scarf: one S from the needles down past her skirt to the floor, painted in bands
    s = Bean([(0.24, -0.34, 0.86), (0.95, -0.45, 0.7), (0.1, -0.65, 0.3), (0.62, -0.42, 0.06)],
             [(0, 0.05), (1, 0.06)], top="round", bottom="round", n=8)
    for i in range(5):
        s.band(m, GREEN if i % 2 == 0 else CREAM, i / 5, (i + 1) / 5, name=f"scarf{i}", sides=5)
    m.lathe(YARN, [(0.0, -0.15), (0.09, -0.13), (0.15, -0.07), (0.16, 0.0), (0.15, 0.07), (0.09, 0.13), (0, 0.15)],
            loc=(0.66, -0.3, 0.15), rot=(15, 30, 0), sides=8, name="yarn")
    toes(m, INK, 0.14, -0.36, 0.065)


# ================================================================== the kernel bot
def bot(m):
    """A: the box with noodle arms. A soft fat bean on bendy legs, a carved TV head with a glowing face, one
    long noodle arm waving overhead (the gesture) and a question-mark antenna."""
    b = Bean([(0, 0, 0.2), (0, 0, 0.45), (0.0, 0.0, 0.65), (0.03, 0.02, 0.95)],
             [(0, 0.3), (0.25, 0.37), (0.7, 0.34), (1, 0.3)], n=9)
    b.band(m, BOT, 0, 1.0, name="body", sides=8)
    b.band(m, BOTDARK, 0.0, 0.2, grow=1.04, name="belt", sides=8)
    m.stick(AMBER, (0.08, -3, 0.62), (0, 1, 0), 0.06, disc=True, sides=8, glow=True, name="led")
    for sgn in (-1, 1):
        limb(m, BOTDARK, [(0.13 * sgn, 0, 0.3), (0.16 * sgn, -0.02, 0.15), (0.2 * sgn, -0.02, 0.12),
                          (0.18 * sgn, -0.04, 0.07)], 0.06, 0.055, name=f"leg{sgn}")
        at = Vector((0.18 * sgn, -0.1, 0.06))
        Bean([at + Vector((0, 0.13, 0)), at - Vector((0, 0.12, 0))], [(0, 0.07), (1, 0.075)], top="round",
             bottom="round", n=2, caps=2).band(m, INK, sides=6, name=f"boot{sgn}")
    # the TV head, carved from a rounded front and a side that tapers back
    front = rounded([(-0.34, 0), (0.34, 0), (0.36, 0.44), (-0.33, 0.46)], 2)
    side = rounded([(-0.23, 0), (0.18, 0.04), (0.18, 0.42), (-0.23, 0.46)], 2)
    m.carve(BOT, front, side, loc=(0.0, 0.0, 0.88), rot=(0, -6, 0), name="head")
    m.slab(SCREEN, rounded([(-0.26, 0.07), (0.26, 0.07), (0.27, 0.38), (-0.25, 0.39)], 2), 0.03,
           loc=(0, -0.22, 0.88), rot=(0, -6, 0), about=(0, -0.22, 0.88), name="screen")
    dot_eyes(m, GREEN, 0.02, 1.15, 0.1, r=0.04, big=1.3, tilt=0.015, glow=True)
    limb(m, GREEN, [(-0.08, -0.25, 1.03), (-0.02, -0.26, 0.98), (0.06, -0.26, 0.99), (0.12, -0.25, 1.05)], 0.016,
         n=6, sides=4, glow=True, name="smile")
    # question-mark antenna
    limb(m, BOTDARK, [(0.14, 0, 1.3), (0.12, 0, 1.5), (0.38, 0, 1.56), (0.3, 0, 1.4)], 0.022, n=10, sides=5,
         name="antenna")
    m.ball(AMBER, (0.3, 0, 1.4), 0.05, glow=True, name="bulb")
    # the noodle arms: right waves overhead in one long arc, left hangs in an S
    limb(m, BOT, [(0.3, 0, 0.65), (0.72, -0.05, 0.6), (0.7, -0.08, 1.2), (0.6, -0.08, 1.36)], 0.055, 0.045, n=8,
         node="arms", name="armR")
    mitten(m, INK, (0.6, -0.08, 1.38), (0, 0, 1), 0.07, thumb=(-1, 0, 0), node="arms", name="mittR")
    limb(m, BOT, [(-0.3, 0, 0.65), (-0.6, 0, 0.6), (-0.4, -0.05, 0.3), (-0.55, -0.1, 0.22)], 0.055, 0.045, n=8,
         node="arms", name="armL")
    mitten(m, INK, (-0.57, -0.1, 0.2), (-0.3, 0, -1), 0.07, thumb=(1, 0, 0), node="arms", name="mittL")
    m.pivot("arms", (0, 0, 0.65))


def bot__b(m):
    """B: the periscope. A small round bean on mitten feet, a long S-curved neck, and the TV head at the top
    craning down to look at you; stub arms."""
    b = Bean([(0, 0, 0), (0, 0, 0.3), (0.0, 0.0, 0.5), (0.0, 0.0, 0.66)], [(0, 0.3), (0.3, 0.36), (0.75, 0.32), (1, 0.28)],
             n=10)
    b.band(m, BOT, 0, 1.0, name="body", sides=8)
    b.band(m, BOTDARK, 0.0, 0.25, grow=1.04, name="belt", sides=8)
    m.stick(AMBER, (-0.1, -3, 0.42), (0, 1, 0), 0.05, disc=True, sides=8, glow=True, name="led")
    neck = Bean([(0, 0, 0.55), (0.0, 0, 1.0), (-0.4, 0.05, 1.05), (-0.2, 0.0, 1.42)], [(0, 0.08), (1, 0.07)],
                top="flat", n=14)
    for i in range(4):
        neck.band(m, BOTDARK if i % 2 else BOT, i / 4, (i + 1) / 4, name=f"neck{i}", sides=8)
    front = rounded([(-0.3, 0), (0.3, 0), (0.31, 0.36), (-0.29, 0.38)], 2)
    side = rounded([(-0.2, 0), (0.16, 0.03), (0.16, 0.34), (-0.2, 0.38)], 2)
    hd = (-0.18, -0.02, 1.36)
    m.carve(BOT, front, side, loc=hd, rot=(14, 10, 0), about=(hd[0], hd[1], hd[2] + 0.18), name="head")
    m.slab(SCREEN, rounded([(-0.23, 0.06), (0.23, 0.06), (0.24, 0.3), (-0.22, 0.31)], 2), 0.03,
           loc=(hd[0], hd[1] - 0.19, hd[2]), rot=(14, 10, 0), about=(hd[0], hd[1], hd[2] + 0.18), name="screen")
    dot_eyes(m, BLUE, hd[0] + 0.0, hd[2] + 0.2, 0.09, r=0.04, big=1.3, glow=True)
    limb(m, BOTDARK, [(-0.28, 0.02, 1.7), (-0.3, 0.02, 1.8), (-0.42, 0.02, 1.82), (-0.46, 0.02, 1.74)], 0.02, n=8,
         sides=5, name="antenna")
    m.ball(AMBER, (-0.46, 0.02, 1.73), 0.045, glow=True, name="bulb")
    for sgn in (-1, 1):
        sh = b.side(0.6, (sgn, 0, 0), 0.8)
        hand = Vector((0.5 * sgn, -0.12, 0.3 + 0.12 * (sgn > 0)))
        limb(m, BOT, [sh, sh + Vector((0.12 * sgn, 0, 0)), hand + Vector((0, 0.06, 0.1)), hand], 0.05, 0.045,
             node="arms", name=f"arm{sgn}")
        mitten(m, INK, hand, (0.3 * sgn, 0, -1), 0.06, thumb=(-sgn, 0, 0), node="arms", name=f"mitt{sgn}")
    m.pivot("arms", (0, 0, 0.4))
    toes(m, INK, 0.15, -0.24, 0.075)


# ================================================================== COW
def cow(m):
    """A: the long bean. A horizontal bean with a sagging back on four bendy legs, side-on, the head turned to
    face you with a big pink muzzle; lyre horns; ink spots dabbed on; an S tail."""
    b = Bean([(-0.56, 0, 0.66), (-0.2, 0, 0.55), (0.2, 0, 0.56), (0.42, 0, 0.7)],
             [(0, 0.27), (0.25, 0.32), (0.7, 0.31), (1, 0.27)], top="round", bottom="round", n=8)
    b.band(m, CREAM, 0, 1, name="body", sides=8)
    for i, (x, z, r, sx) in enumerate(((-0.3, 0.66, 0.13, 1.4), (0.08, 0.55, 0.1, 1.0), (0.27, 0.74, 0.075, 1.2))):
        m.stick(INK, (x, -3, z), (0, 1, 0), r, scale=(sx, 0.9, 1), disc=True, sides=8, name=f"spot{i}")
    m.stick(INK, (-0.1, 3, 0.7), (0, -1, 0), 0.14, scale=(1.3, 1, 1), disc=True, sides=8, name="spotB")
    for i, (x, y) in enumerate(((-0.36, -0.13), (-0.32, 0.14), (0.24, -0.14), (0.28, 0.13))):
        top = Vector((x, y, 0.5))
        lb = Bean([top, top + Vector((0.04, 0, -0.2)), Vector((x - 0.03, y, 0.12)), Vector((x, y, 0))],
                  [(0, 0.075), (1, 0.07)], top="flat", n=4)
        lb.band(m, CREAM, 0, 0.78, name=f"leg{i}", sides=6)
        lb.band(m, HOOF, 0.78, 1, grow=1.08, name=f"hoof{i}", sides=6)
    m.stick(PINK, (-0.02, 0.0, 0.1), (0, 0, 1), 0.06, scale=(1.2, 1, 0.8), name="udder")
    # the head, turned to face you, with a big muzzle; node head
    h = Bean([(0.46, 0.04, 0.84), (0.52, -0.1, 1.0), (0.56, -0.24, 0.88), (0.57, -0.28, 0.72)],
             [(0, 0.16), (0.35, 0.2), (0.6, 0.17), (1, 0.17)], top="round", bottom="round", n=7, caps=3)
    limb(m, CREAM, [(0.25, 0, 0.66), (0.4, 0, 0.74), (0.46, -0.04, 0.84), (0.5, -0.08, 0.92)], 0.17, 0.13, n=6, sides=8,
         name="neck")
    h.band(m, CREAM, 0, 0.66, node="head", name="skull", sides=8)
    h.band(m, PINK, 0.66, 1, grow=1.05, node="head", name="muzzle", sides=8)
    for sgn in (-1, 1):
        m.stick(INK, (0.57 + sgn * 0.06, -3, 0.8), (0, 1, 0), 0.025, scale=(1, 1.4, 0.5), node="head", name=f"nostril{sgn}")
    for sgn, k in ((-1, 1.0), (1, 1.2)):
        m.stick(INK, (0.54 + sgn * 0.08, -3, 0.98 - sgn * 0.01), (0, 1, 0), 0.028 * k, node="head", name=f"eye{sgn}")
    for sgn in (-1, 1):
        base = Vector((0.53 + sgn * 0.1, -0.06, 1.08))
        limb(m, BONE, [base, base + Vector((0.12 * sgn, 0, 0.0)), base + Vector((0.2 * sgn, 0, 0.12)),
                       base + Vector((0.16 * sgn, -0.02, 0.24))], 0.042, 0.022, n=6, sides=6, node="head", name=f"horn{sgn}")
        ear = Vector((0.53 + sgn * 0.16, -0.02, 0.98))
        Bean([ear - Vector((0.05 * sgn, 0, 0)), ear + Vector((0.13 * sgn, 0, -0.04))], [(0, 0.04), (1, 0.05)],
             top="round", n=2, caps=2).band(m, CREAM, sides=6, node="head", name=f"ear{sgn}")
    m.lathe(AMBER, [(0.02, 0.0), (0.07, 0.02), (0.06, 0.08), (0.03, 0.12), (0, 0.13)], loc=(0.42, -0.1, 0.55),
            name="bell")
    m.pivot("head", (0.45, 0.0, 0.78))
    # the S tail with a tuft; node tail
    limb(m, CREAM, [(-0.52, 0.02, 0.74), (-0.86, 0.03, 0.78), (-0.66, 0.03, 1.02), (-0.8, 0.03, 1.15)], 0.032, 0.026, n=8,
         sides=5, node="tail", name="tail")
    m.ball(INK, (-0.8, 0.03, 1.17), 0.05, node="tail", name="tuft")
    m.pivot("tail", (-0.52, 0.02, 0.74))


def cow__b(m):
    """B: Harper's bean. The cow standing upright as one teardrop, a black mask band across the eyes (the
    cardinal's mask), horns the widest thing, hooves folded on the belly, the S tail flicking out to one side."""
    b = Bean([(0, 0, 0), (0, -0.14, 0.45), (0.05, 0.12, 0.95), (0.08, 0.0, 1.32)],
             [(0, 0.36), (0.08, 0.4), (0.4, 0.38), (0.66, 0.26), (0.8, 0.25), (1, 0.24)], n=12)
    b.band(m, CREAM, 0, 0.68, name="body", sides=8)
    b.band(m, CREAM, 0.68, 1, name="head", sides=8, node="head")
    b.band(m, INK, 0.79, 0.88, grow=1.05, name="mask", sides=8, node="head")
    hc = b.pos(0.835)
    for sgn, k in ((-1, 1.0), (1, 1.25)):
        o = (hc.x + sgn * 0.09, -3, hc.z)
        m.stick(WHITE, o, (0, 1, 0), 0.05 * k, disc=True, sides=8, node="head", name=f"eyering{sgn}")
        m.stick(INK, o, (0, 1, 0), 0.024 * k, sides=8, node="head", name=f"eye{sgn}")
    mz = b.pos(0.7)
    Bean([mz + Vector((0, 0.0, 0.02)), mz + Vector((0.0, -0.3, -0.02))], [(0, 0.15), (1, 0.16)], top="round",
         n=4).band(m, PINK, sides=8, node="head", name="muzzle")
    for sgn in (-1, 1):
        m.stick(INK, (mz.x + sgn * 0.06, -3, mz.z - 0.02), (0, 1, 0), 0.025, scale=(1, 1.4, 0.5), node="head",
                name=f"nostril{sgn}")
    for i, (x, z, r) in enumerate(((-0.2, 0.42, 0.13), (0.18, 0.22, 0.09))):
        m.stick(INK, (x, -3, z), (0, 1, 0), r, scale=(1.3, 1, 1), disc=True, sides=8, name=f"spot{i}")
    top = b.pos(0.94)
    for sgn in (-1, 1):
        base = top + Vector((0.1 * sgn, 0, -0.02))
        limb(m, BONE, [base, base + Vector((0.3 * sgn, 0, -0.05)), base + Vector((0.42 * sgn, 0, 0.12)),
                       base + Vector((0.36 * sgn, 0, 0.25))], 0.048, 0.022, n=6, sides=6, node="head", name=f"horn{sgn}")
        ear = top + Vector((0.2 * sgn, 0.02, -0.12))
        Bean([ear - Vector((0.08 * sgn, 0, 0)), ear + Vector((0.12 * sgn, 0, -0.06))], [(0, 0.045), (1, 0.055)],
             top="round", n=2, caps=2).band(m, CREAM, sides=6, node="head", name=f"ear{sgn}")
    m.pivot("head", tuple(b.pos(0.66)))
    # hooves folded on the belly
    for sgn in (-1, 1):
        sh = b.side(0.55, (sgn, 0, 0), 0.8)
        hand = b.side(0.42 + 0.03 * sgn, (0.35 * sgn, -1, 0), 1.0)
        limb(m, CREAM, [sh, sh + Vector((0.12 * sgn, -0.1, -0.12)), hand + Vector((0.1 * sgn, -0.05, -0.05)), hand],
             0.065, 0.055, name=f"arm{sgn}")
        mitten(m, HOOF, hand, (-sgn, 0, 0), 0.06, thumb=(0, 0, 1), name=f"hoof{sgn}")
    toes(m, HOOF, 0.16, -0.32, 0.07)
    limb(m, CREAM, [(-0.25, 0.25, 0.3), (-0.6, 0.3, 0.25), (-0.5, 0.25, 0.7), (-0.72, 0.2, 0.8)], 0.034, 0.028, n=8,
         sides=5, node="tail", name="tail")
    m.ball(INK, (-0.73, 0.2, 0.82), 0.055, node="tail", name="tuft")
    m.pivot("tail", (-0.25, 0.25, 0.3))


kit.run("tubes", [reaper, reaper__b, nan, nan__b, bot, bot__b, cow, cow__b], sys.argv[sys.argv.index("--") + 1],
        title="Soft tubes")
