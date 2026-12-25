# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: encoding.

## column-encoding-scheme

15 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| run-length encoding | 4 | 165 | 113 | 1.00 | off-by-one | counts | off-by-one | — |
| dictionary encoding | 0 | 14 | 28 | 0.80 | npe | counts | off-by-one | — |
| delta encoding | 0 | 56 | 24 | 0.80 | npe | counts | off-by-one | — |
| ALP ⚠ counts said npe | 1 | 3 | 12 | 0.72 | race | judge (override) | race | — |
| bit packing | 3 | 1 | 9 | 0.59 | off-by-one | judge | off-by-one | — |
| Gorilla | 0 | 0 | 3 | 0.17 | womm | pin | npe | — |
| Pco | 0 | 0 | 3 | 0.17 | race | judge | race | — |
| FPC | 0 | 0 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| FSST | 0 | 0 | 1 | 0.09 | womm | pin | leak | — |
| Patas | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| patched frame of reference ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| double delta encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| T64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FFOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pseudodecimal encoding | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ALP (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## column-encoding-scheme
_Name a column encoding scheme_

Works on my machine:
- [ ] FSST
- [ ] Gorilla
- [ ] ALP
- [ ] patched frame of reference
- [ ] delta encoding
- [ ] run-length encoding
- [ ] other: 

Bit Flip:
- [ ] Patas
- [ ] FPC
- [ ] T64
- [ ] pseudodecimal encoding
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 12 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 9 |
| obvious | done | 13 |
| recall | failed | 135 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 10/20 also have an acceptable tier. Not members: Chimp128 (A version variant of Chimp, which is already in the bank. Chimp128 is the 128-value-window variant from the same VLDB 2022 paper.), ORC RLE v1 (Version variant of the ORC RLE family, duplicating the kept ORC RLE v2 entry. Treated as a version variant under the membership rule.).

## Pipeline report

Generated 2026-11-30 22:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/column-encoding-scheme.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (pseudodecimal encoding; Gorilla, FSST): the owner vets them
- scripts/bank/obvious-draft/column-encoding-scheme.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 17 of 1500 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 48/48 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/column-encoding-scheme-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 12/51 answers have a verified link (24%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 10/20 with acceptable tier |
| answer count | PASS | 51 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 44 | 44 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## column-encoding-scheme
_Name a column encoding scheme_

Works on my machine:
- [ ] FSST
- [ ] Gorilla
- [ ] ALP
- [ ] patched frame of reference
- [ ] delta encoding
- [ ] run-length encoding
- [ ] other: 

Bit Flip:
- [ ] Patas
- [ ] FPC
- [ ] T64
- [ ] pseudodecimal encoding
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 12 |
| filter | done | 72 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 9 |
| aliases | done | 13 |
| recall | done | 7 |
| links | done | 24 |
| precision | done | 30 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Plain (Plain is Parquet's no-op baseline encoding (values stored back to back); it is listed on the Parquet encodings page, but it is effectively a config/enum value (ENCODING_PLAIN) rather than a scheme that saves space or speeds scans. The Wikipedia article is a namesake. Tier 'Null pointer exception' (npe) would be too common for a deep-in-spec term anyway; if kept it would be leak-level.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 5.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Plain, AZ64, Direct, MOSTLY16, MOSTLY32, MOSTLY8, Short Repeat.
- Folded into an existing answer as an alias (2): Byte dictionary -> dictionary encoding, Run Length Encoding / Bit-Packing Hybrid -> run-length encoding.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:24 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Huffman coding.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:14 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 7/10, second sample 0/1; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Block dictionary (Generic description of block-level dictionary encoding, which is a variant of dictionary encoding rather than a distinct widely named scheme. Not confirmed as its own name.); Compressed delta range (Not a recognised scheme name; looks like a made-up or garbled description of delta/range encoding.); Delta value encoding (Variant or description of delta encoding, not a separate named scheme; an alias of delta encoding.); Compressed common delta (No source line; from model memory only. Not a recognized named encoding scheme (looks like a made-up or garbled description of delta encoding). Tier 'Race condition' is also not a valid tier.))

- Accepted into their suggested tiers as (auto), no source names them (7): BtrBlocks, DICT_FSST, Elias gamma coding, Bit-vector encoding, Constant encoding, Null suppression, Partitioned Elias-Fano.
- Folded into an existing answer as an alias (5): Arrow dictionary array -> dictionary encoding, RLE_DICTIONARY -> dictionary encoding, TurboPFor -> patched frame of reference, Global dictionary -> dictionary encoding, Order-preserving dictionary -> dictionary encoding.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:04 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 0/4; flagged (stayed in the Inbox): Compressed common delta (No source; I don't know this as a named column encoding. Looks like an invented or descriptive phrase.); Compressed delta range (No source; not a known named scheme, a generic description. Its alias 'delta range compression' is likewise unattested.); Block dictionary (No source line; not a recognised distinct scheme name, likely a descriptive variant of dictionary encoding (alias). Not certain it exists as a named kind.); Delta value encoding (No source; a generic description or variant of delta encoding, which is already an entry (alias, not a new entry).))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:58 UTC (Sonnet; its 25 unsure to Opus, which answered 25; precision check 5/10, second sample 8/10; below 90%: every accepted line reviewed (15 more, 4 more flagged); flagged (stayed in the Inbox): Block dictionary (No source; a generic description of a dictionary variant, not a distinct named scheme. Covered by dictionary encoding.); Hu-Tucker coding (An optimal alphabetic binary tree coding algorithm, not a column encoding scheme in column stores; no source line.); DELTAVAL (Not a recognized scheme name from memory; looks like a generic description (delta value encoding) or an alias of delta encoding.); ndzip (ndzip is a compressor for floating-point grid data (HPC), closer to a codec than a column encoding; not a column-store scheme.); Exponential-Golomb coding (Wikipedia article exists, but it is a general entropy/universal integer code for video codecs, not a column encoding scheme named in columnar stores. It is not in the scope's examples (Rice coding is, as a heisenbug), so it is out of scope.); ALM (Antoshenkov-Lomet-Murray is a bitmap/Boolean compression scheme (from Oracle/Microsoft work), not clearly a column encoding; the only evidence is a model's memory and a Wikipedia disambiguation page, so existence is not shown.); Fibonacci coding (Fibonacci coding is a general universal integer code, listed under lossless compression in Wikipedia; there is no evidence a column store uses it as a column encoding, and it is not among the integer byte codes in scope.); GCDDELTA (No source; unsure it exists as a named scheme, likely an enum symbol.); BLOCKDICT_COMP (No source; unsure it exists as a named scheme, looks like a config/enum-style symbol.); DELTA32K (No source; looks like a codec/config symbol, not a known named scheme.); RLBE (No verifiable source; unsure it exists as a named scheme, likely a variant of RLE.))

- Accepted into their suggested tiers as (auto), no source names them (24): BUFF, ByteSlice, COMMONDELTA_COMP, DELTARANGE_COMP, DateTimeParts, Elias delta coding, Golomb coding, Mainly constant encoding, OnPair, PDICT, QMX, SimplePFOR, TS_2DIFF, VSEncoding, Byte shuffle, fpzip, Zigzag encoding, FrequencyPartitionEncoding, Mostly n, SentinelEncoding, SparseBoolEncoding, SubIntSplitEncoding, Varint encoding, decimal-byte-parts.
- Folded into an existing answer as an alias (5): BlockBitPackingEncoding -> bit packing, DeltaBlockEncoding -> delta encoding, FixedBitWidthEncoding -> bit packing, SharedDictionaryEncoding -> dictionary encoding, SimdForBitpackEncoding -> frame of reference.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 11.
- Left for you in the Inbox: 14 (14 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Compressed common delta -> COMMONDELTA_COMP, Compressed delta range -> DELTARANGE_COMP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/column-encoding-scheme.md: 11.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
