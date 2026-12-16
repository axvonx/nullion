"""The profile-first character kit (round 6). A design language is a script that imports this and calls run().

Why (owner, 2026-12-15): round 5's models were generic because they were assembled from stock primitives (a cone,
a ball on top). Here every form starts as a drawn 2D shape, the way a designer thumbnails a silhouette and draws a
turnaround before modelling:

    lathe(profile)            a turned body: a list of (radius, height) points revolved around the vertical axis,
                              like a kokeshi doll or a chess piece. Few sides (low poly), optional oval section.
    slab(outline, depth)      a flat cut-out shape given thickness: scythe blades, ears, cap peaks, feet.
    carve(front, side)        a block carved from two drawings: the front outline extruded front-to-back,
                              intersected with the side outline extruded left-to-right (how a woodcarver blocks
                              a figure). Gives planar, low-poly forms whose silhouettes are exactly the drawings.
    tube(points, radii)       a tapering limb along a path: arms, tails, shafts, antennae, yarn.
    stick(c, at, dir, ...)    a detail (eye, button, spot) dropped onto the surface by a ray, slightly sunk in.
    box / ball                kept for small details only.

Polygons: rounded(points, n) rounds a polyline's corners (Chaikin), so curves are designed, not tessellated.
Low poly: every builder takes `sides` (default 8). The same mesh is shown smooth (rounded cel) or flat (faceted).

Checks (structure before polish), all failing the run with SystemExit:
- contact: every part touches the rest of its character;
- silhouette: front, side and three-quarter silhouettes are one piece each.
Also measured: how alike the cast's silhouettes are (IoU) and triangle counts.

Outputs in <out>/<lang>/: models.glb (roots <lang>-<id>, nodes <lang>-<id>_<node>), beauty.png (cel + outline),
turnaround.png (front, three-quarter, side, back per character), sil.png (front silhouettes), squint.png (each
character rendered 32 px tall and enlarged: the read at a glance), report.json.

Run a language: Blender -b --factory-startup --python lang_<x>.py -- <out_dir>
"""
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

R = math.radians

# ---------------------------------------------------------------- palette (the Void's)
INK, BONE, CREAM, WHITE = "#14111a", "#efe6cc", "#f0ebde", "#ffffff"
ROBE, HOLLOW, STEEL = "#3a2c4a", "#050307", "#b9c0cc"
SKIN, BLUSH, HAIR = "#e8c4a8", "#ef9aa3", "#f2f0ea"
AMBER, RED, GREEN, BLUE, VIOLET, PINK, YELLOW = "#ffb000", "#ff5f7a", "#7ee0a1", "#8fb7ff", "#9a6bd0", "#ff8fc8", "#ffe25a"
WOOD, BOT, BOTDARK = "#7a4a2a", "#9aa6b8", "#3a4150"


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def rounded(pts, n=2, closed=True):
    """Chaikin corner-cutting: n passes. Keeps the drawn shape, rounds its corners. Endpoints kept when open."""
    pts = [tuple(p) for p in pts]
    for _ in range(n):
        out = [] if closed else [pts[0]]
        rng = range(len(pts)) if closed else range(len(pts) - 1)
        for i in rng:
            a, b = pts[i], pts[(i + 1) % len(pts)]
            out.append(tuple(a[k] * 0.75 + b[k] * 0.25 for k in range(len(a))))
            out.append(tuple(a[k] * 0.25 + b[k] * 0.75 for k in range(len(a))))
        if not closed:
            out.append(pts[-1])
        pts = out
    return pts


def mirror_x(half):
    """A symmetric outline from its right half, drawn top to bottom with x >= 0: returns the closed outline."""
    return list(half) + [(-x, z) for x, z in reversed(half) if x > 1e-6]


# ---------------------------------------------------------------- scene and materials
def _place(o, loc, rot, about=None, scale=None):
    """Put a part at loc with rotation rot (degrees). With about=(x, y, z) the rotation turns the placed part
    around that point (a hinge, a hand) instead of around the part's own origin."""
    from mathutils import Euler, Matrix
    e = Euler([R(x) for x in rot])
    S = Matrix.Diagonal((*(scale or (1, 1, 1)), 1.0))
    if about is None:
        o.matrix_world = Matrix.Translation(Vector(loc)) @ e.to_matrix().to_4x4() @ S
    else:
        a = Vector(about)
        o.matrix_world = Matrix.Translation(a) @ e.to_matrix().to_4x4() @ Matrix.Translation(Vector(loc) - a) @ S


def _reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    m = bpy.data.materials.new("MAT-vc"); m.use_nodes = True
    nt = m.node_tree
    ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "Col"
    nt.links.new(ca.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])
    nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9
    g = bpy.data.materials.new("MAT-glow"); g.use_nodes = True
    nt = g.node_tree
    ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "Col"
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 2.0
    nt.links.new(ca.outputs["Color"], em.inputs["Color"]); nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return s, m, g


# ---------------------------------------------------------------- the model
class Model:
    """Parts per node, checked for contact, joined per node under an Empty named <lang>-<id>."""

    def __init__(self, lang, mid, sides=8, flat=False):
        self.lang, self.mid, self.id = lang, mid, f"{lang}-{mid}"
        self.sides, self.flat = sides, flat
        self.nodes, self.parts, self.pivots = {}, [], {}

    # -- finishing a part
    def _obj(self, bm, name):
        me = bpy.data.meshes.new(name)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(o)
        return o

    def _done(self, o, c, node, glow=False, smooth=None, bevel=0.0):
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        if bevel:
            b = o.modifiers.new("Bevel", "BEVEL")
            b.width, b.segments, b.limit_method, b.angle_limit = bevel, 1, "ANGLE", R(40)
            bpy.ops.object.convert(target="MESH")
        if (not self.flat) if smooth is None else smooth:
            bpy.ops.object.shade_smooth_by_angle(angle=R(50))
        else:
            bpy.ops.object.shade_flat()
        a = o.data.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
        r, g, b_ = hex_rgb(c)
        a.data.foreach_set("color_srgb", [r, g, b_, 1.0] * len(a.data))
        o.data.color_attributes.active_color = a
        o.data.materials.append(bpy.data.materials["MAT-glow" if glow else "MAT-vc"])
        key = ("glow" if node == "body" else node + "_glow") if glow else node
        self.nodes.setdefault(key, []).append(o)
        vs = o.data.vertices
        ctr = [sum(v.co[i] for v in vs) / len(vs) for i in range(3)]
        self.parts.append((o, f"{c} {o.name} at ({ctr[0]:.2f}, {ctr[1]:.2f}, {ctr[2]:.2f}) in {node}"))
        return o

    @staticmethod
    def _rings(bm, rings, cap0=True, cap1=True):
        vr = [[bm.verts.new(p) for p in ring] for ring in rings]
        n = len(rings[0])
        for a, b in zip(vr, vr[1:]):
            for k in range(n):
                q = (a[k], a[(k + 1) % n], b[(k + 1) % n], b[k])
                if len({id(v) for v in q}) == 4:
                    bm.faces.new(q)
        if cap0:
            bm.faces.new(list(reversed(vr[0])))
        if cap1:
            bm.faces.new(vr[-1])

    # -- builders
    def lathe(self, c, profile, loc=(0, 0, 0), sides=None, oval=(1.0, 1.0), node="body", glow=False, smooth=None,
              rot=(0, 0, 0), name="lathe", twist=0.0, about=None):
        """profile: [(radius, z), ...] bottom to top. A radius of 0 at an end makes a point (no cap needed)."""
        n = sides or self.sides
        bm = bmesh.new()
        rings = []
        for r, z in profile:
            r = max(r, 1e-4)
            rings.append([Vector((math.cos(2 * math.pi * k / n + R(twist)) * r * oval[0],
                                  math.sin(2 * math.pi * k / n + R(twist)) * r * oval[1], z)) for k in range(n)])
        self._rings(bm, rings, cap0=profile[0][0] > 1e-3, cap1=profile[-1][0] > 1e-3)
        o = self._obj(bm, f"{self.id}-{name}")
        _place(o, loc, rot, about)
        return self._done(o, c, node, glow, smooth)

    def _prism(self, outline, depth, axis, name):
        """A raw (unfinished) prism: a closed 2D outline extruded `depth` along y (axis "y": outline is (x, z)) or
        along x (axis "x": outline is (y, z))."""
        bm = bmesh.new()
        if axis == "y":
            f = [bm.verts.new((u, -depth / 2, z)) for u, z in outline]
            b = [bm.verts.new((u, depth / 2, z)) for u, z in outline]
        else:
            f = [bm.verts.new((-depth / 2, u, z)) for u, z in outline]
            b = [bm.verts.new((depth / 2, u, z)) for u, z in outline]
        bm.faces.new(f); bm.faces.new(list(reversed(b)))
        n = len(outline)
        for k in range(n):
            bm.faces.new((f[k], b[k], b[(k + 1) % n], f[(k + 1) % n]))
        return self._obj(bm, name)

    def slab(self, c, outline, depth, loc=(0, 0, 0), rot=(0, 0, 0), node="body", glow=False, smooth=False, bevel=0.0,
             name="slab", about=None):
        """outline: closed [(x, z), ...] drawn in the front plane; given `depth` front to back (along y)."""
        o = self._prism(outline, depth, "y", f"{self.id}-{name}")
        _place(o, loc, rot, about)
        return self._done(o, c, node, glow, smooth, bevel)

    def carve(self, c, front, side, loc=(0, 0, 0), rot=(0, 0, 0), node="body", glow=False, smooth=None, bevel=0.0,
              name="carve", about=None):
        """front: closed [(x, z)] outline seen from the front; side: closed [(y, z)] outline seen from the right
        (y < 0 is the front). The block is their intersection."""
        big = 2 * max(abs(v) for p in list(front) + list(side) for v in p) + 1
        a = self._prism(front, big, "y", f"{self.id}-{name}")
        bo = self._prism(side, big, "x", f"{self.id}-{name}-cut")
        m = a.modifiers.new("Carve", "BOOLEAN"); m.operation, m.solver, m.object = "INTERSECT", "EXACT", bo
        bpy.ops.object.select_all(action="DESELECT"); a.select_set(True); bpy.context.view_layer.objects.active = a
        bpy.ops.object.modifier_apply(modifier="Carve")
        bpy.data.objects.remove(bo)
        a.data.materials.clear()  # the boolean leaves an empty material slot behind
        for poly in a.data.polygons:
            poly.material_index = 0
        if not len(a.data.polygons):
            raise SystemExit(f"CARVE {self.id} {name}: the front and side outlines do not overlap")
        _place(a, loc, rot, about)
        return self._done(a, c, node, glow, smooth, bevel)

    def tube(self, c, pts, radii, sides=None, node="body", glow=False, smooth=None, name="tube"):
        """A tapering tube through pts (3D), radius per point (or one number). A radius of 0 at an end is a point."""
        n = sides or self.sides
        pts = [Vector(p) for p in pts]
        radii = [radii] * len(pts) if isinstance(radii, (int, float)) else list(radii)
        bm = bmesh.new()
        rings, prev = [], None
        for i, p in enumerate(pts):
            t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            if prev is None:
                a = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
                nrm = t.cross(a).normalized()
            else:
                nrm = (prev - t * prev.dot(t)).normalized()
            prev, b = nrm, t.cross(nrm)
            r = max(radii[i], 1e-4)
            rings.append([p + (nrm * math.cos(2 * math.pi * k / n) + b * math.sin(2 * math.pi * k / n)) * r for k in range(n)])
        self._rings(bm, rings, cap0=radii[0] > 1e-3, cap1=radii[-1] > 1e-3)
        return self._done(self._obj(bm, f"{self.id}-{name}"), c, node, glow, smooth)

    def box(self, c, loc, size, rot=(0, 0, 0), node="body", glow=False, bevel=0.0, name="box", about=None):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        o = self._obj(bm, f"{self.id}-{name}")
        _place(o, loc, rot, about, scale=size)
        return self._done(o, c, node, glow, False, bevel)

    def ball(self, c, loc, r, scale=(1, 1, 1), node="body", glow=False, sides=None, smooth=None, name="ball"):
        n = sides or self.sides
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(4, n // 2 + 1), radius=r)
        o = self._obj(bm, f"{self.id}-{name}")
        o.location, o.scale = loc, scale
        return self._done(o, c, node, glow, smooth)

    def stick(self, c, origin, direction, r, scale=(1, 1, 0.45), sink=0.35, node="body", glow=False, name="dot", sides=6,
              disc=False):
        """Cast a ray from `origin` along `direction` at the parts built so far; put a flattened ball (r, scaled,
        its flat side facing back along the ray) at the hit, sunk in by sink*r so it touches."""
        dg = bpy.context.evaluated_depsgraph_get()
        d = Vector(direction).normalized()
        best = None
        for o, _ in self.parts:
            hit = BVHTree.FromObject(o, dg).ray_cast(Vector(origin), d)
            if hit[0] is not None and (best is None or hit[3] < best[3]):
                best = hit
        if best is None:
            raise SystemExit(f"STICK {self.id} {name}: the ray from {origin} along {tuple(direction)} hits nothing")
        p, nrm = best[0], best[1]
        bm = bmesh.new()
        if disc:  # a flat painted dab: a thin cylinder, 4*sides triangles, half of it sunk in
            bmesh.ops.create_cone(bm, cap_ends=True, segments=sides, radius1=r, radius2=r, depth=r * 0.3)
            scale, sink = (scale[0], scale[1], 1.0), 0.0  # centred on the surface: half of it is already sunk
        else:
            bmesh.ops.create_uvsphere(bm, u_segments=sides, v_segments=max(3, sides // 2 + 1), radius=r)
        o = self._obj(bm, f"{self.id}-{name}")
        o.scale = scale
        o.rotation_euler = nrm.to_track_quat("Z", "Y").to_euler()
        o.location = p - nrm * (sink * r * scale[2])
        return self._done(o, c, node, glow, True)

    def pivot(self, node, at):
        self.pivots[node] = at

    # -- checks and build
    def check_contact(self, failures, tol=0.004):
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
            failures.append(f"CONTACT {self.id}: {len(groups)} pieces; loose: " + "; ".join(loose))

    def build(self, failures):
        self.check_contact(failures)
        scene = bpy.context.scene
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


# ---------------------------------------------------------------- rendering and measuring
def _render_alpha(scene, cam, path, res):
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
    return [[px[(y * w + x) * 4 + 3] > 0.5 for x in range(w)] for y in range(h)]


def _pieces(mask):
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
                    # 8-connected: a one-pixel diagonal line is continuous on screen (round 8; 4-connected counted
                    # thin diagonal spines and tubes as loose pieces)
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < h and 0 <= nx < w and mask[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True; stack.append((ny, nx))
    return n


def _norm(mask, n=48):
    ys = [y for y, row in enumerate(mask) if any(row)]
    xs = [x for x in range(len(mask[0])) if any(row[x] for row in mask)]
    y0, y1, x0, x1 = min(ys), max(ys) + 1, min(xs), max(xs) + 1
    side = max(y1 - y0, x1 - x0)
    cy, cx = (y0 + y1) / 2, (x0 + x1) / 2
    out = []
    for j in range(n):
        row = []
        for i in range(n):
            yy, xx = int(cy - side / 2 + (j + 0.5) * side / n), int(cx - side / 2 + (i + 0.5) * side / n)
            row.append(0 <= yy < len(mask) and 0 <= xx < len(mask[0]) and mask[yy][xx])
        out.append(row)
    return out


ANYWAY = os.environ.get("KIT_RENDER_ANYWAY") == "1"  # debugging only: renders even when checks fail, still exits 1


def base_id(k):
    """A variant is a cast function named <character>__<variant> (reaper__b): base_id("x-reaper__b") == "x-reaper"."""
    return k.split("__")[0]


def _pairs(names):
    """Pairs of different characters: a character's own variants are not compared with each other."""
    return [(a, b) for i, a in enumerate(names) for b in names[i + 1:] if base_id(a) != base_id(b)]


def _iou(a, b):
    inter = sum(1 for ra, rb in zip(a, b) for x, y in zip(ra, rb) if x and y)
    union = sum(1 for ra, rb in zip(a, b) for x, y in zip(ra, rb) if x or y)
    return inter / union


def _cel(mat):
    nt = mat.node_tree
    out = nt.nodes["Material Output"]
    diff = nt.nodes.new("ShaderNodeBsdfDiffuse")
    s2r = nt.nodes.new("ShaderNodeShaderToRGB")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0.0, (0.42, 0.4, 0.5, 1)
    e[1].position, e[1].color = 0.12, (0.72, 0.7, 0.76, 1)
    e3 = e.new(0.45); e3.color = (1, 1, 1, 1)
    mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = "RGBA"; mul.blend_type = "MULTIPLY"
    mul.inputs["Factor"].default_value = 1.0
    em = nt.nodes.new("ShaderNodeEmission")
    ca = [n for n in nt.nodes if n.type == "VERTEX_COLOR"][0]
    nt.links.new(diff.outputs[0], s2r.inputs[0]); nt.links.new(s2r.outputs["Color"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], mul.inputs["A"]); nt.links.new(ca.outputs["Color"], mul.inputs["B"])
    nt.links.new(mul.outputs["Result"], em.inputs["Color"]); nt.links.new(em.outputs[0], out.inputs["Surface"])


def run(lang, cast, out_dir, title="", spacing=1.9, ortho=3.2):
    """cast: functions fn(model) that build one character each, named after it (fn.__name__ is the id).
    Each gets a fresh Model(lang, id); decorate a function with @sides(n) or @flat to change its defaults."""
    out = os.path.join(out_dir, lang)
    os.makedirs(out, exist_ok=True)
    scene, mat, _ = _reset()
    failures, roots = [], {}
    for fn in cast:
        m = Model(lang, fn.__name__, getattr(fn, "_sides", 8), getattr(fn, "_flat", False))
        fn(m)
        roots[m.id] = m.build(failures)
    if failures:
        raise SystemExit("\n".join(failures))
    names = list(roots)
    # every colour each model uses (sRGB hex), so palettes can be checked to map all of them
    colors = {}
    for k, r in roots.items():
        cs = set()
        for c in r.children_recursive:
            if c.type == "MESH" and "Col" in c.data.color_attributes:
                for d in c.data.color_attributes["Col"].data:
                    cs.add("#%02x%02x%02x" % tuple(round(v * 255) for v in d.color_srgb[:3]))
        colors[k] = sorted(cs)
    tris = {k: sum(len(p.vertices) - 2 for c in r.children_recursive if c.type == "MESH" for p in c.data.polygons) for k, r in roots.items()}

    bpy.ops.object.select_all(action="DESELECT")
    for r in roots.values():
        r.select_set(True)
        for c in r.children_recursive:
            c.select_set(True)
    glb = os.path.join(out, "models.glb")
    bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_apply=True,
                              export_vertex_color="ACTIVE", export_lights=False, export_cameras=False, export_animations=False)

    def only(keys):
        for k, r in roots.items():
            for o in [r, *r.children_recursive]:
                o.hide_render = k not in keys

    def row(keys, gap):
        for i, k in enumerate(keys):
            roots[k].location = ((i - (len(keys) - 1) / 2) * gap, 0, 0)

    cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM"))
    scene.collection.objects.link(cam)
    cam.data.type = "ORTHO"
    height = max(max((c.matrix_world @ Vector(b)).z for c in r.children_recursive if c.type == "MESH" for b in c.bound_box)
                 for r in roots.values())
    zc = height / 2
    report = {"title": title, "tris": tris, "pieces": {}, "alike": {}, "height": round(height, 2),
              "colors": sorted({c for cs in colors.values() for c in cs}), "colors_by_model": colors}
    fails = []
    bottoms = {}
    for view, rot in (("front", 0), ("side", 90), ("three-quarter", 35)):
        masks = {}
        for k in names:
            only({k}); roots[k].location = (0, 0, 0); roots[k].rotation_euler = (0, 0, R(rot))
            cam.data.ortho_scale = ortho
            cam.location, cam.rotation_euler = (0, -10, zc), (R(90), 0, 0)
            p = os.path.join(out, "_sil.png")
            mk = _render_alpha(scene, cam, p, (160, 160))
            n = _pieces(mk)
            report["pieces"][f"{k} {view}"] = n
            if n != 1:
                keep = os.path.join(out, f"_sil-FAIL-{k}-{view}.png")
                os.replace(p, keep)
                fails.append(f"SILHOUETTE {k} {view}: {n} pieces (mask kept: {keep})")
            else:
                os.remove(p)
            masks[k] = _norm(mk)
            if view == "front":
                # asymmetry: share of the silhouette that differs from its own mirror image (0 = a perfect mirror,
                # which reads stiff); and the bottom half alone, for the lineup's "bottom-half" read
                fm = masks[k]
                on = sum(map(sum, fm))
                report.setdefault("mirror", {})[k] = round(sum(1 for row in fm for a, b in zip(row, reversed(row)) if a != b) / max(on, 1), 3)
                bottoms[k] = _norm([r for r in mk[len(mk) // 2:]] if any(any(r) for r in mk[len(mk) // 2:]) else mk)
            roots[k].rotation_euler = (0, 0, 0)
        report["alike"][view] = {f"{a}/{b}": round(_iou(masks[a], masks[b]), 2) for a, b in _pairs(names)}
    report["alike"]["bottom half"] = {f"{a}/{b}": round(_iou(bottoms[a], bottoms[b]), 2) for a, b in _pairs(names)}
    with open(os.path.join(out, "report.json"), "w") as f:
        json.dump(report, f, indent=1)
    if fails and not ANYWAY:
        raise SystemExit("\n".join(fails))
    if fails:
        print("CHECKS FAILED (rendering anyway, KIT_RENDER_ANYWAY=1):\n" + "\n".join(fails))

    # the silhouette strip, and the squint strip (each character 32 px tall, enlarged by the page)
    only(set(names)); row(names, spacing)
    cam.data.ortho_scale = spacing * len(names) + 0.4
    cam.location, cam.rotation_euler = (0, -10, zc), (R(90), 0, 0)
    _render_alpha(scene, cam, os.path.join(out, "sil.png"), (1000, int(1000 * (height + 0.4) / cam.data.ortho_scale) + 1))

    # lights, floor, cel material, outline
    _cel(mat)
    rim = bpy.data.materials.new("RIM"); rim.use_nodes = True; rim.use_backface_culling = True
    nt = rim.node_tree
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (0.02, 0.015, 0.03, 1)
    nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    for r in roots.values():
        for c in r.children_recursive:
            if c.type != "MESH" or "glow" in c.name:
                continue
            c.data.materials.append(rim)
            s = c.modifiers.new("Outline", "SOLIDIFY")
            s.thickness, s.offset, s.use_flip_normals, s.use_rim = -0.02, 1.0, True, False
            s.material_offset = len(c.data.materials) - 1
    for name, energy, color, rot in (("SUN", 3.4, (1, 0.94, 0.86), (50, 0, -40)), ("FILL", 1.0, (0.6, 0.66, 1.0), (60, 0, 150))):
        l = bpy.data.objects.new(name, bpy.data.lights.new(name, "SUN"))
        l.data.energy, l.data.color, l.rotation_euler = energy, color, [R(x) for x in rot]
        scene.collection.objects.link(l)
    scene.world = bpy.data.worlds.new("W"); scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.035, 0.028, 0.045, 1)
    floor = bpy.data.objects.new("FLOOR", bpy.data.meshes.new("FLOOR"))
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=14); bm.to_mesh(floor.data); bm.free()
    scene.collection.objects.link(floor)
    fm = bpy.data.materials.new("FLOORM"); fm.use_nodes = True
    fm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.09, 0.05, 0.06, 1)
    floor.data.materials.append(fm)
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.film_transparent = False
    scene.camera = cam

    def shoot(path, res, scale, loc, rotx):
        cam.data.ortho_scale = scale
        cam.location, cam.rotation_euler = loc, (R(rotx), 0, 0)
        scene.render.resolution_x, scene.render.resolution_y = res
        scene.render.filepath = path
        bpy.ops.render.render(write_still=True)

    # beauty: the cast in a row, turned a little, seen from slightly above
    for k in names:
        roots[k].rotation_euler = (0, 0, R(-22))
    bscale = max(spacing * len(names) + 0.8, (height + 0.9) * 1400 / 560)
    shoot(os.path.join(out, "beauty.png"), (1400, 560), bscale, (0, -12, zc + 3.6), 74)
    # squint: the same, tiny (32 px for a character), for the page to enlarge with nearest-neighbour
    px = 32 / height
    shoot(os.path.join(out, "squint.png"), (round(bscale * px), round(bscale * px * 0.4)), bscale, (0, -12, zc + 3.6), 74)
    # turnaround: per character a row of front, three-quarter, side, back
    floor.hide_render = True
    views = (0, -40, -90, 180)
    tmp = []
    for k in names:
        only({k})
        for j, a in enumerate(views):
            roots[k].location = ((j - 1.5) * spacing, 0, 0); roots[k].rotation_euler = (0, 0, R(a))
            p = os.path.join(out, f"_turn-{k}-{j}.png")
            shoot(p, (300, int(300 * (height + 0.4) / spacing)), max(spacing, height + 0.4), ((j - 1.5) * spacing, -12, zc), 90)
            tmp.append(p)
    # stitch the turnaround into one sheet
    W, H = 300, int(300 * (height + 0.4) / spacing)
    sheet = bpy.data.images.new("turn", W * len(views), H * len(names), alpha=False)
    pix = [0.0] * (W * len(views) * H * len(names) * 4)
    for i, k in enumerate(names):
        for j in range(len(views)):
            img = bpy.data.images.load(os.path.join(out, f"_turn-{k}-{j}.png"))
            src = list(img.pixels)
            for y in range(H):
                dy = (len(names) - 1 - i) * H + y
                s0, d0 = y * W * 4, (dy * W * len(views) + j * W) * 4
                pix[d0:d0 + W * 4] = src[s0:s0 + W * 4]
            bpy.data.images.remove(img)
    sheet.pixels = pix
    sheet.filepath_raw = os.path.join(out, "turnaround.png"); sheet.file_format = "PNG"; sheet.save()
    for p in tmp:
        os.remove(p)
    if fails:
        raise SystemExit("CHECKS FAILED, renders written for debugging only:\n" + "\n".join(fails))
    print("DONE", lang, json.dumps(tris))
    return report


def sides(n):
    def deco(fn):
        fn._sides = n
        return fn
    return deco


def flat(fn):
    fn._flat = True
    return fn
