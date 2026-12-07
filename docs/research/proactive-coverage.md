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
