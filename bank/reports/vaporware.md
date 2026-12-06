# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: vaporware, cancelled, delayed, announced, unreleased.

## vaporware

85 candidates; 79 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Phantom | 0 | 8 | 20 | 0.80 | npe | counts | leak | — |
| Society ⚠ counts said npe | 0 | 24 | 85 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Abandoned ⚠ counts said npe | 0 | 7 | 31 | 0.80 | race | judge (override) | race | — |
| Haystack | 0 | 1 | 3 | 0.32 | heisenbug | judge | heisenbug | — |
| Chameleon | 0 | 0 | 4 | 0.21 | heisenbug | judge | heisenbug | — |
| Control-Vision | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Jungle | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| AirPower ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Amiga Walker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ApeXtreme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asus Transformer Book Duet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari 2700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Cosmos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atari Game Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Mindlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Panther ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beyond Good and Evil 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Cairo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CherryOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chromeffects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chronicles of Elyria ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Consortium: The Tower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Copland ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CyberVirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deep Down ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Distributed Objects Everywhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dorke and Ymp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dudebro II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duke Nukem Forever ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Earth No More ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Earthworm Jim 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elysian Shadows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fittipaldi EF7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glaze3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Xpander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Halcyon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hellraid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hex Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Holographic Versatile Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Holographic Versatile Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyper CD-ROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iLoo | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Indrema ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intellivision Amico ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Konix Multisystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Little Devil Inside ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Memory of a Broken Dimension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Talisman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Venus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Vizact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft at Work ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miegakure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MoMA Eve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| N1RV Ann-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexus Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nightmare Cops ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Lumia McLaren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panasonic M2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project Phoenix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Xanadu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radio the Universe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Jade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Galaxy Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sauna2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scivelation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sega VR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sendo Z100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stacked Volumetric Optical Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super NES CD-ROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tesla Roadster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Lord of the Rings: The White Council ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultravision Video Arcade System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XGP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZuPaPa! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Six Days in Fallujah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thor-CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UniDIMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Ara ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ubuntu Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Half-Life 2: Episode Three ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cablesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Ativ Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| '90s Super GP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Society (counts said npe, now heisenbug), Abandoned (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## vaporware
_Name a piece of vaporware_

Works on my machine:
- [ ] Project Xanadu
- [ ] Copland
- [ ] Phantom
- [ ] Windows Cairo
- [ ] other: 

Bit Flip:
- [ ] iLoo
- [ ] Amiga Walker
- [ ] Microsoft Talisman
- [ ] Konix Multisystem
- [ ] ILoo
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 31 |
| aliases | done | 16 |
| recall | failed | 190 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 08:29 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 16/31 well-known probe answers playable (52%, bar 80% for claude-sonnet-5-5); all depths 32/69 (46%); 36 Inbox-only, 1 added to the Inbox; misses: Windows Blackcomb, Netscape Navigator 5, IBM Workplace OS, Project Monterey, Microsoft Hailstorm, Microsoft Project Green,**

Needs a human look:
- scripts/bank/plans/vaporware.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (iLoo; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 79, pass B kept 79 of 223 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | FAIL | head 16/31 well-known probe answers playable (52%, bar 80% for claude-sonnet-5-5); all depths 32/69 (46%); 36 Inbox-only, 1 added to the Inbox; misses: Windows Blackcomb, Netscape Navigator 5, IBM Workplace OS, Project Monterey, Microsoft Hailstorm, Microsoft Project Green, Palm Foleo, Intel Larrabee, HP The Machine, Commodore 65, Sinclair Pandora, Amiga Hombre ... (design/recall/vaporware-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 103 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 7 | 7 |
| Race condition | 20 | 20 |
| Heisenbug | 52 | 52 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 37.

Source gaps (report only, adopting a source is the owner's call): 43 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/vaporware.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: iLoo**: oddity: MSN UK announced an internet-connected portable toilet for summer festivals in 2003; Microsoft called it a hoax, then confirmed it was real but cancelled.
- **Works on my machine: none**: The famous vaporware answers (Duke Nukem Forever, Half-Life 3, Copland, Phantom, Xanadu) are textbook picks that tech-literate players type sincerely, and most are named in the prompt itself. Nothing else is a joke or insider shibboleth that people bring up to signal.

Contenders:

- Bit Flip: Konix Multisystem: oddity: The Konix Multisystem was to ship with an optional motorised Power Chair that tilted the player in time with the game, but the console was cancelled before release.
- Bit Flip: Atari Mindlink: oddity: The Atari Mindlink was a headband controller that read forehead and eyebrow muscle movements via an infrared sensor; it was cancelled, reportedly partly because testers got headaches.
- Works on my machine: Project Xanadu: Ted Nelson's hypertext project, mocked in Wired's 'The Curse of Xanadu' as the longest-running vaporware, is the field's in-joke. But it is named in the prompt, so many players would type it sincerely.
- Works on my machine: Windows Cairo: Microsoft's mid-1990s object-oriented Windows successor, never shipped as announced, is a deep cut that insiders bring up. Many tech-literate players may still know it as a textbook case.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## vaporware
_Name a piece of vaporware_

Works on my machine:
- [ ] Project Xanadu
- [ ] Copland
- [ ] Phantom
- [ ] Windows Cairo
- [ ] other: 

Bit Flip:
- [ ] iLoo
- [ ] Amiga Walker
- [ ] Microsoft Talisman
- [ ] Konix Multisystem
- [ ] ILoo
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 31 |
| aliases | done | 16 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
