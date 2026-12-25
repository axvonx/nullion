# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: outage, down, crash, failure.

## it-outage

41 candidates; 36 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Facebook outage | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| CrowdStrike outage | 0 | 1 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| Dyn DDoS | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| 2017 AWS S3 outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cloudflare outage (2019) ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fastly outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Healthcare.gov launch ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PlayStation Network outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Optus outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GitLab database deletion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 2021 AWS us-east-1 outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AWS DynamoDB DNS outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS Kinesis outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS Elastic Load Balancer outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2012 Azure leap day outage | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Cloudflare outage (2020) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloudflare outage (2022) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Cloud Service Control outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2014 Google outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2021 Slack outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 2021 Roblox outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2022 Rogers outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 2015 Stripe outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2014 Joyent outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Etsy multicast outage (2012) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atlassian outage (2022) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GitHub outage (2018) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2016 Stack Exchange outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2013 Twilio outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Basecamp outage (2018) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strava upload outage (2014) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salesforce outage (2016) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heroku outage (2023) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2012 RBS Group outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sentry outage (2015) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1990 AT&T long-distance crash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2018 Allegro outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 2009 Google blacklist outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ARPANET routing collapse | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| 2019 Mozilla add-on outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Steam outage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## it-outage
_Name a famous IT outage_

Works on my machine:
- [ ] Joyent outage (2014)
- [ ] Twilio outage (2013)
- [ ] Strava upload outage (2014)
- [ ] 2017 GitLab database deletion
- [ ] 2016 Dyn DDoS
- [ ] 2012 Azure leap day outage
- [ ] other: 

Bit Flip:
- [ ] Sentry outage (2015)
- [ ] Basecamp outage (2018)
- [ ] AWS Kinesis outage
- [ ] 2014 Joyent outage
- [ ] 2009 Google blacklist outage
- [ ] ARPANET routing collapse
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 7 |
| obvious | done | 10 |
| recall | failed | 157 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## it-outage
_Name a famous IT outage_

Works on my machine:
- [ ] Joyent outage (2014)
- [ ] Twilio outage (2013)
- [ ] Strava upload outage (2014)
- [ ] 2017 GitLab database deletion
- [ ] 2016 Dyn DDoS
- [ ] 2012 Azure leap day outage
- [ ] other: 

Bit Flip:
- [ ] Sentry outage (2015)
- [ ] Basecamp outage (2018)
- [ ] AWS Kinesis outage
- [ ] 2014 Joyent outage
- [ ] 2009 Google blacklist outage
- [ ] ARPANET routing collapse
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 7 |
| obvious | done | 10 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 10/20 also have an acceptable tier. Not members: Leap second outage 2012 (Named by its cause (the leap second), not by who went down, so it reads as a generic description rather than a named incident under the spec. Real incident from memory, but the name fails the spec. Tier would also be race or heisenbug, not npe.).

## Pipeline report

Generated 2026-11-29 18:32 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine PINNED BY AN LLM (ARPANET routing collapse; 2012 Azure leap day outage): the owner vets them
- scripts/bank/obvious-draft/it-outage.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 35, pass B kept 26 of 485 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 56/60 real probe answers playable (93%); 0 Inbox-only, 4 added to the Inbox; misses: AWS us-east-1 outage 2021, Allegro outage 2018, AWS ELB outage 2012, Azure Leap Day outage 2012 (design/recall/it-outage-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 9/77 answers have a verified link (12%); prompt link no |
| precision | PASS | 19/20 sampled answers are members (95%), 10/20 with acceptable tier |
| answer count | PASS | 77 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 42 | 42 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 29 | 29 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## it-outage
_Name a famous IT outage_

Works on my machine:
- [ ] Joyent outage (2014)
- [ ] Twilio outage (2013)
- [ ] Strava upload outage (2014)
- [ ] 2017 GitLab database deletion
- [ ] 2016 Dyn DDoS
- [ ] 2012 Azure leap day outage
- [ ] other: 

Bit Flip:
- [ ] Sentry outage (2015)
- [ ] Basecamp outage (2018)
- [ ] AWS Kinesis outage
- [ ] 2014 Joyent outage
- [ ] 2009 Google blacklist outage
- [ ] ARPANET routing collapse
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 7 |
| obvious | done | 10 |
| recall | done | 7 |
| dupes | done | 0 |
| links | done | 13 |
| precision | done | 37 |
| report | running |  |

## Re-source report

2026-11-30 08:42 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 75 -> 75 (0 added). Scope: existing.
- Head recall (probe of 41): 22 -> 22 playable. Still missed (no source names them; add by hand if they belong): 2011 AWS EBS outage, 2021 Akamai outage, 2012 GoDaddy outage, Gmail outage, 2011 BlackBerry outage, 2000 Yahoo DDoS, 2010 McAfee outage, 2024 AT&T outage, 2018 CenturyLink outage, SimCity 2013 launch, 2015 Target Cyber Monday outage, 2018 Amazon Prime Day outage, 2014 Christmas DDoS, 2008 Amazon S3 outage, Southwest meltdown, 2016 Delta outage, 2017 British Airways outage, 2012 RBS outage, 2015 NYSE halt.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 5,425 tokens in, 18,598 out; 71 s wall (memory 70s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 13:29 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 12.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): 2008 submarine cable disruption, Sidekick data loss (2009), Kyivstar cyberattack (2023), 2024 Internet outage in Africa, Kadokawa and Niconico cyberattack (2024), AS 7007 incident, Collins Aerospace cyberattack (2025), Viasat hack (2022).
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 1.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:42 UTC (Sonnet; its 13 unsure to Opus, which answered 12; precision check 1/9; flagged (stayed in the Inbox): Bank of Queensland (Bare company name with no incident identified; the evidence is just a bank name on a bugs list, and the scope needs a named incident (who plus year).); Collins Aerospace (Bare vendor name. The 2025 MUSE check-in ransomware outage is real, but this answer names no incident, and it is a cyberattack remembered for airport disruption; it needs the year and incident name.); Colonial Pipeline ransomware attack (2021) (Ransomware attack remembered for the fuel disruption and ransom, not a computer service going down; out as malware, an attack on an operational system.); Atlanta ransomware attack (2018) (Ransomware attack remembered for the intrusion and extortion. The scope excludes malware outbreaks remembered for the attack rather than an outage, although services did go down; it is borderline and leans out.); Jaguar Land Rover cyberattack (2025) (Cyberattack remembered for the production shutdown and the breach, a malware or ransomware incident rather than an IT service outage; leans out of scope.); YouTube (Bare platform name with no incident. The 2018 YouTube outage and the 2008 Pakistan BGP hijack are the real ones, so a year is needed; the CCP Games line is unrelated.); Wikipedia (Not an outage; the site name appears only as a stray fragment in source lists. Not a named incident.); United Airlines (Bare company name; United had several incidents (2015 and 2019 groundings, 2023). Does not identify one incident, and the scope requires the year when a company had several.))

- Accepted into their suggested tiers as (auto), no source names them (1): February 2010 Australian cyberattacks.
- Folded into an existing answer as an alias (1): X -> Fail Whale.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 4.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:35 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): AT&T long-distance crash 1990, Amazon Prime Day 2018, Australian Census 2016, CenturyLink Level 3 outage 2020, Cloudflare outage 2013, Code Spaces 2014, DBS outage 2023, Danger Sidekick data loss 2009, Disney+ launch, FAA NOTAM outage 2023, Facebook outage 2010, Facebook outage 2019, Google BGP leak 2018, Google outage 2020, Microsoft 365 outage 2023, NATS flight plan failure 2023, Rackspace Exchange outage 2022, Reddit Pi Day outage 2023, Salesforce outage 2019, Symantec Norton update bricks Chinese Windows XP 2007, Verizon BGP leak 2019, Verizon outage 2024, Visa outage 2018, WhatsApp outage 2022, YouTube outage 2018.
- Folded into an existing answer as an alias (1): GitLab database deletion 2017 -> GitLab database deletion.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 1.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Target Cyber Monday 2015, Xbox Live and PSN Christmas DDoS 2014, Pakistan YouTube BGP hijack.
- Folded into an existing answer as an alias (1): AWS S3 outage 2017 -> 2017 AWS S3 outage.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:55 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): AOL outage (1996), AS7007 incident (1997), Alaska Airlines outage (2025), Alibaba Cloud Hong Kong outage (2022), Battle.net DDoS (2016), BlackBerry outage (2007), British Airways IT failure (2017), Canada immigration site crash (2016), CenturyLink 911 outage (2018), CenturyLink outage (2020), ChatGPT outage (June 2025), Chromecast outage (2025), Cloudflare outage (November 2025), Comair crew scheduling crash (2004), DBS outage (2021), Datadog outage (2023), FCC comment system outage (2017), Final Fantasy XIV DDoS (2023), Final Fantasy XIV Error 2002 (2021), GTA Online launch (2013), Galaxy IV pager outage (1998), Gmail outage (2009), Google Cloud outage (June 2025), Halo: The Master Chief Collection launch (2014), Heathrow Terminal 5 baggage failure (2008), IRS Tax Day outage (2018), Iowa caucus app failure (2020), KDDI outage (2022), Kakao outage (2022), London Ambulance Service dispatch failure (1992), Mafiaboy attacks (2000), McAfee DAT 5958 update (2010), Michael Jackson death traffic (2009), Mizuho Bank outages (2021), NATS outage (2023), NTT Docomo outage (2021), O2 outage (2018), Oculus Rift certificate expiry (2018), OpenAI outage (2024), Robinhood outage (2020), Roblox outage (2021), Rogers outage (2022), Skype outage (2007), SoftBank outage (2018), South Korea data center fire (2025), Southwest Airlines outage (2016), Square outage (2023), Starlink outage (2025), T-Mobile outage (2020), Target Missoni crash (2011), Ticketmaster Eras Tour presale crash (2022), Visa Europe outage (2018), World of Warcraft: Warlords of Draenor launch (2014), YouTube Pakistan hijack (2008), Zengin system outage (2023), eBay outage (1999).
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Galaxy IV satellite failure (1998) -> Galaxy IV pager outage (1998), Ticketmaster Eras Tour presale (2022) -> Ticketmaster presale crash 2022.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/it-outage.md: 8.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
