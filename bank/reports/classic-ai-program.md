# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## classic-ai-program

167 candidates; 48 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| E ⚠ counts said off-by-one | 7664 | 52098 | 128709 | 1.00 | race | judge (override) | race | — |
| KeY ⚠ counts said off-by-one | 3383 | 39441 | 96480 | 0.99 | heisenbug | judge (override) | heisenbug | — |
| DUAL ⚠ counts said off-by-one | 244 | 55993 | 26817 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| CycL ⚠ counts said off-by-one | 628 | 22330 | 14297 | 0.92 | heisenbug | judge (override) | heisenbug | — |
| Emergent ⚠ counts said off-by-one | 63 | 30556 | 58943 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| GATE ⚠ counts said npe | 135 | 17385 | 15788 | 0.87 | race | judge (override) | race | — |
| STUDENT ⚠ counts said npe | 14 | 47971 | 16453 | 0.84 | heisenbug | judge (override) | heisenbug | — |
| CLIPS | 78 | 4905 | 10903 | 0.79 | npe | counts | leak | — |
| PVS ⚠ counts said npe | 161 | 4247 | 1125 | 0.72 | race | judge (override) | race | — |
| CHAOS ⚠ counts said npe | 35 | 6328 | 1476 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| STRIPS | 72 | 2308 | 1003 | 0.67 | npe | counts | leak | — |
| Planner | 0 | 2978 | 7281 | 0.62 | npe | counts | leak | — |
| Perceptron | 0 | 3222 | 3979 | 0.60 | npe | counts | npe | — |
| Prolog | 5 | 2800 | 502 | 0.58 | npe | counts | off-by-one | — |
| Paradox ⚠ counts said npe | 0 | 2819 | 1820 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| LIFER/LADDER ⚠ counts said npe | 6 | 1182 | 711 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| ALICE | 15 | 375 | 805 | 0.55 | leak | counts | npe | — |
| SNNS | 0 | 838 | 2073 | 0.53 | leak | counts | race | — |
| ECLiPSe ⚠ counts said leak | 3 | 914 | 364 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Coq | 0 | 758 | 710 | 0.49 | leak | counts | leak | — |
| LEGO ⚠ counts said leak | 2 | 752 | 252 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Isabelle | 0 | 760 | 535 | 0.48 | leak | counts | leak | — |
| CMU Sphinx | 216 | 96 | 35 | 0.47 | leak | counts | leak | — |
| Torch | 19 | 118 | 201 | 0.46 | leak | counts | leak | — |
| Orange | 5 | 380 | 142 | 0.46 | leak | counts | race | — |
| Soar | 2 | 238 | 204 | 0.43 | leak | counts | npe | — |
| GUS ⚠ counts said leak | 8 | 84 | 213 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Akinator | 5 | 15 | 1407 | 0.42 | leak | counts | npe | — |
| SNARK ⚠ counts said leak | 0 | 550 | 144 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Fred ⚠ counts said leak | 17 | 96 | 57 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| SHINE ⚠ counts said leak | 0 | 191 | 202 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Agda | 0 | 130 | 273 | 0.39 | leak | counts | race | — |
| LeNet | 0 | 84 | 278 | 0.37 | leak | counts | leak | — |
| scikit-learn | 0 | 63 | 350 | 0.37 | leak | counts | npe | — |
| ACL2 | 0 | 160 | 118 | 0.36 | leak | counts | leak | — |
| Split Up ⚠ counts said leak | 16 | 29 | 53 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| MACE ⚠ counts said leak | 0 | 103 | 142 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Cyc | 9 | 50 | 24 | 0.33 | leak | counts | leak | — |
| Mizar | 0 | 154 | 55 | 0.33 | leak | counts | race | — |
| Weka | 0 | 108 | 79 | 0.33 | leak | counts | npe | — |
| Polaris | 0 | 100 | 80 | 0.33 | leak | counts | race | — |
| LCF | 0 | 81 | 90 | 0.33 | leak | counts | race | — |
| ACT-R | 0 | 141 | 44 | 0.32 | leak | counts | leak | — |
| HOL Light | 0 | 67 | 82 | 0.32 | race | counts | race | — |
| Kaldi | 0 | 53 | 94 | 0.31 | race | counts | race | — |
| Otter | 0 | 76 | 60 | 0.31 | race | counts | race | — |
| Copycat | 0 | 82 | 41 | 0.30 | race | counts | race | — |
| HYPO | 0 | 63 | 50 | 0.30 | race | counts | heisenbug | — |
| ALF | 0 | 62 | 30 | 0.28 | race | counts | heisenbug | — |
| LIDA | 4 | 33 | 13 | 0.28 | race | counts | heisenbug | — |
| ProbLog | 0 | 35 | 48 | 0.27 | race | counts | heisenbug | — |
| Jess | 2 | 56 | 10 | 0.27 | race | counts | race | — |
| YAP | 0 | 31 | 40 | 0.26 | race | counts | heisenbug | — |
| PARRY ⚠ counts said race | 1 | 31 | 21 | 0.26 | npe | judge (override) | npe | — |
| Waffles | 0 | 42 | 20 | 0.25 | race | counts | heisenbug | — |
| SWI-Prolog | 0 | 25 | 31 | 0.25 | race | counts | leak | — |
| ADALINE | 0 | 86 | 7 | 0.24 | race | counts | race | — |
| XSB | 0 | 23 | 27 | 0.24 | race | counts | heisenbug | — |
| ELIZA ⚠ counts said race | 0 | 36 | 17 | 0.24 | off-by-one | judge (override) | off-by-one | — |
| KNIME | 0 | 69 | 8 | 0.24 | race | counts | race | — |
| Theano | 0 | 11 | 51 | 0.24 | race | counts | leak | — |
| Dlib | 0 | 19 | 28 | 0.23 | race | counts | race | — |
| UIMA | 0 | 62 | 8 | 0.23 | race | counts | race | — |
| Metamath | 0 | 16 | 30 | 0.23 | race | counts | race | — |
| Julius | 0 | 39 | 10 | 0.22 | race | counts | heisenbug | — |
| Neocognitron | 0 | 84 | 4 | 0.22 | race | counts | race | — |
| SNePS | 3 | 23 | 4 | 0.22 | heisenbug | counts | heisenbug | — |
| Deep Blue ⚠ counts said heisenbug | 0 | 56 | 5 | 0.22 | off-by-one | judge (override) | off-by-one | — |
| LIBSVM ⚠ counts said heisenbug | 0 | 9 | 32 | 0.21 | leak | judge (override) | leak | — |
| HTK | 0 | 38 | 7 | 0.21 | heisenbug | counts | race | — |
| DAYDREAMER | 0 | 30 | 9 | 0.21 | bitflip | pin | heisenbug | — |
| CLARION | 0 | 22 | 12 | 0.21 | heisenbug | counts | heisenbug | — |
| Nuprl | 0 | 36 | 6 | 0.20 | heisenbug | counts | race | — |
| Apache Mahout | 0 | 30 | 7 | 0.20 | heisenbug | counts | race | — |
| ELKI | 0 | 15 | 13 | 0.20 | heisenbug | counts | heisenbug | — |
| RapidMiner | 0 | 16 | 11 | 0.20 | heisenbug | counts | race | — |
| IBM Shoebox | 0 | 15 | 11 | 0.19 | heisenbug | counts | race | — |
| General Problem Solver ⚠ counts said heisenbug | 0 | 12 | 13 | 0.19 | leak | judge (override) | leak | — |
| SPASS | 0 | 20 | 7 | 0.19 | heisenbug | counts | race | — |
| Twelf | 0 | 12 | 12 | 0.19 | heisenbug | counts | heisenbug | — |
| MYCIN ⚠ counts said heisenbug | 0 | 15 | 9 | 0.19 | off-by-one | judge (override) | off-by-one | — |
| Matita | 0 | 11 | 12 | 0.19 | heisenbug | counts | heisenbug | — |
| SICStus Prolog | 0 | 13 | 10 | 0.19 | heisenbug | counts | race | — |
| Stockfish ⚠ counts said heisenbug | 0 | 3 | 30 | 0.18 | npe | judge (override) | npe | — |
| Prover9 | 0 | 5 | 19 | 0.18 | heisenbug | counts | race | — |
| KL1 | 0 | 25 | 3 | 0.17 | heisenbug | counts | heisenbug | — |
| Automath | 0 | 12 | 7 | 0.17 | heisenbug | counts | heisenbug | — |
| MALLET | 0 | 16 | 5 | 0.17 | heisenbug | counts | race | — |
| Regulus | 0 | 16 | 4 | 0.16 | heisenbug | counts | heisenbug | — |
| Mlpack | 0 | 7 | 9 | 0.16 | heisenbug | judge | heisenbug | — |
| OCRopus | 0 | 8 | 7 | 0.16 | heisenbug | judge | heisenbug | — |
| TD-Gammon | 0 | 6 | 7 | 0.15 | npe | judge | npe | — |
| Komodo ⚠ counts said heisenbug | 0 | 17 | 2 | 0.15 | leak | judge (override) | leak | — |
| Infer.NET | 0 | 12 | 3 | 0.15 | heisenbug | counts | heisenbug | — |
| Parlog | 0 | 48 | 0 | 0.14 | heisenbug | counts | heisenbug | — |
| Mephisto | 0 | 12 | 2 | 0.14 | heisenbug | counts | race | — |
| EPAM | 0 | 8 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| CADUCEUS | 0 | 5 | 5 | 0.13 | heisenbug | judge | heisenbug | — |
| RWTH ASR | 0 | 6 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| Flora-2 | 0 | 6 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| XCON ⚠ counts said heisenbug | 0 | 10 | 2 | 0.13 | leak | judge (override) | leak | — |
| MINLOG | 0 | 4 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| Jape | 0 | 7 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| NETtalk | 0 | 3 | 5 | 0.12 | race | judge | race | — |
| Verbot | 0 | 21 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| Shogun | 0 | 9 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Fril | 0 | 9 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Lenny | 0 | 5 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Lernmatrix | 0 | 15 | 0 | 0.10 | heisenbug | counts | heisenbug | — |
| Tanagra | 0 | 7 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| FORR | 0 | 3 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| Vowpal Wabbit | 0 | 1 | 7 | 0.10 | race | judge | race | — |
| Information Processing Language | 0 | 4 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Advice taker | 0 | 3 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Never-Ending Language Learning | 0 | 3 | 2 | 0.09 | race | judge | race | — |
| Kuki | 0 | 2 | 3 | 0.09 | race | judge | race | — |
| Albert One | 0 | 1 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| Chinook ⚠ counts said heisenbug | 0 | 10 | 0 | 0.09 | npe | judge (override) | npe | — |
| Encog | 0 | 2 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| DENDRAL | 0 | 7 | 0 | 0.08 | leak | judge | leak | — |
| DXplain | 0 | 6 | 0 | 0.07 | race | judge | race | — |
| CHREST | 0 | 6 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Hearsay-II | 0 | 6 | 0 | 0.07 | race | judge | race | — |
| INTERNIST-1 | 0 | 2 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Logic Theorist | 0 | 1 | 2 | 0.07 | leak | judge | leak | — |
| SHRDLU | 0 | 1 | 2 | 0.07 | npe | judge | npe | — |
| Blondie24 | 0 | 3 | 0 | 0.05 | race | judge | race | — |
| MegaHAL | 0 | 3 | 0 | 0.05 | race | judge | race | — |
| Shakey | 0 | 3 | 0 | 0.05 | leak | judge | leak | — |
| PhoX | 0 | 3 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| PSIPRED | 0 | 3 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Neuroph | 0 | 1 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| IBM ViaVoice | 0 | 1 | 1 | 0.05 | leak | judge | leak | — |
| mlpy | 0 | 1 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Logistello | 0 | 2 | 0 | 0.04 | race | judge | race | — |
| FuzzyCLIPS | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Shyster | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Quintus Prolog | 0 | 2 | 0 | 0.04 | race | judge | race | — |
| Jpred | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Los Alamos chess | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| 4CAPS | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Procedural reasoning system | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| DragonDictate | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Virtual Woman | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Racter | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| VP-Expert | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| NeuroSolutions | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| KingsRow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cleverbot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dr. Sbaitso ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mark V. Shaney | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| FreeHAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultra Hal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SmarterChild ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eugene Goostman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pandorabots ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SimSimi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agent Ruby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SGT STAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOONE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peltarion Synapse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenNN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon NaturallySpeaking ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Janus Recognition Toolkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rog-O-Matic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jabberwacky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radiant AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Chinook (counts said heisenbug, now npe), Stockfish (counts said heisenbug, now npe), Komodo (counts said heisenbug, now leak), CHAOS (counts said npe, now heisenbug), ELIZA (counts said race, now off-by-one), PARRY (counts said race, now npe), Fred (counts said leak, now heisenbug), GUS (counts said leak, now heisenbug), General Problem Solver (counts said heisenbug, now leak), STUDENT (counts said npe, now heisenbug), LIFER/LADDER (counts said npe, now heisenbug), MYCIN (counts said heisenbug, now off-by-one), XCON (counts said heisenbug, now leak), SHINE (counts said leak, now heisenbug), Split Up (counts said leak, now heisenbug), E (counts said off-by-one, now race), KeY (counts said off-by-one, now heisenbug), Paradox (counts said npe, now heisenbug), PVS (counts said npe, now race), SNARK (counts said leak, now heisenbug), LEGO (counts said leak, now heisenbug), LIBSVM (counts said heisenbug, now leak), GATE (counts said npe, now race), Emergent (counts said off-by-one, now heisenbug), ECLiPSe (counts said leak, now heisenbug), CycL (counts said off-by-one, now heisenbug), MACE (counts said leak, now heisenbug), Deep Blue (counts said heisenbug, now off-by-one), DUAL (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## classic-ai-program
_Name an AI program from before 2012_

Works on my machine:
- [ ] Racter
- [ ] Cyc
- [ ] Mark V. Shaney
- [ ] SHRDLU
- [ ] other: 

Bit Flip:
- [ ] Los Alamos chess
- [ ] Rog-O-Matic
- [ ] CHAOS
- [ ] Mark V. Shaney
- [ ] DAYDREAMER
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 17 |
| aliases | done | 65 |
| recall | failed | 191 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## classic-ai-program
_Name an AI program from before 2012_

Works on my machine:
- [ ] Racter
- [ ] Cyc
- [ ] Mark V. Shaney
- [ ] SHRDLU
- [ ] other: 

Bit Flip:
- [ ] Los Alamos chess
- [ ] Rog-O-Matic
- [ ] CHAOS
- [ ] Mark V. Shaney
- [ ] DAYDREAMER
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 17 |
| aliases | done | 65 |
| recall | failed | 8 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## classic-ai-program
_Name an AI program from before 2012_

Works on my machine:
- [ ] Racter
- [ ] Cyc
- [ ] Mark V. Shaney
- [ ] SHRDLU
- [ ] other: 

Bit Flip:
- [ ] Los Alamos chess
- [ ] Rog-O-Matic
- [ ] CHAOS
- [ ] Mark V. Shaney
- [ ] DAYDREAMER
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 17 |
| aliases | done | 65 |
| recall | done | 35 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 3 |
| report | running |  |

## classic-ai-program
_Name an AI program from before 2012_

Works on my machine:
- [ ] Racter
- [ ] Cyc
- [ ] Mark V. Shaney
- [ ] SHRDLU
- [ ] other: 

Bit Flip:
- [ ] Los Alamos chess
- [ ] Rog-O-Matic
- [ ] CHAOS
- [ ] Mark V. Shaney
- [ ] DAYDREAMER
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 17 |
| aliases | done | 65 |
| recall | done | 52 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Pandorabots (Primarily a chatbot hosting company and service (companies are out of scope), not a named AI program or system. Tier is plausible if it were kept.).

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/classic-ai-program.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (DAYDREAMER; Mark V. Shaney): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 150, pass B kept 160 of 1116 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Dragon NaturallySpeaking (its names match 2 different answers) |
| head recall | PASS | head 25/27 well-known probe answers playable (93%, bar 80% for claude-sonnet-5-5); all depths 58/82 (71%); 24 Inbox-only, 0 added to the Inbox; misses: Maven, Rybka, Belle, Crafty, Mac Hack, MoGo, PROSPECTOR, EMYCIN, PUFF, Vampire, Graphplan, SHOP ... (design/recall/classic-ai-program-probe.md) |
| link coverage | PASS | 114/175 answers have an article (0 found now) (65%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 175 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | programming-language: 30/175 (17%) already score there, e.g. planner, clips, prolog, lisp, alice |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 31 | 31 |
| Race condition | 40 | 40 |
| Heisenbug | 79 | 79 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 57.

Source gaps (report only, adopting a source is the owner's call): 24 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/classic-ai-program.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: DAYDREAMER**: Erik Mueller's 1987 daydreaming and emotion model is real and well documented, but almost nobody would think to type it.
- **Works on my machine: Mark V. Shaney** (joke): The Bell Labs Usenet Markov-chain parody poster, retold by Kernighan and Pike, is a hacker in-joke that players type to show they know net lore.

Contenders:

- Bit Flip: Rog-O-Matic: The 1980s CMU bot that played Rogue better than most humans is a real, verifiable and fun deep cut, but a few Unix veterans might type it.
- Bit Flip: Los Alamos chess: The 1956 MANIAC program for a 6x6 board was the first chess program on a computer, but chess historians would still know it.
- Bit Flip: CHAOS: A real chess program from the 1970s-80s computer chess championships that few people outside that scene would think of.
- Works on my machine: Racter: Famed for the surreal book 'The Policeman's Beard Is Half Constructed', it is a fun pick, but it is not widely known as an in-joke among tech readers.
- Works on my machine: SHRDLU: Winograd's blocks-world dialogue system is a favorite name-drop, but every AI textbook covers it, so it reads as a sincere answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## classic-ai-program
_Name an AI program from before 2012_

Works on my machine:
- [ ] Racter
- [ ] Cyc
- [ ] Mark V. Shaney
- [ ] SHRDLU
- [ ] other: 

Bit Flip:
- [ ] Los Alamos chess
- [ ] Rog-O-Matic
- [ ] CHAOS
- [ ] Mark V. Shaney
- [ ] DAYDREAMER
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 57 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 17 |
| aliases | done | 65 |
| recall | done | 7 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (93): GNU Chess, Rybka, Crafty, GNU Go, Maven, Hydra, Belle, Kaissa, MoGo, Cray Blitz, Deep Junior, Elbot, PROSPECTOR, EMYCIN, PUFF, MOLGEN, Drools, Z3, EURISKO, Vampire, Nqthm, Automated Mathematician, ROS, Stanley, Remote Agent, SHOP, Graphplan, FF, CLARAty, Fast Downward, ABSTRIPS, NOAH, HSP, Player/Stage, OpenCog, EPIC, NARS, ID3, C4.5, SVMlight, ALVINN, SpamAssassin, WolframAlpha, SYSTRAN, Babel Fish, Moses, Apertium, Stanford Parser, OPS5, KEE, Interlisp, KL-ONE, CONNIVER, Mac Hack, 1K ZX Chess, Apache OpenNLP, CALO, Chess Tiger, Chess Titans, Chess Genius, ChessV, Chessmaster, ChipTest, CilkChess, CoJACK, Cog, Colossus Chess, ConceptNet, Evi, Fairy-Max, Festival Speech Synthesis System, Fruit, Geometry Expert, HIARCS, HiTech, Houdini, Infobot, Junior, KnightCap, Kotok-McCarthy, Larch Prover, MChess Pro, MENACE, Melomics, Microchess, Samuel Checkers-playing Program, Sargon, Shredder, Sjeng, True Knowledge, Turochamp, Video Chess, Socrates II.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/classic-ai-program.md: 4.
- Left for you in the Inbox: 11 (10 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 7/9; flagged (stayed in the Inbox): POP-2 (POP-2 is a general-purpose programming language from Edinburgh, not a named AI program; the scope excludes pure programming languages not tied to AI use, and no source evidence supports it as a system.); Theorem Proving System (This is a generic description rather than a name; the category listing entry points to Peter B. Andrews' article (TPS is the system, but 'Theorem Proving System' is a generic phrase), so it is not a distinct named system as listed.))

- Accepted into their suggested tiers as (auto), no source names them (7): Harpy, CARINE, CleverPath Aion Business Rules Expert, Open Mind Common Sense, Toledo Nanochess, Zillions of Games, EQP.
- Folded into an existing answer as an alias (2): X3D Fritz -> Fritz, Hiarcs Chess Explorer -> HIARCS.
- Rejected to design/inbox-rejected/classic-ai-program.md: 4.
- Left for you in the Inbox: 29 (28 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): POP-2 (POP-2 is a programming language from Edinburgh (1960s), used for AI work but not tied to a named AI system; scope excludes pure languages. No source line names it as AI.); Theorem Proving System (Generic description, not a name; the Wikipedia article is about Peter B. Andrews (a person), and TPS is only a loose label.))

- Accepted into their suggested tiers as (auto), no source names them (49): Pocket Fritz, Speaktoit, Chess Champion 2175, Chess Player 2150, Fidelity Ultimate Chess Challenge, Fritz and Chesster, Hoyle Majestic Chess, Kasparov Chessmate, Kasparov's Gambit, Kasparov's Immortal, Virtual Chess 64, Virtual Kasparov, 20Q, AARON, Aleph, Anusaaraka, Crazy Stone, CuckooChess, D3web, Dipmeter Advisor, DART, FOIL, GIDEON, Golem, INGENIAS, IPPOLIT, Iamus, Ikarus, IsaPlanner, Jonny, LOLITA, Lisp-based Intelligent Software Agents, Mindpixel, MontyLingua, Naum, Nemesis, PROWLER, Progol, REBEL, Sigma knowledge engineering environment, SmarThink, Socrates, Spike, SNARC, Strelka, SystemOnTPTP, TAUM, WebCrow, Zappa.
- Folded into an existing answer as an alias (3): Sargon 4 -> Sargon, Sargon III -> Sargon, Sargon V: World Class Chess -> Sargon.
- Rejected to design/inbox-rejected/classic-ai-program.md: 2.
- Left for you in the Inbox: 21 (20 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:52 UTC (Sonnet; its 8 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): POP-2, PROPHET, YAGO, Caïssa, Cyber Chess, Grandmaster Chess, Knowledge-Based Software Assistant, MAD-SLIP, MASON, OBJ, Silver Star Chess, Theorem Proving System, Ringo, The Eureka.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/classic-ai-program.md: 4.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:01 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (68): ACRONYM, BACON, BlackBox, Boss, CARMEN, CHORAL, Chaff, CuneiForm, DLV, Emily Howell, Eurotra, Freddy, FreeLing, Fuego, GIZA++, GNU Backgammon, GOCR, GRASP, Gecode, Glaurung, Handtalk, Kismet, LAMA, LUNAR, LingPipe, METEO, MEXICA, MINSTREL, MOOS, MiniSat, NLTK, NONLIN, O-Plan, Orocos, PAM, PROMT, Quackle, SAINT, SAM, SATPLAN, SETHEO, SIPE, Simplify, Smodels, Stanford CoreNLP, TALE-SPIN, TLPlan, Tesseract, The Many Faces of Go, The Painting Fool, UCPOP, VISIONS, VLFeat, VXL, WISARD, Waldmeister, WalkSAT, Yices, Zen, clasp, zChaff, Absity, KODIAK, MARGIE, MOPTRANS, MUMBLE, POLITICS, QUALM.
- Folded into an existing answer as an alias (1): SHOP2 -> SHOP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/classic-ai-program.md: 2.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Experiments in Musical Intelligence.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/classic-ai-program.md: 0.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
