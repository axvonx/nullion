"""Rigged, animated characters (round 8). One character per GLB, built headless:

    Blender -b --factory-startup --python blender/lang_<id>_r8.py -- r8

A character function draws its parts with a kit.Model `m` (kit's builders, nodes, contact check) and returns a Rig:

    def reaper(m):
        m.lathe(ROBE, ..., node="body")            # deforming parts: any node listed in Rig.deform
        m.tube(WOOD, ..., node="scythe")            # rigid parts: Rig.rigid maps node -> bone
        proc.cloth_sheet(m, ..., node="cape")       # cloth: Rig.cloth lists nodes simulated as cloth
        return Rig(
            bones=[("root", (0,0,0), (0,0,0.3), None), ("spine", (0,0,0.3), (0,0,1.0), "root"), ...],
            deform=["body"], rigid={"scythe": "hand.R", "glow": "head"},
            cloth={"cape": Cloth(pin="shoulders", pin_z=1.35)},   # verts above pin_z follow bone `pin`
            clips={"idle": Clip(48, {"spine": [(1, (0,0,0)), (24, (4,0,0)), (48, (0,0,0))]}), "signature": ..., "react": ...})

Contract (the viewer relies on it):
- Out: r8/<lang>/<char>.glb (char = reaper|nan|bot|cow), plus r8/<lang>/<char>-strip.png (clip frames) and
  r8/<lang>/report.json. The GLB's top node is the armature, named "<lang>-<char>".
- Clips: at least "idle", "signature", "react"; extra clips allowed. Each glTF animation is named after its clip.
- Deforming meshes are skinned with automatic weights; every vertex must end up weighted (checked).
- Rigid parts get full weight on their bone (no deformation; they ride the bone).
- Cloth is simulated per clip in Blender (collides with the deforming body) and exported as morph targets keyed
  over the clip (on `step`s, default every 2 frames), on an unskinned mesh: the viewer replays it exactly.
- Keys: rotations in degrees (XYZ euler, BONE-LOCAL: a bone's own Y axis runs along it, head to tail. For a bone
  pointing up: Y turns it left/right, X bends it forward/back, Z bends it sideways. For a bone pointing along -y or
  sideways the axes turn with it). Optional location keys: ("loc", frame, (x, y, z)), also bone-local.
  Every bone is keyed in every clip (rest where unmoved), so clips switch cleanly.
  Clip.interp: "BEZIER" (smooth), "LINEAR", or "CONSTANT" (stepped, stop-motion).
"""
import json
import math
import os
import sys
from dataclasses import dataclass, field

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit

FPS = 24


@dataclass
class Clip:
    length: int                      # frames, starting at 1
    keys: dict                       # bone -> [(frame, (rx, ry, rz)) | ("loc", frame, (x, y, z))]
    interp: str = "BEZIER"
    loop: bool = True


@dataclass
class Cloth:
    pin: str                         # the bone the pinned vertices follow
    pin_z: float = None              # pin vertices at or above this z (world, rest pose) ...
    pin_fn: object = None            # ... or pin_fn(co) -> True for pinned vertices
    mass: float = 0.25
    stiffness: float = 12.0          # tension/compression
    bending: float = 0.4
    wind: tuple = (0.0, 0.0, 0.0)    # a wind (force field) direction * strength
    gust: float = 0.0                # wind noise: 0 = a steady stream; 1-5 = gusts, so cloth sways and flutters
    air: float = 1.0                 # air damping: higher settles cloth faster (paper, felt), lower keeps silk moving
    pin_fade: float = 0.0            # with pin_z: metres below pin_z over which the pin fades 1 -> 0 (a skirt held at
                                     # the waist swings more towards the hem); pin_fn may also return a weight 0-1
    collide_rigid: bool = True       # the cloth also collides with rigid parts (not only the bending body)
    step: int = 2                    # capture every n frames


@dataclass
class Rig:
    bones: list                      # (name, head, tail, parent or None)
    deform: list
    rigid: dict = field(default_factory=dict)
    cloth: dict = field(default_factory=dict)
    clips: dict = field(default_factory=dict)
    colliders: dict = field(default_factory=dict)   # node -> bone: collision-only bodies (legs under a robe); not exported
    rubber: float = 0.0                             # squash and stretch from motion (owner, 2026-12-17; the lantern's
                                                    # rubber): 0 none, 1 full. See _rubber.
    carry: list = field(default_factory=list)       # bones that carry rigid parts but must not bend the body (props, a
                                                    # copy, a yarn ball): left out of the automatic weights
    fill_unweighted: bool = False    # give body vertices that automatic weights miss (scattered cones, studs, loose
                                     # pieces) the weights of the nearest weighted vertex, instead of failing


def _sel(objs, active):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active


def _armature(name, bones):
    ad = bpy.data.armatures.new(name)
    arm = bpy.data.objects.new(name, ad)
    bpy.context.scene.collection.objects.link(arm)
    _sel([arm], arm)
    bpy.ops.object.mode_set(mode="EDIT")
    eb = {}
    for bname, head, tail, parent in bones:
        b = ad.edit_bones.new(bname)
        b.head, b.tail = Vector(head), Vector(tail)
        if (b.tail - b.head).length < 1e-4:
            raise SystemExit(f"bone {bname}: head and tail coincide")
        if parent:
            if parent not in eb:
                raise SystemExit(f"bone {bname}: parent {parent} not defined before it")
            b.parent = eb[parent]
        eb[bname] = b
    bpy.ops.object.mode_set(mode="OBJECT")
    return arm


def _rubber(arm, act, clip, amount, skip):
    """Squash and stretch built into the motion, the same rule for every character (procedural, not hand-placed).
    Directional: a turning bone's tip travels across it (turning about the bone's x moves the tip along z, about z
    along x), so the bone smears along that direction of travel while it moves fast, flattens along it on the frame
    it stops (centred on the stop, not after it), and gathers against it just before a burst. Volume is kept (the
    bone's length gives back what the cross-section takes). Keyed every 2 frames on the bone's scale."""
    if amount <= 0:
        return
    import math as _m
    curves = {}
    for fc in _fcurves(act):
        if fc.data_path.endswith('"].rotation_euler'):
            b = fc.data_path.split('"')[1]
            curves.setdefault(b, {})[fc.array_index] = fc
    for b, axes in curves.items():
        if b in skip:
            continue
        pb = arm.pose.bones[b]
        ev = lambda f: [_m.degrees(axes[i].evaluate(f)) if i in axes else 0.0 for i in range(3)]
        vel = []  # degrees per frame about bone x and z, centred
        for f in range(1, clip.length + 1):
            a0, a1 = ev(f - 0.5), ev(f + 0.5)
            vel.append((a1[0] - a0[0], a1[2] - a0[2]))
        spd = [_m.hypot(*v) for v in vel]
        if max(spd) < 0.5:
            continue  # this bone barely moves in this clip
        n = len(spd)
        for i in range(0, n, 2):
            f = i + 1
            # the direction of travel now, or (on a stop) the one it was travelling in
            back = vel[max(0, i - 2)]; fwd = vel[min(n - 1, i + 2)]
            vx, vz = vel[i] if spd[i] > 0.2 else back
            m = _m.hypot(vx, vz) or 1.0
            dx, dz = abs(vz) / m, abs(vx) / m  # share of the travel along bone x and along bone z
            smear = min(1.0, spd[i] / 8.0) * 0.18
            decel = max(0.0, _m.hypot(*back) - _m.hypot(*fwd)); stop = min(1.0, decel / 5.0) * 0.15
            accel = max(0.0, _m.hypot(*fwd) - 2.0 * spd[i] - 1.0); antic = min(1.0, accel / 6.0) * 0.10
            k = amount * (smear - stop - antic)  # >0 longer along travel, <0 flatter along it
            sx, sz = 1 + k * dx, 1 + k * dz
            pb.scale = (sx, 1 / (sx * sz), sz); pb.keyframe_insert("scale", frame=f)
        pb.scale = (1, 1, 1)
    # every bone keyed at rest scale in every clip, so a stretch never carries over when the viewer switches clips
    keyed = {fc.data_path.split('"')[1] for fc in _fcurves(act) if fc.data_path.endswith('"].scale')}
    for pb in arm.pose.bones:
        if pb.name not in keyed:
            pb.scale = (1, 1, 1); pb.keyframe_insert("scale", frame=1)


def _keys(arm, clip_name, clip):
    act = bpy.data.actions.new(f"{arm.name}|{clip_name}")
    arm.animation_data_create()
    arm.animation_data.action = act
    for pb in arm.pose.bones:
        pb.rotation_mode = "XYZ"
    for bname, ks in clip.keys.items():
        if bname not in arm.pose.bones:
            raise SystemExit(f"clip {clip_name}: no bone {bname}")
        pb = arm.pose.bones[bname]
        for k in ks:
            if k[0] == "loc":
                _, f, v = k
                pb.location = v
                pb.keyframe_insert("location", frame=f)
            else:
                f, r = k
                pb.rotation_euler = [math.radians(x) for x in r]
                pb.keyframe_insert("rotation_euler", frame=f)
    # every bone is keyed in every clip (rest where the clip does not move it), so switching clips never leaves a
    # bone in the last clip's pose
    for pb in arm.pose.bones:
        keyed = clip.keys.get(pb.name, [])
        if not any(k[0] != "loc" for k in keyed):
            pb.rotation_euler = (0, 0, 0); pb.keyframe_insert("rotation_euler", frame=1)
        if not any(k[0] == "loc" for k in keyed):
            pb.location = (0, 0, 0); pb.keyframe_insert("location", frame=1)
    for fc in _fcurves(act):
        for kp in fc.keyframe_points:
            kp.interpolation = clip.interp
    for pb in arm.pose.bones:
        pb.rotation_euler = (0, 0, 0); pb.location = (0, 0, 0)
    return act


def _fcurves(act):
    if hasattr(act, "fcurves") and len(act.fcurves):
        return list(act.fcurves)
    out = []   # Blender 4.4+ layered actions
    for layer in getattr(act, "layers", []):
        for strip in layer.strips:
            for bag in strip.channelbags:
                out.extend(bag.fcurves)
    return out


def _push(idblock, act, track_name, length):
    ad = idblock.animation_data or idblock.animation_data_create()
    tr = ad.nla_tracks.new(); tr.name = track_name
    st = tr.strips.new(track_name, 1, act)
    st.action_frame_start, st.action_frame_end = 1, length
    ad.action = None


def _evaluated_coords(o):
    dg = bpy.context.evaluated_depsgraph_get()
    oe = o.evaluated_get(dg)
    me = oe.to_mesh()
    co = [oe.matrix_world @ v.co for v in me.vertices]
    oe.to_mesh_clear()
    return co


def build(lang, char, fn, out_root, sides=8):
    """Build one rigged character. Fails loudly on any broken contract."""
    kit._reset()
    sc = bpy.context.scene
    sc.render.fps = FPS
    m = kit.Model(lang, char, sides=sides)
    rig = fn(m)
    if not isinstance(rig, Rig):
        raise SystemExit(f"{char}: the character function must return a rig.Rig")
    for need in ("idle", "signature", "react"):
        if need not in rig.clips:
            raise SystemExit(f"{char}: missing clip {need}")
    fails = []
    root = m.build(fails)
    if fails:
        raise SystemExit("\n".join(fails))
    nodes = {c.name.split("_", 1)[1]: c for c in root.children_recursive if c.type == "MESH"}
    known = set(rig.deform) | set(rig.rigid) | set(rig.cloth) | set(rig.colliders)
    for n in nodes:
        base = n.removesuffix("_glow") if n != "glow" else "glow"
        if n not in known and base not in known:
            raise SystemExit(f"{char}: node {n} is not in deform, rigid or cloth")
    for o in nodes.values():
        mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
        _sel([o], o); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.data.objects.remove(root, do_unlink=True)

    arm = _armature(f"{lang}-{char}", rig.bones)
    bone_names = {b[0] for b in rig.bones}
    # rigid parts: one vertex group at full weight on their bone, joined into the skinned mesh
    deform = [nodes[n] for n in rig.deform if n in nodes]
    if not deform:
        raise SystemExit(f"{char}: no deforming node built")
    _sel(deform, deform[0])
    if len(deform) > 1:
        bpy.ops.object.join()
    body = bpy.context.active_object; body.name = body.data.name = f"{lang}-{char}-body"
    _sel([body, arm], arm)
    for b in rig.carry:
        if b not in bone_names:
            raise SystemExit(f"{char}: carry bone {b} is not a bone")
        arm.data.bones[b].use_deform = False
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")
    for b in rig.carry:
        arm.data.bones[b].use_deform = True
        if b in body.vertex_groups:
            body.vertex_groups.remove(body.vertex_groups[b])
    if rig.fill_unweighted:
        from mathutils.kdtree import KDTree
        gi = {g.index for g in body.vertex_groups if g.name in bone_names}
        has = [v for v in body.data.vertices if any(g.group in gi and g.weight > 1e-4 for g in v.groups)]
        if not has:
            raise SystemExit(f"{char}: automatic weights gave no vertex any weight; fill_unweighted has nothing to copy")
        kd = KDTree(len(has))
        for k, v in enumerate(has):
            kd.insert(v.co, k)
        kd.balance()
        for v in body.data.vertices:
            if any(g.group in gi and g.weight > 1e-4 for g in v.groups):
                continue
            src = has[kd.find(v.co)[1]]
            for g in src.groups:
                if g.group in gi:
                    body.vertex_groups[g.group].add([v.index], g.weight, "REPLACE")
    rigid_objs = []
    for n, o in nodes.items():
        bone = rig.rigid.get(n) or (rig.rigid.get(n.removesuffix("_glow")) if n.endswith("_glow") else None)
        if n == "glow" and "glow" not in rig.rigid:
            raise SystemExit(f"{char}: glow parts need a bone: rigid={{'glow': 'head'}}")
        if bone is None:
            continue
        if bone not in bone_names:
            raise SystemExit(f"{char}: rigid {n} -> unknown bone {bone}")
        vg = o.vertex_groups.new(name=bone)
        vg.add(list(range(len(o.data.vertices))), 1.0, "REPLACE")
        md = o.modifiers.new("Armature", "ARMATURE"); md.object = arm
        o.parent = arm
        rigid_objs.append(o)
    collider_objs = []
    for n, bone in rig.colliders.items():
        if n not in nodes:
            raise SystemExit(f"{char}: collider {n} was not built")
        if bone not in bone_names:
            raise SystemExit(f"{char}: collider {n} -> unknown bone {bone}")
        o = nodes[n]
        o.vertex_groups.new(name=bone).add(list(range(len(o.data.vertices))), 1.0, "REPLACE")
        o.modifiers.new("Armature", "ARMATURE").object = arm
        o.modifiers.new("Collision", "COLLISION")
        o.parent = arm
        collider_objs.append(o)
    if rig.cloth and any(c.collide_rigid for c in rig.cloth.values()):
        for o in rigid_objs:
            o.modifiers.new("Collision", "COLLISION")
    # every body vertex must be weighted
    groups = {g.index for g in body.vertex_groups if g.name in bone_names}
    unweighted = sum(1 for v in body.data.vertices if not any(g.group in groups and g.weight > 1e-4 for g in v.groups))
    if unweighted:
        raise SystemExit(f"{char}: {unweighted} of {len(body.data.vertices)} body vertices got no bone weight "
                         f"(automatic weights failed: bones outside the mesh, or the mesh is not closed)")

    # clips
    acts = {name: _keys(arm, name, c) for name, c in rig.clips.items()}
    _rs = float(os.environ.get("RUBBER_SCALE", "1"))
    for name, c in rig.clips.items():
        arm.animation_data.action = acts[name]  # keyframe_insert writes into the active action
        _rubber(arm, acts[name], c, rig.rubber * _rs, set(rig.carry))
        for fc in _fcurves(acts[name]):
            for kp in fc.keyframe_points:
                kp.interpolation = c.interp

    # cloth: simulate per clip, capture as shape keys, key them in a matching NLA track
    cloth_report = {}
    coll = body.modifiers.new("Collision", "COLLISION")
    for n, spec in rig.cloth.items():
        if n not in nodes:
            raise SystemExit(f"{char}: cloth node {n} was not built")
        o = nodes[n]
        if len(o.modifiers):
            raise SystemExit(f"{char}: cloth {n} has modifiers ({[md.type for md in o.modifiers]}); a cloth must be a "
                             f"single-layer sheet (it is exported double-sided)")
        if spec.pin not in bone_names:
            raise SystemExit(f"{char}: cloth {n} pins to unknown bone {spec.pin}")
        pin = o.vertex_groups.new(name="pin")
        ws = {}
        for v in o.data.vertices:
            co = o.matrix_world @ v.co
            if spec.pin_fn:
                w = float(spec.pin_fn(co))
            elif spec.pin_z is not None:
                w = 1.0 if co.z >= spec.pin_z else (max(0.0, 1.0 - (spec.pin_z - co.z) / spec.pin_fade) if spec.pin_fade > 0 else 0.0)
            else:
                raise SystemExit(f"{char}: cloth {n} needs pin_z or pin_fn")
            if w > 1e-4:
                ws[v.index] = min(w, 1.0)
        full = sum(1 for w in ws.values() if w >= 0.999)
        if not full or len(ws) == len(o.data.vertices) and full == len(ws):
            raise SystemExit(f"{char}: cloth {n} pins {full} of {len(o.data.vertices)} vertices fully; pin some, not all")
        for i, w in ws.items():
            pin.add([i], w, "REPLACE")
        follow = o.vertex_groups.new(name=spec.pin)
        follow.add(list(range(len(o.data.vertices))), 1.0, "REPLACE")
        am = o.modifiers.new("Armature", "ARMATURE"); am.object = arm
        cm = o.modifiers.new("Cloth", "CLOTH")
        cs = cm.settings
        cs.mass, cs.tension_stiffness, cs.compression_stiffness, cs.bending_stiffness = spec.mass, spec.stiffness, spec.stiffness, spec.bending
        cs.vertex_group_mass = "pin"
        cm.collision_settings.use_self_collision = False
        # each cloth collides only with what it asks for: the body and colliders always, rigid parts only with
        # collide_rigid (collide_rigid on one cloth must not make rigid parts hit every other cloth)
        cc = bpy.data.collections.new(f"collide-{n}")
        for co_obj in [body] + collider_objs + (rigid_objs if spec.collide_rigid else []):
            cc.objects.link(co_obj)
        cm.collision_settings.collection = cc
        cs.air_damping = spec.air
        wind = None
        if any(spec.wind):
            wv = Vector(spec.wind)
            bpy.ops.object.effector_add(type="WIND", location=(0, 0, 1))
            wind = bpy.context.active_object
            wind.rotation_euler = wv.to_track_quat("Z", "Y").to_euler()
            wind.field.strength = wv.length
            wind.field.noise = spec.gust
        rest = [v.co.copy() for v in o.data.vertices]
        o.shape_key_add(name="Basis", from_mix=False)
        n_keys = 0
        def _quiet_keys():
            # earlier clips' captured shapes must not feed this clip's simulation: mute their tracks, zero values
            kd0 = o.data.shape_keys
            if kd0.animation_data:
                for tr in kd0.animation_data.nla_tracks:
                    tr.mute = True
            for kb in kd0.key_blocks[1:]:
                kb.value = 0.0
        for cname, c in rig.clips.items():
            _quiet_keys()
            # pre-roll so the cloth is already in motion when capture starts: a looping clip runs once before the
            # captured pass (so its end flows into its start); a one-shot holds its first pose for one length first
            act = acts[cname]
            arm.animation_data.action = act
            pre = c.length
            fcs = _fcurves(act)
            if c.loop:
                mods = [fc.modifiers.new("CYCLES") for fc in fcs]
            else:
                for fc in fcs:
                    for kp in fc.keyframe_points:
                        kp.co.x += pre; kp.handle_left.x += pre; kp.handle_right.x += pre
            total = pre + c.length
            sc.frame_start, sc.frame_end = 1, total
            cm.point_cache.frame_start, cm.point_cache.frame_end = 1, total
            bpy.ops.ptcache.free_bake_all()
            frames = list(range(1, c.length + 1, spec.step))
            if frames[-1] != c.length:
                frames.append(c.length)
            caps = {}
            for f in range(1, total + 1):
                sc.frame_set(f)
                if f - pre in frames:
                    caps[f - pre] = _evaluated_coords(o)
            if c.loop:
                for fc, md in zip(fcs, mods):
                    fc.modifiers.remove(md)
            else:
                for fc in fcs:
                    for kp in fc.keyframe_points:
                        kp.co.x -= pre; kp.handle_left.x -= pre; kp.handle_right.x -= pre
            keys = []
            for f in frames:
                sk = o.shape_key_add(name=f"{cname}.{f:03d}", from_mix=False)
                inv = o.matrix_world.inverted()
                for i, p in enumerate(caps[f]):
                    sk.data[i].co = inv @ p
                keys.append((f, sk))
                n_keys += 1
            # key the weights: each capture is 1 at its frame, 0 at its neighbours
            kd = o.data.shape_keys
            kd.animation_data_create()
            act = bpy.data.actions.new(f"{o.name}|{cname}")
            kd.animation_data.action = act
            for j, (f, sk) in enumerate(keys):
                for ff, w in ((f, 1.0),) + tuple((keys[jj][0], 0.0) for jj in (j - 1, j + 1) if 0 <= jj < len(keys)):
                    sk.value = w
                    sk.keyframe_insert("value", frame=ff)
                sk.value = 0.0
            for fc in _fcurves(act):
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"
            _push(kd, act, cname, c.length)
        for tr in o.data.shape_keys.animation_data.nla_tracks:
            tr.mute = False
        o.modifiers.remove(cm); o.modifiers.remove(am)
        o.vertex_groups.clear()
        for v, r in zip(o.data.vertices, rest):
            v.co = r
        if wind:
            bpy.data.objects.remove(wind, do_unlink=True)
        o.parent = arm
        cloth_report[n] = {"vertices": len(o.data.vertices), "morphs": n_keys}
    body.modifiers.remove(coll)
    for o in rigid_objs:
        for md in [md for md in o.modifiers if md.type == "COLLISION"]:
            o.modifiers.remove(md)
    for o in collider_objs:
        bpy.data.objects.remove(o, do_unlink=True)
    for name, c in rig.clips.items():
        _push(arm, acts[name], name, c.length)

    # export
    out = os.path.join(out_root, lang)
    os.makedirs(out, exist_ok=True)
    glb = os.path.join(out, f"{char}.glb")
    objs = [arm, body] + rigid_objs + [nodes[n] for n in rig.cloth]
    _sel(objs, arm)
    bpy.ops.export_scene.gltf(filepath=glb, export_format="GLB", use_selection=True, export_apply=False,
                              export_vertex_color="ACTIVE", export_animations=True, export_animation_mode="NLA_TRACKS",
                              export_skins=True, export_morph=True, export_morph_normal=False, export_force_sampling=True,
                              export_lights=False, export_cameras=False)
    cs = set()
    for o in objs:
        if o.type == "MESH" and "Col" in o.data.color_attributes:
            for d in o.data.color_attributes["Col"].data:
                cs.add("#%02x%02x%02x" % tuple(round(v * 255) for v in d.color_srgb[:3]))
    if not cs:
        raise SystemExit(f"{char}: no vertex colours found (palettes need them)")
    report = {"char": char, "colors": sorted(cs), "bones": len(rig.bones), "clips": {k: c.length for k, c in rig.clips.items()}, "loops": [k for k, c in rig.clips.items() if c.loop],
              "body_vertices": len(body.data.vertices), "cloth": cloth_report}
    _strip(arm, rig, os.path.join(out, f"{char}-strip.png"))
    if os.environ.get("RIG_VIDEO"):
        _frames(arm, rig, out, char)
    _closeup(arm, os.path.join(out, f"{char}-close.png"))
    rp = os.path.join(out, "report.json")
    allr = json.load(open(rp)) if os.path.exists(rp) else {}
    allr[char] = report
    json.dump(allr, open(rp, "w"), indent=1)
    print("DONE", lang, char, json.dumps(report))
    return report


def _closeup(arm, path, size=720):
    """Front and three-quarter on the idle clip's first frame, rendered in EEVEE with the real materials (vertex colour x textures, normal
    maps, roughness), side by side: the image texture work is judged from this, not from the workbench strips."""
    # the idle clip's first frame, not the rest pose: cloth is captured after its pre-roll there, so it has draped
    sc = bpy.context.scene
    for o in bpy.data.objects:
        kd = getattr(getattr(o, "data", None), "shape_keys", None)
        if kd:
            if kd.animation_data:
                for tr in kd.animation_data.nla_tracks:
                    tr.mute = tr.name != "idle"
            for kb in kd.key_blocks[1:]:
                kb.value = 0.0
    for tr in arm.animation_data.nla_tracks:
        tr.mute = tr.name != "idle"
    sc.frame_set(1)
    try:
        sc.render.engine = "BLENDER_EEVEE_NEXT"
    except TypeError:
        sc.render.engine = "BLENDER_EEVEE"
    sc.render.resolution_x = sc.render.resolution_y = size
    sc.render.film_transparent = False
    w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs[0].default_value = (0.32, 0.32, 0.34, 1); bg.inputs[1].default_value = 0.6
    key = bpy.data.objects.new("key", bpy.data.lights.new("key", "SUN")); sc.collection.objects.link(key)
    key.data.energy = 3.0; key.rotation_euler = (math.radians(50), 0, math.radians(-35))
    rim = bpy.data.objects.new("rim", bpy.data.lights.new("rim", "SUN")); sc.collection.objects.link(rim)
    rim.data.energy = 1.5; rim.rotation_euler = (math.radians(60), 0, math.radians(160))
    pts = [o.matrix_world @ Vector(c) for o in bpy.data.objects if o.type == "MESH" and o.visible_get() for c in o.bound_box]
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    mid, ext = (lo + hi) / 2, max((hi - lo).x, (hi - lo).y, (hi - lo).z)
    cam = bpy.data.objects.new("ccam", bpy.data.cameras.new("ccam")); sc.collection.objects.link(cam)
    cam.data.type = "ORTHO"; cam.data.ortho_scale = ext * 1.15; sc.camera = cam
    shots = []
    for k, yaw in enumerate((0.0, 35.0)):
        a = math.radians(yaw)
        cam.location = mid + Vector((math.sin(a) * 8, -math.cos(a) * 8, 0.6))
        cam.rotation_euler = (math.radians(86), 0, a)
        p = path.replace(".png", f"-{k}.png"); sc.render.filepath = p
        bpy.ops.render.render(write_still=True); shots.append(p)
    W = size * len(shots)
    out = bpy.data.images.new("close", W, size)
    px = [0.0] * (W * size * 4)
    for i, p in enumerate(shots):
        im = bpy.data.images.load(p); src = list(im.pixels)
        for y in range(size):
            a0 = (y * W + i * size) * 4
            px[a0:a0 + size * 4] = src[y * size * 4:(y + 1) * size * 4]
        bpy.data.images.remove(im); os.remove(p)
    out.pixels = px; out.filepath_raw = path; out.file_format = "PNG"; out.save()
    for o in (cam, key, rim):
        bpy.data.objects.remove(o, do_unlink=True)
    for tr in arm.animation_data.nla_tracks:
        tr.mute = False


def _frames(arm, rig, out, char, size=320):
    """Every frame of every clip, same view as the strip: for videos on a review page (RIG_VIDEO=1)."""
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_WORKBENCH"; sc.display.shading.light = "STUDIO"; sc.display.shading.color_type = "VERTEX"
    sc.render.resolution_x = sc.render.resolution_y = size; sc.render.film_transparent = False
    cam = bpy.data.objects.new("vcam", bpy.data.cameras.new("vcam")); sc.collection.objects.link(cam)
    cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.8
    cam.location = (3.2, -5.5, 1.6); cam.rotation_euler = (math.radians(84), 0, math.radians(30)); sc.camera = cam
    ad = arm.animation_data
    for name, c in rig.clips.items():
        for tr in ad.nla_tracks:
            tr.mute = tr.name != name
        for o in bpy.data.objects:
            kd = getattr(getattr(o, "data", None), "shape_keys", None)
            if kd and kd.animation_data:
                for tr in kd.animation_data.nla_tracks:
                    tr.mute = tr.name != name
        d = os.path.join(out, f"{char}-{name}"); os.makedirs(d, exist_ok=True)
        for f in range(1, c.length + 1):
            for o in bpy.data.objects:
                kd = getattr(getattr(o, "data", None), "shape_keys", None)
                if kd:
                    for kb in kd.key_blocks[1:]:
                        kb.value = 0.0
            sc.frame_set(f); sc.render.filepath = os.path.join(d, f"{f:04d}.png"); bpy.ops.render.render(write_still=True)
    for tr in ad.nla_tracks:
        tr.mute = False
    bpy.data.objects.remove(cam, do_unlink=True)


def _strip(arm, rig, path, per=6, size=260):
    """A row per clip: `per` frames from three-quarter front, workbench, so the motion can be checked by eye."""
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_WORKBENCH"
    sc.display.shading.light = "STUDIO"; sc.display.shading.color_type = "VERTEX"
    sc.render.resolution_x = sc.render.resolution_y = size
    sc.render.film_transparent = False
    sc.world = sc.world or bpy.data.worlds.new("W")
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam)
    cam.data.type = "ORTHO"; cam.data.ortho_scale = 2.8
    cam.location = (3.2, -5.5, 1.6); cam.rotation_euler = (math.radians(84), 0, math.radians(30)); sc.camera = cam
    ad = arm.animation_data
    tiles = []
    for name, c in rig.clips.items():
        for tr in ad.nla_tracks:
            tr.mute = tr.name != name
        for o in bpy.data.objects:
            kd = getattr(getattr(o, "data", None), "shape_keys", None)
            if kd and kd.animation_data:
                for tr in kd.animation_data.nla_tracks:
                    tr.mute = tr.name != name
        row = []
        for i in range(per):
            f = 1 + round(i * (c.length - 1) / max(per - 1, 1))
            for o in bpy.data.objects:   # a muted track leaves its keys at their last value: zero them first
                kd = getattr(getattr(o, "data", None), "shape_keys", None)
                if kd:
                    for kb in kd.key_blocks[1:]:
                        kb.value = 0.0
            sc.frame_set(f)
            p = path.replace(".png", f"-{name}-{i}.png")
            sc.render.filepath = p
            bpy.ops.render.render(write_still=True)
            row.append(p)
        tiles.append(row)
    for tr in ad.nla_tracks:
        tr.mute = False
    # stitch with Blender's own image API (no PIL inside Blender)
    W, H = size * per, size * len(tiles)
    out = bpy.data.images.new("strip", W, H)
    px = [0.0] * (W * H * 4)
    for r, row in enumerate(tiles):
        for i, p in enumerate(row):
            im = bpy.data.images.load(p)
            src = list(im.pixels)
            for y in range(size):
                dy = (len(tiles) - 1 - r) * size + y
                a = (dy * W + i * size) * 4
                px[a:a + size * 4] = src[y * size * 4:(y + 1) * size * 4]
            bpy.data.images.remove(im)
            os.remove(p)
    out.pixels = px
    out.filepath_raw = path; out.file_format = "PNG"; out.save()
    bpy.data.objects.remove(cam, do_unlink=True)


def main(lang, cast):
    """cast: {"reaper": fn, "nan": fn, "bot": fn, "cow": fn}; optional argv after "--": out_root [only_char]."""
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    out_root = args[0] if args else "r8"
    only = args[1] if len(args) > 1 else None
    for char, fn in cast.items():
        if only and char != only:
            continue
        build(lang, char, fn, out_root)
