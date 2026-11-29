#!/usr/bin/env python3
"""Authority coverage (a report, not a gate yet): how much of the document that DEFINES a category the bank holds.

Usage: python3 -I scripts/bank/authority-coverage.py [<id>...]      (no ids: every category in authorities.json)

The recall gate compares the bank with ~60 answers Haiku expects, so a source that never names a whole family is
invisible when the head is fine (x86-instruction lacked most general-purpose instructions; linux-tracing-tool every
ftrace tracer). This compares the bank with the category's authority instead (scripts/bank/authorities.json: the
Intel SDM's instruction pages, the tracers the kernel registers), entry by entry: an authority entry is covered when
any of its names (an SDM page's MOVS, MOVSB, MOVSW...) is a name or alias in the bank's tiers. With `subkinds`, the
gaps are broken down (x86: by ISA extension, from uops.info), so "BMI2 0/8" stands out. With `vex_aliases`, VADDPS
covers the ADDPS page (the SDM documents both encodings on one page).

Writes design/authority/<id>.md (every uncovered entry, by sub-kind) and design/authority/summary.md.
"""
import collections
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]

REFS = pathlib.Path("~/nullion-corpora/refs").expanduser()
OUT = REPO / "design" / "authority"


def load_authority(spec: dict) -> dict[str, list[str]]:
    """group -> its names (one group per name for a plain list)."""
    f = REFS / spec["file"]
    if not f.exists():
        raise SystemExit(f"authority {f} missing: fetch it with scripts/fetch-references.py")
    groups: dict[str, list[str]] = collections.defaultdict(list)
    if spec["format"] == "regex":  # one entry per match over the whole file: a `name` group, optionally `alias`
        drop = re.compile(spec["drop"]) if spec.get("drop") else None
        for m in re.finditer(spec["regex"], f.read_text(errors="replace"), re.M):
            name = m.group("name").strip()
            if drop and drop.search(name):
                continue
            alias = m.groupdict().get("alias")
            groups[name] += [name] + ([alias.strip()] if alias else [])
        if len(groups) < 10:
            raise SystemExit(f"authority {f}: only {len(groups)} entries matched {spec['regex']!r}: the format changed?")
        for x in spec.get("exclude", []):
            groups.pop(x, None)
        return groups
    for line in f.read_text().splitlines():
        if not line.strip():
            continue
        if spec["format"] == "tsv":
            cells = line.split("\t")
            groups[cells[spec["group"]]].append(cells[spec["name"]].strip())
        else:
            groups[line.strip()].append(line.strip())
    for x in spec.get("exclude", []):
        groups.pop(x, None)
    return groups


def subkind_map(spec: dict) -> dict[str, str]:
    s = spec.get("subkinds")
    if not s:
        return {}
    seen: dict[str, set[str]] = collections.defaultdict(set)
    for line in (REFS / s["file"]).read_text().splitlines():
        cells = line.split("\t")
        seen[misses.norm(cells[s["name"]])].add(cells[s["subkind"]])
    # An instruction re-encoded by a later extension (ADC under APX's EVEX forms) belongs to the one that introduced
    # it: re-encodings last.
    late = re.compile(s.get("late", r"^(APX|AVX512EVEX|AVX512VEX)"))
    return {k: sorted(v, key=lambda e: (bool(late.match(e)), e))[0] for k, v in seen.items()}


def tier_keys(path: pathlib.Path) -> set[str]:
    return misses.playable_keys(path.read_text())


def coverage(cid: str, spec: dict) -> dict:
    groups = load_authority(spec)
    keys = tier_keys(misses.bank_file(cid))
    sub = subkind_map(spec)
    by_sub: dict[str, list[tuple[str, bool]]] = collections.defaultdict(list)
    for names in groups.values():
        ks = {misses.norm(n) for n in names}
        if spec.get("vex_aliases"):
            ks |= {"v" + k for k in ks}
        covered = bool(ks & keys)
        kind = next((sub[misses.norm(n)] for n in names if misses.norm(n) in sub), "other" if sub else "all")
        label = names[0] if len(names) == 1 else f"{names[0]} ({', '.join(names[1:4])}{'…' if len(names) > 4 else ''})"
        by_sub[kind].append((label, covered))
    total = sum(len(v) for v in by_sub.values())
    have = sum(c for v in by_sub.values() for _, c in v)
    return {"cid": cid, "label": spec["label"], "total": total, "have": have, "by_sub": dict(by_sub)}


def write(rec: dict) -> None:
    md = [f"# Authority coverage: {rec['cid']}", "",
          f"Authority: {rec['label']}. {rec['have']} of {rec['total']} entries are answers ({rec['have'] / rec['total']:.0%}).",
          "An entry is covered when any of its names is a name or alias in the bank's tiers (the Inbox does not count).", "",
          "| sub-kind | covered | missing (examples) |", "|---|---|---|"]
    for kind, rows in sorted(rec["by_sub"].items(), key=lambda kv: (sum(c for _, c in kv[1]) / len(kv[1]), -len(kv[1]))):
        miss = [lab for lab, c in rows if not c]
        md.append(f"| {kind} | {len(rows) - len(miss)}/{len(rows)} | {', '.join(miss[:12])}{' …' if len(miss) > 12 else ''} |")
    md += ["", "## Every uncovered entry", ""]
    for kind, rows in sorted(rec["by_sub"].items()):
        miss = [lab for lab, c in rows if not c]
        if miss:
            md += [f"- **{kind}** ({len(miss)}): {', '.join(miss)}"]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{rec['cid']}.md").write_text("\n".join(md) + "\n")


def main() -> int:
    reg = {k: v for k, v in json.loads((HERE / "authorities.json").read_text()).items() if not k.startswith("_")}
    ids = sys.argv[1:] or sorted(reg)
    bad = [i for i in ids if i not in reg]
    if bad:
        raise SystemExit(f"no authority for {bad} in scripts/bank/authorities.json")
    recs = [coverage(i, reg[i]) for i in ids]
    for r in recs:
        write(r)
        print(f"{r['cid']}: {r['have']}/{r['total']} ({r['have'] / r['total']:.0%}) of {r['label']}")
    md = ["# Authority coverage summary", "", "| category | authority | covered |", "|---|---|---|"]
    md += [f"| [{r['cid']}]({r['cid']}.md) | {r['label']} | {r['have']}/{r['total']} ({r['have'] / r['total']:.0%}) |"
           for r in sorted(recs, key=lambda r: r["have"] / r["total"])]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "summary.md").write_text("\n".join(md) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
