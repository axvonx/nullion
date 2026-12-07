"""Where an Inbox line was found: the records bankedit keeps in scripts/bank/measure/<id>/inbox-evidence.json. Stdlib.

The store (owner, 2026-12-06: inbox-triage's reviewer saw bare names and rejected real, obscure ones, so 4,227 Inbox
lines in approved categories sat unplayable) maps an Inbox line's first name to a list of records:

  {"source": <a URL | "wiki:Category:..." | "batch-NN.txt line N" | "model memory" | "unknown">,
   "via": <the script, and the stage or input, that wrote the line>, "when": "YYYY-MM-DD",
   "text": <optional: the item or source line as the source spells it>, "under": <optional: the source heading>}

bankedit.write() keeps it (a new Inbox line without a record is refused; renames, merges and alias folds carry it;
a line that leaves the bank drops it). This module builds records and looks a name up in what the scripts already
keep on disk (the discovery pages of design/authority/discovery/<id>.checked.json and the harvested lines of
scripts/bank/mined/<id>/batch-NN.txt): `found()` for a writer that knows only the name, `describe()` for prompts.
"""
import datetime
import json
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
MINED = HERE / "mined"
DISCOVERY = REPO / "design" / "authority" / "discovery"
MEASURE = HERE / "measure"  # bankedit.MEASURE: the recall stage's memory.json and probe.json
CALIBRATION = REPO / "design" / "recall" / "calibration"  # calibrate-recall.py's probes, which gap-sweep.py feeds in
UNKNOWN = "unknown"
MEMORY = "model memory"
KEYS = {"source", "via", "when", "text", "under"}
DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
MIN_CONTAINED = 4  # a shorter name only matches a source line it equals: "C" or "Go" is in every other line
LIMIT = 3  # records per lookup kind: enough to show a reviewer the name is listed


def today() -> str:
    return datetime.date.today().isoformat()


def record(source: str, via: str, when: str | None = None, text: str | None = None, under: str | None = None) -> dict:
    r = {"source": source, "via": via, "when": when or today()}
    if text:
        r["text"] = text
    if under:
        r["under"] = under
    check(r)
    return r


def check(r) -> None:
    """A record as the store holds it; anything else is a bug in the writer (raises ValueError)."""
    if not isinstance(r, dict) or set(r) - KEYS or not {"source", "via", "when"} <= set(r):
        raise ValueError(f"an evidence record needs source, via, when (and optionally text, under): {r!r}")
    if not all(isinstance(r[k], str) and r[k].strip() for k in r):
        raise ValueError(f"evidence record fields must be non-empty strings: {r!r}")
    if not DATE.match(r["when"]):
        raise ValueError(f"evidence record 'when' must be YYYY-MM-DD: {r!r}")


def words(text: str) -> set[str]:
    """pipeline._norm: lowercase words padded with spaces, with and without camelCase splits."""
    split = re.sub(r"(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])", " ", text)
    return {" " + " ".join(re.findall(r"[a-z0-9]+", t.lower())) + " " for t in (text, split)} - {"  "}


def names_line(names: list[str], line: str) -> bool:
    """Whether a source line names one of `names`: whole words of it (a short name only as the whole line)."""
    lw = words(line) | words(re.sub(r"\s*\([^)]*\)\s*$", "", line))  # "AirPower (Apple)" names AirPower
    for n in names:
        for k in words(n):
            if any(k in l if len(k.strip()) >= MIN_CONTAINED else k == l for l in lw):
                return True
    return False


def mined_lines(cid: str) -> list[tuple[str, int, str, str]]:
    """(batch file name, 1-based line number, source heading, line) for every harvested line of a category."""
    out = []
    for f in sorted((MINED / cid).glob("batch-[0-9][0-9].txt")):
        head = "?"
        for i, line in enumerate(f.read_text().splitlines(), 1):
            if line.startswith("## source:"):
                head = line.removeprefix("## source:").strip()
            elif line.strip():
                out.append((f.name, i, head, line.strip()))
    return out


def memory_kept(cid: str) -> set[str]:
    """Lowercased names the filter passes kept from memory (their quoted evidence starts "memory")."""
    out = set()
    for f in sorted((MINED / cid).glob("batch-[0-9][0-9].[ab]-candidates.json")):
        for c in json.loads(f.read_text()).get(cid, []):
            if str(c.get("evidence", "")).lower().startswith("memory"):
                out |= {n.lower() for n in [c["name"], *c.get("aliases", [])]}
    return out


def bare(x: str) -> str:
    """authority-finds.bare: scraped items can carry quote marks; ' · ×' would break a paste line."""
    return x.strip().strip('"\'“”‘’`').strip().replace(" · ×", " ×")


def checked_pages(cid: str) -> list[dict]:
    """Every fetched page of every discovery run for the category (the default searcher's and any other model's)."""
    out = []
    for f in sorted(DISCOVERY.rglob(f"{cid}.checked.json")):
        out += [p for p in json.loads(f.read_text()) if p.get("ok")]
    return out


def probe_answers(cid: str) -> list[tuple[str, list[str]]]:
    """(where, names) of every answer a model wrote for the category from memory: the recall stage's memory and
    probe (measure/<id>/) and the calibration probes (design/recall/calibration/<writer>/<id>.json)."""
    out = []
    mem = MEASURE / cid / "memory.json"
    if mem.exists():
        d = json.loads(mem.read_text())
        for sk in d.get("subkinds", []):
            out += [(f"memory.json ({d.get('writer', '?')})", [a["name"], *a.get("aliases", [])]) for a in sk.get("answers", [])]
    probe = MEASURE / cid / "probe.json"
    if probe.exists():
        out += [("probe.json", [a["name"], *a.get("aliases", [])]) for a in json.loads(probe.read_text())]
    for f in sorted(CALIBRATION.glob(f"*/{cid}.json")):
        out += [(f"calibration probe ({f.parent.name})", [a["name"], *a.get("aliases", [])])
                for a in json.loads(f.read_text()).get("probe", [])]
    return out


class Finder:
    """Looks names up in one category's discovery pages and harvested lines (read once)."""

    def __init__(self, cid: str, norm):
        self.cid, self.norm = cid, norm  # norm: misses.norm, the game's key (passed in: misses imports this module)
        self.pages = {}  # game key of a page's new item -> [(url, item)]
        for p in checked_pages(cid):
            for x in p.get("new", []):
                b = bare(x)
                if b and norm(b):
                    self.pages.setdefault(norm(b), []).append((p["url"], x))
        self.lines = mined_lines(cid)
        self.memory: dict[str, str] = {k: "the filter kept it from memory" for k in map(norm, memory_kept(cid))}
        for where, names in probe_answers(cid):
            for n in names:
                if norm(n):
                    self.memory.setdefault(norm(n), where)

    def find(self, names: list[str], via: str, when: str | None = None) -> list[dict]:
        """Records for the first name of `names`: discovery pages listing any of them (by the game's key), harvested
        lines naming them, else "model memory" when a model wrote it (the filter kept it from memory, or a recall or
        calibration probe holds it), else "unknown"."""
        recs: list[dict] = []
        seen: set[str] = set()
        for n in names:
            for url, item in self.pages.get(self.norm(n), []):
                if url not in seen and len(recs) < LIMIT:
                    seen.add(url)
                    recs.append(record(url, via, when, text=item))
        hits = [x for x in self.lines if names_line(names, x[3])]
        exact = {self.norm(n) for n in names}
        hits.sort(key=lambda x: (self.norm(re.sub(r"\s*\([^)]*\)\s*$", "", x[3])) not in exact, x[0], x[1]))
        for f, i, head, line in hits[:LIMIT]:
            recs.append(record(f"{f} line {i}", via, when, text=line[:200], under=head[:120]))
        if not recs:
            where = next((self.memory[self.norm(n)] for n in names if self.norm(n) in self.memory), None)
            if where:
                recs.append(record(MEMORY, via, when, under=where))
        return recs or [record(UNKNOWN, via, when)]


def game_norm():
    """misses.norm, the game's key (imported late: misses imports bankedit, which scripts load before this)."""
    import misses  # noqa: PLC0415  # pyright: ignore[reportMissingImports]
    return misses.norm


def found(cid: str, names: list[str], via: str) -> list[dict]:
    """One lookup (a Finder for many)."""
    return Finder(cid, game_norm()).find(names, via)


def to_inbox(bank, name: str, via: str, finder: "Finder | None" = None) -> str:
    """bank.to_inbox with a record of where the line was found (looked up: a tier line keeps none)."""
    _, e = bank.find(name, "tiers")
    return bank.to_inbox(name, (finder or Finder(bank.id, game_norm())).find(e.names, via))


def describe(r: dict) -> str:
    """One record as a line for a model's prompt."""
    s, extra = r["source"], (f": {r['text']}" if r.get("text") else "")
    if s == UNKNOWN:
        return "where it was found was not recorded"
    if s == MEMORY:
        return f"suggested from a model's memory, no source ({r['via']})"
    if s.startswith("wiki:"):
        return f"an article in Wikipedia {s[5:]}{extra}"
    if s.startswith("http"):
        return f"listed on {s}{extra}"
    return f"harvested source line ({r.get('under', '?')}){extra}"
