# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## internet-acronym

38 candidates; 22 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| HAND ⚠ counts said off-by-one | 362 | 23118 | 30788 | 1.00 | race | judge (override) | race | — |
| ASL ⚠ counts said off-by-one | 23 | 268 | 255 | 0.96 | leak | judge (override) | leak | — |
| YOLO | 0 | 3936 | 1362 | 0.80 | npe | counts | npe | — |
| IDTS ⚠ counts said npe | 53 | 74 | 45 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| TL;DR | 15 | 20 | 39 | 0.62 | npe | counts | npe | — |
| NSFW | 0 | 40 | 133 | 0.62 | npe | counts | npe | — |
| LOL | 0 | 57 | 92 | 0.62 | npe | counts | off-by-one | — |
| RTFM | 1 | 20 | 14 | 0.45 | leak | counts | leak | — |
| TTYS | 296 | 1 | 2 | 0.33 | leak | counts | race | — |
| HTH | 0 | 3 | 3 | 0.20 | leak | judge | leak | — |
| ACAB | 8 | 0 | 1 | 0.16 | race | judge | race | — |
| BTDT | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| LYLAS | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| ZOMG | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| IANAL | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| ATFQ | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| CWOT | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| DIAF | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| AFAICR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AFAIU ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AIUI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BBIAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BTDTGTTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMIIW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GBTW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITYM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IYDMMA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JFTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LYLAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LYSM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ROFLOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TYVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TBQH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TTBOMK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YOYOW | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ALOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFBSK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): HAND (counts said off-by-one, now race), IDTS (counts said npe, now heisenbug), ASL (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## internet-acronym
_Name an internet slang acronym_

Works on my machine:
- [ ] IANAL
- [ ] ZOMG
- [ ] ACAB
- [ ] ROFLOL
- [ ] other: 

Bit Flip:
- [ ] BTDTGTTS
- [ ] LYLAB
- [ ] NFBSK
- [ ] YOYOW
- [ ] IYDMMA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 30 |
| aliases | done | 8 |
| recall | failed | 61 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## internet-acronym
_Name an internet slang acronym_

Works on my machine:
- [ ] IANAL
- [ ] ZOMG
- [ ] ACAB
- [ ] ROFLOL
- [ ] other: 

Bit Flip:
- [ ] BTDTGTTS
- [ ] LYLAB
- [ ] NFBSK
- [ ] YOYOW
- [ ] IYDMMA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 30 |
| aliases | done | 8 |
| recall | failed | 24 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 16/20 also have an acceptable tier. Not members: ACAB (Political slogan acronym, only listed under Acronyms, not Internet slang; not chiefly coined or used as chat slang.), ROFLOL (Variant of ROFL/LOL (rolling on floor laughing out loud); alias of ROFL, not a new entry.).

## Pipeline report

Generated 2026-12-06 07:45 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/internet-acronym.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (YOYOW; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 37, pass B kept 37 of 1202 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 13/16 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 26/61 (43%); 34 Inbox-only, 1 added to the Inbox; misses: IMHO, YMMV, FWIW, AFAIK, OTOH, TTYL, IKR, STFU, NVM, GTG, HMU, LMK ... (design/recall/internet-acronym-probe.md) |
| link coverage | PASS | 32/56 answers have an article (32 found now) (57%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 16/20 with acceptable tier |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 10 | 10 |
| Race condition | 15 | 15 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 35.

Source gaps (report only, adopting a source is the owner's call): 35 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/internet-acronym.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: YOYOW**: first: YOYOW ('You own your own words') was the founding principle of The WELL, the pioneering 1985 online community co-founded by Stewart Brand.
- **Works on my machine: none**: The proposed IANAL, ZOMG, ACAB and ROFLOL all fail: tech-literate players type IANAL and ZOMG sincerely, ACAB is a political slogan rather than a field in-joke, and ROFLOL is just a plain LOL variant with no nameable reputation.

Contenders:

- Bit Flip: ZOMG: oddity: ZOMG is commonly explained as a typo turned meme: the Z comes from hitting the key next to Shift while excitedly typing OMG, much like '!!!1' from releasing Shift too early.
- Bit Flip: IANAL: other: IANAL became the standard disclaimer that opens amateur legal opinions on Slashdot and Usenet, and is often followed by 'but...'.
- Works on my machine: IANAL: Slashdot and Reddit commenters use "I am not a lawyer" as a ritual disclaimer before legal opinions, but most tech-literate players would type it sincerely, so it nearly fails.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## internet-acronym
_Name an internet slang acronym_

Works on my machine:
- [ ] IANAL
- [ ] ZOMG
- [ ] ACAB
- [ ] ROFLOL
- [ ] other: 

Bit Flip:
- [ ] BTDTGTTS
- [ ] LYLAB
- [ ] NFBSK
- [ ] YOYOW
- [ ] IYDMMA
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 30 |
| aliases | done | 8 |
| recall | done | 9 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:58 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (35): IMHO, YMMV, FWIW, AFAIK, OTOH, TTYL, IKR, STFU, NVM, GTG, HMU, LMK, OP, TIL, AMA, ELI5, IIRC, FTFY, TFW, MFW, DAE, TIFU, GLHF, FTW, GGWP, LFG, FOMO, NGL, ICYMI, ISTG, TBT, GOAT, FR, LART, FYI.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/internet-acronym.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:49 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (73): AF, AFAICT, AITA, ATP, AU, BBL, CMV, DILLIGAF, DNI, DTF, ESH, ETA, FFS, FWB, FYP, GJ, GRWM, GTFO, HDGDL, HYD, IAMA, ICBW, IDC, IDGAF, IIUC, IJBOL, ILY, ISTR, ITT, JK, JPP, KYS, LDR, LPT, MDR, MRW, NBD, NOTP, NP, NSA, NSFL, NT, NTA, OC, OMW, ONG, OOC, OOMF, OOTD, OTP, PFP, PICNIC, PTDR, PWP, RTFS, SYBAU, TFTI, TIA, TLA, TPTB, TYSM, UTSL, WP, WRT, WTB, WTS, WTT, WTW, WYD, YHBT, YSK, YTA, YW.
- Folded into an existing answer as an alias (3): IMNSHO -> IMHO, LMFAO -> LMAO, OMFG -> OMG.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/internet-acronym.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): WTAF, LGTM.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/internet-acronym.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
