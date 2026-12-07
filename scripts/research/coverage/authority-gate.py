"""Experiment (docs/research/proactive-coverage.md): if every approved category had to name its authority, how many
would pass today? No model calls; reads scripts/bank/authorities.json and design/authority/discovery/<id>.checked.json.

Classes: registered (in authorities.json), candidate (a discovered page names at least half the bank's head, the
rule in discover-authorities.py), weak (pages found, none names half the head), none (search found no page), not-run.
Writes design/authority/gate-dry-run.md.
"""
import collections
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import bankedit  # noqa: E402

reg = set(json.loads((ROOT / "scripts/bank/authorities.json").read_text())) - {"_doc"}
disc = ROOT / "design/authority/discovery"
rows = []
for cid, path in sorted(bankedit.bank_files().items()):
    if "status: approved" not in path.read_text()[:400]:
        continue
    f = disc / f"{cid}.checked.json"
    best = None
    if cid in reg:
        cls = "registered"
    elif not f.exists():
        cls = "not-run"
    else:
        pages = [p for p in json.loads(f.read_text()) if p.get("ok")]
        share = [p["head"] / p["head_total"] for p in pages if p.get("head_total")]
        best = max(share, default=None)
        cls = "none" if not pages else "candidate" if best is not None and best >= 0.5 else "weak"
    rows.append((cls, cid, best))
n = collections.Counter(c for c, _, _ in rows)
md = ["# Authority gate dry run (experiment, 2026-12-06)", "",
      "If every approved category had to name the document that defines it, how many pass today? "
      "Script: `scripts/research/coverage/authority-gate.py`.", "",
      *(f"- **{k}**: {n[k]}" for k in ("registered", "candidate", "weak", "none", "not-run")), "",
      "registered = in `scripts/bank/authorities.json`; candidate = a page found by `discover-authorities.py` names "
      ">= half the bank's head; weak = pages found, none names half the head; none = no page found.", ""]
for cls in ("weak", "none", "not-run", "candidate", "registered"):
    md += [f"## {cls}", ""] + [f"- {cid}" + (f" (best page names {b:.0%} of the head)" if b is not None else "")
                               for c, cid, b in rows if c == cls] + [""]
(ROOT / "design/authority/gate-dry-run.md").write_text("\n".join(md))
print("\n".join(md[:12]))
