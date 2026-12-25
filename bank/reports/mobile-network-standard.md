# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cellular, mobile network, mobile phone, 3GPP, wireless.

## mobile-network-standard

45 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| LTE | 2 | 963 | 668 | 1.00 | off-by-one | counts | off-by-one | — |
| 4G | 1 | 417 | 328 | 0.91 | off-by-one | counts | off-by-one | — |
| 3G | 1 | 427 | 105 | 0.84 | npe | counts | off-by-one | — |
| 5G | 0 | 2641 | 2866 | 0.80 | npe | counts | off-by-one | — |
| 6G | 0 | 1022 | 1724 | 0.80 | npe | counts | npe | — |
| UMTS | 1 | 86 | 24 | 0.66 | npe | counts | npe | — |
| GPRS | 1 | 55 | 31 | 0.65 | npe | counts | npe | — |
| 5G NR | 0 | 103 | 340 | 0.63 | npe | counts | leak | — |
| LTE-Advanced | 0 | 92 | 45 | 0.50 | leak | counts | leak | — |
| NB-IoT | 0 | 69 | 52 | 0.49 | leak | counts | race | — |
| 2G | 0 | 33 | 51 | 0.45 | leak | counts | npe | — |
| MTD ⚠ counts said leak | 2 | 1 | 17 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| PHS ⚠ counts said leak | 0 | 38 | 19 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| AMPS | 0 | 6 | 37 | 0.34 | leak | counts | leak | — |
| LTE-M | 0 | 6 | 14 | 0.28 | race | counts | race | — |
| 1G ⚠ counts said race | 0 | 6 | 13 | 0.28 | npe | judge (override) | npe | — |
| CDMA2000 | 0 | 24 | 3 | 0.27 | race | counts | leak | — |
| 3.5G | 0 | 9 | 8 | 0.27 | leak | judge | leak | — |
| HSPA | 0 | 7 | 6 | 0.24 | leak | judge | leak | — |
| HSPA+ | 0 | 6 | 6 | 0.23 | race | judge | race | — |
| CDPD | 0 | 21 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| 2.5G | 0 | 5 | 2 | 0.17 | leak | judge | leak | — |
| GSM-R | 0 | 2 | 4 | 0.16 | race | judge | race | — |
| IEEE 802.20 | 0 | 2 | 4 | 0.16 | bitflip | pin | heisenbug | — |
| PDC | 0 | 5 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| TACS | 0 | 2 | 1 | 0.11 | race | judge | race | — |
| OLT | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| EV-DO | 0 | 5 | 0 | 0.10 | race | judge | race | — |
| TD-SCDMA | 0 | 5 | 0 | 0.10 | race | judge | race | — |
| 0G | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| MulteFire | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| 4.5G | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| iDEN | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| cdmaOne | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| 1.5G | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| 3.75G | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Radiocom 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C-Netz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| B-Netz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NMT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autoradiopuhelin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2.75G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMR radiotelephone network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hicap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 1G (counts said race, now npe), PHS (counts said leak, now heisenbug), MTD (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## mobile-network-standard
_Name a mobile network standard_

Works on my machine:
- [ ] NMT
- [ ] PDC
- [ ] EV-DO
- [ ] IMT-2000
- [ ] LTE-M
- [ ] Narrowband IoT
- [ ] HSPA
- [ ] 5G NR
- [ ] LTE-Advanced
- [ ] 2.5G
- [ ] 6G
- [ ] other: 

Bit Flip:
- [ ] Radiocom 2000
- [ ] Altai
- [ ] CDPD
- [ ] Autoradiopuhelin
- [ ] IMT-2000
- [ ] Narrowband IoT
- [ ] NB-IoT
- [ ] LTE-M
- [ ] 3.75G
- [ ] 2.75G
- [ ] 4.5G
- [ ] 0G
- [ ] MulteFire
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 26 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 10 |
| recall | failed | 59 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## mobile-network-standard
_Name a mobile network standard_

Works on my machine:
- [ ] NMT
- [ ] PDC
- [ ] EV-DO
- [ ] IMT-2000
- [ ] LTE-M
- [ ] Narrowband IoT
- [ ] HSPA
- [ ] 5G NR
- [ ] LTE-Advanced
- [ ] 2.5G
- [ ] 6G
- [ ] other: 

Bit Flip:
- [ ] Radiocom 2000
- [ ] Altai
- [ ] CDPD
- [ ] Autoradiopuhelin
- [ ] IMT-2000
- [ ] Narrowband IoT
- [ ] NB-IoT
- [ ] LTE-M
- [ ] 3.75G
- [ ] 2.75G
- [ ] 4.5G
- [ ] 0G
- [ ] MulteFire
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 26 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 10 |
| recall | failed | 16 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## mobile-network-standard
_Name a mobile network standard_

Works on my machine:
- [ ] NMT
- [ ] PDC
- [ ] EV-DO
- [ ] IMT-2000
- [ ] LTE-M
- [ ] Narrowband IoT
- [ ] HSPA
- [ ] 5G NR
- [ ] LTE-Advanced
- [ ] 2.5G
- [ ] 6G
- [ ] other: 

Bit Flip:
- [ ] Radiocom 2000
- [ ] Altai
- [ ] CDPD
- [ ] Autoradiopuhelin
- [ ] IMT-2000
- [ ] Narrowband IoT
- [ ] NB-IoT
- [ ] LTE-M
- [ ] 3.75G
- [ ] 2.75G
- [ ] 4.5G
- [ ] 0G
- [ ] MulteFire
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 26 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 10 |
| recall | failed | 5 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## mobile-network-standard
_Name a mobile network standard_

Works on my machine:
- [ ] NMT
- [ ] PDC
- [ ] EV-DO
- [ ] IMT-2000
- [ ] LTE-M
- [ ] Narrowband IoT
- [ ] HSPA
- [ ] 5G NR
- [ ] LTE-Advanced
- [ ] 2.5G
- [ ] 6G
- [ ] other: 

Bit Flip:
- [ ] Radiocom 2000
- [ ] Altai
- [ ] CDPD
- [ ] Autoradiopuhelin
- [ ] IMT-2000
- [ ] Narrowband IoT
- [ ] NB-IoT
- [ ] LTE-M
- [ ] 3.75G
- [ ] 2.75G
- [ ] 4.5G
- [ ] 0G
- [ ] MulteFire
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 26 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 10 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: MulteFire (A deployment variant of LTE in unlicensed spectrum, not a cellular standard in the scope's list; borderline, so excluded.), GSM-R (A railway-specific GSM variant; not a public mobile network standard in the scope list, so excluded.).

## Pipeline report

Generated 2026-12-05 23:26 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/mobile-network-standard.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: 802.20 passes and is the confirmed pick, but it is borderline in scope: it is an IEEE MBWA spec, and the scope spec lists WiMAX but not 802.20. Hicap's world-first-cellular-network story is arguably the cleaner and more delightful reveal. The owner should decide whether to keep 802.20 or switch to Hicap.
- Bit Flip / Works on my machine are PRELIMINARY (IEEE 802.20; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 64, pass B kept 72 of 2416 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | head 33/37 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 47/57 (82%); 10 Inbox-only, 0 added to the Inbox; misses: JTACS, D-AMPS, EDGE Evolution, 1xEV-DV, WiMAX, UMB, WiMAX 2, Flash-OFDM, 5G NSA, EC-GSM-IoT (design/recall/mobile-network-standard-probe.md) |
| link coverage | WARN | 23/61 answers have an article (23 found now) (38%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 9 | 9 |
| Race condition | 18 | 18 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/mobile-network-standard.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: IEEE 802.20**: cautionary: In 2006 the IEEE-SA Standards Board suspended the 802.20 working group over allegations of procedural irregularities. The standard, finished in 2008, was never meaningfully deployed.
- **Works on my machine: none**: No candidate is typed deliberately as an in-joke or shibboleth. NMT, PDC and EV-DO are sincere deep answers, IMT-2000 and the fractional generations are obscure rather than known as clever, and 5G NR, LTE-Advanced, HSPA and 6G are ordinary answers.

Contenders:

- Bit Flip: Hicap: first: Hicap was NTT's system, launched in Tokyo in December 1979 as the world's first commercial automated cellular network.
- Bit Flip: Autoradiopuhelin: first: Finland's ARP network, launched in 1971, is often cited as the first public commercial mobile phone network to be successful.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## mobile-network-standard
_Name a mobile network standard_

Works on my machine:
- [ ] NMT
- [ ] PDC
- [ ] EV-DO
- [ ] IMT-2000
- [ ] LTE-M
- [ ] Narrowband IoT
- [ ] HSPA
- [ ] 5G NR
- [ ] LTE-Advanced
- [ ] 2.5G
- [ ] 6G
- [ ] other: 

Bit Flip:
- [ ] Radiocom 2000
- [ ] Altai
- [ ] CDPD
- [ ] Autoradiopuhelin
- [ ] IMT-2000
- [ ] Narrowband IoT
- [ ] NB-IoT
- [ ] LTE-M
- [ ] 3.75G
- [ ] 2.75G
- [ ] 4.5G
- [ ] 0G
- [ ] MulteFire
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 26 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 32 |
| aliases | done | 10 |
| recall | done | 5 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 5 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): JTACS, D-AMPS, 1xEV-DV, WiMAX, UMB, Flash-OFDM, EC-GSM-IoT.
- Folded into an existing answer as an alias (1): EDGE Evolution -> EDGE.
- Rejected to design/inbox-rejected/mobile-network-standard.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:09 UTC (Sonnet; its 16 unsure to Opus, which answered 16; precision check 9/10; flagged (rejected): NR RedCap (Duplicate of 5G RedCap: same standard under another name.))

- Accepted into their suggested tiers as (auto), no source names them (17): WiMAX 2, 5G NSA, 5G RedCap, C-V2X, CDMA2000 1X Advanced, CSD, DataTAC, FRMCS, HSCSD, LTE-R, Mobitex, RTMI, RTMS, WiBro, XGP, iBurst, TD-CDMA.
- Folded into an existing answer as an alias (35): 3xRTT -> CDMA2000, DC-HSDPA -> HSDPA, EV-DO Rev. 0 -> EV-DO, EV-DO Rev. A -> EV-DO, EV-DO Rev. B -> EV-DO, FDD-LTE -> LTE, IEEE 802.16e -> WiMAX, IMT-2030 -> 6G, IS-2000 -> CDMA2000, IS-54 -> D-AMPS, IS-856 -> EV-DO, IS-95B -> cdmaOne, LAA -> LTE, LTE Cat 0 -> LTE, LTE Cat 1 -> LTE, LTE Cat 1 bis -> LTE, LTE Cat M1 -> LTE-M, LTE Cat NB1 -> NB-IoT, LTE Cat NB2 -> NB-IoT, LTE-LAA -> LTE, LTE-U -> LTE, NMT-450 -> NMT, NMT-900 -> NMT, NR-U -> 5G NR, NTACS -> TACS, UTRA-FDD -> W-CDMA, 1xEV-DO Revision A -> EV-DO, CDMA2000 1xEV-DO Release 0 -> EV-DO, CDMA2000 1xEV-DO Revision A -> EV-DO, EV-DO Revision B -> EV-DO, EV-DO Revision C -> EV-DO, IEEE 802.16m -> WiMAX, Mobile WiMAX -> WiMAX, TDMA -> D-AMPS, WiDEN -> iDEN.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mobile-network-standard.md: 22.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
