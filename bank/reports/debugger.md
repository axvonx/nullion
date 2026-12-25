# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: debugger, debugging.

## debugger

61 candidates; 38 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| UPS ⚠ counts said off-by-one | 67 | 14 | 293 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| crash ⚠ counts said off-by-one | 28 | 8 | 57 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| gdb | 56 | 10 | 15 | 0.87 | npe | counts | off-by-one | — |
| Insight ⚠ counts said npe | 2 | 9 | 284 | 0.86 | heisenbug | judge (override) | heisenbug | — |
| lldb | 0 | 2 | 4 | 0.35 | off-by-one | judge | off-by-one | — |
| pdb | 0 | 2 | 4 | 0.35 | off-by-one | judge | off-by-one | — |
| Seer | 0 | 3 | 2 | 0.35 | heisenbug | judge | heisenbug | — |
| dbx | 1 | 4 | 0 | 0.32 | womm | pin | leak | — |
| kdb | 14 | 1 | 0 | 0.28 | race | counts | heisenbug | — |
| rr | 1 | 0 | 5 | 0.22 | race | judge | race | — |
| Delve | 0 | 0 | 7 | 0.20 | off-by-one | judge | off-by-one | — |
| KGDB | 32 | 0 | 0 | 0.20 | heisenbug | counts | heisenbug | — |
| ADB | 2 | 0 | 3 | 0.20 | heisenbug | judge | heisenbug | — |
| WinDbg | 0 | 1 | 1 | 0.19 | npe | judge | npe | — |
| DDD | 0 | 1 | 0 | 0.12 | npe | judge | npe | — |
| Arm DDT | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| Intel Debugger | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| jdb | 0 | 1 | 0 | 0.12 | off-by-one | judge | off-by-one | — |
| Immunity Debugger | 0 | 1 | 0 | 0.12 | leak | judge | leak | — |
| TotalView | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| x64dbg | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| drgn | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| xmon | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Firebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cgdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gede ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GEF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gdb-dashboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pwndbg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PEDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ugdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pyclewn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nemiver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KDbg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RenderDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BugStalker | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Xdebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OllyDbg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Turbo Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SoftICE | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Microsoft Script Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gdbserver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MacsBug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FusionDebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jasik Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jinx Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remedy Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIMMON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Venkman | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Pernosco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UndoDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sourcer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lauterbach TRACE32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gdbgui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PuDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OpenOCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeView ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VOGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): UPS (counts said off-by-one, now heisenbug), Insight (counts said npe, now heisenbug), crash (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## debugger
_Name a debugger_

Works on my machine:
- [ ] SoftICE
- [ ] MacsBug
- [ ] Venkman
- [ ] pwndbg
- [ ] peda
- [ ] drgn
- [ ] dbx
- [ ] Turbo Debugger
- [ ] other: 

Bit Flip:
- [ ] Sourcer
- [ ] xmon
- [ ] mdb
- [ ] pyclewn
- [ ] ugdb
- [ ] BugStalker
- [ ] MacsBug
- [ ] SIMMON
- [ ] VOGL
- [ ] Jasik Debugger
- [ ] Jinx Debugger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 91 |
| merge | done | 14 |
| obvious | done | 21 |
| recall | failed | 81 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:45 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/debugger.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (BugStalker; SoftICE, Venkman, dbx): the owner vets them
- scripts/bank/obvious-draft/debugger.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 78, pass B kept 48 of 1675 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/debugger-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 35/84 answers have a verified link (42%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 84 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 12 | 12 |
| Race condition | 23 | 23 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## debugger
_Name a debugger_

Works on my machine:
- [ ] SoftICE
- [ ] MacsBug
- [ ] Venkman
- [ ] pwndbg
- [ ] peda
- [ ] drgn
- [ ] dbx
- [ ] Turbo Debugger
- [ ] other: 

Bit Flip:
- [ ] Sourcer
- [ ] xmon
- [ ] mdb
- [ ] pyclewn
- [ ] ugdb
- [ ] BugStalker
- [ ] MacsBug
- [ ] SIMMON
- [ ] VOGL
- [ ] Jasik Debugger
- [ ] Jinx Debugger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 13 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 91 |
| merge | done | 14 |
| obvious | done | 21 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 32 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:08 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Omniscient Debugger.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/debugger.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:16 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): Mono Debugger (Evidence only shows 'Mono' on the Memory debugger page and a disambiguation page, which is the runtime/namesake, not a debugger named 'Mono'. The alias 'Mono' is too generic (a common word). Not confirmed as the Mono Debugger (mdb) from the evidence.))

- Accepted into their suggested tiers as (auto), no source names them (4): CodeXL, DDT, ODT, radare2.
- Folded into an existing answer as an alias (1): Undo LiveRecorder -> UndoDB.
- Rejected to design/inbox-rejected/debugger.md: 17.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:01 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Mono Debugger, CA/EZTEST, Debugging Tools for Windows, Time Travel Debugging (TTD).
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/debugger.md: 12.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Dr. Watson.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/debugger.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:10 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 4/7; flagged (stayed in the Inbox): Bochs (An x86 emulator. Its built-in debugger is a feature, and the source line calls it 'Portable emulator and PC debugger', but the product is primarily an emulator, not a debugger by name.); Cheat Engine (A memory scanner and game-hacking tool. The source calls it 'memory scanner and debugger', but it is not primarily known as a debugger and is not in the debugger category.); Script Debugger (The Wikipedia article 'Script Debugger' is a Macintosh AppleScript source-code editor, a namesake. The debugger in the category is Microsoft Script Debugger, a different name, so this entry does not match.))

- Accepted into their suggested tiers as (auto), no source names them (4): Simics, IKARUS, Java Platform Debugger Architecture, OLIVER.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/debugger.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:20 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (stayed in the Inbox): SID (SID (Symbolic Instruction Debugger) from Digital Research CP/M exists, but evidence shows only a disambiguation page and the name is ambiguous; rejected as unsure of the exact referent.))

- Accepted into their suggested tiers as (auto), no source names them (16): Black Magic Probe, CDB, Chronon, Intel Distribution for GDB, NTSD, Node Inspector, PGDBG, Periscope, QIRA, Syser, TMON, Zend Debugger, debugpy, kmdb, ndb, rdebug.
- Folded into an existing answer as an alias (1): x32dbg -> x64dbg.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/debugger.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:04 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Chrome DevTools, Firefox Developer Tools.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/debugger.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:39 UTC (Sonnet; its 19 unsure to Opus, which answered 18; precision check 9/10; flagged (stayed in the Inbox): NVIDIA Nsight (Nsight is a family/suite of tools (Visual Studio Edition, Eclipse Edition, Graphics, Compute) including profilers; umbrella brand rather than a specific debugger, with aliases that are different products.))

- Accepted into their suggested tiers as (auto), no source names them (45): Cheat Engine, SID, Affinic Debugger, BGB, C-SPY, CA InterTest, CEDF, Cordbg, Cortex-Debug, CrossView Pro, Devel::ptkdb, Emulicious, FLIT, GLSL-Debugger, IBM Debug Tool, MDbg, MULTI, Micromon, MobDebug, MonAm, No$GBA, OpenVMS Debugger, PIX, ProDG, PyDbg, PyKD, RAD Debugger, Rasta Ring 0 Debugger, RemedyBG, SOS, SOSEX, TSO TEST, Voltron, WinAppDbg, ZSID, dnSpy, gDEBugger, netcoredbg, pdb++, phpdbg, probe-rs, pry-byebug, pyOCD, wdb, xdb.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/debugger.md: 2.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): IBM Debug for z/OS -> IBM Debug Tool, IBM z/OS Debugger -> IBM Debug Tool.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/debugger.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
