"""The one way scripts edit a bank file (bank/<domain>/<id>.md), keeping bank/links and bank/search keyed to it. Stdlib.

Every script that rewrites a bank file goes through `write()`, which, under the bank lock:
  1. refuses a stale edit (the file changed since the caller read it);
  2. checks the owner's invariants against the file as it was:
     - a confirmed line (a tier line without " (auto)") is never moved, deleted or edited, except by appending
       aliases to it;
     - nothing joins or leaves the Bit Flip and Works on my machine sections (the picks are confirmed lines: they
       too may only gain aliases); `owner=True`, for an edit the owner asked for (repinning, re-picking Works on my
       machine, a fresh draft's fill), lets lines move into or out of those sections and nothing more;
     - no name or alias appears twice in the category (case-insensitive, tiers and Inbox: the game's loader rule);
     - only tier sections and the Inbox, in tier order;
  3. writes the file, then keeps the per-answer files in step: a tiered answer that is gone leaves bank/links and
     bank/search, a renamed one keeps its link and query under its new name (`renames`) and everything else stored
     under its old one (`carry_renames`: the not-this-article and not-this-tag lists, the run's measurements),
     measure/<id>/inbox-evidence.json follows the lines (a line new to the Inbox needs a record of where it was
     found: scripts/bank/provenance.py), and the answers that are new to the tiers are returned: the caller must run the names stages for them (pipeline NAME_STAGES, or
     inbox-triage.py --names-only), because a query or link cannot be invented here.

`Bank` parses a file into sections of entries and offers the edits the pipeline makes (move to the Inbox, promote,
remove, rename, add aliases, merge, change tier, add to the Inbox); `render()` writes tiers in order, creating a
missing tier section and dropping one left empty. Edits on a Bank never touch the disk: pass `bank.render()` to
`write()` with `bank.renames`.
"""
import contextlib
import datetime
import fcntl
import json
import os
import pathlib
import re
import signal
import subprocess
import sys
import threading
from dataclasses import dataclass, field

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
RUNS = HERE / "runs"  # the lock file pipeline.global_lock("bank") uses: one lock for every bank writer
# What a run measured, per category (recency, Hacker News mentions, evidence queries, familiarity, the link, tag and
# phrase judges, memory, the probe, same-name scores): tracked, unlike runs/ (machine-local logs and state, 2026-12-06).
MEASURE = HERE / "measure"
_held = threading.local()
# What else is stored under an answer's exact name (2026-12-04: a rename used to orphan all of it, silently: a
# namesake's article or tag counted again, a recency lift was lost, and every measurement was paid for again).
# category -> answer -> titles, tags or phrases. not-this-phrase.json joined 2026-12-14: top-level-domain's re-dot
# left 7 answers' denied phrases under their old names, because renames never carried this list.
DENY_LISTS = (HERE / "not-this-article.json", HERE / "not-this-tag.json", HERE / "not-this-phrase.json")
RUN_BY_NAME = ("evidence-queries.json", "familiarity-jev.json", "familiarity-haiku.json", "link-judge.json")  # answer -> ...
# inbox-triage.py's per-line history (2026-12-14): line -> [records], newest last. Tier and Inbox renames both carry it,
# and where the new name already has a history the two are joined (a measurement is replaced; a history is not).
TRIAGE_LOG = "inbox-triage.json"
# Where each Inbox line was found (2026-12-06; scripts/bank/provenance.py has the record format): answer -> [records].
# write() keeps it: a line new to the Inbox needs a record, and a rename, merge or alias fold carries it.
EVIDENCE = "inbox-evidence.json"
ORPHANS = "inbox-evidence-orphans.json"  # records of lines the owner removed by hand: archived by write(), never dropped

def read_tiers(path: pathlib.Path) -> list[tuple[str, str, bool]]:
    """The game's tier table (`TIER_LIST` in src/core/tiers.ts), shallow to deep: (id, heading, pick) per tier. The
    pipeline's one copy: every script takes its tier names from here (seven kept their own lists until 2026-12-07)."""
    rows = re.findall(r"\{ id: '([a-z-]+)',[^\n]*?name: '([^']+)',[^\n]*?pick: (true|false) \}", path.read_text())
    if len(rows) < 2:
        raise RuntimeError(f"no tier table (`{{ id: ..., name: ..., pick: ... }}` rows) in {path}")
    return [(i, h, p == "true") for i, h, p in rows]


TIER_TABLE = read_tiers(REPO / "src" / "core" / "tiers.ts")
TIER_IDS = [i for i, _, _ in TIER_TABLE]
TIERS = [h for _, h, _ in TIER_TABLE]  # the bank file's section headings, in order
OWNER = {h for _, h, p in TIER_TABLE if p}  # the owner's picks: Bit Flip, Works on my machine
SUGGEST = {h: i for i, h, p in TIER_TABLE if not p}  # the tiers a script may suggest or fill
HEADING = {v: k for k, v in SUGGEST.items()}
AUTO = re.compile(r"\s+\(auto\)$")
COMMENT = re.compile(r"^\s*<!--.*-->\s*$")  # skipped by the loader (src/data/bank-format.ts)
NOTE = re.compile(r"^\s+note: ")
SUGGESTED = re.compile(r"^(.*?)\s+\(suggested: ([a-z-]+)\)$")
HEADER = re.compile(r"^id: (\S+) · domain: (\S+) · status: (\S+)$")


class BankEditError(Exception):
    """An edit that would break an invariant, or a stale or unknown target: nothing was written."""


@dataclass
class Entry:
    names: list[str]
    auto: bool = False  # tier lines only
    suggested: str | None = None  # Inbox lines only
    notes: list[str] = field(default_factory=list)  # the indented lines under it, kept verbatim
    at: int | None = None  # its line in the text as read (0-based); None for an entry an edit added

    @property
    def name(self) -> str:
        return self.names[0]

    def line(self, section: str) -> str:
        body = " | ".join(self.names)
        if section == "Inbox":
            return f"- {body}" + (f" (suggested: {self.suggested})" if self.suggested else "")
        return f"- {body}" + (" (auto)" if self.auto else "")


def game_key(s: str) -> str:
    """Exactly the game's normalize() (src/core/match.ts; src/core/normalize-scripts.test.ts keeps them equal): the
    game's CategoryIndex throws on an empty key or a key two entries share, so check() refuses both at write."""
    import unicodedata
    keycap = re.fullmatch("([0-9#*])\ufe0f?\u20e3", s.strip())
    if keycap:
        return keycap[1] + "\u20e3"
    code = re.fullmatch(r":([A-Za-z0-9_+-]+):", s.strip())
    if code:
        return ":" + re.sub(r"_|(?<=[a-z0-9])-", "", code[1].lower()) + ":"
    raw = s
    s = "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.category(c).startswith("M"))
    s = s.lower().replace("+", "plus").replace("#", "sharp").replace("*", "star")
    return "".join(c for c in s if unicodedata.category(c)[0] in "LN") or "".join(c for c in raw if not (c.isspace() or c < "\x80" or c in "\ufe0e\ufe0f" or "\U0001f3fb" <= c <= "\U0001f3ff"))


def norm(n: str) -> str:
    """The loader's duplicate rule: names compare case-insensitively."""
    return n.strip().lower()


class Bank:
    def __init__(self, path: pathlib.Path, text: str | None = None):
        self.path = path
        self.text = path.read_text() if text is None else text
        self.head: list[str] = []  # title, id line, accepts: everything before the first section
        self.sections: dict[str, list[Entry]] = {}
        self.renames: dict[str, str] = {}  # old tiered name -> new, for write()
        self.recased: dict[str, str] = {}  # confirmed lines the owner ticked for a change of letter case, for write()
        self.placeholders: set[str] = set()  # sections that were empty as read (a draft's ## Works on my machine): kept
        self.leads: dict[str, list[str]] = {}  # comment lines between a section heading and its first entry
        self.evidence: dict[str, list[dict]] = {}  # where the lines this edit put in the Inbox were found, for write()
        self.inbox_renames: dict[str, str] = {}  # old Inbox first name -> new, for write() (tier renames: renames)
        sec, prev = None, ""
        for at, l in enumerate(self.text.split("\n")):
            if sec is not None and COMMENT.match(l):  # the loader skips them; they stay with what they follow
                (self.sections[sec][-1].notes if self.sections[sec] else self.leads.setdefault(sec, [])).append(l)
                prev = l
                continue
            if l.startswith("## "):
                sec = l[3:].strip()
                if sec not in TIERS and sec != "Inbox":
                    raise BankEditError(f"{path.name}: unknown section {sec!r}")
                if sec in self.sections:
                    raise BankEditError(f"{path.name}: section {sec!r} appears twice")
                self.sections[sec] = []
            elif sec is None:
                self.head.append(l)
            elif l.startswith("- "):
                body = l[2:].strip()
                if sec == "Inbox":
                    m = SUGGESTED.match(l[2:])
                    names, sug = (m.group(1), m.group(2)) if m else (body, None)
                    self.sections[sec].append(Entry(split(names), suggested=sug, at=at))
                else:
                    auto = bool(AUTO.search(body))
                    self.sections[sec].append(Entry(split(AUTO.sub("", body)), auto=auto, at=at))
            elif NOTE.match(l):  # the loader's rule: one note, directly under a tiered answer
                last = self.sections[sec][-1] if self.sections[sec] else None
                if sec == "Inbox" or last is None or not prev.startswith("- ") or any(NOTE.match(x) for x in last.notes):
                    raise BankEditError(f"{path.name}: a note must sit directly under a tiered answer, once: {l!r}")
                last.notes.append(l)
            elif l.strip():
                raise BankEditError(f"{path.name}: unexpected line in {sec!r}: {l!r}")
            prev = l
        self.placeholders = {s for s, lst in self.sections.items() if not lst}
        # The header, by the loader's grammar (src/data/bank-format.ts): "# <prompt>", the id line, "> " accepts lines.
        if not self.head or not self.head[0].startswith("# ") or not self.head[0][2:].strip():
            raise BankEditError(f"{path.name}: expected \"# <prompt>\" as the first line")
        m = HEADER.match(self.head[1]) if len(self.head) > 1 else None
        if not m:
            raise BankEditError(f"{path.name}: expected \"id: <id> · domain: <domain> · status: <status>\" as the second line")
        self.prompt = self.head[0][2:].strip()
        self.id, self.domain, self.status = m.groups()
        self.accepts = " ".join(l[2:].strip() for l in self.head[2:] if l.startswith("> ")).removeprefix("Accepts:").strip()

    # ---------------------------------------------------------------- lookups

    def tiered(self) -> list[tuple[str, Entry]]:
        return [(s, e) for s in TIERS for e in self.sections.get(s, [])]

    def inbox(self) -> list[Entry]:
        return self.sections.get("Inbox", [])

    def find(self, name: str, where: str = "any") -> tuple[str, Entry]:
        """The entry whose first name is `name` (exact): in the tiers, the Inbox, or anywhere."""
        hits = [(s, e) for s, lst in self.sections.items() for e in lst if e.name == name
                and (where == "any" or (where == "Inbox") == (s == "Inbox"))]
        if len(hits) != 1:
            raise BankEditError(f"{self.path.name}: {len(hits)} entries named {name!r} ({where})")
        return hits[0]

    def keys(self) -> set[str]:
        return {norm(n) for lst in self.sections.values() for e in lst for n in e.names}

    # ---------------------------------------------------------------- edits

    def _take(self, name: str, where: str) -> tuple[str, Entry]:
        s, e = self.find(name, where)
        self.sections[s].remove(e)
        return s, e

    def _checked(self, name: str, evidence: list[dict]) -> list[dict]:
        if not evidence:
            raise BankEditError(f"{self.path.name}: {name!r} goes to the Inbox without a record of where it was found "
                                f"(a writer that cannot say records source \"unknown\")")
        for r in evidence:
            _check_record(r)
        return list(evidence)

    def to_inbox(self, name: str, evidence: list[dict]) -> str:
        """An (auto) tier line to the Inbox, suggested its tier, with where it was found (provenance.to_inbox looks
        it up). Returns the tier it left."""
        s, e = self.find(name, "tiers")
        evidence = self._checked(name, evidence)
        if not e.auto or s in OWNER:
            raise BankEditError(f"{self.path.name}: {name!r} is a confirmed or owner line; only (auto) lines move")
        if any(NOTE.match(x) for x in e.notes):  # the Inbox holds no notes: dropping one would lose it unseen
            raise BankEditError(f"{self.path.name}: {name!r} has a note; move it to the Inbox by hand")
        self.sections[s].remove(e)
        self.sections.setdefault("Inbox", []).append(Entry(e.names, suggested=SUGGEST[s], notes=e.notes))
        self.evidence[e.name] = _joined(self.evidence.get(e.name, []), evidence)
        return s

    def promote(self, name: str, tier: str | None = None) -> None:
        """An Inbox line to a tier (its suggestion by default) as (auto)."""
        _, e = self._take(name, "Inbox")
        heading = HEADING.get(tier or e.suggested or "")
        if heading is None:
            raise BankEditError(f"{self.path.name}: {name!r} has no tier to promote to (suggested {e.suggested!r})")
        self.sections.setdefault(heading, []).append(Entry(e.names, auto=True))

    def remove(self, name: str) -> Entry:
        """Delete an (auto) tier line or an Inbox line (keep it somewhere first if it may be wanted back)."""
        s, e = self.find(name)
        if s != "Inbox" and (not e.auto or s in OWNER):
            raise BankEditError(f"{self.path.name}: {name!r} is a confirmed or owner line; scripts never delete those")
        self.sections[s].remove(e)
        return e

    def rename(self, old: str, new: str, keep_old_as_alias: bool = True, owner_recase: bool = False) -> None:
        """A new first name for an (auto) or Inbox line; the old one stays as an alias by default. `owner_recase`: the
        owner ticked this confirmed line or pick for a change of letter case and nothing else (casing.py's sheet)."""
        s, e = self.find(old)
        if owner_recase:
            if s == "Inbox" or e.auto or norm(old) != norm(new) or old == new:
                raise BankEditError(f"{self.path.name}: owner_recase is for a confirmed line whose letter case alone "
                                    f"changes, not {old!r} -> {new!r} ({s}{', auto' if e.auto else ''})")
            self.recased[old] = new
        elif s != "Inbox" and (not e.auto or s in OWNER):
            raise BankEditError(f"{self.path.name}: {old!r} is a confirmed or owner line; scripts never rename those")
        rest = [n for n in e.names[1:] if norm(n) != norm(new)]
        e.names = [new, *([old] if keep_old_as_alias and norm(old) != norm(new) else []), *rest]
        if s != "Inbox":
            self.renames[old] = new
        else:
            self.inbox_renames[old] = new
            if old in self.evidence:
                self.evidence[new] = self.evidence.pop(old)

    def add_aliases(self, name: str, aliases: list[str]) -> list[str]:
        """Append aliases to a tier line: the one edit allowed on a confirmed line, the owner's picks included (a
        spelling players type does not change the pick). Aliases any entry already holds are skipped. Returns the
        ones added."""
        _, e = self.find(name, "tiers")
        taken, new = self.keys(), []
        for a in aliases:
            if a.strip() and norm(a) not in taken:
                new.append(a.strip())
                taken.add(norm(a))
        e.names += new
        return new

    def merge(self, keep: str, gone: str, approved: bool = False) -> None:
        """Fold tier line `gone` into tier line `keep`: its names become aliases, its line goes. `gone` must be (auto),
        or a confirmed line the owner approved merging (write(approved=...) must name it); never an owner pick."""
        sg, eg = self.find(gone, "tiers")
        if (not eg.auto and not approved) or sg in OWNER:
            raise BankEditError(f"{self.path.name}: {gone!r} is a confirmed or owner line; only (auto) lines merge away")
        self.sections[sg].remove(eg)
        self.add_aliases(keep, eg.names)

    def drop_aliases(self, name: str, aliases: set[str], approved: bool = False) -> None:
        """Remove wrong aliases from an (auto) tier line (never its name; a confirmed line only when the owner approved
        this edit: write(approved=...) must name it; never an owner pick)."""
        s, e = self.find(name, "tiers")
        if (not e.auto and not approved) or s in OWNER:
            raise BankEditError(f"{self.path.name}: {name!r} is a confirmed or owner line; scripts only append to those")
        if e.name in aliases:
            raise BankEditError(f"{self.path.name}: {name!r}: an answer's name is not an alias to drop")
        e.names = [n for n in e.names if n not in aliases]

    def set_tier(self, name: str, tier_heading: str) -> None:
        """Move an (auto) tier line to another non-owner tier (scoring)."""
        s, e = self.find(name, "tiers")
        if not e.auto or s in OWNER or tier_heading in OWNER or tier_heading not in TIERS:
            raise BankEditError(f"{self.path.name}: {name!r} ({s} -> {tier_heading}): only (auto) lines move between "
                                f"non-owner tiers")
        self.sections[s].remove(e)
        self.sections.setdefault(tier_heading, []).append(e)

    def add_inbox(self, names: list[str], suggested: str | None, evidence: list[dict]) -> bool:
        """A new Inbox line, unless one of its names is already in the category, with where it was found (records:
        scripts/bank/provenance.py). Returns whether it was added."""
        evidence = self._checked(names[0], evidence)
        if {norm(n) for n in names} & self.keys():
            return False
        self.sections.setdefault("Inbox", []).append(Entry(list(names), suggested=suggested))
        self.evidence[names[0]] = _joined(self.evidence.get(names[0], []), evidence)
        return True

    # ---------------------------------------------------------------- output

    def render(self) -> str:
        out = list(self.head)
        while out and out[-1] == "":
            out.pop()
        for s in [*TIERS, "Inbox"]:
            lst = self.sections.get(s)
            if lst is None or (not lst and s not in self.placeholders):
                continue  # a section the edits emptied is dropped (absent tiers are fine); one empty as read stays
            out += ["", f"## {s}", *self.leads.get(s, [])]
            for e in lst:
                out.append(e.line(s))
                out += e.notes
        return "\n".join(out).rstrip("\n") + "\n"


def split(body: str) -> list[str]:
    names = [n.strip() for n in body.split(" | ") if n.strip()]
    if not names:
        raise BankEditError(f"an entry with no name: {body!r}")
    return names


# -------------------------------------------------------------------- the gate


def check(before: str, after: str, path: pathlib.Path, owner: bool = False, approved: frozenset[str] = frozenset(),
          released: frozenset[str] = frozenset(), recased: dict[str, str] | None = None,
          noted: frozenset[str] = frozenset(), quipped: frozenset[str] = frozenset()) -> None:
    """The invariants write() enforces (raises BankEditError). Exposed for tests and dry runs.

    Every confirmed line (tier line without " (auto)"; the owner's picks are confirmed lines) keeps its names, in
    order, and its notes; it may only gain aliases. It stays in its section and stays confirmed, and nothing joins or
    leaves the Bit Flip and Works on my machine sections, unless `owner=True` (an owner-asked edit: the repin, the
    Works on my machine re-pick, a fresh draft's fill), which lets lines move INTO or OUT OF those two sections, a
    line leaving them dropping its note (only a pick shows one), and nothing more: a confirmed line elsewhere is still held to the rule. `approved`: confirmed answers (by name, never
    a pick) the owner ticked for exactly this edit (a merge sheet): those may be merged away or lose an alias.
    `released`: the pipeline's own preliminary picks of a draft being restarted (pipeline --restart), which may be
    deleted; only with owner=True and only lines in the Bit Flip or Works on my machine sections.
    `recased`: confirmed lines or picks (old first name -> new) the owner ticked for a change of letter case: the
    first name may change in case and in nothing else; every other rule still holds for the line.
    `noted`: picks the owner asked to get their missing quip (owner, 2026-12-14: every pick has one): with owner=True,
    each named line in Bit Flip or Works on my machine that had no note may gain exactly one, directly under it; a
    `noted` edit is nothing but those note lines (removed, it is the file as it was).
    `quipped`: answers the owner gave a new quip (design/womm/krillion-repick-2026-12-08.md, 2026-12-24): with owner=True, each named line, a pick
    after the edit, carries exactly one note, whatever it had before; everything else about the line is still held."""
    b, a = Bank(path, before), Bank(path, after)
    recased = recased or {}
    known = {e.name for _, e in b.tiered() if not e.auto}
    bad = sorted(o for o, n in recased.items() if o not in known or o == n or norm(o) != norm(n))
    if bad:
        raise BankEditError(f"{path.name}: recased names {bad} are not confirmed lines changing in letter case only")
    if [l for l in b.head if l.strip()] != [l for l in a.head if l.strip()]:
        raise BankEditError(f"{path.name}: the title, id line or accepts changed")
    order = list(a.sections)
    if order != sorted(order, key=lambda s: TIERS.index(s) if s in TIERS else len(TIERS)):
        raise BankEditError(f"{path.name}: sections out of order: {order}")
    after_by_name = {e.name: (s, e) for s, e in a.tiered()}
    confirmed = {e.name: s for s, e in b.tiered() if not e.auto}
    wrong = sorted(n for n in approved if confirmed.get(n) in (None, *OWNER))
    if wrong:  # a typo or a pick must not pass silently
        raise BankEditError(f"{path.name}: approved names {wrong} are not confirmed, non-pick tier lines")
    if released:
        picks = {e.name for s in OWNER for e in b.sections.get(s, [])}
        if not owner or not released <= picks:
            raise BankEditError(f"{path.name}: released names {sorted(released - picks)} are not picks, or owner=False")
    if noted:
        bare = {e.name for s in OWNER for e in b.sections.get(s, []) if not any(NOTE.match(x) for x in e.notes)}
        if not owner or not noted <= bare:
            raise BankEditError(f"{path.name}: noted names {sorted(noted - bare)} are not picks without a note, or owner=False")
        new_notes = {x for s in OWNER for e in a.sections.get(s, []) if e.name in noted for x in e.notes[:1] if NOTE.match(x)}
        stripped = "\n".join(l for l in after.split("\n") if l not in new_notes)
        if stripped != before:
            raise BankEditError(f"{path.name}: a noted edit may only add the notes, nothing else")
    if quipped:
        one = {e.name for s in OWNER for e in a.sections.get(s, []) if sum(bool(NOTE.match(x)) for x in e.notes) == 1}
        if not owner or noted or not quipped <= one:
            raise BankEditError(f"{path.name}: quipped names {sorted(quipped - one)} are not picks with one note, or "
                                f"owner=False, or mixed with noted")
    tier_keys = {norm(n) for _, e in a.tiered() for n in e.names}
    for s, e in b.tiered():
        if e.name in released and e.name not in after_by_name:
            continue
        if e.name in approved:  # the owner ticked this line for this edit: merged away, or an alias dropped
            got = after_by_name.get(e.name)
            if got is None:
                if not all(norm(n) in tier_keys for n in e.names):
                    raise BankEditError(f"{path.name}: approved line {e.name!r} is gone but not all its names are on "
                                        f"another tier line: a merge keeps every name")
                continue
            s2, e2 = got
            if s2 != s or e2.auto or e2.notes != e.notes or not set(e.names) - set(e2.names) <= set(e.names[1:]):
                raise BankEditError(f"{path.name}: approved line {e.name!r} may only lose aliases or be merged away "
                                    f"({s} {e.names} -> {s2} {e2.names})")
            continue
        if e.auto:
            continue
        was = [recased.get(e.name, e.name), *e.names[1:]]
        got = after_by_name.get(was[0])
        if got is None:
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} ({s}) is gone: scripts never move or delete one")
        s2, e2 = got
        # A pick's note is its reveal story (src/core/tiers.ts `pick`): an owner-asked edit that moves a pick out of
        # the picks drops the note with it, and nothing else may.
        demoted = owner and s in OWNER and s2 not in OWNER
        notes = [x for x in e.notes if not NOTE.match(x)] if demoted else e.notes
        if e.name in noted and s2 == s and len(e2.notes) == len(e.notes) + 1 and NOTE.match(e2.notes[0]):
            notes = [e2.notes[0], *e.notes]  # the one note it was asked to gain, directly under it
        if s not in OWNER and s2 not in OWNER and not any(NOTE.match(x) for x in e2.notes):
            notes = [x for x in e.notes if not NOTE.match(x)]  # a stray note may go: no player ever saw it (2026-12-28)
        if e.name in quipped:  # its note is the owner's new quip; its other comment lines stay
            notes = [x for x in e2.notes if NOTE.match(x)] + [x for x in e.notes if not NOTE.match(x)]
        if demoted and e2.notes != notes and e2.notes == e.notes:
            raise BankEditError(f"{path.name}: pick {e.name!r} left {s} with its note: a note outside Bit Flip and "
                                f"Works on my machine is never shown, so it goes with the pick")
        if e2.names[:len(was)] != was or e2.notes != notes:
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} changed beyond appended aliases "
                                f"({e.names} -> {e2.names}; notes {e.notes} -> {e2.notes})")
        if (s2 != s or e2.auto) and not (owner and (s in OWNER or s2 in OWNER)):
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} moved {s} -> {s2}{' (auto)' if e2.auto else ''}: "
                                f"only an owner-asked edit moves a line into or out of the picks")
    if not owner:
        for s in OWNER:
            if [recased.get(e.name, e.name) for e in b.sections.get(s, [])] != [e.name for e in a.sections.get(s, [])]:
                raise BankEditError(f"{path.name}: the owner's {s} picks changed (an owner-asked edit passes owner=True)")
    # Only a pick shows its note in the game, so a note outside the picks is dead text: none may exist (the last 72 were
    # dropped 2026-12-28, on the owner's yes; src/data/bank-format.ts throws on one too).
    stray = sorted(e.name for s, e in a.tiered() if s not in OWNER and any(NOTE.match(x) for x in e.notes))
    if stray:
        raise BankEditError(f"{path.name}: a note outside Bit Flip and Works on my machine is never shown: {stray}")
    for s in OWNER:
        if any(e.auto for e in a.sections.get(s, [])):
            raise BankEditError(f"{path.name}: {s} is picked by a person: no (auto) line there")
    if re.search(r"·\s*status:\s*approved\b", "\n".join(a.head)) and len(a.sections.get("Bit Flip", [])) != 1:
        raise BankEditError(f"{path.name}: an approved category needs exactly one Bit Flip answer")
    seen: dict[str, str] = {}
    game: dict[str, tuple[str, str]] = {}  # played lines only: the Inbox is never loaded by the game
    for s, e in a.tiered():
        for n in e.names:
            game.setdefault(game_key(n), (e.name, f"{n} ({s})"))
    for s, lst in a.sections.items():
        for e in lst:
            for n in e.names:
                if "|" in n:  # the alias separator: the game's loader throws on it, failing every later build's check
                    raise BankEditError(f"{path.name}: {n!r} ({s}) contains '|', the alias separator: spell it out "
                                        f"(Vim's help says \"bar\": CTRL-W bar)")
                if norm(n) in seen:
                    raise BankEditError(f"{path.name}: {n!r} ({s}) already appears as {seen[norm(n)]!r}: duplicate key")
                seen[norm(n)] = f"{e.name} ({s})"
                k = game_key(n)
                if s not in TIERS:
                    continue
                if not k:
                    raise BankEditError(f"{path.name}: {n!r} ({s}) has no letters or digits: the game's matcher keys it "
                                        f"as empty and throws at load")
                if game[k][0] != e.name:  # aliases of one entry may share a key; two entries may not
                    raise BankEditError(f"{path.name}: {n!r} ({s}) and {game[k][1]!r} are the same answer to the game's "
                                        f"matcher (key {k!r}): it throws at load")


NOT_DOMAINS = ("reports", "links", "search", "sources", "drafts")  # bank/<dir>/ folders that hold no categories


def bank_files() -> dict[str, pathlib.Path]:
    """Every category file, bank/<domain>/<id>.md, by id, sorted by path: the one lookup every script uses."""
    out: dict[str, pathlib.Path] = {}
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in NOT_DOMAINS:
            continue
        if p.stem in out:
            raise BankEditError(f"category id {p.stem} exists in two domains: {out[p.stem]} and {p}")
        out[p.stem] = p
    return out


def bank_file(cid: str) -> pathlib.Path:
    path = bank_files().get(cid)
    if path is None:
        raise BankEditError(f"{cid}: no bank file bank/<domain>/{cid}.md")
    return path


def atomic_write(path: pathlib.Path, text: str) -> None:
    """Write `path` whole or not at all: a temp file beside it, then os.replace. A reader that doesn't take the bank
    lock (bank:index, the dev server) never sees half a file, and a crash mid-write leaves the old one."""
    tmp = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    try:
        with open(tmp, "w") as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise


def _sigterm_exits() -> None:
    """Make SIGTERM a SystemExit(143) in the main thread (as pipeline.py does), unless the script chose its own handler.
    _commit's signal mask covers only its own thread: in a script that edits from a thread pool (alias-pass,
    inbox-triage, precision-sweep) the kernel hands SIGTERM to the main thread, whose default action would kill the
    process between two files of one commit. As an exception it unwinds the main thread while the pool's `with` waits
    for the worker to finish its commit."""
    if threading.current_thread() is threading.main_thread() and signal.getsignal(signal.SIGTERM) == signal.SIG_DFL:
        signal.signal(signal.SIGTERM, lambda *_: sys.exit(143))


_sigterm_exits()


def _commit(texts: dict[pathlib.Path, str]) -> None:
    """Write several files that must agree (a bank file and the files keyed to its answers) as one step: every text is
    worked out before this is called, each file is replaced atomically, and Ctrl-C / SIGTERM wait until all are
    written (a stop between them used to leave the bank renamed and its links, search and deny-lists on old keys)."""
    stop = {signal.SIGINT, signal.SIGTERM}
    old = signal.pthread_sigmask(signal.SIG_BLOCK, stop)
    try:
        for path, text in texts.items():
            atomic_write(path, text)
    finally:
        signal.pthread_sigmask(signal.SIG_SETMASK, old)


def _json_text(obj, like: str) -> str:
    """JSON in the style the file already has (bank/links escapes non-ASCII, bank/search does not)."""
    return json.dumps(obj, indent=1, ensure_ascii="\\u" in like) + "\n"


def _dump(path: pathlib.Path, obj, like: str) -> None:
    atomic_write(path, _json_text(obj, like))


def _style(raw: str) -> dict:
    """json.dumps arguments that write a file the way it already is (indent, escaping)."""
    m = re.match(r"[{\[]\n( *)\S", raw)
    return {"indent": len(m.group(1)) if m else None, "ensure_ascii": "\\u" in raw}


def carry_renames(cid: str, renames: dict[str, str]) -> dict[pathlib.Path, str]:
    """The new text of every file, besides bank/links and bank/search, that stores something under a renamed answer's
    old name: the not-this-article and not-this-tag lists (a rename must not let a namesake's article or tag count
    again), and the run's per-answer measurements (recency rises, evidence queries, familiarity, the link and tag
    judges' verdicts). The old name's entry moves to the new name; where the new name already has one, a list of
    denials is merged and a measurement is replaced (the old name's was made for this answer). Writes nothing."""
    out: dict[pathlib.Path, str] = {}
    if not renames:
        return out

    def moved(tbl: dict, key, merge: bool = False) -> dict:
        new: dict = {}
        for k, v in tbl.items():
            k2 = key(k)
            if k2 != k and merge and k2 in tbl:
                v = sorted({*tbl[k2], *v})
            if k2 == k and k in new:  # the renamed entry came first and took this name
                continue
            new[k2] = v
        return new

    def put(f: pathlib.Path, raw: str, d, **kw) -> None:
        text = json.dumps(d, **{**_style(raw), **kw}) + "\n"
        if text != raw:
            out[f] = text

    for f in DENY_LISTS:
        if f.exists():
            raw = f.read_text()
            d = json.loads(raw)
            if any(o in d.get(cid, {}) for o in renames):
                d[cid] = moved(d[cid], lambda k: renames.get(k, k), merge=True)
                put(f, raw, d, sort_keys=True)  # link-judge.py writes both sorted
    run = MEASURE / cid
    for name in RUN_BY_NAME:
        f = run / name
        if f.exists():
            raw = f.read_text()
            d = json.loads(raw)
            if any(o in d for o in renames):
                put(f, raw, moved(d, lambda k: renames.get(k, k)))
    f = run / "recency.json"
    if f.exists():
        raw = f.read_text()
        d = json.loads(raw)
        if any(o in d.get("rises", {}) for o in renames):
            d["rises"] = moved(d["rises"], lambda k: renames.get(k, k))
            put(f, raw, d)
    f = run / EVIDENCE  # answer -> [records]: both names' records, when the new name already had some
    if f.exists():
        raw = f.read_text()
        d = json.loads(raw)
        if any(o in d for o in renames):
            put(f, raw, _carried(d, renames), ensure_ascii=False, sort_keys=True)
    f = run / "tag-judge.json"  # "<answer>\t<tag>" -> verdict, which repeats the answer
    if f.exists():
        raw = f.read_text()
        d = json.loads(raw)

        def key(k: str) -> str:
            n, tab, tag = k.partition("\t")
            return renames.get(n, n) + tab + tag
        if any(key(k) != k for k in d):
            d = moved(d, key)
            for v in d.values():
                if isinstance(v, dict) and v.get("answer") in renames:
                    v["answer"] = renames[v["answer"]]
            put(f, raw, d)
    return out


def _check_record(r) -> None:
    """provenance.check, without importing it (provenance imports misses, which imports this module)."""
    if not isinstance(r, dict) or set(r) - {"source", "via", "when", "text", "under"} or not {"source", "via", "when"} <= set(r) \
            or not all(isinstance(v, str) and v.strip() for v in r.values()) or not re.match(r"^\d{4}-\d{2}-\d{2}$", r["when"]):
        raise BankEditError(f"not an evidence record (source, via, when YYYY-MM-DD; optional text, under): {r!r}")


def _joined(*lists: list[dict]) -> list[dict]:
    """Records of several lists, each once, in order."""
    out: list[dict] = []
    for lst in lists:
        out += [r for r in lst if r not in out]
    return out


def _carried(store: dict, renames: dict[str, str]) -> dict:
    out: dict = {}
    for k, v in store.items():
        k2 = renames.get(k, k)
        out[k2] = _joined(out.get(k2, []), v)
    return out


def evidence_text(cid: str, before: "Bank", after: "Bank", raw: str | None, new: dict[str, list[dict]],
                  inbox_renames: dict[str, str], orphans: dict | None = None) -> str | None:
    """The new text of measure/<id>/inbox-evidence.json for an edit (None: unchanged), from `raw` (the file as it is,
    or as carry_renames left it for the tier renames). Adds `new`, carries Inbox renames, and moves a record whose
    line went away under a name that is now an alias (a merge, inbox-triage's alias fold) to that line; a line that
    left the bank takes its records with it (inbox-triage keeps rejected lines in design/inbox-rejected/). Raises
    when a line new to the Inbox has no record: every writer says where its lines came from. A record naming no line
    before or after the edit (the owner deleted the line by hand: an expected edit) goes into `orphans`
    ({name: records}) for the caller to archive."""
    store = json.loads(raw) if raw else {}
    store = _carried(store, inbox_renames)
    for name, recs in new.items():
        for r in recs:
            _check_record(r)
        store[name] = _joined(store.get(name, []), recs)
    was = {e.name for e in before.inbox()} | set(inbox_renames.values())
    bare = sorted(e.name for e in after.inbox() if e.name not in was and not store.get(e.name))
    if bare:
        raise BankEditError(f"{after.path.name}: new Inbox lines without a record of where they were found: {bare[:8]} "
                            f"(pass evidence: Bank.add_inbox / to_inbox, or write(evidence=...))")
    firsts = {e.name for lst in after.sections.values() for e in lst}
    first_of = {norm(e.name): e.name for lst in after.sections.values() for e in lst}  # a hand recase keeps its record
    alias_of = {norm(n): e.name for lst in after.sections.values() for e in lst for n in e.names[1:]}
    left = before.keys()  # every name the file held before this edit: a record of one that is gone left with it
    out = {k: v for k, v in store.items() if k in firsts}  # a line's own records first, then any folded into it
    stray = []
    for k, v in store.items():
        if k in firsts:
            continue
        k2 = first_of.get(norm(k)) or alias_of.get(norm(k))
        if k2 is not None:
            out[k2] = _joined(out.get(k2, []), v)
        elif norm(k) not in left and k not in new:
            stray.append(k)  # names no line, before or after: a line the owner removed by hand
    if stray:
        if orphans is None:
            raise BankEditError(f"{after.path.name}: records for {stray[:8]} name no line, and the caller keeps no orphans")
        orphans.update({k: store[k] for k in stray})
    if not raw and not out:
        return None
    text = json.dumps(out, indent=1, ensure_ascii=False, sort_keys=True) + "\n"
    return None if text == raw else text


def load_evidence(cid: str) -> dict[str, list[dict]]:
    """The category's Inbox evidence store ({} when none was written yet)."""
    f = MEASURE / cid / EVIDENCE
    return json.loads(f.read_text()) if f.exists() else {}


def add_inbox_evidence(cid: str, found: dict[str, list[dict]]) -> list[str]:
    """Where a guess was found again, for guesses already in the category's Inbox (by the game's key): their records
    join the Inbox line's (a sweep that meets a known Inbox name used to drop the find, so a line both inbox-triage
    judges left unsure never gained the new evidence that asks them again; review of f64a9609, 2026-12-14). Under the
    bank lock. Returns the Inbox lines (first names) that gained a record."""
    with bank_lock():
        bank = Bank(bank_file(cid))
        line_of = {norm(n): e.name for e in bank.sections.get("Inbox", []) for n in e.names}
        store = load_evidence(cid)
        gained: list[str] = []
        for guess, records in found.items():
            name = line_of.get(norm(guess))
            if name is None:
                continue
            records = bank._checked(name, records)
            joined = _joined(store.get(name, []), records)
            if joined != store.get(name, []):
                store[name] = joined
                gained.append(name)
        if gained:
            f = MEASURE / cid / EVIDENCE
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps(store, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
        return gained


def reindex() -> None:
    """npm run bank:index (bank/index.md is the game's manifest), under the bank lock (it reads every bank file);
    its output is the error when it fails."""
    def run():
        r = subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, capture_output=True, text=True)
        if r.returncode:
            raise BankEditError(f"npm run bank:index failed:\n{(r.stdout + r.stderr)[-3000:]}")
    if getattr(_held, "on", False):
        run()
    else:
        with bank_lock():
            run()


HOLDER = "NULLION_BANK_LOCK_PID"  # in a child's environment only: "my parent holds the bank lock for me"


def child_env() -> dict[str, str]:
    """The environment for a subprocess this thread starts (pipeline.sh passes it): it carries the lock to the child
    only when THIS thread holds it, so another thread's child never skips the lock."""
    env = dict(os.environ)
    env.pop(HOLDER, None)
    if getattr(_held, "on", False):
        env[HOLDER] = str(os.getpid())
    return env


@contextlib.contextmanager
def bank_lock():
    """The bank lock (pipeline.global_lock("bank") is this). flock belongs to an open file, so a script a stage runs
    while holding the lock would wait on its own parent forever: a process whose parent passed it the lock (HOLDER ==
    its parent's pid, set by child_env) runs under it instead of taking it. It is tracked per thread: another thread
    of the holder waits, as it must. Nesting it in one thread is a bug (it would deadlock): it raises."""
    if getattr(_held, "on", False):
        raise BankEditError("the bank lock is already held by this thread: an edit inside a locked block would deadlock")
    if os.environ.get(HOLDER) == str(os.getppid()):  # our parent holds it for us
        _held.on = True
        try:
            yield
        finally:
            _held.on = False
        return
    RUNS.mkdir(parents=True, exist_ok=True)
    with open(RUNS / ".bank.lock", "w") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        _held.on = True
        try:
            yield
        finally:
            _held.on = False
            fcntl.flock(f, fcntl.LOCK_UN)


def write(path: pathlib.Path, before: str, after: str, *, renames: dict[str, str] | None = None,
          owner: bool = False, index: bool = True, held: bool = False, approved: frozenset[str] = frozenset(),
          released: frozenset[str] = frozenset(), recased: dict[str, str] | None = None,
          evidence: dict[str, list[dict]] | None = None, inbox_renames: dict[str, str] | None = None,
          noted: frozenset[str] = frozenset(), quipped: frozenset[str] = frozenset()) -> list[str]:
    """Check and write one bank file edit, then keep bank/links and bank/search keyed to its tiers and
    measure/<id>/inbox-evidence.json to its lines. `before` is the text the edit was made from (a different file on
    disk is a stale edit). `evidence`: where the lines this edit puts in the Inbox were found (bank.evidence); every
    line new to the Inbox needs one. Returns the tiered answers new to the file: they need the names stages. `held`:
    the caller already holds the bank lock in this thread (checked)."""
    renames = renames or {}
    if held and not getattr(_held, "on", False):
        raise BankEditError("write(held=True) but this thread does not hold the bank lock")
    with (contextlib.nullcontext() if held else bank_lock()):
        if path.read_text() != before:
            raise BankEditError(f"{path.name}: the file changed since it was read: redo the edit on the new file")
        check(before, after, path, owner, approved, released, recased, noted, quipped)
        old = {e.name for _, e in Bank(path, before).tiered()}
        new = {e.name for _, e in Bank(path, after).tiered()}
        for o, n in renames.items():
            if o not in old or n not in new:
                raise BankEditError(f"{path.name}: rename {o!r} -> {n!r} does not match the edit")
        cid = path.stem
        texts = {path: after, **carry_renames(cid, renames)}  # every file worked out before anything is written
        tl, both = MEASURE / cid / TRIAGE_LOG, {**renames, **(inbox_renames or {})}
        if both and tl.exists() and any(o in (log := json.loads(tl.read_text())) for o in both):
            joined = {k: sorted(v, key=lambda r: r["when"]) for k, v in _carried(log, both).items()}  # oldest first
            texts[tl] = json.dumps(joined, ensure_ascii=False, indent=1, sort_keys=True) + "\n"
        ev = MEASURE / cid / EVIDENCE
        orphans: dict = {}
        ev_text = evidence_text(cid, Bank(path, before), Bank(path, after),
                                texts.get(ev, ev.read_text() if ev.exists() else None), evidence or {}, inbox_renames or {},
                                orphans)
        if ev_text is not None:
            ev.parent.mkdir(parents=True, exist_ok=True)
            texts[ev] = ev_text
        if orphans:  # archived with the edit, in the same commit, and said: never dropped silently, never blocking
            of = ev.with_name(ORPHANS)
            arch = json.loads(of.read_text()) if of.exists() else {}
            today = datetime.date.today().isoformat()
            for k, recs in orphans.items():
                a = arch.setdefault(k, {"archived": today, "why": "line gone before this edit", "records": []})
                a["records"] = _joined(a["records"], recs)
            texts[of] = json.dumps(arch, indent=1, ensure_ascii=False, sort_keys=True) + "\n"
            print(f"{path.name}: archived the evidence records of {len(orphans)} Inbox lines removed by hand "
                  f"({', '.join(sorted(orphans)[:5])}) to measure/{cid}/{ORPHANS}", file=sys.stderr, flush=True)
        for sub in ("links", "search"):
            f = REPO / "bank" / sub / f"{cid}.json"
            if not f.exists():
                continue
            raw = f.read_text()
            d = json.loads(raw)
            tbl = d["answers"] if sub == "links" else d
            for o, n in renames.items():
                if o in tbl:
                    tbl[n] = tbl.pop(o)
            for k in [k for k in tbl if k not in new]:
                tbl.pop(k)
            texts[f] = _json_text(d, raw)
        _commit(texts)
        if index:
            reindex()
    return sorted(new - old - set(renames.values()))


def edit(cid: str, fn, *, owner: bool = False, index: bool = True) -> tuple[object, list[str]]:
    """Read the bank, let `fn(bank)` edit it, write it through the gate. Returns (fn's result, answers needing names)."""
    path = bank_file(cid)
    bank = Bank(path)
    result = fn(bank)
    after = bank.render()
    if after == bank.text:
        return result, []
    return result, write_bank(bank, owner=owner, index=index)


def write_bank(bank: Bank, **kw) -> list[str]:
    """write() for an edited Bank: its renames, recasings, Inbox renames and Inbox evidence go with it."""
    return write(bank.path, bank.text, bank.render(), renames=bank.renames, recased=bank.recased,
                 evidence=bank.evidence, inbox_renames=bank.inbox_renames, **kw)
