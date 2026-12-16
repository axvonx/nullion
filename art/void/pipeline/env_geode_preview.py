"""Preview env/geode/set.glb the way the viewer shows it: unlit vertex colours, from the stage camera (Workbench, flat).
    Blender -b --factory-startup --python blender/env_geode_preview.py -- <out.png> [yaw_degrees]"""
import math, os, sys
import bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import env_geode_gen as G
argv = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "env", "geode", "set.glb"))
sc = bpy.context.scene
cam = G.stage_camera(sc)
yaw = math.radians(float(argv[1])) if len(argv) > 1 else 0.0
c, s = math.cos(yaw), math.sin(yaw)
G.aim(cam, (G.CAM_LOC.x * c - G.CAM_LOC.y * s, G.CAM_LOC.x * s + G.CAM_LOC.y * c, G.CAM_LOC.z), G.CAM_TARGET)
sc.camera = cam
sc.render.engine = "BLENDER_WORKBENCH"
sc.display.shading.light = "FLAT"; sc.display.shading.color_type = "VERTEX"
sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
sc.render.resolution_x, sc.render.resolution_y = 1200, 500
sc.render.filepath = argv[0]
bpy.ops.render.render(write_still=True)
