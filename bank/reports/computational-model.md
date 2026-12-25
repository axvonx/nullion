# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computation, automaton, calculus.

## computational-model

158 candidates; 43 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CCS ⚠ counts said npe | 4 | 136 | 567 | 0.84 | race | judge (override) | race | — |
| Lambda calculus | 0 | 1118 | 878 | 0.80 | npe | counts | off-by-one | — |
| cellular automaton | 0 | 753 | 360 | 0.76 | npe | counts | npe | — |
| pi-calculus | 0 | 690 | 274 | 0.74 | npe | counts | leak | — |
| DEVS ⚠ counts said npe | 11 | 36 | 177 | 0.74 | race | judge (override) | race | — |
| dataflow model | 0 | 247 | 629 | 0.73 | npe | counts | leak | — |
| stochastic computing ⚠ counts said npe | 0 | 593 | 146 | 0.69 | race | judge (override) | race | — |
| quantum circuit model ⚠ counts said npe | 0 | 121 | 1676 | 0.69 | race | judge (override) | race | — |
| Turing machine | 0 | 119 | 720 | 0.69 | npe | counts | off-by-one | — |
| finite automaton | 0 | 141 | 568 | 0.69 | npe | counts | off-by-one | — |
| Petri net | 0 | 289 | 236 | 0.68 | npe | counts | off-by-one | — |
| hybrid automaton ⚠ counts said npe | 7 | 34 | 52 | 0.66 | race | judge (override) | race | — |
| typed lambda calculus | 0 | 127 | 152 | 0.60 | npe | counts | leak | — |
| process calculus | 0 | 114 | 111 | 0.58 | npe | counts | leak | — |
| Büchi automaton ⚠ counts said npe | 7 | 4 | 77 | 0.56 | race | judge (override) | race | — |
| adiabatic quantum computation | 0 | 92 | 84 | 0.55 | leak | counts | race | — |
| timed automaton | 1 | 28 | 87 | 0.54 | leak | counts | race | — |
| P system | 0 | 120 | 39 | 0.52 | leak | counts | race | — |
| simply typed lambda calculus | 0 | 39 | 92 | 0.50 | leak | counts | leak | — |
| calculus of constructions | 0 | 80 | 24 | 0.46 | leak | counts | race | — |
| pushdown automaton | 0 | 26 | 65 | 0.46 | leak | counts | npe | — |
| random-access machine | 0 | 10 | 128 | 0.44 | leak | counts | npe | — |
| tree automaton | 0 | 20 | 65 | 0.44 | leak | counts | race | — |
| Game of Life ⚠ counts said leak | 0 | 15 | 47 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| combinatory logic ⚠ counts said leak | 0 | 17 | 37 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| bulk synchronous parallel | 0 | 20 | 29 | 0.39 | leak | counts | leak | — |
| finite-state transducer | 0 | 9 | 56 | 0.39 | leak | counts | race | — |
| lambda-mu calculus ⚠ counts said leak | 0 | 25 | 16 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| System F | 0 | 5 | 61 | 0.36 | leak | counts | race | — |
| interaction nets | 0 | 11 | 27 | 0.35 | leak | counts | race | — |
| join-calculus | 0 | 24 | 10 | 0.34 | leak | counts | race | — |
| universal Turing machine | 0 | 4 | 54 | 0.34 | leak | counts | leak | — |
| elementary cellular automaton | 0 | 15 | 15 | 0.34 | leak | counts | leak | — |
| Post tag system ⚠ counts said leak | 0 | 6 | 34 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| vector addition system | 0 | 3 | 56 | 0.33 | leak | counts | race | — |
| asynchronous cellular automaton | 0 | 26 | 7 | 0.33 | leak | counts | race | — |
| abstract state machine | 0 | 11 | 17 | 0.33 | leak | counts | leak | — |
| probabilistic automaton | 0 | 13 | 14 | 0.33 | leak | counts | race | — |
| Actor model | 0 | 4 | 40 | 0.32 | leak | counts | leak | — |
| stochastic Petri net | 0 | 19 | 9 | 0.32 | leak | counts | race | — |
| calculus of structures | 0 | 17 | 9 | 0.32 | race | counts | heisenbug | — |
| quantum Turing machine | 0 | 4 | 34 | 0.31 | race | counts | race | — |
| pattern calculus | 0 | 14 | 10 | 0.31 | race | counts | heisenbug | — |
| counter machine | 0 | 5 | 26 | 0.31 | race | counts | heisenbug | — |
| word RAM | 0 | 1 | 67 | 0.30 | race | counts | race | — |
| coloured Petri net | 0 | 11 | 10 | 0.30 | race | counts | leak | — |
| call-by-push-value | 0 | 3 | 31 | 0.30 | race | counts | heisenbug | — |
| channel system | 0 | 5 | 19 | 0.29 | race | counts | race | — |
| one-way quantum computer | 0 | 15 | 6 | 0.29 | race | counts | race | — |
| Ambient calculus | 0 | 34 | 2 | 0.28 | race | counts | race | — |
| decision tree model | 0 | 1 | 52 | 0.28 | race | counts | race | — |
| quantum cellular automaton | 0 | 9 | 8 | 0.27 | race | judge | race | — |
| parallel random-access machine | 0 | 5 | 14 | 0.27 | race | counts | leak | — |
| stochastic cellular automaton | 0 | 10 | 7 | 0.27 | race | counts | leak | — |
| reversible cellular automaton | 0 | 11 | 6 | 0.27 | race | counts | race | — |
| tree transducer | 0 | 3 | 20 | 0.27 | race | counts | heisenbug | — |
| Mealy machine ⚠ counts said race | 0 | 3 | 19 | 0.27 | npe | judge (override) | npe | — |
| register machine ⚠ counts said race | 0 | 4 | 13 | 0.26 | npe | judge (override) | npe | — |
| probabilistic Turing machine | 0 | 2 | 22 | 0.26 | race | counts | race | — |
| weighted automaton | 0 | 1 | 28 | 0.25 | race | counts | heisenbug | — |
| pointer machine | 0 | 2 | 17 | 0.24 | race | counts | heisenbug | — |
| nondeterministic finite automaton ⚠ counts said race | 0 | 0 | 52 | 0.24 | npe | judge (override) | npe | — |
| quantum finite automaton | 0 | 3 | 12 | 0.24 | race | counts | race | — |
| oracle machine | 0 | 2 | 15 | 0.24 | race | counts | race | — |
| communicating sequential processes | 0 | 3 | 8 | 0.22 | race | judge | race | — |
| stack machine ⚠ counts said heisenbug | 0 | 2 | 11 | 0.22 | leak | judge (override) | leak | — |
| nondeterministic Turing machine | 0 | 2 | 9 | 0.21 | leak | judge | leak | — |
| partitioned global address space | 0 | 1 | 14 | 0.21 | heisenbug | counts | race | — |
| alternating Turing machine | 0 | 1 | 13 | 0.20 | heisenbug | counts | race | — |
| Kahn process network | 0 | 3 | 5 | 0.19 | npe | judge | npe | — |
| Blum-Shub-Smale machine | 0 | 3 | 5 | 0.19 | race | judge | race | — |
| well-structured transition system | 0 | 1 | 11 | 0.19 | heisenbug | counts | heisenbug | — |
| PEPA | 0 | 2 | 6 | 0.19 | race | judge | race | — |
| parallel external memory | 0 | 2 | 5 | 0.18 | race | judge | race | — |
| nondeterministic constraint logic | 0 | 3 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| marked graph | 0 | 4 | 2 | 0.17 | race | judge | race | — |
| algebraic Petri net | 0 | 1 | 6 | 0.16 | race | judge | race | — |
| permutation automaton | 0 | 2 | 3 | 0.15 | heisenbug | judge | heisenbug | — |
| Muller automaton | 0 | 1 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| network automaton | 0 | 1 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| Lenia | 0 | 0 | 10 | 0.15 | heisenbug | counts | race | — |
| two-way finite automaton | 0 | 1 | 4 | 0.14 | race | judge | race | — |
| extended finite-state machine | 0 | 1 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| cell-probe model | 0 | 0 | 9 | 0.14 | race | judge | race | — |
| queue automaton | 0 | 2 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| lattice gas automaton | 0 | 2 | 2 | 0.13 | race | judge | race | — |
| second-order cellular automaton | 0 | 2 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| X-machine | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| multitape Turing machine | 0 | 0 | 7 | 0.13 | leak | judge | leak | — |
| mobile automaton | 0 | 6 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Moore machine | 0 | 0 | 6 | 0.12 | npe | judge | npe | — |
| calculus of broadcasting systems | 0 | 5 | 0 | 0.11 | race | judge | race | — |
| tree-walking automaton | 0 | 2 | 1 | 0.11 | race | judge | race | — |
| nets within nets | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| pebble automaton | 0 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Langton's ant | 0 | 1 | 2 | 0.11 | womm | pin | leak | — |
| constraint automaton | 0 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| communicating finite-state machine | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| Krivine machine | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| Robertson-Webb query model | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| algebra of communicating processes | 0 | 0 | 4 | 0.10 | race | judge | race | — |
| API-Calculus | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| alternating finite automaton | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Markov algorithm | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| SECD machine | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Warren Abstract Machine | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Abelian sandpile model | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| alternating tree automaton | 0 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| Zeno machine | 0 | 0 | 3 | 0.08 | heisenbug | judge | heisenbug | — |
| Greenberg-Hastings cellular automaton | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| applicative computing systems | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| random-access Turing machine | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| SKI combinator calculus | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| CEK machine | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| symmetric Turing machine | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Hamiltonian quantum computation | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Wireworld | 0 | 1 | 0 | 0.04 | womm | pin | heisenbug | — |
| quantum dot cellular automaton | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| well-formed Petri net | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| linear bounded automaton | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| temporal process language | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| signal transition graph | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Post canonical system | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Post-Turing machine | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| random-access stored-program machine | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| massively parallel communication | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Scott information system | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| multi-track Turing machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| read-only Turing machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unambiguous Turing machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree stack automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| infinite-tree automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nested stack automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| embedded pushdown automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turmite | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| graph reduction machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| categorical abstract machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogP machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| transdichotomous model ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| billiard-ball computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wang B-machine | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| alternating timed automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lazy linear hybrid automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| self-verifying finite automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| augmented transition network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream X-machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cyclic cellular automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| block cellular automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| movable cellular automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Codd's cellular automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ulam-Warburton automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| continuous spatial automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| signal automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| B, C, K, W system ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| binary combinatory logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| von Neumann cellular automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thread automaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| semiautomaton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Game of Life (counts said leak, now off-by-one), register machine (counts said race, now npe), CCS (counts said npe, now race), hybrid automaton (counts said npe, now race), Büchi automaton (counts said npe, now race), Mealy machine (counts said race, now npe), combinatory logic (counts said leak, now heisenbug), Post tag system (counts said leak, now heisenbug), quantum circuit model (counts said npe, now race), stack machine (counts said heisenbug, now leak), lambda-mu calculus (counts said leak, now heisenbug), stochastic computing (counts said npe, now race), DEVS (counts said npe, now race), nondeterministic finite automaton (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## computational-model
_Name a computational model_

Works on my machine:
- [ ] Langton's ant
- [ ] Wireworld
- [ ] Iota and Jot
- [ ] Turmite
- [ ] Zeno machine
- [ ] billiard-ball computer
- [ ] other: 

Bit Flip:
- [ ] Zeno machine
- [ ] Wang B-machine
- [ ] Graph reduction machine
- [ ] Krivine machine
- [ ] mobile automaton
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 9 |
| filter | done | 151 |
| compare | done | 0 |
| escalate | done | 84 |
| merge | done | 10 |
| obvious | done | 48 |
| recall | failed | 59 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 15/20 also have an acceptable tier. Not members: Communicating finite-state machines (Plural inflection of 'communicating finite-state machine', which is already a sampled answer. Per the rule, inflection duplicates are aliases, not a new entry.), lazy linear hybrid automaton (I cannot confirm this term exists. Linear hybrid automata are real (Alur, Henzinger), but 'lazy linear hybrid automaton' is not a term I can attribute to a source, so the rule says to reject it. Tier would be Heisenbug if it were real.).

## Pipeline report

Generated 2026-11-28 21:26 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computational-model.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Wang B-machine; Langton's ant, Turmite, Wireworld): the owner vets them
- scripts/bank/obvious-draft/computational-model.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 147, pass B kept 125 of 1043 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/computational-model-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'Communicating finite-state machines' duplicates 'communicating finite-state machine' |
| link coverage | PASS | 119/185 answers have a verified link (64%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 15/20 with acceptable tier |
| answer count | PASS | 185 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 23 | 23 |
| Memory leak | 27 | 27 |
| Race condition | 60 | 60 |
| Heisenbug | 70 | 70 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computational-model
_Name a computational model_

Works on my machine:
- [ ] Langton's ant
- [ ] Wireworld
- [ ] Iota and Jot
- [ ] Turmite
- [ ] Zeno machine
- [ ] billiard-ball computer
- [ ] other: 

Bit Flip:
- [ ] Zeno machine
- [ ] Wang B-machine
- [ ] Graph reduction machine
- [ ] Krivine machine
- [ ] mobile automaton
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 9 |
| filter | done | 151 |
| compare | done | 0 |
| escalate | done | 84 |
| merge | done | 10 |
| obvious | done | 48 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 78 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:42 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Branching program, Fractran, Mu-recursive functions.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): Artificial neural network, Recurrent neural network, Abstract rewriting system, Accumulator machine, Communicating X-machine, Deterministic Büchi automaton, External memory model, General recursive functions, Generalized Büchi automaton, Linear context-free rewriting systems, Membrane computing, Multidimensional Turing machine, Nondeterministic Büchi automaton, Nondeterministic pushdown automaton, Oblivious RAM, One-instruction set computer, Parity automaton, Partial combinatory algebra, Positive range concatenation grammar, Post machine, Rabin automaton, Semi-deterministic Büchi automaton, Streett automaton, Topological quantum computer, Transition system, Visibly pushdown automaton, Weak Büchi automaton, Alternating automaton, Deterministic automaton, range concatenation grammar, sequential machine, Peptide computing.
- Folded into an existing answer as an alias (3): Deterministic Turing machine -> Turing machine, quantum finite automata -> quantum finite automaton, two-way finite automata -> two-way finite automaton.
- Rejected to design/inbox-rejected/computational-model.md: 2.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:30 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): log-space transducer (It is a transducer used to define log-space reductions, not a standalone model of computation; the only article found is about log-space reduction, which falls under complexity results.))

- Accepted into their suggested tiers as (auto), no source names them (5): Abstract machine, Augmented marked graph, Counter-free automaton, P′′, ω-automaton.
- Folded into an existing answer as an alias (1): Deterministic context-free automaton -> pushdown automaton.
- Rejected to design/inbox-rejected/computational-model.md: 1.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): CARDIAC (CARDIAC is a cardboard teaching computer, listed in Wikipedia's Models of computation category, but it is a specific teaching device/simulated machine rather than a formal model; the alias is its expanded name. Borderline, but out as a specific product/instance.))

- Accepted into their suggested tiers as (auto), no source names them (40): E-LOTOS, Abstract rewriting machine, Aperiodic finite-state automaton, Attributed graph grammar, Bigraph, Bird–Meertens formalism, Boson sampling, Bridging model, CO-OPN, Circuits over sets of natural numbers, Cirquent calculus, Co-Büchi automaton, CoDi, Continuous automaton, Double pushout graph rewriting, Dualistic Petri nets, Filtered-popping recursive transition network, Fork–join model, General purpose analog computer, General recursive function, Generalized nondeterministic finite automaton, Globally asynchronous locally synchronous, HBJ model, HighLife, Input/output automaton, Kappa calculus, Nobili cellular automata, One clean qubit model, Population protocol, Prioritized Petri net, Pure type system, Real RAM, Recursive transition network, Relational transducer, Seeds, Semi-Thue system, System U, Unambiguous finite automaton, Wolfram's 2-state 3-symbol Turing machine, ZX-calculus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 9.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:26 UTC (Sonnet; its 27 unsure to Opus, which answered 27; precision check 6/10, second sample 5/10; below 90%: every accepted line reviewed (1 more, 0 more flagged); flagged (stayed in the Inbox): Type-0 grammar (Chomsky hierarchy class of grammars (equivalent to Turing machines), not a distinct computational model. It is a language class, and the evidence is only a disambiguation page.); Quantum walk (A quantum analogue of random walks. It is used as a universal computation model in the literature, but it is chiefly a process or algorithmic primitive, and the evidence only describes it as a variation of random walks.); Linear graph grammar (A graph grammar type that generates graph languages, a rewriting formalism for graphs rather than a named computational model. Weak evidence and a thin link to the category.); Indexed grammar (A formal grammar type that generates a language class, not a model of computation. The source line is only a category label ('Language theory'). The matching automaton is the nested stack automaton.); Formal grammar (A formal grammar is a generative rule system in formal language theory, listed in the automata category, but it is not itself a model of computation; tier 'Null pointer exception' is also too common. Though Wikipedia lists it, grammars are neighbouring-domain concepts.); Matrix grammar (A regulated-rewriting grammar type from formal language theory, not a computational model in the sense of the scope.); Tree-adjoining grammar (A linguistic grammar formalism, not a model of computation; the automata page lists it only as a grammar. Tier would be deeper anyway.); Growing context-sensitive grammar (A restricted grammar class, not a model of computation; it is a language-theory formalism.); Context-sensitive grammar (A grammar class (Chomsky hierarchy), not a computational model; its equivalent machine is the linear bounded automaton. Memory leak tier is also too common.))

- Accepted into their suggested tiers as (auto), no source names them (12): CARDIAC, LOTOS, Reo, UML state machine, Life-like cellular automaton, McCarthy formalism, Production system, Q-systems, Single pushout graph rewriting, Straight-line program, Tagged deterministic finite automaton, Wang tile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 12.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Arithmetic circuit, Storage modification machine.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:00 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): Span program (Span programs are a linear-algebraic computational model for Boolean functions (Karchmer-Wigderson), used in quantum query complexity; real and named, but classified here as complexity/lower-bound tool; unsure it counts as a computational model.); Quantum walk (Quantum walk is a quantum analogue of random walks, used as a basis for algorithms and a universal computation model, but the article describes a process, not a named model of computation per se; borderline, and I'm not sure enough to keep it. Tier also off.); ZINC abstract machine (ZAM is the OCaml bytecode interpreter's abstract machine, an implementation design rather than a theoretical computational model; falls under runtime/implementation, so out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (34): Abstract tile assembly model, Algebraic computation tree, Asynchronous shared memory model, Beeping model, CESK machine, CONGEST model, Cache-oblivious model, Communication complexity model, Congested clique, Discrete event model, Dynamic dataflow, Heard-Of model, Heterochronous dataflow, Infinite-time Turing machine, Interactive proof system, Iterated immediate snapshot model, LOCAL model, Linear optical quantum computing, Malament–Hogarth spacetime computer, Message passing model, Ordinal Turing machine, Parameterized synchronous dataflow, Physarum machine, Pregel model, Quantum lambda calculus, Quantum random-access machine, Scenario-aware dataflow, Splicing system, Sticker system, Streaming model, Synchronous reactive model, Three Instruction Machine, Type-2 Turing machine, Work-depth model.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Algebraic decision tree -> Algebraic computation tree.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computational-model.md: 11.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
