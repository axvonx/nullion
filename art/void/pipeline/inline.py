import pathlib
"""Build samples/<x>.html from samples/<x>.src.html: inline the fonts, the compressed GLBs and the shared JS.
The review page sandboxes the sample frames (origin null), so they can load nothing local: everything is embedded."""
import base64, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
b64 = lambda p: base64.b64encode((root / p).read_bytes()).decode()
subs = {
    "%%FONT_SILK%%": "data:font/woff2;base64," + b64("fonts/silkscreen-latin-400-normal.woff2"),
    "%%FONT_VT%%": "data:font/woff2;base64," + b64("fonts/vt323-latin-400-normal.woff2"),
    "%%GLB_CHARS%%": b64("models/void-characters.opt.glb"),
    "%%GLB_PROPS%%": b64("models/void-props.opt.glb"),
    "%%COMMON%%": (root / "samples/void-common.js.txt").read_text(),
    "%%GLB_STYLES%%": b64("styles/styles.opt.glb"),
    "%%SIL_JSON%%": (root / "styles/silhouettes.json").read_text(),
}


def thumb(path, side=260):
    """A small JPEG data URI: the sample's side panel shows references at about 140 px."""
    import io
    from PIL import Image
    im = Image.open(root / path).convert("RGB")
    im.thumbnail((side, side))
    buf = io.BytesIO(); im.save(buf, "JPEG", quality=78)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def langs():
    """Every design language in r6/langs.json, with its compressed models, check report, reference images and
    reference-pair crops (as data URIs), plus the cited look library (palettes, shading, motion) from
    refs/look/manifest.json, for samples/h-languages.html."""
    import json
    out = []
    for L in json.loads((root / "r6/langs.json").read_text()):
        d = root / "r6" / L["id"]
        L = dict(L, glb=b64(f"r6/{L['id']}/models.opt.glb"), report=json.loads((d / "report.json").read_text()))
        L["refs"] = [dict(r, src=thumb("refs/" + r["file"])) for r in L.get("refs", [])]
        L["pairs"] = [dict(p, ref_src=thumb(f"r6/{L['id']}/pairs/{p['ref_crop']}", 240),
                           ours_src=thumb(f"r6/{L['id']}/pairs/{p['ours_crop']}", 240)) for p in L.get("pairs", [])]
        out.append(L)
    import os
    lib = json.loads(pathlib.Path(os.environ.get("LOOK_MANIFEST_TEST") or root / "refs/look/manifest.json").read_text())
    for p in lib["palettes"]:
        p["thumb"] = thumb("refs/" + p["image"], 160)
    for k in ("shading", "motion"):
        for e in lib[k]:
            for r in e.get("refs", []):
                if r.get("image"):
                    r["thumb"] = thumb("refs/" + r["image"], 160)
    return json.dumps({"langs": out, "lib": lib})


R8_ORDER = ["turned", "cloak", "costume", "lantern", "planes", "appliance", "tubes", "spirits", "paper", "wip"]
ENV_ORDER = ["geode", "engine", "abyss"]


def r8(only=None, env_only=None):
    """The rigged cast (round 8) for samples/r8-cast.html: every language in r8/ with a card.json, its characters'
    meshopt-compressed GLBs (made here when stale) and reports. R8_TEST=1 adds the rig test language."""
    import json, os, subprocess
    ids = only or (R8_ORDER + (["rigtest"] if os.environ.get("R8_TEST") == "1" else []))
    out = []
    for lid in ids:
        d = root / "r8" / lid
        if not (d / "card.json").exists():
            continue
        rep = json.loads((d / "report.json").read_text())
        chars = {}
        for c in ["reaper", "nan", "bot", "cow"]:
            g = d / f"{c}.glb"
            if not g.exists():
                continue
            o = d / f"{c}.opt.glb"
            if not o.exists() or o.stat().st_mtime < g.stat().st_mtime:
                subprocess.run(["npx", "-y", "@gltf-transform/cli", "optimize", str(g), str(o), "--compress", "meshopt",
                                "--flatten", "false", "--join", "false", "--instance", "false", "--simplify", "false",
                                "--palette", "false", "--texture-compress", "false", "--prune", "false"],
                               check=True, capture_output=True)
            chars[c] = {"glb": b64(o.relative_to(root)), "report": rep[c]}
        colors = sorted({x for c in chars.values() for x in c["report"]["colors"]})
        out.append({"id": lid, "card": json.loads((d / "card.json").read_text()), "chars": chars, "colors": colors})
    envs = []
    for eid in (env_only or ENV_ORDER):   # round 10's sets: only those that pass blender/check_env.py
        d = root / "env" / eid
        if not (d / "card.json").exists():
            continue
        r = subprocess.run([sys.executable, str(root / "blender/check_env.py"), eid], capture_output=True, text=True)
        if r.returncode and os.environ.get("ENV_PARTIAL") == "1":   # interim builds while sets are still being made
            print(f"env {eid}: left out, not finished")
            continue
        if r.returncode:
            raise SystemExit(f"env {eid} fails check_env.py:\n{r.stdout}")
        # the viewer's copy: like set.opt.glb, but baked vertex colours kept at 16 bits (8-bit linear bands in the dark)
        v, src = d / "set.view.glb", d / "set.glb"
        if not v.exists() or v.stat().st_mtime < src.stat().st_mtime:
            tmp = d / "set.tmp.glb"
            subprocess.run(["npx", "-y", "@gltf-transform/cli", "optimize", str(src), str(tmp), "--compress", "false",
                            "--flatten", "false", "--join", "false", "--simplify", "false", "--texture-compress", "webp",
                            "--texture-size", "2048"], check=True, capture_output=True)
            subprocess.run(["npx", "-y", "@gltf-transform/cli", "meshopt", str(tmp), str(v), "--quantize-color", "16"],
                           check=True, capture_output=True)
            tmp.unlink()
        envs.append({"id": eid, "card": json.loads((d / "card.json").read_text()), "glb": b64(f"env/{eid}/set.view.glb")})
    return json.dumps({"langs": out, "envs": envs})


for src in sorted((root / "samples").glob("*.src.html")):
    s = src.read_text()
    if "%%R8%%" in s:
        s = s.replace("%%R8%%", r8())
    if "%%R11%%" in s:   # round 11: the settled cast (WIP blend) in the Landauer abyss
        import json as _j
        d = _j.loads(r8(["wip"], ["abyss"]))
        # CC0 photo textures the viewer lays over the set (triplanar): the pillars, the vents, the islands' undersides
        # (manifest: refs/textures/manifest.jsonl; all CC0, Poly Haven and ambientCG)
        T = {"rock": "refs/textures/ambientcg-Rock035/Rock035_1K-JPG_Color.jpg", "darkrock": "refs/textures/polyhaven-dark_rock/dark_rock_diff_1k.jpg",
             "cliff": "refs/textures/polyhaven-cliff_side/cliff_side_diff_1k.jpg",
             "sand": "refs/textures/polyhaven-aerial_sand/aerial_sand_diff_1k.jpg", "sandN": "refs/textures/polyhaven-aerial_sand/aerial_sand_nor_gl_1k.jpg",
             "ash": "refs/textures/polyhaven-moon_dusted_02/moon_dusted_02_diff_1k.jpg", "coral": "refs/textures/polyhaven-coral_fort_wall_01/coral_fort_wall_01_diff_1k.jpg"}
        d["tex"] = {k: "data:image/jpeg;base64," + b64(v) for k, v in T.items()}
        s = s.replace("%%R11%%", _j.dumps(d))
    if "%%R13%%" in s:   # the worlds, built (round 13): three set pieces, six design languages
        import json as _j
        isl = _j.loads((root / "env/worlds/islands.json").read_text())
        langs13 = _j.loads((root / "env/worlds/languages.json").read_text())
        W13 = [("userspace", "User space", "#4ea1ff"), ("kernel", "Kernel and drivers", "#5fd38a"),
               ("blackhole", "Below the OS", "#b48cff")]
        d = {"worlds": [{"id": i, "name": n, "color": c, "islands": isl, "glb": b64(f"env/worlds/{i}/{i}.opt.glb")}
                        for i, n, c in W13],
             "langs": {k: {f: v[f] for f in ("name", "shading", "steps", "sky", "line", "roles", "light_scale",
                                             "light_color") if f in v} for k, v in langs13.items()}}
        s = s.replace("%%R13%%", _j.dumps(d))
    if "%%LANGS%%" in s:
        s = s.replace("%%LANGS%%", langs())
    for k, v in subs.items():
        s = s.replace(k, v)
    if "%%" in s:
        raise SystemExit(f"{src.name}: an unreplaced %%placeholder%% is left")
    out = src.with_name(src.name.replace(".src.html", ".html"))
    out.write_text(s)
    print(f"built {out.name} ({len(s) // 1024} KB)")
