# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: certificate authority, root certificate, TLS, SSL, CA.

## certificate-authority

22 candidates; 14 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Let's Encrypt | 0 | 1 | 7 | 0.80 | off-by-one | judge | off-by-one | — |
| Google Trust Services | 2 | 8 | 56 | 0.80 | npe | counts | npe | — |
| Amazon Trust Services | 1 | 4 | 7 | 0.80 | leak | judge | leak | — |
| Network Solutions | 0 | 1 | 1 | 0.53 | race | judge | race | — |
| DigiCert | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Verisign | 0 | 0 | 1 | 0.13 | npe | judge | npe | — |
| Symantec | 0 | 0 | 1 | 0.13 | leak | judge | leak | — |
| DigiNotar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eMudhra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entrust ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Equifax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoTrust ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GlobalSign ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| GoDaddy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| IdenTrust ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PKIoverheid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StartCom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Thawte ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sectigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TrustCor | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| WoSign ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Certum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/certificate-authority.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (TrustCor; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/certificate-authority.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 22 of 74 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 13/16 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 23/57 (40%); 0 Inbox-only, 34 added to the Inbox; misses: SSL.com, Buypass, Actalis, HARICA, Microsec, D-Trust, Telia, Microsoft, SwissSign, Telekom Security, FNMT-RCM, Certipost ... (design/recall/certificate-authority-probe.md) |
| link coverage | PASS | 16/22 answers have an article (16 found now) (73%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | WARN | 22 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 5 | 5 |
| Race condition | 3 | 3 |
| Heisenbug | 3 | 3 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 34 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/certificate-authority.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: TrustCor**: cautionary: Browsers distrusted TrustCor in 2022 after reports linked its owners to Measurement Systems, a spyware-SDK firm tied to US defense contracting.
- **Works on my machine: none**: None of the proposed names passes all three tests. DigiNotar, Thawte and StartCom are sincere answers that ordinary tech-literate players know, so typing them signals nothing. WoSign is a deep cut but has no real in-joke reputation as the clever answer.

Contenders:

- Bit Flip: WoSign: cautionary: WoSign was distrusted in 2016 after investigators found it had backdated SHA-1 certificates to evade the SHA-1 deprecation deadline and had secretly acquired StartCom.
- Bit Flip: DigiNotar: cautionary: In 2011 attackers breached DigiNotar and issued a fraudulent *.google.com certificate that was used to intercept Iranian users' traffic, and the company went bankrupt within weeks.
- Works on my machine: DigiNotar: Players would type it to show they know the 2011 Dutch CA breach that led to its collapse, but most tech-literate players know it, so it likely fails the sincere-answer test.
- Works on my machine: WoSign: Players would type it to show they know the backdating and StartCom-acquisition scandal behind the 2016 distrust, but it is a specialist fact with no widely shared in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## certificate-authority
_Name a certificate authority_

Works on my machine:
- [ ] DigiNotar
- [ ] StartCom
- [ ] Thawte
- [ ] WoSign
- [ ] other: 

Bit Flip:
- [ ] PKIoverheid
- [ ] eMudhra
- [ ] Equifax
- [ ] TrustCor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 2 |
| filter | done | 14 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 28 |
| aliases | done | 5 |
| recall | done | 69 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:59 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): SSL.com, Buypass, Actalis, HARICA, Microsec, D-Trust, Telia, Microsoft, SwissSign, Telekom Security, FNMT-RCM, Certipost, Chunghwa Telecom, Government of Taiwan GRCA, Hongkong Post, Kamu SM, ACCV, RapidSSL, QuoVadis, Baltimore CyberTrust, USERTrust, AddTrust, Trustwave, Digital Signature Trust, CNNIC, Camerfirma, Certinomis, TurkTrust, e-Tugra, NetLock, ZeroSSL, TrustAsia.
- Folded into an existing answer as an alias (1): PositiveSSL -> Sectigo.
- Rejected to design/inbox-rejected/certificate-authority.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:44 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (42): India CCA, ANSSI, AOL, AffirmTrust, Atos, BJCA, CFCA, Certainly, Certicámara, Certigna, Certplus, ComSign, Consorci AOC, Cybertrust Japan, Disig, E-Güven, Firmaprofesional, GDCA, GLOBALTRUST, GTE CyberTrust, Izenpe, Krajowa Izba Rozliczeniowa, NAVER Cloud Trust Services, OISTE, PROCERT, SECOM Trust Systems, SHECA, Swisscom, TC TrustCenter, TWCA, TunTrust, ValiCert, XRamp, beTRUSTed, certSIGN, iTrusChina, Cybertrust Japan / JCSI, Deutsche Telekom Security, Government of Hong Kong, Government of Turkey, Krajowa Izba Rozliczeniowa S.A. (KIR), Telia Company.
- Folded into an existing answer as an alias (5): AlphaSSL -> GlobalSign, Entrust.net -> Entrust, EssentialSSL -> Sectigo, InstantSSL -> Sectigo, OISTE WISeKey -> OISTE.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/certificate-authority.md: 0.
- Left for you in the Inbox: 6 (0 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
