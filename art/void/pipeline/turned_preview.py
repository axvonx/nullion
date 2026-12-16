"""Preview a built round-8 GLB larger than the strip: frames of one clip from a few angles (checking aid only).

Blender -b --factory-startup --python blender/turned_preview.py -- r8/turned/reaper.glb clip out.png [frames] [views]
views: comma list of degrees around (0 = front, 35 = three-quarter, 90 = side)
"""
import math
import os
import sys

import bpy

args = sys.argv[sys.argv.index("--") + 1:]
glb, clip, out = args[0], args[1], args[2]
frames = [int(f) for f in args[3].split(",")] if len(args) > 3 else [1, 10, 20, 30, 40]
views = [float(v) for v in args[4].split(",")] if len(args) > 4 else [35]
size = int(args[5]) if len(args) > 5 else 360

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
sc = bpy.context.scene
for o in sc.objects:
    ad = o.animation_data
    if o.type == "ARMATURE" and ad:
        for tr in ad.nla_tracks:
            tr.mute = True
        acts = [a for a in bpy.data.actions if a.name == clip or a.name.startswith(clip + "_") or a.name.endswith("|" + clip)]
        cand = [a for a in bpy.data.actions if clip in a.name]
        ad.action = (acts or cand)[0]
        if hasattr(ad, "action_slot") and ad.action.slots:
            ad.action_slot = ad.action.slots[0]
    kd = getattr(getattr(o, "data", None), "shape_keys", None)
    if kd and kd.animation_data:
        for tr in kd.animation_data.nla_tracks:
            tr.mute = tr.name != clip and not tr.name.startswith(clip)
            for st in tr.strips:
                st.mute = False
        if kd.animation_data.action and clip not in kd.animation_data.action.name:
            kd.animation_data.action = None
sc.render.engine = "BLENDER_WORKBENCH"
sc.display.shading.light = "STUDIO"; sc.display.shading.color_type = "VERTEX"
sc.render.resolution_x = sc.render.resolution_y = size
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam)
cam.data.type = "ORTHO"; cam.data.ortho_scale = float(os.environ.get("ORTHO", "2.6")); sc.camera = cam
tiles = []
for v in views:
    a = math.radians(v)
    cz = float(os.environ.get("CZ", "1.05")); cx = float(os.environ.get("CX", "0"))
    cam.location = (6.4 * math.sin(a) + cx * math.cos(a), -6.4 * math.cos(a) + cx * math.sin(a), cz)
    cam.rotation_euler = (math.radians(90), 0, a)
    for f in frames:
        sc.frame_set(f)
        p = out.replace(".png", f"-{v}-{f}.png")
        sc.render.filepath = p
        bpy.ops.render.render(write_still=True)
        tiles.append(p)
W, H = size * len(frames), size * len(views)
img = bpy.data.images.new("o", W, H)
px = [0.0] * (W * H * 4)
for k, p in enumerate(tiles):
    r, c = divmod(k, len(frames))
    im = bpy.data.images.load(p); src = list(im.pixels)
    for y in range(size):
        dy = (len(views) - 1 - r) * size + y
        a0 = (dy * W + c * size) * 4
        px[a0:a0 + size * 4] = src[y * size * 4:(y + 1) * size * 4]
    os.remove(p)
img.pixels = px; img.filepath_raw = out; img.file_format = "PNG"; img.save()
print("ACTIONS", [a.name for a in bpy.data.actions])
