"""Round 10 (wip): thumbnail silhouettes, 10 per character, flat black on white, numbered.

Each variant is drawn from a few primitives: a lathe profile mirrored (the lantern body), ellipses, polygons and
strokes. Light is cut out of the silhouette as white (where the core shows), so where the light sits reads on the
sheet. Run: python3 blender/wip_thumbs.py  -> r8/wip/thumbs/<char>.png
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "r8", "wip", "thumbs")
W, H, COLS = 300, 360, 5
K, P = (0, 0, 0), (255, 255, 255)


def font(sz):
    for f in ("/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/System/Library/Fonts/Helvetica.ttc"):
        if os.path.exists(f):
            return ImageFont.truetype(f, sz)
    raise SystemExit("thumbs: no system font found")


class T:
    """One thumbnail cell: coordinates in metres, x right, z up; ground at z=0, x=0 the cell's middle."""

    def __init__(self, d, ox, oy, s=125):
        self.d, self.ox, self.oy, self.s = d, ox, oy, s

    def p(self, x, z):
        return (self.ox + W / 2 + x * self.s, self.oy + H - 30 - z * self.s)

    def poly(self, pts, c=K):
        self.d.polygon([self.p(*q) for q in pts], fill=c)

    def lathe(self, prof, cx=0.0, c=K, lean=0.0):
        """prof: [(r, z)] bottom to top; mirrored about x=cx, leaning by `lean` (x shift per metre of z)."""
        right = [(cx + r + lean * z, z) for r, z in prof]
        left = [(cx - r + lean * z, z) for r, z in reversed(prof)]
        self.poly(right + left, c)

    def hlathe(self, prof, cz, c=K):
        """A lathe on its side: prof [(r, x)] left to right about the line z=cz."""
        top = [(x, cz + r) for r, x in prof]
        bot = [(x, cz - r) for r, x in reversed(prof)]
        self.poly(top + bot, c)

    def ell(self, x, z, rx, rz, c=K):
        a, b = self.p(x - rx, z + rz), self.p(x + rx, z - rz)
        self.d.ellipse([a, b], fill=c)

    def line(self, pts, w=0.03, c=K):
        self.d.line([self.p(*q) for q in pts], fill=c, width=max(1, int(w * self.s)), joint="curve")

    def ribs(self, prof, zs, cx=0.0, out=0.03, c=K, lean=0.0):
        for z in zs:
            r = max(r for r, zz in prof if abs(zz - z) < 0.12) if any(abs(zz - z) < 0.12 for r, zz in prof) else 0.2
            self.poly([(cx - r - out + lean * z, z - 0.015), (cx + r + out + lean * z, z - 0.015),
                       (cx + r + out + lean * z, z + 0.015), (cx - r - out + lean * z, z + 0.015)], c)

    def tongues(self, x0, x1, z, n, L, c=K, seed=1):
        w = (x1 - x0) / n
        for i in range(n):
            l = L * (0.6 + 0.4 * math.sin(i * 2.3 + seed))
            self.poly([(x0 + i * w, z), (x0 + (i + 1) * w, z), (x0 + (i + 0.5) * w, z - l)], c)

    def light(self, x, z, r):
        self.ell(x, z, r, r, P)


def smooth(pts, n=2):
    for _ in range(n):
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out += [(a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75)]
        out.append(pts[-1]); pts = out
    return pts


# ================================================================ reaper
def reaper_v(t, v):
    robe = smooth([(0.34, 0.0), (0.3, 0.4), (0.2, 0.85), (0.14, 1.0)])
    if v == 1:   # lantern r8: ribbed shade hood, tongue skirt, anglerfish scythe
        t.lathe(robe); t.tongues(-0.4, 0.4, 0.2, 10, 0.25)
        t.lathe(smooth([(0.2, 0.95), (0.36, 1.05), (0.28, 1.3), (0.12, 1.5)])); t.ribs([(0.33, 1.1), (0.25, 1.3)], [1.1, 1.3])
        t.line([(0.42, 0.0), (0.42, 1.8)]); t.line([(0.42, 1.8), (0.1, 1.95), (-0.25, 1.75)], 0.06)
        t.light(-0.25, 1.62, 0.06); t.line([(-0.25, 1.75), (-0.25, 1.66)], 0.015)
    elif v == 2:  # stacked three-tier chochin hood, cape streams long to one side from the hood's cap band
        t.lathe(robe)
        for z0, r in ((0.95, 0.26), (1.17, 0.22), (1.36, 0.16)):
            t.ell(0, z0 + 0.1, r, 0.11)
        t.poly(smooth([(0.1, 1.2), (-0.2, 1.1), (-0.65, 0.7), (-0.8, 0.2), (-0.55, 0.05), (-0.3, 0.4), (0.0, 0.9)]))
        t.line([(0.38, 0.0), (0.38, 1.9)]); t.line([(0.38, 1.9), (0.05, 2.0), (-0.2, 1.85)], 0.06)
        t.light(0, 1.05, 0.07); t.light(-0.2, 1.75, 0.05)
    elif v == 3:  # the lantern carried: a pole with a chochin hung off the blade; the robe a plain dark column
        t.lathe(smooth([(0.26, 0.0), (0.24, 0.6), (0.16, 1.1), (0.0, 1.45)])); t.tongues(-0.3, 0.3, 0.12, 8, 0.15)
        t.line([(0.3, 0.0), (0.3, 1.9), (-0.3, 1.95)], 0.04)
        t.line([(-0.3, 1.95), (-0.3, 1.7)], 0.015); t.ell(-0.3, 1.55, 0.14, 0.18); t.light(-0.3, 1.55, 0.09)
        t.light(0.03, 1.2, 0.035); t.light(-0.07, 1.2, 0.035)
    elif v == 4:  # the reaper is one hanging lantern, floating; tongues long as tentacles; the blade a brim
        t.ell(0, 1.15, 0.3, 0.42); t.ribs([(0.3, 1.15), (0.25, 0.9), (0.25, 1.4)], [0.9, 1.15, 1.4])
        t.tongues(-0.28, 0.28, 0.85, 9, 0.8)
        t.poly(smooth([(-0.5, 1.62), (0.0, 1.72), (0.55, 1.6), (0.3, 1.62), (0.0, 1.6)])); t.light(0, 1.15, 0.1)
    elif v == 5:  # jellyfish bell hood, wide; a cape of streamers falls from under it; staff short
        t.lathe(robe)
        t.lathe(smooth([(0.0, 1.0), (0.5, 1.0), (0.45, 1.2), (0.25, 1.38), (0.0, 1.42)]))
        for i, x in enumerate((-0.45, -0.3, 0.3, 0.45)):
            t.line(smooth([(x, 1.0), (x * 1.2, 0.6), (x * 1.05, 0.2)]), 0.05)
        t.light(-0.07, 1.08, 0.04); t.light(0.07, 1.08, 0.04)
        t.line([(0.5, 0.0), (0.5, 1.5)]); t.poly([(0.5, 1.5), (0.1, 1.62), (-0.1, 1.55), (0.5, 1.45)])
    elif v == 6:  # a narrow column lantern and one huge diagonal scythe; the cape a single banner
        t.lathe([(0.18, 0), (0.2, 0.5), (0.2, 1.2), (0.12, 1.55), (0.0, 1.6)]); t.ribs([(0.2, 0.5), (0.2, 1.0)], [0.5, 0.8, 1.1])
        t.line([(-0.5, 0.0), (0.6, 2.0)], 0.04); t.poly([(0.6, 2.0), (0.0, 2.05), (-0.4, 1.85), (0.55, 1.9)])
        t.poly(smooth([(0.1, 1.4), (0.5, 1.2), (0.7, 0.9), (0.4, 1.0), (0.1, 1.2)])); t.light(0, 1.3, 0.05)
    elif v == 7:  # hunched: the ribbed hood bends forward, a core in the chest shows through a window, cape both sides
        t.lathe(robe, lean=0.08); t.tongues(-0.38, 0.4, 0.15, 9, 0.18)
        t.poly(smooth([(-0.12, 1.0), (-0.55, 0.7), (-0.6, 0.1), (-0.3, 0.3)])); t.poly(smooth([(0.2, 1.0), (0.6, 0.7), (0.6, 0.15), (0.3, 0.3)]))
        t.lathe(smooth([(0.2, 0.95), (0.33, 1.05), (0.25, 1.3), (0.05, 1.42)]), cx=0.08)
        t.light(0.02, 0.65, 0.08); t.line([(0.45, 0), (0.45, 1.7), (0.0, 1.82)])
    elif v == 8:  # the hood shade + a long trailing cape from a cap band, the lure hanging off the blade (CHOSEN)
        t.lathe(robe); t.tongues(-0.36, 0.36, 0.18, 9, 0.2)
        t.poly(smooth([(-0.12, 1.08), (-0.38, 0.9), (-0.62, 0.45), (-0.7, 0.05), (-0.45, 0.12), (-0.28, 0.5), (-0.05, 0.95)]))
        t.lathe(smooth([(0.2, 0.92), (0.36, 1.0), (0.3, 1.25), (0.12, 1.45)]))
        t.ribs([(0.34, 1.05), (0.3, 1.22)], [1.05, 1.22]); t.light(-0.06, 1.0, 0.035); t.light(0.06, 1.0, 0.035)
        t.light(0, 1.18, 0.05)
        t.line([(0.42, 0.0), (0.42, 1.8)]); t.line([(0.42, 1.8), (0.1, 1.95), (-0.25, 1.75)], 0.06)
        t.line([(-0.25, 1.75), (-0.25, 1.64)], 0.015); t.ell(-0.25, 1.58, 0.06, 0.06); t.light(-0.25, 1.58, 0.035)
    elif v == 9:  # hourglass: two lanterns stacked, the light pinched between them
        t.lathe(smooth([(0.34, 0.0), (0.36, 0.3), (0.08, 0.75), (0.3, 1.15), (0.24, 1.45), (0.0, 1.55)]))
        t.light(0, 0.75, 0.07); t.line([(0.42, 0), (0.42, 1.8), (0.0, 1.9)])
    elif v == 10:  # anglerfish: the lure on a stalk off the hood crest; the scythe held low across the body
        t.lathe(robe); t.lathe(smooth([(0.2, 0.95), (0.36, 1.05), (0.28, 1.3), (0.12, 1.5)]))
        t.line(smooth([(0.0, 1.5), (-0.1, 1.8), (-0.35, 1.9), (-0.45, 1.75)]), 0.02); t.ell(-0.45, 1.7, 0.06, 0.06)
        t.light(-0.45, 1.7, 0.035); t.line([(-0.5, 0.2), (0.55, 0.9)], 0.04); t.poly([(0.55, 0.9), (0.6, 0.5), (0.5, 0.75)])


# ================================================================ NaN
def nan_v(t, v):
    body = smooth([(0.14, 0.07), (0.38, 0.2), (0.45, 0.45), (0.38, 0.7), (0.15, 0.85)])
    def head(cx=0.0, z=0.85):
        t.lathe(smooth([(0.08, z), (0.18, z + 0.12), (0.15, z + 0.3), (0.0, z + 0.36)]), cx=cx); t.ell(cx + 0.06, z + 0.4, 0.09, 0.08)
    def needles(cx=0.0, z=0.5, n=5, L=0.8):
        for i in range(n):
            a = math.radians(30 + i * 120 / max(n - 1, 1))
            t.line([(cx, z), (cx + math.cos(a) * L, z + math.sin(a) * L)], 0.02); t.ell(cx + math.cos(a) * L, z + math.sin(a) * L, 0.035, 0.035)
    if v == 1:    # lantern r8: lumpy chochin, needles through her, yarn-ball core at her feet
        t.lathe(body, lean=0.05); head(); needles(); t.ell(-0.55, 0.2, 0.2, 0.2); t.light(-0.55, 0.2, 0.12)
    elif v == 2:  # pear lantern, the core in her belly shows through the knit; yarn trails off her
        t.lathe(smooth([(0.12, 0.05), (0.42, 0.25), (0.42, 0.45), (0.25, 0.75), (0.12, 0.85)])); head()
        t.light(0, 0.35, 0.16); t.line(smooth([(0.3, 0.3), (0.6, 0.15), (0.8, 0.02)]), 0.02); needles(n=3, L=0.6)
    elif v == 3:  # two lumps stacked; a shawl with streamers flying off her shoulders
        t.ell(0.02, 0.3, 0.4, 0.3); t.ell(-0.03, 0.78, 0.3, 0.22); head(z=0.95)
        t.poly(smooth([(-0.3, 0.9), (-0.7, 0.75), (-0.9, 0.5), (-0.6, 0.65), (-0.25, 0.75)]))
        t.light(-0.4, 0.15, 0.05); needles(z=0.7, n=4, L=0.55)
    elif v == 4:  # squat and wide, pilled all over; the needles stand up like antennae, each knob a small light
        t.lathe(smooth([(0.2, 0.0), (0.55, 0.15), (0.55, 0.4), (0.2, 0.6)])); head(z=0.58)
        for i in range(24):
            a = math.radians(i * 15)
            t.line([(0.5 * math.cos(a) * 0.9, 0.3 + 0.28 * math.sin(a)), (0.6 * math.cos(a), 0.3 + 0.35 * math.sin(a))], 0.03)
        for x in (-0.3, 0.3):
            t.line([(x * 0.5, 0.6), (x, 1.3)], 0.02); t.ell(x, 1.33, 0.05, 0.05); t.light(x, 1.33, 0.03)
    elif v == 5:  # the yarn-ball core is her bun: the light sits on her head and the yarn falls down her
        t.lathe(body); head(); t.ell(0.08, 1.35, 0.16, 0.16); t.light(0.08, 1.35, 0.1)
        t.line(smooth([(0.2, 1.3), (0.45, 0.9), (0.5, 0.4), (0.4, 0.05)]), 0.02); needles(n=4, L=0.7)
    elif v == 6:  # a tall lumpy gourd, scarf streamers flying out behind
        t.lathe(smooth([(0.15, 0.0), (0.35, 0.2), (0.3, 0.5), (0.2, 0.7), (0.32, 0.95), (0.12, 1.15)]), lean=0.08); head(cx=0.1, z=1.1)
        for k in range(3):
            t.line(smooth([(-0.1, 1.05), (-0.45, 1.0 - k * 0.1), (-0.8, 0.9 - k * 0.2)]), 0.04)
        t.light(0.05, 0.5, 0.06)
    elif v == 7:  # round body, the swatch she knits hangs to the floor like an apron (CHOSEN)
        t.lathe(body, lean=0.05); head(); needles(n=5, L=0.85)
        t.poly([(-0.14, 0.55), (0.14, 0.55), (0.2, 0.02), (-0.18, 0.06)])
        t.ell(-0.55, 0.2, 0.18, 0.18); t.light(-0.55, 0.2, 0.11); t.light(0.0, 0.62, 0.05)
        t.poly(smooth([(-0.12, 0.88), (-0.35, 0.75), (-0.5, 0.45), (-0.3, 0.55), (-0.1, 0.8)]))
    elif v == 8:  # a fringe of yarn tassels hangs from her lowest rib like a medusa's tentacles
        t.lathe(smooth([(0.2, 0.35), (0.42, 0.5), (0.4, 0.75), (0.15, 0.88)])); head()
        for i in range(9):
            x = -0.36 + i * 0.09; t.line(smooth([(x, 0.4), (x + 0.04 * math.sin(i), 0.2), (x - 0.03, 0.02)]), 0.025)
        t.light(0, 0.55, 0.07); needles(z=0.65, n=3)
    elif v == 9:  # two lumps side by side, never resolving into one round; the light in the cleft
        t.ell(-0.18, 0.4, 0.3, 0.36); t.ell(0.2, 0.33, 0.27, 0.3); head(cx=-0.05, z=0.72); t.light(0.0, 0.35, 0.06); needles(z=0.5, n=4)
    elif v == 10:  # a lantern on a stubby knitted skirt hem; arms long, needles crossed high
        t.lathe(smooth([(0.42, 0.0), (0.35, 0.15), (0.42, 0.4), (0.35, 0.7), (0.12, 0.85)])); head()
        t.line([(-0.5, 0.5), (0.5, 1.2)], 0.02); t.line([(0.5, 0.5), (-0.5, 1.2)], 0.02); t.light(0, 0.4, 0.08)


# ================================================================ kernel bot
def bot_v(t, v):
    def tip(z, x=0.0):
        t.line([(x, z), (x, z + 0.15)], 0.04); t.ell(x, z + 0.2, 0.05, 0.05); t.light(x, z + 0.2, 0.03)
    if v == 1:    # lantern r8: a glass valve on pins, screen face, red tip
        t.lathe(smooth([(0.25, 0.1), (0.34, 0.3), (0.34, 1.05), (0.2, 1.3), (0.05, 1.35)])); tip(1.33)
        for x in (-0.2, -0.07, 0.07, 0.2):
            t.line([(x, 0.1), (x, 0.0)], 0.03)
        t.poly([(-0.18, 0.72), (0.18, 0.72), (0.18, 1.0), (-0.18, 1.0)], P); t.line([(0.34, 0.7), (0.5, 0.65), (0.57, 0.95)])
    elif v == 2:  # a square andon: a framed paper box on four feet, three panes up, one lit pane; a roof cap (CHOSEN)
        t.poly([(-0.32, 0.12), (0.32, 0.12), (0.32, 1.15), (-0.32, 1.15)])
        for x in (-0.3, 0.3):
            t.line([(x, 0.12), (x * 1.08, 0.0)], 0.05)
        t.poly([(-0.42, 1.15), (0.42, 1.15), (0.25, 1.28), (-0.25, 1.28)]); tip(1.28)
        for z in (0.2, 0.55):
            t.poly([(-0.24, z), (0.24, z), (0.24, z + 0.27), (-0.24, z + 0.27)], P); t.poly([(-0.22, z + 0.02), (0.22, z + 0.02), (0.22, z + 0.25), (-0.22, z + 0.25)])
        t.poly([(-0.24, 0.85), (0.24, 0.85), (0.24, 1.1), (-0.24, 1.1)], P)
        t.line([(0.32, 0.8), (0.5, 0.78), (0.55, 1.05)], 0.035); t.line([(-0.32, 0.8), (-0.48, 0.65), (-0.5, 0.45)], 0.035)
    elif v == 3:  # three drum lanterns stacked like modules, the middle one lit
        for k, z in enumerate((0.05, 0.45, 0.85)):
            t.hlathe([(0.0, -0.32), (0.18, -0.3), (0.2, 0.0), (0.18, 0.3), (0.0, 0.32)], z + 0.18)
        t.light(0, 0.63, 0.1); tip(1.2)
    elif v == 4:  # a slender valve, long punched tape trailing to the floor
        t.lathe(smooth([(0.15, 0.1), (0.2, 0.3), (0.2, 1.4), (0.1, 1.6), (0.02, 1.62)])); tip(1.6)
        t.poly([(-0.2, 1.2), (-0.12, 1.2), (-0.3, 0.0), (-0.38, 0.0)]); t.poly([(-0.1, 0.9), (0.1, 0.9), (0.1, 1.1), (-0.1, 1.1)], P)
    elif v == 5:  # square andon on tall legs, one big lit pane as the face
        t.poly([(-0.3, 0.45), (0.3, 0.45), (0.3, 1.2), (-0.3, 1.2)]); tip(1.2)
        for x in (-0.25, 0.25):
            t.line([(x, 0.45), (x * 1.3, 0.0)], 0.04)
        t.poly([(-0.2, 0.6), (0.2, 0.6), (0.2, 1.05), (-0.2, 1.05)], P)
    elif v == 6:  # a valve with a ring halo round its middle (a hoop that ticks)
        t.lathe(smooth([(0.2, 0.05), (0.28, 0.3), (0.28, 1.0), (0.15, 1.25), (0.03, 1.3)])); tip(1.28)
        t.ell(0, 0.7, 0.55, 0.08); t.ell(0, 0.7, 0.47, 0.04, P); t.light(0, 0.85, 0.08)
    elif v == 7:  # a hanging lantern on a hook-arm stand it carries itself
        t.line([(0.3, 0.0), (0.3, 1.5), (0.0, 1.55), (0.0, 1.4)], 0.04)
        t.ell(0, 1.05, 0.28, 0.33); t.light(0, 1.05, 0.12); t.poly([(-0.1, 0.0), (0.4, 0.0), (0.35, 0.08), (-0.05, 0.08)])
    elif v == 8:  # two screens side by side on a wide drum
        t.lathe(smooth([(0.4, 0.05), (0.45, 0.3), (0.45, 0.8), (0.3, 1.0), (0.05, 1.05)])); tip(1.03)
        t.poly([(-0.32, 0.45), (-0.05, 0.45), (-0.05, 0.7), (-0.32, 0.7)], P); t.poly([(0.05, 0.45), (0.32, 0.45), (0.32, 0.7), (0.05, 0.7)], P)
    elif v == 9:  # a wide dome on short pins: a bell jar
        t.lathe(smooth([(0.42, 0.1), (0.45, 0.5), (0.35, 0.85), (0.05, 0.98)])); tip(0.96); t.light(0, 0.45, 0.12)
    elif v == 10:  # a cylinder with the arm raised high holding its own light up
        t.lathe([(0.25, 0.0), (0.26, 1.1), (0.0, 1.12)]); t.line([(0.25, 0.8), (0.45, 1.0), (0.45, 1.5)], 0.04)
        t.ell(0.45, 1.58, 0.08, 0.08); t.light(0.45, 1.58, 0.05)


# ================================================================ COW
def cow_v(t, v):
    def legs(x0, x1, z, L=0.5):
        for x in (x0, x0 + 0.1, x1 - 0.1, x1):
            t.line([(x, z), (x * 1.1, z - L)], 0.04)
    def head(x, z, s=1.0):
        t.ell(x, z, 0.16 * s, 0.14 * s); t.line([(x - 0.05, z + 0.1), (x - 0.15, z + 0.25)], 0.03); t.line([(x + 0.05, z + 0.1), (x + 0.12, z + 0.25)], 0.03)
    if v == 1:    # lantern r8: an Akari dome on splayed wire legs, bulb under it
        t.lathe(smooth([(0.55, 0.48), (0.58, 0.55), (0.45, 0.85), (0.12, 1.02)])); legs(-0.35, 0.35, 0.5); head(-0.55, 0.9)
        t.ell(0, 0.4, 0.14, 0.1); t.light(0, 0.4, 0.08)
    elif v == 2:  # a tall round Akari ball on short legs
        t.ell(0, 0.8, 0.45, 0.48); legs(-0.25, 0.25, 0.4, 0.4); head(-0.5, 1.0); t.light(0, 0.8, 0.12)
    elif v == 3:  # a low wide dome with a paper fringe skirt hanging off its rim
        t.lathe(smooth([(0.65, 0.45), (0.55, 0.75), (0.15, 0.9)])); t.tongues(-0.65, 0.65, 0.47, 14, 0.18); legs(-0.4, 0.4, 0.4, 0.4); head(-0.7, 0.8)
    elif v == 4:  # the dome and its copy side by side, overlapping
        t.lathe(smooth([(0.45, 0.48), (0.48, 0.55), (0.35, 0.85), (0.1, 0.98)]), cx=-0.15); t.lathe(smooth([(0.45, 0.48), (0.48, 0.55), (0.35, 0.85), (0.1, 0.98)]), cx=0.2)
        legs(-0.4, 0.4, 0.5); head(-0.65, 0.85)
    elif v == 5:  # dome with a big lit belly bulb, the light swinging under it like an udder
        t.lathe(smooth([(0.55, 0.55), (0.58, 0.62), (0.45, 0.9), (0.12, 1.05)])); legs(-0.35, 0.35, 0.55, 0.55); head(-0.58, 0.95)
        t.ell(0, 0.42, 0.18, 0.15); t.light(0, 0.42, 0.11)
    elif v == 6:  # a chochin on its side: one long ribbed paper drum as the body, the bulb glowing through its belly,
                  # a saddle cloth over the back; the copy a hair behind (CHOSEN)
        t.hlathe(smooth([(0.15, -0.55), (0.32, -0.45), (0.36, 0.0), (0.32, 0.45), (0.15, 0.55)]), 0.72)
        t.poly(smooth([(-0.25, 1.05), (0.25, 1.05), (0.33, 0.6), (0.2, 0.7), (-0.2, 0.7), (-0.33, 0.6)]))
        legs(-0.4, 0.4, 0.45, 0.45); head(-0.68, 0.88); t.light(0.0, 0.48, 0.08)
        t.line(smooth([(0.55, 0.75), (0.68, 0.55), (0.7, 0.35)]), 0.025)
    elif v == 7:  # dome with a cloth blanket draped to the knees
        t.lathe(smooth([(0.5, 0.5), (0.45, 0.85), (0.12, 1.0)])); t.poly([(-0.55, 0.85), (0.55, 0.85), (0.6, 0.25), (-0.6, 0.25)])
        legs(-0.35, 0.35, 0.3, 0.3); head(-0.65, 0.9)
    elif v == 8:  # two stacked domes, small over big: a lantern tower cow
        t.lathe(smooth([(0.55, 0.45), (0.45, 0.7), (0.2, 0.78)])); t.lathe(smooth([(0.3, 0.78), (0.25, 0.95), (0.08, 1.05)])); legs(-0.35, 0.35, 0.45, 0.45)
        head(-0.6, 0.8); t.light(0, 0.87, 0.06)
    elif v == 9:  # the head is the lantern (big glowing), the body a small dark frame
        t.poly([(-0.35, 0.5), (0.4, 0.5), (0.4, 0.75), (-0.35, 0.75)]); legs(-0.3, 0.35, 0.5); t.ell(-0.55, 0.95, 0.3, 0.3); t.light(-0.55, 0.95, 0.15)
    elif v == 10:  # very low and flat, the dome wide as a mushroom, legs hidden
        t.lathe(smooth([(0.75, 0.15), (0.6, 0.45), (0.15, 0.6)])); legs(-0.5, 0.5, 0.15, 0.15); head(-0.82, 0.4)


def sheet(name, fn, pick):
    rows = 2
    im = Image.new("RGB", (W * COLS, H * rows), P)
    d = ImageDraw.Draw(im)
    f = font(26)
    for v in range(1, 11):
        r, c = divmod(v - 1, COLS)
        fn(T(d, c * W, r * H, s=125 if name != "cow" else 150), v)
        d.text((c * W + 10, r * H + 8), str(v) + ("  pick" if v == pick else ""), fill=K, font=f)
        if v == pick:
            d.rectangle([c * W + 3, r * H + 3, c * W + W - 4, r * H + H - 4], outline=K, width=3)
    os.makedirs(OUT, exist_ok=True)
    im.save(os.path.join(OUT, f"{name}.png"))


PICKS = {"reaper": 8, "nan": 7, "bot": 2, "cow": 6}
if __name__ == "__main__":
    for nm, fn in (("reaper", reaper_v), ("nan", nan_v), ("bot", bot_v), ("cow", cow_v)):
        sheet(nm, fn, PICKS[nm])
    print("thumbs", OUT)
