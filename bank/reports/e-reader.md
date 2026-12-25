# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: e-reader, e-book, ebook, e-ink, e-paper, Kindle, Kobo.

## e-reader

45 candidates; 42 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Kindle ⚠ counts said leak | 0 | 54 | 21 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Kobo | 0 | 7 | 3 | 0.40 | off-by-one | judge | off-by-one | — |
| reMarkable | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Nook ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Kobo Aura ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kobo Glo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Onyx Boox ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rocket eBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SoftBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cybook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iRex iLiad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BeBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alex eReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COOL-ER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EClicto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eSlick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ectaco jetBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EnTourage eDGe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FLEPia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Franklin eBookMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hanlin eReader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iRiver Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Papyrus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Digital Paper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Papyre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Astak EZ Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elonex eBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icarus Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Medion OYO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pandigital Novel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prestigio Nobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gmini MagicBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qumo Libro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Woxter Paperlight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Condor eGriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Reader 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocket eDGe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Discman | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Tolino ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PocketBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Kobo Libra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Koobe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boox Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Kindle (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## e-reader
_Name an e-reader_

Works on my machine:
- [ ] Rocket eBook
- [ ] Sony Reader
- [ ] Cybook
- [ ] SoftBook
- [ ] Tolino
- [ ] BeBook
- [ ] Cool-er
- [ ] other: 

Bit Flip:
- [ ] COOL-ER
- [ ] FLEPia
- [ ] Franklin eBookMan
- [ ] eSlick
- [ ] SoftBook
- [ ] Rocket eBook
- [ ] Cool-er
- [ ] Koobe
- [ ] Medion OYO
- [ ] Astak EZ Reader
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 27 |
| aliases | done | 8 |
| recall | failed | 97 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

16/20 sampled answers are members (80%); 15/20 also have an acceptable tier. Not members: Kobo Touch 2.0 (A specific hardware generation of Kobo Touch, not a separate line; matches Kobo/Kobo Touch alias.), Pocket eDGe (Variant of EnTourage eDGe (already an alias EnTourage Pocket eDGe); duplicate of that entry.), Kindle Touch (A specific Kindle model generation (2011), not a separate named line; matches Kindle.), Kobo Glo HD (A hardware variant of Kobo Glo, a generation-level model rather than a separate line; duplicate of Kobo Glo.).

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Nook GlowLight Plus (Specific model of the Nook GlowLight sub-line; model variant, not a separate answer.), Kindle Scribe Colorsoft (Specific model variant of Kindle Scribe, not a separate line; no source line supports it.).

## Pipeline report

Generated 2026-12-06 07:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/e-reader.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Data Discman; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 55, pass B kept 47 of 1809 harvested lines |
| obvious coverage | PASS | 15/15 obvious answers accepted |
| head recall | PASS | head 24/28 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 71/113 (63%); 42 Inbox-only, 0 added to the Inbox; misses: Kobo Sage, Kobo Elipsa, Kobo Nia, PocketBook Touch, Tolino Shine, Tolino Vision, Tolino Epos, Boox Note, Boox Leaf, Boox Page, Boox Poke, Boox Nova ... (design/recall/e-reader-probe.md) |
| link coverage | PASS | 27/62 answers have an article (27 found now) (44%); score.py looks up the rest itself |
| precision | PASS | first sample 80%: 4 flagged moved to the Inbox (Kobo Touch 2.0, Pocket eDGe, Kindle Touch, Kobo Glo HD); 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 9 | 9 |
| Race condition | 11 | 11 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 45.

Source gaps (report only, adopting a source is the owner's call): 64 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/e-reader.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Data Discman**: first: Sony launched the Data Discman in Japan in 1990 as a handheld player for 8 cm CD-ROM 'Electronic Book' discs, making it one of the first dedicated electronic-book readers.
- **Works on my machine: none**: Rocket eBook and Sony Reader are the obvious historical answers, and Cybook, SoftBook, Tolino, BeBook and Cool-er are only obscure or mid-depth names with no in-joke or shibboleth reputation, so none passes all three tests.

Contenders:

- Bit Flip: iRex iLiad: first: The iLiad was released in 2006 by iRex Technologies, a Philips spin-off, and was among the first E Ink readers with a Wacom stylus for writing on the page, a forerunner of reMarkable-style notetakers.
- Bit Flip: Rocket eBook: first: NuvoMedia released the Rocket eBook in 1998, backed by Barnes & Noble and Bertelsmann, as one of the first commercial dedicated e-book readers; Gemstar bought NuvoMedia in 2000.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## e-reader
_Name an e-reader_

Works on my machine:
- [ ] Rocket eBook
- [ ] Sony Reader
- [ ] Cybook
- [ ] SoftBook
- [ ] Tolino
- [ ] BeBook
- [ ] Cool-er
- [ ] other: 

Bit Flip:
- [ ] COOL-ER
- [ ] FLEPia
- [ ] Franklin eBookMan
- [ ] eSlick
- [ ] SoftBook
- [ ] Rocket eBook
- [ ] Cool-er
- [ ] Koobe
- [ ] Medion OYO
- [ ] Astak EZ Reader
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 27 |
| aliases | done | 8 |
| recall | done | 20 |
| links | done | 0 |
| precision | done | 19 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Boox Tab (Boox Tab is a line of Android E Ink tablets, general-purpose tablets rather than dedicated readers or notetakers, and the spec's Boox lines are Note, Leaf and Page. Unsure it counts, so false.))

- Accepted into their suggested tiers as (auto), no source names them (28): Kobo Sage, Kobo Elipsa, Kobo Nia, PocketBook Touch, Tolino Shine, Tolino Vision, Tolino Epos, Boox Note, Boox Leaf, Boox Page, Boox Poke, Boox Nova, Boox Palma, Boox Max, Likebook, Inkbook, Supernote, Fujitsu Quaderno, Huawei MatePad Paper, Lenovo Smart Paper, Mobiscribe, Gemstar eBook, Sony Librié, Everybook, Plastic Logic Que, Txtr Beagle, Hanvon WISEreader, Pocket eDGe.
- Folded into an existing answer as an alias (9): reMarkable Paper Pro Move -> reMarkable, Kindle Kids -> Kindle, Kindle Paperwhite Signature Edition -> Kindle Paperwhite, Kindle Paperwhite Kids -> Kindle Paperwhite, Kobo Aura Edition 2 -> Kobo, Tolino Page -> Tolino, Kobo Touch 2.0 -> Kobo, Kindle Touch -> Kindle, Kobo Glo HD -> Kobo.
- Rejected to design/inbox-rejected/e-reader.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:51 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): Bigme, iRex DR1000, Skiff Reader, Aluratek Libre, Bambook, BenQ nReader, Energy Sistem eReader, Infibeam Pi, Kogan eReader, Kyobo SAM, Kyobo eReader, Meebook, Panasonic Sigma Book, Panasonic Words Gear, Penstar eNote, PineNote, RIDIPAPER, Tagus, The Open Book, TrekStor Pyrus, Vivlio, Viwoods AiPaper, Xiaomi Mi Reader, Moaan, Xteink X4, bq Cervantes, crema, eBookwise, goReader, hiebook, iFlytek AINote, iReader, mooInk.
- Folded into an existing answer as an alias (6): Boox Tab -> Onyx Boox, Boox Tab X -> Onyx Boox, Boox Note Air -> Boox Note, Kobo Elipsa 2E -> Kobo, Bigme inkNote -> Bigme, Moaan InkPalm -> Moaan.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/e-reader.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
