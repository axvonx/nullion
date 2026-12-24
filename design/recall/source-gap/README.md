# What the sources can't reach: Opus 5.6 against Opus 5.5 (2026-12-21)

Owner, 2026-12-21: run Opus 5.6 on some prompts to see where the pipeline falls short in what exists, what is fetched
and from where. No bank file was changed by this test.

**Method.** 30 approved categories: 15 from the head-recall calibration sample, 15 with a known sourcing gap. Each model
saw the prompt, the scope card and the current sources, and named whole kinds of answer those can't reach, with examples
and places that list them (`scripts/research/source-gap-probe.py`). Then, trusting nothing it said:
- the game's matcher decided what is missing;
- every source was opened and searched for the missing names;
- Haiku judged membership against the scope card;
- **confirmed** = a member, and named by an opened source or by the title of a computing article.
Opus 5.5 ran twice on 10 categories, so a better model can be told from a second roll.

## Result

| | Opus 5.6 | Opus 5.5 |
|---|---|---|
| Names given, 30 categories | 2,109 | 1,798 |
| Rejected by the game today | 1,146 | 783 |
| Judged real members | 899 | 641 |
| Confirmed by a source | 326 | 238 |
| Confirmed, found by this model only | 168 | 80 |

- **It is the model, not the re-roll.** On the 10 repeated categories, Opus 5.5's second run added 16 confirmed answers
  to its first; Opus 5.6 added 48.
- **Neither replaces the other:** 80 confirmed answers came only from 5.5.
- **The leak is the sources.** 412 of the 420 confirmed misses (98%) were never in any harvested line. The filters lost
  none of them; 6 sat in an Inbox and 2 inside a longer line. The 2026-12-02 trace said 91%.

## Causes, across categories

Each kind was given one cause by Sonnet (`scripts/research/source-gap-report.py`), and its labels move by up to
a third between runs, so read the counts as sizes. "Members" includes names no opened source confirmed.

| Cause | Confirmed | Members | Categories |
|---|---|---|---|
| Another ecosystem or registry than the ones harvested (crates, npm, Windows, mobile, blockchain) | 104 | 271 | 23 |
| Too new for the snapshots | 62 | 130 | 19 |
| In papers, books or standards | 69 | 212 | 18 |
| Commercial products no package registry lists | 48 | 143 | 13 |
| In Wikipedia, under a category the plan doesn't read | 41 | 117 | 16 |
| The wrong, partial or stale copy of the right source | 34 | 162 | 17 |
| Named inside an article or table, with no page of their own | 29 | 116 | 14 |
| Named at another level (codename, nickname) | 14 | 68 | 10 |
| Documented mostly in another country or language | 19 | 50 | 11 |

"Wrong copy" is the cheapest to fix, and its confirmed count is too low: a function list on a site with one page per
function has no single page to open, so 115 judged `win32-api-function` members show as only 7 confirmed.

## Sources to add, in order

1. **The authority's own list, where the plan reads something else.** No judging of what is real, only of tier.
   - `win32-api-function` (**done 2026-12-21**, `scripts/bank/sdk-api.py`): MicrosoftDocs/sdk-api (one page per function). 115 of the 121 names the models gave are
     missing. The repo is 1.2 GB, so take a sparse checkout.
   - `linux-system-call`: the kernel's syscall tables. The plan reads a man-pages mirror last pushed in May 2024.
     23 of the 473 names in the x86 tables were rejected; the other architectures' tables aren't on disk.
   - `linux-sysctl-key`: each subsystem's own table (`net/sctp/sysctl.c`, `admin-guide/xfs.rst`) and netfilter's.
2. **One maintained landscape list per tool category.** cncf/landscape or awesome-observability alone confirms 13 or 14
   of `monitoring-system`'s 25; smartbugs, mimalloc-bench, awesome-docs and curated-code-cad do the same for theirs.
   They are kept current and include commercial products, so they cover "too new" and "commercial" together.
3. **Named catalogues.** testsmells.org and the ML smells site (9 each), web.dev's vitals (7), the RTGS article (8).
4. **Papers** need a naming step (a title is not an answer's name), so they come last.

## The sweep that followed (2026-12-22 to 2026-12-24)

Both models were asked about the other approved categories too, and everything found was judged into the bank (the steps
are in `docs/bank-harvest.md`). Then both were asked again about 30 categories drawn at random ("the fresh round").

- **Every name has an outcome.** About 90,000 distinct names from the models and the imported lists: some 37,000 are
  accepted by the game (many were already), 2,700 wait in an Inbox, 50,000 were rejected with a reason (page
  fragments, mostly).
- **The fresh round found fewer gaps.** Same 30 categories; names the game refused that nobody had judged:

| | First round | Fresh round |
|---|---|---|
| Opus 5.6 | 1,103 of 1,981 names | 345 of 1,999 |
| Opus 5.5 | 778 of 1,673 | 211 of 1,635 |

- **The gaps are smaller, not closed.** The prompt was the same, so most of the fresh names repeat the first round's.
  Of the names neither model gave the first time, the game still refused 61% (5.6) and 48% (5.5), and when judged,
  487 went in and 28 became aliases. A third round would find more.

## Limits

- A model can only name what it remembers. OQPNVG, known only from the press, stays out of reach of this method.
- Judged by one model (Haiku) of the same family as both writers. A hand look at 40 confirmed names found no invented
  one, from Claude's memory; three had been confirmed by an unrelated article, and the rule was tightened before these
  counts (466 to 420, with the reviewer's PDF fix).
- 51 of the 1,121 sources could not be opened (refused, unreachable, or an address our reader mangled); that is not
  evidence they don't exist. PDFs were opened but not searched, and long pages were read to 4 MB.
- 100 names were counted as already in the bank only because a listed alias matched, sometimes a different thing (Keil
  RTX as Egzekutor RTX). They split evenly between the models (56 and 58), so the misses are undercounted for both.
- A fresh reviewer checked the scripts; its findings are fixed and these counts are from after the fixes.

Data: `checked.json` (every name and verdict), `causes.json` (every kind, its cause and sources).
