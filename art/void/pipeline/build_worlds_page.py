"""Rebuild void-achievements.html's body from the set-piece data (owner, 2026-12-16: readable, series you
select from instead of walls of images, a basic colour per world).

    python3 -I blender/build_worlds_page.py

Keeps the page's <head> (fonts) and its tail (the r12 layout blockouts and the queue helpers); everything in
between is generated from env/blackhole/*.json, env/concepts/setpieces.json and the two idea worlds' refs.
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "void-achievements.html")
SOURCE = os.path.join(ROOT, "archive", "void-achievements-r18.html")
E = html.escape


def load(p):
    with open(os.path.join(ROOT, p)) as f:
        return json.load(f)


def must(p):
    assert os.path.exists(os.path.join(ROOT, p)), f"missing image {p}"
    return p


card = load("env/blackhole/card.json")
pool = load("env/blackhole/islands/pool.json")
lines = load("env/blackhole/thumbs/lines.json")
ideas = {sp["id"]: sp for sp in load("env/concepts/setpieces.json")}

LAYER_ORDER = ["Application", "Runtime", "Libraries", "OS userspace", "Kernel", "Drivers",
               "Firmware", "Ring −1", "Ring −2", "Ring −3", "any"]


def item(img, title, rows, chip=None, href=None):
    """One frame of a series: an image (or None for link-only) and its caption."""
    cap = f'<div class="ct">{title}{f" <span class=chip>{E(chip)}</span>" if chip else ""}</div>'
    cap += "".join(f'<div class="cr"><span class="k">{E(k)}</span><span>{v}</span></div>' if k else f"<p>{v}</p>"
                   for k, v in rows)
    if href:
        cap += f'<p><a href="{E(href)}" target="_blank">open the source ↗</a></p>'
    return {"img": must(img) if img else None, "cap": cap, "label": title}


def refs(path, base):
    out = []
    for r in load(path):
        who = r.get("artist") or r.get("maker", "")
        out.append(item(f'{base}/refs/{r["file"]}' if r.get("file") else None, E(r["title"]),
                        [("", E(r["take"])), ("by", f'{E(who)}, {E(str(r["year"]))}'), ("licence", E(r["license"]))],
                        href=r["url"]))
    return out


TAKES = load("env/concepts/takes.json")["takes"]
TAKE = {t["id"]: t for t in TAKES}
BOARDS = {"bh": ("env/blackhole/refs.json", "env/blackhole"), "isl": ("env/blackhole/islands/refs.json", "env/blackhole/islands"),
          "el": ("env/eventloop/refs.json", "env/eventloop"), "sc": ("env/scheduler/refs.json", "env/scheduler")}
DRAFTS = load("env/concepts/v2/drafts.json")
LANDED = load("env/concepts/v2/landed.json")


def takes(boards):
    out = []
    for t in TAKES:
        if t["board"] not in boards:
            continue
        j, base = BOARDS[t["board"]]
        r = load(j)[t["n"] - 1]
        out.append(item(f'{base}/refs/{r["file"]}' if r.get("file") else None, E(t["name"]),
                        [("seen", E(t["seen"])), ("rule", E(t["rule"])), ("apply", E(t["apply"])),
                         ("from", f'<a href="{E(r["url"])}" target="_blank">{E(r["title"])} ↗</a>')]))
    return out


def drafts(world):
    out = []
    for d in DRAFTS:
        l = LANDED[d["id"]]
        if l["world"] != world:
            continue
        rows = [("", E(l["note"])),
                ("takes in it", ", ".join(E(TAKE[u]["name"]) for u in l["landed"]))]
        if l["missed"]:
            rows.append(("not yet", "; ".join(f'{E(TAKE[k]["name"])}: {E(v)}' for k, v in l["missed"].items())))
        if l.get("next"):
            rows.append(("next", E(l["next"])))
        if l.get("before"):
            rows.append(("before", f'<img class="before" src="{must(l["before"])}" alt="">'))
        out.append(item(f'env/concepts/v2/{d["id"]}.png', E(d["title"]), rows, chip="new" if l.get("new") else "revised"))
    return out


def series(sid, name, items, note=""):
    return {"id": sid, "name": name, "items": items, "note": note}


# ---- round 13: the worlds built in 3D, and the design languages (owner, 2026-12-16: "build it out more
# thoroughly ... present artistic direction/design language directions and I'll select some") -------------------
LANGS = load("env/worlds/languages.json")
ISL13 = load("env/worlds/islands.json")
BUILT = {"userspace": ["life-meadow", "deadlock-diner", "keystone", "port-town"],
         "kernel": ["syscall-gate", "oom-yard", "usb-bridge", "printer-swamp"],
         "blackhole": ["post-orchard", "guest-house", "smram", "lighthouse", "abyss"]}
SHOT = {"hero": "the whole set piece", "close": "close on one island"}
REFB = {"bh": "env/blackhole", "isl": "env/blackhole/islands", "el": "env/eventloop", "sc": "env/scheduler"}
assert set(ISL13) == {i for v in BUILT.values() for i in v}, "islands.json and BUILT disagree"


def ref_of(r):
    b, n = r.split(":")
    return load(f"{REFB[b]}/refs.json")[int(n) - 1], REFB[b]


def built(world):
    return series("built", "Built", [item(f"env/worlds/{world}/{lid}-{shot}.png", f'{E(L["name"])} · {SHOT[shot]}',
                  [("", E(L["line_desc"]))]) for lid, L in LANGS.items() for shot in SHOT],
                  "The set piece built in 3D from its takes, shown in each of the six design languages (the Design "
                  "languages tab compares them). The same build runs live in the viewer at the top of the page.")


def swatches(text):
    return "".join(f'<i style="background:{h}" title="{h}"></i>' for h in dict.fromkeys(re.findall(r"#[0-9a-fA-F]{6}", text)))


def lang_series():
    out = []
    for lid, L in LANGS.items():
        its = [item(f"env/worlds/{w}/{lid}-{shot}.png", f'{E(n)} · {SHOT[shot]}', [("", E(L["line_desc"]))])
               for w, n in (("userspace", "User space"), ("kernel", "Kernel and drivers"), ("blackhole", "Below the OS"))
               for shot in SHOT]
        for r in L["refs"]:
            R, base = ref_of(r)
            its.append(item(f'{base}/refs/{R["file"]}', "Reference · " + E(R["title"]), [("", E(R["take"])),
                       ("by", f'{E(R.get("artist") or R.get("maker", ""))}, {E(str(R["year"]))}'), ("licence", E(R["license"]))],
                       href=R["url"]))
        out.append(series(lid, L["name"], its, E(L["line_desc"])))
    return out


# ---- the three worlds, top to bottom ------------------------------------------------------------------------
TAKES_NOTE = ("Drafts rebuilt from named takes (the next series). Each says which takes it carries, which it "
              "doesn't yet, and, for a revision, what it replaced.")
worlds = []

u = ideas["userspace"]
worlds.append({
    "id": "userspace", "color": "#4ea1ff", "name": "User space", "status": "built",
    "layers": u["layers"], "gist": u["gist"],
    "series": [
        built("userspace"),
        series("drafts", "From the references", drafts("userspace"), TAKES_NOTE),
        series("takes", "Takes", takes({"el"}), "What each reference gives, named. Drafts cite these by name."),
        series("centres", "First sketches", [item(f'env/concepts/userspace-{c["id"]}.png', E(c["name"]),
               [("", E(c["idea"])), ("odd bit", E(c["odd"]))]) for c in u["centres"]],
               "Three possible things for the islands to orbit. Crude grey sketches; nothing chosen."),
        series("refs", "References", refs("env/eventloop/refs.json", "env/eventloop")),
    ],
    "islands": u["islands"],
})
k = ideas["kernel"]
worlds.append({
    "id": "kernel", "color": "#5fd38a", "name": "Kernel and drivers", "status": "built",
    "layers": k["layers"], "gist": k["gist"],
    "series": [
        built("kernel"),
        series("drafts", "From the references", drafts("kernel"), TAKES_NOTE),
        series("takes", "Takes", takes({"sc"}), "What each reference gives, named. Drafts cite these by name."),
        series("centres", "First sketches", [item(f'env/concepts/kernel-{c["id"]}.png', E(c["name"]),
               [("", E(c["idea"])), ("odd bit", E(c["odd"]))]) for c in k["centres"]],
               "Three possible things for the islands to orbit. Crude grey sketches; nothing chosen."),
        series("refs", "References", refs("env/scheduler/refs.json", "env/scheduler")),
    ],
    "islands": k["islands"],
})
pick = card["thumb"]
worlds.append({
    "id": "blackhole", "color": "#b48cff", "name": "Below the OS: the black hole", "status": "built",
    "layers": card["layers"], "gist": card["why_here"],
    "direction": {"premise": card["premise"], "rules": card["rules"], "odd": card["oddities"],
                  "light": card["light"], "motion": card["motion"], "pick": card["pick_rule"]},
    "series": [
        built("blackhole"),
        series("drafts", "From the references", drafts("blackhole"), TAKES_NOTE),
        series("takes", "Takes", takes({"bh", "isl"}), "What each reference gives, named. Drafts cite these by name. "
               "Takes from link-only works were written from memory and say so."),
        series("comp", "Composition", [item(f"env/blackhole/thumbs/sp-{i + 1:02d}.png",
               f'{i + 1}{" · the pick" if i + 1 == pick else ""}', [("", E(l))]) for i, l in enumerate(lines)],
               f'Ten ways the set piece could sit, in grey. The pick is {pick}: {E(card["thumb_why"])}'),
        series("islands", "Island pool", [item(f'env/blackhole/islands/thumbs/{e["n"]:02d}.png',
               f'{e["n"]} · {E(e["name"])}', [("", E(e["scene"])), ("odd bit", E(e["oddity"])),
               ("the stack", E(e["stack"])), ("in the game", f'{E(e["game"])} {E(e["cast"])}')],
               chip=e["layer"]) for e in pool],
               "Fifteen islands drawn from the real thing at each layer; the four marked “any” come from the "
               "game's tiers. Going forward to modelling: 1, 5, 8 and 13."),
        series("keys", "Colour keys", [item(f"env/blackhole/thumbs/color-sp-{pick}.png", "The set piece",
               [("", "the pick, in colour")])] + [
               item(f"env/blackhole/islands/thumbs/color-{n:02d}.png", f'{n} · {E(next(e for e in pool if e["n"] == n)["name"])}',
                    [("", "the deeper the layer, the warmer and dimmer the disk's light (redshift)")],
                    chip=next(e for e in pool if e["n"] == n)["layer"]) for n in card["island_keys"]]),
        series("refs", "References: set piece", refs("env/blackhole/refs.json", "env/blackhole")),
        series("refs2", "References: islands", refs("env/blackhole/islands/refs.json", "env/blackhole/islands")),
    ],
})


def chip_colors():
    m = {}
    for w in worlds:
        for l in w["layers"]:
            m[l] = w["color"]
    m["any"] = "#c9c3b4"
    return m


# ---- HTML ---------------------------------------------------------------------------------------------------
def world_html(w):
    lay = " · ".join(w["layers"])
    h = f'<section class="world" id="w-{w["id"]}" style="--wc:{w["color"]}" hidden>'
    h += f'<header class="wh"><div><h2>{E(w["name"])}</h2><div class="wl">{E(lay)}</div></div>'
    h += f'<span class="st st-{w["status"]}">{"built in 3D" if w["status"] == "built" else w["status"]}</span></header>'
    h += f'<p class="gist">{E(w["gist"])}</p>'
    h += f'<div class="series" data-world="{w["id"]}"></div>'
    if "direction" in w:
        d = w["direction"]
        h += f'<div class="dir"><p class="prem">{E(d["premise"])}</p><div class="two">'
        h += '<div><h4>How it behaves</h4><ul>' + "".join(f"<li>{E(r)}</li>" for r in d["rules"]) + "</ul></div>"
        h += '<div><h4>Funny business</h4><ul>' + "".join(f"<li>{E(r)}</li>" for r in d["odd"]) + "</ul></div></div>"
        h += f'<div class="two"><div><h4>Light</h4><p>{E(d["light"])}</p></div><div><h4>Motion</h4><p>{E(d["motion"])}</p></div></div>'
        h += f'<h4>Which islands appear</h4><p>{E(d["pick"])}</p></div>'
    if "islands" in w:
        h += '<h3>Island ideas</h3><div class="ideas">'
        for layer in [l for l in LAYER_ORDER if any(i[1] == l for i in w["islands"])]:
            h += f'<div class="ig"><div class="igl">{E(layer)}</div><ul>'
            h += "".join(f'<li><b>{E(n)}</b>: {E(d)}</li>' for n, l, d in w["islands"] if l == layer)
            h += "</ul></div>"
        h += "</div>"
    return h + "</section>"


def languages_html():
    h = ('<section class="world" id="w-languages" style="--wc:#ffb000" hidden><header class="wh"><div><h2>Design languages</h2>'
         '<div class="wl">six ways the whole Void could look; pick the ones to keep in the questions below</div></div></header>'
         '<p class="gist">Each language comes from references (its palette is taken from them, not invented) and named '
         'takes. All six are applied to the same three builds, so only the look changes. Pick a language below to step '
         'through the three worlds in it, then its references.</p><div class="langs">')
    for lid, L in LANGS.items():
        tk = ", ".join(E(TAKE[t]["name"]) for t in L["takes"])
        h += (f'<div class="lang"><img src="{must(f"env/worlds/blackhole/{lid}-hero.png")}" alt=""><div class="lb">'
              f'<div class="ln">{E(L["name"])}</div><p>{E(L["line_desc"])}</p><div class="sws">{swatches(L["palette_from"])}</div>'
              f'<div class="lt"><span>takes</span> {tk}</div></div></div>')
    return h + '</div><div class="series" data-world="languages"></div></section>'


VIEWER = ('<section class="built"><div class="wh"><div><h2>The three worlds, built</h2><div class="wl">live: scroll or ↑ ↓ to '
          'go island by island, drag to look around, switch world and language along the top</div></div>'
          '<a class="open" href="samples/r13-worlds.html" target="_blank">open full screen ↗</a></div>'
          '<div class="sample"><iframe src="samples/r13-worlds.html" loading="lazy" title="the three worlds"></iframe></div>'
          '<p class="note">"Descend" stands in for a day\'s answers: deeper islands open as you reach them. Islands '
          'orbit at speeds set by their distance; the event-loop wheel turns one tick at a time.</p></section>')

tabs = "".join(
    f'<button class="wt" data-w="{w["id"]}" style="--wc:{w["color"]}"><span class="sw"></span>'
    f'<span class="wn">{E(w["name"])}</span><span class="wls">{E(", ".join(w["layers"]))}</span>'
    f'<span class="wst">{"built in 3D" if w["status"] == "built" else w["status"]}</span></button>'
    for w in worlds) + (
    '<button class="wt" data-w="blockouts" style="--wc:#8b8598"><span class="sw"></span><span class="wn">Layout blockouts</span>'
    '<span class="wls">orbit or staircase, the scroll rule</span><span class="wst">prototype</span></button>'
    '<button class="wt" data-w="languages" style="--wc:#ffb000"><span class="sw"></span><span class="wn">Design languages</span>'
    '<span class="wls">six looks, the same three builds</span><span class="wst">to choose</span></button>')

QUESTIONS = [
    ("q1", "Which design languages go forward?",
     "All six are on the same builds in the Design languages tab. Tick every one to keep; the rest go on file.",
     "multi",
     [("woodblock", "Woodblock (recommended)", "reads best at a glance: flat colour, ink lines, the islands' contents stay legible"),
      ("brass", "Chiaroscuro brass (recommended)", "the one-lamp look; strongest mood, made for the kernel's orrery"),
      ("photo", "Photographic glow", "closest to the earlier rounds and the cast's lighting; dark, so small things get lost"),
      ("engraving", "Engraving", "Piranesi ink on paper; clear, but colourless"),
      ("lantern", "Lantern dusk", "Sargent's dusk; soft, warm lamps, low contrast"),
      ("board", "Board and silkscreen", "circuit-board greens and VGA blue; the most 'computer', the least painterly")]),
    ("q2", "One language for the whole Void, or one per world?",
     "Per world lets the look change as you cross into the next world, which marks the descent; one for all keeps it "
     "coherent and halves the work.",
     "one",
     [("per-world", "One per world, from the ones kept (recommended)", "e.g. woodblock above the kernel, brass for "
       "the kernel, a darker cut below; I draft the pairing next"),
      ("one", "One language for all three", "say which in the note"),
      ("other", "Something else", "say what in the note")]),
]


def questions_html():
    h = '<section class="qs"><h2>Open questions</h2>'
    for i, (key, title, why, kind, opts) in enumerate(QUESTIONS, 1):
        typ = "checkbox" if kind == "multi" else "radio"
        h += f'<form class="q panel" onsubmit="return false"><div class="qhead"><span class="qnum">{i}</span><span class="qtitle">{E(title)}</span></div>'
        h += f'<p class="why">{E(why)}</p><div class="opts">'
        for val, lab, d in opts:
            h += f'<label class="opt"><input type="{typ}" name="answer" value="{E(lab)}"><span><b>{E(lab)}</b>{f"<br><span class=d>{E(d)}</span>" if d else ""}</span></label>'
        h += (f'</div><textarea name="note" placeholder="note (optional)"></textarea><div class="row">'
              f'<button class="btn" type="button" onclick="queueAll(this.form, \'{key}\', \'{i}. {E(title)}\')">Queue answer</button>'
              '<span class="status pending" data-status>not queued</span></div></form>')
    return h + """</section><script>
function queueAll(form, key, label) {   // radio or checkboxes: every ticked answer
  const fd = new FormData(form), answers = fd.getAll('answer'), note = (fd.get('note') || '').trim();
  if (!answers.length) { mark(form, 'pick an option first'); return; }
  const answer = answers.join('; '), text = label + ': ' + answer + (note ? ' — note: ' + note : '');
  if (window.lavish) window.lavish.queuePrompt(text, { tag: 'choice', text, element: form, queueKey: key, data: { question: key, answer, note } });
  mark(form, 'queued ✓ (press Send in the panel)');
}
</script>"""


CSS = """
<style id="worlds-css">
body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; font-size: 16px; line-height: 1.5; }
.wrap { max-width: 1180px; }
.top p { max-width: 760px; color: #c9c3b4; }
.note { font-size: 14px; color: var(--dim); }
.note a { color: var(--sys); }
.tabs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; margin: 22px 0 6px; }
@media (max-width: 900px) { .tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.wt { text-align: left; font: inherit; color: var(--ink); background: #16131c; border: 2px solid #000; box-shadow: 0 0 0 1px var(--rule) inset;
  padding: 10px 12px 12px; cursor: pointer; display: grid; gap: 2px; position: relative; min-width: 0; }
.wt .sw { height: 6px; background: var(--wc); margin: -10px -12px 6px; }
.wt .wn { font-family: var(--display); font-size: 11px; letter-spacing: .04em; color: var(--wc); }
.wt .wls { font-size: 13px; color: var(--dim); }
.wt .wst { font-size: 12px; color: var(--dim); font-style: italic; }
.wt[aria-selected=true] { background: #201b29; box-shadow: 0 0 0 2px var(--wc) inset; }
.wt:hover { background: #1d1925; }
.stackbar { display: flex; height: 8px; margin: 0 0 26px; border: 1px solid #000; }
.stackbar span { flex: 1; }
.world { border-top: 4px solid var(--wc); padding-top: 14px; }
.wh { display: flex; justify-content: space-between; align-items: start; gap: 12px; }
.wh h2 { margin: 0; padding: 0; border: 0; box-shadow: none; color: var(--wc); font-size: 16px; }
.wl { color: var(--dim); font-size: 14px; }
.st { font-size: 12px; padding: 2px 8px; border: 1px solid var(--wc); color: var(--wc); white-space: nowrap; }
.gist { font-size: 18px; color: var(--ink); max-width: 820px; margin: 10px 0 14px; }
.dir { background: #131118; border-left: 3px solid var(--wc); padding: 12px 16px; margin: 28px 0 22px; }
.dir .prem { font-size: 17px; margin: 0 0 10px; }
.dir h4 { font-family: var(--display); font-weight: 400; font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: var(--wc); margin: 12px 0 4px; }
.dir ul { margin: 0; padding-left: 18px; } .dir li { margin: 3px 0; color: #d8d2c3; }
.dir p { margin: 0; color: #d8d2c3; }
.two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px; }
@media (max-width: 800px) { .two { grid-template-columns: minmax(0, 1fr); } }
.stabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }
.stab { font: inherit; font-size: 14px; color: var(--dim); background: transparent; border: 1px solid var(--rule-hi); padding: 4px 12px; cursor: pointer; }
.stab[aria-selected=true] { color: #0b0a0f; background: var(--wc); border-color: var(--wc); }
.snote { color: var(--dim); font-size: 14px; margin: 0 0 10px; max-width: 900px; }
.viewer { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); gap: 18px; align-items: start; }
@media (max-width: 900px) { .viewer { grid-template-columns: minmax(0, 1fr); } }
.stage { position: relative; background: #000; border: 2px solid #000; box-shadow: 0 0 0 1px var(--rule) inset; }
.stage img { display: block; width: 100%; max-height: 620px; object-fit: contain; }
.stage .noimg { aspect-ratio: 16 / 9; display: grid; place-items: center; color: var(--dim); font-size: 15px; text-align: center; padding: 20px; }
.stage .nav { position: absolute; top: 50%; transform: translateY(-50%); font: inherit; font-size: 22px; color: #fff; background: #0009; border: 0; width: 38px; height: 54px; cursor: pointer; }
.stage .prev { left: 0; } .stage .next { right: 0; }
.stage .count { position: absolute; right: 8px; bottom: 6px; font-size: 12px; color: #fffc; background: #0009; padding: 1px 6px; }
.cap .ct { font-family: var(--display); font-size: 12px; letter-spacing: .03em; color: var(--ink); margin-bottom: 8px; line-height: 1.6; }
.cap p { margin: 0 0 8px; color: #d8d2c3; }
.cap .cr { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 8px; margin: 0 0 8px; color: #d8d2c3; }
.cap .k { color: var(--wc); font-size: 13px; padding-top: 1px; }
.cap a { color: var(--sys); }
.cap img.before { width: 100%; max-width: 260px; border: 1px solid #000; display: block; opacity: .85; }
.chip { font-family: system-ui, sans-serif; font-size: 11px; padding: 1px 6px; border: 1px solid currentColor; vertical-align: 2px; margin-left: 4px; white-space: nowrap; }
.strip { display: flex; gap: 6px; overflow-x: auto; padding: 10px 0 4px; margin-top: 8px; }
.strip button { flex: none; width: 96px; padding: 0; border: 2px solid #000; background: #000; cursor: pointer; position: relative; opacity: .55; }
.strip button img { display: block; width: 100%; height: 54px; object-fit: cover; }
.strip button .ni { height: 54px; display: grid; place-items: center; color: var(--dim); font-size: 11px; }
.strip button span.n { position: absolute; left: 2px; top: 1px; font-size: 11px; color: #fff; text-shadow: 0 0 3px #000; }
.strip button[aria-current=true] { opacity: 1; box-shadow: 0 0 0 2px var(--wc); }
.strip button:hover { opacity: .9; }
.world h3 { font-family: var(--display); font-size: 11px; color: var(--wc); margin: 28px 0 10px; }
.ideas { columns: auto; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
.ig { background: #131118; border-top: 2px solid var(--wc); padding: 8px 12px; }
.igl { font-size: 13px; color: var(--wc); margin-bottom: 4px; }
.ig ul { margin: 0; padding-left: 16px; } .ig li { margin: 4px 0; color: #d8d2c3; font-size: 15px; } .ig b { color: var(--ink); font-weight: 600; }
.qs { margin-top: 50px; }
.qs .qtitle { font-size: 18px; } .qs .why { font-size: 15px; } .qs .opt .d { font-size: 14px; }
.qs textarea, .qs .status { font-family: inherit; font-size: 15px; }
.qs .q { margin-bottom: 14px; }
#w-blockouts h2 { color: var(--dim); }
.built { margin: 18px 0 30px; border-top: 4px solid #ffb000; padding-top: 12px; }
.built h2 { margin: 0; padding: 0; border: 0; box-shadow: none; color: #ffb000; font-size: 16px; }
.built .open { color: var(--sys); font-size: 14px; white-space: nowrap; }
.built .sample iframe { width: 100%; height: 640px; border: 2px solid #000; display: block; background: #000; margin-top: 10px; }
.langs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 0 0 22px; }
@media (max-width: 900px) { .langs { grid-template-columns: minmax(0, 1fr); } }
.lang { background: #131118; border-top: 2px solid #ffb000; min-width: 0; }
.lang img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.lang .lb { padding: 8px 12px 12px; }
.lang .ln { font-family: var(--display); font-size: 11px; color: #ffb000; margin-bottom: 4px; }
.lang p { margin: 0 0 8px; font-size: 14px; color: #d8d2c3; }
.sws { display: flex; flex-wrap: wrap; gap: 3px; margin: 0 0 8px; }
.sws i { width: 22px; height: 16px; border: 1px solid #000; }
.lt { font-size: 13px; color: #d8d2c3; } .lt span { color: var(--dim); }
</style>
"""

JS = r"""
<script id="worlds-js">
const SERIES = %%DATA%%;
function showWorld(id) {
  document.querySelectorAll('.world').forEach((s) => s.hidden = s.id !== 'w-' + id);
  document.querySelectorAll('.wt').forEach((b) => b.setAttribute('aria-selected', b.dataset.w === id));
  history.replaceState(null, '', '#' + id);
}
function buildSeries(el, list) {
  const tabs = document.createElement('div'); tabs.className = 'stabs';
  const note = document.createElement('p'); note.className = 'snote';
  const view = document.createElement('div'); view.className = 'viewer';
  el.append(tabs, note, view);
  let cur = null, idx = 0;
  function frame(i) {
    const items = cur.items; idx = (i + items.length) % items.length; const it = items[idx];
    view.innerHTML = '';
    const left = document.createElement('div');
    const stage = document.createElement('div'); stage.className = 'stage';
    stage.innerHTML = (it.img ? `<img src="${it.img}" alt="">` : '<div class="noimg">link only: this work is under copyright,<br>so it is linked, not copied</div>')
      + `<button class="nav prev" title="previous (←)">‹</button><button class="nav next" title="next (→)">›</button><span class="count">${idx + 1} / ${items.length}</span>`;
    stage.querySelector('.prev').onclick = () => frame(idx - 1);
    stage.querySelector('.next').onclick = () => frame(idx + 1);
    const strip = document.createElement('div'); strip.className = 'strip';
    items.forEach((t, j) => {
      const b = document.createElement('button'); b.title = t.label.replace(/<[^>]+>/g, '');
      b.innerHTML = (t.img ? `<img src="${t.img}" alt="" loading="lazy">` : '<div class="ni">link only</div>') + `<span class="n">${j + 1}</span>`;
      if (j === idx) b.setAttribute('aria-current', 'true');
      b.onclick = () => frame(j); strip.appendChild(b);
    });
    left.append(stage, strip);
    const cap = document.createElement('div'); cap.className = 'cap'; cap.innerHTML = it.cap;
    view.append(left, cap);
    strip.querySelector('[aria-current]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  list.forEach((s, n) => {
    const b = document.createElement('button'); b.className = 'stab'; b.textContent = `${s.name} (${s.items.length})`;
    b.onclick = () => { tabs.querySelectorAll('.stab').forEach((x) => x.setAttribute('aria-selected', x === b)); cur = s; note.innerHTML = s.note; note.hidden = !s.note; frame(0); };
    tabs.appendChild(b); if (n === 0) b.click();
  });
  el._frame = (d) => frame(idx + d);
}
document.querySelectorAll('.series').forEach((el) => buildSeries(el, SERIES[el.dataset.world]));
document.querySelectorAll('.wt').forEach((b) => b.onclick = () => showWorld(b.dataset.w));
document.addEventListener('keydown', (e) => {
  if (e.target.closest('textarea, input')) return;
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const w = document.querySelector('.world:not([hidden]) .series'); if (!w) return;
  w._frame(e.key === 'ArrowLeft' ? -1 : 1); e.preventDefault();
});
showWorld((location.hash || '#blackhole').slice(1));
</script>
"""


def main():
    with open(SOURCE) as f:   # the page before this layout: its head (fonts) and tail (blockouts, helpers)
        s = f.read()
    head = s[:s.index("<body")]
    head = re.sub(r'\n<style id="worlds-css">.*?</style>\n', "\n", head, flags=re.S)
    head = head.replace("</head>", CSS + "</head>")
    marker = '<h2>Worlds of layers: three blockouts</h2>'
    tail = s[s.index(marker):]
    tail = re.sub(r'\n<script id="worlds-js">.*?</script>\n', "\n", tail, flags=re.S)
    # the old grouping in the blockouts' notes is superseded by the worlds above
    tail = re.sub(r"<li><b>Three worlds vs one:</b>.*?</li>",
                  "<li><b>Three worlds vs one:</b> with three, crossing from one world into the next is a bigger moment "
                  "than crossing a layer: the camera pulls further back and the sky changes. (The grouping and names in "
                  "this blockout are older placeholders; the worlds above replace them.)</li>", tail, flags=re.S)
    blk_end = tail.index("</div>\n<script>")
    blockouts = tail[:blk_end].replace(marker, '<header class="wh"><div><h2>Layout blockouts</h2><div class="wl">'
                                       'how a world could hold its layers, and the scroll rule</div></div></header>')
    rest = tail[blk_end + len("</div>\n"):]
    sbar = "".join(f'<span style="background:{w["color"]};flex:{len(w["layers"])}" title="{E(w["name"])}"></span>' for w in worlds)
    body = f"""<body>
<div class="wrap">
<div class="top">
<h1>The Nulland Void · worlds of layers</h1>
<p>The Void's ten layers grouped into three <b>worlds</b>, each built round one big centrepiece, with its layers as
islands orbiting it. All three are now built in 3D: the viewer below runs them live. Under it, pick a world, or
<b>Design languages</b> to compare six looks on the same builds; inside each, pick a series and step through it.</p>
<p class="note">Round 11 (the cast in the Landauer abyss) is finished: <a href="samples/r11-descent.html" target="_blank">open it ↗</a> ·
<a href="archive/void-achievements-r11-final.html" target="_blank">its page ↗</a> ·
<a href="https://github.com/axvonx/nullion/releases/tag/void-art-r11" target="_blank">assets release ↗</a> ·
<a href="archive-character-design.html" target="_blank">character design archive ↗</a></p>
</div>
{VIEWER}
<div class="tabs">{tabs}</div>
<div class="stackbar">{sbar}</div>
{"".join(world_html(w) for w in worlds)}
{languages_html()}
<section class="world" id="w-blockouts" style="--wc:#8b8598" hidden>
{blockouts}
</section>
{questions_html()}
</div>
{JS.replace("%%DATA%%", json.dumps(dict({w["id"]: w["series"] for w in worlds}, languages=lang_series()), ensure_ascii=False))}
{rest}"""
    with open(PAGE, "w") as f:
        f.write(head + body)
    print("wrote", PAGE, len(head + body))


if __name__ == "__main__":
    main()
