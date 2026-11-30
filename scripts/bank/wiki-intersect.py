#!/usr/bin/env python3
"""People categories Wikipedia does not hold directly: identity categories intersected with computing categories.

  python3 -I scripts/bank/wiki-intersect.py [<id>...]      (no ids: every entry of SETS)

Writes ~/nullion-corpora/refs/derived/<id>.txt, one article title per line, sorted, for a plan's `extract` source
({"tree": "refs", "file": "derived/<id>.txt", "regex": "^(.+)$"}). Membership is the local index's (wikilocal.members:
a category's own articles and its direct subcategories'), so it is exactly "as Wikipedia classifies them", which is
what these categories' Accepts lines promise. The owner vets people categories more than any other bank.
`direct` categories are taken whole (they already mean "this identity, in computing"); `identity` ones only where
the person is also in a COMPUTING category. A run prints each list's size; an empty one raises.
"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import wikilocal as W  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = pathlib.Path("~/nullion-corpora/refs/derived").expanduser()
COMPUTING = ["Computer scientists", "American computer scientists", "Women computer scientists",
             "American women computer scientists", "Software engineers", "American software engineers",
             "Computer programmers", "American computer programmers", "Internet pioneers", "Computer hardware engineers",
             "Artificial intelligence researchers", "Turing Award laureates", "Video game programmers", "Cryptographers",
             "Theoretical computer scientists", "Computer science educators", "Programming language designers",
             "Computer engineers", "American computer engineers", "Free software programmers",
             "Computer security specialists", "Human–computer interaction researchers", "Unix people",
             "American technology company founders", "Women in computing", "Linux kernel programmers", "Human computers",
             "Video game designers"] + [
    f"{n} computer scientists" for n in (  # national categories: the general ones above are US-heavy (Alan Turing is
        "British", "English", "Scottish", "Welsh", "Irish", "Canadian", "Australian", "New Zealand", "German",  # only
        "French", "Dutch", "Belgian", "Swiss", "Austrian", "Italian", "Spanish", "Portuguese", "Swedish",  # here)
        "Norwegian", "Danish", "Finnish", "Polish", "Czech", "Russian", "Ukrainian", "Israeli", "Indian", "Chinese",
        "Taiwanese", "Japanese", "South Korean", "Singaporean", "Brazilian", "Mexican", "Argentine", "Greek",
        "Turkish", "Iranian", "Pakistani", "South African", "Nigerian", "Hungarian", "Romanian")]
SETS = {
    "black-computing-pioneer": {
        "direct": ["African-American computer scientists"],
        "identity": ["African-American engineers", "African-American inventors", "African-American scientists",
                     "Black British scientists"]},
    "aapi-computing-pioneer": {
        "direct": [],
        "identity": [f"American people of {d} descent" for d in ("Chinese", "Indian", "Japanese", "Korean", "Vietnamese",
                                                                  "Filipino", "Taiwanese", "Pakistani", "Bangladeshi",
                                                                  "Thai", "Hong Kong")] + ["Native Hawaiian people"]},
    "hispanic-latino-computing-pioneer": {
        "direct": ["Mexican computer scientists", "Argentine computer scientists", "Chilean computer scientists",
                   "Spanish computer scientists"],
        "identity": ["Hispanic and Latino American scientists"] + [f"American people of {d} descent" for d in
                     ("Mexican", "Puerto Rican", "Cuban", "Colombian", "Dominican Republic", "Venezuelan", "Argentine",
                      "Spanish", "Salvadoran", "Guatemalan", "Peruvian", "Chilean")]},
    "lgbtq-person-in-computing": {
        "direct": [],
        "identity": ["LGBTQ scientists", "Gay scientists", "Lesbian scientists", "Transgender scientists",
                     "Bisexual scientists", "LGBTQ businesspeople"]},
}


def members(cats: list[str]) -> set[str]:
    out: set[str] = set()
    for c in cats:
        out |= set(W.members("Category:" + c)[0])
    return out


def build(cid: str) -> list[str]:
    spec = SETS[cid]
    names = members(spec["direct"]) | (members(spec["identity"]) & members(COMPUTING))
    if not names:
        raise SystemExit(f"{cid}: the intersection is empty: check the category names in SETS")
    return sorted(names)


def main() -> None:
    ids = sys.argv[1:] or list(SETS)
    OUT.mkdir(parents=True, exist_ok=True)
    for cid in ids:
        if cid not in SETS:
            raise SystemExit(f"{cid}: not in SETS (one of {', '.join(SETS)})")
        names = build(cid)
        (OUT / f"{cid}.txt").write_text("\n".join(names) + "\n")
        print(f"{cid}: {len(names)} people -> {OUT / (cid + '.txt')}")


if __name__ == "__main__":
    main()
