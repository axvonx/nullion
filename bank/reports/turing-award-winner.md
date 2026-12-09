# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## turing-award-winner

81 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Richard Hamming ⚠ counts said off-by-one | 22 | 1942 | 2323 | 1.00 | leak | judge (override) | leak | — |
| Ken Thompson | 19 | 776 | 1007 | 0.99 | off-by-one | counts | off-by-one | — |
| Martin Hellman ⚠ counts said off-by-one | 6 | 640 | 232 | 0.88 | leak | judge (override) | leak | — |
| Whitfield Diffie | 6 | 618 | 221 | 0.88 | npe | counts | leak | — |
| Edsger Dijkstra | 1 | 463 | 439 | 0.82 | npe | counts | off-by-one | — |
| Adi Shamir | 0 | 358 | 258 | 0.73 | npe | counts | npe | — |
| Maurice Wilkes ⚠ counts said npe | 25 | 51 | 34 | 0.68 | race | judge (override) | race | — |
| Robin Milner ⚠ counts said npe | 0 | 117 | 207 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| Leslie Lamport | 3 | 67 | 80 | 0.64 | womm | pin | npe | — |
| Leslie Valiant ⚠ counts said npe | 0 | 99 | 203 | 0.63 | race | judge (override) | race | — |
| John Hennessy | 2 | 56 | 106 | 0.63 | npe | counts | leak | — |
| Ron Rivest | 1 | 40 | 66 | 0.55 | leak | counts | npe | — |
| Avi Wigderson | 0 | 31 | 162 | 0.55 | leak | counts | leak | — |
| James Wilkinson | 0 | 128 | 39 | 0.54 | leak | counts | race | — |
| Robert Tarjan | 0 | 22 | 172 | 0.53 | leak | counts | race | — |
| Edwin Catmull | 0 | 106 | 29 | 0.51 | leak | counts | npe | — |
| John Hopcroft | 0 | 36 | 65 | 0.50 | leak | counts | leak | — |
| Marvin Minsky | 0 | 53 | 39 | 0.49 | leak | counts | leak | — |
| Shafi Goldwasser | 0 | 26 | 71 | 0.49 | leak | counts | race | — |
| Allen Newell | 0 | 67 | 26 | 0.48 | leak | counts | leak | — |
| Silvio Micali | 0 | 41 | 40 | 0.48 | leak | counts | race | — |
| John McCarthy | 0 | 48 | 29 | 0.46 | leak | counts | npe | — |
| Jeffrey Ullman | 0 | 21 | 62 | 0.46 | leak | counts | leak | — |
| Leonard Adleman | 0 | 27 | 41 | 0.45 | leak | counts | leak | — |
| David Patterson | 0 | 41 | 26 | 0.45 | leak | counts | leak | — |
| Richard Sutton | 0 | 13 | 72 | 0.45 | leak | counts | leak | — |
| Dennis Ritchie ⚠ counts said leak | 23 | 11 | 3 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Geoffrey Hinton | 0 | 10 | 88 | 0.44 | leak | counts | npe | — |
| John Backus | 0 | 39 | 22 | 0.43 | leak | counts | npe | — |
| Edward Feigenbaum | 0 | 32 | 21 | 0.42 | leak | counts | leak | — |
| Donald Knuth ⚠ counts said leak | 2 | 21 | 10 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| Judea Pearl | 0 | 17 | 33 | 0.41 | leak | counts | leak | — |
| Barbara Liskov | 2 | 15 | 10 | 0.40 | leak | counts | npe | — |
| Amir Pnueli | 0 | 20 | 22 | 0.39 | leak | counts | race | — |
| Herbert Simon | 0 | 26 | 15 | 0.39 | leak | counts | leak | — |
| Juris Hartmanis ⚠ counts said leak | 0 | 22 | 14 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Robert Metcalfe | 0 | 25 | 11 | 0.36 | leak | counts | leak | — |
| Ivan Sutherland | 0 | 19 | 14 | 0.36 | leak | counts | leak | — |
| Gilles Brassard | 0 | 3 | 30 | 0.31 | race | counts | race | — |
| Tim Berners-Lee ⚠ counts said race | 0 | 12 | 8 | 0.30 | off-by-one | judge (override) | off-by-one | — |
| Yoshua Bengio ⚠ counts said race | 0 | 1 | 43 | 0.29 | npe | judge (override) | npe | — |
| Kenneth Iverson | 0 | 8 | 9 | 0.29 | heisenbug | judge | heisenbug | — |
| Jim Gray | 0 | 27 | 2 | 0.28 | race | counts | leak | — |
| Tony Hoare ⚠ counts said race | 0 | 15 | 4 | 0.28 | npe | judge (override) | npe | — |
| Richard Stearns | 0 | 6 | 8 | 0.26 | heisenbug | judge | heisenbug | — |
| Michael Stonebraker | 0 | 16 | 2 | 0.25 | race | counts | leak | — |
| Dana Scott | 0 | 4 | 6 | 0.23 | leak | judge | leak | — |
| Niklaus Wirth | 0 | 11 | 2 | 0.23 | womm | pin | npe | — |
| Alan Perlis ⚠ counts said race | 0 | 10 | 2 | 0.22 | npe | judge (override) | npe | — |
| Charles Bachman | 0 | 5 | 4 | 0.22 | womm | pin | heisenbug | — |
| Jack Dongarra | 0 | 6 | 3 | 0.21 | leak | judge | leak | — |
| Michael Rabin | 0 | 5 | 3 | 0.20 | leak | judge | leak | — |
| Douglas Engelbart | 0 | 7 | 2 | 0.20 | npe | judge | npe | — |
| Fred Brooks ⚠ counts said heisenbug | 0 | 10 | 1 | 0.19 | npe | judge (override) | npe | — |
| Peter Naur | 0 | 4 | 3 | 0.19 | leak | judge | leak | — |
| Stephen Cook | 0 | 5 | 2 | 0.18 | npe | judge | npe | — |
| Kristen Nygaard | 0 | 8 | 1 | 0.18 | race | judge | race | — |
| Ole-Johan Dahl | 0 | 8 | 1 | 0.18 | race | judge | race | — |
| Pat Hanrahan | 0 | 3 | 2 | 0.16 | leak | judge | leak | — |
| Yann LeCun | 0 | 0 | 8 | 0.14 | npe | judge | npe | — |
| Alan Kay | 0 | 9 | 0 | 0.14 | off-by-one | judge | off-by-one | — |
| Richard Karp | 0 | 2 | 2 | 0.14 | leak | judge | leak | — |
| Joseph Sifakis | 0 | 1 | 3 | 0.13 | bitflip | pin | race | — |
| Fernando Corbató | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Butler Lampson | 0 | 1 | 2 | 0.12 | race | judge | race | — |
| Edgar Codd | 0 | 2 | 1 | 0.11 | leak | judge | leak | — |
| Vint Cerf | 0 | 5 | 0 | 0.11 | npe | judge | npe | — |
| Andrew Yao | 0 | 0 | 4 | 0.11 | leak | judge | leak | — |
| Charles Bennett | 0 | 0 | 4 | 0.11 | race | judge | race | — |
| John Cocke | 0 | 4 | 0 | 0.10 | race | judge | race | — |
| Raj Reddy | 0 | 4 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Charles P. Thacker | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| Edmund Clarke | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| Frances Allen | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| Robert Kahn | 0 | 3 | 0 | 0.09 | leak | judge | leak | — |
| E. Allen Emerson | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Manuel Blum | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| William Kahan | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Robert Floyd | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Alfred Aho ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Andrew Barto ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Alan Perlis (counts said race, now npe), Dennis Ritchie (counts said leak, now off-by-one), Donald Knuth (counts said leak, now off-by-one), Fred Brooks (counts said heisenbug, now npe), Juris Hartmanis (counts said leak, now heisenbug), Leslie Valiant (counts said npe, now race), Martin Hellman (counts said off-by-one, now leak), Maurice Wilkes (counts said npe, now race), Richard Hamming (counts said off-by-one, now leak), Robin Milner (counts said npe, now heisenbug), Tim Berners-Lee (counts said race, now off-by-one), Tony Hoare (counts said race, now npe), Yoshua Bengio (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 20:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/turing-award-winner.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Joseph Sifakis; Niklaus Wirth, Leslie Lamport, Charles Bachman): the owner vets them
- scripts/bank/obvious-draft/turing-award-winner.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 81, pass B kept 80 of 82 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/turing-award-winner-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 79/81 answers have a verified link (98%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 81 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 38 | 38 |
| Race condition | 16 | 16 |
| Heisenbug | 6 | 6 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## turing-award-winner
_Name a Turing Award winner_

Works on my machine:
- [ ] Niklaus Wirth
- [ ] Leslie Lamport
- [ ] Tony Hoare
- [ ] Fernando Corbató
- [ ] Kenneth Iverson
- [ ] Charles Bachman
- [ ] other: 

Bit Flip:
- [ ] Richard Stearns
- [ ] James Wilkinson
- [ ] Charles P. Thacker
- [ ] Joseph Sifakis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 10 |
| obvious | done | 26 |
| recall | done | 42 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/turing-award-winner.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/turing-award-winner.md: 17.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).
