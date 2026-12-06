# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: streaming, set-top box, TV box, media player, Android TV, Google TV.

## streaming-device

27 candidates; 23 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Amazon Fire TV | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Chromecast | 0 | 1 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| Roku | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Apple TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Nvidia Shield TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Boxee Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nexus Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexus Q | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Amkette EvoTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP MediaSmart Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hauppauge MediaMVP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netgear Digital Entertainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vero 4K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WeTek Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minix Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mecool KII Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexbox A95X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X96 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| H96 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tronsmart Vega S95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beelink GT-King ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ugoos AM6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phicomm N1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hwacom AmazeTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreambox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tanix TX3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xiaomi Mi Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 80 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 08:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 11/14 well-known probe answers playable (79%, bar 80% for claude-sonnet-5-5); all depths 20/64 (31%); 44 Inbox-only, 0 added to the Inbox; misses: Roku Express, Roku Premiere, Mi TV Stick, Onn Streaming Stick, Matricom G-Stick, TiVo Stream 4K, Roku Netflix Player, Onn **

Needs a human look:
- scripts/bank/plans/streaming-device.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Nexus Q; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 27, pass B kept 27 of 545 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | FAIL | head 11/14 well-known probe answers playable (79%, bar 80% for claude-sonnet-5-5); all depths 20/64 (31%); 44 Inbox-only, 0 added to the Inbox; misses: Roku Express, Roku Premiere, Mi TV Stick, Onn Streaming Stick, Matricom G-Stick, TiVo Stream 4K, Roku Netflix Player, Onn Google TV Box, Razer Forge TV, Nokia Streaming Box 8000, Sony NSZ-GS7, Vizio Co-Star ... (design/recall/streaming-device-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 32 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 2 | 2 |
| Race condition | 9 | 9 |
| Heisenbug | 12 | 12 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 44.

Source gaps (report only, adopting a source is the owner's call): 44 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/streaming-device.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Nexus Q**: cautionary: Google unveiled the $299 spherical Nexus Q at I/O 2012, then shelved it before retail launch and gave it free to I/O attendees and preorder customers.
- **Works on my machine: none**: No candidate is typed on purpose as a show-off move with a nameable in-joke reputation. Roku, Apple TV, Chromecast and Fire TV are sincere answers, and the rest are either obscure or merely remembered.

Contenders:

- Bit Flip: Nexus Player: first: The Asus-built Nexus Player, released in November 2014, was the first device to ship with Android TV.
- Bit Flip: Boxee Box: oddity: D-Link's Boxee Box was shaped like a cube that looks half-sunk into the surface it sits on, and Boxee was bought by Samsung in 2013.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 4 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
