# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: metric.

## software-metric

29 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| code coverage | 0 | 16 | 63 | 0.80 | npe | counts | off-by-one | — |
| lines of code | 0 | 5 | 91 | 0.71 | npe | counts | off-by-one | — |
| cyclomatic complexity | 0 | 5 | 52 | 0.71 | npe | counts | off-by-one | — |
| cognitive complexity ⚠ counts said npe | 0 | 12 | 18 | 0.70 | race | judge (override) | race | — |
| COSMIC functional size measurement ⚠ counts said npe | 0 | 6 | 18 | 0.63 | race | judge (override) | race | — |
| function points | 0 | 9 | 7 | 0.61 | npe | judge | npe | — |
| Halstead complexity measures | 0 | 7 | 9 | 0.59 | npe | judge | npe | — |
| NPM ⚠ counts said npe | 0 | 4 | 19 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| Maintainability Index | 0 | 4 | 7 | 0.49 | womm | pin | npe | — |
| use case points | 0 | 3 | 5 | 0.42 | heisenbug | judge | heisenbug | — |
| NOM | 0 | 0 | 25 | 0.33 | leak | counts | leak | — |
| LCOM | 0 | 1 | 3 | 0.26 | leak | judge | leak | — |
| weighted methods per class | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| Halstead volume | 0 | 0 | 2 | 0.11 | womm | pin | npe | — |
| NPA | 0 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| ABC software metric ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| number of arguments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Weighted Micro Function Points ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MK II FPA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SNAP points ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| efferent coupling ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| domain-to-range ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSQI | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Weissman score ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LCSAJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Henry-Kafura information flow | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Martin's instability ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Function Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| essential complexity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): COSMIC functional size measurement (counts said npe, now race), cognitive complexity (counts said npe, now race), NPM (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## software-metric
_Name a software metric_

Works on my machine:
- [ ] Halstead volume
- [ ] Henry-Kafura information flow
- [ ] Maintainability Index
- [ ] Weissman score
- [ ] Halstead complexity measures
- [ ] ABC metric
- [ ] other: 

Bit Flip:
- [ ] LCSAJ
- [ ] Weissman score
- [ ] DSQI
- [ ] Linear code sequence and jump
- [ ] Domain-to-range ratio
- [ ] SNAP Points
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 16 |
| filter | done | 62 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 7 |
| obvious | done | 9 |
| recall | failed | 61 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:51 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/software-metric.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (DSQI; Halstead volume, Henry-Kafura information flow, Maintainability Index): the owner vets them
- scripts/bank/obvious-draft/software-metric.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 28, pass B kept 23 of 1453 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/software-metric-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 25/75 answers have a verified link (33%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 75 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 15 | 15 |
| Race condition | 15 | 15 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## software-metric
_Name a software metric_

Works on my machine:
- [ ] Halstead volume
- [ ] Henry-Kafura information flow
- [ ] Maintainability Index
- [ ] Weissman score
- [ ] Halstead complexity measures
- [ ] ABC metric
- [ ] other: 

Bit Flip:
- [ ] LCSAJ
- [ ] Weissman score
- [ ] DSQI
- [ ] Linear code sequence and jump
- [ ] Domain-to-range ratio
- [ ] SNAP Points
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 16 |
| filter | done | 62 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 7 |
| obvious | done | 9 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 16 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:15 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): statement coverage, function coverage, error rate, burndown.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:09 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): burnup chart (A burnup chart is a visualization/report, not a metric itself; no list source. Scope covers burndown as a measure but this is a chart, and the evidence is only a model's memory.))

- Accepted into their suggested tiers as (auto), no source names them (8): Comment density, Corrective Commit Probability, Cycle time, Cyclomatic complexity density, Defect removal rate, HIS Source Code Metrics, Software package metrics, Instruction path length.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): Cost per line of code (The SonarQube line 'Cost to develop one line of code' is a configuration constant used to compute the technical debt ratio, not a metric. The answer name is also not an established metric.))

- Accepted into their suggested tiers as (auto), no source names them (7): burnup chart, Lines of code (LOC), Comment lines, Duplicated Lines, Executable Lines of Code (ELOC), Line coverage, Technical debt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 4.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Proportional set size (PSS is an OS memory accounting measure of a process, not a software engineering metric with a published definition in the literature. It is a neighbouring-domain concept, so it is out of scope despite the Wikipedia article.))

- Accepted into their suggested tiers as (auto), no source names them (6): Cohesion, Cost per line of code, Coupling, Duplicated Lines and Blocks, Karp–Flatt metric, Object point.
- Folded into an existing answer as an alias (1): LC -> lines of code.
- Rejected to design/inbox-rejected/software-metric.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:52 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/2; flagged (stayed in the Inbox): Proportional set size (PSS is an OS memory-accounting measure of a process (Linux smaps), not a software engineering metric of an artefact or process in the literature; it is a per-process measured value, outside the scope spec's metric sub-kinds.))

- Accepted into their suggested tiers as (auto), no source names them (1): WEAVE score.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:58 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Remediation cost (A generic term for the cost to fix debt, not a clearly named metric; it is a component of the technical debt ratio rather than a metric of its own.); Putnam model (An estimation model (SLIM), a method rather than a measure; the scope excludes methods that are not metrics.); Error budget (An SRE policy/allowance concept derived from an SLO, not a measure with a published metric definition; borderline, not a metric itself.))

- Accepted into their suggested tiers as (auto), no source names them (32): Abstractness, Afferent coupling, COCOMO, Clone coverage, Core Web Vitals, Halstead delivered bugs, Halstead length, Ideal days, KLOC, LCOM4, Logical lines of code, MOOD metrics, NPath complexity, Nesting depth, Rework ratio, SQALE, Service level indicator, Defect detection percentage, Defect leakage, Distance from the main sequence, Flow efficiency, Four golden signals, Largest Contentful Paint (LCP), Latency, Loose Class Cohesion (LCC), Maintainability rating, Method Inheritance Factor (MIF), Person-months, Requirements coverage, Response time, Tight Class Cohesion (TCC), Time to first byte (TTFB).
- Folded into an existing answer as an alias (2): Nines of availability -> availability, Time to restore service -> MTTR.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:43 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): PF (PF is a two-letter abbreviation, so it is too short and generic. The aivosto page lists it as Polymorphism Factor from the MOOD metrics, which should be entered under that full name, not as an abbreviation.))

- Accepted into their suggested tiers as (auto), no source names them (53): SQALE index, Access to Foreign Data (ATFD), All-uses coverage, Attribute inheritance factor (AIF), Boolean expression complexity, Bus factor, CRAP score, Change entropy, Class fan-out complexity, Code age, Code ownership, Cumulative Layout Shift (CLS), First Contentful Paint (FCP), First Input Delay (FID), First Meaningful Paint (FMP), Flow time, IFPUG function points, Interaction to Next Paint (INP), Mean time to acknowledge (MTTA), Multiple condition coverage, NESMA function points, Non-commenting source statements (NCSS), Region coverage, Relative code churn, Speed Index, Sum of coupling, Temporal coupling, Time to Interactive, Total Blocking Time, Weight of Class, Cost Performance Index, Cost Variance, Data Access Metric, Defect injection rate, Defect rejection ratio, Error budget burn rate, Failed deployment recovery time, Flow load, Flow velocity, Loop coverage, Parameter value coverage, Phase containment effectiveness, Probability of failure on demand, Queries per second, Reliability rating, Remediation effort, Schedule Performance Index, Schedule variance, Security rating, Unadjusted function points, Work in progress, Work item age, CPU utilization.
- Folded into an existing answer as an alias (2): COCOMO II -> COCOMO, Halstead complexity -> Halstead complexity measures.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 3.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): SQALE rating -> SQALE, CPU usage -> CPU utilization.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-metric.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
