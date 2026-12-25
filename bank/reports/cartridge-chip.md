# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cartridge, mapper, NES, Famicom, Game Boy, SNES, Super Nintendo, Mega Drive, Genesis.

## cartridge-chip

38 candidates; 36 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Super FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| SA-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| S-DD1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SPC7110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OBC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DSP-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| DSP-2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DSP-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DSP-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cx4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ST010 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ST018 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| AxROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CNROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MMC1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MMC2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MMC3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| MMC4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MMC5 | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| MMC6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UxROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GxROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VRC1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VRC2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VRC3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VRC4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VRC5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VRC6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| VRC7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bandai FCG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Namco 109 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Namco 163 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sunsoft FME-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunsoft 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunsoft 5B ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GTROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cartridge-chip.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (ST018; MMC5): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/cartridge-chip.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 40, pass B kept 38 of 970 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 7/8 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 37/57 (65%); 0 Inbox-only, 20 added to the Inbox; misses: BNROM, Taito TC0190, Taito X1-005, Bandai LZ93D50, Irem G-101, Irem H-3001, Camerica BF9093, MBC5, MBC2, MBC7, HuC-1, HuC-3 ... (design/recall/cartridge-chip-probe.md) |
| link coverage | WARN | 1/40 answers have an article (1 found now) (2%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 40 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 5 | 5 |
| Race condition | 13 | 13 |
| Heisenbug | 9 | 9 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 20.

Source gaps (report only, adopting a source is the owner's call): 20 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/cartridge-chip.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ST018**: oddity: A 32-bit ARM processor inside a SNES cartridge, used only in Hayazashi Nidan Morita Shogi 2 to compute shogi moves.
- **Works on my machine: MMC5** (insider): NES fans bring it up as the legendary 'most powerful NES mapper' (extra sound channels, ExRAM, split screen, used in Castlevania III), a deep cut over the obvious MMC3.

Contenders:

- Bit Flip: MMC2: oddity: MMC2 was used only in Punch-Out!! (including Mike Tyson's Punch-Out!!), where tile-triggered CHR latches switch graphics mid-frame to draw the oversized boxers.
- Bit Flip: VRC7: oddity: VRC7 contains a cut-down Yamaha OPLL FM synthesizer, and Lagrange Point is the only game that uses its FM audio.
- Works on my machine: SPC7110: Epson's decompression and data-ROM chip, known to emulation folk for its long wait for a full dump and emulation, but only specialists would type it to show off.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cartridge-chip
_Name a cartridge enhancement chip or mapper_

Works on my machine:
- [ ] MMC5
- [ ] SPC7110
- [ ] Cx4
- [ ] S-DD1
- [ ] other: 

Bit Flip:
- [ ] ST018
- [ ] GTROM
- [ ] VRC3
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 47 |
| harvest | done | 1 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 32 |
| aliases | done | 7 |
| recall | done | 62 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Sega mapper (Generic description rather than a named chip; the scope mentions the Sega mapper for Super Street Fighter II only as a sub-kind description, not an entry name (it is also known as SSF2 mapper). A bare label like this is not a name experts use for a specific kind.))

- Accepted into their suggested tiers as (auto), no source names them (17): BNROM, Taito TC0190, Taito X1-005, Bandai LZ93D50, Irem G-101, Irem H-3001, Camerica BF9093, MBC5, MBC2, MBC7, HuC-1, HuC-3, MMM01, MBC6, TAMA5, SVP, DPC.
- Folded into an existing answer as an alias (1): MBC30 -> MBC3.
- Rejected to design/inbox-rejected/cartridge-chip.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:44 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): Sega mapper, Realtec mapper, 3F, ASCII16, ASCII8, Action 53, Atari 7800 SuperGame, CBS RAM Plus, CDFJ, Camerica BF9097, Codemasters mapper, ColecoVision MegaCart, Color Dreams, Cross Blaim mapper, E0, E7, F4, F6, F8, FE, FK23C, Hitek, J.Y. Company ASIC, Jaleco SS88006, Janggun mapper, Kaiser KS202, MAC-GBD, MAD-1, MSU-1, MX15001, NEO-CMC, NEO-PVC, NEO-SMA, NEO-ZMC, NINA-001, NINA-003, Namco 108, Namco 175, Namco 340, PRO-CT0, Rainbow, SSF2 mapper, Sachen 8259, Sachen MMC1, Sachen MMC2, Sega 315-5208, Sega 315-5235, Street Fighter II mapper, Superchip, Taito X1-017, Tengen RAMBO-1, Wisdom Tree mapper, HES NTD-8, Jaleco JF-13, M161, NES-EVENT.
- Folded into an existing answer as an alias (23): DPC+ -> DPC, UNROM 512 -> UxROM, FxROM -> MMC4, MxROM -> GxROM, PxROM -> MMC2, Sunsoft 5A -> Sunsoft FME-7, TQROM -> MMC3, VRC2a -> VRC2, VRC2b -> VRC2, VRC4a -> VRC4, VRC4b -> VRC4, VRC4c -> VRC4, VRC4d -> VRC4, VRC4e -> VRC4, VRC6a -> VRC6, VRC6b -> VRC6, FA -> CBS RAM Plus, NEO-ZMC2 -> NEO-ZMC, Sega 315-5709 -> SSF2 mapper, DxROM -> Namco 108, NINA-03/NINA-06 -> NINA-003, Namco 118 -> Namco 108, RAMBO-1 -> Tengen RAMBO-1.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): ExROM -> MMC5.
- Rejected to design/inbox-rejected/cartridge-chip.md: 6.
- Left for you in the Inbox: 1 (0 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
