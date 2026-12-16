"""Five style studies of four Void characters (round 5): the same anatomy, drawn five ways.

Run: Blender -b --factory-startup --python styles.py -- <out_dir>
Writes <out_dir>/styles.glb (roots named <style>-<character>), a beauty render per style (style-<style>.png), a
silhouette strip per style (sil-<style>.png) and silhouettes.json (pieces per view, and how alike the cast's
silhouettes are).

Structure before polish (owner, 2026-12-15): every part must touch the rest (check_contact fails the build with the
loose parts), and every silhouette must be one piece (the silhouette check fails it too).

Styles:
- cel     ink and cel: upstairs' sprite rules in 3D (one dark outline, light from the top left in three tones, dot
          eyes with no whites, one focal detail). The outline is drawn by three.js (and by a Solidify shell here).
- facet   faceted low-poly: few sides, flat shading, angular masses, under ~1,000 triangles each.
- vinyl   vinyl toy: head about 60% of the height, everything rounded, big eyes with highlights, soft gloss.
- voxel   voxels: the cel model carved into cubes about 1/36 of its height, coloured from the parts underneath.
- cutout  die-cut standee: the cel model pressed flat like a printed card on a stand, with a white rim.
"""
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "/tmp/void-styles"
os.makedirs(OUT, exist_ok=True)
R = math.radians
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def vc_mat(name, emit=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    ca = nt.nodes.new("ShaderNodeVertexColor")
    ca.layer_name = "Col"
    nt.links.new(ca.outputs["Color"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.7
    if emit:
        nt.links.new(ca.outputs["Color"], bsdf.inputs["Emission Color"])
        bsdf.inputs["Emission Strength"].default_value = 3.0
    return m


MAT, GLOW = vc_mat("MAT-vc"), vc_mat("MAT-glow", emit=True)

# ---------------------------------------------------------------- palette (the Void's, from sample E)
INK, BONE, CREAM, WHITE = "#14111a", "#efe6cc", "#f0ebde", "#ffffff"
ROBE, HOLLOW, STEEL = "#3a2c4a", "#050307", "#b9c0cc"
SKIN, BLUSH, HAIR = "#e8c4a8", "#ef9aa3", "#f2f0ea"
AMBER, RED, GREEN, BLUE, VIOLET, PINK, YELLOW = "#ffb000", "#ff5f7a", "#7ee0a1", "#8fb7ff", "#9a6bd0", "#ff8fc8", "#ffe25a"
WOOD, BOT, BOTDARK = "#7a4a2a", "#9aa6b8", "#3a4150"


class Style:
    def __init__(self, sid, smooth, seg, bevel, sub, hk=1.0, bk=1.0, lk=1.0, eyes="dot"):
        self.id, self.smooth, self.seg, self.bevel, self.sub = sid, smooth, seg, bevel, sub
        self.hk, self.bk, self.lk, self.eyes = hk, bk, lk, eyes  # head, body-height and limb-thickness scales


CEL = Style("cel", True, 18, 0.03, 0, eyes="dot")
FACET = Style("facet", False, 6, 0.0, 0, eyes="facet")
VINYL = Style("vinyl", True, 18, 0.08, 1, hk=1.6, bk=0.7, lk=1.45, eyes="big")


class Model:
    """Parts per node, checked for contact, then joined per node under an Empty named <style>-<id>."""

    def __init__(self, mid, st):
        self.id, self.st, self.nodes, self.parts, self.pivots = f"{st.id}-{mid}", st, {}, [], {}

    # -- parts
    def _done(self, o, color, node, glow, bevel=None, sub=None, smooth=None):
        st = self.st
        bevel = st.bevel if bevel is None else bevel
        sub = st.sub if sub is None else sub
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        if bevel:
            b = o.modifiers.new("Bevel", "BEVEL")
            b.width, b.segments, b.limit_method, b.angle_limit = bevel, 2 if st.smooth else 1, "ANGLE", R(35)
        if sub:
            s = o.modifiers.new("Sub", "SUBSURF")
            s.levels = s.render_levels = sub
        if bevel or sub:
            bpy.ops.object.convert(target="MESH")
        if (st.smooth if smooth is None else smooth):
            bpy.ops.object.shade_smooth_by_angle(angle=R(40))
        else:
            bpy.ops.object.shade_flat()
        a = o.data.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
        r, g, b_ = hex_rgb(color)
        a.data.foreach_set("color_srgb", [r, g, b_, 1.0] * len(a.data))
        o.data.color_attributes.active_color = a
        o.data.materials.append(GLOW if glow else MAT)
        key = "glow" if glow and node == "body" else (node + "_glow" if glow else node)
        self.nodes.setdefault(key, []).append(o)
        vs = o.data.vertices
        c = [sum(v.co[i] for v in vs) / len(vs) for i in range(3)]
        self.parts.append((o, f"{color} part at ({c[0]:.2f}, {c[1]:.2f}, {c[2]:.2f}) in {node}"))
        return o

    def box(self, c, loc, size, rot=(0, 0, 0), node="body", glow=False, bevel=None):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=[R(x) for x in rot])
        o = bpy.context.active_object
        o.scale = size
        return self._done(o, c, node, glow, bevel=bevel)

    def ball(self, c, loc, r, rot=(0, 0, 0), node="body", glow=False):
        r = r if isinstance(r, (tuple, list)) else (r, r, r)
        if self.st.smooth:
            bpy.ops.mesh.primitive_uv_sphere_add(segments=self.st.seg, ring_count=max(8, self.st.seg // 2), radius=1, location=loc, rotation=[R(x) for x in rot])
        else:
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1, location=loc, rotation=[R(x) for x in rot])
        o = bpy.context.active_object
        if not self.st.smooth:  # the facets sit inside the sphere; grow it so the faces, not the corners, meet r
            r = tuple(x * 1.12 for x in r)
        o.scale = r
        return self._done(o, c, node, glow, bevel=0, sub=0)

    def cyl(self, c, loc, r, h, r2=None, rot=(0, 0, 0), node="body", glow=False, seg=None, bevel=None):
        seg = seg or self.st.seg
        bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, location=loc, rotation=[R(x) for x in rot])
        return self._done(bpy.context.active_object, c, node, glow, bevel=bevel, sub=0)

    def limb(self, c, p0, p1, r0, r1=None, node="body", glow=False, caps=True):
        """A tapered rod from p0 to p1 with a ball at each end, so whatever sits at either end is touched."""
        p0, p1 = Vector(p0), Vector(p1)
        r1 = r0 if r1 is None else r1
        d = p1 - p0
        seg = max(6, self.st.seg // 2) if self.st.smooth else self.st.seg
        bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r0, radius2=r1, depth=d.length, location=(p0 + p1) / 2)
        o = bpy.context.active_object
        o.rotation_mode = "QUATERNION"
        o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d)
        self._done(o, c, node, glow, bevel=0, sub=0)
        if caps:
            self.ball(c, p0, r0, node=node, glow=glow)
            self.ball(c, p1, r1, node=node, glow=glow)

    def arc(self, c, attach, R_, r, a0, a1, flat=1.0, node="body", glow=False):
        """A curved blade or handle in the XZ plane: the arc from angle a0 to a1 (degrees, from +X towards +Z),
        placed so its a0 end sits exactly on `attach`."""
        bpy.ops.mesh.primitive_torus_add(major_radius=R_, minor_radius=r, major_segments=48 if self.st.smooth else 14,
                                         minor_segments=10 if self.st.smooth else 4)
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        # turn the ring so one of its segment rings lies exactly at a0: the cut end then sits on `attach`
        from mathutils import Matrix
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(R(a0), 3, "Z"))
        lo, hi = (R(a0) - 1e-4) % (2 * math.pi), R(a1) % (2 * math.pi)
        gone = []
        for v in bm.verts:
            ang = math.atan2(v.co.y, v.co.x) % (2 * math.pi)
            inside = lo <= ang <= hi if lo <= hi else (ang >= lo or ang <= hi)
            if not inside:
                gone.append(v)
        bmesh.ops.delete(bm, geom=gone, context="VERTS")
        bmesh.ops.holes_fill(bm, edges=bm.edges, sides=0)
        bm.to_mesh(o.data); bm.free()
        o.scale = (1, 1, flat)
        o.rotation_euler = (R(90), 0, 0)  # local XY plane -> world XZ (local y -> world z)
        o.location = Vector(attach) - Vector((R_ * math.cos(R(a0)), 0, R_ * math.sin(R(a0))))
        return self._done(o, c, node, glow, bevel=0, sub=0)

    def ring(self, c, loc, R_, r, rot=(90, 0, 0), node="body", glow=False):
        bpy.ops.mesh.primitive_torus_add(major_radius=R_, minor_radius=r, major_segments=32 if self.st.smooth else 8,
                                         minor_segments=8 if self.st.smooth else 4, location=loc, rotation=[R(x) for x in rot])
        return self._done(bpy.context.active_object, c, node, glow, bevel=0, sub=0)

    def eyes(self, x, y, z, r, node="body", round_head=True):
        """Dot eyes for cel and facet (upstairs' rule: dark ink, no whites); big eyes with a highlight for vinyl."""
        if self.st.eyes == "facet" and round_head:  # a faceted head's front sits inside the sphere it stands for (head centred on y = 0)
            y *= 0.88
        for s in (-1, 1):
            if self.st.eyes == "big":
                self.ball(WHITE, (s * x, y, z), (r * 1.35, r * 0.6, r * 1.6), node=node)
                self.ball(INK, (s * x, y - r * 0.45, z - r * 0.15), (r * 0.95, r * 0.45, r * 1.15), node=node)
                self.ball(WHITE, (s * x + r * 0.35, y - r * 0.85, z + r * 0.4), r * 0.3, node=node)
            else:
                self.ball(INK, (s * x, y, z), (r * 0.7, r * 0.5, r), node=node)

    def pivot(self, node, at):
        self.pivots[node] = at

    # -- checks and build
    def check_contact(self, tol=0.004):
        dg = bpy.context.evaluated_depsgraph_get()
        trees = [BVHTree.FromObject(o, dg) for o, _ in self.parts]
        boxes = []
        for o, _ in self.parts:
            vs = [v.co.copy() for v in o.data.vertices]
            boxes.append(([min(v[i] for v in vs) for i in range(3)], [max(v[i] for v in vs) for i in range(3)], vs))
        parent = list(range(len(self.parts)))

        def find(i):
            while parent[i] != i:
                parent[i] = parent[parent[i]]; i = parent[i]
            return i
        for i in range(len(self.parts)):
            for j in range(i + 1, len(self.parts)):
                (a0, a1, av), (b0, b1, bv) = boxes[i], boxes[j]
                if any(a0[k] > b1[k] + tol or b0[k] > a1[k] + tol for k in range(3)):
                    continue
                touch = bool(trees[i].overlap(trees[j]))
                if not touch:
                    small, big = (av, trees[j]) if len(av) <= len(bv) else (bv, trees[i])
                    touch = any(big.find_nearest(v, tol)[0] is not None for v in small)
                if touch:
                    parent[find(i)] = find(j)
        groups = {}
        for i, (_, label) in enumerate(self.parts):
            groups.setdefault(find(i), []).append(label)
        if len(groups) > 1:
            main = max(groups.values(), key=len)
            loose = [l for g in groups.values() if g is not main for l in g]
            FAILURES.append(f"CONTACT {self.id}: {len(groups)} pieces; loose: " + "; ".join(loose))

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
            piv = self.pivots.get(node.removesuffix("_glow"))
            if piv:
                scene.cursor.location = piv
                bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
            o.parent = root
        for node in self.nodes:
            if node.endswith("_glow") and node != "glow":
                g, base = bpy.data.objects[f"{self.id}_{node}"], bpy.data.objects[f"{self.id}_{node[:-5]}"]
                mw = g.matrix_world.copy(); g.parent = base; g.matrix_world = mw
        scene.cursor.location = (0, 0, 0)
        return root


FAILURES = []

# ---------------------------------------------------------------- the anatomy (front is -Y, feet on z = 0)
# Each character is designed around one silhouette and one focal detail; every joint is a limb() or an overlap.


def reaper(st):
    m = Model("reaper", st)
    hk, bk, lk = st.hk, st.bk, st.lk
    h = 1.25 * bk  # robe height
    m.cyl(ROBE, (0, 0, h / 2), 0.42 if st is not VINYL else 0.36, h, r2=0.15 if st is not VINYL else 0.24)  # a tall triangle
    hr = 0.25 * hk
    hz = h + hr * 0.62
    m.ball(ROBE, (0, 0.02, hz), (hr, hr, hr * 1.08))  # hood
    m.ball(HOLLOW, (0, -hr * 0.5, hz - 0.01), (hr * 0.64, hr * 0.55, hr * 0.74))  # nothing inside the hood
    for s in (-1, 1):
        m.ball(YELLOW, (s * hr * 0.26, -hr * 1.0, hz + hr * 0.05), (hr * 0.1, hr * 0.06, hr * 0.12), glow=True)
    m.cyl(INK, (0, 0.02, hz + hr * 0.86), hr * 0.86, 0.1)  # the chauffeur's cap
    m.box(INK, (0, -hr * 0.7, hz + hr * 0.78), (hr * 1.3, hr * 0.8, 0.03))  # its peak
    m.box(AMBER, (0, -hr * 0.84, hz + hr * 0.9), (hr * 0.35, hr * 0.12, hr * 0.2))  # badge
    # arms: the right one holds the scythe out to the side, the left hangs in front
    sh = h * 0.86
    hand_r = (0.58, -0.2, h * 0.62)
    m.limb(ROBE, (0.2, -0.02, sh), hand_r, 0.08 * lk, 0.11 * lk)
    m.ball(BONE, (hand_r[0] + 0.02, hand_r[1] - 0.04, hand_r[2] - 0.02), 0.065 * lk)
    hand_l = (-0.26, -0.3, h * 0.52)
    m.limb(ROBE, (-0.2, -0.02, sh), hand_l, 0.08 * lk, 0.11 * lk)
    m.ball(BONE, (hand_l[0], hand_l[1] - 0.05, hand_l[2] - 0.03), 0.065 * lk)
    # the scythe: the focal detail, taller than its owner, the blade sweeping back over the head
    x, y = hand_r[0] + 0.02, hand_r[1] - 0.04
    top = (x, y, hz + hr + 0.55)
    m.limb(WOOD, (x, y, 0.06), top, 0.035 * max(1, lk * 0.8), node="scythe")
    m.arc(STEEL, top, 0.42, 0.06, 90, 200, flat=0.3, node="scythe")
    m.pivot("scythe", hand_r)
    return m


def nan(st):
    m = Model("nan", st)
    hk, bk, lk = st.hk, st.bk, st.lk
    dh = 0.8 * bk
    m.cyl(VIOLET, (0, 0, dh / 2), 0.4 if st is not VINYL else 0.34, dh, r2=0.18 if st is not VINYL else 0.24)  # a bell
    m.ball(VIOLET, (0, 0, dh), (0.2 if st is not VINYL else 0.24, 0.17, 0.14))
    m.ring(CREAM, (0, 0, dh + 0.04), 0.16 if st is not VINYL else 0.19, 0.05, rot=(0, 0, 0))  # a lace collar
    for s in (-1, 1):
        m.ball(PINK, (s * 0.11, -0.12, 0.04), (0.08, 0.11, 0.06))  # slippers
    hr = 0.24 * hk
    hz = dh + 0.05 + hr * 0.88
    m.ball(SKIN, (0, 0, hz), hr)
    m.ball(HAIR, (0, 0.05, hz + hr * 0.45), (hr * 1.06, hr * 1.02, hr * 0.8))  # a white perm
    m.ball(HAIR, (0, 0.06, hz + hr * 1.22), hr * 0.5)  # the bun: her silhouette
    m.eyes(hr * 0.33, -hr * 0.93, hz, hr * 0.11)
    for s in (-1, 1):  # glasses
        m.ring(INK, (s * hr * 0.33, -hr * 0.96, hz), hr * 0.27, 0.016 * max(1, hk * 0.8))
        m.ball(BLUSH, (s * hr * 0.55, -hr * 0.74, hz - hr * 0.35), (hr * 0.14, hr * 0.06, hr * 0.1))
    m.limb(INK, (-hr * 0.08, -hr * 1.0, hz), (hr * 0.08, -hr * 1.0, hz), 0.012, caps=False)
    # arms forward, hands together over the knitting (the focal detail: needles, a swatch, the yarn to the ball)
    hy, hzk = -0.32, dh * 0.72
    for s in (-1, 1):
        m.limb(VIOLET, (s * 0.19, -0.02, dh * 0.96), (s * 0.1, hy, hzk), 0.06 * lk, node="knit")
        m.ball(SKIN, (s * 0.1, hy - 0.02, hzk), 0.055 * lk, node="knit")
    m.box(PINK, (0, hy - 0.03, hzk - 0.05), (0.2, 0.04, 0.16), node="knit")
    m.limb(STEEL, (-0.1, hy - 0.03, hzk), (0.15, hy - 0.08, hzk + 0.2), 0.024, node="knit")
    m.limb(STEEL, (0.1, hy - 0.03, hzk), (-0.15, hy - 0.08, hzk + 0.2), 0.024, node="knit")
    m.pivot("knit", (0, -0.02, dh * 0.96))
    ball = (0.33, -0.24, 0.12)  # the yarn ball rests against her hem, so it reads as part of her, not a stray blob
    m.ball(PINK, ball, 0.12)
    m.limb(PINK, (0.02, hy - 0.04, hzk - 0.12), (ball[0] - 0.04, ball[1] - 0.04, ball[2] + 0.1), 0.014, caps=True)
    return m


def bot(st):
    m = Model("bot", st)
    hk, bk, lk = st.hk, st.bk, st.lk
    hip = 0.4 * bk
    for s in (-1, 1):
        m.limb(BOTDARK, (s * 0.12, 0, hip + 0.02), (s * 0.13, -0.02, 0.1), 0.06 * lk)
        m.box(BOTDARK, (s * 0.13, -0.06, 0.06), (0.17 * lk, 0.26 * lk, 0.12))
    bh = 0.42 * bk
    bz = hip + bh / 2
    m.box(BOT, (0, 0, bz), (0.5, 0.36, bh))
    m.box(BOTDARK, (0, -0.17, bz), (0.34, 0.04, bh * 0.55))
    for i, c in enumerate((GREEN, YELLOW, RED)):
        m.ball(c, ((i - 1) * 0.09, -0.195, bz), 0.03, glow=True)
    m.cyl(BOTDARK, (0, 0, hip + bh + 0.04), 0.07, 0.12)  # neck
    hw, hd, hh = 0.6 * hk, 0.46 * hk, 0.44 * hk  # a big square head: its silhouette
    hz = hip + bh + 0.08 + hh / 2
    m.box(BOT, (0, 0, hz), (hw, hd, hh))
    m.box(INK, (0, -hd / 2, hz), (hw * 0.8, 0.04, hh * 0.62))  # the screen face
    for s in (-1, 1):
        m.box(GREEN, (s * hw * 0.18, -hd / 2 - 0.022, hz + hh * 0.04), (hw * 0.12, 0.02, hh * 0.2), glow=True)
    for s in (-1, 1):  # ear bolts
        m.cyl(BOTDARK, (s * hw / 2, 0, hz), 0.06, 0.08, rot=(0, 90, 0))
    m.limb(BOTDARK, (0, 0, hz + hh / 2 - 0.02), (0, 0, hz + hh / 2 + 0.24), 0.02)
    m.ball(RED, (0, 0, hz + hh / 2 + 0.28), 0.06, glow=True)
    for s in (-1, 1):
        sh = (s * 0.27, 0, hip + bh - 0.06)
        hand = (s * 0.36, -0.06, hip + 0.04)
        m.limb(BOTDARK, sh, hand, 0.045 * lk, node="arms")
        m.ball(BOT, hand, 0.08 * lk, node="arms")
    m.pivot("arms", (0, 0, hip + bh - 0.06))
    return m


def cow(st):
    m = Model("cow", st)
    hk, bk, lk = st.hk, st.bk, st.lk
    leg = 0.42 * bk
    bw, bl, bh = 0.56, 1.0 if st is not VINYL else 0.8, 0.5
    bz = leg + bh / 2
    if st is VINYL:
        m.ball(CREAM, (0, 0.05, bz), (bw / 2 + 0.04, bl / 2 + 0.04, bh / 2 + 0.06))
    else:
        m.box(CREAM, (0, 0.05, bz), (bw, bl, bh), bevel=0.12 if st.smooth else 0)
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = (sx * 0.17, 0.05 + sy * bl * 0.33, leg + 0.06)
            m.limb(CREAM, p, (p[0], p[1], 0.1), 0.075 * lk)
            m.cyl(INK, (p[0], p[1], 0.05), 0.085 * lk, 0.1)
    # spots on the flanks and back (each sits half inside the body)
    for x, y, z, sy, sz in ((bw / 2, -0.1, bz + 0.05, 0.2, 0.16), (bw / 2, 0.28, bz - 0.05, 0.14, 0.12), (-bw / 2, 0.12, bz + 0.02, 0.22, 0.17), (0, -0.05, bz + bh / 2, 0.18, 0.06)):
        m.ball(INK, (x, y, z), (0.05 if x else 0.2, sy, sz))
    m.ball(BLUSH, (0, 0.18, leg + 0.03), (0.12, 0.12, 0.08))  # udder
    hs = 0.42 * hk
    hy, hz = 0.05 - bl / 2 - hs * 0.32, bz + bh * 0.42
    m.box(CREAM, (0, hy, hz), (hs * 0.95, hs, hs * 0.95), node="head", bevel=0.1 * hk if st.smooth else 0)
    m.box(BLUSH, (0, hy - hs * 0.5, hz - hs * 0.22), (hs * 0.9, hs * 0.36, hs * 0.48), node="head", bevel=0.08 * hk if st.smooth else 0)
    for s in (-1, 1):
        m.ball(INK, (s * hs * 0.18, hy - hs * 0.68, hz - hs * 0.2), (hs * 0.06, hs * 0.03, hs * 0.08), node="head")
        m.limb(BONE, (s * hs * 0.32, hy, hz + hs * 0.42), (s * hs * 0.72, hy - 0.02, hz + hs * 0.78), 0.05 * hk, 0.015, node="head")
        m.box(INK, (s * hs * 0.52, hy + 0.02, hz + hs * 0.22), (hs * 0.26, hs * 0.12, hs * 0.16), node="head")  # ears
    m.eyes(hs * 0.24, hy - hs * 0.5, hz + hs * 0.14, hs * 0.07, node="head", round_head=False)
    m.pivot("head", (0, hy + hs * 0.4, hz))
    # the tail, with a tuft
    t0, t1 = (0, 0.05 + bl / 2 - 0.02, bz + bh * 0.3), (0, 0.05 + bl / 2 + 0.12, bz - bh * 0.45)
    m.limb(CREAM, t0, t1, 0.025, node="tail")
    m.ball(INK, (t1[0], t1[1], t1[2] - 0.04), (0.06, 0.06, 0.08), node="tail")
    m.pivot("tail", t0)
    return m


CAST = [reaper, nan, bot, cow]

# ---------------------------------------------------------------- derived styles: voxels and the die-cut card


def joined_copy(root, name):
    """One mesh copy of a model (all nodes, transforms applied), coloured like the original."""
    objs = []
    for c in root.children_recursive:
        if c.type == "MESH":
            o = c.copy(); o.data = c.data.copy(); scene.collection.objects.link(o)
            o.parent = None; o.matrix_world = c.matrix_world.copy(); objs.append(o)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    o = bpy.context.active_object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    o.name = name
    return o


def recolour_from(target, source):
    """Each face of `target` takes the colour of the nearest face of `source`."""
    dg = bpy.context.evaluated_depsgraph_get()
    tree = BVHTree.FromObject(source, dg)
    sc = source.data.color_attributes["Col"]
    face_col = [tuple(sc.data[p.loop_start].color_srgb) for p in source.data.polygons]
    tc = target.data.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
    for p in target.data.polygons:
        _, _, idx, _ = tree.find_nearest(p.center)
        col = face_col[idx]
        for li in p.loop_indices:
            tc.data[li].color_srgb = col
    target.data.color_attributes.active_color = tc


def voxel_of(cel_root, mid):
    src = joined_copy(cel_root, f"src-{mid}")
    o = src.copy(); o.data = src.data.copy(); scene.collection.objects.link(o)
    for a in list(o.data.color_attributes):
        o.data.color_attributes.remove(a)
    h = max(v.co.z for v in o.data.vertices)
    # puff the model out by half a cube first, so a part thinner than a cube (the blade, the needles) still fills one
    for v in o.data.vertices:
        v.co += v.normal * (h / 36) * 0.5
    mod = o.modifiers.new("Vox", "REMESH")
    mod.mode, mod.use_remove_disconnected = "BLOCKS", False
    # Remesh's grid is 2^depth cells across the largest side (times 1/scale): aim for ~36 cubes of height
    size = max(o.dimensions)
    mod.octree_depth = 6
    mod.scale = min(0.99, (2 ** 6) / 36 * h / size / 1.0) if h < size else 0.56
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier="Vox")
    bpy.ops.object.shade_flat()
    recolour_from(o, src)
    bpy.data.objects.remove(src)
    o.data.materials.clear(); o.data.materials.append(MAT)
    root = bpy.data.objects.new(f"voxel-{mid}", None); scene.collection.objects.link(root)
    o.name = o.data.name = f"voxel-{mid}_body"; o.parent = root
    return root


def cutout_of(cel_root, mid):
    o = joined_copy(cel_root, f"cutout-{mid}_body")
    if mid == "cow":  # a standee shows its best side: a cow's is its profile (head to the left, as seen from the front)
        from mathutils import Matrix
        o.data.transform(Matrix.Rotation(R(-90), 4, "Z"))
    ys = [v.co.y for v in o.data.vertices]
    cy = (min(ys) + max(ys)) / 2
    for v in o.data.vertices:  # pressed flat: 12% of its depth, front kept in front
        v.co.y = cy + (v.co.y - cy) * 0.12
    for p in o.data.polygons:
        p.use_smooth = False
    o.data.materials.clear(); o.data.materials.append(MAT)
    xs = [v.co.x for v in o.data.vertices]
    m = Model(mid, Style("cutout", False, 8, 0.0, 0))
    m.box(WOOD, ((min(xs) + max(xs)) / 2, cy + 0.02, 0.025), (max(0.5, (max(xs) - min(xs)) * 0.6), 0.34, 0.05))  # the stand
    stand = m.parts[0][0]
    bpy.ops.object.select_all(action="DESELECT"); stand.select_set(True); o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.join()
    root = bpy.data.objects.new(f"cutout-{mid}", None); scene.collection.objects.link(root)
    o.name = o.data.name = f"cutout-{mid}_body"; o.parent = root
    return root


# ---------------------------------------------------------------- build everything
roots = {}
for st in (CEL, FACET, VINYL):
    for fn in CAST:
        roots[f"{st.id}-{fn.__name__}"] = fn(st).build()
if FAILURES:
    raise SystemExit("\n".join(FAILURES))
for fn in CAST:
    mid = fn.__name__
    roots[f"voxel-{mid}"] = voxel_of(roots[f"cel-{mid}"], mid)
    roots[f"cutout-{mid}"] = cutout_of(roots[f"cel-{mid}"], mid)
STYLES = ["cel", "facet", "vinyl", "voxel", "cutout"]
NAMES = [fn.__name__ for fn in CAST]

bpy.ops.object.select_all(action="DESELECT")
for r in roots.values():
    r.select_set(True)
    for c in r.children_recursive:
        c.select_set(True)
glb = os.path.join(OUT, "styles.glb")
bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_apply=True, export_vertex_color="ACTIVE",
                          export_lights=False, export_cameras=False, export_animations=False)
tris = {k: sum(len(p.vertices) - 2 for c in r.children_recursive if c.type == "MESH" for p in c.data.polygons) for k, r in roots.items()}
print(f"EXPORTED {glb} {os.path.getsize(glb)} bytes")


def visible_only(keys):
    for k, r in roots.items():
        on = k in keys
        r.hide_render = not on
        for c in r.children_recursive:
            c.hide_render = not on


def place_row(keys, spacing):
    for i, k in enumerate(keys):
        roots[k].location = ((i - (len(keys) - 1) / 2) * spacing, 0, 0)


# ---------------------------------------------------------------- silhouettes: one piece each, and how alike they are
def render_alpha(path, res, cam):
    scene.camera = cam
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.render.film_transparent = True
    scene.display.shading.light, scene.display.shading.color_type = "FLAT", "SINGLE"
    scene.display.shading.single_color = (0, 0, 0)
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    img = bpy.data.images.load(path)
    w, h = img.size
    px = list(img.pixels)
    bpy.data.images.remove(img)
    return w, h, [[px[(y * w + x) * 4 + 3] > 0.5 for x in range(w)] for y in range(h)]


def pieces(mask):
    h, w = len(mask), len(mask[0])
    seen = [[False] * w for _ in range(h)]
    n = 0
    for y in range(h):
        for x in range(w):
            if mask[y][x] and not seen[y][x]:
                n += 1
                stack = [(y, x)]; seen[y][x] = True
                while stack:
                    cy, cx = stack.pop()
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < h and 0 <= nx < w and mask[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True; stack.append((ny, nx))
    return n


def norm(mask, n=48):
    """The silhouette cropped to its bounding box and resampled to n x n, for comparing shapes."""
    ys = [y for y, row in enumerate(mask) if any(row)]
    xs = [x for x in range(len(mask[0])) if any(row[x] for row in mask)]
    y0, y1, x0, x1 = min(ys), max(ys) + 1, min(xs), max(xs) + 1
    side = max(y1 - y0, x1 - x0)
    cy, cx = (y0 + y1) / 2, (x0 + x1) / 2
    return [[mask[int(cy - side / 2 + (j + 0.5) * side / n)][int(cx - side / 2 + (i + 0.5) * side / n)]
             if 0 <= int(cy - side / 2 + (j + 0.5) * side / n) < len(mask) and 0 <= int(cx - side / 2 + (i + 0.5) * side / n) < len(mask[0]) else False
             for i in range(n)] for j in range(n)]


def iou(a, b):
    inter = sum(1 for ra, rb in zip(a, b) for x, y in zip(ra, rb) if x and y)
    union = sum(1 for ra, rb in zip(a, b) for x, y in zip(ra, rb) if x or y)
    return inter / union


cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM"))
scene.collection.objects.link(cam)
cam.data.type = "ORTHO"
report = {"styles": {}, "tris": tris}
SIL_FAIL = []
for sid in STYLES:
    views = {}
    # a standee is a card: only its front is meant to be seen, so its side views are not checked
    for view, rot in ((("front", 0),) if sid == "cutout" else (("front", 0), ("side", 90), ("three-quarter", 35))):
        masks = {}
        for mid in NAMES:
            k = f"{sid}-{mid}"
            visible_only({k})
            r = roots[k]
            r.location = (0, 0, 0)
            r.rotation_euler = (0, 0, R(rot))
            cam.data.ortho_scale = 3.2
            cam.location, cam.rotation_euler = (0, -10, 1.15), (R(90), 0, 0)
            path = os.path.join(OUT, f"_sil-{k}-{view}.png")
            w, h, mask = render_alpha(path, (160, 160), cam)
            os.remove(path)
            n = pieces(mask)
            masks[mid] = mask
            views.setdefault("pieces", {})[f"{mid} {view}"] = n
            if n != 1:
                SIL_FAIL.append(f"SILHOUETTE {k} {view}: {n} pieces")
            r.rotation_euler = (0, 0, 0)
        normed = {mid: norm(mk) for mid, mk in masks.items()}
        pairs = {f"{a}/{b}": round(iou(normed[a], normed[b]), 2) for i, a in enumerate(NAMES) for b in NAMES[i + 1:]}
        views.setdefault("alike", {})[view] = pairs
    report["styles"][sid] = views
with open(os.path.join(OUT, "silhouettes.json"), "w") as f:
    json.dump(report, f, indent=1)
print("SILHOUETTES", json.dumps({s: v["pieces"] for s, v in report["styles"].items()})[:400])
if SIL_FAIL:
    raise SystemExit("\n".join(SIL_FAIL))

# ---------------------------------------------------------------- the silhouette strips (black on white, front view)
for sid in STYLES:
    keys = [f"{sid}-{mid}" for mid in NAMES]
    visible_only(set(keys)); place_row(keys, 1.9)
    cam.data.ortho_scale = 8.0
    cam.location, cam.rotation_euler = (0, -10, 1.15), (R(90), 0, 0)
    path = os.path.join(OUT, f"sil-{sid}.png")
    render_alpha(path, (1000, 400), cam)
    print("RENDERED", path)

# ---------------------------------------------------------------- beauty renders, one per style


def set_style_materials(sid):
    nt = MAT.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = {"vinyl": 0.38, "cel": 0.9, "facet": 0.85, "voxel": 0.8, "cutout": 0.9}[sid]
    bsdf.inputs["Coat Weight"].default_value = 0.35 if sid == "vinyl" else 0.0
    # cel: light in three flat tones (Shader to RGB -> a constant ramp), times the vertex colour, emitted
    out = nt.nodes["Material Output"]
    for n in [n for n in nt.nodes if n.name.startswith("CEL-")]:
        nt.nodes.remove(n)
    if sid == "cel":
        diff = nt.nodes.new("ShaderNodeBsdfDiffuse"); diff.name = "CEL-diff"
        s2r = nt.nodes.new("ShaderNodeShaderToRGB"); s2r.name = "CEL-s2r"
        ramp = nt.nodes.new("ShaderNodeValToRGB"); ramp.name = "CEL-ramp"
        ramp.color_ramp.interpolation = "CONSTANT"
        e = ramp.color_ramp.elements
        e[0].position, e[0].color = 0.0, (0.42, 0.4, 0.5, 1)
        e[1].position, e[1].color = 0.12, (0.72, 0.7, 0.76, 1)
        e3 = e.new(0.45); e3.color = (1, 1, 1, 1)
        mul = nt.nodes.new("ShaderNodeMix"); mul.name = "CEL-mul"; mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
        mul.inputs["Factor"].default_value = 1.0
        em = nt.nodes.new("ShaderNodeEmission"); em.name = "CEL-em"
        ca = [n for n in nt.nodes if n.type == "VERTEX_COLOR"][0]
        nt.links.new(diff.outputs[0], s2r.inputs[0]); nt.links.new(s2r.outputs["Color"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], mul.inputs["A"]); nt.links.new(ca.outputs["Color"], mul.inputs["B"])
        nt.links.new(mul.outputs["Result"], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])
    else:
        nt.links.new(bsdf.outputs[0], out.inputs["Surface"])


RIM = bpy.data.materials.new("RIM"); RIM.use_nodes = True; RIM.use_backface_culling = True
RIM.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.02, 0.015, 0.03, 1)
RIM.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 1.0


def outline(keys, color, width):
    """The inverted-hull outline (what three.js does with a back-face shell): a Solidify flipped outward."""
    RIM.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*color, 1)
    RIM.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (*color, 1)
    RIM.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 1.0
    for k in keys:
        for c in roots[k].children_recursive:
            if c.type != "MESH" or "glow" in c.name:
                continue
            if "RIM" not in [m.name for m in c.data.materials if m]:
                c.data.materials.append(RIM)
            s = c.modifiers.new("Outline", "SOLIDIFY")
            s.thickness, s.offset, s.use_flip_normals, s.use_rim = -width, 1.0, True, False
            s.material_offset = len(c.data.materials) - 1


def no_outline(keys):
    for k in keys:
        for c in roots[k].children_recursive:
            if c.type == "MESH" and "Outline" in c.modifiers:
                c.modifiers.remove(c.modifiers["Outline"])


floor = bpy.data.objects.new("FLOOR", bpy.data.meshes.new("FLOOR"))
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=12); bm.to_mesh(floor.data); bm.free()
scene.collection.objects.link(floor)
fm = bpy.data.materials.new("FLOORM"); fm.use_nodes = True
fm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.09, 0.05, 0.06, 1)
floor.data.materials.append(fm)
for name, energy, color, rot in (("SUN", 3.4, (1, 0.94, 0.86), (50, 0, -40)), ("FILL", 1.0, (0.6, 0.66, 1.0), (60, 0, 150))):
    l = bpy.data.objects.new(name, bpy.data.lights.new(name, "SUN"))
    l.data.energy, l.data.color, l.rotation_euler = energy, color, [R(x) for x in rot]
    scene.collection.objects.link(l)
scene.world = bpy.data.worlds.new("W"); scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.035, 0.028, 0.045, 1)
for sid in STYLES:
    keys = [f"{sid}-{mid}" for mid in NAMES]
    visible_only(set(keys)); place_row(keys, 1.9)
    for k in keys:
        roots[k].rotation_euler = (0, 0, R(-22))
    set_style_materials(sid)
    if sid == "cel":
        outline(keys, (0.02, 0.015, 0.03), 0.018)
    if sid == "cutout":
        outline(keys, (1, 1, 1), 0.03)
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.film_transparent = False
    cam.data.ortho_scale = 8.2
    cam.location, cam.rotation_euler = (0, -12, 4.6), (R(72), 0, 0)
    scene.camera = cam
    scene.render.resolution_x, scene.render.resolution_y = 1400, 560
    scene.render.filepath = os.path.join(OUT, f"style-{sid}.png")
    bpy.ops.render.render(write_still=True)
    print("RENDERED", scene.render.filepath)
    no_outline(keys)
    for k in keys:
        roots[k].rotation_euler = (0, 0, 0)
print("DONE", len(roots), "models", json.dumps(tris))
