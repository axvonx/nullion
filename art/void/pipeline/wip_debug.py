"""Debugging aid for the wip language: WIP_FRAMES="signature:21,30;react:6" also renders those clip frames large
(workbench, three-quarter front, closer in) into $WIP_OUT (default: the scratch folder given in WIP_OUT). The real
strip is unchanged."""
import math
import os

import bpy

import rig


def install():
    spec = os.environ.get("WIP_FRAMES")
    if not spec:
        return
    out = os.environ.get("WIP_OUT")
    if not out:
        raise SystemExit("wip_debug: WIP_FRAMES needs WIP_OUT (a folder for the frames)")
    want = {}
    for part in spec.split(";"):
        clip, fs = part.split(":")
        want[clip] = [int(f) for f in fs.split(",")]
    orig = rig._strip

    def strip(arm, rg, path, per=6, size=260):
        orig(arm, rg, path, per, size)
        sc = bpy.context.scene
        sc.render.resolution_x = sc.render.resolution_y = 640
        cam = bpy.data.objects.new("dcam", bpy.data.cameras.new("dcam")); sc.collection.objects.link(cam)
        cam.data.type = "ORTHO"; cam.data.ortho_scale = float(os.environ.get("WIP_SCALE", "2.4"))
        az = math.radians(float(os.environ.get("WIP_AZ", "30")))
        cam.location = (6.4 * math.sin(az), -6.4 * math.cos(az), 1.5)
        cam.rotation_euler = (math.radians(86), 0, az); sc.camera = cam
        ad = arm.animation_data
        char = os.path.basename(path).split("-")[0]
        for clip, frames in want.items():
            for tr in ad.nla_tracks:
                tr.mute = tr.name != clip
            for o in bpy.data.objects:
                kd = getattr(getattr(o, "data", None), "shape_keys", None)
                if kd and kd.animation_data:
                    for tr in kd.animation_data.nla_tracks:
                        tr.mute = tr.name != clip
            for f in frames:
                for o in bpy.data.objects:
                    kd = getattr(getattr(o, "data", None), "shape_keys", None)
                    if kd:
                        for kb in kd.key_blocks[1:]:
                            kb.value = 0.0
                sc.frame_set(f)
                sc.render.filepath = os.path.join(out, f"{char}-{clip}-{f:03d}.png")
                bpy.ops.render.render(write_still=True)
        for tr in ad.nla_tracks:
            tr.mute = False
        bpy.data.objects.remove(cam, do_unlink=True)
    rig._strip = strip
