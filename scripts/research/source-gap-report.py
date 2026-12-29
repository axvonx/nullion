#!/usr/bin/env python3
"""Why the sources miss them: every kind source-gap-probe.py's models named, sorted into causes (Sonnet), with counts.

Usage: python3 -I scripts/research/source-gap-report.py     Reads design/recall/source-gap/checked.json, writes causes.json
beside it. A missing answer counts once per category, under the cause most of the kinds naming it got.
"""
import collections
import concurrent.futures as cf
import json
import pathlib
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]

D = REPO / "design" / "recall" / "source-gap"
CAUSES = {
    "recent": "the members are too new for the snapshots used",
    "commercial": "paid or closed products that package registries and code trees never list",
    "ecosystem": "another ecosystem, platform or registry than the ones harvested (npm, crates, Windows, mobile, blockchain...)",
    "inside-article": "the members are named inside an article, a table or a catalog page, with no page or entry of their own",
    "papers": "the members live in research papers, books or standards documents",
    "filed-elsewhere": "Wikipedia has them, under a category the plan does not read",
    "wrong-source": "a source used is the wrong, partial or stale copy of the right authority",
    "region-language": "documented mostly in another country or language",
    "names-level": "named at another level than the source's own (codename, nickname, informal or player's wording)",
}


def main() -> None:
    d = json.loads((D / "checked.json").read_text())
    gaps = [(r["cid"], f"{r['model']}-{r['run']}", g) for r in d["runs"] for g in r["gaps"]]
    menu = "\n".join(f"- {k}: {v}" for k, v in CAUSES.items())

    def label(i: int) -> list[str]:
        part = gaps[i:i + 45]
        rows = "\n".join(f"{n}. [{c}] {g['kind']}: {g['why']}" for n, (c, _, g) in enumerate(part))

        def ok(x: object) -> list[str]:
            if not isinstance(x, list) or len(x) != len(part) or any(v not in CAUSES for v in x):
                raise ValueError(f"need a JSON list of exactly {len(part)} cause ids")
            return x
        return llm.call("sonnet", "Each line is a kind of answer a trivia answer list misses, and why its sources miss it. Give each "
                        f"its ONE main cause.\n{menu}\n\n{rows}\n\nReply with ONLY a JSON list of {len(part)} cause ids, in order.",
                        ok, log=D / "report.log")
    with cf.ThreadPoolExecutor(5) as ex:
        labels = [x for part in ex.map(label, range(0, len(gaps), 45)) for x in part]
    votes: dict[tuple[str, str], collections.Counter] = {}
    for (c, _, g), lab in zip(gaps, labels, strict=True):
        g["cause"] = lab
        for a in g["answers"]:
            votes.setdefault((c, misses.norm(a["name"])), collections.Counter())[lab] += 1
    tab = {k: {"confirmed": 0, "member": 0, "cats": set(), "kinds": 0} for k in CAUSES}
    for (c, k), v in votes.items():
        x = d["names"][c][k]
        if x.get("member") is True:
            t = tab[v.most_common(1)[0][0]]
            t["member"] += 1
            t["confirmed"] += bool(x["confirmed"])
            t["cats"].add(c)
    for g in gaps:
        tab[g[2]["cause"]]["kinds"] += 1
    out = {"table": {k: {**t, "cats": sorted(t["cats"])} for k, t in tab.items()},
           "gaps": [{"cid": c, "by": w, "kind": g["kind"], "why": g["why"], "cause": g["cause"], "sources": g["sources"],
                     "missing": g["missing"]} for c, w, g in gaps]}
    (D / "causes.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    for k, t in sorted(tab.items(), key=lambda kv: -kv[1]["confirmed"]):
        print(f"{k:16} confirmed {t['confirmed']:4} member {t['member']:4} categories {len(t['cats']):3} kinds {t['kinds']}")


if __name__ == "__main__":
    main()
