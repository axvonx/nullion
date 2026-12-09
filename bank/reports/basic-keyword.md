# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: BASIC.

## basic-keyword

77 candidates; 30 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| DATA | 63 | 278 | 5424 | 1.00 | off-by-one | counts | npe | — |
| NEW | 44 | 147 | 4011 | 1.00 | off-by-one | counts | npe | — |
| SCALE ⚠ counts said npe | 6 | 53 | 1871 | 0.87 | race | judge (override) | race | — |
| DO | 41 | 23 | 1285 | 0.86 | npe | counts | npe | — |
| INPUT | 12 | 24 | 1759 | 0.82 | npe | counts | npe | — |
| READ | 46 | 19 | 289 | 0.77 | npe | counts | npe | — |
| FILTER ⚠ counts said npe | 4 | 42 | 544 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| NORMAL ⚠ counts said npe | 15 | 19 | 485 | 0.74 | race | judge (override) | race | — |
| CALL | 48 | 4 | 1842 | 0.73 | npe | counts | npe | — |
| MONITOR ⚠ counts said npe | 5 | 31 | 344 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| IF | 82 | 4 | 1329 | 0.71 | npe | counts | off-by-one | — |
| COLLECT ⚠ counts said npe | 4 | 15 | 1081 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| PLAY | 5 | 16 | 742 | 0.70 | npe | counts | leak | — |
| COLOR ⚠ counts said npe | 6 | 24 | 262 | 0.69 | race | judge (override) | race | — |
| GET | 37 | 7 | 363 | 0.68 | npe | counts | npe | — |
| THEN | 31 | 2 | 2984 | 0.68 | npe | counts | off-by-one | — |
| WHILE ⚠ counts said npe | 20 | 2 | 3783 | 0.67 | race | judge (override) | race | — |
| LOOP | 5 | 17 | 327 | 0.66 | npe | counts | npe | — |
| SOUND | 4 | 18 | 279 | 0.65 | npe | counts | leak | — |
| TRACE ⚠ counts said npe | 12 | 7 | 314 | 0.62 | race | judge (override) | race | — |
| WINDOW ⚠ counts said npe | 3 | 13 | 179 | 0.59 | race | judge (override) | race | — |
| INVERSE ⚠ counts said npe | 1 | 14 | 322 | 0.59 | race | judge (override) | race | — |
| STORE ⚠ counts said npe | 13 | 4 | 339 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| BOX | 1 | 10 | 336 | 0.56 | leak | counts | race | — |
| DRAW | 0 | 14 | 271 | 0.54 | leak | counts | leak | — |
| HOME | 2 | 13 | 79 | 0.53 | leak | counts | race | — |
| PRINT ⚠ counts said leak | 4 | 7 | 48 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| SCRATCH | 2 | 4 | 116 | 0.45 | leak | counts | race | — |
| STOP | 3 | 2 | 119 | 0.41 | leak | counts | npe | — |
| RESTORE | 0 | 4 | 111 | 0.39 | leak | counts | leak | — |
| RECALL ⚠ counts said leak | 0 | 2 | 190 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| ELSE | 10 | 1 | 20 | 0.34 | leak | counts | npe | — |
| UNTIL | 6 | 0 | 129 | 0.34 | leak | counts | race | — |
| CIRCLE | 0 | 3 | 55 | 0.33 | leak | counts | leak | — |
| FLASH | 4 | 1 | 38 | 0.33 | leak | counts | race | — |
| WAIT | 10 | 0 | 66 | 0.33 | leak | counts | leak | — |
| ENVELOPE | 0 | 4 | 21 | 0.31 | bitflip | pin | race | — |
| JOY | 1 | 2 | 17 | 0.29 | race | counts | heisenbug | — |
| EXIT | 8 | 0 | 29 | 0.28 | race | counts | leak | — |
| HEADER | 11 | 0 | 21 | 0.28 | race | counts | race | — |
| VOL | 0 | 5 | 6 | 0.27 | race | judge | race | — |
| TAB | 14 | 1 | 1 | 0.24 | race | counts | race | — |
| PAINT | 0 | 1 | 29 | 0.23 | race | counts | race | — |
| DIRECTORY | 9 | 0 | 7 | 0.22 | leak | judge | leak | — |
| BACKUP | 0 | 1 | 11 | 0.19 | heisenbug | counts | heisenbug | — |
| PDL | 0 | 1 | 8 | 0.18 | heisenbug | judge | heisenbug | — |
| RESUME ⚠ counts said heisenbug | 2 | 0 | 10 | 0.17 | leak | judge (override) | leak | — |
| TEMPO | 0 | 1 | 7 | 0.17 | heisenbug | judge | heisenbug | — |
| POP | 1 | 0 | 12 | 0.16 | heisenbug | counts | heisenbug | — |
| VAL | 3 | 0 | 5 | 0.16 | leak | judge | leak | — |
| CONT | 6 | 0 | 2 | 0.15 | race | judge | race | — |
| GOTO | 7 | 0 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| RENUMBER | 1 | 1 | 1 | 0.14 | leak | judge | leak | — |
| SPC | 1 | 0 | 4 | 0.11 | heisenbug | judge | heisenbug | — |
| DEL | 0 | 0 | 6 | 0.09 | race | judge | race | — |
| STR$ | 2 | 0 | 1 | 0.09 | leak | judge | leak | — |
| CHR$ | 0 | 0 | 5 | 0.09 | leak | judge | leak | — |
| ASC | 0 | 0 | 5 | 0.09 | leak | judge | leak | — |
| PEEK | 0 | 0 | 3 | 0.07 | leak | judge | leak | — |
| SCRN | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| TRON | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| INSTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| INKEY$ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ONERR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NOTRACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HIMEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOMEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VTAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LPRINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TROFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RREG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSHAPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GSHAPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSAVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DLOAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVERIFY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): WHILE (counts said npe, now race), TRACE (counts said npe, now race), NORMAL (counts said npe, now race), INVERSE (counts said npe, now race), STORE (counts said npe, now heisenbug), RECALL (counts said leak, now heisenbug), RESUME (counts said heisenbug, now leak), WINDOW (counts said npe, now race), MONITOR (counts said npe, now heisenbug), FILTER (counts said npe, now heisenbug), COLOR (counts said npe, now race), SCALE (counts said npe, now race), COLLECT (counts said npe, now heisenbug), PRINT (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 24 |
| recall | failed | 102 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 24 |
| recall | failed | 93 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 24 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-07 00:11 UTC, scripts/bank/resource.py (pipeline v1, 2f6d1d53). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 99 -> 99 (0 added). Scope: existing.
- Head recall (probe of 67): 45 -> 45 playable. Still missed (no source names them; add by hand if they belong): GOSUB, DIM, WEND, STEP, RND, MID$, FRE, POKE, SYS, USR, BLOAD, VARPTR, CLS, LOCATE, PLOT, BEEP, PSET, LINE, SUB, SELECT CASE, CASE, SHARED.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 13,997 tokens in, 13,703 out; 68 s wall (memory 57s, sources 10s).

### Added, by tier

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 24 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 24 |
| recall | failed | 9 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (46): GOSUB, DIM, DEF FN, WEND, SWAP, RANDOMIZE, OPTION BASE, DEFINT, ON ERROR, STEP, MOD, EQV, IMP, FILES, MERGE, AUTO, RND, MID$, RIGHT$, SQR, FRE, POKE, SYS, USR, BLOAD, BSAVE, DEF SEG, VARPTR, INP, OUT, CLS, LOCATE, BEEP, PLOT, HGR, PSET, HPLOT, GCOL, VDU, SUB, SELECT CASE, DECLARE, CONST, SHARED, SGN, ATN.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/basic-keyword.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 22 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 2 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 9/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/basic-keyword.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: ENVELOPE passes and is the confirmed pick, but WAIT's hidden "MICROSOFT!" easter egg, planted by Bill Gates, is arguably the stronger and more widely retold story. Should ENVELOPE stay as the Bit Flip?
- Bit Flip / Works on my machine are PRELIMINARY (ENVELOPE; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 79, pass B kept 76 of 173 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 77/77 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/basic-keyword-probe.md) |
| link coverage | WARN | 1/145 answers have an article (0 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 9/20 with acceptable tier |
| answer count | PASS | 145 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | sql-keyword: 30/145 (21%) already score there, e.g. for, if, then, input, next; common-password: 28/145 (19%) already score there, e.g. loop, call, sound, list, load; windows-command: 16/145 (11%) already score there, e.g. goto, print, for, if, rem |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 13 | 13 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 38 | 38 |
| Memory leak | 14 | 14 |
| Race condition | 16 | 16 |
| Heisenbug | 63 | 63 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 0 listed answers the bank lacks; 4 proposed sources exist (design/source-audit/basic-keyword.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ENVELOPE**: oddity: ENVELOPE takes 14 parameters, and the BBC Micro's SN76489 chip has no envelope hardware, so the operating system shapes the sound in software.
- **Works on my machine: none**: PEEK is the textbook memory-access statement that an ordinary tech-literate player would type sincerely, so it fails the sincere-answer test. No other proposed name shows a clear show-off intent.

Contenders:

- Bit Flip: WAIT: other: In early Commodore PET BASIC, typing WAIT 6502,1 printed "MICROSOFT!", an easter egg Bill Gates hid to prove Microsoft's authorship of the code.
- Works on my machine: PEEK: Typing PEEK signals hands-on 8-bit memory poking, but it is too textbook for the sincere-answer test.
- Works on my machine: CALL: The Apple II trope of typing CALL -151 to drop into the monitor is a known insider in-joke, though CALL is common enough to be typed sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## basic-keyword
_Name a BASIC keyword_

Works on my machine:
- [ ] PEEK
- [ ] CHR$
- [ ] INKEY$
- [ ] WINDOW
- [ ] other: 

Bit Flip:
- [ ] RREG
- [ ] SSHAPE
- [ ] TRON
- [ ] SCRN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 34 |
| aliases | done | 22 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 28 |
| report | running |  |
