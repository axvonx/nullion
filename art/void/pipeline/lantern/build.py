"""The Void's UI lantern in Blender (pipeline steps 3-4). Run headless through the one-Blender lock:
  blender1.sh -b --factory-startup --python build.py -- <mode> <out_dir>
mode "study": the lantern shaped from img/15's measured widths, seen from below as in the photo; a silhouette render.
mode "frames": the designed lantern (take list in takes.json) rendered small for each tilt and breath phase.
"""
import bpy, bmesh, math, sys, os
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
MODE, OUT = argv[0], argv[1]
os.makedirs(OUT, exist_ok=True)

# Profile: (fraction down from the crown, width as a fraction of height). Study: measured on img/15 (5..95%).
STUDY = [(0.0, 0.30), (0.05, 0.40), (0.15, 0.73), (0.3, 0.77), (0.5, 0.77), (0.7, 0.68), (0.85, 0.55), (0.95, 0.40), (1.0, 0.36)]
# Design (take "shoulders"): flat crown, shoulder 0.86 at 30%, ring 0.6, from img/17 and img/02.
DESIGN = [(0.0, 0.50), (0.03, 0.66), (0.12, 0.80), (0.3, 0.86), (0.55, 0.78), (0.8, 0.68), (1.0, 0.60)]


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    for eng in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE'):
        try:
            sc.render.engine = eng; break
        except TypeError:
            continue
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'
    return sc


def lantern(profile, H=1.0, sides=64, square=3.2, crinkle=0.0, seed=0):
    """Loft a rounded-square section (superellipse exponent `square`) along the profile; crown at z=H, ring at 0."""
    bm = bmesh.new()
    rings = []
    for f, w in profile:
        z = H * (1 - f); ring = []
        for i in range(sides):
            a = 2 * math.pi * i / sides
            c, s = math.cos(a), math.sin(a)
            r = 1 / ((abs(c) ** square + abs(s) ** square) ** (1 / square))
            k = 1 + crinkle * (math.sin(a * 7 + f * 23 + seed) * math.sin(f * 31 + a * 3) * 0.5)
            ring.append(bm.verts.new((c * r * w / 2 * k, s * r * w / 2 * k, z)))
        rings.append(ring)
    for r0, r1 in zip(rings, rings[1:]):
        for i in range(sides):
            bm.faces.new((r0[i], r0[(i + 1) % sides], r1[(i + 1) % sides], r1[i]))
    bm.faces.new(rings[0][::-1])  # the crown is closed; the mouth stays open
    me = bpy.data.meshes.new('lantern'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('GEO-lantern', me); bpy.context.collection.objects.link(o)
    for p in me.polygons: p.use_smooth = True
    return o


def emit(name, color, strength=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission')
    e.inputs['Color'].default_value = (*color, 1); e.inputs['Strength'].default_value = strength
    nt.links.new(e.outputs[0], out.inputs[0]); return m


def paper(breath=1.0):
    """Emission by height (take "mouth": dim crown, bright above the mouth), seams brighter (take "seams"),
    crinkle from noise; the value is mapped to grey here and to the palette after rendering (take "paper")."""
    m = bpy.data.materials.new('paper'); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    out = N('ShaderNodeOutputMaterial'); e = N('ShaderNodeEmission')
    tc = N('ShaderNodeTexCoord'); sep = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sep.inputs[0])
    # height ramp: z 1 (crown) -> 0.25 dim; z 0.3 -> 1 peak; z 0 (ring) -> 0.85
    ramp = N('ShaderNodeMapRange'); ramp.clamp = True; L(sep.outputs['Z'], ramp.inputs['Value'])
    ramp.inputs['From Min'].default_value = 1.0; ramp.inputs['From Max'].default_value = 0.25
    curve = N('ShaderNodeFloatCurve'); L(ramp.outputs[0], curve.inputs['Value'])
    c = curve.mapping.curves[0]; c.points[0].location = (0, 0.22); c.points[1].location = (1, 1.0)
    c.points.new(0.55, 0.45); curve.mapping.update()
    # seams: brighter where the section's corners are (|x| close to |y|)
    ax = N('ShaderNodeMath'); ax.operation = 'ABSOLUTE'; L(sep.outputs['X'], ax.inputs[0])
    ay = N('ShaderNodeMath'); ay.operation = 'ABSOLUTE'; L(sep.outputs['Y'], ay.inputs[0])
    dif = N('ShaderNodeMath'); dif.operation = 'SUBTRACT'; L(ax.outputs[0], dif.inputs[0]); L(ay.outputs[0], dif.inputs[1])
    adf = N('ShaderNodeMath'); adf.operation = 'ABSOLUTE'; L(dif.outputs[0], adf.inputs[0])
    seam = N('ShaderNodeMapRange'); seam.clamp = True; L(adf.outputs[0], seam.inputs['Value'])
    seam.inputs['From Min'].default_value = 0.02; seam.inputs['From Max'].default_value = 0.0
    seam.inputs['To Min'].default_value = 0.0; seam.inputs['To Max'].default_value = 0.25
    noise = N('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 9.0; noise.inputs['Detail'].default_value = 3.0
    nm = N('ShaderNodeMapRange'); L(noise.outputs['Fac'], nm.inputs['Value'])
    nm.inputs['To Min'].default_value = 0.88; nm.inputs['To Max'].default_value = 1.08
    add = N('ShaderNodeMath'); add.operation = 'ADD'; L(curve.outputs[0], add.inputs[0]); L(seam.outputs[0], add.inputs[1])
    mul = N('ShaderNodeMath'); mul.operation = 'MULTIPLY'; L(add.outputs[0], mul.inputs[0]); L(nm.outputs[0], mul.inputs[1])
    # the flame's hot spot through the paper (take "mouth"): falls off with distance from the flame
    dist = N('ShaderNodeVectorMath'); dist.operation = 'DISTANCE'; L(tc.outputs['Object'], dist.inputs[0])
    dist.inputs[1].default_value = (0, 0, 0.12)
    hot = N('ShaderNodeMapRange'); hot.clamp = True; L(dist.outputs['Value'], hot.inputs['Value'])
    hot.inputs['From Min'].default_value = 0.42; hot.inputs['From Max'].default_value = 0.12
    hot.inputs['To Min'].default_value = 0.0; hot.inputs['To Max'].default_value = 0.55
    hot.interpolation_type = 'SMOOTHSTEP'
    mul2 = N('ShaderNodeMath'); mul2.operation = 'ADD'; L(mul.outputs[0], mul2.inputs[0]); L(hot.outputs[0], mul2.inputs[1])
    br = N('ShaderNodeMath'); br.operation = 'MULTIPLY'; L(mul2.outputs[0], br.inputs[0]); br.inputs[1].default_value = 0.62 * breath
    L(br.outputs[0], e.inputs['Strength']); e.inputs['Color'].default_value = (1, 1, 1, 1)
    L(e.outputs[0], out.inputs[0])
    m.use_backface_culling = False
    return m


def cyl(a, b, r, mat, name):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2, vertices=12)
    o = bpy.context.active_object; o.name = name
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d)
    o.data.materials.append(mat); return o


def camera(sc, elev_deg, dist=4.2, lens=80, target=(0, 0, 0.5)):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam)
    cam.data.lens = lens; e = math.radians(elev_deg)
    cam.location = (0, -dist * math.cos(e), target[2] + dist * math.sin(e))
    d = Vector(target) - cam.location; cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam; return cam


if MODE == 'study':
    # pass 2: 8% wider (the photo's aspect was 0.80 to the render's 0.74) and leaning 5 degrees as the photo does
    sc = reset(); lantern([(f, w * 1.08) for f, w in STUDY], square=2.6)
    o = bpy.data.objects['GEO-lantern']; o.data.materials.append(emit('white', (1, 1, 1)))
    o.rotation_euler = (0, math.radians(5), 0)
    camera(sc, -24, dist=4.6)
    sc.render.resolution_x = sc.render.resolution_y = 512
    sc.render.filepath = f'{OUT}/study.png'; bpy.ops.render.render(write_still=True)
    print('STUDY OK')

if MODE == 'frames':
    # Tilt (take "launch") x breath (the card: "its light breathes"); frames are tiny and dithered after rendering.
    TILTS = [int(t) for t in argv[2].split(',')]; BREATH = [float(b) for b in argv[3].split(',')]; RES = int(argv[4])
    for ti in TILTS:
        for bi, b in enumerate(BREATH):
            sc = reset()
            body = lantern(DESIGN, square=3.0, crinkle=0.035)
            mat = paper(b); body.data.materials.append(mat)
            ringm = emit('ring', (0.75, 0.75, 0.75), 1.0)
            bpy.ops.mesh.primitive_torus_add(major_radius=0.30, minor_radius=0.012, location=(0, 0, 0.0))
            ring = bpy.context.active_object; ring.scale = (1, 1, 1); ring.data.materials.append(ringm)
            wire = emit('wire', (0.08, 0.08, 0.08), 1.0)
            cyl((-0.3, 0, 0.0), (0.3, 0, 0.0), 0.006, wire, 'wire1'); cyl((0, -0.3, 0.0), (0, 0.3, 0.0), 0.006, wire, 'wire2')
            cell = emit('cell', (0.5, 0.5, 0.5), 1.0)
            bpy.ops.mesh.primitive_cube_add(size=0.07, location=(0, 0, 0.02)); bpy.context.active_object.data.materials.append(cell)
            flame = emit('flame', (1, 1, 1), 3.0 * b)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.035, location=(0, 0, 0.09), segments=12, ring_count=8)
            fl = bpy.context.active_object; fl.scale = (1, 1, 2.0 + 0.4 * b); fl.data.materials.append(flame)
            # everything under one empty that tilts about the lantern's middle
            root = bpy.data.objects.new('root', None); sc.collection.objects.link(root); root.location = (0, 0, 0.5)
            for ob in list(sc.objects):
                if ob is not root and ob.type == 'MESH':
                    ob.parent = root; ob.location = ob.location - Vector((0, 0, 0.5))
            root.rotation_euler = (0, math.radians(ti), 0)
            camera(sc, -10, dist=5.0, lens=70)
            sc.render.resolution_x = sc.render.resolution_y = RES
            sc.render.filepath = f'{OUT}/t{ti:+03d}_b{bi}.png'; bpy.ops.render.render(write_still=True)
    print('FRAMES OK')
