# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: data breach, breach, leak, hack.

## data-breach

127 candidates; 84 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Target | 4 | 20 | 768 | 0.80 | npe | counts | off-by-one | — |
| Twitter | 0 | 11 | 22 | 0.80 | npe | counts | leak | — |
| Facebook | 0 | 5 | 31 | 0.77 | npe | counts | npe | — |
| Equifax | 0 | 6 | 7 | 0.67 | off-by-one | judge | off-by-one | — |
| LinkedIn | 0 | 3 | 9 | 0.58 | off-by-one | judge | off-by-one | — |
| eBay | 0 | 4 | 3 | 0.51 | npe | judge | npe | — |
| SolarWinds | 0 | 2 | 6 | 0.47 | leak | judge | leak | — |
| 2026 Canvas data breach | 0 | 2 | 4 | 0.43 | race | judge | race | — |
| Canva | 0 | 2 | 4 | 0.43 | race | judge | race | — |
| Dropbox | 0 | 1 | 7 | 0.41 | leak | judge | leak | — |
| LastPass | 0 | 2 | 3 | 0.40 | leak | judge | leak | — |
| Capital One | 0 | 1 | 5 | 0.37 | npe | judge | npe | — |
| OPM | 0 | 4 | 0 | 0.33 | npe | judge | npe | — |
| TJX | 0 | 2 | 1 | 0.31 | race | judge | race | — |
| Reddit | 0 | 0 | 9 | 0.29 | leak | judge | leak | — |
| T-Mobile | 0 | 1 | 2 | 0.28 | leak | judge | leak | — |
| 23andMe | 0 | 1 | 2 | 0.28 | leak | judge | leak | — |
| Medibank | 0 | 1 | 2 | 0.28 | leak | judge | leak | — |
| ChoicePoint | 0 | 2 | 0 | 0.23 | race | judge | race | — |
| Adobe | 0 | 0 | 4 | 0.21 | off-by-one | judge | off-by-one | — |
| Yahoo | 0 | 0 | 3 | 0.18 | off-by-one | judge | off-by-one | — |
| RockYou | 0 | 0 | 3 | 0.18 | leak | judge | leak | — |
| Home Depot | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| Sony PlayStation Network | 0 | 1 | 0 | 0.14 | npe | judge | npe | — |
| Panama Papers | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| British Airways | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| TalkTalk | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Michaels | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Uber | 0 | 0 | 2 | 0.14 | npe | judge | npe | — |
| Collection #1 | 0 | 0 | 2 | 0.14 | leak | judge | leak | — |
| Optus | 0 | 0 | 2 | 0.14 | leak | judge | leak | — |
| AT&T | 0 | 0 | 2 | 0.14 | leak | judge | leak | — |
| MOVEit | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Paradise Papers | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Snowflake | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| JPMorgan Chase | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Ticketmaster | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Staples | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Evernote | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Deloitte | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Clearview AI | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Microsoft Exchange Server data breach | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Ashley Madison ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Marriott ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sony Pictures ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pandora Papers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MySpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Democratic National Committee email leak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Podesta emails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MGM Resorts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zappos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neiman Marcus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wendy's ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LivingSocial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gawker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Friend Finder Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MyHeritage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dubsmash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wattpad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heartland Payment Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anthem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exactis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Verifications.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| National Public Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stratfor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlueLeaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Football Leaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swiss Leaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Suisse Secrets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syria Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uber Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fishrot Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xinjiang Police Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shanghai police database leak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zhenhua Data leak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Climatic Research Unit email controversy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sarah Palin email hack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2017 Macron e-mail leaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCLeaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| United Kingdom child benefit data breach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Commission on Elections data breach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DataSpii ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quest Diagnostics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LifeLabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Desjardins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Latitude Financial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediSecure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Community Health Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Excellus BlueCross BlueShield ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SingHealth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Global Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hannaford Brothers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VTech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CardSystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Premera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Change Healthcare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vastaamo | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Tumblr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zynga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Accellion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Korea Credit Bureau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benesse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dai Nippon Printing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cutout.Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dedalus Biologie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Okta support system ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RockYou2021 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Experian ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| First American Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nintendo data leak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I-Soon leak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| British Library cyberattack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kido International cyberattack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HWL Ebsworth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ticketfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Essar leaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abu Dhabi Secrets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surkov leaks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2023 Consumer Financial Protection Bureau data breach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2026 FBI data breach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ManageMyHealth data breach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twitch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Twilio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Health Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Medical Informatics Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/data-breach.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Vastaamo; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/data-breach.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 106, pass B kept 116 of 902 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 30/35 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 58/78 (74%); 0 Inbox-only, 20 added to the Inbox; misses: IRS Get Transcript, US voter database leak, Aadhaar data leak, COMELEC leak, Israel voter registry leak, Turkish citizenship database leak, Badoo, Kaseya, Codecov, Mailchimp, Blackbaud, Anti Public ... (design/recall/data-breach-probe.md) |
| link coverage | PASS | 55/126 answers have an article (55 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 126 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 31 | 31 |
| Race condition | 58 | 58 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 22 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/data-breach.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Vastaamo**: cautionary: The attacker who stole Vastaamo's psychotherapy records extorted the patients themselves in 2020, demanding bitcoin to keep their therapy notes private, and leaked records on Tor.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: RockYou: Strongest case against: RockYou is among the most-cited breaches in tech news and security courses, so a tech-literate player would type it sincerely, and while rockyou.txt is a famous wordlist, citing it is a standard textbook answer rather than a joke or in-joke, so the case holds and it is dropped.

Contenders:

- Bit Flip: Sarah Palin email hack: cautionary: In 2008 student David Kernell took over Sarah Palin's Yahoo Mail account by resetting its password, answering the security questions with her birthdate, ZIP code and where she met her husband, all found through public searches, and was convicted in 2010.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## data-breach
_Name a data breach_

Works on my machine:
- [ ] Collection #1
- [ ] Heartland Payment Systems
- [ ] RockYou
- [ ] Collection No. 1
- [ ] TJX
- [ ] other: 

Bit Flip:
- [ ] Vastaamo
- [ ] CardSystems
- [ ] Cutout.Pro
- [ ] DataSpii
- [ ] Fishrot Files
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 32 |
| aliases | done | 23 |
| recall | done | 89 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Cutout.Pro, Dedalus Biologie, 2026 FBI data breach, IRS Get Transcript, US voter database leak, Aadhaar data leak, COMELEC leak, Israel voter registry leak, Badoo, Codecov, Mailchimp, Blackbaud, Anti Public, Exploit.in, BreachCompilation, Mother of All Breaches, Naz.API, Cit0day, ALIEN TXTBASE, Hacking Team.
- Folded into an existing answer as an alias (1): Collections #2-5 -> Collection #1.
- Rejected to design/inbox-rejected/data-breach.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:48 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): Turkish citizenship database leak, Advocate Health Care, Apollo, Bahamas Leaks, Banner Health, BigBasket, Bitly, BlueKai, Bulgarian National Revenue Agency, CareFirst, Chegg, Chipotle, CircleCI, Cleo, Coinbase, Compilation of Many Breaches, Coupang, Dailymotion, Deep Root Analytics, Disqus, Edmodo, FinCEN Files, GoAnywhere, HCA Healthcare, Hyatt, Internet Archive, Kaiser Permanente, Kickstarter, Last.fm, Luanda Leaks, LuxLeaks, MCNA Dental, Microsoft Power Apps, MyFitnessPal, Neopets, Novaestrat, Offshore Leaks, Onliner Spambot, P.F. Chang's, People Data Labs, PharMerica, PowerSchool, Qantas, RockYou2024, SK Telecom, Salesloft Drift, Sally Beauty, Shanghai police database, Tea app, Tokopedia, UCLA Health, Wawa, Welltok.
- Folded into an existing answer as an alias (1): Luxembourg Leaks -> LuxLeaks.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/data-breach.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Sony, PlayStation Network breach, Rockstar Games.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/data-breach.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
