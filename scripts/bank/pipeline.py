#!/usr/bin/env python3
"""One resumable command per bank category: plan -> harvest -> filter -> compare -> escalate -> merge -> aliases ->
recall -> links -> precision -> search -> report. Stdlib only.

  python3 -I scripts/bank/pipeline.py <id> [--from <stage>] [--dry-run] [--force] [--restart]
  python3 -I scripts/bank/pipeline.py --batch N [--from-rank K] [--jobs J] [--dry-run]

Progress lives in scripts/bank/runs/<id>/state.json (per-stage status, timings, gates, warnings) and
scripts/bank/runs/<id>/logs/<stage>.log. A stage that is done is skipped on rerun; a stage that was interrupted or
failed runs again, and inside a stage finished sub-steps (a filter pass whose output validates) are reused.
`--from <stage>` forgets that stage and every later one. The first failing stage or gate stops the run with a
non-zero exit and a message; nothing is ever swallowed. The category stays `status: draft`: approval is a person's
(or the bank desk's) decision, and the Bit Flip / Works on my machine picks are listed in the report, not made.

A category's scope spec, scripts/bank/scopes/<id>.md (sub-kinds, In/Out rulings, examples per tier), is binding: every
LLM stage reads it, a new plan must say which source covers each sub-kind, and the recall gate needs it. An optional
"## Main sources" section (3 to 5 '- name: why' lines) names the sources the plan must harvest; the plan's "main"
object maps each one to plan sources and the plan check fails without it.

Stages (see STAGES below for the code):
  plan       draft scripts/bank/plans/<id>.json with pass A's model when missing (an LLM-drafted plan is flagged for review);
             needs the scope spec, and every sub-kind must be covered by a source
  harvest    scripts/harvest.py
  filter     two independent passes per batch with scripts/bank/prompts/filter.md: A and B both Claude Haiku by default;
             each accounts for every batch line (kept, or dropped with a reason: batch-NN.<a|b>-dropped.json)
  compare    scripts/compare-passes.py
  escalate   disputes via escalate.md (pass A's model); "confidence": "low" goes to the Inbox; drops with reasons in
             resolved-dropped.json
  merge      merge-mined.py, samename.py (Jev + a Haiku vet: new look-alikes vs each other and the tiers), score-candidates.py, npm run bank:index
  aliases    alias-pass.py --bare-only --with-search: other names players type, for entries the filter gave none, and
             every answer's web-search query in the same calls (bank/search/<id>.json)
  recall     one Haiku call (measure/<id>/memory.json): per sub-kind, answers players would type with a depth
             (off-by-one / npe = obvious, mid, deep) and sources that enumerate the sub-kind. From it, by script:
             the obvious list when there is none (obvious-draft/<id>.json; approval moves it to obvious/), applied by
             apply-obvious.py (gate: all covered, the Bit Flip not obvious); the head-recall probe (measure/<id>/probe.json;
             an owner-curated scripts/bank/probes/<id>.json replaces it), whose misses are judged (misses.triage) and
             real ones go to the Inbox (gate: the evidence head's playable share >= the bar calibrated for the probe writer, headrecall.py); the source-gap report (design/source-audit/)
  links      bank/links/<id>.json from the local Wikipedia index (no LLM; coverage is advisory; score.py reads it)
  precision  sample-precision.py, a Sonnet reviewer's verdicts with where each was found, score; gate: >= 90% members
  search     search-names.py for tier lines added after the aliases stage (usually none: no call), then
             source-names.py: the category's player-facing sources (bank/sources/<id>.json, up to 3, by answers
             drawn from each)
  report     bank/reports/<id>.md gets a "Pipeline report" section: gates, tier counts, pick shortlists
"""
import argparse
import collections
import concurrent.futures
import contextlib
import fcntl
import importlib.util
import json
import os
import pathlib
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import time
import urllib.parse
from datetime import datetime, timezone

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))  # python -I drops the script dir from sys.path
import wikilocal  # noqa: E402  # pyright: ignore[reportMissingImports]  (local Wikipedia category index)
import llm  # noqa: E402
import headrecall as HR  # noqa: E402  # pyright: ignore[reportMissingImports]  (head recall: evidence head, per-writer bar)
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]  (the bank lock and the one way to edit a bank file)
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]  (where Inbox lines were found)

CORPORA = pathlib.Path("~/nullion-corpora").expanduser()
RUNS = HERE / "runs"
MEASURE = BE.MEASURE  # what a run measured: tracked (runs/ is machine-local)
MINED = HERE / "mined"
PLANS = HERE / "plans"
OBVIOUS = HERE / "obvious"
OBVIOUS_DRAFT = HERE / "obvious-draft"  # drafts' lists: src/data/obvious.test.ts rejects lists in obvious/ for non-approved ones
PROMPTS = HERE / "prompts"
SCOPES = HERE / "scopes"
LADDER = ["off-by-one", "npe", "leak", "race", "heisenbug"]
# Not bumped any more (owner, 2026-12-21): the git commit each finished stage records (state.json) says which pipeline
# built a category. Runs from before versioning read as 0. History: docs/archive/bank-history.md, "Pipeline versions".
PIPELINE_VERSION = 1

STAGES = ["plan", "harvest", "filter", "compare", "escalate", "merge", "aliases", "recall", "links", "precision", "search", "report"]
TIER_HEADINGS = BE.TIERS
MIN_PRECISION = 0.9
MIN_ANSWERS = 40  # the roadmap's admission test: at least 40 answers
MIN_LINK_SHARE = 0.4  # the local index finds about half of the articles; below this is a warning, not a stop
MIN_FRESH_CANDIDATES = 10  # a fresh draft needs at least this many accepted candidates before pins are chosen
FILTER_WORKERS = 4
PROBE_MIN = 15  # the probe asks for about PROBE_SIZE; a small category (timekeeping bugs) honestly has fewer
PROBE_ROLE = "sonnet"  # writes the recall probe; the gate's bar is calibrated per writer (headrecall.py, 2026-12-02)
PROBE_SIZE = 60


def scope_text(cid: str) -> str | None:
    """The category's scope spec, or None for a category written before scope specs (an expected, legacy case)."""
    f = SCOPES / f"{cid}.md"
    return f.read_text().strip() if f.exists() else None


def scope_subkinds(text: str) -> list[str]:
    m = re.search(r"^## Sub-kinds\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    if not m:
        raise PipelineError("scope spec has no '## Sub-kinds' section")
    kinds = [l[2:].split(":", 1)[0].strip() for l in m.group(1).splitlines() if l.startswith("- ")]
    if len(kinds) < 2 or len(set(kinds)) != len(kinds):
        raise PipelineError(f"scope spec needs at least 2 distinct sub-kinds ('- name: description'), got {kinds}")
    return kinds


MIN_MAIN_SOURCES, MAX_MAIN_SOURCES = 3, 5


def scope_main_sources(text: str) -> list[str]:
    """The sources a scope spec names up front ("## Main sources", '- <name>: why it matters'), or [] for a spec
    without the section (written before it existed: an expected, legacy case). A section must name 3 to 5."""
    m = re.search(r"^## Main sources\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    if not m:
        return []
    names = [l[2:].split(":", 1)[0].strip() for l in m.group(1).splitlines() if l.startswith("- ")]
    if not MIN_MAIN_SOURCES <= len(names) <= MAX_MAIN_SOURCES or len(set(names)) != len(names) or not all(names):
        raise PipelineError(f"scope spec '## Main sources' needs {MIN_MAIN_SOURCES} to {MAX_MAIN_SOURCES} distinct "
                            f"'- name: why' lines, got {names}")
    return names


# Kinds of source a scope can promise its answers come from (GitHub #8; owner, 2026-12-11 and 2026-12-14). A card says
# it in one header line, `source kinds: papers or press; datasheets` (each "; " part one promise, met by any of its
# "or" kinds), written by scripts/bank/source-kinds.py and vetoable like any card line. A source's kind comes from its
# plan type, never from a label the plan gives it (a plan could call any Wikipedia category "press"). No plan type
# reads press, papers, datasheets or commercial-product lists yet, so today every promise is a gap: reported, not
# blocking, until such a type exists and is added to PLAN_TYPE_KINDS.
SOURCE_KINDS = ("press", "papers", "datasheets", "commercial")
PLAN_TYPE_KINDS: dict[str, frozenset[str]] = {}  # plan key ("wiki", "listings", ...) -> the kinds it reads


SOURCE_KINDS_LINE = re.compile(r"^source kinds: (.*)$", re.M)
SOURCE_KINDS_VETOED = "source kinds: none"  # the owner's veto: source-kinds.py never writes over it


def strip_source_kinds(text: str) -> str:
    """The card without its `source kinds:` line (what a judge reads, so it can't quote the line back)."""
    return re.sub(r"^source kinds: .*(?:\n|\Z)", "", text, flags=re.M)


def scope_source_kinds(text: str) -> list[list[str]]:
    """The card's `source kinds:` line as promises, each a list of alternative kinds; [] for a card without the line
    or with the veto `source kinds: none`. A near-miss spelling, a second line, an unknown kind or an empty part is a
    malformed card: it raises."""
    near = re.findall(r"^\s*source\s*kinds?\s*:.*$", text, re.M | re.I)
    exact = SOURCE_KINDS_LINE.findall(text)
    if len(near) != len(exact) or len(exact) > 1:
        raise PipelineError(f"card has {near}: exactly one line `source kinds: <kind> or <kind>; <kind>` (or none)")
    if not exact or exact[0] == "none":
        return []
    out: list[list[str]] = []
    for part in exact[0].split(";"):
        alts = [k.strip() for k in re.split(r"\s+or\s+|\s+or$|^or\s+", part.strip())]
        bad = [k for k in alts if k not in SOURCE_KINDS]
        if bad:
            raise PipelineError(f"card 'source kinds: {exact[0]}' has {bad}: the kinds are {', '.join(SOURCE_KINDS)}")
        out.append(alts)
    return out


def source_kind_gaps(scope: str, plan: dict) -> list[str]:
    """Each promise of the card's `source kinds:` line that no source of the plan reads, as "papers or press"."""
    have = set().union(*(PLAN_TYPE_KINDS.get(k, frozenset()) for k, v in plan.items() if v))
    return [" or ".join(alts) for alts in scope_source_kinds(scope) if not have & set(alts)]


def plan_source_ids(plan: dict) -> set[str]:
    """Every source of a plan under the id a plan's "main" mapping (and "covers") may use."""
    ids = {f"{l['repo']}/{l['path']}" for l in plan.get("listings", []) if isinstance(l, dict) and {"repo", "path"} <= set(l)}
    ids |= {c for c in plan.get("wiki", []) if isinstance(c, str)}
    ids |= {t for t in plan.get("wikilist", []) if isinstance(t, str)}
    ids |= {f"repology:{r['repo']}/{r['category']}" for r in plan.get("repology", []) if isinstance(r, dict) and {"repo", "category"} <= set(r)}
    ids |= {f"{e['tree']}/{e['file']}" for e in plan.get("extract", []) if isinstance(e, dict) and {"tree", "file"} <= set(e)}
    ids |= {t for t in plan.get("trees", []) if isinstance(t, str)}
    ids |= {k for k in (package_id(s) for s in plan.get("packages", [])) if k}
    return ids


def package_id(spec) -> str | None:
    if not isinstance(spec, dict):
        return None
    return {"google-fonts": "google-fonts"}.get(spec.get("source")) or (
        f"{spec['source']}:{spec['prefix']}" if spec.get("source") in ("homebrew-cask", "debian") and spec.get("prefix") else None)


def main_sources_note(cid: str) -> str:
    t = scope_text(cid)
    names = scope_main_sources(t) if t else []
    return ("" if not names else f"\nMAIN SOURCES: the scope spec names {names}. The plan MUST harvest every one of them and map "
            f"each in \"main\" (the plan may add more sources); a plan that leaves one out fails.\n")


def scope_block(cid: str) -> str:
    """Appended to every LLM prompt about the category: the spec overrides the model's own reading of the prompt."""
    t = scope_text(cid)
    return ("" if t is None else
            f"\n\nSCOPE SPEC for this category (binding: it overrides your own reading of the prompt; its In and Out "
            f"rulings decide membership, its sub-kinds say how wide the category is):\n{t}\n")


class PipelineError(RuntimeError):
    """A stage or gate failed. Message is what the person needs to see."""


def load_module(name: str, path: pathlib.Path):
    spec = importlib.util.spec_from_file_location(name, path)
    assert spec is not None and spec.loader is not None
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


# ---------------------------------------------------------------- bank file helpers

bank_files = BE.bank_files  # every category file by id: the one lookup (bankedit.py)


def bank_path(cid: str) -> pathlib.Path:
    try:
        return BE.bank_file(cid)
    except BE.BankEditError as e:
        raise PipelineError(str(e)) from e


def parse_bank(path: pathlib.Path) -> dict:
    """A category as plain data, read by bankedit.Bank (the one Python parser, held to the game's loader by
    src/data/bank-parity.test.ts). A file it cannot read raises PipelineError, for the per-category handlers."""
    try:
        b = BE.Bank(path)
    except BE.BankEditError as e:
        raise PipelineError(str(e)) from e
    tiers = {s: [{"name": e.name, "aliases": e.names[1:], "auto": e.auto} for e in b.sections[s]]
             for s in TIER_HEADINGS if b.sections.get(s)}
    return {"prompt": b.prompt, "status": b.status, "accepts": b.accepts, "tiers": tiers,
            "inbox": [e.line("Inbox")[2:] for e in b.inbox()]}


def answers_total(b: dict) -> int:
    return sum(len(v) for v in b["tiers"].values())


# ---------------------------------------------------------------- state

class Run:
    def __init__(self, cid: str):
        self.cid = cid
        self.dir = RUNS / cid
        self.measure = MEASURE / cid
        self.logs = self.dir / "logs"
        self.mined = MINED / cid
        self.bank = bank_path(cid)
        self.state_path = self.dir / "state.json"
        self._disk = self.state_path.read_text() if self.state_path.exists() else None  # what save() expects to find
        self.state = json.loads(self._disk) if self._disk is not None else {
            "id": cid, "stages": {}, "gates": {}, "warnings": []}

    def save(self) -> None:
        """Write state.json, only over the version this Run read or last wrote. Two runs on one category (resource.py
        and inbox-triage --approved, say) each hold the whole state in memory: a blind write would drop the other's
        stages and gates. The second writer fails loudly instead; code that lets a subprocess rewrite the state
        builds a new Run afterwards (resource.py after promote-inbox), as it must anyway to see the change."""
        self.dir.mkdir(parents=True, exist_ok=True)
        text = json.dumps(self.state, indent=1, ensure_ascii=False) + "\n"
        with open(self.dir / ".state.lock", "w") as f:
            fcntl.flock(f, fcntl.LOCK_EX)
            disk = self.state_path.read_text() if self.state_path.exists() else None
            if disk != self._disk:
                raise PipelineError(f"{self.cid}: state.json changed since this run read it: another run is working "
                                    f"on this category. Let it finish, then rerun this one.")
            BE.atomic_write(self.state_path, text)
            self._disk = text

    def log(self, stage: str) -> pathlib.Path:
        self.logs.mkdir(parents=True, exist_ok=True)
        return self.logs / f"{stage}.log"

    def status(self, stage: str) -> str:
        return self.state["stages"].get(stage, {}).get("status", "pending")

    def reset_from(self, stage: str) -> None:
        for s in STAGES[STAGES.index(stage):]:
            self.state["stages"].pop(s, None)
            self.state["gates"] = {k: v for k, v in self.state["gates"].items() if v.get("stage") != s}
            self.state["warnings"] = [w for w in self.state["warnings"] if w.get("stage") != s]

    def gate(self, stage: str, name: str, level: str, detail: str) -> None:
        """level: pass | warn | fail. A fail raises, after being recorded."""
        self.state["gates"][name] = {"stage": stage, "level": level, "detail": detail}
        self.save()
        if level == "fail":
            raise PipelineError(f"GATE FAILED: {name}: {detail}")

    def warn(self, stage: str, text: str) -> None:
        self.state["warnings"].append({"stage": stage, "text": text})
        self.save()

    def done(self) -> bool:
        return all(self.status(s) == "done" for s in STAGES)


@contextlib.contextmanager
def global_lock(name: str):
    """Serialises the steps that write shared files (bank files + index, the link cache) across parallel runs.
    The bank lock is bankedit's: it hands it to the scripts a stage runs while holding it (merge-mined, alias-pass,
    apply-obvious), which would otherwise wait on their own parent."""
    if name == "bank":
        with BE.bank_lock():
            yield
        return
    RUNS.mkdir(parents=True, exist_ok=True)
    with open(RUNS / f".{name}.lock", "w") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(f, fcntl.LOCK_UN)


def sh(run: Run, stage: str, cmd: list[str], *, timeout: int = 3600) -> str:
    """Run a command, append its output to the stage log, raise PipelineError (with the tail) on a non-zero exit."""
    t0 = time.time()
    r = llm.run_group(cmd, timeout=timeout, env=BE.child_env())  # a held bank lock passes to the script it runs
    with run.log(stage).open("a") as f:
        f.write(f"$ {' '.join(cmd)}  [{time.time() - t0:.0f}s, exit {r.returncode}]\n{r.stdout}{r.stderr}\n")
    if r.returncode != 0:
        tail = (r.stderr.strip() or r.stdout.strip())[-600:]
        raise PipelineError(f"`{' '.join(cmd[:4])}` exited {r.returncode}: {tail}")
    return r.stdout


def git_commit() -> str:
    """HEAD's short hash, with "+dirty" when the pipeline's own code (scripts/) has uncommitted changes."""
    head = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()
    dirty = subprocess.run(["git", "status", "--porcelain", "--", "scripts/*.py", "scripts/bank/*.py", "scripts/bank/prompts"],
                           cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()
    return head + ("+dirty" if dirty else "")


def stage_versions(state: dict) -> str:
    """The pipeline versions a category's finished stages were built with: "v1", or "v0 (unversioned) + v1" when mixed."""
    vs = sorted({e.get("pipeline", 0) for e in state.get("stages", {}).values() if e.get("status") == "done"})
    return " + ".join(f"v{v}" + (" (unversioned)" if v == 0 else "") for v in vs) or "none"


def py(run: Run, stage: str, script: str, *args: str) -> str:
    return sh(run, stage, [sys.executable, "-I", str(REPO / "scripts" / script), *args])


# ---------------------------------------------------------------- validators

def check_candidates(d, tag: str) -> list[dict]:
    if not isinstance(d, dict) or not isinstance(d.get(tag), list):
        raise ValueError(f"expected an object with a {tag!r} list")
    for c in d[tag]:
        if not isinstance(c, dict) or not isinstance(c.get("name"), str) or not c["name"].strip():
            raise ValueError(f"every candidate needs a name string, got {c!r}")
        if c.get("judge") not in LADDER:
            raise ValueError(f"{c['name']!r}: judge must be one of {LADDER}, got {c.get('judge')!r}")
        al = c.setdefault("aliases", [])
        if not isinstance(al, list) or not all(isinstance(a, str) for a in al):
            raise ValueError(f"{c['name']!r}: aliases must be a list of strings")
        if c.get("confidence") not in (None, "low", "high", "medium"):
            raise ValueError(f"{c['name']!r}: confidence must be 'low' or absent")
    for k in ("womm_candidates", "bitflip_candidates"):
        if k in d and not (isinstance(d[k], list) and all(isinstance(x, (str, dict)) for x in d[k])):
            raise ValueError(f"{k} must be a list of names")
    return d[tag]


def check_aliases(d) -> dict:
    if not isinstance(d, dict) or not all(isinstance(k, str) and isinstance(v, list) and all(isinstance(a, str) for a in v)
                                          for k, v in d.items()):
        raise ValueError("aliases must be an object {existing answer: [new aliases]}")
    return d


def write_json(path: pathlib.Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)  # measure/<id>/ is not made by Run (runs/<id>/ is)
    path.write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def valid_file(path: pathlib.Path, check) -> bool:
    try:
        check(json.loads(path.read_text()))
        return True
    except (OSError, ValueError, KeyError, TypeError):
        return False


# ---------------------------------------------------------------- stage: plan

PLAN_SCHEMA = """A plan is JSON: {
  "sparse":   [{"repo": "freebsd/freebsd-src", "dir": "freebsd", "paths": ["share/man/man9"]}],   optional: sparse clones into ~/nullion-corpora/src/<dir>
  "heads":    ["lock", "mutex"],          head-noun mining over "trees": phrases/identifiers that END in one of these
  "trees":    ["kernel", "src/freebsd"],  directories relative to ~/nullion-corpora (see the list below)
  "listings": [{"repo": "torvalds/linux", "path": "fs", "type": "dir"}],   GitHub API directory listings: the NAMES of the entries are the candidates
                                          (type "dir" lists subdirectories; type "file" lists files, extension dropped;
                                          optional "exclude": a regex, entry names it matches are dropped)
  "extract":  [{"tree": "src/complexity-zoology", "file": "data/classes.txt", "regex": "^(\\\\S+) : (.+?) :"}],
                                          a registry FILE in a local tree: one candidate per line matching the regex (groups joined with " - ")
  "repology": [{"repo": "gentoo", "category": "x11-terms"}],   a distro's package category (local Repology extract):
                                          its package names are candidates; best for software kinds; at least 8 projects
  "wiki":     ["Category:Disk scheduling algorithms"],   Wikipedia categories: their article titles are candidates
                                          (articles in the category and its direct subcategories; each must hold at least 8)
  "wikilist": ["List of Nvidia graphics processing units", "ANT catalog"]   Wikipedia LIST PAGES and catalog articles:
                                          every bullet, table row (first cell) and section heading is a candidate line;
                                          for members that have no article of their own (models, codenames, venues)
  "packages": [{"source": "google-fonts"}, {"source": "homebrew-cask", "prefix": "font-"}, {"source": "debian", "prefix": "fonts-"}]
                                          package registries (local corpora): every Google Fonts family; Homebrew casks / Debian
                                          packages whose name starts with the prefix (names cleaned to what a player types)
  "main":     {"<main source>": ["<source>", ...]}   required when the scope spec has a "## Main sources" section: for EVERY
                                          main source it names, the plan sources (an id as in "covers", "google-fonts",
                                          "homebrew-cask:font-", "debian:fonts-", "repology:<repo>/<category>") that ARE it; the plan may add more sources
  "covers":   {"<sub-kind>": ["<source>", ...]}   required when the category has a scope spec: for EVERY sub-kind, the
                                          sources above (repo/path, tree, or category title) that name its members
  "context":  ["file system"]             optional: scorer counts must co-occur with one of these phrases (for short proper nouns)
}
At least one of heads (with trees), listings, extract, wiki, wikilist, repology or packages. Source choice is the biggest lever on recall: prefer a listing whose
entry NAMES are the kinds themselves (one directory or file per compiler, per DNS record type, per codec...), in the
canonical project or registry repo. Several listings are fine. Mixed plans (listings + head-noun mining) are fine."""


def check_plan(plan, run: Run, kept: frozenset[str] = frozenset(), notes: list[str] | None = None,
               gaps: list[str] | None = None) -> None:
    """Raise ValueError on a plan the harvest can't use. `kept`: source ids a re-source carries over from the plan it
    extends; one that shrank upstream below the 8-name floor (openjdk's gc dir, 7) still counts while it resolves,
    noted in `notes` instead of failing (the floor screens new sources). `gaps`: only a re-source passes it; scope
    sub-kinds no source covers go there (the caller must report them) instead of failing, so the covered ones still
    grow. A new plan (the full pipeline) keeps the hard check."""
    keys = {"sparse", "heads", "trees", "listings", "extract", "wiki", "wikilist", "repology", "packages", "main", "covers", "context", "reference"}
    if not isinstance(plan, dict) or not set(plan) <= keys:
        raise ValueError(f"plan must be an object with only the keys {sorted(keys)}")
    if not any(plan.get(k) for k in ("listings", "extract", "wiki", "wikilist", "repology", "packages")) and not (plan.get("heads") and plan.get("trees")):
        raise ValueError("plan needs listings, extract, wiki, wikilist, repology, packages, or heads together with trees")
    scope = scope_text(run.cid)
    if scope is not None:
        for g in source_kind_gaps(scope, plan):  # reported, not blocking (see SOURCE_KINDS)
            if notes is not None:
                notes.append(f"source kind gap: the card promises answers from {g}, and no plan source reads that kind")
        main = scope_main_sources(scope)
        if main:
            have, known = plan.get("main"), plan_source_ids(plan)
            if not isinstance(have, dict):
                raise ValueError(f"the scope spec names main sources {main}: the plan needs a main object, one key per main source")
            missing = [k for k in main if not (isinstance(have.get(k), list) and have[k] and all(isinstance(x, str) for x in have[k]))]
            if missing:
                raise ValueError(f"main names no plan source for the scope's main sources {missing}: every main source the scope "
                                 f"names must be harvested (add the source to the plan and map it in main)")
            if set(have) - set(main):
                raise ValueError(f"main has keys the scope spec does not name: {sorted(set(have) - set(main))}")
            unknown = [x for k in main for x in have[k] if x not in known]
            if unknown:
                raise ValueError(f"main maps to ids that are not sources of this plan: {unknown} (plan sources: {sorted(known)})")
        cov = plan.get("covers")
        if not isinstance(cov, dict):
            raise ValueError("this category has a scope spec: the plan needs a covers object, one key per sub-kind")
        missing = [k for k in scope_subkinds(scope) if not (isinstance(cov.get(k), list) and cov[k] and all(isinstance(x, str) for x in cov[k]))]
        if missing and gaps is not None:
            gaps += missing
        elif missing:
            raise ValueError(f"covers names no source for these scope sub-kinds: {missing}. Add a source that lists them "
                             f"(a listing, a Wikipedia category, head nouns over a tree) and map it in covers")
    if plan.get("packages"):
        harvest = load_module("harvest", REPO / "scripts" / "harvest.py")
        for spec in plan["packages"]:
            if package_id(spec) is None:
                raise ValueError(f"packages entries are {{source: google-fonts}} or {{source: homebrew-cask|debian, prefix}}, got {spec!r}")
            try:
                n = len(harvest.package_members(spec))
            except RuntimeError as e:
                raise ValueError(str(e)) from e
            if n < 8:
                raise ValueError(f"packages source {spec} has only {n} names: not a useful source")
    if plan.get("repology"):
        idx = load_module("harvest", REPO / "scripts" / "harvest.py").repology_index()
        for spec in plan["repology"]:
            if not (isinstance(spec, dict) and set(spec) == {"repo", "category"}):
                raise ValueError(f"repology entries are {{repo, category}}, got {spec!r}")
            n = len(idx.get(f"{spec['repo']}\t{spec['category']}", []))
            if n < 8:
                raise ValueError(f"Repology {spec} has {n} projects (needs 8): use one from the suggested list")
    if plan.get("wiki"):
        # Models copy the suggestion's count into the title ("Category:X (40 articles)"): keep the title only.
        plan["wiki"] = [re.sub(r"\s*\(\d+ articles\)$", "", c) if isinstance(c, str) else c for c in plan["wiki"]]
    for cat in plan.get("wiki", []):
        if not (isinstance(cat, str) and cat.startswith("Category:")):
            raise ValueError(f"wiki entries are Wikipedia category titles starting with 'Category:', got {cat!r}")
        if WIKI_MAINTENANCE.search(cat):
            raise ValueError(f"wiki category {cat!r} is a Wikipedia maintenance category, not a kind of thing")
        # Exactly what harvest will list (articles here and in direct subcategories, no redirects or lists), from
        # the local index: the raw category count includes redirects, and let "ICL workstations" (4) pass as 8+.
        n = len(wikilocal.members(cat)[0])
        if n < 8 and not (cat in kept and n > 0):
            raise ValueError(f"wiki category {cat!r} has {n} articles (needs 8; check the exact title on Wikipedia)")
        if n < 8 and notes is not None:
            notes.append(f"kept plan source {cat} has {n} articles now (below the floor of 8 for a new source)")
        if n > MAX_WIKI_ARTICLES:
            raise ValueError(f"wiki category {cat!r} has {n} articles: too broad (at most {MAX_WIKI_ARTICLES}; "
                             "\"Windows software\" lists every program for Windows): pick a narrower one")
    for title in plan.get("wikilist", []):
        if not (isinstance(title, str) and title and not title.startswith("Category:")):
            raise ValueError(f"wikilist entries are Wikipedia page titles (not categories: those go in wiki), got {title!r}")
        try:  # exactly what harvest will read (fetched once, cached in the corpora)
            n = len(load_module("harvest", REPO / "scripts" / "harvest.py").wikilist_lines(title))
        except RuntimeError as e:
            raise ValueError(str(e)) from e
        if n < 8:
            raise ValueError(f"wikilist page {title!r} gives {n} entries (needs 8; check the exact title)")
    for l in plan.get("listings", []):
        if not (isinstance(l, dict) and {"repo", "path"} <= set(l) <= {"repo", "path", "type", "exclude"}
                and l.get("type", "dir") in ("dir", "file")):
            raise ValueError(f"bad listing {l!r}: need repo, path, type dir|file, optional exclude (a regex)")
        if "exclude" in l:
            try:
                re.compile(l["exclude"])
            except re.error as e:
                raise ValueError(f"listing {l['repo']}/{l['path']}: exclude is not a regex: {e}") from e
    sparse_dirs = {f"src/{s['dir']}" for s in plan.get("sparse", [])}
    for e in plan.get("extract", []):
        if not (isinstance(e, dict) and {"tree", "file", "regex"} <= set(e)):
            raise ValueError(f"extract entries are {{tree, file, regex}}, got {e!r}")
        if not (CORPORA / e["tree"] / e["file"]).is_file() and e["tree"] not in sparse_dirs:
            raise ValueError(f"extract file {e['tree']}/{e['file']} does not exist under ~/nullion-corpora (and no sparse "
                             f"entry creates {e['tree']}): use a file that exists, or add a sparse entry for it")
    for t in plan.get("trees", []):
        if not (CORPORA / t).exists() and t not in sparse_dirs:
            raise ValueError(f"tree {t!r} is neither in ~/nullion-corpora nor created by a sparse entry")
    if plan.get("heads") and not all(isinstance(h, str) for h in plan["heads"]):
        raise ValueError("heads must be strings")
    harvest = load_module("harvest", REPO / "scripts" / "harvest.py")
    for l in plan.get("listings", []):
        try:
            names = harvest.listing(l)
        except RuntimeError as e:
            raise ValueError(f"listing {l} does not resolve on GitHub: {e}") from e
        lid = f"{l['repo']}/{l['path']}"
        if len(names) < 8 and not (lid in kept and names):
            raise ValueError(f"listing {l} has only {len(names)} entries: not a useful source")
        if len(names) < 8 and notes is not None:
            notes.append(f"kept plan source {lid} lists {len(names)} entries now (below the floor of 8 for a new source)")


# Wikipedia's own bookkeeping categories (found by the category search, never a kind of anything).
WIKI_MAINTENANCE = re.compile(
    r"\b(Wikipedia|WikiProject|Webarchive|CS1)\b"          # bookkeeping by name
    r"|^Category:(Articles|Pages|All |Use )|\b(articles|pages|stubs|redirects)\b"  # "Articles with...", "Good articles"
    r"|[Tt]emplates$|Template-Class|[Hh]idden categories|[Ee]dit requests|[Cc]leanup"  # navbox templates, not "Template engines"
    r"|^Category:User [a-z]{2,3}(-[0-9N])?$|Wikipedians")  # user pages ("User sl-N"), not "User interfaces"
# A category this big ("Windows software", 20k titles) is every program on a platform, not a kind: listing it took
# minutes and its titles filled 11 of package-manager's 13 filter batches with noise.
MAX_WIKI_ARTICLES = 1500


def wiki_suggestions(cid: str, prompt: str) -> str:
    """Real Wikipedia categories for the prompt's subject and per scope sub-kind (the local category index: a title
    search, each with its article count), for the plan prompt: models guess category titles that do not exist
    ("Category:Init systems"), so we give them real ones."""
    subject = re.sub(r"^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?", "", prompt, flags=re.I).rstrip(".?!")
    lines, seen = [], set()

    def found(q: str, any_word: bool = False) -> list[str]:
        out = []
        for title, n in wikilocal.search_categories(q, 8, any_word):
            if title in seen or not 8 <= n <= MAX_WIKI_ARTICLES or WIKI_MAINTENANCE.search(title):
                continue
            seen.add(title)
            out.append(f"{title} ({n} articles)")
        return out[:5]
    # The subject itself first: a named set ("Turing Award winner") usually has the one category that lists exactly it.
    # An acronym in it is also searched spelled out, as the scope spec writes it ("FFT" -> "fast Fourier transform":
    # Wikipedia's category is "Fast Fourier transforms", which shares no word with "FFT algorithm").
    queries = [subject]
    words = re.findall(r"[A-Za-z][A-Za-z-]*", scope_text(cid) or "")
    for acro in re.findall(r"\b[A-Z]{2,6}\b", subject):
        for i in range(len(words) - len(acro) + 1):
            span = words[i:i + len(acro)]
            if "".join(w[0] for w in span).upper() == acro and not any(w.isupper() for w in span):
                queries.append(subject.replace(acro, " ".join(span)))
                queries.append(" ".join(span))  # the expansion alone: "Category:Markov chain Monte Carlo"
                break
    # All-words matches first, also without a generic last word (titles say "Fast Fourier transforms", not
    # "... transform algorithms"); any-word matches only after.
    bare = [re.sub(r"\s+(algorithm|method|technique|scheme|function|approach|rule|problem)s?$", "", q, flags=re.I) for q in queries]
    hits = ([h for q in queries for h in found(q)] + [h for q in bare if q not in queries for h in found(q)]
            + [h for q in queries for h in found(q, True)])
    lines.append(f"- the whole subject ({' / '.join(queries)}): {'; '.join(hits[:6]) or 'none found'}")
    for kind in scope_subkinds(scope_text(cid) or ""):
        hits = found(f"{kind} {subject}") + found(kind)
        lines.append(f"- {kind}: {'; '.join(hits[:5]) or 'none found: use a listing or head nouns'}")
    return "\n".join(lines)


# The title search above misses whenever a prompt's words are not a category's words ("music-making program" found
# Chair-making and Fire making, 2026-12-02; round 3's first plans each got one usable category and failed recall).
# The scope spec already lists real examples per sub-kind: the categories their articles sit in are real sources.
# Buckets every product falls into: they hold examples by accident, not by kind.
# "American inventions" is a bucket; "American technology company founders" is the source itself: people are filed by
# nationality first, so dropping every "American ..." hid the main categories of the people prompts (2026-12-30).
PEOPLE_NOUNS = (r"founders|executives|businesspeople|scientists|programmers|engineers|developers|designers|inventors|"
                r"researchers|cryptographers|mathematicians|hackers|cybercriminals")
EXAMPLE_BUCKETS = re.compile(r"^(Software using |Cross-platform|Free software programmed in|Products (introduced|and services)|"
                             r"\d{4}s? (software|introductions|establishments)|Internet properties|"
                             r"(American|British|Japanese) (?!.*\b(" + PEOPLE_NOUNS + r")\b)|"
                             r"Multilingual|Companies|Discontinued)", re.I)
EXAMPLE_SUFFIXES = (""," (software)", " (programming language)", " (video game)", " (company)", " (computing)")


def scope_examples(text: str) -> dict[str, list[str]]:
    """Sub-kind -> its example names, from the scope spec's `- <sub-kind>: A, B, C` lines (parentheticals dropped)."""
    m = re.search(r"^## Sub-kinds\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    out = {}
    for line in (m.group(1).splitlines() if m else []):
        if line.startswith("- ") and ":" in line:
            kind, _, ex = line[2:].partition(":")
            # a leading dot starts names such as .com and .NET (their Wikipedia titles too): keep it
            names = [re.sub(r"^\.+(?![.\w])", "", re.sub(r"\s*\(.*?\)", "", x).strip().rstrip(" .")).strip()
                     for x in re.split(r",|;", ex)]
            out[kind.strip()] = [n for n in names if 1 < len(n) < 60]
    return out


def example_categories(names: list[str], min_hits: int = 2) -> list[tuple[str, int, int]]:
    """Wikipedia categories holding at least `min_hits` of these example names' articles, most hits first:
    (category title, hits, article count). Disambiguation pages and maintenance categories are skipped."""
    hits: collections.Counter = collections.Counter()
    for n in names:
        cats: set[str] = set()
        for suf in EXAMPLE_SUFFIXES:
            t = wikilocal.resolve(n + suf)
            if t and not wikilocal.is_disambiguation(t):
                cats |= set(wikilocal.page_categories(t))
        hits.update(cats)
    out = []
    for c, k in hits.most_common():
        if k < min_hits:
            break
        title = "Category:" + c
        if WIKI_MAINTENANCE.search(title) or re.search(r"\b(births|deaths|alumni|people|companies|stubs|Commons|Wikidata|"
                                                       r"articles|pages|CS1|Webarchive|All |Use \w+ dates)\b", c) \
                or EXAMPLE_BUCKETS.search(c):
            continue
        n_art = wikilocal.article_count(c)
        if 8 <= n_art <= MAX_WIKI_ARTICLES:
            out.append((title, k, n_art))
    return out


def example_suggestions(cid: str) -> str:
    """For the plan prompt: per sub-kind, the real categories that hold its scope-spec examples."""
    ex = scope_examples(scope_text(cid) or "")
    lines = []
    for kind, names in ex.items():
        cats = example_categories(names)
        lines.append(f"- {kind}: " + ("; ".join(f"{t} ({k} of its {len(names)} examples; {n} articles)" for t, k, n in cats[:6])
                                      or "none hold 2+ of its examples"))
    return "\n".join(lines)


def repology_suggestions(cid: str, prompt: str) -> str:
    """Local Repology package categories whose name shares a word with the prompt's subject or a scope sub-kind, with
    project counts (local, instant): software kinds are listed by distros, so no repository path has to be guessed."""
    idx = load_module("harvest", REPO / "scripts" / "harvest.py").repology_index()
    subject = re.sub(r"^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?", "", prompt, flags=re.I).rstrip(".?!").lower()
    def match(text: str) -> set[str]:
        return {w[:4] for w in re.findall(r"[a-z]{4,}", text.lower())}
    # The prompt's own subject first ("terminal emulator" -> term, emul); sub-kind words only if that finds nothing.
    # Grouped by category NAME across distros: a naming convention many distros share (x11-terms, Terminals) is the
    # signal. Ranked by subject words matched, then by how many distros use the name; each shown with its largest repo.
    groups: dict[str, list[tuple[int, str, str]]] = {}
    for stems in (match(subject), match(" ".join(scope_subkinds(scope_text(cid) or "")))):
        for key, names in idx.items():
            repo, cat = key.split("\t", 1)
            if len(names) >= 8 and match(cat) & stems:
                groups.setdefault(cat.lower(), []).append((len(names), repo, cat))
        if groups:
            break
    ranked = sorted(groups.values(), key=lambda g: (-len(match(g[0][2]) & match(subject)), -len(g)))
    lines = []
    for g in ranked[:25]:
        n, r, c = max(g)
        lines.append(f'- {{"repo": "{r}", "category": "{c}"}} ({n} projects; {len(g)} distros use this category name)')
    return "\n".join(lines) or "- none found"


def stage_plan(run: Run) -> None:
    path = PLANS / f"{run.cid}.json"
    if path.exists():
        try:
            check_plan(json.loads(path.read_text()), run)
        except ValueError as e:
            raise PipelineError(f"{path.relative_to(REPO)} fails the plan check: {e}") from e
        run.state["plan_origin"] = "existing"
        return
    examples = []
    with_heads = [p for p in sorted(PLANS.glob("*.json")) if "heads" in json.loads(p.read_text())]
    with_list = [p for p in sorted(PLANS.glob("*.json")) if "heads" not in json.loads(p.read_text())]
    for p in with_heads[:2] + with_list[:3]:
        b = parse_bank(bank_path(p.stem))
        examples.append(f"Example, category {p.stem!r} ({b['prompt']}; accepts: {b['accepts']}):\n{p.read_text().strip()}")
    trees = sorted(x.name for x in (CORPORA / "src").iterdir()) if (CORPORA / "src").exists() else []
    b = parse_bank(run.bank)
    if scope_text(run.cid) is None:
        raise PipelineError(f"{run.cid}: no scope spec. Write scripts/bank/scopes/{run.cid}.md (sub-kinds, In/Out rulings, "
                            f"examples per tier; see scheduling-algorithm.md) before drafting a plan: the plan is chosen to cover it")
    run.dir.mkdir(parents=True, exist_ok=True)
    out = run.dir / "plan.draft.json"
    rejected = run.dir / "plan-rejected.json"
    feedback = ""
    if rejected.exists():
        r = json.loads(rejected.read_text())
        feedback = (f"\n\nA PREVIOUS PLAN FOR THIS CATEGORY FAILED: {r['error']}\nThat plan was:\n{json.dumps(r['plan'], indent=1)}\n"
                    "Choose sources that list this kind of thing directly (Wikipedia categories from the verified list, a "
                    "registry or listing), not ones that only mention it in passing.")
    prompt = f"""You are drafting a harvesting source plan for nullion, a computing-trivia game. Each category is a prompt that
accepts every NAMED KIND of something ("Name a type of lock"); we harvest a long deep tail of real names from public
source trees and registries, then filter with LLMs.

CATEGORY {run.cid!r}: prompt "{b['prompt']}"; accepts: {b['accepts'] or '(unstated)'}
Example answers already in its Inbox: {', '.join(i.split(' (suggested')[0] for i in b['inbox'][:12]) or 'none'}

{PLAN_SCHEMA}

Local trees available under ~/nullion-corpora: kernel (Linux Documentation), dblp, arxiv (titles/abstracts; not minable as trees),
and src/: {', '.join(trees)}. A sparse entry can clone other GitHub repos (small paths only: docs, man pages, registries).

{chr(10).join(examples)}

Rules: use real, public GitHub repositories and paths that you are confident exist. Every listing is verified with the
GitHub API right after you answer, and must return at least 8 entries. Don't invent paths. The sources together must
cover the WHOLE scope: a category's recall is capped by its sources (one ecosystem's tree, one library, one vendor's
list leaves the rest of the category out), so use as many sources as the scope's sub-kinds need, and fill "covers" with
every sub-kind of the scope spec mapped to the sources that name its members. Wikipedia categories ("wiki") are good for
kinds no single repo lists, but use ONLY titles from this verified list (searched just now; any other title fails):
{wiki_suggestions(run.cid, b['prompt'])}
Categories that actually hold the scope spec's own example answers (the strongest evidence a category lists this kind;
also verified, also usable):
{example_suggestions(run.cid)}
Wikipedia LIST pages ("wikilist": "List of Nvidia graphics processing units", "List of computer science conferences",
"ANT catalog") name members that have no article of their own (models, codenames, venues, catalog items), which no
category holds: add one for every sub-kind whose members live mostly in a list or table. Exact page titles only.
When the prompt names a closed set (award winners, a company's products, a decade's machines), the category that lists
exactly that set ("Category:Turing Award laureates") is the source; broad topic categories around it are not.
Category membership is noisy (people, companies, concepts): the filter passes remove those, so a broad category is fine,
up to {MAX_WIKI_ARTICLES} articles (bigger ones, like every program for a platform, are rejected).
For SOFTWARE kinds prefer local Repology package categories ("repology"): distros already list them, nothing is guessed.
Use ONLY entries from this verified local list (any other fails):
{repology_suggestions(run.cid, b['prompt'])}{scope_block(run.cid)}{main_sources_note(run.cid)}
{feedback}
Write ONLY the plan JSON to the file {out.relative_to(REPO)}. Reply with only "done"."""

    def validate(obj):
        check_plan(obj, run)
        return obj

    # Three retries, not one: a plan that must cover every sub-kind fails the check (or names a path that 404s) more
    # often than a one-source plan did, and each retry is told exactly what was wrong.
    # NULLION_PLAN_MODEL: a different model for this one judgement-heavy, token-light call (e.g. claude-sonnet-5-5),
    # without moving the token-heavy filter passes that share the pass-A role (docs/decisions.md: model per stage).
    plan = llm.call("gemini", prompt, validate, out_path=out, log=run.log("plan"), retries=3,
                    a_model=os.environ.get("NULLION_PLAN_MODEL") or None)
    PLANS.mkdir(parents=True, exist_ok=True)
    write_json(path, plan)
    out.unlink(missing_ok=True)
    run.state["plan_origin"] = "llm-drafted"
    run.warn("plan", f"scripts/bank/plans/{run.cid}.json was DRAFTED BY AN LLM: the owner may veto or edit it "
                     f"(rerun with --from harvest after editing)")


# ---------------------------------------------------------------- stage: harvest

# The drop files (batch-NN.<a|b>-dropped.json, resolved-[NN-]dropped.json) fall under "*.a-*.json" etc. and "resolved-*.json".
DERIVED = ("*.in.txt", "*.a-*.json", "*.b-*.json", "agreed-*.json", "disputed*.json", "resolved-*.json", "picks.json", "pins.json", "final.json",
           "sample*.json")


def clear_derived(run: Run) -> None:
    for pat in DERIVED:
        for f in run.mined.glob(pat):
            f.unlink()


def stage_harvest(run: Run, force: bool) -> None:
    derived = [f.name for pat in DERIVED for f in run.mined.glob(pat)] if run.mined.exists() else []
    if derived and not force:
        raise PipelineError(f"{run.mined.relative_to(REPO)} already holds hand-run outputs ({derived[:3]}...): "
                            f"rerun with --force to discard them and start this category over")
    clear_derived(run)
    out = py(run, "harvest", "harvest.py", run.cid)
    batches = sorted(run.mined.glob("batch-[0-9][0-9].txt"))
    lines = sum(len(b.read_text().splitlines()) for b in batches)
    if not batches or lines < 20:
        raise PipelineError(f"harvest produced {lines} lines in {len(batches)} batches: the plan's sources are too thin")
    run.state["harvest"] = {"batches": len(batches), "lines": lines, "summary": out.strip().splitlines()[0]}


# ---------------------------------------------------------------- stage: filter

FRESH_PICKS = """
This category has no tiered answers yet, so also propose:
- "womm_candidates": 3 kept names that are the cliché "I'm being clever" pick. That's the one many players
  reach for, thinking it's obscure: TempleOS for operating systems, RCU for locks, ReiserFS for filesystems.
  It is not merely a mid-tier name;
- "bitflip_candidates": 3 kept names that would make the most delightful single deep cut.
"""
LEADING_COUNT = re.compile(r"^\s*\d+\s+")


def filter_input(run: Run, batch: pathlib.Path) -> tuple[pathlib.Path, list[tuple[str, str]], list[str]]:
    """Write batch-NN.in.txt: the batch minus lines whose whole text (or the phrase after a file count) is already a
    tier key, so the filter never needs the bank. Every remaining line is numbered from 1 ("541: Marching cubes"), the
    numbers the reply must account for. Returns the file, its (source heading, line) pairs in number order, and the
    pruned lines."""
    misses = load_module("misses", HERE / "misses.py")  # norm = the game's normalize
    tier_keys = {misses.norm(n) for e in sum(parse_bank(run.bank)["tiers"].values(), []) for n in [e["name"], *e["aliases"]]}
    out, lines, pruned, head = [], [], [], "?"
    for line in batch.read_text().splitlines():
        if line.startswith("## "):
            out.append(line)
            head = line.removeprefix("## source:").strip()
            continue
        s = line.strip()
        if not s:
            continue
        if misses.norm(s) in tier_keys or misses.norm(LEADING_COUNT.sub("", s)) in tier_keys:
            pruned.append(s)
            continue
        lines.append((head, s))
        out.append(f"{len(lines)}: {s}")
    f = batch.with_name(f"{batch.stem}.in.txt")
    f.write_text("\n".join(out) + "\n")
    return f, lines, pruned


def filter_prompt(run: Run, batch_in: pathlib.Path, side: str, mode: str) -> str:
    template = (PROMPTS / "filter.md").read_text().split("\n---\n", 1)[1]
    b = parse_bank(run.bank)
    fresh = not any(b["tiers"].values())
    prefix = (run.mined / f"{batch_in.name.removesuffix('.in.txt')}.{side}").relative_to(REPO)
    text = (template.replace("{PROMPT}", b["prompt"]).replace("{ID}", run.cid)
            .replace("{ACCEPTS}", b["accepts"] or "any named kind of it")
            .replace("{BATCH_FILE}", str(batch_in.relative_to(REPO))).replace("OUT_PREFIX", str(prefix))
            .replace("{FRESH}", FRESH_PICKS if fresh else "")
            .replace("{FRESH_KEYS}", ', "womm_candidates": [...], "bitflip_candidates": [...]' if fresh else ""))
    text += scope_block(run.cid)
    if mode == "gemini":
        return text
    return f"""{text}

OUTPUT OVERRIDE (supersedes the last paragraph above): you have no file tools. The batch file's contents follow.
Do not write files. Reply with ONLY the JSON object {prefix}-candidates.json would contain, no prose, no code fence.

===== BATCH_FILE {batch_in.relative_to(REPO)} =====
{batch_in.read_text()}"""


def source_of(lines: list[tuple[str, str]], names: list[str]) -> str | None:
    """The first batch line naming the entry, as "<line> (<source>)": a line containing one of its names as whole
    words, else a line that is itself whole words of a name ("oracle" for Oracle Database, "sublime" for Sublime Text)."""
    keys = set().union(*(_norm(x) for x in names))
    for want in (lambda nl: any(k in nl for k in keys), lambda nl: any(nl.strip() and nl in k for k in keys)):
        for h, l in lines:
            if any(want(nl) for nl in _norm(LEADING_COUNT.sub("", l))):
                return f"{l} ({h})"
    return None


PRUNED_REASON = "already in the bank (script)"


def line_numbers(refs, n: int, where: str) -> list[int]:
    """A reply's line references (ints and "9-40" ranges) as line numbers, each within 1..n."""
    if not isinstance(refs, list):
        raise ValueError(f"{where}: expected a list of line numbers and \"a-b\" ranges, got {refs!r}")
    out: list[int] = []
    for r in refs:
        m = re.fullmatch(r"\s*(\d+)\s*(?:-\s*(\d+)\s*)?", r) if isinstance(r, str) else None
        if isinstance(r, int) and not isinstance(r, bool):
            lo = hi = r
        elif m and m[2] is None:  # "541": a model that quotes its numbers means the line, not a malformed reply
            lo = hi = int(m[1])
        elif m and int(m[1]) <= int(m[2]):
            lo, hi = int(m[1]), int(m[2])
        else:
            raise ValueError(f"{where}: {r!r} is not a line number or an \"a-b\" range")
        if lo < 1 or hi > n:
            raise ValueError(f"{where}: {r!r} is outside lines 1..{n}")
        out += range(lo, hi + 1)
    return out


def spans(ns) -> str:
    """Line numbers as short ranges, for error messages ("3-5, 9")."""
    ns, out = sorted(set(ns)), []
    for x in ns:
        if out and out[-1][1] == x - 1:
            out[-1][1] = x
        else:
            out.append([x, x])
    return ", ".join(f"{a}-{b}" if a != b else str(a) for a, b in out)


def check_coverage(kept_refs: dict[str, list[int]], drop: dict[str, list[int]], n: int, unit: str = "line") -> None:
    """Conservation (inbox-triage.py's contract): every input 1..n is kept or dropped, none is both, none is dropped
    twice, none is missing. A line naming two kept entries may be cited by both (filter only; escalate passes no such
    case: one dispute is one name). Raises ValueError naming the offending numbers."""
    kept = {x for refs in kept_refs.values() for x in refs}
    seen: dict[int, str] = {}
    twice = []
    for why, ns in drop.items():
        for x in ns:
            if x in seen:
                twice.append(x)
            seen[x] = why
    both = kept & set(seen)
    missing = set(range(1, n + 1)) - kept - set(seen)
    errs = []
    if missing:
        errs.append(f"{len(missing)} {unit}s neither kept nor dropped: {spans(missing)}")
    if twice:
        errs.append(f"{unit}s dropped twice: {spans(twice)}")
    if both:
        errs.append(f"{unit}s both kept and dropped: {spans(both)}")
    if errs:
        raise ValueError(f"every {unit} 1..{n} must be accounted for exactly once; " + "; ".join(errs))


def resolve_sources(d, cid: str, lines: list[tuple[str, str]]) -> tuple[dict, dict[str, list[int]]]:
    """Check the filter's reply and turn each entry's "lines" (the batch lines it came from; [] = kept from memory)
    into "evidence" (the shape compare, escalate and precision read): the batch line a script finds for it, "memory
    (no source)", or, when no line names it, the line the model cited, marked unverified. The reply must account for
    every numbered line (check_coverage). Returns the candidates (without "drop") and the drops, reason -> numbers."""
    check_candidates(d, cid)
    n = len(lines)
    if not isinstance(d.get("drop"), dict) or not all(isinstance(k, str) and k.strip() for k in d["drop"]):
        raise ValueError('needs "drop": {"<short reason>": [line numbers or "a-b" ranges], ...} ({} when every line is kept)')
    drop = {why.strip(): line_numbers(ns, n, f"drop {why!r}") for why, ns in d.pop("drop").items()}
    refs = {}
    for c in d[cid]:
        if "src" in c:
            raise ValueError(f'{c["name"]!r}: "src" is gone; give "lines": [the batch line numbers it comes from], [] if from memory')
        refs[c["name"]] = line_numbers(c.pop("lines", None), n, f'{c["name"]!r} "lines"')
    check_coverage(refs, drop, n)
    for c in d[cid]:
        cited = refs[c["name"]]
        c["evidence"] = ("memory (no source)" if not cited else source_of(lines, [c["name"], *c["aliases"]])
                         or "unverified: no line names it; the filter cites {} ({})".format(*reversed(lines[cited[0] - 1])))
    return d, drop


def check_dropped_file(d) -> dict:
    if not (isinstance(d, dict) and all(isinstance(k, str) and isinstance(v, list) and all(isinstance(x, str) for x in v)
                                        for k, v in d.items())):
        raise ValueError("a dropped file is {reason: [batch lines]}")
    return d


def filter_task(run: Run, batch: pathlib.Path, side: str) -> str:
    cand = run.mined / f"{batch.stem}.{side}-candidates.json"
    ali = run.mined / f"{batch.stem}.{side}-aliases.json"  # always {} now: existing answers are merge-mined's and samename's job
    drops = run.mined / f"{batch.stem}.{side}-dropped.json"  # every other batch line, by reason (2026-12-06)
    reusable = lambda: (valid_file(cand, lambda d: check_candidates(d, run.cid)) and valid_file(ali, check_aliases)  # noqa: E731
                        and valid_file(drops, check_dropped_file))
    if reusable():
        return f"{batch.stem}.{side}: reused"
    batch_in, lines, pruned = filter_input(run, batch)
    log = run.log("filter")
    validate = lambda obj: resolve_sources(obj, run.cid, lines)  # noqa: E731
    if side == "a":  # Gemini writes the file itself
        obj, drop = llm.call("gemini", filter_prompt(run, batch_in, "a", "gemini"), validate, out_path=cand, log=log)
    else:  # Haiku prints the object
        obj, drop = llm.call("haiku", filter_prompt(run, batch_in, "b", "haiku"), validate, log=log)
    by_reason = {why: [lines[x - 1][1] for x in ns] for why, ns in drop.items()}
    if pruned:
        by_reason.setdefault(PRUNED_REASON, []).extend(pruned)
    write_json(cand, obj)
    write_json(ali, {})
    write_json(drops, by_reason)  # last: reuse needs it, so a pass that died mid-write is redone
    return (f"{batch.stem}.{side}: {len(obj[run.cid])} kept, {sum(map(len, drop.values()))} dropped"
            + (f" ({len(pruned)} batch lines already in the bank)" if pruned else ""))


def stage_filter(run: Run) -> None:
    batches = sorted(run.mined.glob("batch-[0-9][0-9].txt"))
    if not batches:
        raise PipelineError(f"no batches in {run.mined.relative_to(REPO)}: harvest first")
    tasks = [(b, s) for b in batches for s in ("a", "b")]
    results = []
    with concurrent.futures.ThreadPoolExecutor(FILTER_WORKERS) as ex:
        futs = {ex.submit(filter_task, run, b, s): (b, s) for b, s in tasks}
        errors = []
        for f in concurrent.futures.as_completed(futs):
            try:
                r = f.result()
                results.append(r)
                print(f"  {run.cid}: {r}", flush=True)
            except Exception as e:  # collected so the other passes finish, then raised below
                errors.append(f"{futs[f][0].stem}.{futs[f][1]}: {e}")
    if errors:
        raise PipelineError("filter pass failed: " + "; ".join(errors))
    run.state["filter"] = sorted(results)
    kept = {s: sum(len(json.loads(f.read_text()).get(run.cid, [])) for f in run.mined.glob(f"batch-*.{s}-candidates.json"))
            for s in ("a", "b")}
    # Both passes keeping nothing means the sources never name this kind of thing (design-principle, 2026-11-27,
    # mined 161 "...rule" phrases from code trees): stop here, not three stages later at an empty pin choice.
    # A rerun over a bank that already holds the sources' answers keeps nothing new (the filter skips names already in
    # a tier section): that is not a bad plan.
    have = answers_total(parse_bank(run.bank))
    detail = f"pass A kept {kept['a']}, pass B kept {kept['b']} of {run.state['harvest']['lines']} harvested lines"
    if any(kept.values()):
        run.gate("filter", "filter kept", "pass", detail)
    elif have:
        run.gate("filter", "filter kept", "warn", f"{detail}: nothing new beyond the {have} answers already in the bank")
    else:
        run.gate("filter", "filter kept", "fail", f"{detail}: the plan's sources don't name this kind of thing; write a "
                 "plan that points at a list of them (listings or extract), then rerun with --from harvest")


# ---------------------------------------------------------------- stage: compare / escalate

def stage_compare(run: Run) -> None:
    (run.mined / "final.json").unlink(missing_ok=True)
    out = py(run, "compare", "compare-passes.py", run.cid)
    run.state["compare"] = out.strip().splitlines()[-1]


ESCALATE_CHUNK = 40  # disputes per call: typeface's 145 in one reply (~21k tokens of JSON) broke twice in a row


def check_resolution(d, cid: str, chunk: list[dict]) -> list[dict]:
    """An escalate chunk's reply must account for every dispute 1..len(chunk) exactly once: each kept entry names the
    disputes it resolves ("n": [numbers]), and "dropped" lists the rest with a reason. Returns the drops."""
    check_candidates(d, cid)
    k = len(chunk)
    dropped = d.get("dropped")
    if not isinstance(dropped, list) or not all(isinstance(x, dict) and isinstance(x.get("n"), int) and isinstance(x.get("why"), str)
                                                and x["why"].strip() for x in dropped):
        raise ValueError('needs "dropped": [{"n": <dispute number>, "why": "<reason>"}, ...] ([] when every dispute is kept)')
    refs = {}
    for c in d[cid]:
        refs[c["name"]] = line_numbers(c.get("n"), k, f'{c["name"]!r} "n"')
        if not refs[c["name"]]:
            raise ValueError(f'{c["name"]!r}: "n" must list the dispute numbers it resolves')
    cited = [x for ns in refs.values() for x in ns]
    if len(cited) != len(set(cited)):
        raise ValueError(f"disputes resolved by two kept entries: {spans(x for x in cited if cited.count(x) > 1)}")
    drop: dict[str, list[int]] = {}
    for x in dropped:
        line_numbers([x["n"]], k, "dropped")
        drop.setdefault(f"#{len(drop)}", []).append(x["n"])  # one key per drop, so a dispute dropped twice shows as twice
    check_coverage(refs, drop, k, unit="dispute")
    return dropped


def stage_escalate(run: Run) -> None:
    """Resolve the passes' disputes in chunks of ESCALATE_CHUNK (disputed-NN.json -> resolved-NN-*.json, reused when
    valid), then join them into resolved-candidates.json, resolved-aliases.json and resolved-dropped.json (each dropped
    dispute with its reason). A chunk's reply stays small, and a retry repeats one chunk, not every dispute."""
    disputed = json.loads((run.mined / "disputed.json").read_text())
    rc, ra, rd = run.mined / "resolved-candidates.json", run.mined / "resolved-aliases.json", run.mined / "resolved-dropped.json"
    if not disputed:
        write_json(rc, {run.cid: []})
        write_json(ra, {})
        write_json(rd, [])
        run.state["escalate"] = "no disputes"
        return
    b = parse_bank(run.bank)
    for f in (rc, ra, rd):
        f.unlink(missing_ok=True)
    text = (PROMPTS / "escalate.md").read_text()
    template = text.split("\n---\n")[-1] if "\n---\n" in text else text
    base = f"scripts/bank/mined/{run.cid}"
    kept_all: list[dict] = []
    aliases_all: dict[str, list[str]] = {}
    dropped_all: list[dict] = []
    for k in range(0, len(disputed), ESCALATE_CHUNK):
        n = k // ESCALATE_CHUNK
        chunk = [{"n": j + 1, **x} for j, x in enumerate(disputed[k:k + ESCALATE_CHUNK])]
        dp = run.mined / f"disputed-{n:02d}.json"
        crc, cra = run.mined / f"resolved-{n:02d}-candidates.json", run.mined / f"resolved-{n:02d}-aliases.json"
        crd = run.mined / f"resolved-{n:02d}-dropped.json"
        # A chunk's replies are reused only for the very disputes they decided: after a rerun from filter, chunk 00 can
        # hold 40 different disputes, and the old replies (numbered 1..40) would still pass check_resolution and pin
        # their kept entries and drop reasons on the wrong names (review, 2026-12-06).
        same = dp.exists() and json.loads(dp.read_text()) == chunk
        write_json(dp, chunk)

        def resolved(d, chunk=chunk, crd=crd):
            return check_resolution({**d, "dropped": json.loads(crd.read_text())}, run.cid, chunk)
        if not (same and valid_file(crc, resolved) and valid_file(cra, check_aliases)):
            for f in (crc, cra, crd):
                f.unlink(missing_ok=True)
            prompt = (template.replace("{PROMPT}", b["prompt"]).replace("{ID}", run.cid)
                      .replace(f"{base}/disputed.json", str(dp.relative_to(REPO)))
                      .replace(f"{base}/resolved-candidates.json", str(crc.relative_to(REPO)))
                      .replace(f"{base}/resolved-aliases.json", str(cra.relative_to(REPO)))) + scope_block(run.cid)
            prompt += (f"\n\nWrite the two files to exactly these paths: {crc.relative_to(REPO)} and {cra.relative_to(REPO)}. "
                       f"There are {len(chunk)} disputes, numbered 1..{len(chunk)}: decide every one (keep, keep with confidence "
                       f"low, or drop), each exactly once. Keep \"why\" at most 6 words.")

            def validate(obj, cra=cra, chunk=chunk):
                dropped = check_resolution(obj, run.cid, chunk)
                if not cra.exists():
                    raise ValueError(f"{cra.relative_to(REPO)} was not written (write {{}} if there are no aliases)")
                check_aliases(json.loads(cra.read_text()))
                return obj, dropped

            obj, dropped = llm.call("gemini", prompt, validate, out_path=crc, log=run.log("escalate"), also_out=[cra])
            write_json(crc, {key: v for key, v in obj.items() if key != "dropped"})
            write_json(crd, dropped)  # last: reuse needs it
        by_n = {x["n"]: x for x in chunk}
        kept_all += [{key: v for key, v in c.items() if key != "n"} for c in json.loads(crc.read_text())[run.cid]]
        dropped_all += [{"name": by_n[x["n"]]["name"], "why": x["why"], "batch": by_n[x["n"]]["batch"],
                         "a": (by_n[x["n"]]["a"] or {}).get("judge"), "b": (by_n[x["n"]]["b"] or {}).get("judge")}
                        for x in json.loads(crd.read_text())]
        for name, als in json.loads(cra.read_text()).items():
            aliases_all.setdefault(name, []).extend(a for a in als if a not in aliases_all.get(name, []))
    write_json(rc, {run.cid: kept_all})
    write_json(ra, aliases_all)
    write_json(rd, dropped_all)
    low = sum(1 for c in kept_all if c.get("confidence") == "low")
    run.state["escalate"] = (f"{len(disputed)} disputes in {-(-len(disputed) // ESCALATE_CHUNK)} calls -> {len(kept_all)} kept "
                             f"({low} low-confidence -> Inbox), {len(dropped_all)} dropped (resolved-dropped.json)")


# ---------------------------------------------------------------- stage: merge (+ score + index)

# Works on my machine is the "clever" pick (krillion's Too Clever). Owner rulings: 2026-11-29 one per question, a second
# only when two are equally iconic (lifted 2026-12-09: as many as are equally good, no cap); 2026-11-30 picks were handed out too freely: the pick needs player
# intent (said to seem smart), and none is the default (people categories almost always). The examples are the owner's
# own picks, split into the two kinds a calibration on them showed (joke picks are what the web jokes about; insider
# picks are not joked about at all, so no web count finds them: the rule and the sceptic below carry the judgement).
WOMM_RULE = """Works on my machine = the answer a player types TO BE CUTE, and the game answers back with a quip aimed at them.
(Owner, 2026-12-08, from krillion's own picks: Jensen Huang, Human, Dr Pepper; 100 picks ticked 2026-12-24.) It must
pass ALL THREE tests:
 1. Intent. The player types it with a grin. Only two kinds count:
    - joke: a famous oddity, a meme or a gotcha: bogosort, sleep sort and Stalin sort (sorting algorithm), Microsoft
      Excel (database), 418 I'm a teapot (HTTP status code), Papyrus (typeface), WTFPL (software license), IP over
      Avian Carriers (network protocol), TempleOS (operating system), IA-64 (instruction set, "the Itanic");
    - reach: the "obscure" or nostalgic pick everyone reaches for to look clever, so it isn't obscure at all: Dvorak
      (keyboard layout), Brainfuck (programming language), Zune (portable media player), Winamp (media player).
 2. Not a reward for knowing the field. If typing it shows real knowledge, it fails, however much insiders love it:
    futex (system call), rerere (git subcommand), RCU (lock), PAQ (compression), bhyve (hypervisor), SCUMM (game
    engine). Those are rare answers, and their tier already pays for them. A plain, sincere answer fails too.
 3. The quip writes itself. You can say in one short line, aimed at the player, why the answer is funny ("and you've
    told everyone you use it"). If the joke needs explaining, no pick.
Most categories have nothing that passes: say none rather than settle. People categories (pioneers, founders, figures)
get none, always. As many picks as are equally good (bogosort and sleep sort). Choose only from the answers given: a pun
that is not an answer (HTML for "Name a programming language", padlock for "Name a type of lock") is the owner's to
add, never yours."""
WOMM_KINDS = ("joke", "reach")


def womm_pick_ok(x, names: set[str]) -> bool:
    """A proposed Works on my machine pick: {name (a candidate), kind (WOMM_KINDS), why (who says it, and why)}."""
    return (isinstance(x, dict) and x.get("name") in names and x.get("kind") in WOMM_KINDS
            and isinstance(x.get("why"), str) and x["why"].strip() != "")


BITFLIP_RULE = """Bit Flip = the one answer per question that almost nobody types AND that has a story: when it is
revealed, a knowledgeable player thinks "oh, that's a great one", not "what is that?" (owner, 2026-12-02). First a gate,
then both halves:
 0. Member. It IS one of what the prompt asks for, judged against the accepts line and the scope, before rarity or
    story count: a protocol, technique, problem or tool that only concerns the kind is not a member (priority
    inheritance is a scheduling protocol applied to a mutex, not a type of lock, though the Mars Pathfinder story is
    great; owner, 2026-12-05). A non-member fails however good its story.
 1. Rare. Players almost never type it: no obvious, popular or textbook answer, nothing an ordinary tech-literate player
    would reach for (M-209 for historical cipher is famous, so it fails).
 2. Notable. It has a story, of one of these kinds, stated as a checkable fact:
    - first: a first or an origin (Atlas Supervisor for operating system: arguably the first OS);
    - feat: an astonishing achievement (mrustc for compiler: a Rust compiler in C++ that bootstraps Rust without Rust);
    - oddity: something strange about it (PC Weasel 2000 for graphics card: a video card that never draws anything; it
      turns the screen into a serial console; XSUSLDTRK for x86 instruction; the CueCat);
    - cautionary: a famous failure or lesson (the 1980 ARPANET routing collapse);
    - other: any other story people in the field retell (a lawsuit, a famous person behind it, a meme).
    Obscurity is NOT a story: "a niche library few have heard of" fails. A minor variant, a config key or a forgotten
    product with nothing remarkable about it fails however rare it is.
It differs from Works on my machine: those are answers clever players DO type to show off; a Bit Flip is one they
don't type, but recognise and enjoy once revealed."""


def bitflip_judge(prompt: str, accepts: str, current: str | None, candidates: list[str], scope: str, *,
                  role: str = "opus", log: pathlib.Path | None = None) -> dict:
    """Judge a category's Bit Flip under BITFLIP_RULE (owner, 2026-12-02: picks had become "very niche, not famous for
    anything"). Returns {"current": {verdict pass|fail, kind, famous_for, why} or None, "contenders": 2-3
    {name, kind, famous_for, why}, "recommended": name, "tricky": bool, "tricky_why": str}. The judge argues the
    sceptic's case first (merely obscure? actually common?). On the open-ended pick the owner wants Opus."""
    names = set(candidates) | ({current} if current else set())
    kinds = ("first", "feat", "oddity", "cautionary", "other")
    q = f"""For nullion, a computing-trivia game: category prompt "{prompt}" (accepts: {accepts or 'any named kind'}).
{scope}
{BITFLIP_RULE}

{f'The current Bit Flip is "{current}". Judge it first: argue the strongest case that it is not a member of the kind, merely obscure (no story) or not rare (players type it); then give the verdict (a non-member fails).' if current else 'There is no Bit Flip yet.'}
Then choose the 2-3 best Bit Flip contenders from the candidate answers below, best first, and recommend one. When the
current pick passes, it is the owner's confirmed choice: it is the first contender and the recommendation; if another
answer is clearly better, list it as a contender and set "tricky" so the owner decides. Each contender's "famous_for" is the story as one checkable sentence of fact;
"why" says why it is rare. Every contender must be a member ("member": true, with "member_why" naming what kind of thing it is); a candidate in the bank may still be a scope error, so check each. Only real, verifiable stories: if you are unsure a fact is true, do not use that answer.
Set "tricky" true when no candidate cleanly passes both halves (every story is thin, or every storied answer is too
well known) or when two contenders are genuinely equal; "tricky_why" then says what the owner must decide.
Candidate answers (the category's rarer tiers): {json.dumps(sorted(candidates), ensure_ascii=False)}
Reply with ONLY JSON: {{"current": {{"member": true|false, "member_why": "...", "verdict": "pass|fail", "kind": "{'|'.join(kinds)}|none", "famous_for": "...", "why": "..."}}{' ' if current else ' (null when there is no current pick)'},
"contenders": [{{"name": "<exact candidate name>", "member": true, "member_why": "...", "kind": "{'|'.join(kinds)}", "famous_for": "...", "why": "..."}}],
"recommended": "<one contender's name>", "tricky": true|false, "tricky_why": "<only when tricky>"}}"""

    def validate(o):
        cur, con = o.get("current"), o.get("contenders")
        if current and not (isinstance(cur, dict) and cur.get("verdict") in ("pass", "fail") and isinstance(cur.get("why"), str)):
            raise ValueError('"current" needs verdict pass|fail and why')
        if current and not (isinstance(cur.get("member"), bool) and str(cur.get("member_why") or "").strip()):
            raise ValueError('"current" needs "member" true|false and "member_why"')
        if current and cur["member"] is False and cur["verdict"] != "fail":
            raise ValueError(f'the current pick "{current}" is not a member of the kind: its verdict is fail')
        exact = {x.lower(): x for x in names}
        for c in con if isinstance(con, list) else []:  # a case-only difference is the same answer: the bank's spelling
            if isinstance(c, dict) and isinstance(c.get("name"), str) and c["name"] not in names and c["name"].lower() in exact:
                if o.get("recommended") == c["name"]:
                    o["recommended"] = exact[c["name"].lower()]
                c["name"] = exact[c["name"].lower()]
        unknown = [c.get("name") for c in con if isinstance(c, dict) and c.get("name") not in names] if isinstance(con, list) else []
        if unknown:
            raise ValueError(f"contenders must be candidate answers spelled exactly; not candidates: {unknown}")
        if not (isinstance(con, list) and 2 <= len(con) <= 3 and all(
                isinstance(c, dict) and c.get("name") in names and c.get("kind") in kinds
                and isinstance(c.get("famous_for"), str) and c["famous_for"].strip() for c in con)):
            raise ValueError(f'"contenders" needs 2-3 {{name (a candidate, spelled exactly), kind ({"|".join(kinds)}), famous_for, why}}')
        nonmembers = [c["name"] for c in con if c.get("member") is not True or not str(c.get("member_why") or "").strip()]
        if nonmembers:
            raise ValueError(f'every contender is a member of the kind ("member": true, with "member_why"); not: {nonmembers}')
        if len({c["name"] for c in con}) != len(con):
            raise ValueError("contenders must be distinct")
        if o.get("recommended") not in {c["name"] for c in con}:
            raise ValueError('"recommended" must be one of the contenders')
        if current and cur["verdict"] == "pass" and o["recommended"] != current:
            raise ValueError(f'the current pick "{current}" passes: recommend it (set "tricky" if another is clearly better)')
        if not isinstance(o.get("tricky"), bool) or (o["tricky"] and not str(o.get("tricky_why") or "").strip()):
            raise ValueError('"tricky" is true|false, with "tricky_why" when true')
    return llm.call(role, q, validate, log=log)


def womm_sceptic(prompt: str, picks: list[dict], *, log: pathlib.Path | None) -> tuple[list[dict], list[dict]]:
    """Sonnet argues against each proposed Works on my machine pick (owner, 2026-11-30: picks were too free). Returns
    (kept, dropped); each pick gains "sceptic": the one-sentence verdict. In doubt it drops: a missing pick costs the
    owner nothing, a weak one cheapens the tier."""
    if not picks:
        return [], []
    q = f"""You are the sceptic for nullion, a computing-trivia game. Category prompt: "{prompt}".
A proposer chose these "Works on my machine" picks:
{json.dumps(picks, ensure_ascii=False, indent=1)}

{WOMM_RULE}

Argue against each pick. First state the strongest case against it: that players type it sincerely, or that typing it
shows real knowledge of the field (test 2). If that case holds, drop it. Then say what makes it funny to someone who
has never worked in the field's internals, and what the quip would be (test 3): if you can't, drop it. A person fails. Keep a pick only if you would bet the owner of the game agrees; in doubt, drop it. Each "why" gives that
strongest case and whether it held.
Reply with ONLY JSON: {{"verdicts": [{{"name": "<name exactly as given>", "keep": true|false, "why": "one sentence"}}, ...]}}
with one verdict per pick."""
    want = [p["name"] for p in picks]

    def check(o):
        v = o.get("verdicts") if isinstance(o, dict) else None
        if not (isinstance(v, list) and all(isinstance(x, dict) and isinstance(x.get("name"), str) for x in v)
                and sorted(x["name"] for x in v) == sorted(want)
                and all(isinstance(x.get("keep"), bool) and isinstance(x.get("why"), str) and x["why"].strip() for x in v)):
            raise ValueError(f'need {{"verdicts": [{{name, keep, why}}]}} with exactly one verdict for each of {want}')
    o = llm.call("sonnet", q, check, log=log)
    verdict = {x["name"]: x for x in o["verdicts"]}
    kept, dropped = [], []
    for p in picks:
        (kept if verdict[p["name"]]["keep"] else dropped).append({**p, "sceptic": verdict[p["name"]]["why"]})
    return kept, dropped


def choose_pins(run: Run, data: dict) -> None:
    """Fresh draft: preliminary picks WITH REASONS for the owner to confirm or swap (owner, 2026-11-30): exactly one
    Bit Flip (always), 0 or more Works on my machine (WOMM_RULE; none, with the reason, when nothing is a real clever pick),
    and 2-3 contenders for each, each with a one-line reason. Haiku, from the two passes' proposals; written to
    mined/<id>/pins.json and the report, pinned in the bank file, flagged for the owner."""
    picks = json.loads((run.mined / "picks.json").read_text()) if (run.mined / "picks.json").exists() else {}
    names = {e["name"] for e in data[run.cid]}
    b = parse_bank(run.bank)
    prompt = f"""Prompt of a computing-trivia category: "{b['prompt']}". Accepted: {b['accepts'] or 'every named kind'}.
Two reviewers proposed rarity picks among these accepted answers. Make preliminary picks for the owner, who confirms or swaps them.
{BITFLIP_RULE}
Always pick exactly one Bit Flip.
{WOMM_RULE}
Proposed Bit Flip: {picks.get('bitflip_candidates', [])}
Proposed Works on my machine: {picks.get('womm_candidates', [])}
All candidate names: {sorted(names)}
Choose exactly ONE bitflip and 0 or more womm (none is the default; more than one only when equally good: then say why in womm_none), plus 2-3 bitflip
contenders: the runners-up the owner should weigh, and 0-3 womm contenders (only names that nearly pass both tests;
usually empty). Every womm pick and contender has "kind": "joke" or "reach", and its "why" says who would type it to
seem clever and why. A sceptic reviews every womm pick next. Every name spelled exactly as in
the candidate names; a name in at most one place. Each "why" is one short sentence on what makes it special for that
role (the story, the oddity, why players would or would not reach for it).{scope_block(run.cid)}
Reply with ONLY JSON: {{"bitflip": {{"name": "<name>", "why": "..."}}, "womm": [{{"name": "<name>", "kind": "joke|reach", "why": "..."}}, ...],
"womm_none": "<why, only when womm is empty>", "contenders": {{"bitflip": [{{"name": "...", "why": "..."}}, ...], "womm": [{{"name": "...", "kind": "joke|reach", "why": "..."}}, ...]}}}}"""

    def pick(x) -> bool:
        return isinstance(x, dict) and x.get("name") in names and isinstance(x.get("why"), str) and x["why"].strip() != ""

    def validate(o):
        if not isinstance(o, dict) or not pick(o.get("bitflip")):
            raise ValueError('need "bitflip": {name: <candidate name>, why: <reason>}')
        womm, con = o.get("womm"), o.get("contenders")
        if not (isinstance(womm, list) and all(womm_pick_ok(w, names) for w in womm)
                and len({w["name"] for w in womm}) == len(womm)):
            raise ValueError('"womm" must be a list of distinct {name, kind (joke|reach), why} with candidate names')
        if not womm and not (isinstance(o.get("womm_none"), str) and o["womm_none"].strip()):
            raise ValueError('no womm pick: say why in "womm_none"')
        if womm and o.get("womm_none"):
            raise ValueError('"womm_none" only when "womm" is empty')
        if not (isinstance(con, dict) and isinstance(con.get("bitflip"), list) and 2 <= len(con["bitflip"]) <= 3
                and all(pick(c) for c in con["bitflip"]) and isinstance(con.get("womm"), list) and len(con["womm"]) <= 3
                and all(womm_pick_ok(c, names) for c in con["womm"])):
            raise ValueError('"contenders" needs bitflip (2-3 {name, why}) and womm (0-3 {name, kind, why}) lists')
        used = [o["bitflip"]["name"], *[w["name"] for w in womm], *[c["name"] for k in ("bitflip", "womm") for c in con[k]]]
        if len(used) != len(set(used)):
            raise ValueError("a name may appear in only one place (pick or contender)")

    o = llm.call("haiku", prompt, validate, log=run.log("merge"))
    # The Bit Flip is re-judged on its own (BITFLIP_RULE, a sceptic's pass, the stronger model), from the proposals
    # and every candidate: the pick above came with the Works on my machine pass and on the cheap role.
    j = bitflip_judge(b["prompt"], b["accepts"], o["bitflip"]["name"], sorted(names), scope_block(run.cid),
                      log=run.log("merge"))
    o["bitflip_judge"] = j
    rec = next(c for c in j["contenders"] if c["name"] == j["recommended"])
    taken = {w["name"] for w in o["womm"]}
    if rec["name"] not in taken:
        o["bitflip"] = {"name": rec["name"], "why": f"{rec['kind']}: {rec['famous_for']}"}
    o["contenders"]["bitflip"] = [{"name": c["name"], "why": f"{c['kind']}: {c['famous_for']}"} for c in j["contenders"]
                                  if c["name"] != o["bitflip"]["name"] and c["name"] not in taken][:3] or o["contenders"]["bitflip"]
    if j["tricky"]:
        run.warn("merge", f"Bit Flip is TRICKY: {j['tricky_why']}")
    o["womm"], o["womm_dropped"] = womm_sceptic(b["prompt"], o["womm"], log=run.log("merge"))
    if o["womm_dropped"] and not o["womm"]:
        o["womm_none"] = "the sceptic dropped every proposed pick (below)"
    write_json(run.mined / "pins.json", o)
    for e in data[run.cid]:
        if e["name"] == o["bitflip"]["name"]:
            e["pin"] = "bitflip"
        elif e["name"] in {w["name"] for w in o["womm"]}:
            e["pin"] = "womm"
    run.state["pins"] = {"bitflip": o["bitflip"]["name"], "womm": [w["name"] for w in o["womm"]]}
    run.warn("merge", f"Bit Flip / Works on my machine are PRELIMINARY ({o['bitflip']['name']}; "
                      f"{', '.join(w['name'] for w in o['womm']) or 'no Works on my machine'}): the owner confirms or swaps "
                      f"them (reasons and contenders in the report)")


def pins_block(run: Run) -> list[str]:
    """The report's view of mined/<id>/pins.json: the preliminary picks and contenders, each with its reason, checked
    against the bank file: a pick that has since changed (the repin, or the owner by hand) is shown as the bank has it."""
    f = run.mined / "pins.json"
    if not f.exists():
        return []
    o = json.loads(f.read_text())
    t = parse_bank(run.bank)["tiers"]
    bf_now = [a["name"] for a in t.get("Bit Flip", [])]
    wm_now = [a["name"] for a in t.get("Works on my machine", [])]
    changed = []
    if bf_now != [o["bitflip"]["name"]]:
        changed.append(f"- **The bank's Bit Flip is now {', '.join(bf_now) or 'none'}** (the preliminary pick "
                       f"{o['bitflip']['name']} was replaced: {o.get('repinned', 'by hand')}).")
    if wm_now != [w["name"] for w in o["womm"]]:
        changed.append(f"- **The bank's Works on my machine is now {', '.join(wm_now) or 'none'}** (changed since the "
                       f"preliminary picks below).")
    out = ["### Preliminary picks (confirm or swap)", "", *changed, *([""] if changed else []),
           f"- **Bit Flip: {o['bitflip']['name']}**: {o['bitflip']['why']}",
           *[f"- **Works on my machine: {w['name']}** ({w.get('kind', '?')}): {w['why']}" for w in o["womm"]],
           *([f"- **Works on my machine: none**: {o['womm_none']}"] if not o["womm"] else []),
           *[f"- Works on my machine, dropped by the sceptic: {d['name']}: {d['sceptic']}" for d in o.get("womm_dropped", [])], "",
           "Contenders:", "",
           *[f"- Bit Flip: {c['name']}: {c['why']}" for c in o["contenders"]["bitflip"]],
           *[f"- Works on my machine: {c['name']}: {c['why']}" for c in o["contenders"]["womm"]], ""]
    return out


def drop_promoted_inbox(path: pathlib.Path) -> list[str]:
    """Remove Inbox lines a tier now accepts (same normalized name or alias): a draft seeded with Inbox suggestions
    ("Jenkins-Traub") that the merge then tiers ("Jenkins–Traub algorithm | Jenkins-Traub") would otherwise hold the
    answer twice, which the bank loader rejects. Returns the dropped lines."""
    misses_mod = load_module("misses", HERE / "misses.py")
    text = path.read_text()
    head, sep, inbox = text.partition("\n## Inbox")
    if not sep:
        return []
    tiered = misses_mod.known_keys(head)
    bank = BE.Bank(path, text)
    dropped = [e.line("Inbox")[2:] for e in bank.inbox() if misses_mod.known_keys(e.line("Inbox")) & tiered]
    for d in dropped:
        bank.remove(BE.split(BE.SUGGESTED.sub(r"\1", d) if BE.SUGGESTED.match(d) else d)[0])
    if dropped:
        BE.write(path, text, bank.render(), index=False)
    return dropped


def drop_claimed_aliases(cands: list[dict]) -> list[str]:
    """No two candidates may claim one key (the game's normalize of a name or alias): a duplicate key within a category
    is a data bug that fails the bank index. An alias equal to another candidate's NAME goes (the name wins); an alias
    two candidates both carry stays with the first. Two different NAMES with one key (Windows 1.0 and Windows 10, which
    stopped killed-by-microsoft on 2026-12-24): the later takes its first alias no other candidate holds as its name (Windows 1),
    and without one it leaves `cands`. Returns what was dropped, as "alias (of X, kept by Y)"."""
    misses = load_module("misses", HERE / "misses.py")
    owner: dict[str, str] = {}
    dropped = []
    for c in list(cands):
        old, k = c["name"], misses.norm(c["name"])
        if k in owner:
            taken = {misses.norm(n) for x in cands if x is not c for n in [x["name"], *x.get("aliases", [])]}
            free = next((a for a in c.get("aliases", []) if misses.norm(a) and misses.norm(a) not in taken | {k}), None)
            dropped.append(f"{old} (a name the game reads as {owner[k]}; {'now ' + free if free else 'left out'})")
            if free is None:
                cands.remove(c)
                continue
            c["name"], c["aliases"] = free, [a for a in c["aliases"] if a != free]
            k = misses.norm(free)
        owner[k] = c["name"]
    for c in cands:
        keep = []
        for a in c.get("aliases", []):
            k = misses.norm(a)
            who = owner.setdefault(k, c["name"])
            if who == c["name"]:
                keep.append(a)
            else:
                dropped.append(f"{a} (of {c['name']}, kept by {who})")
        c["aliases"] = keep
    return dropped


def stage_merge(run: Run) -> None:
    # No stage-wide bank lock: each bank write takes it in bankedit.write (and refuses a stale edit), so the LLM work
    # in here (the same-answer vet, the pins) does not hold up every other category's writes.
    final = run.mined / "final.json"
    if not final.exists():  # merge-mined edits the bank file's aliases once; a finished merge is not repeated
        py(run, "merge", "merge-mined.py", run.cid, str(final), str(run.mined / "agreed"), str(run.mined / "resolved"))
    plan = json.loads((PLANS / f"{run.cid}.json").read_text())
    data = json.loads(final.read_text())
    if data.get(run.cid) and "_samename" not in data:  # once per merge: Jev, then Haiku on the uncertain band
        samename = load_module("samename", HERE / "samename.py")
        vet = lambda p, n: llm.call("haiku", p, lambda d: samename.check_vet(d, n), log=run.log("merge"))  # noqa: E731
        got = samename.dedupe_candidates(run.cid, data[run.cid], vet)
        data[run.cid] = got["cands"]
        data["_samename"] = {k: got[k] for k in ("folded", "joined", "decisions")}
        write_json(final, data)
        run.state["samename"] = (f"{len(got['decisions'])} look-alike pairs asked; {len(got['folded'])} lines took new "
                                 f"aliases, {len(got['joined'])} candidates joined")
    clash = drop_claimed_aliases(data.get(run.cid, []))
    if clash:
        write_json(final, data)
        run.warn("merge", f"{len(clash)} aliases claimed by two candidates were kept on one only: {'; '.join(clash[:8])}")
    if plan.get("context"):
        data["_context"] = {run.cid: plan["context"]}
        write_json(final, data)
    if not data.get(run.cid) or not any(e.get("pin") for e in data[run.cid]):
        if not parse_bank(run.bank)["tiers"]:  # a fresh draft needs its Bit Flip and Works on my machine pinned
            n = len(data.get(run.cid, []))
            if n < MIN_FRESH_CANDIDATES:
                raise PipelineError(f"{run.cid}: only {n} candidates survived the filter and escalation (a fresh "
                                    f"draft needs {MIN_FRESH_CANDIDATES}): the plan's sources are too thin; "
                                    f"fix the plan, then rerun with --from harvest")
            choose_pins(run, data)
            write_json(final, data)
    if parse_bank(run.bank)["tiers"] and any(e.get("pin") for e in data.get(run.cid, [])):
        # The bank file's picks win once it has tiers (the owner may have re-pinned by hand): drop stale pins.
        for e in data[run.cid]:
            e.pop("pin", None)
        write_json(final, data)
    if data.get(run.cid):
        py(run, "merge", "score-candidates.py", str(final), str(CORPORA))
    else:  # a rerun that found nothing beyond what the bank holds (the filter-kept gate warned): nothing to score
        run.warn("merge", "no new candidates to merge: later stages check the answers already in the bank")
    dropped = drop_promoted_inbox(run.bank)
    if dropped:
        run.state["inbox_dropped"] = dropped
    BE.reindex()
    b = parse_bank(run.bank)
    n = answers_total(b)
    if n == 0:
        raise PipelineError(f"{run.cid}: scoring left no tiered answers ({len(b['inbox'])} in the Inbox)")
    run.state["merge"] = f"{n} tiered answers, {len(b['inbox'])} in the Inbox"


# ---------------------------------------------------------------- stage: obvious

def obvious_bounds(n_answers: int | None, known: int = 0) -> tuple[int, int, int]:
    """(min, target, max) size of an obvious list. 15-60 (about 30) for a big category; a small one (28 consoles of
    the 1990s) is held to about a third of its answers, or "obvious" swallows its whole tail, Bit Flip included.

    `known` is how many answers the probe writer listed for the category. A thin bank (hardware-flaw: 5 answers, a
    2-to-3 window) can have more obvious answers than its size allows, because the model knows the category better
    than the bank does. The maximum may grow to a QUARTER of `known`, not half: the prompt always asks for about 45
    mid and deep answers on top, so `known` is partly padding the reply chose itself, and a quarter only widens the
    window for a bank under half the size of what the model lists. The minimum and the target stay the bank's
    (2026-12-09)."""
    if n_answers is None or n_answers >= 90:
        return 15, 30, 60
    # The floor is 2, not 5: a 9-answer draft (software-easter-egg) asked for "5 to 5" groups, a window a model
    # misses, and the recall stage crashed instead of measuring (2026-12-07).
    lo = max(2, min(15, n_answers // 4))
    hi = min(60, max(lo + 1, n_answers // 2, known // 4))
    return lo, max(lo, n_answers // 3), hi


def check_obvious(d, n_answers: int | None = None, known: int = 0) -> list[dict]:
    lo, _, hi = obvious_bounds(n_answers, known)
    if not isinstance(d, list) or not lo <= len(d) <= hi:
        raise ValueError(f"expected a JSON list of {lo} to {hi} answer groups")
    for g in d:
        if not (isinstance(g, dict) and isinstance(g.get("name"), str) and g["name"].strip()):
            raise ValueError(f"every group needs a name, got {g!r}")
        if not isinstance(g.get("aliases", []), list) or not all(isinstance(a, str) for a in g.get("aliases", [])):
            raise ValueError(f"{g['name']!r}: aliases must be a list of strings")
        if g.get("tier") not in ("off-by-one", "npe"):
            raise ValueError(f"{g['name']!r}: tier must be 'off-by-one' or 'npe'")
        if "|" in g["name"] or any("|" in a for a in g.get("aliases", [])):
            raise ValueError(f"{g['name']!r}: names must not contain '|'")
    return d


def obvious_path(cid: str) -> pathlib.Path:
    """The category's obvious list: the approved one, else the draft (which may not exist yet)."""
    return next((d / f"{cid}.json" for d in (OBVIOUS, OBVIOUS_DRAFT) if (d / f"{cid}.json").exists()),
                OBVIOUS_DRAFT / f"{cid}.json")


def matcher_rejects(cid: str) -> list[str]:
    """The category's obvious names and aliases the GAME's matcher rejects (src/core/match.ts, via the opt-in draft
    check in src/data/obvious.test.ts): exactly what approval tests. A Python key check passed groups whose aliases the
    matcher rejects (ambiguous ones: 'PCG32'; other forms: 'Hopfield net'), and five lists failed only at approval."""
    # Under the bank lock: the test reads bank/index.md and every obvious list, which parallel jobs rewrite.
    title = f"{cid} (draft): every obvious answer is accepted"
    with BE.bank_lock(), tempfile.TemporaryDirectory() as tmp:
        BE.reindex()
        report = pathlib.Path(tmp) / "vitest.json"
        try:
            r = subprocess.run(["npx", "vitest", "run", "src/data/obvious.test.ts", "-t", "(draft)", "--reporter=json",
                                f"--outputFile={report}"], cwd=REPO, capture_output=True, text=True, timeout=300,
                               env={**os.environ, "NULLION_OBVIOUS_DRAFTS": cid})
        except subprocess.TimeoutExpired as e:
            raise PipelineError(f"{cid}: the obvious-list matcher check timed out after 300 s") from e
        results = json.loads(report.read_text()) if report.exists() else {}
    # The test's own verdict, found by its title: a skipped, renamed or crashed test is loud, never a pass.
    got = [a for f in results.get("testResults", []) for a in f.get("assertionResults", []) if a.get("title") == title]
    if len(got) != 1 or got[0].get("status") not in ("passed", "failed"):
        raise PipelineError(f"{cid}: the obvious-list matcher check did not run cleanly (exit {r.returncode}):\n"
                            f"{(r.stdout + r.stderr)[-1500:]}")
    if got[0]["status"] == "passed":
        return []
    m = re.search(r"OBVIOUS-REJECTED (\S+) END", "\n".join(got[0].get("failureMessages", [])))
    if not m:  # failed on something else (both lists present, no list, not in the index): its message says what
        raise PipelineError(f"{cid}: the obvious-list matcher check failed: {got[0].get('failureMessages', ['?'])[0][:800]}")
    return json.loads(urllib.parse.unquote(m.group(1)))


def apply_obvious(run: Run, path: pathlib.Path) -> None:
    """Put every obvious answer in a tier (apply-obvious.py), then gate: all of them playable, and the Bit Flip not one."""
    out = py(run, "recall", "apply-obvious.py", run.cid)  # its write locks itself (bankedit)
    run.state["obvious"] = out.strip().splitlines()[-1]
    wm = load_module("wm", REPO / "scripts" / "wikidata-merge.py")
    b = parse_bank(run.bank)
    owned = {wm.key(n) for t in b["tiers"].values() for a in t for n in [a["name"], *a["aliases"]]}
    groups = json.loads(path.read_text())
    missing = [g["name"] for g in groups if not any(wm.key(n) in owned for n in [g["name"], *g.get("aliases", [])])]
    if missing:
        run.gate("recall", "obvious coverage", "fail", f"{len(missing)}/{len(groups)} obvious answers still rejected: {missing[:8]}")
    rejected = matcher_rejects(run.cid)
    if rejected:
        run.gate("recall", "obvious coverage", "fail", f"the game's matcher rejects {len(rejected)} obvious names or aliases "
                 f"(approval would fail src/data/obvious.test.ts): {rejected[:10]}: add the alias to its answer, or drop "
                 f"it from {path.relative_to(REPO)} if it is ambiguous or not what players type, then rerun with --from recall")
    # The Bit Flip is the one deep cut nobody reaches for; an obvious answer there (CSV for serialization formats) is
    # a bad pin, whoever chose it.
    obvious_keys = {wm.key(n) for g in groups for n in [g["name"], *g.get("aliases", [])]}
    flips = [a for a in b["tiers"].get("Bit Flip", []) if any(wm.key(n) in obvious_keys for n in [a["name"], *a["aliases"]])]
    if flips and may_auto_repin(run, b, flips[0]["name"]):
        # An LLM pin this run chose, contradicted by the (also LLM-drafted) obvious list: pick again once among the
        # non-obvious answers instead of stopping a batch; both stay flagged for the owner.
        repin_bitflip(run, flips[0]["name"], obvious_keys, wm.key)
        b = parse_bank(run.bank)
        flips = [a for a in b["tiers"].get("Bit Flip", []) if any(wm.key(n) in obvious_keys for n in [a["name"], *a["aliases"]])]
    if flips:
        run.gate("recall", "Bit Flip pin", "fail", f"the Bit Flip '{flips[0]['name']}' is an obvious answer: pick a deep cut "
                 f"(edit the bank file's ## Bit Flip, then rerun with --from recall)")
    run.gate("recall", "obvious coverage", "pass", f"{len(groups) - len(missing)}/{len(groups)} obvious answers accepted"
             + (f"; {run.state['obvious'].split('; ', 1)[1]}" if "; skipped" in run.state["obvious"] else ""))


def may_auto_repin(run: Run, b: dict, pick: str) -> bool:
    """Whether the recall gate may replace an obvious Bit Flip by itself: only a draft's pick that this pipeline chose
    (the stored pin) and has not repinned yet. An approved category's pick is the owner's, even when it is still the
    pipeline's original pin: a later --from recall (promote-inbox resets to it) must fail the gate for the owner, not
    move the pick to Null pointer exception as (auto), where any script may then delete it."""
    return (b["status"] == "draft" and run.state.get("pins", {}).get("bitflip") == pick
            and not run.state.get("repinned"))


def repin_bitflip(run: Run, old: str, obvious_keys: set[str], key) -> None:
    """Replace an LLM-chosen Bit Flip that turned out obvious: Haiku picks another among the tiered, non-obvious answers;
    that line moves to ## Bit Flip (its `(auto)` dropped: pins are never auto) and the old pin goes to Null pointer
    exception as `(auto)`, for score.py to place."""
    b = parse_bank(run.bank)
    pool = [a["name"] for h, lst in b["tiers"].items() if h not in ("Bit Flip", "Works on my machine", "Inbox")
            for a in lst if not any(key(n) in obvious_keys for n in [a["name"], *a["aliases"]])]
    pool = sorted(pool)
    if not pool:
        raise PipelineError(f"repin: {run.bank.name} has no non-obvious tiered answer to pin as Bit Flip")
    # Numbered: asked for a name, Haiku answered with names from its own memory (or the scope's examples) that the
    # bank does not have.
    numbered = "\n".join(f"{i}. {n}" for i, n in enumerate(pool, 1))
    prompt = f"""Prompt of a computing-trivia category: "{b['prompt']}". Its Bit Flip pin, "{old}", turned out to be an
answer players commonly give. Choose a new Bit Flip FROM THIS NUMBERED LIST ONLY: the one answer that is truly exotic
yet real and verifiable, that nearly nobody would type.
{numbered}
Reply with ONLY JSON: {{"pick": <its number>}}"""

    def validate(o):
        if not (isinstance(o, dict) and isinstance(o.get("pick"), int) and 1 <= o["pick"] <= len(pool)):
            raise ValueError(f"need {{pick: <a number from 1 to {len(pool)}>}}")
    new = pool[llm.call("haiku", prompt, validate, log=run.log("recall"))["pick"] - 1]
    before = run.bank.read_text()
    lines = before.split("\n")

    def take(name: str) -> list[str]:
        for i, l in enumerate(lines):
            if l.startswith("- ") and l[2:].split(" | ")[0].removesuffix(" (auto)") == name:
                j = i + 1
                while j < len(lines) and lines[j].startswith("  "):
                    j += 1
                block = lines[i:j]
                del lines[i:j]
                return block
        raise PipelineError(f"repin: no line for {name!r} in {run.bank.name}")
    old_block, new_block = take(old), take(new)
    new_block[0] = new_block[0].removesuffix(" (auto)")
    old_block[0] = old_block[0].removesuffix(" (auto)") + " (auto)"
    old_block = [old_block[0], *(l for l in old_block[1:] if not BE.NOTE.match(l))]  # only a pick shows its note
    lines.insert(lines.index("## Bit Flip") + 1, new_block[0])
    for extra in reversed(new_block[1:]):
        lines.insert(lines.index("## Bit Flip") + 2, extra)
    if "## Null pointer exception" not in lines:
        raise PipelineError(f"repin: {run.bank.name} has no ## Null pointer exception section for the old pin")
    at = lines.index("## Null pointer exception") + 1
    lines[at:at] = old_block
    BE.write(run.bank, before, "\n".join(lines), owner=True)  # the Bit Flip gate's own repin: an owner-rule edit
    run.state["repinned"] = {"from": old, "to": new}
    run.state.setdefault("pins", {})["bitflip"] = new
    pf = run.mined / "pins.json"
    if pf.exists():  # the report shows the repin, not the rejected preliminary pick as current
        o = json.loads(pf.read_text())
        o["repinned"] = f"it is an answer players commonly give, so Haiku repinned {new}"
        write_json(pf, o)
    run.warn("recall", f"Bit Flip '{old}' was obvious: RE-PINNED BY AN LLM to '{new}' (the owner vets it)")


# ---------------------------------------------------------------- stage: recall (head-recall probe)

def check_probe(d, minimum: int = PROBE_SIZE // 2) -> list[dict]:
    if not isinstance(d, list) or len(d) < minimum:
        raise ValueError(f"need a JSON list of about {PROBE_SIZE} objects (at least {minimum})")
    seen = set()
    for x in d:
        if not (isinstance(x, dict) and isinstance(x.get("name"), str) and x["name"].strip() and "|" not in x["name"]):
            raise ValueError(f"every item needs a name string without '|', got {x!r}")
        if not (isinstance(x.get("aliases", []), list) and all(isinstance(a, str) for a in x.get("aliases", []))):
            raise ValueError(f"{x['name']!r}: aliases must be a list of strings")
        if x.get("depth") not in ("common", "mid", "deep"):
            raise ValueError(f"{x['name']!r}: depth must be common, mid or deep")
        if x["name"].lower() in seen:
            raise ValueError(f"duplicate {x['name']!r}")
        seen.add(x["name"].lower())
    return d


def prompt_subject(prompt: str) -> str:
    """"Name a type of lock" -> "lock": the head noun probe answers may carry ("Bigloo compiler")."""
    return re.sub(r"^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?", "", prompt, flags=re.I).rstrip(".?!").lower()


def probe_keys(name: str, aliases: list[str], subject: str, norm) -> set[str]:
    """What a player typing this name (or an alias) would be matched on: the name itself, and the name with the
    prompt's noun or a generic noun dropped off the end, as the game's phrasings() does."""
    tails = sorted({subject, subject.split()[-1], "algorithm", "scheduling", "scheduler", "policy", "daemon", "service",
                    "system", "protocol", "format", "cipher", "editor", "tool"}, key=len, reverse=True)
    out = set()
    for n in [name, *aliases]:
        k = norm(n)
        out.add(k)
        for t in tails:
            tk = norm(t)
            if k.endswith(tk) and len(k) > len(tk) + 1:
                out.add(k[: -len(tk)])
    return {k for k in out if k}


def split_probe(probe: list[dict], subject: str, playable: set[str], known: set[str], rejected: set[str], norm
                ) -> tuple[list[dict], list[dict], list[dict], list[dict]]:
    """(playable, only in the Inbox, unknown, already rejected). A rejected probe answer is not a miss (owner, 2026-12-25:
    the recall judge put macos-command's natpmp back in the Inbox on every run and counted it again, so no rerun could
    pass). Only the answer's own name counts as rejected, never an alias: a bad alias must not hide a missing answer."""
    covered, inbox_only, unknown, refused = [], [], [], []
    for x in probe:
        ks = probe_keys(x["name"], x.get("aliases", []), subject, norm)
        (covered if ks & playable else refused if norm(x["name"]) in rejected else
         inbox_only if ks & known else unknown).append(x)
    return covered, inbox_only, unknown, refused


DEPTHS = ("off-by-one", "npe", "mid", "deep")  # the first two are the obvious answers


def memory_prompt(run: Run, b: dict, obvious_target: int) -> str:
    sa = load_module("source_audit", HERE / "source-audit.py")
    subkinds = scope_subkinds(scope_text(run.cid) or "")
    kinds = ("Group them by the scope spec's sub-kinds and cover EVERY sub-kind, several answers each." if subkinds else
             "First divide the category into 5-10 sub-kinds an expert would use (cover the deep corners), then cover each.")
    return f"""For nullion, a computing-trivia game, list the answers real players would type for the prompt "{b['prompt']}"
(accepts: {b['accepts'] or 'any named kind of it'}).{scope_block(run.cid)}
{kinds} Each answer gets a depth:
- "off-by-one": nearly everyone types it first, within ten seconds (bare generic names too, like "list" or "tree", where
  the prompt takes them);
- "npe": many programmers know it;
- "mid": people with some systems or domain background know it;
- "deep": specialists, papers, kernel internals.
Give about {obvious_target} off-by-one and npe answers together (the obvious ones; the true top answers first), about
20 mid and about 25 deep. Only real, named things you are confident exist and that the In rules accept; none of the Out
cases; no functions or API calls; no duplicates. Each answer: {{"name": "<usual spelling>", "aliases": [abbreviations,
full names and other spellings people type, each at least 3 characters], "depth": "..."}}. Never "|" in a name.

For each sub-kind also propose up to 3 sources that ENUMERATE its members, for a harvester: a Wikipedia category
("kind": "wiki", "ref": "Category:..."), a GitHub directory ("kind": "github", "ref": "owner/repo", "path": "dir/in/repo"),
a path in the local corpora below ("kind": "local", "ref": "kernel/linux-src/kernel/trace"), or a URL ("kind": "url").
Only sources you are confident exist at that exact path; they are checked.
How the category is sourced now: {sa.sourcing(run.cid)}
Local corpora (paths under ~/nullion-corpora):
{sa.local_trees()}

Reply with ONLY JSON: {{"subkinds": [{{"name": "...", "answers": [{{"name": "...", "aliases": ["..."], "depth": "..."}}],
"sources": [{{"kind": "...", "ref": "...", "path": "...", "why": "short"}}]}}]}}"""


def memory_obvious(d: dict) -> list[dict]:
    return [{"name": a["name"], "aliases": a.get("aliases", []), "tier": a["depth"]}
            for s in d["subkinds"] for a in s["answers"] if a["depth"] in ("off-by-one", "npe")]


def memory_probe(d: dict) -> list[dict]:
    """The probe from a memory reply. An answer listed under two sub-kinds (Lynn Conway: hardware AND computer
    science) is one answer: its first listing counts. (An owner-written probe file is still checked strictly.)"""
    out, seen = [], set()
    for s in d["subkinds"]:
        for a in s["answers"]:
            if a["name"].lower() in seen:
                continue
            seen.add(a["name"].lower())
            out.append({"name": a["name"], "aliases": a.get("aliases", []), "sub_kind": s["name"],
                        "depth": "common" if a["depth"] in ("off-by-one", "npe") else a["depth"]})
    return out


def check_memory(d, n_answers: int | None, need_obvious: bool) -> dict:
    if not (isinstance(d, dict) and isinstance(d.get("subkinds"), list) and d["subkinds"]):
        raise ValueError('need {"subkinds": [...]}')
    if "sources" in d:  # the audit reads sources per sub-kind: a top-level list would be silently lost
        raise ValueError('"sources" belongs inside each sub-kind, not at the top level')
    for s in d["subkinds"]:
        if not (isinstance(s, dict) and isinstance(s.get("name"), str) and isinstance(s.get("answers"), list)
                and isinstance(s.get("sources", []), list)):
            raise ValueError(f"bad sub-kind {str(s)[:120]}")
        s.setdefault("sources", [])
        for a in s["answers"]:
            if not (isinstance(a, dict) and isinstance(a.get("name"), str) and a["name"].strip() and "|" not in a["name"]):
                raise ValueError(f"every answer needs a name string without '|', got {a!r}")
            if a.get("depth") not in DEPTHS:
                raise ValueError(f"{a['name']!r}: depth must be one of {DEPTHS}")
    if not any(s["sources"] for s in d["subkinds"]):
        raise ValueError("no sub-kind names a source: each needs at least one that lists its answers")
    check_probe(memory_probe(d), minimum=PROBE_MIN)  # size, aliases, duplicates
    if need_obvious:
        check_obvious(memory_obvious(d), n_answers, len(memory_probe(d)))
    return d


def source_report(run: Run, b: dict, memory: dict) -> str:
    """Per sub-kind: the listed answers the bank has no key for, and the proposed sources, checked (they exist, what
    they would add). Report only (design/source-audit/<id>.md): adopting a source is the owner's call."""
    sa = load_module("source_audit", HERE / "source-audit.py")
    rec = sa.audit_from(run.cid, memory["subkinds"])
    gaps = sum(len(r["missing"]) for r in rec["rows"])
    ok = sum(1 for r in rec["rows"] for s in r["sources"] if s["check"].get("exists"))
    return f"{gaps} listed answers the bank lacks; {ok} proposed sources exist (design/source-audit/{run.cid}.md)"


def check_existing_obvious(obv: pathlib.Path, window_path: pathlib.Path, n_answers: int) -> None:
    """An obvious list from an earlier run, checked on a rerun. It was drafted under the bounds of the category's size
    THEN; it has grown since (an Inbox triage, a re-source), so the drafting minimum no longer applies: it must be
    non-empty and within today's maximum. That maximum grew with the probe writer's answer count (obvious_bounds),
    recorded in `window_path` when the list was drafted (obvious-draft/<id>.window): memory.json is no record of it (a
    writer change redraws it; --restart deletes it).
    Without the record, only the bank's size counts."""
    ob = json.loads(obv.read_text())
    known = json.loads(window_path.read_text())["known"] if window_path.exists() else 0
    hi = obvious_bounds(n_answers, known)[2]
    if not isinstance(ob, list) or not 1 <= len(ob) <= hi:
        raise PipelineError(f"{obv.relative_to(REPO)}: {len(ob) if isinstance(ob, list) else '?'} obvious answers; "
                            f"an existing list needs 1 to {hi} for a category of {n_answers}"
                            f"{f' (the probe writer listed {known})' if known else ''}")


def stage_recall(run: Run) -> None:
    """One call (PROBE_ROLE, Sonnet) lists, per sub-kind, the answers players would type with a depth, and sources that enumerate
    the sub-kind (measure/<id>/memory.json). From it, by script: the obvious list (when there is none), the head-recall
    probe (unless an owner probe exists), and the source-gap report."""
    scope = scope_text(run.cid)
    if scope is None:
        raise PipelineError(f"{run.cid}: the recall gate needs a scope spec (scripts/bank/scopes/{run.cid}.md)")
    misses = load_module("misses", HERE / "misses.py")
    b = parse_bank(run.bank)
    n_answers = sum(len(v) for h, v in b["tiers"].items() if h != "Inbox")
    obv = obvious_path(run.cid)
    # Beside the list, not under measure/: --restart deletes measure/ and keeps the list. Not *.json: obvious.test.ts
    # reads every obvious-draft/*.json as a list. It stays here when approval moves the list to obvious/.
    window_path = OBVIOUS_DRAFT / f"{run.cid}.window"
    need_obvious = not obv.exists()
    if obv.exists():
        check_existing_obvious(obv, window_path, n_answers)
    owner_probe = HERE / "probes" / f"{run.cid}.json"
    memory_path = run.measure / "memory.json"
    memory = None
    # The probe writer (owner, 2026-12-02): the stronger model by default, since a probe exists to find gaps; its exact
    # model id is recorded, and the gate's bar is the one calibrated for that id (headrecall.py). A cached memory
    # written by another model is redrawn, never judged against this writer's bar.
    role = os.environ.get("NULLION_MEMORY_MODEL") or PROBE_ROLE
    writer = llm.model_id(role)
    if valid_file(memory_path, lambda d: check_memory(d, n_answers, need_obvious)) and \
            json.loads(memory_path.read_text()).get("writer") == writer:
        memory = json.loads(memory_path.read_text())
    elif need_obvious or not owner_probe.exists():
        _, target, _ = obvious_bounds(n_answers)
        memory = llm.call(role, memory_prompt(run, b, target if need_obvious else 15),
                          lambda d: check_memory(d, n_answers, need_obvious), log=run.log("recall"))
        memory["writer"] = writer
        write_json(memory_path, memory)
    if need_obvious:
        assert memory is not None
        OBVIOUS_DRAFT.mkdir(parents=True, exist_ok=True)
        write_json(window_path, {"known": len(memory_probe(memory))})  # first: a list without its record fails reruns
        write_json(obv, memory_obvious(memory))
        run.state["obvious_origin"] = "llm-drafted"
        run.warn("recall", f"{obv.relative_to(REPO)} was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)")
    else:
        run.state["obvious_origin"] = "existing"
    apply_obvious(run, obv)
    b = parse_bank(run.bank)
    probe_path = run.measure / "probe.json"
    if owner_probe.exists():
        # An owner-curated probe (the generated one overreached: procedural-noise-function's "PCG hash noise"): it wins,
        # is never regenerated, and an invalid one is an error, not a silent redraft.
        try:
            check_probe(json.loads(owner_probe.read_text()), minimum=10)
        except ValueError as e:
            raise PipelineError(f"{owner_probe.relative_to(REPO)}: {e}") from e
        probe_path = owner_probe
    else:
        assert memory is not None
        write_json(probe_path, memory_probe(memory))
    if memory is not None:
        run.state["sources"] = source_report(run, b, memory)
    probe = json.loads(probe_path.read_text())
    text = run.bank.read_text()
    playable, known = misses.playable_keys(text), misses.known_keys(text)
    subj = prompt_subject(b["prompt"])
    covered, inbox_only, unknown, refused = split_probe(probe, subj, playable, known, misses.rejected_keys(run.cid), misses.norm)
    via = f"pipeline.py recall ({writer}'s probe)"
    report, added, aliased, unsure = misses.triage(run.cid, b["prompt"], [(x["name"], 1) for x in unknown], False,
                                           run.log("recall"), scope,
                                           evidence={x["name"]: [PV.record(PV.MEMORY, via)] for x in unknown})
    if added or unsure:
        BE.reindex()
    not_members = sum(1 for l in report if ": not an answer:" in l)
    real = len(covered) + aliased + len(inbox_only) + added
    share_all = (len(covered) + aliased) / real if real else 0.0
    # Head by evidence (headrecall.py): the probe answers with real public attention, whatever depth the writer gave
    # them; measured before triage, exactly as calibrate-recall.py measures the approved banks the bar comes from.
    head, head_how = HR.evidence_head([x for x in probe if x not in refused], prompt_subject(b["prompt"]))
    share = HR.share(head, lambda x: x in covered)
    head_ok = sum(1 for x in head if x in covered)
    try:
        bar = HR.bar_for(writer)
    except LookupError as e:
        raise PipelineError(str(e)) from e
    out = REPO / "design" / "recall" / f"{run.cid}-probe.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    by_kind: dict[str, list[str]] = {}
    for x in inbox_only + unknown:
        by_kind.setdefault(x.get("sub_kind", "?"), []).append(x["name"])
    out.write_text("\n".join([
        f"# Head-recall probe: {run.cid} ({b['prompt']})", "",
        f"Head ({head_how}; probe written by {writer}): {share:.0%} playable, bar {bar:.0%}. All depths: {len(covered) + aliased} of {real} real probe answers "
        f"are playable ({share_all:.0%}); {len(inbox_only)} only in the "
        f"Inbox; {added} new ones added to the Inbox ({unsure} more the judge was unsure of, not counted); {not_members} probe answers judged not members (out of scope or not real).",
        "", "## Misses by sub-kind", *[f"- {k}: {', '.join(v)}" for k, v in sorted(by_kind.items())],
        "", "## Inbox only (rejected in play until promoted)", *[f"- {x['name']}" for x in inbox_only],
        "", "## Already rejected, not counted (a wrong one: move its line from design/inbox-rejected back to the Inbox)",
        *[f"- {x['name']}" for x in refused],
        "", "## Judged", *report, "", "## Covered", *[f"- {x['name']}" for x in covered], ""]))
    run.state["recall"] = {"head_share": round(share, 3), "head_n": len(head), "bar": bar, "writer": writer, "playable": len(covered) + aliased, "real": real, "inbox_only": len(inbox_only),
                           "added": added, "not_members": not_members, "refused": [x["name"] for x in refused], "report": str(out.relative_to(REPO))}
    missed = [x["name"] for x in inbox_only + unknown if not any(x["name"] in l and ": not an answer:" in l for l in report)]
    detail = (f"head {head_ok}/{len(head)} well-known probe answers playable ({share:.0%}, bar {bar:.0%} for {writer}); "
              f"all depths {len(covered) + aliased}/{real} ({share_all:.0%}); "
              f"{len(inbox_only)} Inbox-only, {added} added to the Inbox; "
              f"{len(refused)} already rejected, not counted{': ' + ', '.join(x['name'] for x in refused) if refused else ''}; misses: {', '.join(missed[:12])}"
              f"{' ...' if len(missed) > 12 else ''} ({out.relative_to(REPO)})")
    run.gate("recall", "head recall", "pass" if share >= bar else "fail",
             detail + ("" if share >= bar else f": below {bar:.0%}; promote the Inbox lines into tiers "
                       f"(or fix the plan's sources), then rerun with --from recall"))


# ---------------------------------------------------------------- stage: links

NOT_ARTICLES = HERE / "not-this-article.json"


def not_articles() -> dict[str, dict[str, set[str]]]:
    """Category -> answer -> Wikipedia titles that are a namesake's, never this answer's (the malware Mozart is not
    the composer; the Zed licence is not the text editor). Kept by hand in not-this-article.json: the link stage and
    score.py's own lookup both skip them, so a removed link cannot come back and lend an answer its namesake's readers."""
    return {cid: {n: set(ts) for n, ts in per.items()} for cid, per in json.loads(NOT_ARTICLES.read_text()).items()}


def wiki_categories_of(title: str) -> list[str]:
    t = title.replace(" ", "_")
    rows = wikilocal.db().execute("SELECT lt.title FROM page p JOIN cl ON cl.page = p.id JOIN lt ON lt.id = cl.cat "
                                  "WHERE p.ns = 0 AND p.title = ?", (t[:1].upper() + t[1:],)).fetchall()
    return [r[0].replace("_", " ").lower() for r in rows]


def find_articles(cid: str, b: dict) -> tuple[dict[str, str], str | None]:
    """Answer -> Wikipedia article, from the local index alone (no LLM, no network): "<name> (<subject>)" or
    "(<head noun>)" when that article exists; else the name, or an alias, when its article (redirects followed) sits
    in a category naming the subject's head noun or in one of the plan's Wikipedia categories. Disambiguation pages and
    one-character names never count, and an article two answers reach counts for neither. Checked against the
    LLM-proposed, verified links of the approved banks (2026-11-29): 47% found the same article, 1% a different one
    (often the better one: "Amoeba (operating system)" for Amoeba), 51% found none (score.py looks those up itself).
    Also returns the prompt's own article."""
    subj = prompt_subject(b["prompt"])
    last = re.findall(r"[a-z0-9]+", subj)[-1]
    head = re.sub(r"(es|s)$", "", last) if len(last) > 4 else last
    quals = list(dict.fromkeys([subj, re.sub(r"s$", "", subj), subj.split()[-1], head]))
    plan_f = PLANS / f"{cid}.json"
    wiki = {c.removeprefix("Category:").replace("_", " ").lower()
            for c in (json.loads(plan_f.read_text()).get("wiki", []) if plan_f.exists() else []) if isinstance(c, str)}
    out: dict[str, str] = {}
    taken: set[str] = set()
    denied = not_articles().get(cid, {})
    for t_name in TIER_HEADINGS:
        for a in b["tiers"].get(t_name, []):
            names = [n for n in [a["name"], *a["aliases"]] if len(n.strip()) >= 2]
            no = {t.replace("_", " ") for t in denied.get(a["name"], ())}
            got = next((t for n in names[:1] for q in quals if (t := wikilocal.resolve(f"{n} ({q})"))
                        and not wikilocal.is_disambiguation(t) and t.replace("_", " ") not in no), None)
            if not got:
                for n in names:
                    t = wikilocal.resolve(n)
                    if t and not wikilocal.is_disambiguation(t) and t.replace("_", " ") not in no:
                        cs = wiki_categories_of(t)
                        if any(c in wiki for c in cs) or any(head in c for c in cs):
                            got = t
                            break
            if got and got not in taken:
                out[a["name"]] = got
                taken.add(got)
            elif got:  # shared: a list or parent article, not this answer's own
                out.pop(next((k for k, v in out.items() if v == got), ""), None)
    prompt_article = next((t for q in (subj, re.sub(r"s$", "", subj)) if (t := wikilocal.resolve(q))
                           and not wikilocal.is_disambiguation(t)), None)
    return out, prompt_article


def stage_links(run: Run) -> None:
    """bank/links/<id>.json, which score.py reads (clickstream evidence and hub articles): every answer the local
    Wikipedia index finds an article for. Entries already there for current answers are kept (older ones were
    LLM-proposed and verified); keys that are no longer answers are dropped."""
    b = parse_bank(run.bank)
    names = {a["name"] for t in TIER_HEADINGS for a in b["tiers"].get(t, [])}
    f = REPO / "bank" / "links" / f"{run.cid}.json"
    old = json.loads(f.read_text()) if f.exists() else {"prompt": None, "answers": {}}
    found, prompt_article = find_articles(run.cid, b)
    url = lambda t: "https://en.wikipedia.org/wiki/" + urllib.parse.quote(t.replace(" ", "_"), safe="()_,'-.!*:")  # noqa: E731
    answers = {n: u for n, u in old["answers"].items() if n in names}
    added = 0
    for n, t in found.items():
        if n not in answers:
            answers[n] = url(t)
            added += 1
    with global_lock("links"):
        write_json(f, {"prompt": old.get("prompt") or (url(prompt_article) if prompt_article else None),
                       "answers": dict(sorted(answers.items()))})
    share = len(answers) / max(1, len(names))
    run.state["links"] = f"{len(answers)}/{len(names)} answers have an article ({added} found now)"
    run.gate("links", "link coverage", "pass" if share >= MIN_LINK_SHARE else "warn",
             f"{run.state['links']} ({share:.0%}); score.py looks up the rest itself")


# ---------------------------------------------------------------- stages: aliases, search (scripts that ran on the side)

def stage_aliases(run: Run) -> None:
    """alias-pass.py on this draft: other names players type, for entries that came out of the filter with none, and in
    the same calls each answer's web-search query (bank/search/<id>.json), so the search stage only fills later lines."""
    out = py(run, "aliases", "bank/alias-pass.py", run.cid, "--bare-only", "--with-search")  # its writes lock themselves
    run.state["aliases"] = out.strip().splitlines()[-1]


def stage_search(run: Run) -> None:
    """search-names.py (a web-search query for every new tier line, bank/search/<id>.json), then source-names.py
    (bank/sources/<id>.json), last, once lines settle."""
    out = py(run, "search", "bank/search-names.py", run.cid)
    run.state["search"] = out.strip().splitlines()[-1] if out.strip() else "done"
    py(run, "search", "bank/source-names.py", run.cid)  # raises (non-zero) when no answer traces to a source


# ---------------------------------------------------------------- stage: precision

def _norm(text: str) -> set[str]:
    """A name or source line as lowercase words, padded with spaces for whole-word matching: with and without
    camelCase splits ("KeyBoy" -> " key boy ", " keyboy "); any non-alphanumeric run is a space."""
    split = re.sub(r"(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])", " ", text)
    return {" " + " ".join(re.findall(r"[a-z0-9]+", t.lower())) + " " for t in (text, split)} - {"  "}


def source_lines(mined: pathlib.Path) -> list[tuple[str, str]]:
    """(source heading, line) for every harvested line of a category."""
    lines: list[tuple[str, str]] = []
    for f in sorted(mined.glob("batch-[0-9][0-9].txt")):
        head = "?"
        for line in f.read_text().splitlines():
            if line.startswith("## source:"):
                head = line.removeprefix("## source:").strip()
            elif line.strip():
                lines.append((head, line.strip()))
    return lines


def source_hits(lines: list[tuple[str, str]], names: list[str], limit: int = 2) -> list[str]:
    """Harvested lines naming any of `names`. Compared normalized: sources are file, package and symbol names
    (physical_hash_join.cpp, HashJoinExec, Windows_Trojan_Amadey.yar, app-shells/fizsh) that the filter turned into
    plain names ("hash join")."""
    keys = set().union(*(_norm(x) for x in names))
    hits = []
    for h, l in lines:
        if len(hits) < limit and any(k in nl for k in keys for nl in _norm(l)):
            hits.append(f"source line ({h[:80]}): {l[:160]}")
    return hits


def sourced(cid: str, names: list[str], _cache: dict = {}) -> str | None:
    """Evidence that a source names this answer, or None: a harvested line of the category, or a Wikipedia article of
    that title inside one of the plan's own Wikipedia categories (a bare same-titled article can be a namesake:
    Jaywalking). Recall promotion requires it, so memory-written probe answers stay in the Inbox."""
    if cid not in _cache:
        plan_f = PLANS / f"{cid}.json"
        wiki = json.loads(plan_f.read_text()).get("wiki", []) if plan_f.exists() else []
        members = {m for c in wiki for m in wikilocal.members(c)[0]}
        _cache[cid] = (source_lines(REPO / "scripts" / "bank" / "mined" / cid), members)
    lines, members = _cache[cid]
    hits = source_hits(lines, names, 1)
    if hits:
        return hits[0]
    for n in names:
        t = wikilocal.resolve(n)
        if t and t in members:
            return f"Wikipedia article {t} (in the plan's categories)"
    return None


def precision_evidence(run: Run, sample: list[dict], recorded: "set[str] | frozenset[str]" = frozenset()) -> dict[str, list[str]]:
    """Per sampled answer: the harvest source lines that name it (with their source heading) and the Wikipedia article
    of that title, so the reviewer judges existence from evidence instead of memory (it rejected real obscure answers,
    fizsh, Penquin, AssertOSRelease, as "can't confirm"). `recorded`: answers whose Inbox records say where they were
    found (inbox-triage): they never get "no source line names it: the filter kept it from memory", which contradicted
    the records (2026-12-06: the wording behind the Smurf Suite rejection)."""
    lines = source_lines(run.mined)
    said: dict[str, set[str]] = {}  # what the filter passes quoted as evidence, by lowercased name
    for f in sorted(run.mined.glob("batch-[0-9][0-9].[ab]-candidates.json")):
        for c in json.loads(f.read_text()).get(run.cid, []):
            if c.get("evidence"):
                said.setdefault(c["name"].lower(), set()).add(c["evidence"])
    out = {}
    for s in sample:
        names = [s["name"], *s["aliases"]]
        hits = source_hits(lines, names)
        for n in names:
            t = wikilocal.resolve(n)
            if t:
                kind = "disambiguation page" if wikilocal.is_disambiguation(t) else "article"
                hits.append(f"Wikipedia {kind} of that title (may be a namesake, not this subject): {t}")
                break
        if s["name"] not in recorded and not any(h.startswith("source line") for h in hits):
            quoted = sorted(said.get(s["name"].lower(), set()))
            mem = [q for q in quoted if q.startswith("memory")]
            hits.insert(0, f"the filter quoted: {quoted[0][:160]}" if quoted and not mem else
                        "no source line names it: the filter kept it from memory")
        out[s["name"]] = hits
    return out


RARE_IS_MEMBER = """Obscure is not a reason to reject. A real, named member of the category is a member however rare it is
(a codename, a tool or variant almost nobody has heard of): the game wants those. Say false only for what is not a
member (out of scope, another kind of thing, a variant of another answer, a description, a fragment) or not real."""

ALIAS_RARE_OK = """Rarity is not a reason to refuse an other name (owner, 2026-12-19, GitHub #14). A part number, codename,
former name, official long name or expansion almost nobody types is still right when it names exactly this answer: only
someone who knows the thing types it, and then they mean this answer. Refuse a name because of what it would capture
(another answer, a broader, narrower or sibling thing, a version or variant, a company or person behind several
things) or because it is not a real name of this thing, never because it is rare, old or seldom used."""


def verdicts_by_name(d, names: list[str]) -> dict[str, dict]:
    """A reviewer's {answer: {member, tier_ok, why}} keyed by `names` exactly. A key may come back with a stray JSON
    escape or without trailing punctuation ("\\.aarp" for .aarp, "XWEM" for "XWEM:", 2026-12-07: top-level-domain and
    window-manager failed every retry): a key equal to a name on letters and digits alone counts as that name, when
    exactly one key and one name share that form."""
    if not isinstance(d, dict):
        raise ValueError("expected an object {answer: {member, tier_ok, why}}")
    def key(x: str) -> str:
        return re.sub(r"[^0-9a-z]+", "", x.casefold())

    loose: dict[str, list[str]] = {}
    for k in d:
        loose.setdefault(key(k), []).append(k)
    clash = {key(n) for n in names if sum(key(m) == key(n) for m in names) > 1}
    out = {}
    for n in names:
        hits = loose.get(key(n), [])
        k = n if n in d else (hits[0] if len(hits) == 1 and key(n) not in clash else None)
        v = d.get(k) if k is not None else None
        if not (isinstance(v, dict) and isinstance(v.get("member"), bool) and isinstance(v.get("tier_ok"), bool)
                and isinstance(v.get("why"), str)):
            raise ValueError(f"{n!r}: needs {{member: bool, tier_ok: bool, why: str}}")
        out[n] = v
    return out


def review_answers(run: Run, sample: list[dict], log_name: str = "precision", model: str = "haiku",
                   found: dict[str, list[str]] | None = None) -> dict[str, dict]:
    """The evidence-aware precision reviewer over answers [{name, aliases, tier}]: {name: {member, tier_ok, why}}.
    Used on the 20-answer sample (stage_precision) and on every (auto) line (precision-sweep.py). `found` (the Inbox
    guard of inbox-triage.py, on Sonnet): per answer, where its Inbox line was found (provenance.describe lines),
    shown as evidence, and the reviewer is told plainly that rarity is no reason to reject (RARE_IS_MEMBER)."""
    if found is not None:
        lacking = [x["name"] for x in sample if not found.get(x["name"])]
        if lacking:
            raise PipelineError(f"{run.cid}: no record of where these were found: {lacking[:8]}")
    names = [x["name"] for x in sample]

    def check(d):
        return verdicts_by_name(d, names)

    b = parse_bank(run.bank)
    rule = (PROMPTS / "filter.md").read_text()
    rule = rule[rule.index("MEMBERSHIP RULE"):rule.index("Familiarity tier")]
    # Only a found line that names a source (a page, a harvested line, a Wikipedia category) replaces the filter's
    # quote as evidence; "not recorded" and model memory don't show the answer exists (review, 2026-12-07).
    sourced = {n for n, lines in (found or {}).items()
               if any(not x.startswith(("where it was found was not recorded", "suggested from a model's memory"))
                      for x in lines)}
    ev = precision_evidence(run, sample, sourced)
    for n, lines in (found or {}).items():
        if n in ev:
            ev[n] = [f"found: {x}" for x in lines] + ev[n]
    rare = ("" if found is None else '\nA "found:" line says where the answer was found (a page that lists it, a '
            "harvested source line, a Wikipedia category): a line naming such a source shows it exists; one saying it was not "
            "recorded or came from a model's memory shows nothing either way. " + RARE_IS_MEMBER + "\n")
    listing = "\n".join(f"- {s['name']} (aliases: {', '.join(s['aliases']) or 'none'}) tier: {s['tier']}\n"
                         + "".join(f"    evidence: {e}\n" for e in ev[s['name']]) for s in sample)
    prompt = f"""You are the precision reviewer for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
Judge each answer. "member": is it a real, correct answer to the prompt under the rule below (true/false)? "tier_ok": is
its tier plausible (off-by-one = nearly everyone names it first; npe = many know it; leak = systems/domain people;
race = specialists; heisenbug = deep internals only)?

Existence comes from the evidence under each answer, not from memory: a source line naming it in a source that lists
this category, or a Wikipedia article about it, shows it exists, so never answer false only because you cannot recall it.
Still say false when it is out of scope, an alias, version or spelling variant of another answer, a duplicate, not a
kind of what the prompt asks for, a generic description rather than a name, or a prose fragment. The scope spec's
examples are illustrations, not bank entries: an answer that is one of them (in any letter case) is a member, not a
duplicate. An answer kept
from memory with no article about it: judge from what you know, and say false when unsure it exists. Mention the
evidence you relied on in "why".
{rare}
{rule}{scope_block(run.cid)}
ANSWERS:
{listing}

Reply with ONLY a JSON object {{"<answer name exactly as listed>": {{"member": true|false, "tier_ok": true|false, "why": "short reason"}}, ...}} with one key per answer."""
    return llm.call(model, prompt, check, log=run.log(log_name))


REVIEWER = "sonnet with evidence (2026-12-07)"


def reviewer_mark(verdicts: pathlib.Path) -> pathlib.Path:
    return verdicts.with_name(verdicts.name + ".reviewer")


def reviewed_by_sonnet(verdicts: pathlib.Path) -> bool:
    """Whether a saved sample-verdicts.json came from the current reviewer: older ones (Haiku, bare names) are not
    reused (review, 2026-12-07: a rerun kept a category's Haiku verdicts)."""
    m = reviewer_mark(verdicts)
    return m.exists() and m.read_text().strip() == REVIEWER


def sample_found(run: Run, sample: list[dict]) -> dict[str, list[str]]:
    """Where each sampled answer was found (discovery pages, harvested lines, else model memory or "not recorded"),
    as evidence lines for the precision reviewer. 2026-12-07: Haiku given bare names failed real rare answers
    (Chessmaster, UZUMYMW) and failed cheat-code and chess-engine; the gate now runs like inbox-triage's guard, on
    Sonnet with this evidence and RARE_IS_MEMBER."""
    finder = PV.Finder(run.cid, PV.game_norm())
    return {s["name"]: [PV.describe(r) for r in finder.find([s["name"], *s["aliases"]], "pipeline.py precision")]
            for s in sample}


def stage_precision(run: Run) -> None:
    report = REPO / "bank" / "reports" / f"{run.cid}.md"
    if report.exists():  # `score` appends a section on every run: drop a previous one first
        txt = re.sub(r"\n## Precision sample\n.*?(?=\n## |\Z)", "", report.read_text(), flags=re.S)
        report.write_text(txt)
    py(run, "precision", "sample-precision.py", run.cid, "sample")
    sample_path, verdict_path = run.mined / "sample.json", run.mined / "sample-verdicts.json"
    sample = json.loads(sample_path.read_text())
    names = [s["name"] for s in sample]

    def check(d):
        return verdicts_by_name(d, names)

    if not (valid_file(verdict_path, check) and reviewed_by_sonnet(verdict_path)):
        write_json(verdict_path, review_answers(run, sample, model="sonnet", found=sample_found(run, sample)))
        reviewer_mark(verdict_path).write_text(REVIEWER + "\n")
    first = ""
    try:
        out = py(run, "precision", "sample-precision.py", run.cid, "score")
    except PipelineError as e:
        # Two-stage, as the re-source and inbox-triage do (one sample of 20 fails a truly 90%-precise draft too
        # often): the flagged answers go to the Inbox for the owner, and a second sample of the answers the first
        # never reviewed decides. A second fail stops the draft here, as before.
        verdicts = json.loads(verdict_path.read_text())
        flagged = [n for n, v in verdicts.items() if not v["member"]]
        m1 = re.search(r"precision (\d+)%", run.log("precision").read_text())
        first = f"first sample {m1.group(1) if m1 else '?'}%: {len(flagged)} flagged moved to the Inbox ({', '.join(flagged)}); "
        finder = PV.Finder(run.cid, PV.game_norm())
        BE.edit(run.cid, lambda b: [PV.to_inbox(b, n, "pipeline.py precision (flagged by the reviewer)", finder) for n in flagged])
        seen = set(names)
        rest = [a["name"] for h, lst in parse_bank(run.bank)["tiers"].items() if h in TIER_HEADINGS
                for a in lst if a.get("auto") and a["name"] not in seen]
        if not rest:
            run.gate("precision", "precision", "fail", f"{first}no other unconfirmed answers to sample: {e}")
        names_f = run.mined / "precision-second.json"
        write_json(names_f, rest)
        py(run, "precision", "sample-precision.py", run.cid, "sample", "20", "--names", str(names_f))
        sample = json.loads(sample_path.read_text())
        names = [s["name"] for s in sample]
        write_json(verdict_path, review_answers(run, sample, model="sonnet", found=sample_found(run, sample)))
        reviewer_mark(verdict_path).write_text(REVIEWER + "\n")
        try:
            out = py(run, "precision", "sample-precision.py", run.cid, "score")
        except PipelineError as e2:
            run.gate("precision", "precision", "fail", f"{first}second sample below {MIN_PRECISION:.0%}: {e2}")
    m = re.search(r"precision (\d+)% \((\d+)/(\d+)\), tier ok (\d+)/(\d+)", out)
    run.gate("precision", "precision", "pass", first + (f"{m.group(2)}/{m.group(3)} sampled answers are members ({m.group(1)}%), "
             f"{m.group(4)}/{m.group(5)} with acceptable tier" if m else out.strip()))


# ---------------------------------------------------------------- stage: report

def picks_gate(bit: int, womm: int) -> dict:
    """The report's "picks (owner)" gate: exactly one Bit Flip; Works on my machine any number (none is the default)."""
    return {"level": "pass" if bit == 1 else "warn",
            "detail": f"{bit} Bit Flip, {womm} Works on my machine in the file; approval needs exactly 1 Bit Flip "
                      f"(Works on my machine: none or more): choose from the shortlists below"}


def stage_report(run: Run, partial: str | None = None) -> None:
    b = parse_bank(run.bank)
    st = run.state
    total = answers_total(b)
    gates = dict(st["gates"])
    n_level = "pass" if total >= MIN_ANSWERS else "warn"
    gates["answer count"] = {"level": n_level, "detail": f"{total} tiered answers (roadmap admission test: at least {MIN_ANSWERS})"}
    ov = load_module("overlap", HERE / "overlap.py")
    o_v, o_pairs, o_n = ov.check_category(run.cid)
    gates["overlap with existing categories"] = {
        "level": "warn" if o_v == "near-duplicate" else "pass",
        "detail": ("; ".join(f"{c}: {len(a)}/{o_n} ({len(a) / o_n:.0%}) already score there, e.g. {', '.join(a[:5])}" for c, a in o_pairs[:3])
                   + (" (a near-duplicate day: keep it only as a deliberate narrower or sibling category)" if o_v == "near-duplicate" else ""))
                  or "no existing category shares 10% of its answers"}
    bit, womm = len(b["tiers"].get("Bit Flip", [])), len(b["tiers"].get("Works on my machine", []))
    gates["picks (owner)"] = picks_gate(bit, womm)
    scope, plan_f = scope_text(run.cid), PLANS / f"{run.cid}.json"
    if scope is not None and plan_f.exists():  # GitHub #8: reported, not blocking (see SOURCE_KINDS)
        kg = source_kind_gaps(scope, json.loads(plan_f.read_text()))
        gates["source kinds the card promises"] = {
            "level": "warn" if kg else "pass",
            "detail": (f"no plan source reads {'; '.join(kg)}: answers only those document are unreachable" if kg
                       else "every promised kind has a source, or the card promises none")}
    mark = {"pass": "PASS", "warn": "WARN", "fail": "FAIL"}
    lines = ["## Pipeline report", "",
             f"Generated {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')} by scripts/bank/pipeline.py "
             f"(stages built by pipeline {stage_versions(st)}). Status stays `{b['status']}`: "
             f"approval is the owner's call.", ""]
    if partial:
        lines += [f"**INCOMPLETE RUN: {partial}**", ""]
    notes = [w["text"] for w in st["warnings"]]
    if notes:
        lines += ["Needs a human look:", *[f"- {n}" for n in notes], ""]
    lines += ["### Gates", "", "| gate | result | detail |", "|---|---|---|"]
    lines += [f"| {k} | {mark[v['level']]} | {v['detail']} |" for k, v in gates.items()]
    lines += ["", "### Tiers", "", "| tier | answers | unconfirmed (auto) |", "|---|---|---|"]
    lines += [f"| {t} | {len(b['tiers'].get(t, []))} | {sum(a['auto'] for a in b['tiers'].get(t, []))} |" for t in TIER_HEADINGS]
    lines += ["", f"Inbox (never accepted in play): {len(b['inbox'])}.", ""]
    if st.get("sources"):
        lines += [f"Source gaps (report only, adopting a source is the owner's call): {st['sources']}.", ""]
    lines += pins_block(run)
    picks_file = run.mined / "picks.json"
    if picks_file.exists():
        ps = load_module("picks_sheet", REPO / "scripts" / "picks-sheet.py")
        lines += ["### Bit Flip / Works on my machine shortlists", "",
                  "Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.", "",
                  "```", *ps.block(run.cid), "```", ""]
    lines += ["### Stage timings", "", "| stage | status | seconds |", "|---|---|---|"]
    for s in STAGES:
        e = st["stages"].get(s, {})
        lines.append(f"| {s} | {e.get('status', 'pending')} | {e.get('seconds', '')} |")
    lines.append("")
    write_pipeline_section(run, lines)


def write_pipeline_section(run: Run, lines: list[str]) -> None:
    """Replace the report's "## Pipeline report" section (bank/reports/<id>.md, which the review desk reads)."""
    rp = REPO / "bank" / "reports" / f"{run.cid}.md"
    text = rp.read_text() if rp.exists() else f"# Scoring report\n\nNo scoring report was written for {run.cid}.\n"
    text = re.sub(r"\n## Pipeline report\n.*?(?=\n## |\Z)", "", text, flags=re.S).rstrip("\n")
    BE.atomic_write(rp, text + "\n\n" + "\n".join(lines))
    run.state["report"] = str(rp.relative_to(REPO))


# ---------------------------------------------------------------- driver

def execute(run: Run, stage: str, force: bool) -> None:
    fn = {"plan": lambda: stage_plan(run), "harvest": lambda: stage_harvest(run, force), "filter": lambda: stage_filter(run),
          "compare": lambda: stage_compare(run), "escalate": lambda: stage_escalate(run), "merge": lambda: stage_merge(run),
          "aliases": lambda: stage_aliases(run), "recall": lambda: stage_recall(run), "links": lambda: stage_links(run), "search": lambda: stage_search(run),
          "precision": lambda: stage_precision(run), "report": lambda: stage_report(run)}[stage]
    fn()


def run_stages(run: Run, stages: list[str], dry: bool, force: bool) -> None:
    """Run every not-done stage of `stages` in order, stamping each with its time, pipeline version and commit; a
    failure is recorded (and, from merge on, written into the report) and re-raised."""
    for stage in stages:
        status = run.status(stage)
        if status == "done":
            print(f"[{run.cid}] {stage}: done (skipped)")
            continue
        if dry:
            print(f"[{run.cid}] {stage}: WOULD RUN ({status})")
            continue
        print(f"[{run.cid}] {stage}: running...", flush=True)
        entry = run.state["stages"][stage] = {"status": "running", "started": datetime.now(timezone.utc).isoformat(timespec="seconds")}
        run.save()
        t0 = time.time()
        try:
            execute(run, stage, force)
        except BaseException as e:
            entry["seconds"] = round(time.time() - t0)
            entry["status"] = "interrupted" if isinstance(e, (KeyboardInterrupt, SystemExit)) else "failed"
            entry["error"] = str(e)[:800]
            run.save()
            if entry["status"] == "failed" and STAGES.index(stage) >= STAGES.index("merge"):
                try:  # the report is how a failed gate gets read
                    stage_report(run, partial=f"stage {stage} failed: {str(e)[:300]}")
                except Exception as rep:
                    # Never leave the previous run's (maybe passing) report standing: say what failed, and why the
                    # full report is missing. A failure here too propagates (chained to the stage's).
                    why = f"{type(rep).__name__}: {str(rep)[:300]}"
                    try:
                        write_pipeline_section(run, ["## Pipeline report", "", f"**INCOMPLETE RUN: stage {stage} failed: "
                                                     f"{str(e)[:300]}**", "", f"The full report could not be written ({why}).", ""])
                    except Exception as again:  # the report file itself is the trouble: still a PIPELINE FAILED line
                        raise PipelineError(f"stage {stage} failed ({str(e)[:300]}), and its report could not be written "
                                            f"({why}; {type(again).__name__}: {str(again)[:200]})") from e
                    entry["report_error"] = why
                    run.save()
                    print(f"[{run.cid}] the failure report could not be written: {why}", file=sys.stderr, flush=True)
            raise
        entry["seconds"] = round(time.time() - t0)
        entry["status"] = "done"
        entry["pipeline"], entry["commit"] = PIPELINE_VERSION, git_commit()
        entry["finished"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        run.save()
        print(f"[{run.cid}] {stage}: done in {entry['seconds']}s", flush=True)


def restart(cid: str) -> list[str]:
    """Start a draft over: its tiers emptied, its run state, measurements (measure/<id>/: memory, probe) and mined
    outputs deleted; its plan, scope spec,
    obvious draft, Inbox and logs kept. Why (2026-12-02): --from harvest --force on a built draft re-filtered into the
    Inbox, because merge fills tiers only when a draft has none (anything new to a built category waits for the
    owner), and recall reused the old probe, so three reruns reported the very same failure. Refused, loudly, unless
    every tiered line is unconfirmed (auto) or one of the pipeline's own preliminary pins. Returns what it removed."""
    run = Run(cid)
    text = run.bank.read_text()
    b = parse_bank(run.bank)
    if b["status"] != "draft":
        raise PipelineError(f"{cid}: --restart is for drafts only (status {b['status']!r})")
    pins = run.state.get("pins") or {}
    pinned = {pins.get("bitflip"), *pins.get("womm", [])} - {None}
    confirmed = [a["name"] for h, lst in b["tiers"].items() for a in lst if not a["auto"] and a["name"] not in pinned]
    if confirmed:
        raise PipelineError(f"{cid}: --restart would delete confirmed lines {confirmed[:8]}: move them by hand first")
    bank = BE.Bank(run.bank, text)
    gone = [e.line(s)[2:] for s in BE.TIERS for e in bank.sections.get(s, [])]
    for s in BE.TIERS:
        bank.sections.pop(s, None)
    # Under the bank lock as one step: the Inbox evidence file is rewritten here, and a bank write elsewhere also
    # rewrites it. Where the kept Inbox lines were found is not a measurement: it stays with them, but a record
    # pointing at a harvested line (batch-NN.txt line N) is marked stale, since mined/ goes (its text stays).
    with BE.bank_lock():
        try:  # the pins are the pipeline's own preliminary picks (state["pins"]): released for exactly this edit
            BE.write(run.bank, text, bank.render(), owner=True, released=frozenset(pinned), held=True)
        except BE.BankEditError as e:
            raise PipelineError(f"{cid}: --restart refused by bankedit: {e}") from e
        shutil.rmtree(run.mined, ignore_errors=True)
        ev = run.measure / BE.EVIDENCE
        kept = json.loads(ev.read_text()) if ev.exists() else None
        shutil.rmtree(run.measure, ignore_errors=True)  # memory and probe above all: recall would reuse them
        if kept is not None:
            stamp = f" (mined/ deleted by --restart {datetime.now(timezone.utc):%Y-%m-%d})"
            for recs in kept.values():
                for r in recs:
                    if r["source"].startswith("batch-") and "deleted" not in r["source"]:
                        r["source"] += stamp
            run.measure.mkdir(parents=True)
            BE.atomic_write(ev, json.dumps(kept, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
    for p in run.dir.iterdir() if run.dir.exists() else []:
        if p.name not in ("logs", "build.log", "plan-rejected.json"):
            shutil.rmtree(p) if p.is_dir() else p.unlink()
    return gone


def run_category(cid: str, start: str | None, dry: bool, force: bool) -> int:
    run = Run(cid)
    b = parse_bank(run.bank)
    if b["status"] != "draft" and not force:
        raise PipelineError(f"{cid}: status is {b['status']!r}; the pipeline only works on drafts (--force to override)")
    if start:
        run.reset_from(start)
        if not dry:
            run.save()
    run_stages(run, STAGES, dry, force)
    if not dry:
        gates = run.state["gates"]
        warns = [f"{k}: {v['detail']}" for k, v in gates.items() if v["level"] == "warn"]
        warns += [w["text"] for w in run.state["warnings"]]
        print(f"[{cid}] COMPLETE (still status: draft). Report: bank/reports/{cid}.md")
        for w in warns:
            print(f"[{cid}] NEEDS A LOOK: {w}")
    return 0


RANK_ROW = re.compile(r"^\|\s*(\d+)\s*\|\s*([a-z0-9-]+)\s*\(([^)]*)\)\s*\|\s*(\w+)\s*\|")


def ranked() -> list[tuple[int, str, str]]:
    rows = []
    for line in (REPO / "design" / "triage" / "ranked.md").read_text().splitlines():
        m = RANK_ROW.match(line)
        if m:
            rows.append((int(m.group(1)), m.group(2), m.group(4)))
    if not rows:
        raise PipelineError("design/triage/ranked.md: no ranked rows found")
    return rows


def run_batch(n: int, from_rank: int, jobs: int, dry: bool) -> int:
    picked: list[str] = []
    failed_before: list[str] = []
    for rank, cid, verdict in ranked():
        if rank < from_rank or len(picked) >= n:
            continue
        if verdict == "cut":
            continue
        if verdict == "merge":
            print(f"note: rank {rank} {cid} is a MERGE verdict (see design/triage/out): skipped, the owner decides where it merges")
            continue
        try:
            r = Run(cid)
        except PipelineError as e:
            print(f"note: rank {rank} {cid}: {e}")
            continue
        if r.done():
            continue
        if any(v.get("status") == "failed" for v in r.state["stages"].values()):
            failed_before.append(cid)
            continue
        if verdict == "fix":
            print(f"note: rank {rank} {cid} has verdict FIX: its prompt may need the change listed in design/triage/out")
        picked.append(cid)
    if failed_before:
        print(f"note: skipped earlier failures (rerun each by id): {', '.join(failed_before)}")
    print(f"batch: {len(picked)} categories: {', '.join(picked) or 'none'}")
    if dry or not picked:
        for cid in picked:
            run_category(cid, None, True, False)
        return 0
    results: dict[str, int] = {}

    def one(cid: str) -> tuple[str, int]:
        log = RUNS / cid / "pipeline.log"
        log.parent.mkdir(parents=True, exist_ok=True)
        with log.open("a") as f:
            f.write(f"\n===== {datetime.now(timezone.utc).isoformat(timespec='seconds')} =====\n")
            f.flush()
            p = subprocess.run([sys.executable, "-I", str(HERE / "pipeline.py"), cid], stdout=f, stderr=subprocess.STDOUT)
        return cid, p.returncode

    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        for cid, rc in ex.map(one, picked):
            results[cid] = rc
            print(f"batch: {cid}: {'ok' if rc == 0 else 'FAILED (see scripts/bank/runs/' + cid + '/pipeline.log)'}", flush=True)
    print("\nbatch summary:")
    bad = 0
    for cid in picked:
        r = Run(cid)
        if results[cid] == 0:
            print(f"  {cid}: complete")
            for k, v in r.state["gates"].items():
                if v["level"] == "warn":
                    print(f"    NEEDS A LOOK  {k}: {v['detail']}")
            for w in r.state["warnings"]:
                print(f"    NEEDS A LOOK  {w['text']}")
        else:
            bad += 1
            failed = next(((s, e) for s, e in r.state["stages"].items() if e.get("status") in ("failed", "interrupted")), None)
            print(f"  {cid}: FAILED at {failed[0] if failed else '?'}: {failed[1].get('error', '') if failed else ''}")
    print(f"{len(picked) - bad}/{len(picked)} complete, {bad} failed")
    return 1 if bad else 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Resumable content pipeline for one bank category (see the module docstring).")
    ap.add_argument("id", nargs="?", help="category id (bank/<domain>/<id>.md)")
    ap.add_argument("--from", dest="start", choices=STAGES, help="forget this stage and every later one, then run from it")
    ap.add_argument("--dry-run", action="store_true", help="print what would run; change nothing")
    ap.add_argument("--force", action="store_true", help="discard hand-run mined outputs / allow non-draft status")
    ap.add_argument("--restart", action="store_true", help="a draft with nothing confirmed: empty its tiers, delete its run "
                    "state, probe and mined outputs (plan, scope, Inbox kept), then run every stage")
    ap.add_argument("--batch", type=int, metavar="N", help="run the next N not-yet-done categories in design/triage/ranked.md order")
    ap.add_argument("--from-rank", type=int, default=1, metavar="K", help="with --batch: start at rank K")
    ap.add_argument("--jobs", type=int, default=1, help="with --batch: categories in parallel (default 1)")
    a = ap.parse_args()
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(143))  # lets `finally` blocks kill the LLM child processes
    os.chdir(REPO)
    try:
        if a.batch:
            if a.id or a.start:
                ap.error("--batch takes no id and no --from")
            return run_batch(a.batch, a.from_rank, a.jobs, a.dry_run)
        if not a.id:
            ap.error("give a category id or --batch N")
        if a.restart:
            if a.start or a.dry_run:
                ap.error("--restart runs every stage: no --from, no --dry-run")
            print(f"[{a.id}] restart: removed {len(restart(a.id))} tiered lines, run state and mined outputs")
        return run_category(a.id, a.start, a.dry_run, a.force)
    except (PipelineError, llm.LLMError) as e:
        print(f"\nPIPELINE FAILED: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
