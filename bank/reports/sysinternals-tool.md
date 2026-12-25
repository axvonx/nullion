# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Sysinternals, Windows, Russinovich.

## sysinternals-tool

81 candidates; 73 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Handle ⚠ counts said off-by-one | 26 | 28 | 700 | 1.00 | leak | judge (override) | leak | — |
| Streams ⚠ counts said off-by-one | 14 | 521 | 1126 | 1.00 | race | judge (override) | race | — |
| Strings ⚠ counts said off-by-one | 10 | 11 | 70 | 0.90 | race | judge (override) | race | — |
| Desktops ⚠ counts said off-by-one | 2 | 36 | 70 | 0.89 | race | judge (override) | race | — |
| Sync ⚠ counts said npe | 7 | 2 | 18 | 0.58 | race | judge (override) | race | — |
| Process Monitor | 0 | 6 | 8 | 0.44 | off-by-one | judge | off-by-one | — |
| Junction | 0 | 1 | 13 | 0.33 | leak | counts | race | — |
| RU | 0 | 1 | 4 | 0.23 | heisenbug | judge | heisenbug | — |
| Sysmon ⚠ counts said race | 0 | 0 | 11 | 0.23 | npe | judge (override) | npe | — |
| Du | 0 | 0 | 4 | 0.15 | race | judge | race | — |
| Process Explorer | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| PsExec | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| Whois | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| AccessChk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AccessEnum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AD Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AD Insight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AdRestore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autologon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Autoruns ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| BgInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BlueScreen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CacheSet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ClockRes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Contig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CoreInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CPUSTRES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ctrl2cap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DebugView ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Disk2vhd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DiskExt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DiskMon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DiskView ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EFSDump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Filemon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FindLinks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hex2dec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LDMDump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ListDLLs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LiveKd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LoadOrder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LogonSessions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NewSID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTFSInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PendMoves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PipeList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PortMon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProcDump ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ProcFeatures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PsFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsGetSid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsKill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsLoggedOn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsLogList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsPasswd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsPing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PsService ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsShutdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PsSuspend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RAMMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RDCMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RegDelNull ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RegHide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RegJump ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Regmon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RootkitRevealer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDelete ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShareEnum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShellRunAs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sigcheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TCPView ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Testlimit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VMMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VolumeID ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WinObj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZoomIt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ListEnt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotMyFault | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Desktops (counts said off-by-one, now race), Handle (counts said off-by-one, now leak), Streams (counts said off-by-one, now race), Strings (counts said off-by-one, now race), Sync (counts said npe, now race), Sysmon (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: RU (Real tool (Registry Usage, ru in downloads) but the name 'RU' is under 3 characters and too generic; the full name 'Registry Usage' would be the answer, not this entry.).

## Pipeline report

Generated 2026-12-06 09:45 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/sysinternals-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: NotMyFault passes and is the confirmed pick, but RootkitRevealer's link to the 2005 Sony BMG rootkit scandal is arguably a bigger, more widely retold story. The owner should decide whether to keep NotMyFault or switch to RootkitRevealer.
- Bit Flip / Works on my machine are PRELIMINARY (NotMyFault; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/sysinternals-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 81, pass B kept 80 of 1267 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted |
| head recall | PASS | head 7/8 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 77/80 (96%); 0 Inbox-only, 3 added to the Inbox; misses: Procdump for Linux, PageDefrag, MoveFile, Sysmon for Linux, TDIMon, FileMon for Windows (design/recall/sysinternals-tool-probe.md) |
| link coverage | WARN | 4/81 answers have an article (4 found now) (5%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 81 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 12 | 12 |
| Race condition | 42 | 42 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/sysinternals-tool.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: NotMyFault**: oddity: NotMyFault exists to blue-screen Windows on demand through its driver myfault.sys, so the resulting crash dump names 'myfault' as the culprit.
- **Works on my machine: none**: Sysmon and Handle are sincere answers for any tech-literate player; Filemon and Regmon are remembered as Process Monitor's predecessors rather than typed to show off; NewSID is only a near miss.

Contenders:

- Bit Flip: RootkitRevealer: other: In October 2005 Mark Russinovich used RootkitRevealer to discover the rootkit hidden by Sony BMG's XCP CD copy protection, which led to a recall and lawsuits.
- Bit Flip: NewSID: cautionary: NewSID was retired in November 2009 when Russinovich's post 'The Machine SID Duplication Myth' showed that duplicate machine SIDs, the problem NewSID existed to fix, did not actually matter.
- Works on my machine: NewSID: Retired in 2009 when Russinovich debunked the duplicate machine SID myth, so admins bring it up to show they know the lore, but it may be too obscure to count as a known show-off pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## sysinternals-tool
_Name a Sysinternals tool_

Works on my machine:
- [ ] Sysmon
- [ ] Handle
- [ ] Filemon
- [ ] RootkitRevealer
- [ ] NewSID
- [ ] other: 

Bit Flip:
- [ ] Ctrl2cap
- [ ] BlueScreen
- [ ] Hex2dec
- [ ] Ctrl2Cap
- [ ] NotMyFault
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 20 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 31 |
| aliases | done | 22 |
| recall | done | 47 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): ListEnt, PageDefrag, MoveFile, TDIMon.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sysinternals-tool.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:29 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 7/10, second sample 7/7; flagged (rejected): NTFrob (No source line or article; unsure it exists as a distinct Sysinternals tool.); NTFSCHK (Source line reads None; unsure it was a Sysinternals suite tool rather than a Winternals product feature.); CPUFrob (No source line or article; memory of it as a Sysinternals tool is too uncertain.))

- Accepted into their suggested tiers as (auto), no source names them (14): CPUMon, Chkdskx, DLLView, FAT32 for Windows NT 4.0, Formatx, Fundelete, NTCrash, NTFS for Windows 98, NTFSDOS, Netstatp, PMon, PsUptime, Tokenmon, VxDMon.
- Folded into an existing answer as an alias (6): ELogDump -> PsLogList, GetSid -> PsGetSid, HandleEx -> Process Explorer, NTFilmon -> Filemon, NTCrash2 -> NTCrash, NTFSWin -> NTFS for Windows 98.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sysinternals-tool.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
