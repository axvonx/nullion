"""Kernel and drivers: the scheduler (Kernel, Drivers), 2026-12-16.

The owner's lead: a clockwork orrery; the islands ride its gear arms round one lamp. Takes: one-lamp (the only
light is the lamp at the centre, half hidden by a silhouette, so islands are lit on their inner faces), vitrine
(glass ribs over the works), offset-dials (the tracks are off-centre and cross), open-frame, patch-cords,
silkscreen.
"""
import math
import random

import worlds_kit as W

ID = "kernel"
HUBZ = 3.6
CAM = ((10, -50, 20), (2, -3, 0), 28)
CLOSE = ((-24, -26, 9), (-15.2, -12.8, 1.0), 36)   # the OOM killer's yard
ISLANDS = [  # id, name, layer, orbit radius, height, hero phase (deg), size
    ("syscall-gate", "The syscall toll gate", "Kernel", 26, 1.5, -40, 4.4),
    ("oom-yard", "The OOM killer's yard", "Kernel", 20, 0.8, -140, 4.0),
    ("usb-bridge", "The USB bridge", "Drivers", 15, 0.0, -95, 3.6),
    ("printer-swamp", "The printer swamp", "Drivers", 11, -0.8, 160, 3.2),
]


def centre():
    W.group("centre")
    W.cyl((0, 0, -0.6), 5.0, 1.6, "wood", v=40)                       # the cabinet
    for k in range(8):
        a = k / 8 * math.tau
        W.box((math.cos(a) * 5.0, math.sin(a) * 5.0, -0.6), (0.5, 0.5, 1.8), "metal", rot=(0, 0, a))   # gilt corners
    W.torus((0, 0, -1.6), 4.4, 0.3, "metal", flat=1.6)                 # the big gear under it
    n = 40
    for k in range(n):
        a = k / n * math.tau
        W.box((math.cos(a) * 4.8, math.sin(a) * 4.8, -1.6), (0.4, 0.3, 0.5), "metal", rot=(0, 0, a))
    W.ball((0, 0, HUBZ), 1.3, "lamp", seg=24, name="the-lamp")
    for k in range(12):                                                # vitrine: glass ribs over the works
        W.torus((0, 0, 0.2), 4.4, 0.05, "metal", rot=(math.pi / 2, 0, k / 12 * math.pi))
    W.torus((0, 0, 0.2), 4.4, 0.08, "metal")
    W.cyl((0.4, -3.0, 1.4), 0.55, 2.8, "dark", v=12)                  # one-lamp: a silhouette between you and it
    W.ball((0.4, -3.0, 3.2), 0.5, "dark", seg=12)
    for (cx, cy), rr in (((1.2, 0.6), 11), ((-1.6, 1.4), 15.5), ((2.4, -1.2), 20.5), ((-0.8, -2.0), 26.5)):
        W.torus((cx, cy, -0.4), rr, 0.1, "metal")                       # offset-dials: eccentric tracks
    for k in range(12):                                                 # hour marks round the outer track
        a = k / 12 * math.tau
        W.box((-0.8 + math.cos(a) * 28, -2 + math.sin(a) * 28, -0.4), (1.2, 0.25, 0.12), "metal", rot=(0, 0, a))
    W.ungroup()


def island(spec, k):
    iid, name, layer, rr, h, ph, s = spec
    a = math.radians(ph)
    x, y, z = math.cos(a) * rr, math.sin(a) * rr, h
    e = W.group(f"island.{k}", id=iid, label=name, layer=layer, orbit_r=rr, orbit_z=h, phase=a,
                speed=(11 / rr) ** 1.5, size=s, loc=(x, y, z))
    W.base_plate((x, y, z), s, seed=k)
    W.beam((x, y, z - 0.3), (0, 0, -0.3), 0.18, "metal")                # the gear arm to the axis
    face = math.atan2(CAM[0][1] - y, CAM[0][0] - x)
    fx, fy = math.cos(face), math.sin(face)
    px, py = -fy, fx
    at = lambda u, v, w=0.0: (x + px * u + fx * v, y + py * u + fy * v, z + w)
    rot = (math.pi / 2, 0, face + math.pi / 2)
    globals()["isl_" + iid.replace("-", "_")](at, s, rot)
    W.ungroup()
    W.merge_children(e, f"island.{k}")


def isl_syscall_gate(at, s, rot):   # one narrow way in; every request checked
    W.box(at(-2.2, 0, 1.0), (2.6, 0.5, 2.0), "cliff")
    W.box(at(2.2, 0, 1.0), (2.6, 0.5, 2.0), "cliff")
    W.box(at(0, 0, 2.3), (1.8, 0.6, 0.6), "cliff")
    W.box(at(1.2, 0.8, 0.6), (0.7, 0.7, 1.2), "wood")
    W.box(at(1.2, 1.16, 0.75), (0.4, 0.02, 0.3), "lamp")
    W.beam(at(-0.6, 0.5, 0.9), at(0.6, 0.5, 0.9), 0.06, "accent")       # the barrier arm
    W.text("SYSCALL", at(0, 0.32, 2.3), 0.28, "paper", rot=rot)
    for k in range(6):                                                    # the queue of requests outside
        W.box(at(0, -1.0 - k * 0.55, 0.2), (0.36, 0.36, 0.36), "paper", rot=(0, 0, k * 0.3))


def isl_oom_yard(at, s, rot):   # when memory runs out, someone is chosen
    for k in range(16):
        a = k / 16 * math.tau
        W.cyl(at(math.cos(a) * 3.1, math.sin(a) * 3.1, 0.45), 0.05, 0.9, "wood", v=6)
    W.torus(at(0, 0, 0.75), 3.1, 0.03, "wood")
    rnd = random.Random(7)
    pids = [1, 4017, 212, 88, 3301, 57]
    for k, pid in enumerate(pids):
        u, v = -1.6 + (k % 3) * 1.6, -0.8 + (k // 3) * 1.6
        W.box(at(u, v, 0.35), (0.9, 0.8, 0.7), "accent" if pid == 4017 else "cliff")
        W.cone(at(u, v, 0.85), 0.68, 0.02, 0.35, "wood", v=4, rot=(0, 0, math.pi / 4))
        W.text(str(pid), at(u, v + 0.42, 0.35), 0.15, "dark", rot=rot)
    W.box(at(2.2, 1.6, 0.9), (0.9, 0.06, 0.5), "paper")
    W.text("NEXT: 4017", at(2.2, 1.65, 0.9), 0.13, "dark", rot=rot)
    W.beam(at(-2.4, 1.4, 0), at(-2.4, 1.4, 3.0), 0.08, "metal")          # the reaper's bell
    W.beam(at(-2.4, 1.4, 3.0), at(-1.4, 1.4, 3.0), 0.06, "metal")
    W.cone(at(-1.4, 1.4, 2.6), 0.4, 0.12, 0.6, "metal", v=12)


def isl_usb_bridge(at, s, rot):   # connects on the third try
    W.box(at(0, 0, 0.02), (0.9, s * 2.2, 0.06), "dark")                   # the gap across the island
    for k in range(9):
        t = k / 8
        W.box(at(-1.4 + 2.8 * t, 0, 0.2 + 0.8 * math.sin(t * math.pi)), (0.34, 0.9, 0.12), "wood")
    for k, (ang, role) in enumerate(((math.pi, "paper"), (math.pi, "paper"), (0, "metal"))):
        u = 1.6 + k * 0.05
        W.box(at(u, -1.2 + k * 1.2, 0.45), (0.9, 0.5, 0.25), role, rot=(ang, 0, 0))
        W.box(at(u + 0.6, -1.2 + k * 1.2, 0.45), (0.4, 0.38, 0.12), "dark")
    W.text("TRY 3", at(-1.8, 1.4, 0.5), 0.22, "accent", rot=rot)


def isl_printer_swamp(at, s, rot):   # lp0 on fire
    W.cyl(at(0, 0, 0.05), s * 0.8, 0.1, "water", v=32)
    W.box(at(-0.3, 0, 0.45), (1.6, 1.1, 0.8), "cliff", rot=(0.15, 0.25, 0.3))
    W.box(at(-0.3, -0.1, 0.92), (1.0, 0.6, 0.06), "dark", rot=(0.15, 0.25, 0.3))
    W.cone(at(-0.3, 0, 1.3), 0.35, 0.02, 0.9, "glow2", v=8)
    rnd = random.Random(2)
    for k in range(7):
        a, d = rnd.random() * math.tau, 0.9 + rnd.random() * 1.2
        W.box(at(math.cos(a) * d, math.sin(a) * d, 0.12), (0.4, 0.55, 0.01), "paper", rot=(0, 0, rnd.random() * 3))
    W.text("lp0 on fire", at(0.6, 1.5, 0.4), 0.2, "accent", rot=rot)


def build():
    centre()
    for k, spec in enumerate(ISLANDS):
        island(spec, k)
    W.point((0, 0, HUBZ), 60000, r=1.2, name="the-lamp-light")
    W.sun((math.radians(50), 0, math.radians(-20)), 0.12, "fill")
    W.camera(*CAM)
