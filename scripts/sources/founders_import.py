#!/usr/bin/env python3
"""Put the founders in directories/ (YC, unicorns, Launch HN, Wikipedia) into bank/…/tech-business-person.md. No LLM.

  python3 -I scripts/sources/founders_import.py [--dry-run]

Membership needs no judge: the directory gives each person a founder's title, and the scope card takes every founder of
a company that sold itself as a technology company (owner, 2026-12-30). Left out, and counted: nonprofits (YC's own
flag: not companies) and names of one word (they do not pick out a person).

Tier: Heisenbug, or Race condition for a founder of a unicorn, or of a company YC lists as a top company or as public. A name made of
a common first name and a common surname (Alex Lee, David Li) is a Null pointer exception whoever has it: rarer means
harder to reproduce, and those are hit by guessing (8% of made-up common names, 2026-12-30). Someone
with a Wikipedia article is tiered by fame() instead. A person already in the bank keeps the line and tier they have.

A name in brackets or quotes ("Tony (Shi) Li") is a second first name: "Tony Li", also "Shi Li". Common short forms are
aliases (William Bryk also answers to Will Bryk), except where the short form is another person in the category.
bank/search gets "<name> <company> founder". New lines are (auto). Rerun after a fetch: only new people are added.
"""
import collections
import json
import pathlib
import re
import sys
import unicodedata
import urllib.parse

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import bankedit as BE  # noqa: E402
import yc_founders as YC  # noqa: E402

CID = "tech-business-person"
UNICORNS = HERE / "directories" / "unicorn-founders.tsv"
# Launch HN posts of YC companies its directory no longer lists. By hand: the posts mostly give first names, and of the
# 51 whose company the directory did not match (1,169 launches read, 2026-12-30) nearly all were renames or products.
LAUNCH_HN = HERE / "directories" / "launch-hn.tsv"
# Everyone in Wikipedia's technology founder and chief executive categories (all nationalities) and in Wikidata's
# "founded by" and "chief executive" facts for technology industries, read by Sonnet against the scope card
# (2026-12-30): accept or reject with its reason, and the number of Wikipedias with an article. Change a verdict here.
# "listed": the directories have this person already (checked to be the same one); "namesake": someone else.
WIKIPEDIA = HERE / "directories" / "wikipedia-people.tsv"
BUSINESS = re.compile(r"business|entrepreneur|founder|executive|CEO|industrialist|software|comput|engineer|programmer|"
                      r"internet|technolog|inventor|developer|scientist|investor|magnate|cryptograph|hacker", re.I)
SHORT = """alexander:alex|andrew:andy,drew|anthony:tony|benjamin:ben|catherine:cathy,kate|charles:charlie,chuck|
christopher:chris|christine:chris|daniel:dan,danny|david:dave|deborah:deb|donald:don|douglas:doug|edward:ed,eddie|
elizabeth:liz,beth|frederick:fred|gabriel:gabe|geoffrey:geoff|gregory:greg|jacob:jake|james:jim,jimmy|jeffrey:jeff|
jennifer:jen,jenny|jessica:jess|jonathan:jon|joseph:joe|joshua:josh|katherine:kate,katie|kathryn:kate,katie|
kenneth:ken|lawrence:larry|leonard:len|matthew:matt|maxwell:max|michael:mike|mitchell:mitch|nathan:nate|
nathaniel:nate|nicholas:nick|nicolas:nick|patrick:pat|peter:pete|philip:phil|phillip:phil|raymond:ray|
rebecca:becca,becky|richard:rich,rick,dick|robert:rob,bob|ronald:ron|samuel:sam|samantha:sam|stephen:steve|
steven:steve|susan:sue|theodore:ted,theo|thomas:tom|timothy:tim|victoria:vicky|vincent:vince|william:will,bill|
zachary:zach,zack"""
FORMS: dict[str, set[str]] = collections.defaultdict(set)
for _row in SHORT.replace("\n", "").split("|"):
    _full, _shorts = _row.split(":")
    for _s in _shorts.split(","):
        FORMS[_full].add(_s)
for _full, _shorts in list(FORMS.items()):  # back to the long form only where there is one: Sam is Samuel or Samantha
    for _s in _shorts:
        if sum(_s in x for x in list(FORMS.values())) == 1:
            FORMS[_s].add(_full)
# A name is easy to hit by chance when this many founders share its first name and this many its surname.
COMMON_FIRST, COMMON_LAST = 15, 10
PARTICLES = {"de", "la", "del", "van", "der", "den", "von", "da", "dos", "di", "du", "le", "bin", "al", "ten", "ter", "los", "las", "el", "y", "e", "of", "das", "do", "ibn"}
CREDENTIAL = re.compile(r",\s*(Ph\.?D|M\.?D|MBA|MPH|JD|CISSP|PCIP|CRISC|CISM|CFA|PE|Esq|Jr|Sr)\b.*$", re.I)


def clean(raw: str) -> tuple[str, list[str]]:
    """A directory name -> (name, second names). Symbols, credentials and "(CEO, Vault12)" notes go."""
    raw = "".join(c for c in raw if unicodedata.category(c) != "Cf" or c == "\u200d")  # invisible marks
    s = CREDENTIAL.sub("", raw.replace("`", "'").replace("’", "'"))
    s = "".join(c for c in s if c.isalpha() or c in " .'-()\"“”," or BE.game_key(c))
    s = re.sub(r"[\U0001f000-\U0001ffff\u2600-\u27bf\u200d\ufe0f|]", "", s)
    seconds = [a or b for a, b in re.findall(r"\(([^()]*)\)|[\"“]([^\"“”]*)[\"”]", s)]
    s = " ".join(re.sub(r"\([^()]*\)|[\"“][^\"“”]*[\"”]", " ", s).split()).strip(" .,-")
    s = re.sub(r" - ", "-", s.split(",")[0])  # "Benjamin Yang, Director of product development"
    s = " ".join(w[:1].upper() + w[1:] if w == w.lower() and w not in PARTICLES else w for w in s.split())
    words = s.split()
    also = []
    for x in seconds:
        x = x.strip()  # "(né Smith)" is two words: a surname, never a second first name
        if len(words) >= 2 and re.fullmatch(r"[^\W\d_][\w'-]+", x):
            # After the surname it is another surname ("Florian Stappenbeck (Bauer)"), unless it is initials ("(AJ)").
            last = raw.rstrip().endswith(")") and not (x.isupper() and len(x) <= 3)
            also.append(f"{words[0]} {x}" if last else f"{x} {words[-1]}")
    return s, also


def people(rows: list[dict], nonprofit: set[str]) -> tuple[dict[str, dict], collections.Counter]:
    """game key -> {name, also, companies, top}; and what was left out."""
    out: dict[str, dict] = {}
    left: collections.Counter = collections.Counter()
    for r in rows:
        if r["slug"] in nonprofit:
            left["nonprofit"] += 1
            continue
        name, also = clean(r["name"])
        if len(name.split()) < 2:
            left["one word"] += 1
            continue
        if name == name.lower() or (name == name.upper() and len(name) > 6):
            name = name.title()
        p = out.setdefault(BE.game_key(name), {"name": name, "also": [], "companies": [], "top": False})
        p["also"] += also
        if r["company"] not in p["companies"]:
            p["companies"].append(r["company"])
        p["top"] |= r["top"] == "1" or r["status"] == "Public"
    return out, left


def wikipedia() -> list[dict]:
    head, *lines = WIKIPEDIA.read_text().splitlines()
    rows = [{**dict(zip(head.split("\t"), x.split("\t"), strict=True)), "name": re.sub(r" \([^()]*\)$", "", x.split("\t")[0])}
            for x in lines]
    return sorted(rows, key=lambda r: (r["verdict"] == "accept", int(r["sitelinks"])))  # of two namesakes, the better known


def fame(sitelinks: int, description: str) -> str:
    """The tier of a person with an article, by how many Wikipedias have one. The cuts sit between the medians of the
    answers tiered before (87, 23, 19, 8, 4 from Off-by-one down, 2026-12-30). Never Off-by-one: the obvious names were
    in already. Someone known for something else (MC Hammer) is a deep cut here, however famous."""
    if sitelinks >= 6 and description and not BUSINESS.search(description):
        return "Race condition"
    return next((t for cut, t in ((21, "Null pointer exception"), (12, "Memory leak"), (6, "Race condition")) if sitelinks >= cut),
                "Heisenbug")


def tier(p: dict, firsts: collections.Counter, lasts: collections.Counter) -> str:
    w = p["name"].lower().split()
    known = fame(*p["fame"]) if "fame" in p else "Heisenbug"
    if known in ("Null pointer exception", "Memory leak"):
        return known
    if len(w) == 2 and firsts[w[0]] >= COMMON_FIRST and lasts[w[1]] >= COMMON_LAST:
        return "Null pointer exception"
    return "Race condition" if p["top"] else known


def main(dry: bool) -> None:
    nonprofit = {c["slug"] for c in json.loads(YC.get(YC.LIST)) if c.get("nonprofit")}
    found, left = people(YC.read() + YC.read(UNICORNS) + YC.read(LAUNCH_HN), nonprofit)
    wiki = wikipedia()
    for w in wiki:
        k = BE.game_key(w["name"])
        if w["verdict"] == "accept" and k not in found:
            found[k] = {"name": w["name"], "also": [], "companies": [w["company"]], "top": False}
        elif w["verdict"] == "accept" and w["company"] and w["company"] not in found[k]["companies"]:
            found[k]["companies"].insert(0, w["company"])  # the namesake with an article is the one players mean
        if w["verdict"] in ("accept", "listed") and k in found:
            found[k]["fame"] = (int(w["sitelinks"]), w["description"])
            found[k]["article"] = w["title"]
    others = {BE.game_key(w["name"]) for w in wiki if w["verdict"] in ("reject", "unjudged")}  # no one's short form
    path = BE.bank_file(CID)
    bank = BE.Bank(path)
    taken = {BE.game_key(n) for lst in bank.sections.values() for e in lst for n in e.names}
    inbox = {BE.game_key(n) for e in bank.inbox() for n in e.names}
    if inbox & set(found):
        raise SystemExit(f"in the Inbox already, promote them first: {sorted(inbox & set(found))[:10]}")
    known = [k for k in found if k in taken]
    first = {BE.game_key(e.name) for lst in bank.sections.values() for e in lst}
    print("taken as another answer's alias:", sorted(found[k]["name"] for k in known if k not in first))
    new = {k: p for k, p in found.items() if k not in taken}
    # a short form that two new people share, or that is someone's own name, belongs to nobody
    forms: dict[str, list[str]] = {}
    for k, p in new.items():
        first, *rest = p["name"].split()
        forms[k] = p["also"] + [" ".join([f.title(), *rest]) for f in sorted(FORMS.get(first.lower(), ()))]
    owners = collections.Counter(a for fs in forms.values() for a in {BE.game_key(f) for f in fs})
    words = [p["name"].lower().split() for p in found.values()]
    firsts, lasts = collections.Counter(w[0] for w in words), collections.Counter(w[-1] for w in words)
    queries = {}
    for k, p in sorted(new.items(), key=lambda x: x[1]["name"].casefold()):
        aliases, seen = [], {k}
        for f in forms[k]:
            a = BE.game_key(f)
            if a not in taken and a not in new and a not in others and owners[a] == 1 and a not in seen:
                aliases.append(f)
                seen.add(a)
        heading = tier(p, firsts, lasts)
        bank.sections.setdefault(heading, []).append(BE.Entry([p["name"], *aliases], auto=True))
        queries[p["name"]] = " ".join(f"{p['name']} {p['companies'][0]} founder".split())
    print(f"{len(found)} people: {len(known)} in the bank already, {len(new)} new "
          f"{dict(collections.Counter(tier(p, firsts, lasts) for p in new.values()))}; left out: {dict(left)}")
    if dry or not new:
        return
    BE.write_bank(bank)
    f = REPO / "bank" / "search" / f"{CID}.json"
    raw = f.read_text()
    BE._dump(f, {**json.loads(raw), **queries}, raw)
    f = REPO / "bank" / "links" / f"{CID}.json"
    raw = f.read_text()
    d = json.loads(raw)
    d["answers"].update({p["name"]: "https://en.wikipedia.org/wiki/" + urllib.parse.quote(p["article"].replace(" ", "_"), safe="(),'!:")
                         for p in new.values() if "article" in p})
    BE._dump(f, d, raw)


if __name__ == "__main__":
    main("--dry-run" in sys.argv)
