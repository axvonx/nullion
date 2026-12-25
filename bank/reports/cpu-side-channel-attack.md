# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: side-channel, side channel, speculative.

## cpu-side-channel-attack

3 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Spoiler ⚠ no evidence | 0 | 2 | 2 | 0.00 | heisenbug | judge | heisenbug | — |
| cross-thread-rsb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lazy FP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: acoustic cryptanalysis, augury, bounds check bypass, branch history injection, branch privilege injection, branch target injection, branchscope, cacheout, collide+power, electromagnetic attack, evict+reload, evict+time, fallout, flush+flush, flush+reload, gather data sampling, ghostrace, gofetch, hertzbleed, indirect target selection, l1 terminal fault, load value injection, meltdown, meltdownprime, microarchitectural data sampling, netspectre, pacman, phantom, platypus, plundervolt, portsmash, power analysis, prime+abort, prime+probe, processor mmio stale data, register file data sampling, ret2spec, retbleed, ridl, rowhammer, sgaxe, smotherspectre, special register buffer data sampling, spectre, spectre v1, spectre v2, spectre v4, spectre-pht, spectreprime, spectrersb, speculative return stack overflow, swapgs attack, timing attack, tlbleed, training solo, tsx async abort, vmscape, zenbleed, zombieload

## Re-source report

2026-11-30 06:25 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 59 -> 62 (3 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 38): 31 -> 33 playable. Still missed (no source names them; add by hand if they belong): Bernstein's AES cache-timing attack, Prime+Scope, SpectreRewind, Jump Over ASLR, DRAMA.
- Precision on added answers: 3/3 members.
- Sources added to the plan: Category:Side-channel attacks, Category:Transient execution CPU vulnerabilities; scope Main sources written: Side-channel attacks, torvalds/linux/Documentation/admin-guide/hw-vuln, Transient execution CPU vulnerabilities.
- Cost: 7 calls, 27,118 tokens in, 21,654 out; 111 s wall (scope 19s, memory 46s, sources 2s, pipeline 27s, names 12s, precision 5s).

### Added, by tier

- **Race condition** (1): Lazy FP
- **Heisenbug** (2): Spoiler, cross-thread-rsb

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (7): Meltdown-GP, Meltdown-NM, Spectre-BHI, SQUIP, TikTag, Indirector, Transient Scheduler Attacks.
- Folded into an existing answer as an alias (2): Foreshadow-NG (OS) -> L1 Terminal Fault, Foreshadow-NG (VMM) -> L1 Terminal Fault.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 1.
- Left for you in the Inbox: 5.

### 2026-12-01 03:12 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): SLAM (No source line names a CPU side-channel attack called SLAM. The only evidence is a Wikipedia disambiguation page for the word 'Slam', which does not establish a CPU attack, and I cannot confirm one from memory. Race tier is plausible for a specialist-level attack if it exists.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SLAM.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:11 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Spectre-LAM, Software Grand Exposure, SpectreRSB (CVE-2018-15572), Speculative Store Bypass (CVE-2018-3639), LazyFP (CVE-2018-3665), Bounds Check Bypass Store (CVE-2018-3693), MDSUM (CVE-2019-11091), TSX Asynchronous Abort (TAA), Kocher timing attack, Native BHI.
- Folded into an existing answer as an alias (10): Spectre (CVE-2017-5753, variant 1) -> Spectre, Meltdown (CVE-2017-5754) -> Meltdown, Fallout (CVE-2018-12126) -> Fallout, RIDL (CVE-2018-12127) -> RIDL, ZombieLoad (CVE-2018-12130) -> ZombieLoad, L1 Terminal Fault (CVE-2018-3620) -> L1 Terminal Fault, L1 Terminal Fault VMM (CVE-2018-3646) -> L1 Terminal Fault, PortSmash (CVE-2018-5407) -> PortSmash, CVE-2018-9056 -> BranchScope, Spectre variant 1 -> Spectre.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 141.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:52 UTC (Sonnet; its 7 unsure to Opus, which answered 5; precision check 3/4; flagged (stayed in the Inbox): Osvik-Shamir-Tromer attack (Evidence is only the author citation 'Osvik et al'; the attack itself is Prime+Probe/Evict+Time (cache attacks on AES), so this is an author-name alias of existing entries, not the name experts use for it.))

- Accepted into their suggested tiers as (auto), no source names them (3): Dedup Est Machina, Speculative buffer overflows, MDS attacks.
- Folded into an existing answer as an alias (1): Spectre-PHT-CA-OP -> Spectre.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:18 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): AnC, Bernstein's AES cache-timing attack, Branch Shadowing, Cache Template Attacks, CacheBleed, Collide+Probe, Correlation power analysis, DRAMA, Half&Half, Hot Pixels, Jump Over ASLR, Load+Reload, MemJam, Pathfinder, Prime+Scope, Reload+Refresh, SpectreRewind, TagBleed.
- Folded into an existing answer as an alias (2): Spectre (CVE-2017-5715, variant 2) -> Spectre, Spectre variant 2 -> Spectre.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:02 UTC (Sonnet; its 16 unsure to Opus, which answered 14; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): Spectre-STC (Not a known named attack. Only the model's memory names it and no source confirms it. The known variant is Spectre-STL (v4).); AEPIC Leak (Spelling variant of ÆPIC Leak, which is the separate entry for the same attack.))

- Accepted into their suggested tiers as (auto), no source names them (36): ARMageddon, AfterImage, Binoculars, BlindSide, CIPHERLEAKS, Cache Games, CacheZoom, Controlled-channel attack, CopyCat, EntryBleed, FLOP, Frontal attack, Hacky Racers, I See Dead µops, KyberSlash, LadderLeak, Leaky Frontends, Leaky Way, Lord of the Ring(s), Medusa, Nemesis, NetCAT, SLAP, SgxPectre, Spook.js, TDXdown, Take A Way, Template attack, The Spy in the Sandbox, TruSpy, Xlate, iLeakage, Cascade, Flushgeist, Speculative Probing, ÆPIC Leak.
- Folded into an existing answer as an alias (1): High-order differential power analysis -> power analysis.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 23.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:44 UTC (Sonnet; its 4 unsure to Opus, which answered 3; precision check 8/10, second sample 7/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Leaky.page (Leaky.page is the website/PoC for browser Spectre exploit demonstration (Google), not a distinct attack name; the attack is Spectre.); DROWN of TLB (No known attack with this name; DROWN is a TLS attack. Unsure it exists, likely invented.); Percival's hyper-threading cache attack (This is a descriptive label built from the author's name, not a name experts use. The paper is titled 'Cache Missing for Fun and Profit', so this reads as a prose description rather than a named attack.))

- Accepted into their suggested tiers as (auto), no source names them (15): AEPIC Leak, Flush+Prefetch, AMD Prefetch Attacks through Power and Time, CacheQuote, Data Bounce, Double Page Fault attack, DrK, EchoLoad, Post-Barrier Spectre, Prefetch+Prefetch, Prefetch+Reload, Prime+Prune+Probe, Simple Branch Prediction Analysis, Speculative interference attack, SysBumps.
- Folded into an existing answer as an alias (5): Meltdown-BR -> Meltdown, Meltdown-PK -> Meltdown, Meltdown-RW -> Meltdown, Meltdown-US -> Meltdown, Spectre-STL -> Spectre v4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 1.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Spectre v3a.
- Folded into an existing answer as an alias (1): Spectre-BTB -> Spectre v2.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpu-side-channel-attack.md: 3.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
