#!/usr/bin/env python3
"""Merge filtered mining batches for one category, ready for score-candidates.py.

Usage: python3 -I scripts/merge-mined.py <tag> <out-candidates.json> <batch-prefix> [<batch-prefix> ...]
Each batch prefix P has P-candidates.json ({tag: [{name, aliases, judge, ...}]}) and P-aliases.json
({existing answer: [aliases]}) written by a filter agent.

- Candidates are deduplicated across batches by a loose key (case, spaces, hyphens, underscores ignored).
  Aliases are unioned, and the judge tier is the shallowest one any batch gave (a disagreement is printed).
- Candidates whose name or alias is already in the bank file are dropped. Their new spellings become alias
  additions instead.
- Alias additions are applied to the bank file's existing lines. This is a curated edit: it only appends
  aliases to an answer's own line and never moves or deletes anything.
"""
import json
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]  (the one way to edit a bank file)
LADDER = ["off-by-one", "npe", "leak", "race", "heisenbug"]
SUGGESTED = re.compile(r"\s+\(suggested: [a-z-]+\)$")
AUTO = re.compile(r"\s+\(auto\)$")
_TITLE = re.compile(r"^(.+?) \(([^()]+)\)$")


class _Paren:
    """Matches "Name (disambiguator)", a Wikipedia title. Not a number or anything dated ("Cloudflare outage (2019)",
    "Mac Pro (Late 2013)": the date is the name) and not an acronym, all capitals ("Xerox Network Systems (XNS)", "Bar (C++)"): those brackets
    are part of what players type. A capitalised word is a disambiguator ("Yarn (Hadoop)", "EDT (Univac)")."""

    @staticmethod
    def match(n: str):
        m = _TITLE.match(n)
        if m and not re.fullmatch(r"\d+s?|[A-Z][A-Z0-9./+&-]{0,11}", m.group(2)) and not re.search(r"\b\d{4}s?\b", m.group(2)):
            return m
        return None


def expansion(m) -> list[str]:
    """The bracket when it spells out the bare acronym ("CTF (Common Trace Format)"): an alias players type too."""
    bare, words = m.group(1).strip(), re.split(r"[\s-]+", m.group(2).strip())
    letters = re.sub(r"[^A-Za-z]", "", bare)
    return [m.group(2).strip()] if len(words) >= 2 and letters and "".join(w[0] for w in words if w).lower() == letters.lower() else []


PAREN = _Paren()


def key(s: str) -> str:
    return re.sub(r"[\s_\-]+", "", s.lower())


def main() -> None:
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    tag, out, prefixes = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3:]
    hits = [h for h in (REPO / "bank").glob(f"*/{tag}.md") if h.parent.name != "reports"]
    if len(hits) != 1:
        raise RuntimeError(f"{tag}: expected one bank file, found {len(hits)}")
    path = hits[0]
    lines = path.read_text().split("\n")

    # Loose key of every tiered name/alias -> its line. Inbox lines are not answers yet: a candidate that
    # matches one stays a candidate (the scorer drops the Inbox line once it is scored).
    line_of: dict[str, int] = {}
    line_names: list[str] = []  # tiered names as written (line_of only keeps loose keys)
    section = None
    for i, l in enumerate(lines):
        if l.startswith("## "):
            section = l[3:].strip()
        elif l.startswith("- ") and section != "Inbox":
            for n in AUTO.sub("", l[2:].strip()).split(" | "):
                line_of[key(n)] = i
                line_names.append(n)

    merged: dict[str, dict] = {}
    alias_adds: dict[int, list[str]] = {}

    def add_alias(i: int, a: str) -> None:
        if key(a) in line_of:
            return
        alias_adds.setdefault(i, []).append(a)
        line_of[key(a)] = i

    # Wikipedia titles carry a disambiguator nobody types ("Janus (concurrent constraint programming language)"):
    # the answer is the bare name, the title stays as an alias. When the bare name is already an answer, or two
    # candidates share it (two Janus languages), the full title is kept and the candidate goes to the Inbox
    # (confidence low, sticky) for the owner to name.
    batches = {}
    for p in prefixes:
        cands = json.loads(pathlib.Path(f"{p}-candidates.json").read_text()).get(tag)
        if cands is None:
            raise RuntimeError(f"{p}-candidates.json has no {tag!r} key")
        batches[p] = cands
    titles: dict[str, set[str]] = {}
    for cands in batches.values():
        for c in cands:
            # One thing per candidate: its titled form (its name, or for "Echo" | "Echo (communications protocol)"
            # an alias) under the bare key; a plain candidate with no titled form counts as itself ("Swift" vs
            # "Swift (parallel scripting language)" are two things).
            def bare_of(n: str) -> str:
                mt = _TITLE.match(n)  # any title shape: "E (1970s text editor)" holds "E" against "E (PC DOS)"
                return key(mt.group(1) if mt else n)
            bare = bare_of(c["name"])
            titled = next((n for n in [c["name"], *c.get("aliases", [])] if PAREN.match(n) and bare_of(n) == bare), None)
            titles.setdefault(bare, set()).add(key(titled or c["name"]))
    to_inbox: set[str] = set()
    titled_lines = {key(mt.group(1)) for n in list(line_names) if (mt := _TITLE.match(n))}

    for p in prefixes:
        cands = batches[p]
        for c in cands:
            if (mt := PAREN.match(c["name"])):
                bare = mt.group(1).strip()
                if key(bare) in line_of or key(bare) in titled_lines or len(titles[key(bare)]) > 1:
                    to_inbox.add(key(c["name"]))
                    print(f"note: {c['name']!r}: its bare name {bare!r} is taken; kept whole and sent to the Inbox")
                else:
                    c = {**c, "name": bare, "aliases": [c["name"], *expansion(mt), *c.get("aliases", [])]}
            if c.get("judge") not in LADDER:
                raise RuntimeError(f"{p}: {c.get('name')!r} has judge {c.get('judge')!r}")
            names = [c["name"], *c.get("aliases", [])]
            existing = next((line_of[key(n)] for n in names if key(n) in line_of), None)
            if existing is not None:
                for n in names:
                    add_alias(existing, n)
                continue
            m = next((merged[key(n)] for n in names if key(n) in merged), None)
            if m is None:
                m = {"name": c["name"], "aliases": [], "judge": c["judge"]}
                if c.get("confidence") == "low":
                    m["confidence"] = "low"
                merged[key(c["name"])] = m
            elif c.get("confidence") != "low" and m.get("confidence") == "low":
                m.pop("confidence")  # another batch was sure about it
            if m["judge"] != c["judge"]:
                print(f"note: {m['name']}: batches disagree ({m['judge']} vs {c['judge']}); keeping the shallower")
                m["judge"] = min(m["judge"], c["judge"], key=LADDER.index)
            for n in names:
                if key(n) != key(m["name"]) and key(n) not in {key(a) for a in m["aliases"]}:
                    m["aliases"].append(n)
                merged[key(n)] = m
        aliases = json.loads(pathlib.Path(f"{p}-aliases.json").read_text())
        for name, als in aliases.items():
            i = line_of.get(key(name))
            if i is None:
                print(f"note: {p}: alias target {name!r} is not in the bank file; skipped")
                continue
            for a in als:
                add_alias(i, a)

    for k in to_inbox:
        if k in merged:  # not when it matched an existing line (then it only added an alias)
            merged[k]["confidence"] = "low"

    # New spellings of existing answers, through bankedit (aliases are the one edit allowed on a confirmed line; the
    # owner's Bit Flip and Works on my machine picks are not added to: those spellings are reported instead).
    bank = BE.Bank(path, "\n".join(lines))
    owner_lines = {e.name for s, e in bank.tiered() if s in BE.OWNER}
    for i, als in alias_adds.items():
        name = AUTO.sub("", lines[i][2:].strip()).split(" | ")[0].strip()
        if name in owner_lines:
            print(f"note: {', '.join(als)}: spellings of the owner's pick {name!r}; not added (add by hand if right)")
            continue
        bank.add_aliases(name, als)
    if bank.render() != bank.text:
        BE.write(path, bank.text, bank.render(), index=False)  # the merge stage rebuilds the index after
    unique = list({id(m): m for m in merged.values()}.values())
    out.write_text(json.dumps({tag: unique}, indent=1, ensure_ascii=False) + "\n")
    print(f"{tag}: {len(unique)} new candidates -> {out}; {sum(map(len, alias_adds.values()))} aliases added to {path.relative_to(REPO)}")


if __name__ == "__main__":
    main()
