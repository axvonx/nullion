# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: programming, computation.

## programming-paradigm

50 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Object-oriented programming | 2 | 2318 | 690 | 1.00 | off-by-one | counts | off-by-one | — |
| Logic programming ⚠ counts said off-by-one | 1 | 7081 | 1817 | 0.93 | leak | judge (override) | leak | — |
| Functional programming | 1 | 1400 | 747 | 0.92 | off-by-one | counts | off-by-one | — |
| Generic programming ⚠ counts said off-by-one | 5 | 413 | 535 | 0.91 | leak | judge (override) | leak | — |
| Constraint programming | 0 | 1718 | 488 | 0.78 | npe | counts | leak | — |
| Probabilistic programming ⚠ counts said npe | 0 | 849 | 662 | 0.76 | race | judge (override) | race | — |
| Quantum programming ⚠ counts said npe | 0 | 484 | 524 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Imperative programming | 0 | 249 | 238 | 0.63 | npe | counts | off-by-one | — |
| Extensible programming ⚠ counts said npe | 2 | 37 | 44 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| Declarative programming | 0 | 229 | 149 | 0.60 | npe | counts | off-by-one | — |
| Structured programming | 0 | 334 | 104 | 0.60 | npe | counts | npe | — |
| Differentiable programming ⚠ counts said npe | 0 | 131 | 194 | 0.58 | race | judge (override) | race | — |
| Probabilistic logic programming ⚠ counts said npe | 0 | 236 | 108 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| Reactive programming | 0 | 289 | 90 | 0.58 | npe | counts | npe | — |
| Stream processing | 0 | 96 | 208 | 0.57 | npe | counts | npe | — |
| Aspect-oriented programming | 0 | 434 | 53 | 0.57 | npe | counts | leak | — |
| Symbolic programming | 0 | 73 | 111 | 0.52 | leak | counts | race | — |
| Dataflow programming | 0 | 202 | 39 | 0.51 | leak | counts | npe | — |
| Functional logic programming | 0 | 171 | 33 | 0.49 | leak | counts | race | — |
| Array programming | 0 | 98 | 48 | 0.48 | womm | pin | npe | — |
| Modular programming | 0 | 94 | 46 | 0.48 | leak | counts | npe | — |
| Inductive programming | 0 | 73 | 42 | 0.46 | leak | counts | race | — |
| Metaprogramming | 0 | 24 | 98 | 0.45 | leak | counts | leak | — |
| Procedural programming ⚠ counts said leak | 0 | 74 | 35 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| Event-driven programming | 0 | 57 | 36 | 0.44 | leak | counts | npe | — |
| Choreographic programming | 0 | 40 | 49 | 0.44 | bitflip | pin | heisenbug | — |
| Literate programming | 0 | 75 | 24 | 0.43 | leak | counts | leak | — |
| Nondeterministic programming ⚠ counts said leak | 0 | 44 | 22 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Concurrent logic programming | 0 | 69 | 10 | 0.37 | leak | counts | race | — |
| Concurrent object-oriented programming | 0 | 77 | 9 | 0.37 | leak | counts | race | — |
| Multi-stage programming | 0 | 37 | 13 | 0.36 | leak | counts | leak | — |
| Data-driven programming ⚠ counts said leak | 0 | 16 | 16 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Flow-based programming | 0 | 27 | 9 | 0.32 | race | counts | race | — |
| Feature-oriented programming | 0 | 32 | 4 | 0.29 | race | counts | race | — |
| Invariant-based programming | 0 | 18 | 4 | 0.26 | race | counts | heisenbug | — |
| Language-oriented programming | 0 | 12 | 5 | 0.25 | race | counts | race | — |
| Process-oriented programming | 0 | 8 | 3 | 0.20 | race | judge | race | — |
| Function-level programming | 0 | 2 | 5 | 0.17 | heisenbug | judge | heisenbug | — |
| Multitier programming | 0 | 5 | 2 | 0.16 | race | judge | race | — |
| Total functional programming | 0 | 5 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Concurrent constraint logic programming | 0 | 14 | 0 | 0.15 | heisenbug | counts | race | — |
| Macroprogramming | 0 | 1 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| Role-oriented programming | 0 | 8 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Prototype-based programming | 0 | 2 | 1 | 0.10 | npe | judge | npe | — |
| Subject-oriented programming | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Automata-based programming | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Tacit programming | 0 | 1 | 0 | 0.04 | womm | pin | heisenbug | — |
| Stack-oriented programming | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Set theoretic programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Value-level programming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Procedural programming (counts said leak, now off-by-one), Logic programming (counts said off-by-one, now leak), Probabilistic logic programming (counts said npe, now heisenbug), Generic programming (counts said off-by-one, now leak), Differentiable programming (counts said npe, now race), Probabilistic programming (counts said npe, now race), Nondeterministic programming (counts said leak, now heisenbug), Quantum programming (counts said npe, now heisenbug), Data-driven programming (counts said leak, now heisenbug), Extensible programming (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## programming-paradigm
_Name a programming paradigm_

Works on my machine:
- [ ] Literate programming
- [ ] Tacit programming
- [ ] Stack-oriented programming
- [ ] Array programming
- [ ] other: 

Bit Flip:
- [ ] Choreographic programming
- [ ] Set theoretic programming
- [ ] Automata-based programming
- [ ] Nondeterministic programming
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 12 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 9 |
| obvious | done | 19 |
| recall | failed | 83 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/programming-paradigm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Choreographic programming; Tacit programming, Stack-oriented programming, Array programming): the owner vets them
- scripts/bank/obvious-draft/programming-paradigm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 48, pass B kept 42 of 1356 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses: delegation-based programming (design/recall/programming-paradigm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 53/83 answers have a verified link (64%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 83 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 19 | 19 |
| Race condition | 17 | 17 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## programming-paradigm
_Name a programming paradigm_

Works on my machine:
- [ ] Literate programming
- [ ] Tacit programming
- [ ] Stack-oriented programming
- [ ] Array programming
- [ ] other: 

Bit Flip:
- [ ] Choreographic programming
- [ ] Set theoretic programming
- [ ] Automata-based programming
- [ ] Nondeterministic programming
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 12 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 9 |
| obvious | done | 19 |
| recall | done | 13 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 24 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): concurrent programming, reflective programming.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Agent-oriented programming, Applicative programming, Automatic mutual exclusion, Class-based, Distributed programming, Higher-order programming, Unstructured programming, Object-based programming, Parallel programming model, Partitioned global address space, Production system, Rule-based programming, Service-oriented programming, Visual programming, Attribute-oriented programming, Invariant-based.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 5.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Point-free style, von Neumann languages, Attribute-oriented, Programming by demonstration, Programming by example.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 1.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Concurrent computing, Parallel computing, Signal programming, Message passing, Example-centric programming, Expression-oriented programming, Structured concurrency.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:49 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 2/3; flagged (stayed in the Inbox): Origami programming (Wikipedia's Category:Programming paradigms lists 'FOSD origami', which is a feature-oriented software development technique, not a paradigm. Origami programming in the functional sense (folds/unfolds) is a technique, not a paradigm. Listed under the alias, so the entry is a dubious fit.))

- Accepted into their suggested tiers as (auto), no source names them (2): Grammar-oriented programming, Natural language programming.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:48 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): constraint imperative programming, Context-oriented programming, Join calculus, Self-adjusting computation.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:19 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Concurrent -> concurrent programming.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:51 UTC (Sonnet; its 49 unsure to Opus, which answered 49; precision check 5/10, second sample 10/10; flagged (stayed in the Inbox): Nets within nets (A Petri net formalism variant, a modelling concept in Models of computation, not a recognised programming paradigm; a sub-variant of Petri net.); Quantum circuit model (A computation model for quantum hardware, not a programming paradigm; the paradigm is quantum programming. Alias-like variant of a hardware model.); Markov algorithm (A model of computation (string rewriting) in Wikipedia's Models of computation category, but not a programming paradigm; it is a formalism, not a style used to classify languages. Term rewriting covers the paradigm.); μ-recursive functions (A mathematical computability formalism, not a programming paradigm; the scope's functional entry lists lambda calculus but μ-recursion is not a style of programming.); Distributed computing (A field/system architecture, not a programming paradigm; listed on the parallel programming model page but is not a style of organising a program.))

- Accepted into their suggested tiers as (auto), no source names them (43): Petri net, Quantum computing, Origami programming, Algebra of communicating processes, Bidirectional programming, Data-oriented programming, Datalog, Fork-join model, Interaction nets, MapReduce, SPMD, Task parallelism, Ambient calculus, Block-based programming, Bulk synchronous parallel, Intentional programming, Spreadsheet programming, API Calculus, Applicative computing systems, Associative processing, Bayesian programming, Calculus of broadcasting systems, Coordination programming, Data-oriented design, Data parallelism, Global-view Task parallelism, Grammar-oriented, Interactive programming, Shared memory, Unstructured, Nondeterministic, P system, PEPA, Pattern calculus, Reflective, Relational model, Relativistic programming, SKI combinator calculus, Scientific community metaphor, Scripting, Set-theoretic, Transaction logic, fusion calculus.
- Folded into an existing answer as an alias (6): String rewriting -> term rewriting, Block-structured -> structured programming, Concurrency -> concurrent programming, Inductive -> inductive programming, Streams -> stream processing, Tabled logic programming -> logic programming.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 103.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Tuple spaces.
- Folded into an existing answer as an alias (4): Petri nets -> Petri net, ACP -> Algebra of communicating processes, Interactive -> Interactive programming, Linda -> Tuple spaces.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/programming-paradigm.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
