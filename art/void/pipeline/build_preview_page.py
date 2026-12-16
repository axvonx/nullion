"""The Void preview page (owner, 2026-12-16: "a lavish session with just the looks and layers and setpieces so I
can preview"): the live viewer, then each world in its paired look with its layers and islands.

    python3 -I blender/build_preview_page.py   ->  void-preview.html
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = html.escape


def load(p):
    with open(os.path.join(ROOT, p)) as f:
        return json.load(f)


def must(p):
    assert os.path.exists(os.path.join(ROOT, p)), f"missing {p}"
    return p


LANGS = load("env/worlds/languages.json")
ISL = load("env/worlds/islands.json")
TAKE = {t["id"]: t for t in load("env/concepts/takes.json")["takes"]}
REFB = {"bh": "env/blackhole", "isl": "env/blackhole/islands", "el": "env/eventloop", "sc": "env/scheduler"}

WORLDS = [  # id, name, colour, centrepiece, paired look (owner, 2026-12-16), layers, islands (id, layer) outer to inner, shots
    ("userspace", "User space", "#4ea1ff", "The event loop: a lantern wheel that turns one tick at a time",
     "woodblock", ["Application", "Runtime", "Libraries", "OS userspace"],
     [("life-meadow", "The Game of Life meadow", "Application"), ("deadlock-diner", "Deadlock Diner", "Runtime"),
      ("keystone", "The keystone", "Libraries"), ("port-town", "Port Town", "OS userspace")],
     ["hero", "close"]),
    ("kernel", "Kernel and drivers", "#5fd38a", "The scheduler: an orrery under glass, lit by one lamp",
     "brass", ["Kernel", "Drivers"],
     [("syscall-gate", "The syscall toll gate", "Kernel"), ("oom-yard", "The OOM killer's yard", "Kernel"),
      ("usb-bridge", "The USB bridge", "Drivers"), ("printer-swamp", "The printer swamp", "Drivers")],
     ["hero", "close"]),
    ("blackhole", "Below the OS", "#b48cff", "The black hole: an edge-on disk, the lensed halo, islands falling inward",
     "brass-deep", ["Firmware", "Ring −1", "Ring −2", "Ring −3"],
     [("bitflip-reef", "The Bit Flip reef", "Bit Flip, any layer"), ("post-orchard", "The POST orchard", "Firmware"),
      ("guest-house", "The guest house", "Ring −1"), ("smram", "SMRAM, the frozen room", "Ring −2"),
      ("lighthouse", "The standby lighthouse", "Ring −3"), ("abyss", "The Landauer abyss", "the floor")],
     ["hero", "close", "reef"]),
]
SHOT = {"hero": "the whole set piece", "close": "close on one island", "reef": "the Bit Flip reef"}
assert {i for w in WORLDS for i, _, _ in w[6]} == set(ISL), "islands.json and the page disagree"


def swatches(text):
    return "".join(f'<i style="background:{h}" title="{h}"></i>' for h in dict.fromkeys(re.findall(r"#[0-9a-fA-F]{6}", text)))


def refs_of(L):
    out = []
    for r in L["refs"]:
        b, n = r.split(":")
        R = load(f"{REFB[b]}/refs.json")[int(n) - 1]
        out.append((must(f'{REFB[b]}/refs/{R["file"]}'), R["title"], R.get("artist") or R.get("maker", ""), R["license"], R["url"]))
    return out


def world(wid, name, col, centre, look, layers, islands, shots):
    L = LANGS[look]
    stills = [{"img": must(f"env/worlds/{wid}/{look}-{s}.png"), "cap": SHOT[s]} for s in shots]
    h = f'<section class="w" style="--wc:{col}"><header><h2>{E(name)}</h2><div class="lay">'
    h += "".join(f"<span>{E(l)}</span>" for l in layers) + "</div></header>"
    h += f'<p class="centre">{E(centre)}</p>'
    h += f'<div class="gal" data-items=\'{E(json.dumps(stills))}\'></div>'
    h += f'<div class="look"><div><div class="k">Look</div><div class="ln">{E(L["name"])}</div><p>{E(L["line_desc"])}</p>'
    h += f'<div class="sws">{swatches(L["palette_from"])}</div>'
    h += '<div class="tk">' + "".join(f'<div><b>{E(TAKE[t]["name"])}</b> {E(TAKE[t]["rule"])}</div>' for t in L["takes"]) + "</div></div>"
    h += '<div class="refs">' + "".join(f'<a href="{E(u)}" target="_blank" title="{E(t)}, {E(a)} ({E(lic)})"><img src="{i}" alt="{E(t)}"></a>'
                                         for i, t, a, lic, u in refs_of(L)) + "</div></div>"
    h += '<div class="k">Islands, outer to inner</div><div class="isl">'
    h += "".join(f'<div><span class="chip">{E(lay)}</span><b>{E(n)}</b><p>{E(ISL[i])}</p></div>' for i, n, lay in islands)
    return h + "</div></section>"


def on_file():
    kept = {w[4] for w in WORLDS}
    h = '<section class="file"><div class="k">On file, not in use</div><div class="of">'
    for lid, L in LANGS.items():
        if lid in kept:
            continue
        h += f'<figure><img src="{must(f"env/worlds/blackhole/{lid}-hero.png")}" alt=""><figcaption>{E(L["name"])}</figcaption></figure>'
    return h + "</div></section>"


PAGE = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Nulland Void · preview</title>
<style>
@font-face { font-family: 'Silkscreen'; src: url(fonts/silkscreen-latin-400-normal.woff2) format('woff2'); }
:root { --ink: #ebe6d6; --dim: #8b8598; --bg: #0b0a0f; --panel: #131118; }
html { background: var(--bg); }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif; }
.wrap { max-width: 1180px; margin: 0 auto; padding: 22px 20px 60px; }
h1 { font-family: 'Silkscreen', monospace; font-weight: 400; font-size: 20px; color: #ffb000; margin: 0 0 6px; }
.sub { color: #c9c3b4; max-width: 760px; margin: 0 0 18px; }
.k { font-family: 'Silkscreen', monospace; font-size: 10px; letter-spacing: .06em; color: var(--dim); margin: 18px 0 8px; text-transform: uppercase; }
.viewer iframe { width: 100%; height: 660px; border: 2px solid #000; display: block; background: #000; }
.viewer p { color: var(--dim); font-size: 14px; margin: 6px 0 0; }
.viewer a { color: #8fc1ff; }
.w { border-top: 4px solid var(--wc); margin-top: 44px; padding-top: 12px; }
.w header { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.w h2 { font-family: 'Silkscreen', monospace; font-weight: 400; font-size: 16px; color: var(--wc); margin: 0; }
.lay { display: flex; gap: 4px; flex-wrap: wrap; } .lay span { font-size: 13px; padding: 1px 8px; border: 1px solid var(--wc); color: var(--wc); }
.centre { font-size: 18px; margin: 8px 0 12px; }
.gal .stage { position: relative; background: #000; border: 2px solid #000; }
.gal .stage img { display: block; width: 100%; }
.gal .cap { position: absolute; left: 0; bottom: 0; background: #000b; color: #fff; font-size: 13px; padding: 3px 10px; }
.gal .nav { position: absolute; top: 50%; transform: translateY(-50%); font: inherit; font-size: 22px; color: #fff; background: #0009; border: 0; width: 38px; height: 54px; cursor: pointer; }
.gal .prev { left: 0; } .gal .next { right: 0; }
.gal .strip { display: flex; gap: 6px; margin-top: 6px; }
.gal .strip button { padding: 0; border: 2px solid #000; background: #000; cursor: pointer; opacity: .55; width: 120px; }
.gal .strip button img { display: block; width: 100%; }
.gal .strip button[aria-current=true] { opacity: 1; box-shadow: 0 0 0 2px var(--wc); }
.look { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 18px; background: var(--panel); border-left: 3px solid var(--wc); padding: 4px 16px 14px; margin-top: 14px; }
@media (max-width: 860px) { .look { grid-template-columns: minmax(0, 1fr); } }
.look .ln { font-family: 'Silkscreen', monospace; font-size: 12px; color: var(--wc); }
.look p { margin: 4px 0 8px; color: #d8d2c3; }
.sws { display: flex; flex-wrap: wrap; gap: 3px; margin: 0 0 10px; } .sws i { width: 24px; height: 16px; border: 1px solid #000; }
.tk div { font-size: 14px; color: #d8d2c3; margin: 0 0 6px; } .tk b { color: var(--ink); }
.refs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; align-content: start; padding-top: 18px; }
.refs img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border: 1px solid #000; }
.isl { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.isl div { background: var(--panel); border-top: 2px solid var(--wc); padding: 8px 12px; min-width: 0; }
.isl b { display: block; margin: 4px 0 2px; } .isl p { margin: 0; font-size: 14px; color: #d8d2c3; }
.chip { font-size: 11px; padding: 1px 6px; border: 1px solid var(--wc); color: var(--wc); }
.file { margin-top: 44px; border-top: 1px solid #2a2532; }
.of { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.of figure { margin: 0; } .of img { display: block; width: 100%; border: 1px solid #000; opacity: .8; }
.of figcaption { font-size: 13px; color: var(--dim); }
.note { margin-top: 36px; background: var(--panel); padding: 12px 16px; }
.note textarea { width: 100%; box-sizing: border-box; min-height: 70px; background: #0b0a0f; color: var(--ink); border: 1px solid #3a3446; font: inherit; padding: 6px; }
.note button { margin-top: 8px; font: inherit; background: #ffb000; color: #000; border: 0; padding: 5px 14px; cursor: pointer; }
.note span { color: var(--dim); font-size: 14px; margin-left: 10px; }
</style></head><body><div class="wrap">
<h1>The Nulland Void · preview</h1>
<p class="sub">The three worlds, each in its paired look: woodblock for user space, chiaroscuro brass for the
kernel, and a deeper, redder cut of the brass below the OS. Islands are the layers; deeper islands ride inner orbits.</p>
<section class="viewer"><iframe class="sample" src="samples/r13-worlds.html" title="the three worlds"></iframe>
<p>Live: scroll or ↑ ↓ to go island by island, drag to look around. "Descend" stands in for a day's answers.
The viewer approximates the looks with its own shading; the stills below are the real renders.
<a href="samples/r13-worlds.html" target="_blank">open full screen ↗</a></p></section>
%%WORLDS%%
%%FILE%%
<form class="note" onsubmit="return false"><div class="k" style="margin-top:0">Anything to change</div>
<textarea name="note" placeholder="what reads, what doesn't"></textarea>
<button type="button" onclick="queueNote(this.form)">Queue note</button><span data-status></span></form>
</div>
<script>
document.querySelectorAll('.gal').forEach((g) => {
  const items = JSON.parse(g.dataset.items); let i = 0;
  g.innerHTML = `<div class="stage"><img alt=""><div class="cap"></div><button class="nav prev" aria-label="previous">‹</button><button class="nav next" aria-label="next">›</button></div><div class="strip">${items.map((it, k) => `<button data-k="${k}"><img src="${it.img}" alt="${it.cap}"></button>`).join('')}</div>`;
  const show = (k) => { i = (k + items.length) % items.length; g.querySelector('.stage img').src = items[i].img; g.querySelector('.cap').textContent = items[i].cap; g.querySelectorAll('.strip button').forEach((b, n) => b.setAttribute('aria-current', n === i)); };
  g.querySelector('.prev').onclick = () => show(i - 1); g.querySelector('.next').onclick = () => show(i + 1);
  g.querySelectorAll('.strip button').forEach((b) => b.onclick = () => show(+b.dataset.k));
  show(0);
});
function queueNote(form) {
  const note = (new FormData(form).get('note') || '').trim(), st = form.querySelector('[data-status]');
  if (!note) { st.textContent = 'write something first'; return; }
  if (window.lavish) window.lavish.queuePrompt('Note: ' + note, { tag: 'note', text: note, element: form, queueKey: 'note' });
  st.textContent = 'queued ✓ (press Send in the panel)';
}
const io = new IntersectionObserver((es) => es.forEach((e) => e.target.contentWindow && e.target.contentWindow.postMessage({ visible: e.isIntersecting }, '*')), { threshold: 0.05 });
document.querySelectorAll('iframe.sample').forEach((f) => io.observe(f));
</script></body></html>
"""

out = PAGE.replace("%%WORLDS%%", "".join(world(*w) for w in WORLDS)).replace("%%FILE%%", on_file())
assert "%%" not in out
with open(os.path.join(ROOT, "void-preview.html"), "w") as f:
    f.write(out)
print("wrote void-preview.html", len(out))
