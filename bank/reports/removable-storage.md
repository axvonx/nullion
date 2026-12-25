# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: disc, disk, floppy.

## removable-storage

63 candidates; 49 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Compact disc | 1 | 130 | 4 | 0.93 | off-by-one | counts | off-by-one | — |
| Blu-ray | 1 | 15 | 2 | 0.93 | off-by-one | counts | npe | — |
| CD-ROM | 24 | 6 | 2 | 0.88 | off-by-one | counts | off-by-one | — |
| DVD | 2 | 6 | 4 | 0.88 | off-by-one | judge | off-by-one | — |
| Floppy disk | 18 | 15 | 0 | 0.60 | npe | counts | off-by-one | — |
| CD-i | 1 | 1 | 0 | 0.23 | npe | judge | npe | — |
| Holographic Versatile Disc | 0 | 2 | 0 | 0.16 | race | judge | race | — |
| CD-R | 1 | 0 | 0 | 0.13 | npe | judge | npe | — |
| Ultra HD Blu-ray | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| CD-RW | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| DVD-RAM | 0 | 1 | 0 | 0.10 | npe | judge | npe | — |
| DVD-Audio | 0 | 1 | 0 | 0.10 | leak | judge | leak | — |
| Video CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Super Audio CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mini CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Photo CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Picture CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Video CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Video Single Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CD+G ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Enhanced CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Double-density compact disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Extended Resolution Compact Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultra Density Optical ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Forward Versatile Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phase-change Dual ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| China Blue High-definition Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stacked Volumetric Optical Disc | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| DVD-R DL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DVD+R DL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HD DVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LaserDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DiscoVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GD-ROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| M-DISC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MD Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hi-MD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Universal Media Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DualDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EcoDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flexplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DataPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Archival Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Professional Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VideoNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Floptical ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperDisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bernoulli Box | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Sony HiFD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PocketZip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple FileWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Video Floppy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MiniDVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VCDHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blu-spec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Density Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Total Hi Def ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HD NVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MovieCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyper CD-ROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enhanced Versatile Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Distribution Media Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Extended Density Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## removable-storage
_Name an optical disc or removable storage format_

Works on my machine:
- [ ] Floptical
- [ ] Bernoulli Box
- [ ] GD-ROM
- [ ] Universal Media Disc
- [ ] other: 

Bit Flip:
- [ ] Stacked Volumetric Optical Disc
- [ ] Video Floppy
- [ ] HD NVD
- [ ] Distribution Media Format
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 19 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 18 |
| aliases | done | 24 |
| recall | failed | 65 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/removable-storage.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Stacked Volumetric Optical Disc; Bernoulli Box): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 62, pass B kept 57 of 509 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | 56/63 real probe answers playable (89%); 7 Inbox-only, 0 added to the Inbox; misses: CD-DA, MD Data2, SyQuest SparQ, Iomega Clik!, Iomega REV, Castlewood Orb, SyQuest SyJet (design/recall/removable-storage-probe.md) |
| link coverage | PASS | 42/82 answers have an article (42 found now) (51%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 82 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 21 | 21 |
| Race condition | 26 | 26 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/removable-storage.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Stacked Volumetric Optical Disc**: A real multilayer 3D optical disc research format that almost nobody would name, and it is verifiable in its published literature.
- **Works on my machine: Bernoulli Box**: Its name comes from the Bernoulli effect, which holds the cartridge's disk on an air cushion, and that physics pun is a story players like to retell.

Contenders:

- Bit Flip: Video Floppy: A real but obscure floppy-based video format that is exotic enough to be a strong rare pick.
- Bit Flip: HD NVD: A real but little-known Chinese-backed high-definition optical disc format that almost no one would type.
- Bit Flip: Distribution Media Format: A real professional optical distribution format that is obscure and verifiable, though less exotic than the top pick.
- Works on my machine: Floptical: A floppy that uses optical servo tracking, a funny hybrid name that makes a good show-off trivia pick but is less of a story than Bernoulli Box.
- Works on my machine: Flexplay: A disc that self-destructs about 48 hours after opening, a famous gimmick that people retell, though it is more a product oddity than a clever name.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## removable-storage
_Name an optical disc or removable storage format_

Works on my machine:
- [ ] Floptical
- [ ] Bernoulli Box
- [ ] GD-ROM
- [ ] Universal Media Disc
- [ ] other: 

Bit Flip:
- [ ] Stacked Volumetric Optical Disc
- [ ] Video Floppy
- [ ] HD NVD
- [ ] Distribution Media Format
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 19 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 18 |
| aliases | done | 24 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 16 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): SyQuest SparQ, Iomega REV, Castlewood Orb, SyQuest SyJet.
- Folded into an existing answer as an alias (1): CD-DA -> Compact disc.
- Rejected to design/inbox-rejected/removable-storage.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:14 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): DVD+R, BD-R, DIVX, Quick Disk.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Nintendo 64DD disk, Caleb UHD144, Disk pack, MIL-CD, PDD, UDO, VMD.
- Folded into an existing answer as an alias (3): BD-R XL -> Blu-ray, BD-RE XL -> Blu-ray, Hi-Vision LaserDisc -> LaserDisc.
- Rejected to design/inbox-rejected/removable-storage.md: 12.
- Left for you in the Inbox: 7 (6 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): MD Data 2, Clik!, ProData.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 0.
- Left for you in the Inbox: 5 (4 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Iomega Clik!, DEC RX01, DEC RX02, DEC RX50, HD DVD-R, HD DVD-RAM, HD DVD-RW, IBM 33FD, IBM 43FD, IBM 53FD.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 4.
- Left for you in the Inbox: 5 (4 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): Famicom Disk System, WORM, Blue Book, CD-i Ready, CDVU+, Capacitance Electronic Disc (CED), Compact Disc Digital Audio (CD-DA), DVD+R DS, DVD-D, DVD-R DS, DVDplus, High Fidelity Pure Audio, Hybrid disc, LV-ROM, Mixed-mode CD, Nintendo optical discs, PMCD, RDX, SD Blu-ray, Television Electronic Disc, Versatile Multilayer Disc, Videodisc.
- Folded into an existing answer as an alias (2): LS-120/LS-240 -> SuperDisk, White Book -> Video CD.
- Rejected to design/inbox-rejected/removable-storage.md: 12.
- Left for you in the Inbox: 16 (15 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:45 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 4/9; flagged (stayed in the Inbox): Holographic Versatile Card (A card-shaped holographic storage proposal (Optware), not a disc; a removable optical medium though. Was never really a disc format; but it is an optical removable medium. Borderline; leaning out as a card, not disc/cartridge disk.); Astron Card (Wikipedia describes it as a storage medium for software, but it is a card format (memory-card-like/Astron card for Sega-related?), not a disc or cartridge disk; uncertain and likely chip/card media, so out.); IVDR (Information Versatile Disk for Removable usage: a portable HDD cartridge standard. Removable cartridge disk per scope, so it fits.); XDCAM (A product series/recording system for professional video that uses Professional Disc (optical) among other media; names a product family, not a medium format. Professional Disc would be the member.); Music Screeners (Wikipedia title appears to be a redirect/misattributed listing; the description (magneto-optical audio medium 1992-2013) is MiniDisc, so this is an alias of MiniDisc, not a distinct name.))

- Accepted into their suggested tiers as (auto), no source names them (4): Famicom Disk System disk, RL01/RL02, Shaped compact disc, Thor-CD.
- Folded into an existing answer as an alias (1): LS-R -> SuperDisk.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 5.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:50 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Holographic Versatile Card, IVDR, Amstrad 3-inch disk, DynaMO, GIGAMO.
- Folded into an existing answer as an alias (1): 5.25-inch magneto-optical disk -> MO disc.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 3.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:01 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): 2-inch floppy disk, China Video Disc, Compact Floppy, Digital Multilayer Disk, Famicom Disk System disk card, Fluorescent Multilayer Disc, GameCube game disc, IBM 1316 disk pack, IBM 2315 cartridge, IBM 2316 disk pack, IBM 3336 disk pack, IBM 3348 data module, IBM 5440, IBM DemiDiskette, Iomega Peerless, LD-ROM, Mini Blu-ray Disc, PlayStation CD, RL02K, SyQuest EZFlyer, SyQuest SQ400, SyQuest, VHD, Wii optical disc, Wii U optical disc, XGD3, CDV, DVD card, High-Definition Versatile Multilayer Disc, IBM 2310 disk cartridge, IBM 2311 disk pack, IBM 2314 disk pack, Personal Video Disc, Removable disk pack.
- Folded into an existing answer as an alias (3): Iomega Zip 100 -> Zip, BD-R / BD-RE -> Blu-ray, Blu-ray 3D -> Blu-ray.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 69.
- Left for you in the Inbox: 4 (2 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): 3-inch floppy disk -> Compact Floppy, Amdisk -> Compact Floppy.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/removable-storage.md: 0.
- Left for you in the Inbox: 2 (0 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
