#!/usr/bin/env python3
"""Write each card's `source kinds:` line: the kinds of source its answers are promised to come from (GitHub #8).

  python3 -I scripts/bank/source-kinds.py <id>... | --approved [--dry-run]

Owner, 2026-12-14 ("(2) agreed"): a card states the kinds it promises in one explicit line, a source's kind comes from
its plan type (pipeline.PLAN_TYPE_KINDS), and the check reports gaps instead of blocking. Reading the promise out of the
card's prose with a regex was tried and reverted (2f0c7a61, review: it missed about 35 cards and matched "paper tape").

Sonnet reads the cards 8 at a time and names, per card, each promise: answers that are members even though only press,
papers, datasheets or commercial-product sources document them ("prototypes documented in papers or press" is one
promise met by either). A mention that also offers code, docs, standards or Wikipedia promises nothing beyond them.
Every promise carries a verbatim quote from the card (read without its old line): at least three words, outside Out
and Examples, naming a word of its kind; anything else fails the batch (retried once, then the run stops loudly).
Writes each batch's cards as it is judged: the line goes after `subtitle:` (or `id:`), replacing an old one; a card with
no promise loses any old line. `source kinds: none` is the owner's veto: that card is not asked again.
Report: design/source-kinds/README.md (each card's promises, quotes, and which no plan source reads).
"""
import json
import pathlib
import re
import sys
from datetime import date

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]

CHUNK = 8
OUT = P.REPO / "design" / "source-kinds"

PROMPT = """You read category cards for nullion, a computing-trivia game. Each card defines which answers count for one
prompt. For each card, list its PROMISES of where answers are documented, using only these kinds of source:
- "press": news, tech press, blogs (one-offs, stunts, leaks, codenames known only from reporting)
- "papers": research papers or academic literature (designs or algorithms known only from a paper)
- "datasheets": vendor datasheets or hardware reference manuals (parts known only from a datasheet)
- "commercial": commercial or proprietary products known only from vendor sites or product listings (no Wikipedia
  article, no open-source package); a card that merely admits commercial products alongside open ones does not promise
  this
A promise is a statement that such answers COUNT as members. Not a promise: a mention that also offers ordinary sources
(code, docs, manuals, standards, RFCs, textbooks, Wikipedia), since any harvest reads those ("named in a codebase, its
docs or a paper" promises nothing); an Out line or an exclusion; a word used in another sense ("paper tape", "Press F").
Alternatives in one statement are one promise ("documented in papers or press" -> ["papers", "press"]).
For each promise give "quote": an exact substring of the card of at least three words (copy it character for
character) that makes it, taken from the paragraph, Sub-kinds or In, never from Out or Examples.

Cards:
{cards}

Reply with only JSON: {{"cards": [{{"id": "<id>", "promises": [{{"kinds": ["papers", "press"], "quote": "<exact text>"}}]}}, ...]}}
with one entry per card, "promises": [] when it makes none."""


# A quote must name its kind: "press" inside "compression" or a bare "y" made no promise (review, 2026-12-14).
KIND_WORDS = {
    "press": r"press|news|journalis\w*|articles?|reports?|reporting|blogs?|posts?|media|leaks?|announc\w*",
    "papers": r"papers?|literature|research|thesis|academic|journals?|published|proposed|publications?|talks?",
    "datasheets": r"datasheets?|manuals?|vendor|documentation|documents|reference",
    "commercial": r"commercial|proprietary|vendors?|enterprise|closed|in-house|internal|studio|paid|shareware|freeware",
}


def quotable(card: str) -> str:
    """The parts of a card a promise may be quoted from: no `source kinds:` line, no Out or Examples section."""
    t = P.strip_source_kinds(card)
    return re.sub(r"^## (?:Out|Examples)\b.*?(?=^## |\Z)", "", t, flags=re.M | re.S)


def check_quote(cid: str, card: str, kinds: list[str], q) -> None:
    if not (isinstance(q, str) and len(q.split()) >= 3):
        raise ValueError(f"{cid}: quote {q!r} must be at least three words of the card")
    if " ".join(q.split()) not in " ".join(quotable(card).split()):
        raise ValueError(f"{cid}: quote {q!r} is not in the card's paragraph, Sub-kinds or In (copy it exactly)")
    if not re.search(rf"\b(?:{'|'.join(KIND_WORDS[k] for k in kinds)})\b", q, re.I):
        raise ValueError(f"{cid}: quote {q!r} names no source of kind {kinds}: quote the words that make the promise")


def judge(cids: list[str], log: pathlib.Path) -> dict[str, list[dict]]:
    texts = {c: P.strip_source_kinds(P.scope_text(c) or "") for c in cids}
    cards = "\n\n".join(f"=== {c} ===\n{t}" for c, t in texts.items())

    def check(d):
        got = {str(x.get("id")): x for x in (d.get("cards") if isinstance(d, dict) else None) or [] if isinstance(x, dict)}
        if set(got) != set(cids):
            raise ValueError(f"cards must be exactly {cids}, got {sorted(map(str, got))}")
        out = {}
        for c, x in got.items():
            ps = x.get("promises")
            if not isinstance(ps, list):
                raise ValueError(f"{c}: promises must be a list")
            for p in ps:
                ks = p.get("kinds") if isinstance(p, dict) else None
                if not (isinstance(ks, list) and ks and all(k in P.SOURCE_KINDS for k in ks)):
                    raise ValueError(f"{c}: kinds must be a non-empty list of {P.SOURCE_KINDS}, got {ks!r}")
                check_quote(c, texts[c], ks, p.get("quote"))
            out[c] = ps
        return out

    return llm.call("sonnet", PROMPT.format(cards=cards), check, log=log)


def line_for(promises: list[dict]) -> str | None:
    groups: list[str] = []
    for p in promises:
        g = " or ".join(sorted(set(p["kinds"])))
        if g not in groups:
            groups.append(g)
    return "source kinds: " + "; ".join(groups) if groups else None


def vetoed(cid: str) -> bool:
    return P.SOURCE_KINDS_VETOED in (P.scope_text(cid) or "").splitlines()


def write_card(cid: str, line: str | None) -> bool:
    """The card with its `source kinds:` line set (after subtitle:, else id:) or removed. Returns whether it changed."""
    if vetoed(cid):
        raise ValueError(f"{cid}: the owner vetoed its source kinds (`{P.SOURCE_KINDS_VETOED}`); never write over it")
    f = P.SCOPES / f"{cid}.md"
    t = f.read_text()
    new = P.strip_source_kinds(t)
    if line:
        anchor = "subtitle" if re.search(r"^subtitle: ", new, re.M) else "id"
        new, n = re.subn(rf"^({anchor}: .*)$", lambda m: f"{m[1]}\n{line}", new, count=1, flags=re.M)
        if n != 1:
            raise ValueError(f"{cid}: the card has no `id:` line to put `{line}` after")
    got = P.SOURCE_KINDS_LINE.findall(new)
    if got != ([line[len("source kinds: "):]] if line else []):
        raise AssertionError(f"{cid}: writing {line!r} left {got}")
    P.scope_source_kinds(new)  # the written line must parse
    if new != t:
        f.write_text(new)
    return new != t


def main() -> None:
    dry = "--dry-run" in sys.argv
    if "--approved" in sys.argv:
        cids = [c for c, p in P.bank_files().items() if P.parse_bank(p)["status"] == "approved" and P.scope_text(c)]
        skipped = [c for c in cids if vetoed(c)]
        cids = [c for c in cids if c not in skipped]
        if skipped:
            print(f"skipping {len(skipped)} vetoed cards: {', '.join(skipped)}")
    else:
        cids = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not cids:
        raise SystemExit(__doc__)
    missing = [c for c in cids if P.scope_text(c) is None]
    if missing:
        raise SystemExit(f"no card for {missing}")
    OUT.mkdir(parents=True, exist_ok=True)
    log = OUT / "source-kinds.llm.log"
    if any(vetoed(c) for c in cids):
        raise SystemExit(f"vetoed (`{P.SOURCE_KINDS_VETOED}`): {[c for c in cids if vetoed(c)]}")
    found: dict[str, list[dict]] = {}
    changed: list[str] = []
    for k in range(0, len(cids), CHUNK):  # each batch's cards are written as it is judged: a later failure keeps them
        got = judge(cids[k:k + CHUNK], log)
        found |= got
        changed += [c for c in sorted(got) if not dry and write_card(c, line_for(got[c]))]
        print(f"{min(k + CHUNK, len(cids))}/{len(cids)} cards read", flush=True)
    rows = []
    for c in sorted(found):
        if not found[c]:
            continue
        line = line_for(found[c])
        assert line is not None  # found[c] is non-empty
        plan_f = P.PLANS / f"{c}.json"
        gaps = P.source_kind_gaps(f"{line}\n", json.loads(plan_f.read_text())) if plan_f.exists() else ["(no plan)"]
        rows.append(f"| {c} | {line[len('source kinds: '):]} | "
                    + " · ".join(f"“{p['quote']}”" for p in found[c]) + f" | {'; '.join(gaps) or 'none'} |")
    (OUT / "README.md").write_text("\n".join([
        f"# Source kinds the cards promise ({date.today().isoformat()})", "",
        "scripts/bank/source-kinds.py (GitHub #8). Each row is a card whose answers include ones documented only in "
        "press, papers, datasheets or commercial-product sources, with the card's own words. **Unread by any plan** "
        "is every promise no plan source reads (a source's kind comes from its plan type; none reads these kinds yet), "
        "so answers only those sources document can't be harvested. Veto a row by changing the card's line to "
        f"`{P.SOURCE_KINDS_VETOED}`: reruns skip that card.", "",
        f"{len(rows)} of {len(found)} cards promise a kind{' (dry run: no card written)' if dry else f'; {len(changed)} cards changed'}.", "",
        "| card | promises | in its words | unread by any plan |", "|---|---|---|---|", *rows, ""]))
    print(f"{len(rows)} of {len(found)} cards promise a kind; report: {(OUT / 'README.md').relative_to(P.REPO)}")


if __name__ == "__main__":
    main()
