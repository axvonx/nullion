# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: NSA, GCHQ, National Security Agency, Snowden, Shadow Brokers.

## sigint-codename

96 candidates; 92 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QUANTUM | 0 | 0 | 6 | 0.40 | leak | judge | leak | — |
| COTTONMOUTH | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Upstream | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Blarney ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Boundless Informant ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bullrun ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CRISSCROSS/PROTON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DoublePulsar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DISHFIRE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DROPMIRE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EternalBlue ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FAIRVIEW ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ICREACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MAINWAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MARINA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MUSCULAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MYSTIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MonsterMind ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nitro Zeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OAKSTAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Operation Eikonal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Operation Anarchist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect Citizen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PINWALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PRISM ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| RAMPART-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RAGTIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Real Time Regional Gateway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sentry Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SKYNET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STORMBREW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squeaky Dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stateroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stellar Wind ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TRAFFICTHIEF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TURBINE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TURBULENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ThinThread ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trailblazer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WARRIOR PRIDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XKeyscore ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Tempora ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Karma Police ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Optic Nerve ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Operation Socialist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mastering the Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Global Telecoms Exploitation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Royal Concierge | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| DROPOUTJEEP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CANDYGRAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CROSSBEAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CTX4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CYCLONE-HX9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEITYBOUNCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENTOURAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FEEDTROUGH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FIREWALK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GENESIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GODSURGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GINSU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOPHERSET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOURMETTROUGH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HALLUXWATER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HEADWATER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HOWLERMONKEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRATEMONK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IRONCHEF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JUNIORMINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JETPLOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOUDAUTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MAESTRO-II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MONKEYCALENDAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEBULA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NIGHTSTAND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NIGHTWATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PICASSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PHOTOANGLO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RAGEMASTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCHOOLMONTANA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIERRAMONTANA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STUCCOMONTANA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOMBERKNAVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOUFFLETROUGH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPARROW II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SURLYSPAWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SWAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TAWDRYYARD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TOTECHASER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TOTEGHOSTLY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRINITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TYPHON HX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WATERWITCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WISTFULTOLL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unified Targeting Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olympic Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] Tempora
- [ ] Optic Nerve
- [ ] EternalBlue
- [ ] XKeyscore
- [ ] Boundless Informant
- [ ] COTTONMOUTH
- [ ] DROPOUTJEEP
- [ ] other: 

Bit Flip:
- [ ] TRAFFICTHIEF
- [ ] Royal Concierge
- [ ] MonsterMind
- [ ] CRISSCROSS/PROTON
- [ ] WARRIOR PRIDE
- [ ] MONKEYCALENDAR
- [ ] TAWDRYYARD
- [ ] Squeaky Dolphin
- [ ] GOURMETTROUGH
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 10 |
| aliases | done | 19 |
| recall | failed | 96 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Trailblazer (Trailblazer was a publicly known NSA data-analysis program revealed by whistleblowers (Drake) and acknowledged, not a leaked-document codename in the Snowden/ANT sense; the source line is a Wikipedia article on the Trailblazer Project. Marked false: it surfaced via whistleblower/press rather than leaked documents.).

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Royal Concierge; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 119, pass B kept 120 of 2079 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | PASS | head 16/16 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 43/90 (48%); 47 Inbox-only, 0 added to the Inbox; misses: SHELLTRUMPET, PREFER, WINDSTOP, INCENSER, DANCINGOASIS, YACHTSHOP, ORANGECRUSH, NUCLEON, ANCHORY, TRACFIN, Flying Pig, Hush Puppy ... (design/recall/sigint-codename-probe.md) |
| link coverage | PASS | 45/96 answers have an article (45 found now) (47%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 96 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 10 | 10 |
| Race condition | 21 | 21 |
| Heisenbug | 52 | 52 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 81.

Source gaps (report only, adopting a source is the owner's call): 47 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/sigint-codename.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Royal Concierge**: A real GCHQ program from the Der Spiegel 2013 reporting that tracked hotel bookings to target diplomats, and almost nobody would type it.
- **Works on my machine: none**: Every plausible pick is either a household name for Hacker News readers (PRISM, XKeyscore, Tempora, EternalBlue) or a catalog entry with no in-joke reputation of its own, so none of them passes all three tests.

Contenders:

- Bit Flip: TAWDRYYARD: An ANT-catalog radar retro-reflector beacon with an absurd name that is real and verifiable but almost never recalled.
- Bit Flip: MONKEYCALENDAR: A GCHQ implant that sends a phone's location back by SMS, known only to readers of the leaked document.
- Bit Flip: MonsterMind: The autonomous cyber-retaliation program Snowden described to Wired in 2014, memorable but known only to a few.
- Works on my machine: COTTONMOUTH: Players who know the ANT catalog would type this USB-implant name to show depth, but it has no widely named in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## sigint-codename
_Name a leaked NSA or GCHQ program codename_

Works on my machine:
- [ ] Tempora
- [ ] Optic Nerve
- [ ] EternalBlue
- [ ] XKeyscore
- [ ] Boundless Informant
- [ ] COTTONMOUTH
- [ ] DROPOUTJEEP
- [ ] other: 

Bit Flip:
- [ ] TRAFFICTHIEF
- [ ] Royal Concierge
- [ ] MonsterMind
- [ ] CRISSCROSS/PROTON
- [ ] WARRIOR PRIDE
- [ ] MONKEYCALENDAR
- [ ] TAWDRYYARD
- [ ] Squeaky Dolphin
- [ ] GOURMETTROUGH
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 10 |
| aliases | done | 19 |
| recall | done | 12 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 00:18 UTC (Sonnet; precision check 5/10, second sample 4/10; flagged (stayed in the Inbox): Smurf Suite (No source line names it. Smurf is a generic network attack name, and I cannot confirm a leaked NSA or GCHQ program by this name.); WHITETAMALE (No source line names it, and I am unsure it exists as a leaked NSA or GCHQ program.); EXPLODINGCAN (No source line names it, and I am unsure it exists as a leaked NSA or GCHQ program.); EducatedScholar (No source line names it, and I am unsure it exists as a leaked NSA or GCHQ program.); WINDSTOP (No source line names it, and I cannot confirm from memory that it is a leaked NSA or GCHQ program, so it is unsupported.); TRACKER SMURF (The only evidence is a Wikipedia article of that title about WARRIOR PRIDE, a namesake, not this subject, so existence is unsupported.); BLACKPEARL (No source line names it, and I cannot confirm an NSA or GCHQ program by this name, so existence is unsupported.); INCENSER (No source line names it, and I am unsure it is a leaked NSA or GCHQ program.); EclipsedWing (No source line names it, and I cannot confirm it as a leaked NSA or GCHQ program.); FLATLIQUID (No source line names it, and I am unsure it is a leaked NSA or GCHQ program.); AURORAGOLD (No source line names it, and I cannot confirm it as a leaked NSA or GCHQ program, so existence is unsupported.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 2.
- Left for you in the Inbox: 79 (79 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:09 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (77): WINDSTOP, BLACKPEARL, SHELLTRUMPET, SILVERZEPHYR, NUCLEON, ANCHORY, TRACFIN, MUTANT BROTH, TURMOIL, QUANTUMTHEORY, QUANTUMHAND, QUANTUMSQUIRREL, GENIE, VALIDATOR, GUMFISH, CAPTIVATEDAUDIENCE, EternalRomance, EternalChampion, EternalSynergy, DanderSpritz, EsteemAudit, ErraticGopher, UNITEDRAKE, SECONDDATE, Edgehill, CHEESY NAME, FLYING PIG, LONGHAUL, CO-TRAVELER, HAPPYFOOT, AURORAGOLD, PRINTAURA, HACIENDA, HAMMERSTEIN, ANGRY PIRATE, Ambassadors Reception, EXPLODINGCAN, INCENSER, GHOSTMACHINE, Black Hole, TUTELAGE, EGOTISTICALGIRAFFE, QUANTUMCOOKIE, EXTRABACON, EducatedScholar, EclipsedWing, EnglishmanDentist, EPICBANANA, EGREGIOUSBLUNDER, ZippyBeer, Sentry Raven, FASCIA, RAGTIME-P, PREFER, DANCINGOASIS, YACHTSHOP, ORANGECRUSH, QUANTUMSKY, QUANTUMCOPPER, EmeraldThread, SOMALGET, Irritant Horn, HAMMERCHANT, FLATLIQUID, WHITETAMALE, CACTUSTUTU, CHUCKWAGON, DRIZZLECHAIR, DRTBOX, PROPHET, SLOTSCREAMER, SHOTGIANT, TreasureMap, Wellspring, WILLOWVIXEN, PORCUPINEMASQUERADE, TINYALAMO.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 12.
- Left for you in the Inbox: 26 (26 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): LIFESAVER, PREDATORS FACE, ECHELON, LEVITICUS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 8.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): SPINNERET, MOONLIGHTPATH, GLOWING SYMPHONY.
- Folded into an existing answer as an alias (1): CO-TRAVELER / FASCIA -> CO-TRAVELER.
- Rejected to design/inbox-rejected/sigint-codename.md: 6.
- Left for you in the Inbox: 24 (24 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:01 UTC (Sonnet; its 17 unsure to Opus, which answered 11; precision check 6/10, second sample 1/1; flagged (stayed in the Inbox): CHIMNEYPOT (Not sure it exists as an NSA/GCHQ program; no source line. Unverified from memory.); Unified Targeting Tool (A plain descriptive name for an NSA database query tool, not a codename; it surfaced via a Wikipedia article rather than as a leaked codename.); SIGINT Enabling Project (A program name in leaked budget documents, but it is a descriptive project title rather than a codename; Bullrun is the codename. Treated as generic description.); Olympic Games (Operation Olympic Games (Stuxnet) was exposed by journalism (Sanger), not leaked documents; it is a US/Israeli operation and the Stuxnet malware is researcher-named. Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (7): ODDJOB, EWOKFRENZY, AQUACADE, CROSSHAIR, JUMPSEAT, TICKETWINDOW, XCONCORD.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 7.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:45 UTC (Sonnet; its 65 unsure to Opus, which answered 37; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (45): SPINALTAP, PATTERNTRACER, BANANAGLEE, BENIGNCERTAIN, BLATSTING, BUZZDIRECTION, CLEAN SWEEP, CONVEYANCE, DEWDROP, EARLYSHOVEL, EBBISLAND, ECHOWRECKER, ELIGIBLEBACHELOR, ELIGIBLECANDIDATE, ENVISIONCOLLISION, ESCALATEPLOWMAN, EXTREMEPARR, FALLOUT, GESTATOR, GHOSTHUNTER, GILGAMESH, HAVOK, MARBLED GECKO, MINIATURE HERO, NOPEN, PITCHIMPAIR, QUANTUMBOT, QUANTUMDNS, QUANTUMSMACKDOWN, RAMPART-I, RAMPART-M, RAMPART-T, SALVAGERABBIT, SLIPSTREAM, SOCIAL ANTHROPOID, SPRING BISHOP, STOICSURGEON, SWAMP DONKEY, TRANSIENT THURIBLE, UNDERPASS, VICTORYDANCE, WARPATH, Lustre, MONKEYROCKET, NYMROD.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 35.
- Left for you in the Inbox: 32 (32 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 18:06 UTC (Sonnet; its 11 unsure to Opus, which answered 6; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): SKIDROWE (No source line names it. I can't confirm from memory that it is a leaked NSA or GCHQ codename.); BANYAN (The sources show nothing. I am not sure it is a leaked NSA or GCHQ program, so I'm rejecting it.); Shifting Shadow (I can't confirm from memory that it is a leaked NSA or GCHQ codename, and the sources show nothing.); ASTRAL PROJECTION (Not sure it exists as an NSA/GCHQ leaked codename; there is no source and the name looks like a generic phrase.))

- Accepted into their suggested tiers as (auto), no source names them (17): CHANGELING, OCTAVE, CONCRETE DONKEY, CONTRAOCTAVE, CORALREEF, DarkPulsar, ELIGIBLEBOMBSHELL, EnglishmansDentist, EskimoRoll, FOGGYBOTTOM, Falsemorel, PRESSUREWAVE, PeddleCheap, Polarsneeze, QUANTUMBISCUIT, Straitbizarre, Silverlord.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 0.
- Left for you in the Inbox: 37 (37 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sigint-codename.md: 6.
- Left for you in the Inbox: 31 (31 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
