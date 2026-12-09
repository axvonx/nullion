# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: archive, archiver, file format, compression.

## archive-file-format

1 candidates; 1 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Quadruple D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 7z, ace, alz, applelink package, ar, arc, arj, asar, b1, cab, comic book archive, compact pro, cpio, dar, deb, dgca, diskdoubler, ear, freearc, ha, jar, kgb, lbr, lha, lzx, maff, makeself, mar, mpq, packit, pak, pax, pea, phar, qpress, rar, rk, rpa, sfx, shar, shrinkit, spark, squeeze, sqx, stuffit, stuffit x, tar, tar.bz2, tar.gz, tar.xz, uha, ultracompressor, ustar, vimball, war, warc, wim, winmount, xar, xp3, zarchive, zip, zoo, zpaq


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/archive-file-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/archive-file-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)
- Bit Flip 'ARC' was obvious: RE-PINNED BY AN LLM to 'vimball' (the owner vets it)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 35, pass B kept 50 of 1275 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 17/19 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 52/63 (83%); 0 Inbox-only, 11 added to the Inbox; misses: EGG, tar.zst, V7 tar, afio, cpio odc, cpio newc, IPK, Solaris package datastream, Binary II, PMA, SquashFS archive (design/recall/archive-file-format-probe.md) |
| link coverage | PASS | 27/65 answers have an article (27 found now) (42%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 6 | 6 |
| Race condition | 15 | 15 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 13.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/archive-file-format.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## archive-file-format
_Name an archive file format_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 11 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 1 |
| aliases | done | 10 |
| recall | done | 79 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): ZIM, Quadruple D, EGG, Binary II, PMA.
- Folded into an existing answer as an alias (4): tar.zst -> tar.gz, V7 tar -> tar, cpio odc -> cpio, cpio newc -> cpio.
- Rejected to design/inbox-rejected/archive-file-format.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).
