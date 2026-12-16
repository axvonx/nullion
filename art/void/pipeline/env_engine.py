"""Round 10 environment `engine`: the drowned machine room (Kernel layer). Builds the set headless from rules,
renders the cast in it, bakes the set's light into textures and exports env/engine/set.glb.

    Blender -b --factory-startup --python-exit-code 1 --python blender/env_engine.py -- cast lantern [--preview] [--no-bake] [--shots 1,2,3|none]

The place: the kernel's machine room after the flood. An iron catwalk (the stage) stands in black water; behind it
the scheduler's brick furnace still burns at the water line under its gear train; gear trains rise half drowned at the
sides; page-table cabinets sink along the walls; IRQ bells hang in strings from the roof; cold light leaks down from
userspace through a grate above the catwalk. The lantern creatures are most of the light.

Rules, not hand placement (see each builder): gear trains grow by tangency with one module per train; walls are a
plate grammar (staggered rows, seams, rivet rows); bricks are laid in running bond around an arch; cabinets split their
fronts into drawer rows; pipes walk orthogonally over the walls; chains follow catenaries; debris is Poisson-scattered
on the water; bells are lathed from one profile and strung like a siphonophore.
"""
import json
import math
import os
import random
import subprocess
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector, noise

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "env", "engine")
STAGE_X = (-3.15, -1.05, 1.05, 3.15)
CAST = ("reaper", "nan", "bot", "cow")
WATER_Z = -0.16
ROOM = dict(x=10.5, y0=-9.5, y1=16.5, top=8.0, bed=-3.0)
CLEAR = dict(x=4.3, y=1.6, z=2.8)


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if "cast" not in a:
        raise SystemExit("usage: ... -- cast <lang> [--preview] [--no-bake] [--shots 1,2,3]")
    shots = [1, 2, 3]
    if "--shots" in a:
        v = a[a.index("--shots") + 1]
        shots = [] if v == "none" else [int(s) for s in v.split(",")]
    return dict(cast=a[a.index("cast") + 1], preview="--preview" in a, bake="--no-bake" not in a, shots=shots)


# ================================================================= scene, collections
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    for name in ("SET", "DENSE", "LIGHTS", "CAST", "FX"):
        c = bpy.data.collections.new(name)
        s.collection.children.link(c)
    return s


def coll(name):
    return bpy.data.collections[name]


# ================================================================= materials
def _nodes(m):
    nt = m.node_tree
    return nt, next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")


def hexc(h, a=1.0):
    h = h.lstrip("#")
    s = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in s]
    return (*lin, a)


MATS = {}


TEX = os.path.join(ROOT, "refs", "textures")


def photo_maps(asset):
    """An ambientCG CC0 asset's colour, roughness and displacement maps (1K JPG, in refs/textures/), loaded once, with
    the colour map's mean linear value (so a multiply keeps the palette's value)."""
    key = "photo:" + asset
    if key in MATS:
        return MATS[key]
    d = os.path.join(TEX, f"ambientcg-{asset}")
    if not os.path.isdir(d):
        raise SystemExit(f"missing texture folder {d}")
    out = {}
    for m in ("Color", "Roughness", "Displacement"):
        f = os.path.join(d, f"{asset}_1K-JPG_{m}.jpg")
        if not os.path.exists(f):
            raise SystemExit(f"missing {f}")
        im = bpy.data.images.load(f, check_existing=True)
        im.colorspace_settings.name = "sRGB" if m == "Color" else "Non-Color"
        out[m] = im
    px = np.empty(out["Color"].size[0] * out["Color"].size[1] * 4, dtype=np.float32)
    out["Color"].pixels.foreach_get(px)
    srgb = px.reshape(-1, 4)[:, :3]
    lin = np.where(srgb <= 0.04045, srgb / 12.92, ((srgb + 0.055) / 1.055) ** 2.4)
    out["mean"] = float(lin.mean())
    MATS[key] = out
    return out


def photo_node(nt, img, tile):
    """Box-projected image in world (object) space, one tile = `tile` metres: true scale on every face."""
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1 / tile,) * 3
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; t.projection = "BOX"; t.projection_blend = 0.25
    nt.links.new(mp.outputs["Vector"], t.inputs["Vector"])
    return t


def surface(name, base, alt=None, rough=0.75, metal=0.0, scale=3.0, mix=0.5, waterline=True, bump=0.25, island=0.0,
            stretch_z=1.0, photo=None):
    """A procedural surface: `base` mottled toward `alt` by fractal noise, darker and greener below the old flood
    line (z < 1.3 m, with a ragged edge), each mesh island nudged in value by `island` (bricks, plates).
    photo = (ambientCG asset, tile metres, mode, amount): "multiply" folds the photo's colour, normalised to its mean,
    into the palette colour (the palette keeps the value, the photo brings stains and grain); "replace" uses the photo
    scaled to linear albedo `amount`. Its displacement map becomes a modest bump and its roughness map the roughness."""
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt, b, _ = _nodes(m)
    L = nt.links
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, stretch_z)
    L.new(tc.outputs["Object"], mp.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = scale
    nz.inputs["Detail"].default_value = 8; nz.inputs["Roughness"].default_value = 0.62
    L.new(mp.outputs["Vector"], nz.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.5 - mix * 0.25
    ramp.color_ramp.elements[1].position = 0.5 + mix * 0.25
    ramp.color_ramp.elements[0].color = hexc(base)
    ramp.color_ramp.elements[1].color = hexc(alt or base)
    L.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    col = ramp.outputs["Color"]
    ph = None
    if photo:
        asset, tile, mode, amount = photo
        ph = photo_maps(asset)
        pc = photo_node(nt, ph["Color"], tile)
        sc = nt.nodes.new("ShaderNodeVectorMath"); sc.operation = "SCALE"
        sc.inputs["Scale"].default_value = (1.0 / ph["mean"]) if mode == "multiply" else (amount / ph["mean"])
        L.new(pc.outputs["Color"], sc.inputs[0])
        mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"
        if mode == "multiply":
            mx.blend_type = "MULTIPLY"; mx.inputs["Factor"].default_value = amount
        elif mode == "replace":
            mx.inputs["Factor"].default_value = 1.0
        else:
            raise SystemExit(f"{name}: photo mode {mode}")
        L.new(col, mx.inputs["A"]); L.new(sc.outputs["Vector"], mx.inputs["B"]); col = mx.outputs["Result"]
    if island:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        rnd = nt.nodes.new("ShaderNodeMath"); rnd.operation = "MULTIPLY_ADD"
        rnd.inputs[1].default_value = island * 2; rnd.inputs[2].default_value = 1 - island
        L.new(geo.outputs["Random Per Island"], rnd.inputs[0])
        mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
        mul.inputs["Factor"].default_value = 1.0
        L.new(col, mul.inputs["A"])
        cmb = nt.nodes.new("ShaderNodeCombineColor")
        for k in ("Red", "Green", "Blue"):
            L.new(rnd.outputs[0], cmb.inputs[k])
        L.new(cmb.outputs[0], mul.inputs["B"]); col = mul.outputs["Result"]
    if waterline:
        geo = nt.nodes.new("ShaderNodeNewGeometry")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ"); L.new(geo.outputs["Position"], sep.inputs[0])
        wn = nt.nodes.new("ShaderNodeTexNoise"); wn.inputs["Scale"].default_value = 1.4
        L.new(geo.outputs["Position"], wn.inputs["Vector"])
        add = nt.nodes.new("ShaderNodeMath"); add.operation = "MULTIPLY_ADD"
        add.inputs[1].default_value = 0.7; L.new(wn.outputs["Fac"], add.inputs[0]); L.new(sep.outputs["Z"], add.inputs[2])
        mr = nt.nodes.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = 1.45; mr.inputs["From Max"].default_value = 1.6
        L.new(add.outputs[0], mr.inputs["Value"])
        stain = nt.nodes.new("ShaderNodeMix"); stain.data_type = "RGBA"
        stain.inputs["B"].default_value = (1, 1, 1, 1)
        stain.inputs["A"].default_value = hexc("#8c9a8a")
        L.new(mr.outputs["Result"], stain.inputs["Factor"])
        mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
        mul.inputs["Factor"].default_value = 1.0
        L.new(col, mul.inputs["A"]); L.new(stain.outputs["Result"], mul.inputs["B"]); col = mul.outputs["Result"]
    L.new(col, b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if ph:
        tile = photo[1]
        L.new(photo_node(nt, ph["Roughness"], tile).outputs["Color"], b.inputs["Roughness"])
        bn = nt.nodes.new("ShaderNodeBump"); bn.inputs["Strength"].default_value = 0.35
        bn.inputs["Distance"].default_value = 0.004 * tile
        L.new(photo_node(nt, ph["Displacement"], tile).outputs["Color"], bn.inputs["Height"])
        L.new(bn.outputs["Normal"], b.inputs["Normal"])
    elif bump:
        bn = nt.nodes.new("ShaderNodeBump"); bn.inputs["Strength"].default_value = bump
        bn.inputs["Distance"].default_value = 0.02
        L.new(nz.outputs["Fac"], bn.inputs["Height"]); L.new(bn.outputs["Normal"], b.inputs["Normal"])
    MATS[name] = m
    return m


def glow_mat(name, color, strength):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt, b, _ = _nodes(m)
    b.inputs["Base Color"].default_value = hexc(color)
    b.inputs["Emission Color"].default_value = hexc(color)
    b.inputs["Emission Strength"].default_value = strength
    MATS[name] = m
    return m


def water_mat():
    if "water" in MATS:
        return MATS["water"]
    m = bpy.data.materials.new("water"); m.use_nodes = True
    nt, b, _ = _nodes(m)
    b.inputs["Base Color"].default_value = hexc("#0b1214")
    b.inputs["Roughness"].default_value = 0.035
    b.inputs["IOR"].default_value = 1.33
    b.inputs["Specular IOR Level"].default_value = 0.9
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.5; nz.inputs["Detail"].default_value = 4
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    bn = nt.nodes.new("ShaderNodeBump"); bn.inputs["Strength"].default_value = 0.06
    nt.links.new(nz.outputs["Fac"], bn.inputs["Height"]); nt.links.new(bn.outputs["Normal"], b.inputs["Normal"])
    MATS["water"] = m
    return m


def palette():
    """Kernel's CGA-16 read as old paint, iron and brass under water: everything sits low in value."""
    return dict(
        iron=surface("iron", "#2b2b30", "#4a2c1c", rough=0.7, metal=0.3, scale=2.2, mix=0.7,
                     photo=("Metal041B", 1.5, "multiply", 0.6)),
        rust=surface("rust", "#3a2418", "#5e3a22", rough=0.85, metal=0.1, scale=4.5, mix=0.9,
                     photo=("Rust009", 1.5, "multiply", 1.0)),
        plate=surface("plate", "#262a2e", "#3b2a22", rough=0.7, metal=0.25, scale=1.6, mix=0.6, island=0.18,
                      photo=("Metal041B", 1.5, "multiply", 0.6)),
        paint=surface("paint", "#24403a", "#3e2c22", rough=0.6, metal=0.1, scale=3.0, mix=0.55, island=0.15,
                      photo=("PaintedMetal006", 1.2, "replace", 0.06)),
        brass=surface("brass", "#6e5624", "#2f5448", rough=0.42, metal=0.35, scale=3.5, mix=0.75),
        brick=surface("brick", "#4b2016", "#5e3a24", rough=0.9, scale=6, mix=0.8, island=0.3),
        soot=surface("soot", "#121014", "#241a16", rough=0.9, scale=2.5, mix=0.6),
        paper=surface("paper", "#bdb49a", "#8a8068", rough=0.9, scale=9, mix=0.5, waterline=False, bump=0.05, island=0.15),
        # deck: wet diamond plate at a 5 cm lug pitch, lifted to ~0.09 albedo so creature light pools show on it
        deck=surface("deck", "#2a2a2d", rough=0.5, metal=0.2, mix=0.0, waterline=False, island=0.1,
                     photo=("DiamondPlate008A", 0.5, "replace", 0.09)),
        water=water_mat(),
        fire=glow_mat("fire", "#ff7a2a", 25.0),
        coal=glow_mat("coal", "#c8340e", 8.0),
        grate_sky=glow_mat("grate_sky", "#8fb6b4", 1.6),
        led=glow_mat("led", "#55ff55", 5.0),
        dial=surface("dial", "#c8c0a4", "#9a9078", rough=0.5, scale=6, mix=0.4, waterline=False, bump=0),
        red=surface("red", "#7a1a12", "#3a1a12", rough=0.55, metal=0.2, scale=3, mix=0.7),
        peg_R=glow_mat("peg_R", "#ff5555", 6), peg_G=glow_mat("peg_G", "#55ff55", 6), peg_Y=glow_mat("peg_Y", "#ffff55", 6),
        peg_C=glow_mat("peg_C", "#55ffff", 6), peg_M=glow_mat("peg_M", "#ff55ff", 6), peg_B=glow_mat("peg_B", "#5555ff", 8),
    )


# ================================================================= bmesh primitives
class Mesh:
    """Accumulates geometry per material into one bmesh, so a builder emits one object per (group, material)."""

    def __init__(self, name, group, dense=False):
        self.name, self.group, self.dense = name, group, dense
        self.parts = {}

    def bm(self, mat):
        if mat.name not in self.parts:
            self.parts[mat.name] = (mat, bmesh.new())
        return self.parts[mat.name][1]

    def done(self, smooth=False):
        objs = []
        for mname, (mat, bm) in self.parts.items():
            if not bm.verts:
                raise SystemExit(f"{self.name}/{mname}: empty")
            me = bpy.data.meshes.new(f"{self.name}-{mname}")
            bm.normal_update(); bm.to_mesh(me); bm.free()
            me.materials.append(mat)
            if smooth:
                me.shade_smooth()
            o = bpy.data.objects.new(me.name, me)
            o["group"] = self.group
            (coll("DENSE") if self.dense else coll("SET")).objects.link(o)
            objs.append(o)
        self.parts = {}
        return objs


def frame(z_axis, origin=(0, 0, 0)):
    """A matrix whose local Z points along z_axis."""
    z = Vector(z_axis).normalized()
    q = z.to_track_quat("Z", "Y")
    return Matrix.Translation(Vector(origin)) @ q.to_matrix().to_4x4()


CUBE_F = ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))


def box_m(bm, M):
    """A unit cube transformed by M, built vertex by vertex (bmesh operators walk the whole mesh on every call, so
    thousands of small parts through bmesh.ops would be quadratic)."""
    vs = [bm.verts.new(M @ Vector((x, y, z))) for x in (-0.5, 0.5) for y in (-0.5, 0.5) for z in (-0.5, 0.5)]
    flip = M.to_3x3().determinant() < 0  # a mirroring frame would turn the faces inside out (bakes go black)
    for f in CUBE_F:
        bm.faces.new([vs[i] for i in (reversed(f) if flip else f)])


def box(bm, center, size, rot=None):
    m = Matrix.Translation(Vector(center))
    if rot is not None:
        m = m @ rot
    box_m(bm, m @ Matrix.Diagonal((*size, 1)))


def cyl(bm, p0, p1, r, segs=12, r1=None, cap=True):
    p0, p1 = Vector(p0), Vector(p1)
    d = p1 - p0
    if d.length < 1e-6:
        raise SystemExit("cyl: zero length")
    m = frame(d, p0)
    r1 = r if r1 is None else r1
    L = d.length
    ring = lambda rr, z: [bm.verts.new(m @ Vector((rr * math.cos(2 * math.pi * k / segs), rr * math.sin(2 * math.pi * k / segs), z))) for k in range(segs)]
    a, b = ring(r, 0), ring(r1, L)
    for k in range(segs):
        bm.faces.new((a[k], a[(k + 1) % segs], b[(k + 1) % segs], b[k]))
    if cap:
        bm.faces.new(list(reversed(a))); bm.faces.new(b)


def lathe(bm, prof, segs, m):
    """Revolve (r, z) points about local Z; closed at the ends if r == 0."""
    rings = []
    for r, z in prof:
        rings.append([bm.verts.new(m @ Vector((r * math.cos(2 * math.pi * k / segs), r * math.sin(2 * math.pi * k / segs), z))) for k in range(segs)])
    for a, b in zip(rings, rings[1:]):
        for k in range(segs):
            bm.faces.new((a[k], a[(k + 1) % segs], b[(k + 1) % segs], b[k]))


def torus(bm, m, R, r, su=10, sv=5):
    vs = [[bm.verts.new(m @ Vector(((R + r * math.cos(2 * math.pi * j / sv)) * math.cos(2 * math.pi * i / su),
                                    (R + r * math.cos(2 * math.pi * j / sv)) * math.sin(2 * math.pi * i / su),
                                    r * math.sin(2 * math.pi * j / sv)))) for j in range(sv)] for i in range(su)]
    for i in range(su):
        for j in range(sv):
            bm.faces.new((vs[i][j], vs[(i + 1) % su][j], vs[(i + 1) % su][(j + 1) % sv], vs[i][(j + 1) % sv]))


def tube(bm, pts, r, segs=8, radii=None):
    """Sweep a circle along a polyline (parallel-transported frames), capped."""
    pts = [Vector(p) for p in pts]
    rings = []
    prev_u = None
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        if prev_u is None:
            a = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
            u = t.cross(a).normalized()
        else:
            u = (prev_u - t * prev_u.dot(t)).normalized()
        w = t.cross(u)
        prev_u = u
        rr = radii[i] if radii else r
        rings.append([bm.verts.new(p + (u * math.cos(2 * math.pi * k / segs) + w * math.sin(2 * math.pi * k / segs)) * rr) for k in range(segs)])
    for a, b in zip(rings, rings[1:]):
        for k in range(segs):
            bm.faces.new((a[k], a[(k + 1) % segs], b[(k + 1) % segs], b[k]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def rivet(bm, p, n, r=0.018):
    """A domed rivet head: five-sided frustum, open underneath (it sits on a plate)."""
    m = frame(n, Vector(p) - Vector(n) * 0.004)
    a = [bm.verts.new(m @ Vector((r * math.cos(2 * math.pi * k / 5), r * math.sin(2 * math.pi * k / 5), 0))) for k in range(5)]
    b = [bm.verts.new(m @ Vector((r * 0.5 * math.cos(2 * math.pi * k / 5), r * 0.5 * math.sin(2 * math.pi * k / 5), r * 0.8))) for k in range(5)]
    for k in range(5):
        bm.faces.new((a[k], a[(k + 1) % 5], b[(k + 1) % 5], b[k]))
    bm.faces.new(b)


def catenary(a, b, sag, n):
    a, b = Vector(a), Vector(b)
    return [a.lerp(b, t) - Vector((0, 0, sag * 4 * t * (1 - t))) for t in (i / (n - 1) for i in range(n))]


def chain(bm, pts, link=0.075, wire=0.011):
    """Alternating links along a polyline, each turned 90 degrees from the last."""
    path = [Vector(p) for p in pts]
    seg = [(path[i], path[i + 1]) for i in range(len(path) - 1)]
    total = sum((b - a).length for a, b in seg)
    k, d = 0, 0.0
    while d < total:
        acc = d
        for a, b in seg:
            L = (b - a).length
            if acc <= L:
                p, t = a.lerp(b, acc / L), (b - a).normalized()
                break
            acc -= L
        m = frame(t, p) @ Matrix.Rotation(k * math.pi / 2, 4, "Z") @ Matrix.Rotation(math.pi / 2, 4, "X") @ Matrix.Diagonal((0.62, 1.0, 1, 1))
        torus(bm, m, link * 0.5, wire, 6, 4)
        d += link * 0.78; k += 1


def in_clear(p, pad=0.0):
    return abs(p[0]) < CLEAR["x"] + pad and abs(p[1]) < CLEAR["y"] + pad and -0.001 < p[2] < CLEAR["z"] + pad


# ================================================================= builders
def build_water(P):
    me = Mesh("water", "water")
    bm = me.bm(P["water"])
    bmesh.ops.create_grid(bm, x_segments=40, y_segments=40, size=1.0,
                          matrix=Matrix.Translation((0, (ROOM["y0"] + ROOM["y1"]) / 2, WATER_Z)) @ Matrix.Diagonal((ROOM["x"], (ROOM["y1"] - ROOM["y0"]) / 2, 1, 1)))
    return me.done()


def build_walls(P, rnd):
    """Plate grammar: each wall is rows of riveted plates of staggered widths, seams between them, a stiffener rib
    every third row, and pilasters (built-up box columns) at a rhythm along the wall."""
    me, dn = Mesh("walls", "walls"), Mesh("rivets", "dense", dense=True)
    X, Y0, Y1, TOP, BED = ROOM["x"], ROOM["y0"], ROOM["y1"], ROOM["top"], ROOM["bed"]
    walls = [  # origin, u (along), normal (into room), length
        (Vector((-X, Y1, BED)), Vector((1, 0, 0)), Vector((0, -1, 0)), 2 * X),
        (Vector((-X, Y0, BED)), Vector((0, 1, 0)), Vector((1, 0, 0)), Y1 - Y0),
        (Vector((X, Y1, BED)), Vector((0, -1, 0)), Vector((-1, 0, 0)), Y1 - Y0),
        (Vector((X, Y0, BED)), Vector((-1, 0, 0)), Vector((0, 1, 0)), 2 * X),
    ]
    up = Vector((0, 0, 1))
    for o, u, n, L in walls:
        rot = Matrix((u, n, up)).transposed().to_4x4()
        z, row = 0.0, 0
        H = TOP - BED
        box(me.bm(P["soot"]), o + u * L / 2 - n * 0.06 + up * H / 2, (L, 0.04, H), rot)
        while z < H - 0.01:
            h = min(rnd.uniform(0.95, 1.35), H - z)
            s = -rnd.uniform(0, 1.2)
            while s < L:
                w = rnd.uniform(1.3, 2.3)
                a, b = max(s, 0), min(s + w, L)
                if b - a > 0.1:
                    c = o + u * (a + b) / 2 + up * (z + h / 2) + n * rnd.uniform(0.0, 0.022)
                    tilt = Matrix.Rotation(rnd.uniform(-0.006, 0.006), 4, u) @ Matrix.Rotation(rnd.uniform(-0.006, 0.006), 4, up)
                    box(me.bm(P["plate"]), c, (b - a - 0.018, 0.03, h - 0.018), tilt @ rot)
                    if WATER_Z - 0.2 < z + BED < 5.6:  # rivet rows only where light can find them
                        for t in frange(0.07, b - a - 0.07, 0.3):
                            for zz in (z + 0.06, z + h - 0.06):
                                rivet(dn.bm(P["iron"]), o + u * (a + t) + up * zz + n * 0.035, n)
                        for zz in frange(z + 0.36, z + h - 0.3, 0.3):
                            for t in (0.07, b - a - 0.07):
                                rivet(dn.bm(P["iron"]), o + u * (a + t) + up * zz + n * 0.035, n)
                s += w
            if row % 3 == 2:
                box(me.bm(P["iron"]), o + u * L / 2 + up * (z + h) + n * 0.09, (L, 0.14, 0.1), rot)
            z += h; row += 1
        for t in frange(rnd.uniform(1.0, 2.0), L - 0.5, 3.6):
            c = o + u * t + n * 0.2 + up * H / 2
            box(me.bm(P["iron"]), c, (0.42, 0.3, H), rot)
            box(me.bm(P["iron"]), c + n * 0.16, (0.56, 0.04, H), rot)
            for zz in frange(2.9, H - 2.0, 0.3):
                for sx in (-0.22, 0.22):
                    rivet(dn.bm(P["iron"]), o + u * (t + sx) + up * zz + n * 0.38, n, 0.016)
    return me.done() + dn.done()


def frange(a, b, step):
    out = []
    x = a
    while x <= b + 1e-9:
        out.append(x); x += step
    return out


def build_ceiling(P, rnd):
    """Plate ceiling on I-beam ribs every 3 m with knee braces; a grate hole over the catwalk lets userspace's cold light in."""
    me, dn = Mesh("ceiling", "walls"), Mesh("ceiling-bolts", "dense", dense=True)
    X, Y0, Y1, TOP = ROOM["x"], ROOM["y0"], ROOM["y1"], ROOM["top"]
    hole = (-3.2, 0.2, -4.0, -1.2)  # x0, x1, y0, y1
    step = 1.5
    for x in frange(-X, X - step, step):
        for y in frange(Y0, Y1 - step, step):
            cx, cy = x + step / 2, y + step / 2
            if hole[0] < cx < hole[1] and hole[2] < cy < hole[3]:
                continue
            box(me.bm(P["plate"]), (cx, cy, TOP + 0.02 + rnd.uniform(0, 0.03)), (step - 0.02, step - 0.02, 0.04))
    for k, x in enumerate(frange(hole[0] + 0.15, hole[1] - 0.15, 0.22)):
        box(me.bm(P["iron"]), (x, (hole[2] + hole[3]) / 2, TOP - 0.03), (0.05, hole[3] - hole[2], 0.08))
    box(me.bm(P["grate_sky"]), ((hole[0] + hole[1]) / 2, (hole[2] + hole[3]) / 2, TOP + 0.4), (hole[1] - hole[0], hole[3] - hole[2], 0.05))
    for y in frange(Y0 + 1.2, Y1 - 0.5, 3.0):
        # an I-beam rib: web + two flanges, with a knee brace at each wall
        box(me.bm(P["iron"]), (0, y, TOP - 0.35), (2 * X, 0.05, 0.6))
        box(me.bm(P["iron"]), (0, y, TOP - 0.67), (2 * X, 0.26, 0.05))
        for s in (-1, 1):
            a, b = Vector((s * (X - 0.05), y, TOP - 2.2)), Vector((s * (X - 1.8), y, TOP - 0.65))
            cyl(me.bm(P["iron"]), a, b, 0.09, 6)
        for x in frange(-X + 0.3, X - 0.3, 0.6):
            rivet(dn.bm(P["iron"]), (x, y - 0.03, TOP - 0.2), (0, -1, 0), 0.016)
    return me.done() + dn.done()


def build_deck(P, rnd):
    """The catwalk (the stage): checker plates on a girder frame standing in the water on piers; a low railing along
    the back edge with chain swags; puddles where the plates dish."""
    me, dn = Mesh("deck", "deck"), Mesh("deck-bolts", "dense", dense=True)
    x0, x1, y0, y1 = -5.6, 5.6, -4.6, 2.0
    sz = 1.2
    nx, ny = round((x1 - x0) / sz), round((y1 - y0) / sz)
    dx, dy = (x1 - x0) / nx, (y1 - y0) / ny
    for i in range(nx):
        for j in range(ny):
            cx, cy = x0 + dx * (i + 0.5), y0 + dy * (j + 0.5)
            box(me.bm(P["deck"]), (cx, cy, -0.016 - rnd.uniform(0, 0.003)), (dx - 0.014, dy - 0.014, 0.03))
            for sx in (-1, 1):
                for sy in (-1, 1):
                    rivet(dn.bm(P["iron"]), (cx + sx * (dx / 2 - 0.06), cy + sy * (dy / 2 - 0.06), -0.004), (0, 0, 1), 0.014)
    # girders under the plates, outer stringers visible at the edges
    for y in (y0, y1):
        box(me.bm(P["iron"]), (0, y, -0.2), (x1 - x0 + 0.3, 0.06, 0.36))
        box(me.bm(P["iron"]), (0, y, -0.05), (x1 - x0 + 0.3, 0.22, 0.04))
        for x in frange(x0, x1, 0.25):
            rivet(dn.bm(P["iron"]), (x, y - math.copysign(0.035, -y), -0.2), (0, math.copysign(1, y), 0) if y > 0 else (0, -1, 0), 0.014)
    for x in (x0, x1):
        box(me.bm(P["iron"]), (x, (y0 + y1) / 2, -0.2), (0.06, y1 - y0, 0.36))
    for x in frange(x0, x1, (x1 - x0) / 4):
        for y in (y0, y1):
            cyl(me.bm(P["rust"]), (x, y, -0.36), (x, y, ROOM["bed"]), 0.16, 10)
            cyl(me.bm(P["rust"]), (x, y, -0.3), (x, y, -0.4), 0.22, 10)
    # railing along the back edge (outside the clear box: y > 1.6)
    posts = frange(x0 + 0.2, x1 - 0.2, 1.4)
    for x in posts:
        cyl(me.bm(P["iron"]), (x, y1 - 0.08, 0), (x, y1 - 0.08, 1.05), 0.028, 8)
        cyl(me.bm(P["iron"]), (x, y1 - 0.08, 1.05), (x, y1 - 0.08, 1.11), 0.04, 8)
    tube(me.bm(P["iron"]), [(posts[0], y1 - 0.08, 1.06), (posts[-1], y1 - 0.08, 1.06)], 0.025, 8)
    for a, b in zip(posts, posts[1:]):
        if rnd.random() < 0.8:
            chain(dn.bm(P["iron"]), catenary((a, y1 - 0.08, 0.62), (b, y1 - 0.08, 0.62), rnd.uniform(0.12, 0.3), 12))
    # puddles: where low noise dips the plates, a thin glossy film (floor detail, below 8 cm)
    pud = Mesh("puddles", "deck")
    for k in range(120):
        x, y = rnd.uniform(x0 + 0.3, x1 - 0.3), rnd.uniform(y0 + 0.3, y1 - 0.3)
        if noise.noise(Vector((x * 0.6, y * 0.6, 3.1))) < 0.4:
            continue
        r = rnd.uniform(0.06, 0.2)
        bm = pud.bm(P["water"])
        n = 14
        vs = [bm.verts.new((x + math.cos(2 * math.pi * i / n) * r * (1 + 0.35 * noise.noise(Vector((x + i, y, 0)))),
                            y + math.sin(2 * math.pi * i / n) * r * 0.8 * (1 + 0.35 * noise.noise(Vector((x, y + i, 1)))), 0.0015)) for i in range(n)]
        bm.faces.new(vs)
    return me.done() + dn.done() + pud.done()


def gear_train(P, rnd, name, y, m, seeds, count, bounds, mat, keep_out=None, axle_to=None):
    """Grow a train of meshing gears in the plane y: each new gear is tangent (pitch circles touching) to a random
    gear already placed, sized at random, phased so its gaps meet its parent's teeth, and rejected if it collides,
    leaves `bounds`, enters `keep_out` or is fully drowned. Every gear gets an axle back to a bearing on a column."""
    me, dn = Mesh(name, "machines"), Mesh(name + "-bolts", "dense", dense=True)
    placed = []  # (x, z, ro, N, phase)
    pitch = lambda ro: m * (max(8, round(2 * ro / m) - 2)) / 2

    def ok(x, z, ro):
        if not (bounds[0] + ro < x < bounds[1] - ro and z - ro > -1.6 * ro + WATER_Z and z + ro < bounds[2]):
            return False
        if z + ro < WATER_Z + 0.4:
            return False
        if keep_out and keep_out(x, z, ro):
            return False
        return True

    for (x, z, ro) in seeds:
        N = max(8, round(2 * ro / m) - 2)
        placed.append((x, z, ro, N, rnd.uniform(0, 2 * math.pi)))
    tries = 0
    while len(placed) < count + len(seeds) and tries < 4000:
        tries += 1
        px, pz, pr, pN, pph = rnd.choice(placed)
        ro = rnd.choice([0.45, 0.7, 0.9, 1.2, 1.6, 2.1, 2.8])
        th = rnd.uniform(0, 2 * math.pi)
        d = pitch(pr) + pitch(ro)
        x, z = px + math.cos(th) * d, pz + math.sin(th) * d
        if not ok(x, z, ro) or any(math.hypot(x - qx, z - qz) < qr + ro + 0.04 for qx, qz, qr, _, _ in placed if (qx, qz) != (px, pz)):
            continue
        N = max(8, round(2 * ro / m) - 2)
        pp, pc = 2 * math.pi / pN, 2 * math.pi / N
        # parent's local tooth phase at the contact angle, carried round to the child as a gap
        thl = th + 0  # gears lie in the XZ plane; local angle measured from +X towards +Z
        delta = ((thl - pph - 0.375 * pp) % pp)
        ph = thl + math.pi + delta * pitch(pr) / pitch(ro) - 0.875 * pc
        placed.append((x, z, ro, N, ph))
    if len(placed) < count + len(seeds):
        raise SystemExit(f"{name}: placed {len(placed)} gears, wanted {count + len(seeds)}; loosen the bounds")
    # gears lie in XZ: local X -> world X, local Y -> world Z; plane normal -Y (faces the camera)
    for i, (x, z, ro, N, ph) in enumerate(placed):
        style = rnd.choice([0.0, 0.0, 1.0, -1.0])
        rot = Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0))).to_4x4()  # local Z -> world -Y
        c = Vector((x, y + (i % 2) * 0.02, z))
        Mx = Matrix.Translation(c) @ rot
        gear_in(me, dn, P, Mx, ro, m, ph, mat, style)
        ax_len = (axle_to - y) if axle_to else 1.0
        cyl(me.bm(P["iron"]), c + Vector((0, -0.2, 0)), c + Vector((0, ax_len, 0)), max(0.06, 0.07 * ro), 12)
        if axle_to:
            bc = c + Vector((0, ax_len - 0.25, 0))
            box(me.bm(P["iron"]), bc, (0.5 * max(1, ro * 0.4), 0.4, 0.5 * max(1, ro * 0.4)))
            box(me.bm(P["rust"]), (x, bc.y, (bc.z + ROOM["bed"]) / 2), (0.3, 0.3, bc.z - ROOM["bed"]))
            box(me.bm(P["rust"]), (x, bc.y + 0.1, (bc.z + ROOM["bed"]) / 2), (0.46, 0.04, bc.z - ROOM["bed"]))
    return me.done() + dn.done(), placed


def gear_in(me, dn, P, M, ro, m, phase, mat, style):
    """gear() with an explicit placement matrix (local Z is the axle)."""
    N = max(8, round(2 * ro / m) - 2)
    ro = m * (N + 2) / 2
    rr = ro - 2.25 * m
    ri = rr - max(1.6 * m, 0.06 * ro)
    t = max(0.1, 0.08 * ro)
    M = M @ Matrix.Rotation(phase, 4, "Z")
    bm = me.bm(mat)
    p = 2 * math.pi / N
    prof = []
    for k in range(N):
        a0 = k * p
        prof += [(rr, a0 + 0.05 * p), (ro, a0 + 0.27 * p), (ro, a0 + 0.48 * p), (rr, a0 + 0.7 * p)]
    F = lambda r, a, z: bm.verts.new(M @ Vector((r * math.cos(a), r * math.sin(a), z)))
    fo = [F(r, a, t / 2) for r, a in prof]; bo = [F(r, a, -t / 2) for r, a in prof]
    fi = [F(ri, a, t / 2) for r, a in prof]; bi = [F(ri, a, -t / 2) for r, a in prof]
    n = len(prof)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((fo[i], fo[j], fi[j], fi[i])); bm.faces.new((bi[i], bi[j], bo[j], bo[i]))
        bm.faces.new((bo[i], bo[j], fo[j], fo[i])); bm.faces.new((fi[i], fi[j], bi[j], bi[i]))
    rh = max(0.12, 0.17 * ro)
    lathe(bm, [(0, t * 0.9), (rh * 0.55, t * 0.9), (rh * 0.6, t * 0.75), (rh, t * 0.7), (rh, -t * 0.7),
               (rh * 0.6, -t * 0.75), (rh * 0.55, -t * 0.9), (0, -t * 0.9)], 20, M)
    if ro < 0.75:
        lathe(bm, [(rh, t * 0.25), (ri + 0.01, t * 0.25), (ri + 0.01, -t * 0.25), (rh, -t * 0.25)], 24, M)
    else:
        ns = min(8, max(4, round(ro * 1.6) + 2))
        for k in range(ns):
            a = 2 * math.pi * k / ns
            pts = []
            for i in range(7):
                s = i / 6
                r = rh * 0.9 + (ri + 0.02 - rh * 0.9) * s
                aa = a + style * 0.35 * math.sin(math.pi * s)
                pts.append(M @ Vector((r * math.cos(aa), r * math.sin(aa), 0)))
            w = 0.05 * ro ** 0.8
            tube(bm, pts, w, 6, [w * (1.35 - 0.45 * i / 6) for i in range(7)])
    nrm = (M.to_3x3() @ Vector((0, 0, 1))).normalized()
    bolt = dn.bm(P["iron"])
    nb = 6 if ro < 1.5 else 10
    for k in range(nb):
        a = 2 * math.pi * (k + 0.5) / nb
        q = M @ Vector((rh * 0.75 * math.cos(a), rh * 0.75 * math.sin(a), t * 0.7))
        cyl(bolt, q, q + nrm * 0.035, 0.022 * max(1, ro * 0.4), 6)
    if ro > 1.0:
        rm = (rr + ri) / 2
        nr = int(2 * math.pi * rm / 0.2)
        for k in range(nr):
            a = 2 * math.pi * k / nr
            rivet(bolt, M @ Vector((rm * math.cos(a), rm * math.sin(a), t / 2)), nrm, 0.02)


def build_furnace(P, rnd):
    """The scheduler's furnace (kernel.ts: a brick firebox, a chimney and a gear train above it), drowned to the
    lip of its mouth. Bricks in running bond, skipping the arch; voussoirs around the arch; a grate of bars; a bed
    of coals that is the room's one warm source."""
    me, dn = Mesh("furnace", "furnace"), Mesh("bricks", "dense", dense=True)
    cx, fy = 0.0, 14.2               # centre x, front face y
    W, z0, z1 = 4.6, ROOM["bed"], 2.9
    aw, ab, ah = 0.8, WATER_Z + 0.06, 1.25  # arch half-width, springing base, height of arch crown above base
    bw, bh, bd, mortar = 0.23, 0.075, 0.11, 0.012

    def in_arch(x, z):
        if z < ab or abs(x - cx) > aw + 0.02:
            return False
        top = ab + (ah - aw) + math.sqrt(max(aw * aw - (x - cx) ** 2, 0))
        return z < top + 0.02

    def course(face_o, u, n, L, z_from, z_to, skip=None):
        rot = Matrix((u, n, Vector((0, 0, 1)))).transposed().to_4x4()
        z, row = z_from, 0
        while z < z_to:
            off = (bw / 2) * (row % 2)
            s = -off
            while s < L:
                a, b = max(s, 0), min(s + bw, L)
                if b - a > 0.04:
                    p = face_o + u * (a + b) / 2 + Vector((0, 0, z + bh / 2)) + n * rnd.uniform(-0.01, 0.006)
                    if not (skip and skip(p.x, p.z)) and p.z > WATER_Z - 0.6:
                        box(me.bm(P["brick"]), p, (b - a - mortar, bd, bh - mortar),
                            Matrix.Rotation(rnd.uniform(-0.02, 0.02), 4, n) @ rot)
                s += bw
            z += bh; row += 1

    course(Vector((cx - W / 2, fy, 0)), Vector((1, 0, 0)), Vector((0, -1, 0)), W, WATER_Z - 0.6, z1, in_arch)
    for s in (-1, 1):
        course(Vector((cx + s * W / 2, fy + 2.2 if s < 0 else fy, 0)), Vector((0, -1 if s < 0 else 1, 0)) * 1, Vector((s, 0, 0)), 2.2, WATER_Z - 0.6, z1)
    # mortar core behind the bricks
    box(me.bm(P["soot"]), (cx, fy + 1.15, (z0 + z1) / 2), (W - 0.1, 2.2, z1 - z0))
    # arch: voussoirs radiating from the arch centre
    ac = Vector((cx, fy - 0.06, ab + ah - aw))
    for k in range(17):
        a = math.pi * k / 16
        p = ac + Vector((math.cos(a) * (aw + 0.13), 0, math.sin(a) * (aw + 0.13)))
        box(me.bm(P["brick"]), p, (0.26, 0.14, 0.12), Matrix.Rotation(-a + math.pi / 2, 4, "Y"))
    # the firebox: dark throat, coals, grate bars
    box(me.bm(P["soot"]), (cx, fy + 0.9, ab + ah / 2), (2 * aw + 0.1, 1.6, ah + 0.1))
    coal = me.bm(P["coal"])
    bmesh.ops.create_grid(coal, x_segments=24, y_segments=12, size=1.0, matrix=Matrix.Translation((cx, fy + 0.7, ab + 0.12)) @ Matrix.Diagonal((aw, 0.7, 1, 1)))
    for v in coal.verts:
        v.co.z += 0.12 * noise.noise(v.co * 4.0)
    box(me.bm(P["fire"]), (cx, fy + 1.45, ab + 0.5), (2 * aw - 0.1, 0.05, 0.8))
    for x in frange(cx - aw + 0.1, cx + aw - 0.1, 0.16):
        top = ab + (ah - aw) + math.sqrt(max(aw * aw - (x - cx) ** 2, 0))
        cyl(me.bm(P["iron"]), (x, fy - 0.03, ab - 0.2), (x, fy - 0.03, top - 0.05), 0.022, 6)
    cyl(me.bm(P["iron"]), (cx - aw, fy - 0.03, ab + 0.5), (cx + aw, fy - 0.03, ab + 0.5), 0.03, 6)
    # chimney stack up through the roof
    course(Vector((cx - 0.9, fy + 0.6, 0)), Vector((1, 0, 0)), Vector((0, -1, 0)), 1.8, z1, ROOM["top"])
    box(me.bm(P["soot"]), (cx, fy + 1.1, (z1 + ROOM["top"]) / 2), (1.7, 1.0, ROOM["top"] - z1))
    box(me.bm(P["iron"]), (cx, fy + 0.45, z1 + 0.06), (W + 0.2, 0.3, 0.12))
    # the pressure gauge on the firebox face (kr-gauge): bolted housing, cream dial, red needle
    g = Vector((cx + 1.55, fy - 0.08, 1.45))
    cyl(me.bm(P["brass"]), g + Vector((0, 0.06, 0)), g + Vector((0, -0.04, 0)), 0.3, 24)
    cyl(me.bm(P["dial"]), g + Vector((0, -0.04, 0)), g + Vector((0, -0.05, 0)), 0.25, 24)
    box(me.bm(P["red"]), g + Vector((0.06, -0.06, 0.09)), (0.02, 0.01, 0.22), Matrix.Rotation(-0.6, 4, "Y"))
    cyl(me.bm(P["iron"]), g + Vector((0, 0.06, -0.3)), g + Vector((0, 0.06, -1.0)), 0.035, 8)
    return me.done() + dn.done(), (cx, fy, ab)


def build_cabinets(P, rnd):
    """Page-table cabinets sinking along both side walls. Packed along the wall with random widths and gaps; each
    front splits into drawer rows (row count from height, 1-3 drawers a row); some drawers hang open; each drawer has
    a handle and a paper label, and some a green 'present' lamp (kr-pagetable)."""
    me, dn = Mesh("cabinets", "cabinets"), Mesh("cab-bits", "dense", dense=True)
    leds = []
    for s in (-1, 1):
        y = -6.0
        while y < 13.0:
            w = rnd.uniform(0.9, 1.5)
            if y + w > 13.0:
                break
            h = rnd.uniform(2.2, 3.7)
            base = WATER_Z - rnd.uniform(0.3, 1.1)
            d = 0.85
            x = s * (ROOM["x"] - 0.65 - d / 2)
            lean = Matrix.Rotation(rnd.uniform(-0.05, 0.05), 4, "Y") @ Matrix.Rotation(rnd.uniform(-0.03, 0.03), 4, "X")
            c = Vector((x, y + w / 2, base + h / 2))
            M = Matrix.Translation(c) @ lean @ Matrix.Rotation(-s * math.pi / 2, 4, "Z")  # local -Y faces into the room
            bm = me.bm(P["paint"])
            box_m(bm, M @ Matrix.Diagonal((w, d, h, 1)))
            box_m(me.bm(P["iron"]), M @ Matrix.Translation((0, 0, h / 2 + 0.03)) @ Matrix.Diagonal((w + 0.06, d + 0.06, 0.06, 1)))
            rows = max(3, int(h / 0.42))
            rh = (h - 0.16) / rows
            for r in range(rows):
                k = rnd.choice([1, 1, 2, 2, 3])
                dw = (w - 0.1) / k
                for j in range(k):
                    out = rnd.uniform(0.1, 0.5) if rnd.random() < 0.14 else 0.0
                    lx = -w / 2 + 0.05 + dw * (j + 0.5)
                    lz = -h / 2 + 0.08 + rh * (r + 0.5)
                    box_m(me.bm(P["paint"]), M @ Matrix.Translation((lx, -d / 2 - 0.012 - out / 2, lz)) @ Matrix.Diagonal((dw - 0.03, 0.03 + out, rh - 0.03, 1)))
                    fz = -d / 2 - 0.03 - out
                    box_m(dn.bm(P["brass"]), M @ Matrix.Translation((lx, fz - 0.015, lz - rh * 0.12)) @ Matrix.Diagonal((min(0.16, dw * 0.4), 0.025, 0.025, 1)))
                    box_m(dn.bm(P["paper"]), M @ Matrix.Translation((lx, fz - 0.002, lz + rh * 0.18)) @ Matrix.Diagonal((min(0.12, dw * 0.3), 0.004, 0.05, 1)))
                    if rnd.random() < 0.035:
                        q = M @ Vector((lx + min(0.12, dw * 0.3) * 0.5 + 0.04, fz - 0.004, lz + rh * 0.18))
                        if q.z > WATER_Z + 0.05:
                            box_m(dn.bm(P["led"]), Matrix.Translation(q) @ Matrix.Diagonal((0.025, 0.025, 0.025, 1)))
                            leds.append(q)
            y += w + rnd.uniform(0.02, 0.35)
    return me.done() + dn.done(), leds


BELL = [(0.0, 1.0), (0.2, 1.0), (0.3, 0.97), (0.34, 0.9), (0.35, 0.78), (0.37, 0.62), (0.41, 0.45), (0.47, 0.3),
        (0.54, 0.16), (0.6, 0.06), (0.62, 0.0), (0.56, 0.0), (0.52, 0.06), (0.46, 0.16), (0.4, 0.3), (0.34, 0.45),
        (0.31, 0.62), (0.29, 0.78), (0.26, 0.9), (0.0, 0.93)]


def build_bells(P, rnd):
    """IRQ bells strung like a siphonophore: strings hang from roof ribs; each string carries 1-3 bells of falling
    size on a chain, each bell lathed from one profile with a yoke and a clapper."""
    me, dn = Mesh("bells", "furnace"), Mesh("bell-chains", "dense", dense=True)
    strings = []
    tries = 0
    while len(strings) < 8 and tries < 500:
        tries += 1
        x, y = rnd.uniform(-8.5, 8.5), rnd.uniform(2.6, 12.0)
        if any(math.hypot(x - a, y - b) < 2.0 for a, b, _ in strings) or (abs(x) < 2.2 and y > 7.5):
            continue
        strings.append((x, y, rnd.choice([1, 2, 2, 3])))
    for x, y, n in strings:
        top = ROOM["top"] - 0.7
        z = rnd.uniform(3.6, 4.8) if abs(x) < 5 else rnd.uniform(1.6, 3.8)
        size = rnd.uniform(0.55, 0.85)
        pts = [(x, y, top)]
        for k in range(n):
            s = size * (0.72 ** k)
            bz = z + (n - 1 - k) * 0.0 - k * 0.0
            bz = z - sum(size * (0.72 ** j) * 1.25 + 0.35 for j in range(k))
            if bz < WATER_Z + 0.4:
                break
            M = Matrix.Translation((x, y, bz)) @ Matrix.Rotation(rnd.uniform(-0.08, 0.08), 4, "X") @ Matrix.Diagonal((s, s, s * 1.05, 1))
            lathe(me.bm(P["brass"]), BELL, 28, M)
            box(me.bm(P["iron"]), (x, y, bz + s * 1.08), (s * 0.7, 0.08, 0.1))
            box(me.bm(P["iron"]), (x, y, bz + s * 1.2), (0.06, 0.06, 0.2))
            cyl(me.bm(P["iron"]), (x, y, bz + s * 0.9), (x, y, bz + s * 0.25), 0.012, 6)
            lathe(me.bm(P["iron"]), [(0, -1), (0.6, -0.8), (1, 0), (0.6, 0.8), (0, 1)], 10, Matrix.Translation((x, y, bz + s * 0.2)) @ Matrix.Diagonal((0.06 * s, 0.06 * s, 0.06 * s, 1)))
            if k < n - 1:
                chain(dn.bm(P["iron"]), [(x, y, bz - 0.02), (x, y, bz - 0.35 - s * 0.0)], 0.07, 0.01)
            pts.append((x, y, bz + s * 1.3))
        chain(dn.bm(P["iron"]), [pts[0], pts[1]], 0.08, 0.012)
    return me.done() + dn.done(), strings


def build_pipes(P, rnd):
    """Pipes walk over the walls: each starts at a wall's edge, runs straight 1-4 m, then turns up, down or along
    (never twice the same way), with a flange at every joint and every ~1.8 m, wall brackets, and a red handwheel
    valve (kr-junction) at some joints. Some walks dive under the water and come back."""
    me, dn = Mesh("pipes", "walls"), Mesh("pipe-bolts", "dense", dense=True)
    X, Y0, Y1 = ROOM["x"], ROOM["y0"], ROOM["y1"]
    walls = [(Vector((-X, Y1, 0)), Vector((1, 0, 0)), Vector((0, -1, 0)), 2 * X),
             (Vector((-X, Y0, 0)), Vector((0, 1, 0)), Vector((1, 0, 0)), Y1 - Y0),
             (Vector((X, Y1, 0)), Vector((0, -1, 0)), Vector((-1, 0, 0)), Y1 - Y0)]
    for wi, (o, u, n, L) in enumerate(walls):
        for k in range(4 if wi == 0 else 5):
            r = rnd.choice([0.09, 0.13, 0.18, 0.24])
            off = 0.45 + k * 0.32 + r
            s, z = 0.0, rnd.uniform(0.4, 6.5)
            pts = [o + u * s + n * off + Vector((0, 0, z))]
            last = "u"
            while s < L - 0.5:
                choice = rnd.choice([c for c in ("u", "u", "z+", "z-") if c != last or c == "u"])
                if choice == "u":
                    s = min(L, s + rnd.uniform(1.0, 4.0))
                else:
                    z = min(7.2, max(WATER_Z - 0.9, z + (1 if choice == "z+" else -1) * rnd.uniform(0.6, 2.2)))
                last = choice
                p = o + u * s + n * off + Vector((0, 0, z))
                if (p - pts[-1]).length > 0.05:
                    pts.append(p)
            for a, b in zip(pts, pts[1:]):
                cyl(me.bm(P["iron"]), a, b, r, 12)
                Ls = (b - a).length
                for t in frange(0, Ls, 1.8):
                    q = a.lerp(b, t / Ls)
                    cyl(me.bm(P["rust"]), q - (b - a).normalized() * 0.03, q + (b - a).normalized() * 0.03, r * 1.4, 12)
                    if q.z > WATER_Z:
                        box(me.bm(P["iron"]), q - n * (off / 2), (0.06, off, 0.06) if abs(u.x) > 0.5 else (off, 0.06, 0.06))
            for p in pts[1:-1]:
                lathe(me.bm(P["iron"]), [(0, -1.3), (0.9, -1.1), (1.25, 0), (0.9, 1.1), (0, 1.3)], 12, Matrix.Translation(p) @ Matrix.Diagonal((r, r, r, 1)))
                if rnd.random() < 0.3 and p.z > WATER_Z + 0.3:
                    c = p + n * (r * 1.6 + 0.06)
                    M = frame(n, c)
                    torus(me.bm(P["red"]), M, r * 1.5 + 0.08, 0.02, 20, 5)
                    for a in range(3):
                        aa = 2 * math.pi * a / 3
                        cyl(me.bm(P["red"]), c, M @ Vector((math.cos(aa) * (r * 1.5 + 0.08), math.sin(aa) * (r * 1.5 + 0.08), 0)), 0.014, 5)
                    cyl(me.bm(P["iron"]), p, c, 0.03, 6)
    return me.done() + dn.done()


def build_sched_wheel(P, rnd):
    """kr-schedwheel, drowned: a big spoked wheel on a post at the left, its six run-queue pegs still lit in CGA
    colours, half under water. The pegs are static set lights."""
    me, dn = Mesh("schedwheel", "machines"), Mesh("schedwheel-bits", "dense", dense=True)
    c = Vector((-6.6, 7.4, 0.55))
    M = Matrix.Translation(c) @ Matrix.Rotation(math.radians(-28), 4, "Z") @ Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0))).to_4x4()
    R = 1.7
    torus(me.bm(P["iron"]), M, R, 0.07, 64, 8)
    torus(me.bm(P["iron"]), M, R - 0.25, 0.04, 56, 6)
    lathe(me.bm(P["iron"]), [(0, 0.15), (0.22, 0.15), (0.25, 0), (0.22, -0.15), (0, -0.15)], 16, M)
    pegs = []
    cols = ["peg_R", "peg_G", "peg_Y", "peg_C", "peg_M", "peg_B"]
    for k in range(12):
        a = 2 * math.pi * k / 12 + 0.2
        cyl(me.bm(P["iron"]), M @ Vector((0.2 * math.cos(a), 0.2 * math.sin(a), 0)), M @ Vector(((R - 0.05) * math.cos(a), (R - 0.05) * math.sin(a), 0)), 0.03, 6)
        if k % 2 == 0:
            q = M @ Vector(((R - 0.12) * math.cos(a), (R - 0.12) * math.sin(a), 0.07))
            if q.z > WATER_Z + 0.05:
                col = cols[k // 2]
                bmesh.ops.create_icosphere(dn.bm(P[col]), subdivisions=1, radius=0.07, matrix=Matrix.Translation(q))
                pegs.append((q, col))
    box(me.bm(P["rust"]), (c.x, c.y + 0.35, (c.z + ROOM["bed"]) / 2), (0.25, 0.25, c.z - ROOM["bed"]))
    cyl(me.bm(P["iron"]), c, c + Vector((0, 0.4, 0)), 0.06, 10)
    return me.done() + dn.done(), pegs


def build_semaphore(P):
    """kr-semaphore at the right, standing in the water: a post with three lamps; green is lit."""
    me, dn = Mesh("semaphore", "machines"), Mesh("semaphore-bits", "dense", dense=True)
    x, y = 6.7, 5.0
    cyl(me.bm(P["iron"]), (x, y, ROOM["bed"]), (x, y, 2.2), 0.07, 10)
    box(me.bm(P["paint"]), (x, y, 2.75), (0.42, 0.3, 1.1))
    for k, (col, lit) in enumerate((("#ff5555", False), ("#ffff55", False), ("#55ff55", True))):
        z = 3.1 - k * 0.33
        cyl(me.bm(P["iron"]), (x, y - 0.15, z), (x, y - 0.24, z), 0.13, 16, r1=0.12)
        m = glow_mat("sema_on", col, 6) if lit else surface("sema_off_%d" % k, col, "#101010", rough=0.3, mix=1.0, waterline=False, bump=0)
        cyl(dn.bm(m), (x, y - 0.2, z), (x, y - 0.23, z), 0.1, 16)
    return me.done() + dn.done(), Vector((x, y - 0.35, 2.43))


def build_debris(P, rnd, keep):
    """Punch cards and paper tape on the water, Poisson-scattered (no two cards within 0.25 m) where they would drift:
    in the lee of the deck and around the machines, never inside `keep`."""
    dn = Mesh("debris", "dense", dense=True)
    cards = []
    tries = 0
    while len(cards) < 90 and tries < 20000:
        tries += 1
        x, y = rnd.uniform(-9.5, 9.5), rnd.uniform(-8.5, 13.5)
        if keep(x, y) or any(math.hypot(x - a, y - b) < 0.25 for a, b in cards):
            continue
        if noise.noise(Vector((x * 0.35, y * 0.35, 7.7))) < -0.05:
            continue
        cards.append((x, y))
        M = Matrix.Translation((x, y, WATER_Z + 0.004)) @ Matrix.Rotation(rnd.uniform(0, math.pi), 4, "Z") @ Matrix.Rotation(rnd.uniform(-0.05, 0.05), 4, "X")
        box_m(dn.bm(P["paper"]), M @ Matrix.Diagonal((0.187, 0.083, 0.002, 1)))
    for k in range(7):
        x, y = rnd.uniform(-8, 8), rnd.uniform(3, 12)
        if keep(x, y):
            continue
        pts = []
        a = rnd.uniform(0, 2 * math.pi)
        for i in range(60):
            a += 0.35 * noise.noise(Vector((x + i * 0.08, y, k)))
            x += math.cos(a) * 0.08; y += math.sin(a) * 0.08
            pts.append(Vector((x, y, WATER_Z + 0.003)))
        bm = dn.bm(P["paper"])
        prev = None
        for i, p in enumerate(pts):
            t = (pts[min(i + 1, 59)] - pts[max(i - 1, 0)]).normalized()
            side = Vector((-t.y, t.x, 0)) * 0.0125
            pair = (bm.verts.new(p + side), bm.verts.new(p - side))
            if prev:
                bm.faces.new((prev[0], prev[1], pair[1], pair[0]))
            prev = pair
    return dn.done()


def build_cables(P, rnd):
    """Loose cables sag from the roof ribs into the water (catenaries from two random roof points)."""
    me = Mesh("cables", "walls")
    for k in range(5):
        x, y = rnd.choice((-1, 1)) * rnd.uniform(5.5, 9.5), rnd.uniform(3.5, 15)
        a = Vector((x, y, ROOM["top"] - 0.7))
        b = Vector((x + rnd.uniform(-3, 3), y + rnd.uniform(-1.5, 1.5), WATER_Z - 0.3))
        pts = [a.lerp(b, t) + Vector((0, 0, -1.4 * math.sin(math.pi * t) * (1 - t))) for t in (i / 20 for i in range(21))]
        if any(in_clear(p, 0.3) for p in pts):
            continue
        tube(me.bm(P["soot"]), pts, rnd.uniform(0.015, 0.04), 6)
    return me.done()


def build_foreground(P, rnd):
    """Framing between the camera and the stage: a chain with a hook hangs at upper left, two bollards stand on the
    deck's front corners. Kept outside the cone from the stage camera to the cast."""
    me, dn = Mesh("fore", "deck"), Mesh("fore-chain", "dense", dense=True)
    chain(dn.bm(P["iron"]), [(-2.55, -4.0, ROOM["top"] - 0.7), (-2.55, -4.0, 2.45)], 0.12, 0.018)
    hk = [(-2.55 + 0.12 * math.sin(t * 3.6) , -4.0, 2.45 - 0.12 * (1 - math.cos(t * 3.6))) for t in (i / 12 for i in range(13))]
    tube(me.bm(P["iron"]), hk, 0.03, 8)
    for x in (-2.9, 2.9):
        lathe(me.bm(P["rust"]), [(0, 0), (0.22, 0), (0.2, 0.06), (0.15, 0.1), (0.15, 0.38), (0.22, 0.44), (0.22, 0.5), (0, 0.52)], 20, Matrix.Translation((x, -4.15, 0)))
    return me.done() + dn.done()


# ================================================================= the whole set
def build_set(seed=7):
    rnd = random.Random(seed)
    P = palette()
    objs = []
    objs += build_water(P)
    objs += build_walls(P, rnd)
    objs += build_ceiling(P, rnd)
    objs += build_deck(P, rnd)
    furn, (fx, fy, fz) = build_furnace(P, rnd)
    objs += furn
    # gear trains: the scheduler's train above the furnace on the back wall, two half-drowned trains flanking it
    G = {}
    o, G["back"] = gear_train(P, rnd, "gears-back", 15.3, 0.16, [(0.0, 4.9, 2.2)], 5, (-9.0, 9.0, 7.6), P["iron"],
                      keep_out=lambda x, z, r: z - r < 3.0 and abs(x) < 3.0 + r, axle_to=16.4)
    objs += o
    for s in (-1, 1):
        o, G["l" if s < 0 else "r"] = gear_train(P, rnd, f"gears-{'l' if s < 0 else 'r'}", 10.4, 0.13, [(s * 6.0, 0.5, 2.6)], 4,
                          (-10.0, -1.5, 6.8) if s < 0 else (1.5, 10.0, 6.8), P["rust" if s < 0 else "iron"], axle_to=11.8)
        objs += o
    o, G["mid"] = gear_train(P, rnd, "gears-mid", 6.6, 0.1, [(-4.9, 0.3, 1.3), (5.2, 0.0, 1.1)], 3,
                      (-9.2, 9.2, 4.0), P["iron"], keep_out=lambda x, z, r: abs(x) < 3.4 + r, axle_to=7.4)
    objs += o
    cab, leds = build_cabinets(P, rnd)
    objs += cab
    bl, strings = build_bells(P, rnd)
    objs += bl
    objs += build_pipes(P, rnd)
    sw, pegs = build_sched_wheel(P, rnd)
    objs += sw
    se, sema = build_semaphore(P)
    objs += se
    print("GEARS", json.dumps({k: [[round(v, 2) for v in g[:3]] for g in G[k]] for k in G}))
    print("BELLS", json.dumps(strings))
    objs += build_debris(P, rnd, lambda x, y: -5.8 < x < 5.8 and -4.9 < y < 2.3)
    objs += build_cables(P, rnd)
    objs += build_foreground(P, rnd)
    return objs, dict(furnace=(fx, fy, fz), leds=leds, pegs=pegs, sema=sema, strings=strings)


def check_clear():
    """The stage contract: nothing but floor inside the clear box; floor top at z = 0 under the cast."""
    bad = []
    for c in ("SET", "DENSE"):
        for o in coll(c).objects:
            if o.type != "MESH":
                continue
            mw = o.matrix_world
            n = sum(1 for v in o.data.vertices if in_clear(mw @ v.co) and (mw @ v.co).z > 0.08)
            if n:
                bad.append(f"{o.name}: {n} vertices inside the clear box")
    if bad:
        raise SystemExit("clear box violated:\n" + "\n".join(bad))


# ================================================================= lights
def add_light(name, kind, loc, energy, color, size=0.1, aim=None, spot=None, coll_name="LIGHTS"):
    d = bpy.data.lights.new(name, kind); d.energy = energy; d.color = hexc(color)[:3]
    if kind == "AREA":
        d.size = size
    else:
        d.shadow_soft_size = size
    if spot:
        d.spot_size = spot; d.spot_blend = 0.6
    o = bpy.data.objects.new(name, d); o.location = loc
    if aim is not None:
        o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    coll(coll_name).objects.link(o)
    return o


KEY_POS = Vector((-1.5, -2.6, 7.9))
KEY_AIM = Vector((0.2, 0.6, 0.0))


def set_lights(info):
    """The set's own static sources (baked in): userspace's cold light through the grate (the key), the furnace
    coals, the page-table lamps, the run-queue pegs and the semaphore's green lamp."""
    add_light("key-grate", "SPOT", KEY_POS, 1700, "#9cc3c0", 0.6, KEY_AIM, math.radians(48))
    fx, fy, fz = info["furnace"]
    add_light("furnace-in", "AREA", (fx, fy + 0.2, fz + 0.45), 2600, "#ff7a2a", 1.4, (fx, fy - 4, fz + 0.1))
    add_light("furnace-low", "POINT", (fx, fy - 0.5, fz + 0.2), 450, "#ff6a20", 0.4)
    # the fire's spill on its own brick face, round the mouth
    add_light("furnace-face", "AREA", (fx, fy - 1.6, fz + 1.0), 260, "#ff6a20", 2.5, (fx, fy, fz + 1.2))
    # the furnace's light thrown back off the water onto the machinery: low warm areas aimed up at the gear trains
    add_light("bounce-back", "AREA", (fx, fy - 1.2, WATER_Z + 0.2), 650, "#ff8a3a", 4.0, (fx, fy + 1.2, 5.5))
    for s in (-1, 1):
        add_light(f"bounce-{s}", "AREA", (s * 4.2, 8.6, WATER_Z + 0.2), 280, "#ff8a3a", 3.0, (s * 5.5, 10.4, 2.5))
    for i, q in enumerate(info["leds"]):
        add_light(f"led{i}", "POINT", q + Vector((0, 0, 0)), 0.6, "#55ff55", 0.02)
    for i, (q, col) in enumerate(info["pegs"]):
        add_light(f"peg{i}", "POINT", q, 10, {"peg_R": "#ff5555", "peg_G": "#55ff55", "peg_Y": "#ffff55", "peg_C": "#55ffff", "peg_M": "#ff55ff", "peg_B": "#5555ff"}[col], 0.05)
    add_light("sema", "POINT", info["sema"], 14, "#55ff55", 0.08)


def world(s, preview):
    w = bpy.data.worlds.new("w"); w.use_nodes = True
    w.node_tree.nodes["Background"].inputs["Color"].default_value = hexc("#05070a")
    w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.4
    s.world = w
    s.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"; prefs.get_devices()
    gpus = [d for d in prefs.devices if d.type == "METAL"]
    if not gpus:
        raise SystemExit("no METAL device for Cycles")
    for d in prefs.devices:
        d.use = d.type == "METAL"
    s.cycles.device = "GPU"
    s.cycles.samples = 16 if preview else 32
    s.cycles.use_denoising = True
    # memory: the owner's machine is shared by several agents (keep a run under ~3 GB)
    s.render.threads_mode = "FIXED"; s.render.threads = 4
    s.cycles.max_bounces = 6
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.view_settings.exposure = SHOT_EXPOSURE


def haze():
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, (ROOM["y0"] + ROOM["y1"]) / 2, (WATER_Z + ROOM["top"]) / 2))
    o = bpy.context.object
    o.scale = (2 * ROOM["x"] - 0.2, ROOM["y1"] - ROOM["y0"] - 0.2, ROOM["top"] - WATER_Z - 0.1)
    for c in o.users_collection:
        c.objects.unlink(o)
    coll("FX").objects.link(o)
    m = bpy.data.materials.new("haze"); m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"))
    sc = nt.nodes.new("ShaderNodeVolumeScatter"); sc.inputs["Density"].default_value = 0.014
    sc.inputs["Color"].default_value = hexc("#b8c4c4")
    sc.inputs["Anisotropy"].default_value = 0.35
    nt.links.new(sc.outputs[0], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Volume"])
    o.data.materials.append(m)
    return o


# ================================================================= the cast
def import_char(path, name, loc, rot_z, action, frame_at, scene_frame, scale):
    """Import one creature GLB under an empty, pose it at `frame_at` of `action` (NLA: only that track plays, moved
    so it reads frame_at at scene_frame), make its glow materials emit their vertex colour, and give every glow mesh
    a point light so its core lights the set."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    root = bpy.data.objects.new(f"cast-{name}", None)
    coll("CAST").objects.link(root)
    for o in new:
        for c in o.users_collection:
            c.objects.unlink(o)
        coll("CAST").objects.link(o)
        if o.parent is None:
            o.parent = root
        if o.name.startswith("Icosphere"):
            o.hide_render = True; o.hide_viewport = True
    arms = [o for o in new if o.type == "ARMATURE"]
    if len(arms) != 1:
        raise SystemExit(f"{name}: {len(arms)} armatures")
    ads = [arms[0].animation_data] + [o.data.shape_keys.animation_data for o in new if o.type == "MESH" and o.data.shape_keys and o.data.shape_keys.animation_data]
    for ad in ads:
        names = [t.name for t in ad.nla_tracks]
        if action not in names:
            raise SystemExit(f"{name}: no NLA track {action} (has {names})")
        ad.action = None
        for t in ad.nla_tracks:
            t.mute = t.name != action
            if t.name == action:
                for st in t.strips:
                    st.frame_start_ui = scene_frame - (frame_at - 1)
    root.location = loc; root.rotation_euler = (0, 0, rot_z); root.scale = (scale,) * 3
    bpy.context.view_layer.update()
    lights = []
    for o in new:
        if o.type != "MESH" or o.hide_render:
            continue
        if not any(m and m.name.startswith("MAT-glow") for m in o.data.materials):
            continue
        for m in o.data.materials:
            if m and m.name.startswith("MAT-glow"):
                nt = m.node_tree
                b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
                attr = next((n for n in nt.nodes if n.type in ("ATTRIBUTE", "VERTEX_COLOR")), None)
                if attr is None:
                    raise SystemExit(f"{name}: glow material {m.name} has no colour attribute node")
                if not b.inputs["Emission Color"].is_linked:
                    nt.links.new(attr.outputs["Color"], b.inputs["Emission Color"])
                b.inputs["Emission Strength"].default_value = 7.0
        ca = o.data.color_attributes.get("Color")
        if ca is None or len(ca.data) == 0:
            raise SystemExit(f"{name}: glow mesh {o.name} has no Color attribute")
        acc = [0.0, 0.0, 0.0]
        for d in ca.data:
            for i in range(3):
                acc[i] += d.color[i]
        col = [a / len(ca.data) for a in acc]
        mx = max(col) or 1.0
        col = [c / mx for c in col]
        dg = bpy.context.evaluated_depsgraph_get()
        ev = o.evaluated_get(dg)
        vs = [ev.matrix_world @ v.co for v in ev.data.vertices]
        ctr = sum(vs, Vector()) / len(vs)
        size = max((v - ctr).length for v in vs)
        d = bpy.data.lights.new(f"{name}-core", "POINT"); d.energy = 70 * min(1.0, size / 0.12 + 0.35); d.color = col
        d.shadow_soft_size = min(0.15, size)
        L = bpy.data.objects.new(d.name, d); coll("CAST").objects.link(L)
        L.location = ctr
        lights.append(L)
    if not lights:
        raise SystemExit(f"{name}: no glow meshes found, so nothing lights the set")
    return root, lights


def cast_in(lang, placements, scene_frame=40):
    base = os.path.join(ROOT, "r8", lang)
    roots = []
    for name, loc, rz, act, fr, sc in placements:
        p = os.path.join(base, f"{name}.glb")
        if not os.path.exists(p):
            raise SystemExit(f"missing {p}")
        roots.append(import_char(p, name, loc, rz, act, fr, scene_frame, sc))
    bpy.context.scene.frame_set(scene_frame)
    return roots


def clear_cast():
    for o in list(coll("CAST").objects):
        bpy.data.objects.remove(o, do_unlink=True)


# ================================================================= cameras and shots
def camera(name, loc, look, hfov=67.0, lens=None):
    d = bpy.data.cameras.new(name); d.sensor_fit = "HORIZONTAL"
    if lens:
        d.lens = lens
    else:
        d.angle = math.radians(hfov)
    o = bpy.data.objects.new(name, d); o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    coll("FX").objects.link(o)
    return o


SCALE = 1.15
SHOT_EXPOSURE = 0.5
STAGE = [("reaper", (STAGE_X[0], 0, 0), 0.0, "idle", 30, SCALE), ("nan", (STAGE_X[1], 0, 0), 0.0, "idle", 20, SCALE),
         ("bot", (STAGE_X[2], 0, 0), 0.0, "idle", 12, SCALE), ("cow", (STAGE_X[3], 0, 0), 0.0, "idle", 40, SCALE)]


def shot(s, lang, k, preview, info):
    """1: the stage view. 2: where they live, looking up the room to the furnace. 3: low over the water among the
    bells and the drowned scheduler wheel."""
    clear_cast()
    if k == 1:
        cast_in(lang, STAGE)
        cam = camera("cam1", (0, -7.7, 1.3), (0, 0, 0.9))
        res = (1600, 620)
    elif k == 2:
        # up the room to the furnace: reaper drifts low before the fire, cow hangs among a string of bells, nan perches
        # on a half-drowned gear, bot stands at the back rail looking out
        cast_in(lang, [("reaper", (0.4, 10.4, 0.25), 0.0, "idle", 50, 1.0),
                       ("nan", (-6.0, 10.3, 3.1), math.radians(25), "idle", 40, 0.8),
                       ("bot", (-1.0, 1.5, 0.0), math.radians(160), "idle", 30, 0.95),
                       ("cow", (2.1, 6.6, 1.5), math.radians(-25), "signature", 60, 0.85)])
        cam = camera("cam2", (2.3, -1.6, 1.85), (-0.6, 12.0, 1.7), lens=24)
        res = (1600, 900)
    else:
        # low over the water on the left: nan on top of the scheduler's wheel, reaper skimming the water, bot behind
        # the middle gear with its lamp through the spokes, cow drifting out from between the sinking cabinets
        cast_in(lang, [("reaper", (-2.5, 7.6, 0.2), math.radians(-10), "signature", 30, 0.9),
                       ("nan", (-6.6, 7.4, 2.28), math.radians(30), "idle", 10, 0.75),
                       ("bot", (-4.6, 7.2, 0.12), math.radians(20), "idle", 20, 0.9),
                       ("cow", (-8.0, 5.6, 1.6), math.radians(75), "idle", 70, 0.8)])
        cam = camera("cam3", (-2.6, 2.4, 0.55), (-6.2, 8.6, 0.8), lens=22)
        res = (1600, 900)
    s.camera = cam
    s.render.resolution_x, s.render.resolution_y = (res[0] // 2, res[1] // 2) if preview else res
    s.render.filepath = os.path.join(OUT, f"shot-{lang}-{k}.png")
    bpy.ops.render.render(write_still=True)
    print("shot", s.render.filepath)
    clear_cast()
    bpy.data.orphans_purge(do_recursive=True)


# ================================================================= bake and export
BAKE_GAIN = 4.0


def tone(x):
    """Scene light to display value for an unlit viewer: exposure with a soft shoulder, 1 - exp(-gain * x), so the
    dim room keeps its silhouettes and the furnace does not clip (linear in, linear out)."""
    return 1.0 - np.exp(-BAKE_GAIN * np.clip(x, 0, None))


def toned_image(img, g):
    """A byte (sRGB) PNG of the tone-mapped float bake, saved under env/engine/bake/ and packed for export."""
    w, h = img.size
    px = np.empty(w * h * 4, dtype=np.float32); img.pixels.foreach_get(px)
    px = px.reshape(-1, 4)
    lin = tone(px[:, :3])
    srgb = np.where(lin <= 0.0031308, lin * 12.92, 1.055 * np.power(lin, 1 / 2.4) - 0.055)
    out = bpy.data.images.new(f"set-{g}", w, h, alpha=False)
    o = np.ones((w * h, 4), dtype=np.float32); o[:, :3] = srgb
    out.pixels.foreach_set(o.ravel())
    out.filepath_raw = os.path.join(OUT, "bake", f"{g}.png"); out.file_format = "PNG"
    os.makedirs(os.path.dirname(out.filepath_raw), exist_ok=True)
    out.save()
    out.use_fake_user = True  # no material uses it until every group is baked
    bpy.data.images.remove(img)
    return out


def bake_and_export(s, preview):
    """Bake the set's light (static sources only; the cast is gone) into a texture per group, or into vertex colours
    for the dense small parts (rivets, bricks, chains, debris), swap in flat materials and export set.glb."""
    clear_cast()
    for o in list(coll("FX").objects):
        bpy.data.objects.remove(o, do_unlink=True)
    s.cycles.samples = 16 if preview else 32
    bpy.data.orphans_purge(do_recursive=True)
    s.render.bake.use_pass_direct = True
    s.render.bake.use_pass_indirect = True
    s.render.bake.margin = 6
    groups = {}
    for o in coll("SET").objects:
        groups.setdefault(o["group"], []).append(o)
    size = 1024 if preview else 2048
    joined = []
    for g, objs in groups.items():
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        if len(objs) > 1:
            bpy.ops.object.join()
        o = bpy.context.view_layer.objects.active
        o.name = f"set-{g}"
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.002, area_weight=1.0)
        bpy.ops.object.mode_set(mode="OBJECT")
        sz = size // 2 if g == "water" else size
        img = bpy.data.images.new(f"bake-{g}", sz, sz, alpha=False, float_buffer=True)
        mats = []
        for i, m in enumerate(o.data.materials):
            mc = m.copy(); mc.name = f"{m.name}@{g}"
            o.data.materials[i] = mc
            n = mc.node_tree.nodes.new("ShaderNodeTexImage"); n.image = img
            mc.node_tree.nodes.active = n
            mats.append(mc)
        bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.bake(type="COMBINED", pass_filter={"EMIT", "DIRECT", "INDIRECT", "DIFFUSE", "TRANSMISSION"}, use_clear=True, margin=6)
        # keep the set's own shading (emitters, glossy water) until every group is baked; swap materials after
        joined.append((o, toned_image(img, g)))
        bpy.data.orphans_purge(do_recursive=True)
        print("baked", g, len(o.data.polygons), "faces")
    # dense parts: vertex colours, baked once on the joined object (a multi-object vertex bake fills only the active)
    dense = list(coll("DENSE").objects)
    bpy.ops.object.select_all(action="DESELECT")
    for o in dense:
        o.select_set(True)
    bpy.context.view_layer.objects.active = dense[0]
    bpy.ops.object.join()
    d = bpy.context.view_layer.objects.active; d.name = "set-dense"
    for ca in list(d.data.color_attributes):
        d.data.color_attributes.remove(ca)
    d.data.color_attributes.new("raw", "FLOAT_COLOR", "CORNER")
    d.data.color_attributes.active_color = d.data.color_attributes["raw"]
    bpy.ops.object.select_all(action="DESELECT"); d.select_set(True); bpy.context.view_layer.objects.active = d
    bpy.ops.object.bake(type="COMBINED", pass_filter={"EMIT", "DIRECT", "INDIRECT", "DIFFUSE", "TRANSMISSION"}, target="VERTEX_COLORS")
    raw = d.data.color_attributes["raw"]
    arr = np.empty(len(raw.data) * 4, dtype=np.float32); raw.data.foreach_get("color", arr)
    arr = arr.reshape(-1, 4)
    print("dense raw max", float(arr[:, :3].max()), "mean", float(arr[:, :3].mean()))
    arr[:, :3] = tone(arr[:, :3]); arr[:, 3] = 1.0
    out = d.data.color_attributes.new("bake", "BYTE_COLOR", "CORNER")
    out.data.foreach_set("color", arr.ravel())
    d.data.color_attributes.remove(d.data.color_attributes["raw"])
    d.data.color_attributes.active_color = d.data.color_attributes["bake"]
    vc = bpy.data.materials.new("set-dense"); vc.use_nodes = True
    nt, b, _ = _nodes(vc)
    a = nt.nodes.new("ShaderNodeVertexColor"); a.layer_name = "bake"
    nt.links.new(a.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 1.0; b.inputs["Specular IOR Level"].default_value = 0.0
    d.data.materials.clear(); d.data.materials.append(vc)
    for o, img in joined:
        flat = bpy.data.materials.new(o.name); flat.use_nodes = True
        nt, b, _ = _nodes(flat)
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = img
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = 1.0; b.inputs["Specular IOR Level"].default_value = 0.0
        o.data.materials.clear(); o.data.materials.append(flat)
        img.use_fake_user = False
    joined = [o for o, _ in joined]
    print("baked dense", len(d.data.polygons), "faces")
    bpy.ops.object.select_all(action="DESELECT")
    for o in joined + [d]:
        o.select_set(True)
    glb = os.path.join(OUT, "set.glb")
    bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_apply=True,
                              export_vertex_color="MATERIAL", export_lights=False, export_cameras=False,
                              export_animations=False, export_image_format="JPEG", export_jpeg_quality=92)
    print("exported", glb, os.path.getsize(glb))
    opt = os.path.join(OUT, "set.opt.glb")
    cmd = ["npx", "--yes", "@gltf-transform/cli", "optimize", glb, opt, "--compress", "meshopt", "--flatten", "false",
           "--join", "false", "--simplify", "false", "--texture-compress", "webp", "--texture-size", "2048"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit("gltf-transform failed:\n" + r.stdout[-2000:] + r.stderr[-2000:])
    print("optimized", opt, os.path.getsize(opt))


def main():
    a = args()
    s = reset()
    objs, info = build_set()
    check_clear()
    world(s, a["preview"])
    set_lights(info)
    tris = sum(len(p.vertices) - 2 for c in ("SET", "DENSE") for o in coll(c).objects for p in o.data.polygons)
    print("set triangles", tris)
    haze()
    for k in a["shots"]:
        shot(s, a["cast"], k, a["preview"], info)
    if a["bake"]:
        bake_and_export(s, a["preview"])


if __name__ == "__main__":
    main()
