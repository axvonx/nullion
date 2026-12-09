# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer.

## computer-pre-1960

137 candidates; 80 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| MOSAIC ⚠ counts said npe | 0 | 36 | 118 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| ORACLE ⚠ counts said npe | 0 | 143 | 2155 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| M-1 ⚠ counts said npe | 1 | 18 | 446 | 0.78 | heisenbug | judge (override) | heisenbug | — |
| GEORGE ⚠ counts said npe | 0 | 21 | 34 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| Ferranti Mercury ⚠ counts said npe | 0 | 16 | 21 | 0.63 | race | judge (override) | race | — |
| Cyclone ⚠ counts said npe | 0 | 7 | 49 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Z3 | 0 | 6 | 42 | 0.57 | npe | counts | off-by-one | — |
| ZEBRA ⚠ counts said leak | 0 | 7 | 27 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| XYZ ⚠ counts said leak | 1 | 6 | 32 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| Ferranti Pegasus | 0 | 6 | 27 | 0.53 | leak | counts | race | — |
| MTC ⚠ counts said leak | 0 | 6 | 27 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Z2 | 0 | 4 | 24 | 0.48 | leak | counts | race | — |
| G2 ⚠ counts said leak | 0 | 6 | 13 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| ENIAC ⚠ counts said leak | 0 | 10 | 4 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| DASK ⚠ counts said leak | 0 | 3 | 22 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| G1 ⚠ counts said leak | 0 | 1 | 47 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Whirlwind | 0 | 11 | 1 | 0.38 | leak | counts | npe | — |
| SAPO | 0 | 3 | 9 | 0.37 | heisenbug | judge | heisenbug | — |
| UNIVAC I ⚠ counts said leak | 0 | 12 | 0 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| PERM ⚠ counts said leak | 0 | 1 | 15 | 0.32 | heisenbug | judge (override) | heisenbug | — |
| Colossus | 0 | 3 | 3 | 0.30 | off-by-one | judge | off-by-one | — |
| FLAC | 0 | 2 | 5 | 0.29 | heisenbug | judge | heisenbug | — |
| LEO I | 0 | 5 | 1 | 0.29 | npe | judge | npe | — |
| Ural | 0 | 3 | 2 | 0.27 | heisenbug | judge | heisenbug | — |
| ILLIAC I | 0 | 6 | 0 | 0.25 | race | judge | race | — |
| TRADIC | 0 | 3 | 1 | 0.24 | race | judge | race | — |
| EDSAC | 0 | 2 | 2 | 0.23 | off-by-one | judge | off-by-one | — |
| IAS machine | 0 | 0 | 13 | 0.22 | race | counts | leak | — |
| SWAC | 0 | 4 | 0 | 0.21 | leak | judge | leak | — |
| WEIZAC | 0 | 2 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Z4 | 0 | 1 | 2 | 0.18 | leak | judge | leak | — |
| CSIRAC | 0 | 3 | 0 | 0.18 | leak | judge | leak | — |
| TX-2 | 0 | 3 | 0 | 0.18 | race | judge | race | — |
| Model V | 0 | 0 | 7 | 0.17 | race | judge | race | — |
| Ferranti Perseus | 0 | 0 | 6 | 0.16 | heisenbug | judge | heisenbug | — |
| DATAR | 0 | 0 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| Harvard Mark I | 0 | 1 | 1 | 0.15 | npe | judge | npe | — |
| SEAC | 0 | 1 | 1 | 0.15 | race | judge | race | — |
| MESM | 0 | 1 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Strela | 0 | 1 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| ARRA | 0 | 1 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Atanasoff–Berry Computer | 0 | 2 | 0 | 0.14 | npe | judge | npe | — |
| BESM | 0 | 2 | 0 | 0.14 | race | judge | race | — |
| Bull Gamma 60 | 0 | 2 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| LGP-30 | 0 | 2 | 0 | 0.14 | leak | judge | leak | — |
| EDSAC 2 | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| MANIAC I | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| SILLIAC | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| DYSEAC | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| UTEC | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Harwell Dekatron Computer | 0 | 1 | 0 | 0.09 | bitflip | pin | race | — |
| BESK | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| SMIL | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| ERMETH | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| MUSASINO-1 | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Bull Gamma 3 | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| IBM 650 | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| IBM 701 | 0 | 1 | 0 | 0.09 | npe | judge | npe | — |
| IBM 704 | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| UNIVAC 1101 | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| BIZMAC | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| NCR 304 | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| AN/FSQ-7 | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| TX-0 | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| MADDIDA | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| MOBIDIC | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| Olivetti Elea | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| Z5 | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| JOHNNIAC | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| APEXC | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| IBM 709 | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| WISC | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Z11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zuse Z22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EDVAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BINAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manchester Baby ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Manchester Mark 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Harvard Mark II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Harvard Mark III ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harvard Mark IV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM SSEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ORDVAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AVIDAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANIAC II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIDAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MISTIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RAYDAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CALDIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TREAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harwell CADET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LEO II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ferranti Mark 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pilot ACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| English Electric DEUCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elliott 152 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elliott 153 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elliott 405 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elliott 803 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metrovick 950 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACIT EDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NUSSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailüfterl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FUJIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACOM 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FACOM 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TIFR Pilot Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIFA-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZRA 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bendix G-15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Datatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALWAC III-E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burroughs 220 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM 702 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 705 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM NORC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 305 RAMAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 610 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIVAC II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNIVAC 1102 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIVAC 1103 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNIVAC 1105 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remington Rand 409 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RCA 501 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EMIDEC 1100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TIFRAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CER-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAB 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odra 1001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/FSQ-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPEEDAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rice Institute Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OSAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNIVAC 1104 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elliott 401 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HEC 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DERA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ENIAC (counts said leak, now off-by-one), G1 (counts said leak, now heisenbug), G2 (counts said leak, now heisenbug), MOSAIC (counts said npe, now heisenbug), Ferranti Mercury (counts said npe, now race), DASK (counts said leak, now heisenbug), ZEBRA (counts said leak, now heisenbug), UNIVAC I (counts said leak, now off-by-one), MTC (counts said leak, now heisenbug), PERM (counts said leak, now heisenbug), Cyclone (counts said npe, now heisenbug), ORACLE (counts said npe, now heisenbug), M-1 (counts said npe, now heisenbug), GEORGE (counts said npe, now heisenbug), XYZ (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:52 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computer-pre-1960.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Harwell Dekatron Computer; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/computer-pre-1960.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)
- Bit Flip 'Harwell Dekatron Computer' was obvious: RE-PINNED BY AN LLM to 'CIFA-1' (the owner vets it)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 136, pass B kept 126 of 735 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 21/22 well-known probe answers playable (95%, bar 80% for claude-sonnet-5-5); all depths 73/79 (92%); 0 Inbox-only, 6 added to the Inbox; misses: Complex Number Calculator, Bell Labs Model VI, BARK, M-20, Setun, Philco Transac S-2000 (design/recall/computer-pre-1960-probe.md) |
| link coverage | PASS | 106/131 answers have an article (106 found now) (81%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 131 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 13 | 13 |
| Race condition | 33 | 33 |
| Heisenbug | 72 | 72 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 13.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/computer-pre-1960.md).

### Preliminary picks (confirm or swap)

- **The bank's Bit Flip is now CIFA-1** (the preliminary pick Harwell Dekatron Computer was replaced: it is an answer players commonly give, so Haiku repinned CIFA-1).

- **Bit Flip: Harwell Dekatron Computer**: first: It was restored to working order in 2012 at The National Museum of Computing and recognised as the world's oldest working original digital computer.
- **Works on my machine: none**: Every famous answer here (Colossus, Z3, Manchester Baby, Whirlwind) is one a tech-literate player would type sincerely, and no pre-1960 machine is known as an in-joke or shibboleth.

Contenders:

- Bit Flip: Mailüfterl: oddity: Heinz Zemanek's 1958 Austrian transistorised computer was named 'May breeze' as a joke, because it was a gentle breeze compared with MIT's Whirlwind.
- Bit Flip: TRADIC: first: Bell Labs' TRADIC, completed in 1954 for the US Air Force, was one of the first fully transistorised computers.
- Works on my machine: TX-0: Hackers cite it as the machine where MIT's Tech Model Railroad Club created hacker culture, but it is probably too well known to count as a deep cut.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computer-pre-1960
_Name a computer built before 1960_

Works on my machine:
- [ ] Colossus
- [ ] Manchester Baby
- [ ] Z3
- [ ] Whirlwind
- [ ] Zuse Z3
- [ ] other: 

Bit Flip:
- [ ] Mailüfterl
- [ ] Harwell Dekatron Computer
- [ ] SAPO
- [ ] MESM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 60 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 26 |
| aliases | done | 39 |
| recall | done | 106 |
| links | done | 0 |
| precision | done | 11 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): XYZ (The Wikipedia 1950s computers category line 'XYZ (computer)' is a real article, but I'm not sure of the machine's details. The XYZ was a 1950s Soviet/Lithuanian-type machine? Unsure it ran before 1960, and the evidence is only a disambiguation page, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (6): Complex Number Calculator, Bell Labs Model VI, BARK, M-20, Setun, Philco Transac S-2000.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computer-pre-1960.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).
