# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: IEEE, 802.

## ieee-802-standard

79 candidates; 24 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| 802.15 ⚠ counts said off-by-one | 25 | 2237 | 224 | 1.00 | race | judge (override) | race | — |
| 802.15.4 | 25 | 1479 | 172 | 0.96 | womm | pin | npe | — |
| 802.11 | 11 | 4348 | 498 | 0.95 | off-by-one | counts | off-by-one | — |
| 802.11s ⚠ counts said off-by-one | 11 | 4348 | 498 | 0.95 | race | judge (override) | race | — |
| 802.3 | 69 | 73 | 55 | 0.72 | npe | counts | off-by-one | — |
| 802.11ac | 3 | 266 | 61 | 0.68 | npe | counts | npe | — |
| 802.11p | 0 | 523 | 89 | 0.66 | npe | counts | leak | — |
| 802.11a | 3 | 259 | 35 | 0.64 | npe | counts | npe | — |
| 802.16 ⚠ counts said npe | 0 | 698 | 44 | 0.62 | race | judge (override) | race | — |
| 802.11b | 2 | 288 | 25 | 0.60 | npe | counts | npe | — |
| 802.11n | 0 | 427 | 39 | 0.59 | npe | counts | npe | — |
| 802.11e | 0 | 754 | 24 | 0.58 | npe | counts | leak | — |
| 802.11ad | 0 | 192 | 64 | 0.58 | npe | counts | leak | — |
| 802.11g | 1 | 131 | 25 | 0.54 | leak | counts | npe | — |
| Time-Sensitive Networking | 0 | 52 | 56 | 0.50 | leak | counts | race | — |
| 802.11ah | 0 | 245 | 18 | 0.50 | leak | counts | race | — |
| Bluetooth | 1 | 89 | 20 | 0.50 | leak | counts | npe | — |
| 802.1X | 12 | 37 | 7 | 0.50 | womm | pin | npe | — |
| 802.15.6 | 0 | 214 | 14 | 0.48 | leak | counts | race | — |
| 802.1Q ⚠ counts said leak | 39 | 5 | 6 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| 802.1 | 0 | 50 | 21 | 0.43 | leak | counts | race | — |
| 802.22 ⚠ counts said leak | 0 | 141 | 8 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| 802.15.4a | 0 | 114 | 8 | 0.41 | leak | counts | race | — |
| 802.21 | 0 | 110 | 4 | 0.36 | leak | counts | race | — |
| 802.11ai | 0 | 35 | 10 | 0.36 | leak | counts | race | — |
| 802.11i | 0 | 47 | 4 | 0.32 | race | counts | leak | — |
| 802.11af | 0 | 33 | 2 | 0.26 | race | counts | leak | — |
| Token Ring | 2 | 11 | 1 | 0.25 | womm | pin | heisenbug | — |
| Energy-Efficient Ethernet | 3 | 2 | 3 | 0.24 | race | judge | race | — |
| 802.20 | 0 | 8 | 4 | 0.23 | race | judge | race | — |
| 802.11mc | 0 | 11 | 3 | 0.23 | race | counts | heisenbug | — |
| 802.11k | 0 | 14 | 2 | 0.22 | race | counts | race | — |
| Gigabit Ethernet | 0 | 3 | 5 | 0.20 | leak | judge | leak | — |
| Audio Video Bridging | 0 | 6 | 3 | 0.20 | race | judge | race | — |
| 802.1ad ⚠ counts said heisenbug | 17 | 0 | 0 | 0.18 | leak | judge (override) | leak | — |
| 802.6 | 0 | 26 | 0 | 0.17 | heisenbug | counts | race | — |
| 802.1D | 4 | 3 | 0 | 0.17 | npe | judge | npe | — |
| 802.11r | 0 | 8 | 1 | 0.17 | race | judge | race | — |
| 802.1p | 5 | 0 | 1 | 0.16 | leak | judge | leak | — |
| 802.11v | 0 | 5 | 1 | 0.14 | race | judge | race | — |
| 802.2 | 1 | 6 | 0 | 0.14 | leak | judge | leak | — |
| 10 Gigabit Ethernet | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| 802.19 | 0 | 7 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| 802.11w | 0 | 6 | 0 | 0.10 | race | judge | race | — |
| 802.11bb | 0 | 5 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| 10G-EPON | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| Resilient Packet Ring | 0 | 4 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Multiple Spanning Tree Protocol | 1 | 1 | 0 | 0.08 | race | judge | race | — |
| 802.11h | 0 | 3 | 0 | 0.07 | leak | judge | leak | — |
| 802.11u | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| 802.1AE | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| 802.1aq | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| Provider Backbone Bridge Traffic Engineering | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Token bus network | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Stream Reservation Protocol | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| 10BASE2 | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| Power over Ethernet | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| Data center bridging | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 802.11d | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| 802.11y | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| 802.10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.11c ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.11j ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 802.1ag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 802.1ah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 802.9 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Link Layer Discovery Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 100BaseVG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10BROAD36 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10BASE5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fast Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 100 Gigabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 25 Gigabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terabit Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2.5GBASE-T and 5GBASE-T ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BroadR-Reach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ethernet in the first mile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EPON Protocol over Coax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inter-Access Point Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 802.11s (counts said off-by-one, now race), 802.16 (counts said npe, now race), 802.1Q (counts said leak, now off-by-one), 802.1ad (counts said heisenbug, now leak), 802.22 (counts said leak, now heisenbug), 802.15 (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ieee-802-standard
_Name an IEEE 802 standard_

Works on my machine:
- [ ] 802.15.4
- [ ] 802.1X
- [ ] 802.22
- [ ] Token Ring
- [ ] Token bus network
- [ ] Resilient Packet Ring
- [ ] other: 

Bit Flip:
- [ ] 802.9
- [ ] 802.10
- [ ] 802.8
- [ ] 10BROAD36
- [ ] Inter-Access Point Protocol
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 7 |
| obvious | done | 17 |
| recall | failed | 45 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: 802.1 (Bare 802.1 names a working group, not a specific standard; existence as a standard is unclear.).

## Pipeline report

Generated 2026-11-29 07:47 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ieee-802-standard.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (802.9; 802.15.4, 802.1X, Token Ring): the owner vets them
- scripts/bank/obvious-draft/ieee-802-standard.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 53, pass B kept 77 of 832 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/ieee-802-standard-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: '802.11s' duplicates '802.11' |
| link coverage | PASS | 90/105 answers have a verified link (86%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 105 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 18 | 18 |
| Race condition | 33 | 33 |
| Heisenbug | 28 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ieee-802-standard
_Name an IEEE 802 standard_

Works on my machine:
- [ ] 802.15.4
- [ ] 802.1X
- [ ] 802.22
- [ ] Token Ring
- [ ] Token bus network
- [ ] Resilient Packet Ring
- [ ] other: 

Bit Flip:
- [ ] 802.9
- [ ] 802.10
- [ ] 802.8
- [ ] 10BROAD36
- [ ] Inter-Access Point Protocol
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 11 |
| filter | done | 139 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 7 |
| obvious | done | 17 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 30 |
| precision | done | 45 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:09 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): 802.1Qcw-2023 (Year-suffixed version of 802.1Qcw amendment; variant of 802.1Qcw rather than a distinct entry.))

- Accepted into their suggested tiers as (auto), no source names them (219): 802.7, 802.8, 802.14, 802.18, 802.23, 802.24, IEEE 802.11aa, IEEE 802.11ac, IEEE 802.11ad, IEEE 802.11ae, IEEE 802.11af, IEEE 802.11ah, IEEE 802.11ai, 802.11aj, 802.11ak, 802.11aq, 802.15.4c, 802.15.4d, 802.15.4e, 802.15.4f, 802.15.4g, 802.15.4z, 802.11ba, 802.11bd, 802.11bn, IEEE 802.1ABcu-2021, IEEE 802.1AC, IEEE 802.1AEbn-2011, IEEE 802.1AEbw-2013, IEEE 802.1AEcg-2017, IEEE 802.1AR, IEEE 802.1AS, IEEE 802.1ASdm-2024, IEEE 802.1AX, IEEE 802.1BA, IEEE 802.1BR, IEEE 802.1CB, IEEE 802.1CBcv-2021, IEEE 802.1CBdb-2021, IEEE 802.1CF, IEEE 802.1CM, IEEE 802.1CMde-2020, IEEE 802.1CQ, IEEE 802.1CS, IEEE 802.1DC, IEEE 802.1DD, IEEE 802.1DF, IEEE 802.1DG, 802.1DU, 802.1H, IEEE 802.1Qat-2010, IEEE 802.1Qau-2010, IEEE 802.1Qav-2009, IEEE 802.1Qaw-2009, IEEE 802.1Qay-2009, IEEE 802.1Qaz-2011, IEEE 802.1Qbb-2011, IEEE 802.1Qbc-2011, IEEE 802.1Qbe-2011, IEEE 802.1Qbf-2011, IEEE 802.1Qbg-2012, IEEE 802.1Qbp-2014, IEEE 802.1Qbu-2016, IEEE 802.1Qbv-2015, IEEE 802.1Qbz-2016, IEEE 802.1Qca-2015, IEEE 802.1Qcc-2018, IEEE 802.1Qcd-2015, 802.1Qch-2017, 802.1Qci-2017, 802.1Qcj-2023, 802.1Qcp-2018, 802.1Qcr-2020, 802.1Qcx-2020, 802.1Qcy-2019, 802.1Qcz-2023, 802.1Qdj-2024, 802.1Xbx-2014, 802.1Xck-2018, 802.3ac, 802.3ak, 802.3ap, 802.3aq, 802.3as, 802.3b, 802.3bd, 802.3bg, 802.3bj, 802.3bk, 802.3bm, 802.3bp, 802.3bq, 802.3br, 802.3bs, 802.3bu, 802.3bv, 802.3bw, 802.3c, 802.3ca, 802.3cb, 802.3cd, IEEE 802.3ch, IEEE 802.3ck, IEEE 802.3cm, IEEE 802.3cn, IEEE 802.3cp, IEEE 802.3cq, IEEE 802.3cr, IEEE 802.3cs, IEEE 802.3ct, IEEE 802.3cu, IEEE 802.3cv, IEEE 802.3cw, IEEE 802.3cx, IEEE 802.3cy, IEEE 802.3cz, IEEE 802.3d, IEEE 802.3df, IEEE 802.3dj, 802.3e, 802.3i, 802.3j, 802.3x, 802.3y, 802.3z, IEEE 802.1, IEEE 802.10, IEEE 802.11F, IEEE 802.11a, IEEE 802.11aj, IEEE 802.11aq, IEEE 802.11ay, IEEE 802.11az, IEEE 802.11b, IEEE 802.11ba, IEEE 802.11bb, IEEE 802.11bc, IEEE 802.11bf, IEEE 802.11bi, IEEE 802.11bn, IEEE 802.11bp, IEEE 802.11c, IEEE 802.11d, IEEE 802.11e, IEEE 802.11h, IEEE 802.11j, IEEE 802.11k, IEEE 802.11n, IEEE 802.11p, IEEE 802.11r, IEEE 802.11s, IEEE 802.11u, IEEE 802.11v, IEEE 802.11w, IEEE 802.11y, IEEE 802.11z, IEEE 802.12, IEEE 802.14, IEEE 802.15, IEEE 802.15.2, IEEE 802.15.3, IEEE 802.15.5, IEEE 802.15.6, IEEE 802.15.7, IEEE 802.16.1, IEEE 802.16.2, IEEE 802.17, IEEE 802.18, IEEE 802.19, IEEE 802.1D, IEEE 802.20, IEEE 802.23, IEEE 802.24, IEEE 802.6, IEEE 802.7, IEEE 802.8, IEEE 802.9, IEEE 802.2 (LLC), 802.1ASbt, 802.1Qbh, 802.1af, 802.3ar, IEEE 802.1Qat, IEEE 802.1Qav, IEEE 802.1Qay, IEEE 802.1Qaz, IEEE 802.1Qbb, 802.11ae, 802.11az, 802.1AXbk, 802.1AXbq, 802.1Qdq, 802.1Qdt, 802.1Qdv, 802.1Qdw, 802.1Qdx, 802.1Qdy, 802.3bc, 802.3bf, 802.3cc, 802.3ce, 802.3dm, 802.3dn, 802.3dp, 802.3dq, 802.3dr, 802.3ds, 802.3dt, 802.3du, 802.3h, 802.3k, 802.3m, 802.3n, 802.3q, 802.3r, 802.3s, 802.3t, 802.3v, P802.1ARce.
- Folded into an existing answer as an alias (17): 802.1AB-2009/Cor 1-2013 -> 802.1AB, 802.1AB-2009/Cor 2-2015 -> 802.1AB, IEEE 802.1AS-2011/Cor 1-2013 -> 802.1AS, IEEE 802.1AS-2011/Cor 2-2015 -> 802.1AS, IEEE 802.1AS-2020/Cor 1-2021 -> 802.1AS, IEEE 802.1AX-2014/Cor 1-2017 -> 802.1AX, IEEE 802.1Q-2005/Cor 1-2008 -> 802.1Q, IEEE 802.1Q-2011/Cor 2-2012 -> 802.1Q, IEEE 802.1Q-2014/Cor 1-2015 -> 802.1Q, 802.1Q-Rev -> 802.1Q, 802.1X-Rev -> 802.1X, 802.3-2008/Cor 1 -> 802.3, IEEE 802.3 Working Group -> 802.3, 802.1AB-Rev -> 802.1AB, 802.1BA-2011/Cor 1-2016 -> Audio Video Bridging, 802.1CB-2017/Cor 1 -> 802.1CB, 802.1X-2020/Cor 1 -> 802.1X.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 1.
- Left for you in the Inbox: 42 (36 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:00 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): IEEE 802.11ay (EDMG), IEEE 802.3d (FOIRL), IEEE 802.1B, IEEE 802.1BR-2012, IEEE 802.1CB-2017, IEEE 802.1CM-2018, IEEE 802.1CS-2020, 802.1DC-2024, 802.1DG-2025, IEEE 802.1DP-2025, IEEE 802.1E, IEEE 802.1F, IEEE 802.1G, IEEE 802.1H, IEEE 802.1Q, IEEE 802.11ak, 802.11bc, 802.11bf, 802.11bh, 802.11bi, 802.11bk, IEEE 802.3db, IEEE 802.3de, IEEE 802.1 Working Group, IEEE 802.3.1.
- Folded into an existing answer as an alias (55): Very High Throughput (VHT) -> 802.11ac, IEEE 802.1AB-2005 -> 802.1AB, IEEE 802.1AB-2009 -> 802.1AB, IEEE 802.1AB-2016 -> 802.1AB, IEEE 802.1AE-2006 -> 802.1AE, IEEE 802.1AE-2018 -> 802.1AE, IEEE 802.1AR-2009 -> 802.1AR, IEEE 802.1AR-2018 -> 802.1AR, IEEE 802.1AS-2011 -> 802.1AS, IEEE 802.1AS-2020 -> 802.1AS, IEEE 802.1AX-2008 -> 802.1AX, IEEE 802.1AX-2014 -> 802.1AX, IEEE 802.1AX-2020 -> 802.1AX, IEEE 802.1BA-2011 -> Audio Video Bridging, IEEE 802.1BA-2021 -> Audio Video Bridging, IEEE 802.1D-1990 -> 802.1D, IEEE 802.1D-1998 -> 802.1D, IEEE 802.1D-2004 -> 802.1D, 802.1H-1995 -> 802.1H, IEEE 802.1Q-1998 -> 802.1Q, IEEE 802.1Q-2003 -> 802.1Q, IEEE 802.1Q-2005 -> 802.1Q, IEEE 802.1Q-2011 -> 802.1Q, IEEE 802.1Q-2014 -> 802.1Q, IEEE 802.1Q-2018 -> 802.1Q, IEEE 802.1Q-2022 -> 802.1Q, IEEE 802.1X-2001 -> 802.1X, IEEE 802.1X-2004 -> 802.1X, IEEE 802.1X-2010 -> 802.1X, IEEE 802.1ad-2005 -> 802.1ad, IEEE 802.1ag-2007 -> 802.1ag, IEEE 802.1ah-2008 -> 802.1ah, IEEE 802.1aq-2012 -> 802.1aq, IEEE 802.1s-2002 -> Multiple Spanning Tree Protocol, 802.1w-2001 -> 802.1w, 802.3ad-2000 -> 802.1AX, IEEE 802.11-1997 -> 802.11, IEEE 802.11a-1999 -> 802.11a, IEEE 802.11b-1999 -> 802.11b, IEEE 802.11g-2003 -> 802.11g, IEEE 802.11n-2009 -> 802.11n, IEEE 802.1AE Link Security -> 802.1AE, IEEE 802.11-2012 -> 802.11, IEEE 802.11-2016 -> 802.11, IEEE 802.11-2020 -> 802.11, IEEE 802.11-2024 -> 802.11, IEEE 802.3-1985 -> 802.3, IEEE 802.3-1998 -> 802.3, IEEE 802.3-2002 -> 802.3, IEEE 802.3-2005 -> 802.3, IEEE 802.3-2008 -> 802.3, IEEE 802.3-2012 -> 802.3, IEEE 802.3-2015 -> 802.3, IEEE 802.3-2018 -> 802.3, IEEE 802.3-2022 -> 802.3.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 8.
- Left for you in the Inbox: 65 (57 unsure, 8 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): 802.1Qcw-2023, 802.1AXdz-2025, IEEE 802.1aj-2009, IEEE 802.1ak-2007, IEEE 802.1ap-2008, 802.1i-1995, 802.1j-1996, 802.1m-1993, IEEE 802.1t-2001, 802.1u-2001, 802.1v-2001, IEEE 802.3.2-2019, IEEE 802.
- Folded into an existing answer as an alias (1): ISO/IEC 8802-5 -> Token Ring.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 2.
- Left for you in the Inbox: 52 (44 unsure, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:58 UTC (Sonnet; its 32 unsure to Opus, which answered 32; precision check 2/6; flagged (stayed in the Inbox): P802.1y (P-prefixed draft form of 802.1y, a variant spelling of the 802.1y number rather than a distinct standard name.); P802.1z (P-prefixed draft form of 802.1z, a variant spelling of the 802.1z number rather than a distinct standard name.); P802.1r (P-prefixed draft form of 802.1r (GARP Proposed Extensions), a variant spelling of the 802.1r number rather than a distinct standard name.); P802.1aa (A draft project designation (P prefix) for an 802.1 amendment, listed on the Wikipedia IEEE 802.1 page; it duplicates the form 802.1aa, which is a withdrawn/merged project number, so counts as the P-prefixed variant rather than a separate standard name.))

- Accepted into their suggested tiers as (auto), no source names them (2): IEEE 802.1 Time-Sensitive Networking, IsoEthernet.
- Folded into an existing answer as an alias (21): 1000BASE-T1 -> 802.3bp, 1000BASE-X -> 802.3z, 100BASE-FX -> Fast Ethernet, 100BASE-T1 -> 802.3bw, 100BASE-T2 -> 802.3y, 100BASE-T4 -> Fast Ethernet, 100BASE-TX -> Fast Ethernet, 100G/40G Ethernet -> 100 Gigabit Ethernet, 10BASE-F -> 802.3j, 10BASE-FB -> 802.3j, 10BASE-FL -> 802.3j, 10BASE-T -> 802.3i, 10BASE-T1L -> 802.3cg, 10BASE-T1S -> 802.3cg, 10GBASE-CX4 -> 802.3ak, 10GBASE-LRM -> 802.3aq, EPON -> Ethernet in the first mile, Ultra High Reliability (UHR) -> 802.11bn, Wake-up Radio (WUR) -> 802.11ba, MAC Bridges -> 802.1D, StarLAN -> 802.3e.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 7.
- Left for you in the Inbox: 22 (14 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:32 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): 802.1Qav.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 0.
- Left for you in the Inbox: 22 (14 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:36 UTC (Sonnet; its 28 unsure to Opus, which answered 27; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): IEEE 802.1Qcy-2019 (The Wikipedia TSN page lists it, but 802.1Qcy is the amendment, and the '-2019' year suffix makes this a version variant of 802.1Qcy. Ambiguous as a distinct entry.); IEEE 802.19.3 (Memory only. I'm not sure 802.19.3 exists as a published standard or project; 802.19.1 is the known one, so I can't confirm it.))

- Accepted into their suggested tiers as (auto), no source names them (107): Edge Virtual Bridging, Multiple Registration Protocol, P802.1aa, P802.1r, P802.1y, P802.1z, IEEE 802.11bq, IEEE 802.15.10, IEEE 802.15.13, IEEE 802.15.3c, IEEE 802.15.3d, 802.15.4ab, 802.15.4w, IEEE 802.15.8, IEEE 802.15.9, IEEE 802.16a, IEEE 802.16d, IEEE 802.16h, IEEE 802.16j, IEEE 802.16n, IEEE 802.16p, 802.16t, IEEE 802.17b, IEEE 802.19.1, IEEE 802.1ASdm, 802.1CBcv, 802.1DP, IEEE 802.1Qcc, IEEE 802.1Qcz, IEEE 802.1Qdd, IEEE 802.1Qdj, IEEE 802.21.1, IEEE 802.21a, IEEE 802.22.1, IEEE 802.22.2, 802.22a, IEEE 802.22b, IEEE 802.3da, IEEE 802.3dd, IEEE 802.3dg, IEEE 802.15.4a, IEEE 802.3bs, IEEE 802.16.1a, IEEE 802.16.1b, IEEE 802.16c, IEEE 802.16f, IEEE 802.16g, IEEE 802.16k, IEEE 802.1ACea, IEEE 802.1AEdk, IEEE 802.1ASdn, IEEE 802.1ASds, IEEE 802.1ASeb, 802.3au, 802.3aw, 802.3ax, 802.3db, 802.3de, 802.3dh, 802.3dk, IEEE 802.16e, IEEE 802.16m, IEEE 802.1ASds-2026, IEEE 802.1AXdz-2025, IEEE 802.1DC-2024, IEEE 802.1DP, IEEE 802.1DU, IEEE 802.1Qch-2017, IEEE 802.1Qci-2017, IEEE 802.1Qcj-2023, IEEE 802.1Qcr-2020, IEEE 802.1Qcz-2023, IEEE 802.1Qdj-2024, IEEE 802.1Qdq, IEEE 802.1Qdt, IEEE 802.1Qdv, IEEE 802.1Qdw, IEEE 802.1Qee, IEEE 802.1aq, IEEE 802.3br, IEEE P802.1DGei, IEEE P802.1EH, IEEE P802.1EJ, IEEE 802.16e-2005, IEEE 802.1ASdn-2024, IEEE 802.1DG-2025, IEEE 802.1Qcp-2018, IEEE 802.1Qcw-2023, IEEE 802.1Qcx-2020, IEEE 802.1Qdx-2024, IEEE 802.1Qdy-2025, IEEE 802.16.2a, IEEE 802.16b, IEEE 802.16i, P802.1AEef Ascon Cipher Suite, P802.1AReg Support for ML-DSA, P802.1ASeb, P802.1CBec, P802.1DGei, P802.1DU, P802.1EH, P802.1EJ, P802.1Qdt, IEEE 802.1p, IEEE 802.3bu, 802.11aa, IEEE 802.11bd.
- Folded into an existing answer as an alias (19): 25GBASE-T1 -> IEEE 802.3cy, IEEE 802.16-2004/Cor 1-2005 -> 802.16, IEEE 802.1AE-Rev -> 802.1AE, IEEE 802.1AS-Rev -> 802.1AS, IEEE 802.15.4-2006 -> 802.15.4, IEEE 802.1AS-2011/Cor1-2015 -> 802.1AS, IEEE 802.1BA-2011/Cor1-2016 -> Audio Video Bridging, IEEE 802.1CB-Rev -> 802.1CB, IEEE 802.1Q-Rev -> 802.1Q, IEEE 802.16-2004 -> 802.16, IEEE 802.16-2009 -> 802.16, IEEE 802.16-2012 -> 802.16, IEEE 802.16.1-2012 -> IEEE 802.16.1, IEEE 802.16.1-2017 -> IEEE 802.16.1, IEEE 802.1AS-2025 -> IEEE 802.1AS, P802.1AE-2018-Rev -> 802.1AE, P802.1AR-2018-Rev -> IEEE 802.1AR, P802.1X-2020-Rev -> 802.1X, IEEE 802.16 Working Group on Broadband Wireless Access Standards -> 802.16.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 42.
- Left for you in the Inbox: 34 (18 unsure, 0 proposed aliases, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): IEEE 802.1B-1992, IEEE 802.1E-1990, IEEE 802.1F-1993, IEEE 802.1G-1996.
- Folded into an existing answer as an alias (7): Ethernet (IEEE 802.3) -> 802.3, IEEE 802.11be (Extremely High Throughput) -> 802.11be, 802.1DP [ edit ] -> 802.1DP, Ethernet in the First Mile (IEEE 802.3ah) -> Ethernet in the first mile, IEEE 802.21 (Media Independent Handover) -> 802.21, 100BASE-T1L -> IEEE 802.3dg, 10BASE-T1M -> IEEE 802.3da.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ieee-802-standard.md: 2.
- Left for you in the Inbox: 21 (9 unsure, 0 proposed aliases, 12 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
