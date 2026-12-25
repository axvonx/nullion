# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: principle, law.

## design-principle

28 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SOLID | 0 | 44 | 440 | 0.80 | npe | counts | off-by-one | — |
| Privacy by design | 0 | 14 | 49 | 0.80 | npe | counts | npe | — |
| Principle of least privilege | 1 | 18 | 54 | 0.80 | npe | counts | leak | — |
| Data minimization | 0 | 12 | 48 | 0.78 | npe | counts | leak | — |
| KISS | 0 | 9 | 9 | 0.58 | off-by-one | judge | off-by-one | — |
| Conway's law | 0 | 11 | 4 | 0.53 | womm | pin | race | — |
| Defence in depth | 0 | 2 | 20 | 0.47 | leak | counts | npe | — |
| Law of Demeter | 0 | 8 | 1 | 0.40 | npe | judge | npe | — |
| Liskov substitution principle | 0 | 4 | 3 | 0.38 | npe | judge | npe | — |
| Information hiding | 0 | 0 | 13 | 0.27 | womm | pin | leak | — |
| Progressive enhancement | 0 | 0 | 8 | 0.22 | womm | pin | npe | — |
| Separation of duties | 0 | 1 | 1 | 0.17 | leak | judge | leak | — |
| Single source of truth | 0 | 0 | 4 | 0.16 | npe | judge | npe | — |
| Form follows function | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| Acyclic dependencies principle | 0 | 1 | 0 | 0.10 | race | judge | race | — |
| Worse is better | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| PACELC | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Convention over configuration ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rule of least power ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Separation of content and presentation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Command–query separation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Three-click rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Package principles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uniform access principle | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Principle of orthogonal design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Natural mapping (interface design) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Waterbed theory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twelve-Factor App methodology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## design-principle
_Name a software design principle_

Works on my machine:
- [ ] Conway's law
- [ ] Progressive enhancement
- [ ] Convention over configuration
- [ ] Acyclic dependencies principle
- [ ] Natural mapping (interface design)
- [ ] Separation of content and presentation
- [ ] Worse is better
- [ ] Information hiding
- [ ] Package principles
- [ ] Twelve-Factor App methodology
- [ ] Separation of duties
- [ ] Data minimization
- [ ] Principle of least privilege
- [ ] Privacy by design
- [ ] Principle of orthogonal design
- [ ] PACELC
- [ ] Single source of truth
- [ ] other: 

Bit Flip:
- [ ] Acyclic dependencies principle
- [ ] Package principles
- [ ] Rule of least power
- [ ] Natural mapping (interface design)
- [ ] Uniform access principle
- [ ] Worse is better
- [ ] Waterbed theory
- [ ] Privacy by design
- [ ] Defence in depth
- [ ] Separation of duties
- [ ] Principle of least privilege
- [ ] Defense in depth
- [ ] Data minimization
- [ ] PACELC
- [ ] Principle of orthogonal design
- [ ] PACELC design principle
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 904 |
| harvest | done | 14 |
| filter | done | 107 |
| compare | done | 0 |
| escalate | done | 48 |
| merge | done | 12 |
| obvious | done | 16 |
| recall | failed | 105 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 20:18 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/design-principle.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Uniform access principle; Conway's law, Information hiding, Progressive enhancement): the owner vets them
- scripts/bank/obvious-draft/design-principle.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 37 of 5603 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/design-principle-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 49/70 answers have a verified link (70%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 11 | 11 |
| Race condition | 19 | 19 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## design-principle
_Name a software design principle_

Works on my machine:
- [ ] Conway's law
- [ ] Progressive enhancement
- [ ] Convention over configuration
- [ ] Acyclic dependencies principle
- [ ] Natural mapping (interface design)
- [ ] Separation of content and presentation
- [ ] Worse is better
- [ ] Information hiding
- [ ] Package principles
- [ ] Twelve-Factor App methodology
- [ ] Separation of duties
- [ ] Data minimization
- [ ] Principle of least privilege
- [ ] Privacy by design
- [ ] Principle of orthogonal design
- [ ] PACELC
- [ ] Single source of truth
- [ ] other: 

Bit Flip:
- [ ] Acyclic dependencies principle
- [ ] Package principles
- [ ] Rule of least power
- [ ] Natural mapping (interface design)
- [ ] Uniform access principle
- [ ] Worse is better
- [ ] Waterbed theory
- [ ] Privacy by design
- [ ] Defence in depth
- [ ] Separation of duties
- [ ] Principle of least privilege
- [ ] Defense in depth
- [ ] Data minimization
- [ ] PACELC
- [ ] Principle of orthogonal design
- [ ] PACELC design principle
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 904 |
| harvest | done | 14 |
| filter | done | 107 |
| compare | done | 0 |
| escalate | done | 48 |
| merge | done | 12 |
| obvious | done | 16 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:09 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Composition over inheritance, Unix philosophy, Hyrum's law.
- Folded into an existing answer as an alias (2): Rule of least surprise -> Principle of least astonishment, Principle of least authority -> Principle of least privilege.
- Rejected to design/inbox-rejected/design-principle.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Secure by design, Abstraction principle, Rule of Three, Boy Scout Rule, Do The Simplest Thing That Could Possibly Work, Do One Thing and Do It Well, Encapsulate What Varies, Favor composition over inheritance, Make it work, make it right, make it fast, Separation of mechanism and policy.
- Folded into an existing answer as an alias (2): Law of Conservation of Complexity -> Tesler's law, Once and Only Once -> DRY.
- Rejected to design/inbox-rejected/design-principle.md: 14.
- Left for you in the Inbox: 13 (12 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:16 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): High cohesion, Low Coupling, GRASP, Minimize the accessibility of classes and members, Deutsch limit, Everything is a file, Handle text streams.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/design-principle.md: 3.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Design by contract, Fundamental theorem of software engineering, Horton principle, Privilege separation, Service abstraction, Service autonomy principle, Service composability principle, Service granularity principle, Service reusability principle, Service statelessness principle.
- Folded into an existing answer as an alias (1): Behavioral subtyping -> Liskov substitution principle.
- Rejected to design/inbox-rejected/design-principle.md: 4.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:12 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 5/6; flagged (stayed in the Inbox): Tolerant Reader (Listed on principles pages, but Tolerant Reader is a Fowler integration pattern, and effectively an application of Postel's law; a pattern is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (5): Local-first software, Offensive programming, The Zen of Python, Crash-only software, Open implementation.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/design-principle.md: 0.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:21 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Physical data independence (A database concept (a property of data models), not a named software design principle. Wikipedia 'Data independence' covers the concept, not a principle in this sense.))

- Accepted into their suggested tiers as (auto), no source names them (11): Tolerant Reader, Let it crash, Program to an interface, Rule of clarity, Rule of economy, Rule of modularity, Rule of parsimony, Rule of repair, Rule of silence, Rule of simplicity, Zero-overhead principle.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/design-principle.md: 3.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:40 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (24): AHA programming, Amplification principle, Fate-sharing, Locality of behaviour, Make illegal states unrepresentable, Parse, don't validate, Privacy by default, Recognition rather than recall, Rule of Extensibility, Rule of Generation, Rule of Transparency, Secure by default, Simplicity principle, Single choice principle, Visibility of system status, Zero trust, Doherty Threshold, Fitts's Law, Kernighan's Law, Law of Common Region, Lehman's laws of software evolution, Mooers's law, Paradox of the Active User, Separation of Privilege.
- Folded into an existing answer as an alias (1): Tesler's Law of Conservation of Complexity -> Tesler's law.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/design-principle.md: 18.
- Left for you in the Inbox: 4 (2 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Broken Windows.
- Folded into an existing answer as an alias (1): DRY (Don't Repeat Yourself) -> DRY.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/design-principle.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
