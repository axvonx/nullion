# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: executable, binary, loader, file format, object file.

## executable-format

37 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| .class | 31 | 568 | 6713 | 1.00 | off-by-one | counts | npe | — |
| PE | 7 | 51 | 244 | 0.90 | off-by-one | counts | off-by-one | — |
| LE ⚠ counts said off-by-one | 3 | 76 | 304 | 0.88 | race | judge (override) | race | — |
| COM | 75 | 5 | 4315 | 0.78 | npe | counts | npe | — |
| WebAssembly | 0 | 51 | 148 | 0.75 | npe | counts | npe | — |
| ELF | 34 | 16 | 41 | 0.75 | npe | counts | off-by-one | — |
| NE | 0 | 23 | 79 | 0.63 | npe | counts | leak | — |
| Universal binary | 0 | 17 | 7 | 0.44 | leak | counts | npe | — |
| .dex | 0 | 4 | 49 | 0.44 | leak | counts | leak | — |
| SOM ⚠ counts said leak | 0 | 7 | 21 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| PEF | 3 | 1 | 5 | 0.28 | race | judge | race | — |
| APK | 0 | 1 | 17 | 0.27 | race | counts | leak | — |
| bFLT | 2 | 2 | 2 | 0.25 | race | judge | race | — |
| COFF | 7 | 0 | 3 | 0.22 | leak | judge | leak | — |
| MZ | 1 | 2 | 1 | 0.20 | race | judge | race | — |
| .oat | 0 | 1 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| Hunk | 0 | 0 | 4 | 0.11 | race | judge | race | — |
| a.out | 2 | 0 | 1 | 0.11 | npe | judge | npe | — |
| Mach-O | 0 | 0 | 3 | 0.10 | off-by-one | judge | off-by-one | — |
| PIF | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| VMS image | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Fat binary ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Actually Portable Executable | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| NetWare Loadable Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arm Image Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XCOFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECOFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FDPIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GEMDOS PRG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OS/360 Object File Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP/M-86 CMD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP/M-68K ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FlexOS 186 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FlexOS 286 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Architecture Neutral Distribution Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): LE (counts said off-by-one, now race), SOM (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## executable-format
_Name an executable file format_

Works on my machine:
- [ ] a.out
- [ ] COFF
- [ ] Hunk
- [ ] Amiga Hunk
- [ ] other: 

Bit Flip:
- [ ] Actually Portable Executable
- [ ] Arm Image Format
- [ ] GEMDOS PRG
- [ ] FlexOS 286
- [ ] Architecture Neutral Distribution Format
- [ ] GOFF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 10 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 40 |
| aliases | done | 7 |
| recall | done | 85 |
| links | done | 0 |
| precision | failed | 18 |
| search | pending |  |
| report | pending |  |

## executable-format
_Name an executable file format_

Works on my machine:
- [ ] a.out
- [ ] COFF
- [ ] Hunk
- [ ] Amiga Hunk
- [ ] other: 

Bit Flip:
- [ ] Actually Portable Executable
- [ ] Arm Image Format
- [ ] GEMDOS PRG
- [ ] FlexOS 286
- [ ] Architecture Neutral Distribution Format
- [ ] GOFF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 10 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 40 |
| aliases | done | 7 |
| recall | done | 85 |
| links | done | 0 |
| precision | failed | 17 |
| search | pending |  |
| report | pending |  |

## executable-format
_Name an executable file format_

Works on my machine:
- [ ] a.out
- [ ] COFF
- [ ] Hunk
- [ ] Amiga Hunk
- [ ] other: 

Bit Flip:
- [ ] Actually Portable Executable
- [ ] Arm Image Format
- [ ] GEMDOS PRG
- [ ] FlexOS 286
- [ ] Architecture Neutral Distribution Format
- [ ] GOFF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 10 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 40 |
| aliases | done | 7 |
| recall | done | 85 |
| links | done | 0 |
| precision | failed | 18 |
| search | pending |  |
| report | pending |  |

## executable-format
_Name an executable file format_

Works on my machine:
- [ ] a.out
- [ ] COFF
- [ ] Hunk
- [ ] Amiga Hunk
- [ ] other: 

Bit Flip:
- [ ] Actually Portable Executable
- [ ] Arm Image Format
- [ ] GEMDOS PRG
- [ ] FlexOS 286
- [ ] Architecture Neutral Distribution Format
- [ ] GOFF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 10 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 40 |
| aliases | done | 7 |
| recall | done | 85 |
| links | done | 0 |
| precision | failed | 11 |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 23:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/executable-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Actually Portable Executable; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/executable-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 36, pass B kept 35 of 497 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | head 13/13 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 35/57 (61%); 0 Inbox-only, 22 added to the Inbox; misses: .sys, VxD, EFI application, CFM, CP/M COM, DOL, XBE, XEX, SELF, NSO, NRO, PS-X EXE ... (design/recall/executable-format-probe.md) |
| link coverage | PASS | 24/36 answers have an article (24 found now) (67%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | WARN | 36 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | top-level-domain: 4/36 (11%) already score there, e.g. pe, com, ne, mz |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 4 | 4 |
| Race condition | 10 | 10 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 22 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/executable-format.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Actually Portable Executable**: oddity: Justine Tunney's Cosmopolitan libc (2020) produces single files that are at once an MZ/PE executable and a shell script, run unmodified on Linux, macOS, Windows and the BSDs, and can boot on bare metal.
- **Works on my machine: none**: a.out and COFF are textbook sincere answers; Hunk is a deep cut known mainly to Amiga people and has no widely shared in-joke reputation, so nothing passes all three tests.

Contenders:

- Bit Flip: MZ: other: The format's magic bytes 'MZ' are the initials of Microsoft engineer Mark Zbikowski, and every Windows .exe still begins with them followed by a DOS stub that prints 'This program cannot be run in DOS mode.'
- Bit Flip: Fat binary: first: NeXT introduced multi-architecture 'fat' binaries in NeXTSTEP 3.1 (1993), the direct ancestor of Apple's Universal binaries for the PowerPC-to-Intel and Intel-to-Apple-silicon transitions.
- Works on my machine: Hunk: Amiga veterans would type AmigaOS's Hunk format to show deep knowledge, but it lacks a widely recognised in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## executable-format
_Name an executable file format_

Works on my machine:
- [ ] a.out
- [ ] COFF
- [ ] Hunk
- [ ] Amiga Hunk
- [ ] other: 

Bit Flip:
- [ ] Actually Portable Executable
- [ ] Arm Image Format
- [ ] GEMDOS PRG
- [ ] FlexOS 286
- [ ] Architecture Neutral Distribution Format
- [ ] GOFF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 10 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 40 |
| aliases | done | 7 |
| recall | done | 85 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Atari binary load file (Descriptive phrase rather than a name experts use as a format name; the Atari DOS binary load format is real but this is a generic description, and Atari TOS PRG would be the named form.))

- Accepted into their suggested tiers as (auto), no source names them (16): Architecture Neutral Distribution Format, VxD, CFM, DOL, XBE, XEX, SELF, NSO, NRO, PS-X EXE, E32Image, OS-9 module, RT-11 SAV, CIL assembly, .vdex, Fat ELF.
- Folded into an existing answer as an alias (3): .sys -> PE, EFI application -> PE, CP/M COM -> COM.
- Rejected to design/inbox-rejected/executable-format.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).
