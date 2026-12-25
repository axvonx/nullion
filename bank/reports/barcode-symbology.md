# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: barcode, symbology, 2D code.

## barcode-symbology

57 candidates; 41 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QR Code | 0 | 5 | 13 | 0.80 | npe | counts | off-by-one | — |
| Channel Code ⚠ counts said npe | 0 | 12 | 9 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| PDF417 | 0 | 6 | 1 | 0.60 | npe | judge | npe | — |
| GS1 Composite | 0 | 1 | 3 | 0.55 | race | judge | race | — |
| Code One | 0 | 0 | 3 | 0.40 | heisenbug | judge | heisenbug | — |
| Boxing barcode | 2 | 0 | 3 | 0.40 | heisenbug | judge | heisenbug | — |
| High Capacity Color Barcode | 0 | 4 | 0 | 0.36 | race | judge | race | — |
| Data Matrix | 0 | 1 | 1 | 0.35 | npe | judge | npe | — |
| UPC | 0 | 0 | 1 | 0.20 | off-by-one | judge | off-by-one | — |
| Aztec Code | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| DataGlyph | 0 | 0 | 1 | 0.20 | race | judge | race | — |
| EAN-13 | 0 | 1 | 0 | 0.15 | off-by-one | judge | off-by-one | — |
| Code 128 | 0 | 1 | 0 | 0.15 | off-by-one | judge | off-by-one | — |
| Code 39 | 0 | 1 | 0 | 0.15 | off-by-one | judge | off-by-one | — |
| JAB Code | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| CyberCode | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| POSTNET ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Interleaved 2 of 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MaxiCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Codabar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intelligent Mail barcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GS1 DataBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Code 93 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RM4SCC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSI Plessey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plessey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Han Xin Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pharmacode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Code 11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Industrial 2 of 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Matrix 2 of 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Code 32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PLANET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Australia Post 4-state ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Japan Post ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Royal Mail Mailmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Codablock F ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code 16K ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Code 49 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DotCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grid Matrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Korea Post barcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telepen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultracode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DX film edge barcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cauzin Softstrip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patch Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShotCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PostBar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Facing Identification Mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IATA 2 of 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Logic 2 of 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KarTrak ACI | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Pharmazentralnummer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BC412 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo e-Reader dot code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Channel Code (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:59 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/barcode-symbology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (KarTrak ACI; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/barcode-symbology.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 102, pass B kept 102 of 1780 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | head 11/11 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 55/63 (87%); 0 Inbox-only, 8 added to the Inbox; misses: Trioptic Code, SuperCode, VeriCode, Intacta Code, Deutsche Post Leitcode, Deutsche Post Identcode, CPC Binary, GS1 DataBar Stacked (design/recall/barcode-symbology-probe.md) |
| link coverage | PASS | 37/55 answers have an article (37 found now) (67%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 55 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 7 | 7 |
| Race condition | 19 | 19 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/barcode-symbology.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: KarTrak ACI**: first: The Association of American Railroads mandated KarTrak colour-bar labels on all railcars in 1967, the first large-scale industrial barcode deployment, then abandoned them about a decade later because grime made them unreliable to read.
- **Works on my machine: none**: No candidate is a known in-joke or shibboleth; MaxiCode, Codabar, Code 93, Aztec Code and Pharmacode are textbook or specialist answers that signal nothing.

Contenders:

- Bit Flip: Cauzin Softstrip: oddity: In the mid-1980s BYTE and other magazines printed whole computer programs as Cauzin Softstrip barcodes that readers scanned into their computers with a dedicated reader instead of typing them in.
- Bit Flip: Nintendo e-Reader dot code: oddity: Nintendo's e-Reader for the Game Boy Advance scanned dot-code strips printed on trading cards, and some card sets held complete NES games such as Excitebike.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## barcode-symbology
_Name a barcode type_

Works on my machine:
- [ ] MaxiCode
- [ ] Pharmacode
- [ ] Aztec Code
- [ ] Codabar
- [ ] Code 93
- [ ] other: 

Bit Flip:
- [ ] Cauzin Softstrip
- [ ] Facing Identification Mark
- [ ] DataGlyph
- [ ] Channel Code
- [ ] DX Film Edge
- [ ] KarTrak ACI
- [ ] DX film edge barcode
- [ ] Boxing barcode
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 4 |
| filter | done | 35 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 25 |
| aliases | done | 12 |
| recall | done | 73 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Nintendo e-Reader dot code, Boxing barcode, Trioptic Code, SuperCode, VeriCode, Deutsche Post Leitcode, Deutsche Post Identcode, CPC Binary.
- Folded into an existing answer as an alias (1): GS1 DataBar Stacked -> GS1 DataBar.
- Rejected to design/inbox-rejected/barcode-symbology.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:42 UTC (Sonnet; its 19 unsure to Opus, which answered 18; precision check 7/10, second sample 10/10; flagged (rejected): CCTag (Memory only: a concentric-circle fiducial marker for vision tracking, not a barcode symbology.); reacTIVision fiducial (Memory only: tracking markers for the reacTIVision tangible-interface framework, not a barcode symbology.); Optar (Memory only: Twibright's paper-archiving codec software, not a recognised barcode symbology.))

- Accepted into their suggested tiers as (auto), no source names them (32): Intacta Code, ARTag, AprilTag, ArUco, ArrayTag, BeeTagg, Bokode, Bull's-eye barcode, COOP 2 of 5, CP Code, Chameleon Code, Chinese 2 of 5, ColorCode, Compact Matrix Code, CrontoSign, DataStrip Code, Delta Distance A, EZcode, Flattermarken, HCC2D, Korean 3 of 5, NEC 2 of 5, PM-code, PaperByte, Philips Dot Code, PosiCode, RUNE-Tag, STag, Snowflake Code, TopoTag, VOICEYE, mCode.
- Folded into an existing answer as an alias (6): FrameQR -> QR Code, SQRC -> QR Code, Trioptic Code 39 -> Code 39, iQR Code -> QR Code, tQR -> QR Code, Bull's-eye code -> Bull's-eye barcode.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/barcode-symbology.md: 7.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
