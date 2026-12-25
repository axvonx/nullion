# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: scam, fraud, phishing, con.

## online-scam

50 candidates; 31 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| phishing | 1 | 3055 | 794 | 0.80 | npe | counts | off-by-one | — |
| identity theft | 0 | 49 | 76 | 0.80 | npe | counts | off-by-one | — |
| credit card fraud | 0 | 658 | 232 | 0.80 | npe | counts | npe | — |
| romance scam | 0 | 32 | 14 | 0.61 | npe | counts | off-by-one | — |
| vishing | 0 | 21 | 14 | 0.57 | npe | counts | npe | — |
| 419 scam | 0 | 13 | 8 | 0.47 | leak | counts | npe | — |
| tech support scam ⚠ counts said leak | 0 | 11 | 9 | 0.47 | off-by-one | judge (override) | off-by-one | — |
| pretexting | 0 | 4 | 9 | 0.38 | leak | judge | leak | — |
| account takeover | 0 | 2 | 12 | 0.35 | leak | counts | leak | — |
| pump and dump | 0 | 2 | 11 | 0.34 | leak | counts | leak | — |
| pig butchering | 0 | 5 | 4 | 0.33 | leak | judge | leak | — |
| Ponzi scheme ⚠ counts said race | 0 | 0 | 20 | 0.28 | npe | judge (override) | npe | — |
| rental scam | 0 | 2 | 1 | 0.18 | leak | judge | leak | — |
| SIM swapping | 0 | 1 | 2 | 0.17 | leak | judge | leak | — |
| grandparent scam | 0 | 1 | 1 | 0.13 | leak | judge | leak | — |
| cheque fraud | 0 | 1 | 1 | 0.13 | leak | judge | leak | — |
| lottery scam | 0 | 0 | 2 | 0.10 | off-by-one | judge | off-by-one | — |
| pyramid scheme | 0 | 0 | 2 | 0.10 | npe | judge | npe | — |
| exit scam | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| brushing scam | 0 | 0 | 1 | 0.06 | bitflip | pin | race | — |
| black money scam | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| in-session phishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| overpayment scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| escrow scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| government impersonation scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| locksmith scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| moving scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| domain name scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| work-at-home scheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| blessing scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bride scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| can you hear me scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pension liberation fraud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| high-yield investment program ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| foreign exchange fraud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fortune telling fraud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| parcel mule scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIM closure fraud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fake antivirus scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| call forwarding scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fake job scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| mystery shopper scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fake debt collector scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| diploma mill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| directory scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iraqi dinar scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| recovery room scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Secret Sister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| microcap stock fraud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reloading scam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): tech support scam (counts said leak, now off-by-one), Ponzi scheme (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## online-scam
_Name a type of online scam_

Works on my machine:
- [ ] pig butchering
- [ ] SIM swapping
- [ ] exit scam
- [ ] carding
- [ ] Iraqi dinar scam
- [ ] grandparent scam
- [ ] Spanish Prisoner
- [ ] Carding
- [ ] Fake antivirus
- [ ] other: 

Bit Flip:
- [ ] black money scam
- [ ] tarmac scam
- [ ] in-session phishing
- [ ] blessing scam
- [ ] brushing scam
- [ ] Spanish prisoner scam
- [ ] recovery room scam
- [ ] directory scam
- [ ] Iraqi Dinar
- [ ] Recovery room
- [ ] Fraudulent directory solicitations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 32 |
| aliases | done | 8 |
| recall | failed | 76 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 16/20 also have an acceptable tier. Not members: moving scam (Mostly an in-person fraud by rogue movers, though fake moving companies are found online. Little evidence of a primarily online, phone or text channel, so I'm unsure it counts.), locksmith scam (A rogue locksmith scam is carried out in person; the online part is only the fake listing used to find victims, so the channel rule doesn't clearly cover it.).

## Pipeline report

Generated 2026-12-06 01:42 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/online-scam.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (brushing scam; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 57, pass B kept 58 of 1570 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | PASS | head 19/22 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 35/68 (51%); 33 Inbox-only, 0 added to the Inbox; misses: whaling, pharming, angler phishing, callback phishing, inheritance scam, fake loan scam, sextortion, military romance scam, virtual kidnapping scam, Hi Mum scam, wrong number scam, CEO fraud ... (design/recall/online-scam-probe.md) |
| link coverage | PASS | 36/59 answers have an article (36 found now) (61%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 16/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 13 | 13 |
| Race condition | 16 | 16 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/online-scam.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: brushing scam**: oddity: In July 2020, unsolicited seed packets mailed from China reached people across the US and other countries, and the USDA said they were probably part of a brushing scam.
- **Works on my machine: none**: Every candidate is either a textbook or news-headline answer (phishing, 419 scam, pig butchering, SIM swapping, Ponzi scheme) that players type sincerely, or an obscure type with no in-joke reputation, so none passes all three tests.

Contenders:

- Bit Flip: exit scam: cautionary: In March 2015, the administrators of the Evolution darknet market vanished with about $12 million in users' bitcoin escrow.
- Bit Flip: Secret Sister: other: In 2015 the Better Business Bureau warned that Facebook's viral 'Secret Sister' gift exchange is an illegal pyramid scheme, a form of chain-letter gambling.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## online-scam
_Name a type of online scam_

Works on my machine:
- [ ] pig butchering
- [ ] SIM swapping
- [ ] exit scam
- [ ] carding
- [ ] Iraqi dinar scam
- [ ] grandparent scam
- [ ] Spanish Prisoner
- [ ] Carding
- [ ] Fake antivirus
- [ ] other: 

Bit Flip:
- [ ] black money scam
- [ ] tarmac scam
- [ ] in-session phishing
- [ ] blessing scam
- [ ] brushing scam
- [ ] Spanish prisoner scam
- [ ] recovery room scam
- [ ] directory scam
- [ ] Iraqi Dinar
- [ ] Recovery room
- [ ] Fraudulent directory solicitations
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 32 |
| aliases | done | 8 |
| recall | done | 6 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:01 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): whaling, pharming, angler phishing, callback phishing, inheritance scam, fake loan scam, sextortion, military romance scam, virtual kidnapping scam, Hi Mum scam, wrong number scam, CEO fraud, package delivery scam, vendor email compromise, safe account scam, authorised push payment fraud, synthetic identity fraud, fake giveaway, fake shop scam, fake invoice scam, task scam, crypto giveaway scam, affinity fraud, boiler room scam, binary options scam, address poisoning, non-delivery scam, fake charity scam, card-not-present fraud, gift card scam, chargeback fraud, crowdfunding scam.
- Folded into an existing answer as an alias (1): port-out scam -> SIM swapping.
- Rejected to design/inbox-rejected/online-scam.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:16 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (59): AI voice cloning scam, Ad fraud, Affiliate fraud, Approval phishing, Bitcoin ATM scam, Browser-in-the-browser, Car warranty scam, Chinese police scam, Click fraud, ClickFix, Cloud mining scam, Consent phishing, Credit repair scam, Debt relief scam, Fake ICO, Fake airdrop, Fake review scam, Government grant scam, Honeypot scam, Medicare scam, Money mule scam, Mortgage relief scam, One-ring scam, Payroll diversion, Phone cramming, Premium-rate number scam, Puppy scam, Refund fraud, SMS pumping, Student loan forgiveness scam, Subscription trap, Tax refund scam, Telephone slamming, Timeshare scam, Vacation scam, Vehicle scam, Courier fraud, Deepfake investment scam, Deepfake scam, Digital arrest scam, Fake airdrop scam, Fake check scam, Fake crypto exchange, Honeypot token, Ice phishing, Loan app scam, Mandate fraud, Pet scam, Premium rate scam, Refund scam, Robocall scam, Seed phrase phishing, Ticket scam, Toll scam, Triangulation fraud, Utility scam, Voice cloning scam, Wallet drainer, Wangiri.
- Folded into an existing answer as an alias (2): Ore ore sagi -> grandparent scam, Crypto ATM scam -> Bitcoin ATM scam.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/online-scam.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
