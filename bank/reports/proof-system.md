# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: logic, proof.

## proof-system

27 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Resolution | 3 | 529 | 1037 | 1.00 | off-by-one | counts | off-by-one | — |
| KeY ⚠ counts said off-by-one | 18 | 327 | 4945 | 0.97 | race | judge (override) | race | — |
| Separation logic | 3 | 618 | 329 | 0.96 | womm | pin | npe | — |
| Linear logic ⚠ counts said npe | 0 | 870 | 592 | 0.80 | race | judge (override) | race | — |
| Logical framework ⚠ counts said npe | 0 | 454 | 322 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Sequent calculus | 0 | 134 | 297 | 0.67 | npe | counts | npe | — |
| Natural deduction | 0 | 163 | 186 | 0.65 | npe | counts | npe | — |
| Proof net ⚠ counts said npe | 0 | 172 | 113 | 0.63 | race | judge (override) | race | — |
| Agda | 0 | 14 | 198 | 0.50 | leak | counts | leak | — |
| Hypersequent ⚠ counts said leak | 0 | 58 | 38 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Deep inference ⚠ counts said leak | 0 | 23 | 39 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| HOL Light | 0 | 13 | 58 | 0.42 | leak | counts | race | — |
| SLD resolution | 0 | 10 | 27 | 0.36 | leak | counts | leak | — |
| Pure type system | 0 | 9 | 18 | 0.33 | leak | counts | race | — |
| Cirquent calculus | 0 | 9 | 14 | 0.32 | bitflip | pin | heisenbug | — |
| Hilbert system ⚠ counts said race | 0 | 4 | 12 | 0.26 | off-by-one | judge (override) | off-by-one | — |
| Nested sequent calculus | 0 | 3 | 10 | 0.24 | race | counts | heisenbug | — |
| Model elimination | 0 | 6 | 4 | 0.22 | heisenbug | judge | heisenbug | — |
| Automath | 0 | 3 | 6 | 0.21 | heisenbug | judge | heisenbug | — |
| Epsilon calculus | 0 | 3 | 6 | 0.21 | race | judge | race | — |
| Primitive recursive functional | 0 | 0 | 20 | 0.19 | heisenbug | counts | heisenbug | — |
| Lambda-mu calculus | 0 | 1 | 9 | 0.19 | heisenbug | judge | heisenbug | — |
| Principia Mathematica | 0 | 1 | 2 | 0.11 | womm | pin | npe | — |
| System U | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Logic for Computable Functions | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Implicational propositional calculus | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Method of analytic tableaux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Hilbert system (counts said race, now off-by-one), Linear logic (counts said npe, now race), Hypersequent (counts said leak, now heisenbug), Proof net (counts said npe, now race), Deep inference (counts said leak, now heisenbug), Logical framework (counts said npe, now heisenbug), KeY (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## proof-system
_Name a proof system_

Works on my machine:
- [ ] Linear logic
- [ ] Principia Mathematica
- [ ] Proof net
- [ ] Separation logic
- [ ] System U
- [ ] other: 

Bit Flip:
- [ ] Automath
- [ ] Cirquent calculus
- [ ] Lambda-mu calculus
- [ ] Epsilon calculus
- [ ] Model elimination
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 8 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 11 |
| recall | failed | 78 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 08:04 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/proof-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Cirquent calculus; Separation logic, Principia Mathematica): the owner vets them
- scripts/bank/obvious-draft/proof-system.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 25, pass B kept 25 of 1102 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/proof-system-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 40/83 answers have a verified link (48%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 83 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 9 | 9 |
| Race condition | 24 | 24 |
| Heisenbug | 31 | 31 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## proof-system
_Name a proof system_

Works on my machine:
- [ ] Linear logic
- [ ] Principia Mathematica
- [ ] Proof net
- [ ] Separation logic
- [ ] System U
- [ ] other: 

Bit Flip:
- [ ] Automath
- [ ] Cirquent calculus
- [ ] Lambda-mu calculus
- [ ] Epsilon calculus
- [ ] Model elimination
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 8 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 8 |
| obvious | done | 11 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 20 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Paramodulation (Paramodulation is a real equality inference rule (Robinson and Wos, 1969), but the scope's Out list excludes individual rules taken alone. The only evidence is a Wikipedia article on resolution, which does not establish the name. Race fits specialists who know it.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Homotopy type theory.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 15.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Paramodulation, ACL2, LEGO, Logic of Computable Functions (LCF), Prototype Verification System (PVS), Twelf.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:33 UTC (Sonnet; its 4 unsure to Opus, which answered 4; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ST type theory.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:58 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): IR-calc, IRM-calc.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/proof-system.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
