"""Below the OS: the black hole (Firmware to Ring −3, the Landauer abyss innermost), 2026-12-16.

The overview pick (the owner's lead): the disk near edge-on, the lensed halo arching over the hole, islands at
disk height, debris streams falling in. Takes: lanes, doppler-side (a gradient, not a seam), lopsided-ring,
folded-disk, horseshoe-isle, dotted-light, die-city, silkscreen, crop-rows, droste, the-ferry.
"""
import math
import random

import worlds_kit as W

ID = "blackhole"
R = 5.0                                  # the hole
CAM = ((6, -72, 13), (-2, 0, 0), 30)     # the hero shot
CLOSE = ((-15, -41, 9), (-11.4, -24.5, 1.0), 38)   # the guest house, close
SHOTS = {"reef": ((35, -5, 8), (27.8, 11.2, 1.0), 42)}   # the Bit Flip reef, close
CLIFF = {"bitflip-reef": 0.3, "post-orchard": 0.45, "guest-house": 0.35, "smram": 0.55, "lighthouse": 0.4, "abyss": 0.9}
ISLANDS = [  # id, name, layer, orbit radius, height, hero phase (deg), size
    ("post-orchard", "The POST orchard", "Firmware", 34, 1.5, -165, 4.2),
    ("guest-house", "The guest house", "Ring −1", 26.5, 1.0, -115, 3.6),
    ("smram", "SMRAM, the frozen room", "Ring −2", 20.5, 0.6, -60, 3.0),
    ("lighthouse", "The standby lighthouse", "Ring −3", 15.5, 0.3, -20, 2.6),
    ("abyss", "The Landauer abyss", "the floor", 11.5, 0.0, -140, 2.4),
    ("bitflip-reef", "The Bit Flip reef", "Bit Flip, any layer", 30, 1.2, 22, 3.4),   # owner, 2026-12-16
]


def bright(x, rr):   # doppler-side: the approaching (left, -x) side brighter, as a smooth gradient round the ring
    return 0.05 + 0.95 * (0.5 - 0.5 * max(-1.0, min(1.0, x / rr))) ** 2


def centre():
    W.group("centre")
    W.ball((0, 0, 0), R, "hole", seg=48, name="hole")
    rnd = random.Random(3)
    n = 22
    for i in range(n):   # lanes: thin rings with gaps; the innermost run warm (redshift)
        rr = R * 1.5 + (R * 8.4 - R * 1.5) * (i / (n - 1)) ** 1.15
        w = 0.12 + 0.22 * rnd.random()
        role = "glow2" if i < 4 else "disk"
        W.arc((0, 0, 0), rr, w, lambda x, y: True, role, flat=0.06, shade=(lambda x, y, rr=rr: bright(x, rr)),
              name=f"lane{i:02d}")
    face = (math.pi / 2, 0, 0)
    W.arc((0, 0, 0), R * 1.32, R * 0.075, lambda x, y: y > -R * 0.05, "disk", rot=face,
          shade=lambda x, y: 0.15 + 0.85 * max(0.0, min(1.0, 0.5 - 0.5 * x / (R * 1.32))) ** 1.6, name="lens.halo")
    W.arc((0, 0, 0), R * 1.12, R * 0.04, lambda x, y: y < -R * 0.45, "disk", rot=face,
          shade=lambda x, y: 0.5, name="lens.under")
    W.arc((0, 0, 0), R * 1.04, R * 0.02, lambda x, y: True, "glow2", rot=face, shade=None, name="lens.rim")
    for k, (rr, h, a) in enumerate([(o[3], o[4], math.radians(o[5])) for o in ISLANDS[:4]]):   # debris streams
        for t in range(36):
            f = t / 36
            r2 = rr * (1 - f) + R * 1.3 * f
            a2 = a + 0.25 + f * 2.2
            W.ball((math.cos(a2) * r2, math.sin(a2) * r2, h * (1 - f) + rnd.uniform(-0.3, 0.3)),
                   0.22 * (1 - f) + 0.05, "rock", seg=6)
    W.ungroup()


def island(spec, k):
    iid, name, layer, rr, h, ph, s = spec
    a = math.radians(ph)
    x, y, z = math.cos(a) * rr, math.sin(a) * rr, h
    e = W.group(f"island.{k}", id=iid, label=name, layer=layer, orbit_r=rr, orbit_z=h, phase=a,
                speed=(R * 1.5 / rr) ** 1.5, size=s, loc=(x, y, z))
    face = math.atan2(CAM[0][1] - y, CAM[0][0] - x)
    W.base_horseshoe((x, y, z), s, face, seed=k, cliff_h=CLIFF.get(iid, 0.5))
    fx, fy = math.cos(face), math.sin(face)      # toward the camera
    px, py = -fy, fx                             # across
    at = lambda u, v, w=0.0: (x + px * u + fx * v, y + py * u + fy * v, z + w)   # local: u across, v toward camera
    rot = (math.pi / 2, 0, face + math.pi / 2)   # text facing the camera
    globals()["isl_" + iid.replace("-", "_")](at, s, rot, face)
    W.ungroup()
    W.merge_children(e, f"island.{k}")


def isl_post_orchard(at, s, rot, face):   # crop-rows, silkscreen, the coin-cell moon, the CLEAR jumper
    n = 0
    for row in range(3):
        for col in range(4):
            n += 1
            u, v = -1.8 + col * 1.2, -1.2 + row * 1.1
            W.cyl(at(u, v, 0.5), 0.09, 1.0, "wood", v=6)
            W.ball(at(u, v, 1.25), 0.42, "top", seg=10)
            W.ball(at(u + 0.3, v, 0.95), 0.08, "metal", seg=8)                     # a bell
            W.text(f"R{n}", at(u, v + 0.1, 0.35), 0.13, "paper", rot=rot)
    W.ball(at(1.8, 1.0, 0.95), 0.11, "accent", seg=8)                                # the one that always beeps
    W.cyl(at(-0.8, 0.2, 4.6), 0.55, 0.12, "metal", v=24, rot=(math.pi / 2, 0, face + math.pi / 2))
    W.text("CR2032", at(-0.8, 0.28, 4.6), 0.16, "dark", rot=rot)
    W.beam(at(-0.8, 0.2, 5.1), at(-0.8, 0.2, 9), 0.015, "dark")
    for u in (2.6, 2.9):
        W.cyl(at(u, 1.6, 0.3), 0.05, 0.6, "metal", v=6)
    W.box(at(2.75, 1.6, 0.55), (0.45, 0.2, 0.2), "accent")
    W.text("CLEAR", at(2.75, 1.75, 0.95), 0.14, "paper", rot=rot)
    W.cyl(at(-3.4, 2.4, 0.9), 0.05, 1.8, "wood", v=6)                               # the sign at the outer edge
    W.box(at(-3.4, 2.45, 1.7), (1.9, 0.06, 0.6), "paper")
    W.text("NO LOGS PAST\nTHIS POINT", at(-3.4, 2.5, 1.7), 0.17, "dark", rot=rot)


def isl_guest_house(at, s, rot, face):   # even-ceiling (identical rows), droste, pin-fringe plots
    for k in range(7):
        a = math.radians(-150 + k * 45)
        u, v = math.cos(a) * 2.2, math.sin(a) * 2.2 - 0.2
        W.box(at(u, v, 0.45), (0.8, 0.7, 0.9), "cliff")
        W.cone(at(u, v, 1.15), 0.62, 0.02, 0.5, "wood", v=4)
        W.box(at(u, v + 0.36, 0.45), (0.2, 0.02, 0.2), "lamp")
        W.box(at(u, v + 0.8, 0.02), (0.7, 0.5, 0.04), "top")                          # a garden plot each
    W.cyl(at(0, 0, 0.4), 0.7, 0.8, "wood", v=16)                                       # the table
    W.cyl(at(0, 0, 0.86), 0.32, 0.12, "top", v=16)                                     # a model of this island on it
    for k in range(7):
        a = math.radians(-150 + k * 45)
        W.box(at(math.cos(a) * 0.24, math.sin(a) * 0.24, 0.97), (0.07, 0.06, 0.1), "cliff")
    W.box(at(0, 2.5, 0.9), (1.4, 0.05, 0.35), "paper")
    W.text("HYPERVISOR PRESENT", at(0, 2.55, 0.9), 0.12, "dark", rot=rot)


def isl_smram(at, s, rot, face):   # the vault, the bell tower; the window the only lit thing
    W.box(at(0, -0.4, 0.8), (2.2, 1.6, 1.6), "metal")
    W.cyl(at(0, 0.42, 0.8), 0.55, 0.12, "dark", v=24, rot=(math.pi / 2, 0, face + math.pi / 2))
    W.box(at(0.75, 0.41, 1.25), (0.35, 0.02, 0.12), "lamp")
    W.box(at(-1.6, -0.6, 1.8), (0.5, 0.5, 3.6), "cliff")
    W.cone(at(-1.6, -0.6, 3.25), 0.28, 0.08, 0.45, "metal", v=12)
    W.cone(at(-1.6, -0.6, 3.95), 0.45, 0.02, 0.6, "wood", v=4)
    W.text("SMI", at(-1.6, -0.34, 2.5), 0.22, "paper", rot=rot)


def isl_lighthouse(at, s, rot, face):   # the beam, the plug cable off the edge, the OFF switch
    W.cone(at(0, -0.3, 1.8), 0.55, 0.32, 3.6, "cliff", v=16)
    for zz in (1.0, 2.4):
        W.cyl(at(0, -0.3, zz), 0.5 - zz * 0.05, 0.25, "accent", v=16)
    W.ball(at(0, -0.3, 3.85), 0.36, "lamp", seg=12)
    W.cone(at(-3.6, -0.3, 3.85), 0.04, 0.55, 7, "glow", v=12, rot=(0, -math.pi / 2, face + math.pi / 2))
    W.chain(at(0.4, -0.1, 0.1), at(2.8, 0.6, -2.2), 0.6, n=16, r=0.05, role="dark")
    W.box(at(2.8, 0.6, -2.5), (0.3, 0.2, 0.35), "dark")
    W.box(at(1.0, 0.9, 0.3), (0.35, 0.2, 0.5), "metal")
    W.text("OFF", at(1.0, 1.02, 0.45), 0.14, "paper", rot=rot)


def isl_abyss(at, s, rot, face):   # the cast's home: pillars, glowing corals
    for k, u in enumerate((-1.2, 0.0, 1.2)):
        W.cyl(at(u, -0.7, 1.0), 0.18, 2.0, "cliff", v=10)
    rnd = random.Random(9)
    for k in range(18):
        a, d = rnd.random() * math.tau, rnd.random() * 1.5
        W.cone(at(math.cos(a) * d, math.sin(a) * d * 0.6 + 0.3, 0.25), 0.1, 0.02, 0.5 + rnd.random() * 0.4, "glow2", v=6)
    W.text("kT ln 2", at(0, 1.4, 0.3), 0.2, "paper", rot=rot)


def isl_bitflip_reef(at, s, rot, face):   # one colour of coral; one head flipped and lit; ECC IN USE
    rnd = random.Random(13)
    heads = []
    while len(heads) < 26:
        u, v = rnd.uniform(-2.3, 2.3), rnd.uniform(-2.0, 1.6)
        if u * u / 5.3 + v * v / 4.0 < 1 and all((u - a) ** 2 + (v - b) ** 2 > 0.3 for a, b in heads):
            heads.append((u, v))
    lit = 7
    for k, (u, v) in enumerate(heads):
        r = 0.2 + rnd.random() * 0.18
        W.cyl(at(u, v, 0.2), r * 0.35, 0.4, "rock", v=6)                     # stalk
        W.ball(at(u, v, 0.45 + r * 0.5), r, "lamp" if k == lit else "cliff", seg=10)   # the head
    u, v = heads[lit]
    W.torus(at(u, v, 0.62), 0.42, 0.03, "glow", name="flip-flash")        # the tiny flash, round the flipped head
    W.box(at(1.9, 1.5, 0.55), (1.3, 0.06, 0.4), "paper")
    W.text("ECC IN USE", at(1.9, 1.54, 0.55), 0.15, "dark", rot=rot)


def build():
    centre()
    for k, spec in enumerate(ISLANDS):
        island(spec, k)
    W.sun((math.radians(112), 0, math.radians(10)), 2.2, "disk-light")      # the disk lights the islands from below
    W.sun((math.radians(40), 0, math.radians(-30)), 0.35, "fill")
    W.camera(*CAM)


def hero_lensing():
    """In a still, the lensed under-arc is drawn on the camera's ray in front of the near lanes (the viewer draws
    lens.* over everything instead)."""
    import bpy
    from mathutils import Vector
    cam = Vector(CAM[0])
    o = bpy.data.objects["lens.under"]
    t = 0.42
    o.location = Vector((0, 0, 0)) + (cam - Vector((0, 0, 0))) * t
    o.scale = (1 - t, 1 - t, 1 - t)
