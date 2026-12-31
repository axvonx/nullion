"""Regression tests for pipeline fixes (2026-11-30). Each test names the bug it pins; a fix that stops working fails here.

Hermetic: no network, no LLM, no corpora. Modules are loaded from their files; tests that touch the bank or run
state point the module's path globals at a temporary directory. Run: python3 -I -m unittest discover -s scripts/bank/tests
(npm test runs it through src/pipeline-scripts.test.ts).
"""
import importlib.util
import io
import json
import urllib.error
import urllib.parse
import contextlib
import os
import pathlib
import re
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts" / "bank"))
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]


def load(name: str, rel: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / rel)
    mod = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
    spec.loader.exec_module(mod)  # pyright: ignore[reportOptionalMemberAccess]
    return mod


MM = load("merge_mined", "scripts/merge-mined.py")
HV = load("harvest", "scripts/harvest.py")
PI = load("promote_inbox", "scripts/bank/promote-inbox.py")
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
TR = load("inbox_triage", "scripts/bank/inbox-triage.py")
CS = load("casing", "scripts/bank/casing.py")
RS = load("resource", "scripts/bank/resource.py")
DA = load("discover_authorities", "scripts/bank/discover-authorities.py")
AF = load("authority_finds", "scripts/bank/authority-finds.py")
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses as MS  # noqa: E402  # pyright: ignore[reportMissingImports]

EV = [{"source": "unknown", "via": "test", "when": "2026-12-06"}]  # an Inbox line's record of where it was found

BANK = """# Name a test thing
id: {cid} · domain: test · status: approved
> Anything.

## Off-by-one
- Alpha | alpha-alias
- Swift (auto)

## Heisenbug
- Echo-ish (auto)
- Plain (auto)

## Bit Flip
- Flip

## Inbox
- Zeta (suggested: race)
"""


class Sandbox:
    """A temporary repo: bank/test/<cid>.md, bank/links, bank/search, and run/plan/mined dirs the modules point at."""

    def __init__(self, cid: str = "thing"):
        self.cid = cid
        self.tmp = tempfile.TemporaryDirectory()
        self.root = pathlib.Path(self.tmp.name)
        (self.root / "bank" / "test").mkdir(parents=True)
        (self.root / "bank" / "links").mkdir()
        (self.root / "bank" / "search").mkdir()
        self.bank = self.root / "bank" / "test" / f"{cid}.md"
        self.bank.write_text(BANK.format(cid=cid))
        (self.root / "bank" / "reports").mkdir(exist_ok=True)  # inbox-triage's report goes here, never into the real bank
        for d in ("runs", "plans", "mined", "scopes"):
            (self.root / d).mkdir()
        (self.root / "scripts").symlink_to(ROOT / "scripts")  # check_plan loads harvest.py from REPO/scripts
        self.patches = [mock.patch.object(P, "REPO", self.root), mock.patch.object(P, "RUNS", self.root / "runs"), mock.patch.object(P, "MEASURE", self.root / "measure"),
                        mock.patch.object(P, "PLANS", self.root / "plans"), mock.patch.object(P, "MINED", self.root / "mined"),
                        mock.patch.object(P, "SCOPES", self.root / "scopes"), mock.patch.object(RS, "REPO", self.root), mock.patch.object(TR, "REPO", self.root),
                        mock.patch.object(RS, "bank_index", lambda: None), mock.patch.object(P, "git_commit", lambda: "test"),
                        mock.patch.object(BE, "REPO", self.root), mock.patch.object(BE, "RUNS", self.root / "runs"), mock.patch.object(BE, "MEASURE", self.root / "measure"),
                        mock.patch.object(BE, "reindex", lambda: None),
                        mock.patch.object(PV, "MINED", self.root / "mined"), mock.patch.object(PV, "MEASURE", self.root / "measure"),
                        mock.patch.object(PV, "DISCOVERY", self.root / "discovery"),
                        mock.patch.object(PV, "CALIBRATION", self.root / "calibration"),
                        mock.patch.object(TR, "wiki_lookup", lambda names: []),  # no Wikipedia index in tests
                        # rejected lines go to the sandbox, not the repo's design/inbox-rejected (a test wrote there)
                        mock.patch.object(TR, "REJECTED", self.root / "design" / "inbox-rejected")]

    def __enter__(self):
        for p in self.patches:
            p.start()
        return self

    def __exit__(self, *exc):
        for p in self.patches:
            p.stop()
        self.tmp.cleanup()


def candidates(*cands: dict) -> dict:
    return {"x": [{"aliases": [], "judge": "heisenbug", **c} for c in cands]}


class MergeTitles(unittest.TestCase):
    """Wikipedia titles: bare name + title alias; clashes to the Inbox; dates/acronyms/real brackets untouched."""

    def merge(self, cands: list[dict], bank_text: str = BANK.format(cid="x")) -> list[dict]:
        with tempfile.TemporaryDirectory() as t:
            root = pathlib.Path(t)
            (root / "bank" / "test").mkdir(parents=True)
            (root / "bank" / "test" / "x.md").write_text(bank_text)
            (root / "b-candidates.json").write_text(json.dumps({"x": [{"aliases": [], "judge": "heisenbug", **c} for c in cands]}))
            (root / "b-aliases.json").write_text("{}")
            out = root / "out.json"
            with mock.patch.object(MM, "REPO", root), mock.patch.object(BE, "REPO", root), mock.patch.object(BE, "RUNS", root), \
                    mock.patch.object(sys, "argv", ["merge-mined", "x", str(out), str(root / "b")]), mock.patch("builtins.print"):
                MM.main()
            return json.loads(out.read_text())["x"]

    def test_paren_shapes(self):
        yes = ["Janus (concurrent constraint programming language)", "Fish (Unix shell)", "LETA (AI assistant)"]
        yes += ["Yarn (Hadoop)", "EDT (Univac)", "Cat (Unix)"]  # a capitalised word is a disambiguator, not an acronym
        no = ["Cloudflare outage (2019)", "Mac Pro (Late 2013)", "Xerox Network Systems (XNS)", "CLP(R)", "AC^0[m]",
              "Foo (1990s)", "Bar (C++)", "E (1970s text editor)", "Thing (R&D)"]
        for n in yes:
            self.assertTrue(MM.PAREN.match(n), n)
        for n in no:
            self.assertFalse(MM.PAREN.match(n), n)

    def test_expansion_alias(self):
        self.assertEqual(MM.expansion(MM.PAREN.match("CTF2 (Common Trace Format Two)")), [])
        self.assertEqual(MM.expansion(MM.PAREN.match("CTF (Common Trace Format)")), ["Common Trace Format"])
        m = MM.PAREN.match("Hrf (heterogeneous-race-free)")
        self.assertEqual(MM.expansion(m), ["heterogeneous-race-free"])

    def test_bare_name_with_title_alias(self):
        got = self.merge([{"name": "Zzyzx (test language)"}])
        self.assertEqual(got[0]["name"], "Zzyzx")
        self.assertIn("Zzyzx (test language)", got[0]["aliases"])
        self.assertNotIn("confidence", got[0])

    def test_bare_name_taken_by_existing_answer(self):  # Swift is tiered: "Swift (parallel …)" is another thing
        got = self.merge([{"name": "Swift (parallel scripting language)"}])
        self.assertEqual(got[0]["name"], "Swift (parallel scripting language)")
        self.assertEqual(got[0]["confidence"], "low")

    def test_two_titles_share_a_bare_name(self):  # the two Janus languages
        got = self.merge([{"name": "Qwop (one)"}, {"name": "Qwop (two)"}])
        self.assertEqual(sorted(c["name"] for c in got), ["Qwop (one)", "Qwop (two)"])
        self.assertTrue(all(c.get("confidence") == "low" for c in got))

    def test_title_and_its_own_bare_form_are_one_thing(self):  # Echo: one batch named it bare, one by title
        got = self.merge([{"name": "Ecco (communications protocol)"}, {"name": "Ecco", "aliases": ["Ecco (communications protocol)"]}])
        self.assertEqual(len(got), 1)
        self.assertEqual(got[0]["name"], "Ecco")
        self.assertNotIn("confidence", got[0])

    def test_dated_title_holds_its_bare_name(self):  # E (1970s text editor) vs E (PC DOS)
        bank = BANK.format(cid="x").replace("- Alpha | alpha-alias", "- Alpha | alpha-alias\n- E (1970s text editor)")
        got = self.merge([{"name": "E (PC DOS)"}], bank)
        self.assertEqual(got[0]["name"], "E (PC DOS)")
        self.assertEqual(got[0]["confidence"], "low")


class PromoteSkipsTitles(unittest.TestCase):
    def test_titled_inbox_line_is_not_promoted(self):  # the Inbox step had moved "Echo (…)" back into the tiers
        self.assertTrue(PI.TITLED.match("Echo (communications protocol)"))
        self.assertFalse(PI.TITLED.match("Cloudflare outage (2019)"))


class HarvestCleaning(unittest.TestCase):
    def test_footnote_markers(self):
        for raw, clean in [("MAXQ [ 110 ]", "MAXQ"), ("Otterkit [ 69 ] [ 70 ]", "Otterkit"),
                           ("SSL Secure Socket Tunneling [ citation needed ]", "SSL Secure Socket Tunneling"),
                           ("AC^0[m]", "AC^0[m]"), ("C [ note 3 ]", "C"), ("Array[5]", "Array[5]"),
                           ("ACC^0[6]", "ACC^0[6]"), ("X [12]", "X")]:
            self.assertEqual(HV.CITATION.sub("", raw), clean, raw)

    def test_listing_exclude(self):
        files = "argdist.py\nargdist_example.txt\nbiolatency.py\nbiolatency_example.txt\n"
        with mock.patch.object(HV, "run", return_value=files):
            names = HV.listing({"repo": "iovisor/bcc", "path": "tools", "type": "file", "exclude": "_example$"})
        self.assertEqual(names, ["argdist", "biolatency"])

    def test_listing_exclude_that_matches_nothing_fails(self):  # a stale pattern must not pass silently
        with mock.patch.object(HV, "run", return_value="a.py\nb.py\n"), self.assertRaises(RuntimeError):
            HV.listing({"repo": "r/r", "path": "p", "type": "file", "exclude": "_example$"})


class MemoryShape(unittest.TestCase):
    def test_top_level_sources_rejected(self):  # were silently dropped: "no source verified" with nothing listed
        d = {"subkinds": [{"name": "a", "answers": [{"name": "x", "depth": P.DEPTHS[0]}]}], "sources": [{"kind": "wiki"}]}
        with self.assertRaisesRegex(ValueError, "belongs inside each sub-kind"):
            P.check_memory(d, None, False)

    def test_answer_in_two_sub_kinds_counts_once(self):  # Sonnet listed Lynn Conway twice; the check rejected it
        d = {"subkinds": [{"name": "hw", "answers": [{"name": "Lynn Conway", "depth": "npe"}], "sources": [{"k": 1}]},
                          {"name": "cs", "answers": [{"name": "lynn conway", "depth": "mid"}], "sources": []}]}
        probe = P.memory_probe(d)
        self.assertEqual([(x["name"], x["sub_kind"]) for x in probe], [("Lynn Conway", "hw")])

    def test_no_sub_kind_source_rejected(self):
        d = {"subkinds": [{"name": "a", "answers": [{"name": "x", "depth": P.DEPTHS[0]}], "sources": []}]}
        with self.assertRaisesRegex(ValueError, "no sub-kind names a source"):
            P.check_memory(d, None, False)


class PlanGaps(unittest.TestCase):
    SCOPE = "# Scope: x\n\n## Sub-kinds\n- covered: a, b\n- uncovered: c, d\n\n## In\n- x\n"

    def plan(self, root: pathlib.Path) -> dict:
        (root / "corp" / "refs").mkdir(parents=True)
        (root / "corp" / "refs" / "list.txt").write_text("a\n")
        return {"extract": [{"tree": "refs", "file": "list.txt", "regex": "^(.+)$"}], "covers": {"covered": ["refs/list.txt"]}}

    def test_resource_reports_gaps_full_pipeline_fails(self):
        with Sandbox("x") as sb, mock.patch.object(P, "scope_text", lambda cid: self.SCOPE), \
                mock.patch.object(P, "CORPORA", sb.root / "corp"):
            plan, run = self.plan(sb.root), P.Run("x")
            with self.assertRaisesRegex(ValueError, "covers names no source"):
                P.check_plan(plan, run)
            gaps: list[str] = []
            P.check_plan(plan, run, gaps=gaps)
            self.assertEqual(gaps, ["uncovered"])

    def test_listing_exclude_must_be_a_regex(self):
        with Sandbox("x") as sb, mock.patch.object(P, "scope_text", lambda cid: None):
            bad = {"listings": [{"repo": "r/r", "path": "p", "type": "file", "exclude": "("}]}
            with self.assertRaisesRegex(ValueError, "not a regex"):
                P.check_plan(bad, P.Run("x"))
            del sb


class ResourceRestore(unittest.TestCase):
    def test_restore_puts_back_links_and_search(self):  # a failed gate left them keyed to rejected answers
        with Sandbox() as sb:
            links, search = sb.root / "bank/links/thing.json", sb.root / "bank/search/thing.json"
            links.write_text(json.dumps({"prompt": "u", "answers": {"Alpha": "https://a"}}))
            search.write_text(json.dumps({"Alpha": "alpha q"}))
            r = RS.Resource("thing")
            r.baseline()
            sb.bank.write_text(sb.bank.read_text().replace("- Swift (auto)", "- Swift (auto)\n- Junk (auto)"))
            links.write_text(json.dumps({"prompt": "u", "answers": {"Alpha": "https://a", "Junk": "https://j"}}))
            search.write_text(json.dumps({"Alpha": "alpha q", "Junk": "junk q"}))
            r.restore()
            self.assertNotIn("Junk", sb.bank.read_text())
            self.assertEqual(json.loads(links.read_text())["answers"], {"Alpha": "https://a"})
            self.assertEqual(json.loads(search.read_text()), {"Alpha": "alpha q"})

    def test_restore_without_snapshot_fails(self):
        with Sandbox() as sb:
            (sb.root / "bank/search/thing.json").write_text("{}")
            r = RS.Resource("thing")
            (sb.root / "runs" / "thing").mkdir(parents=True)
            (sb.root / "runs" / "thing" / "resource-before.md").write_text(sb.bank.read_text())
            with self.assertRaises(RS.ResourceError):
                r.restore()


class ResourceReview(unittest.TestCase):
    """Findings of the 2026-11-30 code review."""

    def test_restore_deletes_a_file_absent_at_baseline(self):  # restore raised half done (20 categories lack links)
        with Sandbox() as sb:
            r = RS.Resource("thing")
            r.baseline()
            links = sb.root / "bank/links/thing.json"
            links.write_text(json.dumps({"prompt": "u", "answers": {"Alpha": "https://a"}}))
            r.restore()
            self.assertFalse(links.exists())

    def test_no_verified_source_reports_gaps_without_crashing(self):  # UnboundLocalError on `gaps`
        scope = "# Scope: x\n\n## Sub-kinds\n- covered: a\n- uncovered: c\n\n## In\n- x\n"
        fake = mock.Mock()
        fake.audit_from.return_value = {"rows": [{"name": "covered", "missing": ["m"], "sources": [
            {"kind": "wiki", "ref": "Category:Nope", "check": {"exists": False, "note": "no such category"}}]}]}
        with Sandbox() as sb, mock.patch.object(P, "scope_text", lambda cid: scope), \
                mock.patch.object(P, "CORPORA", sb.root / "corp"), \
                mock.patch.object(P, "load_module", lambda name, path: fake if name == "source_audit" else load(name, path)):
            (sb.root / "corp" / "refs").mkdir(parents=True)
            (sb.root / "corp" / "refs" / "l.txt").write_text("a\n")
            (sb.root / "plans" / "thing.json").write_text(json.dumps(
                {"extract": [{"tree": "refs", "file": "l.txt", "regex": "^(.+)$"}], "covers": {"covered": ["refs/l.txt"]}}))
            (sb.root / "measure" / "thing").mkdir(parents=True)
            (sb.root / "measure" / "thing" / "memory.json").write_text(json.dumps({"subkinds": []}))
            r = RS.Resource("thing")
            r.sources()
            self.assertEqual(r.st["sources"]["added"], [])
            self.assertEqual(r.st["sources"]["subkind_gaps"], ["uncovered"])

    def test_inbox_moves_are_saved_at_once(self):  # a failed second review lost which names went to the Inbox
        with Sandbox() as sb:
            r = RS.Resource("thing")
            self.assertEqual(r.to_inbox(["Swift"]), ["Swift"])
            self.assertIn("- Swift (suggested: off-by-one)", sb.bank.read_text())
            self.assertEqual(json.loads((sb.root / "runs/thing/resource.json").read_text())["inboxed_so_far"], ["Swift"])


class Pins(unittest.TestCase):
    """Preliminary picks carry reasons and contenders (owner, 2026-11-30); a Bit Flip always, Works on my machine only
    when one fits, and then a reason why not."""

    KEEP_ALL = None  # sceptic reply: None = keep every pick

    def run_pins(self, reply: dict, sceptic: dict | None = None) -> tuple[dict, list[str]]:
        cands = [{"name": n} for n in ["A", "B", "C", "D", "E", "F", "G"]]
        data = {"thing": cands}
        reply = json.loads(json.dumps(reply))  # choose_pins edits what the model returned (the sceptic's drops)

        def fake_call(model, prompt, validate, log=None):
            if model == "sonnet":  # the sceptic
                r = sceptic or {"verdicts": [{"name": w["name"], "keep": True, "why": "ok"} for w in reply["womm"]]}
                validate(r)
                return r
            if model == "opus":  # the Bit Flip judge (2026-12-02): it confirms the proposer's pick and contenders
                bf = reply.get("bitflip") or {}
                cons = [bf.get("name")] + [c["name"] for c in (reply.get("contenders") or {}).get("bitflip", [])][:2]
                r = {"current": {"member": True, "member_why": "m", "verdict": "pass", "kind": "feat", "famous_for": "a story", "why": "ok"},
                     "contenders": [{"name": c, "member": True, "member_why": "m", "kind": "feat", "famous_for": f"{c}'s story", "why": "rare"} for c in cons],
                     "recommended": bf.get("name"), "tricky": False}
                validate(r)
                return r
            validate(reply)
            return reply
        with Sandbox() as sb, mock.patch.object(P.llm, "call", fake_call), mock.patch.object(P, "scope_block", lambda cid: ""):
            (sb.root / "mined" / "thing").mkdir(parents=True)
            run = P.Run("thing")
            P.choose_pins(run, data)
            return json.loads((sb.root / "mined/thing/pins.json").read_text()), P.pins_block(run)

    GOOD = {"bitflip": {"name": "A", "why": "exotic"}, "womm": [{"name": "B", "kind": "joke", "why": "the clever pick"}],
            "contenders": {"bitflip": [{"name": "C", "why": "c"}, {"name": "D", "why": "d"}],
                           "womm": [{"name": "E", "kind": "reach", "why": "e"}, {"name": "F", "kind": "joke", "why": "f"}]}}

    def test_womm_pick_needs_a_kind(self):  # 2026-11-30: a pick names why a show-off says it (joke or reach)
        bad = json.loads(json.dumps(self.GOOD))
        del bad["womm"][0]["kind"]
        with self.assertRaisesRegex(ValueError, "kind"):
            self.run_pins(bad)

    def test_sceptic_drops_reach_pins_and_report(self):  # 2026-11-30: picks were handed out too freely
        pins, block = self.run_pins(self.GOOD, {"verdicts": [{"name": "B", "keep": False, "why": "casual players say it"}]})
        self.assertEqual(pins["womm"], [])
        self.assertEqual(pins["womm_dropped"][0]["sceptic"], "casual players say it")
        self.assertIn("sceptic", pins["womm_none"])
        self.assertIn("- Works on my machine, dropped by the sceptic: B: casual players say it", block)

    def test_sceptic_must_judge_every_pick(self):
        with self.assertRaises(P.llm.LLMError):
            with mock.patch.object(P.llm, "_once", lambda *a: {"verdicts": []}):
                P.womm_sceptic("Name a thing", [{"name": "B", "kind": "joke", "why": "x"}], log=None)
        bad = {"verdicts": [{"name": "B", "keep": False, "why": "w"}, "x"]}  # a non-dict raised AttributeError: no retry
        with self.assertRaises(P.llm.LLMError):
            with mock.patch.object(P.llm, "_once", lambda *a: bad):
                P.womm_sceptic("Name a thing", [{"name": "B", "kind": "joke", "why": "x"}], log=None)

    def test_reasons_reach_the_report(self):
        pins, block = self.run_pins(self.GOOD)
        self.assertEqual(pins["bitflip"]["name"], "A")
        self.assertIn("- **Bit Flip: A**: feat: A's story", block)  # the Bit Flip judge's story (2026-12-02)
        self.assertIn("- Works on my machine: E: e", block)

    def test_no_womm_needs_a_reason(self):
        with self.assertRaisesRegex(ValueError, "womm_none"):
            self.run_pins({**self.GOOD, "womm": []})
        pins, block = self.run_pins({**self.GOOD, "womm": [], "womm_none": "nothing is a real clever pick"})
        self.assertIn("- **Works on my machine: none**: nothing is a real clever pick", block)

    def test_no_womm_may_have_no_contenders(self):
        reply = {**self.GOOD, "womm": [], "womm_none": "none fits",
                 "contenders": {"bitflip": self.GOOD["contenders"]["bitflip"], "womm": []}}
        self.run_pins(reply)
        with self.assertRaisesRegex(ValueError, "only when"):
            self.run_pins({**self.GOOD, "womm_none": "contradiction"})

    def test_womm_has_no_cap(self):  # owner, 2026-12-09: as many as are equally good (it was at most two)
        three = [{"name": n, "kind": "joke", "why": n} for n in "BEF"]
        pins, _ = self.run_pins({**self.GOOD, "womm": three, "contenders": {**self.GOOD["contenders"], "womm": []}})
        self.assertEqual([w["name"] for w in pins["womm"]], ["B", "E", "F"])
        with self.assertRaisesRegex(ValueError, "distinct"):
            self.run_pins({**self.GOOD, "womm": three + three[:1]})
        self.assertEqual(P.picks_gate(1, 4)["level"], "pass")  # compiler.md's 4 picks warned under the cap
        self.assertEqual(P.picks_gate(0, 0)["level"], "warn")

    def test_report_shows_the_bank_pick_after_a_repin(self):  # it showed the rejected preliminary pick as current
        cands = [{"name": n} for n in "ABCDEFG"]

        def fake_call(model, prompt, validate, log=None):
            r = ({"verdicts": [{"name": "B", "keep": True, "why": "ok"}]} if model == "sonnet"
                 else {"current": {"member": True, "member_why": "m", "verdict": "pass", "kind": "feat", "famous_for": "s", "why": "ok"},
                       "contenders": [{"name": x, "member": True, "member_why": "m", "kind": "feat", "famous_for": "s", "why": "r"} for x in "ACD"],
                       "recommended": "A", "tricky": False} if model == "opus"
                 else json.loads(json.dumps(self.GOOD)))
            validate(r)
            return r
        with Sandbox() as sb, mock.patch.object(P.llm, "call", fake_call), mock.patch.object(P, "scope_block", lambda cid: ""):
            (sb.root / "mined" / "thing").mkdir(parents=True)
            run = P.Run("thing")
            P.choose_pins(run, {"thing": cands})
            block = "\n".join(P.pins_block(run))  # the sandbox bank's Bit Flip is Flip, not the preliminary A
            self.assertIn("The bank's Bit Flip is now Flip", block)

    def test_a_name_in_one_place_only(self):
        bad = json.loads(json.dumps(self.GOOD))
        bad["contenders"]["bitflip"][0]["name"] = "A"
        with self.assertRaisesRegex(ValueError, "only one place"):
            self.run_pins(bad)


class ObviousMatcherGate(unittest.TestCase):
    """The obvious-coverage gate asks the game's matcher (2026-11-30: a Python key check passed five lists that
    approval then failed)."""

    TITLE = "thing (draft): every obvious answer is accepted"

    def run_gate(self, code: int, assertions: list[dict] | None):
        def fake_run(cmd, **kw):
            out = next(a.split("=", 1)[1] for a in cmd if a.startswith("--outputFile="))
            if assertions is not None:
                pathlib.Path(out).write_text(json.dumps({"testResults": [{"assertionResults": assertions}]}))
            self.env = kw["env"]
            return subprocess.CompletedProcess(cmd, code, stdout="", stderr="vitest output")
        with mock.patch.object(P.subprocess, "run", fake_run), mock.patch.object(P.BE, "reindex", lambda: None), \
                mock.patch.object(P.BE, "bank_lock", contextlib.nullcontext):
            got = P.matcher_rejects("thing")
        self.assertEqual(self.env["NULLION_OBVIOUS_DRAFTS"], "thing")
        return got

    def test_pass_and_rejects(self):
        self.assertEqual(self.run_gate(0, [{"title": self.TITLE, "status": "passed"}]), [])
        enc = urllib.parse.quote(json.dumps(["PCG32", "x] END", "Array[5]"]))
        fail = {"title": self.TITLE, "status": "failed", "failureMessages": [f"AssertionError: OBVIOUS-REJECTED {enc} END: expected"]}
        self.assertEqual(self.run_gate(1, [fail]), ["PCG32", "x] END", "Array[5]"])

    def test_a_broken_run_is_loud_not_a_pass(self):
        with self.assertRaises(P.PipelineError):
            self.run_gate(1, None)  # vitest crashed: no report

    def test_a_skipped_test_is_not_a_pass(self):  # a renamed or skipped test exits 0 too (console.log is swallowed)
        with self.assertRaises(P.PipelineError):
            self.run_gate(0, [{"title": self.TITLE, "status": "skipped"}])
        with self.assertRaises(P.PipelineError):
            self.run_gate(0, [])

    def test_another_failure_is_loud(self):  # both lists present: not a reject list
        with self.assertRaisesRegex(P.PipelineError, "both"):
            self.run_gate(1, [{"title": self.TITLE, "status": "failed", "failureMessages": ["has both obvious/ and obvious-draft/"]}])


class RepickWomm(unittest.TestCase):
    def test_apply_into_a_file_without_the_section(self):  # a re-pick that kept none emptied (dropped) the section
        RW = load("repick_womm", "scripts/bank/repick-womm.py")
        with Sandbox() as sb:
            sb.bank.write_text(sb.bank.read_text().replace("status: approved", "status: draft"))
            self.assertEqual(RW.apply(sb.bank, ["Plain"]), [])
            self.assertIn("## Works on my machine\n- Plain\n", sb.bank.read_text())
            self.assertEqual(RW.apply(sb.bank, []), ["Plain"])  # dropped again: back to NPE as (auto)
            self.assertIn("## Null pointer exception\n- Plain (auto)", sb.bank.read_text())

    def test_an_old_pick_leaves_without_its_note(self):  # 2026-12-07: ZGC kept its pick note in NPE
        RW = load("repick_womm4", "scripts/bank/repick-womm.py")
        with Sandbox() as sb:
            t = sb.bank.read_text().replace("status: approved", "status: draft")
            sb.bank.write_text(t)
            RW.apply(sb.bank, ["Plain"])
            sb.bank.write_text(sb.bank.read_text().replace("## Works on my machine\n- Plain\n", "## Works on my machine\n- Plain\n  note: the clever one\n"))
            self.assertEqual(RW.apply(sb.bank, []), ["Plain"])
            self.assertIn("## Null pointer exception\n- Plain (auto)\n", sb.bank.read_text())
            self.assertNotIn("the clever one", sb.bank.read_text())

    def test_no_edit_keeps_the_named_ids(self):  # --no-edit took the --approved-over branch: 65 ids became 10 others
        RW = load("repick_womm3", "scripts/bank/repick-womm.py")
        seen = []
        with tempfile.TemporaryDirectory() as d, \
                mock.patch.object(RW, "run", lambda c, dry, po: seen.append((c, po)) or {"before": [], "womm": [], "dropped": []}), \
                mock.patch.object(sys, "argv", ["repick", "alpha", "beta", "--no-edit", "--out", f"{d}/o.json", "--jobs", "2"]), \
                mock.patch("builtins.print"):
            self.assertEqual(RW.main(), 0)
            self.assertEqual(sorted(seen), [("alpha", True), ("beta", True)])
            self.assertEqual(sorted(json.loads(pathlib.Path(d, "o.json").read_text())), ["alpha", "beta"])

    def test_a_stale_name_is_a_reported_failure(self):  # BankEditError escaped main()'s except: no repick.json at all
        RW = load("repick_womm2", "scripts/bank/repick-womm.py")
        with Sandbox() as sb:
            sb.bank.write_text(sb.bank.read_text().replace("status: approved", "status: draft"))
            with self.assertRaises(BE.BankEditError):
                RW.apply(sb.bank, ["Gone"])
        self.assertTrue(issubclass(BE.BankEditError, Exception))
        self.assertIn("BankEditError", (ROOT / "scripts/bank/repick-womm.py").read_text().split("def main")[1])


class PipelinePrecision(unittest.TestCase):
    def test_two_stage_gate_moves_flagged_and_resamples(self):  # one sample of 20 failed a 90%-precise draft too often
        calls = {"score": 0}

        def fake_py(run, stage, script, cid, *args):
            sample_f = run.mined / "sample.json"
            if args[0] == "sample":
                pool = json.loads(pathlib.Path(args[args.index("--names") + 1]).read_text()) if "--names" in args else ["Swift"]
                sample_f.write_text(json.dumps([{"name": n, "aliases": [], "tier": "Off-by-one"} for n in pool]))
                return ""
            calls["score"] += 1
            v = json.loads((run.mined / "sample-verdicts.json").read_text())
            members = sum(x["member"] for x in v.values())
            if members / len(v) < P.MIN_PRECISION:
                run.log("precision").write_text(f"precision {round(100 * members / len(v))}%")
                raise P.PipelineError("below")
            return f"precision 100% ({members}/{len(v)}), tier ok {members}/{len(v)}"

        seen = []

        def fake_review(run, sample, *a, **kw):  # 2026-12-07: the gate runs on Sonnet, with where each was found
            seen.append((kw.get("model"), sorted(kw.get("found") or {})))
            return {x["name"]: {"member": x["name"] != "Swift", "tier_ok": True, "why": "w"} for x in sample}
        with Sandbox() as sb, mock.patch.object(P, "py", fake_py), mock.patch.object(P, "review_answers", fake_review):
            (sb.root / "mined" / "thing").mkdir(parents=True)
            run = P.Run("thing")
            run.save()
            P.stage_precision(run)
            self.assertIn("- Swift (suggested: off-by-one)", sb.bank.read_text())  # the flagged one went to the Inbox
            self.assertEqual(calls["score"], 2)
            self.assertEqual(run.state["gates"]["precision"]["level"], "pass")
            self.assertIn("first sample 0%", run.state["gates"]["precision"]["detail"])
            self.assertEqual(seen[0], ("sonnet", ["Swift"]))


class WikiIntersect(unittest.TestCase):
    def test_direct_whole_identity_only_with_computing(self):  # people categories Wikipedia does not hold directly
        WI = load("wiki_intersect", "scripts/bank/wiki-intersect.py")
        cats = {"Category:Direct CS": ["Ada"], "Category:Identity": ["Bea", "Cal"], "Category:CS": ["Cal", "Dee"]}
        with mock.patch.object(WI.W, "members", lambda c: (cats.get(c, []), [])), \
                mock.patch.object(WI, "SETS", {"x": {"direct": ["Direct CS"], "identity": ["Identity"]}}), \
                mock.patch.object(WI, "COMPUTING", ["CS"]):
            self.assertEqual(WI.build("x"), ["Ada", "Cal"])  # Bea is not in computing; Dee has no identity match
            with mock.patch.object(WI, "SETS", {"x": {"direct": [], "identity": ["Nope"]}}), self.assertRaises(SystemExit):
                WI.build("x")  # an empty intersection is a mistake in SETS, not an empty category


class JevSlots(unittest.TestCase):
    def test_slots_cap_requests_across_processes(self):  # 25 parallel builds x 8 workers was ~200 Jev requests
        SN = load("samename_t", "scripts/bank/samename.py")
        with tempfile.TemporaryDirectory() as t, mock.patch.object(SN, "HERE", pathlib.Path(t)), mock.patch.object(SN, "JEV_SLOTS", 2):
            import threading
            inside, peak, lock = [0], [0], threading.Lock()

            def work():
                with SN.jev_slot():
                    with lock:
                        inside[0] += 1
                        peak[0] = max(peak[0], inside[0])
                    import time
                    time.sleep(0.05)
                    with lock:
                        inside[0] -= 1
            ts = [threading.Thread(target=work) for _ in range(6)]
            [x.start() for x in ts]
            [x.join() for x in ts]
            self.assertEqual(peak[0], 2)


class ResourceUnharvested(unittest.TestCase):
    def test_hand_added_plan_source_counts_as_new(self):  # hand-added sources were never harvested
        with Sandbox() as sb:
            (sb.root / "plans" / "thing.json").write_text(json.dumps(
                {"wiki": ["Category:Old", "Category:New"], "listings": [{"repo": "o/r", "path": "p", "type": "file"}]}))
            (sb.root / "mined" / "thing").mkdir()
            (sb.root / "mined" / "thing" / "batch-00.txt").write_text(
                "## source: Wikipedia Category:Old (article titles)\nx\n## source: o/r/p (file names)\ny\n")
            self.assertEqual(RS.Resource("thing").unharvested(), ["Category:New"])

    def test_never_harvested_category_defers_to_memory(self):
        with Sandbox() as sb:
            (sb.root / "plans" / "thing.json").write_text(json.dumps({"wiki": ["Category:New"]}))
            self.assertEqual(RS.Resource("thing").unharvested(), [])


class TriageReview(unittest.TestCase):
    """Findings of the 2026-11-30 code review."""

    def test_second_sample_skips_what_the_first_reviewed(self):  # it re-reviewed passed names: a near-free pass
        acc = [{"names": [f"n{i}"]} for i in range(12)]
        seen = {r["names"][0] for r in TR.spread(acc)}
        self.assertEqual(len(seen), 10)
        self.assertTrue(all(r["names"][0] not in seen for r in TR.second_pool(acc, seen)))
        self.assertEqual(len(TR.second_pool(acc, seen)), 2)

    def test_alias_targets_are_by_name(self):  # by name, not line number; the owner's picks may gain spellings
        targets = TR.alias_targets(BANK.format(cid="x"))
        self.assertEqual(targets[TR.misses.norm("alpha-alias")], "Alpha")
        self.assertEqual(targets[TR.misses.norm("Flip")], "Flip")


class TriageFailures(unittest.TestCase):
    def test_category_failure_is_not_system_exit(self):  # SystemExit ended every category's run silently
        self.assertTrue(issubclass(TR.TriageError, Exception))
        self.assertFalse(issubclass(TR.TriageError, SystemExit))


class MissesTriage(unittest.TestCase):
    def test_guess_with_the_alias_bar_keeps_only_the_judged_name(self):
        """2026-12-06: a scraped item "P ||NP" went to the Inbox as an alias as typed; bankedit refused the '|' and the
        whole run stopped after 6 of 16 categories. The judged name (never '|', the judge validates it) still goes in."""
        import misses as MS  # pyright: ignore[reportMissingImports]
        verdict = [{"guess": "P ||NP", "member": True, "unsure": False, "name": "P parallel-NP", "tier": "race", "why": "test"}]
        with Sandbox() as sb, mock.patch.object(MS, "bank_file", lambda cid: sb.bank), \
                mock.patch.object(MS, "judge", lambda *a, **k: verdict), mock.patch.object(MS.BE, "REPO", sb.root), \
                mock.patch.object(MS.BE, "RUNS", sb.root / "runs"), mock.patch.object(MS.BE, "reindex", lambda: None):
            _, added, _, _ = MS.triage("thing", "Name a test thing", [("P ||NP", 1)], False, sb.root / "log", evidence={"P ||NP": EV})
            self.assertEqual(added, 1)
            self.assertIn("- P parallel-NP (suggested: race)\n", sb.bank.read_text())

    def test_a_guess_added_earlier_in_the_run_is_not_added_again(self):
        """2026-12-06: "Planted clique" went in as an alias of "Planted Clique conjecture"; a later "planted clique",
        judged as "Planted clique problem", passed (only the judged name was rechecked) and clashed in bankedit."""
        import misses as MS  # pyright: ignore[reportMissingImports]
        guesses = [("Planted clique", 1), ("planted clique", 1)]
        verdicts = [{"guess": "Planted clique", "member": True, "unsure": False, "name": "Planted Clique conjecture", "tier": "race", "why": "t"},
                    {"guess": "planted clique", "member": True, "unsure": False, "name": "Planted clique problem", "tier": "race", "why": "t"}]
        with Sandbox() as sb, mock.patch.object(MS, "bank_file", lambda cid: sb.bank), \
                mock.patch.object(MS, "judge", lambda *a, **k: verdicts), mock.patch.object(MS.BE, "REPO", sb.root), \
                mock.patch.object(MS.BE, "RUNS", sb.root / "runs"), mock.patch.object(MS.BE, "reindex", lambda: None):
            report, added, _, _ = MS.triage("thing", "Name a test thing", guesses, False, sb.root / "log",
                                         evidence={g: EV for g, _ in guesses})
            self.assertEqual(added, 1)
            self.assertIn("- Planted Clique conjecture | Planted clique (suggested: race)\n", sb.bank.read_text())
            self.assertTrue(any("planted clique (×1)" in r and "this run" in r for r in report), report)


class MissesTiers(unittest.TestCase):
    def test_the_judge_may_not_suggest_an_owner_tier(self):
        """2026-12-22: the prompt says never "womm" but the check allowed it; "Breakpoint testing" (womm) reached the Inbox,
        could not be promoted, and failed all of testing-technique's triage."""
        import misses as MS  # pyright: ignore[reportMissingImports]
        self.assertNotIn("womm", MS.TIERS)
        self.assertNotIn("bitflip", MS.TIERS)

        def reply(tier):
            return [{"guess": "g", "member": False, "unsure": True, "name": "g", "tier": tier, "why": "t"}]
        with mock.patch.object(MS.llm, "call", lambda model, ask, validate, log: validate(reply("womm"))):
            with self.assertRaises(ValueError):
                MS.judge("Name a thing", "Things.", ["g"], pathlib.Path("log"))
        with mock.patch.object(MS.llm, "call", lambda model, ask, validate, log: validate(reply("race"))):
            self.assertEqual(MS.judge("Name a thing", "Things.", ["g"], pathlib.Path("log"))[0]["tier"], "race")


class BankEdit(unittest.TestCase):
    """scripts/bank/bankedit.py: the one gate for bank file edits (2026-11-30). Every writer used to hand-roll the
    links/search update; five of them got it wrong once."""

    def bank(self, text=None) -> "BE.Bank":
        return BE.Bank(pathlib.Path("thing.md"), text or BANK.format(cid="thing"))

    def test_round_trip(self):
        t = BANK.format(cid="thing")
        self.assertEqual(self.bank(t).render(), t)
        draft = t.replace("## Heisenbug", "## Works on my machine\n\n## Heisenbug")  # a draft's empty placeholder stays
        self.assertEqual(self.bank(draft).render(), draft)

    def test_promote_into_a_missing_tier_in_order(self):  # stopped the whole triage run before
        b = self.bank()
        b.promote("Zeta")
        out = b.render()
        self.assertEqual([l for l in out.split("\n") if l.startswith("## ")], ["## Off-by-one", "## Race condition", "## Heisenbug", "## Bit Flip"])
        self.assertIn("## Race condition\n- Zeta (auto)\n", out)

    def test_emptied_tier_dropped_and_notes_never_lost(self):
        b = self.bank()
        b.to_inbox("Plain", EV)
        self.assertIn("- Plain (suggested: heisenbug)", b.render())
        b.find("Echo-ish", "tiers")[1].notes.append("  note: a story")
        with self.assertRaisesRegex(BE.BankEditError, "has a note"):  # the Inbox holds no notes: refuse, loudly
            b.to_inbox("Echo-ish", EV)
        b.remove("Echo-ish")
        self.assertNotIn("## Heisenbug", b.render())  # a section the edits emptied is dropped

    def test_a_note_lands_only_on_a_pick(self):
        """2026-12-07: a re-pick moved old picks to NPE with their notes (ZGC), and the reveal showed the stale note
        on an NPE. A note outside the picks is never shown, so check() refuses one, and one may be dropped (2026-12-28,
        when the last 72 went)."""
        t = BANK.format(cid="thing")
        p = pathlib.Path("thing.md")
        with self.assertRaisesRegex(BE.BankEditError, "never shown"):
            BE.check(t, t.replace("- Plain (auto)\n", "- Plain (auto)\n  note: a story\n", 1), p)
        old = t.replace("- Plain (auto)\n", "- Plain\n  note: a story\n", 1)
        with self.assertRaisesRegex(BE.BankEditError, "never shown"):  # not even one that was there before
            BE.check(old, old.replace("- Swift (auto)\n", "- Swift (auto)\n- Zed (auto)\n", 1), p)
        BE.check(old, old.replace("  note: a story\n", ""), p)  # it may go, from a confirmed line too
        noted = t.replace("- Flip\n", "- Flip\n  note: why it flips\n", 1)
        demote = noted.replace("## Bit Flip\n- Flip\n  note: why it flips\n", "## Bit Flip\n- Plain\n").replace(
            "- Plain (auto)\n", "- Flip (auto)\n  note: why it flips\n", 1)
        with self.assertRaisesRegex(BE.BankEditError, "never shown"):  # a demoted pick may not keep its note
            BE.check(noted, demote, p, owner=True)
        BE.check(noted, demote.replace("- Flip (auto)\n  note: why it flips\n", "- Flip (auto)\n"), p, owner=True)
        with self.assertRaisesRegex(BE.BankEditError, "changed beyond"):  # without owner=True the note stays put
            BE.check(noted, noted.replace("  note: why it flips\n", ""), p)

    def test_a_pick_gains_its_missing_quip_only_when_asked(self):
        """2026-12-14: 75 Bit Flips had no note, and the gate refused any note change on a confirmed line, so they
        could not get one. `noted` lets exactly the named, noteless picks gain one note, owner-asked only."""
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        add = t.replace("- Flip\n", "- Flip\n  note: why it flips\n", 1)
        with self.assertRaisesRegex(BE.BankEditError, "changed beyond"):
            BE.check(t, add, p, owner=True)
        with self.assertRaisesRegex(BE.BankEditError, "owner=False"):
            BE.check(t, add, p, noted=frozenset({"Flip"}))
        BE.check(t, add, p, owner=True, noted=frozenset({"Flip"}))
        with self.assertRaisesRegex(BE.BankEditError, "not picks without a note"):  # a note is never replaced
            BE.check(add, add.replace("why it flips", "another"), p, owner=True, noted=frozenset({"Flip"}))
        with self.assertRaisesRegex(BE.BankEditError, "not picks without a note"):  # nor added outside the picks
            BE.check(t, t.replace("- Swift (auto)\n", "- Swift (auto)\n  note: x\n"), p, owner=True, noted=frozenset({"Swift"}))
        with self.assertRaisesRegex(BE.BankEditError, "only add the notes"):  # owner=True unlocks nothing more
            BE.check(t, add.replace("- Swift (auto)\n", ""), p, owner=True, noted=frozenset({"Flip"}))

    def test_an_owner_quip_replaces_a_picks_note_and_nothing_else(self):
        """2026-12-24: 26 ticked picks on REVIEW-womm.md kept their answer with a new quip, and the gate had no way to take
        one. `quipped` names the picks that may; without it, or without owner, a pick's note is still fixed."""
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        old = t.replace("- Flip\n", "- Flip\n  note: why it flips\n", 1)
        new, flip = old.replace("why it flips", "a better quip"), frozenset({"Flip"})
        BE.check(old, new, p, owner=True, quipped=flip)
        for kw in (dict(owner=True), dict(quipped=flip), dict(owner=True, quipped=flip | {"Swift"})):
            with self.assertRaises(BE.BankEditError):
                BE.check(old, new, p, **kw)
        with self.assertRaises(BE.BankEditError):  # not a licence to rename the pick, or to drop another line
            BE.check(old, new.replace("- Flip\n", "- Flop\n"), p, owner=True, quipped=frozenset({"Flop"}))
        with self.assertRaises(BE.BankEditError):
            BE.check(old, new.replace("- Alpha | alpha-alias\n", ""), p, owner=True, quipped=flip)

    def test_refuses_a_name_containing_the_alias_bar(self):
        """2026-12-05: vim-command harvested "CTRL-W |"; the loader threw on it, so every later category's final
        check failed (15 in a row). bankedit refuses it at write, failing only the category that has it."""
        t = BANK.format(cid="thing")
        bad = t.replace("## Heisenbug\n", "## Heisenbug\n- CTRL-W | (auto)\n", 1)
        self.assertNotEqual(bad, t)
        with self.assertRaisesRegex(BE.BankEditError, "alias separator"):
            BE.check(t, bad, pathlib.Path("thing.md"))

    def test_refuses_what_the_game_cannot_key(self):
        """2026-12-05: vim-command's "$" keys as empty and ":x"/"x" share a key in the game's matcher, which throws at
        load; bankedit only compared lowercased names, so the drafts passed. check() now uses the game's key."""
        t = BANK.format(cid="thing")
        add = lambda line: t.replace("## Heisenbug\n", f"## Heisenbug\n{line}\n", 1)
        with self.assertRaisesRegex(BE.BankEditError, "no letters or digits"):
            BE.check(t, add("- $ (auto)"), pathlib.Path("thing.md"))
        with self.assertRaisesRegex(BE.BankEditError, "same answer to the game"):
            BE.check(t, add("- :x (auto)\n- x (auto)"), pathlib.Path("thing.md"))
        BE.check(t, add("- :x | x (auto)"), pathlib.Path("thing.md"))  # one entry's aliases may share a key

    def test_refuses_confirmed_and_owner_lines(self):
        b = self.bank()
        for op in (lambda: b.to_inbox("Alpha", EV), lambda: b.remove("Alpha"), lambda: b.rename("Alpha", "A"),
                   lambda: b.merge("Swift", "Alpha")):
            with self.assertRaises(BE.BankEditError):
                op()
        for op in (lambda: b.to_inbox("Flip", EV), lambda: b.remove("Flip"), lambda: b.set_tier("Swift", "Bit Flip")):
            with self.assertRaises(BE.BankEditError):
                op()

    def test_owner_picks_gain_aliases_and_nothing_else(self):  # apply-obvious appends obvious spellings to a pick
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        b = self.bank(t)
        self.assertEqual(b.add_aliases("Flip", ["flip-alias"]), ["flip-alias"])
        BE.check(t, b.render(), p)
        moved = t.replace("- Flip\n", "- Swift\n").replace("- Swift (auto)\n", "- Flip (auto)\n")  # a repin
        with self.assertRaisesRegex(BE.BankEditError, "picks"):  # a new pick needs an owner-asked edit
            BE.check(t, moved, p)
        BE.check(t, moved, p, owner=True)

    def test_owner_flag_still_guards_confirmed_lines_elsewhere(self):  # owner=True switched every rule off
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        gone = t.replace("- Alpha | alpha-alias\n", "")
        with self.assertRaisesRegex(BE.BankEditError, "is gone"):
            BE.check(t, gone, p, owner=True)
        retiered = t.replace("- Alpha | alpha-alias\n", "").replace("- Plain (auto)", "- Plain (auto)\n- Alpha | alpha-alias")
        with self.assertRaisesRegex(BE.BankEditError, "moved"):
            BE.check(t, retiered, p, owner=True)

    def test_approved_exempts_exactly_the_named_confirmed_lines(self):  # the owner's greenlit merge sheet
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        b = self.bank(t)
        b.merge("Swift", "Alpha", approved=True)
        with self.assertRaisesRegex(BE.BankEditError, "is gone"):
            BE.check(t, b.render(), p)  # not named: refused
        BE.check(t, b.render(), p, approved=frozenset({"Alpha"}))
        with self.assertRaises(BE.BankEditError):  # a pick is never merged away, approved or not
            self.bank(t).merge("Swift", "Flip", approved=True)
        for bad in (frozenset({"Alpah"}), frozenset({"Flip"})):  # a typo or a pick is not silently ignored
            with self.assertRaisesRegex(BE.BankEditError, "not confirmed, non-pick"):
                BE.check(t, b.render(), p, approved=bad)
        lost = t.replace("- Alpha | alpha-alias\n", "")  # gone with its names nowhere: not a merge
        with self.assertRaisesRegex(BE.BankEditError, "not all its names"):
            BE.check(t, lost, p, approved=frozenset({"Alpha"}))
        demoted = t.replace("- Alpha | alpha-alias", "- Alpha | alpha-alias (auto)")
        with self.assertRaisesRegex(BE.BankEditError, "may only lose aliases"):
            BE.check(t, demoted, p, approved=frozenset({"Alpha"}))

    def test_parser_matches_the_loader_grammar(self):
        t = BANK.format(cid="thing")
        with_comments = t.replace("## Off-by-one\n", "## Off-by-one\n<!-- lead -->\n").replace("- Swift (auto)\n", "- Swift (auto)\n<!-- after swift -->\n")
        self.assertEqual(self.bank(with_comments).render(), with_comments)  # the loader skips comments: keep them
        for bad in (t.replace("- Zeta (suggested: race)", "- Zeta (suggested: race)\n  note: inbox note"),
                    t.replace("- Flip\n", "- Flip\n  not a note\n"),
                    t.replace("- Flip\n", "- Flip\n  note: one\n  note: two\n")):
            with self.assertRaises(BE.BankEditError):
                self.bank(bad)

    def test_check_catches_what_ops_would_refuse(self):  # hand-rolled writers go through check() too
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        for after in (t.replace("- Alpha | alpha-alias\n", ""),  # confirmed line deleted
                      t.replace("- Alpha | alpha-alias", "- Alpha (auto)"),  # confirmed line edited
                      t.replace("- Zeta (suggested: race)", "- Zeta | swift (suggested: race)"),  # duplicate key
                      t.replace("## Off-by-one", "## Inbox\n- x\n\n## Off-by-one", 1)):  # out of order / twice
            with self.assertRaises(BE.BankEditError):
                BE.check(t, after, p)
        BE.check(t, t.replace("- Alpha | alpha-alias", "- Alpha | alpha-alias | alpha2"), p)  # appended alias: fine

    def test_write_keeps_links_and_search_in_step(self):
        with Sandbox() as sb:
            links, search = sb.root / "bank/links/thing.json", sb.root / "bank/search/thing.json"
            links.write_text(json.dumps({"prompt": "u", "answers": {"Alpha": "a", "Swift": "s", "Echo-ish": "e"}}))
            search.write_text(json.dumps({"Alpha": "qa", "Swift": "qs", "Echo-ish": "qe"}))

            def ops(b):
                b.to_inbox("Swift", EV)
                b.rename("Echo-ish", "Echo")
                b.promote("Zeta")
            _, need = BE.edit("thing", ops)
            self.assertEqual(json.loads(links.read_text())["answers"], {"Alpha": "a", "Echo": "e"})
            self.assertEqual(json.loads(search.read_text()), {"Alpha": "qa", "Echo": "qe"})
            self.assertEqual(need, ["Zeta"])  # new to the tiers: the caller runs the names stages

    def test_a_rename_carries_everything_stored_under_the_old_name(self):
        # 2026-12-04: only bank/links and bank/search followed a rename. The not-this-article and not-this-tag lists
        # and the run's measurements are keyed by the exact name too: a recased answer got its namesake's article
        # back, lost its recency lift and had every measurement paid for again, with nothing said.
        with Sandbox() as sb, tempfile.TemporaryDirectory() as t:
            arts, tags = pathlib.Path(t) / "not-this-article.json", pathlib.Path(t) / "not-this-tag.json"
            arts.write_text(json.dumps({"other": {"Echo-ish": ["Kept"]}, "thing": {"Echo-ish": ["Echo_(nymph)"], "Swift": ["Swift_(bird)"]}}, indent=1, sort_keys=True) + "\n")
            tags.write_text(json.dumps({"thing": {"Echo-ish": ["echo"], "echo-ish": ["echoes"]}}, indent=1, sort_keys=True) + "\n")
            run = sb.root / "measure" / "thing"  # the tracked measurements (2026-12-06; runs/ is machine-local)
            run.mkdir(parents=True)
            (run / "recency.json").write_text(json.dumps({"measured": "2026-12-04", "rises": {"Echo-ish": {"how": "burst"}}}))
            (run / "evidence-queries.json").write_text(json.dumps({"Alpha": [["alpha", None]], "Echo-ish": [["echo", None]]}, indent=1))
            (run / "familiarity-jev.json").write_text(json.dumps({"echo-ish": {"score": 1.0}, "Echo-ish": {"score": 5.0}}))
            (run / "tag-judge.json").write_text(json.dumps({"Echo-ish\techo": {"verdict": "namesake", "answer": "Echo-ish"}, "Swift\tswift": {"verdict": "own", "answer": "Swift"}}))
            with mock.patch.object(BE, "DENY_LISTS", (arts, tags)):
                BE.edit("thing", lambda b: b.rename("Echo-ish", "echo-ish"))
            self.assertIn("- echo-ish (auto)", sb.bank.read_text())
            self.assertEqual(json.loads(arts.read_text()), {"other": {"Echo-ish": ["Kept"]},  # another category's: untouched
                                                            "thing": {"echo-ish": ["Echo_(nymph)"], "Swift": ["Swift_(bird)"]}})
            self.assertEqual(json.loads(tags.read_text()), {"thing": {"echo-ish": ["echo", "echoes"]}})  # denials merge
            self.assertEqual(json.loads((run / "recency.json").read_text())["rises"], {"echo-ish": {"how": "burst"}})
            self.assertEqual(json.loads((run / "evidence-queries.json").read_text()), {"Alpha": [["alpha", None]], "echo-ish": [["echo", None]]})
            self.assertTrue((run / "evidence-queries.json").read_text().startswith('{\n "Alpha"'))  # written as it was
            self.assertEqual(json.loads((run / "familiarity-jev.json").read_text()), {"echo-ish": {"score": 5.0}})  # this answer's
            self.assertEqual(json.loads((run / "tag-judge.json").read_text()),
                             {"echo-ish\techo": {"verdict": "namesake", "answer": "echo-ish"}, "Swift\tswift": {"verdict": "own", "answer": "Swift"}})

    def test_every_not_this_list_follows_renames(self):
        # 2026-12-14: not-this-phrase.json was left out, so a rename stranded its denied phrases under the old name.
        lists = sorted(f.name for f in (ROOT / "scripts" / "bank").glob("not-this-*.json"))
        self.assertEqual(lists, sorted(f.name for f in BE.DENY_LISTS))

    def test_a_confirmed_line_changes_case_only_when_the_owner_ticked_it(self):
        # 2026-12-04, the casing pass: a confirmed line had no way through the gate at all, so the one the owner
        # ticked would have been a hand edit that left its link and query under the old name.
        t, p = BANK.format(cid="thing"), pathlib.Path("thing.md")
        recase = t.replace("- Alpha | alpha-alias", "- alpha | alpha-alias")
        with self.assertRaisesRegex(BE.BankEditError, "confirmed line 'Alpha'"):
            BE.check(t, recase, p)
        BE.check(t, recase, p, recased={"Alpha": "alpha"})
        BE.check(t, t.replace("- Flip", "- flip"), p, recased={"Flip": "flip"})  # a pick, ticked: same rule
        for after, rec in ((t.replace("- Alpha | alpha-alias", "- Alfa | alpha-alias"), {"Alpha": "Alfa"}),  # not case alone
                           (t.replace("- Alpha | alpha-alias", "- alpha"), {"Alpha": "alpha"}),  # lost its alias
                           (recase.replace("- alpha | alpha-alias\n", "").replace("## Heisenbug", "## Heisenbug\n- alpha | alpha-alias"),
                            {"Alpha": "alpha"}),  # moved tier
                           (t.replace("- Swift (auto)", "- swift (auto)"), {"Swift": "swift"})):  # not a confirmed line
            with self.assertRaises(BE.BankEditError, msg=str(rec)):
                BE.check(t, after, p, recased=rec)
        b = BE.Bank(p, t)
        for old, new in (("Alpha", "Alfa"), ("Swift", "swift"), ("Alpha", "Alpha")):
            with self.assertRaises(BE.BankEditError, msg=old):
                b.rename(old, new, owner_recase=True)
        with Sandbox() as sb:
            links = sb.root / "bank/links/thing.json"
            links.write_text(json.dumps({"prompt": "u", "answers": {"Alpha": "a"}}))
            BE.edit("thing", lambda b: b.rename("Alpha", "alpha", owner_recase=True))
            self.assertIn("- alpha | alpha-alias\n", sb.bank.read_text())
            self.assertEqual(json.loads(links.read_text())["answers"], {"alpha": "a"})

    def test_lock_passes_to_child_processes_and_refuses_nesting(self):  # stages run bank writers under the lock
        import subprocess
        with tempfile.TemporaryDirectory() as t, mock.patch.object(BE, "RUNS", pathlib.Path(t)):
            child = ("import sys, pathlib; sys.path.insert(0, %r); import bankedit as BE; BE.RUNS = pathlib.Path(%r)\n"
                     "with BE.bank_lock(): print('ran')" % (str(ROOT / "scripts" / "bank"), t))
            with BE.bank_lock():
                r = subprocess.run([sys.executable, "-I", "-c", child], capture_output=True, text=True, timeout=20,
                                   env=BE.child_env())
                self.assertEqual(r.stdout.strip(), "ran", r.stderr)  # the child ran under its parent's lock
                with self.assertRaises(subprocess.TimeoutExpired):  # one not handed the lock waits for it
                    subprocess.run([sys.executable, "-I", "-c", child], capture_output=True, text=True, timeout=2)
                with self.assertRaisesRegex(BE.BankEditError, "already held by this thread"):
                    with BE.bank_lock():
                        pass
            self.assertNotIn(BE.HOLDER, BE.child_env())  # released: later children take the lock themselves

    def test_merge_mined_adds_spellings_to_existing_lines(self):  # picks included; their place never changes
        bank = BANK.format(cid="x").replace("- Flip\n", "- Pick\n")
        with tempfile.TemporaryDirectory() as t:
            root = pathlib.Path(t)
            (root / "bank" / "test").mkdir(parents=True)
            (root / "bank" / "test" / "x.md").write_text(bank)
            (root / "b-candidates.json").write_text(json.dumps({"x": [
                {"name": "pick", "aliases": ["The Pick"], "judge": "race"},
                {"name": "alpha", "aliases": ["Alpha Prime"], "judge": "race"}]}))
            (root / "b-aliases.json").write_text("{}")
            with mock.patch.object(MM, "REPO", root), mock.patch.object(BE, "REPO", root), mock.patch.object(BE, "RUNS", root), \
                    mock.patch.object(sys, "argv", ["merge-mined", "x", str(root / "o.json"), str(root / "b")]), mock.patch("builtins.print"):
                MM.main()
            text = (root / "bank" / "test" / "x.md").read_text()
            self.assertIn("## Bit Flip\n- Pick | The Pick\n", text)  # a spelling of the pick, still the pick
            self.assertIn("- Alpha | alpha-alias | Alpha Prime\n", text)  # a confirmed line only gains aliases

    def test_write_refuses_a_stale_edit(self):
        with Sandbox() as sb:
            before = sb.bank.read_text()
            sb.bank.write_text(before + "- Late (suggested: npe)\n")
            with self.assertRaisesRegex(BE.BankEditError, "changed since it was read"):
                BE.write(sb.bank, before, before.replace("- Swift (auto)\n", ""))



class BuildDomains(unittest.TestCase):
    """build.py kept its own DOMAINS copy and missed everyday-computing, so `bank:build new --domain
    everyday-computing` was refused. It now reads the list from src/core/topics.ts, the loader's own (moved there
    from src/data/bank-format.ts on 2026-12-07)."""

    def test_domains_match_the_bank_format(self):
        import re
        ts = (ROOT / "src" / "core" / "topics.ts").read_text()
        want = re.findall(r"'([a-z-]+)'", re.search(r"export const DOMAINS = \[(.*?)\]", ts).group(1))
        BD = load("bank_build", "scripts/bank/build.py")
        self.assertEqual(BD.DOMAINS, want)
        self.assertIn("everyday-computing", BD.DOMAINS)

    def test_missing_list_fails_loudly(self):
        BD = load("bank_build", "scripts/bank/build.py")
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "bank-format.ts"
            p.write_text("export const NOT_DOMAINS = ['x'];\n")
            with self.assertRaises(RuntimeError):
                BD.read_domains(p)

class TierTable(unittest.TestCase):
    """2026-12-07: seven pipeline scripts kept their own tier lists. bankedit reads the game's table instead."""

    def test_the_game_table_drives_every_list(self):
        self.assertEqual(BE.TIER_IDS, ["off-by-one", "womm", "npe", "leak", "race", "heisenbug", "bitflip"])
        self.assertEqual(BE.OWNER, {"Bit Flip", "Works on my machine"})
        self.assertNotIn("Bit Flip", BE.SUGGEST)
        for name, path in [("pipeline_tt", "scripts/bank/pipeline.py"), ("samename_tt", "scripts/bank/samename.py")]:
            mod = load(name, path)
            self.assertEqual(getattr(mod, "TIER_HEADINGS", None) or mod.TIERS, BE.TIERS)

    def test_missing_table_fails_loudly(self):
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "tiers.ts"
            p.write_text("export const TIER_IDS = ['x'] as const;\n")
            with self.assertRaises(RuntimeError):
                BE.read_tiers(p)


class ScopeDraftTakesTheProposalVet(unittest.TestCase):
    """2026-12-05: the proposal vet (vet.py proposals) found guesses players sensibly type that a proposal would turn
    away (system-sound: BEL, POST beep, Tri-tone), but build.draft_scope saw only the prompt, so its rulings never
    reached the scope spec every later stage obeys."""

    JUDGE = {"rejected": [{"guess": "BEL", "verdict": "scope-out", "why": "w"},
                          {"guess": "Hero", "verdict": "unclear", "why": "w"},
                          {"guess": "moo", "verdict": "fair", "why": "w"}],
             "readings": [], "issue": "reads wider", "reword": None, "rulings": ["Out: generic words such as beep"]}

    def test_brief_carries_rulings_and_guesses(self):
        VT = load("vet", "scripts/bank/vet.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            self.assertEqual(VT.scope_brief("system-sound", root), "")  # never vetted: nothing added
            j = root / "round-4" / "proposals-REVIEW-categories" / "judge" / "system-sound.json"
            j.parent.mkdir(parents=True)
            j.write_text(json.dumps(self.JUDGE))
            brief = VT.scope_brief("system-sound", root)
        self.assertIn("Out: generic words such as beep", brief)
        self.assertIn("BEL", brief)
        self.assertIn("Hero", brief)
        self.assertNotIn("moo", brief)  # a fair rejection is not the spec's business

    def test_brief_never_asks_to_widen(self):
        """Review, 2026-12-05: the brief said "Accept them" while draft_scope's anchor for a staged stub says never widen
        past its Accepts line; the model got both."""
        VT = load("vet", "scripts/bank/vet.py")
        with tempfile.TemporaryDirectory() as d:
            j = pathlib.Path(d) / "r" / "proposals-s" / "judge" / "system-sound.json"
            j.parent.mkdir(parents=True)
            j.write_text(json.dumps(self.JUDGE))
            brief = VT.scope_brief("system-sound", pathlib.Path(d))
        self.assertNotIn("Accept them", brief)
        self.assertIn("never widen", brief)

    def test_several_vets_of_one_category_fail_loudly(self):
        """Review, 2026-12-05: "newest by mtime" is whatever a checkout wrote last."""
        VT = load("vet", "scripts/bank/vet.py")
        with tempfile.TemporaryDirectory() as d:
            for run in ("round-4", "round-5"):
                j = pathlib.Path(d) / run / "proposals-s" / "judge" / "x.json"
                j.parent.mkdir(parents=True)
                j.write_text(json.dumps(self.JUDGE))
            with self.assertRaises(SystemExit):
                VT.scope_brief("x", pathlib.Path(d))

    def test_cache_is_keyed_by_the_prompt(self):
        """Review, 2026-12-05: `vet.py draft` reused read/reveal/judge files after a rebuild and printed the old verdict."""
        VT = load("vet", "scripts/bank/vet.py")
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "judge.json"
            self.assertFalse(VT.cached(f, "prompt A"))
            VT.write(f, {"input": VT.digest("prompt A"), "clarity": 0})
            self.assertTrue(VT.cached(f, "prompt A"))
            self.assertFalse(VT.cached(f, "prompt A, reworded"))
            VT.write(f, {"clarity": 0})  # written before the key existed: stale
            self.assertFalse(VT.cached(f, "prompt A"))

    def test_sheet_items_fail_loudly_on_an_unparsable_item(self):
        """Review, 2026-12-05: an item without its `id`, or in another shape, was skipped without a word."""
        VT = load("vet", "scripts/bank/vet.py")
        good = "- [x] **1. Name a thing** · `thing` · d · entry 1\n  - head: a\n- [X] **2. Name b** · `b` · d\n"
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "sheet.md"
            p.write_text(good)
            items = VT.sheet_items(p)
            self.assertEqual([(i["id"], i["ticked"]) for i in items], [("thing", True), ("b", True)])
            self.assertEqual(items[0]["detail"][1], "  - head: a")
            for bad in ("- [x] **3. Name c** · d · entry 1\n", "- [x] **Name d** · `d`\n"):
                p.write_text(good + bad)
                with self.assertRaises(SystemExit):
                    VT.sheet_items(p)

    def test_draft_scope_prompt_includes_the_brief(self):
        BD = load("bank_build", "scripts/bank/build.py")
        asked = []

        def fake_call_text(model, ask, check):
            asked.append(ask)
            return check("# Scope: x\nid: zz-vet-test\n\np\n\n## Sub-kinds\n- A: a\n- B: b\n\n## In\n- a\n\n## Out\n- b\n\n"
                         "## Examples\n- off-by-one: a\nACCEPTS: anything")
        fake_vet = mock.Mock(scope_brief=mock.Mock(return_value="\nVET-BRIEF-MARKER\n"))
        with tempfile.TemporaryDirectory() as d, \
                mock.patch.object(BD.pipeline, "load_module", return_value=fake_vet), \
                mock.patch("llm.call_text", side_effect=fake_call_text):
            scopes = pathlib.Path(d) / "scripts" / "bank" / "scopes"
            scopes.mkdir(parents=True)
            (scopes / "unix-daemon.md").write_text((ROOT / "scripts/bank/scopes/unix-daemon.md").read_text())
            (pathlib.Path(d) / "bank").mkdir()
            with mock.patch.object(BD, "REPO", pathlib.Path(d)), mock.patch.object(BE, "REPO", pathlib.Path(d)):
                self.assertEqual(BD.draft_scope("Name a zz", "zz-vet-test"), "anything")
        self.assertEqual(len(asked), 1)
        self.assertIn("VET-BRIEF-MARKER", asked[0])
        fake_vet.scope_brief.assert_called_once_with("zz-vet-test")


class HeldDrafts(unittest.TestCase):
    """2026-12-05: the owner held 25 vet-flagged round-4 prompts until their reword is decided. Unticking the sheet
    could not hold them: their stubs exist, and `build.py drafts` builds every empty draft."""

    def run_drafts(self, ids, hold, empty):
        BD = load("bank_build", "scripts/bank/build.py")
        started = []
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "held.json"
            f.write_text(json.dumps({"held": hold}))
            with mock.patch.object(BD, "HELD", f), mock.patch.object(BD, "empty_drafts", return_value=empty), \
                    mock.patch.object(BD.pipeline, "ranked", return_value=[]), \
                    mock.patch.object(BD, "start_batch", side_effect=lambda kind, ids: (started.extend(ids), (_ for _ in ()).throw(StopIteration))[1]):
                try:
                    with contextlib.redirect_stdout(io.StringIO()):
                        BD.do_drafts(ids, 1, None)
                except StopIteration:
                    pass
        return started

    def test_plain_drafts_skips_held(self):
        self.assertEqual(self.run_drafts([], {"b": "why"}, ["a", "b", "c"]), ["a", "c"])

    def test_naming_a_held_draft_fails_loudly(self):
        with self.assertRaises(SystemExit):
            self.run_drafts(["a", "b"], {"b": "why"}, [])

    def test_the_real_list_parses(self):
        BD = load("bank_build", "scripts/bank/build.py")
        self.assertIn("vim-command", BD.held())


class CrossCategoryOverlap(unittest.TestCase):
    """2026-12-02: 105 proposed categories reached the owner with no cross-bank check (named-vulnerability had 29/49
    answers already in software-failure and the attack banks). overlap.py checks sheets (blocking on ticked
    near-duplicates) and built categories (a pipeline report gate)."""

    SHEET = """## A
- [x] **1. Name a famous bug** · `famous-bug` · x · entry 1 · ~50
  - head: Heartbleed, Shellshock, Log4Shell
  - tail: Dirty COW → KRACK (2017) → Zerologon
  - Bit Flip: Ripple20 (why) · WOMM: none
- [ ] **2. Name a fresh thing** · `fresh` · x · entry 1 · ~50
  - head: Alpha, Beta, Gamma, Delta, Epsilon
"""

    def setUp(self):
        self.OV = load("overlap", "scripts/bank/overlap.py")
        self.idx = {n.lower(): {"software-failure"} for n in
                    ["Heartbleed", "Shellshock", "Log4Shell", "Dirty COW", "KRACK", "Zerologon"]}

    def test_sheet_items_read_examples(self):
        items = self.OV.sheet_items(self.SHEET)
        self.assertEqual([i["id"] for i in items], ["famous-bug", "fresh"])
        self.assertTrue(items[0]["ticked"])
        self.assertIn(["KRACK"], items[0]["examples"])  # parenthetical dropped, arrows split
        self.assertIn(["Ripple20"], items[0]["examples"])

    def test_sheet_flags_a_retired_id(self):
        """map-projection (retired 2026-11-30) was re-proposed and ticked in round 3: live_banks() skips retired."""
        with tempfile.TemporaryDirectory() as d:
            sheet = pathlib.Path(d) / "s.md"
            sheet.write_text("- [x] **1. Name a map projection** · `map-projection` · x · entry 1 · ~90\n  - head: Zork1, Zork2\n")
            with contextlib.redirect_stdout(io.StringIO()) as out, contextlib.redirect_stderr(io.StringIO()):
                rc = self.OV.check_sheet(sheet)
        self.assertEqual(rc, 1)
        self.assertIn("RETIRED", out.getvalue())

    def test_near_duplicate_needs_share_and_count(self):
        v, pairs = self.OV.verdict(7, self.OV.shared([[n] for n in ["Heartbleed", "Shellshock", "Log4Shell", "Dirty COW",
                                                                    "KRACK", "Zerologon", "Ripple20"]], self.idx))
        self.assertEqual((v, pairs[0][0]), ("near-duplicate", "software-failure"))
        v, _ = self.OV.verdict(3, self.OV.shared([["Heartbleed"], ["Shellshock"], ["Novel"]], self.idx))
        self.assertNotEqual(v, "near-duplicate")  # 2 of 3: too small a sample to block

    def test_ticked_near_duplicate_fails_the_sheet(self):
        with tempfile.TemporaryDirectory() as d, mock.patch.object(self.OV, "answer_index", return_value=self.idx), \
                contextlib.redirect_stdout(open(os.devnull, "w")), contextlib.redirect_stderr(open(os.devnull, "w")):
            p = pathlib.Path(d) / "sheet.md"
            p.write_text(self.SHEET)
            self.assertEqual(self.OV.check_sheet(p), 1)
            p.write_text(self.SHEET.replace("- [x] **1.", "- [ ] **1."))
            self.assertEqual(self.OV.check_sheet(p), 0)  # unticked: reported, not blocking


class Discover(unittest.TestCase):
    """2026-12-02: six free-associating agents converged on the same few ideas (HTTP header, message broker and IaC
    three times each), leaned to systems, and proposed duplicates. discover.py mines candidates first; these pin the
    named-kind test, the per-area shortlist (breadth by construction) and the CCS parse."""

    def setUp(self):
        self.D = load("discover", "scripts/bank/discover.py")

    def test_named_vs_concept(self):
        words = {"graph", "coloring", "binary", "search", "clique", "problem", "busy", "beaver", "halting", "game", "of", "life"}
        named = ["Petersen graph", "Rule 110", "Dijkstra's algorithm", "Quicksort", "Game of Life", "Wireworld"]
        concepts = ["Graph coloring", "Binary search", "Clique problem", "Halting problem"]
        self.assertEqual([self.D.looks_named(t, words) for t in named], [True] * len(named))
        self.assertEqual([self.D.looks_named(t, words) for t in concepts], [False] * len(concepts))

    def test_shortlist_caps_each_area_and_drops_same_members(self):
        def cand(name, area, top, head=5000):
            return {"category": name, "members": 100, "head": head, "named": 0.9, "covered": 0.0,
                    "covered_by": [], "top": top, "ccs": [f"{area} › x"]}
        many = [cand(f"A{i}", "Theory", [f"t{i}-{j}" for j in range(6)], head=5000 + i) for i in range(self.D.PER_AREA + 5)]
        twin = cand("A-twin", "Theory", many[-1]["top"], head=99999)  # same members as the best A: one survives
        other = cand("B", "Hardware", ["b1", "b2", "b3"], head=600)
        out = self.D.shortlist(many + [twin, other])
        self.assertEqual(sum(s["area"] == "Theory" for s in out), self.D.PER_AREA)
        self.assertIn("B", [s["category"] for s in out])  # a weak area still gets its own slots
        self.assertEqual(len({frozenset(s["top"]) for s in out}), len(out))

    def test_ccs_paths(self):
        xml = """<?xml version="1.0"?><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
            xmlns:skos="http://www.w3.org/2004/02/skos/core#">""" + "".join(
            f'<skos:Concept rdf:about="{i}"><skos:prefLabel lang="en">L{i}</skos:prefLabel>'
            + (f'<skos:broader rdf:resource="{i - 1}"/>' if i % 3 else "") + "</skos:Concept>" for i in range(1200)) + "</rdf:RDF>"
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "ccs.xml"
            p.write_text(xml)
            nodes = self.D.ccs_nodes(p)
        self.assertEqual(nodes["5"]["path"], ["L3", "L4", "L5"])


class DraftLinks(unittest.TestCase):
    """2026-12-02: bank/drafts/<domain>/<id>.md links every draft for the owner. It must stay invisible to the
    loaders (they glob bank/*/*.md) and must refuse a real file saved there (the game would never see the edit)."""

    def test_links_are_two_levels_deep_and_real_files_refused(self):
        DL = load("draft_links", "scripts/bank/draft-links.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            (root / "bank" / "os-systems").mkdir(parents=True)
            (root / "bank" / "os-systems" / "x.md").write_text("# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n")
            (root / "bank" / "os-systems" / "y.md").write_text("# Name a y\nid: y · domain: os-systems · status: approved\n> Y.\n")
            # bankedit.bank_files() is the lookup the loaders share: the sandbox's bank, not the real one
            with mock.patch.object(DL, "REPO", root), mock.patch.object(BE, "REPO", root), \
                    mock.patch.object(DL, "DRAFTS", root / "bank" / "drafts"):
                self.assertEqual(DL.rebuild(), 1)
                self.assertEqual(sorted(str(p.relative_to(root / "bank")) for p in (root / "bank").glob("*/*.md")),
                                 ["os-systems/x.md", "os-systems/y.md"])  # the loaders' glob never sees the link
                self.assertTrue((root / "bank" / "drafts" / "os-systems" / "x.md").is_symlink())
                self.assertEqual(DL.rebuild(), 1)  # idempotent
                (root / "bank" / "drafts" / "os-systems" / "z.md").write_text("an edit saved in the wrong place")
                with self.assertRaises(SystemExit):
                    DL.rebuild()


class JudgedPeople(unittest.TestCase):
    """2026-12-31: woman-in-computing never had a women's category; people_import.py adds the judged articles."""

    def test_who_is_added_and_under_what_names(self):
        sys.path[:0] = [str(ROOT / "scripts" / "sources"), str(ROOT / "scripts" / "bank")]
        P = load("people_import", "scripts/sources/people_import.py")
        row = lambda title, verdict="accept", links="2": {"title": title, "verdict": verdict, "sitelinks": links}  # noqa: E731
        new = P.plan([row("Margaret H. Wright"), row("Ruth E. Davis"), row("Ruth Davis (nurse)", "reject"), row("Grace Hopper"),
                      row("Jane Doe (engineer)", links="3"), row("Jane Doe (poet)", "reject", "50"), row("Barbara J. Grosz", "listed"),
                      row("Susan Smith")], {"gracehopper"})
        self.assertEqual({p["name"]: p["aliases"] for p in new.values()},
                         {"Margaret H. Wright": ["Margaret Wright"], "Ruth E. Davis": [], "Jane Doe": [], "Susan Smith": ["Sue Smith"]})

    def test_famous_for_something_else_is_a_deep_cut(self):
        P = load("people_import", "scripts/sources/people_import.py")
        cuts = P.CUTS["woman-in-computing"]
        self.assertEqual([P.tier(36, False, cuts), P.tier(36, True, cuts), P.tier(5, True, cuts)],
                         ["Null pointer exception", "Race condition", "Heisenbug"])


class FounderDirectories(unittest.TestCase):
    """2026-12-30: tech-business-person had no source for founders without a Wikipedia article (Will Bryk)."""

    def test_names_and_short_forms(self):
        sys.path[:0] = [str(ROOT / "scripts" / "sources"), str(ROOT / "scripts" / "bank")]
        F = load("founders_import", "scripts/sources/founders_import.py")
        for raw, want in {"Tony (Shi) Li": ("Tony Li", ["Shi Li"]), "Owen Phillips, PhD": ("Owen Phillips", []),
                          "Pete Finlay (né Smith)": ("Pete Finlay", []), "Max Sky (CEO, Vault12)": ("Max Sky", []),
                          "Quanting xie": ("Quanting Xie", []), "matthew smith": ("Matthew Smith", []),
                          "Florian Stappenbeck (Bauer)": ("Florian Stappenbeck", ["Florian Bauer"]),
                          "Ajinkya Malasane (AJ)": ("Ajinkya Malasane", ["AJ Malasane"]), "Jose de la Luz": ("Jose de la Luz", []),
                          "Sunny Tsang 🌞": ("Sunny Tsang", [])}.items():
            self.assertEqual(F.clean(raw), want, raw)
        self.assertIn("will", F.FORMS["william"])
        self.assertEqual(F.FORMS["alex"], {"alexander"})
        self.assertNotIn("sam", F.FORMS)  # Samantha Bankman-Fried
        self.assertEqual([F.fame(49, "American businesswoman"), F.fame(40, "American rapper"), F.fame(1, "")],
                         ["Null pointer exception", "Race condition", "Heisenbug"])
        row = {"slug": "exa", "company": "Exa", "batch": "", "status": "Active", "top": "0", "title": "Founder/CEO"}
        got, left = F.people([{**row, "name": "William Bryk"}, {**row, "name": "Sandeep"},
                              {**row, "slug": "charity", "name": "Ann Example"}], {"charity"})
        self.assertEqual([p["name"] for p in got.values()], ["William Bryk"])
        self.assertEqual(dict(left), {"one word": 1, "nonprofit": 1})

    def test_unicorn_table(self):
        sys.path[:0] = [str(ROOT / "scripts" / "sources")]
        U = load("unicorn_founders", "scripts/sources/unicorn_founders.py")
        table = ("{| class=\"wikitable\"\n!Company\n!Valuation\n!Industry\n!Founder(s)\n|-\n|[[Exa|Exa Labs]]\n|2<ref name=\"F 1/2\"/><ref name=a>x</ref>\n"
                 "|AI\n|[[Will Bryk]], Jeff Wang<br />Ann Example\n|-\n|Short\n|1\n|AI\n|}")
        self.assertEqual(U.parse(table), ([("Exa Labs", "AI", "Will Bryk"), ("Exa Labs", "AI", "Jeff Wang"),
                                           ("Exa Labs", "AI", "Ann Example")], ["Short"], 2))


class ExampleCategories(unittest.TestCase):
    """2026-12-02: the plan prompt's title search found Chair-making and Fire making for "music-making program", so
    round 3's first plans each had one usable Wikipedia category and failed head recall. The scope spec's own example
    names now point at the categories that really hold them."""

    def test_scope_examples_and_bucket_filter(self):
        P = load("pipeline", "scripts/bank/pipeline.py")
        spec = ("## Sub-kinds\n- Notation software: MuseScore, Finale (MakeMusic), Sibelius\n- Trackers: ProTracker; Renoise\n"
                "- Generic: .com, .org (legacy), arpa.\n\n## In\n")
        self.assertEqual(P.scope_examples(spec), {"Notation software": ["MuseScore", "Finale", "Sibelius"],
                                                  "Trackers": ["ProTracker", "Renoise"],
                                                  "Generic": [".com", ".org", "arpa"]})  # 2026-12-14: a leading dot stays
        for bucket in ["Software using the GNU General Public License", "Cross-platform software", "2016 software",
                       "Products introduced in 1995", "American inventions"]:
            self.assertTrue(P.EXAMPLE_BUCKETS.search(bucket), bucket)
        self.assertFalse(P.EXAMPLE_BUCKETS.search("Scorewriters"))
        # 2026-12-30: tech-business-person never saw its main source, because people are filed by nationality first.
        for source in ["American technology company founders", "American chief executives in technology",
                       "British computer scientists", "Japanese video game designers"]:
            self.assertFalse(P.EXAMPLE_BUCKETS.search(source), source)
        for bucket in ["American brands", "British inventions", "Japanese brands"]:
            self.assertTrue(P.EXAMPLE_BUCKETS.search(bucket), bucket)


class Restart(unittest.TestCase):
    """2026-12-02: --from harvest --force on a built draft re-filtered into the Inbox and recall reused the old probe,
    so three reruns reported the same failure. --restart empties a draft; it must refuse to delete a confirmed line."""

    def test_refuses_confirmed_lines(self):
        P = load("pipeline", "scripts/bank/pipeline.py")
        with tempfile.TemporaryDirectory() as d:
            bank = pathlib.Path(d) / "x.md"
            bank.write_text("# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n\n## Off-by-one\n- Mine\n"
                            "- Auto one (auto)\n\n## Bit Flip\n- Pinned\n\n## Inbox\n")
            with mock.patch.object(P, "bank_path", lambda cid: bank), mock.patch.object(P, "RUNS", pathlib.Path(d) / "runs"), \
                    mock.patch.object(P, "MINED", pathlib.Path(d) / "mined"):
                run = P.Run("x")
                run.state["pins"] = {"bitflip": "Pinned", "womm": []}
                run.save()
                with self.assertRaises(P.PipelineError) as e:
                    P.restart("x")
                self.assertIn("Mine", str(e.exception))
                self.assertIn("- Mine", bank.read_text())  # nothing written

    def test_restart_deletes_the_measurements_so_recall_asks_again(self):
        # Review of R6 (2026-12-06): memory.json and probe.json moved to measure/<id>/, which restart did not clear,
        # so a restarted draft reused the failing probe: the very rerun loop restart was written to end.
        P = load("pipeline", "scripts/bank/pipeline.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            bank = root / "x.md"
            bank.write_text("# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n\n## Off-by-one\n- Auto one (auto)\n")
            with mock.patch.object(P, "bank_path", lambda cid: bank), mock.patch.object(P, "RUNS", root / "runs"), \
                    mock.patch.object(P, "MINED", root / "mined"), mock.patch.object(P, "MEASURE", root / "measure"), \
                    mock.patch.object(P.BE, "RUNS", root / "runs"), mock.patch.object(P.BE, "reindex"):
                run = P.Run("x")
                run.save()
                for f in ("memory.json", "probe.json"):
                    P.write_json(run.measure / f, {})
                self.assertEqual(P.restart("x"), ["Auto one (auto)"])
                self.assertFalse((root / "measure" / "x").exists())

    def test_restart_keeps_where_the_inbox_lines_were_found(self):  # the Inbox stays, so its records stay
        P = load("pipeline", "scripts/bank/pipeline.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            bank = root / "x.md"
            bank.write_text("# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n\n## Off-by-one\n- Auto one (auto)\n"
                            "\n## Inbox\n- Kept (suggested: race)\n")
            with mock.patch.object(P, "bank_path", lambda cid: bank), mock.patch.object(P, "RUNS", root / "runs"), \
                    mock.patch.object(P, "MINED", root / "mined"), mock.patch.object(P, "MEASURE", root / "measure"), \
                    mock.patch.object(P.BE, "RUNS", root / "runs"), mock.patch.object(P.BE, "MEASURE", root / "measure"), \
                    mock.patch.object(P.BE, "reindex"):
                run = P.Run("x")
                run.save()
                P.write_json(run.measure / "probe.json", {})
                P.write_json(run.measure / P.BE.EVIDENCE, {"Kept": EV})
                P.restart("x")
                self.assertFalse((run.measure / "probe.json").exists())
                self.assertEqual(json.loads((run.measure / P.BE.EVIDENCE).read_text()), {"Kept": EV})

    def test_bankedit_releases_only_named_picks_with_owner(self):
        BE = load("bankedit", "scripts/bank/bankedit.py")
        before = "# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n\n## Heisenbug\n- A (auto)\n\n## Bit Flip\n- Pinned\n"
        after = "# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n"
        p = pathlib.Path("x.md")
        BE.check(before, after, p, owner=True, released=frozenset({"Pinned"}))  # passes
        with self.assertRaises(BE.BankEditError):
            BE.check(before, after, p, owner=False, released=frozenset({"Pinned"}))
        with self.assertRaises(BE.BankEditError):
            BE.check(before, after, p, owner=True)  # not released: a confirmed line is never deleted


class SourceNamesAwesome(unittest.TestCase):
    """2026-12-02: map-software's plan used src/awesome-geospatial, which was missing from TREES, and the search
    stage crashed. Every awesome-list clone is the same kind of source."""

    def test_any_awesome_tree(self):
        SN = load("source_names", "scripts/bank/source-names.py")
        self.assertEqual(SN.sources_of_heading("src/awesome-geospatial/README.md (registry lines)"), [SN.GITHUB_AWESOME])
        with self.assertRaises(SN.SourceError):
            SN.sources_of_heading("src/not-a-known-tree/README.md (registry lines)")


class WikiList(unittest.TestCase):
    """2026-12-02: sigint-codename, graphics-card and system-on-chip failed head recall on members that live only in
    Wikipedia list pages and tables (ANT catalog items, GPU models, SoC series), which no category holds."""

    PAGE = """Intro text with a [[link]].
{{Infobox thing|name=X|{{nested|y}}}}
== Catalog ==
{| class="wikitable"
! Image !! Name !! Description
|-
| [[File:NSA HOWLERMONKEY.jpg|50px]] || HOWLERMONKEY || An [[Radio frequency|RF]] transceiver.<ref>cite</ref>
|-
| style="text-align:left;" | GeForce<br>8800&nbsp;GTX{{efn|note}} || 2006
|}
=== Helio X Series ===
* NDSS - [[NDSS Symposium|Network and Distributed System Security]]
* [[SIGMOD]]<!-- hidden -->
{{Dark mode invert 2|
<gallery>
File:Petersen1 tiny.svg|[[Petersen graph]]
File:Complete bipartite graph K3,3.svg|[[Complete bipartite graph|utility graph]]
</gallery>
}}
== See also ==
* [[Something unrelated]]
"""

    def test_lines(self):
        HV2 = load("harvest_wl", "scripts/harvest.py")
        with mock.patch.object(HV2, "wikilist_text", lambda t: self.PAGE):
            lines = HV2.wikilist_lines("X")
        for want in ("HOWLERMONKEY", "GeForce 8800 GTX", "Helio X Series", "NDSS - Network and Distributed System Security",
                     "SIGMOD", "Catalog", "Petersen graph", "utility graph"):
            self.assertIn(want, lines)
        self.assertNotIn("Something unrelated", lines)  # See also is not the list
        self.assertFalse(any("hidden" in l or "cite" in l or "efn" in l or "File:" in l for l in lines), lines)

    def test_source_names(self):
        SN = load("source_names", "scripts/bank/source-names.py")
        self.assertEqual(SN.sources_of_heading("Wikipedia page: ANT catalog (list entries)"), [SN.WIKIPEDIA])

    def test_plan_ids_and_check(self):
        self.assertIn("ANT catalog", P.plan_source_ids({"wikilist": ["ANT catalog"]}))
        with self.assertRaises(ValueError):  # a category belongs in wiki
            P.check_plan({"wikilist": ["Category:X"]}, mock.Mock(cid="no-such-category-xyz"))


class HeadRecall(unittest.TestCase):
    """2026-12-02: the gate trusted the probe writer's own depth labels and one fixed 85% bar set on Haiku probes;
    Sonnet probes failed fine banks. The head is now evidence-defined and the bar per writer, failing loudly."""

    def setUp(self):
        self.HR = load("headrecall", "scripts/bank/headrecall.py")

    def test_head_is_by_views_not_labels(self):
        HR = self.HR
        views = {"Big": 50_000, "Mid": 2_000, "Small": 10, "Nowiki": None}
        probe = [{"name": n, "depth": "deep" if n == "Big" else "common"} for n in views]
        with mock.patch.object(HR, "views", lambda x, subject="": views[x["name"]]), mock.patch.object(HR, "MIN_HEAD", 2):
            head, _ = HR.evidence_head(probe)
        self.assertEqual([x["name"] for x in head], ["Big", "Mid"])  # a "deep" label does not hide a famous answer

    def test_small_head_is_topped_up_by_views(self):
        HR = self.HR
        views = {"A": 5_000, "B": 300, "C": 900, "D": None}
        probe = [{"name": n} for n in views]
        with mock.patch.object(HR, "views", lambda x, subject="": views[x["name"]]), mock.patch.object(HR, "MIN_HEAD", 2):
            head, how = HR.evidence_head(probe)
        self.assertEqual([x["name"] for x in head], ["A", "C"])
        self.assertIn("topped up", how)

    def test_views_skip_articles_outside_computing(self):
        """"Tiger" resolved to the animal (114k views) and counted as a famous hash function."""
        HR = self.HR
        arts = {"Tiger": "Tiger", "Tiger (cryptographic hash function)": None, "Tiger (hash function)": "Tiger (hash function)"}
        with mock.patch.object(HR.wikilocal, "resolve", lambda t: arts.get(t)), \
                mock.patch.object(HR.wikilocal, "is_disambiguation", lambda t: False), \
                mock.patch.object(HR, "computing", lambda t: t != "Tiger"), \
                mock.patch.object(HR, "clicks", lambda: {"Tiger": 114_000, "Tiger (hash function)": 287}):
            self.assertEqual(HR.views({"name": "Tiger"}, "cryptographic hash function"), 287)
        with mock.patch.object(HR.wikilocal, "resolve", lambda t: "Tiger" if t == "Tiger" else None), \
                mock.patch.object(HR.wikilocal, "is_disambiguation", lambda t: False), \
                mock.patch.object(HR, "computing", lambda t: False), mock.patch.object(HR, "clicks", lambda: {"Tiger": 114_000}):
            self.assertIsNone(HR.views({"name": "Tiger"}, "cryptographic hash function"))  # no computing article: not head

    def test_bar_fails_loudly_without_calibration(self):
        HR = self.HR
        with tempfile.TemporaryDirectory() as d:
            cal = pathlib.Path(d) / "cal.json"
            with mock.patch.object(HR, "CALIBRATION", cal):
                with self.assertRaises(LookupError):
                    HR.bar_for("model-x")
                cal.write_text(json.dumps({"model-x": {"bar": 0.7, "n": 3}}))
                with self.assertRaises(LookupError):  # too few categories to trust
                    HR.bar_for("model-x")
                cal.write_text(json.dumps({"model-x": {"bar": 0.7, "n": 30}}))
                self.assertEqual(HR.bar_for("model-x"), 0.7)
                with self.assertRaises(LookupError):  # another writer's bar is never borrowed
                    HR.bar_for("model-y")


class BitflipJudge(unittest.TestCase):
    """2026-12-02: Bit Flips had become "very niche, not famous for anything". The judge must name a story for each
    contender, and a passing current pick (the owner's confirmed choice) stays the recommendation."""

    def run_judge(self, reply):
        def fake_call(role, prompt, validate, log=None):
            validate(reply)
            return reply
        with mock.patch.object(P.llm, "call", fake_call):
            return P.bitflip_judge("Name a compiler", "", "mrustc", ["mrustc", "CompCert", "MesCC"], "")

    def test_passing_current_stays_recommended(self):
        good = {"current": {"member": True, "member_why": "a compiler", "verdict": "pass", "kind": "feat", "famous_for": "x", "why": "y"},
                "contenders": [{"name": "mrustc", "member": True, "member_why": "a compiler", "kind": "feat", "famous_for": "bootstraps Rust", "why": "rare"},
                               {"name": "CompCert", "member": True, "member_why": "a compiler", "kind": "feat", "famous_for": "verified", "why": "rare"}],
                "recommended": "mrustc", "tricky": False}
        self.assertEqual(self.run_judge(good)["recommended"], "mrustc")
        with self.assertRaises(ValueError):
            self.run_judge({**good, "recommended": "CompCert"})

    def test_contender_needs_a_story_and_a_real_name(self):
        base = {"current": {"member": True, "member_why": "a compiler", "verdict": "fail", "kind": "none", "famous_for": "", "why": "obscure"}, "recommended": "CompCert",
                "tricky": False}
        with self.assertRaises(ValueError):  # no story
            self.run_judge({**base, "contenders": [{"name": "CompCert", "member": True, "member_why": "c", "kind": "feat", "famous_for": " ", "why": ""},
                                                   {"name": "MesCC", "member": True, "member_why": "c", "kind": "feat", "famous_for": "x", "why": ""}]})
        with self.assertRaises(ValueError):  # not a candidate
            self.run_judge({**base, "contenders": [{"name": "CompCert", "member": True, "member_why": "c", "kind": "feat", "famous_for": "x", "why": ""},
                                                   {"name": "Made Up", "member": True, "member_why": "c", "kind": "feat", "famous_for": "x", "why": ""}]})

    def test_non_member_is_never_the_pick(self):
        """2026-12-05: the judge pinned priority inheritance as lock's Bit Flip; it is a scheduling protocol, not a lock.
        A contender must be a member, and a current pick judged a non-member cannot pass."""
        c = lambda n, m=True: {"name": n, "member": m, "member_why": "kind", "kind": "feat", "famous_for": "x", "why": "rare"}
        good = {"current": {"member": True, "member_why": "a compiler", "verdict": "pass", "kind": "feat", "famous_for": "x", "why": "y"},
                "contenders": [c("mrustc"), c("CompCert")], "recommended": "mrustc", "tricky": False}
        with self.assertRaises(ValueError):  # a non-member contender
            self.run_judge({**good, "contenders": [c("mrustc"), c("CompCert", False)]})
        with self.assertRaises(ValueError):  # membership not stated
            self.run_judge({**good, "contenders": [c("mrustc"), {k: v for k, v in c("CompCert").items() if k != "member"}]})
        with self.assertRaises(ValueError):  # a non-member current pick passing
            self.run_judge({**good, "current": {**good["current"], "member": False}})


class PicksReviewComplete(unittest.TestCase):
    """2026-12-02: drafts that failed head recall still had a pins.json and landed on REVIEW-picks.md, though their
    tiers change when re-sourced. Only a draft whose report finished with no failed gate is ready for picks."""

    def test_failed_gate_is_not_ready(self):
        PR = load("picks_review", "scripts/bank/picks-review.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            st = root / "scripts" / "bank" / "runs" / "x" / "state.json"
            st.parent.mkdir(parents=True)
            with mock.patch.object(PR, "REPO", root):
                self.assertFalse(PR.complete("x"))  # no state at all
                st.write_text(json.dumps({"stages": {"report": {"status": "done"}},
                                          "gates": {"head recall": {"level": "fail"}}}))
                self.assertFalse(PR.complete("x"))
                st.write_text(json.dumps({"stages": {"report": {"status": "done"}}, "gates": {"x": {"level": "warn"}}}))
                self.assertTrue(PR.complete("x"))


class NotThisArticle(unittest.TestCase):
    """scripts/bank/not-this-article.json (owner, 2026-12-04): a namesake's Wikipedia article is never an answer's.
    The malware Mozart was linked to the composer (163,072 readers a month), the Zed licence was found the text
    editor's article by the scorer itself, and WPG's link to Winnipeg came straight back from the links stage."""

    def test_the_scorer_neither_keeps_nor_finds_a_denied_article(self):
        import score as S  # pyright: ignore[reportMissingImports]
        denied = {"x": {"Zed": {"Zed_(text_editor)"}, "Mozart": {"Wolfgang_Amadeus_Mozart"}}}
        links = {"Mozart": "https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart", "Atom": "https://en.wikipedia.org/wiki/Atom_(text_editor)"}
        self.assertEqual(S.Evidence.undenied(links, denied["x"]), {"Atom": links["Atom"]})
        ev = object.__new__(S.Evidence)
        ev.links, ev.prompt_link, ev.denied = {"x": {"Atom": links["Atom"]}}, {}, denied
        banks = {"x": {"prompt": "Name a software license", "tiers": {"Heisenbug": [
            {"name": "Zed", "aliases": []}, {"name": "Atom", "aliases": []}]}}}
        with mock.patch.object(S, "clickstream_totals", lambda titles: {t: 100 for t in titles if "text_editor" in t}), \
                mock.patch.object(S, "clickstream_referrers", lambda titles: {}):
            self.assertEqual(ev.resolve_titles(banks)["x"], {})
            ev.denied = {}
            self.assertEqual(ev.resolve_titles(banks)["x"], {"Zed": ("Zed_(text_editor)", False)})  # what it found before

    def test_the_links_stage_does_not_put_a_denied_article_back(self):
        P = load("pipeline_na", "scripts/bank/pipeline.py")
        bank = {"prompt": "Name an image file format", "tiers": {"Heisenbug": [{"name": "WPG", "aliases": []}]}}
        with mock.patch.object(P.wikilocal, "resolve", lambda n: "Winnipeg" if n == "WPG" else None), \
                mock.patch.object(P.wikilocal, "is_disambiguation", lambda t: False), \
                mock.patch.object(P, "wiki_categories_of", lambda t: ["graphics file formats"]):
            with mock.patch.object(P, "not_articles", lambda: {}):
                self.assertEqual(P.find_articles("image-file-format", bank)[0], {"WPG": "Winnipeg"})
            with mock.patch.object(P, "not_articles", lambda: {"image-file-format": {"WPG": {"Winnipeg"}}}):
                self.assertEqual(P.find_articles("image-file-format", bank)[0], {})

    def test_every_denied_answer_is_in_its_bank(self):
        P = load("pipeline_nb", "scripts/bank/pipeline.py")
        for cid, per in P.not_articles().items():
            b = P.parse_bank(P.bank_path(cid))
            names = {a["name"] for lst in b["tiers"].values() for a in lst}
            self.assertEqual(sorted(set(per) - names), [], f"{cid}: not-this-article.json names answers the bank does not have")


class LinkJudge(unittest.TestCase):
    """link-judge.py: which counted articles are not the answer's own, and putting them on not-this-article.json."""

    def test_verdicts_are_keyed_by_number_cached_per_article_and_asked_again_when_it_changes(self):
        LJ = load("link_judge_t", "scripts/bank/link-judge.py")
        asked = []

        def call(model, text, validate, log):
            asked.append(text)
            return validate({"1": {"verdict": "parent", "about": "the studio"}})

        items = [{"name": "EGO", "aliases": [], "title": "Codemasters"}]
        with tempfile.TemporaryDirectory() as t, mock.patch.object(LJ, "HERE", pathlib.Path(t)), \
                mock.patch.object(LJ.llm, "call", call), mock.patch.object(LJ, "categories_of", lambda title: ["video game companies"]), \
                contextlib.redirect_stdout(io.StringIO()):
            want = {"EGO": {"title": "Codemasters", "verdict": "parent", "about": "the studio"}}
            self.assertEqual(LJ.judge("x", "Name a game engine", items), want)
            self.assertEqual(LJ.judge("x", "Name a game engine", items), want)
            self.assertEqual(len(asked), 1)  # the second time from the cache
            self.assertIn("1 | EGO | - | Codemasters | video game companies", asked[0])
            LJ.judge("x", "Name a game engine", [{"name": "EGO", "aliases": [], "title": "EGO_(game_engine)"}])
            self.assertEqual(len(asked), 2)  # another article: asked again
            with mock.patch.object(LJ.llm, "call", lambda model, text, validate, log: validate({"1": {"verdict": "maybe", "about": "x"}})):
                with self.assertRaisesRegex(ValueError, "verdict"):
                    LJ.judge("x", "Name a game engine", [{"name": "Jade", "aliases": [], "title": "Ubisoft_Montpellier"}])

    def test_a_parent_with_the_answers_own_name_still_counts(self):
        LJ = load("link_judge_s", "scripts/bank/link-judge.py")
        self.assertTrue(LJ.same_name("Go", ["gc"], "Go_(programming_language)"))  # the compiler: people know "Go"
        self.assertTrue(LJ.same_name("SAS Language", ["SAS"], "SAS_(software)"))
        self.assertFalse(LJ.same_name("EGO", ["EGO engine"], "Codemasters"))
        self.assertFalse(LJ.same_name("sshd", [], "OpenSSH"))

    def test_block_lists_the_pair_and_removes_only_that_link(self):
        LJ = load("link_judge_b", "scripts/bank/link-judge.py")
        with tempfile.TemporaryDirectory() as t:
            root = pathlib.Path(t)
            (root / "bank" / "links").mkdir(parents=True)
            links = root / "bank" / "links" / "x.json"
            links.write_text(json.dumps({"prompt": None, "answers": {
                "EGO": "https://en.wikipedia.org/wiki/Codemasters", "Jade": "https://en.wikipedia.org/wiki/Jade_(game_engine)"}}, indent=1) + "\n")
            deny = root / "not-this-article.json"
            deny.write_text("{}\n")
            with mock.patch.object(LJ, "REPO", root), mock.patch.object(LJ.pipeline, "NOT_ARTICLES", deny), \
                    mock.patch.object(LJ.bankedit, "RUNS", root / "runs"):
                removed = LJ.block([("x", "EGO", "Codemasters"), ("x", "Jade", "Ubisoft_Montpellier"), ("x", "EGO", "Codemasters")])
            self.assertEqual(removed, 1)
            self.assertEqual(json.loads(links.read_text())["answers"], {"Jade": "https://en.wikipedia.org/wiki/Jade_(game_engine)"})
            self.assertEqual(json.loads(deny.read_text()), {"x": {"EGO": ["Codemasters"], "Jade": ["Ubisoft_Montpellier"]}})


class NotThisTag(unittest.TestCase):
    """Stack Exchange tags are matched by name, so a tag can be a namesake's (owner, 2026-12-04): the malware Mozart
    held Memory leak on the 80 questions of [mozart], the Mozart/Oz programming system's tag; the top-level domain
    "ls" on the 3,117 of the command's. link-judge.py --tags finds them, not-this-tag.json holds them, score.py obeys."""

    @staticmethod
    def se():
        sys.path.insert(0, str(ROOT / "scripts" / "sources"))
        import common  # pyright: ignore[reportMissingImports]
        se = object.__new__(common.StackExchange)
        se.counts = {"stackoverflow": {"mozart": 80, "oz": 300, "sapcommercecloud": 2228}, "unix": {"mozart": 2}}
        se.names = {"stackoverflow": {"mozart": "mozart", "oz": "oz", "sapcommercecloud": "sap-commerce-cloud"}, "unix": {"mozart": "mozart"}}
        se.syn = {"stackoverflow": {"hybris": "sapcommercecloud"}, "unix": {}}
        return se

    def test_a_denied_tag_counts_for_nothing_and_the_next_one_takes_its_place(self):
        se, sites = self.se(), ["stackoverflow", "unix"]
        self.assertEqual(se.candidates({"mozart", "oz", "nosuch"}, sites), {"stackoverflow": {"mozart": 80, "oz": 300}, "unix": {"mozart": 2}})
        self.assertEqual(se.tags({"mozart", "oz"}, sites), {"stackoverflow": ("oz", 300), "unix": ("mozart", 2)})
        self.assertEqual(se.count({"mozart", "oz"}, sites), (302, {"stackoverflow": 300, "unix": 2}))  # as before
        self.assertEqual(se.tags({"mozart", "oz"}, sites, {"oz"}), {"stackoverflow": ("mozart", 80), "unix": ("mozart", 2)})
        self.assertEqual(se.tags({"mozart"}, sites, {"mozart"}), {})
        self.assertEqual(se.tags({"hybris"}, sites), {"stackoverflow": ("sap-commerce-cloud", 2228)})  # a synonym's target
        self.assertEqual(se.tags({"hybris"}, sites, {"sapcommercecloud"}), {})

    def test_the_scorer_leaves_a_denied_tags_questions_out(self):
        import score as S  # pyright: ignore[reportMissingImports]
        ev = object.__new__(S.Evidence)
        ev.links, ev.found, ev.short_names, ev.dict_words, ev.families, ev.repo_of, ev.repos, ev.clicks = {}, {}, {}, set(), {}, {}, {}, {}
        ev.se, ev.denied_tags = self.se(), {}
        ev.mentions, ev.denied_phrases, ev.judged_phrases = {}, {}, {}
        a = {"name": "Mozart", "aliases": []}
        with mock.patch.object(S, "SE_SITES", ["stackoverflow", "unix"]):
            e = ev.of("malware-family", "Name a malware family", a)
            self.assertEqual((e["se"], e["tags"]), (82, {"stackoverflow": ("mozart", 80), "unix": ("mozart", 2)}))
            ev.denied_tags = {"malware-family": {"Mozart": {"mozart"}}}
            self.assertEqual(ev.of("malware-family", "Name a malware family", a)["se"], 0)
            self.assertEqual(ev.of("programming-language", "Name a programming language", a)["se"], 82)  # that category's own

    def test_every_denied_answer_is_in_its_bank(self):
        import score as S  # pyright: ignore[reportMissingImports]
        for cid, per in S.not_tags().items():
            b = P.parse_bank(P.bank_path(cid))
            names = {a["name"] for lst in b["tiers"].values() for a in lst}
            self.assertEqual(sorted(set(per) - names), [], f"{cid}: not-this-tag.json names answers the bank does not have")

    def test_only_tier_holding_answers_are_judged_one_item_a_tag(self):
        LJ = load("link_judge_ti", "scripts/bank/link-judge.py")
        ev = mock.Mock()
        ev.se, ev.se_keys = self.se(), lambda cid, names: {n.lower() for n in names}
        blank = {"clicks": 0, "bare": False, "families": 0, "stars": 0, "people": 0}
        rows = [{"name": "Mozart", "aliases": ["Oz"], "fam": 0.5, "base": "leak", "ev": {**blank, "se": 382}},      # leak on questions alone
                {"name": "Hybris", "aliases": [], "fam": 0.5, "base": "leak", "ev": {**blank, "se": 2228, "clicks": 9000}},  # the article holds it
                {"name": "Zeus", "aliases": [], "fam": 0.5, "base": "heisenbug", "ev": {**blank, "se": 0}},
                # one of its category's top two: Off-by-one whatever its evidence, so its tags hold nothing
                {"name": "Oz", "aliases": [], "fam": 1.0, "base": "off-by-one", "ev": {**blank, "se": 300}}]
        with mock.patch.object(LJ.S, "SE_SITES", ["stackoverflow", "unix"]):
            items = LJ.tag_items(ev, "malware-family", rows)
        self.assertEqual([(it["key"], it["sites"]) for it in items],
                         [("Mozart\tmozart", {"stackoverflow": 80, "unix": 2}), ("Mozart\toz", {"stackoverflow": 300})])

    def test_tag_verdicts_are_cached_by_answer_and_tag_and_block_tags_lists_them(self):
        LJ = load("link_judge_tj", "scripts/bank/link-judge.py")
        asked = []

        def call(model, text, validate, log):
            asked.append(text)
            if len(asked) == 1:
                with self.assertRaisesRegex(ValueError, "answer"):  # what the answer is comes first: the verdict compares
                    validate({"1": {"verdict": "namesake", "about": "x"}, "2": {"verdict": "own", "about": "x"}})
            return validate({"1": {"answer": "the Mozart virus", "verdict": "namesake", "about": "Mozart/Oz programming system"},
                             "2": {"answer": "the Mozart virus", "verdict": "own", "about": "x"}})

        items = [{"name": "Mozart", "aliases": [], "title": "mozart", "key": "Mozart\tmozart", "context": "stackoverflow 80 | Mozart is an Oz implementation"},
                 {"name": "Mozart", "aliases": [], "title": "oz", "key": "Mozart\toz", "context": "stackoverflow 300 | (the tag has no description)"}]
        with tempfile.TemporaryDirectory() as t, mock.patch.object(LJ, "HERE", pathlib.Path(t)), \
                mock.patch.object(LJ.llm, "call", call), contextlib.redirect_stdout(io.StringIO()):
            got = LJ.judge("x", "Name a malware family", items, tags=True)
            self.assertEqual(got["Mozart\tmozart"], {"title": "mozart", "verdict": "namesake", "about": "Mozart/Oz programming system",
                                                    "answer": "the Mozart virus"})
            self.assertEqual(LJ.judge("x", "Name a malware family", items, tags=True), got)
            self.assertEqual(len(asked), 1)
            self.assertIn("1 | Mozart | - | mozart | stackoverflow 80 | Mozart is an Oz implementation", asked[0])
            self.assertIn("Stack Exchange tag", asked[0])
            self.assertTrue((pathlib.Path(t) / "measure" / "x" / "tag-judge.json").exists())  # not the articles' cache
            deny = pathlib.Path(t) / "not-this-tag.json"
            deny.write_text('{"x": {"Mozart": ["mozart"]}}\n')
            with mock.patch.object(LJ.S, "NOT_TAGS", deny):
                LJ.block_tags([("x", "Mozart", "mozart"), ("x", "Mozart", "oz"), ("y", "ls", "ls")])
            self.assertEqual(json.loads(deny.read_text()), {"x": {"Mozart": ["mozart", "oz"]}, "y": {"ls": ["ls"]}})

    def test_tag_descriptions_are_asked_twenty_at_a_time_once_and_none_is_remembered(self):
        LJ = load("link_judge_te", "scripts/bank/link-judge.py")
        calls = []

        def ask(self, site, tags):
            calls.append((site, len(tags)))
            return {"items": [{"tag_name": t, "excerpt": f"about  {t} &amp; co"} for t in tags if t != "t07"]}

        with tempfile.TemporaryDirectory() as t, mock.patch.object(LJ, "EXCERPTS", pathlib.Path(t) / "d" / "e.json"), \
                mock.patch.object(LJ.Excerpts, "ask", ask), contextlib.redirect_stdout(io.StringIO()):
            ex = LJ.Excerpts()
            ex.fetch({"unix": {f"t{i:02}" for i in range(45)}})
            self.assertEqual(calls, [("unix", 20), ("unix", 20), ("unix", 5)])
            self.assertEqual((ex.of("unix", "t01"), ex.of("unix", "t07")), ("about t01 & co", ""))
            LJ.Excerpts().fetch({"unix": {"t01", "t07"}})  # both remembered, the one with no description too
            self.assertEqual(len(calls), 3)


class Recency(unittest.TestCase):
    """recency.py's rule (owner, 2026-12-03) and score.py's one-tier lift. The counts are real ones from the pilot."""

    TIDE = {"wiki": 0.61, "hn": 0.84}

    def row(self, series, wiki0=0, wiki=0, bare=False, who=None):
        """`who`: per query, the different people who wrote it (before, in the first 12 months since, in the last 12,
        since), as recency.py's second fetch finds them; a query without it has not been fetched yet."""
        RC = load("recency_t", "scripts/bank/recency.py")
        people = {q: {w: {"mentions": 0, "people": n, "threads": n, "top": 1} for w, n in zip(("prev", "y1", "y2", "now"), ns)}
                  for q, ns in (who or {}).items()}
        r = {"series": [{"q": q, "bare": " + " not in q, "prev": a, "now": z, "y2": y2, "who": people.get(q)}
                        for q, a, z, y2 in series],
             "title": "Article", "bare": bare, "wiki0": wiki0, "wiki": wiki}
        RC.rise(r, self.TIDE)
        return r

    def test_former_titles_reads_the_redirect_table_once(self):
        """One pass per 500 titles took a minute each, about an hour a run (2026-12-24)."""
        import sqlite3
        RC = load("recency_former", "scripts/bank/recency.py")
        db = sqlite3.connect(":memory:")
        db.executescript("CREATE TABLE page(id INTEGER PRIMARY KEY, ns INTEGER, title TEXT, redirect INTEGER);"
                         "CREATE TABLE redirect(src INTEGER PRIMARY KEY, title TEXT);")
        db.executemany("INSERT INTO page VALUES (?, ?, ?, 1)", [(i, 0, f"Old_{i}") for i in range(1200)] + [(5000, 1, "Talk_old")])
        db.executemany("INSERT INTO redirect VALUES (?, ?)", [(i, f"New_{i}") for i in range(1200)] + [(5000, "New_1")])
        ran: list[str] = []
        db.set_trace_callback(ran.append)
        with mock.patch.object(RC.wikilocal, "db", lambda: db):
            got = RC.former_titles({f"New_{i}" for i in range(1100)})
            again = RC.former_titles({"New_7"})  # the last call's titles are gone
        self.assertEqual(got, {f"Old_{i}": f"New_{i}" for i in range(1100)})
        self.assertEqual(again, {"Old_7": "New_7"})
        self.assertEqual(sum("FROM redirect" in q for q in ran), 2)

    def test_a_bare_phrase_rise_on_hacker_news_is_enough(self):
        series = [("402 payment required", 40, 65, 43), ("http 402", 23, 93, 73)]  # x402: a burst on one query
        r = self.row(series, who={"http 402": (17, 19, 59, 77)})
        self.assertEqual(r["rise"], "solo")
        self.assertIn('"http 402": 23', r["signals"])
        self.assertIn("by 17 people before and 77 since", r["signals"])
        r = self.row(series)  # before the second fetch nothing is confirmed, and the query is asked for
        self.assertIsNone(r["rise"])
        self.assertEqual([s["q"] for s in r["ask"]], ["http 402"])

    def test_mentions_from_a_few_accounts_are_not_a_rise(self):
        # "exasol": 69 mentions since, 28 of them from three accounts (one the vendor's). 23 people is not 50.
        r = self.row([("exasol", 1, 69, 41)], who={"exasol": (1, 14, 15, 23)})
        self.assertIsNone(r["rise"])
        self.assertIn("under 50 people", r["near"])
        # "icewm": 40 of its 105 mentions were one thread; its people went 39 -> 67, neither 3x nor a burst.
        r = self.row([("icewm", 64, 105, 81)], who={"icewm": (39, 20, 53, 67)})
        self.assertIsNone(r["rise"])

    def test_a_new_name_for_a_known_thing_is_not_a_rise(self):
        # Minetest became Luanti in 2024-10: the new name's counts rose from nothing, the thing's did not.
        who = {"luanti": (14, 38, 56, 89)}
        r = self.row([("luanti", 15, 127, 65), ("minetest", 138, 75, 31)], who=who)
        self.assertIsNone(r["rise"])
        self.assertEqual(r["ask"], [])
        self.assertIn('"minetest" had 138 before and 75 since', r["near"])
        self.assertEqual(self.row([("luanti", 15, 127, 65)], who=who)["rise"], "solo")  # what it was without the old name
        # Coq became Rocq in 2025; "coq" is too short to search alone, so the old name is a context query.
        r = self.row([("rocq", 16, 318, 227), ("coq + proof", 263, 175, 80)], who={"rocq": (16, 60, 150, 210)})
        self.assertIsNone(r["rise"])
        self.assertIn('"coq + proof" had 263 before', r["near"])
        # Another form that did not fall takes nothing back: "rich sutton" stayed at 41 -> 43 while "richard sutton" rose.
        r = self.row([("richard sutton", 10, 75, 39), ("rich sutton", 41, 43, 20)], who={"richard sutton": (10, 35, 35, 67)})
        self.assertEqual(r["rise"], "solo")

    def test_symbols_the_search_drops_cannot_carry_a_query(self):
        # "all(*)" was searched as "all": 82,828 -> 151,883 "mentions" lifted ALL(*) parsing a tier.
        RC = load("recency_u", "scripts/bank/recency.py")
        words = {"all", "code", "blocks", "parsing", "parser", "box", "last", "exam"}
        for bad in ("all(*)", "all(*) parsing", "ll(*)", "code::blocks", "s&box", "#p", "c=p", "402"):
            self.assertIsNotNone(RC.unusable(bad, words), bad)
        for fine in ("lr(1) parser", "c++", "ml-dsa", "humanity's last exam", "xterm.js", "gitlab ci/cd", "http 402"):
            self.assertIsNone(RC.unusable(fine, words), fine)

    def test_counts_of_different_queries_are_never_mixed(self):
        # The second pass took each window's best query: 5 before (one query) against 100 since (another) was a "rise".
        r = self.row([("old name", 5, 5, None), ("new name", 100, 100, 50)])
        self.assertIsNone(r["rise"])
        self.assertIsNone(r["near"])

    def test_a_context_query_never_confirms_alone(self):
        r = self.row([("bolt + browser", 28, 58, 27)], wiki0=333, wiki=278)  # bolt.new, not the browser
        self.assertIsNone(r["rise"])
        self.assertIn("a context query", r["near"])
        # With Wikipedia agreeing it does (its counts are fetched a second time first, like every rise's).
        r = self.row([("kimi + moonshot", 2, 402, 316)], wiki0=0, wiki=26098, who={"kimi + moonshot": (2, 60, 200, 250)})
        self.assertEqual(r["rise"], "both")

    def test_a_new_article_about_an_old_thing_is_not_a_rise(self):
        r = self.row([("userbenchmark", 51, 15, None)], wiki0=0, wiki=628)  # the article was written in 2025
        self.assertIsNone(r["rise"])
        self.assertIn("Hacker News does not agree", r["near"])

    def test_under_three_times_without_a_burst_is_one_signal_only(self):
        r = self.row([("peter naur", 29, 85, 48)], wiki0=799, wiki=874)
        self.assertIsNone(r["rise"])
        self.assertIsNotNone(r["near"])

    def test_a_shrinking_source_never_makes_flat_counts_a_rise(self):
        r = self.row([("falkon", 60, 60, 30)], wiki0=2522, wiki=2600)  # Wikipedia fell x0.61 as a whole; flat is flat
        self.assertIsNone(r["rise"])
        self.assertIsNone(r["near"])

    def scored(self, recency, measured="2026-12-01"):
        import score as S  # pyright: ignore[reportMissingImports]
        bank = {"prompt": "Name a test thing", "tiers": {"Heisenbug": [
            {"name": n, "aliases": [], "auto": True} for n in ("Obvious", "Risen", "Quiet", "Known")]}}
        fam = {"Obvious": 5.0, "Risen": 0.5, "Quiet": 0.5, "Known": 3.0}
        ev = mock.Mock()
        ev.of.return_value = {"clicks": 0, "wiki": None, "bare": False, "se": 0, "families": 0, "stars": 0, "repo": None, "people": 0}
        with tempfile.TemporaryDirectory() as t, mock.patch.object(S, "REPO", pathlib.Path(t)), \
                mock.patch.object(S.pipeline, "parse_bank", return_value=bank), mock.patch.object(S.pipeline, "bank_path"), \
                mock.patch.object(S.F, "jev", return_value={n: {"score": f, "confidence": 0.9} for n, f in fam.items()}):
            rdir = pathlib.Path(t) / "scripts" / "bank" / "measure" / "x"
            rdir.mkdir(parents=True)
            (rdir / "recency.json").write_text(json.dumps({"measured": measured, "rises": {
                "Risen": {"how": "solo", "signals": "hn: 23 -> 93"}, "Known": {"how": "solo", "signals": "hn: 1 -> 99"}}}))
            real, today = S.rises, S.datetime.date(2026, 12, 3)
            with mock.patch.object(S, "rises", lambda cid, strict: real(cid, strict, today)):
                return {a["name"]: a for a in S.score("x", ev, recency=recency)}

    def test_the_lift_is_one_tier_tail_only_and_off_by_default(self):
        off, on = self.scored(False), self.scored(True)
        self.assertEqual([off[n]["tier"] for n in ("Risen", "Quiet", "Known")], ["heisenbug", "heisenbug", "npe"])
        self.assertEqual(off["Risen"]["rise"], "hn: 23 -> 93")  # listed in the report, not acted on
        self.assertEqual([on[n]["tier"] for n in ("Risen", "Quiet", "Known")], ["race", "heisenbug", "npe"])
        self.assertEqual(on["Risen"]["base"], "heisenbug")
        self.assertIsNone(on["Known"]["rise"])  # the head is the decision model's call

    def test_an_old_measurement_stops_a_recency_run(self):
        with self.assertRaises(SystemExit):
            self.scored(True, measured="2026-01-01")
        self.assertIsNone(self.scored(False, measured="2026-01-01")["Risen"]["rise"])  # without the flag: left out

    def test_one_unusable_query_does_not_fail_the_batch(self):
        # Sonnet wrote "mk + plan9" for a two-character name twice running, and the whole 44-category run stopped.
        RC = load("recency_q", "scripts/bank/recency.py")
        reply = {"_context": "build", "1": ["mk + plan9", "MK FILE"], "2": ["gnu make"]}
        answers = [{"name": "mk", "aliases": []}, {"name": "GNU Make", "aliases": ["gmake"]}]
        with tempfile.TemporaryDirectory() as t, mock.patch.object(RC, "HERE", pathlib.Path(t)), \
                mock.patch.object(RC.llm, "call", lambda model, text, validate, log: validate(reply)), \
                contextlib.redirect_stdout(io.StringIO()) as out:
            qs = RC.queries_for("x", {"prompt": "Name a build tool", "accepts": ""}, answers, set())
        self.assertEqual(qs, {"mk": [], "GNU Make": [("gnu make", None)]})  # mk is left for the report's "no query" list
        self.assertIn("dropped 2 unusable queries", out.getvalue())

    def queries(self, reply, answers, cached=None):
        RC = load("recency_q2", "scripts/bank/recency.py")
        with tempfile.TemporaryDirectory() as t, mock.patch.object(RC, "HERE", pathlib.Path(t)), \
                mock.patch.object(RC.llm, "call", lambda model, text, validate, log: validate(reply)), \
                contextlib.redirect_stdout(io.StringIO()) as out:
            if cached is not None:
                (pathlib.Path(t) / "measure" / "x").mkdir(parents=True)
                (pathlib.Path(t) / "measure" / "x" / "evidence-queries.json").write_text(json.dumps(cached))
            return RC.queries_for("x", {"prompt": "Name a thing", "accepts": ""}, [{"name": n, "aliases": []} for n in answers],
                                  {"all"}), out.getvalue()

    def test_quoted_queries_are_read_and_a_reply_that_loses_most_answers_is_asked_again(self):
        # Sonnet quoted all 118 queries of string-matching-algorithm; each was dropped and 57 of 57 answers went unmeasured.
        qs, _ = self.queries({"_context": "matching", "1": ['"set horspool"'], "2": ['"raita" + matching']},
                             ["Set Horspool", "Raita"])
        self.assertEqual(qs, {"Set Horspool": [("set horspool", None)], "Raita": [("raita", "matching")]})
        with self.assertRaisesRegex(ValueError, "2 of 3 answers lost every query"):  # llm.call asks again on this
            self.queries({"_context": "class", "1": ["a + class"], "2": ["b + class"], "3": ["cee class"]}, ["A", "B", "Cee"])

    def test_the_reply_is_keyed_by_number_not_by_a_name_the_writer_has_to_copy(self):
        # ".QL" came back as "QL" and ".ninja" behind a zero-width space, on every retry: three whole-bank runs ended there.
        qs, _ = self.queries({"_context": "build", "1": ["ninja build file", "build.ninja"]}, [".ninja"])
        self.assertEqual(qs, {".ninja": [("ninja build file", None), ("build.ninja", None)]})

    def test_a_cached_query_meets_todays_rules(self):
        qs, out = self.queries({}, ["ALL(*) parsing"], cached={"ALL(*) parsing": [["all(*)", None], ["antlr4 adaptive ll", None]]})
        self.assertEqual(qs, {"ALL(*) parsing": [("antlr4 adaptive ll", None)]})
        self.assertIn("removed 1 cached queries", out)

    def test_a_passing_network_failure_is_asked_again(self):
        # The machine slept during the whole-bank run; the read that was open at each wake-up timed out and ended it.
        RC = load("recency_n", "scripts/bank/recency.py")
        replies = [TimeoutError("The read operation timed out"), io.BytesIO(b'{"nbHits": 7, "hits": []}')]

        def urlopen(req, timeout):
            r = replies.pop(0)
            if isinstance(r, Exception):
                raise r
            return r

        with mock.patch.object(RC, "HN_CACHE", pathlib.Path("/nonexistent/c")), mock.patch.object(RC, "HN_PEOPLE", pathlib.Path("/nonexistent/p")), \
                mock.patch.object(RC.urllib.request, "urlopen", urlopen), mock.patch.object(RC.time, "sleep") as sleep:
            hn = RC.HackerNews()
            self.assertEqual(hn.ask(("ghostty", None), 0, 10)["nbHits"], 7)
            sleep.assert_called_with(RC.HN_RETRY_WAIT)
            replies.extend([TimeoutError("still down")] * RC.HN_TRIES)
            with self.assertRaises(TimeoutError):  # a failure that stays is not swallowed
                hn.ask(("ghostty", None), 0, 10)

    def test_the_lift_never_reaches_off_by_one(self):
        import score as S  # pyright: ignore[reportMissingImports]
        self.assertEqual(S.RECENCY_LIFT, {"heisenbug": "race", "race": "leak", "leak": "npe"})


class HnArchive(unittest.TestCase):
    """hn-archive.py (2026-12-05): a local copy of Hacker News for recency counts. The server reports an error that
    strikes mid-answer inside the body, so a file is kept only when its lines are what the server itself counts; and
    a count must mean what the search service's meant: whole words in order, a context word as the start of a word."""

    def setUp(self):
        self.HN = load("hn_archive_t", "scripts/bank/hn-archive.py")

    def body(self, *lines: str) -> bytes:
        import gzip
        return gzip.compress("\n".join(lines).encode())

    def test_a_short_broken_or_disordered_file_is_refused(self):
        ok = self.body('{"id": 10}', '{"id": 11}')
        self.HN.checked(ok, 10, 20, 2)
        with self.assertRaisesRegex(RuntimeError, "the server counts 3"):
            self.HN.checked(ok, 10, 20, 3)
        with self.assertRaisesRegex(RuntimeError, "not JSON"):  # the server's error text in place of a row
            self.HN.checked(self.body('{"id": 10}', "Code: 159. DB::Exception: Timeout exceeded"), 10, 20, 2)
        with self.assertRaisesRegex(RuntimeError, "out of order or out of range"):
            self.HN.checked(self.body('{"id": 11}', '{"id": 10}'), 10, 20, 2)
        with self.assertRaisesRegex(RuntimeError, "out of order or out of range"):
            self.HN.checked(self.body('{"id": 10}', '{"id": 20}'), 10, 20, 2)

    def test_phrases_are_whole_words_in_order_and_a_context_word_starts_a_word(self):
        import sqlite3
        db = sqlite3.connect(":memory:")
        self.HN.schema(db)
        post = {"parent": 0, "title": "", "url": "", "deleted": 0, "dead": 0}
        n = self.HN.add(db, [
            {**post, "id": 1, "time": 10, "by": "ann", "title": "Ghostty 1.0", "url": "https://ghostty.org/", "text": ""},
            {**post, "id": 2, "time": 11, "by": "bob", "parent": 1,
             "text": 'From foot to <i>Ghostty</i>: both terminals do. HTTP&#x2F;402, <a href="https:&#x2F;&#x2F;x402.org" rel="nofollow">x4...</a>, C++, nimble'},
            {**post, "id": 3, "time": 12, "by": "cat", "parent": 1, "text": "ghostty", "dead": 1},
            {**post, "id": 4, "time": 13, "by": "dee", "parent": 1, "text": "ghostty", "deleted": 1}])
        self.assertEqual(n, 2)  # dead and deleted posts are not indexed
        ids = lambda phrase, context=None: [m[2] for m in self.HN.mentions(db, (phrase, context))]  # noqa: E731
        self.assertEqual(ids("ghostty"), [1, 2])       # title, link and text, any case, tags dropped
        self.assertEqual(ids("http 402"), [2])         # entities decoded: "HTTP/402" is the words http, 402
        self.assertEqual(ids("x402"), [2])             # a link's address counts, as it does in the search service
        self.assertEqual(ids("c++"), [2])
        self.assertEqual(ids("c"), [])                 # + and # are part of a word: "c" is not "c++"
        self.assertEqual(ids("ghost"), [])             # a phrase is whole words
        self.assertEqual(ids("foot", "termin"), [2])    # the context word may be the start of a word
        self.assertEqual(ids("ghostty", "terminals"), [2])
        self.assertEqual(ids("c++", "terminals"), [2])
        self.assertEqual(ids("nimble", "nim"), [])      # but not the start of the phrase's own word: the service
        self.assertEqual(ids("foot", "kernel"), [])     # counted "nimble" + nim 56, where 637 posts say "nimble"
        self.assertEqual(self.HN.match(("foot", "terminals")), '"foot" AND "terminal" *')  # a plural as its singular
        self.assertEqual(self.HN.match(("mars", "aes")), '"mars" AND "aes" *')            # "aes" is no plural
        self.assertEqual(ids("ghostty 1"), [1])
        self.assertEqual(ids("1 0 https"), [])         # a phrase never runs from the title into the link
        self.assertEqual(self.HN.mentions(db, ("bob", None)), [(11, "bob", 2, 1)])  # the author is searched too

    def test_possessives_dots_and_underscores_as_the_search_service_takes_them(self):
        """Asked of the service itself (2026-12-05): "google.com" 14,886 mentions and "google com" 4; "vm.swappiness"
        21 and "vm swappiness" 0; ".sucks" 428 and "sucks" 16,765; "amdahl law"
        266 where a plain split of "Amdahl's" found 2; "i²c" and "i2c" 449 each."""
        import sqlite3
        db = sqlite3.connect(":memory:")
        self.HN.schema(db)
        post = {"parent": 0, "title": "", "url": "", "text": "", "by": "ann", "time": 1, "deleted": 0, "dead": 0}
        self.HN.add(db, [
            {**post, "id": 1, "text": "Amdahl&#x27;s law, again. Humanity’s Last Exam is out. Cap'n Proto: don't flex"},
            {**post, "id": 2, "text": "a pure css solution, no email. message me about the I²C bus"},
            {**post, "id": 3, "text": "I use pure.css and email.message with Node.js; see the .comment section."},
            {**post, "id": 4, "text": "No comment. Section 3 sets vm_swappiness with async_io, state of the art .NET"},
            {**post, "id": 5, "title": "Next.js 16", "url": "https://docs.google.com/blog/next-16"}])
        ids = lambda phrase, context=None: [m[2] for m in self.HN.mentions(db, (phrase, context))]  # noqa: E731
        self.assertEqual(ids("amdahl law"), [1])
        self.assertEqual(ids("amdahl's law"), [1])
        self.assertEqual(ids("amdahls law"), [1])        # the service counts all three alike
        self.assertEqual(ids("humanity's last exam"), [1])
        self.assertEqual(ids("capn proto"), [1])         # an apostrophe inside a word joins it
        self.assertEqual(ids("t flex"), [])              # so "don't flex" is not "t flex"
        self.assertEqual(ids("exam is"), [1])
        self.assertEqual(ids("law again"), [1])
        self.assertEqual(ids("pure css"), [2])           # the words are not the name
        self.assertEqual(ids("pure.css"), [3])           # and the name is not the words
        self.assertEqual(ids("email.message"), [3])      # not "email. message me"
        self.assertEqual(ids(".comment", "section"), [3])  # not "No comment. Section 3"
        self.assertEqual(ids("comment", "section"), [3, 4])
        self.assertEqual(ids("node.js"), [3])
        self.assertEqual(ids("node js"), [])
        self.assertEqual(ids("node"), [3])               # the parts of a dotted name are still words
        self.assertEqual(ids("art net"), [])             # "art .NET" is not "art net"
        self.assertEqual(ids(".net"), [4])
        self.assertEqual(ids("vm_swappiness"), [4])      # an underscore inside a name is part of it (unlike the
        self.assertEqual(ids("vm swappiness"), [])       # service: the crate async_io is not the words "async io")
        self.assertEqual(ids("async io"), [])
        self.assertEqual(ids("swappiness"), [4])         # the parts are still words
        self.assertEqual(ids("the-art"), [4])            # a hyphen is a break like a space
        self.assertEqual(ids("i2c", "bus"), [2])         # compatibility forms fold: ² is 2
        self.assertEqual(ids("i²c"), [2])
        self.assertEqual(ids("next.js 16"), [5])
        self.assertEqual(ids("google.com"), [5])         # found inside docs.google.com
        self.assertEqual(ids("docs.google.com"), [5])
        self.assertEqual(ids("google com"), [])
        self.assertEqual(ids("16 https"), [])            # a phrase never runs from the title into the link

    def test_recency_counts_windows_people_and_threads_from_the_local_copy(self):
        """recency.py asks the local copy by default (owner, 2026-12-05). A count is the posts of a window; the
        people test counts authors, and a story with its comments is one thread."""
        import sqlite3
        RC = load("recency_local", "scripts/bank/recency.py")
        db = sqlite3.connect(":memory:")
        self.HN.schema(db)
        before, since, late = RC.ts("2023-06-01"), RC.ts("2025-01-10"), RC.ts("2026-03-01")
        post = {"title": "", "url": "", "deleted": 0, "dead": 0}
        self.HN.add(db, [
            {**post, "id": 1, "time": before, "by": "ann", "parent": 0, "title": "Ghostty announced", "text": ""},
            {**post, "id": 2, "time": since, "by": "bob", "parent": 0, "title": "Ghostty 1.0", "text": ""},
            {**post, "id": 3, "time": since + 60, "by": "cat", "parent": 2, "text": "ghostty is fast"},
            {**post, "id": 4, "time": since + 90, "by": "bob", "parent": 3, "text": "ghostty, yes"},
            {**post, "id": 5, "time": late, "by": "dee", "parent": 0, "text": "", "title": "Show HN: a ghostty theme"},
            {**post, "id": 6, "time": RC.ts(RC.NOW) + 5, "by": "eve", "parent": 0, "text": "ghostty, after the window"}])
        db.execute("CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
        meta = {"since": "2022-10-01", "built": "2026-12-05", "newest": str(RC.ts(RC.NOW) + 5)}
        db.executemany("INSERT INTO meta VALUES (?, ?)", meta.items())
        hn = RC.LocalHackerNews(db)
        q = ("ghostty", None)
        with mock.patch.object(RC, "job_status"), contextlib.redirect_stdout(io.StringIO()):
            hn.fill({q})
        s = hn.series(q)
        self.assertEqual((s["prev"], s["now"], s["y2"]), (1, 4, None))  # under BURST_ASK the last 12 months are not read
        self.assertEqual(hn.get(q, "y2"), 1)
        hn.confirm([q])
        who = hn.series(q)["who"]
        self.assertEqual((who["now"]["mentions"], who["now"]["people"], who["now"]["threads"], who["now"]["top"]), (4, 3, 2, 3))
        self.assertEqual(who["prev"]["people"], 1)
        with self.assertRaises(AssertionError):
            hn.ask(q, 0, 1)  # never the network
        db.execute("UPDATE meta SET value = ? WHERE key = 'newest'", (str(RC.ts("2026-08-23")),))
        with self.assertRaisesRegex(Exception, "ends before 2026-12-01"):  # a copy that stops early would read as a fall
            RC.LocalHackerNews(db)



class Mentions(unittest.TestCase):
    """Hacker News people as a kind of evidence (owner, 2026-12-05): score.py's MENTIONS, recency.py's
    hn-mentions.json, link-judge.py --phrases."""

    BLANK = {"clicks": 0, "bare": False, "se": 0, "families": 0, "stars": 0}

    def test_people_make_evidence_some_or_strong_and_never_a_lift(self):
        import score as S  # pyright: ignore[reportMissingImports]
        level = lambda **e: S.evidence_level({**self.BLANK, "people": 0, **e})  # noqa: E731
        self.assertEqual([level(people=n) for n in (17, 18, 98, 99, 50000)], ["none", "some", "some", "strong", "strong"])
        self.assertEqual(level(clicks=1500, people=99), "strong")  # some by readers, strong by people
        self.assertEqual(level(clicks=1500, people=18), "some")
        self.assertEqual(level(clicks=30000, people=0), "lift")    # what was a lift stays one
        self.assertEqual(S.tier_for(0.5, level(people=50000)), "leak")  # and people never reach the head

    def evidence(self):
        import score as S  # pyright: ignore[reportMissingImports]
        ev = object.__new__(S.Evidence)
        ev.dict_words = {"my", "domain", "type", "confusion", "that", "depends"}
        ev.dict_words |= {"load", "shedding", "git", "repo"}
        ev.mentions = {"x": {"Dillo": ["dillo", 151], "my": ["my domain", 722], "Type confusion": ["type confusion", 87],
                             "ASML": ["asml", 1237], "AVX10": ["avx10", 38], "load shedding": ["load shedding", 138],
                             "repo": ["git repo", 1420]}}
        ev.denied_phrases = {"x": {"ASML": {"asml"}}}
        ev.judged_phrases = {"x": {"Type confusion": ("type confusion", "own"), "load shedding": ("load shedding", "parent"),
                                   "repo": ("git repo", "parent")}}
        return S, ev

    def test_a_phrase_counts_unless_denied_and_everyday_words_only_once_judged_own(self):
        S, ev = self.evidence()
        self.assertEqual(ev.said("x", "Dillo"), ("dillo", 151, True))
        self.assertEqual(ev.said("x", "AVX10"), ("avx10", 38, True))               # a digit: no everyday phrase
        self.assertEqual(ev.said("x", "my"), ("my domain", 722, False))            # everyday words, never judged
        self.assertEqual(ev.said("x", "Type confusion"), ("type confusion", 87, True))  # everyday words, judged own
        self.assertEqual(ev.said("x", "ASML"), ("asml", 1237, False))              # on not-this-phrase.json
        self.assertEqual(ev.said("x", "Nobody"), (None, 0, False))
        self.assertEqual(ev.said("y", "Dillo"), (None, 0, False))                  # a category never measured
        ev.judged_phrases["x"]["my"] = ("the .my domain", "own")                   # judged own under another phrase
        self.assertFalse(ev.said("x", "my")[2])
        self.assertTrue(ev.said("x", "load shedding")[2])                          # a parent's, and the entry's name
        self.assertFalse(ev.said("x", "repo")[2])                                  # a parent's under another name,
        self.assertFalse(S.passes("parent", "git repo", "repo"))                   # even one the game accepts
        self.assertTrue(S.passes("parent", "Pi-KVM", "pikvm"))
        self.assertFalse(S.passes("namesake", "asml", "ASML"))
        self.assertTrue(S.everyday("that-depends", ev.dict_words))
        self.assertFalse(S.everyday("dillo", ev.dict_words))

    def test_every_denied_phrases_answer_is_in_its_bank(self):
        import score as S  # pyright: ignore[reportMissingImports]
        for cid, per in S.not_phrases().items():
            b = P.parse_bank(P.bank_path(cid))
            names = {a["name"] for lst in b["tiers"].values() for a in lst}
            self.assertEqual(sorted(set(per) - names), [], f"{cid}: not-this-phrase.json names answers the bank does not have")

    def test_only_phrases_that_would_hold_a_tier_are_judged(self):
        LJ = load("link_judge_ph", "scripts/bank/link-judge.py")
        row = lambda name, base, phrase, said, people, **e: {  # noqa: E731
            "name": name, "aliases": [], "fam": 0.5, "base": base, "ev": {**self.BLANK, "phrase": phrase, "said": said, "people": people, **e}}
        rows = [row("Dillo", "leak", "dillo", 151, 151),                       # counted, holds Memory leak
                row("my", "heisenbug", "my domain", 722, 0),                   # not counted yet, would hold one
                row("Quiet", "heisenbug", "quiet", 17, 17),                    # under the bar
                row("Read", "leak", "widely read", 40, 40, clicks=9000),       # its article holds the tier anyway
                row("None", "heisenbug", None, 0, 0)]
        self.assertEqual([(it["name"], it["title"], it["people"]) for it in LJ.phrase_items(rows)],
                         [("Dillo", "dillo", 151), ("my", "my domain", 722)])

    def test_recency_writes_the_most_written_bare_phrase_and_no_context_phrase(self):
        import sqlite3
        RC = load("recency_mentions", "scripts/bank/recency.py")
        HN = load("hn_archive_m", "scripts/bank/hn-archive.py")
        db = sqlite3.connect(":memory:")
        HN.schema(db)
        since = RC.ts("2025-01-10")
        post = {"title": "", "url": "", "deleted": 0, "dead": 0, "parent": 0}
        HN.add(db, [{**post, "id": 1, "time": since, "by": "ann", "text": "dillo is small"},
                    {**post, "id": 2, "time": since, "by": "bob", "text": "Dillo again"},
                    {**post, "id": 3, "time": since, "by": "bob", "text": "dillo browser, twice by bob"},
                    {**post, "id": 4, "time": RC.ts("2023-06-01"), "by": "old", "text": "dillo, before the window"},
                    {**post, "id": 5, "time": since, "by": "cat", "text": "air is in the r room"}])
        db.execute("CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
        db.executemany("INSERT INTO meta VALUES (?, ?)", {"since": "2022-10-01", "built": "2026-12-05", "newest": str(RC.ts(RC.NOW))}.items())
        hn = RC.LocalHackerNews(db)
        qs = {"Dillo": [("dillo browser", None), ("dillo", None)], "Air": [("air", "r")], "Ghost": [("nobody wrote this", None)]}
        with tempfile.TemporaryDirectory() as t, mock.patch.object(RC, "HERE", pathlib.Path(t)), mock.patch.object(RC, "job_status"), \
                contextlib.redirect_stdout(io.StringIO()):
            (pathlib.Path(t) / "measure" / "x").mkdir(parents=True)
            hn.fill({q for lst in qs.values() for q in lst})
            RC.write_mentions("x", qs, hn)
            d = json.loads((pathlib.Path(t) / "measure" / "x" / "hn-mentions.json").read_text())
        self.assertEqual(d["people"], {"Dillo": ["dillo", 2]})  # ann and bob; no context phrase, nobody for Ghost
        self.assertEqual(d["measured"], RC.NOW)



class NoUndefinedGlobals(unittest.TestCase):
    """2026-12-06: the one-bank-reader refactor (R5) removed harvest.py's `bank` but kept a use of it, so every plan with
    a `heads` source crashed with NameError at harvest, for hours, across many categories. A name a script reads but
    nothing defines (module level, import, builtin) fails here, before any run."""

    def test_pipeline_scripts(self):
        import builtins
        import symtable
        ok = set(dir(builtins)) | {"__file__", "__name__", "__doc__", "__spec__", "__builtins__", "__loader__",
                                   "__package__", "__conditional_annotations__"}  # the last: Python 3.14 annotations
        bad = {}
        files = [*(ROOT / "scripts").glob("*.py"), *(ROOT / "scripts" / "bank").glob("*.py"),
                 *(ROOT / "scripts" / "sources").glob("*.py")]
        self.assertGreater(len(files), 30)
        for path in files:
            top = symtable.symtable(path.read_text(), str(path), "exec")
            defined = {s.get_name() for s in top.get_symbols() if s.is_assigned() or s.is_imported() or s.is_namespace()}
            stack, miss = [top], set()
            while stack:
                t = stack.pop()
                stack += t.get_children()
                for s in t.get_symbols():
                    n = s.get_name()
                    free_here = t is top and not (s.is_assigned() or s.is_imported())
                    if s.is_referenced() and (s.is_global() or free_here) and n not in defined and n not in ok:
                        miss.add(n)
            if miss:
                bad[str(path.relative_to(ROOT))] = sorted(miss)
        self.assertEqual(bad, {})

class SourceFindingWholeLists(unittest.TestCase):
    """2026-12-06: discover-authorities kept `new[:300]`, and authority-finds read only candidate pages: Wikipedia's
    List of algorithms (1,347 items) reached triage as its first 300, so Marching cubes was never judged."""

    def test_check_keeps_every_new_item(self):
        page = '<div id="mw-content-text"><ul>' + "".join(f"<li>Known algo {i}</li>" for i in range(3))
        page += "".join(f"<li>Fresh algo {i}</li>" for i in range(450)) + "<li>WIDGET</li></ul></div><div id=\"footer\">"
        keys = {DA.misses.norm(f"Known algo {i}") for i in range(3)}
        with mock.patch.object(DA, "fetch", return_value=page):
            got = DA.check("https://example.org/list", [["Known algo 0"]], [["Known algo 0"]], keys)
        self.assertEqual(got["new_total"], 451)
        self.assertEqual(len(got["new"]), 451)
        self.assertIn("WIDGET", got["new"])  # 2026-12-07: no shape filter; it dropped 148,135 items unjudged

    def test_check_judges_every_shape_and_numbers_only_where_answers_are_numbers(self):
        """A shape filter keyed on the bank's known answers dropped every item of a thin category (hardware-flaw:
        1,263 of 1,263, against 6 known answers)."""
        page = '<div id="mw-content-text"><ul><li>Pentium FDIV bug</li><li>ROWHAMMER</li><li>red ring of death</li>'
        page += '<li>418</li><li>1994</li><li>802.18 – Radio Regulatory TAG</li></ul></div><div id="footer">'
        with mock.patch.object(DA, "fetch", return_value=page):
            got = DA.check("u", [], [], {DA.misses.norm("Pentium FDIV bug")})
        self.assertEqual(got["new"], ["ROWHAMMER", "red ring of death"])  # bare numbers: no answer here is one
        with mock.patch.object(DA, "fetch", return_value=page):
            got = DA.check("u", [], [], {DA.misses.norm("404")})
        self.assertEqual(got["new"], ["Pentium FDIV bug", "ROWHAMMER", "red ring of death", "418", "1994", "802.18"])

    def test_finds_read_every_page_and_refuse_truncated_ones(self):
        ok = {"url": "u1", "ok": True, "candidate": False, "new": ["Marching cubes"], "new_total": 1}
        self.assertEqual(AF.pages_new("c", [ok, {"url": "u2", "ok": False}]), [("u1", ["Marching cubes"])])
        with self.assertRaises(SystemExit):  # checked by the capped version: no new_total
            AF.pages_new("c", [{"url": "u3", "ok": True, "new": ["x"] * 300}])
        with self.assertRaises(SystemExit):  # a list shorter than its count
            AF.pages_new("c", [{"url": "u4", "ok": True, "new": ["x"], "new_total": 2}])

    def test_finds_read_an_old_checks_shape_dropped_items(self):
        old = {"url": "u1", "ok": True, "new": ["Marching cubes"], "new_total": 1, "shape_dropped": ["ROWHAMMER"]}
        self.assertEqual(AF.pages_new("c", [old]), [("u1", ["Marching cubes", "ROWHAMMER"])])
        self.assertEqual(AF.pages_new("c", [old], only_shape_dropped=True), [("u1", ["ROWHAMMER"])])
        new = {"url": "u2", "ok": True, "new": ["x"], "new_total": 1}  # checked after the filter went: whole already
        with self.assertRaises(SystemExit):
            AF.pages_new("c", [new], only_shape_dropped=True)

    def test_finder_records_an_old_checks_shape_dropped_page(self):
        old = [{"url": "https://e.org/l", "ok": True, "new": [], "new_total": 0, "shape_dropped": ["ROWHAMMER"]}]
        with mock.patch.object(PV, "checked_pages", return_value=old), \
                mock.patch.object(PV, "mined_lines", return_value=[]), \
                mock.patch.object(PV, "memory_kept", return_value=set()), \
                mock.patch.object(PV, "probe_answers", return_value=[]):
            recs = PV.Finder("c", DA.misses.norm).find(["Rowhammer"], "test")
        self.assertEqual(recs[0]["source"], "https://e.org/l")

    def test_page_reader_records_every_drop(self):
        page = ('<div id="mw-content-text"><ul><li>Main page</li><li>[1]</li><li>1 History</li><li>日本語</li>'
                '<li>x</li><li>' + "y" * 61 + '</li><li>Rowhammer</li><li>Rowhammer</li></ul></div><div id="footer">')
        with mock.patch.object(DA, "fetch", return_value=page):
            got = DA.check("u", [], [], set())
        self.assertEqual(got["new"], ["Rowhammer"])
        self.assertEqual(sorted(got["furniture_dropped"]), ["citation", "empty or one character", "navigation word",
                                                            "no Latin letter", "numbered heading", "over 60 characters"])


    def test_page_reader_strips_list_legend_symbols(self):
        """2026-12-09: awesome-game-engine-dev marks entries with legend emoji; "🎉 Corange" reached game-engine's Inbox
        as its own line beside the tiered Corange, and "🔒 Enigma" went live. Zero-width spaces did the same in
        bluetooth-profile. Symbols at a name's edges are page decoration; symbols inside a name stay (⊕SAC^0, C#)."""
        self.assertEqual(DA.clean_item("🎉 Corange"), "Corange")
        self.assertEqual(DA.clean_item("⭐️ FWK 🔒"), "FWK")  # emoji + variation selector, trailing legend
        self.assertEqual(DA.clean_item("\u200b\u200bHVAC Integration NLC Profile\u200b"), "HVAC Integration NLC Profile")
        self.assertEqual(DA.clean_item("⊕SAC^0"), "⊕SAC^0")  # a math symbol is part of the name
        self.assertEqual(DA.clean_item("%SystemRoot%"), "%SystemRoot%")
        self.assertEqual(DA.furniture("🎉")[1], "no Latin letter")

    def test_page_reader_keeps_a_leading_dot_that_starts_a_name(self):
        """2026-12-14: the reader stripped every leading dot, so the IANA root zone list put 714 of
        top-level-domain's answers in as "com", "io" beside 574 written ".aarp"."""
        self.assertEqual(DA.clean_item(".com"), ".com")
        self.assertEqual(DA.clean_item(".NET Framework – a software framework"), ".NET Framework")
        self.assertEqual(DA.clean_item("ext3."), "ext3")       # a trailing dot is still punctuation
        self.assertEqual(DA.clean_item(". Lynx"), "Lynx")      # a dot before a space starts nothing
        self.assertEqual(DA.clean_item("...Lynx"), "...Lynx")  # dots directly before the name are written as its own

def ev_store(sb) -> dict:
    f = sb.root / "measure" / sb.cid / BE.EVIDENCE
    return json.loads(f.read_text()) if f.exists() else {}


class InboxProvenance(unittest.TestCase):
    """2026-12-06: Inbox lines kept no record of where they were found, so inbox-triage's Haiku guard saw bare names
    and failed real obscure ones (sigint-codename's Smurf Suite: "No source line names it... cannot confirm"): 5/10,
    then 4/10, nothing of 81 accepted. Every writer now records it (measure/<id>/inbox-evidence.json) and the guard
    (Sonnet) is shown it."""

    def test_a_new_inbox_line_without_a_record_is_refused(self):  # a hand-rolled writer cannot skip it
        with Sandbox() as sb:
            before = sb.bank.read_text()
            after = before + "- Newline (suggested: race)\n"
            with self.assertRaisesRegex(BE.BankEditError, "without a record"):
                BE.write(sb.bank, before, after)
            BE.write(sb.bank, before, after, evidence={"Newline": EV})
            self.assertEqual(ev_store(sb), {"Newline": EV})
            b = BE.Bank(sb.bank)
            with self.assertRaisesRegex(BE.BankEditError, "without a record"):
                b.add_inbox(["Other"], "race", [])
            with self.assertRaises(BE.BankEditError):
                b.add_inbox(["Other"], "race", [{"source": "x"}])  # not a record

    def test_records_follow_rename_promote_alias_fold_and_removal(self):
        with Sandbox() as sb:
            other = [{"source": "https://example.org/list", "via": "test", "when": "2026-12-06"}]
            BE.edit("thing", lambda b: (b.add_inbox(["Nu"], "race", EV), b.add_inbox(["Xi"], "npe", other),
                                        b.add_inbox(["Omicron"], "leak", EV)))
            BE.edit("thing", lambda b: b.rename("Nu", "Nu prime", keep_old_as_alias=False))  # an Inbox rename
            self.assertEqual(set(ev_store(sb)), {"Nu prime", "Xi", "Omicron"})
            BE.edit("thing", lambda b: b.promote("Xi"))  # promoted: the tier line keeps where it was found
            BE.edit("thing", lambda b: b.rename("Xi", "Xi2"))  # a tier rename: carry_renames
            self.assertEqual(ev_store(sb)["Xi2"], other)

            def fold(b):  # inbox-triage's alias fold: the line goes, its name becomes an alias of a tier line
                b.remove("Omicron")
                b.add_aliases("Xi2", ["Omicron"])
            BE.edit("thing", fold)
            self.assertEqual(ev_store(sb)["Xi2"], other + EV)
            BE.edit("thing", lambda b: b.remove("Nu prime"))  # gone from the bank: its records go too
            self.assertEqual(set(ev_store(sb)), {"Xi2"})

    def test_carry_renames_moves_the_store(self):
        with Sandbox() as sb:
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.parent.mkdir(parents=True)
            f.write_text(json.dumps({"Swift": EV}))
            out = BE.carry_renames("thing", {"Swift": "Swifter"})
            self.assertEqual(json.loads(out[f]), {"Swifter": EV})

    def test_misses_triage_records_each_guess_and_refuses_none(self):
        verdict = [{"guess": "nu", "member": True, "unsure": False, "name": "Nu", "tier": "race", "why": "t"}]
        with Sandbox() as sb, mock.patch.object(MS, "bank_file", lambda cid: sb.bank), \
                mock.patch.object(MS, "judge", lambda *a, **k: verdict):
            with self.assertRaisesRegex(ValueError, "no record"):
                MS.triage("thing", "Name a test thing", [("nu", 1)], False, sb.root / "log", evidence={})
            MS.triage("thing", "Name a test thing", [("nu", 1)], False, sb.root / "log", evidence={"nu": EV})
            self.assertEqual(ev_store(sb), {"Nu": EV})

    def test_authority_finds_sidecar_carries_page_urls_into_the_inbox(self):
        page = {"url": "https://example.org/ant", "ok": True, "new": ['"Smurf Suite"', "Nosey Smurf"], "new_total": 2}
        page2 = {"url": "https://example.org/gchq", "ok": True, "new": ["Smurf Suite"], "new_total": 1}
        verdicts = [{"guess": "Nosey Smurf", "member": True, "unsure": False, "name": "Nosey Smurf", "tier": "race", "why": "t"},
                    {"guess": "Smurf Suite", "member": True, "unsure": False, "name": "Smurf Suite", "tier": "heisenbug", "why": "t"}]
        with Sandbox() as sb, mock.patch.object(AF, "D", sb.root / "discovery"), \
                mock.patch.object(AF.misses, "bank_file", lambda cid: sb.bank), mock.patch.object(MS, "bank_file", lambda cid: sb.bank), \
                mock.patch.object(MS, "judge", lambda *a, **k: verdicts), mock.patch("builtins.print"):
            (sb.root / "discovery").mkdir()
            (sb.root / "discovery" / "thing.checked.json").write_text(json.dumps([page, page2]))
            out = sb.root / "finds.md"
            with mock.patch.object(sys, "argv", ["authority-finds", str(out), "thing"]):
                AF.main()
            side = json.loads(MS.sidecar(out).read_text())["thing"]
            self.assertEqual([r["source"] for r in side["Smurf Suite"]], ["https://example.org/ant", "https://example.org/gchq"])
            cats = MS.parse_paste(out.read_text())
            found = MS.paste_evidence(out, cats)["thing"]
            MS.triage("thing", "x", cats["thing"]["guesses"], False, sb.root / "log", evidence=found)
            self.assertEqual(ev_store(sb)["Smurf Suite"][0]["source"], "https://example.org/ant")
            MS.sidecar(out).unlink()  # a script's paste without its sources file is refused, not "unknown"
            with self.assertRaisesRegex(SystemExit, "sources file"):
                MS.paste_evidence(out, cats)

    def test_precision_moves_record_the_harvested_line(self):  # resource / pipeline precision / precision-sweep
        with Sandbox() as sb:
            (sb.root / "mined" / "thing").mkdir(parents=True)
            (sb.root / "mined" / "thing" / "batch-00.txt").write_text("## source: Wikipedia Category:Things (article titles)\nSwift (bird)\n")
            RS.Resource("thing").to_inbox(["Swift"])
            rec = ev_store(sb)["Swift"][0]
            self.assertEqual((rec["source"], rec["text"], rec["under"]),
                             ("batch-00.txt line 2", "Swift (bird)", "Wikipedia Category:Things (article titles)"))
            self.assertIn("resource.py", rec["via"])
            PV.to_inbox(b := BE.Bank(sb.bank), "Plain", "test")  # nothing names it: "unknown", never omitted
            self.assertEqual(b.evidence["Plain"][0]["source"], PV.UNKNOWN)

    def test_score_candidates_records_its_inbox_lines(self):
        SC = load("score_candidates", "scripts/score-candidates.py")
        with Sandbox() as sb:
            (sb.root / "mined" / "thing").mkdir(parents=True)
            (sb.root / "mined" / "thing" / "batch-00.txt").write_text("## source: o/r/list\nNu\n")
            (sb.root / "mined" / "thing" / "batch-00.a-candidates.json").write_text(json.dumps(
                {"thing": [{"name": "Xi", "evidence": "memory: a known one"}]}))
            got = SC.inbox_evidence("thing", [{"name": "Nu"}, {"name": "Xi"}, {"name": "Rho"}], "score-candidates.py")
            self.assertEqual([got[n][0]["source"] for n in ("Nu", "Xi", "Rho")], ["batch-00.txt line 2", PV.MEMORY, PV.UNKNOWN])

    def test_gap_sweep_records_model_memory(self):
        GS = load("gap_sweep", "scripts/bank/gap-sweep.py")
        seen = {}
        fake = mock.Mock()
        fake.triage.side_effect = lambda *a, **k: (seen.update(k), MS.Triaged([], 0, 0, 0))[1]
        with Sandbox() as sb, mock.patch.object(GS, "CAL", sb.root / "cal"), \
                mock.patch.object(GS.P, "load_module", lambda name, path: fake):
            (sb.root / "cal" / "w").mkdir(parents=True)
            (sb.root / "cal" / "w" / "thing.json").write_text(json.dumps({"head_missing": ["Nu"], "share": 0.5, "head": []}))
            GS.one("w", "thing")
        self.assertEqual(seen["evidence"]["Nu"][0]["source"], PV.MEMORY)

    def test_guard_runs_on_sonnet_and_sees_the_evidence(self):
        """The accept call and the precision guard both get each line's record, and the guard is told that obscure is
        no reason to reject."""
        url = "https://example.org/ant-catalog"
        calls = []

        def fake_call(model, prompt, check, **kw):
            calls.append((model, prompt))
            if "You sort answers" in prompt:
                n = prompt.count("\n    found:")
                return check({"verdicts": [{"n": k, "v": "accept", "why": "t"} for k in range(n)]})
            return check({x: {"member": True, "tier_ok": True, "why": "t"} for x in ("Zeta", "Smurf Suite")})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call):
            BE.edit("thing", lambda b: b.add_inbox(["Smurf Suite"], "heisenbug", [PV.record(url, "test", text="SMURF SUITE")]))
            with self.assertRaisesRegex(TR.TriageError, "no record of where"):  # Zeta predates the store: backfill first
                TR.triage("thing", True)
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.write_text(json.dumps({**json.loads(f.read_text()), "Zeta": EV}))
            TR.triage("thing", True)
        (m1, sort), (m2, guard) = calls
        self.assertEqual((m1, m2), ("sonnet", "sonnet"))
        for p in (sort, guard):
            self.assertIn(f"listed on {url} as exactly: SMURF SUITE", p)
            self.assertIn("Obscure is not a reason to reject", p)
            self.assertIn("where it was found was not recorded", p)  # Zeta's "unknown", said plainly

    def test_backfill_finds_an_item_on_a_checked_page(self):
        BF = load("inbox_evidence_backfill", "scripts/bank/inbox-evidence-backfill.py")
        with Sandbox() as sb:
            (sb.root / "discovery").mkdir()
            (sb.root / "discovery" / "thing.checked.json").write_text(json.dumps([
                {"url": "https://example.org/z", "ok": True, "new": ["“ZETA”", "Other"], "new_total": 2},
                {"url": "https://example.org/bad", "ok": False}]))
            sb.bank.write_text(sb.bank.read_text() + "- Lonely (suggested: npe)\n")
            n = BF.backfill("thing", sb.bank, False)
            self.assertEqual((n["page"], n[PV.UNKNOWN]), (1, 1))
            st = ev_store(sb)
            self.assertEqual((st["Zeta"][0]["source"], st["Zeta"][0]["text"]), ("https://example.org/z", "“ZETA”"))
            self.assertEqual(st["Lonely"][0]["source"], PV.UNKNOWN)
            self.assertEqual(BF.backfill("thing", sb.bank, False)["had"], 2)  # a rerun keeps what is recorded


class InboxProvenanceReview(unittest.TestCase):
    """Findings of the 2026-12-06 review of feat/inbox-provenance."""

    def test_resource_restore_brings_back_a_folded_inbox_lines_record(self):
        # The merge folded an Inbox line into a new tier line (its record went along); restore() wrote the baseline
        # back and bankedit refused the returning Inbox line: "new Inbox lines without a record". The safety path.
        with Sandbox() as sb:
            BE.edit("thing", lambda b: b.add_inbox(["Jenkins-Traub"], "race", EV))
            r = RS.Resource("thing")
            r.baseline()

            def fold(b):
                b.remove("Jenkins-Traub")
                b.sections.setdefault("Heisenbug", []).append(BE.Entry(["Jenkins–Traub algorithm", "Jenkins-Traub"], auto=True))
            BE.edit("thing", fold)
            r.restore()
            self.assertIn("- Jenkins-Traub (suggested: race)", sb.bank.read_text())
            self.assertEqual(ev_store(sb)["Jenkins-Traub"], EV)
            self.assertNotIn("Jenkins–Traub algorithm", ev_store(sb))

    def test_a_hand_recased_line_keeps_its_record_and_a_hand_deleted_ones_is_archived(self):
        rec = [{"source": "https://x/y", "via": "t", "when": "2026-12-06"}]
        with Sandbox() as sb:
            BE.edit("thing", lambda b: b.add_inbox(["smurf suite"], "race", rec))
            sb.bank.write_text(sb.bank.read_text().replace("- smurf suite", "- Smurf Suite"))  # the owner, by hand
            BE.edit("thing", lambda b: b.add_inbox(["Other"], "race", EV))
            self.assertEqual(ev_store(sb)["Smurf Suite"], rec)
            self.assertNotIn("smurf suite", ev_store(sb))
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            # The owner deletes an Inbox line by hand ("your edits win"): the next write archives its record, says so,
            # and goes on (it used to refuse every later write).
            BE.edit("thing", lambda b: b.add_inbox(["Ghost"], "race", [rec[0], *EV]))
            sb.bank.write_text(sb.bank.read_text().replace("- Ghost (suggested: race)\n", ""))
            err = io.StringIO()
            with contextlib.redirect_stderr(err):
                BE.edit("thing", lambda b: b.add_inbox(["Third"], "race", EV))
            self.assertIn("archived the evidence records of 1 Inbox lines removed by hand (Ghost)", err.getvalue())
            self.assertNotIn("Ghost", ev_store(sb))
            arch = json.loads((f.with_name(BE.ORPHANS)).read_text())["Ghost"]
            self.assertEqual((arch["why"], arch["records"]), ("line gone before this edit", [rec[0], *EV]))
            BE.edit("thing", lambda b: b.remove("Other"))  # a line leaving in this edit drops its record, quietly
            self.assertNotIn("Other", ev_store(sb))

    def test_the_guard_is_not_told_memory_when_a_record_says_where(self):
        # precision_evidence added "no source line names it: the filter kept it from memory" next to the records:
        # the wording behind the Smurf Suite rejection.
        prompts = []

        def fake_call(model, prompt, check, **kw):
            prompts.append(prompt)
            return check({"Zeta": {"member": True, "tier_ok": True, "why": "t"}})
        with Sandbox(), mock.patch.object(P.wikilocal, "resolve", lambda n: None), mock.patch.object(P.llm, "call", fake_call):
            run = P.Run("thing")
            sample = [{"name": "Zeta", "aliases": [], "tier": "Race condition"}]
            self.assertIn("kept it from memory", P.precision_evidence(run, sample)["Zeta"][0])  # pipeline precision: as before
            self.assertEqual(P.precision_evidence(run, sample, recorded={"Zeta"})["Zeta"], [])
            P.review_answers(run, sample, model="sonnet", found={"Zeta": ["listed on https://x"]})
        self.assertNotIn("kept it from memory", prompts[0])
        self.assertIn("found: listed on https://x", prompts[0])

    def test_only_an_exact_source_line_is_a_record(self):
        # Whole words inside a line matched: Java a JavaScript line, Linux "Linux kernel"; the guard took them as proof.
        with Sandbox() as sb:
            (sb.root / "mined" / "thing").mkdir(parents=True)
            (sb.root / "mined" / "thing" / "batch-00.txt").write_text(
                "## source: s\nJavaScript engine\nLinux kernel\nObject Pascal\nJava (programming language)\nRust[1]\n")
            f = PV.Finder("thing", MS.norm)
            self.assertEqual([r["text"] for r in f.find(["Java"], "t")], ["Java (programming language)"])
            self.assertEqual(f.find(["Linux"], "t")[0]["source"], PV.UNKNOWN)
            self.assertEqual(f.find(["Pascal"], "t")[0]["source"], PV.UNKNOWN)
            self.assertEqual(f.find(["Rust"], "t")[0]["text"], "Rust[1]")
            self.assertIn("exactly", PV.describe(f.find(["Java"], "t")[0]))
            back = PV.describe(f.find(["Java"], "inbox-evidence-backfill.py (reconstructed)")[0])
            self.assertIn("reconstructed", back)

    def test_a_script_paste_without_its_sources_file_fails(self):
        with tempfile.TemporaryDirectory() as t:
            src = pathlib.Path(t) / "finds.md"
            src.write_text("# nullion missed guesses (Opus source finding, every fetched page's new items)\n\n## thing · x\n- Nu · ×1\n")
            with self.assertRaisesRegex(SystemExit, "sources file"):
                MS.paste_evidence(src, MS.parse_paste(src.read_text()))
            src.write_text("# nullion missed guesses (copied 2026-12-06)\n\n## thing · x\n- Nu · ×1\n")  # the game's Copy
            got = MS.paste_evidence(src, MS.parse_paste(src.read_text()))
            self.assertEqual(got["thing"]["Nu"][0]["source"], PV.UNKNOWN)

    def test_restart_marks_harvested_line_records_stale_under_the_lock(self):
        P2 = load("pipeline", "scripts/bank/pipeline.py")
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            bank = root / "x.md"
            bank.write_text("# Name an x\nid: x · domain: os-systems · status: draft\n> X.\n\n## Off-by-one\n- Auto one (auto)\n"
                            "\n## Inbox\n- Kept (suggested: race)\n")
            line = {"source": "batch-00.txt line 2", "via": "t", "when": "2026-12-06", "text": "Kept", "under": "s"}
            held = []
            real = P2.BE.atomic_write

            def spy(path, text):
                if path.name == P2.BE.EVIDENCE:
                    held.append(getattr(P2.BE._held, "on", False))
                real(path, text)
            with mock.patch.object(P2, "bank_path", lambda cid: bank), mock.patch.object(P2, "RUNS", root / "runs"), \
                    mock.patch.object(P2, "MINED", root / "mined"), mock.patch.object(P2, "MEASURE", root / "measure"), \
                    mock.patch.object(P2.BE, "RUNS", root / "runs"), mock.patch.object(P2.BE, "MEASURE", root / "measure"), \
                    mock.patch.object(P2.BE, "reindex"), mock.patch.object(P2.BE, "atomic_write", spy):
                run = P2.Run("x")
                run.save()
                P2.write_json(run.measure / P2.BE.EVIDENCE, {"Kept": [line, *EV]})
                P2.restart("x")
                got = json.loads((run.measure / P2.BE.EVIDENCE).read_text())["Kept"]
            self.assertTrue(held and all(held), held)
            self.assertIn("deleted", got[0]["source"])
            self.assertEqual(got[0]["text"], "Kept")
            self.assertEqual(got[1], EV[0])


class AliasKeysByCase(unittest.TestCase):
    # 2026-12-17 drain: Haiku re-cased entry names in its alias keys, so data-structure's names stage failed every retry.
    def setUp(self):
        self.AP = load("alias_pass_rekey", "scripts/bank/alias-pass.py")

    def test_a_key_differing_only_in_case_maps_to_the_listed_name(self):
        names = {"Virtual method table", "discrete interval encoding tree"}
        got = self.AP.rekey({"virtual method table": ["vtable"], "Discrete interval encoding tree": ["DIET"]}, names)
        self.assertEqual(got, {"Virtual method table": ["vtable"], "discrete interval encoding tree": ["DIET"]})

    def test_an_unknown_key_still_fails(self):
        with self.assertRaisesRegex(ValueError, "not entry names"):
            self.AP.rekey({"Rope": ["cord"]}, {"Virtual method table"})

    def test_a_key_matching_two_names_by_case_fails(self):
        with self.assertRaisesRegex(ValueError, "not entry names"):
            self.AP.rekey({"rope": ["x"]}, {"Rope", "ROPE"})


class SiblingPass(unittest.TestCase):
    """GitHub #11: a family's famous member was harvested and nothing listed the rest."""
    SP = load("sibling_pass", "scripts/bank/sibling-pass.py")

    def test_shapes_need_a_word_before_the_number(self):
        self.assertEqual(self.SP.shapes(["PowerPC 750", "R4000", "6502"]), {("powerpc", 3), ("r", 4)})

    def test_finds_siblings_but_not_years(self):
        got = self.SP.shaped("In 1997 the PowerPC 740 and R4300i shipped at 233 MHz.", {("powerpc", 3), ("r", 4)})
        self.assertEqual(got, {"PowerPC 740", "R4300i"})

    def test_paired_terms(self):
        self.assertIn("stack underflow", self.SP.counterparts("stack overflow"))
        self.assertEqual(self.SP.counterparts("off-by-one"), [])

    def test_a_member_the_article_does_not_name_is_dropped(self):
        text = "The PowerPC 740 and 750 were introduced in late 1997."
        ok = {"name": "PowerPC 740", "quote": "The PowerPC 740 and 750"}
        invented = {"name": "PowerPC 742", "quote": "The PowerPC 742 was"}
        other_number = {"name": "PowerPC 760", "quote": "The PowerPC 740 and 750"}
        got = self.SP.check_members({"members": [ok, invented, other_number]}, text)
        self.assertEqual([m["name"] for m in got], ["PowerPC 740"])


    def test_a_longer_number_or_a_bare_base_does_not_name_it(self):
        self.assertFalse(self.SP.names_it("PowerPC 740", "the PowerPC 7400 shipped"))
        self.assertFalse(self.SP.names_it("NEC V50HL", "A high-speed, low-voltage version of the V50."))
        self.assertFalse(self.SP.names_it("Amiga Zorro Deluxe", "the PowerPC 7400 shipped"))
        self.assertTrue(self.SP.names_it("MIPS R4300i", "the R4300i, used in the Nintendo 64"))

    def test_run_end_to_end(self):
        """run() itself, with the network and the model stubbed: a rename left it raising on every category."""
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "chip.md"
            f.write_text(BANK.format(cid="chip").replace("- Alpha | alpha-alias", "- PowerPC 750 | stack overflow"))
            text = "The PowerPC 740 and PowerPC 745 are siblings of the PowerPC 750."
            SP = self.SP
            with mock.patch.object(SP.misses, "bank_file", return_value=f), \
                 mock.patch.object(SP.AS, "links_of", return_value={"PowerPC 750": "https://en.wikipedia.org/wiki/PowerPC_7xx"}), \
                 mock.patch.object(SP, "fetch_text", return_value={"PowerPC 7xx": text}), \
                 mock.patch.object(SP, "own_article", return_value=None), \
                 mock.patch.object(SP.WL, "resolve", return_value=None), \
                 mock.patch.object(SP.P, "REPO", pathlib.Path(d)), \
                 mock.patch.object(SP, "members_of", return_value=[{"name": "PowerPC 740", "quote": text[:15]}]):
                got = SP.run("chip", 1)
        self.assertEqual(list(got), ["PowerPC 740"])
        self.assertIn("no article of its own", PV.describe(got["PowerPC 740"][0]))


    def test_a_long_article_is_read_whole(self):
        """Only the first 60,000 characters were read: most of the Nvidia list never was (2026-12-21)."""
        for pad in ("", "x", "xx", "xxxxx "):  # fetch_text's text has no line ends: a cut can fall anywhere
            text = self.SP.plain_wikitext(pad + "".join(f"GeForce {i} is a card\n" for i in range(1000, 7000)))
            got = self.SP.parts(text)
            self.assertGreater(len(got), 1)
            self.assertTrue(all(len(p) <= self.SP.PAGE_CHARS for p in got))
            whole = [set(re.findall(r"GeForce \d+(?= )", p)) for p in got]
            self.assertEqual(set().union(*whole), {f"GeForce {i}" for i in range(1000, 7000)})


class SourceImports(unittest.TestCase):
    """The two authority lists added on 2026-12-21 (GitHub #8)."""

    @classmethod
    def setUpClass(cls):
        cls.OT = P.load_module("os_tree", P.HERE / "os-tree.py")
        cls.SA = P.load_module("sdk_api", P.HERE / "sdk-api.py")

    def test_tree_names_lose_the_vendor_but_not_their_meaning(self):
        self.assertEqual(self.OT.clean("CP/M [Digital Research]"), ("CP/M", "Digital Research"))
        self.assertEqual(self.OT.clean("OpenServer (v1-v6)"), ("OpenServer", ""))
        self.assertEqual(self.OT.clean("UX (EWS-UX, UP-UX) [NEC]"), ("UX (EWS-UX, UP-UX)", "NEC"))

    def test_rejudge_takes_back_only_what_the_old_card_refused(self):
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "x.md"
            f.write_text("- 4.2BSD (suggested: npe) — A BSD release, not the family.\n- 1BSD | BSD-1 (suggested: race) — A BSD release, not the family.\n- OSEK (suggested: leak) — A standard, not an OS.\n")
            before = f.read_text()
            back, rest = self.OT.rejudge(f)
            self.assertEqual(list(back), ["4.2BSD", "1BSD"])
            self.assertIn("Also written BSD-1", back["1BSD"][0]["under"])
            self.assertEqual(rest, "- OSEK (suggested: leak) — A standard, not an OS.\n")
            self.assertEqual(f.read_text(), before, "written only after the paste: a failure there lost the lines")

    def test_a_and_w_forms_fold_and_a_real_last_letter_stays(self):
        self.assertEqual(self.SA.fold({"CreateFileA", "CreateFileW", "DnsQuery_A", "DnsQuery_W", "Process32First",
                                       "Process32FirstW", "OpenMutexW", "LineDDA", "ShowWindow"}),
                         {"CreateFile": ["CreateFileA", "CreateFileW"], "DnsQuery": ["DnsQuery_A", "DnsQuery_W"],
                          "Process32First": ["Process32First", "Process32FirstW"], "OpenMutexW": ["OpenMutexW"],
                          "LineDDA": ["LineDDA"], "ShowWindow": ["ShowWindow"]})
        self.assertEqual(self.SA.spellings("OpenMutexW", ["OpenMutexW"]), ["OpenMutexW", "OpenMutex"])
        self.assertIsNone(self.SA.stem("LineDDA"))
        self.assertIsNone(self.SA.stem("SnmpUtilOidToA"))

    def test_a_split_function_becomes_one_answer(self):
        """Process32First and Process32FirstW were two answers in two tiers; an Inbox form joins the answer in play and
        brings its other spellings."""
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "x.md"
            f.write_text("# Name a test thing\nid: x · domain: test · status: approved\n> Anything.\n\n"
                         "## Off-by-one\n- WalkNext (auto)\n- CopyFileA\n\n## Heisenbug\n- WalkNextW | WalkWide (auto)\n\n"
                         "## Inbox\n- CopyFileW | CopyFileWide (suggested: leak)\n")
            b = self.SA.BE.Bank(f)
            forms = self.SA.fold({"WalkNext", "WalkNextW", "CopyFileA", "CopyFileW"})
            self.assertEqual(self.SA.settle_inbox(b, forms), 1)
            self.assertEqual(self.SA.one_answer(b, forms), (1, 1))
            self.assertEqual([e.names for _, e in b.tiered()], [["WalkNext", "WalkNextW", "WalkWide"],
                                                                 ["CopyFileA", "CopyFileW", "CopyFileWide", "CopyFile"]])

    def test_two_inbox_forms_become_one_answer(self):
        """CopyFileA and CopyFileW sat in the Inbox as aliases of a CopyFile the bank lacked (2026-12-21)."""
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "x.md"
            f.write_text(BANK.format(cid="x").split("## Inbox")[0]
                         + "## Inbox\n- CopyFileA (suggested: leak)\n- CopyFileW (suggested: npe)\n- Other (suggested: leak)\n")
            b = self.SA.BE.Bank(f)
            self.assertEqual(self.SA.settle_inbox(b, {"CopyFile": ["CopyFileA", "CopyFileW"]}), 2)
            section, e = b.find("CopyFile", "tiers")
            self.assertEqual((section, e.names), ("Null pointer exception", ["CopyFile", "CopyFileA", "CopyFileW"]))
            self.assertEqual([x.name for x in b.inbox()], ["Other"])

    def test_a_plain_spelling_another_answer_owns_is_left_out(self):
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / "x.md"
            f.write_text("# Name a test thing\nid: x · domain: test · status: approved\n> Anything.\n\n"
                         "## Heisenbug\n- inet_ntop (auto)\n- InetNtopW (auto)\n\n## Inbox\n")
            b = self.SA.BE.Bank(f)
            self.assertEqual(self.SA.one_answer(b, self.SA.fold({"inet_ntop", "InetNtopW"})), (0, 0))
            self.assertEqual([e.names for _, e in b.tiered()], [["inet_ntop"], ["InetNtopW"]])

    def test_a_macro_is_not_an_exported_function(self):
        page = "---\nUID: NF:winbase.{0}\ntitle: {0} {1} (winbase.h)\nreq.dll: {2}\n---\n"
        self.assertEqual(self.SA.page(page.format("_lclose", "function", "Kernel32.dll"))["name"], "_lclose")
        self.assertIsNone(self.SA.page(page.format("MAKEWORD", "macro", "")))
        self.assertIsNone(self.SA.page(page.format("Callback", "function", "")))
        self.assertIsNone(self.SA.page(page.format("ScreenSaverProc", "function", "None")))


class RejectedNames(unittest.TestCase):
    """The names the Inbox judges turned down: a sweep leaves them out (GitHub #3), and the recall gate does not count them
    as misses (2026-12-25: macos-command's natpmp went back to the Inbox on every run and failed the gate again)."""

    def test_rejected_lines_are_recognised_with_their_reason(self):
        with tempfile.TemporaryDirectory() as d, mock.patch.object(MS, "REJECTED", pathlib.Path(d)):
            (pathlib.Path(d) / "x.md").write_text(
                "# Rejected\n\n- Buffer overflow | Buffer Overflow Attack (suggested: off-by-one) \u2014 Generic: not web.\n")
            self.assertEqual(MS.rejected_keys("x"), {MS.norm("Buffer overflow"), MS.norm("Buffer Overflow Attack")})
            self.assertEqual(MS.rejected_keys("never-triaged"), set())

    def test_a_rejected_probe_answer_is_not_a_miss_but_a_bad_alias_hides_nothing(self):
        probe = [{"name": "caffeinate"}, {"name": "natpmp"}, {"name": "asystem"}, {"name": "newthing"},
                 {"name": "sw_vers", "aliases": ["natpmp"]}, {"name": "say", "aliases": []}]
        keys = lambda *ns: {MS.norm(n) for n in ns}
        got = P.split_probe(probe, "command", keys("caffeinate", "say"), keys("caffeinate", "say", "natpmp", "asystem"),
                            keys("natpmp", "say"), MS.norm)
        covered, inbox_only, unknown, refused = [[x["name"] for x in g] for g in got]
        self.assertEqual(covered, ["caffeinate", "say"])  # playable wins: a rescued name counts
        self.assertEqual(refused, ["natpmp"])  # rejected, though the judge put it back in the Inbox
        self.assertEqual(inbox_only, ["asystem", "sw_vers"])  # unsure lines, and an answer whose alias was rejected, still count
        self.assertEqual(unknown, ["newthing"])


if __name__ == "__main__":
    unittest.main()


class Casing(unittest.TestCase):
    """casing.py (2026-12-04): Sonnet proposes case-only renames; a rename goes ahead unseen only when the answer's
    Wikipedia title and Opus have nothing against it. The trial's proposer lowered named designs made of ordinary
    words (Warren Abstract Machine, Attachment Unit Interface)."""

    def test_a_capital_the_article_keeps_is_flagged_and_the_first_letter_proves_nothing(self):
        titles = {"Warren Abstract Machine": "Warren Abstract Machine", "Warren abstract machine": "Warren Abstract Machine",
                  "Skip List": "Skip list", "Skip list": "Skip list", "Mozart": "Wolfgang Amadeus Mozart",
                  "Phone Connector": "Phone connector (audio)", "Sorted array": "Sorted array"}
        w = lambda old, new: CS.wikipedia_title(old, new, titles.get)  # noqa: E731
        self.assertEqual(w("Warren Abstract Machine", "Warren abstract machine"), "Warren Abstract Machine")
        self.assertIsNone(w("Skip List", "skip list"))  # the redirect lands on the same name, in sentence case
        self.assertIsNone(w("Phone Connector", "phone connector"))  # a disambiguator is not part of the name
        self.assertIsNone(w("Sorted array", "sorted array"))  # only the first letter: every title has that capital
        self.assertIsNone(w("Mozart Machine", "Mozart machine"))  # no article
        self.assertIsNone(CS.wikipedia_title("Mozart X", "mozart x", lambda t: "Wolfgang Amadeus Mozart"))  # another topic
        row = {"old": "Maintainability Index", "new": "maintainability index", "wikipedia": None, "opus": "Maintainability Index"}
        self.assertEqual(CS.flags(row), ["Opus keeps it as it is"])
        self.assertEqual(CS.flags({**row, "opus": "maintainability index"}), [])
        self.assertEqual(CS.flags({**row, "opus": "maintainability index", "held": "a named metric"}), ["a named metric"])

    def test_a_reply_that_changes_more_than_letter_case_is_refused(self):
        names = ["Skip List", "Bloom filter"]
        self.assertEqual(CS.changes(names, {"names": [{"n": 0, "to": "skip list"}]}, False), {"Skip List": "skip list"})
        for bad in ({"names": [{"n": 0, "to": "skiplist"}]}, {"names": [{"n": 0, "to": "skip lists"}]},
                    {"names": [{"n": 2, "to": "x"}]}, {"changes": []}):
            with self.assertRaises(ValueError, msg=str(bad)):
                CS.changes(names, bad, False)
        with self.assertRaisesRegex(ValueError, "missing"):  # the second reader must answer for every name
            CS.changes(names, {"names": [{"n": 0, "to": "skip list"}]}, True)

    def test_apply_renames_only_what_nobody_objected_to_or_the_owner_ticked(self):
        with Sandbox() as sb:
            row = lambda old, new, auto, **kw: {"old": old, "new": new, "auto": auto, "flags": [], **kw}  # noqa: E731
            props = {"thing": {"prompt": "Name a test thing", "read": 5, "rows": [
                row("Swift", "swift", True), row("Plain", "plain", True, flags=["Opus keeps it as it is"]),
                row("Echo-ish", "echo-ish", True, flags=["a reader objected"]), row("Alpha", "alpha", False),
                row("Flip", "flip", False), row("Gone", "gone", True)]}}
            sheet = ("- [x] `thing` · Echo-ish → **echo-ish**\n  - why not: a reader objected\n"
                     "- [ ] `thing` · Plain → **plain**\n- [x] `thing` · Alpha → **alpha** · confirmed line\n"
                     "- [ ] `thing` · Flip → **flip** · confirmed line\n")
            sb.bank.write_text(sb.bank.read_text().replace("- Flip\n", "- Flip\n  note: a note line stays with its entry\n"))
            with mock.patch.object(CS, "REPO", sb.root):
                done, stale = CS.apply(props, CS.ticks(sheet, props))
            text = sb.bank.read_text()
            for line in ("- swift (auto)", "- echo-ish (auto)", "- alpha | alpha-alias\n",  # unflagged; ticked; ticked confirmed
                         "- Plain (auto)", "- Flip\n"):  # flagged and unticked; a pick, unticked
                self.assertIn(line, text)
            self.assertIn("- Flip\n  note: a note line stays with its entry", text)
            self.assertEqual(sorted(r["old"] for r in done["thing"]), ["Alpha", "Echo-ish", "Swift"])
            self.assertEqual(stale, ["thing: Gone is no longer a tiered answer"])  # said, and the exit code is 1
            self.assertEqual(sorted(r["old"] for r in props["thing"]["rows"]), ["Flip", "Gone", "Plain"])  # still open
        with self.assertRaisesRegex(SystemExit, "not an open proposal"):  # a tick is never dropped or misread
            CS.ticks("- [x] `thing` · Nope → **nope**\n", props)
        with self.assertRaisesRegex(SystemExit, "cannot read"):
            CS.ticks("- [x] Nope → **nope**\n", props)

    def test_the_owners_no_is_kept_and_never_proposed_again(self):
        props = {"thing": {"prompt": "p", "read": 2, "rows": [{"old": "Plain", "new": "plain", "auto": True, "flags": ["x"]},
                                                              {"old": "Swift", "new": "swift", "auto": True, "flags": ["x"]}]}}
        on = CS.marks("- [ ] `thing` · Plain → **plain**\n- [x] `thing` · Swift → **swift**\n")
        self.assertEqual(CS.keep_unticked(props, on), {"thing": ["Plain"]})
        self.assertEqual([r["old"] for r in props["thing"]["rows"]], ["Swift"])  # the ticked one is still to apply
        asked = []
        with Sandbox() as sb, tempfile.TemporaryDirectory() as t, mock.patch.object(CS, "KEEP", pathlib.Path(t) / "keep.json"), \
                mock.patch.object(CS, "propose", lambda cid, prompt, names: asked.extend(names) or {}):
            CS.KEEP.write_text(json.dumps({"thing": ["Plain"]}))
            CS.one("thing")
        self.assertIn("Swift", asked)
        self.assertNotIn("Plain", asked)


SN = load("search_names", "scripts/bank/search-names.py")


class WriteRaces(unittest.TestCase):
    """Concurrent writers (2026-12-05 architecture review). search-names wrote bank/search from a minutes-old snapshot
    without the bank lock, undoing a rename made meanwhile; two runs on one category each saved their whole in-memory
    state.json over the other's; bankedit.write and the state files were written in place, so a stop mid-write left a
    half file."""

    def test_search_write_keys_to_the_bank_as_it_is_now(self):
        with Sandbox() as sb, mock.patch.object(SN, "OUT", sb.root / "bank" / "search"):
            dest = sb.root / "bank" / "search" / "thing.json"
            dest.write_text(json.dumps({"Swift": "swift query"}))
            # The query pass reads the bank (Swift), then a rename lands (bankedit re-keys this file under the lock)...
            BE.edit("thing", lambda b: b.rename("Swift", "Swifty"))
            self.assertEqual(json.loads(dest.read_text()), {"Swifty": "swift query"})
            # ...then the pass writes its snapshot's keys: the stale name must not come back, the renamed key must stay.
            SN.write(dest, sb.bank, {"Swift": "stale", "Flip": "flip query"})
            self.assertEqual(json.loads(dest.read_text()), {"Swifty": "swift query", "Flip": "flip query"})

    def test_a_second_run_on_a_category_fails_instead_of_dropping_the_first_runs_state(self):
        with Sandbox():
            a, b = P.Run("thing"), P.Run("thing")
            a.state["stages"]["harvest"] = {"status": "done"}
            a.save()
            b.state["stages"]["filter"] = {"status": "running"}
            with self.assertRaisesRegex(P.PipelineError, "another run is working on this category"):
                b.save()
            self.assertIn("harvest", json.loads(a.state_path.read_text())["stages"])
            a.state["stages"]["filter"] = {"status": "done"}
            a.save()  # the run that wrote last keeps saving
            self.assertEqual(P.Run("thing").state["stages"]["filter"]["status"], "done")

    def test_atomic_write_never_leaves_half_a_file(self):
        with tempfile.TemporaryDirectory() as t:
            f = pathlib.Path(t) / "x.json"
            f.write_text("old\n")
            with mock.patch.object(BE.os, "replace", side_effect=OSError("disk full")), self.assertRaises(OSError):
                BE.atomic_write(f, "new\n")
            self.assertEqual(f.read_text(), "old\n")
            self.assertEqual(sorted(p.name for p in pathlib.Path(t).iterdir()), ["x.json"])  # no temp file left

    def test_sigterm_unwinds_instead_of_killing_mid_commit(self):
        # _commit's mask covers its own thread only; in a thread-pool script the main thread takes SIGTERM.
        import signal as _s
        self.assertNotEqual(_s.getsignal(_s.SIGTERM), _s.SIG_DFL)
        with self.assertRaises(SystemExit) as cm:
            _s.getsignal(_s.SIGTERM)(_s.SIGTERM, None)
        self.assertEqual(cm.exception.code, 143)


LLM = load("llm_mod", "scripts/bank/llm.py")


class LlmFailures(unittest.TestCase):
    """llm.call retried a failed CLI process with its stderr pasted in as "YOUR PREVIOUS ANSWER WAS REJECTED", and
    retried timeouts (another 30 minutes) and spent usage limits (2026-12-05 review)."""

    def run_with(self, error: str):
        prompts = []

        def once(model, p, *a):
            prompts.append(p)
            raise LLM.LLMError(error)
        with mock.patch.object(LLM, "_once", once), self.assertRaises(LLM.LLMError):
            LLM.call("haiku", "PROMPT", lambda o: o)
        return prompts

    def test_a_crash_is_retried_once_with_the_prompt_as_it_was(self):
        self.assertEqual(self.run_with("claude exited 1: segfault"), ["PROMPT", "PROMPT"])

    def test_a_timeout_or_spent_usage_limit_is_not_retried(self):
        self.assertEqual(self.run_with("claude timed out after 1800s"), ["PROMPT"])
        self.assertEqual(self.run_with("Claude AI usage limit reached|1764000000"), ["PROMPT"])

    def test_bad_output_is_still_retried_with_the_complaint(self):
        prompts = []

        def once(model, p, *a):
            prompts.append(p)
            return {"n": len(prompts)}

        def validate(o):
            if o["n"] == 1:
                raise ValueError("missing key x")
        with mock.patch.object(LLM, "_once", once):
            LLM.call("haiku", "PROMPT", validate)
        self.assertIn("REJECTED: ValueError: missing key x", prompts[1])


class FailureReport(unittest.TestCase):
    """run_stages swallowed a failure to write the failure report, so the desk kept showing the last run's passing
    report for a category whose stage had just failed (2026-12-05 review)."""

    def test_a_failed_report_still_replaces_the_old_pipeline_section(self):
        with Sandbox() as sb:
            (sb.root / "bank" / "reports").mkdir(exist_ok=True)
            rp = sb.root / "bank" / "reports" / "thing.md"
            rp.write_text("# Scoring report\n\nscores\n\n## Pipeline report\n\nALL GATES PASS\n")
            run = P.Run("thing")
            for s in P.STAGES[:P.STAGES.index("merge")]:
                run.state["stages"][s] = {"status": "done"}

            def boom(*a, **k):
                raise P.PipelineError("GATE FAILED: precision")
            with mock.patch.object(P, "execute", boom), \
                    mock.patch.object(P, "stage_report", lambda *a, **k: (_ for _ in ()).throw(KeyError("tiers"))), \
                    contextlib.redirect_stderr(io.StringIO()), self.assertRaisesRegex(P.PipelineError, "precision"):
                P.run_stages(run, P.STAGES, False, False)
            text = rp.read_text()
            self.assertNotIn("ALL GATES PASS", text)
            self.assertIn("INCOMPLETE RUN: stage merge failed", text)
            self.assertIn("could not be written (KeyError", text)
            self.assertIn("scores", text)  # the scoring part is kept


class RepinOnlyDrafts(unittest.TestCase):
    """The recall gate's automatic Bit Flip repin ran on approved categories too (resource.py runs recall on them):
    an owner-accepted pick that later matched the obvious list was moved to Null pointer exception as (auto), where any
    script may delete it (2026-12-05 review)."""

    def test_only_a_drafts_own_pin_is_repinned_automatically(self):
        with Sandbox():
            run = P.Run("thing")
            run.state["pins"] = {"bitflip": "Flip"}
            self.assertFalse(P.may_auto_repin(run, {"status": "approved"}, "Flip"))  # the owner's: the gate fails
            self.assertTrue(P.may_auto_repin(run, {"status": "draft"}, "Flip"))
            self.assertFalse(P.may_auto_repin(run, {"status": "draft"}, "Other"))  # a pick someone changed by hand
            run.state["repinned"] = {"from": "X", "to": "Flip"}
            self.assertFalse(P.may_auto_repin(run, {"status": "draft"}, "Flip"))  # once only


class ClaudeErrorReason(unittest.TestCase):
    """A failed `claude -p` call kept only "usage: 0 in, 0 out": the envelope's reason was dropped, so build.py could
    not tell a quota stop from anything else and 26 drafts failed in seconds (2026-12-05)."""

    def test_the_envelope_reason_reaches_stderr(self):
        import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
        env = {"is_error": True, "subtype": "error_during_execution", "api_error_status": 429,
               "result": "API Error: 429 rate_limit_error", "usage": {}}
        fake = subprocess.CompletedProcess(["claude"], 1, json.dumps(env), "")
        with mock.patch.object(llm, "run_group", return_value=fake):
            r = llm.claude_text("m", "p")
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("429", r.stderr)
        self.assertIn("rate_limit_error", r.stderr)
        self.assertIn("usage: 0 in, 0 out", r.stderr)


class SourceTreesNamed(unittest.TestCase):
    """Plans for round 2 (2026-12-05) cited trees in ~/nullion-corpora/src that source-names.py did not know, and
    the run stopped there. Every tree a plan may cite needs a source name."""

    def test_round_two_trees_have_names(self):
        spec = importlib.util.spec_from_file_location("source_names", ROOT / "scripts" / "bank" / "source-names.py")
        sn = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(sn)
        for tree in ("libxkbcommon", "nmap", "postgres-kw", "vim"):
            self.assertIn(tree, sn.TREES)

    def test_unknown_clone_is_named_from_its_remote(self):
        """2026-12-06: round 4 cited golang, golang-arch, cpython-docs and seclists, and five builds stopped. A clone
        with a GitHub origin names itself; anything else still raises."""
        import subprocess
        spec = importlib.util.spec_from_file_location("source_names", ROOT / "scripts" / "bank" / "source-names.py")
        sn = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(sn)
        with tempfile.TemporaryDirectory() as d:
            src = pathlib.Path(d)
            subprocess.run(["git", "init", "-q", str(src / "arch")], check=True)
            subprocess.run(["git", "-C", str(src / "arch"), "remote", "add", "origin", "https://github.com/golang/arch.git"], check=True)
            self.assertEqual(sn.tree_from_clone("arch", src), ("golang/arch", "https://github.com/golang/arch"))
            (src / "plain").mkdir()
            self.assertIsNone(sn.tree_from_clone("plain", src))  # not a clone: the caller raises SourceError
            subprocess.run(["git", "init", "-q", str(src / "elsewhere")], check=True)
            subprocess.run(["git", "-C", str(src / "elsewhere"), "remote", "add", "origin", "https://gitlab.com/x/y.git"], check=True)
            self.assertIsNone(sn.tree_from_clone("elsewhere", src))


class OneBankReader(unittest.TestCase):
    """2026-12-06 (R5): every script reads bank files through bankedit.Bank and finds them through
    bankedit.bank_files(). Before, ~20 scripts globbed bank/*/*.md with their own exclusion lists (some missed
    drafts/ or sources/) and three parsers re-implemented the grammar, already drifting."""

    TEXT = ("# Name an x\nid: x · domain: os-systems · status: draft\n> Accepts: an x.\n\n"
            "## Null pointer exception\n- Foo | foo-alias (auto)\n- Bar\n\n## Inbox\n- Baz (suggested: npe)\n")

    def test_bank_files_skips_non_category_folders_and_refuses_a_twice_used_id(self):
        with tempfile.TemporaryDirectory() as d:
            root = pathlib.Path(d)
            for sub in ("os-systems", "reports", "links", "search", "sources", "drafts"):
                (root / "bank" / sub).mkdir(parents=True)
                (root / "bank" / sub / "x.md").write_text(self.TEXT)
            (root / "bank" / "index.md").write_text("| id |\n")
            with mock.patch.object(BE, "REPO", root):
                self.assertEqual(BE.bank_files(), {"x": root / "bank" / "os-systems" / "x.md"})
                self.assertEqual(BE.bank_file("x"), root / "bank" / "os-systems" / "x.md")
                with self.assertRaises(BE.BankEditError):
                    BE.bank_file("nope")
                (root / "bank" / "languages-tools").mkdir()
                (root / "bank" / "languages-tools" / "x.md").write_text(self.TEXT)
                with self.assertRaises(BE.BankEditError):
                    BE.bank_files()

    def test_header_fields_and_source_lines(self):
        b = BE.Bank(pathlib.Path("x.md"), self.TEXT)
        self.assertEqual((b.prompt, b.id, b.domain, b.status, b.accepts), ("Name an x", "x", "os-systems", "draft", "an x."))
        self.assertEqual([(s, e.names, e.auto, e.at) for s, e in b.tiered()],
                         [("Null pointer exception", ["Foo", "foo-alias"], True, 5), ("Null pointer exception", ["Bar"], False, 6)])
        self.assertEqual([(e.names, e.suggested, e.at) for e in b.inbox()], [(["Baz"], "npe", 9)])

    def test_a_bad_header_fails_loudly_and_parse_bank_says_which_category(self):
        for bad in (self.TEXT.replace("# Name an x\n", ""), self.TEXT.replace("status: draft", "status draft")):
            with self.assertRaises(BE.BankEditError):
                BE.Bank(pathlib.Path("x.md"), bad)
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "x.md"
            p.write_text(self.TEXT.replace("· status: draft", ""))
            with self.assertRaisesRegex(P.PipelineError, "x.md"):  # the per-category handlers catch PipelineError
                P.parse_bank(p)

    def test_parse_bank_is_the_bank_as_plain_data(self):
        with tempfile.TemporaryDirectory() as d:
            p = pathlib.Path(d) / "x.md"
            p.write_text(self.TEXT)
            self.assertEqual(P.parse_bank(p), {
                "prompt": "Name an x", "status": "draft", "accepts": "an x.", "inbox": ["Baz (suggested: npe)"],
                "tiers": {"Null pointer exception": [{"name": "Foo", "aliases": ["foo-alias"], "auto": True},
                                                     {"name": "Bar", "aliases": [], "auto": False}]}})

    def test_an_unreadable_bank_file_fails_its_category_not_the_batch(self):
        # Review of R5: Bank raises on a file the old lenient parser read anyway; alias-pass and discover-authorities
        # caught only LLM, OS and value errors, so one bad file ended the whole batch (and its summary).
        AP = load("alias_pass_r5", "scripts/bank/alias-pass.py")
        ok = {"cid": "b", "applied": 0, "proposed": 0, "refused": 0, "dropped": 0}

        def fake(c, *a):
            if c == "a":
                raise AP.BE.BankEditError("a.md: unexpected line")
            return ok
        with mock.patch.object(AP, "run", fake), mock.patch.object(AP, "words", lambda: set()), \
                mock.patch.object(sys, "argv", ["alias-pass.py", "a", "b"]), contextlib.redirect_stdout(io.StringIO()), \
                contextlib.redirect_stderr(io.StringIO()) as err:
            self.assertEqual(AP.main(), 1)
        self.assertIn("a: FAILED: a.md: unexpected line", err.getvalue())
        DA = load("discover_r5", "scripts/bank/discover-authorities.py")

        def boom(c):
            raise DA.pipeline.PipelineError(f"{c}.md: unexpected line")
        with tempfile.TemporaryDirectory() as t, mock.patch.object(DA, "discover", boom), \
                mock.patch.object(DA, "OUT", pathlib.Path(t)), mock.patch.object(sys, "argv", ["discover-authorities.py", "a"]), \
                contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(DA.main(), 1)
            self.assertIn("a.md: unexpected line", (pathlib.Path(t) / "summary.md").read_text())

    def test_no_script_globs_the_bank_itself(self):
        offenders = [f.name for f in sorted((ROOT / "scripts" / "bank").glob("*.py")) if f.name != "bankedit.py"
                     and re.search(r'"bank"\)?\.glob\(f?"\*/', f.read_text())]
        self.assertEqual(offenders, [], "use bankedit.bank_files() (or pipeline.bank_files)")


class MeasurementsHaveTheirOwnFolder(unittest.TestCase):
    """2026-12-06 (R6): what a run measured lives in the tracked scripts/bank/measure/<id>/; runs/ is machine-local
    (logs, state, locks). A script that still reads or writes a measurement under runs/ would pay for it again."""

    NAMES = ("memory.json", "probe.json", "recency.json", "hn-mentions.json", "evidence-queries.json", "link-judge",
             "tag-judge", "phrase-judge", "samename-jev.json", "derived-verdicts.json", "familiarity-")

    def test_no_script_puts_a_measurement_under_runs(self):
        hits = []
        for f in sorted([*(ROOT / "scripts").glob("*.py"), *(ROOT / "scripts" / "bank").glob("*.py"),
                         *(ROOT / "scripts" / "sources").glob("*.py")]):
            for i, line in enumerate(f.read_text().split("\n"), 1):
                if ("runs" in line or "run.dir" in line) and any(n in line for n in self.NAMES):
                    hits.append(f"{f.relative_to(ROOT)}:{i}: {line.strip()[:100]}")
        self.assertEqual(hits, [])


class MinerVerdicts(unittest.TestCase):
    """2026-12-06: a filter pass and the escalate resolver returned only what they kept, so a dropped line left no
    trace (Marching cubes skipped by both passes on computational-geometry-algorithm; 802.18 dropped silently by the
    resolver on ieee-802-standard). Every input is now kept or dropped with a reason, exactly once, or the reply is
    rejected (and retried once, then fails)."""

    BATCH = "## source: Wikipedia Category:Things\nAlpha\nBravo method\nCharlie\nnavigation\nAbout this list\n"
    LINES = [("x", "Bravo method"), ("x", "Charlie"), ("x", "navigation"), ("x", "About this list")]

    def reply(self, **over):
        d = {"thing": [{"name": "Bravo", "aliases": [], "judge": "race", "lines": [1]}],
             "drop": {"noise": ["3-4"], "out-of-scope": [2]}}
        return json.loads(json.dumps({**d, **over}))

    def test_a_missing_line_fails(self):
        with self.assertRaisesRegex(ValueError, r"neither kept nor dropped: 2"):
            P.resolve_sources(self.reply(drop={"noise": ["3-4"]}), "thing", self.LINES)

    def test_a_line_twice_fails(self):
        with self.assertRaisesRegex(ValueError, r"dropped twice: 3"):
            P.resolve_sources(self.reply(drop={"noise": ["3-4"], "out-of-scope": [2, 3]}), "thing", self.LINES)
        with self.assertRaisesRegex(ValueError, r"both kept and dropped: 1"):
            P.resolve_sources(self.reply(drop={"noise": ["1-4"]}), "thing", self.LINES)
        with self.assertRaisesRegex(ValueError, r"outside lines 1..4"):
            P.resolve_sources(self.reply(drop={"noise": ["3-5"], "out-of-scope": [2]}), "thing", self.LINES)

    def test_a_line_naming_two_entries_may_be_cited_twice(self):
        d = self.reply()
        d["thing"].append({"name": "Bravo II", "aliases": [], "judge": "race", "lines": [1]})
        cands, drop = P.resolve_sources(d, "thing", self.LINES)
        self.assertEqual(drop, {"noise": [3, 4], "out-of-scope": [2]})
        self.assertEqual(cands["thing"][0]["evidence"], "Bravo method (x)")
        self.assertNotIn("lines", cands["thing"][0])

    def test_the_retry_then_fail_path_catches_it(self):
        log = []
        with mock.patch.object(P.llm, "_once", lambda *a: log.append(1) or self.reply(drop={"noise": ["3-4"]})):
            with self.assertRaisesRegex(P.llm.LLMError, "neither kept nor dropped"):
                P.llm.call("haiku", "p", lambda o: P.resolve_sources(o, "thing", self.LINES))
        self.assertEqual(len(log), 2)

    def test_filter_writes_drops_with_reasons(self):
        seen = {}

        def fake_call(model, prompt, validate, out_path=None, log=None):
            seen["prompt"] = prompt
            return validate(self.reply())
        with Sandbox() as sb, mock.patch.object(P.llm, "call", fake_call), mock.patch.object(P, "scope_block", lambda cid: ""):
            mined = sb.root / "mined" / "thing"
            mined.mkdir(parents=True)
            (mined / "batch-00.txt").write_text(self.BATCH)
            run = P.Run("thing")
            self.assertIn("3 dropped", P.filter_task(run, mined / "batch-00.txt", "b"))
            self.assertIn("1: Bravo method\n2: Charlie\n", (mined / "batch-00.in.txt").read_text())  # numbered input
            drops = json.loads((mined / "batch-00.b-dropped.json").read_text())
            self.assertEqual(drops, {"noise": ["navigation", "About this list"], "out-of-scope": ["Charlie"],
                                     P.PRUNED_REASON: ["Alpha"]})  # Alpha is a tier key in the sandbox bank
            self.assertEqual(json.loads((mined / "batch-00.b-candidates.json").read_text())["thing"][0]["evidence"],
                             "Bravo method (Wikipedia Category:Things)")
            self.assertEqual(P.filter_task(run, mined / "batch-00.txt", "b"), "batch-00.b: reused")
            (mined / "batch-00.b-dropped.json").unlink()  # a pass with no drop file left no trace: it is redone
            self.assertNotEqual(P.filter_task(run, mined / "batch-00.txt", "b"), "batch-00.b: reused")

    def dispute(self, name):
        return {"name": name, "a": {"name": name, "judge": "race"}, "b": None, "batch": "batch-00.txt"}

    def escalate(self, reply: dict):
        def fake_call(model, prompt, validate, out_path=None, log=None, also_out=()):
            out_path.write_text(json.dumps(reply))
            for f in also_out:
                f.write_text("{}")
            return validate(json.loads(json.dumps(reply)))
        with Sandbox() as sb, mock.patch.object(P.llm, "call", fake_call), mock.patch.object(P, "scope_block", lambda cid: ""):
            mined = sb.root / "mined" / "thing"
            mined.mkdir(parents=True)
            (mined / "disputed.json").write_text(json.dumps([self.dispute("802.1"), self.dispute("802.18")]))
            run = P.Run("thing")
            P.stage_escalate(run)
            return {f: json.loads((mined / f).read_text()) for f in ("resolved-candidates.json", "resolved-dropped.json")}

    def test_escalate_redoes_a_chunk_whose_disputes_changed(self):
        """Review 2026-12-06: after a rerun from filter, chunk 00 held other disputes, and its old replies (numbered
        1..2) still validated, so the old drop reasons were pinned on the new names."""
        calls = []

        def fake_call(model, prompt, validate, out_path=None, log=None, also_out=()):
            calls.append(1)
            reply = {"thing": [{"name": "802.1", "aliases": [], "judge": "race", "why": "w", "n": [1]}],
                     "dropped": [{"n": 2, "why": "advisory group"}]}
            out_path.write_text(json.dumps(reply))
            for f in also_out:
                f.write_text("{}")
            return validate(json.loads(json.dumps(reply)))
        with Sandbox() as sb, mock.patch.object(P.llm, "call", fake_call), mock.patch.object(P, "scope_block", lambda cid: ""):
            mined = sb.root / "mined" / "thing"
            mined.mkdir(parents=True)
            (mined / "disputed.json").write_text(json.dumps([self.dispute("802.1"), self.dispute("802.18")]))
            P.stage_escalate(P.Run("thing"))
            P.stage_escalate(P.Run("thing"))  # same disputes: reused
            self.assertEqual(len(calls), 1)
            (mined / "disputed.json").write_text(json.dumps([self.dispute("802.3"), self.dispute("802.11")]))
            P.stage_escalate(P.Run("thing"))  # other disputes, same count: decided afresh
            self.assertEqual(len(calls), 2)

    def test_quoted_line_numbers_count(self):
        self.assertEqual(P.line_numbers(["541", 3, "5-6"], 600, "x"), [541, 3, 5, 6])
        with self.assertRaises(ValueError):
            P.line_numbers(["5a"], 600, "x")

    def test_escalate_records_its_drops(self):
        got = self.escalate({"thing": [{"name": "802.1", "aliases": [], "judge": "race", "why": "w", "n": [1]}],
                             "dropped": [{"n": 2, "why": "advisory group, not a standard"}]})
        self.assertEqual(got["resolved-candidates.json"], {"thing": [{"name": "802.1", "aliases": [], "judge": "race", "why": "w"}]})
        self.assertEqual(got["resolved-dropped.json"], [{"name": "802.18", "why": "advisory group, not a standard",
                                                         "batch": "batch-00.txt", "a": "race", "b": None}])

    def test_escalate_rejects_a_silent_drop_or_a_double(self):
        kept = [{"name": "802.1", "aliases": [], "judge": "race", "why": "w", "n": [1]}]
        with self.assertRaisesRegex(ValueError, r"neither kept nor dropped: 2"):
            self.escalate({"thing": kept, "dropped": []})
        with self.assertRaisesRegex(ValueError, r"dropped twice: 2"):
            self.escalate({"thing": kept, "dropped": [{"n": 2, "why": "a"}, {"n": 2, "why": "b"}]})
        with self.assertRaisesRegex(ValueError, r"both kept and dropped: 1"):
            self.escalate({"thing": kept, "dropped": [{"n": 1, "why": "a"}, {"n": 2, "why": "b"}]})
        with self.assertRaisesRegex(ValueError, r"two kept entries: 1"):
            self.escalate({"thing": kept + [{**kept[0], "name": "Other"}], "dropped": [{"n": 2, "why": "b"}]})


class ObviousBoundsSmallCategory(unittest.TestCase):
    """2026-12-07: a 9-answer draft got a 5-to-5 window for its obvious list; Sonnet missed it twice and the recall
    stage failed with a ValueError instead of a measurement."""

    def test_small_category_window_is_not_degenerate(self):
        lo, target, hi = P.obvious_bounds(9)
        self.assertEqual((lo, target, hi), (2, 3, 4))
        self.assertLess(lo, hi)

    def test_window_never_degenerate(self):
        for n in range(2, 200):
            lo, target, hi = P.obvious_bounds(n)
            self.assertLessEqual(lo, target)
            self.assertLessEqual(target, hi)
            self.assertLess(lo, hi, n)


class ObviousWindowFromProbe(unittest.TestCase):
    """2026-12-09: hardware-flaw had 5 answers, so its obvious window was 2 to 3; the probe writer knew 40 flaws and
    rated 8 of them obvious (Antennagate, Rowhammer, Deathstar...), and recall failed on the window every attempt. The
    window's top grows to a quarter of what the probe lists; the floor stays the bank's."""

    @staticmethod
    def memory(n_answers, n_common):
        answers = [{"name": f"a{i}", "depth": "npe" if i < n_common else "deep"} for i in range(n_answers)]
        return {"subkinds": [{"name": "s", "answers": answers, "sources": [{"k": 1}]}]}

    def test_small_bank_rich_probe_passes(self):
        P.check_memory(self.memory(40, 8), 5, True)

    def test_obvious_at_most_a_quarter_of_what_the_probe_knows(self):
        with self.assertRaisesRegex(ValueError, "answer groups"):
            P.check_memory(self.memory(40, 11), 5, True)

    def test_rerun_uses_the_recorded_window_not_the_cache(self):
        # review, 2026-12-09: a 10-answer list drafted under known=48 (window 2-12) sits in a 15-answer bank on the
        # rerun; with no record the window would be 2-7 and the rerun would fail on a list it accepted itself
        with tempfile.TemporaryDirectory() as tmp, mock.patch.object(P, "REPO", pathlib.Path(tmp)):
            obv, win = pathlib.Path(tmp) / "obv.json", pathlib.Path(tmp) / "obv.window"
            obv.write_text(json.dumps([{"name": f"a{i}"} for i in range(10)]))
            with self.assertRaisesRegex(P.PipelineError, "1 to 7"):
                P.check_existing_obvious(obv, win, 15)
            win.write_text(json.dumps({"known": 48}))
            P.check_existing_obvious(obv, win, 15)

    def test_padding_does_not_widen_a_mid_sized_bank(self):
        # review, 2026-12-09: 28 consoles, a reply of 9 obvious + 45 mid/deep must not allow 27 obvious
        self.assertEqual(P.obvious_bounds(28, known=54), P.obvious_bounds(28))

    def test_floor_stays_the_banks(self):
        self.assertEqual(P.obvious_bounds(5, known=40)[0], P.obvious_bounds(5)[0])

    def test_big_bank_unchanged(self):
        self.assertEqual(P.obvious_bounds(120, known=300), (15, 30, 60))
        self.assertEqual(P.obvious_bounds(None, known=300), (15, 30, 60))

    def test_known_never_shrinks_the_window(self):
        for n in range(2, 120):
            self.assertEqual(P.obvious_bounds(n, known=0), P.obvious_bounds(n))
            lo, target, hi = P.obvious_bounds(n, known=n + 50)
            self.assertLessEqual(lo, target)
            self.assertLessEqual(target, hi)
            self.assertLessEqual(hi, 60)


class MissesJudgeSwitch(unittest.TestCase):
    """2026-12-07: the guess judge can run on Gemini (owner: Claude usage ran low); an unknown value fails loudly."""

    def test_unknown_judge_refused(self):
        import subprocess
        r = subprocess.run([sys.executable, "-I", "-c", "import sys; sys.path.insert(0, 'scripts/bank'); import misses"],
                           cwd=ROOT, capture_output=True,
                           text=True, env={**os.environ, "NULLION_MISSES_JUDGE": "gpt"})
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("NULLION_MISSES_JUDGE must be haiku or gemini", r.stderr)


class VerdictKeys(unittest.TestCase):
    """2026-12-07: Sonnet keyed .aarp as "\\.aarp"; the exact check failed top-level-domain on every retry."""

    def test_escaped_key_counts(self):
        v = {"member": True, "tier_ok": True, "why": "x"}
        got = P.verdicts_by_name({"\\.aarp": v, "ricoh": v}, [".aarp", "ricoh"])
        self.assertEqual(sorted(got), [".aarp", "ricoh"])

    def test_dropped_colon_counts_and_clashes_do_not(self):
        v = {"member": True, "tier_ok": True, "why": "x"}
        self.assertEqual(sorted(P.verdicts_by_name({"XWEM": v}, ["XWEM:"])), ["XWEM:"])
        with self.assertRaises(ValueError):  # two names share the loose form: no guessing
            P.verdicts_by_name({"C++": v, "C": v}, ["C", "C#"])

    def test_reply_with_bad_escape_parses_whole(self):
        import llm
        got = llm.extract_json('{"\\.aarp": {"member": true, "tier_ok": true, "why": "x"}, "ricoh": 1}')
        self.assertEqual(sorted(got), [".aarp", "ricoh"])
        self.assertEqual(llm.extract_json('{"a": "line\\nnext \\"q\\""}'), {"a": 'line\nnext "q"'})

    def test_missing_still_fails(self):
        v = {"member": True, "tier_ok": True, "why": "x"}
        with self.assertRaises(ValueError):
            P.verdicts_by_name({"abarth": v}, [".aarp"])


class JudgeUnsure(unittest.TestCase):
    """2026-12-07: the guess judge rejected what it did not recognise ("false ... when unsure"); an unsure verdict
    now reaches the Inbox for inbox-triage's evidence-aware guard."""

    def test_unsure_goes_to_the_inbox(self):
        with tempfile.TemporaryDirectory() as d:
            bank = pathlib.Path(d) / "c.md"
            src = BE.bank_file("sigint-codename").read_text()  # not a glob: bank/reports/ has a sigint-codename.md too
            bank.write_text(src)
            v = [{"guess": "Zorbulon", "member": False, "unsure": True, "name": "Zorbulon", "tier": "heisenbug", "why": "t"},
                 {"guess": "Sign in", "member": False, "unsure": False, "name": "Sign in", "why": "page text"}]
            written = {}
            with mock.patch.object(MS, "judge", return_value=v), mock.patch.object(MS, "bank_file", return_value=bank), \
                    mock.patch.object(MS.BE, "write_bank", side_effect=lambda b, **k: written.update(b=b.render())):
                rep, n, _, u = MS.triage("sigint-codename", "p", [("Zorbulon", 1), ("Sign in", 1)], False,
                                      pathlib.Path(d) / "log", evidence={"Zorbulon": [PV.record("https://e.org", "t")],
                                                                          "Sign in": [PV.record("https://e.org", "t")]})
        self.assertEqual((n, u), (0, 1))  # unsure is not a sure member: recall leaves it out
        self.assertIn("Zorbulon", written["b"].split("## Inbox", 1)[1])
        self.assertTrue(any("(judge unsure)" in r for r in rep))


class ReviewTwoFixes(unittest.TestCase):
    """2026-12-07 review: a malformed outer reply must not become its first inner object; the gemini judge needs agy;
    saved precision verdicts from the old reviewer are not reused; the unsure marker parses in miss-cause."""

    def test_broken_outer_reply_is_not_an_inner_object(self):
        import llm
        for bad in ['{"a": {"m":1},}', '{"a": {"m":1}, "b": {"m":2}', '{"a": {"m":1}, "b": "say "hi""}']:
            with self.assertRaises(ValueError, msg=bad):
                llm.extract_json(bad)
        self.assertEqual(llm.extract_json('[00:00:00] {"ok": 1}'), {"ok": 1})

    def test_gemini_judge_needs_agy(self):
        import subprocess
        r = subprocess.run([sys.executable, "-I", "-c", "import sys; sys.path.insert(0, 'scripts/bank'); import misses"],
                           cwd=ROOT, capture_output=True, text=True,
                           env={**os.environ, "NULLION_MISSES_JUDGE": "gemini", "NULLION_A_BACKEND": "claude"})
        self.assertNotEqual(r.returncode, 0)
        self.assertIn("needs NULLION_A_BACKEND=agy", r.stderr)

    def test_old_verdicts_not_reused(self):
        with tempfile.TemporaryDirectory() as d:
            v = pathlib.Path(d) / "sample-verdicts.json"
            v.write_text("{}")
            self.assertFalse(P.reviewed_by_sonnet(v))
            P.reviewer_mark(v).write_text(P.REVIEWER + "\n")
            self.assertTrue(P.reviewed_by_sonnet(v))

    def test_miss_cause_reads_unsure_finds(self):
        MC = load("miss_cause", "scripts/bank/miss-cause.py")
        line = "- Zorbulon (×1): **to the Inbox** (judge unsure) as Zorbulon (race): t"
        self.assertTrue(MC.FOUND.match(line))


class AcceptedAudit(unittest.TestCase):
    """2026-12-22: "Doc comment" and "Doc comments" both went in play, judged 40 lines apart (accepted-audit.py)."""

    @classmethod
    def setUpClass(cls):
        cls.A = P.load_module("accepted_audit", P.HERE / "accepted-audit.py")

    def test_a_flag_must_name_a_listed_answer(self):
        names, known = ["Doc comments", "@sin"], {"Doc comment", "Doc comments", "@sin"}
        ok = {"flags": [{"n": 0, "v": "same", "of": "Doc comment", "why": "plural"}, {"n": 1, "v": "out", "why": "function"}]}
        self.assertEqual([f["name"] for f in self.A.flags(ok, names, known)], names)
        for bad in ({"n": 0, "v": "same", "of": "Doc-comment", "why": "x"}, {"n": 0, "v": "same", "of": "Doc comments", "why": "x"},
                    {"n": 2, "v": "out", "why": "x"}, {"n": 0, "v": "out", "why": ""}):
            with self.assertRaises(ValueError):
                self.A.flags({"flags": [bad]}, names, known)

    def test_chains_and_loops_keep_one_name(self):
        same = lambda n, of: {"name": n, "v": "same", "of": of, "why": "form"}
        self.assertEqual([(f["name"], f["of"]) for f in self.A.settle([same("a", "b"), same("b", "c")])], [("a", "c"), ("b", "c")])
        self.assertEqual([(f["name"], f["of"]) for f in self.A.settle([same("a", "b"), same("b", "a")])], [("b", "a")])
        got = self.A.settle([same("a", "b"), {"name": "b", "v": "out", "why": "a function"}])
        self.assertEqual([f["v"] for f in got], ["out", "out"])

    def test_an_alias_of_a_confirmed_line_is_only_proposed(self):
        bank = BE.Bank(pathlib.Path("thing.md"), "# Name a thing\nid: thing · domain: d · status: approved\n\n## Heisenbug\n"
                       "- Alpha\n- Beta (auto)\n- Alphas (auto)\n- Betas (auto)\n- Junk (auto)\n")
        fs = [{"name": "Alphas", "v": "same", "of": "Alpha", "why": "plural"},
              {"name": "Betas", "v": "same", "of": "Beta", "why": "plural"}, {"name": "Junk", "v": "out", "why": "not one"}]
        rec = [{"source": PV.UNKNOWN, "via": "test", "when": "2026-12-22"}]
        with mock.patch.object(self.A.PV, "to_inbox", lambda b, n, via: b.to_inbox(n, rec)):
            gone, proposed = self.A.move(bank, fs)
        self.assertEqual((gone, proposed), (["- Junk — not one"], ["Alphas -> Alpha"]))
        self.assertEqual({e.name: e.names for _, e in bank.tiered()}, {"Alpha": ["Alpha"], "Beta": ["Beta", "Betas"]})
        self.assertEqual([e.name for e in bank.inbox()], ["Alphas"])


class JudgeSplit(unittest.TestCase):
    """2026-12-07: one malformed batch failed a 7,241-item category; a bad batch is halved, a usage limit is not."""

    def test_bad_batch_is_halved(self):
        calls = []

        def fake(prompt, accepts, gs, log, scope=""):
            calls.append(len(gs))
            if len(gs) > 2:
                raise MS.llm.LLMError("haiku failed after 2 attempts: ValueError: need a JSON list")
            return [{"guess": g} for g in gs]
        with tempfile.TemporaryDirectory() as d, mock.patch.object(MS, "judge", fake):
            got = MS.judge_split("p", "a", list("abcde"), pathlib.Path(d) / "log")
        self.assertEqual([v["guess"] for v in got], list("abcde"))
        self.assertEqual(calls[0], 5)

    def test_one_name_the_judge_cannot_answer_goes_to_the_reviewer(self):
        def fake(prompt, accepts, gs, log, scope=""):
            if "853D 487D" in gs:
                raise MS.llm.LLMError("haiku failed after 2 attempts: ValueError: need a JSON list of exactly 1 objects")
            return [{"guess": g} for g in gs]
        with tempfile.TemporaryDirectory() as d, mock.patch.object(MS, "judge", fake):
            got = MS.judge_split("p", "a", ["a", "853D 487D", "b"], pathlib.Path(d) / "log")
        self.assertEqual([v["guess"] for v in got], ["a", "853D 487D", "b"])
        self.assertEqual((got[1]["member"], got[1]["unsure"]), (False, True))

    def test_usage_limit_not_split(self):
        def fake(prompt, accepts, gs, log, scope=""):
            raise MS.llm.LLMError("haiku exited 1: You've hit your limit")
        with tempfile.TemporaryDirectory() as d, mock.patch.object(MS, "judge", fake):
            with self.assertRaises(MS.llm.LLMError):
                MS.judge_split("p", "a", list("abcd"), pathlib.Path(d) / "log")


class MissesRereadBeforeWrite(unittest.TestCase):
    """2026-12-07: a 30-minute judge run wrote the file as read at its start; another run's Inbox edit meanwhile made
    the write stale and every verdict was lost. The write step re-reads under the lock."""

    def test_edit_during_judging_is_kept_and_verdicts_land(self):
        with Sandbox() as sb:
            v = [{"guess": "Zorbulon", "member": True, "unsure": False, "name": "Zorbulon", "tier": "race", "why": "t"}]

            def judge_while_someone_edits(*a, **k):
                BE.edit(sb.cid, lambda b: b.add_inbox(["Quux"], "race", [PV.record("https://e.org/q", "t")]))
                return v
            with mock.patch.object(MS, "judge", judge_while_someone_edits):
                rep, n, _, _ = MS.triage(sb.cid, "p", [("Zorbulon", 1)], False, sb.root / "log",
                                         evidence={"Zorbulon": [PV.record("https://e.org/z", "t")]})
            inbox = sb.bank.read_text().split("## Inbox", 1)[1]
        self.assertEqual(n, 1)
        self.assertIn("Quux", inbox)
        self.assertIn("Zorbulon", inbox)


AW = load("apply_womm_sheet", "scripts/bank/apply-womm-sheet.py")


class WommSheet(unittest.TestCase):
    """2026-12-24: the owner's Works on my machine re-pick, applied from its sheet. A pick may be a non-member (a pun), an
    answer from any tier, or one already picked with a new quip; the pick it replaces goes back to the scored tiers."""

    def test_the_section_becomes_the_sheets_picks(self):
        t = BANK.format(cid="thing").replace("## Bit Flip", "## Works on my machine\n- Old\n  note: old\n- Keep\n  note: stale\n\n## Bit Flip")
        b = BE.Bank(pathlib.Path("thing.md"), t)
        said, q = AW.repick(b, [("Keep", "fresh"), ("swift", "taylor's version"), ("hash browns", "salted")])
        after = b.render()
        BE.check(t, after, b.path, owner=True, quipped=q)
        self.assertIn("## Works on my machine\n- Keep\n  note: fresh\n- Swift\n  note: taylor's version\n- hash browns\n  note: salted\n", after)
        self.assertIn("## Null pointer exception\n- Old (auto)\n", after)
        self.assertNotIn("note: old", after)
        again = BE.Bank(b.path, after)
        AW.repick(again, [("Keep", "fresh"), ("swift", "taylor's version"), ("hash browns", "salted")])
        self.assertEqual(again.render(), after)
        with self.assertRaisesRegex(BE.BankEditError, "alias of 'Alpha'"):  # a confirmed line keeps its aliases
            AW.repick(BE.Bank(b.path, t), [("alpha-alias", "x")])

    def test_the_sheet_reads_whole(self):
        sheet = ("- [x] **1. Name a lock** · `lock` · 2 picks\n  - Bit Flip: none · Works on my machine: deadlock (why: “a (b)”) · "
                 "Works on my machine: padlock (why: “c”)\n- [ ] **2. Name a wiki** · `wiki` · x\n  - Bit Flip: none · Works on my "
                 "machine: W (why: “d”)\n\n**Drops today's pick (2):** `a` (MIP*); `b-c` (S (x)).\n")
        self.assertEqual(AW.read_sheet(sheet), ({"lock": [("deadlock", "a (b)"), ("padlock", "c")]}, {"a": "MIP*", "b-c": "S (x)"}))
        with self.assertRaises(SystemExit):
            AW.read_sheet(sheet.replace("(2):", "(3):"))


class MergeNamesSharingAKey(unittest.TestCase):
    """2026-12-24: killed-by-microsoft harvested Windows 1.0 and Windows 10. The game drops punctuation, so both are
    "windows10"; only alias clashes were settled at merge, and the build stopped at its bank write."""

    def test_the_later_name_takes_a_free_alias_or_leaves(self):
        cands = [{"name": "Windows 10", "aliases": ["Win10"]}, {"name": "Windows 1.0", "aliases": ["Win 1.0", "Windows 1", "Windows 1.01"]},
                 {"name": "Windows 1-0", "aliases": []}]
        said = P.drop_claimed_aliases(cands)
        self.assertEqual([c["name"] for c in cands], ["Windows 10", "Windows 1"])
        self.assertEqual(cands[1]["aliases"], ["Windows 1.01"])
        self.assertEqual(cands[0]["aliases"], ["Win10"])  # "Win 1.0" reads as win10, which stays Windows 10's
        self.assertTrue(any("left out" in x for x in said), said)


class TriageUnkeyable(unittest.TestCase):
    """2026-12-07: Sonnet accepted "::" (IPv6 unspecified address); the game's matcher keys it as empty, the bank write
    refused it, and well-known-ip-address lost its whole triage. Such a line stays in the Inbox, named in the report."""

    def test_unkeyable_accept_stays_and_the_rest_moves(self):
        def fake_call(model, prompt, check, **kw):
            if "You sort answers" in prompt:
                n = prompt.count("\n    found:")
                return check({"verdicts": [{"n": k, "v": "accept", "why": "t"} for k in range(n)]})
            return check({x: {"member": True, "tier_ok": True, "why": "t"} for x in ("Zeta", "::")})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call):
            BE.edit("thing", lambda b: b.add_inbox(["::"], "race", [PV.record("https://e.org", "test", text="::")]))
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.write_text(json.dumps({**json.loads(f.read_text()), "Zeta": EV}))
            with mock.patch.object(P, "run_stages", lambda *a, **k: None):  # the names stages: not under test
                got = TR.triage("thing", False)
            text = sb.bank.read_text()
        self.assertIn("accepted 1", got)
        tiers, inbox = text.split("## Inbox", 1)
        self.assertIn("- ::", inbox)
        self.assertIn("Zeta", tiers, inbox)


class TriageSecondJudge(unittest.TestCase):
    """GitHub #2/#3 (2026-12-14): the 12-07 run left 6,307 Inbox lines, about 6,000 of them Sonnet's "unsure", which
    stayed for the owner and so were never played. Unsure lines now go to Opus with a Wikipedia lookup; only what it
    too is unsure of stays."""

    def test_unsure_goes_to_opus_with_the_lookup_and_its_verdict_counts(self):
        calls = []

        def fake_call(model, prompt, check, **kw):
            calls.append((model, prompt))
            lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M) if "Lines:\n" in prompt else []
            if "You sort answers" in prompt:
                return check({"verdicts": [{"n": int(n), "v": "unsure", "why": "never heard of it"} for n, _ in lines]})
            if "You are the second judge" in prompt:
                want = {"Zeta": "accept", "Omega": "reject", "Kappa": "unsure"}
                return check({"verdicts": [{"n": int(n), "v": want[name], "why": "o"} for n, name in lines]})
            return check({x: {"member": True, "tier_ok": True, "why": "t"} for x in ("Zeta",)})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR, "wiki_lookup", lambda names: [f"a Wikipedia article '{names[0]}' exists"] if names[0] == "Zeta" else []), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            for n in ("Omega", "Kappa"):
                BE.edit("thing", lambda b, n=n: b.add_inbox([n], "race", [PV.record("https://e.org", "test", text=n)]))
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.write_text(json.dumps({**json.loads(f.read_text()), "Zeta": EV}))
            got = TR.triage("thing", False)
            text = sb.bank.read_text()
            d = json.loads((sb.root / "measure" / "thing" / TR.LOG).read_text())
        self.assertIn("Opus answered 2 of 3 unsure", got)
        second = [p for m, p in calls if "You are the second judge" in p]
        self.assertEqual([m for m, p in calls if "You are the second judge" in p], ["opus"])
        self.assertIn("lookup: a Wikipedia article 'Zeta' exists", second[0])
        self.assertIn("first judge unsure: never heard of it", second[0])
        tiers, inbox = text.split("## Inbox", 1)
        self.assertIn("- Zeta (auto)", tiers)  # Opus accepted it and the precision guard passed it
        self.assertNotIn("Omega", text)  # rejected to design/inbox-rejected
        self.assertIn("- Kappa", inbox)  # unsure twice: left for the owner
        self.assertEqual((d["Kappa"][0]["outcome"], d["Kappa"][0]["judge"], d["Kappa"][0]["first_why"]),
                         ("left: unsure", "opus", "never heard of it"))


class TriageSettledNotReasked(unittest.TestCase):
    """2026-12-14: sweeps now drain their categories after every run, so a line both judges were unsure of would be
    paid for again each time. It is skipped until it has new evidence (a new "found" record)."""

    def test_both_unsure_is_skipped_until_new_evidence(self):
        asked = []

        def fake_call(model, prompt, check, **kw):
            lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M)
            asked.extend((model, name) for _, name in lines)
            return check({"verdicts": [{"n": int(n), "v": "unsure", "why": "w"} for n, _ in lines]})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps({"Zeta": EV}))
            TR.triage("thing", False)
            self.assertEqual(asked, [("sonnet", "Zeta"), ("opus", "Zeta")])
            asked.clear()
            TR.triage("thing", False)  # nothing new: not asked
            self.assertEqual(asked, [])
            d = json.loads((sb.root / "measure" / "thing" / TR.LOG).read_text())
            self.assertEqual(d["Zeta"][-1]["outcome"], "left: both judges saw it (unsure); not asked again until it has new evidence")
            f.write_text(json.dumps({"Zeta": EV + [{"source": "https://e.org/new", "via": "test", "when": "2026-12-14"}]}))
            TR.triage("thing", False)  # a new record: both judges again
            self.assertEqual(asked, [("sonnet", "Zeta"), ("opus", "Zeta")])


class SettledReopensOnASweepsFind(unittest.TestCase):
    """Review of f64a9609 (2026-12-14): a settled line woke only on new evidence, but misses.triage dropped any guess
    already in the Inbox without recording the find, so no sweep could wake it. The find now joins the line's
    records, triage() reports it as regained, and the next inbox-triage asks both judges again."""

    def test_a_refound_inbox_name_gains_its_record_and_is_asked_again(self):
        asked = []

        def fake_call(model, prompt, check, **kw):
            lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M)
            asked.extend((model, name) for _, name in lines)
            return check({"verdicts": [{"n": int(n), "v": "unsure", "why": "w"} for n, _ in lines]})
        new = [{"source": "https://e.org/list", "via": "a sweep", "when": "2026-12-14"}]
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps({"Zeta": EV}))
            TR.triage("thing", False)
            asked.clear()
            t = MS.triage("thing", "Name a test thing", [("zeta", 1)], False, sb.root / "log", evidence={"zeta": new})
            self.assertEqual((t.added, t.regained), (0, ["Zeta"]))
            self.assertEqual(json.loads(f.read_text())["Zeta"], EV + new)
            again = MS.triage("thing", "Name a test thing", [("zeta", 1)], False, sb.root / "log", evidence={"zeta": new})
            self.assertEqual(again.regained, [])  # the same record twice is no new evidence
            TR.triage("thing", False)
        self.assertEqual(asked, [("sonnet", "Zeta"), ("opus", "Zeta")])


class SettledCoversEveryLeftOutcome(unittest.TestCase):
    """Review of f64a9609: only an Opus "unsure" was settled, so an Opus accept the precision guard flagged went back to
    both judges on every drain. A line Opus saw is not asked again without new evidence."""

    def test_a_flagged_opus_accept_is_not_reasked(self):
        asked = []

        def fake_call(model, prompt, check, **kw):
            if "Lines:\n" in prompt:
                lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M)
                asked.extend((model, name) for _, name in lines)
                v = "unsure" if "You sort answers" in prompt else "accept"
                return check({"verdicts": [{"n": int(n), "v": v, "why": "w"} for n, _ in lines]})
            return check({"Zeta": {"member": False, "tier_ok": True, "why": "flagged"}})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps({"Zeta": EV}))
            TR.triage("thing", False)
            self.assertEqual(asked, [("sonnet", "Zeta"), ("opus", "Zeta")])
            asked.clear()
            TR.triage("thing", False)
            d = json.loads((sb.root / "measure" / "thing" / TR.LOG).read_text())
        self.assertEqual(asked, [])
        # Since 2026-12-24 it is rejected with the guard's reason, so the second run has no line to skip.
        self.assertEqual([r["outcome"] for r in d["Zeta"]], ["rejected"])
        self.assertEqual(d["Zeta"][0]["why"], "the precision check: flagged")


SK = load("source_kinds", "scripts/bank/source-kinds.py")

CARD = """# Scope: Name a test thing
id: thing · by: claude (draft: the owner may veto any line)
subtitle: Any thing
{line}
A thing.

## Sub-kinds
- a: x
- b: y

## In
- One-offs documented in papers or press (Orion).

## Out
- Rumoured devices known only from press leaks.
"""


class ScopeSourceKinds(unittest.TestCase):
    """GitHub #8 (owner, 2026-12-14, "(2) agreed"): a card states the source kinds it promises in one explicit line, a
    source's kind comes from its plan type (never a label the plan gives it), and an unmet promise is a reported gap,
    not a blocked plan. The first version read promises out of prose and let the plan label its sources; review found
    it missed about 35 cards, matched "paper tape", and passed any plan that called a Wikipedia category press."""

    PLAN = {"wiki": ["Category:Things"], "covers": {"a": ["Category:Things"], "b": ["Category:Things"]}}

    def test_the_line_parses_into_promises(self):
        self.assertEqual(P.scope_source_kinds("source kinds: papers or press; commercial\n"), [["papers", "press"], ["commercial"]])
        self.assertEqual(P.scope_source_kinds("## In\n- documented in papers or press\n"), [])  # prose promises nothing
        self.assertEqual(P.scope_source_kinds("source kinds: none\n"), [])  # the owner's veto

    def test_a_malformed_line_raises(self):
        for bad in ("source kinds: blogs\n", "source kinds: papers;\n", "source kinds: papers or\n",
                    "Source kinds: press\n", "source kinds:press\n", "source kinds: press\nsource kinds: papers\n"):
            with self.subTest(bad=bad), self.assertRaises(P.PipelineError):
                P.scope_source_kinds(bad)

    def test_a_kind_comes_from_the_plan_type_not_a_label(self):
        card = "source kinds: papers or press\n"
        self.assertEqual(P.source_kind_gaps(card, {**self.PLAN, "kinds": {"press": ["Category:Things"]}}), ["papers or press"])
        with mock.patch.dict(P.PLAN_TYPE_KINDS, {"newsfeed": frozenset({"press"})}):
            self.assertEqual(P.source_kind_gaps(card, {**self.PLAN, "newsfeed": ["x"]}), [])
            self.assertEqual(P.source_kind_gaps(card, {**self.PLAN, "newsfeed": []}), ["papers or press"])  # an empty source reads nothing

    def test_check_plan_reports_the_gap_and_does_not_block(self):
        with Sandbox() as sb:
            (sb.root / "scopes" / "thing.md").write_text(CARD.format(line="source kinds: papers or press"))
            notes: list[str] = []
            with mock.patch.object(P.wikilocal, "members", lambda c: (["x"] * 20, [])):
                P.check_plan(dict(self.PLAN), P.Run("thing"), notes=notes)
                P.check_plan(dict(self.PLAN), P.Run("thing"))  # a new plan (no notes list) passes too
        self.assertEqual([n for n in notes if n.startswith("source kind gap")],
                         ["source kind gap: the card promises answers from papers or press, and no plan source reads that kind"])

    def test_the_script_writes_and_removes_the_line(self):
        with Sandbox() as sb:
            f = sb.root / "scopes" / "thing.md"
            f.write_text(CARD.format(line="").replace("\n\nA thing", "\nA thing"))
            self.assertTrue(SK.write_card("thing", "source kinds: papers or press"))
            self.assertIn("subtitle: Any thing\nsource kinds: papers or press\n", f.read_text())
            self.assertFalse(SK.write_card("thing", "source kinds: papers or press"))  # idempotent
            self.assertTrue(SK.write_card("thing", None))
            self.assertNotIn("source kinds:", f.read_text())
            f.write_text(f.read_text().rstrip("\n") + "\nsource kinds: press")  # a last line without a newline
            SK.write_card("thing", "source kinds: papers")
            self.assertEqual(P.SOURCE_KINDS_LINE.findall(f.read_text()), ["papers"])
            f.write_text(CARD.format(line="source kinds: none"))
            with self.assertRaisesRegex(ValueError, "vetoed"):
                SK.write_card("thing", "source kinds: press")
            self.assertTrue(SK.vetoed("thing"))

    def test_a_draft_never_copies_the_line_from_its_example(self):
        self.assertNotIn("source kinds:", P.strip_source_kinds(CARD.format(line="source kinds: press")))

    def test_a_promise_must_quote_the_card(self):
        def fake_call(model, prompt, validate, **kw):
            return validate({"cards": [{"id": "thing", "promises": [{"kinds": ["papers", "press"], "quote": self.quote}]}]})
        with Sandbox() as sb, mock.patch.object(SK.llm, "call", fake_call):
            (sb.root / "scopes" / "thing.md").write_text(CARD.format(line=""))
            self.quote = "documented in papers or press"
            self.assertEqual(SK.judge(["thing"], sb.root / "log")["thing"][0]["kinds"], ["papers", "press"])
            for quote, why in (("documented only in the press", "not in the card"),
                               ("press", "three words"),                       # matched inside "compression"
                               ("known only from press leaks", "not in the card"),  # an Out line
                               ("source kinds: papers", "not in the card"),     # the card's own old line
                               ("One-offs documented in", "names no source")):
                (sb.root / "scopes" / "thing.md").write_text(CARD.format(line="source kinds: papers"))
                self.quote = quote
                with self.subTest(quote=quote), self.assertRaisesRegex(ValueError, why):
                    SK.judge(["thing"], sb.root / "log")
        self.assertEqual(SK.line_for([{"kinds": ["press", "papers"]}, {"kinds": ["papers", "press"]}, {"kinds": ["commercial"]}]),
                         "source kinds: papers or press; commercial")


class SweepsDrain(unittest.TestCase):
    """GitHub #3: every finder wrote to the Inbox and nothing ran inbox-triage afterwards. misses.py now drains the
    categories it added lines to, and only those; --no-drain skips it."""

    PASTE = "# nullion missed guesses\n\n## thing · Name a test thing\n- Newone · ×1\n\n## other · Name another\n- Known · ×1\n"

    def run_main(self, argv_extra: list[str]) -> list[str]:
        drained = []

        def fake_triage(cid, prompt, guesses, no_llm, log, *a, **k):
            return MS.Triaged([f"- {g}" for g, _ in guesses], 1 if cid == "thing" else 0, 0, 0)
        with tempfile.TemporaryDirectory() as t:
            src = pathlib.Path(t) / "paste.md"
            src.write_text(self.PASTE)
            fake_it = mock.MagicMock()
            fake_it.triage.side_effect = lambda cid, dry: drained.append(cid) or f"{cid}: drained"
            with mock.patch.object(MS, "triage", fake_triage), mock.patch.object(MS, "paste_evidence", lambda s, c: {k: {} for k in c}), \
                    mock.patch.object(MS, "bank_index", lambda: None), mock.patch.object(sys, "argv", ["misses.py", str(src), *argv_extra]), \
                    mock.patch.object(MS.importlib.util, "module_from_spec", lambda spec: fake_it), \
                    mock.patch.object(MS.importlib.util, "spec_from_file_location", lambda *a: mock.MagicMock()), \
                    mock.patch("builtins.print"):
                MS.main()
        return drained

    def test_drains_only_the_categories_that_grew(self):
        self.assertEqual(self.run_main([]), ["thing"])

    def test_no_drain_skips_it(self):
        self.assertEqual(self.run_main(["--no-drain"]), [])

    def test_a_failed_drain_ends_the_run_non_zero(self):
        fake_it = mock.MagicMock()
        fake_it.triage.side_effect = RuntimeError("judge broke")
        with mock.patch.object(MS.importlib.util, "module_from_spec", lambda spec: fake_it), \
                mock.patch.object(MS.importlib.util, "spec_from_file_location", lambda *a: mock.MagicMock()), \
                mock.patch("builtins.print"):
            fails = MS.drain(["thing"], False)
        self.assertEqual(fails, ["thing: inbox-triage FAILED: RuntimeError: judge broke"])

    def test_a_missing_wikipedia_index_stops_before_any_category(self):
        fake_it = mock.MagicMock()
        fake_it.WL.db.side_effect = SystemExit("no index")
        with mock.patch.object(MS.importlib.util, "module_from_spec", lambda spec: fake_it), \
                mock.patch.object(MS.importlib.util, "spec_from_file_location", lambda *a: mock.MagicMock()), \
                mock.patch("builtins.print"), self.assertRaises(SystemExit):
            MS.drain(["thing", "other"], False)
        fake_it.triage.assert_not_called()


class TriagePrecisionPerLine(unittest.TestCase):
    """GitHub #3 (2026-12-07): display-technology's precision sample failed, so all 52 accepted lines stayed in the
    Inbox, Perovskite LED among them, over a few bad ones. Below the bar twice, every accepted line is now reviewed
    and only the flagged ones are kept out (rejected with the reason since 2026-12-24)."""

    def test_a_failed_sample_reviews_every_line_and_keeps_the_good_ones(self):
        names = [f"Good{k}" for k in range(20)] + [f"Bad{k}" for k in range(5)]
        reviewed = []

        def fake_call(model, prompt, check, **kw):
            lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M) if "Lines:\n" in prompt else []
            if "You sort answers" in prompt:
                return check({"verdicts": [{"n": int(n), "v": "accept", "why": "t"} for n, _ in lines]})
            got = re.findall(r"^- (\S+) \(aliases:", prompt, re.M)
            reviewed.extend(got)
            # Every 3rd good one fails too, so both samples fall below 90%.
            return check({x: {"member": x.startswith("Good") and int(x[4:]) % 3 != 1, "tier_ok": True, "why": "r"} for x in got})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            sb.bank.write_text(sb.bank.read_text().replace("- Zeta (suggested: race)\n", ""))
            for n in names:
                BE.edit("thing", lambda b, n=n: b.add_inbox([n], "race", [PV.record("https://e.org", "test", text=n)]))
            got = TR.triage("thing", False)
            text = sb.bank.read_text()
            rejected = (sb.root / "design" / "inbox-rejected" / "thing.md").read_text()
        good = [n for n in names if n.startswith("Good") and int(n[4:]) % 3 != 1]
        self.assertEqual(sorted(reviewed), sorted(names))  # every accepted line, each once
        self.assertIn(f"accepted {len(good)}", got)
        self.assertIn("every accepted line reviewed", got)
        for n in names:
            self.assertIn(f"- {n} (", text if n in good else rejected)
            self.assertNotIn(f"- {n} (", rejected if n in good else text)
        self.assertIn("- Bad1 (suggested: race) — the precision check: r", rejected)


class TriageUnsticksLines(unittest.TestCase):
    """2026-12-24: the Inbox doubled in a sweep, and much of it was not undecided. 469 lines were aliases of answers in
    play (the target was accepted in the same run, after aliases were matched, or later), 524 had been turned down by the
    precision guard, and 179 were a played name plus a bracket."""

    def run_triage(self, inbox: dict[str, tuple], log: dict | None = None, bad: tuple = ()):
        """inbox: name -> its verdict (v, of?). Returns (bank text, last outcomes, rejected text, names asked)."""
        asked = []

        def fake_call(model, prompt, check, **kw):
            if "Lines:\n" not in prompt:
                got = re.findall(r"^- (.+?) \(aliases:", prompt, re.M)
                return check({x: {"member": x not in bad, "tier_ok": True, "why": "not one"} for x in got})
            lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M)
            asked.extend(name for _, name in lines)
            return check({"verdicts": [{"n": int(n), "v": inbox[name][0], "why": "w",
                                        **({"of": inbox[name][1]} if inbox[name][0] == "alias" else {})} for n, name in lines]})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call), \
                mock.patch.object(P, "run_stages", lambda *a, **k: None):
            sb.bank.write_text(sb.bank.read_text().replace("- Zeta (suggested: race)\n", ""))
            for n in inbox:
                BE.edit("thing", lambda b, n=n: b.add_inbox([n], "race", [PV.record("https://e.org", "test", text=n)]))
            if log:
                (sb.root / "measure" / "thing" / TR.LOG).write_text(json.dumps(log))
            TR.triage("thing", False)
            d = json.loads((sb.root / "measure" / "thing" / TR.LOG).read_text())
            rf = sb.root / "design" / "inbox-rejected" / "thing.md"
            return sb.bank.read_text(), {k: v[-1]["outcome"] for k, v in d.items()}, rf.read_text() if rf.exists() else "", asked

    def test_an_alias_of_a_line_this_run_accepts_folds_into_it(self):
        text, out, _, _ = self.run_triage({"FastPAM1": ("alias", "FastPAM"), "FastPAM": ("accept",)})
        self.assertIn("- FastPAM | FastPAM1 (auto)", text)
        self.assertEqual(out["FastPAM1"], "aliased to FastPAM")

    def test_an_alias_of_a_line_the_guard_turns_down_stays(self):
        text, out, rejected, _ = self.run_triage({"FastPAM1": ("alias", "FastPAM"), "FastPAM": ("accept",)}, bad=("FastPAM",))
        self.assertIn("- FastPAM1 (suggested: race)", text)
        self.assertEqual(out["FastPAM1"], "left: alias of 'FastPAM', which is no tiered answer")
        self.assertIn("- FastPAM (suggested: race) — the precision check: not one", rejected)

    def rec(self, verdict, outcome, **kw):
        return {"when": "2026-12-22", "verdict": verdict, "why": "w", "outcome": outcome, "run": "r", **kw}

    def test_an_earlier_alias_verdict_applies_once_its_target_is_in_play(self):
        log = {"Swift 1": [self.rec("alias", "left: alias of 'Swift', which is no tiered answer", of="Swift")],
               "Nope 1": [self.rec("alias", "left: alias of 'Nope', which is no tiered answer", of="Nope")]}
        text, out, _, asked = self.run_triage({"Swift 1": ("unsure",), "Nope 1": ("unsure",)}, log)
        self.assertIn("- Swift | Swift 1 (auto)", text)
        self.assertNotIn("Swift 1", asked)
        self.assertIn("- Nope 1 (suggested", text)

    def test_what_the_guard_turned_down_before_is_rejected_unless_something_new_was_found(self):
        g = "left: the precision guard flagged it (an API (Out), not a protocol)"
        s = "left: both judges saw it (accept); not asked again until it has new evidence"
        log = {"Old": [self.rec("accept", g, judge="opus", first_why="f", found_n=1), self.rec("accept", s, judge="opus", first_why="f", found_n=1)],
               "New": [self.rec("accept", g, judge="opus", first_why="f", found_n=0)]}
        text, out, rejected, asked = self.run_triage({"Old": ("unsure",), "New": ("unsure",)}, log)
        self.assertIn("- Old (suggested: race) — the precision check: an API (Out), not a protocol", rejected)
        self.assertNotIn("- Old", text)
        self.assertNotIn("Old", asked)
        self.assertIn("New", asked)  # it has evidence the guard never saw
        self.assertIn("- New (suggested", text)

    def test_a_bracketed_title_is_asked_once_and_only_when_its_bare_name_is_in_play(self):
        names = {"Swift (SWFT)": ("alias", "Swift"), "Swift (Taylor)": ("unsure",), "Gone (x)": ("alias", "Gone")}
        text, out, _, asked = self.run_triage(names)
        self.assertIn("- Swift | Swift (SWFT) (auto)", text)
        self.assertEqual(sorted(asked), ["Swift (SWFT)", "Swift (Taylor)"])
        self.assertEqual(out["Swift (Taylor)"], "left: a title for the owner to name")
        self.assertEqual(out["Gone (x)"], "left: a title for the owner to name (not asked)")
        log = {"Swift (Taylor)": [self.rec("unsure", "left: a title for the owner to name")]}
        self.assertEqual(self.run_triage({"Swift (Taylor)": ("unsure",)}, log)[3], [])


class TriageRecordsEveryLine(unittest.TestCase):
    """2026-12-14 (owner, (5) yes): the logs kept only the last 1,500 characters of each reply, so 6,892 lines left in
    the Inboxes had no recorded reason. Every Inbox line now gets its verdict, reason and outcome in
    measure/<id>/inbox-triage.json, newest last."""

    VERDICTS = {"Zeta": ("accept", "a clear member"), "Omega": ("unsure", "can't tell if it ships"),
                "Kappa": ("reject", "a company, not a thing"), "::": ("accept", "the unspecified address"),
                "Alpha two": ("alias", "a spelling of Alpha"), "Swift two": ("alias", "a spelling of Swift")}

    def run_triage(self, confirm_swift_while_judging: bool = False):
        def fake_call(model, prompt, check, **kw):
            if "You are the second judge" in prompt:  # Opus on the unsure lines: unsure too, same reason
                n = len(re.findall(r"^\d+\. ", prompt.split("Lines:\n", 1)[1], re.M))
                return check({"verdicts": [{"n": k, "v": "unsure", "why": "can't tell if it ships"} for k in range(n)]})
            if "You sort answers" in prompt:
                if confirm_swift_while_judging:  # the owner confirms Swift by hand while Sonnet is judging
                    sb.bank.write_text(sb.bank.read_text().replace("- Swift (auto)", "- Swift"))
                lines = re.findall(r"^(\d+)\. (.+?)(?: \(aliases:.*)?$", prompt.split("Lines:\n", 1)[1], re.M)
                return check({"verdicts": [{"n": int(n), "v": self.VERDICTS[name][0], "why": self.VERDICTS[name][1],
                                            **({"of": name.split()[0]} if self.VERDICTS[name][0] == "alias" else {})}
                                           for n, name in lines]})
            return check({x: {"member": True, "tier_ok": True, "why": "t"} for x in ("Zeta", "::")})
        with Sandbox() as sb, mock.patch.object(P, "precision_evidence", lambda run, s, rec=frozenset(): {x["name"]: [] for x in s}), \
                mock.patch.object(TR.llm, "call", fake_call), mock.patch.object(P.llm, "call", fake_call):
            for n in ("::", "Omega", "Kappa", "Alpha two", "Swift two"):
                BE.edit("thing", lambda b, n=n: b.add_inbox([n], "race", [PV.record("https://e.org", "test", text=n)]))
            f = sb.root / "measure" / "thing" / BE.EVIDENCE
            f.write_text(json.dumps({**json.loads(f.read_text()), "Zeta": EV}))
            with mock.patch.object(P, "run_stages", lambda *a, **k: None):
                try:
                    TR.triage("thing", False)
                finally:
                    self.report = (sb.root / "bank" / "reports" / "thing.md").read_text()
                TR.triage("thing", False)  # a second run adds to each remaining line's history
            pf = sb.root / "design" / "aliases" / "inbox-triage-proposals.md"
            self.proposals = pf.read_text() if pf.exists() else ""
            return json.loads((sb.root / "measure" / "thing" / TR.LOG).read_text())

    def test_every_line_has_its_verdict_reason_and_outcome(self):
        d = self.run_triage()
        self.assertEqual(set(d), {"Zeta", "Omega", "Kappa", "::", "Alpha two", "Swift two"})
        self.assertEqual({k: v[0]["outcome"] for k, v in d.items()},
                         {"Zeta": "accepted", "Omega": "left: unsure", "Kappa": "rejected",
                          "::": "left: the game's matcher can't key it", "Swift two": "aliased to Swift",
                          "Alpha two": "left: proposed as an alias of Alpha (a confirmed line: the owner applies)"})
        self.assertEqual(d["Omega"][0]["why"], "can't tell if it ships")
        self.assertEqual(d["Alpha two"][0]["of"], "Alpha")
        # Owner, 2026-12-14: scripts propose aliases for confirmed lines; the line stays and the report lists it.
        self.assertEqual(len(d["Alpha two"]), 2)
        # Review of efe5cc47: a waiting proposal is not judged or proposed again on the next run.
        self.assertEqual(d["Alpha two"][1]["verdict"], "not asked")
        self.assertTrue(d["Alpha two"][1]["outcome"].endswith("; not asked again"))
        self.assertEqual(self.proposals.count("- Alpha two -> Alpha"), 1)
        self.assertIn("Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): Alpha two -> Alpha",
                      self.report)
        self.assertEqual([r["verdict"] for r in d["Omega"]], ["unsure", "unsure"])  # both runs, newest last
        self.assertEqual(len(d["Zeta"]), 1)  # promoted by the first run: the second never saw it

    def test_a_target_confirmed_during_the_calls_gets_a_proposal_not_an_alias(self):
        # Review of efe5cc47: the confirmed set was read before minutes of Sonnet calls, and apply() never rechecked.
        d = self.run_triage(confirm_swift_while_judging=True)
        self.assertTrue(d["Swift two"][0]["outcome"].startswith("left: proposed as an alias of Swift"))
        self.assertIn("- Swift two -> Swift", self.proposals)

    def test_a_line_without_an_outcome_is_a_bug(self):
        with self.assertRaises(TR.TriageError):
            TR.record("thing", [{"i": 0, "names": ["X"]}], {}, {}, "")

    REC = staticmethod(lambda when, out: {"when": when, "verdict": "unsure", "why": "w", "outcome": out, "run": "r"})

    def log_after(self, log: dict, fn) -> dict:
        with Sandbox() as sb:
            f = sb.root / "measure" / sb.cid / BE.TRIAGE_LOG
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps(log))
            ev = sb.root / "measure" / sb.cid / BE.EVIDENCE
            ev.write_text(json.dumps({"Zeta": EV}))
            BE.edit(sb.cid, fn)
            return json.loads(f.read_text())

    def test_a_tier_rename_onto_a_name_with_history_joins_both(self):
        # Review of fedf3fbd: carried as a measurement, the renamed line's history replaced the target's.
        a, b = self.REC("2026-01-01", "aliased to Swift"), self.REC("2026-02-01", "accepted")
        got = self.log_after({"Zed": [a], "Swift": [b]}, lambda bk: bk.rename("Swift", "Zed"))
        self.assertEqual(got, {"Zed": [a, b]})

    def test_an_inbox_rename_carries_the_history(self):
        # Review of fedf3fbd: Inbox renames went only to the evidence store, and the history stayed under the old name.
        a = self.REC("2026-01-01", "left: unsure")
        got = self.log_after({"Zeta": [a]}, lambda bk: bk.rename("Zeta", "Zeta One"))
        self.assertEqual(got, {"Zeta One": [a]})

    def test_a_record_failure_leaves_the_report_written(self):
        # Review of fedf3fbd: record() ran before the report, so a failure there lost both records of what moved.
        def boom(*a, **k):
            raise TR.TriageError("boom")
        with mock.patch.object(TR, "record", boom), self.assertRaises(TR.TriageError):
            self.run_triage()
        self.assertIn("Accepted into their suggested tiers as (auto), no source names them (1): Zeta", self.report)


class MissesScoredAs(unittest.TestCase):
    """GitHub #10 (2026-12-07): the game now logs typo corrections as `- <guess> · ×<n> · scored as <answer>`, so a
    wrong correction (StreamOS scored as SteamOS) reaches the pipeline. The parser used to refuse the whole paste."""

    def test_scored_as_line_parses_to_its_guess(self):
        cats = MS.parse_paste("# nullion missed guesses (copied 2026-12-07)\n\n## operating-system · Name an operating system\n"
                              "- StreamOS · ×2 · scored as SteamOS\n- Plan 10 · ×1\n")
        self.assertEqual(cats["operating-system"]["guesses"], [("StreamOS", 2), ("Plan 10", 1)])


class AgyRunsLean(unittest.TestCase):
    """2026-12-08: agy ran from the repo (reading AGENTS.md -> CLAUDE.md, +3k tokens a call) with
    --dangerously-skip-permissions. It must run from an empty directory, with files pasted into the prompt."""

    def test_agy_call_is_lean(self):
        import llm  # pyright: ignore[reportMissingImports]
        seen = {}

        def fake(cmd, *, stdin=None, cwd=llm.REPO, **_):
            seen.update(cmd=cmd, cwd=cwd, files=sorted(os.listdir(cwd)))
            body = {"files": {"design/x-out.json": {"ok": 1}}}
            return subprocess.CompletedProcess(cmd, 0, json.dumps({"status": "SUCCESS", "response": json.dumps(body),
                                                                   "usage": {"input_tokens": 5, "output_tokens": 1}}), "")
        out = llm.REPO / "design" / "x-out.json"
        with mock.patch.object(llm, "run_group", fake), mock.patch.object(llm, "A_BACKEND", "agy"):
            try:
                got = llm._once("gemini", "Read bank/index.md and write design/x-out.json.", out, None)
            finally:
                out.unlink(missing_ok=True)
        self.assertEqual(got, {"ok": 1})
        self.assertNotEqual(pathlib.Path(seen["cwd"]).resolve(), llm.REPO.resolve())
        self.assertEqual(seen["files"], [])
        self.assertNotIn("--dangerously-skip-permissions", seen["cmd"])
        self.assertIn("===== FILE bank/index.md =====", seen["cmd"][seen["cmd"].index("-p") + 1])


class Align(unittest.TestCase):
    """scripts/bank/align.py (docs/category-card.md): the subtitle sheet parser and the four classes."""

    def test_subtitles(self):
        import align  # pyright: ignore[reportMissingImports]
        sheet = ("- [ ] **1. Name a web attack: Specific to web apps** · `web-attack` · vet risk 9\n"
                 "  - fixes: x\n"
                 "- [x] **2. Name a debugger: A debugger by name** · `debugger`\n"
                 "  - owner: Any debugger, by its own name\n"
                 "- [ ] **3. Name a shading technique: (no subtitle)** · `shading-technique` · vet risk 9\n")
        got = align.parse_subtitles(sheet, {"web-attack": "Name a web attack", "debugger": "Name a debugger",
                                            "shading-technique": "Name a shading technique"})
        self.assertEqual(got, {"web-attack": "Specific to web apps", "debugger": "Any debugger, by its own name"})

    def test_classes(self):
        import align  # pyright: ignore[reportMissingImports]
        self.assertEqual(align.classify(("out", "out"), ("in", "in")), "gap")  # Halstead complexity (spike)
        self.assertEqual(align.classify(("in", "in"), ("out", "out")), "misaligned")  # Proof of Stake (spike)
        self.assertEqual(align.classify(("out", "out"), ("out", "out")), "excluded")
        self.assertEqual(align.classify(("in", "borderline"), ("out", "out")), "split")
        self.assertEqual(align.classify(("in", "in"), ("in", "out")), "split")

    def test_junk(self):
        import align  # pyright: ignore[reportMissingImports]
        self.assertEqual(align.prompt_noun("Name a type of lock (like MCS)"), "lock")
        self.assertEqual(align.junk("fuzzer", "Name a fuzzer"), "the prompt's own noun")  # Phase 0: misaligned
        self.assertEqual(align.junk("Bootloader", "Name a bootloader"), "the prompt's own noun")  # Phase 0: a gap
        self.assertEqual(align.junk("Dennis Ritchie / Ken Thompson", "Name a Turing Award winner"), "two names joined")
        self.assertIsNone(align.junk("TCP/IP", "Name a network protocol"))
        self.assertIsNone(align.junk("kswapd0", "Name a Linux kernel thread"))
        # Panel round 2's misreads:
        self.assertEqual(align.junk("boot loader", "Name a bootloader"), "the prompt's own noun")
        self.assertEqual(align.junk("fuzzing tool", "Name a fuzzer"), "the prompt's own noun")
        self.assertEqual(align.junk("fuzz tester", "Name a fuzzer"), "the prompt's own noun")
        self.assertEqual(align.junk("Vint Cerf and Bob Kahn", "Name a Turing Award winner"), "two names joined")
        self.assertIsNone(align.junk("lockdep", "Name a type of lock"))
        self.assertIsNone(align.junk("Heap corruption", "Name a type of bug"))
        self.assertIsNone(align.junk("Search and replace", "Name a text editor feature"))

    def test_form_candidates(self):
        import align  # pyright: ignore[reportMissingImports]
        entries = [["2017 British Airways outage", "British Airways 2017"], ["Log4Shell"], ["GitHub 2018 outage"]]
        # Round 1: "British Airways" was a gap, but it names an existing line: a missing alias, not a missing answer.
        self.assertEqual(align.form_candidates("British Airways", entries, "it outage"), [entries[0]])
        self.assertEqual(align.form_candidates("Cloudflare outage", entries, "it outage"), [])  # "outage" is the noun


class AlignForms(unittest.TestCase):
    """scripts/bank/align-forms.py: align's form rows become aliases only past the alias pass's mechanical checks."""

    def test_mechanical(self):
        spec = importlib.util.spec_from_file_location("align_forms", ROOT / "scripts" / "bank" / "align-forms.py")
        AF = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
        spec.loader.exec_module(AF)  # pyright: ignore[reportOptionalMemberAccess]
        b = BE.Bank(BE.bank_files()["web-attack"])
        first, second = [e for _, e in b.tiered()][:2]
        words = {"onion"}
        self.assertEqual(AF.mechanical(first.name.upper(), first.name, b, words), "already a key of the entry")
        self.assertEqual(AF.mechanical(second.name, first.name, b, words), f"another entry's key ({second.name})")
        self.assertEqual(AF.mechanical("Onion", first.name, b, words), "a single common English word")  # round 2: onion architecture
        self.assertEqual(AF.mechanical("xq", first.name, b, words), "shorter than 3 characters")
        self.assertIsNone(AF.mechanical("Totally new spelling", first.name, b, words))



SF = load("short_forms", "scripts/bank/short-forms.py")


class ReportsKeepOtherCategories(unittest.TestCase):
    """2026-12-14: a one-category short-forms run rewrote design/aliases/short-forms.md (2,555 lines of the full run
    gone), and a one-category samename --apply rewrote design/merge/applied.md (188 lines of earlier merges gone)."""
    OLD = ("# Short forms (scripts/bank/short-forms.py)\n\n> a note\n\nold totals\n\n| category | x |\n\n"
           "## alpha\n\n- **added** A → Alpha one\n- dropped B → Beta: why\n\n## beta\n\n- guard: no, C → Ceta: why\n")

    def test_a_run_replaces_only_its_own_categories(self):
        md = SF.report(self.OLD, {"beta": ["- dropped D → Delta: why"]}, "Last run: beta", [])
        self.assertIn("## alpha\n\n- **added** A → Alpha one\n- dropped B → Beta: why", md)
        self.assertIn("## beta\n\n- dropped D → Delta: why", md)
        self.assertNotIn("C → Ceta", md)
        self.assertIn("| alpha | 1 | 0 | 0 | 1 |", md)
        self.assertIn("| beta | 0 | 0 | 0 | 1 |", md)
        self.assertIn("> a note", md)
        self.assertIn("All categories: 1 applied to (auto) lines, 0 proposed for confirmed lines (add by hand if right), "
                      "0 rejected by the Sonnet guard, 2 dropped", md)

    def test_a_failed_category_keeps_its_old_section(self):
        # Review of a92f98b2: a category whose guard or proposal step failed got an empty section, erasing the old.
        secs = SF.run_sections(["alpha", "beta"], ["alpha: guard: timed out"], {}, {}, {}, {"alpha": ["x → y: why"]})
        self.assertEqual(secs, {"beta": []})
        md = SF.report(self.OLD, secs, "Last run", ["alpha: guard: timed out"])
        self.assertIn("## alpha\n\n- **added** A → Alpha one", md)
        self.assertIn("## Failed\n\n- alpha: guard: timed out", md)

    def test_a_rerun_keeps_what_an_earlier_run_added(self):
        # 2026-12-14: a full rerun saw the 712 aliases of 2026-12-09 as "already a key" and the report lost them.
        md = SF.report(self.OLD, {"alpha": ["- dropped A → Alpha one: already a key of the answer"]}, "Last run", [])
        self.assertIn("## alpha\n\n- **added** A → Alpha one", md)
        self.assertNotIn("dropped A → Alpha one", md)
        self.assertIn("| alpha | 1 | 0 | 0 | 0 |", md)

    def test_an_answer_with_a_one_word_identifier_alias_is_asked(self):
        # 2026-12-14: phase 0 counted the alias OrdinaryDiffEqNewmark as a word that reaches Newmark-beta.
        text = ("# Name an ODE solver\nid: ode · domain: test · status: approved\n> Anything.\n\n## Off-by-one\n"
                "- Newmark-beta | OrdinaryDiffEqNewmark (auto)\n\n## Bit Flip\n- Flip\n")
        seen = {}

        def fake_match(probes):
            seen.update(probes)
            return {c: {w: ("accepted:Newmark-beta" if w == "OrdinaryDiffEqNewmark" else "rejected") for w in ws}
                    for c, ws in probes.items()}
        with mock.patch.object(SF, "match", fake_match), \
                mock.patch.object(SF.BE, "bank_file", lambda c: pathlib.Path("ode.md")), \
                mock.patch.object(SF.BE, "Bank", lambda p, t=text, real=BE.Bank: real(pathlib.Path("ode.md"), t)):
            self.assertEqual(SF.unreached(["ode"]), {"ode": ["Newmark-beta"]})
        self.assertNotIn("OrdinaryDiffEqNewmark", seen["ode"])

    def test_a_category_with_nothing_left_to_say_leaves(self):
        md = SF.report(self.OLD, {"beta": []}, "Last run: beta", [])
        self.assertNotIn("## beta", md)
        self.assertIn("## alpha", md)

    def test_samename_apply_appends_to_the_log(self):
        sn = load("samename_log", "scripts/bank/samename.py")
        with tempfile.TemporaryDirectory() as td:
            f = pathlib.Path(td) / "applied.md"
            sn.append_applied(f, ["## a (2026-01-01)", "", "- merged X ← Y", ""])
            sn.append_applied(f, ["## b (2026-01-02)", "", "- merged P ← Q", ""])
            text = f.read_text()
        self.assertTrue(text.startswith("# Same-answer fixes applied"))
        self.assertIn("- merged X ← Y", text)
        self.assertIn("- merged P ← Q", text)
        self.assertLess(text.index("X ← Y"), text.index("P ← Q"))


class ShortFormChecks(unittest.TestCase):
    """short-forms.py: a short form must name one answer only, or a guess would score the wrong one."""
    TEXT = """# Name an ODE solver
id: ode · domain: test · status: approved
> Anything.

## Off-by-one
- Graham scan (auto)
- Rosenbrock (auto)

## Heisenbug
- Exponential Rosenbrock methods (auto)
- Lobatto IIIA (auto)
- Lobatto IIIB (auto)
- quick sort engine (auto)
- Cannon.js (auto)
- ASP.NET Web Matrix (auto)
- Bézier Workstation (auto)
- Quokkas (auto)
- Microsoft WebMatrix (auto)
- Watara Bezier (auto)
- Tomy Tutor (auto)
- Mealy machine (auto)
- 3Dlabs GLINT (auto)

## Bit Flip
- Flip

## Inbox
- Verner (suggested: race)
- Zebras (suggested: race)
"""

    def drop(self, alias: str, name: str, by: dict | None = None, prompt: str = "Name an ODE solver") -> str | None:
        b = BE.Bank(pathlib.Path("ode.md"), self.TEXT)
        by = by or {MS.norm(alias): {name}}
        return SF.mechanical(alias, name, b, prompt, by, {"graham", "cannon", "quick", "tutor", "mealy", "glint", "moler"})

    def test_another_answers_key_is_dropped(self):
        self.assertIn("another answer's key", self.drop("Rosenbrock", "Exponential Rosenbrock methods"))

    def test_a_word_shared_with_a_sibling_is_dropped(self):
        self.assertIn("a part of another name too", self.drop("Lobatto", "Lobatto IIIA"))

    def test_an_inbox_key_is_dropped(self):
        self.assertEqual(self.drop("Verner", "Graham scan"), "an Inbox line's key (Verner)")

    def test_the_prompts_noun_and_generic_tails_are_dropped(self):
        self.assertEqual(self.drop("engine", "quick sort engine"), "the prompt's noun or a generic tail")

    def test_the_prompts_own_noun_is_dropped(self):
        self.assertEqual(self.drop("solver", "Graham scan"), "the prompt's noun or a generic tail")

    def test_an_alias_holding_another_answers_name_is_dropped(self):
        self.assertEqual(self.drop("Flip Rosenbrock", "Graham scan"), "holds another answer's name (Flip)")

    def test_a_plural_of_the_answers_own_key_is_already_a_key(self):
        self.assertEqual(self.drop("Graham scans", "Graham scan"), "already a key of the answer")

    def test_under_three_characters_is_dropped(self):
        self.assertEqual(self.drop("IV", "Lobatto IIIA"), "shorter than 3 characters")

    def test_an_alias_that_is_several_words_of_another_name_run_together_is_dropped(self):
        # Review of 787dd541: "WebMatrix" for Microsoft WebMatrix went past "ASP.NET Web Matrix" (raw tokens differ),
        # and the game then scored "Web Matrix" as Microsoft's.
        self.assertEqual(self.drop("WebMatrix", "Microsoft WebMatrix"),
                         "a part of another name too (ASP.NET Web Matrix): it could mean that one")

    def test_an_accented_spelling_of_another_names_word_is_dropped(self):
        self.assertEqual(self.drop("Bezier", "Watara Bezier"),
                         "a part of another name too (Bézier Workstation): it could mean that one")

    def test_a_singular_of_another_answers_key_is_dropped(self):
        self.assertEqual(self.drop("Quokka", "Graham scan"), "a plural or singular of another answer's key (Quokkas)")

    def test_a_singular_of_an_inbox_key_is_dropped(self):
        self.assertEqual(self.drop("Zebra", "Graham scan"), "a plural or singular of an Inbox line's key (Zebras)")

    def test_an_identifier_alias_does_not_stop_the_short_form_question(self):
        # 2026-12-14: Newmark-beta's alias OrdinaryDiffEqNewmark excluded it, so "Newmark" was never asked.
        text = ("# Name an ODE solver\nid: ode · domain: test · status: approved\n> Anything.\n\n## Off-by-one\n"
                "- Newmark-beta | OrdinaryDiffEqNewmark (auto)\n- Fusion 360 | Fusion (auto)\n"
                "- learning vector quantization | LVQ (auto)\n\n## Bit Flip\n- Flip\n")
        got = [e.name for _, e in SF.multiword(BE.Bank(pathlib.Path("ode.md"), text))]
        self.assertEqual(got, ["Newmark-beta"])
        # a model number is not an acronym (review of 231d8075): "Amiga 1200 | 1200" style aliases leave it asked
        text2 = text.replace("- Fusion 360 | Fusion (auto)", "- Sinclair QL | 1984 (auto)")
        self.assertIn("Sinclair QL", [e.name for _, e in SF.multiword(BE.Bank(pathlib.Path("ode.md"), text2))])

    def test_word_runs_join_and_normalize(self):
        self.assertIn("webmatrix", SF.word_runs("ASP.NET Web Matrix"))
        self.assertIn("bezier", SF.word_runs("Bézier Workstation"))
        self.assertNotIn("aspnetmatrix", SF.word_runs("ASP.NET Web Matrix"))

    def test_sibling_probes_are_other_names_runs_starting_like_an_alias(self):
        b = BE.Bank(pathlib.Path("ode.md"), self.TEXT)
        got = SF.sibling_probes(b, {"Microsoft WebMatrix": "WebMatrix"})
        self.assertEqual(got["Web Matrix"], {"ASP.NET Web Matrix"})
        self.assertNotIn("Lobatto", got)
        # the answer getting the alias is not its own sibling: its own "WebMatrix" would read as stolen after the write
        self.assertNotIn("WebMatrix", got)
        self.assertNotIn("Microsoft WebMatrix", got)

    def test_sibling_probes_catch_a_one_edit_capture_in_the_first_letters(self):
        b = BE.Bank(pathlib.Path("ode.md"), self.TEXT)
        self.assertIn("Quokkas", SF.sibling_probes(b, {"Graham scan": "Kuokkas"}))

    def test_a_proper_noun_that_is_also_a_dictionary_word_goes_on(self):
        self.assertIsNone(self.drop("Graham", "Graham scan"))

    def test_a_title_case_dictionary_word_ending_a_product_name_goes_to_the_guard(self):
        # Owner, 2026-12-14: a mechanical drop here (one day in a92f98b2) also took real short forms (Switch for
        # Nintendo Switch, Impala for Apache Impala); the guard judges these, and the owner's sheet reviews them.
        self.assertIsNone(self.drop("Tutor", "Tomy Tutor"))
        self.assertIsNone(self.drop("Mealy", "Mealy machine"))
        self.assertIsNone(self.drop("GLINT", "3Dlabs GLINT"))

    def test_a_dictionary_word_lowercase_in_the_name_is_dropped(self):
        self.assertEqual(self.drop("quick", "quick sort engine"), "a common English word")

    def test_proposed_for_two_answers_is_dropped(self):
        by = {"graham": {"Graham scan", "Cannon.js"}}
        self.assertIn("several answers", self.drop("Graham", "Graham scan", by))

    def test_lowercase_words_keeps_only_lowercase_dictionary_entries(self):
        with tempfile.TemporaryDirectory() as td:  # a fixture word list: the host's dictionary is not the test's
            f = pathlib.Path(td) / "words"
            f.write_text("cannon\nRosenbrock\nGraham\nquick\n")
            with mock.patch.object(SF.AP, "WORDS_FILE", f):
                self.assertEqual(SF.lowercase_words(), {"cannon", "quick"})
            with mock.patch.object(SF.AP, "WORDS_FILE", pathlib.Path(td) / "missing"):
                with self.assertRaises(SystemExit):
                    SF.lowercase_words()


AL = load("align_for_tests", "scripts/bank/align.py")


class AlignFormJudge(unittest.TestCase):
    """align's form judge: Haiku may answer with a candidate's other name ("BC1" for DXT1 | BC1). That crashed the
    step 3 recheck twice (texture-compression-format, elliptic-curve, 2026-12-09); it maps to the first name."""

    def run_forms(self, reply):
        entries = [["DXT1", "BC1", "S3TC DXT1"], ["BC4"]]
        captured = {}

        def fake(model, prompt, ok, log=None):
            captured["out"] = ok(reply)
            return captured["out"]
        with mock.patch.object(AL.llm, "call", fake):
            return AL.forms("Name a texture compression format", ["BC1 SRGB"], entries, pathlib.Path("/dev/null"))

    def test_an_alias_of_a_candidate_maps_to_its_first_name(self):
        self.assertEqual(self.run_forms({"BC1 SRGB": "BC1"}), {"BC1 SRGB": "DXT1"})

    def test_a_name_of_no_candidate_is_still_refused(self):
        with self.assertRaises(ValueError):
            self.run_forms({"BC1 SRGB": "ETC2"})

    def test_none_means_no_form(self):
        self.assertEqual(self.run_forms({"BC1 SRGB": None}), {})


class AliasPassApproved(unittest.TestCase):
    """2026-12-14: in an approved category the alias pass only proposed, so 3,632 proposals for (auto) lines never
    reached the bank (ReDoS for web-attack's Regular expression denial of service), and a line inbox-triage promoted
    got none from the aliases stage it reruns. Now an approved category's (auto) lines take what the matcher leaves
    free and the Sonnet guard says yes to, checked again on the bank as written; confirmed lines only get proposals."""

    PROPOSED = {"Swift": ["Swift-X"], "Plain": ["Plain-Q"], "Echo-ish": ["Echoish Taken"], "Alpha": ["Alpha-Z"]}

    def fake_sf(self, verdicts: dict, now=None, before=None, after=None, after2=None, real_siblings=False):
        """short-forms.py stubbed. The matcher answers its calls in run()'s order: the check before the guard (`now`),
        the other answers' words before the write (`before`, only when there are sibling probes), the check after the
        write (`after`) and, after a drop, the second check (`after2`, default `after`). Unlisted guesses: rejected."""
        tables = [now or {}] + ([before or {}] if real_siblings else []) + [after or {}, after2 if after2 is not None else (after or {})]

        class SF:
            @staticmethod
            def match(probes):
                (cid, gs), = probes.items()
                table = tables.pop(0)
                return {cid: {g: table.get(g, "rejected") for g in gs}}

            @staticmethod
            def guard(cid, prompt, rows, bank, links, common, log, template, label, wiki_of=None):
                assert label == "other name" and "OTHER NAME" in template and wiki_of is not None
                self.guarded_rows = rows
                return {f"{r['name']}\t{r['alias']}": verdicts[r["alias"]] for r in rows}

            links_of = staticmethod(lambda cid: {})
            lowercase_words = staticmethod(lambda: set())
            sibling_probes = staticmethod(load("short_forms_sib", "scripts/bank/short-forms.py").sibling_probes
                                          if real_siblings else (lambda bank, aliases: {}))
        return SF

    SOURCES: dict = {}  # {answer: {alias: [evidence]}}: what the stubbed alias-sources finds

    def alias_pass(self, sb, sf, bare=False, rejudge=False, report=None, dictionary=frozenset()):
        AP = load("alias_pass_approved", "scripts/bank/alias-pass.py")
        stub = mock.Mock()  # alias-sources.py without the network
        stub.ensure = lambda cid, answers, extra=(): {"names": {}}
        stub.candidates = lambda cid, entries, c: ({n: a for n, a in self.SOURCES.items()
                                                    if n in {e["name"] for e in entries}}, {})
        stub.evidence = lambda a, c: "no article"
        with mock.patch.object(AP, "ask", lambda cid, b, chunk, q=None: {"aliases": {
                e["name"]: self.PROPOSED[e["name"]] for e in chunk if e["name"] in self.PROPOSED}}), \
                mock.patch.object(AP, "short_forms", lambda: sf), mock.patch.object(AP, "OUT", sb.root / "aliases"), \
                mock.patch.object(AP, "AS", stub), mock.patch.object(AP, "REPORT_BEFORE", lambda cid: report):
            got = AP.run(sb.cid, False, set(dictionary), bare, rejudge=rejudge)
        return got, sb.bank.read_text(), (sb.root / "aliases" / f"{sb.cid}.md").read_text()

    def test_an_approved_auto_line_gets_what_the_guard_says_yes_to(self):
        with Sandbox() as sb:
            sf = self.fake_sf({"Swift-X": ["yes", "real"], "Plain-Q": ["no", "invented"], "Alpha-Z": ["yes", "real"]},
                              now={"Echoish Taken": "accepted:Alpha"}, after={"Swift-X": "accepted:Swift"})
            got, text, report = self.alias_pass(sb, sf)
        self.assertIn("- Swift | Swift-X (auto)\n", text)
        self.assertIn("- Plain (auto)\n", text)  # the guard's no
        self.assertIn("- Echo-ish (auto)\n", text)  # the matcher gives it to another answer
        self.assertIn("- Alpha | alpha-alias\n", text)  # a confirmed line: proposal only
        self.assertEqual((got["applied"], got["refused"], got["proposed"]), (1, 1, 1))
        self.assertIn("Plain | Plain-Q: invented", report)
        self.assertIn("Alpha: + Alpha-Z [memory] (confirmed line)", report)  # guarded too (review of #14)
        self.assertIn("Alpha", [r["name"] for r in self.guarded_rows])
        self.assertIn("gives it to another answer today (accepted:Alpha)", report)

    def test_a_proposal_the_matcher_only_corrects_to_another_answer_reaches_the_guard(self):
        # GitHub #14: "Android Q" (Android 10) was dropped because the matcher corrected it to "Android" today; an
        # exact alias beats a correction, so the guard judges it, told where the matcher sends it now.
        self.PROPOSED = {**type(self).PROPOSED, "Echo-ish": ["Alpha Echo"]}
        with Sandbox() as sb:
            sf = self.fake_sf({"Alpha Echo": ["yes", "real"], "Swift-X": ["no", "x"], "Plain-Q": ["no", "x"],
                               "Alpha-Z": ["no", "x"]}, now={"Alpha Echo": "corrected:Alpha"},
                              after={"Alpha Echo": "accepted:Echo-ish"})
            got, text, report = self.alias_pass(sb, sf)
        row = next(r for r in self.guarded_rows if r["alias"] == "Alpha Echo")
        self.assertEqual(row["corrects_to"], "Alpha")
        self.assertIn("- Echo-ish | Alpha Echo (auto)\n", text)
        self.assertNotIn("gives it to another answer today", report)

    def test_a_misspelling_of_another_answer_stays_dropped(self):
        # Review of #14: "Kubernets" for K3s corrects to Kubernetes; written as an exact key, it would score a typo of
        # Kubernetes as K3s, and verify() probes only real name words, so it could not see it. Only "the other
        # answer's name plus more" (androidq from android) goes on to the guard.
        self.PROPOSED = {**type(self).PROPOSED, "Echo-ish": ["Alpah"]}
        with Sandbox() as sb:
            sf = self.fake_sf({"Alpah": ["yes", "real"], "Swift-X": ["no", "x"], "Plain-Q": ["no", "x"],
                               "Alpha-Z": ["no", "x"]}, now={"Alpah": "corrected:Alpha"})
            got, text, report = self.alias_pass(sb, sf)
        self.assertNotIn("Alpah", [r["alias"] for r in self.guarded_rows])
        self.assertIn("- Echo-ish (auto)\n", text)
        self.assertIn("Echo-ish | Alpah: the matcher gives it to another answer today (corrected:Alpha)", report)

    def test_the_guard_keeps_rare_apart_from_unconfirmed(self):
        # GitHub #14, held-out sample 3: with the rarity rule alone the guard said yes to memory names it could not
        # confirm (e-INR, an invented mdsf expansion) that the old guard refused. Rare stays fine; unconfirmed is a no.
        AP = load("alias_pass_prompt", "scripts/bank/alias-pass.py")
        self.assertIn(AP.pipeline.ALIAS_RARE_OK, AP.ALIAS_GUARD)
        self.assertIn("Rare is not unconfirmed", AP.ALIAS_GUARD)
        self.assertIn("invented until known", AP.ALIAS_GUARD)

    def test_a_promoted_line_gets_aliases_from_the_names_stage(self):
        # inbox-triage reruns the pipeline's aliases stage (alias-pass --bare-only) after promoting: an approved
        # category's newly promoted (auto) line, which has no alias yet, must come out with one.
        self.assertIn("aliases", TR.NAME_STAGES)
        self.assertIn('"bank/alias-pass.py", run.cid, "--bare-only"', (ROOT / "scripts/bank/pipeline.py").read_text())
        with Sandbox() as sb:
            BE.write(sb.bank, sb.bank.read_text(), sb.bank.read_text().replace("- Zeta (suggested: race)\n", "")
                     .replace("## Bit Flip", "- Zeta (auto)\n\n## Bit Flip"), index=False)
            self.PROPOSED = {"Zeta": ["Zeta-Q"]}
            sf = self.fake_sf({"Zeta-Q": ["yes", "real"]}, after={"Zeta-Q": "accepted:Zeta"})
            _, text, _ = self.alias_pass(sb, sf, bare=True)
        self.assertIn("- Zeta | Zeta-Q (auto)", text)

    def test_an_alias_the_matcher_does_not_resolve_after_the_write_is_dropped(self):
        with Sandbox() as sb:
            sf = self.fake_sf({"Swift-X": ["yes", "real"], "Plain-Q": ["no", "x"], "Echoish Taken": ["no", "x"],
                               "Alpha-Z": ["no", "x"]},
                              after={"Swift-X": "accepted:Plain"})
            got, text, report = self.alias_pass(sb, sf)
        self.assertIn("- Swift (auto)\n", text)
        self.assertEqual(got["applied"], 0)
        self.assertIn("Swift | Swift-X: the matcher gives it accepted:Plain after the write (written, then dropped)", report)

    def test_a_failure_that_survives_the_drop_fails_the_run(self):
        with Sandbox() as sb:
            sf = self.fake_sf({"Swift-X": ["yes", "x"], "Plain-Q": ["yes", "x"], "Echoish Taken": ["no", "x"],
                               "Alpha-Z": ["no", "x"]},
                              after={"Swift-X": "accepted:Plain", "Plain-Q": "accepted:Plain"},
                              after2={"Plain-Q": "accepted:Swift"})
            with self.assertRaisesRegex(ValueError, "still fail the matcher"):
                self.alias_pass(sb, sf)

    def test_an_alias_that_captures_another_answers_own_word_is_dropped(self):
        # Review of 2026-12-14: the sibling probes were built from {answer: alias}, so of an answer's two aliases only
        # the last was probed. "Plainy" (one edit from Plain's own name) comes first here and must still be caught.
        self.PROPOSED = {"Swift": ["Plainy", "Swift-X"]}
        with Sandbox() as sb:
            sf = self.fake_sf({"Plainy": ["yes", "x"], "Swift-X": ["yes", "x"]}, real_siblings=True,
                              before={"Plain": "accepted:Plain"},
                              after={"Plainy": "accepted:Swift", "Swift-X": "accepted:Swift", "Plain": "corrected:Swift"},
                              after2={"Plain": "accepted:Plain"})
            got, text, report = self.alias_pass(sb, sf)
        self.assertIn("- Swift (auto)\n", text)  # both of Swift's new aliases go: one of them takes Plain's word
        self.assertIn("'Swift' would take 'Plain', a word of Plain (was accepted:Plain)", report)

    def test_an_answers_own_word_moving_to_it_is_no_capture(self):
        # 2026-12-14 run: "ECC" (a word of ECC memory) went from rejected to ECC memory itself; that failed 35 categories.
        # Swift's "Plainy" brings Plain's own word in as a probe; Plain itself also gets an alias.
        self.PROPOSED = {"Swift": ["Plainy"], "Plain": ["Plainz"]}
        with Sandbox() as sb:
            sf = self.fake_sf({"Plainy": ["yes", "x"], "Plainz": ["yes", "x"]}, real_siblings=True,
                              before={"Plain": "rejected"},
                              after={"Plainy": "accepted:Swift", "Plainz": "accepted:Plain", "Plain": "accepted:Plain"})
            got, text, _ = self.alias_pass(sb, sf)
        self.assertEqual(got["applied"], 2)
        self.assertIn("- Plain | Plainz (auto)", text)

    def test_a_draft_still_applies_without_the_guard(self):
        with Sandbox() as sb:
            sb.bank.write_text(sb.bank.read_text().replace("status: approved", "status: draft"))

            class NoSF:
                def __getattr__(self, k):
                    raise AssertionError(f"a draft must not reach short-forms.{k}")
            got, text, _ = self.alias_pass(sb, NoSF())
        self.assertIn("- Swift | Swift-X (auto)", text)
        self.assertEqual(got["refused"], 0)

    def test_source_candidates_reach_the_guard_with_their_evidence(self):
        # GitHub #14: DC333 was in the MicroVAX 78032 article's first sentence and on Wikidata; no stage read either.
        with Sandbox() as sb:
            self.PROPOSED = {}
            self.SOURCES = {"Swift": {"DC333": ['lead: "The Swift (otherwise known as the DC333) is..."',
                                                "Wikidata alias"]}}
            sf = self.fake_sf({"DC333": ["yes", "its part number"]}, after={"DC333": "accepted:Swift"})
            got, text, report = self.alias_pass(sb, sf)
        self.assertIn("- Swift | DC333 (auto)", text)
        self.assertEqual(self.guarded_rows[0]["found"][1], "Wikidata alias")
        self.assertIn("Swift: + DC333 [lead, Wikidata]", report)
        self.assertEqual(got["source_candidates"], 1)

    def test_an_acronym_that_is_a_dictionary_word_reaches_the_guard(self):
        # GitHub #14: 157 all-caps acronyms (TST, IDA, ARC) were dropped as "a common English word".
        with Sandbox() as sb:
            self.PROPOSED, self.SOURCES = {"Swift": ["TST"]}, {}
            sf = self.fake_sf({"TST": ["yes", "its initialism"]}, after={"TST": "accepted:Swift"})
            _, text, _ = self.alias_pass(sb, sf, dictionary={"tst"})
        self.assertIn("- Swift | TST (auto)", text)

    def test_drop_reasons_by_status(self):
        AP = load("alias_pass_drop", "scripts/bank/alias-pass.py")
        n = AP.misses.norm
        own = {"BCPL": {n("BCPL")}, "BASIC": {n("BASIC")}}
        owner_of = {n("BCPL"): "BCPL", n("BASIC"): "BASIC"}
        args = lambda a: (a, "BCPL", own, owner_of, set(), {n(a): {"BCPL"}}, {"tst", "basic", "cat"})  # noqa: E731
        long = "Basic Combined Programming Language"  # holds BASIC, another entry: was dropped (#14)
        self.assertIsNone(AP.drop_reason(*args(long), approved=True))
        self.assertIn("contains another entry", AP.drop_reason(*args(long), approved=False))
        self.assertIsNone(AP.drop_reason(*args("TST"), approved=True))
        self.assertEqual(AP.drop_reason(*args("TST"), approved=False), "a common English word")
        self.assertEqual(AP.drop_reason(*args("cat"), approved=True), "a common English word")


    def test_rejudge_re_asks_earlier_drops_and_refusals(self):
        report = ("# Alias pass: x\n\n## Refused by the Sonnet guard\n\n- Plain | Plain Old Name: rarely used\n\n"
                  "## Dropped by the checks\n\n- Swift | Swift BASIC Thing: contains another entry's name ('BASIC'): x\n"
                  "- Swift | sw: shorter than 3 characters\n")
        with Sandbox() as sb:
            self.PROPOSED, self.SOURCES = {}, {}
            sf = self.fake_sf({"Plain Old Name": ["yes", "former name"], "Swift BASIC Thing": ["no", "a sibling"]},
                              after={"Plain Old Name": "accepted:Plain"})
            _, text, report_out = self.alias_pass(sb, sf, rejudge=True, report=report)
        self.assertIn("- Plain | Plain Old Name (auto)", text)
        self.assertEqual(sorted(r["alias"] for r in self.guarded_rows), ["Plain Old Name", "Swift BASIC Thing"])
        self.assertIn("- Plain: + Plain Old Name [earlier]", report_out)


AS = load("alias_sources", "scripts/bank/alias-sources.py")


class AliasSources(unittest.TestCase):
    """GitHub #14: other names from the answer's own article (lead bold, redirects) and Wikidata, as candidates."""

    LEAD = "<b>MicroVAX 78032</b> (otherwise known as the <b>DC333</b>) is a microprocessor developed by DEC."

    def cache(self, **arts):
        return {"articles": arts, "names": {}}

    def art(self, title, lead="", redirects=None, wikidata=None, **kw):
        return {"title": title, "missing": False, "lead": lead, "redirects": redirects or {}, "wikidata": wikidata or [],
                "fetched": "2026-12-19", **kw}

    def own(self, name, url_title, art):
        return AS.own_article(name, [], "https://en.wikipedia.org/wiki/" + url_title.replace(" ", "_"),
                              self.cache(**{url_title: art}))

    def test_own_article_gate(self):
        self.assertEqual(self.own("MicroVAX 78032", "MicroVAX 78032", self.art("MicroVAX 78032"))[1], "title")
        self.assertEqual(self.own("SW26010", "Sunway SW26010", self.art("Sunway SW26010"))[1], "title holds the name")
        # links that point at a parent article (~10% of bank/links): their names belong to something else
        self.assertIsNone(self.own("LR35902", "Game Boy#Hardware", self.art("Game Boy"))[0])
        self.assertIsNone(self.own("PureDarwin", "Darwin (operating system)", self.art("Darwin (operating system)"))[0])
        self.assertIn("narrower", self.own("watchOS 1", "WatchOS", self.art("WatchOS"))[1])
        self.assertIn("another subject", self.own("Qdrant", "Vector database", self.art("Vector database"))[1])
        self.assertEqual(self.own("ACE", "Access Database Engine",
                                  self.art("Access Database Engine", lead="the <b>ACE</b> engine"))[1],
                         "named in bold in the lead")
        self.assertIsNone(self.own("Mica", "Mica", self.art("Mica", disambiguation=True))[0])
        # review of #14: whole words, not substrings ("dart" is in "dartmouthbasic")
        self.assertIsNone(self.own("Dart", "Dartmouth BASIC", self.art("Dartmouth BASIC"))[0])
        self.assertIsNone(self.own("Go", "Google", self.art("Google"))[0])

    def test_a_name_no_title_can_hold_is_cached_as_no_article(self):
        # review of #14: "C#" was skipped by fetch_names and never cached, so evidence() crashed the category
        with mock.patch.object(AS, "query_all", lambda p: [{"_normalized": [], "_redirects": []}]), \
                mock.patch.object(AS, "page_rcats", lambda titles: {}):
            got = AS.fetch_names(["C#", "F#"])
        self.assertEqual(AS.evidence("C#", {"names": got}), "no article")

    def test_candidates_and_their_filters(self):
        art = self.art("MicroVAX 78032", lead=self.LEAD, wikidata=["DC333", "MicroVAX 78032 Inc."],
                       redirects={"DC333": [], "MicroVAX 78033": ["Redirects from related words"],
                                  "Microvax 78032": ["Redirects from other capitalisations"],
                                  "MicroVAX 78032 (chip)": [], "microvax78032.com": [], "MicroVAX 78032 II": [],
                                  "uVAX 78032 chip": []})
        with mock.patch.object(AS, "links_of", lambda cid: {"MicroVAX 78032": "https://en.wikipedia.org/wiki/MicroVAX_78032"}):
            got, skipped = AS.candidates("x", [{"name": "MicroVAX 78032", "aliases": []}],
                                         self.cache(**{"MicroVAX 78032": art}))
        als = got["MicroVAX 78032"]
        self.assertEqual(sorted(als), ["DC333", "uVAX 78032 chip"])
        self.assertTrue(als["DC333"][0].startswith('lead: "MicroVAX 78032 (otherwise known as the DC333)'))
        self.assertEqual(als["DC333"][1:], ["Wikidata alias", "Wikipedia redirect to 'MicroVAX 78032'"])
        self.assertEqual(skipped, {})

    def test_saves_merge_with_the_file_on_disk(self):
        # 2026-12-19: two processes on one category each saved their own copy; the later save dropped the other's
        # entries, and own_article raised on them.
        with tempfile.TemporaryDirectory() as td, mock.patch.object(AS, "CACHE", pathlib.Path(td)):
            AS.save("x", {"articles": {"A": {"title": "A"}}, "names": {}})
            AS.save("x", {"articles": {"B": {"title": "B"}}, "names": {"n": {"to": None}}})
            got = AS.load("x")
        self.assertEqual(sorted(got["articles"]), ["A", "B"])
        self.assertEqual(list(got["names"]), ["n"])

    def test_evidence_reads_the_cache(self):
        c = {"names": {"ReDoS": {"to": "ReDoS", "redirect": False, "disambiguation": False, "rcats": []},
                       "Alice": {"to": "Alice", "redirect": False, "disambiguation": True, "rcats": []},
                       "JPS": {"to": "Jump point search", "redirect": True, "disambiguation": False,
                               "rcats": ["Redirects from initialisms"]},
                       "Zork9": {"to": None, "redirect": False, "disambiguation": False, "rcats": []}}}
        self.assertEqual(AS.evidence("ReDoS", c), 'article "ReDoS"')
        self.assertEqual(AS.evidence("Alice", c), '"Alice" is a disambiguation page')
        self.assertEqual(AS.evidence("JPS", c), 'redirects to "Jump point search" (Redirects from initialisms)')
        self.assertEqual(AS.evidence("Zork9", c), "no article")
        with self.assertRaises(KeyError):
            AS.evidence("unseen", c)



class AlignHybridsHelpers(unittest.TestCase):
    """align-hybrids.py (GitHub #9): a port line's protocol name, and the examples an Out line rewrite must keep."""

    @classmethod
    def setUpClass(cls):
        cls.m = load("align_hybrids_for_tests", "scripts/bank/align-hybrids.py")

    def test_protocol_name_skips_port_numbers(self):
        self.assertEqual(self.m.protocol_name(["110", "POP3", "port 110", "Post Office Protocol"]), "Post Office Protocol")
        self.assertEqual(self.m.protocol_name(["9418", "git"]), "git")
        with self.assertRaises(AssertionError):
            self.m.protocol_name(["110", "port 110"])

    def test_examples_are_names_not_prose(self):
        line = ("- Generic static site generators: Hugo, Jekyll are out unless a documentation generator is their named "
                "purpose (MkDocs and VitePress stay in).")
        self.assertEqual(self.m.examples(line), ["MkDocs", "VitePress", "Hugo", "Jekyll"])
        self.assertEqual(self.m.examples("- Pure profilers that sample or count without recording a trace."), [])


class RefreshClones(unittest.TestCase):
    """fetch-corpora.py --refresh-clones (2026-12-18): corpus clones were fetched once and never updated, so names
    added upstream after that could never be mined. A refresh moves each clone to its branch tip, keeps its sparse
    patterns, moves a DONE stamp with it, and refuses a clone with local edits instead of discarding them."""

    @classmethod
    def setUpClass(cls):
        cls.FC = load("fetch_corpora_for_tests", "scripts/fetch-corpora.py")

    def git(self, cwd, *a):
        env = {**os.environ, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t", "GIT_COMMITTER_NAME": "t",
               "GIT_COMMITTER_EMAIL": "t@t", "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}
        return subprocess.run(["git", "-C", str(cwd), *a], check=True, capture_output=True, text=True, env=env).stdout

    def commit(self, up, files):
        for rel, text in files.items():
            (up / rel).parent.mkdir(parents=True, exist_ok=True)
            (up / rel).write_text(text)
        self.git(up, "add", "-A")
        self.git(up, "commit", "-q", "-m", "c")

    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        self.up = self.tmp / "upstream"
        self.up.mkdir()
        self.git(self.up, "init", "-q", "-b", "main")
        self.commit(self.up, {"man/a.2": "old", "other/x": "x"})
        self.clone = self.tmp / "corpora" / "src" / "thing"
        self.clone.parent.mkdir(parents=True)
        self.git(self.tmp, "clone", "-q", "--depth", "1", "--no-checkout", f"file://{self.up}", str(self.clone))
        self.git(self.clone, "sparse-checkout", "set", "--no-cone", "/man/")
        self.git(self.clone, "checkout", "-q")

    def tearDown(self):
        import shutil
        shutil.rmtree(self.tmp)

    def test_moves_to_tip_and_keeps_sparse_patterns(self):
        self.commit(self.up, {"man/a.2": "new", "man/b.2": "added upstream", "other/y": "y"})
        old, new = self.FC.refresh_clone(self.clone)
        self.assertNotEqual(old, new)
        self.assertEqual((self.clone / "man" / "b.2").read_text(), "added upstream")
        self.assertFalse((self.clone / "other").exists(), "the sparse patterns must survive the refresh")
        self.assertIn(f" main {self.git(self.up, 'rev-parse', 'HEAD').strip()} ",
                      (self.clone / ".git" / "nullion-fetched").read_text())

    def test_done_stamp_follows_the_new_commit(self):
        (self.clone / "DONE").write_text("0" * 40 + " 2026-11-27T00:00:00Z\n")
        (self.clone / "DONE.source.json").write_text(json.dumps(
            {"url": "u", "fetched": "then", "bytes": 67, "note": "commit abc 2026-11-27T00:00:00Z; sparse ['/man/']"}))
        self.commit(self.up, {"man/a.2": "new"})
        self.FC.refresh_clone(self.clone)
        head = self.git(self.up, "rev-parse", "HEAD").strip()
        self.assertTrue((self.clone / "DONE").read_text().startswith(head))
        meta = json.loads((self.clone / "DONE.source.json").read_text())
        self.assertTrue(meta["note"].startswith(f"commit {head} "), meta["note"])
        self.assertTrue(meta["note"].endswith("; sparse ['/man/']"))
        self.assertNotEqual(meta["fetched"], "then")

    def test_local_edit_is_refused_not_discarded(self):
        (self.clone / "man" / "a.2").write_text("my edit")
        self.commit(self.up, {"man/a.2": "new"})
        with self.assertRaisesRegex(RuntimeError, "local changes"):
            self.FC.refresh_clone(self.clone)
        self.assertEqual((self.clone / "man" / "a.2").read_text(), "my edit")

    def test_case_collisions_are_not_local_edits(self):
        # linux tracks xt_CONNMARK.h beside xt_connmark.h; macOS checks out one, git reports the pair as modified
        got = self.FC.case_collisions(["net/xt_CONNMARK.h", "net/xt_connmark.h", "net/xt_DSCP.h", "README"])
        self.assertEqual(got, {"net/xt_CONNMARK.h", "net/xt_connmark.h"})

    def test_finds_clones_one_and_two_levels_down(self):
        (self.tmp / "corpora" / "kernel" / "linux" / ".git").mkdir(parents=True)
        (self.tmp / "corpora" / "wikipedia").mkdir()
        got = [p.relative_to(self.tmp / "corpora").as_posix() for p in self.FC.corpus_clones(self.tmp / "corpora")]
        self.assertEqual(got, ["kernel/linux", "src/thing"])


class JevSurvivesADroppedConnection(unittest.TestCase):
    """2026-12-22: one connection reset ended win32-api-function's scoring, and every score already paid for was lost."""

    def setUp(self):
        from unittest import mock
        self.F = P.load_module("familiarity", ROOT / "scripts" / "sources" / "familiarity.py")
        self.enterContext(mock.patch.dict(os.environ, {"TYPESAFE_API_KEY": "test"}))
        self.enterContext(mock.patch.object(self.F.time, "sleep"))
        self.enterContext(mock.patch.object(self.F, "JEV_JOBS", 1))
        self.mock = mock
        self.answers = [{"name": f"a{i}", "aliases": []} for i in range(self.F.JEV_BATCH + 1)]  # two requests

    @staticmethod
    def reply(req, timeout):
        qs = json.loads(req.data)["questions"]
        return io.BytesIO(json.dumps({"answers": {q: {"score": 1.0, "confidence": 0.9} for q in qs}}).encode())

    def test_a_reset_is_retried(self):
        reset = urllib.error.URLError(ConnectionResetError(54, "reset"))
        calls = []

        def once(req, timeout):
            calls.append(1)
            if len(calls) == 1:
                raise reset
            return self.reply(req, timeout)
        with self.mock.patch.object(self.F.urllib.request, "urlopen", once):
            self.assertEqual(len(self.F.jev("p", self.answers, {})), len(self.answers))
        self.assertEqual(len(calls), 3)

    def test_a_lasting_failure_raises_and_keeps_what_was_scored(self):
        def second_fails(req, timeout):
            if len(json.loads(req.data)["questions"]) == 1:
                raise urllib.error.URLError(ConnectionResetError(54, "reset"))
            return self.reply(req, timeout)
        with tempfile.TemporaryDirectory() as d:
            path = pathlib.Path(d) / "jev.json"
            with self.mock.patch.object(self.F.urllib.request, "urlopen", second_fails):
                with self.assertRaises(urllib.error.URLError):
                    self.F.jev("p", self.answers, {}, path)
            self.assertEqual(len(json.loads(path.read_text())), self.F.JEV_BATCH)


class FindsReachTheJudges(unittest.TestCase):
    """2026-12-22: names found by read-only checks, or read by the game as another thing, were never judged."""
    SP = load("sibling_pass", "scripts/bank/sibling-pass.py")
    GF = load("gap_finds", "scripts/bank/gap-finds.py")

    def test_only_the_same_thing_is_left_out(self):
        from unittest import mock
        reply = [{"n": 1, "same": True}, {"n": 2, "same": False}, {"n": 3, "same": None}]

        def call(model, prompt, check):
            check(reply)
            return reply
        with mock.patch.object(self.SP.llm, "call", call):
            got = self.SP.different("operating-system", [("Redox OS", "Redox"), ("DIPS", "DIP-DOS"), ("Unity", "UOS")])
        self.assertEqual(got, ["DIPS", "Unity"])

    def test_vet_bank_gaps_are_routed(self):
        with tempfile.TemporaryDirectory() as d:
            j = pathlib.Path(d) / "run" / "judge"
            j.mkdir(parents=True)
            (j / "lock.json").write_text(json.dumps({"rejected": [
                {"guess": "seqlock", "verdict": "bank-gap", "why": "real"}, {"guess": "door", "verdict": "fair", "why": "no"}]}))
            self.assertEqual({c: list(v) for c, v in self.GF.vet(pathlib.Path(d)).items()}, {"lock": ["seqlock"]})

    def test_source_gap_keeps_unsure_and_drops_played_and_refused(self):
        def x(name, match="rejected", via=None, member=True):
            return {"name": name, "aliases": [], "by": [["m", 0]], "match": match, "via_alias": via, "member": member}
        got = self.GF.source_gap({"lock": {str(i): v for i, v in enumerate([
            x("a"), x("b", member="unsure"), x("c", member=False), x("d", "accepted:d"), x("e", via="accepted:f")])}})
        self.assertEqual(list(got["lock"]), ["a", "b"])

    def test_a_readme_gives_its_items(self):
        got = self.GF.text_items("# Tools\n- [Coz](https://x) - causal\n* **Tracy** frame profiler\n| [perf](y) | z |\n"
                                 "  - name: Vitess\nsee [the docs](q)\n")
        self.assertEqual(got, ["Coz", "Tracy", "perf", "Vitess"])

    def test_only_a_list_of_the_category_is_taken_whole(self):
        from unittest import mock
        def src(ref, hits):
            return {"kind": "url", "ref": ref, "check": {"hits": hits}}
        runs = [{"cid": "lock", "gaps": [{"sources": [src("good", ["x", "y"]), src("broad", ["x", "y"]), src("one-hit", ["x"])]}]}]
        pages = {"good": ["a", "b", "c", "new"], "broad": ["a", "b", "c", *(f"junk{i}" for i in range(100))]}
        with mock.patch.object(self.GF, "list_items", lambda s: pages[s["ref"]]), \
                mock.patch.object(self.GF.misses, "playable_keys", lambda text: {"a", "b", "c"}):
            found, notes = self.GF.lists(runs)
        self.assertEqual({c: list(v) for c, v in found.items()}, {"lock": ["new"]})
        self.assertEqual(len(notes), 2)


class SyscallTables(unittest.TestCase):
    ST = load("syscall_tables", "scripts/bank/syscall-tables.py")

    def test_rows_without_placeholders(self):
        text = ("# <number> <abi> <name> <entry point>\n0\tcommon\tosf_syscall\talpha_syscall_zero\n17\tn64\treserved17\t\tsys_ni\n"
                "137\tcommon\tafs_syscall\n6  o32  close  sys_close\n")
        self.assertEqual(self.ST.names(text), ["osf_syscall", "afs_syscall", "close"])


class EmojiUsage(unittest.TestCase):
    """2026-12-27: emoji were scored on namesakes ("mobile phone": 221,841 Stack Exchange questions), and the judge was
    shown a glyph and a shortcode in place of the names players type."""

    def test_usage_is_the_only_evidence(self):
        import score as S
        groups = {"💃": 5, "🍵": 9, "🛴": 12, "🇧🇶": 17, "👩‍⚕": 11}
        level = lambda *n: S.evidence_level({"clicks": 0, "group": S.usage_group(groups, list(n))})  # noqa: E731
        self.assertEqual([level("dancer", "💃"), level("tea", "🍵"), level("🛴"), level("🧑\u200d⚕")], ["lift", "some", "none", "none"])
        self.assertEqual(level("white heart", "🤍"), "some")  # newer than the count: unknown is not rare
        self.assertEqual(level("flag: Sark", "🇨🇶"), "none")  # the list's last row only samples such flags

    def test_the_judge_sees_names_not_glyphs(self):
        sys.path.insert(0, str(ROOT / "scripts" / "sources"))
        import familiarity as F
        self.assertEqual(F.label({"name": "woman dancing", "aliases": ["💃", ":dancer:", "dancer", "1st"]}),
                         "'woman dancing' (also called dancer, 1st)")

    def test_a_changed_page_stops_the_run(self):
        EU = load("emoji_usage", "scripts/bank/emoji-usage.py")
        self.assertEqual(EU.parse("<tr><td>0</td><td>😂 ❤️</td></tr><tr><td>17+</td><td>🇧🇶…</td></tr>"), {"😂": 0, "❤": 0, "🇧🇶": 17})
        with self.assertRaises(SystemExit):
            EU.parse("<tr><td>one</td></tr>")


class Reroute(unittest.TestCase):
    """2026-12-27: "Difference Engine" was out for "Name a calculator" while its close sibling took it."""

    def test_only_a_close_sibling_counts(self):
        RR = load("reroute", "scripts/bank/reroute.py")
        machines = [{f"m{i}"} for i in range(12)]
        answers = {"calculator": machines, "analog": [*machines[:6], {"differenceengine"}],
                   "far": [{"m0"}, {"differenceengine"}, *({f"x{i}"} for i in range(20))]}
        keys = {c: set().union(*a) for c, a in answers.items()}
        self.assertEqual(RR.sibling("calculator", "differenceengine", answers, keys), ("analog", 6))
        self.assertIsNone(RR.sibling("calculator", "x3", answers, keys))  # shares one answer: another subject
        self.assertIsNone(RR.sibling("calculator", "nothing", answers, keys))
