# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: security.

## penetration-testing-tool

16 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Metasploit | 0 | 1 | 12 | 0.80 | npe | counts | off-by-one | — |
| Garak | 0 | 1 | 9 | 0.80 | bitflip | pin | heisenbug | — |
| ZMap | 0 | 1 | 5 | 0.71 | womm | pin | race | — |
| Canvas | 0 | 1 | 4 | 0.68 | heisenbug | judge | heisenbug | — |
| Nessus | 0 | 3 | 2 | 0.59 | npe | judge | npe | — |
| Nikto | 0 | 1 | 1 | 0.52 | npe | judge | npe | — |
| Nmap | 0 | 0 | 9 | 0.40 | off-by-one | judge | off-by-one | — |
| Syzkaller | 0 | 0 | 7 | 0.36 | race | judge | race | — |
| American Fuzzy Lop | 0 | 0 | 3 | 0.24 | leak | judge | leak | — |
| Burp Suite | 0 | 0 | 3 | 0.24 | off-by-one | judge | off-by-one | — |
| Mimikatz | 0 | 0 | 1 | 0.12 | npe | judge | npe | — |
| Core Impact | 0 | 0 | 1 | 0.12 | race | judge | race | — |
| Impacket | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| OneFuzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Immunity Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexpose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## penetration-testing-tool
_Name a penetration testing tool_

Works on my machine:
- [ ] Syzkaller
- [ ] ZMap
- [ ] Impacket
- [ ] American Fuzzy Lop
- [ ] Garak
- [ ] other: 

Bit Flip:
- [ ] Canvas
- [ ] Immunity Debugger
- [ ] Garak
- [ ] ZMap
- [ ] OneFuzz
- [ ] Impacket
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 8 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 15 |
| obvious | done | 21 |
| recall | failed | 58 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/penetration-testing-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Garak; Impacket, ZMap): the owner vets them
- scripts/bank/obvious-draft/penetration-testing-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 10 of 193 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/penetration-testing-tool-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 43/65 answers have a verified link (66%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 7 | 7 |
| Race condition | 25 | 25 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## penetration-testing-tool
_Name a penetration testing tool_

Works on my machine:
- [ ] Syzkaller
- [ ] ZMap
- [ ] Impacket
- [ ] American Fuzzy Lop
- [ ] Garak
- [ ] other: 

Bit Flip:
- [ ] Canvas
- [ ] Immunity Debugger
- [ ] Garak
- [ ] ZMap
- [ ] OneFuzz
- [ ] Impacket
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 8 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 15 |
| obvious | done | 21 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Netcat.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/penetration-testing-tool.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).
