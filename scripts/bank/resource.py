#!/usr/bin/env python3
"""Re-source one built category: the update path, a subset of pipeline.py plus a few steps of its own.

  python3 -I scripts/bank/resource.py <id> [--restart]

Steps (resumable: runs/<id>/resource.json records each one; a rerun continues where a failure stopped):
  baseline   snapshot the bank file (runs/<id>/resource-before.md), its links and search files, and its tier answers; mark the call logs
  scope      draft scripts/bank/scopes/<id>.md only if missing (anchored to the Accepts line and confirmed answers)
  memory     one Haiku call (measure/<id>/memory.json): per sub-kind, answers players type and sources that list them.
             It feeds the source check, the recall probe and the source-gap report (the full pipeline asks again)
  sources    verify the proposed sources by script (they exist, and share >= 3 answers and >= 5% of their names with
             the tiers: source-audit.check_source), add the verified ones to the plan and its covers (a sub-kind no source
             covers is a gap in the report and the summary line, not a failure); 3+ verified and
             no "## Main sources" yet -> write that section
  pipeline   pipeline.py stages harvest, filter, compare, escalate, merge (new names only reach the filter)
  promote    promote-inbox.py --kept-only: Inbox lines the filter kept and a source names, into their suggested tiers
  names      pipeline stages aliases (aliases + search queries in one call), links, search (only lines still lacking)
  recall     the memory call's probe against the tiers, before vs after, by script. Gate: recall did not drop.
             (The absolute 85% gate is for new categories: a re-source's long tail is often in no source.)
  precision  a Sonnet review of up to 10 of the ADDED answers. Gate: >= 90% members. Below: the flagged names go
             to the Inbox and a second sample of the other additions decides; a second fail restores the bank file
             from the snapshot (nothing promoted stays) and stops
  report     "## Re-source report" in bank/reports/<id>.md: what was added (flagged first), recall, sources, cost

Scripts never touch a confirmed line: everything added is (auto), for the owner to skim. --restart forgets a
finished or failed re-source and starts over from baseline.
"""
import json
import pathlib
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402

STEPS = ["baseline", "scope", "memory", "sources", "pipeline", "promote", "names", "recall", "precision", "report"]
PIPELINE_STAGES = ["harvest", "filter", "compare", "escalate", "merge"]
NAME_STAGES = ["aliases", "links", "search"]
PRECISION_SAMPLE = 10
MIN_SOURCE_NAMES = 8  # check_plan's floor for a wiki category or a listing
CALL_HEAD = re.compile(r"^--- (\S+)(?: via \S+)?(?: text)? call, (\d+)s, exit (\d+)", re.M)
USAGE = re.compile(r"usage: (\d+) in, (\d+) out")


class ResourceError(P.PipelineError):
    pass


def tier_names(path: pathlib.Path) -> list[str]:
    b = P.parse_bank(path)
    return [e["name"] for h, lst in b["tiers"].items() if h != "Inbox" for e in lst]


def log_sizes(run: P.Run) -> dict[str, int]:
    return {p.name: p.stat().st_size for p in run.logs.glob("*.log")} if run.logs.exists() else {}


def usage_since(run: P.Run, mark: dict[str, int]) -> list[tuple[str, int, int, int, int]]:
    """Per call log: (log, calls, tokens in, tokens out, call seconds) appended since the mark."""
    rows = []
    for p in sorted(run.logs.glob("*.log")):
        text = p.read_bytes()[mark.get(p.name, 0):].decode(errors="replace")
        calls = CALL_HEAD.findall(text)
        if calls:
            use = USAGE.findall(text)
            rows.append((p.stem, len(calls), sum(int(a) for a, _ in use), sum(int(b) for _, b in use), sum(int(s) for _, s, _ in calls)))
    return rows


def probe_recall(run: P.Run, probe: list[dict]) -> tuple[int, list[str]]:
    """How many probe answers the tiers accept (Inbox lines are rejected in play), and the names of the rest."""
    misses = P.load_module("misses", HERE / "misses.py")
    text = run.bank.read_text()
    playable = misses.playable_keys(text)
    subj = P.prompt_subject(P.parse_bank(run.bank)["prompt"])
    hit, miss = 0, []
    for x in probe:
        if P.probe_keys(x["name"], x.get("aliases", []), subj, misses.norm) & playable:
            hit += 1
        else:
            miss.append(x["name"])
    return hit, miss


def bank_index() -> None:
    r = subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, capture_output=True, text=True)
    if r.returncode:  # the output is the only clue to why (it was captured and dropped before)
        raise ResourceError(f"npm run bank:index failed (exit {r.returncode}):\n{(r.stdout + r.stderr)[-3000:]}")


class Resource:
    def __init__(self, cid: str):
        self.run = P.Run(cid)
        self.cid = cid
        self.path = self.run.dir / "resource.json"
        self.st = json.loads(self.path.read_text()) if self.path.exists() else {"id": cid, "done": [], "times": {}}

    def save(self) -> None:
        self.run.dir.mkdir(parents=True, exist_ok=True)
        BE.atomic_write(self.path, json.dumps(self.st, indent=1, ensure_ascii=False) + "\n")  # two re-sources of one
        # category are refused by Run.save (its state check), so one writer: this only keeps the file whole

    def keyed(self) -> list[tuple[pathlib.Path, pathlib.Path]]:
        """The per-answer files the names step rewrites (keys must equal the answers), with their baseline snapshots.
        A file absent at baseline is recorded as <snapshot>.absent: restoring it means deleting what the run made."""
        return [(REPO / "bank" / d / f"{self.cid}.json", self.run.dir / f"resource-before.{d}.json") for d in ("links", "search")]

    def restore(self) -> None:
        """Put the bank file and its per-answer files back as they were at baseline (the plan and scope keep their
        verified sources). The bank file goes back through bankedit, so a restore cannot undo an owner edit made
        during the run (a confirmed line changed since baseline stops it, loudly). Snapshots are checked before
        anything is written: a live links/search file with neither a snapshot nor an absent marker would stay keyed
        to answers that are gone, so that fails first."""
        for live, snap in self.keyed():
            absent = snap.with_name(snap.name + ".absent")
            if live.exists() and not snap.exists() and not absent.exists():
                raise ResourceError(f"{self.cid}: no baseline snapshot {snap.name}: restore {live} by hand")
        before = (self.run.dir / "resource-before.md").read_text()
        # Where the baseline's Inbox lines were found, as it was: the run may have folded a line into a tier line,
        # which took its record along, and the line coming back to the Inbox needs it again.
        snap = self.run.dir / f"resource-before.{BE.EVIDENCE}"
        if not snap.exists() and not snap.with_name(snap.name + ".absent").exists():
            raise ResourceError(f"{self.cid}: no baseline snapshot {snap.name}: restore {BE.EVIDENCE} by hand")
        names = {e.name for lst in BE.Bank(self.run.bank, before).sections.values() for e in lst}
        evidence = {k: v for k, v in json.loads(snap.read_text()).items() if k in names} if snap.exists() else {}
        try:
            BE.write(self.run.bank, self.run.bank.read_text(), before, index=False, evidence=evidence)
        except BE.BankEditError as e:
            raise ResourceError(f"{self.cid}: cannot restore the baseline: {e}") from e
        with P.global_lock("bank"):  # the exact baseline links/search (write() already dropped the gone keys)
            for live, snap in self.keyed():
                if snap.exists():
                    shutil.copyfile(snap, live)
                elif snap.with_name(snap.name + ".absent").exists():
                    live.unlink(missing_ok=True)
            bank_index()
        self.st["restored"] = True
        self.save()

    # ------------------------------------------------------------ steps

    def baseline(self) -> None:
        b = P.parse_bank(self.run.bank)
        if b["status"] == "retired":
            raise ResourceError(f"{self.cid} is retired")
        self.run.dir.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(self.run.bank, self.run.dir / "resource-before.md")
        ev, snap = BE.MEASURE / self.cid / BE.EVIDENCE, self.run.dir / f"resource-before.{BE.EVIDENCE}"
        snap.unlink(missing_ok=True)
        snap.with_name(snap.name + ".absent").unlink(missing_ok=True)
        if ev.exists():
            shutil.copyfile(ev, snap)
        else:
            snap.with_name(snap.name + ".absent").write_text("")
        for live, snap in self.keyed():
            absent = snap.with_name(snap.name + ".absent")
            snap.unlink(missing_ok=True)
            absent.unlink(missing_ok=True)
            if live.exists():
                shutil.copyfile(live, snap)
            else:
                absent.write_text("")
        self.st["before"] = tier_names(self.run.bank)
        self.st["mark"] = log_sizes(self.run)
        self.st["started"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        self.st["pipeline"], self.st["commit"] = P.PIPELINE_VERSION, P.git_commit()

    def scope(self) -> None:
        build = P.load_module("build", HERE / "build.py")
        accepts = build.draft_scope(P.parse_bank(self.run.bank)["prompt"], self.cid)
        self.st["scope"] = "drafted (anchored; the owner may veto)" if accepts else "existing"

    def memory(self) -> None:
        b = P.parse_bank(self.run.bank)
        n = sum(len(v) for h, v in b["tiers"].items() if h != "Inbox")
        m = llm.call("haiku", P.memory_prompt(self.run, b, 15), lambda d: P.check_memory(d, n, False), log=self.run.log("recall"))
        P.write_json(self.run.measure / "memory.json", m)
        owner = HERE / "probes" / f"{self.cid}.json"
        probe = json.loads(owner.read_text()) if owner.exists() else P.memory_probe(m)
        P.write_json(self.run.measure / "probe.json", probe)
        hit, miss = probe_recall(self.run, probe)  # the bank is still the snapshot: this is "before"
        self.st["recall_before"] = {"hit": hit, "of": len(probe), "misses": miss, "probe": "owner" if owner.exists() else "memory"}

    def sources(self) -> None:
        sa = P.load_module("source_audit", HERE / "source-audit.py")
        mem = json.loads((self.run.measure / "memory.json").read_text())
        rec = sa.audit_from(self.cid, mem["subkinds"])
        plan_f = P.PLANS / f"{self.cid}.json"
        # A category built before plans existed (sorting-algorithm) has none: its verified sources become the plan.
        plan = json.loads(plan_f.read_text()) if plan_f.exists() else {}
        self.st["plan_was"] = "existing" if plan_f.exists() else "none (built before plans)"
        before = P.plan_source_ids(plan)
        chosen: dict[str, dict] = {}  # source id -> {yield, why, subkinds}
        rejected = []
        for row in rec["rows"]:
            for s in row["sources"]:
                c, kind, ref = s["check"], s.get("kind"), s.get("ref", "")
                if not (c.get("exists") and c.get("relevant") and c.get("yield", 0) > 0):
                    rejected.append(f"{kind} {ref} {s.get('path', '')}".strip() + f" ({c.get('note') or ('shared ' + str(c.get('shared')))})")
                    continue
                size = c.get("size", 0)
                if size < MIN_SOURCE_NAMES or (kind == "wiki" and size > P.MAX_WIKI_ARTICLES):
                    # The plan's own limits (check_plan): a relevant but tiny listing (4 articles) or an everything-on-
                    # a-platform category would fail the whole plan, so it is left out here, by name.
                    rejected.append(f"{kind} {ref} {s.get('path', '')}".strip() + f" ({size} names: outside the plan's limits)")
                    continue
                if kind == "wiki":
                    sid = (ref if ref.startswith("Category:") else f"Category:{ref}").replace("_", " ")
                    if sid not in plan.setdefault("wiki", []):
                        plan["wiki"].append(sid)
                elif kind == "github" and s.get("path"):
                    sid = f"{ref}/{s['path']}"
                    if sid not in before and not any(f"{l['repo']}/{l['path']}" == sid for l in plan.get("listings", [])):
                        plan.setdefault("listings", []).append({"repo": ref, "path": s["path"], "type": c.get("listing_type", "dir")})
                elif kind == "local" and ref.startswith("refs/wikipedia-lists/"):
                    stem = ref.removeprefix("refs/").removesuffix(".json").removesuffix(".links.txt")
                    sid = f"refs/{stem}.links.txt"
                    ex = {"tree": "refs", "file": f"{stem}.links.txt", "regex": "^(.+)$"}
                    if ex not in plan.setdefault("extract", []):
                        plan["extract"].append(ex)
                else:
                    continue  # other files and URLs need an extract regex: the source-gap report lists them
                e = chosen.setdefault(sid, {"yield": c["yield"], "why": s.get("why", ""), "subkinds": set()})
                e["subkinds"].add(row["name"])
        if not chosen:  # nothing to extend the plan with: pipeline.. end unchanged, and the plan is left as it was
            gaps: list[str] = []
            if plan_f.exists():  # the plan as it stands still says which sub-kinds nothing covers
                try:
                    P.check_plan(plan, self.run, frozenset(before), [], gaps)
                except ValueError as e:
                    raise ResourceError(f"{self.cid}: the plan fails its check: {e}") from e
            else:  # no plan and no verified source: no sub-kind has one
                gaps = P.scope_subkinds(P.scope_text(self.cid) or "")
            self.st["sources"] = {"added": [], "notes": [], "yield": {}, "rejected": rejected[:20],
                                  "gaps": sum(len(r["missing"]) for r in rec["rows"]), "subkind_gaps": gaps}
            return
        scope = P.scope_text(self.cid)
        if scope is None:
            raise ResourceError(f"{self.cid}: no scope spec after the scope step")
        top = sorted(chosen.items(), key=lambda kv: -kv[1]["yield"])[:P.MAX_MAIN_SOURCES]
        new_scope = None
        if not P.scope_main_sources(scope) and len(top) >= P.MIN_MAIN_SOURCES:
            label = {sid: sid.removeprefix("Category:") if sid.startswith("Category:") else
                     sid.removeprefix("refs/wikipedia-lists/").removesuffix(".links.txt").replace("_", " ") if sid.startswith("refs/") else sid
                     for sid, _ in top}
            plan["main"] = {label[sid]: [sid] for sid, _ in top}
            scope_f = P.SCOPES / f"{self.cid}.md"
            text = scope_f.read_text()
            block = "## Main sources\n" + "".join(f"- {label[sid]}: {e['why'] or 'verified listing'} ({e['yield']} names new to the bank)\n"
                                                  for sid, e in top) + "\n"
            at = text.find("\n## ", text.find("\n## ") + 1)  # after the first section (Sub-kinds)
            new_scope = text[:at + 1] + block + text[at + 1:] if at > 0 else text + "\n" + block
        subs = P.scope_subkinds(P.scope_text(self.cid) or "")
        cov = plan.get("covers") if isinstance(plan.get("covers"), dict) else {}
        old = sorted(before)
        for k in subs:
            mine = [sid for sid, e in chosen.items() if any(k.lower()[:12] in s.lower() or s.lower()[:12] in k.lower() for s in e["subkinds"])]
            cov[k] = sorted(set(mine) | set(cov.get(k) or [])) or old
        plan["covers"] = {k: cov[k] for k in subs if cov[k]}  # an uncovered sub-kind is a reported gap, not an empty list
        gaps: list[str] = []
        try:
            notes: list[str] = []
            P.check_plan(plan, self.run, frozenset(before), notes, gaps)  # loud: a source the harvest can't read fails here
        except ValueError as e:
            raise ResourceError(f"{self.cid}: the extended plan fails its check: {e}") from e
        if new_scope is not None:  # written only once the plan that maps them passed its check
            (P.SCOPES / f"{self.cid}.md").write_text(new_scope)
            self.st["main_written"] = list(plan["main"])
        plan_f.write_text(json.dumps(plan, indent=1, ensure_ascii=False) + "\n")
        self.st["sources"] = {"added": sorted(set(P.plan_source_ids(plan)) - before), "notes": notes,
                              "yield": {sid: e["yield"] for sid, e in chosen.items()}, "rejected": rejected[:20],
                              "gaps": sum(len(r["missing"]) for r in rec["rows"]), "subkind_gaps": gaps}

    def unchanged(self) -> str | None:
        """Why this re-source adds nothing (then pipeline..precision are no-ops and the bank file is untouched)."""
        return self.st.get("unchanged")

    def unharvested(self) -> list[str]:
        """Plan sources the last harvest did not read (its batch `## source:` headers): ones the owner added by hand.
        They count as new, so a hand-added source reaches the filter without the memory call proposing it."""
        plan_f = P.PLANS / f"{self.cid}.json"
        if not plan_f.exists():
            return []
        heads = {re.sub(r" \([^()]*\)$", "", l[len("## source: "):].strip()).removeprefix("Wikipedia ")
                 for f in self.run.mined.glob("batch-*.txt") for l in f.read_text().split("\n") if l.startswith("## source: ")}
        if not heads:
            return []  # never harvested (a planless category): the memory-proposed sources decide
        return sorted(sid for sid in P.plan_source_ids(json.loads(plan_f.read_text())) if sid not in heads and not any(sid in h for h in heads))

    def pipeline(self) -> None:
        new = self.unharvested()
        if new and not self.st["sources"]["added"]:
            self.st["sources"]["added"] = new
            self.st["sources"]["notes"] = [*self.st["sources"].get("notes", []), f"hand-added plan sources not harvested before: {', '.join(new)}"]
            self.save()
        if not self.st["sources"]["added"]:
            # The same plan again would only re-find names its filter already judged: no calls, nothing to add.
            self.st["unchanged"] = "no proposed source verified (the source-gap report lists what was proposed)"
            return
        if not self.st.get("pipeline_reset"):
            self.run.reset_from("harvest")
            self.run.save()
            self.st["pipeline_reset"] = True
            self.save()
        try:
            P.run_stages(self.run, PIPELINE_STAGES, False, True)
        except P.PipelineError as e:
            if "the plan's sources are too thin" not in str(e):
                raise
            self.st["unchanged"] = f"harvest too thin to filter ({e})"

    def promote(self) -> None:
        if self.unchanged():
            self.st["added"] = []
            return
        r = subprocess.run([sys.executable, "-I", str(HERE / "promote-inbox.py"), self.cid, "--kept-only"],
                           cwd=REPO, capture_output=True, text=True)
        with self.run.log("promote").open("a") as f:
            f.write(r.stdout + r.stderr)
        if r.returncode != 0:
            raise ResourceError(f"promote-inbox exited {r.returncode}: {(r.stderr or r.stdout)[-400:]}")
        self.run = P.Run(self.cid)  # promote-inbox rewrote state.json (reset from recall)
        before = set(self.st["before"])
        self.st["added"] = [n for n in tier_names(self.run.bank) if n not in before]

    def names(self) -> None:
        if self.unchanged():
            return
        for s in NAME_STAGES:
            self.run.state["stages"].pop(s, None)
        P.run_stages(self.run, NAME_STAGES, False, True)

    def recall(self) -> None:
        probe = json.loads((self.run.measure / "probe.json").read_text())
        hit, miss = probe_recall(self.run, probe)
        b = self.st["recall_before"]
        self.st["recall_after"] = {"hit": hit, "of": len(probe), "misses": miss}
        detail = f"{b['hit']}/{b['of']} -> {hit}/{len(probe)} probe answers playable; misses: {', '.join(miss[:12]) or 'none'}"
        if hit < b["hit"]:  # a re-source only adds lines: a drop means a stage removed some, a bug
            self.restore()
            detail += "; the bank file was restored from the snapshot"
        self.run.gate("recall", "head recall (re-source: no drop)", "pass" if hit >= b["hit"] else "fail", detail)

    def sample_review(self, names: list[str], tag: str) -> tuple[list[dict], dict]:
        """One seeded sample of up to PRECISION_SAMPLE of `names` and the Sonnet reviewer's verdicts on it."""
        names_f = self.run.dir / f"resource-{tag}.json"
        P.write_json(names_f, names)
        P.py(self.run, "precision", "sample-precision.py", self.cid, "sample", str(PRECISION_SAMPLE), "--names", str(names_f))
        sample = json.loads((self.run.mined / "sample.json").read_text())
        verdicts = P.review_answers(self.run, sample, model="sonnet", found=P.sample_found(self.run, sample))
        P.write_json(self.run.mined / f"sample-verdicts.{tag}.json", verdicts)
        P.write_json(self.run.mined / "sample-verdicts.json", verdicts)
        return sample, verdicts

    def to_inbox(self, names: list[str]) -> list[str]:
        """Move these added (auto) tier lines to the Inbox (suggested: their tier) for the owner. bankedit drops their
        keys from bank/links and bank/search and refuses anything but an added (auto) line. Returns the names moved."""
        def move(bank):
            finder = PV.Finder(self.cid, PV.game_norm())
            for n in names:
                PV.to_inbox(bank, n, "resource.py (re-source addition flagged by the reviewer)", finder)
            return list(names)
        try:
            moved, _ = BE.edit(self.cid, move)
        except BE.BankEditError as e:
            raise ResourceError(f"{self.cid}: flagged names could not go to the Inbox: {e}") from e
        # Saved now: a later failure (the second review) must not lose which names the owner has to look at.
        self.st["inboxed_so_far"] = [*self.st.get("inboxed_so_far", []), *moved]
        self.save()
        return moved

    def precision(self) -> None:
        """Two-stage gate. A first sample at >= MIN_PRECISION passes. Below it, the flagged names go to the Inbox (the
        owner decides) and a second sample of the other additions decides: a pass keeps the rest, a fail restores
        the bank from the snapshot. One sample of 10 fails a truly 90%-precise batch about 1 run in 4."""
        gone = set(self.st.get("inboxed_so_far", []))  # moved to the Inbox by an earlier, interrupted attempt
        added = [n for n in self.st.get("added", []) if n not in gone]
        if not added:
            self.st["precision"] = "nothing added" + (f": {self.unchanged()}" if self.unchanged() else "")
            return
        report = REPO / "bank" / "reports" / f"{self.cid}.md"
        if report.exists():
            report.write_text(re.sub(r"\n## Precision sample\n.*?(?=\n## |\Z)", "", report.read_text(), flags=re.S))
        sample, verdicts = self.sample_review(added, "added")
        flagged = [n for n, v in verdicts.items() if not v["member"]]
        why = {n: v["why"] for n, v in verdicts.items() if not v["member"]}
        tier_off = [n for n, v in verdicts.items() if v["member"] and not v["tier_ok"]]
        members, of = sum(v["member"] for v in verdicts.values()), len(sample)
        first = f"{members}/{of}"
        ok = members / of >= P.MIN_PRECISION
        inboxed: list[str] = []
        detail = f"{members}/{of} sampled additions are members"
        if not ok:
            inboxed = self.to_inbox(flagged)
            seen = {x["name"] for x in sample}
            rest = [n for n in added if n not in seen]
            if rest:
                sample2, verdicts2 = self.sample_review(rest, "second")
                m2, of2 = sum(v["member"] for v in verdicts2.values()), len(sample2)
                flagged += [n for n, v in verdicts2.items() if not v["member"]]
                why |= {n: v["why"] for n, v in verdicts2.items() if not v["member"]}
                tier_off += [n for n, v in verdicts2.items() if v["member"] and not v["tier_ok"]]
                ok = m2 / of2 >= P.MIN_PRECISION
                members, of = m2, of2
                detail += f"; below {P.MIN_PRECISION:.0%}: {len(inboxed)} flagged moved to the Inbox; a second sample: {m2}/{of2}"
                if ok and m2 < of2:  # the second sample's flagged names go to the Inbox too
                    inboxed += self.to_inbox([n for n, v in verdicts2.items() if not v["member"]])
            else:
                ok = False
                detail += "; no other additions to sample a second time"
        inboxed = list(dict.fromkeys([*self.st.pop("inboxed_so_far", []), *inboxed]))  # a resumed run's earlier moves too
        self.st["added"] = [n for n in added if n not in set(inboxed)]
        self.st["precision"] = {"members": members, "of": of, "first": first, "inboxed": inboxed,
                                "flagged": [f"{n} ({why[n]})" for n in flagged], "tier_off": tier_off}
        if not ok:
            self.restore()  # the restore also undoes the Inbox moves: nothing is left for the report to list
            self.st["precision"]["inboxed"] = []
            detail += f": the bank file was restored from the snapshot. Not members: {'; '.join(f'{n} ({why[n]})' for n in flagged)}"
        self.run.gate("precision", "precision (added answers)", "pass" if ok else "fail", detail)

    def report(self) -> None:
        st, b = self.st, P.parse_bank(self.run.bank)
        rows = usage_since(self.run, st["mark"])
        calls, tin, tout = sum(r[1] for r in rows), sum(r[2] for r in rows), sum(r[3] for r in rows)
        wall = sum(st["times"].values())
        rb, ra, pr = st["recall_before"], st["recall_after"], st["precision"]
        added = st.get("added", [])
        by_tier: dict[str, list[str]] = {}
        for h, lst in b["tiers"].items():
            for e in lst:
                if e["name"] in set(added):
                    by_tier.setdefault(h, []).append(e["name"])
        lines = ["## Re-source report", "",
                 f"{datetime.now(timezone.utc):%Y-%m-%d %H:%M UTC}, scripts/bank/resource.py (pipeline v{st['pipeline']}, {st['commit']}). "
                 f"Everything added is `(auto)`: skim it, flagged lines first.", "",
                 f"- Answers: {len(st['before'])} -> {len(st['before']) + len(added)} ({len(added)} added). Scope: {st.get('scope')}.",
                 f"- Head recall (probe of {ra['of']}): {rb['hit']} -> {ra['hit']} playable. Still missed (no source names them; "
                 f"add by hand if they belong): {', '.join(ra['misses']) or 'none'}.",
                 f"- Precision on added answers: " + (f"{pr['members']}/{pr['of']} members"
                                                      + (f" (first sample {pr['first']}: its flagged names went to the Inbox, a second sample decided)" if pr.get("inboxed") or pr.get("first", "") != f"{pr['members']}/{pr['of']}" else "")
                                                      + (f"; tier questionable: {', '.join(pr['tier_off'])}" if pr["tier_off"] else "")
                                                      if isinstance(pr, dict) else pr) + ".",
                 *([f"- **Moved to the Inbox by the precision reviewer** (accept or drop): {', '.join(pr['inboxed'])}."]
                   if isinstance(pr, dict) and pr.get("inboxed") else []),
                 f"- Sources added to the plan: {', '.join(st['sources']['added']) or 'none'}"
                 + (f"; scope Main sources written: {', '.join(st['main_written'])}" if st.get("main_written") else "") + "."
                 + "".join(f" Note: {n}." for n in st["sources"].get("notes", [])),
                 *([f"- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit "
                    f"scripts/bank/scopes/{self.cid}.md if the sub-kind is wrong): {', '.join(st['sources']['subkind_gaps'])}."]
                   if st["sources"].get("subkind_gaps") else []),
                 f"- Cost: {calls} calls, {tin:,} tokens in, {tout:,} out; {wall:.0f} s wall "
                 f"({', '.join(f'{k} {v:.0f}s' for k, v in st['times'].items() if v >= 1)}).", ""]
        if isinstance(pr, dict) and pr["flagged"]:
            lines += ["### Flagged by the precision reviewer", "", *[f"- {f}" for f in pr["flagged"]], ""]
        lines += ["### Added, by tier", ""]
        for h in P.TIER_HEADINGS:
            if by_tier.get(h):
                lines.append(f"- **{h}** ({len(by_tier[h])}): {', '.join(by_tier[h])}")
        lines.append("")
        rp = REPO / "bank" / "reports" / f"{self.cid}.md"
        text = rp.read_text() if rp.exists() else f"# Scoring report\n\nNo scoring report was written for {self.cid}.\n"
        text = re.sub(r"\n## Re-source report\n.*?(?=\n## (?!#)|\Z)", "", text, flags=re.S).rstrip("\n")
        rp.write_text(text + "\n\n" + "\n".join(lines))
        prec = (f"{pr['members']}/{pr['of']}" + (f" (first {pr['first']}; {len(pr['inboxed'])} to the Inbox)" if pr.get("inboxed") else "")
                if isinstance(pr, dict) else pr)
        st["summary"] = (f"{len(st['before'])} -> {len(st['before']) + len(added)} answers; recall {rb['hit']}->{ra['hit']}/{ra['of']}; "
                         f"precision {prec}; {calls} calls, {tin // 1000}k in / {tout // 1000}k out; {wall:.0f}s"
                         + (f"; NO SOURCE for sub-kinds: {', '.join(st['sources']['subkind_gaps'])}" if st["sources"].get("subkind_gaps") else ""))
        st["finished"] = datetime.now(timezone.utc).isoformat(timespec="seconds")

    # ------------------------------------------------------------ driver

    def go(self) -> str:
        for name in STEPS:
            if name in self.st["done"]:
                continue
            print(f"[{self.cid}] re-source {name}...", flush=True)
            t0 = time.time()
            try:
                getattr(self, name)()
            except BaseException as e:
                self.st["failed"] = {"step": name, "error": str(e)[:800]}
                self.st["times"][name] = self.st["times"].get(name, 0) + time.time() - t0
                self.save()
                raise
            self.st["times"][name] = self.st["times"].get(name, 0) + time.time() - t0
            self.st["done"].append(name)
            self.st.pop("failed", None)
            self.save()
        return self.st["summary"]


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        raise SystemExit(__doc__)
    r = Resource(args[0])
    if "--restart" in sys.argv:
        r.st = {"id": r.cid, "done": [], "times": {}}
    try:
        print(f"[{r.cid}] RE-SOURCED: {r.go()} (bank/reports/{r.cid}.md)")
    except P.PipelineError as e:
        print(f"\nRE-SOURCE FAILED: {r.cid}: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
