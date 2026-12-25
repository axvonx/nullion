#!/usr/bin/env python3
"""Enumerate numbered families and paired terms the harvest only sampled (GitHub #11; the rule for siblings: docs/answer-bank.md, "What counts as an answer").

    python3 -I scripts/bank/sibling-pass.py <id>... [--date YYYY-MM-DD] [--jobs 4]
    python3 -I scripts/bank/misses.py design/misses/<date>-siblings.md      (then: judge, Inbox, inbox-triage)

The harvest takes a family's famous member (PowerPC 750, 7400) and nothing generates the rest (740, 7410). Per category:
  1. families: the Wikipedia articles of its tiered answers with a model number, plus FAMILY_PAGES; an article counts
     when its text holds MIN_NEW or more names shaped like the category's own (same word, same number of digits: `shapes`)
     that the bank lacks;
  2. Sonnet lists the family members each such article names, with the words that name them. A member whose quote is not
     in the article, or whose model number is not in the quote, is dropped: the article is the source, not the model;
  3. paired terms (stack overflow / stack underflow): the counterpart counts only when Wikipedia has a title for it.
Writes a misses.py paste and its sources sidecar (each record says whether the member has its own article: a sibling
with one is its own answer, one without is an alias of the family entry, owner 2026-12-14). It changes no bank file.
"""
import argparse
import concurrent.futures as cf
import datetime
import json
import pathlib
import os
import re
import subprocess
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import headrecall as HR  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as WL  # noqa: E402  # pyright: ignore[reportMissingImports]

AS = P.load_module("alias_sources", HERE / "alias-sources.py")
OUT = P.REPO / "design" / "misses"
MIN_NEW = 2       # names of a known shape the bank lacks before an article is read
OVERLAP = 300
PAGE_CHARS = 60_000  # characters a call reads; a longer article is read in parts
# Family pages no answer links to (the pin's own check found the gaps on these).
FAMILY_PAGES = {
    "microprocessor": ["PowerPC 7xx", "PowerPC G4", "DEC Alpha", "MIPS architecture processors", "R3000", "R4000", "R5000",
                       "R8000", "List of PowerPC processors"],
    "home-computer-1980s": ["List of Amiga models and variants", "Amiga 2500", "Amiga 1500"],
    "graphics-card": ["List of Nvidia graphics processing units", "List of AMD graphics processing units",
                      "List of Intel graphics processing units", "Adreno", "Mali (processor)", "PowerVR", "Matrox", "S3 Graphics",
                      "3dfx"],
    "gpu-microarchitecture": ["Graphics Core Next", "RDNA (microarchitecture)", "TeraScale (microarchitecture)", "Intel Xe",
                              "Intel Graphics Technology", "PowerVR", "Mali (processor)", "CUDA"],
    "system-on-chip": ["List of Qualcomm Snapdragon systems on chips", "List of MediaTek systems on chips", "Exynos",
                       "HiSilicon", "Apple silicon", "Allwinner Technology", "Rockchip", "Tegra", "OMAP", "I.MX", "UNISOC",
                       "Amlogic", "ESP32", "STM32"],
    "dec-computer": ["Programmed Data Processor", "PDP-11", "PDP-10", "DECsystem", "List of VAX computers", "MicroVAX",
                     "VAXstation", "DECstation", "AlphaServer", "AlphaStation", "DEC 3000 AXP", "DEC Professional"],
    "arm-core": ["List of ARM processors", "Comparison of ARM processors", "ARM Cortex-A", "ARM Cortex-M", "ARM Cortex-R",
                 "ARM Neoverse"],
}
PAIRS = [("overflow", "underflow"), ("overread", "underread"), ("stack", "heap"), ("read", "write"), ("client", "server"),
         ("lossy", "lossless"), ("symmetric", "asymmetric"), ("static", "dynamic"), ("forward", "backward")]
TOKEN = re.compile(r"(?<![\w.])(?:([A-Za-z][A-Za-z]*)[ -]?)?(\d{3,5})([A-Za-z]{0,3})(?![\w])")


def shapes(names: list[str]) -> set[tuple[str, int]]:
    """{(word before the number, digits)}: "PowerPC 750" -> ("powerpc", 3), "R4000" -> ("r", 4). A bare number has no
    word, so it gives no shape: "6502" would make every year on a page a family member."""
    out = set()
    for n in names:
        for m in TOKEN.finditer(n):
            if m.group(1):
                out.add((m.group(1).lower(), len(m.group(2))))
    return out


def shaped(text: str, kinds: set[tuple[str, int]]) -> set[str]:
    """The names in `text` of a known shape, as written ("PowerPC 740", "R4300i")."""
    return {m.group(0) for m in TOKEN.finditer(text) if m.group(1) and (m.group(1).lower(), len(m.group(2))) in kinds}


def counterparts(name: str) -> list[str]:
    """The name with one word of a pair swapped: "stack overflow" -> "stack underflow", "heap overflow"."""
    out = []
    for a, b in PAIRS:
        for x, y in ((a, b), (b, a)):
            new = re.sub(rf"\b{x}\b", y, name, flags=re.I)
            if new.lower() != name.lower():
                out.append(new)
    return out


def flat(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def plain_wikitext(t: str) -> str:
    t = re.sub(r"<!--.*?-->|<ref[^>]*/>|<ref.*?</ref>", " ", t, flags=re.S)
    t = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"'{2,}|&nbsp;|<[^>]+>", " ", t)
    return flat(t)


def fetch_text(titles: list[str]) -> dict[str, str]:
    """{canonical title: plain text} of the articles that exist, 50 a call."""
    out: dict[str, str] = {}
    for i in range(0, len(titles), 50):
        for p in AS.query_all({"action": "query", "titles": "|".join(titles[i:i + 50]), "redirects": 1,
                               "prop": "revisions", "rvprop": "content", "rvslots": "main"})[1:]:
            if not p.get("missing") and p.get("revisions"):
                out[p["title"]] = plain_wikitext(p["revisions"][0]["slots"]["main"]["content"])
    return out


def names_it(name: str, quote: str) -> bool:
    """Whether the quote holds the name's distinctive words, whole: those with a digit ("7400" is not "740", "V50" is
    not "V50HL"), else its last word."""
    words = re.findall(r"[\w+]+", name.lower())
    need = [w for w in words if re.search(r"\d", w)] or words[-1:]
    return bool(need) and set(need) <= set(re.findall(r"[\w+]+", quote.lower()))


def own_article(name: str) -> str | None:
    """The computing article titled with this name ("Xenon" is the element's, not the console chip's)."""
    t = WL.resolve(name)
    ok = t and misses.norm(t) == misses.norm(name) and not WL.is_disambiguation(t) and HR.computing(t)
    return t if ok else None


def check_members(d: object, text: str) -> list[dict]:
    """The reply's members the article really names. A bad shape raises (the call is retried); an unsupported member is
    dropped, since the rest of the list is still good."""
    if not isinstance(d, dict) or not isinstance(d.get("members"), list):
        raise ValueError('reply must be {"members": [...]}')
    low, out = text.lower(), []
    for m in d["members"]:
        if not isinstance(m, dict) or not all(isinstance(m.get(k), str) and m[k].strip() for k in ("name", "quote")):
            raise ValueError(f"a member needs a name and a quote: {m!r}")
        q = flat(m["quote"]).lower()
        if q in low and names_it(m["name"], q):
            out.append({"name": flat(m["name"]), "quote": flat(m["quote"])[:200]})
    return out


def members_of(cid: str, prompt: str, title: str, text: str, log: pathlib.Path) -> list[dict]:
    ask = f"""A computing-trivia game asks "{prompt}". Below is the Wikipedia article "{title}".
List every named member of a numbered or lettered family the article names that could answer the prompt: each model, not
only the famous one. Skip years, clock speeds, prices, part-order codes, and things that are not that kind of thing.
"name": the full name a person would type ("PowerPC 740", not "740"). "quote": 3 to 15 consecutive words copied exactly
from the article that contain its number.{P.scope_block(cid)}

ARTICLE:
{text}

Reply with ONLY JSON: {{"members": [{{"name": "...", "quote": "..."}}]}}"""
    return llm.call("sonnet", ask, lambda d: check_members(d, text), log=log)


def parts(text: str) -> list[str]:
    """The article in pieces of at most PAGE_CHARS, cut at a space, each starting OVERLAP characters back: the text has
    no line ends left (`flat`), and "GeForce 2333" cut in two would lose the name and could invent a "GeForce 233"."""
    out, start = [], 0
    while len(text) - start > PAGE_CHARS:
        end = text.rfind(" ", start + PAGE_CHARS // 2, start + PAGE_CHARS)
        if end < 0:
            raise ValueError(f"no space in {PAGE_CHARS // 2} characters of an article: {text[start:start + 80]!r}")
        out.append(text[start:end])
        start = text.rfind(" ", start, end - OVERLAP) + 1
    return [*out, text[start:]]


def run(cid: str, jobs: int) -> dict[str, list[dict]]:
    path = misses.bank_file(cid)
    b = P.parse_bank(path)
    if b["status"] != "approved":
        raise SystemExit(f"{cid} is {b['status']}: the pass is for approved categories")
    known = misses.known_keys(path.read_text())
    entries = [[e["name"], *e["aliases"]] for h, l in b["tiers"].items() if h != "Inbox" for e in l]
    kinds = shapes([n for e in entries for n in e])
    links = AS.links_of(cid)
    titles = {t.split("#")[0] for e in entries if shapes(e) and (t := AS.link_title(links.get(e[0], "")))}
    gone = [t for t in FAMILY_PAGES.get(cid, []) if WL.resolve(t) is None]
    if gone:  # a listed family page is an instruction: skipping it lost the Amiga 2500 (2026-12-21)
        raise SystemExit(f"{cid}: FAMILY_PAGES names articles Wikipedia does not have: {gone}")
    family = {WL.resolve(t) or t for t in FAMILY_PAGES.get(cid, [])}
    texts = fetch_text(sorted(titles | family))
    read = {t: x for t, x in texts.items()
            if len({misses.norm(n) for n in shaped(x, kinds)} - known) >= MIN_NEW or t in family}
    long = [t for t, x in read.items() if len(x) > PAGE_CHARS]
    print(f"{cid}: {len(kinds)} shapes, {len(texts)} articles, {len(read)} to read"
          + (f"; in parts: {', '.join(long)}" if long else ""), flush=True)
    log = P.REPO / "scripts" / "bank" / "runs" / cid / "logs" / "sibling-pass.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    found: dict[str, list[dict]] = {}
    seen: dict[str, str] = {}

    def add(name: str, rec: dict) -> None:
        k = misses.norm(name)
        if k and k not in known:
            found.setdefault(seen.setdefault(k, name), []).append(rec)
    with cf.ThreadPoolExecutor(jobs) as ex:
        got = [(t, ex.submit(members_of, cid, b["prompt"], t, part, log)) for t, x in sorted(read.items()) for part in parts(x)]
    for t, f in got:
        for m in f.result():
            own = own_article(m["name"])
            note = f"it has its own article: {own}" if own else "it has no article of its own"
            add(m["name"], PV.record("https://en.wikipedia.org/wiki/" + t.replace(" ", "_"), "sibling-pass.py",
                                     text=m["quote"], under=f"{t}; {note}"))
    for e in entries:
        for c in counterparts(e[0]):
            to = WL.resolve(c)
            if to:
                add(c, PV.record("https://en.wikipedia.org/wiki/" + to.replace(" ", "_"), "sibling-pass.py (paired term)",
                                 under=f"only the title {c!r} leads here, the page was not read; counterpart of {e[0]}"))
    return found


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    ap.add_argument("--jobs", type=int, default=4)
    a = ap.parse_args()
    out = OUT / f"{a.date}-siblings.md"
    if out.exists():
        raise SystemExit(f"{out} exists: give another --date suffix or remove it")
    res = {c: run(c, a.jobs) for c in a.ids}
    write_paste(out, "Sibling pass (GitHub #11)", res)


def unplayed(res: dict[str, dict[str, list[dict]]]) -> dict[str, dict[str, list[dict]]]:
    """Without the names the game's own matcher already accepts: "AMD Zen 2" is Zen 2 in play, and comparing whole
    names alone sent it to the judges. A typo correction is not acceptance (a sibling corrected to its sibling).
    Nor is being read as another thing: DIPS was taken as the plural of DIP(-DOS) and never judged (2026-12-22), so a
    name accepted by a looser rule than its own spelling is left out only when Sonnet says it is that answer."""
    with tempfile.TemporaryDirectory(prefix="nullion-siblings-") as d:
        i, o = pathlib.Path(d) / "in.json", pathlib.Path(d) / "out.json"
        i.write_text(json.dumps({c: sorted(v) for c, v in res.items() if v}, ensure_ascii=False))
        r = subprocess.run(["npx", "vitest", "run", "src/data/align-match.test.ts"], cwd=P.REPO, capture_output=True,
                           text=True, env={**os.environ, "ALIGN_MATCH": str(i), "ALIGN_OUT": str(o)})
        if r.returncode or not o.exists():
            raise SystemExit(f"the game's matcher failed:\n{r.stdout[-1500:]}{r.stderr[-800:]}")
        got = json.loads(o.read_text())
    for c, v in res.items():
        known = misses.playable_keys(P.bank_path(c).read_text()) if v else set()
        loose = [(n, got[c][n].removeprefix("accepted:")) for n in v
                 if got[c][n].startswith("accepted:") and misses.norm(n) not in known]
        for n in different(c, loose):
            print(f"{c}: {n} is read as {got[c][n].removeprefix('accepted:')}, a different thing: sent to the judges")
            got[c][n] = "rejected"
    gone = [f"{c}: {n}" for c, v in res.items() for n in v if got[c][n].startswith("accepted")]
    print(f"{len(gone)} left out, the game accepts them: {', '.join(gone[:40])}{' ...' if len(gone) > 40 else ''}")
    return {c: {n: recs for n, recs in v.items() if not got[c][n].startswith("accepted")} for c, v in res.items() if v}


def different(cid: str, pairs: list[tuple[str, str]]) -> list[str]:
    """Of (name, the bank answer the game reads it as), the names that are not that answer."""
    if not pairs:
        return []
    prompt, out = P.parse_bank(P.bank_path(cid))["prompt"], []
    for i in range(0, len(pairs), 40):
        part = pairs[i:i + 40]

        def check(o: object, n: int = len(part)) -> None:
            if not isinstance(o, list) or [x.get("n") for x in o if isinstance(x, dict)] != list(range(1, n + 1)):
                raise ValueError(f"need a JSON list with n from 1 to {n}, in order")
            if any(x.get("same") not in (True, False, None) or "same" not in x for x in o):
                raise ValueError("same must be true, false or null")
        got = llm.call("sonnet", f"""A computing-trivia game asks: "{prompt}". Each line has a name from a source, then the listed answer
the game reads it as. Is the name that same thing (another spelling, its fuller or shorter name), or a different
thing that only looks alike (DIPS, a Japanese mainframe OS, read as DIP-DOS)?
{chr(10).join(f"{j}. {n} -> {e}" for j, (n, e) in enumerate(part, 1))}
Reply with ONLY a JSON list, one object per line, in order: [{{"n": 1, "same": true}}, ...]. same is true, false, or null
when you cannot tell.""", check)
        out += [n for (n, _), x in zip(part, got, strict=True) if x["same"] is not True]
    return out


def write_paste(out: pathlib.Path, title: str, res: dict[str, dict[str, list[dict]]]) -> None:
    res = {c: v for c, v in unplayed({c: v for c, v in res.items() if v}).items() if v}
    if not res:
        raise SystemExit("nothing new found")
    lines = [f"# nullion missed guesses ({title})", ""]
    for c, v in res.items():
        lines += [f"## {c} · {P.parse_bank(P.bank_path(c))['prompt']}", *(f"- {g} · ×1" for g in sorted(v)), ""]
    out.write_text("\n".join(lines))
    misses.sidecar(out).write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
    print(f"{out.relative_to(P.REPO)}: " + ", ".join(f"{c} {len(v)}" for c, v in res.items()))


if __name__ == "__main__":
    main()
