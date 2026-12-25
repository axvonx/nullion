# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: fuzz.

## fuzzer

28 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| AFL | 0 | 18 | 103 | 0.80 | npe | counts | off-by-one | — |
| AFL++ | 0 | 18 | 103 | 0.80 | npe | counts | off-by-one | — |
| libFuzzer | 0 | 3 | 8 | 0.78 | off-by-one | judge | off-by-one | — |
| LibAFL | 0 | 2 | 9 | 0.72 | race | judge | race | — |
| FairFuzz | 0 | 2 | 4 | 0.60 | race | judge | race | — |
| NEUZZ | 0 | 2 | 4 | 0.60 | womm | pin | race | — |
| Weizz | 0 | 2 | 1 | 0.44 | heisenbug | judge | heisenbug | — |
| Pythia | 0 | 1 | 2 | 0.39 | heisenbug | judge | heisenbug | — |
| AFLSmart | 0 | 1 | 1 | 0.32 | race | judge | race | — |
| honggfuzz | 0 | 0 | 4 | 0.28 | off-by-one | judge | off-by-one | — |
| AFLFast | 0 | 0 | 3 | 0.24 | race | judge | race | — |
| MOpt | 0 | 0 | 3 | 0.24 | race | judge | race | — |
| EcoFuzz | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Gramatron | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Grimoire | 0 | 1 | 0 | 0.20 | womm | pin | race | — |
| HasteFuzz | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| PAStis | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| WingFuzz | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Centipede | 0 | 0 | 1 | 0.12 | race | judge | race | — |
| Eclipser | 0 | 0 | 1 | 0.12 | race | judge | race | — |
| bed | 0 | 0 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| FAFuzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LearnPerfFuzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nautilus | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| TortoiseFuzz | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| smtp-fuzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| snmp-fuzzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## fuzzer
_Name a fuzzer_

Works on my machine:
- [ ] NEUZZ
- [ ] Grimoire
- [ ] Nautilus
- [ ] Centipede
- [ ] other: 

Bit Flip:
- [ ] bed
- [ ] EcoFuzz
- [ ] TortoiseFuzz
- [ ] LearnPerfFuzz
- [ ] WinGFuzz
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 11 |
| obvious | done | 20 |
| recall | failed | 98 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## fuzzer
_Name a fuzzer_

Works on my machine:
- [ ] NEUZZ
- [ ] Grimoire
- [ ] Nautilus
- [ ] Centipede
- [ ] other: 

Bit Flip:
- [ ] bed
- [ ] EcoFuzz
- [ ] TortoiseFuzz
- [ ] LearnPerfFuzz
- [ ] WinGFuzz
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 11 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 33 |
| precision | failed | 17 |
| report | pending |  |

## fuzzer
_Name a fuzzer_

Works on my machine:
- [ ] NEUZZ
- [ ] Grimoire
- [ ] Nautilus
- [ ] Centipede
- [ ] other: 

Bit Flip:
- [ ] bed
- [ ] EcoFuzz
- [ ] TortoiseFuzz
- [ ] LearnPerfFuzz
- [ ] WinGFuzz
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 11 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 33 |
| precision | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 15:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/fuzzer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (TortoiseFuzz; NEUZZ, Grimoire, Nautilus): the owner vets them
- scripts/bank/obvious-draft/fuzzer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 25, pass B kept 27 of 89 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/fuzzer-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 46/77 answers have a verified link (60%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 77 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 5 | 5 |
| Race condition | 19 | 19 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## fuzzer
_Name a fuzzer_

Works on my machine:
- [ ] NEUZZ
- [ ] Grimoire
- [ ] Nautilus
- [ ] Centipede
- [ ] other: 

Bit Flip:
- [ ] bed
- [ ] EcoFuzz
- [ ] TortoiseFuzz
- [ ] LearnPerfFuzz
- [ ] WinGFuzz
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 11 |
| obvious | done | 20 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 33 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:10 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): CATS (No source line names it, and the only evidence is a disambiguation page for the title, which does not show a fuzzer. I cannot confirm a fuzzer by this name exists, so it is not a member, and the Heisenbug tier is not supported.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): CATS (Only a model-memory suggestion and a disambiguation page; not a known fuzzer, can't confirm it exists as one.))

- Accepted into their suggested tiers as (auto), no source names them (60): ChatAFL, Choronzon, CodeAlchemist, CollAFL, DIFUZE, DifuzzRTL, DeepGo, Drifuzz, Driller, EnFuzz, Fluffy, FuzzFactory, FuzzJIT, FuzzUSB, Fuzzinator, GreyOne, Grizzly, Hawkeye, Hoedur, HyperPill, IJON, IMF, InsTrim, IvySyn, Jackalope, KRACE, KernelFuzzer, Learn&Fuzz, MC², MEUZZ, Matryoshka, MiniFuzz, Mutiny, PGFUZZ, ParmeSan, QuickFuzz, RESTler, Razzer, ResolverFuzz, SDFuzz, SGFuzz, SQLRight, SAVIOR, SharpFuzz, Skyfire, SpecFuzz, SyzDirect, SyzGen, SyzTrust, T-Fuzz, Transynther, Unicorefuzz, WINNIE, Weizz-Fuzzer, WuppieFuzz, AFL-DynamoRIO, AFL-Dyninst, AFL-Pin, AFL-Unicorn, Gramfuzz.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 5.
- Left for you in the Inbox: 6 (5 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): CATS (No source lists it, only a disambiguation page. CATS is a REST API fuzzer from Endava, but I'm unsure of it and the evidence is just a model's memory, so I can't confirm it.))

- Accepted into their suggested tiers as (auto), no source names them (16): FuzzGen, ACTOR, DARWIN, EL3XIR, FANS, FREEDOM, FUZZUER, Fuzzotron, G2FUZZ, Janus, KextFuzz, LOKI, MALintent, MINER, ManuFuzzer, RVISmith.
- Folded into an existing answer as an alias (1): AFL-QEMU -> AFL.
- Rejected to design/inbox-rejected/fuzzer.md: 1.
- Left for you in the Inbox: 15 (14 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Kelinci, Failure Observation Engine, MTF-Storm, autofz.
- Folded into an existing answer as an alias (14): afl_random_favored -> AFL, AFLplusplus Frida mode -> AFL++, AFLplusplus QEMU mode -> AFL++, aflplusplus_um_parallel -> AFL++, aflplusplus_um_prioritize -> AFL++, aflplusplus_um_prioritize_75 -> AFL++, aflplusplus_um_random -> AFL++, aflplusplus_um_random_75 -> AFL++, aflpp_random_default -> AFL++, aflpp_random_no_favs -> AFL++, aflpp_random_wrs -> AFL++, aflpp_random_wrs_rf -> AFL++, aflpp_random_wrs_rf_rp -> AFL++, aflpp_random_wrs_rp -> AFL++.
- Rejected to design/inbox-rejected/fuzzer.md: 3.
- Left for you in the Inbox: 24 (20 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:54 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 9/10; flagged (stayed in the Inbox): libafl_libfuzzer (A libFuzzer-compatible drop-in front end built on LibAFL, listed as a FuzzBench directory name; it is a directory/variant name of LibAFL/libFuzzer, not a distinct entry.))

- Accepted into their suggested tiers as (auto), no source names them (14): CATS, WebGL Fuzzer, AHA-Fuzz, BFuzz, DR.FUZZ, FExM, FuzzNG, FuzzOrigin, Fuzzle, RGFuzz, Rehepapp, FOE, Shellphish Fuzzer, afl-compiler-fuzzer.
- Folded into an existing answer as an alias (2): AFL-abiondo -> AFL, pythia_effect_bb -> Pythia.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 2.
- Left for you in the Inbox: 6 (2 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:27 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): WineAFL++, BFF, GDBFuzz, HALucinator, Montage, Moonshine, Snowboard.
- Folded into an existing answer as an alias (1): libafl_libfuzzer -> LibAFL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 0.
- Left for you in the Inbox: 4 (0 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:06 UTC (Sonnet; its 5 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (44): APIFuzzer, AxMan, CLsmith, COMRaider, ConFuzzius, ContractFuzzer, Crowbar, DIE, EvoMaster, Fuzz4All, GraphicsFuzz, HEALER, HFL, Harvey, HyperCube, ILF, IOCTL Fuzzer, ISIC, IoTFuzzer, ItyFuzz, Jazzer.js, Mayhem, Medusa, PHP-Fuzzer, ProcessorFuzz, RFUZZ, Revizor, RustSmith, SQLancer, Sharefuzz, SiliFuzz, Smartian, TheHuzz, TnT-Fuzzer, Verismith, afl.rs, beSTORM, crashme, cross_fuzz, mangleme, python-afl, spirv-fuzz, wasm-smith, wtf.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 0.
- Left for you in the Inbox: 5 (1 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): BFF (Basic Fuzzing Framework) -> BFF.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/fuzzer.md: 0.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
