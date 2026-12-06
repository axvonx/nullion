# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: resolution, display, graphics, video mode.

## display-resolution

65 candidates; 42 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 720p | 5 | 42 | 217 | 1.00 | off-by-one | counts | off-by-one | — |
| 4K | 2 | 92 | 329 | 0.92 | off-by-one | counts | off-by-one | — |
| HD+ ⚠ counts said npe | 1 | 75 | 168 | 0.88 | race | judge (override) | race | — |
| VGA | 27 | 16 | 36 | 0.78 | npe | counts | off-by-one | — |
| 8K | 0 | 39 | 97 | 0.75 | npe | counts | leak | — |
| 1080p | 0 | 28 | 116 | 0.73 | npe | counts | off-by-one | — |
| 5K | 0 | 1 | 61 | 0.40 | leak | counts | race | — |
| 16K | 0 | 3 | 17 | 0.37 | leak | counts | race | — |
| SVGA | 9 | 1 | 1 | 0.33 | npe | judge | npe | — |
| 3K | 0 | 0 | 26 | 0.26 | race | counts | race | — |
| CGA | 0 | 1 | 8 | 0.25 | leak | judge | leak | — |
| EGA | 2 | 0 | 3 | 0.23 | race | judge | race | — |
| 480p | 0 | 0 | 18 | 0.23 | race | counts | leak | — |
| UXGA | 3 | 1 | 0 | 0.23 | race | judge | race | — |
| QVGA | 0 | 7 | 0 | 0.22 | leak | judge | leak | — |
| Mode X | 4 | 0 | 0 | 0.18 | bitflip | pin | heisenbug | — |
| SXGA | 0 | 3 | 0 | 0.15 | leak | judge | leak | — |
| SXGA+ | 0 | 3 | 0 | 0.15 | race | judge | race | — |
| QHD+ | 0 | 0 | 5 | 0.14 | race | judge | race | — |
| 1440p | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| 576p | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| MCGA | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| HVGA | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| XGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WUXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 1080i ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 480i ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hercules ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 576i ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WSXGA+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WXGA+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XGA+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WSVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCI 4K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCI 2K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WSXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WQXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WQXGA+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WQUXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QSXGA+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WQSXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QWXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FWXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TXGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 8514/A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extended Video Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QQVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HQVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WQVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FWVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuadVGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UWFHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UWQHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DFHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DQHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DUHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mode 13h | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Tandy Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plantronics Colorplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): HD+ (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## display-resolution
_Name a display resolution_

Works on my machine:
- [ ] Hercules
- [ ] WQXGA
- [ ] QVGA
- [ ] WUXGA
- [ ] QHD+
- [ ] other: 

Bit Flip:
- [ ] Mode X
- [ ] IBM 8514/A
- [ ] HQVGA
- [ ] Plantronics Colorplus
- [ ] WQUXGA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 16 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 36 |
| aliases | done | 12 |
| recall | failed | 71 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 00:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 39/49 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 52/67 (78%); 14 Inbox-only, 1 added to the Inbox; misses: PGC, Hercules InColor, Super EGA, nHD, HXGA, HSXGA, HUXGA, WHXGA, WHSXGA, WHUXGA, 360p, 240p ... (design/recall/display-re**

Needs a human look:
- scripts/bank/plans/display-resolution.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Mode X; Mode 13h): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 68, pass B kept 64 of 1392 harvested lines |
| obvious coverage | PASS | 21/21 obvious answers accepted |
| head recall | FAIL | head 39/49 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 52/67 (78%); 14 Inbox-only, 1 added to the Inbox; misses: PGC, Hercules InColor, Super EGA, nHD, HXGA, HSXGA, HUXGA, WHXGA, WHSXGA, WHUXGA, 360p, 240p ... (design/recall/display-resolution-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 66 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | graphics-card: 10/66 (15%) already score there, e.g. vga, svga, xga, cga, ega |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 9 | 9 |
| Race condition | 20 | 20 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/display-resolution.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Mode X**: other: Michael Abrash named and popularised Mode X, an undocumented VGA mode with square pixels and page flipping, in his 1991 Dr. Dobb's Journal articles.
- **Works on my machine: Mode 13h** (insider): The BIOS 320x200x256 VGA mode behind DOOM-era DOS games and every demoscene tutorial; retro gamedevs type it to show they have poked the VGA directly with INT 10h, not just used the standards.

Contenders:

- Bit Flip: Hercules: first: Van Suwannukul created the Hercules Graphics Card in 1982 so that he could display Thai script on an IBM PC while writing his thesis, and it became the de facto monochrome graphics standard.
- Bit Flip: IBM 8514/A: first: IBM released the 8514/A in 1987, one of the first fixed-function 2D graphics accelerators for the PC, and its 1024x768 interlaced mode came before XGA.
- Works on my machine: Hercules: The 1982 monochrome 720x348 card that beat CGA for text and Lotus 1-2-3, loved by retro-PC fans, but many tech-literate players would type it sincerely, so it likely fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## display-resolution
_Name a display resolution_

Works on my machine:
- [ ] Hercules
- [ ] WQXGA
- [ ] QVGA
- [ ] WUXGA
- [ ] QHD+
- [ ] other: 

Bit Flip:
- [ ] Mode X
- [ ] IBM 8514/A
- [ ] HQVGA
- [ ] Plantronics Colorplus
- [ ] WQUXGA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 16 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 36 |
| aliases | done | 12 |
| recall | failed | 16 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
