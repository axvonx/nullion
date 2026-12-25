# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: memory, RAM, ROM.

## memory-technology

19 candidates; 2 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| RAM | 530 | 1845 | 1380 | 1.00 | off-by-one | counts | off-by-one | — |
| persistent memory | 39 | 617 | 593 | 0.98 | womm | pin | leak | — |
| DRAM | 33 | 539 | 851 | 0.97 | off-by-one | counts | off-by-one | — |
| flash memory | 14 | 1838 | 227 | 0.89 | off-by-one | counts | off-by-one | — |
| NAND flash | 7 | 794 | 84 | 0.79 | npe | counts | npe | — |
| CXL memory ⚠ counts said npe | 70 | 93 | 65 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| High Bandwidth Memory | 2 | 103 | 178 | 0.66 | npe | counts | leak | — |
| DDR | 29 | 31 | 53 | 0.64 | npe | counts | off-by-one | — |
| VRAM | 37 | 6 | 142 | 0.62 | npe | counts | npe | — |
| read-only memory | 6 | 61 | 39 | 0.58 | npe | counts | off-by-one | — |
| core memory | 3 | 55 | 47 | 0.56 | womm | pin | race | — |
| DDR4 ⚠ counts said leak | 4 | 11 | 51 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| NOR flash | 5 | 46 | 9 | 0.47 | leak | counts | npe | — |
| ECC memory | 5 | 10 | 4 | 0.34 | leak | counts | npe | — |
| OTP memory | 4 | 22 | 1 | 0.32 | race | counts | leak | — |
| LPDDR | 0 | 4 | 16 | 0.27 | race | counts | leak | — |
| DataFlash | 2 | 1 | 0 | 0.10 | bitflip | pin | race | — |
| serial flash | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| CompactFlash | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DDR4 (counts said leak, now off-by-one), CXL memory (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-27 23:09 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/memory-technology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (DataFlash; core memory, persistent memory): the owner vets them
- scripts/bank/obvious-draft/memory-technology.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 37/37 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 42/42 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 42 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 29 | 29 |
| Memory leak | 3 | 3 |
| Race condition | 2 | 2 |
| Heisenbug | 0 | 0 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## memory-technology
_Name a computer memory technology_

Works on my machine:
- [ ] ECC memory
- [ ] NOR flash
- [ ] High Bandwidth Memory
- [ ] core memory
- [ ] persistent memory
- [ ] CXL memory
- [ ] other: 

Bit Flip:
- [ ] DataFlash
- [ ] OTP memory
- [ ] serial flash
- [ ] LPDDR
- [ ] CompactFlash
- [ ] NOR flash
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 4 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 7 |
| obvious | done | 20 |
| dupes | done | 0 |
| links | done | 17 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Williams tube, mercury delay line, twistor, core rope.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/memory-technology.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (36): memristor, Delay-line memory, RDRAM, Selectron tube, XDR DRAM, Content-addressable memory, NVDIMM, Charge trap flash, Racetrack memory, Thin-film memory, Z-RAM, Dual-port RAM, eDRAM, ECRAM, Programmable metallization cell, QDR SRAM, T-RAM, XDR2 DRAM, FCRAM, Regenerative capacitor memory, NRAM, 1T-SRAM, MCDRAM, RLDRAM, Computational RAM, Diode matrix ROM, Pipelined burst SRAM, SONOS, Hybrid Memory Cube, Transfluxor, Trace cache, Multi-level cell, SIMM, Antifuse, UltraRAM, DIMM.
- Folded into an existing answer as an alias (1): GDDR6 SDRAM -> GDDR.
- Rejected to design/inbox-rejected/memory-technology.md: 0.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:35 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Registered memory (A module buffering design (RDIMM), not a cell/device memory technology; it is a module feature, closer to a DIMM variant, and out of the scope sub-kinds.); Boot ROM (A use of ROM (firmware role) rather than a distinct memory technology; it is just ROM holding boot code, so an instance/application of ROM.); Transformer ROM (No evidence; not a recognised named technology (transformer read-only store is a vague description, e.g. core rope/transformer matrix ROM). Unsure it exists as a name.))

- Accepted into their suggested tiers as (auto), no source names them (27): GDDR4 SDRAM, GDDR7 SDRAM, Storage tube, GDDR3 SDRAM, Fully Buffered DIMM, FAMOS, SIPP, AGP Inline Memory Module, HyperCloud Memory, CBRAM, Dekatron, Diode matrix, EAROM, EDO DRAM, FeFET memory, Flying-spot store, Mask ROM, Memistor, Millipede memory, Plated-wire memory, Read-mostly memory, Rod memory, SGRAM, STT-RAM, Scratchpad memory, Twistor memory, nvSRAM.
- Folded into an existing answer as an alias (9): Core rope memory -> core rope, Domain-wall memory -> Racetrack memory, Dual-ported RAM -> Dual-port RAM, Electrochemical RAM -> ECRAM, Ferrite core memory -> core memory, Williams–Kilburn tube -> Williams tube, Resistive random-access memory -> ReRAM, Cache -> cache memory, Mercury delay line memory -> Delay-line memory.
- Rejected to design/inbox-rejected/memory-technology.md: 119.
- Left for you in the Inbox: 41 (41 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Spin-transfer torque magnetic RAM (Variant of MRAM (STT-MRAM) listed on Computer memory page; an alias/sub-variant of MRAM, not a separate entry under the alias rule.))

- Accepted into their suggested tiers as (auto), no source names them (15): Transformer ROM, IBM Millipede, Mellon optical memory, Floating-gate transistor, CAMM, DDR6 SDRAM, FJG RAM, Ferroelectric flash memory, MNOS, Molecular memory, Polyfuse, Redundant array of independent memory, SIPP memory, Transformer read-only storage, UniDIMM.
- Folded into an existing answer as an alias (1): GDDR SDRAM -> GDDR.
- Rejected to design/inbox-rejected/memory-technology.md: 17.
- Left for you in the Inbox: 28 (28 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:59 UTC (Sonnet; its 16 unsure to Opus, which answered 15; precision check 6/10, second sample 1/2; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Processor registers (Registers are CPU architectural storage, not a named memory technology; also plural inflection of an architecture concept outside the listed sub-kinds.); Floating-gate MOS memory (Wikipedia list item is a navigation/description fragment (MOS memory floating-gate) and refers to the floating-gate cell underlying flash/EEPROM, not a distinct named technology.); Spin-transfer torque magnetic RAM (Variant of MRAM (STT-MRAM); counted as a form of an existing answer, and the Wikipedia article is about spin-transfer torque, a namesake.); Floating-gate MOSFET (A transistor device type, not a named memory technology itself; it is the cell underlying flash/EEPROM, which are the proper entries.); CRAM (Listed on the Data storage template, but the Wikipedia page is a disambiguation. CRAM (NCR Card Random Access Memory) was a magnetic card mass-storage device, which is a storage product rather than a memory technology. 'Chalcogenide RAM' (CRAM) is an alias of phase-change memory, so it would be an alias either way.))

- Accepted into their suggested tiers as (auto), no source names them (7): NOMFET, Memtransistor, Dimond ring, EOS memory, Registered memory, Serial Port Memory Technology, Battery-backed RAM.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-technology.md: 11.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:12 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): CRAM (Listed on Template:Data_storage, but the only article is a disambiguation page. Likely Core Rope/Card RAM or a namesake; unclear it names a distinct memory technology, so it is not safe to accept.); Fast Page Mode DRAM (Spelled-out variant of FPM DRAM, a duplicate of the kept entry, so it is an alias and not a new entry.); Floating-gate MOS memory (Source line 'MOS memory floating-gate' is a navbox category label, not a named kind; it describes floating-gate cell tech generically, and floating-gate flash/EEPROM are covered by other entries.))

- Accepted into their suggested tiers as (auto), no source names them (34): Spin-transfer torque RAM, 3D NAND, 3D-RAM, A-RAM, BEDO DRAM, Cached DRAM, FPM DRAM, Ferroelectric tunnel junction, GDDR6X, HBM4, LPDDR5X, LRDIMM, MDRAM, MRDIMM, Magnetostrictive delay line, PSRAM, RIMM, SLDRAM, SO-DIMM, SOT-MRAM, TTRAM, WRAM, Wide I/O, ZBT SRAM, Penta-level cell (PLC), Quad-level cell (QLC), Single-level cell (SLC), Triple-level cell (TLC), CAMM2, GDDR2, HBM-PIM, HBM2E, HBM3E, Multi-port Cache DRAM.
- Folded into an existing answer as an alias (14): DDR-200 -> DDR, DDR-266 -> DDR, DDR-333 -> DDR, DDR-400 -> DDR, 184-pin DIMM -> DIMM, 240-pin DIMM -> DIMM, 288-pin DIMM -> DIMM, GDDR5X -> GDDR, Nano-RAM -> NRAM, Rambus DRAM (RDRAM) -> RDRAM, 30-pin SIMM -> SIMM, UDIMM -> DIMM, Programmable fuse ROM -> PROM, unbuffered DIMM -> DIMM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-technology.md: 22.
- Left for you in the Inbox: 24 (22 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (10): Spin-transfer torque magnetic RAM -> STT-RAM, MicroDIMM -> SO-DIMM, V-NAND -> 3D NAND, DDR4 SO-DIMM -> SO-DIMM, DDR5 SO-DIMM -> SO-DIMM, DDR2 SO-DIMM -> SO-DIMM, DDR3 SO-DIMM -> SO-DIMM, RIMM (184-pin) -> RIMM, RIMM (Rambus Inline Memory Module) -> RIMM, 72-pin SO-DIMM -> SO-DIMM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/memory-technology.md: 5.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
