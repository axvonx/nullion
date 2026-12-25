# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: testing.

## testing-technique

83 candidates; 18 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| unit testing | 72 | 994 | 815 | 1.00 | off-by-one | counts | off-by-one | — |
| stress testing ⚠ counts said off-by-one | 12 | 611 | 1458 | 0.94 | leak | judge (override) | leak | — |
| regression testing | 18 | 956 | 303 | 0.93 | off-by-one | counts | off-by-one | — |
| fuzzing | 11 | 479 | 707 | 0.91 | off-by-one | counts | npe | — |
| performance testing | 14 | 620 | 392 | 0.91 | off-by-one | counts | npe | — |
| integration testing | 23 | 487 | 153 | 0.87 | npe | counts | off-by-one | — |
| functional testing | 7 | 659 | 194 | 0.83 | npe | counts | npe | — |
| fault injection ⚠ counts said npe | 23 | 130 | 144 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| A/B testing | 1 | 246 | 1289 | 0.77 | npe | counts | npe | — |
| random testing | 1 | 579 | 312 | 0.76 | npe | counts | leak | — |
| system testing | 1 | 578 | 237 | 0.75 | npe | counts | npe | — |
| mutation testing | 0 | 673 | 222 | 0.71 | womm | pin | leak | — |
| penetration testing | 0 | 502 | 261 | 0.70 | npe | counts | npe | — |
| robustness testing | 0 | 331 | 387 | 0.70 | npe | counts | leak | — |
| model-based testing | 0 | 803 | 140 | 0.69 | npe | counts | leak | — |
| metamorphic testing | 0 | 514 | 201 | 0.69 | womm | pin | heisenbug | — |
| usability testing | 0 | 845 | 119 | 0.69 | npe | counts | npe | — |
| load testing | 8 | 206 | 42 | 0.68 | npe | counts | npe | — |
| acceptance testing | 1 | 259 | 85 | 0.64 | npe | counts | off-by-one | — |
| manual testing | 7 | 37 | 129 | 0.64 | npe | counts | npe | — |
| conformance testing | 0 | 504 | 83 | 0.63 | npe | counts | leak | — |
| graphical user interface testing | 0 | 380 | 91 | 0.62 | npe | counts | npe | — |
| test-driven development | 0 | 342 | 93 | 0.62 | npe | counts | npe | — |
| scalability testing | 2 | 78 | 103 | 0.61 | npe | counts | leak | — |
| black-box testing | 0 | 195 | 124 | 0.60 | npe | counts | npe | — |
| dynamic testing | 0 | 223 | 105 | 0.60 | npe | counts | leak | — |
| differential testing ⚠ counts said npe | 0 | 153 | 144 | 0.60 | race | judge (override) | race | — |
| domain testing | 0 | 50 | 237 | 0.56 | leak | counts | leak | — |
| interoperability testing | 2 | 126 | 15 | 0.52 | leak | counts | leak | — |
| white-box testing | 2 | 58 | 33 | 0.52 | leak | counts | npe | — |
| concolic testing | 0 | 136 | 26 | 0.49 | womm | pin | heisenbug | — |
| documentation testing | 8 | 8 | 32 | 0.48 | leak | counts | leak | — |
| exploratory testing | 0 | 83 | 34 | 0.48 | leak | counts | npe | — |
| scenario testing | 0 | 28 | 86 | 0.47 | leak | counts | leak | — |
| compatibility testing | 0 | 79 | 29 | 0.46 | leak | counts | leak | — |
| pair testing | 0 | 10 | 137 | 0.44 | leak | counts | race | — |
| all-pairs testing | 0 | 61 | 21 | 0.43 | leak | counts | npe | — |
| crowdsourced testing | 0 | 79 | 11 | 0.41 | leak | counts | leak | — |
| characterization test | 0 | 24 | 25 | 0.39 | leak | counts | leak | — |
| smoke testing ⚠ counts said leak | 1 | 14 | 18 | 0.38 | off-by-one | judge (override) | off-by-one | — |
| negative testing | 0 | 14 | 35 | 0.37 | leak | counts | npe | — |
| risk-based testing | 0 | 44 | 6 | 0.34 | leak | counts | leak | — |
| torture testing | 17 | 4 | 1 | 0.32 | race | counts | race | — |
| decision table testing ⚠ counts said race | 0 | 21 | 8 | 0.31 | npe | judge (override) | npe | — |
| data-driven testing | 0 | 23 | 7 | 0.31 | race | counts | leak | — |
| loopback testing | 3 | 18 | 1 | 0.30 | race | counts | heisenbug | — |
| boundary value analysis ⚠ counts said race | 0 | 9 | 14 | 0.30 | npe | judge (override) | npe | — |
| recovery testing | 0 | 8 | 15 | 0.30 | race | counts | leak | — |
| volume testing | 0 | 17 | 7 | 0.30 | race | counts | leak | — |
| non-functional testing | 0 | 13 | 8 | 0.29 | race | counts | leak | — |
| modified condition/decision coverage | 0 | 10 | 10 | 0.29 | race | counts | leak | — |
| playtest | 0 | 3 | 26 | 0.28 | race | counts | leak | — |
| ad hoc testing | 1 | 2 | 13 | 0.27 | race | counts | leak | — |
| equivalence partitioning | 0 | 8 | 8 | 0.26 | npe | judge | npe | — |
| chaos engineering | 0 | 6 | 10 | 0.26 | race | counts | race | — |
| sanity testing | 2 | 3 | 4 | 0.25 | npe | judge | npe | — |
| gray-box testing | 0 | 12 | 3 | 0.23 | race | counts | leak | — |
| acceptance test-driven development | 0 | 14 | 2 | 0.23 | race | counts | leak | — |
| portability testing | 1 | 6 | 2 | 0.22 | leak | judge | leak | — |
| think aloud protocol | 0 | 8 | 3 | 0.21 | leak | judge | leak | — |
| session-based testing ⚠ counts said heisenbug | 0 | 12 | 1 | 0.19 | leak | judge (override) | leak | — |
| X-machine testing | 0 | 24 | 0 | 0.19 | bitflip | pin | heisenbug | — |
| software reliability testing ⚠ counts said heisenbug | 0 | 20 | 0 | 0.18 | leak | judge (override) | leak | — |
| installation testing | 0 | 2 | 5 | 0.17 | leak | judge | leak | — |
| monkey testing | 0 | 5 | 2 | 0.17 | leak | judge | leak | — |
| classification tree method | 0 | 7 | 1 | 0.16 | leak | judge | leak | — |
| basis path testing | 0 | 4 | 2 | 0.16 | leak | judge | leak | — |
| keyword-driven testing | 0 | 8 | 0 | 0.13 | leak | judge | leak | — |
| soak testing | 1 | 1 | 1 | 0.13 | leak | judge | leak | — |
| shift-left testing | 0 | 2 | 1 | 0.11 | leak | judge | leak | — |
| continuous test-driven development | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| specification by example | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| operational acceptance testing | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| lazy systematic unit testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| decision-to-decision path testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| elementary comparison testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bebugging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| error guessing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pseudolocalization ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| augmented reality-based testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| self-testing code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| modularity-driven testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hierarchical integration testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): smoke testing (counts said leak, now off-by-one), boundary value analysis (counts said race, now npe), decision table testing (counts said race, now npe), differential testing (counts said npe, now race), fault injection (counts said npe, now heisenbug), session-based testing (counts said heisenbug, now leak), stress testing (counts said off-by-one, now leak), software reliability testing (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## testing-technique
_Name a software testing technique_

Works on my machine:
- [ ] metamorphic testing
- [ ] concolic testing
- [ ] chaos engineering
- [ ] mutation testing
- [ ] other: 

Bit Flip:
- [ ] bebugging
- [ ] X-machine testing
- [ ] elementary comparison testing
- [ ] lazy systematic unit testing
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 13 |
| filter | done | 118 |
| compare | done | 0 |
| escalate | done | 53 |
| merge | done | 9 |
| obvious | done | 30 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 11/20 also have an acceptable tier. Not members: continuous test-driven development (Reads as TDD run in a CI loop, a combination of a development method and a pipeline practice, not a distinct named method. If it is kept at all, it should not be a Heisenbug answer.), augmented reality-based testing (Unsure it is an established named method. In the literature the term mostly describes testing AR applications or using AR to support manual testing, which is a target domain rather than a technique. Niche, so Heisenbug would be a deep tier if it were kept.).

## Pipeline report

Generated 2026-11-29 02:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/testing-technique.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (X-machine testing; metamorphic testing, concolic testing, mutation testing): the owner vets them
- scripts/bank/obvious-draft/testing-technique.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 85, pass B kept 68 of 705 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted; skipped: exploratory testing (its names match 2 different answers) |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Shadow testing (design/recall/testing-technique-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 52/110 answers have a verified link (47%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 11/20 with acceptable tier |
| answer count | PASS | 110 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 31 | 31 |
| Memory leak | 32 | 32 |
| Race condition | 21 | 21 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## testing-technique
_Name a software testing technique_

Works on my machine:
- [ ] metamorphic testing
- [ ] concolic testing
- [ ] chaos engineering
- [ ] mutation testing
- [ ] other: 

Bit Flip:
- [ ] bebugging
- [ ] X-machine testing
- [ ] elementary comparison testing
- [ ] lazy systematic unit testing
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 13 |
| filter | done | 118 |
| compare | done | 0 |
| escalate | done | 53 |
| merge | done | 9 |
| obvious | done | 30 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 30 |
| precision | done | 38 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Shadow testing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 2/3; flagged (stayed in the Inbox): Static testing (A broad ISTQB category (static versus dynamic testing) that does not exercise software, so it falls outside the scope's 'finding defects by exercising software'. Its only evidence is the 'Static program analysis' article, which is a neighbouring tooling topic rather than this testing term. Tier is plausible for testers.))

- Accepted into their suggested tiers as (auto), no source names them (2): Function coverage, Alpha testing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Attack patterns (Attack patterns (CAPEC) are a security catalog of attack descriptions, not a testing technique per se; the Wikipedia article is about attack patterns generally. Not a named testing method.))

- Accepted into their suggested tiers as (auto), no source names them (8): Static testing, API testing, Cause–effect graph, Concurrency testing, Control flow testing, Destructive testing, Happy path testing, Test Template Framework.
- Folded into an existing answer as an alias (1): Software fault injection -> fault injection.
- Rejected to design/inbox-rejected/testing-technique.md: 6.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Runtime predictive analysis.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:45 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Static program analysis, Benchmark testing, Incremental testing, Category partition testing, Object-oriented testing.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 2.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): Attack patterns (Wikipedia article is about attack patterns (security exploit descriptions, as in CAPEC), not a testing technique per se; it is a catalog of attack types, closer to a bug/threat class. Tier 'Race condition' also too deep-ish but moot.))

- Accepted into their suggested tiers as (auto), no source names them (7): Agile testing, Continuous testing, Decision-to-decision (DD) path testing, Dynamic application security testing, Hardware-in-the-loop testing, Interactive application security testing, March test.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 2.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:55 UTC (Sonnet; its 12 unsure to Opus, which answered 12; precision check 4/10, second sample 0/1; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): RITE Method (Rapid Iterative Testing and Evaluation is a usability-testing method for UI design. It is a real named method, but it is a usability practice, not software defect testing, so it is out of scope.); Delta debugging (Delta debugging is a method for minimising failing inputs to isolate causes, so it is a debugging technique, not a test design or execution technique. It is borderline, but it is generally classed as debugging.); Attack patterns (Listed in the Wikipedia Software testing category, but it is a catalogue of security attack patterns (CAPEC-style), not a named testing technique.); Trace table (A trace table is a manual dry-run aid for tracing program values, mostly educational. It is a tool for desk-checking, not a testing technique, and the leak tier is too common for it.); Static code analysis (It analyses code without executing it, but the scope says techniques find defects by exercising software. It is a generic analysis category, not a technique that runs tests. Tier 'npe' is also off for a name this generic.); Software inspection (A peer review of artifacts without exercising software. The scope requires exercising software, so it is a review technique, not a testing one.); Fagan inspection (Real and named (Wikipedia Category:Software testing), but it is a static document and code review, not a method of exercising software, which the scope requires. The specialist tier would fit if it were kept.))

- Accepted into their suggested tiers as (auto), no source names them (4): Loop coverage, Component-based usability testing, Lightweight software test automation, Static application security testing.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 6.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:12 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Delta debugging (Wikipedia article exists, but it is a debugging method for isolating failure-inducing input, not a testing technique per se; borderline, but it minimizes test cases (debugging, not test design).); Breakpoint testing (No evidence it is a named technique in testing literature; breakpoints are a debugging tool feature.); Runtime verification (A Wikipedia article exists, but it is a formal lightweight verification and monitoring method rather than a test design technique. Not really a testing technique under the scope.))

- Accepted into their suggested tiers as (auto), no source names them (27): Big bang integration testing, Bottom-up integration testing, Capacity testing, Checklist-based testing, Configuration testing, Directed fuzzing, Fault-based testing, Feedback-directed random testing, Generation-based fuzzing, Grammar-based fuzzing, Higher-order mutation testing, Localization testing, Multiple condition coverage, Mutation-based fuzzing, Prime path coverage, Pseudo-oracle testing, Regression test selection, Retest-all, Search-based software testing, Session-based test management, Stateful fuzzing, Syntax testing, Test case prioritization, Testing in production, Top-down integration testing, Traffic replay testing, Visual regression testing.
- Folded into an existing answer as an alias (1): Cyclomatic complexity path testing -> basis path testing.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): Mutation coverage -> mutation testing.
- Rejected to design/inbox-rejected/testing-technique.md: 2.
- Left for you in the Inbox: 10 (9 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:00 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (24 more, 2 more flagged); flagged (stayed in the Inbox): Red teaming (A security and adversarial exercise, not a software testing technique in the literature in this scope; it is closer to penetration testing, which is a separate entry.); Parameter value coverage (Generic coverage description with no clear established technique name; I can't confirm it as a distinct named method, and the Code coverage article is only a namesake.); Boolean expression testing (Wikipedia's Code coverage list item 'Boolean expression' is a namesake of the generic concept, not a named technique; 'Boolean expression testing' is a descriptive coinage, not an established name, and the criterion is condition/decision coverage.); Taint analysis (Primarily a security/program analysis technique for tracking data flow, not a testing technique; dynamic taint analysis is an analysis method, not a named test method. Memory leak tier also wrong.); Multivariate testing (MVT is a website/UX optimization experiment, a cousin of A/B testing, not a software defect-finding technique. The Wikipedia hit is a namesake (Hotelling's T-squared). Scope lists A/B testing, but this is not clearly a software testing technique, so reject.); Ternary Logic Partitioning (I am not sure it exists under this name. 'Ternary Logic Partitioning' (TLP) is a known DBMS logic-bug testing method (Rigger and Su, 'Finding bugs in database systems via query partitioning'), but the name is not confirmed by evidence. The source line is None and the model memory is unverified. Tier would be a deep one if it were kept.))

- Accepted into their suggested tiers as (auto), no source names them (38): Selective regression testing, A/A testing, LCSAJ coverage, Abuse case testing, All-defs coverage, All-du-paths coverage, All-uses coverage, Authorization testing, Base choice testing, Bounded exhaustive testing, Bug bash, Condition/decision coverage, Context bounding, Deterministic simulation testing, Differential query plans, Each choice testing, Equivalence modulo inputs, Hallway testing, Internationalization testing, Lineage-driven fault injection, Linearizability checking, Network partition testing, Non-optimizing reference engine construction, Pivoted Query Synthesis, Probabilistic concurrency testing, Query Partitioning, Record and replay testing, Schedule fuzzing, Skeletal program enumeration, Soap opera testing, Stateless model checking, Swarm testing, Synthetic monitoring, T-way testing, Tap compare, Test suite minimization, Tour-based testing, LCSAJ.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 8.
- Left for you in the Inbox: 15 (14 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Systematic concurrency testing -> Stateless model checking.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/testing-technique.md: 13.
- Left for you in the Inbox: 1 (0 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
