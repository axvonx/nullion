#!/usr/bin/env python3
"""Act on hybrids.py's report (GitHub #9): rule the hybrids, then make the card's exclusion test the property.

Usage: python3 -I scripts/bank/align-hybrids.py rows <hybrids dir> <run dir> <gaps run dir>
       python3 -I scripts/bank/align-hybrids.py rewrite <misaligned json> [--dry-run]
       python3 -I scripts/bank/align-hybrids.py check <misaligned json>

Owner, 2026-12-14: "(1) yes, (2) yes".
  (1) The largest sibling exclusions (PAIRS) turned away answers that are members by the category's own property
      (Publii: a static site generator AND a CMS). `rows` writes each hybrid as an align `misaligned` row, its clause
      the card's Out line that excludes the sibling, so align-misaligned.py rules it the way it ruled round 2 (two
      Sonnet calls, Opus on a split; alias / widen / subtitle / redirect) and writes the bank and the card.
      `rewrite` then has Sonnet rewrite each of those Out lines so it tests the property, not the label, with the
      rulings as its boundary (the old line's examples kept; the old text goes to a Rulings line for the veto).
      `check` asks a fresh Sonnet, reading only the finished card, to rule every hybrid in or out, and counts how
      often it reproduces the rulings: the card carrying the line, not the Rulings list, is what a judge reads.
  (2) network-protocol excludes well-known-port by label, but a port line names a protocol network-protocol lacks.
      `rows` writes each such line as an align `gap` row under its protocol's name (not the port number), for
      align-gaps.py's route (Sonnet: new / alias / no).
"""
import concurrent.futures
import datetime
import importlib.util
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

_s = importlib.util.spec_from_file_location("align", HERE / "align.py")
AL = importlib.util.module_from_spec(_s)  # pyright: ignore[reportArgumentType]
_s.loader.exec_module(AL)  # pyright: ignore[reportOptionalMemberAccess]

# (category, excluded sibling, the start of the card's Out line that excludes it). The ten largest pairs of the
# 2026-12-14 report, network-protocol's apart, plus the two named to the owner (cms, software-failure).
PAIRS = [
    ("microprocessor", "system-on-chip", "- Microcontrollers, single-board computers and SoC marketing names"),
    ("domain-specific-language", "programming-language", "- General-purpose languages:"),
    ("fuzzer", "penetration-testing-tool", "- Vulnerability scanners and web proxies"),
    ("storage-engine", "database", "- Whole database servers and products"),
    ("system-on-chip", "instruction-set-architecture", "- Bare CPU cores and ISAs"),
    ("system-on-chip", "microprocessor", "- Standalone CPUs, GPUs or memory"),
    ("linux-tracing-tool", "profiler", "- Pure profilers that sample or count"),
    ("mobile-operating-system", "windows-version", "- Desktop and laptop OSes"),
    ("x86-cpu-feature-flag", "x86-instruction", "- Individual instruction mnemonics"),
    ("documentation-generator", "static-site-generator", "- Generic static site generators"),
    ("cms", "static-site-generator", "- Static site generators (Jekyll, Hugo, Eleventy)"),
    ("software-failure", "it-outage", "- Service outages and IT outages"),
]
PORTS = ("network-protocol", "well-known-port")


def card_path(cid: str) -> pathlib.Path:
    return HERE / "scopes" / f"{cid}.md"


def out_line(cid: str, start: str) -> str:
    hits = [l for l in card_path(cid).read_text().splitlines() if l.startswith(start)]
    if len(hits) != 1:
        raise AssertionError(f"{cid}: {len(hits)} card lines start with {start!r}")
    return hits[0]


def prompt_of(cid: str) -> str:
    first = BE.bank_file(cid).read_text().splitlines()[0]
    return first.removeprefix("# ").strip()


def subtitle_of(cid: str) -> str:
    m = re.search(r"^subtitle: (.*)$", card_path(cid).read_text(), flags=re.M)
    return m[1].strip() if m else ""


def protocol_name(names: list[str]) -> str:
    """A port line's protocol: its longest name that is not the number or "port N" ("110 | POP3 | port 110 | Post
    Office Protocol" -> Post Office Protocol)."""
    words = [n for n in names if not re.fullmatch(r"(port )?\d+(/(tcp|udp))?", n.strip(), flags=re.I)]
    if not words:
        raise AssertionError(f"port line {names} has no protocol name")
    return max(words, key=len)


def rows(hyb: pathlib.Path, run: pathlib.Path, gaps: pathlib.Path) -> None:
    run.mkdir(parents=True, exist_ok=False)
    gaps.mkdir(parents=True, exist_ok=False)
    by_cat: dict[str, list[dict]] = {}
    for c, s, start in PAIRS:
        clause = out_line(c, start)
        found = json.loads((hyb / f"{c}.json").read_text())["hybrids"].get(s)
        if not found:
            raise AssertionError(f"{c} <- {s}: no hybrids in {hyb}")
        seen = {r["guess"] for r in by_cat.get(c, [])}
        by_cat.setdefault(c, []).extend(
            {"guess": g, "from": ["hybrids"], "class": "misaligned", "clause": clause[2:], "cost": 0, "sibling": s,
             "hybrid_why": why} for g, why in found.items() if g not in seen)
    for c, rs in by_cat.items():
        (run / f"{c}.json").write_text(json.dumps({"id": c, "prompt": prompt_of(c), "subtitle": subtitle_of(c),
                                                   "rows": rs}, indent=1, ensure_ascii=False) + "\n")
    c, s = PORTS
    lines = {e.name: e.names for _, e in BE.Bank(BE.bank_file(s)).tiered()}
    found = json.loads((hyb / f"{c}.json").read_text())["hybrids"][s]
    missing = [g for g in found if g not in lines]
    if missing:
        raise AssertionError(f"{s}: hybrids on no tiered line: {missing}")
    gs = [{"guess": protocol_name(lines[g]), "from": ["hybrids"], "class": "gap",
           "clause": f"{s} line {' | '.join(lines[g])}"} for g in found]
    (gaps / f"{c}.json").write_text(json.dumps({"id": c, "prompt": prompt_of(c), "subtitle": subtitle_of(c),
                                                "rows": gs}, indent=1, ensure_ascii=False) + "\n")
    print(f"{sum(map(len, by_cat.values()))} hybrid rows in {len(by_cat)} categories -> {run}; "
          f"{len(gs)} port gap rows -> {gaps}")


REWRITE = """A computing trivia game asks "{p}". Its definition card excludes another category by its label with this line:
  {line}
That label also turned away things that are BOTH: members by this category's own property as well as the other
category's. Two judges then ruled each of them:
IN (now answers here):
{inn}
OUT (stay out, with the judges' reason):
{out}
Rewrite the line so it tests the property, not the label: say what keeps a thing out (what it lacks or what it is
instead), so that the IN names plainly pass it and the OUT names plainly fail it. Keep every example the old line
gives, keep any pointer to the other category, and name one or two IN names as the exception if that helps. One line,
under 400 characters, the register of the old one, no leading "- ". Reply with ONLY a JSON object: {{"line": "<line>"}}"""


def examples(line: str) -> list[str]:
    """The names an Out line gives as examples: the items of its parenthesised lists and of the list after its colon."""
    found = []
    for part in re.findall(r"\(([^)]*)\)", line) + [line.split(":", 1)[1] if ":" in line else ""]:
        for x in re.split(r",|\bor\b|\band\b", part):
            lead = []  # the item's leading name-like words: "Jekyll are out unless ..." gives Jekyll
            for w in x.split(". ")[0].strip(" .;`\"()").split():
                if not re.search(r"[A-Z0-9]", w):
                    break
                lead.append(w.strip(".;`\"()"))
            if 1 <= len(lead) <= 3 and " ".join(lead) not in found:
                found.append(" ".join(lead))
    return found


def rulings(mis_path: pathlib.Path) -> dict[tuple[str, str], tuple[list[str], list[tuple[str, str]]]]:
    """(category, sibling) -> (IN names, [(OUT name, reason)]), from align-misaligned.py's json
    (design/align/misaligned-<run>.json) and its run's rows (design/align/<run>/, which name each row's sibling)."""
    mis = json.loads(mis_path.read_text())
    run = mis_path.parent / mis_path.stem.removeprefix("misaligned-")
    if not run.is_dir():
        raise AssertionError(f"{run}: the run align-misaligned.py read is not beside its report")
    out: dict[tuple[str, str], tuple[list[str], list[tuple[str, str]]]] = {}
    for c, s, _ in PAIRS:
        out[(c, s)] = ([], [])
    for c, rs in mis["rows"].items():
        run_rows = {r["guess"]: r for r in json.loads((run / f"{c}.json").read_text())["rows"]}
        for x in rs:
            s = run_rows[x["guess"]]["sibling"]
            final = x["votes"][-1] if len(x["votes"]) == 3 else x["votes"][0]
            if final[0] in ("alias", "widen"):  # a member, even where a mechanical check then dropped the name
                out[(c, s)][0].append(x["guess"])
            else:
                out[(c, s)][1].append((x["guess"], f"{x['outcome']}: {final[2]}"))
    return out


def rewrite(mis_path: pathlib.Path, dry: bool) -> None:
    today = datetime.date.today().isoformat()
    rule = rulings(mis_path)
    jobs = {}
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for c, s, start in PAIRS:
            line = out_line(c, start)
            inn, out = rule[(c, s)]
            keep = examples(line)

            def ok(o, keep=keep, line=line):
                if not (isinstance(o, dict) and isinstance(o.get("line"), str) and 20 <= len(o["line"]) <= 450):
                    raise ValueError('expected {"line": "<one line under 400 characters>"}')
                new = o["line"].strip().removeprefix("- ")
                lost = [k for k in keep if k.lower() not in new.lower()]
                if lost:
                    raise ValueError(f"keep every example the old line gives; missing: {lost}")
                if new == line[2:]:
                    raise ValueError("the line is unchanged: rewrite it to test the property")
                return new
            log = REPO / "scripts" / "bank" / "runs" / c / "logs" / f"align-hybrids-rewrite-{s}.log"
            log.parent.mkdir(parents=True, exist_ok=True)
            prompt = REWRITE.format(p=prompt_of(c), line=line[2:],
                                    inn="\n".join(f"- {n}" for n in inn) or "(none)",
                                    out="\n".join(f"- {n}: {why}" for n, why in out) or "(none)")
            jobs[(c, s)] = (line, ex.submit(llm.call, "sonnet", prompt, ok, log=log))
        new = {k: (line, f.result()) for k, (line, f) in jobs.items()}
    rep = ["# Out lines rewritten to test the property (GitHub #9)", "",
           f"`scripts/bank/align-hybrids.py rewrite` ({today}; owner, 2026-12-14: \"(1) yes\"). Each line excluded a "
           "sibling category by its label; Sonnet rewrote it from the rulings on its hybrids "
           f"(`{mis_path.relative_to(REPO)}`). **Veto any**: the old line comes back.", ""]
    for (c, s), (line, nl) in new.items():
        inn, out = rule[(c, s)]
        rep += [f"## {c} excludes {s}: {len(inn)} in, {len(out)} out", "", f"- was: {line[2:]}", f"- now: **{nl}**", ""]
        if not dry:
            f = card_path(c)
            t = f.read_text()
            if t.count(line + "\n") != 1:
                raise AssertionError(f"{c}: the Out line is not on the card exactly once")
            t = t.replace(line + "\n", f"- {nl}\n")
            ruling = (f"- {today} · the Out line on {s} tests the property, not the label (GitHub #9; was: "
                      f"\"{line[2:]}\") · by: align (Sonnet, from the hybrids' rulings) · owner may veto")
            m = re.search(r"^## Rulings\n(.*?)(?=\n## |\Z)", t, flags=re.S | re.M)
            t = (t[:m.end(1)].rstrip("\n") + "\n" + ruling + "\n" + t[m.end(1):]) if m else \
                t.rstrip("\n") + f"\n\n## Rulings\n{ruling}\n"
            f.write_text(t)
    path = mis_path.with_name(mis_path.stem + "-outlines.md")
    path.write_text("\n".join(rep))
    print(f"{len(new)} Out lines {'(dry run)' if dry else 'rewritten'}; report {path.relative_to(REPO)}")


CHECK = """A computing trivia game asks "{p}". Its definition card decides what counts:
---
{card}
---
For each name below, is it a member by this card? Reply with ONLY a JSON object mapping each name, exactly as
written, to "in" or "out".
{items}"""


def check(mis_path: pathlib.Path) -> None:
    rule = rulings(mis_path)
    by_cat: dict[str, dict[str, str]] = {}
    for (c, _), (inn, out) in rule.items():
        by_cat.setdefault(c, {}).update({n: "in" for n in inn} | {n: "out" for n, _ in out})
    jobs = {}
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for c, want in by_cat.items():
            card = AL.card_text(c, "")[0]
            card = re.sub(r"\n## Rulings\n.*?(?=\n## |\Z)", "\n", card, flags=re.S)  # the card's lines, not its list
            names = set(want)

            def ok(o, names=names):
                if not (isinstance(o, dict) and set(o) == names and set(o.values()) <= {"in", "out"}):
                    raise ValueError(f"map exactly these names to \"in\" or \"out\": {sorted(names)}")
                return o
            log = REPO / "scripts" / "bank" / "runs" / c / "logs" / "align-hybrids-check.log"
            jobs[c] = ex.submit(llm.call, "sonnet", CHECK.format(p=prompt_of(c), card=card, items="\n".join(
                f"- {json.dumps(n, ensure_ascii=False)}" for n in sorted(want))), ok, log=log)
        got = {c: f.result() for c, f in jobs.items()}
    rep = ["# Does the card carry the rulings? (GitHub #9)", "",
           "A fresh Sonnet read each finished card, its Rulings list removed, and ruled every hybrid in or out.", ""]
    total = agree = 0
    for c, want in sorted(by_cat.items()):
        miss = [f"{n} (ruled {w}, card reads {got[c][n]})" for n, w in sorted(want.items()) if got[c][n] != w]
        total += len(want)
        agree += len(want) - len(miss)
        rep += [f"## {c}: {len(want) - len(miss)} of {len(want)}", ""] + [f"- {m}" for m in miss] + [""]
    rep.insert(4, f"**{agree} of {total}** agree.\n")
    path = mis_path.with_name(mis_path.stem + "-check.md")
    path.write_text("\n".join(rep))
    print(f"{agree} of {total} agree; report {path.relative_to(REPO)}")


def main() -> None:
    a = sys.argv[1:]
    dry = "--dry-run" in a
    a = [x for x in a if x != "--dry-run"]
    if a[:1] == ["rows"] and len(a) == 4:
        rows(pathlib.Path(a[1]), pathlib.Path(a[2]), pathlib.Path(a[3]))
    elif a[:1] == ["rewrite"] and len(a) == 2:
        rewrite(pathlib.Path(a[1]).resolve(), dry)
    elif a[:1] == ["check"] and len(a) == 2:
        check(pathlib.Path(a[1]).resolve())
    else:
        raise SystemExit(__doc__)


if __name__ == "__main__":
    main()
