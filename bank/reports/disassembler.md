# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: disassembler, decompiler.

## disassembler

10 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Ghidra ⚠ counts said leak | 0 | 0 | 25 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| IDA Pro | 0 | 3 | 6 | 0.40 | off-by-one | judge | off-by-one | — |
| JEB | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| radare2 | 0 | 0 | 1 | 0.40 | womm | pin | npe | — |
| objdump ⚠ no evidence | 8 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Binary Ninja | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| JAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Capstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zydis | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| LLVM MC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Ghidra (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## disassembler
_Name a disassembler or decompiler_

Works on my machine:
- [ ] radare2
- [ ] Binary Ninja
- [ ] Ghidra
- [ ] Capstone
- [ ] LLVM MC
- [ ] other: 

Bit Flip:
- [ ] OllyDbg
- [ ] JEB
- [ ] JAD
- [ ] Zydis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 2 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 6 |
| obvious | done | 6 |
| recall | failed | 79 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:43 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/disassembler.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Zydis; radare2, Binary Ninja): the owner vets them
- scripts/bank/obvious-draft/disassembler.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 8, pass B kept 10 of 43 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/disassembler-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 37/61 answers have a verified link (61%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 3 | 3 |
| Race condition | 19 | 19 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## disassembler
_Name a disassembler or decompiler_

Works on my machine:
- [ ] radare2
- [ ] Binary Ninja
- [ ] Ghidra
- [ ] Capstone
- [ ] LLVM MC
- [ ] other: 

Bit Flip:
- [ ] OllyDbg
- [ ] JEB
- [ ] JAD
- [ ] Zydis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 2 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 6 |
| obvious | done | 6 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 23 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:09 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Mocha (The only evidence is a Wikipedia disambiguation page for the title, which may list a namesake rather than a disassembler. No source line names it, and I know of no disassembler or decompiler called Mocha. Mocha is better known as a coffee drink and as a JavaScript test framework, so the answer is not a valid member and the heisenbug tier has no support.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Mocha, Bytecode Viewer, Hiew, Jakstab, SmartDec.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): BAP, JPEXS Free Flash Decompiler, Bastard, CIASDIS, Lida, SharpDisasm, objconv, REC Studio, obj2asm, BeaEngine, rev.ng.
- Folded into an existing answer as an alias (3): IDA Freeware -> IDA Pro, Hex-Rays Decompiler -> Hex-Rays, IDA Free -> IDA Pro.
- Rejected to design/inbox-rejected/disassembler.md: 14.
- Left for you in the Inbox: 11 (10 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:53 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 4/8; flagged (stayed in the Inbox): UQBT (A binary translator, not a disassembler or decompiler, though it is listed on the Wikibooks page. The alias is just its expanded name.); angr (A binary analysis framework (lifts to VEX IR); it is not named as a disassembler or decompiler, and the source is a generic reverse-engineering list.); Online Disassembler (A generic description (the alias is a URL) for a website, onlinedisassembler.com (ODA), not a distinct name; the tool is ODA, so this reads as a generic description.); LDasm (Appears to be a length disassembler engine (instruction length decoder), not a full disassembler. The evidence is only a Tucows URL, so existence as a disassembler is uncertain.))

- Accepted into their suggested tiers as (auto), no source names them (4): OllyDbg, Cerbero Profiler, PE Explorer, Relyze.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 1.
- Left for you in the Inbox: 5 (4 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:22 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 8/10, second sample 3/3; flagged (stayed in the Inbox): DREAM (DREAM is a real decompiler (DREAM, 'No More Gotos', Yakdan et al.), but no source line supports it here, only a disambiguation page. Unsure the bare name is how people say it, so reject.); Online Disassembler (ODA is a real web-based disassembler, but the listed answer is the generic phrase, with its alias a URL. ODA would be the name. A generic description is not a name.))

- Accepted into their suggested tiers as (auto), no source names them (11): UQBT, LDasm, Dare, JustDecompile, Medusa, Metasm, W32Dasm, ded, dedexer, dewolf, libopcodes.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 1.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:03 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (51): angr, Online Disassembler, DREAM, BeebDis, Borg Disassembler, Champollion, ChunkSpy, DCC, Ddisasm, DeDe, Flasm, GDA, Gigahorse, Heimdall, IRA, Interactive Delphi Reconstructor, LJD, LLM4Decompile, PEBrowse Professional, Panoramix, Phoenix, PyLingual, ReSource, Regenerator, Sothink SWF Decompiler, SourceGen, VB Decompiler, cuobjdump, dcc6502, dis, dumpbin, dxa, dz80, envydis, libdisasm, luadec, m2c, mgbdis, nvdisasm, oatdump, spirv-dis, unidasm, unluac, unrpyc, wasm-decompile, wasm-dis, wasm-objdump, wasm2wat, yaxpeax, z80dasm, HT Editor.
- Folded into an existing answer as an alias (2): dnSpyEx -> dnSpy, go tool objdump -> objdump.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:47 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): Godot RE Tools (GDRE Tools mainly recovers Godot projects and unpacks PCKs; GDScript decompile is a feature, but it is chiefly an unpacker, not a named disassembler.))

- Accepted into their suggested tiers as (auto), no source names them (13): BIEW, Dedaub Decompiler, DiztinGUIsh, Hacker Disassembler Engine, Porosity, SkoolKit, UE Explorer, UndertaleModTool, d52, f9dasm, spirv-cross, unpyc3, wdis.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 1.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/disassembler.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
