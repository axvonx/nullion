"""The lantern animated (round 3): eight clips rendered raw (transparent PNG frames) for the raw-vs-in-game page.
  blender1.sh -b --factory-startup --python anim.py -- <out_dir> <paper_dir> [clip,clip,...]
Squash, stretch and bend are mesh deformations (SimpleDeform modifiers keyed per frame), not image warps: the
"Pixar" rubber the owner asked to try. Embers are particles shed from the mouth. Paper: ambientCG Paper003 (CC0).
"""
import bpy, bmesh, json, math, sys, os, random
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
OUT, PAPER = argv[0], argv[1]
ONLY = argv[2].split(',') if len(argv) > 2 else None
DESIGN = [(0.0, 0.50), (0.03, 0.66), (0.12, 0.80), (0.3, 0.86), (0.42, 0.84), (0.55, 0.78), (0.68, 0.73), (0.8, 0.68), (0.9, 0.64), (1.0, 0.60)]
FPS = 24


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
        try:
            sc.render.engine = eng; break
        except TypeError:
            continue
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.fps = FPS; sc.render.resolution_x, sc.render.resolution_y = 640, 480
    sc.eevee.taa_render_samples = 24
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.05, 0.04, 0.09, 1); bg.inputs[1].default_value = 0.6
    return sc


def body_mesh(sides=96):
    bm = bmesh.new(); rings = []
    for f, w in DESIGN:
        z = 1 - f; ring = []
        for i in range(sides):
            a = 2 * math.pi * i / sides; c, s = math.cos(a), math.sin(a)
            r = 1 / ((abs(c) ** 3.0 + abs(s) ** 3.0) ** (1 / 3.0))
            k = 1 + 0.03 * math.sin(a * 7 + f * 23) * math.sin(f * 31 + a * 3)
            ring.append(bm.verts.new((c * r * w / 2 * k, s * r * w / 2 * k, z)))
        rings.append(ring)
    for r0, r1 in zip(rings, rings[1:]):
        for i in range(sides):
            bm.faces.new((r0[i], r0[(i + 1) % sides], r1[(i + 1) % sides], r1[i]))
    bm.faces.new(rings[0][::-1])
    bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) > 0.05], cuts=2, use_grid_fill=True)
    me = bpy.data.meshes.new('body'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new('GEO-body', me); bpy.context.collection.objects.link(o); return o


def paper_mat():
    """Paper003 scan on the body: its fibres modulate a glow that rises from crown to mouth (take "mouth") with the
    flame's hot spot, coloured through the lantern palette (take "paper"); a faint outer surface takes the rim light."""
    m = bpy.data.materials.new('paper'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    out = N('ShaderNodeOutputMaterial'); tc = N('ShaderNodeTexCoord'); sep = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sep.inputs[0])
    def img(suffix, noncolor=False):
        t = N('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{PAPER}/Paper003_2K-JPG_{suffix}.jpg')
        if noncolor: t.image.colorspace_settings.name = 'Non-Color'
        t.projection = 'BOX'; t.projection_blend = 0.25
        mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.2, 1.2, 1.2); L(tc.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], t.inputs[0]); return t
    col = img('Color'); nrm = img('NormalGL', True); nmap = N('ShaderNodeNormalMap'); nmap.inputs['Strength'].default_value = 0.8; L(nrm.outputs[0], nmap.inputs['Color'])
    ramp = N('ShaderNodeMapRange'); ramp.clamp = True; L(sep.outputs['Z'], ramp.inputs['Value'])
    ramp.inputs['From Min'].default_value = 1.0; ramp.inputs['From Max'].default_value = 0.2
    ramp.inputs['To Min'].default_value = 0.24; ramp.inputs['To Max'].default_value = 0.9
    dist = N('ShaderNodeVectorMath'); dist.operation = 'DISTANCE'; L(tc.outputs['Object'], dist.inputs[0]); dist.inputs[1].default_value = (0, 0, 0.12)
    hot = N('ShaderNodeMapRange'); hot.clamp = True; hot.interpolation_type = 'SMOOTHSTEP'; L(dist.outputs['Value'], hot.inputs['Value'])
    hot.inputs['From Min'].default_value = 0.38; hot.inputs['From Max'].default_value = 0.1; hot.inputs['To Min'].default_value = 0; hot.inputs['To Max'].default_value = 0.3
    v = N('ShaderNodeMath'); v.operation = 'ADD'; L(ramp.outputs[0], v.inputs[0]); L(hot.outputs[0], v.inputs[1])
    fib = N('ShaderNodeRGBToBW'); L(col.outputs['Color'], fib.inputs[0])
    fm = N('ShaderNodeMapRange'); L(fib.outputs[0], fm.inputs['Value']); fm.inputs['From Min'].default_value = 0.75; fm.inputs['From Max'].default_value = 0.95
    fm.inputs['To Min'].default_value = 0.8; fm.inputs['To Max'].default_value = 1.12
    vv = N('ShaderNodeMath'); vv.operation = 'MULTIPLY'; L(v.outputs[0], vv.inputs[0]); L(fm.outputs[0], vv.inputs[1])
    br = N('ShaderNodeValue'); br.name = 'breath'; br.outputs[0].default_value = 1.0
    vb = N('ShaderNodeMath'); vb.operation = 'MULTIPLY'; L(vv.outputs[0], vb.inputs[0]); L(br.outputs[0], vb.inputs[1])
    cr = N('ShaderNodeValToRGB'); L(vb.outputs[0], cr.inputs['Fac']); E = cr.color_ramp; E.interpolation = 'LINEAR'
    stops = [(0.0, '#2a1638'), (0.2, '#5a2e6e'), (0.38, '#dc716f'), (0.52, '#f18e7c'), (0.64, '#fca77a'), (0.76, '#fcc374'), (0.88, '#fde287'), (1.0, '#fff6d8')]
    E.elements[0].position, E.elements[1].position = stops[0][0], stops[-1][0]
    hx = lambda h: tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    srgb = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    E.elements[0].color = (*[srgb(c) for c in hx(stops[0][1])], 1); E.elements[1].color = (*[srgb(c) for c in hx(stops[-1][1])], 1)
    for p, h in stops[1:-1]:
        el = E.elements.new(p); el.color = (*[srgb(c) for c in hx(h)], 1)
    em = N('ShaderNodeEmission'); L(cr.outputs['Color'], em.inputs['Color']); em.inputs['Strength'].default_value = 1.0
    bsdf = N('ShaderNodeBsdfPrincipled'); L(col.outputs['Color'], bsdf.inputs['Base Color']); L(nmap.outputs[0], bsdf.inputs['Normal'])
    bsdf.inputs['Roughness'].default_value = 0.85
    add = N('ShaderNodeAddShader'); L(em.outputs[0], add.inputs[0]); L(bsdf.outputs[0], add.inputs[1]); L(add.outputs[0], out.inputs[0])
    return m, br


def flat(name, rgb, strength=0.0, base=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    p = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = (*(base or rgb), 1); p.inputs['Roughness'].default_value = 0.7
    p.inputs['Emission Color'].default_value = (*rgb, 1); p.inputs['Emission Strength'].default_value = strength
    return m


def build(sc):
    root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
    body = body_mesh(); paper, breath = paper_mat(); body.data.materials.append(paper)
    bamboo = flat('ring', (0.9, 0.45, 0.2), 0.4, (0.25, 0.14, 0.07)); wire = flat('wire', (0.05, 0.05, 0.05)); cellm = flat('cell', (1, 0.6, 0.2), 1.5, (0.4, 0.4, 0.4))
    parts = [body]
    bpy.ops.mesh.primitive_torus_add(major_radius=0.30, minor_radius=0.013, major_segments=64, minor_segments=8, location=(0, 0, 0.005))
    r = bpy.context.active_object; r.data.materials.append(bamboo); parts.append(r)
    for rot in (0, math.pi / 2):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.005, depth=0.6, vertices=8, location=(0, 0, 0.005), rotation=(0, math.pi / 2, rot))
        w = bpy.context.active_object; w.data.materials.append(wire); parts.append(w)
    bpy.ops.mesh.primitive_cube_add(size=0.06, location=(0, 0, 0.02)); c = bpy.context.active_object; c.data.materials.append(cellm); parts.append(c)
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join()
    body.parent = root; body.location = (0, 0, -0.5)  # root at the lantern's middle: it turns about its middle
    # the flame: its own object so it can flicker, white-hot
    fm = flat('flame', (1, 0.85, 0.5), 18.0, (1, 1, 1))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, segments=16, ring_count=8, location=(0, 0, -0.5 + 0.085))
    flame = bpy.context.active_object; flame.scale = (1, 1, 2.2); flame.data.materials.append(fm); flame.parent = root; flame.location = (0, 0, -0.5 + 0.085)
    # a warm light inside, so the ring and wires pick it up
    lt = bpy.data.lights.new('in', 'POINT'); lt.energy = 6; lt.color = (1, 0.7, 0.4); lt.shadow_soft_size = 0.05
    lo = bpy.data.objects.new('in', lt); sc.collection.objects.link(lo); lo.parent = root; lo.location = (0, 0, -0.5 + 0.15)
    # a cool rim from behind-left (the Void's violet), so the outside of the paper reads
    rl = bpy.data.lights.new('rim', 'SUN'); rl.energy = 1.2; rl.color = (0.55, 0.45, 1.0)
    ro = bpy.data.objects.new('rim', rl); sc.collection.objects.link(ro); ro.rotation_euler = (math.radians(60), 0, math.radians(140))
    # squash/stretch and bend, about the middle
    sd = body.modifiers.new('stretch', 'SIMPLE_DEFORM'); sd.deform_method = 'STRETCH'; sd.deform_axis = 'Z'; sd.origin = root; sd.factor = 0
    bd = body.modifiers.new('bend', 'SIMPLE_DEFORM'); bd.deform_method = 'BEND'; bd.deform_axis = 'Y'; bd.origin = root; bd.angle = 0
    # embers: particles from a small disc at the mouth, falling and cooling
    bpy.ops.mesh.primitive_circle_add(radius=0.12, fill_type='NGON', location=(0, 0, 0)); em = bpy.context.active_object; em.name = 'embers'
    em.parent = root; em.location = (0, 0, -0.5 + 0.02)  # hide_render would hide its particles too; show_instancer_for_render hides the disc
    ps = em.modifiers.new('embers', 'PARTICLE_SYSTEM').particle_system; s = ps.settings
    s.count = 220; s.lifetime = 22; s.lifetime_random = 0.5; s.emit_from = 'FACE'; s.normal_factor = -0.25; s.factor_random = 0.35
    s.effector_weights.gravity = 0.25; s.render_type = 'OBJECT'; s.particle_size = 0.012; s.size_random = 0.6
    em.show_instancer_for_render = False
    bpy.ops.mesh.primitive_ico_sphere_add(radius=1, subdivisions=1, location=(50, 0, 0)); spark = bpy.context.active_object
    spark.data.materials.append(flat('spark', (1, 0.45, 0.15), 5.0, (1, 0.5, 0.2))); s.instance_object = spark
    return root, body, flame, breath, sd, bd, s


def camera(sc):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam)
    # from a little below, so the mouth and flame show (take "mouth")
    cam.data.lens = 50; cam.location = (0, -7.0, -1.9); d = Vector((0, 0, 0)) - cam.location
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.camera = cam


def key(obj, path, f, val, idx=-1):
    if idx >= 0:
        getattr(obj, path)[idx] = val; obj.keyframe_insert(path, index=idx, frame=f)
    else:
        setattr(obj, path, val); obj.keyframe_insert(path, frame=f)


def ease_all():
    for a in bpy.data.actions:
        for fc in getattr(a, 'fcurves', []):
            for kp in fc.keyframe_points: kp.interpolation = 'BEZIER'; kp.easing = 'AUTO'


# Each clip: (frames, function(root, body, flame, breath, sd, bd, ps, n)). Units: the lantern is 1 tall; the frame
# shows about 3.4 x 2.6. Squash keeps volume (STRETCH); bend leans the crown into the move.
def idle(R, B, F, br, sd, bd, ps, n):
    for f in range(1, n + 1, 3):
        t = f / FPS
        key(R, 'location', f, 0.05 * math.sin(t * 2 * math.pi / 2.2), 2)
        key(R, 'rotation_euler', f, math.radians(3.5 * math.sin(t * 2 * math.pi / 3.1)), 1)
        key(sd, 'factor', f, 0.025 * math.sin(t * 2 * math.pi / 2.2 + 1.2))
        key(br.outputs[0], 'default_value', f, 1 + 0.08 * math.sin(t * 2 * math.pi / 1.4))

def walk(R, B, F, br, sd, bd, ps, n):
    # anticipation up, drop to the next line with lag and a lean, overshoot, squash on settle, right itself
    seq = [(1, 0.35, 0, 0, 0), (6, 0.42, -2, 0.06, 0), (14, 0.0, 10, 0.16, -0.25), (19, -0.52, 6, 0.05, -0.1),
           (23, -0.47, -4, -0.14, 0.12), (28, -0.43, 2, 0.06, -0.05), (34, -0.45, 0, -0.02, 0.0), (n, -0.45, 0, 0, 0)]
    for f, z, tilt, st, bend in seq:
        key(R, 'location', f, z, 2); key(R, 'rotation_euler', f, math.radians(tilt), 1); key(sd, 'factor', f, st); key(bd, 'angle', f, bend)
    for f in (1, n): key(br.outputs[0], 'default_value', f, 1.0)

def flyin(R, B, F, br, sd, bd, ps, n):
    # from beyond the top-left corner, on an arc, stretched along its path; lands with a squash and a decaying wobble
    pts = [(1, -3.0, 1.9, -35, 0.35, 0.5), (12, -1.6, 1.1, -28, 0.3, 0.45), (22, -0.4, 0.2, -12, 0.18, 0.25), (27, 0.06, -0.06, 6, -0.18, -0.12),
           (32, 0.0, 0.06, -6, 0.1, 0.12), (37, 0.0, -0.02, 3, -0.05, -0.06), (43, 0.0, 0.0, -1, 0.02, 0.02), (n, 0.0, 0.0, 0, 0, 0)]
    for f, x, z, tilt, st, bend in pts:
        key(R, 'location', f, x, 0); key(R, 'location', f, z, 2); key(R, 'rotation_euler', f, math.radians(tilt), 1); key(sd, 'factor', f, st); key(bd, 'angle', f, bend)
    key(br.outputs[0], 'default_value', 1, 0.7); key(br.outputs[0], 'default_value', 26, 1.25); key(br.outputs[0], 'default_value', n, 1.0)

def launch(R, B, F, br, sd, bd, ps, n):
    # squats (anticipation), the light flares, then it pops up stretched and rises out of the top
    seq = [(1, 0.0, 0.0, 1.0), (10, -0.08, -0.2, 1.0), (14, -0.1, -0.24, 1.35), (19, 0.35, 0.3, 1.5), (26, 1.0, 0.18, 1.3), (40, 2.4, 0.1, 1.15), (n, 3.4, 0.06, 1.1)]
    for f, z, st, b in seq:
        key(R, 'location', f, z, 2); key(sd, 'factor', f, st); key(br.outputs[0], 'default_value', f, b)
    for f, tl in ((1, 0), (20, 4), (32, -3), (44, 2), (n, 0)): key(R, 'rotation_euler', f, math.radians(tl), 1)

def no(R, B, F, br, sd, bd, ps, n):
    # a shake, its crown lagging behind its ring (bend opposite to the move), decaying
    for i, f in enumerate(range(1, 31, 4)):
        a = 0.16 * (0.72 ** i) * (1 if i % 2 else -1) if i else 0
        key(R, 'location', f, a, 0); key(bd, 'angle', f, -a * 2.2); key(R, 'rotation_euler', f, -a * 0.6, 1)
    for f in (31, n): key(R, 'location', f, 0, 0); key(bd, 'angle', f, 0); key(R, 'rotation_euler', f, 0, 1)
    key(br.outputs[0], 'default_value', 1, 1.0); key(br.outputs[0], 'default_value', 6, 0.75); key(br.outputs[0], 'default_value', n, 1.0)

def select(R, B, F, br, sd, bd, ps, n):
    # a hop: squash, stretch up, hang, squash on landing; the light flares and settles
    seq = [(1, 0, 0, 1.0), (6, -0.04, -0.18, 1.1), (11, 0.42, 0.24, 1.6), (16, 0.5, 0.04, 1.5), (21, 0.02, 0.1, 1.3), (24, -0.04, -0.16, 1.2), (29, 0.0, 0.05, 1.05), (n, 0, 0, 1.0)]
    for f, z, st, b in seq:
        key(R, 'location', f, z, 2); key(sd, 'factor', f, st); key(br.outputs[0], 'default_value', f, b)

def gust(R, B, F, br, sd, bd, ps, n):
    # a gust from the left: it bends hard, tips and slides, the paper flutters, then it rights itself
    for f in range(1, n + 1, 2):
        t = (f - 1) / (n - 1); push = math.sin(min(1, t / 0.45) * math.pi / 2) * (1 - max(0, (t - 0.45) / 0.55)) ** 1.6
        key(R, 'location', f, 0.5 * push, 0); key(R, 'rotation_euler', f, math.radians(24 * push), 1)
        key(bd, 'angle', f, -0.55 * push + 0.07 * math.sin(f * 1.9) * push); key(sd, 'factor', f, -0.06 * push + 0.03 * math.sin(f * 2.3) * push)
        key(br.outputs[0], 'default_value', f, 1 - 0.35 * push + 0.1 * math.sin(f * 3.1) * push)

def flicker(R, B, F, br, sd, bd, ps, n):
    rnd = random.Random(7); b = 1.0
    for f in range(1, n + 1, 2):
        b = max(0.55, min(1.35, b + rnd.uniform(-0.22, 0.22) + (1 - b) * 0.3))
        key(br.outputs[0], 'default_value', f, b); key(F, 'scale', f, 2.2 * (0.8 + 0.3 * b), 2)
        key(R, 'location', f, 0.03 * math.sin(f / FPS * 2 * math.pi / 2.2), 2)

def hero(R, B, F, br, sd, bd, ps, n):
    key(R, 'rotation_euler', 1, math.radians(-4), 1); key(br.outputs[0], 'default_value', 1, 1.05)

def walkup(R, B, F, br, sd, bd, ps, n):
    # walk's mirror for moving up a line: a dip first (anticipation), rise with a lean the other way, overshoot,
    # stretch as it settles, right itself
    seq = [(1, -0.45, 0, 0, 0), (6, -0.52, 2, -0.08, 0), (14, -0.07, -10, 0.18, 0.25), (19, 0.07, -6, 0.04, 0.1),
           (23, 0.02, 4, -0.12, -0.12), (28, -0.02, -2, 0.05, 0.05), (34, 0.0, 0, -0.02, 0.0), (n, 0.0, 0, 0, 0)]
    for f, z, tilt, st, bend in seq:
        key(R, 'location', f, z, 2); key(R, 'rotation_euler', f, math.radians(tilt), 1); key(sd, 'factor', f, st); key(bd, 'angle', f, bend)
    for f in (1, n): key(br.outputs[0], 'default_value', f, 1.0)

CLIPS = {'hero': (1, hero), 'walkup': (44, walkup), 'idle': (72, idle), 'walk': (44, walk), 'flyin': (54, flyin), 'launch': (54, launch), 'no': (40, no),
         'select': (36, select), 'gust': (60, gust), 'flicker': (48, flicker)}

for name, (n, fn) in CLIPS.items():
    if ONLY and name not in ONLY: continue
    sc = reset(); R, B, F, br, sd, bd, ps = build(sc); camera(sc)
    sc.frame_start, sc.frame_end = 1, n
    ps.frame_start, ps.frame_end = -40, n  # embers already falling when a clip starts
    fn(R, B, F, br, sd, bd, ps, n); ease_all()
    if name == 'hero':  # large and close: the paper scan's detail at the size a fly-in would show it
        sc.render.resolution_x = sc.render.resolution_y = 1400; sc.camera.data.lens = 125; sc.eevee.taa_render_samples = 64
    if os.environ.get('MENU'):
        # for the Void's menu: the camera rides the lantern's travel, so a frame holds only its shape (lean,
        # stretch, bend, light); the travel is saved as offsets for the menu to apply at any distance. Embers are
        # drawn by the menu, so none here.
        ps.render_type = 'NONE'
        cam = sc.camera; c = cam.constraints.new('COPY_LOCATION'); c.target = R; c.use_offset = True
        sc.render.resolution_x = sc.render.resolution_y = 448
        sc.camera.data.lens = 50 * 640 / 448  # the same scale as the 640-wide clips: about 22 dither px tall at K = 7
        offs = []
        for f in range(1, n + 1):
            sc.frame_set(f); offs.append([round(R.matrix_world.translation.x, 4), round(R.matrix_world.translation.z, 4)])
        os.makedirs(f'{OUT}/{name}', exist_ok=True)
        json.dump({'frames': n, 'offsets': offs}, open(f'{OUT}/{name}/offsets.json', 'w'))
    os.makedirs(f'{OUT}/{name}', exist_ok=True); sc.render.filepath = f'{OUT}/{name}/f'
    bpy.ops.render.render(animation=True)
    print('CLIP', name, n)
print('ANIM OK')
