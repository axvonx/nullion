# Proactive coverage: how others fill a category, and know when it is full

2026-12-06. Question (owner): we keep fixing sourcing reactively, after a missing answer surfaces (memristor not
in memory-technology, mmiotrace not in linux-tracing-tool). What does the field already do to fill a class
*proactively*, and to know how much is still missing?

Evidence labels: **checked** (ran or read this session), **paper** (read in an abstract or search summary, not the
full text), **inferred** (reasoned from the named evidence).

## TL;DR

The pipeline is *source-per-category*: each category plans its own sources, harvests them, and a probe checks
the head. Knowledge-base builders (YAGO, DBpedia, CaLiGraph, Wikidata tooling) work the other way round. They take
**one universe of entities, typed once**, and a category becomes a query over the types. A missing member is then a
typing error that is visible across the whole bank, not a source nobody thought to plan. Separately, the
completeness literature has **unseen-species estimators** (Chao, jackknife, Good-Turing), which use the
overlap between independent samples to estimate *how many members are still missing*. That is the number we lack:
today a gap is found by hitting it.

Three things to take, in order of leverage:

1. **Universe-then-type** (YAGO/CaLiGraph/Linked Hypernyms): one computing term universe (every computing Wikipedia
   article, their redirects, list-page rows, and the non-Wikipedia authorities: kernel docs, man pages, FOLDOC,
   Jargon File). Type each term once with its hypernym from the first sentence ("A memristor is a non-linear
   two-terminal electrical component …"; "mmiotrace is a tracer …") and route it to every category whose scope
   takes that type. A term that is typed but routed nowhere is its own report.
2. **Estimate the unseen, per category** (Luggen et al. 2019; KnowSum 2025): treat each independent source or
   probe writer as a capture and count the singletons (members only one capture found). Many singletons mean a
   large unseen remainder. That ranks categories by *expected* missing answers before anyone plays them, and
   gives the repeated sweep a principled stop.
3. **Lists and categories together** (CaLiGraph): members without an article come from list pages and from
   in-list mentions; categories alone miss them. We already use `wikilist` per plan; CaLiGraph does it for
   every list page.

## 1. Why our two examples slipped (checked)

- **memristor:** its Wikipedia categories (local index, `wikilocal.page_categories`) are *Electrical components*,
  *Electronic circuits in computer storage*, *Experimental electrical components*, *American inventions*. It is in
  neither *Computer memory* nor *Non-volatile memory*. Racetrack memory and phase-change memory are. A
  category-walk harvest therefore cannot find it. Its first sentence calls it a component, and the text calls it
  a memory technology (ReRAM). The bank now has it in electronic-component (auto) and in memory-technology's
  Inbox only.
- **memory-technology's plan** (`scripts/bank/plans/memory-technology.json`) lists `drivers/mtd` in the kernel tree
  as its listing source. That directory holds flash drivers, not memory technologies: a plan pointing at the
  wrong authority, with nothing to say so.
- **mmiotrace** has no Wikipedia article (`wikilocal.resolve` → None). It exists only in the kernel's own
  documentation and source (a registered ftrace tracer). No Wikipedia-based method finds it. It needs the
  authority (the kernel's tracer registrations), which the 2026-11-29 authority work named for exactly this case.
  It is in the bank now.
- **Category noise cuts the other way** (checked): *Non-volatile memory* has 108 members, including *Electron*,
  *Cooper pair* and *Biexciton*. Category membership is neither complete nor clean, so it can't be the
  membership test either.

These match `design/recall/miss-cause.md`: 91% of real gaps were never mined. The leak is in which sources a plan
reaches for, not in the filter.

## 2. How knowledge bases are built (paper)

- **YAGO / DBpedia / Linked Hypernyms Dataset / Tìpalo:** type every Wikipedia entity, from its categories (YAGO)
  and from the hypernym in the article's first sentence (LHD, Tìpalo: "X is a Y"). The types are mapped to an
  ontology, so a class is a query. The first-sentence hypernym is standard practice (Navigli & Velardi 2010).
  - <https://arxiv.org/pdf/1807.04905> (ultra-fine typing; uses copular-edge hypernyms)
  - <https://link.springer.com/chapter/10.1007/978-3-642-35176-1_5> (a hypernym-typing paper from the search; not opened)
- **CaLiGraph** (Heist & Paulheim): a knowledge graph from Wikipedia categories **and list pages**. It extracts
  entities that have no article from the list pages, and learns class axioms from categories. It is a direct
  precedent for "members without an article".
  - <https://www.semantic-web-journal.net/node/3801>
- **WiBi**: a bitaxonomy over Wikipedia pages and categories that reports better coverage than DBpedia/YAGO.
  - <https://mirror.aclweb.org/acl2014/P14-1/pdf/P14-1089.pdf>
- **Wikidata vs Wikipedia categories:** membership deviates substantially between the two (consistency study),
  so neither is the authority alone.
  - <https://ceur-ws.org/Vol-3262/paper4.pdf>
- **LLM materialisation (GPTKB, Hu, Nguyen, Ghosh, Razniewski):** recursive prompting crawls an LLM's knowledge into
  a KB (101M triples, 2.9M entities from GPT-4o-mini), followed by LLM canonicalisation and taxonomy induction. A
  follow-up study notes that such crawls are stopped arbitrarily: no completeness criterion.
  - <https://arxiv.org/abs/2411.04920>, <https://arxiv.org/html/2510.06780v2>
- **Entity set expansion** (TREC entity list completion → LLM ESE such as VLExpan, taxonomy-guided tuning): grow a
  class from seeds. The recent work targets "long-tail positive entities", which is our tail problem, but these
  are trained models for benchmarks. What transfers is the framing, not code.
  - <https://trec.nist.gov/pubs/trec19/papers/carnegie.mellon.univ-lira.ent.rev.pdf>, <https://arxiv.org/pdf/2402.13405>

## 3. Knowing how much is missing (paper)

- **Survey: completeness, recall and negation in open-world KBs** (Razniewski et al.): the field's map. It names
  recall estimation as the hard part, because the true set is unknown.
  - <https://arxiv.org/pdf/2305.05403>
- **Class completeness estimators for Wikidata** (Luggen et al., ISWC 2019): species-richness estimators over
  Wikidata's edit history estimate a class's true size. Jack1 and SOR work best; Chao92 and N1-UNIF are too
  conservative on incomplete classes; insert bursts make some overshoot; a convergence metric (< 0.001) flags a
  complete class without knowing its size.
  - <https://arxiv.org/pdf/1909.01109>
- **KnowSum: "How many theorems do LLMs know?"** (Li, Xin, Long, Su 2025): sample the LLM repeatedly, verify and
  cluster the answers, then extrapolate the unseen with smoothed Good-Turing. LLMs express only 20–50% of what
  they are estimated to know. Asking once surfaces the head.
  - <https://arxiv.org/abs/2506.02058>
- **Capture-recapture with many lists** (log-linear models): three or more sources let you model the dependence
  between sources. Two sources can't. Heterogeneity (a famous answer is easier to catch) biases the estimate low,
  so treat estimates as floors.
  - <https://arxiv.org/html/2407.03539v1>

**Why this fits us (inferred from `design/recall/calibration/compare.md`):** the probe writers' gaps barely overlap.
Nearly every missing well-known answer was found by one writer only. In capture-recapture terms that is a
singleton-heavy sample, and it means the unseen remainder is *large*, not that the bank is nearly complete. The
owner's 2026-12-05 stop rule (one writer patches, another measures, stop when the measured share stops rising)
is a convergence test of the same kind as Luggen's. A Chao1/Jack1 estimate over the same data would add the
missing piece: how many answers are still out there, per category, before the sweep starts.

## 4. What this would change here (inferred; proposals, not decisions)

| Today | Proactive version | Catches |
|---|---|---|
| Each plan picks its own sources | One computing universe, typed once by first-sentence hypernym + categories; every category is a filter on types | memristor (typed "memory technology" from its text, whatever its categories say) |
| Gaps found by players or probes | Per-category unseen estimate (Chao1/Jack1 over sources and writers as captures), ranked into a sheet | which categories to fix *before* play |
| Authority named per incident | Every category must name its authority or say "none exists" (the `authorities.json` report becomes a gate) | mmiotrace (kernel tracer registry); memory-technology's wrong `drivers/mtd` source |
| `wikilist` per plan | Every computing list page's rows (and in-list mentions) in the universe | members without an article |

Cost notes (inferred): the universe already exists in part. The local category index has every article, and
`discover.py` already walks the computing roots. First sentences need the articles' abstracts (a dump or the
DBpedia abstracts, one-time). Typing ~100–200k computing titles by LLM is the expensive step. Haiku in batches,
or the cheaper decision model, is the first thing to cost.

## What I couldn't determine

- I didn't read the full text of Luggen, KnowSum or CaLiGraph: the numbers above are from abstracts and summaries.
- How krillion/Sporcle-style games build answer lists: nothing public beyond what `krillion-internals.md`
  already has.
- Whether DBpedia's Linked Hypernyms types are fresh enough to reuse directly, rather than re-extracting.

## 5. Experiments (2026-12-06)

Scripts in `scripts/research/coverage/`; no bank file was written.

### Universe-then-route, piloted on memory-technology and linux-tracing-tool

- **Universe** (`universe.py`): articles reached going down from `discover.py`'s `COMPUTING_ROOTS`. 255k articles
  within 4 category levels; drift starts at level 5 (*Electron*, *Cooper pair* via *Spintronics*), so depth 4 is the
  cut. Memristor sits at level 3, ftrace at 1. Short descriptions for 228k of them from the `page_props` dump
  (`shortdesc.py`). Plus the kernel's own documentation, one entry per `.rst` page title (`kernel-docs.py`, 4,062).
- **Routing** (`label.py`): one Jev score question per (article, category) with the scope line and short
  description. Calibration on memory-technology: 32 of 36 bank answers in the universe scored >= 1.0; 1 of 600
  random articles did. ~10 minutes per category for 255k articles.
- **Judging** (`finds.py`): Jev's hits that the file doesn't hold go through the pipeline's own missed-answer judge
  (`misses.judge`, Haiku, scope spec binding). Reports: `design/coverage/<id>/finds.md`.

| | memory-technology (46 answers) | linux-tracing-tool (206 answers) |
|---|---|---|
| Jev hits (>= 1.0) | 817 | 238 (97 Wikipedia + 141 kernel docs) |
| already played / Inbox only | 35 / 1 (memristor) | 16 / 8 |
| not in the file | 781 | 214 |
| judged real answers | 247 (7 under another name) | 70 (16 under another name) |
| Haiku tokens | 74k in, 110k out (32 calls) | 45k in, 51k out (11 calls) |

**Done-when met:** memristor scored 1.4 (found; already in the Inbox); mmiotrace's doc page ("In-kernel
memory-mapped I/O tracing") scored 1.76 and the judge named it mmiotrace.

**What it found (read by hand, top 130 of memory-technology):** distinct, well-known technologies the bank lacks
(DDR2, DDR3, RDRAM, XDR DRAM, delay-line memory, Selectron tube, racetrack memory, content-addressable memory,
eDRAM, NRAM, Z-RAM, T-RAM, scratchpad memory, NVDIMM, charge trap flash, Intel 1103). Also, roughly 15 alias-level
duplicates the name check misses (Core rope memory / core rope, Twistor memory / twistor, GDDR5 SDRAM / GDDR's
alias). And a large group of storage media and products (IBM 727 tape drive, xD-Picture Card, CD-R, M-DISC) that the
Accepts line ("a named technology used to store data in a computer") admits but the prompt's reading may not: a
scope question, not a judging one. Tracing: LTT, LatencyTOP, Dprobes, usbmon, KCOV, the kernel's rv, kernel markers,
DynamoRIO, Pin; plus noise from the kernel docs (each CoreSight component, per-subsystem trace events,
`translations/zh_CN` duplicates).

**Full-bank cost (inferred from the pilot):** per-category routing is 255k Jev questions a category: 222 categories
≈ 57M questions (≈ $190 at Jev's input price, ~80 tokens each) and ~37 h at the pilot's rate, plus the judge. The
cheaper shape is the literature's: type each article once (an open label, ~100 articles a Haiku call ≈ 2.5k calls),
then route types to prompts; untested.

### Unseen-answer estimators: negative

`unseen.py`: Chao2 and Jack1 per approved category, the captures being each harvest source section and each probe
writer except Sonnet; validated on Sonnet's held-out well-known gaps (193 categories) and the Opus authority finds
(22 categories). Report: `design/recall/unseen.md`.

- Chao2 vs held-out gaps ρ = −0.19; Jack1 ρ = +0.05; vs authority finds Jack1 ρ = +0.43 but bank size alone gives
  +0.39. **The estimators predict nothing beyond category size.**
- Why (inferred): 88% of members (median) are found by exactly one capture, because our sources are partitions
  (each covers one sub-kind), not independent samples of the same population. Species estimators need overlapping
  random samples. The KnowSum shape (one writer sampled repeatedly on the same prompt) would fit the assumption;
  untested.

### Authority gate dry run

`authority-gate.py` → `design/authority/gate-dry-run.md`. Of 222 approved: 9 registered in `authorities.json`,
172 with a discovered page naming >= half the head, 41 weak (best page names < half: bug 15%, rust-crate 7%,
linux-kernel-config-option 12%, proof-system 11%), 0 with nothing found. Caveat from the pilot: memory-technology
passes (Wikipedia's *Computer memory* names 97% of its head) yet lacked 200+ real answers, so a passing authority
says the head is covered, not the tail.

### Follow-up (2026-12-06, owner's yes to all four)

- **Inbox:** linux-tracing-tool +32 (46 sent after removing duplicates and the `translations/zh_CN` pages; the
  missed-answer judge dropped 14). memory-technology +53, judged under a drafted narrower scope
  (`scripts/bank/scopes/memory-technology.md`: memory technologies only, storage media to removable-storage). Under
  that scope the pilot's 247 judged answers fell to 62 (+12 already played under another name).
- **Estimator:** dropped (owner); the repeated-sampling variant is not pursued.
- **Type once, route everywhere** (`route.py`, `route-report.py`; report `design/coverage/route/report.md`): Haiku
  sees all 222 approved prompts and 100 articles a call. On 13,099 sampled articles (131 calls, 2.0M in and 0.7M out
  tokens): **recall 68%** on 3,000 bank answers with an article (Jev per category: 89% on memory-technology's), and
  it recovered 54/58 of memory-technology's pilot finds but 4/7 of tracing's Wikipedia finds. Cheap but lossy: about
  a third of real members never reach their category.
- **Projected bank growth (random 10,000 of the 254,582 articles, ×25.5):** 336 routed pairs the files lack, 180
  judged real. **About 4,600 ± 700 new answers** over the universe, on 35,633 tier answers today (+13%). It is a
  floor: the router's 68% recall, and the universe holds only Wikipedia articles (no kernel docs, registries or
  members without an article). Concentrated in people and long-tail standards: woman-in-computing (~600, +700%),
  network-protocol (~500, +90%), serialization-format (~330, +470%), language-feature (~280, +480%, including the
  ternary and Elvis operators and the off-side rule), defunct-computer-company (~230). Per-category counts under 3
  in the sample are noise.
- **Full-run cost (inferred from the sample):** the router over the universe ≈ 2,550 Haiku calls (≈ 39M in, 14M out
  tokens), then the judge on ~8,600 routed pairs. Per-category Jev routing has better recall at ≈ $190 and ~37 h.

### Full run (2026-12-07, owner's yes)

- **Routing** (`route.py --all`): all 254,582 depth-≤4 articles, 0 failed calls. 6,948 pairs the files lacked, in
  198 categories, after capping the people categories (woman-in-computing, the four pioneer lists,
  lgbtq-person-in-computing, language-designer) at ≥ 1,000 monthly views: that cap dropped 1,114 pairs, 917 of
  them woman-in-computing. Views are the October 2026 clickstream totals, the same stand-in `headrecall.py` uses.
- **Judged** (`route-finds.py`, the missed-answer judge with each category's scope spec): 6,945 judged, **4,725
  sent to Inboxes** (1,483 of them marked judge-unsure). The projection's ~4,600 ± 700 held.
- **Triaged** (`inbox-triage.py` on the 173 categories with finds, so it judged their older Inbox lines too):
  of 11,633 Inbox lines, 4,284 went into play as `(auto)`, 194 became aliases, 848 were rejected
  (`design/inbox-rejected/`) and 6,307 wait for the owner. Tier answers 86,424 → 90,708.
- **Nothing accepted in six categories**, whose spot-check fell below 90%: display-technology, cad-software,
  media-player, text-editor (3/10: LaTeX editors), ode-solver and game-engine. The flagged lines show a scope edge
  to decide, not a judge fault; they are in `REVIEW.md` §0.

