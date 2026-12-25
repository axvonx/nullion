# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: dating, online dating, dating app, dating site.

## dating-app

91 candidates; 73 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| DOWN ⚠ counts said off-by-one | 32 | 8 | 129 | 1.00 | race | judge (override) | race | — |
| Seeking ⚠ counts said npe | 0 | 7 | 153 | 0.80 | race | judge (override) | race | — |
| Once ⚠ counts said npe | 28 | 1 | 135 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| True ⚠ counts said npe | 16 | 1 | 134 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| Tinder ⚠ counts said leak | 0 | 14 | 6 | 0.56 | off-by-one | judge (override) | off-by-one | — |
| Hint ⚠ counts said leak | 4 | 1 | 16 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Her ⚠ counts said leak | 1 | 1 | 23 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Hinge ⚠ counts said leak | 1 | 1 | 18 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| Pure ⚠ counts said leak | 0 | 0 | 91 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Chemistry.com ⚠ counts said leak | 1 | 0 | 31 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| SALT | 0 | 2 | 3 | 0.32 | heisenbug | judge | heisenbug | — |
| Radiate | 0 | 0 | 30 | 0.28 | race | counts | heisenbug | — |
| Blued | 0 | 1 | 3 | 0.25 | race | judge | race | — |
| Breeze | 0 | 1 | 2 | 0.22 | heisenbug | judge | heisenbug | — |
| Happn | 0 | 2 | 0 | 0.21 | leak | judge | leak | — |
| Grindr | 0 | 1 | 1 | 0.19 | off-by-one | judge | off-by-one | — |
| S'More | 2 | 0 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Plenty of Fish | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Badoo | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Recon | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Bumble | 0 | 0 | 2 | 0.09 | off-by-one | judge | off-by-one | — |
| Romeo | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| OkCupid | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| eHarmony | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Jack'd | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Lex | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Skout | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Match.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Zoosk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Coffee Meets Bagel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Feeld ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The League ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Facebook Dating ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adult FriendFinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Christian Mingle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raya ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hily ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Scruff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Taimi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hornet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gaydar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adam4Adam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Muzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manhunt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sniffies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meetic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Operation Match | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Paktor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sugarbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MillionaireMatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lox Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JSwipe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clover ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blendr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duolicious ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bristlr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfectmatch.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shabbat.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SawYouAtSinai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SingleMuslim.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WhiteDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wyldfire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Righter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maple Match ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squirt.org ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manjam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atraf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dbna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fitlads ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gay.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tastebuds.fm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chyrpe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cheekd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FlipMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Find Your FaceMate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpeedDate.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SettleForLove ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SingldOut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Right Stuff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JWed.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3FUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DateMySchool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delta App ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FirstDate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lifeknot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPWH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OUTeverywhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spoonr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Tinder (counts said leak, now off-by-one), Hinge (counts said leak, now off-by-one), Chemistry.com (counts said leak, now heisenbug), Her (counts said leak, now heisenbug), Seeking (counts said npe, now race), Hint (counts said leak, now heisenbug), DOWN (counts said off-by-one, now race), Once (counts said npe, now heisenbug), True (counts said npe, now heisenbug), Pure (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 01:45 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dating-app.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Operation Match; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/dating-app.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 85, pass B kept 90 of 477 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 19/21 well-known probe answers playable (90%, bar 80% for claude-sonnet-5-5); all depths 44/74 (59%); 1 Inbox-only, 29 added to the Inbox; misses: Pure, Thursday, Inner Circle, Hater, LOVOO, OurTime, SilverSingles, Date.com, Parship, ElitePartner, Growlr, Wapa ... (design/recall/dating-app-probe.md) |
| link coverage | PASS | 87/91 answers have an article (87 found now) (96%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 91 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 10 | 10 |
| Race condition | 20 | 20 |
| Heisenbug | 46 | 46 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 30 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/dating-app.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Operation Match**: first: In 1965, Harvard students Jeff Tarr and Vaughan Morrill launched Operation Match, which matched students by running mailed-in personality questionnaires through an IBM 7090; it is widely cited as the first computer dating service in the US.
- **Works on my machine: none**: No candidate is a famous in-joke or shibboleth that players type to seem clever. Feeld, Raya, Badoo and Meetic are sincere or mid-depth answers, and Sniffies has no reputation as a clever pick.

Contenders:

- Bit Flip: Maple Match: oddity: Maple Match launched in 2016 to pair Americans with Canadians, and went viral as a way for Americans to 'marry their way' out of the US after Donald Trump's election.
- Bit Flip: Bristlr: oddity: Bristlr is a UK dating app launched in 2014 by John Kershaw that connects bearded people with people who want to stroke beards.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dating-app
_Name a dating app or site_

Works on my machine:
- [ ] Feeld
- [ ] Badoo
- [ ] Raya
- [ ] Sniffies
- [ ] Meetic
- [ ] other: 

Bit Flip:
- [ ] Operation Match
- [ ] Bristlr
- [ ] Tastebuds.fm
- [ ] SawYouAtSinai
- [ ] Lox Club
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 5 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 25 |
| aliases | done | 11 |
| recall | done | 67 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): True, Pure, Thursday, Inner Circle, Hater, LOVOO, OurTime, SilverSingles, Date.com, Parship, ElitePartner, Growlr, Wapa, Chispa, BlackPeopleMeet, Salams, Farmers Only, CatholicMatch, Muslima, Minder, Aisle, TrulyMadly, Dil Mil, Zhenai, Jiayuan, Luxy, Fling, Yahoo! Personals, Matchmaker.com, Kiss.com, American Singles.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dating-app.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 07:49 UTC (Sonnet; its 9 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (68): Huggle, Spoonr, AdopteUnMec, Alt.com, Amanda, AsianDating, Baihe, Betterhalf, BharatMatrimony, Boo, ChristianCafe, Contact, Dateline, EastMeetEast, EliteSingles, FilipinoCupid, Fruitz, Gleeden, Hot or Not, HowAboutWe, Illicit Encounters, Iris, JOYclub, Jeevansathi, Kippo, LatinAmericanCupid, Lexa, LoveScout24, Mamba, Nerve Personals, Noondate, Omiai, Pairs, Par Perfeito, Project TACT, QuackQuack, Secret Benefits, SeniorPeopleMeet, Shaadi.com, SimplyMarry, Sitch, Snack, SugarDaddyMeet, Sympatia, Tapple, ThaiCupid, Udate, Victoria Milan, Woo, Youbride, Zexy Enmusubi, AnastasiaDate, Be2, BeautifulPeople, Christian Connection, Cupid, Ditto, Flirtomatic, Jeevansathi.com, Jigsaw, Lovestruck.com, Lumen, ManCrunch, Matrimony.com, Mouse Mingle, MySingleFriend, PositiveSingles, Spark.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dating-app.md: 7.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
