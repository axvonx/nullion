"""Round 10 (wip): the screen-print surface, laid on lantern forms.

What a serigraph does, and how it is done here (colour stays in vertex colours, so palettes still recolour):
- Few flat inks: each part is one ink; `plates` prints a second, darker ink on the side turned from the key light,
  face by face (Harper's two-tone planes), and `zones` prints an ink by position (a band, a spot). Both are vertex
  colours, so each is one palette entry.
- Registration offset: the printed tone is computed from the form, then shifted a few millimetres (`reg`), so the
  halftone and the keyline never sit exactly on the rib or fold they describe, like a second screen laid a hair off.
  Plates cut their boundary with a light turned a few degrees from the real one, for the same reason.
- Halftone: the tone is printed as dots on a 45-degree screen (one ink, the dot is darker), dot pitch ~1.6 cm on a
  2 m figure, so it reads in the close-up and melts to a tone at game size.
- Paper showing through: ink skips (clumped specks where the squeegee missed) print at full value, lighter than the
  ink film around them.
- Flat: the ink film's relief is tiny (normal ~0.3); this is print, not cloth.

The value image multiplies the vertex colour (proc.texture), so an ink can only darken: the ink film prints at
`base` (0.9), skips at 1.0 and dots at `dot`.
"""
import math

import numpy as np
from mathutils import Vector

import kit
import proc


# ---------------------------------------------------------------- inks by face
def _paint(o, pick):
    """Repaint o's corner colours face by face: pick(centre, normal) -> '#hex' or None (keep)."""
    me = o.data
    a = me.color_attributes["Col"]
    n = 0
    for poly in me.polygons:
        c = pick(Vector(poly.center), Vector(poly.normal))
        if c is None:
            continue
        rgb = kit.hex_rgb(c)
        for li in poly.loop_indices:
            a.data[li].color_srgb = (*rgb, 1.0)
        n += 1
    me.update()
    return n


def plates(o, shadow, light=(-0.55, -1.0, 0.7), cut=0.0, skew=7.0):
    """The shadow plate: faces turned away from `light` (dot < cut) print in the `shadow` ink. The light is turned
    `skew` degrees about z from the real key, so the plate's edge is off-register with the rendered shading."""
    L = Vector(light).normalized()
    a = math.radians(skew)
    L = Vector((L.x * math.cos(a) - L.y * math.sin(a), L.x * math.sin(a) + L.y * math.cos(a), L.z))
    n = _paint(o, lambda c, nrm: shadow if nrm.dot(L) < cut else None)
    if not n:
        raise SystemExit(f"plates {o.name}: no face turned from the light; the plate printed nothing")
    return n


def zones(o, pick):
    n = _paint(o, pick)
    if not n:
        raise SystemExit(f"zones {o.name}: the zone matched no face")
    return n


# ---------------------------------------------------------------- the printed value image
def _tblur(a, n):
    for _ in range(n):
        a = (a + np.roll(a, 1, 0) + np.roll(a, -1, 0) + np.roll(a, 1, 1) + np.roll(a, -1, 1)) / 5
    return a


# ---------------------------------------------------------------- photographed material under the inks (CC0)
TEX = __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.dirname(
    __import__("os").path.abspath(__file__))), "refs", "textures")
_PHOTO = {}


def photo(folder, color, disp, tile_m, val=0.12, hgt=0.6):
    """A CC0 material from refs/textures/<folder>: its colour's luminance (only how it varies: the ink keeps the
    colour, so palettes still recolour it) and its displacement, tiled at `tile_m` metres, the asset's real size.
    val: how far the fibre darkens the ink (0..1); hgt: its share of the relief."""
    import bpy, os
    key = (folder, tile_m)
    if key not in _PHOTO:
        arrs = []
        for f in (color, disp):
            path = os.path.join(TEX, folder, f)
            if not os.path.exists(path):
                raise SystemExit(f"photo: {path} missing (fetch it into refs/textures first)")
            im = bpy.data.images.load(path)
            w, h = im.size
            a = np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1]
            bpy.data.images.remove(im)
            arrs.append(0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2])
        _PHOTO[key] = arrs
    return {"lum": _PHOTO[key][0], "disp": _PHOTO[key][1], "tile": tile_m, "val": val, "hgt": hgt}


def _sample(P, X, Y, w, mm):
    """Block-average the photo to the print's texel size, then look it up at X, Y metres (tile adjusted so it
    divides the wrap width w, so a lathe has no seam)."""
    tile = P["tile"]
    if w:
        tile = w / max(1, round(w / tile))
    N = max(4, round(tile / mm * 1000))
    out = []
    for a in (P["lum"], P["disp"]):
        h, wd = a.shape
        f = max(1, min(h, wd) // N)
        b = a[:N * f, :N * f].reshape(N, f, N, f).mean(axis=(1, 3)) if f > 1 else a
        n = b.shape[0]
        b = (b - b.mean()) / max(b.std(), 1e-6)
        yi = ((Y / tile) % 1.0 * n).astype(int) % n
        xi = ((X / tile) % 1.0 * b.shape[1]).astype(int) % b.shape[1]
        out.append(np.clip(b[yi, xi], -2.5, 2.5) / 2.5)
    return out


def _print(X, Y, w, shade, *, pitch, dot, base, skip, seed, key=None, key_ink=0.42, photo=None, mm=2.5):
    """X, Y: metres on the surface (X wraps at w). shade: 0..1 tone (1 = darkest). Returns val, hgt."""
    rng = np.random.default_rng(seed)
    # a 45-degree halftone screen: a square lattice of side s plus its centres; s divides w so it tiles round
    s = w / max(1, round(w / (pitch / math.sqrt(2) * 2))) if w else pitch
    fx, fy = (X / s) % 1.0, (Y / s) % 1.0
    d1 = np.hypot(fx - 0.5, fy - 0.5)
    d2 = np.hypot(((fx + 0.5) % 1.0) - 0.5, ((fy + 0.5) % 1.0) - 0.5)
    d = np.minimum(d1, d2) * s                       # distance to the nearest dot centre, metres
    r = (s / math.sqrt(2)) * 0.5 * np.sqrt(np.clip(shade, 0, 1)) * 1.25
    dots = d < r
    g = _tblur(rng.random(X.shape), 2)
    g = (g - g.min()) / max(np.ptp(g), 1e-9)
    sk = _tblur(rng.random(X.shape), 3)
    sk = (sk - sk.min()) / max(np.ptp(sk), 1e-9)
    skips = sk > np.quantile(sk, 1 - skip) if skip else np.zeros_like(dots)
    val = base * (0.97 + 0.03 * g)
    val = np.where(dots, dot, val)
    hgt = 0.45 + 0.1 * g + 0.35 * dots
    if key is not None:
        val = np.where(key, key_ink, val)
        hgt = np.where(key, 0.85, hgt)
    if photo is not None:
        lum, disp = _sample(photo, X, Y, w, mm)
        val = val * (1 - photo["val"] * (0.5 - 0.5 * lum))   # the fibre's dark threads darken the ink a little
        hgt = (1 - photo["hgt"]) * hgt + photo["hgt"] * (0.5 + 0.5 * disp)
    val = np.where(skips, 1.0, val)
    hgt = np.where(skips, 0.0, hgt)
    return val, hgt


def cyl_uv(o, origin, axis, h0, h1, repeat):
    """UVs about an axis through `origin` ('z', or 'y' for a drum lying front to back): u around (`repeat` times),
    v along the axis from h0 to h1 (0..1). Faces across the seam are fixed."""
    O = Vector(origin)
    me = o.data
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        us = []
        for li in poly.loop_indices:
            p = me.vertices[me.loops[li].vertex_index].co - O
            if axis == "z":
                ang, h = math.atan2(p.y, p.x), p.z
            elif axis == "y":
                ang, h = math.atan2(p.z, p.x), -p.y
            else:
                raise SystemExit(f"cyl_uv: axis {axis} not supported")
            us.append(((ang / (2 * math.pi)) % 1.0, (h - h0) / (h1 - h0)))
        if max(u for u, _ in us) - min(u for u, _ in us) > 0.5:
            us = [(u + 1 if u < 0.5 else u, v) for u, v in us]
        for li, (u, v) in zip(poly.loop_indices, us):
            uv.data[li].uv = (u * repeat, v)
    return uv


def cyl_print(o, name, *, origin=(0, 0, 0), axis="z", h0, h1, radius, repeat=2, mm=2.5, shade=None, reg=(0.004, -0.006),
              pitch=0.016, dot=0.62, base=0.9, skip=0.02, seed=0, key=None, normal=0.3, rough=0.92, caps=True, photo=None):
    """Print o around an axis. caps=False leaves faces turned more than 60 degrees toward the axis (a drum's end
    caps, where the cylindrical projection would smear the dots) as plain ink. shade(U, Hm) and key(U, Hm) take U (0..1 round one tile) and Hm (metres along the
    axis from h0) as arrays and return a tone (0..1) or a keyline mask; they are evaluated `reg` (metres: round,
    along) off register."""
    w = 2 * math.pi * radius / repeat
    W, H = max(16, round(w / mm * 1000)), max(16, round((h1 - h0) / mm * 1000))
    j, i = np.mgrid[0:H, 0:W]
    U = (i + 0.5) / W
    Hm = (1 - (j + 0.5) / H) * (h1 - h0)           # image row 0 is the top (v = 1)
    Ur, Hr = (U + reg[0] / w) % 1.0, Hm + reg[1]
    sh = shade(Ur, Hr) if shade else np.zeros_like(U)
    km = key(Ur, Hr) if key else None
    val, hgt = _print(U * w, Hm, w, sh, pitch=pitch, dot=dot, base=base, skip=skip, seed=seed, key=km, photo=photo, mm=mm)
    cyl_uv(o, origin, axis, h0, h1, repeat)
    mat = proc.texture(o, f"wip-{name}", val, hgt, normal_strength=normal, roughness=rough, interp="Linear")
    if not caps:
        import bpy
        A = Vector((0, 0, 1)) if axis == "z" else Vector((0, 1, 0))
        o.data.materials.append(bpy.data.materials["MAT-vc"])
        n = 0
        for poly in o.data.polygons:
            if abs(Vector(poly.normal).dot(A)) > 0.5:
                poly.material_index = 1; n += 1
        if not n:
            raise SystemExit(f"cyl_print {name}: caps=False but no face turns toward the axis")
    return mat


def sheet_print(o, name, w_m, h_m, *, mm=2.5, shade=None, reg=(0.004, -0.006), pitch=0.016, dot=0.62, base=0.9,
                skip=0.02, seed=0, key=None, normal=0.3, rough=0.92, photo=None):
    """Print a cloth sheet whose UVs run 0..1 across (u) and 0..1 up (v, 1 = the pinned top): shade(U, V) with U, V
    in 0..1."""
    if not o.data.uv_layers:
        raise SystemExit(f"sheet_print {name}: {o.name} has no UVs")
    W, H = max(16, round(w_m / mm * 1000)), max(16, round(h_m / mm * 1000))
    j, i = np.mgrid[0:H, 0:W]
    U, V = (i + 0.5) / W, 1 - (j + 0.5) / H
    Ur, Vr = U + reg[0] / w_m, V + reg[1] / h_m
    sh = shade(Ur, Vr) if shade else np.zeros_like(U)
    km = key(Ur, Vr) if key else None
    val, hgt = _print(U * w_m, V * h_m, 0, sh, pitch=pitch, dot=dot, base=base, skip=skip, seed=seed, key=km, photo=photo,
                      mm=mm)
    return proc.texture(o, f"wip-{name}", val, hgt, normal_strength=normal, roughness=rough, interp="Linear")


def box_print(o, name, size_m, *, mm=2.5, shade=None, key=None, pitch=0.016, dot=0.62, base=0.9, skip=0.02, seed=0,
              normal=0.3, rough=0.9, origin=(0, 0, 0), photo=None):
    """Print a part through box-projected UVs (each face takes the two world axes it faces least along, measured
    from `origin`), one tile `size_m` metres square; shade(U, V) and key(U, V) in tile units."""
    me = o.data
    O = Vector(origin)
    uv = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        n = poly.normal
        ax = max(range(3), key=lambda k: abs(n[k]))
        for li in poly.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co - O
            u, v = ((co.y, co.z), (co.x, co.z), (co.x, co.y))[ax]
            uv.data[li].uv = (u / size_m, v / size_m)
    N = max(16, round(size_m / mm * 1000))
    j, i = np.mgrid[0:N, 0:N]
    U, V = (i + 0.5) / N, 1 - (j + 0.5) / N
    sh = shade(U, V) if shade else np.zeros_like(U)
    km = key(U, V) if key else None
    val, hgt = _print(U * size_m, V * size_m, size_m, sh, pitch=pitch, dot=dot, base=base, skip=skip, seed=seed, key=km,
                      photo=photo, mm=mm)
    return proc.texture(o, f"wip-{name}", val, hgt, normal_strength=normal, roughness=rough, interp="Linear")


# ---------------------------------------------------------------- tones
def band_tone(Hm, edges, width, strength=1.0):
    """Printed rib shadow: tone that rises toward each edge in `edges` (metres along the axis), over `width`."""
    t = np.zeros_like(Hm)
    for e in edges:
        t = np.maximum(t, np.clip(1 - np.abs(Hm - e) / width, 0, 1) ** 1.5)
    return t * strength


def glow_tone(Hm, centre, spread, floor=0.0, ceil=0.8):
    """Light through paper, printed: no dots where the core is (the paper glows), dots thicken away from it."""
    return np.clip(floor + (ceil - floor) * (1 - np.exp(-((Hm - centre) / spread) ** 2)), 0, 1)
