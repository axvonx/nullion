"""Write the cast's character bible into void-achievements.html (between <!-- R6 --> and <!-- /R6 -->): the
personality cards (cast/personalities.json), sample H, each design language (its card.json and sheet), the cited
sources and the process. One section, updated in place each round (owner, 2026-12-15). Also writes r6/langs.json for
samples/h-languages.html. Run after any language changes, then blender/inline.py."""
import html
import json
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
page = root / "void-achievements.html"
e = html.escape
LANG_ORDER = ["turned", "cloak", "costume", "lantern", "planes", "appliance", "tubes", "spirits", "paper"]
NATURAL = ("amanita", "anglerfish", "fluorite", "haeckel", "nautilus")
NAME = {"reaper": "the reaper", "nan": "NaN", "bot": "kernel bot", "cow": "COW"}


def fig(r):
    who = r.get("artist") or r.get("maker") or ""
    lic = r.get("license", "unknown")
    tag = "pd" if lic.startswith("public") else ("cc" if lic.startswith("CC") else "c")
    return (f'<figure class="ref"><a href="{e(r["source_url"])}" target="_blank"><img src="refs/{e(r["file"])}" alt="{e(r["title"])}" loading="lazy"></a>'
            f'<figcaption><b>{e(who)}</b>{" · " + e(r["year"]) if r.get("year") else ""}<br><i>{e(r["title"])}</i>'
            f'<span class="take">{e(r["take"])}</span><span class="lic {tag}">{e(lic)}</span></figcaption></figure>')


def board(title, refs, note=""):
    return f'<h3>{e(title)} <span class="dim small">({len(refs)})</span></h3>{note}<div class="board">{"".join(fig(r) for r in refs)}</div>'


art = json.loads((root / "refs/art/manifest.json").read_text())
wpath = root / "refs/world/manifest.json"
world = json.loads(wpath.read_text()) if wpath.exists() else []
nature = [r for r in world if pathlib.Path(r["file"]).name.startswith(NATURAL)]
made = [r for r in world if r not in nature]

langs, blocks = [], []
for i, lid in enumerate(LANG_ORDER):
    d = root / "r6" / lid
    if not (d / "card.json").exists() or not (d / "report.json").exists():
        blocks.append(f'<div class="lang panel"><h3>{i + 1} · {e(lid)}</h3><p class="dim">Not drafted yet.</p></div>')
        continue
    card = json.loads((d / "card.json").read_text())
    rep = json.loads((d / "report.json").read_text())
    langs.append(dict(card, id=lid))
    tris = ", ".join(f'{NAME.get(k.split("-", 1)[1], k)} {v:,}' for k, v in rep["tris"].items())
    worst = []
    for view, pairs in rep["alike"].items():
        if pairs:
            k, v = max(pairs.items(), key=lambda kv: kv[1])
            worst.append(f'{view} {round(v * 100)}% ({" / ".join(NAME.get(x.split("-", 1)[1], x) for x in k.split("/"))})')
    mirror = ", ".join(f'{NAME.get(k.split("-", 1)[1], k)} {round(v * 100)}%' for k, v in rep.get("mirror", {}).items())
    refs = "".join(f'<figure class="mini"><img src="refs/{e(r["file"])}" alt="{e(r["title"])}"><figcaption>{e(r["caption"])}</figcaption></figure>' for r in card.get("refs", []))
    cast = "".join(f'<li><b>{e(NAME.get(k, k))}</b>: {e(v)}</li>' for k, v in card.get("cast", {}).items())
    pairs = "".join(f'<div class="pair"><div class="two"><img src="r6/{lid}/pairs/{e(p["ref_crop"])}" alt="original"><span>→</span>'
                    f'<img src="r6/{lid}/pairs/{e(p["ours_crop"])}" alt="ours"></div><p>{e(p["note"])}</p>'
                    f'<p class="dim small">{e(p["ref"])} · {e(NAME.get(p["character"], p["character"]))}</p></div>' for p in card.get("pairs", []))
    pals = "".join(f'<li><span class="sw">{"".join(f"<i style=background:{e(h)}></i>" for h in dict.fromkeys(p["map"].values()))}</span> '
                   f'<b>{e(p["name"])}</b>: {e(p["source"]["artist"])}, <i>{e(p["source"]["title"])}</i>'
                   f'{" (" + e(str(p["source"].get("year", ""))) + ")" if p["source"].get("year") else ""}'
                   f' · <a href="{e(p["source"]["url"])}" target="_blank">source</a><br><span class="dim">{e(p.get("fit", ""))}</span></li>'
                   for p in card.get("palettes", [])[1:])
    nvar = {k: len(v) for k, v in card.get("variants", {}).items()}
    extra = (f'<b class="k">Drawn from: the original, and where it went</b><div class="pairs">{pairs}</div>' if pairs else "") + \
            (f'<b class="k">Palettes that suit it</b><ul class="pals">{pals}</ul>' if pals else "") + \
            (f'<p><b>Moves like:</b> {e(card.get("motion", {}).get("why", ""))}<br>'
             f'<b>Suits shading:</b> {e(card.get("shading", {}).get("why", ""))}</p>' if card.get("motion") else "")
    blocks.append(f'''<details class="lang panel" id="lang-{lid}">
  <summary><b>{i + 1} · {e(card["name"])}</b> <span class="lede2">{e(card["line"])}</span></summary>
  <img class="render" src="r6/{lid}/sheet.png" alt="{e(card["name"])}: character sheet" loading="lazy">
  <p class="dim small">Every variant from four sides; the tag in each corner is the shading (legend above).</p>
  {extra}
  <div class="langgrid">
    <div><b class="k">Its rules</b><ul>{"".join(f"<li>{e(x)}</li>" for x in card["rules"])}</ul>
      <b class="k">One family</b><p>Shared: {e(card.get("constant", ""))}<br>Varies: {e(card.get("varies", ""))}</p></div>
    <div><b class="k">References</b><div class="minis">{refs}</div></div>
  </div>
  <b class="k">How each became a model</b><ul>{cast}</ul>
  <b class="k">Silhouettes</b><img class="render sil" src="r6/{lid}/sil.png" alt="silhouettes" loading="lazy">
</details>''')
(root / "r6/langs.json").write_text(json.dumps(langs, indent=1))

process = '''
<div class="cols2">
<div class="panel"><b class="k">Before (rounds 4 and 5): primitives, then colour</b>
<ol class="steps bad">
<li>Pick stock solids for the parts: a cone robe, a ball head, cylinder arms.</li>
<li>Stack and colour them.</li>
<li>Check only afterwards, if at all.</li>
</ol>
<p>The silhouette was never designed: it was whatever the stack happened to make. That is why the reaper was "a cone
with a sphere on top", and why NaN and the COW came out the same shape in vinyl. Valve's TF2 pipeline is the reverse:
silhouette, then interior shapes, then the model sheet, then a 3D model matched to the sheet
(<a href="https://cdn.fastly.steamstatic.com/apps/valve/2008/GDC2008_StylizationWithAPurpose_TF2.pdf" target="_blank">Stylization With a Purpose, GDC 2008</a>).</p></div>
<div class="panel"><b class="k">Now: drawn first, then built from the drawing</b>
<ol class="steps">
<li><b>The hook:</b> one feeling and one exaggerated attribute or prop (<a href="https://www.gamedeveloper.com/design/low-poly-style-what-makes-game-characters-unique-" target="_blank">POLYCRUSHER</a>, <a href="https://cookandbecker.com/en/article/378/designing-overwatch.html" target="_blank">Overwatch</a>).</li>
<li><b>A design card:</b> the dominant shape and one contrast shape, big–medium–small, the cast's shared constant and this member's variation (<a href="https://waltdisney.org/sites/default/files/2020-04/T&amp;T_ShapeLang_v9.pdf" target="_blank">Disney shape language</a>, <a href="https://blog.playstation.com/?p=395223" target="_blank">Astro Bot</a>).</li>
<li><b>The silhouette as data:</b> front and side outlines drawn as points, the way a turnaround sheet is drawn (<a href="https://polylusion-games-site.pages.dev/blog/drawing-low-poly" target="_blank">Polylusion</a>).</li>
<li><b>Built from the drawings:</b> carved (front outline × side outline, a woodcarver's band-saw blank; <a href="https://woodcarvingillustrated.com/?p=3258" target="_blank">Willis</a>), turned (a lathe profile), cut out (a slab) or swept (a tapering tube). No stock primitives except small details.</li>
<li><b>Planes, not rounding:</b> few sides; the same mesh shown rounded or faceted (<a href="https://80.lv/articles/the-soul-of-low-poly-characters/" target="_blank">Beatty</a>).</li>
<li><b>Break the mirror:</b> a lean, an offset limb (<a href="https://www.animatorisland.com/defining-the-art-twinning/" target="_blank">twinning</a>); measured as asymmetry.</li>
<li><b>Checks by rendering:</b> every part touching; silhouettes one piece from three sides; a turnaround; a 32 px squint; the cast side by side with how alike their silhouettes are, also from the bottom half alone (<a href="https://cmerritthoughton.substack.com/p/character-comparison-charts-establishing" target="_blank">lineup charts</a>, <a href="https://blog.playstation.com/?p=224711" target="_blank">Fall Guys</a>).</li>
</ol></div>
</div>
<p class="dim small">The process is from a research agent's survey of 15 practitioner sources it opened (Valve, Disney, Shedworks/Sable, Supergiant, Mediatonic, Team Asobi, Polylusion and others).
Two gaps it reports: no practitioner source builds game characters by lathe (turning is my idea, from the toys below), and its numeric thresholds are its own.</p>
'''

lpath = root / "refs/look/manifest.json"
lib = json.loads(lpath.read_text()) if lpath.exists() else None


def srcline(s):
    return (f'<b>{e(s.get("artist", ""))}</b>{", " + e(str(s["year"])) if s.get("year") else ""}<br><i>{e(s.get("title", ""))}</i>'
            f'<span class="take"><a href="{e(s.get("url", ""))}" target="_blank">source</a> · {e(s.get("license", "?"))}</span>')


# S1..S7 in the order blender/sheet.mjs assigns them; matched to the library's cited entries by id or keyword
SHADES = [("cel", "Cel + ink", ["cel", "ligne", "toon"]), ("flat", "Flat gouache", ["flat", "gouache", "cut"]),
          ("soft", "Soft painted", ["soft", "paint", "ghibli"]), ("gooch", "Warm/cool", ["gooch", "warm", "technical"]),
          ("hatch", "Hatching", ["hatch", "engrav", "dore", "doré"]), ("riso", "Riso halftone", ["riso", "halftone"]),
          ("dither", "Dithered", ["dither", "obra", "1-bit", "game boy"]), ("wood", "Woodblock", ["woodblock", "hiroshige", "ukiyo"])]


def legend():
    items = []
    for n, (sid, name, keys) in enumerate(SHADES, 1):
        ent = None
        if lib:
            ent = next((x for x in lib["shading"] if x["id"] == sid), None) or \
                  next((x for x in lib["shading"] if any(k in (x["id"] + " " + x["name"]).lower() for k in keys)), None)
        if ent:
            r0 = (ent.get("refs") or [{}])[0]
            img = f'<img src="refs/{e(r0["image"])}" alt="">' if r0.get("image") else '<div class="noimg"></div>'
            who = "; ".join(f'<a href="{e(r.get("url", ""))}" target="_blank">{e(r.get("artist", ""))}, <i>{e(r.get("title", ""))}</i></a>' for r in ent.get("refs", []))
            items.append(f'<div class="leg">{img}<div><b class="sn">S{n}</b> {e(name)}<br><span class="dim small">{who}</span></div></div>')
        else:
            items.append(f'<div class="leg"><div class="noimg"></div><div><b class="sn">S{n}</b> {e(name)}<br><span class="fault small">no cited reference yet</span></div></div>')
    return f'<div class="legend">{"".join(items)}</div>'


def personalities():
    data = json.loads((root / "cast/personalities.json").read_text())
    out = []
    for c in data["cast"]:
        rows = "".join(f'<tr><td>{e(k.split(" ↔ ")[0])}</td><td><span class="ax"><i style="left:{v * 100:.0f}%"></i></span></td>'
                       f'<td>{e(k.split(" ↔ ")[1])}</td></tr>' for k, v in c["axes"].items())
        out.append(f'<div class="panel pcard"><h3>{e(c["name"])}</h3><p class="verb">{e(c["verb"])}</p>'
                   f'<p class="dim">{e(" · ".join(c["adjectives"]))}</p><table class="axes">{rows}</table>'
                   f'<p><b>Shape:</b> {e(c["shape"])}</p><p><b>Surface:</b> {e(c["surface"])}</p><p><b>Motion:</b> {e(c["motion"])}</p></div>')
    return f'<div class="pcards">{"".join(out)}</div>'


def looklib():
    if lib is None:
        return '<p class="dim">The look library is not written yet.</p>'
    pal = "".join(f'<figure class="ref"><a href="{e(p["source"]["url"])}" target="_blank"><img src="refs/{e(p["image"])}" alt="" loading="lazy"></a>'
                  f'<img class="swatch" src="refs/{e(p["swatch"])}" alt="swatch"><figcaption><b>{e(p["name"])}</b><br>{srcline(p["source"])}'
                  f'<span class="take">{e(p.get("mood", ""))}</span><span class="take">Suits: {e(p.get("suits", ""))}</span></figcaption></figure>' for p in lib["palettes"])
    def entries(xs, key):
        out = []
        for x in xs:
            r0 = (x.get("refs") or [{}])[0]
            img = f'<img src="refs/{e(r0["image"])}" alt="" loading="lazy">' if r0.get("image") else '<div class="noimg">no free image</div>'
            refs = "<br>".join(srcline(r) for r in x.get("refs", []))
            out.append(f'<figure class="ref">{img}<figcaption><b>{e(x["name"])}</b><span class="take">{e(x.get(key, ""))}</span><br>{refs}</figcaption></figure>')
        return "".join(out)
    return (f'<h3>Palettes <span class="dim small">({len(lib["palettes"])}, each taken from one work)</span></h3><div class="board">{pal}</div>'
            f'<h3>Shading <span class="dim small">({len(lib["shading"])})</span></h3><div class="board">{entries(lib["shading"], "look")}</div>'
            f'<h3>Motion <span class="dim small">({len(lib["motion"])})</span></h3><div class="board">{entries(lib["motion"], "feel")}</div>')


def r8_blocks():
    """Round 8: per language, each character's clip strip (a row per clip, six frames) and where its look comes from."""
    def cite(x):
        x = x or {}
        url = f' · <a href="{e(x["url"])}" target="_blank">source</a>' if x.get("url") else ""
        yr = f' ({e(str(x["year"]))})' if x.get("year") else ""
        return f'{e(x.get("artist", ""))}, <i>{e(x.get("title", ""))}</i>{yr}{url}'
    out = []
    for i, lid in enumerate(LANG_ORDER + ["wip"]):
        d = root / "r8" / lid
        if not (d / "card.json").exists():
            out.append(f'<details class="lang panel"><summary><b>{i + 1} · {e(lid)}</b> <span class="dim">being rigged</span></summary></details>')
            continue
        c = json.loads((d / "card.json").read_text())
        chars = []
        for k in ["reaper", "nan", "bot", "cow"]:
            ch = c["characters"].get(k)
            if not ch or not (d / f"{k}-strip.png").exists():
                continue
            clips = "".join(f'<li><b>{e(n)}</b>: {e(v)}</li>' for n, v in ch.get("clips", {}).items())
            chars.append(f'<div class="r8c"><b class="k">{e(NAME.get(k, k))} · {e(ch["label"])}</b><p class="lede2">{e(ch["reads"])}</p>'
                         f'<img class="render" src="r8/{lid}/{k}-strip.png" alt="{e(k)} clips" loading="lazy"><ul class="clips">{clips}</ul></div>')
        looks = "".join(f'<li><b>Palette · {e(p["name"])}</b>: {cite(p.get("source"))}<br><span class="dim">{e(p.get("fit", ""))}</span></li>' for p in c["palettes"][1:])
        looks += "".join(f'<li><b>Shading · {e(x["name"])}</b>: {cite(x.get("source"))}<br><span class="dim">{e(x["why"])}</span></li>' for x in c["shading"])
        looks += f'<li><b>Motion · {e(c["motion"]["name"])}</b>: {cite(c["motion"].get("source"))}<br><span class="dim">{e(c["motion"]["why"])}</span></li>'
        wip = ""
        if c.get("blend"):
            wip += '<b class="k">What it takes from each language</b><ul class="pals">' + "".join(
                f'<li><b>{e(k)}</b>: {e(v)}</li>' for k, v in c["blend"].items()) + "</ul>"
        thumbs = [(k, c["characters"][k]) for k in ["reaper", "nan", "bot", "cow"] if (d / "thumbs" / f"{k}.png").exists()]
        if thumbs:
            wip += '<b class="k">Thumbnails: the agent built its pick this round; name a different number to rebuild from it</b><div class="r8grid">' + "".join(
                f'<div class="r8c"><b class="k">{e(NAME[k])} · built from {e(str(ch.get("thumb", "?")))}</b><p class="dim small">{e(ch.get("thumb_why", ""))}</p>'
                f'<img class="render" style="background:#fff" src="r8/{lid}/thumbs/{k}.png" alt="{e(k)} thumbnails" loading="lazy"></div>' for k, ch in thumbs) + "</div>"
        op = " open" if lid == "wip" else ""
        out.append(f'<details class="lang panel"{op}><summary><b>{i + 1} · {e(c["name"])}</b> <span class="dim">{e(c["line"])}</span></summary>'
                   f'{wip}<p class="dim small">Each strip is one character: a row per clip (idle, signature, react, then any extras), six moments across it.</p>'
                   f'<div class="r8grid">{"".join(chars)}</div><b class="k">Where the look comes from</b><ul class="pals">{looks}</ul></details>')
    return "".join(out)


ENV_ORDER = ["geode", "engine", "abyss"]


def env_blocks():
    """Round 10: the places the creatures live, each from concept art to a set with the cast in it."""
    out = []
    for eid in ENV_ORDER:
        d = root / "env" / eid
        import subprocess, sys
        done = (d / "card.json").exists() and subprocess.run([sys.executable, str(root / "blender/check_env.py"), eid], capture_output=True).returncode == 0
        if not done:   # unfinished sets are left out whole: half-written folders break the page's images
            out.append(f'<details class="lang panel"><summary><b>{e(eid)}</b> <span class="dim">being built</span></summary></details>')
            continue
        c = json.loads((d / "card.json").read_text())
        refs = json.loads((d / "refs.json").read_text())
        board_ = "".join(
            (f'<figure class="ref"><a href="{e(r["url"])}" target="_blank"><img src="env/{eid}/refs/{e(r["file"])}" alt="" loading="lazy"></a>' if r.get("file")
             else f'<figure class="ref"><a href="{e(r["url"])}" target="_blank"><div class="noimg">link only</div></a>') +
            f'<figcaption><b>{e(r.get("artist") or r.get("maker"))}</b> · {e(str(r["year"]))}<br><i>{e(r["title"])}</i>'
            f'<span class="take">{e(r["take"])}</span><span class="lic">{e(r["license"])}</span></figcaption></figure>' for r in refs)
        casts = [x for x in ("wip", "lantern") if (d / f"shot-{x}-1.png").exists()]
        shots = "".join(f'<img class="render" src="env/{eid}/shot-{casts[0]}-{n}.png" alt="the cast in {e(c["name"])}" loading="lazy">' for n in (1, 2, 3)) if casts else ""
        sw = "".join(f"<i style=background:{e(h)}></i>" for h in c["palette"])
        out.append(f'''<details class="lang panel" open><summary><b>{e(c["name"])}</b> <span class="dim">{e(c["line"])}</span></summary>
  <p><b>Layer:</b> {e(c["layer"])} · <span class="sw">{sw}</span><br><b>Why they live here:</b> {e(c["why_here"])}</p>
  <b class="k">The cast in context{" (" + ("10 · WIP" if casts and casts[0] == "wip" else "lantern creatures") + ")" if casts else ""}</b>
  <div class="shots">{shots}</div>
  <b class="k">Concept: value thumbnails (built from {e(str(c["thumb"]))}: {e(c["thumb_why"])})</b>
  <img class="render" src="env/{eid}/thumbs.png" alt="value thumbnails" loading="lazy">
  <b class="k">Colour key</b><img class="render" src="env/{eid}/colorkey.png" alt="colour key" loading="lazy">
  <b class="k">References</b><div class="board">{board_}</div>
</details>''')
    return "".join(out)


section = f'''<!-- R6 -->
<section class="r6">
<h2>The Void's cast · character bible</h2>
<p class="lede">One sheet for the four residents, updated in place. Who they are comes first and stays the same in
every style; how they could look is below, in {len(langs)} design languages you can switch between. Open now: edit
the personalities, and pick the languages to take further.</p>

<h3>Who they are <span class="dim small">(approved for building; edit any time)</span></h3>
{personalities()}

<h3>How they could look, rigged and moving</h3>
<div class="sample panel viewer" style="box-shadow:0 0 0 2px var(--ok) inset">
  <iframe src="samples/r8-cast.html" title="the rigged cast" loading="lazy" style="height:1000px"></iframe>
  <p class="open"><a href="samples/r8-cast.html" target="_blank" style="color:inherit">open full size ↗</a> · click a character to pick it, then change its language, palette and shading on its own (All four changes them together); Setting stands the cast in one of the environments below</p>
</div>
{r8_blocks()}

<h3>WIP · where they live</h3>
<p class="lede">Places for the lantern creatures, each tied to a different layer of the stack and made the same way
as the cast: references, value thumbnails, a colour key, then a built set with the creatures in it. Pick one under
Setting in the viewer above to stand any cast in it.</p>
{env_blocks()}



<h3>Sources</h3>
<details class="panel"><summary><b>Palettes, shading and motion</b> <span class="dim">each taken from a named work</span></summary>{looklib()}</details>
<details class="panel"><summary><b>Reference board</b> <span class="dim">painters, the natural world, made things</span></summary>
{board("Painters, illustrators, animators", art)}
{board("The natural world", nature) if nature else ""}
{board("Made things", made) if made else ""}</details>

<h3>How a model is made</h3>
<details class="panel"><summary><b>From idea to model</b> <span class="dim">drawn first, then built from the drawing</span></summary>{process}
</details>
</section>
<!-- /R6 -->'''

CSS = '''<style id="r6css">
.r6 .board { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.r6 figure.ref { margin: 0; background: var(--panel); border: 2px solid #000; min-width: 0; }
.r6 figure.ref img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; background: #222; }
.r6 figure.ref figcaption { padding: 5px 7px 7px; font-size: 16px; line-height: 1.1; }
.r6 figure.ref .take { display: block; color: var(--dim); margin-top: 3px; }
.r6 .lic { display: inline-block; margin-top: 4px; font-size: 13px; padding: 0 4px; border: 1px solid var(--rule); color: var(--dim); }
.r6 .lic.pd { color: var(--ok); } .r6 .lic.c { color: var(--fault); }
.r6 .cols2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 12px; }
.r6 .steps li { margin: 4px 0; } .r6 .steps.bad { color: var(--dim); }
.r6 b.k { font-family: var(--display); font-size: 9px; color: var(--dim); font-weight: 400; display: block; text-transform: uppercase; margin: 12px 0 4px; }
.r6 .lang { margin-top: 10px; }
.r6 .shots { display: grid; grid-template-columns: repeat(auto-fit, minmax(380px, 1fr)); gap: 8px; } .r6 .shots img.render { margin: 0; }
.r6 .r8grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); gap: 12px; }
.r6 .r8c { min-width: 0; } .r6 .r8c img.render { background: #3a3a3a; } .r6 .clips { margin: 4px 0 0; padding-left: 18px; font-size: 16px; }
.r6 .viewer { width: min(1600px, 96vw); position: relative; left: 50%; transform: translateX(-50%); box-sizing: border-box; }
.r6 details > summary { cursor: pointer; padding: 4px 0; list-style-position: inside; }
.r6 details[open] > summary { margin-bottom: 8px; }
.r6 .pcards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
.r6 .pcard { min-width: 0; } .r6 .pcard h3 { margin: 0; } .r6 .verb { color: var(--signal); margin: 2px 0; }
.r6 .axes { width: 100%; border-collapse: collapse; margin: 6px 0; } .r6 .axes td { padding: 1px 4px; color: var(--dim); font-size: 15px; border: 0; }
.r6 .axes td:first-child { text-align: right; width: 30%; } .r6 .axes td:last-child { width: 30%; }
.r6 .ax { position: relative; display: block; height: 8px; background: #2a2433; border: 1px solid #000; }
.r6 .ax i { position: absolute; top: -3px; width: 8px; height: 12px; margin-left: -4px; background: var(--signal); border: 1px solid #000; }
.r6 .pcard p { margin: 4px 0; }
.r6 .lede2 { color: var(--signal); margin: 2px 0 6px; }
.r6 .langgrid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
.r6 .minis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.r6 figure.mini { margin: 0; min-width: 0; } .r6 figure.mini img { width: 100%; aspect-ratio: 1; object-fit: cover; border: 2px solid #000; display: block; }
.r6 figure.mini figcaption { font-size: 14px; color: var(--dim); line-height: 1.05; margin-top: 2px; }
.r6 img.render { width: 100%; border: 2px solid #000; display: block; background: #000; }
.r6 img.render.sil { background: #fff; }
.r6 img.swatch { width: 100%; height: 18px; object-fit: fill; display: block; border-top: 2px solid #000; image-rendering: pixelated; }
.r6 .legend { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 6px; margin-bottom: 10px; }
.r6 .leg { display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 6px; align-items: center; background: var(--panel); border: 2px solid #000; padding: 4px; line-height: 1.05; }
.r6 .leg img, .r6 .leg .noimg { width: 52px; height: 52px; object-fit: cover; border: 1px solid #000; }
.r6 .sn { color: var(--signal); font-family: var(--display); font-size: 10px; } .r6 .fault { color: var(--fault); }
.r6 .noimg { aspect-ratio: 1; display: grid; place-items: center; color: var(--dim); background: #1a1622; }
.r6 .pairs { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; }
.r6 .pair { background: var(--panel); border: 2px solid #000; padding: 6px; min-width: 0; }
.r6 .pair .two { display: grid; grid-template-columns: minmax(0, 1fr) 16px minmax(0, 1fr); align-items: center; gap: 4px; color: var(--signal); }
.r6 .pair img { width: 100%; aspect-ratio: 1; object-fit: cover; border: 1px solid #000; display: block; background: #222; }
.r6 .pair p { margin: 4px 0 0; line-height: 1.05; }
.r6 .pals { list-style: none; padding: 0; } .r6 .pals li { margin: 4px 0; }
.r6 .sw { display: inline-flex; height: 12px; width: 90px; border: 1px solid #000; vertical-align: middle; } .r6 .sw i { flex: 1; } .r6 img.render.px { image-rendering: pixelated; }
@media (max-width: 760px) { .r6 .cols2, .r6 .langgrid { grid-template-columns: minmax(0, 1fr); } }
</style>'''

s = page.read_text()
if "<!-- R8 -->" in s:   # round 8's draft section now lives inside the bible
    a, b = s.index("<!-- R8 -->"), s.index("<!-- /R8 -->") + len("<!-- /R8 -->")
    s = s[:a] + s[b:].lstrip()
if 'id="r8css"' in s:
    a = s.index('<style id="r8css">'); b = s.index("</style>", a) + len("</style>")
    s = s[:a] + s[b:]
if "<!-- R6 -->" in s:
    a, b = s.index("<!-- R6 -->"), s.index("<!-- /R6 -->") + len("<!-- /R6 -->")
    s = s[:a] + section + s[b:]
else:
    anchor = '<section class="r2">'
    assert s.count(anchor) == 1
    s = s.replace(anchor, section + "\n\n" + anchor)
if 'id="r6css"' in s:
    a = s.index('<style id="r6css">'); b = s.index("</style>", a) + len("</style>")
    s = s[:a] + CSS + s[b:]
else:
    s = s.replace("</head>", CSS + "\n</head>", 1)
page.write_text(s)
print(f"R6 panel: {len(art)} art refs, {len(nature)} natural, {len(made)} made, {len(langs)} languages")
