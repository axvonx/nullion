"""The Landauer abyss as a procedural 3D set (env `abyss`, round 10). Imported by env_abyss.py and env_abyss_thumbs.py.

The place: a ledge of pale ash (erased bits) at the bottom of the stack, walled in by a radiator the size of a cliff
(heat-sink fins, worn and rimed), dotted with dead vent chimneys, and open at the back onto the abyss, where the
layer's idle black hole hangs with a dim, lopsided disk. Heat has run out: the only light is the hole's faint disk,
two vents with a last ember, a lone bit hovering over the drop, a few unerased bits glinting in the ash, and the
lantern creatures themselves.

Every form comes from a rule, not a hand-placed primitive:
- floor: a height field (stage kept flat at z=0, ash banks rising toward the walls, a raised lip, then the drop),
  ripples ringing out from under the lone bit (the kT ln 2 heat ripples of the 2D layer, frozen into the ash);
- radiator cliffs: fins grown along guide curves, each a thick plate with an eroded outer edge, a jagged top, lean
  and twist from noise, displaced by layered noise, rime drawn on top edges and drip streaks by rule;
- chimneys: a growth grammar (rings stacked along a random walk, beehive flares at irregular intervals, branches
  spawned by chance while the radius allows, lumpy per-vertex radius from noise), with open mouths;
- dead tube worms, erased-bit pebbles and fallen fin slabs: scatter by Poisson-disc sampling with rules about where
  they may sit (never inside the stage's clear box above z=0.08).
"""
import math
import os
import random

import bpy
import numpy as np
from mathutils import Vector, Matrix, noise

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ENV_DIR = os.path.join(ROOT, "env", "abyss")
CAST = ("reaper", "nan", "bot", "cow")
CAST_X = (-3.15, -1.05, 1.05, 3.15)
CLEAR = ((-4.3, 4.3), (-1.6, 1.6), (0.0, 2.8))   # the stage's clear box
FLOOR_DETAIL_Z = 0.08

# Where the light lives (static sources, baked).
HOLE = Vector((0.8, 22.0, 2.6))     # inside 30 m of the viewer's camera (its far plane)
HOLE_R = 3.0
BIT = Vector((-1.7, 8.0, 3.3))           # the lone bit, hovering over the drop
EMBERS = []                              # filled by build(): chimney mouths that still glow
TOPS = []                                # filled by build(): (base xy, mouth centre) of each main chimney

COL = {
    "ash": (0.16, 0.17, 0.19), "ash_hi": (0.30, 0.32, 0.35), "ash_lo": (0.07, 0.075, 0.085),
    "iron": (0.035, 0.037, 0.045), "iron_hi": (0.075, 0.08, 0.09), "rime": (0.26, 0.30, 0.34),
    "vent": (0.05, 0.045, 0.045), "crust": (0.20, 0.19, 0.18), "stain": (0.16, 0.07, 0.04),
    "bone": (0.50, 0.50, 0.47), "bit": (0.32, 0.36, 0.40),
}
HOLE_COL = (0.62, 0.86, 1.0)     # the layer accent #9ce0ff, as light
EMBER_COL = (1.0, 0.22, 0.06)
BIT_COL = (0.86, 0.95, 1.0)


# ------------------------------------------------------------------ utilities
def use_gpu(sc):
    """Cycles on the Metal GPU. Raises if there is none (no silent CPU fallback: renders would take far longer)."""
    p = bpy.context.preferences.addons["cycles"].preferences
    p.compute_device_type = "METAL"
    p.get_devices()
    metal = [d for d in p.devices if d.type == "METAL"]
    if not metal:
        raise RuntimeError("no METAL device for Cycles")
    for d in p.devices:
        d.use = d.type == "METAL"
    sc.cycles.device = "GPU"


def look_at(o, target):
    d = Vector(target) - o.location
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()


def stage_camera(sc, res, name="stage"):
    """The viewer's camera: (0, -7.7, 1.3) looking at (0, 0, 0.9), 67 degrees horizontal."""
    cd = bpy.data.cameras.new(name)
    cd.sensor_fit = "HORIZONTAL"
    cd.angle = math.radians(67)
    cd.clip_end = 400
    cam = bpy.data.objects.new(name, cd)
    sc.collection.objects.link(cam)
    cam.location = (0, -7.7, 1.3)
    look_at(cam, (0, 0, 0.9))
    sc.camera = cam
    sc.render.resolution_x, sc.render.resolution_y = res
    return cam


def fbm(x, y=0.0, z=0.0, oct=4, seed=0):
    return noise.fractal(Vector((x + seed * 17.3, y + seed * 7.1, z + seed * 3.7)), 0.7, 2.0, oct, noise_basis="PERLIN_ORIGINAL")


def nvec(p, seed=0):
    return noise.noise_vector(Vector((p[0] + seed * 11.1, p[1] + seed * 5.3, p[2] + seed * 2.9)), noise_basis="PERLIN_ORIGINAL")


def lerp(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def smooth(t):
    t = clamp(t)
    return t * t * (3 - 2 * t)


class Batch:
    """Accumulates vertices, faces and per-vertex albedo (and emission) for one set object."""

    def __init__(self, name):
        self.name, self.v, self.f, self.c, self.e = name, [], [], [], []

    def add(self, verts, faces, cols, emits=None):
        o = len(self.v)
        self.v.extend(verts)
        self.f.extend([tuple(i + o for i in f) for f in faces])
        self.c.extend(cols)
        self.e.extend(emits or [(0.0, 0.0, 0.0)] * len(verts))
        if not (len(self.v) == len(self.c) == len(self.e)):
            raise AssertionError(f"{self.name}: attribute count mismatch")

    def build(self, coll, mat):
        if not self.v:
            raise AssertionError(f"{self.name}: empty batch")
        me = bpy.data.meshes.new(self.name)
        me.from_pydata([tuple(v) for v in self.v], [], self.f)
        me.validate(clean_customdata=False)
        if len(me.vertices) != len(self.v):
            raise AssertionError(f"{self.name}: validate changed vertex count")
        for nm, arr in (("albedo", self.c), ("emit", self.e)):
            at = me.color_attributes.new(nm, "FLOAT_COLOR", "POINT")
            flat = np.ones((len(arr), 4), np.float32)
            flat[:, :3] = np.asarray(arr, np.float32)
            at.data.foreach_set("color", flat.ravel())
        me.shade_smooth() if hasattr(me, "shade_smooth") else None
        o = bpy.data.objects.new(self.name, me)
        coll.objects.link(o)
        o.data.materials.append(mat)
        return o


TEX_DIR = os.path.join(ROOT, "refs", "textures")
# CC0 textures (ambientCG; refs/textures/manifest.jsonl): (folder, tile metres, strength, saturation, projection)
TEXTURES = {
    "ash": ("ambientcg-Gravel043/Gravel043_1K-JPG", 1.2, 0.75, 0.0, "FLAT"),     # the ash of erased bits: fine grit
    "iron": ("ambientcg-Metal064/Metal064_1K-JPG", 1.6, 0.8, 0.25, "BOX"),     # the radiator: corroded iron, mostly value
    "vent": ("ambientcg-Rock035/Rock035_1K-JPG", 0.9, 0.7, 0.15, "BOX"),       # dead chimneys: black cave rock
}


def _tex(nt, path, colorspace):
    if not os.path.exists(path):
        raise FileNotFoundError(path)
    n = nt.nodes.new("ShaderNodeTexImage")
    n.image = bpy.data.images.load(path, check_existing=True)
    n.image.colorspace_settings.name = colorspace
    return n


def set_material(kind=None):
    """Albedo and emission from vertex attributes. With `kind`, a CC0 photo texture modulates the albedo (as a
    normalised multiply, so the set's own colours still lead) and adds its normal and roughness at modest strength."""
    m = bpy.data.materials.new(f"abyss-{kind or 'set'}")
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    a = nt.nodes.new("ShaderNodeAttribute"); a.attribute_name = "albedo"; a.attribute_type = "GEOMETRY"
    e = nt.nodes.new("ShaderNodeAttribute"); e.attribute_name = "emit"; e.attribute_type = "GEOMETRY"
    nt.links.new(e.outputs["Color"], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 1.0
    b.inputs["Roughness"].default_value = 0.82
    b.inputs["Specular IOR Level"].default_value = 0.35
    if kind is None:
        nt.links.new(a.outputs["Color"], b.inputs["Base Color"])
        return m
    stem, tile, strength, sat, proj = TEXTURES[kind]
    base = os.path.join(TEX_DIR, stem)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / tile, 1 / tile, 1 / tile)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    col = _tex(nt, base + "_Color.jpg", "sRGB")
    rough = _tex(nt, base + "_Roughness.jpg", "Non-Color")
    nrm = _tex(nt, base + "_NormalGL.jpg", "Non-Color")
    for t in (col, rough, nrm):
        t.projection = proj
        t.projection_blend = 0.25
        nt.links.new(mp.outputs["Vector"], t.inputs["Vector"])
    # value (and a little hue) of the photo, normalised to mean 1, mixed in by `strength`
    import numpy as np
    px = np.empty(len(col.image.pixels), np.float32)
    col.image.pixels.foreach_get(px)
    c = px.reshape(-1, 4)[:, :3]          # byte image pixels come back sRGB-encoded: linearise before the mean
    mean = float(np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4).mean())
    if mean <= 0:
        raise AssertionError(f"{stem}: black texture")
    hs = nt.nodes.new("ShaderNodeHueSaturation"); hs.inputs["Saturation"].default_value = sat
    nt.links.new(col.outputs["Color"], hs.inputs["Color"])
    norm = nt.nodes.new("ShaderNodeMix"); norm.data_type = "RGBA"; norm.blend_type = "MULTIPLY"
    norm.inputs["Factor"].default_value = 1.0
    norm.inputs["B"].default_value = (1 / mean, 1 / mean, 1 / mean, 1)
    nt.links.new(hs.outputs["Color"], norm.inputs["A"])
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = strength
    nt.links.new(a.outputs["Color"], mix.inputs["A"])
    nt.links.new(norm.outputs["Result"], mix.inputs["B"])
    nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    rm = nt.nodes.new("ShaderNodeMapRange")
    rm.inputs["To Min"].default_value = 0.6; rm.inputs["To Max"].default_value = 1.0
    nt.links.new(rough.outputs["Color"], rm.inputs["Value"])
    nt.links.new(rm.outputs["Result"], b.inputs["Roughness"])
    nm = nt.nodes.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value = 0.4
    nt.links.new(nrm.outputs["Color"], nm.inputs["Color"])
    nt.links.new(nm.outputs["Normal"], b.inputs["Normal"])
    return m


# ------------------------------------------------------------------ floor
def edge_y(x):
    """Where the ledge drops into the abyss."""
    return 5.0 + 0.9 * fbm(x * 0.13, 0.5, seed=3) + 0.02 * x * x


def floor_z(x, y):
    # ash banks rise toward the side walls (and a little toward the camera); behind the stage the ledge stays low so
    # the notch and the hole stay in view
    dx = max(0.0, abs(x) - 4.9); dy = 0.4 * max(0.0, -y - 3.6)
    s = smooth(math.hypot(dx, dy) / 3.0)
    r = math.hypot(x - BIT.x, y - BIT.y)
    ripple = math.sin(r * 6.0 + 1.6 * fbm(x * 0.4, y * 0.4, seed=5)) * (0.5 + 0.5 * fbm(x * 0.2, y * 0.2, seed=6))
    fine = fbm(x * 2.2, y * 2.2, seed=7, oct=3)
    z = 0.012 * ripple + 0.006 * fine
    bank = s * (0.35 + 0.9 * abs(fbm(x * 0.12, y * 0.12, seed=8))) + max(0.0, abs(x) - 5.0) ** 1.3 * 0.22
    back = smooth((y - 2.3) / 2.0) * (0.04 + 0.12 * abs(fbm(x * 0.3, y * 0.3, seed=12)))
    z += bank + back + (s + back) * 0.05 * ripple
    d = y - edge_y(x)
    z += 0.22 * math.exp(-((d + 0.45) / 0.4) ** 2) * (1 - 0.5 * smooth((abs(x) - 3) / 4))   # the raised lip
    if d > 0:
        z -= 4.0 * d ** 1.5 + 0.6 * d * abs(fbm(x * 0.5, y * 0.5, seed=9))
    return max(z, -40.0)


def build_floor(batch):
    xs = np.concatenate([np.linspace(-30, -9, 50, endpoint=False), np.linspace(-9, 9, 260, endpoint=False), np.linspace(9, 30, 51)])
    ys = np.concatenate([np.linspace(-16, -4.5, 26, endpoint=False), np.linspace(-4.5, 7.5, 170, endpoint=False), np.linspace(7.5, 13, 22)])
    nx, ny = len(xs), len(ys)
    verts, cols = [], []
    for y in ys:
        for x in xs:
            z = floor_z(x, y)
            # inside the stage the floor stays within a few centimetres of 0
            if abs(x) < 4.6 and abs(y) < 2.0 and not -0.03 <= z <= 0.03:
                raise AssertionError(f"stage floor off z=0 at {x:.2f},{y:.2f}: {z:.3f}")
            verts.append((x, y, z))
            r = math.hypot(x - BIT.x, y - BIT.y)
            crest = 0.5 + 0.5 * math.sin(r * 6.0 + 1.6 * fbm(x * 0.4, y * 0.4, seed=5))
            t = clamp(0.5 + 0.6 * fbm(x * 0.3, y * 0.3, seed=10) + 0.25 * (crest - 0.5))
            c = lerp(COL["ash_lo"], COL["ash"], t)
            if crest > 0.85:
                c = lerp(c, COL["ash_hi"], (crest - 0.85) / 0.15 * 0.6)
            d = y - edge_y(x)
            if d > -0.2:
                c = lerp(c, COL["ash_lo"], clamp((d + 0.2) / 1.0))   # the drop darkens
            cols.append(c)
    faces = []
    for j in range(ny - 1):
        for i in range(nx - 1):
            a = j * nx + i
            faces.append((a, a + 1, a + nx + 1, a + nx))
    batch.add(verts, faces, cols)


# ------------------------------------------------------------------ radiator cliffs (fin grammar)
def resample(pts, step, rnd, jitter):
    """Points along a polyline every `step` (+- jitter), with tangent."""
    out, seglens = [], []
    P = [Vector((p[0], p[1], 0)) for p in pts]
    for a, b in zip(P, P[1:]):
        seglens.append((b - a).length)
    total = sum(seglens)
    s = step * 0.5
    while s < total:
        acc = 0
        for k, L in enumerate(seglens):
            if s <= acc + L:
                t = (s - acc) / L
                p = P[k].lerp(P[k + 1], t)
                tan = (P[k + 1] - P[k]).normalized()
                out.append((s, p, tan))
                break
            acc += L
        s += step * (1 + jitter * (rnd.random() * 2 - 1))
    return out


def fin(batch, base, tan, inward, depth, height, thick, zb, seed, lean=0.0, twist=0.0, rime=True):
    """One radiator fin: a thick plate from the wall (a=0) out to an eroded edge (a=1), from zb to a jagged top."""
    rnd = random.Random(seed)
    rot = Matrix.Rotation(twist, 3, "Z")
    tan, inward = rot @ tan, rot @ inward
    up = Vector((0, 0, 1))
    na = 8
    nb = max(4, min(48, int(height / 0.3) + 2))
    # broken corner: a step bitten out of the top beyond a_cut (a third of the fins)
    a_cut = rnd.uniform(0.25, 0.8) if rnd.random() < 0.35 else 2.0
    bite = height * rnd.uniform(0.08, 0.3)
    mid = {}
    for j in range(nb):
        b = j / (nb - 1)
        # the outer edge stays straight, like a plate, except where erosion bites into it
        notch = depth * 0.45 * max(0.0, fbm(b * height * 0.35, seed=seed) - 0.2)
        dep = depth * (1 + 0.06 * fbm(b * 2.0, seed=seed + 3)) - notch
        for i in range(na):
            a = i / (na - 1)
            top = height * (1 - 0.05 * a) + 0.2 * fbm(a * 2.5, 0.3, seed=seed + 1) + 0.05 * fbm(a * 11, seed=seed + 2)
            top -= bite * smooth((a - a_cut) / 0.12)
            z = zb + b * top
            p = base + inward * (a * dep - 0.25) + up * z + inward * (lean * b * top)
            d = nvec(p * 0.35, seed) * 0.10 + nvec(p * 1.8, seed + 4) * 0.02
            mid[i, j] = p + d
    verts, cols, faces = [], [], []
    idx = {}
    for side in (-1, 1):
        for j in range(nb):
            b = j / (nb - 1)
            for i in range(na):
                a = i / (na - 1)
                t = thick * (1 - 0.45 * b) * (1 - 0.25 * a)
                p = mid[i, j] + tan * side * t * 0.5 * (1 + 0.3 * fbm(a * 4, b * 6, seed=seed + 5))
                idx[side, i, j] = len(verts)
                verts.append(tuple(p))
                # strata banding, rime on the top band and dripping down the outer edge
                z = p.z
                band = 0.5 + 0.5 * math.sin(z * 2.7 + 2.0 * fbm(p.x * 0.3, p.y * 0.3, z * 0.2, seed=seed))
                c = lerp(COL["iron"], COL["iron_hi"], band * 0.8 * rnd.uniform(0.7, 1.0))
                if rime:
                    # rime on the top edge, and drips down the outer edge where noise lets it run
                    drip = b > 0.97 - 0.12 * max(0.0, fbm(p.x * 3, p.y * 3, z * 0.8, seed=seed + 6))
                    if drip or (a > 0.9 and fbm(z * 1.1, a, seed=seed + 7) > 0.4):
                        c = lerp(c, COL["rime"], 0.4 + 0.3 * rnd.random())
                cols.append(c)
    for side in (-1, 1):
        for j in range(nb - 1):
            for i in range(na - 1):
                q = (idx[side, i, j], idx[side, i + 1, j], idx[side, i + 1, j + 1], idx[side, i, j + 1])
                faces.append(q if side > 0 else q[::-1])
    # rims: outer edge (a=1), top (j=nb-1), root (a=0)
    for j in range(nb - 1):
        for i in (na - 1, 0):
            q = (idx[-1, i, j], idx[1, i, j], idx[1, i, j + 1], idx[-1, i, j + 1])
            faces.append(q if i == na - 1 else q[::-1])
    for i in range(na - 1):
        j = nb - 1
        faces.append((idx[-1, i, j], idx[1, i, j], idx[1, i + 1, j], idx[-1, i + 1, j])[::-1])
    batch.add(verts, faces, cols)


def body(batch, samples, hfun, zb_fun, seed, back=0.3):
    """The radiator's base plate behind its fins: a displaced ribbon along the guide."""
    verts, cols, faces = [], [], []
    rows = None
    for k, (s, p, tan, inward) in enumerate(samples):
        H = hfun(s) * 1.05
        zb = zb_fun(p)
        n = 36
        ring = []
        for j in range(n):
            z = zb + (H) * j / (n - 1)
            q = p - inward * back + Vector((0, 0, z))
            q += nvec(q * 0.4, seed) * 0.35 - inward * abs(fbm(q.x * 0.6, q.y * 0.6, q.z * 0.6, seed=seed)) * 0.4
            ring.append(len(verts))
            verts.append(tuple(q))
            band = 0.5 + 0.5 * math.sin(q.z * 2.7 + 2.0 * fbm(q.x * 0.3, q.y * 0.3, seed=seed))
            cols.append(lerp(COL["iron"], COL["iron_hi"], band * 0.5))
        if rows is not None:
            for j in range(n - 1):
                faces.append((rows[j], ring[j], ring[j + 1], rows[j + 1]))
        rows = ring
    batch.add(verts, faces, cols)


def radiator(batch, guide, inward_hint, hfun, zb_fun, seed, step=0.52, depth=(1.2, 2.6), thick=(0.1, 0.2), broken=0.12):
    rnd = random.Random(seed)
    samp = []
    for s, p, tan in resample(guide, step, rnd, 0.25):
        inward = Vector((-tan.y, tan.x, 0))
        if inward.dot(Vector(inward_hint)) < 0:
            inward = -inward
        samp.append((s, p, tan, inward))
    for k, (s, p, tan, inward) in enumerate(samp):
        H = hfun(s) * (0.8 + 0.4 * rnd.random())
        if rnd.random() < broken:
            H *= rnd.uniform(0.25, 0.55)
        dep = rnd.uniform(*depth) * (1 + 0.3 * fbm(s * 0.2, seed=seed))
        lean = rnd.uniform(-0.03, 0.10)
        if abs(p.y) < CLEAR[1][1] + 1.4 and abs(p.x) < 9:
            # rule: a fin beside the stage stops short of the clear box (its noise and lean included)
            dep = min(dep, (abs(p.x) - CLEAR[0][1] - 0.15) / 1.35)
            lean = min(lean, 0.02)
            if dep < 0.4:
                raise AssertionError(f"radiator {seed}: no room for a fin at {p[:]}")
        fin(batch, p, tan, inward, dep, H, rnd.uniform(*thick), zb_fun(p), seed * 1000 + k, lean=lean,
            twist=rnd.uniform(-0.12, 0.12))
    body(batch, samp[::2], hfun, zb_fun, seed + 50)
    return samp


# ------------------------------------------------------------------ chimneys (growth grammar)
def chimney(batch, ebatch, base, r0, hmax, seed, live=False, depth_level=0, direction=None):
    rnd = random.Random(seed)
    sides = 22 if depth_level == 0 else 13
    step = 0.09
    p = Vector(base) - Vector((0, 0, 0.35))
    d = Vector(direction or (rnd.uniform(-0.1, 0.1), rnd.uniform(-0.1, 0.1), 1)).normalized()
    rings, radii, frames = [], [], []
    h = 0.0
    nflare = rnd.randint(5, 9)
    k = 0
    children = []
    while h < hmax:
        t = h / hmax
        r = r0 * (1 - 0.62 * t ** 0.8)
        # beehive flare every few rings (the rib bands of the vents' own growth)
        if k % nflare == nflare - 1:
            nflare = rnd.randint(5, 10)
        phase = (k % max(nflare, 1)) / max(nflare, 1)
        r *= 1 + 0.34 * math.sin(phase * math.pi) ** 6
        # random walk, biased up
        d = (d + nvec(p * 0.8, seed) * 0.08 + Vector((0, 0, 0.05))).normalized()
        if rnd.random() < 0.07 and r > 0.14 and depth_level < 2 and 0.15 < t < 0.8:
            out = Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), 0)).normalized()
            cd = (d + out * rnd.uniform(0.35, 0.8)).normalized()
            children.append((p.copy(), r * rnd.uniform(0.45, 0.6), (hmax - h) * rnd.uniform(0.45, 0.8), cd))
        a = Vector((1, 0, 0)) if abs(d.x) < 0.9 else Vector((0, 1, 0))
        u = d.cross(a).normalized(); w = d.cross(u)
        rings.append([])
        for s in range(sides):
            ang = 2 * math.pi * s / sides
            lump = (1 + 0.3 * fbm(math.cos(ang) * 1.3, math.sin(ang) * 1.3, h * 1.4, seed=seed)
                    + 0.12 * fbm(math.cos(ang) * 4, math.sin(ang) * 4, h * 6, seed=seed + 1))
            q = p + (u * math.cos(ang) + w * math.sin(ang)) * r * lump
            rings[-1].append(q)
        radii.append(r); frames.append((p.copy(), u, w))
        p = p + d * step
        h += step
        k += 1
    verts, cols, faces, emits = [], [], [], []
    n = len(rings)
    for j, ring in enumerate(rings):
        for q in ring:
            verts.append(tuple(q))
            t = j / max(1, n - 1)
            c = lerp(COL["vent"], COL["crust"], clamp(0.5 + 0.8 * fbm(q.x * 2, q.y * 2, q.z * 2, seed=seed + 2)) * 0.7)
            if live and t > 0.8:
                c = lerp(c, COL["stain"], (t - 0.8) / 0.2)
            cols.append(c)
    for j in range(n - 1):
        for s in range(sides):
            a = j * sides + s; b = j * sides + (s + 1) % sides
            faces.append((a, b, b + sides, a + sides))
    # the mouth: a lip turning inward and down, then a floor (the ember sits there)
    p_top, u, w = frames[-1]
    top0 = (n - 1) * sides
    inner = []
    for s in range(sides):
        q = Vector(verts[top0 + s])
        inner.append(len(verts))
        verts.append(tuple(p_top + (q - p_top) * 0.6 - Vector((0, 0, 0.05))))
        cols.append(COL["vent"])
    for s in range(sides):
        a, b = top0 + s, top0 + (s + 1) % sides
        faces.append((a, b, inner[(s + 1) % sides], inner[s]))
    deep = []
    for s in range(sides):
        q = Vector(verts[inner[s]])
        deep.append(len(verts))
        verts.append(tuple(q - Vector((0, 0, 0.4))))
        cols.append(COL["vent"])
    for s in range(sides):
        faces.append((inner[s], inner[(s + 1) % sides], deep[(s + 1) % sides], deep[s]))
    batch.add(verts, faces, cols)
    if live:
        c = p_top - Vector((0, 0, 0.32))
        ev = [tuple(c)] + [tuple(Vector(verts[deep[s]]) + Vector((0, 0, 0.06))) for s in range(sides)]
        ef = [(0, 1 + s, 1 + (s + 1) % sides) for s in range(sides)]
        ebatch.add(ev, ef, [(0.0, 0.0, 0.0)] * len(ev), [tuple(x * 6.0 for x in EMBER_COL)] * len(ev))
        EMBERS.append(p_top.copy() - Vector((0, 0, 0.1)))
    for (cp, cr, ch, cd) in children:
        chimney(batch, ebatch, cp + Vector((0, 0, 0.35)), cr, ch, seed * 7 + len(children), False, depth_level + 1, cd)
    return frames[-1][0]


# ------------------------------------------------------------------ scatter
def poisson(rnd, region, n, min_d, ok):
    pts = []
    tries = 0
    (x0, x1), (y0, y1) = region
    while len(pts) < n and tries < n * 40:
        tries += 1
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if not ok(x, y):
            continue
        if any((x - a) ** 2 + (y - b) ** 2 < min_d * min_d for a, b in pts):
            continue
        pts.append((x, y))
    return pts


def in_clear_xy(x, y, pad=0.0):
    return CLEAR[0][0] - pad <= x <= CLEAR[0][1] + pad and CLEAR[1][0] - pad <= y <= CLEAR[1][1] + pad


def rounded_cube(size, rnd):
    """A bit: a cube with its corners pulled in (3x3 per face grid, partly spherified)."""
    vs, idx, faces = [], {}, []
    g = [-1, 0, 1]
    def vid(x, y, z):
        key = (x, y, z)
        if key not in idx:
            v = Vector(key)
            v = v.lerp(v.normalized() * 1.6, 0.25) if v.length > 0 else v
            idx[key] = len(vs); vs.append(v * size * 0.5 * (1 + 0.08 * rnd.random()))
        return idx[key]
    for axis in range(3):
        for sgn in (-1, 1):
            for i in range(2):
                for j in range(2):
                    def P(a, b):
                        c = [0, 0, 0]; c[axis] = sgn
                        o = [k for k in range(3) if k != axis]
                        c[o[0]] = g[a]; c[o[1]] = g[b]
                        return vid(*c)
                    q = (P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1))
                    faces.append(q if (sgn > 0) == (axis != 1) else q[::-1])
    return vs, faces


def scatter_bits(batch, ebatch, rnd):
    def ok(x, y):
        z = floor_z(x, y)
        return y < edge_y(x) - 0.3 and z < 2.5
    pts = poisson(rnd, ((-6.2, 6.2), (-7, 5.5)), 900, 0.13, ok)
    glow = 0
    for (x, y) in pts:
        near_wall = clamp((abs(x) - 3.6) / 1.4)
        if rnd.random() > 0.1 + 0.9 * near_wall:
            continue
        size = rnd.uniform(0.03, 0.12) * (0.6 + 0.5 * near_wall)
        z0 = floor_z(x, y)
        if in_clear_xy(x, y, 0.3):
            size = min(size, 0.05)
        vs, fs = rounded_cube(size, rnd)
        R = Matrix.Rotation(rnd.uniform(0, 6.3), 3, "Z") @ Matrix.Rotation(rnd.uniform(-0.5, 0.5), 3, "X")
        sink = size * rnd.uniform(0.25, 0.5)
        world = [tuple(R @ v + Vector((x, y, z0 + size * 0.5 - sink))) for v in vs]
        if in_clear_xy(x, y) and max(v[2] for v in world) > FLOOR_DETAIL_Z - 0.005:
            continue
        shade = rnd.uniform(0.6, 1.25)
        lit = not in_clear_xy(x, y, 1.0) and rnd.random() < 0.035 and glow < 26
        if lit:
            glow += 1
            ebatch.add(world, fs, [COL["bit"]] * len(world), [tuple(c * rnd.uniform(0.8, 2.5) for c in BIT_COL)] * len(world))
        else:
            batch.add(world, fs, [tuple(c * shade for c in COL["bit"])] * len(world))


def tube(batch, base, direction, length, radius, rnd, bend):
    sides, n = 6, 7
    verts, faces, cols = [], [], []
    d = Vector(direction).normalized()
    a = Vector((1, 0, 0)) if abs(d.x) < 0.9 else Vector((0, 1, 0))
    u = d.cross(a).normalized(); w = d.cross(u)
    for j in range(n):
        t = j / (n - 1)
        c = Vector(base) + d * length * t + Vector(bend) * length * t * t
        r = radius * (1 - 0.25 * t) * (1.25 if j == n - 1 else 1)
        for s in range(sides):
            ang = 2 * math.pi * s / sides
            verts.append(tuple(c + (u * math.cos(ang) + w * math.sin(ang)) * r))
            cols.append(lerp(COL["bone"], COL["iron_hi"], (1 - t) * 0.6 * rnd.random()))
    for j in range(n - 1):
        for s in range(sides):
            a0 = j * sides + s; b0 = j * sides + (s + 1) % sides
            faces.append((a0, b0, b0 + sides, a0 + sides))
    batch.add(verts, faces, cols)


def worms(batch, centre, rnd, count):
    cx, cy = centre[0], centre[1]
    for _ in range(count):
        ang = rnd.uniform(0, 6.3); rr = rnd.uniform(0.45, 1.5)
        x, y = cx + math.cos(ang) * rr, cy + math.sin(ang) * rr
        if in_clear_xy(x, y, 0.4) or y > edge_y(x) - 0.4:
            continue
        L = rnd.uniform(0.2, 1.1) * (1.3 - rr / 1.5)
        d = Vector((-(x - cx) * 0.25 + rnd.uniform(-0.2, 0.2), -(y - cy) * 0.25 + rnd.uniform(-0.2, 0.2), 1))
        tube(batch, (x, y, floor_z(x, y) - 0.05), d, L, rnd.uniform(0.014, 0.035), rnd,
             (rnd.uniform(-0.15, 0.15), rnd.uniform(-0.15, 0.15), 0))


# ------------------------------------------------------------------ the hole
def hole(ebatch, black):
    """The layer's idle black hole: a black disc, a thin photon ring, a near-edge-on disk brighter on one side."""
    c = HOLE
    tilt = Matrix.Rotation(math.radians(6), 3, "X")        # disk plane nearly edge-on from the stage
    face = Matrix.Rotation(math.radians(90), 3, "X")       # the shadow faces the stage (-y)
    # shadow disc (black, no emission)
    n = 64
    vs = [tuple(c + Vector((0, 0.6, 0)))] + [tuple(c + Vector((0, 0.6, 0)) + face @ Vector((math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n), 0)) * HOLE_R) for k in range(n)]
    black.add(vs, [(0, 1 + k, 1 + (k + 1) % n) for k in range(n)], [(0.0, 0.0, 0.0)] * len(vs))
    # photon ring: a thin flat annulus facing the stage, brighter on its left (approaching side)
    vs, fs, es = [], [], []
    for k in range(n):
        a = 2 * math.pi * k / n
        for rr in (HOLE_R * 1.0, HOLE_R * 1.07, HOLE_R * 1.14):
            vs.append(tuple(c + face @ Vector((math.cos(a), math.sin(a), 0)) * rr))
            side = 0.55 + 0.45 * math.cos(a - math.pi * 0.85)
            mid = 1.0 if rr == HOLE_R * 1.07 else 0.3
            es.append(tuple(x * 1.1 * side * mid for x in HOLE_COL))
    for k in range(n):
        k2 = (k + 1) % n
        for j in range(2):
            fs.append((k * 3 + j, k2 * 3 + j, k2 * 3 + j + 1, k * 3 + j + 1))
    ebatch.add(vs, fs, [(0.0, 0.0, 0.0)] * len(vs), es)
    # accretion disk: annulus 1.35R..3.4R, tilted nearly edge-on, Doppler-bright on one side, dimming outward
    vs, fs, es = [], [], []
    m_r = 28
    for k in range(n):
        a = 2 * math.pi * k / n
        for j in range(m_r):
            t = j / (m_r - 1)
            rr = HOLE_R * (1.35 + 2.05 * t)
            jitter = 1 + 0.06 * fbm(math.cos(a) * 2, math.sin(a) * 2, t * 4, seed=40)
            vs.append(tuple(c + tilt @ Vector((math.cos(a), math.sin(a), 0)) * rr * jitter))
            beam = 0.25 + 0.75 * (0.5 + 0.5 * math.cos(a - math.pi)) ** 2
            streak = max(0.0, 0.35 + 0.65 * math.sin(rr * 3.0 + 3 * fbm(a, t * 3, seed=41))) ** 2
            es.append(tuple(x * 0.14 * beam * (1 - t) ** 2.2 * streak for x in HOLE_COL))
    for k in range(n):
        k2 = (k + 1) % n
        for j in range(m_r - 1):
            fs.append((k * m_r + j, k2 * m_r + j, k2 * m_r + j + 1, k * m_r + j + 1))
    ebatch.add(vs, fs, [(0.0, 0.0, 0.0)] * len(vs), es)


def lone_bit(ebatch):
    rnd = random.Random(99)
    vs, fs = rounded_cube(0.17, rnd)
    R = Matrix.Rotation(0.5, 3, "Z") @ Matrix.Rotation(0.3, 3, "X")
    ebatch.add([tuple(R @ v + BIT) for v in vs], fs, [(1.0, 1.0, 1.0)] * len(vs), [tuple(x * 5 for x in BIT_COL)] * len(vs))


# ------------------------------------------------------------------ the whole set
def build(coll=None):
    """Builds the set into collection `abyss-set`. Returns (objects, static lights)."""
    EMBERS.clear()
    TOPS.clear()
    if coll is None:
        coll = bpy.data.collections.new("abyss-set")
        bpy.context.scene.collection.children.link(coll)
    mats = {k: set_material(k) for k in TEXTURES}
    mat = set_material()
    kind = {"floor": "ash", "cliffs": "iron", "back": "iron", "vents": "vent"}
    B = {k: Batch(f"abyss-{k}") for k in ("floor", "cliffs", "back", "vents", "litter", "glow", "hole")}
    build_floor(B["floor"])

    def zfloor(p):
        return floor_z(p.x, p.y) - 0.6

    def zabyss(p):
        return -26.0
    # near cliffs, left and right (fins pointing into the stage)
    radiator(B["cliffs"], [(-6.6, -10), (-6.9, -5), (-6.4, -1), (-6.9, 2.5), (-6.1, 5.4)], (1, 0, 0),
             lambda s: 6.0 + 2.5 * fbm(s * 0.15, seed=21) + s * 0.12, zfloor, 21, step=0.38, depth=(1.0, 1.8), thick=(0.06, 0.12))
    radiator(B["cliffs"], [(7.0, -10), (6.6, -5), (6.9, -0.5), (6.3, 2.8), (6.5, 5.6)], (-1, 0, 0),
             lambda s: 6.5 + 2.5 * fbm(s * 0.15, seed=22) + s * 0.15, zfloor, 22, step=0.38, depth=(1.0, 1.8), thick=(0.06, 0.12))
    # back walls rising out of the abyss, converging on a notch where the hole shows
    radiator(B["back"], [(-6.1, 5.4), (-5.8, 8.0), (-5.2, 11.0), (-4.6, 14.5)], (1, -0.6, 0),
             lambda s: 34.0 + 5 * fbm(s * 0.2, seed=23) - s * 0.5, zabyss, 23, step=0.45, depth=(1.4, 2.6), thick=(0.08, 0.16))
    radiator(B["back"], [(6.5, 5.6), (6.2, 8.4), (5.6, 11.5), (5.1, 14.5)], (-1, -0.6, 0),
             lambda s: 33.0 + 5 * fbm(s * 0.2, seed=24) - s * 0.6, zabyss, 24, step=0.45, depth=(1.4, 2.6), thick=(0.08, 0.16))
    # far ridge across the notch, silhouetted against the disk
    radiator(B["back"], [(-14, 18.5), (-5, 17.5), (4, 18.0), (14, 19.0)], (0, -1, 0),
             lambda s: 25.0 + 2.6 * fbm(s * 0.25, seed=25) + 1.5 * abs(math.sin(s * 0.4)), zabyss, 25, step=0.9,
             depth=(1.5, 3.5), thick=(0.3, 0.5), broken=0.3)
    # foreground framing: broken fin stubs in the bottom corners (low, clear of the cast's sight lines)
    rnd = random.Random(31)
    for k, (x, y, h) in enumerate([(-2.75, -3.6, 0.42), (-2.5, -3.95, 0.3), (-3.1, -3.3, 0.55), (2.65, -3.7, 0.38), (2.95, -3.4, 0.5)]):
        tan = Vector((1, 0.15 * rnd.uniform(-1, 1), 0)).normalized()
        fin(B["litter"], Vector((x, y, 0)), tan, Vector((-tan.y, tan.x, 0)), rnd.uniform(0.5, 0.8), h + 0.35, 0.09,
            -0.35, 700 + k, lean=rnd.uniform(-0.2, 0.2), twist=rnd.uniform(-0.4, 0.4))
    # fallen slabs on the ash: fins lying on their side, half buried (outside the clear box)
    for k, (x, y, ang) in enumerate([(-5.0, -2.6, 0.4), (5.2, -2.0, -0.7), (-4.6, 4.4, 1.2)]):
        rotm = Matrix.Rotation(ang, 3, "Z") @ Matrix.Rotation(math.radians(82), 3, "Y")
        tmp = Batch("tmp")
        fin(tmp, Vector((0, 0, 0)), Vector((0, 1, 0)), Vector((1, 0, 0)), 0.9, 1.9, 0.14, 0.0, 800 + k)
        z0 = floor_z(x, y)
        B["litter"].add([tuple(rotm @ Vector(v) + Vector((x, y, z0 - 0.1))) for v in tmp.v], tmp.f, tmp.c)
    # chimneys (two still hold an ember)
    rnd = random.Random(41)
    vents = [((-3.9, 3.4), 0.55, 2.6, True), ((-2.9, 4.3), 0.3, 1.5, False), ((-4.3, 2.3), 0.28, 1.2, False),
             ((3.9, 3.9), 0.6, 3.0, True), ((2.7, 4.5), 0.32, 1.9, False), ((4.3, 2.4), 0.3, 1.3, False),
             ((-4.2, -3.2), 0.3, 1.1, False), ((4.3, -2.8), 0.36, 1.6, False)]
    for k, ((x, y), r, h, live) in enumerate(vents):
        TOPS.append(((x, y), chimney(B["vents"], B["glow"], (x, y, floor_z(x, y)), r, h, 500 + k, live)))
        worms(B["litter"], (x, y), rnd, int(10 + 18 * r))
    scatter_bits(B["litter"], B["glow"], random.Random(51))
    hole(B["glow"], B["hole"])
    lone_bit(B["glow"])
    objs = {k: b.build(coll, mats[kind[k]] if k in kind else mat) for k, b in B.items()}
    lights = static_lights(coll)
    return objs, lights


def static_lights(coll):
    """Light that stays baked: the hole's spill, the embers, the lone bit, and the world's faint cold ambient."""
    out = []

    def add(name, kind, loc, col, w, size):
        d = bpy.data.lights.new(name, kind)
        d.color = col
        d.energy = w
        if kind == "AREA":
            d.shape = "DISK"; d.size = size
        else:
            d.shadow_soft_size = size
        o = bpy.data.objects.new(name, d)
        coll.objects.link(o)
        o.location = loc
        out.append(o)
        return o
    sp = add("hole-spill", "AREA", HOLE + Vector((0, -3, 0)), HOLE_COL, 1500, HOLE_R * 4)
    look_at(sp, (0, 0, 1.0))
    for k, e in enumerate(EMBERS):
        add(f"ember-{k}", "POINT", e, EMBER_COL, 45, 0.2)
    add("lone-bit", "POINT", BIT, BIT_COL, 70, 0.13)
    sc = bpy.context.scene
    if sc.world is None:
        sc.world = bpy.data.worlds.new("abyss")
    sc.world.use_nodes = True
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.0026, 0.0034, 0.0052, 1)
    sc.world.node_tree.nodes["Background"].inputs[1].default_value = 1.0
    return out


def check_clear(objs):
    """No set geometry inside the stage's clear box above the floor-detail line."""
    (x0, x1), (y0, y1), (z0, z1) = CLEAR
    bad = []
    for o in objs.values():
        co = np.empty(len(o.data.vertices) * 3, np.float32)
        o.data.vertices.foreach_get("co", co)
        co = co.reshape(-1, 3)
        m = (co[:, 0] > x0) & (co[:, 0] < x1) & (co[:, 1] > y0) & (co[:, 1] < y1) & (co[:, 2] > FLOOR_DETAIL_Z) & (co[:, 2] < z1)
        if m.any():
            bad.append(f"{o.name}: {int(m.sum())} vertices in the clear box, e.g. {co[m][0]}")
    if bad:
        raise AssertionError("; ".join(bad))


def check_sightlines(objs):
    """From the stage camera, rays to points on each cast position must reach them without hitting the set."""
    dg = bpy.context.evaluated_depsgraph_get()
    cam = Vector((0, -7.7, 1.3))
    sc = bpy.context.scene
    for x in CAST_X:
        for dx in (-0.4, 0.0, 0.4):
            for z in (0.15, 0.8, 1.5, 2.1):
                tgt = Vector((x + dx, 0, z))
                d = tgt - cam
                hit, loc, *_rest, ob, _m = sc.ray_cast(dg, cam, d.normalized(), distance=d.length - 0.05)
                if hit:
                    raise AssertionError(f"stage camera's view of {tgt[:]} blocked by {ob.name} at {loc[:]}")
