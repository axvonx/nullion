# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## refactoring

71 candidates; 45 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Move Method | 1 | 35 | 18 | 0.87 | npe | counts | off-by-one | — |
| Rename Method | 1 | 8 | 41 | 0.80 | npe | counts | off-by-one | — |
| Extract Method | 0 | 2333 | 1263 | 0.80 | npe | counts | off-by-one | — |
| Parameterize Function ⚠ counts said npe | 0 | 89 | 157 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Extract Variable | 1 | 12 | 20 | 0.78 | npe | counts | off-by-one | — |
| Extract Class | 0 | 31 | 56 | 0.77 | npe | counts | npe | — |
| Inline Method | 36 | 11 | 13 | 0.73 | npe | counts | npe | — |
| Split Phase ⚠ counts said npe | 0 | 41 | 9 | 0.63 | race | judge (override) | race | — |
| Parallel Change | 0 | 17 | 22 | 0.62 | womm | pin | race | — |
| Substitute Algorithm | 0 | 18 | 5 | 0.49 | leak | counts | leak | — |
| Move Field | 0 | 3 | 21 | 0.45 | leak | counts | leak | — |
| Decompose Conditional ⚠ counts said leak | 0 | 4 | 14 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Split Variable | 0 | 2 | 21 | 0.42 | leak | counts | race | — |
| Collapse Hierarchy | 0 | 11 | 2 | 0.37 | leak | counts | leak | — |
| Extract Interface | 0 | 7 | 3 | 0.36 | leak | judge | leak | — |
| Split Loop | 0 | 2 | 4 | 0.28 | heisenbug | judge | heisenbug | — |
| Rename Variable ⚠ counts said race | 0 | 0 | 13 | 0.26 | off-by-one | judge (override) | off-by-one | — |
| Strangler Fig | 0 | 2 | 2 | 0.23 | womm | pin | race | — |
| Introduce Assertion | 0 | 1 | 2 | 0.18 | leak | judge | leak | — |
| Split Table | 0 | 1 | 2 | 0.18 | leak | judge | leak | — |
| Hide Delegate | 0 | 3 | 0 | 0.15 | leak | judge | leak | — |
| Remove Dead Code | 0 | 1 | 1 | 0.14 | npe | judge | npe | — |
| Replace Type Code with Subclasses | 0 | 2 | 0 | 0.12 | race | judge | race | — |
| Pull Up Method | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| Replace Function with Command | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Inline Variable | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| Encapsulate Collection | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Push Down Method | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| Rename Field ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Encapsulate Field ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Encapsulate Record ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Introduce Null Object | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Extract Superclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Inline Class ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pull Up Field ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pull Up Constructor Body ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Push Down Field ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Combine Functions into Class ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Combine Functions into Transform ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove Subclass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove Setting Method ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remove Middle Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Remove Flag Argument ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Parameter with Query ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Query with Parameter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Derived Variable with Query ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Temp with Query ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Replace Constructor with Factory Function ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Control Flag with Break ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Error Code with Exception ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Replace Exception with Precheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Command with Function ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Inline Code with Function Call ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Replace Loop with Pipeline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Replace Magic Literal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Replace Nested Conditional with Guard Clauses ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Replace Conditional with Polymorphism ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Replace Primitive with Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Replace Inheritance with Delegation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Replace Subclass with Delegate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Return Modified Value ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Separate Query from Modifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slide Statements ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Consolidate Conditional Expression ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Preserve Whole Object | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Change Reference to Value ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Change Value to Reference ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Move Statements into Function ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Move Statements to Callers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Introduce Parameter Object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Branch by Abstraction ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Rename Variable (counts said race, now off-by-one), Decompose Conditional (counts said leak, now heisenbug), Split Phase (counts said npe, now race), Parameterize Function (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:49 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/refactoring.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Preserve Whole Object; Introduce Null Object, Strangler Fig, Parallel Change): the owner vets them
- scripts/bank/obvious-draft/refactoring.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 66, pass B kept 71 of 98 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | 49/57 real probe answers playable (86%); 0 Inbox-only, 8 added to the Inbox; misses: Rename Column, Introduce Surrogate Key, Form Template Method, Move Column, Replace Column with Table, Encapsulate Table with View, Introduce Foreign Key, Drop Column (design/recall/refactoring-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 4/71 answers have a verified link (6%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 71 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 24 | 24 |
| Race condition | 28 | 28 |
| Heisenbug | 4 | 4 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## refactoring
_Name a refactoring_

Works on my machine:
- [ ] Introduce Null Object
- [ ] Replace Magic Literal
- [ ] Remove Flag Argument
- [ ] Strangler Fig
- [ ] Branch by Abstraction
- [ ] Parallel Change
- [ ] other: 

Bit Flip:
- [ ] Split Phase
- [ ] Slide Statements
- [ ] Return Modified Value
- [ ] Preserve Whole Object
- [ ] Change Value to Reference
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 26 |
| harvest | done | 1 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 6 |
| obvious | done | 12 |
| recall | done | 46 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): Move Column (I cannot confirm that a catalogue, book or article names this as a refactoring. No evidence line supports it, so I do not treat it as existing.))

- Accepted into their suggested tiers as (auto), no source names them (5): Rename Column, Introduce Surrogate Key, Form Template Method, Replace Column with Table, Drop Column.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/refactoring.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): Move Column, Introduce Foreign Key, Change Bidirectional Association to Unidirectional, Change Unidirectional Association to Bidirectional, Duplicate Observed Data, Encapsulate Classes with Factory, Encapsulate Composite with Builder, Encapsulate Downcast, Hide Method, Inline Singleton, Introduce Foreign Method, Introduce Local Extension, Introduce Polymorphic Creation with Factory Method, Move Accumulation to Collecting Parameter, Move Accumulation to Visitor, Move Creation Knowledge to Factory, Move Embellishment to Decorator, Replace Array with Object, Replace Conditional Dispatcher with Command, Replace Conditional Logic with Strategy, Replace Constructors with Creation Methods, Replace Delegation with Inheritance, Replace Hard-Coded Notification with Observer, Replace Implicit Language with Interpreter, Replace Implicit Tree with Composite, Replace One/Many Distinctions with Composite, Replace Parameter with Method Call, Replace State-Altering Conditionals with State, Split Temporary Variable, Unify Interfaces with Adapter.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/refactoring.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Encapsulate Table with View, Replace Parameter with Method, Compose Method, Extract Adapter.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/refactoring.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).
