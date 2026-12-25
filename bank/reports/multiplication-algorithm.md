# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## multiplication-algorithm

11 candidates; 1 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Karatsuba | 0 | 166 | 46 | 0.80 | npe | counts | off-by-one | — |
| Wallace tree | 0 | 39 | 9 | 0.80 | npe | counts | leak | — |
| Toom–Cook multiplication | 0 | 36 | 17 | 0.80 | npe | counts | npe | — |
| Dadda multiplier | 0 | 11 | 1 | 0.40 | leak | counts | npe | — |
| Schönhage–Strassen algorithm | 0 | 2 | 2 | 0.31 | npe | judge | npe | — |
| Booth's algorithm | 0 | 6 | 0 | 0.22 | off-by-one | judge | off-by-one | — |
| Lattice multiplication | 0 | 0 | 1 | 0.12 | womm | pin | npe | — |
| Napier's bones | 0 | 1 | 0 | 0.08 | womm | pin | leak | — |
| Ancient Egyptian multiplication | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| FOIL method ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Genaille–Lucas rulers | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## multiplication-algorithm
_Name a multiplication algorithm_

Works on my machine:
- [ ] Ancient Egyptian multiplication
- [ ] Napier's bones
- [ ] Wallace tree
- [ ] Lattice multiplication
- [ ] other: 

Bit Flip:
- [ ] Dadda multiplier
- [ ] Schönhage–Strassen algorithm
- [ ] Lattice multiplication
- [ ] Genaille–Lucas rulers
- [ ] Ancient Egyptian multiplication
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 7 |
| obvious | done | 13 |
| recall | failed | 119 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: Winograd's inner-product trick (Winograd's 1968 trick reduces multiplications in matrix/inner-product computation. Matrix multiplication is Out of scope.), CORDIC-based multiplication (Descriptive phrase for applying CORDIC to multiplication, not an established named kind. Unsure it exists as a named method, so it is rejected.).

## Pipeline report

Generated 2026-11-29 08:04 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/multiplication-algorithm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Genaille–Lucas rulers; Napier's bones, Ancient Egyptian multiplication, Lattice multiplication): the owner vets them
- scripts/bank/obvious-draft/multiplication-algorithm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 11 of 55 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Polynomial Karatsuba (design/recall/multiplication-algorithm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 33/61 answers have a verified link (54%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 10 | 10 |
| Race condition | 16 | 16 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## multiplication-algorithm
_Name a multiplication algorithm_

Works on my machine:
- [ ] Ancient Egyptian multiplication
- [ ] Napier's bones
- [ ] Wallace tree
- [ ] Lattice multiplication
- [ ] other: 

Bit Flip:
- [ ] Dadda multiplier
- [ ] Schönhage–Strassen algorithm
- [ ] Lattice multiplication
- [ ] Genaille–Lucas rulers
- [ ] Ancient Egyptian multiplication
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 7 |
| obvious | done | 13 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 20 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Polynomial Karatsuba -> Karatsuba.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Trachtenberg system.
- Folded into an existing answer as an alias (1): Schoolbook long multiplication -> long multiplication.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 5.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): Number-theoretic transform (A transform used inside multiplication (e.g. Schönhage–Strassen), not itself a multiplication algorithm; it is a DFT over a ring. Listed on the Multiplication algorithm page as a component.))

- Accepted into their suggested tiers as (auto), no source names them (5): Preparata–Sarwate algorithm, Shift-and-add algorithm, Prosthaphaeresis, Schönhage–Strassen, grid method.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 22.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Irish logarithm, Kochanski multiplication.
- Folded into an existing answer as an alias (1): Schönhage -> Schönhage–Strassen.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:31 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Mixed-level Toom–Cook -> Toom–Cook multiplication.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:42 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 5/6; flagged (stayed in the Inbox): Mulders' short product (Mulders' short product computes only the low or high half of a product, a technique/variant rather than a distinct full multiplication algorithm; borderline, and not confidently a named kind in the category.))

- Accepted into their suggested tiers as (auto), no source names them (5): Blakley's algorithm, Braun multiplier, Cantor–Kaltofen algorithm, De–Kurur–Saha–Saptharishi algorithm, Harvey–van der Hoeven–Lecerf algorithm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:10 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): Bernstein's algorithm (The name is ambiguous. Bernstein's work on multiplication by constants is not a standard named algorithm, and 'Bernstein's algorithm' also refers to other things (e.g. Bernstein–Vazirani). It reads as a vague label rather than a named multiplication kind.); Schönhage's triadic algorithm (I am not sure this exists as a distinct named algorithm. Schönhage's ternary variant of Schönhage–Strassen is not widely named this way, and the aliases look like invented descriptions of a variant.))

- Accepted into their suggested tiers as (auto), no source names them (23): Mulders' short product, 4:2 compressor tree, Additive FFT multiplication, Balanced delay tree, Berlekamp multiplier, Bipartite modular multiplication, Bull-Horrocks algorithm, Chinese rod multiplication, Coarsely Integrated Hybrid Scanning, Coarsely Integrated Operand Scanning, Comb method, Digit-serial multiplier, Finely Integrated Operand Scanning, Finely Integrated Product Scanning, Finger multiplication, Irrational base discrete weighted transform, Japanese stick multiplication, Logarithm multiplication, Nikhilam method, Overturned-stairs tree, Separated Operand Scanning, Three-prime NTT multiplication, Vedic multiplier.
- Folded into an existing answer as an alias (4): Karatsuba–Ofman multiplication over GF(2) -> Karatsuba, Toom-6.5 -> Toom–Cook multiplication, Toom-8.5 -> Toom–Cook multiplication, Unbalanced Toom-Cook -> Toom–Cook multiplication.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 5.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:53 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): Bernstein's algorithm (Bernstein's constant-multiplication work is a vague name; 'Bernstein's algorithm' is ambiguous and not an established named multiplication method. No source.))

- Accepted into their suggested tiers as (auto), no source names them (15): Line multiplication, Log-antilog table multiplication, López-Dahab multiplication, Nikhilam sutra, Brickell's method, Cantor-Kaltofen multiplication, Fermat number transform multiplication, Hybrid scanning multiplication, Odd-even Karatsuba, Operand scanning, Reduced-area multiplier, Shoup's multiplication, Three-prime FFT multiplication, operand caching, Truncated multiplication.
- Folded into an existing answer as an alias (3): Schönhage's triadic algorithm -> Schönhage–Strassen, Radix-8 Booth multiplication -> Booth's algorithm, Signed Montgomery multiplication -> Montgomery multiplication.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): consecutive operand caching -> operand caching, hybrid multiplication -> Hybrid scanning multiplication, Logarithm table multiplication -> Logarithm multiplication.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/multiplication-algorithm.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
