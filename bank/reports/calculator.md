# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: calculator, slide rule.

## calculator

126 candidates; 122 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| TI-Nspire | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Pascaline | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| The Millionaire | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| TI-74 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-81 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TI-82 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TI-83 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TI-84 Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TI-84 Plus CE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TI-83 Premium CE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TI-86 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TI-89 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TI-92 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Voyage 200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-73 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-55 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-57 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-59 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI-95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP 10s ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 20b ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 30b ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 33s ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 35s ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP 38G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 39G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-48 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-50g ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP 9g ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Prime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP Voyager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hewlett-Packard 9100A ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 9800 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-01 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-10B ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-17B ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-18C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-19B ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-19C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-20S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-21 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-22S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-25 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-27 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-27S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-28 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-32S ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-34C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-35 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| HP-41C ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-42S ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-45 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-55 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-67 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-12C ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| HP-15C ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP-16C ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Casio 14 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio 301 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio fx-9850G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio fx-9860G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio AL-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio AL-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio Algebra FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio ClassPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio FX-502P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio FX-602P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio FX-603P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio FX-702P ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio FX-850P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio Film Card calculators ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio HS-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio fx-3650P ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio fx-39 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio fx-3900Pv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio fx-7000G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio fx-82 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Casio Prizm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp PC-1211 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp PC-1251 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-1350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-1401 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-1403 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-1500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp PC-1600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-E220 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-E500S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp EL-5120 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NumWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elektronika B3-21 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektronika B3-34 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Elektronika MK-52 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektronika MK-61 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monroe Epic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Programma 101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| A. W. Faber Model 366 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arithmaurel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arithmometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brunsviga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Comptometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Curta ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Bygrave slide rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coggeshall slide rule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E6-B flight computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fuller calculator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genaille–Lucas rulers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mercedes-Euklid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Napier's bones ⚠ no evidence | 0 | 1 | 0 | 0.00 | leak | judge | leak | — |
| Odhner Arithmometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Otis King ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rectangulus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stepped reckoner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI-84 Evo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP 30 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio V.P.A.M. calculators ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Organum Mathematicum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Specula Melitensis Encyclica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP CalcPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olivetti Divisumma ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marchant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Friden ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## calculator
_Name a calculator_

Works on my machine:
- [ ] Pascaline
- [ ] Napier's bones
- [ ] Programma 101
- [ ] HP-41C
- [ ] other: 

Bit Flip:
- [ ] Specula Melitensis Encyclica
- [ ] Elektronika MK-61
- [ ] Organum Mathematicum
- [ ] Casio Film Card calculators
- [ ] Mercedes-Euklid
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 19 |
| recall | failed | 73 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## calculator
_Name a calculator_

Works on my machine:
- [ ] Pascaline
- [ ] Napier's bones
- [ ] Programma 101
- [ ] HP-41C
- [ ] other: 

Bit Flip:
- [ ] Specula Melitensis Encyclica
- [ ] Elektronika MK-61
- [ ] Organum Mathematicum
- [ ] Casio Film Card calculators
- [ ] Mercedes-Euklid
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 19 |
| recall | failed | 33 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Napier's bones (Calculating rods/aid, not a named calculator model or line; listed in mechanical calculators category but is a technique/device type, akin to abacus-like aids excluded.).

## Pipeline report

Generated 2026-12-05 23:29 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/calculator.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Elektronika B3-34; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 124, pass B kept 126 of 800 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted; skipped: TI-84 Plus CE (its names match 2 different answers) |
| head recall | PASS | head 24/29 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 81/139 (58%); 58 Inbox-only, 0 added to the Inbox; misses: Sinclair Cambridge, Busicom 141-PF, Texas Instruments SR-10, TI Datamath, Casio Mini, Bowmar 901B, Canon Pocketronic, Anita Mk VIII, Sharp QT-8D, Casio AL-1000, Wang LOCI-2, Mathatron ... (design/recall/calculator-probe.md) |
| link coverage | PASS | 123/139 answers have an article (123 found now) (88%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 139 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 21 | 21 |
| Race condition | 47 | 47 |
| Heisenbug | 54 | 54 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 58.

Source gaps (report only, adopting a source is the owner's call): 58 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/calculator.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Elektronika B3-34**: other: The B3-34 started Soviet 'eggogology', a hobbyist hunt for undocumented calculator behaviour named after its ЕГГОГ error display.
- **Works on my machine: none**: Pascaline and Napier's bones are textbook history answers that ordinary tech-literate players type sincerely, and Programma 101 and HP-41C are admired but no in-joke or shibboleth reputation clearly attaches to them.

Contenders:

- Bit Flip: HP-01: oddity: The HP-01 (1977) was Hewlett-Packard's calculator wristwatch, whose tiny keys were pressed with a stylus stored in the watch band.
- Bit Flip: The Millionaire: first: Otto Steiger's Millionaire (patented 1893) was the first commercially successful mechanical calculator to multiply directly rather than by repeated addition.
- Works on my machine: HP-41C: HP fans type it to show deep-cut knowledge of the expandable alphanumeric programmable, but it is well known enough that it likely fails the test of being clever for nobody.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## calculator
_Name a calculator_

Works on my machine:
- [ ] Pascaline
- [ ] Napier's bones
- [ ] Programma 101
- [ ] HP-41C
- [ ] other: 

Bit Flip:
- [ ] Specula Melitensis Encyclica
- [ ] Elektronika MK-61
- [ ] Organum Mathematicum
- [ ] Casio Film Card calculators
- [ ] Mercedes-Euklid
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 1 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 19 |
| recall | done | 7 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:54 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): Sinclair Cambridge, Busicom 141-PF, Texas Instruments SR-10, TI Datamath, Casio Mini, Canon Pocketronic, Anita Mk VIII, Sharp QT-8D, Casio AL-1000, Wang LOCI-2, Mathatron, Casio fx-115ES, Casio fx-991EX, Casio fx-570, Casio fx-300ES, Sharp EL-506, Sharp EL-531, TI SR-50, Casio fx-1, Casio fx-100, Casio fx-9750G, Sharp EL-9900, TI SR-52, Casio fx-3600P, TI Programmable 88, TI Business Analyst, TI BA-35, Casio FC-100V, Sharp EL-733A, HP-80, HP-38E, Casio FC-200V, Sharp Compet, Casio HR-100TM, Sharp Elsi Mate, Olivetti Tetractys, Olivetti Elettrosumma, TI-5040, Monroe Educator, Schickard's calculating clock, Hamann Manus, Keuffel & Esser Log-Log Duplex Decitrig, Pickett N600, Faber-Castell 2/83N, Post Versalog, Keuffel & Esser Deci-Lon, Pickett N3, Pickett Microline 120, Hemmi 255, Aristo Studio 0968, Concise Model 300, Thacher calculating instrument, Nestler 23R.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/calculator.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:43 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (55): Dalton Adding Machine, Triumphator, Kummer calculator, ANITA Mk VII, Aristo Studio, Bowmar Brain, Busicom LE-120A, Canon Canola 130, Canon F-789SGA, Canon MP11DX, Casio HR-100RC, Casio HS-8, Casio SL-300, Casio fx-CG100, Casio fx-CG50, Citizen SR-270, Elektronika B3-18, Elektronika MK-54, Elektronika MK-85, Elka 22, Felix arithmometer, Friden EC-130, Friden STW-10, MADAS, Olivetti Summa Prima 20, Sanyo ICC-82D, Sharp EL-1801V, Sharp EL-501, Sharp EL-738, Sharp EL-8, Sharp EL-805, Sharp EL-W516, Sinclair Oxford, Sony SOBAX ICC-500, SwissMicros DM15L, SwissMicros DM16L, SwissMicros DM32, SwissMicros DM41X, SwissMicros DM42, TI-108, TI-15 Explorer, TI-1795, TI-2500 Datamath, Toshiba BC-1411, WP 34S, Dataman, TI-1030, TI 1031, TI-12 Math Explorer, TI-32 Math Explorer Plus, TI-34, TI-35, TI-36, TI 54, TI-7 MathMate.
- Folded into an existing answer as an alias (3): Casio fx-991CW -> Casio fx-991, Bowmar 901B -> Bowmar Brain, TI-34 MultiView -> TI-34.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/calculator.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
