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
