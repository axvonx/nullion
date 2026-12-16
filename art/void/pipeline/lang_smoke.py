"""Smoke test for kit.py: one character per builder."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
from kit import *

def reaper(m):
    # robe: a turned bell, wide hem, narrow shoulders
    m.lathe(ROBE, [(0.42, 0), (0.40, 0.08), (0.30, 0.6), (0.2, 1.0), (0.16, 1.12), (0, 1.16)], name="robe")
    # hood: carved from a front outline (pointed top) and a side outline (leaning forward)
    front = rounded(mirror_x([(0, 1.62), (0.12, 1.5), (0.2, 1.3), (0.2, 1.08)]), 1)
    side = rounded([(-0.05, 1.62), (0.18, 1.45), (0.2, 1.08), (-0.22, 1.08), (-0.22, 1.3)], 1)
    m.carve(ROBE, front, side, name="hood")
    m.stick(AMBER, (-0.07, -1, 1.3), (0, 1, 0), 0.035, glow=True, name="eyeL")
    m.stick(AMBER, (0.07, -1, 1.3), (0, 1, 0), 0.035, glow=True, name="eyeR")
    m.tube(ROBE, [(0.15, 0, 0.95), (0.33, -0.05, 0.75), (0.42, -0.12, 0.72)], [0.07, 0.06, 0.05], name="arm")
    m.tube(WOOD, [(0.45, -0.12, 0.02), (0.45, -0.12, 1.9)], 0.025, sides=6, node="scythe", name="shaft")
    m.slab(STEEL, rounded([(0.45, 1.92), (0.1, 1.98), (-0.2, 1.8), (0.1, 1.86), (0.45, 1.82)], 1), 0.02,
           loc=(0, -0.12, 0), node="scythe", name="blade")
    m.pivot("scythe", (0.42, -0.12, 0.72))

def reaper__b(m):
    m.lathe(ROBE, [(0.5, 0), (0.3, 0.7), (0.18, 1.2), (0, 1.5)], name="robe")
    m.stick(BONE, (0, -1, 1.1), (0, 1, 0), 0.08, disc=True, name="face")
    m.box(WOOD, (0.0, 0.0, 0.0), (0.04, 0.04, 1.6), rot=(0, 30, 0), about=(0.25, -0.1, 0.6), name="shaft")
    m.tube(ROBE, [(0.1, -0.05, 0.8), (0.25, -0.1, 0.6)], 0.05, name="arm")

kit.run("smoke", [reaper, reaper__b], sys.argv[sys.argv.index("--") + 1], title="smoke")
