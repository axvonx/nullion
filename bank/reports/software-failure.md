# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## software-failure

16 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Heartbleed | 0 | 29 | 13 | 0.80 | npe | counts | npe | — |
| POODLE ⚠ counts said npe | 0 | 12 | 8 | 0.80 | race | judge (override) | race | — |
| Log4Shell | 0 | 4 | 14 | 0.65 | npe | counts | npe | — |
| KRACK ⚠ counts said npe | 0 | 12 | 2 | 0.60 | race | judge (override) | race | — |
| Hertzbleed | 0 | 5 | 2 | 0.48 | heisenbug | judge | heisenbug | — |
| Therac-25 | 0 | 3 | 1 | 0.34 | womm | pin | race | — |
| Shellshock | 0 | 2 | 1 | 0.30 | npe | judge | npe | — |
| Stagefright | 0 | 1 | 1 | 0.23 | leak | judge | leak | — |
| Ripple20 | 0 | 1 | 1 | 0.23 | bitflip | pin | heisenbug | — |
| Zerologon | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| Cloudbleed ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dirty COW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlueKeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Metafile vulnerability ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrintNightmare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DROWN attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): KRACK (counts said npe, now race), POODLE (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## software-failure
_Name a software failure_

Works on my machine:
- [ ] Therac-25
- [ ] Heartbleed
- [ ] Dirty COW
- [ ] Zerologon
- [ ] other: 

Bit Flip:
- [ ] Cloudbleed
- [ ] Windows Metafile vulnerability
- [ ] Zerologon
- [ ] Hertzbleed
- [ ] Ripple20
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 9 |
| aliases | done | 10 |
| recall | failed | 126 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## software-failure
_Name a software failure_

Works on my machine:
- [ ] Therac-25
- [ ] Heartbleed
- [ ] Dirty COW
- [ ] Zerologon
- [ ] other: 

Bit Flip:
- [ ] Cloudbleed
- [ ] Windows Metafile vulnerability
- [ ] Zerologon
- [ ] Hertzbleed
- [ ] Ripple20
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 9 |
| aliases | done | 10 |
| recall | failed | 1 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): Knight Capital 2012 trading loss, Boeing 737 MAX MCAS, Denver International Airport baggage system, Mariner 1, Mars Polar Lander, Horizon Post Office scandal, Qantas Flight 72, London Ambulance Service CAD failure, Phobos 1, Clementine, Spectre, Meltdown, goto fail bug, Mars Pathfinder priority inversion, Pentium F00F bug, Zombieload, Cyrix coma bug, Intel 386 multiply bug, LazyFP, Foreshadow, Retbleed, Downfall, Patriot missile Dhahran failure, Ping of death, Zune 30GB leap year bug, Excel gene name bug, Apollo 1202 alarm, Dirty Pipe, Bitcoin value overflow incident, Ghost glibc vulnerability.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): GPS week number rollover.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:15 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Knight Capital.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Year 2038 problem, 2018 Hawaii false missile alert, Post Office Horizon scandal, Healthcare.gov launch failure, 2010 Flash Crash, Northeast blackout of 2003, 1983 Soviet nuclear false alarm incident, Debian OpenSSL weak key bug, Corrupted Blood incident, Dhahran Patriot failure, F-22 Raptors date line failure, Knight Capital Group, London Ambulance Service CAD system failure, Minus World, MissingNo., Schiaparelli Mars lander, USS Yorktown smart ship incident, Toyota unintended acceleration, Vancouver Stock Exchange index rounding error, Red Ring of Death.
- Folded into an existing answer as an alias (1): Mars Pathfinder -> Mars Pathfinder priority inversion.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): Universal Credit (Listed as a failed software project, but the name is of a UK welfare benefit program itself, not a named failure; ambiguous namesake, so reject as not a specific failure name.); Moth in the machine (Refers to the Grace Hopper first-computer-bug anecdote; it is a story/phrase, not a software failure with its own name, and the listed phrase is a prose fragment.))

- Accepted into their suggested tiers as (auto), no source names them (22): Robodebt, CryoSat-1, Mars Global Surveyor, Boeing 737 MAX, Cover Oregon, Customer Account Data Engine, Digital Media Initiative, Expeditionary Combat Support System, HealthCare.gov, INCIS, LASCAD, NHS Connecting for Health, Queensland Health Payroll System, Oko early-warning false alarm, TAURUS, The DAO, The Surrey Integrated Reporting Enterprise Network, Wessex Health Authority, e-Borders, eHealth Ontario, goto fail, Sudden unintended acceleration.
- Folded into an existing answer as an alias (1): Dhahran Patriot missile failure -> Patriot missile Dhahran failure.
- Rejected to design/inbox-rejected/software-failure.md: 3.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Sony BMG copy protection rootkit scandal (Listed on Wikipedia's List of software bugs, but it was a deliberate DRM rootkit and security scandal, not a software failure. Scope excludes attacks and breaches as such. The tier 'Memory leak' is also wrong.))

- Accepted into their suggested tiers as (auto), no source names them (8): Moth in the machine, 2009 Sidekick data loss, 2024 Commercial Bank of Ethiopia glitch incident, ACropalypse, British Post Office scandal, Chrysler Comprehensive Compensation System, Death of Elaine Herzberg, npm left-pad incident.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:46 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): A2LL, Hitomi, Windows Genuine Advantage, Copy Fail.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 9.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:56 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): AMD Barcelona TLB bug, Airbus A400M Seville crash, Bank of New York 1985 computer failure, Boeing Starliner OFT, Excel COVID-19 case loss, F-22 International Date Line, Phobos-Grunt, Haswell TSX bug, Intel Cougar Point SATA bug, Panama radiation therapy overdoses, Ryzen segfault bug, Skylake hyperthreading bug, Sleipner A platform collapse, Titan IV Centaur failure, USS Yorktown smart ship failure, Windows 95 49.7 day bug, Y2K22 Exchange bug.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:03 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): 2015 Seville Airbus A400M crash, AMD Phenom TLB bug, BATS IPO failure, Bitcoin March 2013 chain fork, Boeing 787 248-day bug, Boeing Starliner Orbital Flight Test, Cloudflare leap second bug, Cougar Point SATA bug, Donkey Kong kill screen, EVE Online boot.ini bug, F-22 International Date Line bug, Facebook IPO Nasdaq glitch, Far Lands, Hakuto-R Mission 1, Intel Atom C2000 clock failure, Intel Raptor Lake instability, Mars Global Surveyor loss, Microsoft Exchange Y2K22 bug, Novopay, Pac-Man kill screen, Panama radiotherapy accident, Parity multisig wallet freeze, Phoenix pay system, PlayStation 3 leap year bug, ROCA vulnerability, Schiaparelli EDM lander, Spirit rover flash memory anomaly, Titan IV B-32 Milstar failure, Vancouver Stock Exchange index error, Virtual Case File, Zenbleed, Zune 30 leap year bug, iPhone 1 January 1970 bug.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Pac-Man level 256 glitch -> Pac-Man kill screen, Y2K22 bug -> Y2K22 Exchange bug, Zune leap year bug -> Zune 30GB leap year bug.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-failure.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## software-failure
_Name a software failure_

Works on my machine:
- [ ] Therac-25
- [ ] Heartbleed
- [ ] Dirty COW
- [ ] Zerologon
- [ ] other: 

Bit Flip:
- [ ] Cloudbleed
- [ ] Windows Metafile vulnerability
- [ ] Zerologon
- [ ] Hertzbleed
- [ ] Ripple20
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 9 |
| aliases | done | 24 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Clementine (Name refers to the NASA mission, not a named failure; the software fault is not the named subject.).

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/software-failure.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Ripple20; Therac-25): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 12, pass B kept 15 of 576 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | head 19/21 common and mid probe answers playable (90%); all depths 41/43 (95%); 2 Inbox-only, 0 added to the Inbox; misses: Year 2038 problem, GPS week number rollover (design/recall/software-failure-probe.md) |
| link coverage | WARN | 6/51 answers have an article (0 found now) (12%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 51 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 11 | 11 |
| Race condition | 13 | 13 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/software-failure.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Ripple20**: A 2020 set of vulnerabilities in the obscure Treck TCP/IP library, found by Armis and embedded in many industrial and medical devices, so almost nobody would name it, yet it is real and documented.
- **Works on my machine: Therac-25**: The 1980s radiation-therapy machine whose software race conditions and missing hardware interlocks caused fatal overdoses, a story engineers retell in every software-safety course, so it reads as the clever answer.

Contenders:

- Bit Flip: Hertzbleed: A 2022 side-channel flaw where CPU dynamic frequency scaling leaks data, with a memorable name, but it is more of a security attack and more likely to be recognised than Ripple20.
- Bit Flip: Windows Metafile vulnerability: The 2005 WMF exploit that let a malicious image run code on any Windows machine that rendered it, a real and documented failure, but a generic descriptive name with little story appeal.
- Bit Flip: Cloudbleed: A 2017 Cloudflare memory-leak bug that exposed customer data in responses, well documented, but its name is a pun on Heartbleed and fairly familiar to security readers.
- Works on my machine: Heartbleed: A famous OpenSSL flaw with a catchy name and logo, but it is mainstream enough that it reads as a common answer rather than a show-off pick.
- Works on my machine: Dirty COW: A 2016 Linux kernel privilege-escalation bug with a memorable name and a good story, but it is more of a security exploit than a famous software failure.
- Works on my machine: Zerologon: A 2020 Windows Netlogon flaw that let an attacker take over domain controllers, a documented story, but it is known mostly to security professionals rather than to general trivia players.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## software-failure
_Name a software failure_

Works on my machine:
- [ ] Therac-25
- [ ] Heartbleed
- [ ] Dirty COW
- [ ] Zerologon
- [ ] other: 

Bit Flip:
- [ ] Cloudbleed
- [ ] Windows Metafile vulnerability
- [ ] Zerologon
- [ ] Hertzbleed
- [ ] Ripple20
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 9 |
| aliases | done | 24 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 31 |
| search | done | 0 |
| report | running |  |
