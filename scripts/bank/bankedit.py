"""The one way scripts edit a bank file (bank/<domain>/<id>.md), keeping bank/links and bank/search keyed to it. Stdlib.

Every script that rewrites a bank file goes through `write()`, which, under the bank lock:
  1. refuses a stale edit (the file changed since the caller read it);
  2. checks the owner's invariants against the file as it was:
     - a confirmed line (a tier line without " (auto)") is never moved, deleted or edited, except by appending
       aliases to it;
     - the Bit Flip and Works on my machine sections are not touched (`owner=True` lifts both rules for edits the
       owner asked for: repinning, re-picking Works on my machine);
     - no name or alias appears twice in the category (case-insensitive, tiers and Inbox: the game's loader rule);
     - only tier sections and the Inbox, in tier order;
  3. writes the file, then keeps the per-answer files in step: a tiered answer that is gone leaves bank/links and
     bank/search, a renamed one keeps its link and query under its new name (`renames`), and the answers that are new
     to the tiers are returned: the caller must run the names stages for them (pipeline NAME_STAGES, or
     inbox-triage.py --names-only), because a query or link cannot be invented here.

`Bank` parses a file into sections of entries and offers the edits the pipeline makes (move to the Inbox, promote,
remove, rename, add aliases, merge, change tier, add to the Inbox); `render()` writes tiers in order, creating a
missing tier section and dropping one left empty. Edits on a Bank never touch the disk: pass `bank.render()` to
`write()` with `bank.renames`.
"""
import contextlib
import fcntl
import json
import os
import pathlib
import re
import subprocess
import threading
from dataclasses import dataclass, field

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
RUNS = HERE / "runs"  # the lock file pipeline.global_lock("bank") uses: one lock for every bank writer
_held = threading.local()

TIERS = ["Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak", "Race condition", "Heisenbug",
         "Bit Flip"]
OWNER = {"Bit Flip", "Works on my machine"}
SUGGEST = {"Off-by-one": "off-by-one", "Null pointer exception": "npe", "Memory leak": "leak",
           "Race condition": "race", "Heisenbug": "heisenbug"}  # the tiers a script may suggest or fill
HEADING = {v: k for k, v in SUGGEST.items()}
AUTO = re.compile(r"\s+\(auto\)$")
SUGGESTED = re.compile(r"^(.*?)\s+\(suggested: ([a-z-]+)\)$")


class BankEditError(Exception):
    """An edit that would break an invariant, or a stale or unknown target: nothing was written."""


@dataclass
class Entry:
    names: list[str]
    auto: bool = False  # tier lines only
    suggested: str | None = None  # Inbox lines only
    notes: list[str] = field(default_factory=list)  # the indented lines under it, kept verbatim

    @property
    def name(self) -> str:
        return self.names[0]

    def line(self, section: str) -> str:
        body = " | ".join(self.names)
        if section == "Inbox":
            return f"- {body}" + (f" (suggested: {self.suggested})" if self.suggested else "")
        return f"- {body}" + (" (auto)" if self.auto else "")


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
        self.placeholders: set[str] = set()  # sections that were empty as read (a draft's ## Works on my machine): kept
        sec = None
        for l in self.text.split("\n"):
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
                    self.sections[sec].append(Entry(split(names), suggested=sug))
                else:
                    auto = bool(AUTO.search(body))
                    self.sections[sec].append(Entry(split(AUTO.sub("", body)), auto=auto))
            elif l.startswith("  ") and l.strip():
                if not self.sections[sec]:
                    raise BankEditError(f"{path.name}: an indented line before any entry in {sec!r}: {l!r}")
                self.sections[sec][-1].notes.append(l)
            elif l.strip():
                raise BankEditError(f"{path.name}: unexpected line in {sec!r}: {l!r}")
        self.placeholders = {s for s, lst in self.sections.items() if not lst}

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

    def to_inbox(self, name: str) -> str:
        """An (auto) tier line to the Inbox, suggested its tier. Returns the tier it left."""
        s, e = self.find(name, "tiers")
        if not e.auto or s in OWNER:
            raise BankEditError(f"{self.path.name}: {name!r} is a confirmed or owner line; only (auto) lines move")
        self.sections[s].remove(e)
        self.sections.setdefault("Inbox", []).append(Entry(e.names, suggested=SUGGEST[s]))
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

    def rename(self, old: str, new: str, keep_old_as_alias: bool = True) -> None:
        """A new first name for an (auto) or Inbox line; the old one stays as an alias by default."""
        s, e = self.find(old)
        if s != "Inbox" and (not e.auto or s in OWNER):
            raise BankEditError(f"{self.path.name}: {old!r} is a confirmed or owner line; scripts never rename those")
        rest = [n for n in e.names[1:] if norm(n) != norm(new)]
        e.names = [new, *([old] if keep_old_as_alias and norm(old) != norm(new) else []), *rest]
        if s != "Inbox":
            self.renames[old] = new

    def add_aliases(self, name: str, aliases: list[str]) -> list[str]:
        """Append aliases to a tier line (confirmed lines too: the one edit allowed on them; never an owner line).
        Aliases any entry already holds are skipped. Returns the ones added."""
        s, e = self.find(name, "tiers")
        if s in OWNER:
            raise BankEditError(f"{self.path.name}: {name!r} is the owner's pick; scripts do not add to it")
        taken, new = self.keys(), []
        for a in aliases:
            if a.strip() and norm(a) not in taken:
                new.append(a.strip())
                taken.add(norm(a))
        e.names += new
        return new

    def merge(self, keep: str, gone: str) -> None:
        """Fold (auto) line `gone` into tier line `keep`: its names become aliases, its line goes."""
        sg, eg = self.find(gone, "tiers")
        if not eg.auto or sg in OWNER:
            raise BankEditError(f"{self.path.name}: {gone!r} is a confirmed or owner line; only (auto) lines merge away")
        self.sections[sg].remove(eg)
        self.add_aliases(keep, eg.names)

    def drop_aliases(self, name: str, aliases: set[str]) -> None:
        """Remove wrong aliases from an (auto) tier line (never its name; never a confirmed or owner line)."""
        s, e = self.find(name, "tiers")
        if not e.auto or s in OWNER:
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

    def add_inbox(self, names: list[str], suggested: str | None) -> bool:
        """A new Inbox line, unless one of its names is already in the category. Returns whether it was added."""
        if {norm(n) for n in names} & self.keys():
            return False
        self.sections.setdefault("Inbox", []).append(Entry(list(names), suggested=suggested))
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
            out += ["", f"## {s}"]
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


def check(before: str, after: str, path: pathlib.Path, owner: bool = False) -> None:
    """The invariants write() enforces (raises BankEditError). Exposed for tests and dry runs."""
    b, a = Bank(path, before), Bank(path, after)
    if [l for l in b.head if l.strip()] != [l for l in a.head if l.strip()]:
        raise BankEditError(f"{path.name}: the title, id line or accepts changed")
    order = [s for s in a.sections]
    if order != sorted(order, key=lambda s: TIERS.index(s) if s in TIERS else len(TIERS)):
        raise BankEditError(f"{path.name}: sections out of order: {order}")
    if not owner:
        for s in OWNER:
            if [(e.names, e.notes) for e in b.sections.get(s, [])] != [(e.names, e.notes) for e in a.sections.get(s, [])]:
                raise BankEditError(f"{path.name}: the owner's {s} section changed (pass owner=True for an owner-asked edit)")
        after_by_name = {e.name: (s, e) for s, e in a.tiered()}
        for s, e in b.tiered():
            if e.auto:
                continue
            got = after_by_name.get(e.name)
            if got is None:
                raise BankEditError(f"{path.name}: confirmed line {e.name!r} ({s}) is gone: scripts never move or delete one")
            s2, e2 = got
            if s2 != s or e2.auto or e2.names[:len(e.names)] != e.names or e2.notes != e.notes:
                raise BankEditError(f"{path.name}: confirmed line {e.name!r} changed beyond appended aliases "
                                    f"({s} {e.names} -> {s2} {e2.names}{' (auto)' if e2.auto else ''})")
    seen: dict[str, str] = {}
    for s, lst in a.sections.items():
        for e in lst:
            for n in e.names:
                if norm(n) in seen:
                    raise BankEditError(f"{path.name}: {n!r} ({s}) already appears as {seen[norm(n)]!r}: duplicate key")
                seen[norm(n)] = f"{e.name} ({s})"


def bank_file(cid: str) -> pathlib.Path:
    hits = [h for h in (REPO / "bank").glob(f"*/{cid}.md") if h.parent.name not in ("reports", "links", "search", "sources")]
    if len(hits) != 1:
        raise BankEditError(f"{cid}: expected one bank file bank/<domain>/{cid}.md, found {len(hits)}")
    return hits[0]


def _dump(path: pathlib.Path, obj, like: str) -> None:
    """Write JSON in the style the file already has (bank/links escapes non-ASCII, bank/search does not)."""
    path.write_text(json.dumps(obj, indent=1, ensure_ascii="\\u" in like) + "\n")


def reindex() -> None:
    """npm run bank:index (bank/index.md is the game's manifest); its output is the error when it fails."""
    r = subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, capture_output=True, text=True)
    if r.returncode:
        raise BankEditError(f"npm run bank:index failed:\n{(r.stdout + r.stderr)[-3000:]}")


HOLDER = "NULLION_BANK_LOCK_PID"  # set while a process holds the bank lock; its child processes inherit it


@contextlib.contextmanager
def bank_lock():
    """The bank lock (pipeline.global_lock("bank") is this). flock belongs to an open file, so a script a stage runs
    while holding the lock would wait on its own parent forever: a process whose inherited HOLDER is another (its
    ancestor's) pid runs under that lock instead of taking it. Threads share their process's pid, so another thread
    still waits for the lock, as it must. In one thread, nesting is a bug (it would deadlock): it raises instead."""
    holder = os.environ.get(HOLDER)
    if holder and holder != str(os.getpid()):
        yield  # an ancestor process holds it for us
        return
    if getattr(_held, "on", False):
        raise BankEditError("the bank lock is already held by this thread: an edit inside a locked block would deadlock")
    RUNS.mkdir(parents=True, exist_ok=True)
    with open(RUNS / ".bank.lock", "w") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        prev = os.environ.get(HOLDER)
        os.environ[HOLDER] = str(os.getpid())
        _held.on = True
        try:
            yield
        finally:
            _held.on = False
            if prev is None:
                os.environ.pop(HOLDER, None)
            else:
                os.environ[HOLDER] = prev
            fcntl.flock(f, fcntl.LOCK_UN)


def write(path: pathlib.Path, before: str, after: str, *, renames: dict[str, str] | None = None,
          owner: bool = False, index: bool = True, held: bool = False) -> list[str]:
    """Check and write one bank file edit, then keep bank/links and bank/search keyed to its tiers. `before` is the
    text the edit was made from (a different file on disk is a stale edit). Returns the tiered answers new to the
    file: they need the names stages. `held`: the caller already holds the bank lock in this thread (checked)."""
    renames = renames or {}
    if held and not getattr(_held, "on", False) and not os.environ.get(HOLDER):
        raise BankEditError("write(held=True) without the bank lock held")
    with (contextlib.nullcontext() if held else bank_lock()):
        if path.read_text() != before:
            raise BankEditError(f"{path.name}: the file changed since it was read: redo the edit on the new file")
        check(before, after, path, owner)
        old = {e.name for _, e in Bank(path, before).tiered()}
        new = {e.name for _, e in Bank(path, after).tiered()}
        for o, n in renames.items():
            if o not in old or n not in new:
                raise BankEditError(f"{path.name}: rename {o!r} -> {n!r} does not match the edit")
        path.write_text(after)
        cid = path.stem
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
            _dump(f, d, raw)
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
    return result, write(path, bank.text, after, renames=bank.renames, owner=owner, index=index)
