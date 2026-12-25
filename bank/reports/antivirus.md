# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: antivirus, anti-virus, malware.

## antivirus

54 candidates; 41 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Norton AntiVirus | 0 | 2 | 5 | 0.80 | off-by-one | judge | off-by-one | — |
| ClamAV | 0 | 1 | 3 | 0.74 | npe | judge | npe | — |
| Disinfectant | 0 | 1 | 2 | 0.67 | bitflip | pin | heisenbug | — |
| Sophos | 0 | 1 | 2 | 0.67 | leak | judge | leak | — |
| ESET NOD32 | 0 | 1 | 0 | 0.40 | npe | judge | npe | — |
| G Data CyberDefense | 0 | 0 | 4 | 0.40 | leak | judge | leak | — |
| Microsoft Defender Antivirus | 0 | 0 | 6 | 0.40 | off-by-one | judge | off-by-one | — |
| Kaspersky Anti-Virus | 0 | 0 | 3 | 0.34 | off-by-one | judge | off-by-one | — |
| 360 Total Security | 0 | 0 | 2 | 0.27 | leak | judge | leak | — |
| Bitdefender | 0 | 0 | 2 | 0.27 | npe | judge | npe | — |
| Avira | 0 | 0 | 1 | 0.17 | npe | judge | npe | — |
| F-Secure | 0 | 0 | 1 | 0.17 | leak | judge | leak | — |
| McAfee | 0 | 0 | 1 | 0.17 | off-by-one | judge | off-by-one | — |
| AOL Active Virus Shield ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AVG AntiVirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Avast Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ClamTk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ClamWin Free Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Comodo Internet Security ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dr Solomon's Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dr.Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DriveSentry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| F-PROT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ad-Aware ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IObit Malware Fighter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Immunet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intego ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSAV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Malwarebytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Microsoft Security Essentials ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mks vir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NANO Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Norton Power Eraser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Panda Cloud Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Prevx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quick Heal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Surfshark Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThunderByte Antivirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trend Micro Internet Security ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vba32 AntiVirus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VirusBuster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Webroot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Live OneCare ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Safety Scanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Malicious Software Removal Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SUPERAntiSpyware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spybot – Search & Destroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CounterSpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CA Anti-Spyware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpySubtract ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacScan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symantec Endpoint Protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Norton AntiBot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:55 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/antivirus.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Disinfectant; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/antivirus.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 53, pass B kept 53 of 527 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | head 13/16 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 38/71 (54%); 0 Inbox-only, 33 added to the Inbox; misses: VIPRE, Norman Virus Control, eTrust Antivirus, AVP, Emsisoft Anti-Malware, Baidu Antivirus, XProtect, Forefront Client Security, ClamXAV, Clam Sentinel, Sophie, Linux Malware Detect ... (design/recall/antivirus-probe.md) |
| link coverage | PASS | 51/53 answers have an article (51 found now) (96%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 53 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 14 | 14 |
| Race condition | 18 | 18 |
| Heisenbug | 9 | 9 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/antivirus.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Disinfectant**: other: Disinfectant was a free classic Mac antivirus written and maintained by John Norstad of Northwestern University until he discontinued it in 1998, and it was the standard Mac virus tool of its era.
- **Works on my machine: none**: No candidate passes all three tests: ClamAV, Dr Solomon's, Spybot and Quick Heal are sincere or merely deep-cut answers with no nameable in-joke reputation.

Contenders:

- Bit Flip: MSAV: first: MS-DOS 6.0 (1993) bundled Microsoft Anti-Virus (MSAV), a licensed version of Central Point Anti-Virus, so Microsoft shipped antivirus in its OS more than a decade before Windows Defender.
- Bit Flip: Windows Live OneCare: cautionary: Microsoft's paid Windows Live OneCare suite failed Virus Bulletin's VB100 certification and finished last in AV-Comparatives detection tests in 2007, and Microsoft discontinued it in 2009 in favour of the free Microsoft Security Essentials.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## antivirus
_Name an antivirus program_

Works on my machine:
- [ ] Dr Solomon's Antivirus
- [ ] ThunderByte Antivirus
- [ ] Quick Heal
- [ ] ClamAV
- [ ] Dr.Web
- [ ] Spybot Search & Destroy
- [ ] other: 

Bit Flip:
- [ ] Disinfectant
- [ ] MSAV
- [ ] Mks vir
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 43 |
| aliases | done | 11 |
| recall | done | 88 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:02 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): VIPRE, Norman Virus Control, eTrust Antivirus, Emsisoft Anti-Malware, Baidu Antivirus, XProtect, ClamXAV, Clam Sentinel, Sophie, Linux Malware Detect, Moon Secure Antivirus, Central Point Anti-Virus, IBM AntiVirus, Vet, Virex, VirusChecker, VirusZ, HitmanPro, AdwCleaner, Kaspersky Virus Removal Tool, Dr.Web CureIt!, McAfee Stinger, Trend Micro HouseCall, Emsisoft Emergency Kit, Lookout, Avast Mobile Security, Kaspersky Mobile Security, CM Security, Norton Mobile Security, Dr.Web Light.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/antivirus.md: 0.
- Left for you in the Inbox: 4 (3 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:37 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (48): Symantec Endpoint Protection, Forefront Client Security, Integrity Master, 360 Security, ALYac, Agax, AhnLab V3, AIDSTEST, Arcabit, Armadito, Bkav, ComboFix, Command AntiVirus, FluShot Plus, Gatekeeper, Google Play Protect, Heimdal, Huorong, Hypatia, IKARUS anti.virus, ImunifyAV, InVircible, Jiangmin Antivirus, K7 Antivirus, Kingsoft Antivirus, NQ Mobile Security, OpenAntiVirus, PC Matic, Rising Antivirus, Rival, RogueKiller, Smadav, Tencent PC Manager, Total Defense, TotalAV, TrustPort Antivirus, Ultimate Virus Killer, Untouchable, VT-Schutz, Vi-Spy, ViRobot, Virus Detective, Virus Rx, VirusExecutor, VirusX, Xtruder, Zillya!, Zoner AntiVirus.
- Folded into an existing answer as an alias (10): AntiViral Toolkit Pro -> Kaspersky Anti-Virus, Avira Antivirus Security -> Avira, Bitdefender Mobile Security -> Bitdefender, ESET Mobile Security -> ESET NOD32, ESET Online Scanner -> ESET NOD32, Kaspersky Rescue Disk -> Kaspersky Anti-Virus, Symantec AntiVirus for Macintosh -> Norton AntiVirus, VIRx -> Virex, K7 Total Security -> K7 Antivirus, NetQin Mobile Antivirus -> NQ Mobile Security.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/antivirus.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
