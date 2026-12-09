# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: jailbreak, jailbreaking, root, exploit, console, iPhone, homebrew.

## device-jailbreak

43 candidates; 34 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Spirit ⚠ counts said npe | 0 | 2 | 71 | 0.80 | race | judge (override) | race | — |
| Chimera | 0 | 2 | 7 | 0.80 | leak | judge | leak | — |
| Dopamine | 0 | 1 | 4 | 0.71 | leak | judge | leak | — |
| Phoenix | 0 | 0 | 17 | 0.40 | leak | counts | race | — |
| Electra | 0 | 0 | 7 | 0.40 | leak | judge | leak | — |
| Odyssey | 0 | 0 | 5 | 0.34 | leak | judge | leak | — |
| Pangu | 0 | 0 | 4 | 0.31 | npe | judge | npe | — |
| Fugu | 0 | 0 | 2 | 0.21 | race | judge | race | — |
| TaiG | 0 | 0 | 1 | 0.13 | leak | judge | leak | — |
| checkm8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| evasi0n ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| blackra1n ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| greenpois0n ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| JailbreakMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PPJailbreak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZiPhone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PwnageTool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QuickPwn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| redsn0w ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| limera1n ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Absinthe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| p0sixspwn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiberTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yalu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Etason ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saïgon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| h3lix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meridian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| g0blin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiberiOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| checkra1n ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Taurine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fugu14 | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| p0laris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openpwnage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blizzard Jailbreak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| palera1n ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XinaA15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nathanlr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amethyst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seas0nPass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| purplera1n ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unc0ver ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Spirit (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 15 |
| recall | failed | 116 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 15 |
| recall | failed | 14 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:50 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 51 -> 51 (0 added). Scope: existing.
- Head recall (probe of 54): 29 -> 29 playable. Still missed (no source names them; add by hand if they belong): ipwndfu, SHAtter, 24Kpwn, steaks4uce, sn0wbreeze, Fugu15, GingerBreak, Dirty COW, Framaroot, KingRoot, Mempodroid, Levitator, Exploid, RageAgainstTheCage, zergRush, sighax, Henkaku, ninjhax, Bannerbomb, Smash Stack, HEN, Wilbrand, Tonyhax International, Independence Exploit, JTAG hack.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,169 tokens in, 12,758 out; 57 s wall (memory 54s, sources 2s).

### Added, by tier

## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 15 |
| recall | failed | 150 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 15 |
| recall | failed | 41 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): SHAtter, 24Kpwn, steaks4uce, alloc8, Dirty COW, KingRoot, Framaroot, zergRush, GingerBreak, RageAgainstTheCage, Exploid, mtk-su, Henkaku, ninjhax, sighax, ShofEL2, ntrboot, PPPwn, Byepervisor, PSGroove, Smash Stack, Bannerbomb, Wilbrand, HEN, Tonyhax International, Soundhax, King Kong exploit, Haxchi, JTAG hack, sn0wbreeze, SuperOneClick, Mempodroid, Levitator, Pingpongroot, PSFreedom, Menuhax, udsploit, Mast1c0re, Cubic Ninja, Flipnote Lenny, bakera1n, Blackb0x, DoubleH3lix, Fugu15, G1lbertJB, Geeksn0w, ipwndfu, opensn0w, RootlessJB4, Serotonin, sn0wbreak, Unofficial sn0w, Whitera1n, fasthax, gspwn, TWLHax.
- Folded into an existing answer as an alias (2): Xbox 360 Timing Attack -> Reset Glitch Hack, RGH2 -> Reset Glitch Hack.
- Rejected to design/inbox-rejected/device-jailbreak.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:52 UTC (Sonnet; precision check 8/10, second sample 4/5; flagged (stayed in the Inbox): alloc8 Exploit (Wiki category label form; the real name is alloc8 (iPhone 3GS bootrom exploit). 'Exploit' suffix is a variant of the name, so not a separate entry as listed.); Pwnage 2.0 Exploit (Category-label wording ('Jailbreaks using Pwnage 2.0 Exploit'); the exploit is the real entry, but this form with 'Exploit' suffix is an alias/variant of Pwnage 2.0, not a distinct name.); arm9loaderhax (The source line is 'arm9loader runs on Old3DS', a description of a flaw, not the name; arm9loaderhax is a custom boot chain entry point, and the evidence line does not name it. Unsure it matches the listed entry.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): RGH3 -> Reset Glitch Hack, JailbreakMe 4.0 -> JailbreakMe, 0x24000 Segment Overflow Exploit -> 24Kpwn, palera1n-roothide -> palera1n, redsn0w Lite -> redsn0w.
- Rejected to design/inbox-rejected/device-jailbreak.md: 127.
- Left for you in the Inbox: 51 (50 unsure, 1 titles to name, 0 clash with a tiered name).

## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 29 |
| recall | done | 39 |
| links | done | 0 |
| precision | done | 40 |
| search | done | 2 |
| report | running |  |

## Precision sample

18/20 sampled answers are members (90%); 13/20 also have an acceptable tier. Not members: Unofficial sn0w (Unsure it is a named jailbreak tool; the name looks like a redsn0w-related variant and no source confirms it.), Exploid (Unsure it exists as a named console or phone jailbreak exploit; no source line or article confirms it.).

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/device-jailbreak.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Fugu14; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 41, pass B kept 49 of 478 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 8/9 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 73/78 (94%); 4 Inbox-only, 1 added to the Inbox; misses: Psneuter, Steelhax, Pandora Battery, RGH3, Bluebomb (design/recall/device-jailbreak-probe.md) |
| link coverage | WARN | 7/107 answers have an article (0 found now) (7%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 13/20 with acceptable tier |
| answer count | PASS | 107 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 8 | 8 |
| Race condition | 24 | 24 |
| Heisenbug | 52 | 52 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/device-jailbreak.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Fugu14**: feat: Fugu14 was an open-source, fully untethered jailbreak for iOS 14.3-14.5.1, reviving untethered jailbreaks years after they had died out.
- **Works on my machine: none**: redsn0w, Absinthe, PwnageTool, checkra1n and Greenpois0n are the famous, textbook jailbreak names that any tech-literate player types sincerely, so they signal nothing, and no candidate is a joke or in-joke pick.

Contenders:

- Bit Flip: limera1n: other: George Hotz released limera1n in October 2010 just before the Chronic Dev Team's planned greenpois0n launch, and the team switched greenpois0n to limera1n so it would not burn its own SHAtter bootrom exploit.
- Bit Flip: JailbreakMe: oddity: JailbreakMe 3.0 (2011) jailbroke iPhones and the iPad 2 just by opening a web page, using a PDF font exploit in Safari, and comex then took an internship at Apple.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## device-jailbreak
_Name a console or phone jailbreak exploit_

Works on my machine:
- [ ] redsn0w
- [ ] Absinthe
- [ ] PwnageTool
- [ ] checkra1n
- [ ] Greenpois0n
- [ ] other: 

Bit Flip:
- [ ] LiberTV
- [ ] Saïgon
- [ ] Blizzard Jailbreak
- [ ] p0laris
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 41 |
| aliases | done | 29 |
| recall | done | 59 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 2 |
| report | running |  |
