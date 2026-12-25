# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: internet access, Internet, broadband, last mile.

## internet-access-technology

76 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| satellite | 2 | 680 | 411 | 0.96 | off-by-one | counts | off-by-one | — |
| 5G | 1 | 597 | 702 | 0.90 | off-by-one | counts | npe | — |
| 4G | 3 | 45 | 135 | 0.82 | npe | counts | npe | — |
| 6G | 0 | 235 | 353 | 0.80 | npe | counts | leak | — |
| Wi-Fi | 1 | 90 | 159 | 0.78 | npe | counts | npe | — |
| 3G | 4 | 50 | 50 | 0.76 | npe | counts | leak | — |
| Ethernet | 3 | 27 | 46 | 0.71 | npe | counts | npe | — |
| cable | 1 | 67 | 46 | 0.67 | npe | counts | off-by-one | — |
| WiMAX | 0 | 102 | 33 | 0.58 | npe | counts | leak | — |
| 2G | 3 | 10 | 18 | 0.58 | npe | counts | leak | — |
| ISDN | 1 | 113 | 2 | 0.52 | leak | counts | npe | — |
| broadband over power lines | 0 | 75 | 16 | 0.51 | leak | counts | race | — |
| fixed wireless | 0 | 40 | 17 | 0.47 | leak | counts | race | — |
| UMTS | 1 | 21 | 7 | 0.47 | leak | counts | race | — |
| Starlink | 0 | 10 | 63 | 0.46 | leak | counts | race | — |
| PON | 0 | 26 | 18 | 0.44 | leak | counts | race | — |
| DSL ⚠ counts said leak | 0 | 15 | 23 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| fibre ⚠ counts said leak | 0 | 17 | 11 | 0.38 | off-by-one | judge (override) | off-by-one | — |
| PHS | 0 | 5 | 14 | 0.32 | race | counts | heisenbug | — |
| ADSL ⚠ counts said race | 0 | 11 | 5 | 0.30 | npe | judge (override) | npe | — |
| EPON | 0 | 5 | 7 | 0.27 | heisenbug | judge | heisenbug | — |
| FTTH | 0 | 7 | 4 | 0.26 | leak | judge | leak | — |
| IEEE 802.20 | 0 | 19 | 0 | 0.22 | heisenbug | counts | heisenbug | — |
| FTTx | 0 | 6 | 2 | 0.22 | leak | judge | leak | — |
| HFC | 0 | 4 | 3 | 0.21 | race | judge | race | — |
| DOCSIS | 0 | 4 | 2 | 0.19 | leak | judge | leak | — |
| white space internet | 0 | 4 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| HSPA | 0 | 6 | 1 | 0.19 | race | judge | race | — |
| dial-up | 0 | 8 | 0 | 0.16 | off-by-one | judge | off-by-one | — |
| Amazon Leo | 0 | 0 | 9 | 0.16 | race | judge | race | — |
| G.fast | 0 | 2 | 2 | 0.16 | race | judge | race | — |
| Wireless local loop | 0 | 7 | 0 | 0.15 | race | judge | race | — |
| Metro Ethernet | 0 | 2 | 1 | 0.13 | race | judge | race | — |
| GPON | 0 | 1 | 2 | 0.13 | leak | judge | leak | — |
| VSAT | 0 | 1 | 2 | 0.13 | race | judge | race | — |
| NG-PON2 | 0 | 1 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| VDSL | 0 | 3 | 0 | 0.10 | leak | judge | leak | — |
| WiBro | 0 | 3 | 0 | 0.10 | race | judge | race | — |
| Project Loon | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Leased line | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| O3b | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| 10G-EPON | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| G.lite | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| BGAN | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| FTTC | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| EV-DO | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| CDPD | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| RFoG | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| HiperMAN | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| BPON | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| FTTB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RADSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uni-DSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1-Meg Modem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Long Reach Ethernet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ricochet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTTLA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10G-PON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CorDECT | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Teledesic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guowang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qianfan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ethernet in the first mile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EPoC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| long-range Wi-Fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READSL2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| V.92 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Switched 56 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DSL (counts said leak, now off-by-one), fibre (counts said leak, now off-by-one), ADSL (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 15/20 also have an acceptable tier. Not members: Leased line (A dedicated circuit/service type, not a last-mile internet access technology named in scope; sourced from Telephony category not access.).

## Pipeline report

Generated 2026-12-06 08:13 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/internet-access-technology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 2 aliases claimed by two candidates were kept on one only: G.992.2 (of G.lite, kept by ADSL); G.992.4 (of G.lite, kept by ADSL)
- Bit Flip is TRICKY: CorDECT passes and is the confirmed pick. Teledesic may have the stronger and more widely retold story: a Bill Gates-backed 840-satellite pre-Starlink constellation that collapsed. The owner should decide whether to keep CorDECT or switch to Teledesic.
- Bit Flip / Works on my machine are PRELIMINARY (CorDECT; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/internet-access-technology.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 110, pass B kept 108 of 2826 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 32/38 well-known probe answers playable (84%, bar 80% for claude-sonnet-5-5); all depths 57/68 (84%); 0 Inbox-only, 11 added to the Inbox; misses: DOCSIS 3.1, DOCSIS 3.0, DOCSIS 4.0, geostationary satellite, LEO satellite, Mobile WiMAX, LMDS, MMDS, CDMA2000 1xRTT, HSUPA, LTE-Advanced (design/recall/internet-access-technology-probe.md) |
| link coverage | PASS | 49/71 answers have an article (49 found now) (69%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 15/20 with acceptable tier |
| answer count | PASS | 71 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | mobile-network-standard: 9/71 (13%) already score there, e.g. 5g, 4g, 3g, 2g, umts |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 12 | 12 |
| Race condition | 13 | 13 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/internet-access-technology.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: CorDECT**: first: IIT Madras's TeNeT group built CorDECT on the DECT cordless-phone standard to deliver low-cost voice plus 35/70 kbit/s internet to rural India.
- **Works on my machine: none**: No candidate is both a deliberate show-off move and clearly not a sincere answer: ISDN, DOCSIS, WiMAX, G.fast and GPON are what ordinary tech readers type sincerely, and the rest are obscure rather than known as in-jokes.

Contenders:

- Bit Flip: Teledesic: cautionary: Teledesic was a Craig McCaw venture backed by Bill Gates that planned an 'internet in the sky' of 840 low-Earth-orbit satellites, later cut to 288, and suspended satellite work in 2002 after launching only one experimental satellite.
- Bit Flip: Ricochet: oddity: Metricom's Ricochet network delivered wireless internet through a mesh of shoebox-sized radios mounted on streetlight poles, and Metricom went bankrupt in 2001.
- Works on my machine: broadband over power lines: Players may bring up 'internet through the wall socket' as a quirky pick, but its reputation as an in-joke is thin and many would type it sincerely.
- Works on my machine: ISDN: The 'It Still Does Nothing' backronym is a known in-joke, but ISDN is also a textbook sincere answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## internet-access-technology
_Name an internet access technology_

Works on my machine:
- [ ] WiMAX
- [ ] ISDN
- [ ] broadband over power lines
- [ ] DOCSIS
- [ ] G.fast
- [ ] Leased line
- [ ] Wireless local loop
- [ ] GPON
- [ ] HDSL
- [ ] other: 

Bit Flip:
- [ ] Ricochet
- [ ] CDPD
- [ ] 1-Meg Modem
- [ ] FRIACO
- [ ] CorDECT
- [ ] FTTLA
- [ ] Uni-DSL
- [ ] HDSL
- [ ] IDSL
- [ ] BPON
- [ ] Switched 56
- [ ] READSL2
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 0 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 38 |
| aliases | done | 10 |
| recall | done | 99 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): PHS (Personal Handy-phone System is a Japanese cellular telephony standard listed under mobile telecom/telephony categories, not internet access. It did offer data (PHS data/AirH), but the evidence doesn't show it as an access technology.))

- Accepted into their suggested tiers as (auto), no source names them (9): long-range Wi-Fi, V.92, DOCSIS 3.1, DOCSIS 3.0, DOCSIS 4.0, LMDS, MMDS, CDMA2000 1xRTT, HSUPA.
- Folded into an existing answer as an alias (4): Geostationary satellite internet -> satellite, LEO satellite internet -> satellite, Mobile WiMAX -> WiMAX, LTE-Advanced -> 4G.
- Rejected to design/inbox-rejected/internet-access-technology.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:48 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 9/10; flagged (rejected): O3b (Sources show it exists (Satellite Internet access category), but it is an SES operator's wholesale/backhaul constellation, a provider network more than an access technology; borderline with Starlink.))

- Accepted into their suggested tiers as (auto), no source names them (34): PHS, APON, Active Ethernet, DVB-RCS, DataTAC, E1, E3, Ethernet over coax, Facebook Aquila, Flash-OFDM, Fractional T1, Frame Relay, Free-space optical communication, HSCSD, High-altitude platform station, Iridium Certus, K56flex, Li-Fi, MoCA Access, Mobitex, Motorola Canopy, OneWeb, Project Taara, SMDS, T1, T3, TD-SCDMA, V.22bis, V.32, V.32bis, V.34, V.90, WDM-PON, iBurst.
- Folded into an existing answer as an alias (2): 5G RedCap -> 5G, X2 -> dial-up.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/internet-access-technology.md: 8.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
