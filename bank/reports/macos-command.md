# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: macOS, Mac OS X, Darwin, Apple, Terminal, command.

## macos-command

117 candidates; 94 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| security ⚠ counts said off-by-one | 52 | 263 | 1002 | 0.98 | leak | judge (override) | leak | — |
| open | 75 | 63 | 1947 | 0.98 | off-by-one | counts | off-by-one | — |
| sample ⚠ counts said off-by-one | 35 | 53 | 1429 | 0.93 | race | judge (override) | race | — |
| log | 79 | 23 | 725 | 0.87 | npe | counts | leak | — |
| automator ⚠ counts said npe | 3 | 377 | 958 | 0.86 | race | judge (override) | race | — |
| profiles ⚠ counts said npe | 27 | 39 | 346 | 0.83 | race | judge (override) | race | — |
| latency ⚠ counts said npe | 14 | 22 | 799 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| defaults | 286 | 4 | 117 | 0.62 | npe | counts | off-by-one | — |
| airport | 0 | 80 | 35 | 0.61 | npe | counts | leak | — |
| installer | 98 | 1 | 179 | 0.56 | npe | counts | leak | — |
| say ⚠ counts said leak | 19 | 4 | 81 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| leaks | 1 | 9 | 76 | 0.49 | leak | counts | race | — |
| asr ⚠ counts said leak | 1 | 7 | 108 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| fm ⚠ counts said leak | 4 | 4 | 17 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| shortcuts | 0 | 5 | 41 | 0.38 | leak | counts | leak | — |
| sips | 0 | 6 | 12 | 0.33 | leak | counts | leak | — |
| aa | 0 | 1 | 12 | 0.21 | heisenbug | counts | heisenbug | — |
| purge | 1 | 1 | 3 | 0.17 | race | judge | race | — |
| nvram ⚠ counts said heisenbug | 14 | 0 | 1 | 0.16 | leak | judge (override) | leak | — |
| bless | 0 | 1 | 4 | 0.16 | bitflip | pin | race | — |
| srm | 0 | 1 | 2 | 0.13 | race | judge | race | — |
| trash | 1 | 0 | 4 | 0.12 | race | judge | race | — |
| memory_pressure | 0 | 0 | 5 | 0.10 | heisenbug | judge | heisenbug | — |
| ipconfig | 1 | 1 | 0 | 0.09 | leak | judge | leak | — |
| ditto | 2 | 0 | 1 | 0.09 | race | judge | race | — |
| codesign | 0 | 0 | 3 | 0.08 | npe | judge | npe | — |
| mdls | 0 | 0 | 3 | 0.08 | race | judge | race | — |
| powermetrics | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| hdid | 3 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| SystemStarter | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| xattr | 2 | 0 | 0 | 0.05 | leak | judge | leak | — |
| lipo | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| afinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| afplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| auvaltool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| caffeinate ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| csrutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cvfsck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| dot_clean ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| drutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dtruss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fdesetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GetFileInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hdiutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| java_home ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kmutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| launchctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lsappinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdfind ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mdutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nettop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| networkQuality ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| networksetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| osascript ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pbcopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| pbpaste ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pkgutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| plutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pmset ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pwpolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qlmanage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SafeEjectGPU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| screencapture ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| scutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sdef ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SetFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| softwareupdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| spctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| spindump ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sw_vers ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| system_profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| systemsetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tccutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| textutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tmutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vm_stat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xcode-select ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| xcodebuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| xcrun ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xml2man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chkpasswd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fs_usage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hostinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lskq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lsmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sc_usage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stackshot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taskpolicy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vm_purgeable_stat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wait4path ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zprint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| path_helper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dnctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fsck_fskit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| newfs_fskit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| afconvert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ioreg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dscl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sysadminctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dns-sd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wdutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pkgbuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| productbuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lsbom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kextload ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| systemextensionsctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| otool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| install_name_tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lldb ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| vmmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| systemkeychain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xctrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ltop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): asr (counts said leak, now heisenbug), fm (counts said leak, now heisenbug), nvram (counts said heisenbug, now leak), say (counts said leak, now off-by-one), security (counts said off-by-one, now leak), latency (counts said npe, now heisenbug), automator (counts said npe, now race), profiles (counts said npe, now race), sample (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 17 |
| recall | failed | 68 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 17 |
| recall | failed | 37 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 11:44 UTC (Sonnet; its 4 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (50): SplitForks, DeRez, Rez, ibtool, fsck_hfs, newfs_hfs, mount_apfs, newfs_apfs, fsck_apfs, hfs.util, apfs.util, PlistBuddy, kextstat, atsutil, lsregister, mdmclient, dseditgroup, dscacheutil, dsconfigad, dsimport, createhomedir, sharing, osacompile, osalang, nicl, niutil, syslog, mcxquery, scselect, certtool, sandbox-exec, kextcache, csreq, authopen, kextunload, mkbom, productsign, kextfind, kextutil, instruments, heap, malloc_history, dyld_info, dsymutil, atos, codesign_allocate, stringdups, vtool, bitcode_strip, xar.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/macos-command.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 19 |
| recall | failed | 32 |
| links | done | 0 |
| precision | pending |  |
| search | done | 1 |
| report | pending |  |

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 19 |
| recall | failed | 27 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 19 |
| recall | failed | 36 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 19 |
| recall | failed | 36 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: metal (Metal is a graphics API; the Metal shader compiler command is Xcode-only and the evidence names the API, not a command.).

## Pipeline report

Generated 2026-12-25 15:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/macos-command.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (bless; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 116, pass B kept 96 of 1363 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | head 18/18 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 139/142 (98%); 3 Inbox-only, 0 added to the Inbox; 2 already rejected, not counted: natpmp, swift-build; misses: asystem, sudo_mdm, installer_app, lipo-info (design/recall/macos-command-probe.md) |
| link coverage | WARN | 8/171 answers have an article (0 found now) (5%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 171 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | unix-command: 70/171 (41%) already score there, e.g. diskutil, open, pbcopy, say, airport (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 23 | 23 |
| Race condition | 56 | 56 |
| Heisenbug | 72 | 72 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

Source gaps (report only, adopting a source is the owner's call): 32 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/macos-command.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: bless**: oddity: Its name comes from classic Mac OS, where the System Folder was 'blessed' by recording its ID in the volume header so the Mac could boot from it.
- **Works on my machine: none**: say, caffeinate, pbcopy and mdfind are popular tips that an ordinary tech-literate Mac user would type sincerely, and no rarer command has a nameable reputation as the show-off answer.

Contenders:

- Bit Flip: srm: cautionary: Apple removed srm in macOS Sierra (10.12), after dropping Secure Empty Trash in El Capitan, because overwriting files cannot reliably erase data on SSD flash storage.
- Bit Flip: dot_clean: oddity: It cleans up the '._' AppleDouble files that macOS writes to non-Mac drives to store resource forks and metadata, which puzzle Windows and Linux users.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## macos-command
_Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)_

Works on my machine:
- [ ] caffeinate
- [ ] say
- [ ] pbcopy
- [ ] mdfind
- [ ] other: 

Bit Flip:
- [ ] SafeEjectGPU
- [ ] wait4path
- [ ] SystemStarter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 7 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 19 |
| recall | done | 29 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 7 |
| report | running |  |
