# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Google.

## killed-by-google

158 candidates; 110 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google+ | 209 | 4296 | 6848 | 0.80 | npe | counts | off-by-one | — |
| Timely ⚠ counts said npe | 9 | 132 | 1827 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Google Glass | 0 | 125 | 28 | 0.65 | npe | counts | npe | — |
| Google Lively ⚠ counts said npe | 0 | 13 | 203 | 0.62 | race | judge (override) | race | — |
| Google Desktop | 0 | 10 | 31 | 0.46 | leak | counts | race | — |
| Google Reader ⚠ counts said leak | 0 | 5 | 44 | 0.43 | off-by-one | judge (override) | off-by-one | — |
| Google Cardboard | 0 | 24 | 7 | 0.42 | leak | counts | leak | — |
| Google Code | 0 | 8 | 21 | 0.41 | leak | counts | leak | — |
| Tango | 0 | 11 | 10 | 0.39 | leak | counts | race | — |
| Wildfire by Google ⚠ counts said leak | 0 | 7 | 16 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Google Squared | 0 | 1 | 72 | 0.38 | leak | counts | race | — |
| Google Listen | 0 | 1 | 31 | 0.32 | race | counts | heisenbug | — |
| Google Hangouts | 0 | 6 | 6 | 0.31 | npe | judge | npe | — |
| Google Health | 0 | 7 | 4 | 0.29 | leak | judge | leak | — |
| Stadia | 0 | 4 | 4 | 0.25 | off-by-one | judge | off-by-one | — |
| Google Talk | 0 | 6 | 2 | 0.24 | npe | judge | npe | — |
| Google Flu Trends | 0 | 4 | 3 | 0.24 | leak | judge | leak | — |
| Google Correlate | 0 | 1 | 6 | 0.20 | race | judge | race | — |
| Google Fusion Tables | 0 | 10 | 0 | 0.20 | heisenbug | counts | race | — |
| Gears | 0 | 0 | 9 | 0.17 | race | judge | race | — |
| Google Nexus | 0 | 1 | 3 | 0.16 | npe | judge | npe | — |
| Google Wave | 0 | 6 | 0 | 0.16 | npe | judge | npe | — |
| Google Video | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| Google Answers | 0 | 3 | 0 | 0.11 | leak | judge | leak | — |
| Google Search Appliance | 0 | 3 | 0 | 0.11 | race | judge | race | — |
| Google Buzz | 0 | 1 | 1 | 0.11 | npe | judge | npe | — |
| Google Clips | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Google Native Client | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Poly | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Picasa | 0 | 0 | 2 | 0.08 | off-by-one | judge | off-by-one | — |
| Google Offers | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Google Allo | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Google Latitude | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Google Chromecast | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Google TV | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Google Blog Search | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| SMS Search | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Google Sky | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Google Earth Plugin | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Universal Analytics | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Orkut | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| Google Notebook | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Google Play Music | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Google Optimize | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Daydream View | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Google Moderator | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Google Dictionary | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Google Compare | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Google Surveys | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Password Checkup | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Google Domains | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Jaiku ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nexus Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Podcasts ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iGoogle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Cloud Print ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jamboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google OnHub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Knol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Sidewiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Web Accelerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Pack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dodgeball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Friend Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Helpouts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Currents ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Spaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Bulletin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Schemer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Chrome Frame ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Code Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Fast Flip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google PowerMeter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Script Converter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Hotpot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Real Estate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GOOG-411 | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Google SearchWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marratech e-Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Living Stories ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Mashup Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Catalogs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SearchMash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Browser Sync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Send to Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Hello ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Video Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Deskbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Notifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Building Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Map Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Maps Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Earth Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Swiffy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trendalyzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Gesture Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Hands Free ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Showtimes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyTracks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BebaPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Questions and Answers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quickoffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meebo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Picnik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slide.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Insights for Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BumpTop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Website Optimizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Cloud IoT Core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Tables ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VPN by Google One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dropcam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nest Secure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Earth View ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Album Archive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Code Competitions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grasshopper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Now Launcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jacquard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YouTube Originals ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Assistant Snapshot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cameos on Google ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Android Things ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Bookmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tour Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tour Creator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Go Links ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google App Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Station ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hire by Google ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shoelace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neighbourly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Material Theme Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fiber TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| One Today ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Androidify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Pinyin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr. Jingles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Jump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Touring Bird ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datally ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Build with Chrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| City Tours ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joga Bonito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visigami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quick Search Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Ara ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Toolbar for Firefox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Pixel Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blogger Web Comments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dashboard Widgets for Mac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Duo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Firebase Dynamic Links ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YouTube for Wii U ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Works with Nest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YouTube Leanback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Google Reader (counts said leak, now off-by-one), Google Lively (counts said npe, now race), Wildfire by Google (counts said leak, now heisenbug), Timely (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 19:47 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/killed-by-google.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (GOOG-411; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/killed-by-google.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 153, pass B kept 153 of 986 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | head 17/20 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 64/76 (84%); 0 Inbox-only, 12 added to the Inbox; misses: Google Base, Google Panoramio, Google Sets, Google Directory, Google Image Labeler, Google Translator Toolkit, Google Trips, YouTube Gaming, Google Spotlight Stories, Nexus Player, Google Page Creator, PageSpeed Service (design/recall/killed-by-google-probe.md) |
| link coverage | WARN | 23/155 answers have an article (23 found now) (15%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 155 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 18 | 18 |
| Race condition | 45 | 45 |
| Heisenbug | 72 | 72 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 18.

Source gaps (report only, adopting a source is the owner's call): 12 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/killed-by-google.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: GOOG-411**: other: Marissa Mayer said Google ran the free GOOG-411 phone directory service (2007–2010) to gather voice data for training its speech recognition models.
- **Works on my machine: none**: Every sincere or showy answer here (Google Wave, Jaiku, Knol, Nexus Q) is a well-known failure that an ordinary tech-literate player would type sincerely, and none is an in-joke or shibboleth with a nameable reputation.

Contenders:

- Bit Flip: Google Flu Trends: cautionary: Google Flu Trends, which estimated flu activity from search queries, overestimated the 2012–13 US flu peak by roughly double, and a 2014 Science paper called this 'The Parable of Google Flu: Traps in Big Data Analysis'.
- Bit Flip: Dodgeball: other: Google acquired the mobile social service Dodgeball in 2005 and shut it down in 2009, and its co-founder Dennis Crowley left Google and went on to co-found Foursquare.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## killed-by-google
_Name a Google product that was shut down_

Works on my machine:
- [ ] Google Wave
- [ ] Jaiku
- [ ] Nexus Q
- [ ] Knol
- [ ] other: 

Bit Flip:
- [ ] Mr. Jingles
- [ ] SearchMash
- [ ] Google Hands Free
- [ ] BumpTop
- [ ] Marratech e-Meeting
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 27 |
| aliases | done | 46 |
| recall | done | 87 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 8/10, second sample 2/2; flagged (stayed in the Inbox): Google Duo (Google Duo was renamed/merged into Google Meet (2022), so it falls under the renamed/merged-under-same-service exclusion; not a clean shutdown.); Nexus Player (Nexus Player is a single model (Android TV streaming box) of the Nexus line, not a whole line; the scope rules exclude single models. Source line only lists it in products, not as a discontinued line.))

- Accepted into their suggested tiers as (auto), no source names them (10): Google Base, Panoramio, Google Sets, Google Directory, Google Image Labeler, Google Translator Toolkit, Google Trips, YouTube Gaming, Google Page Creator, PageSpeed Service.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/killed-by-google.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:05 UTC (Sonnet; its 38 unsure to Opus, which answered 37; precision check 9/10; flagged (rejected): Google Nearby Notifications (A feature of Android's Nearby rather than a whole product; the scope excludes features despite the Killed by Google listing.))

- Accepted into their suggested tiers as (auto), no source names them (134): Blogger Web Comments, Dashboard Widgets for Mac, Google Duo, Firebase Dynamic Links, Universal Analytics, Google Spotlight Stories, Nexus Player, Aardvark, Areo, Bump, CallJoy, Chrome Apps, Chromebook Pixel, Chromecast Audio, Field Trip, Game Builder, Google Audio Ads, Google Code Jam, Google Express, Google Free Zone, Google Hash Code, Google Kick Start, Google One Pass, Google Print Ads, Google Site Search, Google TV Ads, Google Toolbar, Kormo Jobs, Nest Protect, Pixelbook, Postini, Revolv, Rivet, Shoploop, Songza, Sparrow, Tangi, Threadit, Timeful, Trusted Contacts, YouTube Go, AdSense for Feeds, Android@Home, Android Auto for phone screens, Android Instant Apps, AngularJS, Apture, Backup and Sync, Blog Compass, BufferBox, Data Saver Extension for Chrome, Doppl, Dragonfly, Duplex on the Web, Enhanced 404 Pages, Google Expeditions, Fitbit Coach, Fitstar Yoga, Focals by North, Follow Your World, Freebase, G Suite Training, Gizmo5, Glass OS, Google Click-to-Call, Google Cloud Connect, Google Commerce Search, Google Contributor, Google Crisis Map, Google Earth Browser Plug-in, Google Flu Vaccine Finder, Google Image Swirl, Google Jules, Google Maps Coordinate, Google Now, Google Photos Print, Google Pinyin IME, Google Play Edition, Google Play Newsstand, Google Public Alerts, Google Public Service Search, Google Radio Automation, Google Real-Time Search, Google Rebang, Google Refine, Google Related, Google Ride Finder, Google Shared Stuff, Google Shopping Mobile App, Google Specialized Search, Google Trader, Google URL Shortener, Google Video Player, Google Wallet Card, Hangouts on Air, Hello, Project Loon, Material Gallery, Measure, Message Center, Needlebase, Noop Programming Language, On2 Flix Cloud, Personal Blocklist, Pigeon Transit, Pixate, Pixel Pass, Playground AR, Posts on Google, Punchd, Reply, Save to Google Chrome Extension, Science Journal, SlickLogin, Socratic, SoundStage, Steam for Chromebooks, Streams, Swift for TensorFlow, Tables by A120, Tilt Brush, Together, Urchin, VR180 Creator, Wildfire Interactive, Word Lens, YouTube Streams, YouTube for Nintendo 3DS, YouTube for PS Vita, YouTube for Wii, Your News Update, Zync Render, fflick, reCAPTCHA Mailhide.
- Folded into an existing answer as an alias (3): Glass Enterprise Edition -> Google Glass, Google Glass Explorer Edition -> Google Glass, Google Chrome Apps -> Chrome Apps.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/killed-by-google.md: 27.
- Left for you in the Inbox: 7 (1 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Daydream -> Daydream View.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/killed-by-google.md: 0.
- Left for you in the Inbox: 7 (1 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
