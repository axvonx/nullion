"""Shared kit for the Void's worlds (set pieces), 2026-12-16.

Geometry is tagged by material ROLE (rock, top, cliff, wood, metal, dark, lamp, glow, glow2, disk, accent, water,
hole, paper). A design language (env/worlds/languages.json) maps roles to colours and a shading mode, so one build
renders in every language and exports once for the viewer, which recolours by role.

Structure every world builds:
  centre            an empty; the centrepiece's objects are its children
  island.<n>        one empty per island, with custom props: id, name, layer, orbit_r, orbit_z, phase, speed
  lens.*            objects that are optical images (drawn over everything in the viewer)
"""
import json
import math
import os
import random

import bmesh
import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = json.load(open(os.path.join(ROOT, "env", "worlds", "languages.json")))
ROLES = ["rock", "top", "cliff", "wood", "metal", "dark", "lamp", "glow", "glow2", "disk", "accent", "water", "hole",
         "paper"]
_parent = [None]


# ---------------------------------------------------------------- scene
def reset(w=1280, h=720):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.view_settings.view_transform = "AgX"
    wd = bpy.data.worlds.new("world")
    sc.world = wd
    wd.use_nodes = True
    for r in ROLES:
        m = bpy.data.materials.new(r)
        m.use_nodes = True
    return sc


def group(gname, **props):
    """An empty that following objects are parented to, until the next group() or ungroup()."""
    bpy.ops.object.empty_add(type="PLAIN_AXES", location=props.pop("loc", (0, 0, 0)))
    e = bpy.context.active_object
    e.name = gname
    for k, v in props.items():
        e[k] = v
    _parent[0] = e
    return e


def ungroup():
    _parent[0] = None


def _put(o, role, name=None):
    assert role in ROLES, f"unknown role {role}"
    o.data.materials.clear()
    o.data.materials.append(bpy.data.materials[role])
    if role in ("lamp", "glow", "glow2", "disk"):   # lights never shadow (a lamp around a point light hid it)
        o.visible_shadow = False
    if name:
        o.name = name
    p = _parent[0]
    if p is not None:
        o.parent = p
        o.matrix_parent_inverse = p.matrix_world.inverted()
    return o


def _act():
    return bpy.context.active_object


# ---------------------------------------------------------------- primitives (world coordinates)
def box(loc, size, role="wood", rot=(0, 0, 0), name=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = _act()
    o.scale = size
    return _put(o, role, name)


def cyl(loc, r, d, role="wood", v=16, rot=(0, 0, 0), name=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, vertices=v, rotation=rot)
    return _put(_act(), role, name)


def cone(loc, r1, r2, d, role="rock", v=16, rot=(0, 0, 0), name=None):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=d, location=loc, vertices=v, rotation=rot)
    return _put(_act(), role, name)


def ball(loc, r, role="lamp", seg=16, name=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg, ring_count=max(6, seg // 2))
    return _put(_act(), role, name)


def torus(loc, R, r, role="metal", rot=(0, 0, 0), flat=1.0, seg=96, name=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot,
                                     major_segments=seg, minor_segments=10)
    o = _act()
    o.scale = (1, 1, flat)
    return _put(o, role, name)


def arc(loc, R, r, keep, role, rot=(0, 0, 0), flat=1.0, shade=None, name=None):
    """A partial torus: keeps vertices where keep(x, y) (local, before rotation). shade(x, y) -> 0..1 writes the
    vertex colour 'Col', which the disk role multiplies its glow by (a gradient, not a seam)."""
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=160, minor_segments=8)
    o = _act()
    bm = bmesh.new()
    bm.from_mesh(o.data)
    dead = [v for v in bm.verts if not keep(v.co.x, v.co.y)]
    if dead:
        bmesh.ops.delete(bm, geom=dead, context="VERTS")
    bm.to_mesh(o.data)
    bm.free()
    if shade:
        ca = o.data.color_attributes.new("Col", "FLOAT_COLOR", "POINT")
        for i, v in enumerate(o.data.vertices):
            s = shade(v.co.x, v.co.y)
            ca.data[i].color = (s, s, s, 1)
    o.location, o.rotation_euler, o.scale = loc, rot, (1, 1, flat)
    return _put(o, role, name)


def text(body, loc, size, role="accent", rot=(math.pi / 2, 0, 0), extrude=0.02, name=None):
    """A sign: text converted to a mesh (so it exports), facing -Y by default."""
    bpy.ops.object.text_add(location=loc, rotation=rot)
    t = _act()
    t.data.body = body
    t.data.size = size
    t.data.extrude = extrude
    t.data.align_x = "CENTER"
    t.data.align_y = "CENTER"
    bpy.ops.object.convert(target="MESH")
    return _put(_act(), role, name)


def beam(p1, p2, r, role="metal", v=8, name=None):
    """A cylinder from p1 to p2."""
    a, b = Vector(p1), Vector(p2)
    d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2, vertices=v)
    o = _act()
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return _put(o, role, name)


def chain(p1, p2, sag, n=30, r=0.08, role="dark"):
    """A hanging cable of short segments (a catenary-ish parabola)."""
    pts = []
    for k in range(n + 1):
        t = k / n
        x, y, z = (a + (b - a) * t for a, b in zip(p1, p2))
        pts.append((x, y, z - sag * 4 * t * (1 - t)))
    for a, b in zip(pts, pts[1:]):
        beam(a, b, r, role, v=6)


def merge_children(e, name):
    """Join an island's parts per role to keep the GLB small (keeps the empty as the parent)."""
    kids = [o for o in e.children if o.type == "MESH"]
    by = {}
    for o in kids:
        by.setdefault(o.data.materials[0].name, []).append(o)
    for role, objs in by.items():
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        if len(objs) > 1:
            bpy.ops.object.join()
        j = bpy.context.view_layer.objects.active
        j.name = f"{name}.{role}"


# ---------------------------------------------------------------- island bases (one per world's shape language)
def base_horseshoe(p, r, face, seed=0, cliff_h=1.0):
    """Below the OS (take horseshoe-isle + dotted-light + underside-machinery): pale cliffs in a U open toward
    `face` (radians), a dark core, lamp dots round the rim, a die-like underside with a fringe of pins."""
    rnd = random.Random(seed)
    x, y, z = p
    cyl((x, y, z - 0.25), r, 0.5, "top", v=32)
    cone((x, y, z - 0.5 - r * 0.55), r, r * 0.25, r * 1.1, "rock", v=10)
    cone((x, y, z - 0.5 - r * 1.3), r * 0.25, 0.05, r * 0.5, "rock", v=8)
    for k in range(24):   # pin fringe on the underside rim
        a = k / 24 * math.tau
        cyl((x + math.cos(a) * r * 0.97, y + math.sin(a) * r * 0.97, z - 0.9), 0.05, 0.9, "metal", v=6)
    n = 15
    for k in range(n):
        a = face + math.radians(60) + k / (n - 1) * math.radians(240)
        h = r * cliff_h * (0.55 + 0.6 * rnd.random())
        box((x + math.cos(a) * r * 0.84, y + math.sin(a) * r * 0.84, z + h / 2), (r * 0.36, r * 0.24, h), "cliff",
            rot=(0, 0, a))
    for k in range(32):
        a = k / 32 * math.tau
        ball((x + math.cos(a) * r * 1.01, y + math.sin(a) * r * 1.01, z + 0.06), max(0.04, r * 0.025), "lamp", seg=8)


def base_dome(p, r, seed=0, fringe=True, away=None):
    """User space (take inverted-dome): a flat top on a dome, a fringe of small houses on the rim."""
    rnd = random.Random(seed)
    x, y, z = p
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, z), segments=32, ring_count=16)
    o = _act()
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > 0.01], context="VERTS")
    bm.to_mesh(o.data)
    bm.free()
    o.scale = (1, 1, 0.55)
    _put(o, "rock")
    cyl((x, y, z + 0.12), r, 0.24, "top", v=40)
    if fringe:
        n = int(r * 4)
        for k in range(n):
            a = k / n * math.tau + rnd.random() * 0.1
            if rnd.random() < 0.3:
                continue
            if away is not None and math.cos(a - away) > -0.2:   # only on the far half: the near side stays open
                continue
            h = 0.3 + rnd.random() * 0.6
            box((x + math.cos(a) * r * 0.92, y + math.sin(a) * r * 0.92, z + 0.24 + h / 2), (0.45, 0.4, h), "cliff",
                rot=(0, 0, a))
            box((x + math.cos(a) * r * 0.95, y + math.sin(a) * r * 0.95, z + 0.24 + h * 0.6), (0.12, 0.04, 0.15),
                "lamp", rot=(0, 0, a))


def base_plate(p, r, seed=0):
    """Kernel and drivers (takes open-frame + offset-dials): an iron plate with a toothed rim, open gears beneath."""
    rnd = random.Random(seed)
    x, y, z = p
    cyl((x, y, z - 0.2), r, 0.4, "top", v=40)
    n = int(r * 10)
    for k in range(n):   # teeth: the island is itself a gear
        a = k / n * math.tau
        box((x + math.cos(a) * (r + 0.15), y + math.sin(a) * (r + 0.15), z - 0.2), (0.35, 0.3, 0.36), "metal",
            rot=(0, 0, a))
    for k in range(3):   # open gears underneath
        gx, gy = rnd.uniform(-r * 0.4, r * 0.4), rnd.uniform(-r * 0.4, r * 0.4)
        torus((x + gx, y + gy, z - 0.9 - k * 0.5), r * (0.5 - k * 0.12), 0.12, "metal", flat=1.5)
    cone((x, y, z - 1.2 - r * 0.4), r * 0.5, 0.1, r * 0.9, "rock", v=8)


# ---------------------------------------------------------------- lights and camera
def camera(loc, look, lens=35, name="hero"):
    bpy.ops.object.camera_add(location=loc)
    cam = _act()
    cam.name = name
    cam.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    cam.data.clip_end = 3000
    bpy.context.scene.camera = cam
    return cam


def sun(rot, energy=2.0, name="sun"):
    bpy.ops.object.light_add(type="SUN", rotation=rot)
    l = _act()
    l.name = name
    l.data.energy = energy
    return l


def point(loc, energy=500, r=0.5, name="lamp"):
    bpy.ops.object.light_add(type="POINT", location=loc)
    l = _act()
    l.name = name
    l.data.energy = energy
    l.data.shadow_soft_size = r
    return l


# ---------------------------------------------------------------- languages
def hexrgb(h):
    h = h.lstrip("#")
    s = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in s)


def _material(m, col, mode, emit=0.0, metal=0.0, rough=0.8, steps=3, vcol=False, spec=0.5):
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    if emit and mode != "flat":
        e = nt.nodes.new("ShaderNodeEmission")
        e.inputs["Color"].default_value = (*col, 1)
        e.inputs["Strength"].default_value = emit
        if vcol:   # the disk: glow times its vertex colour (the brighter side, as a gradient)
            a = nt.nodes.new("ShaderNodeVertexColor")
            a.layer_name = "Col"
            mul = nt.nodes.new("ShaderNodeMath")
            mul.operation = "MULTIPLY"
            mul.inputs[1].default_value = emit
            nt.links.new(a.outputs["Color"], mul.inputs[0])
            nt.links.new(mul.outputs[0], e.inputs["Strength"])
        nt.links.new(e.outputs[0], out.inputs["Surface"])
        return
    if mode == "photo":
        b = nt.nodes.new("ShaderNodeBsdfPrincipled")
        b.inputs["Base Color"].default_value = (*col, 1)
        b.inputs["Metallic"].default_value = metal
        b.inputs["Roughness"].default_value = rough
        b.inputs["Specular IOR Level"].default_value = spec
        nt.links.new(b.outputs[0], out.inputs["Surface"])
        return
    if mode == "flat" or emit:
        e = nt.nodes.new("ShaderNodeEmission")
        e.inputs["Color"].default_value = (*col, 1)
        e.inputs["Strength"].default_value = 1.0 if not emit else min(emit, 1.5)
        nt.links.new(e.outputs[0], out.inputs["Surface"])
        return
    # toon (EEVEE): diffuse -> shader to RGB -> constant ramp -> times colour -> emission
    d = nt.nodes.new("ShaderNodeBsdfDiffuse")
    s2r = nt.nodes.new("ShaderNodeShaderToRGB")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"
    els = ramp.color_ramp.elements
    els[0].position, els[0].color = 0.0, (0.38, 0.38, 0.38, 1)
    els[1].position, els[1].color = 0.5, (1, 1, 1, 1)
    if steps >= 3:
        mid = els.new(0.12)
        mid.color = (0.68, 0.68, 0.68, 1)
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 1.0
    mix.inputs["B"].default_value = (*col, 1)
    e = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(d.outputs[0], s2r.inputs[0])
    nt.links.new(s2r.outputs["Color"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], mix.inputs["A"])
    nt.links.new(mix.outputs["Result"], e.inputs["Color"])
    nt.links.new(e.outputs[0], out.inputs["Surface"])


def apply_language(lid):
    L = LANGS[lid]
    sc = bpy.context.scene
    mode = L["shading"]
    if mode == "photo":
        sc.render.engine = "CYCLES"
        p = bpy.context.preferences.addons["cycles"].preferences
        p.compute_device_type = "METAL"
        p.get_devices()
        if not [d for d in p.devices if d.type == "METAL"]:
            raise RuntimeError("no METAL device for Cycles")
        for d in p.devices:
            d.use = d.type == "METAL"
        sc.cycles.device = "GPU"
        sc.cycles.samples = L.get("samples", 24)
        sc.cycles.use_denoising = True
    else:
        sc.render.engine = "BLENDER_EEVEE"
    sc.view_settings.view_transform = L.get("view", "AgX")
    sc.view_settings.look = "None"
    R = L["roles"]
    for role in ROLES:
        spec = R.get(role) or R["dark" if role == "hole" else "cliff"]
        if role == "hole":
            spec = {"color": "#000000"}
        _material(bpy.data.materials[role], hexrgb(spec["color"]), mode, emit=spec.get("emit", 0.0),
                  metal=spec.get("metal", 0.0), rough=spec.get("rough", 0.8), steps=L.get("steps", 3),
                  vcol=(role == "disk"), spec=0.0 if role == "hole" else 0.5)
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (*hexrgb(L["sky"]), 1)
    bg.inputs[1].default_value = L.get("sky_strength", 1.0)
    sc.render.use_freestyle = bool(L.get("line"))
    if L.get("line"):
        vl = sc.view_layers[0]
        vl.use_freestyle = True
        fs = vl.freestyle_settings
        ls = fs.linesets[0] if fs.linesets else fs.linesets.new("lines")
        ls.select_by_visibility = True
        ls.select_silhouette = ls.select_border = ls.select_crease = True
        if ls.linestyle is None:
            ls.linestyle = bpy.data.linestyles.new("ink")
        st = ls.linestyle
        st.color = hexrgb(L["line"]["color"])
        st.thickness = L["line"].get("width", 1.4)
        sc.render.line_thickness_mode = "RELATIVE"
    for l in [o for o in bpy.data.objects if o.type == "LIGHT" and o.data.type == "SUN"]:   # practicals stay
        scale = L.get("light_scale", 1.0)
        if "base_energy" not in l:
            l["base_energy"] = l.data.energy
        l.data.energy = l["base_energy"] * scale
        if L.get("light_color"):
            l.data.color = hexrgb(L["light_color"])


def render(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("wrote", path)


def export(path):
    """The world for the viewer: meshes, empties and their props (extras); no lights or cameras."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.data.objects:
        o.select_set(o.type in ("MESH", "EMPTY"))
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_extras=True,
                              export_apply=True, export_lights=False, export_cameras=False,
                              export_attributes=True)
    print("wrote", path)
