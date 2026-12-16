"""Print each mesh's COLOR_0 percentiles (10/50/90, linear 0-1) straight from a GLB, as the viewer will read them.

    python3 blender/glb_colors.py env/<id>/set.glb
"""
import json, struct, sys
import numpy as np

b = open(sys.argv[1], "rb").read()
n = struct.unpack("<I", b[12:16])[0]
j = json.loads(b[20:20 + n]); bin_ = b[20 + n + 8:]
for m in j["meshes"]:
    for p in m["primitives"]:
        a = p["attributes"].get("COLOR_0")
        if a is None:
            print(m.get("name"), "no COLOR_0"); continue
        acc = j["accessors"][a]; bv = j["bufferViews"][acc["bufferView"]]
        ct = {5126: np.float32, 5123: np.uint16, 5121: np.uint8}[acc["componentType"]]; k = {"VEC3": 3, "VEC4": 4}[acc["type"]]
        arr = np.frombuffer(bin_, dtype=ct, count=acc["count"] * k, offset=bv.get("byteOffset", 0) + acc.get("byteOffset", 0)).reshape(-1, k).astype(float)
        if ct != np.float32:
            arr /= 65535 if ct == np.uint16 else 255
        lin = np.percentile(arr[:, :3], [10, 50, 90])
        srgb = [round(255 * (1.055 * x ** (1 / 2.4) - 0.055 if x > 0.0031308 else 12.92 * x)) for x in lin]
        print(f'{m.get("name")}: linear {lin.round(4).tolist()} -> sRGB {srgb}, max {arr[:, :3].max():.3f}')
