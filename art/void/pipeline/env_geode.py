"""Round 10 environment `geode`: a crystal cavern on the Bandgap layer, built headless from rules (env_geode_gen.py),
with the lantern cast rendered in it, then baked and exported for the live viewer.

  Blender -b --factory-startup --python blender/env_geode.py -- cast lantern [shots] [bake] [--samples N]

With neither `shots` nor `bake`, does both. Writes env/geode/shot-<cast>-{1,2,3}.png, set.glb, set.opt.glb, card.json.
The set is grown fresh each run from the same seed, so the shots and the export show the same cave.
"""
import json
import math
import os
import subprocess
import sys

import bpy
import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import env_geode_gen as G  # noqa: E402

ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "env", "geode")
CHARS = ("reaper", "nan", "bot", "cow")
GLOW = 16.0          # emission strength for the creatures' cores in the renders (the GLBs ship 2.0)
EXPOSURE = 1.2       # baked radiance -> stored colour, before the x/(1+x) shoulder


def parse():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if "cast" not in argv:
        raise SystemExit("usage: env_geode.py -- cast <lang> [shots] [bake] [--samples N]")
    cast = argv[argv.index("cast") + 1]
    steps = [s for s in ("shots", "bake") if s in argv] or ["shots", "bake"]
    samples = int(argv[argv.index("--samples") + 1]) if "--samples" in argv else 32
    return cast, steps, samples


# ---------------------------------------------------------------- the set
def build_set():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    G.BOXES = None
    scene = bpy.context.scene
    coll = bpy.data.collections.new("geode-set")
    scene.collection.children.link(coll)
    P = G.DEFAULT
    objs = G.build(P, "high", coll, G.materials(P))
    G.fill(scene, P)
    contract(objs)
    return scene, coll, objs


def contract(objs):
    """The viewer's stage box stays empty: only the floor (and its puddles) may sit inside it, below z = 0.08."""
    (x0, x1), (y0, y1), (z0, z1) = G.CLEAR
    bad = []
    for k, o in objs.items():
        if k.startswith("_") or o is None:
            continue
        co = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
        inside = (co[:, 0] > x0) & (co[:, 0] < x1) & (co[:, 1] > y0) & (co[:, 1] < y1) & (co[:, 2] < z1)
        lim = 0.08 if k in ("floor", "water") else z0
        n = int((inside & (co[:, 2] > lim)).sum())
        if n:
            bad.append(f"{o.name}: {n} vertices inside the stage box")
        if k == "floor":
            under = inside & (np.abs(co[:, 0]) < 3.8) & (np.abs(co[:, 1]) < 0.8)
            zmax, zmin = co[under, 2].max(), co[under, 2].min()
            if zmax > 0.04 or zmin < -0.04:
                bad.append(f"floor under the cast spans z {zmin:.3f}..{zmax:.3f}; want ~0")
    if bad:
        raise SystemExit("stage contract broken:\n" + "\n".join(bad))
    print("contract ok")


# ---------------------------------------------------------------- the cast
def import_char(cast, ch):
    path = os.path.join(ROOT, "r8", cast, f"{ch}.glb")
    if not os.path.exists(path):
        raise SystemExit(f"missing {path}")
    before, acts_before = set(bpy.data.objects), set(bpy.data.actions)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    acts = {a.name.split(".")[0]: a for a in bpy.data.actions if a not in acts_before}
    arms = [o for o in new if o.type == "ARMATURE"]
    if len(arms) != 1:
        raise SystemExit(f"{ch}: expected one armature, got {len(arms)}")
    # The lantern GLBs carry a stray root Icosphere (no material, 2 m across, not parented): not part of the creature.
    for o in list(new):
        if o.type == "MESH" and o.parent is None and not o.data.materials:
            print(f"{ch}: dropping stray root mesh {o.name} ({len(o.data.vertices)} verts)")
            new.remove(o); bpy.data.objects.remove(o)
    glows = 0
    for o in new:
        if o.type != "MESH":
            continue
        for m in o.data.materials:
            if m and m.name.startswith("MAT-glow") and not m.get("geode_lit"):
                nt = m.node_tree
                b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
                # the importer multiplies the vertex colour by a black base factor; the glow's colour is the
                # vertex colour itself
                attr = [n for n in nt.nodes if n.type == "ATTRIBUTE"]
                if len(attr) != 1:
                    raise SystemExit(f"{ch}: {m.name} has {len(attr)} attribute nodes; expected the vertex colour")
                src = attr[0].outputs["Color"]
                nt.links.new(src, b.inputs["Base Color"])
                nt.links.new(src, b.inputs["Emission Color"])
                b.inputs["Emission Strength"].default_value = GLOW
                m["geode_lit"] = True
                glows += 1
    if not glows:
        raise SystemExit(f"{ch}: no MAT-glow material found; the cores would not light the set")
    root = [o for o in new if o.parent is None]
    if root != arms:
        raise SystemExit(f"{ch}: unexpected roots {[o.name for o in root]}")
    return dict(name=ch, arm=arms[0], objs=new, acts=acts)


def pose(c, action):
    if action not in c["acts"]:
        raise SystemExit(f"{c['name']}: no action {action}; has {sorted(c['acts'])}")
    a = c["acts"][action]
    users = [c["arm"]] + [o.data.shape_keys for o in c["objs"] if o.type == "MESH" and o.data.shape_keys]
    for idb in users:
        ad = idb.animation_data
        if ad is None:
            continue
        for t in ad.nla_tracks:
            t.mute = True
        old = ad.action_slot.identifier if ad.action_slot else None
        ad.action = a
        if old:
            slot = next((s for s in a.slots if s.identifier == old), None)
            if slot is None:
                raise SystemExit(f"{c['name']}: action {action} has no slot {old}")
            ad.action_slot = slot


def world_bounds(c):
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in c["objs"]:
        if o.type == "MESH":
            e = o.evaluated_get(dg)
            pts += [e.matrix_world @ Vector(b) for b in e.bound_box]
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    return lo, hi


def place(c, loc, yaw=0.0, height=None):
    """Put a creature with its feet (lowest point) at loc; scale so it stands `height` m (default: the viewer's
    1.5-2.4 m band, keeping the cast's relative sizes)."""
    arm = c["arm"]
    arm.location, arm.rotation_euler, arm.scale = (0, 0, 0), (0, 0, 0), (1, 1, 1)
    bpy.context.view_layer.update()
    lo, hi = world_bounds(c)
    h = hi.z - lo.z
    target = height if height else min(max(h * 1.3, 1.5), 2.4)
    s = target / h
    arm.scale = (s, s, s)
    arm.rotation_euler = (0, 0, yaw)
    bpy.context.view_layer.update()
    lo, hi = world_bounds(c)
    cx, cy = (lo.x + hi.x) / 2, (lo.y + hi.y) / 2
    arm.location = (loc[0] - cx, loc[1] - cy, loc[2] - lo.z)
    bpy.context.view_layer.update()
    return target


def load_cast(cast):
    return {ch: import_char(cast, ch) for ch in CHARS}


# ---------------------------------------------------------------- renders
def render(scene, cam, path, res, samples):
    scene.camera = cam
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.cycles.samples = samples
    scene.cycles.adaptive_threshold = 0.02
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("wrote", path)


def camera(scene, name, loc, target, lens=None, hfov=None):
    cam = bpy.data.objects.new(name, bpy.data.cameras.new(name))
    scene.collection.objects.link(cam)
    cam.data.sensor_fit = "HORIZONTAL"
    if hfov:
        cam.data.angle = G.R(hfov)
    else:
        cam.data.lens = lens
    G.aim(cam, loc, target)
    return cam


def shots(scene, objs, cast, samples):
    floor = objs["_floor"]
    C = load_cast(cast)
    G.cycles(scene, samples, (1680, 700), gpu=False)
    scene.frame_set(1)
    # 1: the stage view, the four in a row
    for ch, x in zip(CHARS, G.STAGE_X):
        pose(C[ch], "idle")
    scene.frame_set(18)
    heights = {ch: place(C[ch], (x, 0.0, 0.0)) for ch, x in zip(CHARS, G.STAGE_X)}
    render(scene, G.stage_camera(scene), os.path.join(OUT, f"shot-{cast}-1.png"), (1680, 700), samples)
    # 2: where they live: drifting in the gap between the bands, perched on a fluorite shelf, wading at a pool lip
    pose(C["reaper"], "signature"); pose(C["cow"], "idle"); pose(C["nan"], "idle"); pose(C["bot"], "signature")
    scene.frame_set(30)
    spots2 = {
        "reaper": ((0.9, 3.6, None), 0.3, 2.0, 1.0),     # drifting high over the terraces, between the strata
        "nan": ((7.6, 3.6, "fluorite"), -0.9, 1.3, 0.0),   # perched on the fluorescing fluorite
        "bot": ((3.6, 2.6, None), -0.4, 1.6, 0.0),        # standing at a pool's lip
        "cow": ((2.4, 6.6, None), -0.2, 1.5, 0.3),        # half-hidden among quartz far back
    }
    for ch, ((x, y, on), yaw, h, lift) in spots2.items():
        z = floor.height(x, y) + lift
        if on == "fluorite":
            z = top_of(objs["glow_blue"], x, y)
        place(C[ch], (x, y, z), yaw=yaw, height=h)
    cam2 = camera(scene, "shot2", (-1.2, -2.2, 0.9), (3.4, 4.2, 1.4), lens=24)
    render(scene, cam2, os.path.join(OUT, f"shot-{cast}-2.png"), (1600, 900), samples)
    # 3: the gap: the four drift up the back wall between the valence seam and the conduction band, hopping across
    for ch in CHARS:
        pose(C[ch], "idle")
    scene.frame_set(44)
    spots3 = {"cow": (-3.4, 6.2, 2.1), "bot": (-1.2, 7.0, 2.9), "nan": (1.2, 7.4, 3.5), "reaper": (3.6, 7.0, 3.0)}
    for ch, (x, y, z) in spots3.items():
        place(C[ch], (x, y, max(z, floor.height(x, y) + 0.4)), yaw=0.15 * (x / 3), height=1.25)
    cam3 = camera(scene, "shot3", (0.6, 0.2, 1.0), (0.0, 7.0, 3.0), lens=22)
    render(scene, cam3, os.path.join(OUT, f"shot-{cast}-3.png"), (1600, 900), samples)
    for c in C.values():
        for o in c["objs"]:
            bpy.data.objects.remove(o)
    bpy.data.orphans_purge(do_recursive=True)
    return heights


def top_of(o, x, y):
    dg = bpy.context.evaluated_depsgraph_get()
    hit, loc, *_ = o.evaluated_get(dg).ray_cast(Vector((x, y, 20.0)), Vector((0, 0, -1)))
    if not hit:
        raise SystemExit(f"top_of: no {o.name} under ({x}, {y})")
    return loc.z


# ---------------------------------------------------------------- bake and export
def bake_and_export(scene, objs, samples):
    G.cycles(scene, samples, (64, 64), gpu=False)
    meshes = [o for k, o in objs.items() if not k.startswith("_") and o is not None]
    for o in bpy.data.objects:
        o.select_set(False)
    for o in meshes:
        smooth = o.name in ("geode-floor", "geode-shell", "geode-water")
        a = o.data.color_attributes.new("bake", "FLOAT_COLOR", "POINT" if smooth else "CORNER")
        o.data.color_attributes.active_color = a
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bk = scene.render.bake
    bk.target = "VERTEX_COLORS"
    bk.use_pass_direct = bk.use_pass_indirect = True
    bk.use_pass_diffuse = bk.use_pass_glossy = bk.use_pass_emit = True
    bk.use_pass_transmission = True
    bpy.ops.object.bake(type="COMBINED", target="VERTEX_COLORS")
    # store what the viewer should show: exposure then a soft shoulder, linear (three.js encodes to sRGB itself)
    baked = bpy.data.materials.new("geode-baked"); baked.use_nodes = True
    nt = baked.node_tree; b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "Col"
    nt.links.new(ca.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 1.0
    stats = {}
    for o in meshes:
        src = o.data.color_attributes["bake"]
        c = np.empty(len(src.data) * 4, dtype=np.float32); src.data.foreach_get("color", c); c = c.reshape(-1, 4)
        if not np.isfinite(c).all():
            raise SystemExit(f"bake of {o.name} has non-finite values")
        v = c[:, :3] * EXPOSURE
        t = v / (1 + v)
        stats[o.name] = [round(float(np.percentile(c[:, :3].mean(1), q)), 4) for q in (5, 50, 95, 99.5)]
        dst = o.data.color_attributes.new("Col", "FLOAT_COLOR", src.domain)
        out = np.concatenate([t, np.ones((len(t), 1), np.float32)], axis=1)
        dst.data.foreach_set("color", out.ravel())
        o.data.color_attributes.remove(o.data.color_attributes["bake"])
        o.data.color_attributes.active_color = o.data.color_attributes["Col"]
        o.data.materials.clear(); o.data.materials.append(baked)
    print("bake radiance percentiles (5, 50, 95, 99.5):", json.dumps(stats, indent=1))
    for o in bpy.data.objects:
        o.select_set(o in meshes)
    glb = os.path.join(OUT, "set.glb")
    bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_cameras=False,
                              export_lights=False, export_animations=False, export_vertex_color="MATERIAL",
                              export_normals=True, export_texcoords=False, export_apply=True)
    opt = os.path.join(OUT, "set.opt.glb")
    subprocess.run(["npx", "--yes", "@gltf-transform/cli", "optimize", glb, opt, "--compress", "meshopt",
                    "--flatten", "false", "--join", "false", "--simplify", "false", "--texture-compress", "webp",
                    "--texture-size", "2048"], check=True, cwd=ROOT)
    mb = os.path.getsize(opt) / 1048576
    print(f"set.glb {os.path.getsize(glb) / 1048576:.1f} MB, set.opt.glb {mb:.2f} MB")
    if mb > 6:
        raise SystemExit(f"set.opt.glb is {mb:.1f} MB; the brief allows 6")
    return stats


def main():
    cast, steps, samples = parse()
    os.makedirs(OUT, exist_ok=True)
    scene, coll, objs = build_set()
    tris = sum(len(o.data.polygons) for k, o in objs.items() if not k.startswith("_") and o)
    print("set faces", tris, {k: len(o.data.vertices) for k, o in objs.items() if not k.startswith("_") and o})
    if "shots" in steps:
        print("cast heights", shots(scene, objs, cast, samples))
    if "bake" in steps:
        bake_and_export(scene, objs, min(samples, 32))


main()
