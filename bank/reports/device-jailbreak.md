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

## Pipeline report

Generated 2026-12-06 08:46 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 28/59 (47%); 31 Inbox-only, 0 added to the Inbox; misses: SHAtter, 24Kpwn, steaks4uce, alloc8, Dirty COW, KingRoot, Framaroot, zergRush, GingerBreak, RageAgainstTheCage, Exploid, mtk**

Needs a human look:
- scripts/bank/plans/device-jailbreak.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Fugu14; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 41, pass B kept 49 of 478 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | FAIL | head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 28/59 (47%); 31 Inbox-only, 0 added to the Inbox; misses: SHAtter, 24Kpwn, steaks4uce, alloc8, Dirty COW, KingRoot, Framaroot, zergRush, GingerBreak, RageAgainstTheCage, Exploid, mtk-su ... (design/recall/device-jailbreak-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 51 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 8/51 (16%) already score there, e.g. phoenix, electra, chimera, odyssey, spirit |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 13 | 13 |
| Race condition | 13 | 13 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 31.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/device-jailbreak.md).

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
| aliases | done | 15 |
| recall | failed | 14 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
