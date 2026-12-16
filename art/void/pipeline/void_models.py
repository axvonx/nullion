"""The Nulland Void's cast and props, modelled in Blender for the three.js sample (sample E).

Run: Blender -b --factory-startup --python void_models.py -- <out_dir>
Writes <out_dir>/void-characters.glb, void-props.glb, and the sheets characters.png and props.png.

Conventions (skills: blender-modeling, blender-web-pipeline):
- Blender Z-up, front faces -Y (glTF export turns that into three.js +Z, which the scene treats as front).
- Every part is a primitive with applied transforms, a Bevel before an optional Subdivision Surface, then smooth by
  angle, so rounded parts are smooth and hard parts keep crisp edges.
- Colour lives in one corner colour attribute ('Col'), so each model needs one material: one draw call per node in
  three.js. Parts that glow carry the glow material and end up in a `<id>_glow` node (three.js draws those unlit).
- Parts that animate stay separate named nodes (`<id>_<node>`) with their pivot as origin; three.js finds them by name.
- Every model's root is an Empty named by its id at the world origin; its feet stand on z = 0.
"""
import math
import os
import sys

import bmesh
from mathutils.bvhtree import BVHTree
import bpy

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "/tmp/void-models"
os.makedirs(OUT, exist_ok=True)
R = math.radians

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def make_mat(name, emit=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    ca = nt.nodes.new("ShaderNodeVertexColor")
    ca.layer_name = "Col"
    nt.links.new(ca.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.62
    if emit:
        nt.links.new(ca.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = 2.5
    return m


MAT = make_mat("MAT-vc")
GLOW = make_mat("MAT-glow", emit=True)


def _finish(obj, color, bevel, sub, glow):
    """Apply transforms and modifiers, paint the corner colour, assign the material."""
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    if bevel:
        b = obj.modifiers.new("Bevel", "BEVEL")
        b.width, b.segments, b.limit_method, b.angle_limit = bevel, 2, "ANGLE", R(35)
    if sub:
        s = obj.modifiers.new("Sub", "SUBSURF")
        s.levels = s.render_levels = sub
    if bevel or sub:
        bpy.ops.object.convert(target="MESH")
    bpy.ops.object.shade_smooth_by_angle(angle=R(38))
    me = obj.data
    a = me.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
    r, g, b_ = hex_rgb(color)
    a.data.foreach_set("color_srgb", [r, g, b_, 1.0] * len(a.data))
    me.color_attributes.active_color = a
    me.materials.append(GLOW if glow else MAT)
    return obj


class Model:
    """Collects parts per node; build() joins each node and parents it to the root Empty."""

    def __init__(self, mid):
        self.id, self.nodes, self.pivots, self.parts, self.floating = mid, {}, {}, [], False

    def _add(self, obj, color, node, bevel, sub, glow):
        _finish(obj, color, bevel, sub, glow)
        # every part is checked for contact with the rest at build(); `self.floating` marks the ones meant to float
        c = [sum(v.co[i] for v in obj.data.vertices) / len(obj.data.vertices) for i in range(3)]
        self.parts.append((obj, f"{obj.name.split('.')[0].lower()} {color} at ({c[0]:.2f}, {c[1]:.2f}, {c[2]:.2f}) node {node}", self.floating))
        key = node + "_glow" if glow and node != "body" else ("glow" if glow else node)
        self.nodes.setdefault(key, []).append(obj)
        return obj

    def box(self, color, loc, size, rot=(0, 0, 0), bevel=0.03, sub=0, node="body", glow=False, taper=None):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=[R(x) for x in rot])
        o = bpy.context.active_object
        o.scale = size
        if taper is not None:  # shrink the top face (tab stones, robes)
            bm = bmesh.new(); bm.from_mesh(o.data)
            for v in bm.verts:
                if v.co.z > 0:
                    v.co.x *= taper; v.co.y *= taper
            bm.to_mesh(o.data); bm.free()
        return self._add(o, color, node, bevel, sub, glow)

    def sph(self, color, loc, rad, rot=(0, 0, 0), node="body", glow=False, seg=20, sub=0):
        r = rad if isinstance(rad, (tuple, list)) else (rad, rad, rad)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=max(8, seg // 2), radius=1, location=loc, rotation=[R(x) for x in rot])
        o = bpy.context.active_object
        o.scale = r
        return self._add(o, color, node, 0, sub, glow)

    def cyl(self, color, loc, r, h, rot=(0, 0, 0), node="body", glow=False, verts=20, bevel=0.0, r2=None):
        if r2 is None:
            bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=[R(x) for x in rot])
        else:
            bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r2, depth=h, location=loc, rotation=[R(x) for x in rot])
        return self._add(bpy.context.active_object, color, node, bevel, 0, glow)

    def cone(self, color, loc, r, h, rot=(0, 0, 0), node="body", glow=False, verts=20, sub=0):
        bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=0, depth=h, location=loc, rotation=[R(x) for x in rot])
        return self._add(bpy.context.active_object, color, node, 0, sub, glow)

    def tor(self, color, loc, R_, r, rot=(0, 0, 0), node="body", glow=False, scale=(1, 1, 1), arc=None, seg=36):
        bpy.ops.mesh.primitive_torus_add(major_radius=R_, minor_radius=r, major_segments=seg, minor_segments=12, location=(0, 0, 0))
        o = bpy.context.active_object
        if arc is not None:  # keep the part of the ring between two angles (degrees, around Z, from +X)
            a0, a1 = R(arc[0]), R(arc[1])
            bm = bmesh.new(); bm.from_mesh(o.data)
            gone = []
            for v in bm.verts:
                ang = math.atan2(v.co.y, v.co.x) % (2 * math.pi)
                lo, hi = a0 % (2 * math.pi), a1 % (2 * math.pi)
                inside = lo <= ang <= hi if lo <= hi else (ang >= lo or ang <= hi)
                if not inside:
                    gone.append(v)
            bmesh.ops.delete(bm, geom=gone, context="VERTS")
            bm.to_mesh(o.data); bm.free()
        o.scale = scale
        o.rotation_euler = [R(x) for x in rot]
        o.location = loc
        return self._add(o, color, node, 0, 0, glow)

    def ico(self, color, loc, rad, rot=(0, 0, 0), node="body", glow=False, sub=1):
        r = rad if isinstance(rad, (tuple, list)) else (rad, rad, rad)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=1, location=loc, rotation=[R(x) for x in rot])
        o = bpy.context.active_object
        o.scale = r
        return self._add(o, color, node, 0, 0, glow)

    def pivot(self, node, at):
        self.pivots[node] = at

    def check_contact(self, tol=0.006):
        """Every part that isn't marked floating must touch the rest: one connected piece (the scythe's blade on its
        shaft, the shaft in a hand). Raises with the loose parts, so a model with a gap can't be exported."""
        dg = bpy.context.evaluated_depsgraph_get()
        solid = [(o, label) for o, label, fl in self.parts if not fl]
        trees, boxes = [], []
        for o, _ in solid:
            trees.append(BVHTree.FromObject(o, dg))
            vs = [o.matrix_world @ v.co for v in o.data.vertices]
            boxes.append(([min(v[i] for v in vs) for i in range(3)], [max(v[i] for v in vs) for i in range(3)], vs))
        parent = list(range(len(solid)))
        def find(i):
            while parent[i] != i:
                parent[i] = parent[parent[i]]; i = parent[i]
            return i
        for i in range(len(solid)):
            for j in range(i + 1, len(solid)):
                (a0, a1, av), (b0, b1, bv) = boxes[i], boxes[j]
                if any(a0[k] > b1[k] + tol or b0[k] > a1[k] + tol for k in range(3)):
                    continue
                touch = bool(trees[i].overlap(trees[j]))
                if not touch:  # surfaces that meet without crossing: any vertex within tol of the other part
                    small, big = (av, trees[j]) if len(av) <= len(bv) else (bv, trees[i])
                    touch = any((h := big.find_nearest(v, tol))[0] is not None for v in small)
                if touch:
                    parent[find(i)] = find(j)
        groups = {}
        for i in range(len(solid)):
            groups.setdefault(find(i), []).append(solid[i][1])
        if len(groups) > 1:
            main = max(groups.values(), key=len)
            loose = [l for g in groups.values() if g is not main for l in g]
            CONTACT_FAILURES.append(f"CONTACT {self.id}: {len(groups)} separate pieces; not touching the main one: " + "; ".join(loose))

    def build(self):
        self.check_contact()
        root = bpy.data.objects.new(self.id, None)
        scene.collection.objects.link(root)
        for node, parts in self.nodes.items():
            bpy.ops.object.select_all(action="DESELECT")
            for p in parts:
                p.select_set(True)
            bpy.context.view_layer.objects.active = parts[0]
            if len(parts) > 1:
                bpy.ops.object.join()
            o = bpy.context.active_object
            o.name = o.data.name = f"{self.id}_{node}"
            piv = self.pivots.get(node) or self.pivots.get(node.removesuffix("_glow"))
            if piv:
                scene.cursor.location = piv
                bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
            o.parent = root
        # A glowing part of an animated node rides on that node (three.js animates the node and the glow follows).
        for node in self.nodes:
            base = bpy.data.objects.get(f"{self.id}_{node.removesuffix('_glow')}")
            if node.endswith("_glow") and base is not None:
                g = bpy.data.objects[f"{self.id}_{node}"]
                mw = g.matrix_world.copy()
                g.parent = base
                g.matrix_world = mw
        scene.cursor.location = (0, 0, 0)
        return root


# ---------------------------------------------------------------- palette
INK, BONE, CREAM = "#14111a", "#efe6cc", "#f0ebde"
SKIN, BLUSH = "#e8c4a8", "#ef9aa3"
AMBER, RED, GREEN, BLUE, VIOLET, PINK, CYAN, YELLOW = "#ffb000", "#ff5f7a", "#7ee0a1", "#8fb7ff", "#c58bff", "#ff6ad5", "#5fd3e0", "#ffe25a"


def eyes(m, z, y, sep=0.09, r=0.045, node="body", closed=False, white=True):
    for s in (-1, 1):
        if closed:
            m.box(INK, (s * sep, y, z), (0.08, 0.02, 0.018), bevel=0.005, node=node)
        else:
            if white:
                m.sph("#ffffff", (s * sep, y, z), (r * 1.25, r * 0.7, r * 1.4), node=node, seg=14)
            m.sph(INK, (s * sep, y - r * 0.55, z - r * 0.1), (r * 0.7, r * 0.45, r * 0.85), node=node, seg=12)
            m.sph("#ffffff", (s * sep + r * 0.25, y - r * 0.95, z + r * 0.3), r * 0.22, node=node, seg=8)


def legs(m, color, boot, sep=0.11, h=0.3, r=0.065, node="body"):
    for s in (-1, 1):
        m.cyl(color, (s * sep, 0, h / 2 + 0.06), r, h, node=node)
        m.box(boot, (s * sep, -0.04, 0.05), (r * 2.4, r * 3.4, 0.1), bevel=0.03, node=node)


CHARACTERS = []


def character(fn):
    CHARACTERS.append(fn)
    return fn


@character
def cow():
    m = Model("cow")
    m.box(CREAM, (0, 0, 0.66), (0.56, 1.05, 0.52), bevel=0.12, sub=1)
    for x, y, z, sx, sy, sz in [(0.27, 0.1, 0.72, 0.06, 0.3, 0.2), (-0.27, -0.2, 0.62, 0.06, 0.22, 0.17), (0.27, -0.32, 0.6, 0.06, 0.12, 0.1), (0, 0.28, 0.93, 0.2, 0.2, 0.05), (-0.27, 0.32, 0.74, 0.06, 0.16, 0.14)]:
        m.sph("#2a2530", (x, y, z), (sx, sy, sz), seg=16)
    m.sph(BLUSH, (0, 0.1, 0.36), (0.14, 0.16, 0.09))  # udder
    for x, y in [(0.06, 0.06), (-0.06, 0.06), (0.06, 0.15), (-0.06, 0.15)]:
        m.cyl(BLUSH, (x, y, 0.28), 0.018, 0.07, verts=8)
    for x, y in [(0.18, -0.36), (-0.18, -0.36), (0.18, 0.36), (-0.18, 0.36)]:
        m.cyl("#e2dccd", (x, y, 0.24), 0.075, 0.4, verts=14)
        m.cyl("#3a3036", (x, y, 0.05), 0.085, 0.1, verts=14, bevel=0.015)
    # head (a node: it lowers to graze)
    m.box(CREAM, (0, -0.62, 0.86), (0.36, 0.36, 0.36), bevel=0.1, sub=1, node="head")
    m.sph("#2a2530", (0.1, -0.7, 0.98), (0.12, 0.12, 0.1), node="head", seg=14)
    m.box(BLUSH, (0, -0.83, 0.76), (0.3, 0.14, 0.2), bevel=0.06, sub=1, node="head")
    for s in (-1, 1):
        m.sph("#a8546a", (s * 0.06, -0.9, 0.78), (0.025, 0.015, 0.03), node="head", seg=8)
        m.cone("#e6dcc0", (s * 0.15, -0.6, 1.1), 0.04, 0.16, rot=(0, s * -25, 0), node="head", verts=10)
        m.box("#2a2530", (s * 0.24, -0.58, 0.96), (0.14, 0.06, 0.08), rot=(0, s * 20, 0), bevel=0.02, node="head")
    m.box(YELLOW, (0.25, -0.58, 0.9), (0.02, 0.05, 0.06), bevel=0.005, node="head")  # ear tag
    eyes(m, 0.93, -0.8, sep=0.1, r=0.04, node="head")
    m.pivot("head", (0, -0.45, 0.82))
    # tail (a node: it swishes)
    m.cyl(CREAM, (0, 0.55, 0.7), 0.025, 0.42, rot=(-12, 0, 0), node="tail", verts=8)
    m.sph("#2a2530", (0, 0.6, 0.47), (0.05, 0.05, 0.08), node="tail", seg=10)
    m.pivot("tail", (0, 0.52, 0.9))
    return m


@character
def nil():
    m = Model("nil")
    m.tor(BONE, (0, 0, 0.72), 0.36, 0.13, rot=(90, 0, 0), scale=(0.85, 1, 1.32))
    eyes(m, 1.06, -0.16, sep=0.09, r=0.045)
    for s in (-1, 1):
        m.sph(BLUSH, (s * 0.17, -0.12, 0.98), (0.04, 0.02, 0.025), seg=10)
    m.box(INK, (0, -0.17, 0.97), (0.06, 0.02, 0.015), bevel=0.004)
    for s in (-1, 1):  # little arms (a node: they wave)
        m.cyl(BONE, (s * 0.37, 0, 0.62), 0.03, 0.24, rot=(0, s * 30, 0), node="arms", verts=10)
        m.sph(BONE, (s * 0.43, 0, 0.52), 0.045, node="arms", seg=10)
        m.box("#c9a06a", (s * 0.13, -0.05, 0.06), (0.14, 0.24, 0.12), bevel=0.04)
        m.cyl(BONE, (s * 0.13, 0, 0.17), 0.035, 0.14, verts=10)
    m.pivot("arms", (0, 0, 0.72))
    return m


@character
def none():
    m = Model("none")
    legs(m, "#3a3442", INK)
    m.box("#6f6a80", (0, 0, 0.62), (0.4, 0.27, 0.48), bevel=0.08, sub=1)  # coat
    m.box("#6f6a80", (0, 0.1, 0.38), (0.36, 0.08, 0.3), bevel=0.04)  # tails
    m.box("#ebe6d6", (0, -0.13, 0.68), (0.12, 0.02, 0.34), bevel=0.01)
    m.box("#b8a050", (0, -0.14, 0.6), (0.24, 0.02, 0.2), bevel=0.01)  # waistcoat
    for z in (0.66, 0.58):
        m.sph(INK, (0, -0.155, z), 0.015, seg=8)
    m.box(RED, (0, -0.15, 0.85), (0.16, 0.03, 0.06), bevel=0.02)  # cravat
    m.sph("#d8d0c0", (0, 0, 1.08), (0.2, 0.19, 0.21), seg=24)  # head, no face at all
    m.cyl(INK, (0, 0, 1.27), 0.25, 0.025, verts=28, bevel=0.008)
    m.cyl(INK, (0, 0, 1.43), 0.16, 0.3, verts=24, bevel=0.01, r2=0.17)
    m.cyl(RED, (0, 0, 1.33), 0.165, 0.05, verts=24)
    m.tor(YELLOW, (0.08, -0.19, 1.1), 0.05, 0.01, rot=(90, 0, 0))  # monocle
    m.cyl(YELLOW, (0.12, -0.17, 0.95), 0.004, 0.28, rot=(20, 15, 0), verts=6)
    for s in (-1, 1):
        m.cyl("#6f6a80", (s * 0.25, 0, 0.66), 0.06, 0.4, rot=(0, s * 8, 0), verts=12)
        m.sph("#f4f0e4", (s * 0.27, -0.02, 0.44), 0.06, seg=12)  # gloves
    m.cyl(INK, (0.3, -0.02, 0.24), 0.018, 0.48, node="cane", verts=8)  # cane (a node)
    m.sph(YELLOW, (0.3, -0.02, 0.49), 0.035, node="cane", seg=10)
    m.pivot("cane", (0.28, -0.02, 0.44))
    return m


@character
def undefined():
    m = Model("undefined")
    W, D, H, Z0, T = 0.42, 0.3, 0.56, 0.3, 0.022
    for x in (-1, 1):
        for y in (-1, 1):
            m.cyl(BLUE, (x * W / 2, y * D / 2, Z0 + H / 2), T, H, verts=8, glow=True)
    for z in (Z0, Z0 + H):
        for y in (-1, 1):
            m.cyl(BLUE, (0, y * D / 2, z), T, W, rot=(0, 90, 0), verts=8, glow=True)
        for x in (-1, 1):
            m.cyl(BLUE, (x * W / 2, 0, z), T, D, rot=(90, 0, 0), verts=8, glow=True)
    for x in (-1, 1):
        for y in (-1, 1):
            for z in (Z0, Z0 + H):
                m.sph(BLUE, (x * W / 2, y * D / 2, z), 0.035, seg=10, glow=True)
    for s in (-1, 1):
        m.cyl("#4a5a80", (s * 0.11, 0, 0.16), 0.03, 0.3, verts=8)
        m.box("#4a5a80", (s * 0.11, -0.03, 0.03), (0.09, 0.14, 0.06), bevel=0.02)
    # the question for a head (a node: it bobs and turns)
    m.tor(BLUE, (0, 0, 1.22), 0.13, 0.04, rot=(90, 0, 0), arc=(-90, 180), node="head", glow=True)
    m.cyl(BLUE, (0, 0, 1.03), 0.04, 0.1, node="head", verts=10, glow=True)
    m.sph(BLUE, (0, 0, 0.92), 0.05, node="head", seg=12, glow=True)
    m.pivot("head", (0, 0, 1.0))
    return m


@character
def nan():
    m = Model("nan")
    m.cyl("#8a5fb8", (0, 0, 0.42), 0.34, 0.84, verts=28, r2=0.16, bevel=0.02)  # dress
    m.cyl("#8a5fb8", (0, 0, 0.58), 0.2, 0.5, verts=24, r2=0.15)
    m.tor("#f2d0e4", (0, 0, 0.8), 0.15, 0.06, scale=(1.1, 1, 0.6))  # shawl
    for i in range(5):
        m.sph("#f4f0e4", (0.2 * math.cos(R(200 + i * 35)), 0.2 * math.sin(R(200 + i * 35)), 0.55), 0.02, seg=8)
    m.sph(SKIN, (0, 0, 1.0), (0.17, 0.16, 0.18), seg=24)
    m.sph("#f2f2f2", (0, 0.06, 1.12), (0.19, 0.17, 0.12), seg=20)  # hair
    m.sph("#f2f2f2", (0, 0.13, 1.22), 0.1, seg=16)  # bun
    m.cyl(VIOLET, (0, 0.13, 1.22), 0.012, 0.24, rot=(0, 70, 0), verts=6)  # hairpin
    for s in (-1, 1):
        m.tor("#5d5868", (s * 0.065, -0.155, 1.0), 0.045, 0.009, rot=(90, 0, 0))  # glasses
        m.sph(BLUSH, (s * 0.1, -0.13, 0.95), (0.035, 0.015, 0.025), seg=10)
    m.box("#5d5868", (0, -0.16, 1.0), (0.04, 0.01, 0.01), bevel=0)
    eyes(m, 1.0, -0.15, sep=0.065, r=0.022, white=False)
    m.tor("#c06a6a", (0, -0.16, 0.92), 0.025, 0.006, rot=(90, 0, 0), arc=(200, 340))  # a smile
    # knitting (a node: the needles click)
    m.sph(PINK, (0.12, -0.24, 0.6), 0.08, node="knit", seg=16)
    for s in (-1, 1):
        m.cyl("#c9c4b4", (s * 0.05, -0.26, 0.66), 0.008, 0.3, rot=(60, s * 30, 0), node="knit", verts=6)
        m.sph(SKIN, (s * 0.09, -0.24, 0.66), 0.035, node="knit", seg=10)
    m.box(PINK, (0, -0.27, 0.6), (0.12, 0.02, 0.08), bevel=0.01, node="knit")
    m.pivot("knit", (0, -0.2, 0.62))
    for s in (-1, 1):
        m.sph("#ff9ad0", (s * 0.08, -0.12, 0.03), (0.07, 0.11, 0.05), seg=12)
    return m


@character
def void():
    m = Model("void")
    m.sph("#0a0810", (0, 0, 0.42), (0.24, 0.22, 0.34), seg=24)
    m.sph("#0a0810", (0, 0, 0.12), (0.18, 0.16, 0.1), seg=16)
    for s in (-1, 1):
        m.sph("#f4f0ff", (s * 0.08, -0.2, 0.52), (0.04, 0.02, 0.06), seg=10, glow=True)
    m.tor(VIOLET, (0, 0, 0.84), 0.13, 0.016, rot=(15, 0, 0), node="halo", glow=True)  # a halo (a node: it spins)
    m.pivot("halo", (0, 0, 0.84))
    return m


@character
def empty():
    m = Model("empty")
    for s in (-1, 1):  # two quote marks, holding a frame with nothing in it
        x = s * 0.26
        m.sph(YELLOW, (x, 0, 0.9), 0.17, seg=20)
        m.cone(YELLOW, (x - 0.06, 0, 0.66), 0.09, 0.32, rot=(0, -20, 0), sub=1)
        eyes(m, 0.93, -0.15, sep=0.05, r=0.03)
        m.cyl("#c9a83a", (x - 0.04, 0, 0.27), 0.025, 0.42, verts=8)
        m.box("#c9a83a", (x - 0.04, -0.04, 0.03), (0.1, 0.14, 0.05), bevel=0.02)
        m.cyl("#c9a83a", (x - s * 0.1, -0.03, 0.62), 0.02, 0.2, rot=(0, s * -70, 0), verts=8)
    for z, w, h in [(0.48, 0.26, 0.03), (0.78, 0.26, 0.03)]:
        m.box("#8a5a3a", (0, -0.04, z), (w, 0.03, h), bevel=0.008)
    for x in (-0.12, 0.12):
        m.box("#8a5a3a", (x, -0.04, 0.63), (0.03, 0.03, 0.31), bevel=0.008)
    return m


@character
def negzero():
    m = Model("negzero")
    m.tor("#cfeaff", (0, 0, 0.72), 0.34, 0.13, rot=(90, 0, 0), scale=(0.85, 1, 1.3))
    m.box(CYAN, (0, 0, 1.3), (0.4, 0.12, 0.1), bevel=0.04, sub=1)  # the minus, worn as a hat
    for s_ in (-1, 1):  # earmuffs: it has come from somewhere colder
        m.sph(RED, (s_ * 0.36, 0, 1.02), (0.07, 0.09, 0.09), seg=14)
    m.tor(RED, (0, 0, 1.02), 0.36, 0.018, rot=(90, 0, 0), arc=(20, 160))
    eyes(m, 1.06, -0.16, sep=0.09, r=0.04)
    for i in range(6):
        a = R(i * 60 + 20)
        m.ico("#ffffff", (0.32 * math.cos(a) * 0.85, -0.05, 0.72 + 0.42 * math.sin(a)), 0.04, sub=0)
    for x in (-0.18, -0.06, 0.08, 0.2):
        m.cone("#f4fbff", (x, -0.02, 0.12), 0.03, 0.14, rot=(180, 0, 0), verts=8)
    return m


@character
def reaper():
    m = Model("reaper")
    m.cyl("#2c2238", (0, 0, 0.68), 0.36, 1.36, verts=24, r2=0.14, bevel=0.02)  # robe
    m.sph("#2c2238", (0, 0.02, 1.36), (0.24, 0.24, 0.26), seg=24)  # hood
    m.sph("#050307", (0, -0.08, 1.33), (0.16, 0.14, 0.18), seg=20)  # the dark inside it
    for s in (-1, 1):
        m.sph(YELLOW, (s * 0.06, -0.2, 1.36), (0.025, 0.01, 0.02), seg=8, glow=True)
    m.cyl(INK, (0, 0.02, 1.58), 0.2, 0.1, verts=24, bevel=0.01)  # chauffeur's cap
    m.box(INK, (0, -0.16, 1.54), (0.3, 0.14, 0.025), bevel=0.01)
    m.box(AMBER, (0, -0.19, 1.6), (0.07, 0.01, 0.05), bevel=0.005)
    for s in (-1, 1):
        m.cyl("#2c2238", (s * 0.17, -0.12, 0.98), 0.075, 0.36, rot=(28, s * -8, 0), verts=12, r2=0.1)  # sleeves, hanging forward
        m.box("#e8e0c8", (s * 0.15, -0.24, 0.8), (0.06, 0.06, 0.08), bevel=0.015)  # bony hands
    # the scythe (a node)
    m.cyl("#6a4228", (0.3, -0.22, 0.95), 0.025, 1.9, node="scythe", verts=8)
    m.tor("#c9c4b4", (0.12, -0.22, 1.86), 0.24, 0.03, rot=(90, 0, 0), arc=(0, 140), scale=(1, 1, 0.35), node="scythe")
    m.pivot("scythe", (0.3, -0.22, 0.76))
    return m


@character
def oom():
    m = Model("oom")
    legs(m, "#1c2236", INK, h=0.36, r=0.07)
    m.box("#1c2236", (0, 0, 0.74), (0.46, 0.28, 0.6), bevel=0.08, sub=1)
    m.box("#1c2236", (0, 0.1, 0.46), (0.4, 0.08, 0.34), bevel=0.03)  # tailcoat
    m.box("#ebe6d6", (0, -0.14, 0.82), (0.14, 0.02, 0.42), bevel=0.01, taper=1.6)
    m.box(RED, (0, -0.16, 1.0), (0.18, 0.03, 0.06), bevel=0.02)  # bow tie
    m.box(AMBER, (0.14, -0.15, 0.88), (0.08, 0.01, 0.04), bevel=0.004)  # name badge
    m.sph(SKIN, (0, 0, 1.27), (0.17, 0.16, 0.2), seg=24)
    m.sph("#1a1418", (0, 0.03, 1.39), (0.18, 0.17, 0.1), seg=20)  # slick hair
    m.box("#1a1418", (0, -0.16, 1.2), (0.14, 0.02, 0.025), bevel=0.01)  # moustache
    eyes(m, 1.29, -0.15, sep=0.06, r=0.025, white=False)
    m.cyl("#1c2236", (-0.28, 0, 0.78), 0.065, 0.44, rot=(0, -6, 0), verts=12)
    m.sph("#f4f0e4", (-0.3, -0.02, 0.55), 0.06, seg=12)
    # the tray, held up (a node: it bows)
    m.cyl("#1c2236", (0.28, -0.12, 0.9), 0.065, 0.32, rot=(70, 0, 0), node="tray", verts=12)
    m.sph("#f4f0e4", (0.28, -0.3, 0.95), 0.06, node="tray", seg=12)
    m.cyl("#c9c4b4", (0.28, -0.34, 1.0), 0.17, 0.02, node="tray", verts=24, bevel=0.005)
    m.box(YELLOW, (0.28, -0.34, 1.03), (0.12, 0.04, 0.02), bevel=0.008, node="tray")  # a room key
    m.tor(YELLOW, (0.2, -0.34, 1.03), 0.025, 0.008, node="tray")
    m.pivot("tray", (0, 0, 0.9))
    return m


@character
def gc():
    m = Model("gc")
    legs(m, "#3a4a3a", "#2a2020")
    m.box("#5f8a5a", (0, 0, 0.62), (0.42, 0.28, 0.5), bevel=0.08, sub=1)  # overalls
    m.box("#d8cfb4", (0, -0.13, 0.66), (0.3, 0.03, 0.3), bevel=0.02)  # bib
    m.box(YELLOW, (0.08, -0.15, 0.72), (0.08, 0.01, 0.04), bevel=0.004)
    m.sph(SKIN, (0, 0, 1.06), (0.17, 0.16, 0.18), seg=24)
    m.sph("#5f8a5a", (0, 0.01, 1.14), (0.18, 0.18, 0.1), seg=20)  # cap
    m.box("#5f8a5a", (0, -0.17, 1.12), (0.24, 0.14, 0.025), bevel=0.01)
    eyes(m, 1.07, -0.15, sep=0.06, r=0.028)
    m.sph("#c97a6a", (0, -0.17, 1.02), 0.03, seg=10)
    for s in (-1, 1):
        m.cyl("#5f8a5a", (s * 0.26, -0.05, 0.66), 0.06, 0.36, rot=(20, 0, 0), verts=12)
        m.sph(SKIN, (s * 0.26, -0.14, 0.5), 0.05, seg=12)
    # the broom (a node: it sweeps)
    m.cyl("#8a5a3a", (-0.24, -0.16, 0.62), 0.02, 1.1, rot=(0, 15, 0), node="broom", verts=8)
    m.box("#d8b04a", (-0.38, -0.16, 0.08), (0.24, 0.08, 0.14), bevel=0.03, taper=0.6, node="broom")
    m.pivot("broom", (-0.26, -0.15, 0.5))
    m.cyl("#5d5868", (0.42, 0.1, 0.22), 0.14, 0.44, verts=20, bevel=0.01, r2=0.16)  # the bin
    m.cyl("#4f4861", (0.42, 0.1, 0.46), 0.17, 0.04, verts=20, bevel=0.01)
    return m


@character
def dog():
    m = Model("dog")
    m.sph("#b07a4a", (0, 0.08, 0.2), (0.24, 0.42, 0.19), seg=24, node="breath")  # curled body (a node: it breathes)
    m.pivot("breath", (0, 0.08, 0.02))
    m.sph("#e9d6c0", (0, -0.12, 0.16), (0.16, 0.22, 0.12), seg=18)  # chest
    m.sph("#b07a4a", (0.05, -0.4, 0.18), (0.17, 0.17, 0.15), seg=22)  # head on its paws
    m.sph("#e9d6c0", (0.05, -0.54, 0.14), (0.09, 0.09, 0.07), seg=14)
    m.sph(INK, (0.05, -0.62, 0.16), 0.03, seg=10)
    eyes(m, 0.22, -0.55, sep=0.06, closed=True)
    for s in (-1, 1):
        m.sph("#6a4228", (s * 0.15 + 0.05, -0.38, 0.22), (0.05, 0.1, 0.13), rot=(0, s * 30, 0), seg=14)  # floppy ears
        m.sph("#b07a4a", (s * 0.1, -0.55, 0.05), (0.06, 0.1, 0.05), seg=12)  # paws
    m.tor(RED, (0.05, -0.32, 0.17), 0.13, 0.025, rot=(80, 0, 0))  # collar
    m.cyl(YELLOW, (0.05, -0.45, 0.08), 0.03, 0.01, rot=(90, 0, 0), verts=12)
    m.tor("#b07a4a", (-0.2, 0.3, 0.06), 0.14, 0.04, arc=(60, 260))  # tail, curled round
    return m


@character
def pid0():
    m = Model("pid0")
    m.box("#7ee0a1", (0, 0.05, 0.12), (0.5, 0.9, 0.16), bevel=0.06, sub=1)  # blanket
    m.box("#ebe6d6", (0, -0.42, 0.18), (0.42, 0.06, 0.14), bevel=0.04, sub=1)  # turned-down sheet
    m.sph(SKIN, (0, -0.58, 0.2), (0.16, 0.15, 0.15), seg=22)
    eyes(m, 0.24, -0.72, sep=0.06, closed=True)
    m.cone(RED, (0, -0.52, 0.38), 0.13, 0.32, rot=(-70, 0, 0), sub=1)  # nightcap
    m.sph("#ffffff", (0, -0.36, 0.48), 0.05, seg=12)
    return m


@character
def bot():
    m = Model("bot")
    legs(m, "#4a4f5e", "#2e3541", h=0.24)
    m.box("#9aa6b8", (0, 0, 0.55), (0.48, 0.36, 0.42), bevel=0.07, sub=1)
    m.box(INK, (0, -0.18, 0.58), (0.3, 0.02, 0.16), bevel=0.02)
    for i, c in enumerate([GREEN, YELLOW, RED]):
        m.sph(c, (-0.08 + i * 0.08, -0.195, 0.58), 0.022, seg=8, glow=True)
    m.box("#9aa6b8", (0, 0, 0.98), (0.4, 0.34, 0.32), bevel=0.08, sub=1)  # head
    m.box(INK, (0, -0.17, 0.98), (0.3, 0.02, 0.2), bevel=0.03)
    for s in (-1, 1):
        m.box(GREEN, (s * 0.07, -0.185, 1.0), (0.05, 0.01, 0.07), bevel=0.01, glow=True)
    m.cyl("#4a4f5e", (0, 0, 1.22), 0.015, 0.18, verts=8)
    m.sph(RED, (0, 0, 1.33), 0.05, seg=12, glow=True)
    for s in (-1, 1):
        m.cyl("#7f8aa0", (s * 0.29, 0, 0.55), 0.045, 0.3, verts=10, node="arms")
        m.sph("#4a4f5e", (s * 0.29, 0, 0.38), 0.06, seg=10, node="arms")
    m.pivot("arms", (0, 0, 0.66))
    # forms, shown or hidden by the scene: core dumped carries luggage; reaped wears a red band; paged in a nightcap
    m.box("#8a5a3a", (-0.42, -0.02, 0.18), (0.32, 0.14, 0.3), bevel=0.03, node="luggage")
    m.box(YELLOW, (-0.42, -0.02, 0.35), (0.1, 0.03, 0.03), bevel=0.01, node="luggage")
    m.box("#5a7a9a", (0.42, 0.04, 0.14), (0.22, 0.3, 0.2), bevel=0.06, sub=1, node="luggage")
    m.box(RED, (0, 0, 1.08), (0.42, 0.36, 0.06), bevel=0.02, node="band")
    m.box(RED, (0.12, 0.18, 1.0), (0.06, 0.03, 0.14), rot=(0, 20, 0), bevel=0.01, node="band")
    m.cone(BLUE, (0, 0.04, 1.27), 0.2, 0.32, rot=(15, 0, 0), sub=1, node="nightcap")
    m.sph("#ffffff", (0, 0.1, 1.42), 0.045, seg=10, node="nightcap")
    return m


@character
def zombie():
    m = Model("zombie")
    legs(m, "#4a5a4a", "#2a2a2a")
    m.box("#7f9a7a", (0, 0, 0.62), (0.4, 0.26, 0.5), bevel=0.07, sub=1)
    m.box("#a8a090", (0, -0.12, 0.56), (0.3, 0.03, 0.36), bevel=0.01)  # torn shirt
    m.box("#ebe6d6", (0.12, -0.15, 0.62), (0.14, 0.01, 0.08), rot=(0, 12, 0), bevel=0.004)  # its tag: <defunct>
    m.box("#9ab49a", (0, 0, 1.05), (0.34, 0.3, 0.32), bevel=0.08, sub=1)
    for s in (-1, 1):
        m.sph(RED, (s * 0.07, -0.15, 1.08), 0.03, seg=10, glow=True)
    m.box(INK, (0, -0.155, 0.97), (0.14, 0.01, 0.02), bevel=0.003)
    for i in range(3):
        m.box(INK, (-0.1 + i * 0.03, -0.155, 1.17), (0.008, 0.005, 0.05), bevel=0)  # stitches
    for s in (-1, 1):  # arms out (a node: they reach)
        m.cyl("#7f9a7a", (s * 0.15, -0.26, 0.8), 0.05, 0.44, rot=(90, 0, 0), node="arms", verts=10)
        m.sph("#9ab49a", (s * 0.15, -0.5, 0.8), 0.06, node="arms", seg=10)
    m.pivot("arms", (0, -0.05, 0.8))
    return m


@character
def doc():
    m = Model("doc")
    for s, node in ((-1, "pageL"), (1, "pageR")):  # two halves that flap like wings
        m.box("#f4f0e4", (s * 0.15, 0, 0), (0.3, 0.42, 0.012), bevel=0.004, node=node)
        for i in range(5):
            m.box("#8b8598", (s * 0.15, -0.14 + i * 0.07, 0.008), (0.22 if i % 2 else 0.18, 0.012, 0.004), bevel=0, node=node)
        m.pivot(node, (0, 0, 0))
    m.box("#d8d0c0", (0, 0, 0.004), (0.02, 0.42, 0.014), bevel=0)
    m.sph(RED, (0.24, -0.18, 0.02), 0.03, seg=10, glow=True)  # the unsaved mark
    return m


# ---------------------------------------------------------------- props
PROPS = []


def prop(fn):
    PROPS.append(fn)
    return fn


@prop
def terminal():
    m = Model("p_terminal")
    m.box("#2e3541", (0, 0, 1.1), (1.2, 0.8, 2.2), bevel=0.08)
    m.box("#1b1f28", (0, 0, 0.05), (1.5, 1.1, 0.1), bevel=0.03)
    m.box(INK, (0, -0.41, 1.6), (0.96, 0.04, 0.66), bevel=0.04)
    m.box(GREEN, (0, -0.43, 1.6), (0.84, 0.01, 0.54), bevel=0.01, glow=True)
    m.box("#3a4150", (0, -0.6, 1.02), (1.0, 0.42, 0.08), rot=(-12, 0, 0), bevel=0.02)
    for r in range(3):
        for c in range(9):
            m.box("#c9c4b4", (-0.4 + c * 0.1, -0.5 - r * 0.09, 1.07 - r * 0.02), (0.07, 0.07, 0.03), rot=(-12, 0, 0), bevel=0.01)
    m.box(AMBER, (0.42, -0.41, 0.6), (0.14, 0.02, 0.05), bevel=0.01, glow=True)
    return m


@prop
def shuttle():
    m = Model("p_shuttle")
    m.box(VIOLET, (0, 0, 0.85), (1.3, 2.6, 1.1), bevel=0.2, sub=1)
    m.box("#ebe6d6", (0, 0, 1.46), (1.24, 2.4, 0.16), bevel=0.06, sub=1)
    for y in (-0.8, -0.25, 0.3, 0.85):
        for s in (-1, 1):
            m.box("#2a2540", (s * 0.66, y, 1.08), (0.02, 0.42, 0.34), bevel=0.03)
    m.box("#2a2540", (0, -1.31, 1.08), (1.0, 0.02, 0.36), bevel=0.04)
    for s in (-1, 1):
        m.cyl(YELLOW, (s * 0.42, -1.3, 0.62), 0.09, 0.04, rot=(90, 0, 0), glow=True)
        for y in (-0.8, 0.8):
            m.cyl(INK, (s * 0.62, y, 0.3), 0.26, 0.16, rot=(0, 90, 0), verts=24, bevel=0.03)
            m.cyl("#c9c4b4", (s * 0.7, y, 0.3), 0.12, 0.02, rot=(0, 90, 0), verts=16)
    m.box(AMBER, (0, -1.31, 1.4), (0.7, 0.03, 0.12), bevel=0.02, glow=True)
    return m


@prop
def gate():
    m = Model("p_gate")
    for x in (-1.6, 1.6):
        m.box("#4f4861", (x, 0, 1.6), (0.6, 0.6, 3.2), bevel=0.06)
        m.box("#5d5868", (x, 0, 3.25), (0.8, 0.8, 0.2), bevel=0.04)
        m.box("#5d5868", (x, 0, 0.1), (0.8, 0.8, 0.2), bevel=0.04)
    m.box("#5d5868", (0, 0, 3.55), (4.2, 0.7, 0.4), bevel=0.06)
    m.box("#8a5a3a", (0, 0.2, 0.12), (1.3, 0.9, 0.24), bevel=0.04)  # the dog's bed
    m.box("#c9c4b4", (0, 0.2, 0.26), (1.1, 0.7, 0.06), bevel=0.03)
    m.cyl("#c9c4b4", (1.0, -0.4, 0.08), 0.16, 0.12, verts=20, bevel=0.02)  # its bowl
    return m


@prop
def lounger():
    m = Model("p_lounger")
    m.box("#e8e0c8", (0, 0, 0.3), (0.7, 1.6, 0.08), rot=(7, 0, 0), bevel=0.03)
    m.box(RED, (0, 0, 0.36), (0.62, 1.4, 0.05), rot=(7, 0, 0), bevel=0.02)
    m.box("#e8e0c8", (0, 0.72, 0.62), (0.7, 0.1, 0.6), rot=(-25, 0, 0), bevel=0.03)
    for y in (-0.6, 0.55):
        m.box("#8a5a3a", (0, y, 0.15), (0.7, 0.06, 0.3), bevel=0.02)
    return m


@prop
def umbrella():
    m = Model("p_umbrella")
    m.cyl("#c9c4b4", (0, 0, 1.3), 0.03, 2.6, verts=8)
    m.cone(RED, (0, 0, 2.5), 1.2, 0.5, verts=16)
    for i in range(8):
        a = R(i * 45 + 11)
        m.box("#ebe6d6", (0.9 * math.cos(a), 0.9 * math.sin(a), 2.34), (0.3, 0.3, 0.04), rot=(0, 0, math.degrees(a)), bevel=0.01)
    return m


@prop
def x86():
    m = Model("p_x86")
    m.box("#d8cfb4", (0, 0, 1.6), (1.5, 1.9, 3.2), bevel=0.08)
    m.box("#bfb59a", (0, 0, 3.24), (1.56, 1.96, 0.12), bevel=0.04)
    for z in (2.7, 2.35):
        m.box("#bfb59a", (0, -0.96, z), (1.0, 0.04, 0.26), bevel=0.03)  # drive bays
        m.box(INK, (0, -0.99, z), (0.7, 0.01, 0.04), bevel=0)
    m.box("#8b8598", (0.45, -0.96, 1.96), (0.26, 0.02, 0.14), bevel=0.01)  # turbo button
    m.sph(GREEN, (0.3, -0.97, 1.96), 0.035, seg=10, glow=True)
    m.box("#5d5868", (0, -0.96, 0.55), (0.5, 0.04, 1.1), bevel=0.04)  # the door
    m.sph(YELLOW, (0.16, -0.99, 0.55), 0.03, seg=8)
    for z in (1.35, 1.65):
        for x in (-0.45, 0.45):
            m.box(YELLOW, (x, -0.96, z), (0.26, 0.02, 0.22), bevel=0.02, glow=True)
    for i in range(6):
        m.box("#bfb59a", (0.76, -0.6 + i * 0.2, 2.9), (0.02, 0.1, 0.5), bevel=0)  # vents
    return m


@prop
def arm():
    m = Model("p_arm")
    m.box("#2a2d3a", (0, 0, 1.9), (0.9, 0.5, 3.8), bevel=0.2)
    m.box(INK, (0, -0.26, 1.96), (0.78, 0.02, 3.46), bevel=0.12)
    m.sph("#5d5868", (0, -0.27, 3.6), 0.05, seg=10)
    for r in range(8):
        for c in range(2):
            m.box(BLUE if (r * 3 + c) % 5 else "#3a3442", (-0.17 + c * 0.34, -0.28, 0.6 + r * 0.38), (0.22, 0.01, 0.24), bevel=0.02, glow=True)
    return m


@prop
def mainframe():
    m = Model("p_mainframe")
    m.box("#3e5aa8", (0, 0, 1.4), (1.6, 1.2, 2.8), bevel=0.06)
    m.box("#ebe6d6", (0, 0, 2.88), (1.7, 1.3, 0.16), bevel=0.04)
    m.box(INK, (0, -0.61, 1.9), (1.2, 0.02, 0.8), bevel=0.03)
    for x in (-0.3, 0.3):
        m.tor("#ebe6d6", (x, -0.64, 1.9), 0.22, 0.04, rot=(90, 0, 0), node="reels")
        m.cyl("#5d5868", (x, -0.64, 1.9), 0.18, 0.02, rot=(90, 0, 0), node="reels")
        m.cyl(INK, (x, -0.66, 1.9), 0.04, 0.02, rot=(90, 0, 0), node="reels")
    for i in range(10):
        m.sph([RED, YELLOW, GREEN][i % 3], (-0.5 + i * 0.11, -0.62, 1.2), 0.035, seg=8, glow=True)
    return m


@prop
def stall():
    m = Model("p_stall")
    m.box("#8a5a3a", (0, 0, 0.5), (1.6, 0.8, 1.0), bevel=0.04)
    for x in (-0.75, 0.75):
        for y in (-0.38, 0.38):
            m.cyl("#5a3a24", (x, y, 1.05), 0.04, 2.1, verts=8)
    for i in range(6):
        m.box(RED if i % 2 == 0 else "#ebe6d6", (-0.68 + i * 0.27, -0.05, 2.0), (0.28, 1.2, 0.06), rot=(-12, 0, 0), bevel=0.01)
    for i, (shape, c) in enumerate([("box", BLUE), ("sph", YELLOW), ("box", VIOLET), ("sph", CYAN), ("box", GREEN)]):
        if shape == "box":
            m.box(c, (-0.6 + i * 0.3, -0.1, 1.12), (0.18, 0.18, 0.2), bevel=0.04)
        else:
            m.sph(c, (-0.6 + i * 0.3, -0.1, 1.12), 0.11, seg=12)
    return m


@prop
def fountain():
    m = Model("p_fountain")
    m.cyl("#6b6d90", (0, 0, 0.3), 1.6, 0.6, verts=32, bevel=0.05)
    m.cyl(CYAN, (0, 0, 0.58), 1.4, 0.06, verts=32, glow=True)
    m.cyl("#6b6d90", (0, 0, 1.2), 0.26, 1.6, verts=16, bevel=0.03)
    m.cyl("#6b6d90", (0, 0, 1.95), 0.6, 0.12, verts=24, bevel=0.03)
    for i in range(3):
        m.tor("#cfeaff", (0, 0, 2.35 + i * 0.55), 0.24 - i * 0.04, 0.06, rot=(90, 0, i * 60), scale=(1, 1.35, 1), node="zeros", glow=True)
    m.pivot("zeros", (0, 0, 2.3))
    return m


@prop
def booth():
    m = Model("p_booth")
    m.box("#4f6a4a", (0, 0, 1.0), (2.2, 1.6, 2.0), bevel=0.06)
    m.box("#2c3a2a", (0, -0.81, 1.0), (1.6, 0.02, 0.8), bevel=0.02)
    m.box("#8a5a3a", (0, -1.0, 0.55), (1.7, 0.42, 0.1), bevel=0.02)
    m.box("#3a4a3a", (0, 0, 2.1), (2.4, 1.8, 0.16), bevel=0.04)
    for i in range(10):  # the lost things: socks, mice, a keyboard, a floppy
        x, y = -0.9 + (i % 5) * 0.4, -1.35 - (i // 5) * 0.3
        c = [RED, "#ebe6d6", BLUE, YELLOW, VIOLET][i % 5]
        if i % 3 == 0:
            m.sph(c, (x, y, 0.1), (0.14, 0.09, 0.08), seg=12)
        elif i % 3 == 1:
            m.box(c, (x, y, 0.08), (0.24, 0.12, 0.06), rot=(0, 0, i * 17), bevel=0.02)
        else:
            m.box(INK, (x, y, 0.04), (0.18, 0.18, 0.02), rot=(0, 0, i * 9), bevel=0.005)
    return m


@prop
def desk():
    m = Model("p_desk")
    m.box("#5a3a24", (0, 0, 0.5), (2.4, 0.7, 1.0), bevel=0.04)
    m.box("#8a5a3a", (0, 0, 1.03), (2.5, 0.8, 0.06), bevel=0.02)
    m.sph(YELLOW, (0.9, 0, 1.12), (0.1, 0.1, 0.06), seg=14)  # the bell
    m.cyl(INK, (0.9, 0, 1.19), 0.015, 0.04, verts=8)
    m.box("#ebe6d6", (-0.6, 0, 1.08), (0.4, 0.3, 0.04), bevel=0.01)  # the register
    return m


@prop
def lamp():
    m = Model("p_lamp")
    m.cyl("#3a3442", (0, 0, 0.08), 0.18, 0.16, verts=12, bevel=0.03)
    m.cyl("#3a3442", (0, 0, 1.25), 0.05, 2.4, verts=10)
    m.box("#3a3442", (0, 0, 2.48), (0.38, 0.38, 0.06), bevel=0.02)
    m.box("#ffe2a0", (0, 0, 2.66), (0.28, 0.28, 0.3), bevel=0.04, glow=True)
    m.cone("#3a3442", (0, 0, 2.92), 0.26, 0.22, verts=4, rot=(0, 0, 45))
    return m


@prop
def table():
    m = Model("p_table")  # dropped, so upside down
    m.box("#8a5a3a", (0, 0, 0.18), (1.6, 1.0, 0.1), bevel=0.02)
    for x in (-0.68, 0.68):
        for y in (-0.38, 0.38):
            m.box("#6a4228", (x, y, 0.64), (0.1, 0.1, 0.84), bevel=0.02)
    m.box("#c9c4b4", (0, -0.51, 0.18), (1.3, 0.02, 0.07), bevel=0.005)
    return m


@prop
def tab():
    m = Model("p_tab")
    m.box("#c9c4b4", (0, 0, 0.5), (0.8, 0.18, 1.0), bevel=0.06, taper=0.72)
    m.box(INK, (0.2, -0.1, 0.78), (0.12, 0.01, 0.025), rot=(0, 45, 0), bevel=0)
    m.box(INK, (0.2, -0.1, 0.78), (0.12, 0.01, 0.025), rot=(0, -45, 0), bevel=0)
    m.sph("#5d5868", (-0.18, -0.1, 0.78), 0.05, seg=10)  # the favicon
    return m


@prop
def undo():
    m = Model("p_undo")
    m.tor(CYAN, (0, 0, 0), 2.0, 0.28, rot=(90, 0, 0), arc=(-10, 200))
    m.cone(CYAN, (2.0, 0, -0.1), 0.5, 0.8, rot=(0, 0, 0))
    m.box("#5d5868", (-2.0, 0, -0.35), (0.8, 0.8, 0.3), bevel=0.04)
    m.box("#5d5868", (2.0, 0, -0.6), (0.8, 0.8, 0.3), bevel=0.04)
    return m


@prop
def tree():
    m = Model("p_tree")
    m.cyl("#5a7a4a", (0, 0, 0.5), 0.06, 1.0, verts=8)
    m.ico(GREEN, (0, 0, 1.18), (0.42, 0.42, 0.36), sub=1)
    m.ico("#9ad06a", (0.18, -0.1, 1.38), 0.22, sub=1)
    return m


@prop
def kbtree():
    m = Model("p_kbtree")  # grew back wrong: a keyboard where the leaves should be
    m.cyl("#5a7a4a", (0, 0, 0.5), 0.06, 1.0, verts=8)
    m.box("#c9c4b4", (0, 0, 1.1), (0.8, 0.3, 0.08), bevel=0.02)
    for r in range(2):
        for c in range(7):
            m.box("#5d5868", (-0.3 + c * 0.1, -0.06 + r * 0.12, 1.16), (0.07, 0.08, 0.03), bevel=0.008)
    return m


@prop
def bench():
    m = Model("p_bench")
    m.box("#8a5a3a", (0, 0, 0.45), (2.2, 0.6, 0.1), bevel=0.02)
    m.box("#8a5a3a", (0, 0.28, 0.85), (2.2, 0.08, 0.6), bevel=0.02)
    for x in (-0.95, 0.95):
        m.box("#5a3a24", (x, 0, 0.22), (0.1, 0.5, 0.44), bevel=0.02)
    m.cyl("#c9c4b4", (1.4, 0, 1.3), 0.05, 2.6, verts=10)
    return m


# ---------------------------------------------------------------- build, export, render sheets
CONTACT_FAILURES = []


def build_all(makers):
    roots = [mk().build() for mk in makers]
    if CONTACT_FAILURES:
        raise SystemExit("\n".join(CONTACT_FAILURES))
    return roots


def export(roots, path):
    bpy.ops.object.select_all(action="DESELECT")
    for r in roots:
        r.select_set(True)
        for c in r.children:
            c.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_apply=True,
                              export_vertex_color="ACTIVE", export_lights=False, export_cameras=False, export_animations=False)
    print(f"EXPORTED {path} {os.path.getsize(path)} bytes")


def sheet(roots, path, spacing, cols, height):
    """A grid of the models, front three-quarter, ortho; then everything goes back to the origin."""
    n = len(roots)
    rows = (n + cols - 1) // cols
    for i, r in enumerate(roots):
        c, rw = i % cols, i // cols
        r.location = ((c - (cols - 1) / 2) * spacing, rw * spacing * 2.0, 0)
        r.rotation_euler = (0, 0, R(-20))
    w, d = cols * spacing, rows * spacing * 2.0
    floor = bpy.data.objects.get("SHEET-floor")
    if floor is None:
        bpy.ops.mesh.primitive_plane_add(size=1)
        floor = bpy.context.active_object
        floor.name = "SHEET-floor"
        _finish(floor, "#2b1c1d", 0, 0, False)
        cam = bpy.data.objects.new("SHEET-cam", bpy.data.cameras.new("SHEET-cam"))
        scene.collection.objects.link(cam)
        for name, energy, color, rot in [("SHEET-sun", 3.2, (1, 0.95, 0.88), (50, 0, -35)), ("SHEET-fill", 1.2, (0.6, 0.65, 1.0), (60, 0, 150))]:
            l = bpy.data.objects.new(name, bpy.data.lights.new(name, "SUN"))
            l.data.energy, l.data.color, l.rotation_euler = energy, color, [R(x) for x in rot]
            scene.collection.objects.link(l)
        scene.world = bpy.data.worlds.new("W")
        scene.world.use_nodes = True
        scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.03, 0.022, 0.04, 1)
        scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.8
    floor.hide_render = False
    floor.scale = (w + spacing, d + spacing * 2, 1)
    floor.location = (0, (rows - 1) * spacing * 1.0, 0)
    cam = bpy.data.objects["SHEET-cam"]
    cam.data.type = "ORTHO"
    aspect = 16 / 9
    cy = (rows - 1) * spacing * 1.0
    view_h = d * 0.55 + height * 1.25
    cam.data.ortho_scale = max(w * 1.04, view_h * aspect)
    cam.location = (0, cy - 40, 40 * 0.62 + height * 0.4)
    cam.rotation_euler = (R(58), 0, 0)
    scene.camera = cam
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {path}")
    for r in roots:
        r.location = (0, 0, 0)
        r.rotation_euler = (0, 0, 0)


def show(roots, on):
    for r in roots:
        for c in r.children:
            c.hide_render = not on


chars = build_all(CHARACTERS)
export(chars, os.path.join(OUT, "void-characters.glb"))
props = build_all(PROPS)
export(props, os.path.join(OUT, "void-props.glb"))
show(props, False)
sheet(chars, os.path.join(OUT, "characters.png"), 1.4, 8, 1.8)
show(chars, False)
show(props, True)
sheet(props, os.path.join(OUT, "props.png"), 4.4, 7, 4.0)
print("DONE", len(chars), "characters", len(props), "props")
