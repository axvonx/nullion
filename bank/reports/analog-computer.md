# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## analog-computer

88 candidates; 61 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Sector ⚠ counts said npe | 299 | 7957 | 5028 | 0.80 | race | judge (override) | race | — |
| Matchbox Educable Noughts and Crosses Engine ⚠ counts said npe | 0 | 82 | 60 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Nomogram | 0 | 199 | 34 | 0.77 | npe | counts | leak | — |
| Abacus | 0 | 122 | 26 | 0.74 | npe | counts | off-by-one | — |
| Analytical engine | 0 | 52 | 48 | 0.73 | npe | counts | npe | — |
| Difference engine | 0 | 25 | 47 | 0.67 | npe | counts | npe | — |
| Differential analyser | 0 | 60 | 14 | 0.62 | npe | counts | npe | — |
| E6-B flight computer | 0 | 12 | 19 | 0.52 | leak | counts | leak | — |
| Astrolabe | 0 | 22 | 8 | 0.49 | leak | counts | leak | — |
| Slide rule | 0 | 8 | 6 | 0.38 | off-by-one | judge | off-by-one | — |
| Millionaire calculator | 0 | 7 | 5 | 0.36 | heisenbug | judge | heisenbug | — |
| Planisphere | 0 | 10 | 3 | 0.34 | leak | counts | race | — |
| Orrery | 0 | 4 | 2 | 0.25 | leak | judge | leak | — |
| Turing Tumble | 0 | 6 | 1 | 0.23 | heisenbug | judge | heisenbug | — |
| Antikythera mechanism ⚠ counts said race | 0 | 15 | 0 | 0.23 | off-by-one | judge (override) | off-by-one | — |
| Pascaline | 0 | 3 | 1 | 0.19 | off-by-one | judge | off-by-one | — |
| Suanpan | 0 | 8 | 0 | 0.18 | race | judge | race | — |
| Water integrator | 0 | 5 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Curta | 6 | 4 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| Planimeter | 0 | 3 | 0 | 0.12 | leak | judge | leak | — |
| Counting board | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| Soroban | 0 | 2 | 0 | 0.09 | race | judge | race | — |
| Calculus ratiocinator | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Napier's bones | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| MONIAC | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Bygrave slide rule | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Yupana | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Volvelle | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Armillary sphere | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Norden bombsight ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Leibniz wheel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arithmometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Comptometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roman abacus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Counting rods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Odhner Arithmometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brunsviga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pinwheel calculator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scheutz difference engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Otis King ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fuller calculator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thacher slide rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tide-predicting machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rangekeeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Torpedo Data Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Integraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ball-and-disk integrator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mark XIV bomb sight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stabilised Automatic Bomb Sight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Course Setting Bomb Sight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FERMIAC | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Pace count beads ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boeing B-29 Central Fire Control System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Equatorium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arithmaurel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mercedes-Euklid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genaille–Lucas rulers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Promptuary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Organum Mathematicum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stanhope Demonstrator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rectangulus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torquetum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dumaresq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vickers range clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kerrison Predictor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Battenberg course indicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forbes Log ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark I Fire Control Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bombenzielanlage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lotfernrohr 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drift Sight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Low Level Bombsight, Mark III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bombsight, Pilot-Directing, Mark III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sperry S-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Estoppey D-series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digi-Comp I ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digi-Comp II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coggeshall slide rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boykin RotaRule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Globus IMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torres y Quevedo's analogue calculating machines ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Nim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A. W. Faber Model 366 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hurter and Driffield's actinograph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beevers–Lipson strips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heathkit EC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EAI PACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiberg difference engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Antikythera mechanism (counts said race, now off-by-one), Sector (counts said npe, now race), Matchbox Educable Noughts and Crosses Engine (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/analog-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (FERMIAC; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/analog-computer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 88, pass B kept 87 of 926 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted |
| head recall | PASS | head 22/25 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 50/76 (66%); 0 Inbox-only, 26 added to the Inbox; misses: Gunter's scale, circular slide rule, schoty, cylindrical slide rule, Marchant calculator, Friden calculator, Monroe calculator, Addiator, Dalton adding machine, Burkhardt arithmometer, Thomas Fowler's ternary calculating machine, Grant's difference engine ... (design/recall/analog-computer-probe.md) |
| link coverage | PASS | 67/84 answers have an article (67 found now) (80%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 84 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | calculator: 20/84 (24%) already score there, e.g. pascaline, curta, napier's bones, leibniz wheel, arithmometer |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 9 | 9 |
| Race condition | 25 | 25 |
| Heisenbug | 37 | 37 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 31.

Source gaps (report only, adopting a source is the owner's call): 26 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/analog-computer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: FERMIAC**: other: Enrico Fermi devised the FERMIAC around 1947 to run Monte Carlo neutron-transport simulations by hand while the ENIAC was being relocated.
- **Works on my machine: none**: The famous entries (Antikythera mechanism, Napier's bones, Norden bombsight) are sincere textbook answers that signal nothing. MONIAC is the only near-miss, but its in-joke reputation is too thin to name, so no pick passes all three tests.

Contenders:

- Bit Flip: Genaille–Lucas rulers: oddity: Henri Genaille's rulers, presented in 1885 in response to a problem posed by Édouard Lucas, let the user read a multiplication result directly by following printed triangles, with no mental carrying.
- Bit Flip: Torpedo Data Computer: feat: The US Navy's WWII Torpedo Data Computer continuously tracked a target's position and automatically updated the torpedo gyro angle, a first among submarine torpedo fire-control systems.
- Works on my machine: MONIAC: Phillips's hydraulic model of the British economy, with coloured water standing in for money, is the fun economics-meets-plumbing trivia pick. It is probably too widely known to count as a deep cut, and the in-joke reputation is thin.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## analog-computer
_Name an analog computer or mechanical calculating device_

Works on my machine:
- [ ] Antikythera mechanism
- [ ] Napier's bones
- [ ] MONIAC
- [ ] Norden bombsight
- [ ] other: 

Bit Flip:
- [ ] Organum Mathematicum
- [ ] FERMIAC
- [ ] Forbes Log
- [ ] Torres y Quevedo's analogue calculating machines
- [ ] Water integrator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 40 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 34 |
| aliases | done | 14 |
| recall | done | 76 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (23): Torres y Quevedo's analogue calculating machines, Hurter and Driffield's actinograph, Gunter's scale, circular slide rule, schoty, cylindrical slide rule, Marchant calculator, Friden calculator, Monroe calculator, Addiator, Dalton adding machine, Burkhardt arithmometer, Fowler's ternary calculating machine, Grant's difference engine, Ludgate's Analytical Machine, Astrarium, Eisinga Planetarium, harmonic analyser, Rockefeller Differential Analyzer, Mark 1A Fire Control Computer, Admiralty Fire Control Table, Michelson-Stratton harmonic analyzer, Meccano differential analyser.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/analog-computer.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:37 UTC (Sonnet; its 5 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (44): Turing Tumble, Armillary sphere, Prague Orloj, Su Song's astronomical clock tower, Strasbourg astronomical clock, Addometer, Al-Jazari's Castle Clock, Albion, Argo clock, Bendix Central Air Data Computer, Doodson-Légé Tide Predicting Machine, Dreyer table, Faber-Castell 2/83N, Facit calculator, Felix arithmometer, Ferrel's Tide-Predicting Machine, Golden Gem, Hahn's calculating machine, Henrici Harmonic Analyser, Jens Olsen's World Clock, Jeppesen CR-3, K&E Log Log Duplex Decitrig, Lightning Portable Adding Machine, Locke Adder, Loga calculator, MADAS, Magic Brain calculator, Mallock machine, Morland's adding machine, Müller's calculating machine, Müller's difference engine, Nuclear Bomb Effects Computer, Olivetti Divisumma 24, Pickett N600-ES, Poleni's calculating machine, Prytz planimeter, Staffel's calculating machine, Stanhope's calculating machine, Thacher cylindrical slide rule, Torres Quevedo's algebraic machine, Triumphator, Troncet Arithmographe, Vickers Predictor, Webb Adder.
- Folded into an existing answer as an alias (4): Difference Engine No. 1 demonstration piece -> Difference engine, Grand Orrery -> Orrery, T-1 bombsight -> Mark XIV bomb sight, Facit C1-13 -> Facit calculator.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/analog-computer.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/analog-computer.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
