#!/usr/bin/env python3
"""One entry point for the answer bank: fetch sources, derive answers, score tiers, check. Stdlib only.

  npm run bank:build -- all [--no-backup]     fetch -> derive -> score -> check
  npm run bank:build -- fetch [--no-backup]   corpora + references into ~/nullion-corpora, then a restic backup
  npm run bank:build -- derive [<id>...]      source-first builders (scripts/sources/<id>.py) + membership merge
  npm run bank:build -- score [<id>...]       Jev familiarity + evidence tiers, applied to (auto) lines (all if none)
  npm run bank:build -- check                 bank index + the full test suite
  npm run bank:build -- new "<prompt>" --domain <domain> [--id <id>]
                                              a new category from a proposed prompt: draft bank file and scope spec,
                                              harvest pipeline (coverage-checked plan, recall gate), then score
  npm run bank:build -- drafts [--jobs J] [--limit N] [<id>...]
                                              every draft with no answers yet, or stopped partway by anything but a
                                              quality gate (design/triage/ranked.md order; cut and
                                              merge verdicts skipped): scope spec, pipeline, recall promote, then
                                              score them all and check; one category's failure never stops the others,
                                              and the run exits non-zero listing every failure
  npm run bank:build -- resource [--jobs J] [--limit N] [<id>...]
                                              re-source built categories (scripts/bank/resource.py: the update path,
                                              verified new sources, new names only through the filter, gates: recall
                                              no drop, precision on what was added); default every approved category
                                              not yet re-sourced, smallest first; then score them and check
  npm run bank:build -- status                one row per category: scope, builder, scored, (auto) share, gates

Every step runs the existing script for it and stops at the first failure, loudly (non-zero exit, the step named).
LLM defaults when unset: the pass-A role on Claude Haiku 5.5 (NULLION_A_BACKEND=claude), Haiku 5.5 for the rest.
The scope spec and the plan a `new` category gets are LLM-drafted and say so; Bit Flip and Works on my machine stay
the owner's to pick, and the category stays `status: draft` until the owner approves it.
"""
import argparse
import json
import os
import pathlib
import re
import subprocess
import sys
import threading
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import pipeline  # noqa: E402
import llm  # noqa: E402

PY = [sys.executable, "-I"]
def read_domains(path: pathlib.Path) -> list[str]:
    """The bank loader's own domain list (`export const DOMAINS = [...]` in src/data/bank-format.ts), so a new domain
    is added in one place. A copy kept here once missed everyday-computing."""
    m = re.search(r"export const DOMAINS = \[(.*?)\]", path.read_text(), re.S)
    names = re.findall(r"'([a-z0-9-]+)'", m.group(1)) if m else []
    if not names:
        raise RuntimeError(f"no `export const DOMAINS = [...]` list in {path}")
    return names


DOMAINS = read_domains(REPO / "src" / "data" / "bank-format.ts")
ENV = {"NULLION_A_BACKEND": "claude", "NULLION_A_MODEL": "claude-haiku-5-5", "NULLION_HAIKU_MODEL": "claude-haiku-5-5"}


class StepFailed(RuntimeError):
    pass


def step(name: str, cmd: list[str], log: pathlib.Path | None = None) -> None:
    head = f"\n== {name}: {' '.join(c if ' ' not in c else repr(c) for c in cmd[1:] if not c.startswith('-I'))}"
    env = {**ENV, **os.environ}
    if log is None:
        print(head, flush=True)
        r = subprocess.run(cmd, cwd=REPO, env=env)
    else:
        with log.open("a") as f:
            f.write(head + "\n")
            f.flush()
            r = subprocess.run(cmd, cwd=REPO, env=env, stdout=f, stderr=subprocess.STDOUT)
    if r.returncode != 0:
        raise StepFailed(f"step '{name}' failed (exit {r.returncode})" + (f", see {log.relative_to(REPO)}" if log else ""))


def builders() -> dict[str, pathlib.Path]:
    """Category id -> its source-first builder, scripts/sources/<id with _>.py (one with a main that writes
    ~/nullion-corpora/derived/<id>.json)."""
    out = {}
    for p in (REPO / "scripts" / "sources").glob("*.py"):
        cid = p.stem.replace("_", "-")
        if (REPO / "scripts" / "bank" / "scopes" / f"{cid}.md").exists() and "write_derived" in p.read_text():
            out[cid] = p
    return out


def do_fetch(no_backup: bool) -> None:
    step("fetch corpora", [*PY, "scripts/fetch-corpora.py"])
    step("fetch references", [*PY, "scripts/fetch-references.py"])
    # Backups are the owner's to run (scripts/backup-corpora.sh, when the drive is plugged in); it stamps
    # ~/.config/nullion/last-corpora-backup. A fetch only says how old the last backup is.
    del no_backup
    stamp = pathlib.Path.home() / ".config" / "nullion" / "last-corpora-backup"
    print(f"\nlast corpora backup: {stamp.read_text().strip() if stamp.exists() else 'never stamped'} "
          "(run sh scripts/backup-corpora.sh with the Development drive plugged in)")


def do_derive(ids: list[str]) -> None:
    b = builders()
    for cid in ids or sorted(b):
        if cid not in b:
            raise StepFailed(f"{cid} has no source-first builder (scripts/sources/{cid.replace('-', '_')}.py with a scope spec)")
        step(f"derive {cid}", [*PY, str(b[cid].relative_to(REPO))])
        step(f"merge {cid}", [*PY, "scripts/sources/merge_derived.py", cid])


def do_score(ids: list[str]) -> None:
    step("score", [*PY, "scripts/bank/score.py", *(ids or ["--all"]), "--apply"])


def do_check() -> None:
    step("bank index", ["npm", "run", "-s", "bank:index"])
    step("draft links", [*PY, "scripts/bank/draft-links.py"])
    step("tests", ["npm", "test", "--silent"])


def slug(prompt: str) -> str:
    m = re.match(r"^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?(.+?)[.?!]?$", prompt.strip(), re.I)
    if not m:
        raise SystemExit(f'a prompt reads "Name a ...", got {prompt!r}')
    return re.sub(r"[^a-z0-9]+", "-", m.group(1).lower()).strip("-")


def draft_scope(prompt: str, cid: str) -> str | None:
    """Draft scripts/bank/scopes/<cid>.md with Haiku if missing; returns the drafted Accepts sentence (None if the
    scope already existed)."""
    import llm  # noqa: E402
    os.environ.update({k: v for k, v in ENV.items() if k not in os.environ})
    scope = REPO / "scripts" / "bank" / "scopes" / f"{cid}.md"
    if scope.exists():
        return None
    example = (REPO / "scripts" / "bank" / "scopes" / "unix-daemon.md").read_text()
    # An existing category is anchored to what it already is: its Accepts line and its confirmed answers. Unanchored,
    # with only the prompt and a sub-kind quota, the compiler draft (2026-11-29) padded the edges with a neighbouring
    # kind (parser generators, "compiler-compilers"), and every later stage obeyed it.
    bank = next((p for p in (REPO / "bank").glob(f"*/{cid}.md") if p.parent.name != "reports"), None)
    anchor, kinds = "", "5-10 lines"
    if bank:
        b = pipeline.parse_bank(bank)
        confirmed = [a["name"] for h, lst in b["tiers"].items() for a in lst if not a["auto"]]
        tiered = [a["name"] for lst in b["tiers"].values() for a in lst]
        sample = (confirmed or tiered)[:80]
        if b["accepts"] or sample:
            anchor = f"""
THIS CATEGORY ALREADY EXISTS. Its scope must describe what it already is, never widen it:
- its players' rule (Accepts line): {b['accepts'] or '(none)'}
- answers it already has{' (owner-confirmed)' if confirmed else ''}: {'; '.join(sample)}
Every sub-kind must be one these answers already belong to, or one the Accepts line names outright. Never add a
neighbouring kind of tool that makes, runs, analyses or edits the thing (for a compiler: no parser generators, linkers,
assemblers, interpreters or build systems unless the Accepts line names them); put such neighbours under ## Out.
"""
            kinds = "as many lines as the category really has, often 3-8; never pad to a number"
    # A category from a vetted proposal sheet brings the players' readings (vet.py proposals, 2026-12-05): without
    # them the draft sees only the prompt, and the turned-away guesses the vet found go unruled.
    vet = pipeline.load_module("vet", REPO / "scripts" / "bank" / "vet.py")
    anchor += vet.scope_brief(cid)
    ask = f"""You write scope specs for nullion, a computing-trivia game: a prompt like "{prompt}" accepts every named
instance or kind that experts name in a real codebase, its docs or a paper (designs, systems, named primitives;
never API calls, config symbols or one-off instances). A scope spec fixes what the prompt means BEFORE answers are
harvested, so sources are chosen to cover all of it and every judge rules the same way. Here is one (another prompt):

{example}
{anchor}
Write the scope spec for "{prompt}" in exactly that format: the `# Scope:` line; `id: {cid} · by: claude (draft: the
owner may veto any line)`; one paragraph; `## Sub-kinds` ({kinds}, `- <name>: <what, with real examples>`); `## In`;
`## Out` (the near misses a judge would otherwise argue about); `## Examples` with lines for off-by-one, npe, leak,
race, heisenbug (real names, shallowest first). Then, on a last line starting `ACCEPTS: `, one plain sentence for
players saying what counts. Reply with only the spec and that line."""

    def check(text):
        t = text.strip() if isinstance(text, str) else ""
        for need in ("# Scope:", "## Sub-kinds", "## In", "## Out", "## Examples", "ACCEPTS: "):
            if need not in t:
                raise ValueError(f"missing {need!r}")
        pipeline.scope_subkinds(t.split("ACCEPTS: ")[0])
        return t
    text = llm.call_text("haiku", ask, check)
    spec, accepts = text.rsplit("ACCEPTS: ", 1)
    scope.write_text(spec.strip() + "\n")
    return accepts.strip()


TRANSIENT = ("Throttled", "URLError", "Connection reset", "timed out", "HTTP Error 5", "RESOURCE_EXHAUSTED", "rate limit")
QUOTA_MARKERS = llm.QUOTA_MARKERS
QUOTA_RESET = re.compile(r"resets (\d{1,2})(?::(\d\d))?\s*(am|pm)", re.I)


def wait_quota(text: str, log: pathlib.Path | None, cid: str) -> bool:
    """The Claude plan's limit ran out: sleep until the reset time the CLI printed (+2 min), then True. False when no
    reset time is given (the batch then stops instead)."""
    import datetime
    import time
    m = None
    for m in QUOTA_RESET.finditer(text):
        pass
    if not m:
        return False
    h, mi, ap = int(m.group(1)) % 12, int(m.group(2) or 0), m.group(3).lower()
    now = datetime.datetime.now()
    at = now.replace(hour=h + (12 if ap == "pm" else 0), minute=mi, second=0, microsecond=0)
    if at < now - datetime.timedelta(minutes=5):
        at += datetime.timedelta(days=1)
    secs = max(0, (at - now).total_seconds()) + 120
    _note(log, f"!! {cid}: Claude usage limit; waiting until {at:%H:%M} (+2 min) for the reset")
    time.sleep(secs)
    return True
# The machine lost the network (not a source or a model problem): wait for it and rerun, without spending a recovery.
OFFLINE = ("Can't reach the API server", "ENOTFOUND", "Throttled", "URLError", "Connection reset", "Network is unreachable",
           "nodename nor servname", "Temporary failure in name resolution", "timed out")
OFFLINE_WAIT_S = 3 * 3600


def online() -> bool:
    import urllib.request
    for url in ("https://api.anthropic.com/", "https://en.wikipedia.org/"):
        try:
            urllib.request.urlopen(urllib.request.Request(url, method="HEAD"), timeout=10)
        except urllib.error.HTTPError:
            pass  # any HTTP answer means the host is reachable
        except Exception:
            return False
    return True


def wait_online(log: pathlib.Path | None, cid: str) -> None:
    import time
    t0 = time.time()
    if online():
        time.sleep(60)  # a blip that already passed, or a host-side throttle: a minute's grace
        return
    _note(log, f"!! {cid}: offline; waiting for the network (up to {OFFLINE_WAIT_S // 3600} h)")
    while not online():
        if time.time() - t0 > OFFLINE_WAIT_S:
            raise StepFailed(f"{cid}: still offline after {OFFLINE_WAIT_S // 3600} h")
        time.sleep(30)
    _note(log, f"!! {cid}: back online after {time.time() - t0:.0f} s; rerunning")


SOURCE_STAGES = ("plan", "harvest", "filter", "compare", "escalate", "merge")


def _note(log: pathlib.Path | None, msg: str) -> None:
    if log is None:
        print("\n" + msg)
    else:
        with log.open("a") as f:
            f.write(msg + "\n")


def harvest(cid: str, log: pathlib.Path | None = None) -> None:
    """The pipeline for one category, with one try at each recovery the failure calls for:
      head recall below the gate -> promote the Inbox (owner-approved 2026-11-28), recheck from recall;
      a network or LLM hiccup, or a late stage (links, precision...) -> rerun as is (done stages are kept);
      the plan's sources fail (too thin, a missing file, a source that names nothing) -> redraft the plan with the
      failure shown to the model (runs/<id>/plan-rejected.json), then harvest again.
    Anything else, or a second failure of the same kind, stops this category loudly."""
    rdir = REPO / "scripts" / "bank" / "runs" / cid
    used: set[str] = set()
    offline_waits = quota_waits = 0
    cmd = [*PY, "scripts/bank/pipeline.py", cid]
    name = f"pipeline {cid}"
    while True:
        try:
            step(name, cmd, log)
            return
        except StepFailed:
            st = json.loads((rdir / "state.json").read_text())
            failed = [(k, v.get("error", "")) for k, v in st.get("stages", {}).items() if v.get("status") == "failed"]
            stage, err = failed[-1] if failed else ("", "")
            logs = (rdir / "logs" / f"{stage}.log").read_text(errors="replace")[-4000:] if stage and (rdir / "logs" / f"{stage}.log").exists() else ""
            tail = err + logs[-3000:]
            if any(m in tail for m in QUOTA_MARKERS) and quota_waits < 3:
                quota_waits += 1
                if not wait_quota(tail, log, cid):
                    raise
                continue  # same command again: done stages are kept
            if any(m in err or m in logs[-1500:] for m in OFFLINE) and offline_waits < 5:
                offline_waits += 1
                wait_online(log, cid)
                continue  # same command again: done stages are kept
            if st.get("gates", {}).get("head recall", {}).get("level") == "fail" and "recall" not in used:
                used.add("recall")
                _note(log, f"!! {cid}: head recall below the gate; promoting its Inbox and rechecking once")
                step(f"promote inbox {cid}", [*PY, "scripts/bank/promote-inbox.py", cid], log)
                cmd, name = [*PY, "scripts/bank/pipeline.py", cid, "--from", "recall"], f"pipeline {cid} (from recall)"
            elif "GATE FAILED" in err and "filter kept" not in err:
                # A quality gate (precision, ...) measured a real problem: rerunning would only remeasure it. The
                # "filter kept nothing" gate is the exception: it says the plan's sources were wrong, so replan.
                raise
            elif (any(t in err or t in logs for t in TRANSIENT) or stage not in SOURCE_STAGES) and "retry" not in used:
                used.add("retry")
                _note(log, f"!! {cid}: {stage} failed ({err[:160]}); rerunning once as is")
                cmd, name = [*PY, "scripts/bank/pipeline.py", cid], f"pipeline {cid} (retry)"
            elif stage in SOURCE_STAGES and "replan" not in used:
                used.add("replan")
                plan = REPO / "scripts" / "bank" / "plans" / f"{cid}.json"
                if plan.exists():
                    (rdir / "plan-rejected.json").write_text(json.dumps(
                        {"error": err, "plan": json.loads(plan.read_text())}, indent=1) + "\n")
                    plan.unlink()
                _note(log, f"!! {cid}: its plan's sources failed at {stage} ({err[:160]}); redrafting the plan once")
                cmd, name = [*PY, "scripts/bank/pipeline.py", cid, "--from", "plan", "--force"], f"pipeline {cid} (new plan)"
            else:
                raise


def start_batch(kind: str, ids: list[str]) -> None:
    """scripts/bank/runs/batch.json: the batch the status line counts finished builds for ("✓ 11/21"). Written at the
    start of every batch, so a new batch resets the counter (owner, 2026-12-02); single reruns leave it alone."""
    from datetime import datetime
    (REPO / "scripts" / "bank" / "runs").mkdir(parents=True, exist_ok=True)
    (REPO / "scripts" / "bank" / "runs" / "batch.json").write_text(json.dumps(
        {"kind": kind, "started": datetime.now().isoformat(timespec="seconds"), "ids": ids}, indent=1) + "\n")


def do_new(prompt: str, domain: str, cid: str | None) -> None:
    cid = cid or slug(prompt)
    start_batch("new", [cid])
    path = REPO / "bank" / domain / f"{cid}.md"
    scope = REPO / "scripts" / "bank" / "scopes" / f"{cid}.md"
    if any((REPO / "bank").glob(f"*/{cid}.md")) and not path.exists():
        raise SystemExit(f"{cid} already exists in another domain")
    accepts = draft_scope(prompt, cid)
    if accepts is not None:
        print(f"drafted {scope.relative_to(REPO)} (LLM draft: the owner vetoes)")
    if not path.exists():
        if accepts is None:
            raise SystemExit(f"{scope.relative_to(REPO)} exists but {path.relative_to(REPO)} does not: write its Accepts line by hand")
        path.write_text(f"# {prompt.strip()}\nid: {cid} · domain: {domain} · status: draft\n> {accepts}\n\n## Inbox\n")
        print(f"created {path.relative_to(REPO)} (status: draft)")
        step("bank index", ["npm", "run", "-s", "bank:index"])
    harvest(cid)
    do_score([cid])
    do_check()
    print(f"\n{cid}: done. Still the owner's: veto the scope spec and plan, pick Bit Flip and Works on my machine, approve.")


def empty_drafts() -> list[str]:
    out = []
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in ("reports", "links") or p.name == "index.md":
            continue
        b = pipeline.parse_bank(p)
        if b["status"] != "draft":
            continue
        st = REPO / "scripts" / "bank" / "runs" / p.stem / "state.json"
        stages = json.loads(st.read_text()).get("stages", {}) if st.exists() else {}
        errs = [v.get("error", "") for v in stages.values() if v.get("status") == "failed"]
        if not any(lst for h, lst in b["tiers"].items() if h != "Inbox"):
            out.append(p.stem)  # nothing built yet
        elif errs and not any("GATE FAILED" in e for e in errs):
            out.append(p.stem)  # stopped partway by a failure a rerun can get past (a quality gate stays stopped)
    return out


HELD = REPO / "scripts" / "bank" / "held.json"


def held() -> dict[str, str]:
    """Drafts the owner has held (scripts/bank/held.json): skipped by a plain `drafts`, refused by name. Unticking a
    sheet item cannot hold a draft whose stub already exists, because `drafts` builds every empty one."""
    d = json.loads(HELD.read_text())
    if not isinstance(d.get("held"), dict):
        raise SystemExit(f"{HELD}: expected {{\"held\": {{\"<id>\": \"<reason>\"}}}}")
    return d["held"]


def do_drafts(ids: list[str], jobs: int, limit: int | None) -> None:
    hold = held()
    named = [i for i in ids if i in hold]
    if named:
        raise SystemExit("held by the owner (scripts/bank/held.json): " + "; ".join(f"{i}: {hold[i]}" for i in named)
                         + ". Remove the line to release it.")
    if not ids:
        empty = set(empty_drafts()) - set(hold)
        if hold:
            print(f"held, not built: {', '.join(sorted(hold))}")
        order = [(cid, verdict) for _, cid, verdict in pipeline.ranked()]
        ranked_ids = {cid for cid, _ in order}
        skipped = [f"{cid} ({v})" for cid, v in order if cid in empty and v in ("cut", "merge")]
        ids = [cid for cid, v in order if cid in empty and v not in ("cut", "merge")]
        ids += sorted(empty - ranked_ids)
        if skipped:
            print(f"skipped by triage verdict: {', '.join(skipped)}")
    ids = ids[:limit] if limit else ids
    start_batch("drafts", ids)
    print(f"drafts: {len(ids)} categories, {jobs} at a time; per-category logs in scripts/bank/runs/<id>/build.log", flush=True)
    results: dict[str, str] = {}
    lock = threading.Lock()
    quota = threading.Event()

    def one(cid: str) -> None:
        log = REPO / "scripts" / "bank" / "runs" / cid / "build.log"
        log.parent.mkdir(parents=True, exist_ok=True)
        if quota.is_set():
            with lock:
                results[cid] = "NOT RUN: the LLM quota ran out earlier in this batch"
            return
        try:
            prompt = pipeline.parse_bank(pipeline.bank_path(cid))["prompt"]
            for _ in range(5):
                try:
                    drafted = draft_scope(prompt, cid)
                    break
                except Exception as e:  # the scope draft's LLM call: an outage or the usage limit waits
                    if any(m in str(e) for m in QUOTA_MARKERS):
                        if not wait_quota(str(e), log, cid):
                            raise
                        continue
                    if not any(m in str(e) for m in OFFLINE):
                        raise
                    wait_online(log, cid)
            else:
                raise StepFailed(f"{cid}: scope draft kept failing offline")
            if drafted is not None:
                with log.open("a") as f:
                    f.write(f"drafted scripts/bank/scopes/{cid}.md (LLM draft: the owner vetoes)\n")
            harvest(cid, log)
            res = "ok"
        except (StepFailed, RuntimeError, ValueError, SystemExit) as e:
            res = f"FAILED: {e}"
            # Only the final failure counts: a log also holds quota messages a category already waited out
            # (matrix-factorization, 2026-11-28, then failed on something else and stopped the whole batch).
            last = log.read_text(errors="replace").rsplit("PIPELINE FAILED", 1)[-1][:2000] if log.exists() else ""
            if any(m in str(e) or m in last for m in QUOTA_MARKERS):
                quota.set()
                res += " (LLM QUOTA EXHAUSTED: the rest of the batch is not run)"
        with lock:
            results[cid] = res
            print(f"[{len(results)}/{len(ids)}] {cid}: {res}", flush=True)

    with ThreadPoolExecutor(max_workers=jobs) as ex:
        list(ex.map(one, ids))
    good = [c for c in ids if results[c] == "ok"]
    if good:
        do_score(good)
        do_check()
    bad = {c: r for c, r in results.items() if r != "ok"}
    print(f"\ndrafts: {len(good)} built, {len(bad)} failed")
    if bad:
        for c, r in bad.items():
            print(f"  {c}: {r}")
        raise StepFailed(f"{len(bad)} of {len(ids)} categories failed (listed above)")


def resource_pending() -> list[str]:
    """Approved categories with no finished re-source (runs/<id>/resource.json), smallest first."""
    out = []
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in ("reports", "links") or p.name == "index.md":
            continue
        b = pipeline.parse_bank(p)
        rs = REPO / "scripts" / "bank" / "runs" / p.stem / "resource.json"
        if b["status"] != "approved" or (rs.exists() and json.loads(rs.read_text()).get("finished")):
            continue
        out.append((sum(len(v) for h, v in b["tiers"].items() if h != "Inbox"), p.stem))
    return [cid for _, cid in sorted(out)]


def resource_one(cid: str, log: pathlib.Path) -> str:
    """resource.py for one category; it resumes where it stopped, so the usage limit and outages wait and rerun it."""
    waits = {"quota": 0, "offline": 0}
    while True:
        try:
            step(f"resource {cid}", [*PY, "scripts/bank/resource.py", cid], log)
            st = json.loads((REPO / "scripts" / "bank" / "runs" / cid / "resource.json").read_text())
            return st["summary"]
        except StepFailed:
            tail = log.read_text(errors="replace")[-4000:]
            if any(m in tail for m in QUOTA_MARKERS) and waits["quota"] < 3:
                waits["quota"] += 1
                if not wait_quota(tail, log, cid):
                    raise
            elif any(m in tail[-1500:] for m in OFFLINE) and waits["offline"] < 5:
                waits["offline"] += 1
                wait_online(log, cid)
            else:
                raise


def do_resource(ids: list[str], jobs: int, limit: int | None) -> None:
    ids = ids or resource_pending()
    ids = ids[:limit] if limit else ids
    start_batch("resource", ids)
    print(f"resource: {len(ids)} categories, {jobs} at a time; logs in scripts/bank/runs/<id>/resource.log", flush=True)
    results: dict[str, str] = {}
    lock = threading.Lock()

    def one(cid: str) -> None:
        log = REPO / "scripts" / "bank" / "runs" / cid / "resource.log"
        log.parent.mkdir(parents=True, exist_ok=True)
        try:
            res = "ok: " + resource_one(cid, log)
        except (StepFailed, RuntimeError, ValueError, KeyError) as e:
            last = log.read_text(errors="replace").rsplit("RE-SOURCE FAILED", 1)[-1][:600] if log.exists() else ""
            res = f"FAILED: {e}{(' ' + last.strip()) if last else ''}"
        with lock:
            results[cid] = res
            print(f"[{len(results)}/{len(ids)}] {cid}: {res}", flush=True)

    with ThreadPoolExecutor(max_workers=jobs) as ex:
        list(ex.map(one, ids))
    good = [c for c in ids if results[c].startswith("ok")]
    if good:
        do_score(good)
        do_check()
    bad = {c: r for c, r in results.items() if not r.startswith("ok")}
    print(f"\nresource: {len(good)} re-sourced, {len(bad)} failed (each report: bank/reports/<id>.md, '## Re-source report')")
    if bad:
        for c, r in bad.items():
            print(f"  {c}: {r}")
        raise StepFailed(f"{len(bad)} of {len(ids)} categories failed (listed above)")


def do_status() -> None:
    b = builders()
    print(f"{'category':34} {'status':9} {'scope':5} {'builder':7} {'scored':6} {'auto':>5} {'pipeline':10} gates")
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in ("reports", "links"):
            continue
        c = pipeline.parse_bank(p)
        n = sum(len(v) for v in c["tiers"].values())
        if not n and c["status"] == "retired":
            continue
        auto = sum(a["auto"] for v in c["tiers"].values() for a in v)
        st = REPO / "scripts" / "bank" / "runs" / p.stem / "state.json"
        state = json.loads(st.read_text()) if st.exists() else {}
        gates = state.get("gates", {})
        ver = pipeline.stage_versions(state) if state else "-"
        fails = [k for k, v in gates.items() if v["level"] == "fail"]
        scored = (REPO / "scripts" / "bank" / "runs" / p.stem / "familiarity-jev.json").exists()
        print(f"{p.stem:34} {c['status']:9} {'yes' if (REPO / 'scripts/bank/scopes' / f'{p.stem}.md').exists() else '-':5} "
              f"{'yes' if p.stem in b else '-':7} {'yes' if scored else '-':6} {(auto / n if n else 0):5.0%} {ver.replace(' (unversioned)', ''):10} "
              f"{'FAIL: ' + ', '.join(fails) if fails else ''}")


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("cmd", choices=["all", "fetch", "derive", "score", "check", "new", "drafts", "resource", "status"])
    ap.add_argument("args", nargs="*")
    ap.add_argument("--no-backup", action="store_true")
    ap.add_argument("--domain", choices=DOMAINS)
    ap.add_argument("--id")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--limit", type=int)
    a = ap.parse_args()
    try:
        if a.cmd == "all":
            do_fetch(a.no_backup)
            do_derive([])
            do_score([])
            do_check()
        elif a.cmd == "fetch":
            do_fetch(a.no_backup)
        elif a.cmd == "derive":
            do_derive(a.args)
        elif a.cmd == "score":
            do_score(a.args)
        elif a.cmd == "check":
            do_check()
        elif a.cmd == "new":
            if len(a.args) != 1 or not a.domain:
                ap.error('new takes one quoted prompt and --domain')
            do_new(a.args[0], a.domain, a.id)
        elif a.cmd == "drafts":
            do_drafts(a.args, a.jobs, a.limit)
        elif a.cmd == "resource":
            do_resource(a.args, a.jobs, a.limit)
        elif a.cmd == "status":
            do_status()
    except StepFailed as e:
        print(f"\nBUILD FAILED: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
