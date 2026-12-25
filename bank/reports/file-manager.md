# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: file manager, file browser, dual-pane.

## file-manager

73 candidates; 66 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| File Explorer | 0 | 2 | 7 | 0.80 | off-by-one | judge | off-by-one | — |
| Winfile ⚠ counts said npe | 4 | 114 | 44 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Explorer++ | 0 | 2 | 7 | 0.80 | race | judge | race | — |
| Files | 4 | 119 | 48 | 0.80 | npe | counts | leak | — |
| Finder | 0 | 1 | 0 | 0.25 | off-by-one | judge | off-by-one | — |
| File System Visualizer | 0 | 1 | 0 | 0.25 | bitflip | pin | heisenbug | — |
| Midnight Commander | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Nautilus ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Total Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Thunar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Norton Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ranger ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Files by Google ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nemo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Krusader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Far Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XTree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nnn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PCManFM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Directory Opus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DOS Shell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Double Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ES File Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xplorer2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vifm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yazi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solid Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amaze File Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreeCommander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Q-Dir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| muCommander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altap Salamander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commander One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DOS Navigator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dired | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| emelFM2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNOME Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Konqueror ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ForkLift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gentoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Path Finder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PathMinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nomad.NET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Demos Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ViewMAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Volkov Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Worker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xfe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xfm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpaceFM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ROX-Filer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STDU Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tabbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XYplorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZTreeWin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung My Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xandros File Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ghost Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC Shell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tkdesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lotus Magellan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Programmer and Operator Productivity Aid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultiEx Commander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DiskMaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fossify File Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple File Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinSCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Little File Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Voyager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Winfile (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## file-manager
_Name a file manager_

Works on my machine:
- [ ] Norton Commander
- [ ] XTree
- [ ] Far Manager
- [ ] ranger
- [ ] Dired
- [ ] other: 

Bit Flip:
- [ ] Dired
- [ ] Lotus Magellan
- [ ] Volkov Commander
- [ ] Tkdesk
- [ ] ViewMAX
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 31 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 35 |
| aliases | done | 24 |
| recall | failed | 59 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Simple File Manager (Generic descriptive name; F-Droid listing is for the Simple Mobile Tools app, now Fossify, so it reads as a generic description rather than a distinct named program.).

## Pipeline report

Generated 2026-12-06 19:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/file-manager.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (File System Visualizer; Dired): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/file-manager.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 70, pass B kept 72 of 362 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted; skipped: Nautilus (its names match 2 different answers) |
| head recall | PASS | head 12/14 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 53/75 (71%); 0 Inbox-only, 22 added to the Inbox; misses: Pantheon Files, PCManFM-Qt, GWorkspace, Tux Commander, One Commander, Unreal Commander, Sunflower, Marta, broot, joshuto, xplr, clifm ... (design/recall/file-manager-probe.md) |
| link coverage | PASS | 54/72 answers have an article (54 found now) (75%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 72 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 7 | 7 |
| Race condition | 15 | 15 |
| Heisenbug | 36 | 36 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 24.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/file-manager.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: File System Visualizer**: other: File System Visualizer recreates SGI's fsn, the 3D file browser from the "It's a UNIX system!" scene in Jurassic Park (1993).
- **Works on my machine: Dired** (insider): Emacs users type it to show they live inside their editor, and its place as Emacs's built-in directory editor (with wdired) is a known deep cut.

Contenders:

- Bit Flip: ES File Explorer: cautionary: In 2019 ES File Explorer was found to run a hidden HTTP server on port 59777 that let anyone on the local network read the phone's files (CVE-2019-6447).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## file-manager
_Name a file manager_

Works on my machine:
- [ ] Norton Commander
- [ ] XTree
- [ ] Far Manager
- [ ] ranger
- [ ] Dired
- [ ] other: 

Bit Flip:
- [ ] Dired
- [ ] Lotus Magellan
- [ ] Volkov Commander
- [ ] Tkdesk
- [ ] ViewMAX
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 31 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 35 |
| aliases | done | 24 |
| recall | done | 16 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): WinSCP, Voyager, Pantheon Files, GWorkspace, Tux Commander, One Commander, Unreal Commander, Sunflower, Marta, broot, joshuto, xplr, clifm, fff, PC Tools, X-plore File Manager, Root Explorer, Cx File Explorer, FX File Explorer, MiXplorer, Material Files, OI File Manager.
- Folded into an existing answer as an alias (2): PCManFM-Qt -> PCManFM, Magellan -> Lotus Magellan.
- Rejected to design/inbox-rejected/file-manager.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 10:30 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (37): 1dir, 3DShell, CRAX Commander, Cloud Commander, Documents by Readdle, FE File Explorer, File Commander, FilePilot, FileGator, Filer, Filestash, Filza, GEM Desktop, GodMode9, KFM, KodExplorer, Multi Commander, NX-Shell, Norton Navigator, QSpace, RISC OS Filer, SID, Tablacus Explorer, Tiny File Manager, Tracker, VitaShell, WiiXplorer, Workbench, dtfile, eXtplorer, elFinder, felix, fman, hunter, superfile, uLaunchELF, walk.
- Folded into an existing answer as an alias (3): Directory Opus Magellan -> Directory Opus, GNOME Midnight Commander -> Midnight Commander, far2l -> Far Manager.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-manager.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
