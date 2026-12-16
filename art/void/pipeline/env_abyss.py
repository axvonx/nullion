"""Env `abyss` (round 10): build the Landauer abyss set, bake its static light, export it, and render the cast in it.

    /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/env_abyss.py -- cast lantern
        [--skip-bake]     only the shots (keeps the existing set.glb)
        [--skip-shots]    only build, bake and export
        [--preview]       low samples, half size, writes env/abyss/preview-*.png instead of the shots
        [--colorkey]      also render the set alone (no cast) as env/abyss/set-lit.png

Order: build the set (rules in env_abyss_set.py) -> check the clear box and the stage camera's sight lines -> bake the
set's light into a colour attribute with only the static set lights (no cast) -> export env/abyss/set.glb and
set.opt.glb -> import the cast, pose it, and render shot-<cast>-1/2/3.png lit by the creatures' cores and the set.
"""
import math
import os
import subprocess
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import env_abyss_set as S  # noqa: E402

ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if "cast" not in ARGS:
    raise SystemExit("usage: -- cast <lang> [--skip-bake] [--skip-shots] [--preview]")
LANG = ARGS[ARGS.index("cast") + 1]
PREVIEW = "--preview" in ARGS
CORE_GLOW = 60.0      # emission strength given to the cast's glow materials in these renders
SET_GAIN = 1.2       # bake gain for lit (non-emissive) set surfaces, graded under the Standard view transform
EXPOSURE = 2.0       # renders and the baked set share it (the bake is scaled by 2**EXPOSURE)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    S.use_gpu(sc)
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = EXPOSURE
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 6
    # shared 16 GB machine: one Blender at a time, 4 threads, low samples + denoise, purge between steps
    sc.render.threads_mode = "FIXED"
    sc.render.threads = 4
    return sc


# ------------------------------------------------------------------ bake + export
def bake_and_export(objs, lights):
    sc = bpy.context.scene
    sc.cycles.samples = 32
    sc.render.bake.use_selected_to_active = False
    floor_img = bake_floor(objs["floor"])
    sc.render.bake.target = "VERTEX_COLORS"
    for o in bpy.context.scene.objects:
        o.select_set(False)
    for o in vobjs(objs):
        me = o.data
        at = me.color_attributes.get("baked") or me.color_attributes.new("baked", "FLOAT_COLOR", "POINT")
        me.color_attributes.active_color = at
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs["cliffs"]
    bpy.ops.object.bake(type="COMBINED", pass_filter={"EMIT", "DIRECT", "INDIRECT", "DIFFUSE"})
    # the renders use exposure EXPOSURE; the viewer has none, so the bake carries it
    import numpy as np
    # emissive parts carry the renders' exposure; lit surfaces are graded for the viewer's plain linear->sRGB
    # (no tone mapping), so the ash and rock stay near black and the creatures' light pools do the work
    for o in vobjs(objs):
        at = o.data.color_attributes["baked"]
        c = np.empty(len(at.data) * 4, np.float32)
        at.data.foreach_get("color", c)
        c = c.reshape(-1, 4)
        if not np.isfinite(c).all():
            raise AssertionError(f"{o.name}: bake produced non-finite colours")
        c[:, :3] *= 2.0 ** EXPOSURE if o.name in ("abyss-glow", "abyss-hole") else SET_GAIN
        c[:, 3] = 1.0
        if o.name not in ("abyss-glow", "abyss-hole"):
            # a 32-sample vertex bake is grainy: average each vertex with its edge neighbours (3 passes)
            me = o.data
            ev = np.empty(len(me.edges) * 2, np.int32)
            me.edges.foreach_get("vertices", ev)
            ev = ev.reshape(-1, 2)
            deg = np.bincount(ev.ravel(), minlength=len(c)).astype(np.float32)[:, None]
            for _ in range(3):
                acc = np.zeros((len(c), 3), np.float32)
                np.add.at(acc, ev[:, 0], c[ev[:, 1], :3])
                np.add.at(acc, ev[:, 1], c[ev[:, 0], :3])
                c[:, :3] = 0.5 * c[:, :3] + 0.5 * acc / np.maximum(deg, 1)
        at.data.foreach_set("color", c.ravel())
        print(f"baked {o.name}: mean {c[:, :3].mean():.4f} max {c[:, :3].max():.3f}")
    # the viewer shows the set unlit: one material, base colour = the baked light
    m = bpy.data.materials.new("abyss-baked")
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "baked"
    nt.links.new(ca.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 1.0
    keep = {}
    for o in objs.values():
        keep[o.name] = o.data.materials[0]
        o.data.materials[0] = m
    # export copies that carry only the baked colour: with albedo/emit present the exporter wrote albedo as
    # COLOR_0 even with "baked" active, so the file must not offer it a choice
    copies = []
    fm = floor_material(floor_img, emission=False)
    for o in objs.values():
        me = o.data.copy()
        if o is objs["floor"]:     # the floor carries a baked texture, no vertex colours
            for nm in [a.name for a in me.color_attributes]:
                me.color_attributes.remove(me.color_attributes[nm])
            if [u.name for u in me.uv_layers] != ["bakeuv"]:
                raise AssertionError(f"floor export copy UVs {[u.name for u in me.uv_layers]}")
            me.materials[0] = fm
        else:
            for nm in [a.name for a in me.color_attributes if a.name != "baked"]:
                me.color_attributes.remove(me.color_attributes[nm])
            if [a.name for a in me.color_attributes] != ["baked"]:
                raise AssertionError(f"{o.name}: export copy colour attributes {[a.name for a in me.color_attributes]}")
            me.color_attributes.active_color = me.color_attributes["baked"]
            me.color_attributes.render_color_index = 0
        c = bpy.data.objects.new(o.name + "-x", me)
        bpy.context.scene.collection.objects.link(c)
        copies.append((o, c))
    for o, c in copies:            # the file keeps the set's object and mesh names
        nm, mn = o.name, o.data.name
        o.name, o.data.name = nm + "-src", mn + "-src"
        c.name, c.data.name = nm, mn
    for o in bpy.context.scene.objects:
        o.select_set(any(o is c for _, c in copies))
    out = os.path.join(S.ENV_DIR, "set.glb")
    bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", use_selection=True, export_vertex_color="ACTIVE",
                              export_all_vertex_colors=False, export_lights=False, export_cameras=False,
                              export_apply=True, export_yup=True, export_materials="EXPORT")
    for o, c in copies:
        nm, mn = c.name, c.data.name
        me = c.data
        bpy.data.objects.remove(c)
        bpy.data.meshes.remove(me)
        o.name, o.data.name = nm, mn
    # what the viewer will show: the baked colours unlit, from the stage camera, no tone mapping
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    sc.view_settings.exposure = 0.0
    em = bpy.data.materials.new("abyss-baked-preview")
    em.use_nodes = True
    ent = em.node_tree
    for n in list(ent.nodes):
        if n.type != "OUTPUT_MATERIAL":
            ent.nodes.remove(n)
    es = ent.nodes.new("ShaderNodeEmission")
    vc = ent.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "baked"
    ent.links.new(vc.outputs["Color"], es.inputs["Color"])
    ent.links.new(es.outputs["Emission"], next(n for n in ent.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    for o in objs.values():
        o.data.materials[0] = em
    objs["floor"].data.materials[0] = floor_material(floor_img, emission=True)
    hidden = [l for l in lights]
    for l in hidden:
        l.hide_render = True
    w = sc.world.node_tree.nodes["Background"].inputs[1]
    wv = w.default_value
    w.default_value = 0.0
    pc = S.stage_camera(sc, (1600, 600), "baked-preview")
    render(sc, pc, "set-baked.png", (1600, 600), 16)
    # and as the viewer can turn it (yaw 0.25 rad) with a 30 m far plane: the ring must still read
    pc.location = (-7.7 * math.sin(0.25), -7.7 * math.cos(0.25), 1.3)
    S.look_at(pc, (0, 0, 0.9))
    pc.data.clip_end = 30
    render(sc, pc, "set-baked-yaw.png", (1600, 600), 16)
    w.default_value = wv
    for l in hidden:
        l.hide_render = False
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = EXPOSURE
    for o in objs.values():
        o.data.materials[0] = keep[o.name]
    opt = os.path.join(S.ENV_DIR, "set.opt.glb")
    subprocess.run(["npx", "@gltf-transform/cli", "optimize", out, opt, "--compress", "meshopt", "--flatten", "false",
                    "--join", "false", "--simplify", "false", "--texture-compress", "webp", "--texture-size", "2048"],
                   check=True, cwd=S.ROOT)
    print(f"set.glb {os.path.getsize(out) / 1e6:.2f} MB, set.opt.glb {os.path.getsize(opt) / 1e6:.2f} MB")


FLOOR_UV = ((-9.5, 9.5), (-6.5, 8.0))     # the part of the floor the cameras see gets the 2K bake; beyond it UVs clamp
FLOOR_PX = 2048


def vobjs(objs):
    """The set objects whose light is baked to vertex colours (everything but the floor)."""
    return [o for k, o in objs.items() if k != "floor"]


def bake_floor(fl):
    """Bake the floor's light into a 2K texture: its photo grit (about 1 mm a pixel at a 1.2 m tile, 9 mm a texel)
    is far finer than its 7 cm vertex grid, so a vertex bake would average it away."""
    import numpy as np
    sc = bpy.context.scene
    me = fl.data
    for u in list(me.uv_layers):
        me.uv_layers.remove(u)
    uv = me.uv_layers.new(name="bakeuv")
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", lv)
    (x0, x1), (y0, y1) = FLOOR_UV
    u = np.clip((co[lv, 0] - x0) / (x1 - x0), 0.001, 0.999)
    v = np.clip((co[lv, 1] - y0) / (y1 - y0), 0.001, 0.999)
    uv.data.foreach_set("uv", np.stack([u, v], 1).ravel())
    img = bpy.data.images.new("abyss-floor-bake", FLOOR_PX, FLOOR_PX, float_buffer=True)
    nt = me.materials[0].node_tree
    node = nt.nodes.new("ShaderNodeTexImage"); node.image = img
    for n in nt.nodes:
        n.select = False
    node.select = True
    nt.nodes.active = node
    sc.render.bake.target = "IMAGE_TEXTURES"
    sc.render.bake.margin = 4
    for o in sc.objects:
        o.select_set(o is fl)
    bpy.context.view_layer.objects.active = fl
    bpy.ops.object.bake(type="COMBINED", pass_filter={"EMIT", "DIRECT", "INDIRECT", "DIFFUSE"})
    nt.nodes.remove(node)
    px = np.empty(FLOOR_PX * FLOOR_PX * 4, np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(FLOOR_PX, FLOOR_PX, 4)
    if not np.isfinite(px).all():
        raise AssertionError("floor bake produced non-finite pixels")
    rgb = px[:, :, :3] * SET_GAIN
    # 32 samples are grainy at texel scale: one light 3x3 blur (the grit's own detail sits in the albedo, which a
    # 1-texel blur barely touches)
    pad = np.pad(rgb, ((1, 1), (1, 1), (0, 0)), mode="edge")
    blur = sum(pad[i:i + FLOOR_PX, j:j + FLOOR_PX] for i in range(3) for j in range(3)) / 9.0
    px[:, :, :3] = 0.5 * rgb + 0.5 * blur
    px[:, :, 3] = 1.0
    img.pixels.foreach_set(px.ravel())
    print(f"baked floor texture: mean {px[:, :, :3].mean():.4f} max {px[:, :, :3].max():.3f}")
    # write it as 8-bit sRGB (better near-black steps than 8-bit linear) through the Standard view transform
    vs = sc.view_settings
    saved = (vs.view_transform, vs.look, vs.exposure, vs.gamma)
    vs.view_transform, vs.look, vs.exposure, vs.gamma = "Standard", "None", 0.0, 1.0
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_depth = "8"
    path = os.path.join(S.ENV_DIR, "floor-bake.png")
    img.save_render(path, scene=sc)
    vs.view_transform, vs.look, vs.exposure, vs.gamma = saved
    bpy.data.images.remove(img)
    bpy.data.orphans_purge(do_recursive=True)
    out = bpy.data.images.load(path, check_existing=False)
    out.colorspace_settings.name = "sRGB"
    return out


def floor_material(img, emission):
    """Base colour (export) or emission (unlit preview) from the floor's baked texture on the `bakeuv` map."""
    m = bpy.data.materials.new("abyss-floor-baked" + ("-preview" if emission else ""))
    m.use_nodes = True
    nt = m.node_tree
    uvn = nt.nodes.new("ShaderNodeUVMap"); uvn.uv_map = "bakeuv"
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; t.extension = "EXTEND"
    nt.links.new(uvn.outputs["UV"], t.inputs["Vector"])
    if emission:
        for n in list(nt.nodes):
            if n.type == "BSDF_PRINCIPLED":
                nt.nodes.remove(n)
        es = nt.nodes.new("ShaderNodeEmission")
        nt.links.new(t.outputs["Color"], es.inputs["Color"])
        nt.links.new(es.outputs["Emission"], next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL").inputs["Surface"])
    else:
        b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = 1.0
    return m


# ------------------------------------------------------------------ cast
POSES = {   # (clip, frame): the stage row in idle, the in-place shots in a mix
    "reaper": ("idle", 30), "nan": ("idle", 20), "bot": ("idle", 12), "cow": ("idle", 40),
}


def import_char(lang, char, loc, rot_z=0.0, clip="idle", frame=1):
    path = os.path.join(S.ROOT, "r8", lang, f"{char}.glb")
    if not os.path.exists(path):
        raise FileNotFoundError(path)
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    # every r8 GLB carries a stray unparented, material-less icosphere (radius 1 at the origin): not part of the cast
    stray = [o for o in new if o.type == "MESH" and o.parent is None and not o.data.materials]
    for o in stray:
        if not o.name.startswith("Icosphere"):
            raise AssertionError(f"{char}: unexpected unparented mesh {o.name}")
        bpy.data.objects.remove(o)
    new = [o for o in new if o not in stray]
    arms = [o for o in new if o.type == "ARMATURE"]
    if len(arms) != 1:
        raise AssertionError(f"{char}: {len(arms)} armatures")
    arm = arms[0]
    ad = arm.animation_data
    names = [t.name for t in ad.nla_tracks]
    if clip not in names:
        raise AssertionError(f"{char}: no {clip} track in {names}")
    ad.action = None
    for t in ad.nla_tracks:
        t.mute = t.name != clip
    # cloth morphs ride on shape-key NLA tracks of the same names
    for o in new:
        sk = getattr(o.data, "shape_keys", None) if o.type == "MESH" else None
        if sk and sk.animation_data:
            sk.animation_data.action = None
            for t in sk.animation_data.nla_tracks:
                t.mute = t.name != clip
    arm.location = loc
    arm.rotation_mode = "XYZ"
    arm.rotation_euler = (0, 0, rot_z)
    for o in new:
        for slot in getattr(o, "material_slots", []):
            m = slot.material
            if m and m.name.startswith("MAT-glow"):
                nt = m.node_tree
                b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
                # the importer emits plain white; give the core its own vertex colour (the base colour is a
                # multiply by a black factor, so take the colour attribute itself)
                at = [n for n in nt.nodes if n.type == "ATTRIBUTE"]
                if len(at) != 1:
                    raise AssertionError(f"{m.name}: expected one colour attribute node, found {len(at)}")
                nt.links.new(at[0].outputs["Color"], b.inputs["Emission Color"])
                b.inputs["Emission Strength"].default_value = CORE_GLOW
    return arm, new, frame


def cast_ready(lang):
    """r8/<lang>/report.json must list all four characters."""
    import json
    p = os.path.join(S.ROOT, "r8", lang, "report.json")
    if not os.path.exists(p):
        return False
    rep = json.load(open(p))
    return all(c in rep for c in S.CAST)


def render(sc, cam, name, res, samples):
    sc.camera = cam
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.resolution_percentage = 50 if PREVIEW else 100
    sc.cycles.samples = 16 if PREVIEW else min(samples, 32)
    sc.render.filepath = os.path.join(S.ENV_DIR, ("preview-" if PREVIEW else "") + name)
    bpy.ops.render.render(write_still=True)
    print("rendered", sc.render.filepath)


def cam(name, loc, target, lens):
    cd = bpy.data.cameras.new(name)
    cd.lens = lens
    cd.clip_end = 400
    o = bpy.data.objects.new(name, cd)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    S.look_at(o, target)
    return o


def remove(objs):
    for o in objs:
        bpy.data.objects.remove(o)
    bpy.data.orphans_purge(do_recursive=True)


def shots(lang):
    sc = bpy.context.scene
    # 1: the stage row
    row = []
    for ch, x in zip(S.CAST, S.CAST_X):
        clip, f = POSES[ch]
        row.append(import_char(lang, ch, (x, 0, 0), 0.0, clip, f))
    sc.frame_set(POSES["reaper"][1])
    stage = S.stage_camera(sc, (1600, 600), "stage-shot")
    render(sc, stage, f"shot-{lang}-1.png", (1600, 600), 384)
    for arm, new, f in row:
        remove(new)
    # 2: where they live: the reaper perched on a broken fin of the left radiator, NaN drifting out over the drop,
    #    the bot half-hidden among the right vents, the cow low over the ash with the ripples
    perch = S.TOPS[2][1]                       # the small vent left of the stage
    placed = [
        import_char(lang, "reaper", (perch.x, perch.y, perch.z + 0.02), -0.5, "idle", 50),
        import_char(lang, "nan", (0.2, 6.3, 0.9), 0.3, "signature", 40),
        import_char(lang, "bot", (4.45, 3.15, S.floor_z(4.45, 3.15)), 0.6, "idle", 20),
        import_char(lang, "cow", (1.6, 1.2, 0.35), -0.3, "idle", 60),
    ]
    sc.frame_set(40)
    c2 = cam("shot2", (-1.6, -5.2, 1.05), (0.6, 4.0, 1.6), 22)
    render(sc, c2, f"shot-{lang}-2.png", (1600, 900), 384)
    for arm, new, f in placed:
        remove(new)
    # 3: at the dead vents: the bot perched on the live chimney's lip to drink the last ember, the cow among the dead
    #    tube worms, the reaper half-hidden behind a chimney, NaN drifting above
    e = max(S.EMBERS, key=lambda p: p.x)       # the right-hand live vent
    placed = [
        import_char(lang, "bot", (e.x, e.y, e.z + 0.12), 0.4, "idle", 30),
        import_char(lang, "cow", (2.9, 2.7, S.floor_z(2.9, 2.7)), 0.9, "signature", 50),
        import_char(lang, "reaper", (2.2, 4.85, S.floor_z(2.2, 4.85)), 0.3, "idle", 10),
        import_char(lang, "nan", (2.2, 3.2, 2.6), 0.2, "idle", 35),
    ]
    sc.frame_set(30)
    c3 = cam("shot3", (-0.9, -2.0, 1.9), (3.3, 3.7, 2.0), 24)
    render(sc, c3, f"shot-{lang}-3.png", (1600, 900), 384)
    for arm, new, f in placed:
        remove(new)


def main():
    os.makedirs(S.ENV_DIR, exist_ok=True)
    sc = reset()
    objs, lights = S.build()
    S.check_clear(objs)
    S.check_sightlines(objs)
    print("set:", {k: len(o.data.vertices) for k, o in objs.items()}, "verts")
    if "--colorkey" in ARGS:
        c = S.stage_camera(sc, (1600, 600), "lit")
        render(sc, c, "set-lit.png", (1600, 600), 256)
    if "--skip-bake" not in ARGS and not PREVIEW:
        bake_and_export(objs, lights)
    if "--skip-shots" not in ARGS:
        shots(LANG)


main()
