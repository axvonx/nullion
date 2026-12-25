# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: hardware description, HDL, RTL, synthesis, simulation.

## hardware-description-language

26 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Verilog | 0 | 165 | 309 | 0.80 | npe | counts | off-by-one | — |
| VHDL | 0 | 270 | 93 | 0.80 | npe | counts | off-by-one | — |
| SystemC | 0 | 291 | 48 | 0.76 | womm | pin | npe | — |
| SystemVerilog | 0 | 18 | 75 | 0.63 | npe | counts | off-by-one | — |
| Verilog-A | 0 | 26 | 23 | 0.55 | leak | counts | npe | — |
| Chisel ⚠ counts said leak | 0 | 10 | 25 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| SystemC AMS | 0 | 25 | 5 | 0.42 | leak | counts | leak | — |
| VHDL-AMS | 0 | 42 | 2 | 0.40 | leak | counts | leak | — |
| ABEL | 0 | 5 | 8 | 0.34 | leak | judge | leak | — |
| Verilog-AMS | 0 | 10 | 4 | 0.34 | leak | counts | leak | — |
| Bluespec | 0 | 5 | 6 | 0.32 | off-by-one | judge | off-by-one | — |
| Handel-C | 0 | 4 | 3 | 0.25 | womm | pin | race | — |
| Lola | 0 | 1 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| SpecC | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| HILO | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| AHDL | 0 | 2 | 0 | 0.09 | leak | judge | leak | — |
| AHPL | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| TL-Verilog | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| SystemRDL | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ELLA | 0 | 1 | 0 | 0.05 | bitflip | pin | heisenbug | — |
| MyHDL | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| PALASM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Superlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VerilogCSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruby HDL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Network Definition Language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Chisel (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## hardware-description-language
_Name a hardware description language_

Works on my machine:
- [ ] Handel-C
- [ ] MyHDL
- [ ] SystemRDL
- [ ] Chisel
- [ ] Bluespec
- [ ] SystemC
- [ ] other: 

Bit Flip:
- [ ] AHPL
- [ ] VerilogCSP
- [ ] ELLA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 8 |
| filter | done | 71 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 15 |
| obvious | done | 11 |
| recall | failed | 139 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Lola (I can't place a hardware description language by this name, and the scope doesn't list it. Unsure it exists as an HDL.).

## Pipeline report

Generated 2026-11-28 21:50 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/hardware-description-language.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (ELLA; MyHDL, Handel-C, SystemC): the owner vets them
- scripts/bank/obvious-draft/hardware-description-language.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 26, pass B kept 22 of 846 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 53/57 real probe answers playable (93%); 0 Inbox-only, 4 added to the Inbox; misses: Veriloggen, Silage, AMPLE, CONLAN (design/recall/hardware-description-language-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 24/58 answers have a verified link (41%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 10 | 10 |
| Race condition | 12 | 12 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hardware-description-language
_Name a hardware description language_

Works on my machine:
- [ ] Handel-C
- [ ] MyHDL
- [ ] SystemRDL
- [ ] Chisel
- [ ] Bluespec
- [ ] SystemC
- [ ] other: 

Bit Flip:
- [ ] AHPL
- [ ] VerilogCSP
- [ ] ELLA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 8 |
| filter | done | 71 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 15 |
| obvious | done | 11 |
| recall | done | 20 |
| dupes | done | 0 |
| links | done | 24 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Silage, CONLAN.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Confluence (Confluence is Atlassian's wiki and collaboration product, not a hardware description language. The only evidence is a Wikipedia article of that title, which is a namesake, and no source line names it in this category. Its tier is also wrong: a widely known product would not be a heisenbug.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:14 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Veriloggen, Confluence, Anvil, DSLX, Hdl21, Impulse C, PipelineC, PyHDI, PyHGL, RHDL, ROHD, Verik, Veryl, Kaze, KAiserslautern Register Language, PyXHDL, SpectreHDL, Yale LUX.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 2.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): DFHDL, PSHDL, HDLRuby.
- Folded into an existing answer as an alias (2): Amaranth HDL -> Amaranth, Bluespec SystemVerilog -> Bluespec.
- Rejected to design/inbox-rejected/hardware-description-language.md: 25.
- Left for you in the Inbox: 19 (19 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): HWT, PyMTL3, DHDL, DFiant HDL, SCALD.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 1.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:55 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 8/10; flagged (stayed in the Inbox): ACT (Only an awesome-hdl entry 'act' (async circuit synthesis tool from Yale/Cornell); the bare name 'ACT' is a generic word/disambiguation and unclear as a named HDL. Unsure, reject.); Julia-Verilog (A Julia package for parsing/generating Verilog, not a language itself; a tool/binding rather than a named HDL.))

- Accepted into their suggested tiers as (auto), no source names them (8): Esterel, Quokka, autopiper, XLS, Calyx, DFiant, Spatial, PHDL.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 5.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:30 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 6/7; flagged (stayed in the Inbox): Lucid (Lucid is a dataflow programming language, not an HDL; not sure it is used as one, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (6): CDL, DDL, HDCaml, Hawk, SAFL, SFL.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:07 UTC (Sonnet; its 6 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): PDL (Ambiguous bare name; PDL as pipeline description language is unclear and I am not sure it exists as a named HDL; unverified, too generic.))

- Accepted into their suggested tiers as (auto), no source names them (19): ACT, AMAZE, Bach C, Blarney, Caisson, LARD, LOG/iC, Mitrion-C, PLPL, PyGears, SA-C, Sapper, SecVerilog, Streams-C, Transmogrifier C, muFP, DIME-C, Flow to HDL, Instant-SoC.
- Folded into an existing answer as an alias (1): Kansas Lava -> Lava.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hardware-description-language.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
