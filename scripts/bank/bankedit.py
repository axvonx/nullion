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
COMMENT = re.compile(r"^\s*<!--.*-->\s*$")  # skipped by the loader (src/data/bank-format.ts)
NOTE = re.compile(r"^\s+note: ")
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
        self.leads: dict[str, list[str]] = {}  # comment lines between a section heading and its first entry
        sec, prev = None, ""
        for l in self.text.split("\n"):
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
                    self.sections[sec].append(Entry(split(names), suggested=sug))
                else:
                    auto = bool(AUTO.search(body))
                    self.sections[sec].append(Entry(split(AUTO.sub("", body)), auto=auto))
            elif NOTE.match(l):  # the loader's rule: one note, directly under a tiered answer
                last = self.sections[sec][-1] if self.sections[sec] else None
                if sec == "Inbox" or last is None or not prev.startswith("- ") or any(NOTE.match(x) for x in last.notes):
                    raise BankEditError(f"{path.name}: a note must sit directly under a tiered answer, once: {l!r}")
                last.notes.append(l)
            elif l.strip():
                raise BankEditError(f"{path.name}: unexpected line in {sec!r}: {l!r}")
            prev = l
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
        if any(NOTE.match(x) for x in e.notes):  # the Inbox holds no notes: dropping one would lose it unseen
            raise BankEditError(f"{self.path.name}: {name!r} has a note; move it to the Inbox by hand")
        self.sections[s].remove(e)
        self.sections.setdefault("Inbox", []).append(Entry(e.names, suggested=SUGGEST[s], notes=e.notes))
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
          released: frozenset[str] = frozenset()) -> None:
    """The invariants write() enforces (raises BankEditError). Exposed for tests and dry runs.

    Every confirmed line (tier line without " (auto)"; the owner's picks are confirmed lines) keeps its names, in
    order, and its notes; it may only gain aliases. It stays in its section and stays confirmed, and nothing joins or
    leaves the Bit Flip and Works on my machine sections, unless `owner=True` (an owner-asked edit: the repin, the
    Works on my machine re-pick, a fresh draft's fill), which lets lines move INTO or OUT OF those two sections and
    nothing more: a confirmed line elsewhere is still held to the rule. `approved`: confirmed answers (by name, never
    a pick) the owner ticked for exactly this edit (a merge sheet): those may be merged away or lose an alias.
    `released`: the pipeline's own preliminary picks of a draft being restarted (pipeline --restart), which may be
    deleted; only with owner=True and only lines in the Bit Flip or Works on my machine sections."""
    b, a = Bank(path, before), Bank(path, after)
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
        got = after_by_name.get(e.name)
        if got is None:
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} ({s}) is gone: scripts never move or delete one")
        s2, e2 = got
        if e2.names[:len(e.names)] != e.names or e2.notes != e.notes:
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} changed beyond appended aliases "
                                f"({e.names} -> {e2.names}; notes {e.notes} -> {e2.notes})")
        if (s2 != s or e2.auto) and not (owner and (s in OWNER or s2 in OWNER)):
            raise BankEditError(f"{path.name}: confirmed line {e.name!r} moved {s} -> {s2}{' (auto)' if e2.auto else ''}: "
                                f"only an owner-asked edit moves a line into or out of the picks")
    if not owner:
        for s in OWNER:
            if [e.name for e in b.sections.get(s, [])] != [e.name for e in a.sections.get(s, [])]:
                raise BankEditError(f"{path.name}: the owner's {s} picks changed (an owner-asked edit passes owner=True)")
    for s in OWNER:
        if any(e.auto for e in a.sections.get(s, [])):
            raise BankEditError(f"{path.name}: {s} is picked by a person: no (auto) line there")
    if re.search(r"·\s*status:\s*approved\b", "\n".join(a.head)) and len(a.sections.get("Bit Flip", [])) != 1:
        raise BankEditError(f"{path.name}: an approved category needs exactly one Bit Flip answer")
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
          released: frozenset[str] = frozenset()) -> list[str]:
    """Check and write one bank file edit, then keep bank/links and bank/search keyed to its tiers. `before` is the
    text the edit was made from (a different file on disk is a stale edit). Returns the tiered answers new to the
    file: they need the names stages. `held`: the caller already holds the bank lock in this thread (checked)."""
    renames = renames or {}
    if held and not getattr(_held, "on", False):
        raise BankEditError("write(held=True) but this thread does not hold the bank lock")
    with (contextlib.nullcontext() if held else bank_lock()):
        if path.read_text() != before:
            raise BankEditError(f"{path.name}: the file changed since it was read: redo the edit on the new file")
        check(before, after, path, owner, approved, released)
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
