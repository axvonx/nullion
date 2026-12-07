"""Experiment: the kernel's own documentation as a universe slice: each Documentation/**/*.rst page's title (its first
heading) with its path as the description. Writes design/coverage/kernel-docs.tsv."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
DOCS = pathlib.Path("~/nullion-corpora/kernel/linux/Documentation").expanduser()
assert DOCS.is_dir(), DOCS
rows = {}
for f in sorted(DOCS.rglob("*.rst")):
    lines = [l.strip() for l in f.read_text(errors="replace").splitlines()]
    for i, l in enumerate(lines[:-1]):
        nxt = lines[i + 1]
        if l and not set(l) <= set("=-~*#^ ") and not l.startswith((".. ", ":", "SPDX")) and nxt and set(nxt) <= set("=-~*#^") and len(nxt) >= 3:
            rows[f"{l} [{f.relative_to(DOCS)}]"] = f"Linux kernel documentation, {f.relative_to(DOCS).parent}"
            break
(ROOT / "design/coverage/kernel-docs.tsv").write_text("".join(f"{t}\t{d}\n" for t, d in rows.items()))
print(len(rows), [t for t in rows if "mmio" in t.lower()])
