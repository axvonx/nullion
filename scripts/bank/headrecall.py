"""Head recall, measured the same way by the pipeline's recall gate and by calibrate-recall.py. Stdlib.

Why (owner, 2026-12-02): the gate used the probe writer's own depth labels ("common", "mid") and a fixed 85% bar set on
Haiku-written probes. A Sonnet-written probe was ~45% bigger and labelled deeper answers common, so the same bank
scored lower; and evidence showed Sonnet also found real, well-known gaps Haiku never asked about. So:
  - the HEAD is defined by evidence, not by the model: probe answers whose Wikipedia article gets at least
    HEAD_VIEWS monthly views (clickstream totals); a model's extra deep answers simply drop out of it;
  - the BAR is calibrated per probe writer (the exact model id, recorded at run time, never hard-coded): the
    HEAD_PERCENTILE of the writer's head recall over approved categories (scripts/bank/recall-calibration.json,
    written by calibrate-recall.py). A writer with no calibration stops the gate loudly.
"""
import gzip
import json
import pathlib
import statistics
import sys
import threading

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import wikilocal  # noqa: E402  # pyright: ignore[reportMissingImports]

CLICKS = pathlib.Path.home() / "nullion-corpora" / "derived" / "clickstream-enwiki-2026-10-totals.tsv.gz"
CALIBRATION = HERE / "recall-calibration.json"
HEAD_VIEWS = 1000       # monthly article views that make a probe answer part of the head
MIN_HEAD = 8            # a head smaller than this is filled with the next most-viewed answers that have an article
HEAD_PERCENTILE = 25    # the bar: a new draft must reach the head recall of the weaker quarter of approved banks
MIN_CALIBRATION = 10    # approved categories a writer's bar needs before the gate trusts it
SUFFIXES = ("", " (software)", " (company)", " (programming language)", " (computing)")

_lock = threading.Lock()
_clicks: dict[str, int] | None = None


def clicks() -> dict[str, int]:
    global _clicks
    with _lock:
        if _clicks is None:
            if not CLICKS.exists():
                raise SystemExit(f"no {CLICKS}: head recall needs the clickstream totals")
            out = {}
            with gzip.open(CLICKS, "rt") as f:
                for line in f:
                    t, _, n = line.rstrip("\n").partition("\t")
                    out[t.replace("_", " ")] = int(n)
            _clicks = out
        return _clicks


def views(entry: dict) -> int | None:
    """Monthly views of the entry's Wikipedia article (its name or an alias, a few disambiguating suffixes tried);
    None when no article is found."""
    clk = clicks()
    for n in [entry["name"], *entry.get("aliases", [])]:
        for suf in SUFFIXES:
            t = wikilocal.resolve(n + suf)
            if t and not wikilocal.is_disambiguation(t):
                return clk.get(t, 0)
    return None


def evidence_head(probe: list[dict]) -> tuple[list[dict], str]:
    """The probe answers that are head by evidence, and how the head was formed (for the report)."""
    scored = [(views(x), x) for x in probe]
    head = [x for v, x in scored if v is not None and v >= HEAD_VIEWS]
    how = f"{len(head)} probe answers with >= {HEAD_VIEWS} monthly Wikipedia views"
    if len(head) < MIN_HEAD:
        rest = sorted(((v, x) for v, x in scored if v is not None and v < HEAD_VIEWS), key=lambda t: -t[0])
        head += [x for _, x in rest[:MIN_HEAD - len(head)]]
        how += f", topped up to {len(head)} with the next most-viewed (a low-traffic category)"
    return head, how


def share(head: list[dict], playable_of) -> float:
    """Playable share of the head; playable_of(entry) -> bool (the pipeline's probe_keys & playable_keys test)."""
    return sum(1 for x in head if playable_of(x)) / len(head) if head else 0.0


def calibration() -> dict:
    return json.loads(CALIBRATION.read_text()) if CALIBRATION.exists() else {}


def bar_for(writer: str) -> float:
    """The calibrated bar for this probe writer. Fails loudly when there is none: a bar set for another model would
    judge this one wrongly (that is how round 3's recall failures happened)."""
    cal = calibration().get(writer)
    if not cal:
        raise LookupError(f"no head-recall calibration for probe writer {writer!r}: run "
                          f"python3 -I scripts/bank/calibrate-recall.py --model <role> first (recall-calibration.json)")
    if cal["n"] < MIN_CALIBRATION:
        raise LookupError(f"probe writer {writer!r} is calibrated on {cal['n']} approved categories, fewer than "
                          f"{MIN_CALIBRATION}: rerun calibrate-recall.py with a bigger --sample")
    return cal["bar"]


def percentile(xs: list[float], p: int) -> float:
    xs = sorted(xs)
    if not xs:
        raise ValueError("no values")
    return statistics.quantiles(xs, n=100, method="inclusive")[p - 1] if len(xs) > 1 else xs[0]
