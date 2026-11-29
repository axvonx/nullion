#!/usr/bin/env python3
"""Source-first rebuild of "Name an x86 instruction" from the Intel SDM's own page structure. Stdlib only, no LLM.

Usage: python3 -I scripts/sources/x86_instruction.py [--dry-run]
Needs: python3 -I scripts/fetch-references.py x86-sdm x86-ext

Why: the pipeline harvested NASM's insns.dat with a regex that skipped its templated lines (85% matched), which were
most of the general-purpose instructions, and made the SSE and VEX encodings of one instruction two answers.

One answer per SDM instruction page (felixcloutier.com/x86's index, refs/x86-sdm-index.tsv):
  - name: the page's first mnemonic (MOVS); aliases: the page's other mnemonics (MOVSB, MOVSW, MOVSQ), and the VEX
    form of each (VADDPS on the ADDPS page) when uops.info lists it (refs/x86-extensions.tsv);
  - template pages expand to their real mnemonics: CMOVcc, Jcc and SETcc over the condition codes, FCMOVcc over its
    eight, LOOPcc, PREFETCHh;
  - an SGX or SMX leaf page (ENCLS[EADD]) is named by its leaf (EADD) with the bracketed form as an alias;
  - MOVSD and CMPSD stay their own SSE entries (scalar double), not aliases of the string pages.
The draft's existing lines are kept: every answer that maps to a page folds into it (tier: the shallowest of them;
confirmed if any was confirmed); an answer on no page (AMD-only: 3DNow!, FMA4, XOP, SVM, TBM) stays as it is; the Bit
Flip and Works on my machine lines are the owner's and stay untouched (their page is not repeated). New pages enter
as (auto) for score.py to tier. Refuses anything but a draft. Writes design/sources/x86-instruction.md.
"""
import collections
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

REFS = pathlib.Path("~/nullion-corpora/refs").expanduser()
CID = "x86-instruction"
CC = ["O", "NO", "B", "C", "NAE", "AE", "NB", "NC", "E", "Z", "NE", "NZ", "BE", "NA", "A", "NBE", "S", "NS", "P", "PE",
      "NP", "PO", "L", "NGE", "GE", "NL", "LE", "NG", "G", "NLE"]
EXPAND = {
    "CMOVcc": [f"CMOV{c}" for c in CC],
    "SETcc": [f"SET{c}" for c in CC],
    "Jcc": [f"J{c}" for c in CC] + ["JCXZ", "JECXZ", "JRCXZ"],
    "FCMOVcc": ["FCMOVB", "FCMOVE", "FCMOVBE", "FCMOVU", "FCMOVNB", "FCMOVNE", "FCMOVNBE", "FCMOVNU"],
    "LOOPcc": ["LOOPE", "LOOPNE", "LOOPZ", "LOOPNZ"],
    "PREFETCHh": ["PREFETCHT0", "PREFETCHT1", "PREFETCHT2", "PREFETCHNTA"],
    "INT n": ["INT"],
}
SSE_OWN = {"MOVSD", "CMPSD"}  # string pages list them, but each is also an SSE instruction with its own entry
ORDER = ["Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak", "Race condition", "Heisenbug", "Bit Flip"]
AUTO = re.compile(r"\s+\(auto\)$")
SUFFIX = re.compile(r"(?:[bwdq]{1,2}|s[sd]|p[sd]|[fi](?:32|64)x[248]|[fi]128|[bwdq]2[bwdq])")


def pages() -> list[list[str]]:
    rows = [l.split("\t") for l in (REFS / "x86-sdm-index.tsv").read_text().splitlines() if l.strip()]
    ext = {l.split("\t")[0] for l in (REFS / "x86-extensions.tsv").read_text().splitlines() if l.strip()}
    by: dict[str, list[str]] = collections.OrderedDict()
    for slug, mn, _ in rows:
        by.setdefault(slug, []).append(mn)
    out = []
    for slug, mns in by.items():
        first = slug.split(":")[0]
        mns = sorted(mns, key=lambda m: (m.lower() != first, mns.index(m)))
        names: list[str] = []
        for m in mns:
            leaf = re.fullmatch(r"(\w+)\[(\w+)\]", m)
            if leaf:
                names += [leaf.group(2), m]
            elif m in EXPAND:
                names += [m, *EXPAND[m]]
            elif not (m in SSE_OWN and len(mns) > 1):
                names.append(m)
        names += [f"V{n}" for n in list(names) if f"V{n.upper()}" in ext and not n.upper().startswith("V")]
        names = list(dict.fromkeys(n for n in names if n))
        if names:
            out.append(names)
    out += [[m, f"V{m}"] for m in sorted(SSE_OWN)]
    return out


def main() -> int:
    dry = "--dry-run" in sys.argv
    path = misses.bank_file(CID)
    b = pipeline.parse_bank(path)
    if b["status"] != "draft":
        raise SystemExit(f"{path}: status {b['status']}; this rebuild only rewrites a draft")
    lines = path.read_text().split("\n")
    head_end = next(i for i, l in enumerate(lines) if l.startswith("## "))
    header = lines[:head_end]
    old: list[dict] = []
    inbox: list[str] = []
    sec = None
    for l in lines[head_end:]:
        if l.startswith("## "):
            sec = l[3:].strip()
        elif l.startswith("- ") and sec == "Inbox":
            inbox.append(l)
        elif l.startswith("- ") and sec in ORDER:
            names = [n.strip() for n in AUTO.sub("", l[2:]).split(" | ")]
            old.append({"tier": sec, "auto": bool(AUTO.search(l)), "names": names, "line": l})
    pinned = [o for o in old if o["tier"] in ("Bit Flip", "Works on my machine")]
    pinned_keys = {misses.norm(n) for o in pinned for n in o["names"]}

    pg = pages()
    key_page = {}
    for i, names in enumerate(pg):
        for n in names:
            k = misses.norm(n)
            if k in key_page and key_page[k] != i:
                raise SystemExit(f"{n} is on two SDM pages ({pg[key_page[k]][0]}, {names[0]}): fix pages()")
            key_page[k] = i
    # Mnemonics an SDM page documents under one name: size and type suffixes (PMOVSXBW on PMOVSX, VPANDD on PAND,
    # VBROADCASTSS on VBROADCAST, VPOPCNTB on VPOPCNT), with or without the VEX V, and PCLMULQDQ's pseudo-ops.
    stems = sorted(((misses.norm(m), i) for i, names in enumerate(pg) for m in names if len(m) >= 4), key=lambda t: -len(t[0]))

    def page_of(name: str) -> int | None:
        k = misses.norm(name)
        if k in key_page:
            return key_page[k]
        if re.fullmatch(r"v?pclmul[hl]q[hl]qdq", k):
            return key_page.get("pclmulqdq")
        for c in (k, k[1:] if k.startswith("v") else None):
            if not c:
                continue
            for stem, i in stems:
                if c.startswith(stem) and SUFFIX.fullmatch(c[len(stem):]):
                    return i
        return None

    folded: dict[int, list[dict]] = collections.defaultdict(list)
    kept: list[dict] = []
    for o in old:
        if o in pinned:
            continue
        hit = {i for n in o["names"] if (i := page_of(n)) is not None}
        if len(hit) > 1:
            raise SystemExit(f"{o['line']!r} maps to several SDM pages: {[pg[i][0] for i in hit]}")
        if hit:
            folded[hit.pop()].append(o)
        else:
            kept.append(o)

    tiers: dict[str, list[str]] = {t: [] for t in ORDER}
    new_pages = 0
    for i, names in enumerate(pg):
        if {misses.norm(n) for n in names} & pinned_keys:
            continue  # the owner's pick: its own line stands
        olds = folded.get(i, [])
        extra = [n for o in olds for n in o["names"] if misses.norm(n) not in {misses.norm(x) for x in names}]
        body = " | ".join(dict.fromkeys(names + extra))
        if olds:
            t = min((o["tier"] for o in olds), key=ORDER.index)
            auto = all(o["auto"] for o in olds)
        else:
            t, auto, new_pages = "Heisenbug", True, new_pages + 1
        tiers[t].append(f"- {body}{' (auto)' if auto else ''}")
    for o in kept:
        tiers[o["tier"]].append(o["line"])
    for o in pinned:
        tiers[o["tier"]].append(o["line"])

    playable = {misses.norm(n) for t in tiers.values() for l in t for n in AUTO.sub("", l[2:]).split(" | ")}
    inbox = [l for l in inbox if not ({misses.norm(n) for n in re.sub(r"\s*\((?:auto|suggested: [a-z-]+)\)$", "", l[2:]).split(" | ")} & playable)]
    out = list(header)
    for t in ORDER:
        out += [f"## {t}", *tiers[t], ""]
    out += ["## Inbox", *inbox, ""]
    report = [f"# x86-instruction rebuilt from the Intel SDM's pages", "",
              f"{len(pg)} SDM pages; {sum(len(v) for v in folded.values())} old answers folded into {len(folded)} pages; "
              f"{new_pages} pages new to the bank; {len(kept)} old answers on no SDM page kept as they were "
              f"(AMD-only and others): {', '.join(o['names'][0] for o in kept)}.", ""]
    report += ["## Folds (old answers that became one entry)", ""]
    report += [f"- {pg[i][0]}: {' + '.join(o['names'][0] for o in os)}" for i, os in folded.items() if len(os) > 1]
    print(report[2])
    if not dry:
        path.write_text("\n".join(out).rstrip("\n") + "\n")
        (REPO / "design" / "sources").mkdir(parents=True, exist_ok=True)
        (REPO / "design" / "sources" / "x86-instruction.md").write_text("\n".join(report) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
