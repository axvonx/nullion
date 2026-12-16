"""User space: the event loop (Application to OS userspace), 2026-12-16.

The owner's lead: a colossal wheel turning one tick at a time; the islands orbit its foot, deeper layers inner and
lower. Takes: wheel-behind (islands in front hide its lower half; a house at its foot for scale), pouring (a lantern
drops off the rim onto an island each tick), belts (each island driven from the hub), lantern-bridge (the callback
queue as a procession over an arched bridge), lantern-dusk, inverted-dome, silkscreen.
"""
import math
import random

import worlds_kit as W

ID = "userspace"
HUB = (0, 0, 15)
RW = 16                                    # wheel radius
CAM = ((2, -68, 15), (0, 0, 5), 28)
CLOSE = ((-15, -42, 9.5), (-10.1, -25.0, 2.0), 36)   # the diner
ISLANDS = [  # id, name, layer, orbit radius, height, hero phase (deg), size
    ("life-meadow", "The Game of Life meadow", "Application", 32, 3.0, -150, 5.6),
    ("deadlock-diner", "Deadlock Diner", "Runtime", 27, 1.5, -112, 5.4),
    ("keystone", "The keystone", "Libraries", 22, 0.0, -68, 5.0),
    ("port-town", "Port Town", "OS userspace", 18, -1.5, -30, 5.2),
]


def centre():
    W.group("centre")
    hx, hy, hz = HUB
    W.torus(HUB, RW, 0.4, "wood", rot=(math.pi / 2, 0, 0), name="wheel.rim")
    W.torus(HUB, RW - 1.2, 0.15, "wood", rot=(math.pi / 2, 0, 0), name="wheel.rim2")
    W.cyl(HUB, 1.3, 2.4, "metal", v=24, rot=(math.pi / 2, 0, 0), name="wheel.hub")
    n = 24
    for k in range(n):
        a = k / n * math.tau
        W.beam(HUB, (hx + math.cos(a) * RW, hy, hz + math.sin(a) * RW), 0.1, "wood", name=f"wheel.spoke{k}")
        cx, cz = hx + math.cos(a) * RW, hz + math.sin(a) * RW
        W.beam((cx, hy - 0.5, cz), (cx, hy - 0.5, cz - 1.4), 0.04, "metal", name=f"wheel.hanger{k}")      # cabins hang
        W.box((cx, hy - 0.5, cz - 2.0), (1.2, 1.0, 1.1), "wood", name=f"wheel.cabin{k}")
        W.box((cx, hy - 1.02, cz - 2.0), (0.7, 0.04, 0.45), "lamp", name=f"wheel.window{k}")   # each cabin a lantern
    for side in (-1, 1):   # the A-frame legs
        W.beam((hx, hy + 1.6 * side, hz), (hx - 9, hy + 5 * side, -3), 0.45, "wood")
        W.beam((hx, hy + 1.6 * side, hz), (hx + 9, hy + 5 * side, -3), 0.45, "wood")
    W.cyl((0, 0, -3.6), 12, 1.2, "rock", v=40)                                      # the boarding ground
    W.box((0, -4, -2.6), (5, 3, 0.8), "wood")                                       # the boarding platform
    W.box((4.5, -5.5, -1.3), (2.6, 2.2, 1.8), "cliff")                              # wheel-behind: one house for scale
    W.cone((4.5, -5.5, 0.4), 2.1, 0.05, 1.6, "wood", v=4, rot=(0, 0, math.pi / 4))
    W.box((4.5, -6.65, -1.3), (0.5, 0.04, 0.6), "lamp")
    W.text("NEXT TICK", (0, -5.55, -1.6), 0.45, "accent")
    for k in range(30):   # lantern-bridge: the callback queue, an arched procession to the platform
        t = k / 29
        x, y = -34 + 31 * t, -22 + 18 * t
        z = -2.5 + 8 * math.sin(t * math.pi)
        W.box((x, y, z), (1.3, 1.8, 0.2), "wood")
        if k % 2 == 0:
            W.beam((x, y - 0.8, z), (x, y - 0.8, z + 1.6), 0.04, "wood")
            W.ball((x, y - 0.8, z + 1.8), 0.28, "lamp", seg=8)
    for k in range(5):   # pouring: this tick's lantern falling off the rim
        W.ball((RW * 0.75 + k * 0.4, -1 - k * 1.2, HUB[2] + RW * 0.45 - k * 3.2), 0.32 - k * 0.03, "lamp", seg=8)
    W.ungroup()


def island(spec, k):
    iid, name, layer, rr, h, ph, s = spec
    a = math.radians(ph)
    x, y, z = math.cos(a) * rr, math.sin(a) * rr, h
    e = W.group(f"island.{k}", id=iid, label=name, layer=layer, orbit_r=rr, orbit_z=h, phase=a,
                speed=(20 / rr) ** 1.5, size=s, loc=(x, y, z))
    W.base_dome((x, y, z), s, seed=k, away=math.atan2(CAM[0][1] - y, CAM[0][0] - x))
    face = math.atan2(CAM[0][1] - y, CAM[0][0] - x)
    fx, fy = math.cos(face), math.sin(face)
    px, py = -fy, fx
    at = lambda u, v, w=0.0: (x + px * u + fx * v, y + py * u + fy * v, z + 0.24 + w)
    rot = (math.pi / 2, 0, face + math.pi / 2)
    globals()["isl_" + iid.replace("-", "_")](at, s, rot)
    for side in (-0.5, 0.5):   # belts: from the island's back up to the hub's axis (stays on it as the island orbits)
        ex, ey = x - fx * s * 0.6 + px * side, y - fy * s * 0.6 + py * side
        W.chain((ex, ey, z + 1.4), (side * 0.6, 0, HUB[2]), 0.6, n=40, r=0.03, role="metal")
    W.ungroup()
    W.merge_children(e, f"island.{k}")


def isl_life_meadow(at, s, rot):   # a glider and a blinker on a 9x9 grid
    alive = {(1, 0), (2, 1), (0, 2), (1, 2), (2, 2), (6, 5), (6, 6), (6, 7)}
    for i in range(9):
        for j in range(9):
            u, v = -2.6 + i * 0.65, -2.6 + j * 0.65
            live = (i, j) in alive
            W.box(at(u, v, 0.05 + (0.3 if live else 0)), (0.56, 0.56, 0.1 + (0.6 if live else 0)),
                  "cliff" if live else "top")
    W.cyl(at(-2.8, 3.0, 0.6), 0.05, 1.2, "wood", v=6)
    W.box(at(-2.8, 3.05, 1.2), (1.2, 0.05, 0.45), "paper")
    W.text("B3/S23", at(-2.8, 3.1, 1.2), 0.22, "dark", rot=rot)


def isl_deadlock_diner(at, s, rot):   # five philosophers, five forks, no dinner
    W.box(at(0.8, -1.4, 1.0), (3.4, 1.8, 2.0), "cliff")
    W.cyl(at(0.8, -1.4, 2.0), 0.9, 3.4, "wood", v=16, rot=(0, math.pi / 2, rot[2]))
    W.box(at(0.8, -0.48, 1.0), (2.6, 0.04, 0.5), "lamp")
    W.box(at(0.8, -0.45, 3.4), (4.4, 0.06, 0.6), "dark")
    W.text("DEADLOCK DINER", at(0.8, -0.36, 3.4), 0.26, "accent", rot=rot)
    W.beam(at(-0.6, -0.45, 2.4), at(-0.6, -0.45, 3.1), 0.04, "metal")
    W.beam(at(2.2, -0.45, 2.4), at(2.2, -0.45, 3.1), 0.04, "metal")
    t = at(-0.8, 1.4, 0)
    W.cyl((t[0], t[1], t[2] + 0.55), 1.0, 0.08, "wood", v=24)
    W.cyl((t[0], t[1], t[2] + 0.27), 0.12, 0.55, "metal", v=8)
    for k in range(5):
        a = k / 5 * math.tau
        W.cyl((t[0] + math.cos(a) * 0.62, t[1] + math.sin(a) * 0.62, t[2] + 0.6), 0.2, 0.02, "paper", v=12)
        fa = a + math.tau / 10
        W.beam((t[0] + math.cos(fa) * 0.45, t[1] + math.sin(fa) * 0.45, t[2] + 0.61),
               (t[0] + math.cos(fa) * 0.85, t[1] + math.sin(fa) * 0.85, t[2] + 0.61), 0.02, "metal")
        px, py = t[0] + math.cos(a) * 1.45, t[1] + math.sin(a) * 1.45
        W.cyl((px, py, t[2] + 0.55), 0.22, 1.1, "wood", v=10)
        W.ball((px, py, t[2] + 1.3), 0.2, "paper", seg=10)


def isl_keystone(at, s, rot):   # a tall teetering tower on one tiny brick; node_modules crates around
    rnd = random.Random(4)
    W.box(at(0, 0, 0.12), (0.22, 0.22, 0.24), "accent")
    zz, ox = 0.24, 0.0
    for k in range(11):
        w = 0.6 + rnd.random() * 1.6
        hh = 0.4 + rnd.random() * 0.7
        ox += rnd.uniform(-0.25, 0.25)
        W.box(at(ox, 0, zz + hh / 2), (w, w * 0.8, hh), "cliff" if k % 2 else "wood", rot=(0, 0, rnd.uniform(-0.3, 0.3)))
        zz += hh
    W.text("since 2003", at(0.8, 0.5, 0.15), 0.12, "paper", rot=rot)
    for k in range(14):
        a, d = rnd.random() * math.tau, 1.8 + rnd.random() * 1.6
        W.box(at(math.cos(a) * d, math.sin(a) * d, 0.25), (0.5, 0.5, 0.5), "wood", rot=(0, 0, rnd.random()))


def isl_port_town(at, s, rot):   # docks 22, 80, 443; a lighthouse on 53
    for k, port in enumerate(("22", "80", "443")):
        u = -2.4 + k * 2.4
        W.box(at(u, s + 1.6, -0.05), (0.8, 3.6, 0.15), "wood")
        for j in range(4):
            W.cyl(at(u - 0.38, s + 0.2 + j, -0.6), 0.06, 1.1, "wood", v=6)
            W.cyl(at(u + 0.38, s + 0.2 + j, -0.6), 0.06, 1.1, "wood", v=6)
        W.cyl(at(u, s + 3.3, 0.6), 0.05, 1.2, "wood", v=6)
        W.box(at(u, s + 3.35, 1.2), (1.0, 0.05, 0.6), "paper")
        W.text(port, at(u, s + 3.4, 1.2), 0.42, "dark", rot=rot)
        W.box(at(u + 0.9, s + 2.2, 0.0), (0.6, 1.4, 0.3), "dark")                  # a boat at each dock
    for k in range(5):
        W.box(at(-2 + k * 1.0, -1.0, 0.6), (0.9, 1.3, 1.2), "cliff")
    W.cone(at(2.6, 1.2, 1.6), 0.45, 0.25, 3.2, "cliff", v=12)
    W.ball(at(2.6, 1.2, 3.35), 0.3, "lamp", seg=10)
    W.text("53", at(2.6, 1.65, 2.2), 0.3, "accent", rot=rot)


def build():
    centre()
    for k, spec in enumerate(ISLANDS):
        island(spec, k)
    W.sun((math.radians(62), 0, math.radians(-35)), 2.4, "key")
    W.sun((math.radians(110), 0, math.radians(140)), 0.5, "rim")
    W.camera(*CAM)
