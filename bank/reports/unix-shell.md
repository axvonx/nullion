# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: shell.

## unix-shell

41 candidates; 24 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| bash | 7 | 3 | 18 | 0.94 | off-by-one | counts | off-by-one | — |
| es | 0 | 4 | 5 | 0.80 | womm | pin | leak | — |
| ion | 0 | 9 | 4 | 0.80 | heisenbug | judge | heisenbug | — |
| rc | 3 | 4 | 1 | 0.77 | womm | pin | npe | — |
| Oils | 0 | 1 | 2 | 0.45 | race | judge | race | — |
| ash | 1 | 1 | 0 | 0.37 | npe | judge | npe | — |
| posh | 0 | 3 | 0 | 0.34 | race | judge | race | — |
| zsh | 0 | 0 | 2 | 0.27 | off-by-one | judge | off-by-one | — |
| mksh | 0 | 0 | 2 | 0.27 | race | judge | race | — |
| murex | 0 | 2 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| dash | 0 | 0 | 1 | 0.17 | npe | judge | npe | — |
| ksh93 | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| yash | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| rush | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| brush | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| fish ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| csh ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| tcsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pdksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| elvish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nushell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xonsh | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| scsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| loksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| heirloom-sh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hotwire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| v7sh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| schemesh | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| klish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lshell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| psh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ibsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| etsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mpibash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mrsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fizsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | failed | 17 |
| precision | pending |  |
| report | pending |  |

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 28 |
| report | pending |  |

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 0 |
| report | pending |  |

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 0 |
| report | pending |  |

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 17 |
| report | pending |  |

## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 18 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 16:34 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/unix-shell.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (schemesh; rc, es, xonsh): the owner vets them
- scripts/bank/obvious-draft/unix-shell.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 41, pass B kept 32 of 578 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | PASS | 30/34 real probe answers playable (88%); 0 Inbox-only, 4 added to the Inbox; misses: ksh88, Thompson shell, Mashey shell, Hilbish (design/recall/unix-shell-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 22/46 answers have a verified link (48%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 41 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 3 | 3 |
| Race condition | 7 | 7 |
| Heisenbug | 16 | 16 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## unix-shell
_Name a Unix shell_

Works on my machine:
- [ ] rc
- [ ] es
- [ ] elvish
- [ ] xonsh
- [ ] oksh
- [ ] other: 

Bit Flip:
- [ ] v7sh
- [ ] scsh
- [ ] schemesh
- [ ] Heirloom sh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 681 |
| harvest | done | 131 |
| filter | done | 74 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 13 |
| obvious | done | 36 |
| recall | done | 65 |
| dupes | done | 0 |
| links | done | 79 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): psh, ksh88, Thompson shell, Mashey shell, Hilbish.
- Folded into an existing answer as an alias (1): busybox ash -> ash.
- Rejected to design/inbox-rejected/unix-shell.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Closh, Eshell, Ergonomica, Marcel, Nash, Smoosh, dgsh, toysh, Gash.
- Folded into an existing answer as an alias (1): PWB shell -> Mashey shell.
- Rejected to design/inbox-rejected/unix-shell.md: 5.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): NGS, Shill, Plash, Oh, Crush.
- Folded into an existing answer as an alias (1): v6shell -> Thompson shell.
- Rejected to design/inbox-rejected/unix-shell.md: 9.
- Left for you in the Inbox: 22 (18 unsure, 4 titles to name, 0 clash with a tiered name).

### 2026-12-18 03:04 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): klish, ibsh, execline, NYoSh, Zrc, cash, daudin, Mash, Dancer's Shell, Janet Shell, Shok, Shell++, shed, Neugram.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-shell.md: 4.
- Left for you in the Inbox: 4 (0 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:07 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Inferno shell, dtksh, rash.
- Folded into an existing answer as an alias (2): jsh -> sh, ksh93u+m -> ksh93.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-shell.md: 0.
- Left for you in the Inbox: 4 (0 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:43 UTC (Sonnet; its 14 unsure to Opus, which answered 12; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Inferno sh, SHCL, Zoidberg, Cicada, ksh2020, ksh86, lash, tksh, wksh, xs, Qshell.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-shell.md: 13.
- Left for you in the Inbox: 10 (2 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): YSH (Oil shell) -> ysh, dgsh (Directed Graph Shell) -> dgsh, KornShell 93 (ksh93) -> ksh93, KornShell (ksh) -> ksh.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-shell.md: 0.
- Left for you in the Inbox: 6 (2 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
