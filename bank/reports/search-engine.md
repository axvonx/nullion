# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: search engine.

## search-engine

102 candidates; 61 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google | 0 | 80 | 330 | 0.80 | npe | counts | off-by-one | — |
| BASE ⚠ counts said npe | 0 | 629 | 1306 | 0.80 | race | judge (override) | race | — |
| Seeks ⚠ counts said npe | 0 | 15 | 122 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Bing | 0 | 11 | 116 | 0.75 | npe | counts | off-by-one | — |
| Baidu | 0 | 6 | 30 | 0.57 | npe | counts | off-by-one | — |
| PubMed | 0 | 7 | 20 | 0.55 | leak | counts | race | — |
| Excite | 0 | 7 | 9 | 0.49 | npe | judge | npe | — |
| Google Scholar | 0 | 2 | 31 | 0.45 | leak | counts | leak | — |
| DuckDuckGo ⚠ counts said leak | 1 | 3 | 16 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| CiteSeerX | 0 | 5 | 4 | 0.39 | race | judge | race | — |
| Shodan | 0 | 3 | 8 | 0.38 | race | judge | race | — |
| Microsoft Academic | 0 | 3 | 4 | 0.33 | race | judge | race | — |
| Semantic Scholar | 0 | 2 | 3 | 0.27 | race | judge | race | — |
| Perplexity AI | 0 | 0 | 25 | 0.27 | race | counts | race | — |
| Google Images | 0 | 1 | 4 | 0.23 | race | judge | race | — |
| Yandex | 0 | 0 | 9 | 0.19 | race | judge | race | — |
| WebCrawler | 0 | 1 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| AltaVista | 0 | 1 | 2 | 0.19 | npe | judge | npe | — |
| Ecosia | 0 | 1 | 1 | 0.16 | leak | judge | leak | — |
| Naver | 0 | 1 | 1 | 0.16 | race | judge | race | — |
| Yahoo Search | 0 | 0 | 4 | 0.13 | off-by-one | judge | off-by-one | — |
| Seznam | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| Qwant | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| Ahmia | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| Google News | 0 | 0 | 3 | 0.12 | leak | judge | leak | — |
| Lycos | 0 | 1 | 0 | 0.10 | npe | judge | npe | — |
| Archie | 0 | 1 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Ask Jeeves | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| MetaCrawler | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| You.com | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Shenma | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Startpage | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Mojeek | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Swisscows | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Million Short | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Exalead | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Parsijoo | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Swoogle | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Krugle | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Picsearch | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| MetaGer | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Bing Images | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Sourcegraph | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Kagi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dogpile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HotBot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Technorati ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Searx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SearXNG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sogou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gigablast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neeva ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brave Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YaCy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cliqz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quaero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Daum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rambler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Najdi.si ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Search.ch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Openverse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TinEye ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlogScope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlogPulse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IceRocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koders ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Code Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kiddle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KidRex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yippy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fireball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sproose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Info.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Presearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marginalia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infoseek ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cuil ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kayak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Accoona ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Science.gov ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| searchcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InfoSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Blog Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yebol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Momondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skyscanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trivago ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HotelsCombined ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veronica | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Yep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mahalo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Petal Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zoo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q-go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leit.is ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wikiwix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Podscope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Musipedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pubget ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PubSub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DuckDuckGo (counts said leak, now off-by-one), BASE (counts said npe, now race), Seeks (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## search-engine
_Name a search engine_

Works on my machine:
- [ ] Dogpile
- [ ] Ask Jeeves
- [ ] Yandex
- [ ] Lycos
- [ ] other: 

Bit Flip:
- [ ] Veronica
- [ ] Archie
- [ ] Yippy
- [ ] Swoogle
- [ ] Sproose
- [ ] Fireball
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 14 |
| aliases | done | 25 |
| recall | failed | 70 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## search-engine
_Name a search engine_

Works on my machine:
- [ ] Dogpile
- [ ] Ask Jeeves
- [ ] Yandex
- [ ] Lycos
- [ ] other: 

Bit Flip:
- [ ] Veronica
- [ ] Archie
- [ ] Yippy
- [ ] Swoogle
- [ ] Sproose
- [ ] Fireball
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 14 |
| aliases | done | 25 |
| recall | failed | 1 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Northern Light, Teoma, Snap.com, Euroseek, Hakia, Google Video, Scirus, Google Patents, Pipl, Mamma, Kartoo, Aliweb, Jumpstation, Magellan, Wandex, Inktomi, Open Text Index.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): W3Catalog.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): AOL Search.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (77): A9, Adzuna, AlltheWeb, Andi, BTDigg, BackRub, Bing News, Bing Videos, Blackle, Blekko, ChaCha Search, DeepPeep, Deja News, EB-eye, Empas, EntireWeb, Eurekster, ExactSeek, FindSounds, Forestle, GenieKnows, Gibiru, GlobalSpec, GoPubMed, Google Dataset Search, Google Shopping, Grams, Grokker, Jubii, LeapFish, Lexxe, Lilo, LookSmart, Mocavo, Mullvad Leta, OpenText, Oscobo, Overture, PeekYou, Phind, Pipilika, Powerset, PubGene, SAPO, SearchEncrypt, SearchMe, SearchMedica, SeeqPod, Sesam, Singingfish, Soso, SpeechBot, Tafiti, Taptu, TorrentSpy, Torrentz, Viewzi, Vivisimo, Volunia, Wiby, Wikia Search, Wikiseek, WiseNut, World Wide Web Worm, Yahoo! JAPAN, Youdao, ZapMeta, blinkx, eTools, grep.app, mozDex, CiteAb, Gruble, ImHalal, InfinitySearch, Otalo.com, Pronto.com.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 3.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (23): Cốc Cốc, Direct Hit, Disconnect Search, Entrez, FAST Search & Transfer, Go.com, Indeed, isoHunt, Kelkoo, Mamma.com, Mobissimo, mySimon, PriceGrabber, PriceRunner, Spokeo, Yioop, ZabaSearch, iWon, Groovle, 123People, Internet Archive Scholar, Mwmbl, Myriad Search.
- Folded into an existing answer as an alias (1): QwantJunior -> Qwant.
- Rejected to design/inbox-rejected/search-engine.md: 4.
- Left for you in the Inbox: 16 (16 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (94): Bing Health, Bing Shopping, Justdial, Nate, PCH Search & Win, SearchGPT, Amatomu, Barnebys, BiblioQuest, Blogdex, BookFinder.com, ChaCha, Cheapflights, ChemRefer, Citebase, Clicker.com, Consensus, Cue, Dandelon.com, Daybees Search, Dragonfly, ERowz, Ecocho, EconBiz, Egerin, Elephind, Eniro, Ex.plode.us, FilesTube, Genspark, Google Music Search, Gopili, Halalgoogling, Hitta.se, Hoppit, Indian Kanoon, Istorrent, Jooble, JetRadar, Jinni, Jurn, Just Hear It, Knowledge Engine, Liligo, Live Search Academic, Macroglossa Visual Search, Masterseek, Mefeedia, MRQE, Munax, Nestoria, OAIster, Octopart, Olé, PimEyes, Polycola, Pricesearcher, Priceza, Reegle, Regator, Rollyo, RushmoreDrive, ScientificCommons, Scitopia, Scour, SearchFox, Sherlock, Simpli, Spock, Sputnik, Stock in the Channel, Tenor, TheFind, Theneeds, TicketIQ, Torrent Project, Trip, Trovit, Truveo, Tunebot, Twenga, Twing, VTap, WDYL, Wanderu, Wego, Wine-Searcher, WorldWideScience, Yasni, Yongzin, Yooz, YourBittorrent, Zanran, Zuula.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 5.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:45 UTC (Sonnet; its 10 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Galaxy, MonsterCrawler, RankDex, Priyo, All the Internet, Secret Search Engine Labs, Taganode Local Search Engine, Yahoo! Directory, eTBLAST, GoTo, Google Squared, Gooya, Whole Travel.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:53 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Censys, SavvySearch, ZoomEye.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:02 UTC (Sonnet; its 35 unsure to Opus, which answered 33; precision check 9/10; flagged (stayed in the Inbox): GreyNoise (GreyNoise is an internet-scan threat intelligence platform, not a free-text web search engine; unlike Shodan it indexes scanner noise, not a searchable index of devices/web. Out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (104): 360 Search, Alexandria, BinaryEdge, CORE, Clew, Criminal IP, DarkSearch, Dimensions, Elicit, Europe PMC, Exa, FOFA, Haystak, Kilos, Komo, LeakIX, Netlas, Not Evil, Onyphe, PublicWWW, RefSeek, Right Dao, Scopus, SimplyHired, Stract, The Lens, Torch, Walla!, Web of Science, iAsk, 13TABS, Amidalla, Anoox, ArtCyclopedia, Artado Search, Blog Surf, Bonzamate, Burf.co, CNKI, CQVIP, ChatNoir, Crawlson, DSearch, Ekoru, Epic Search, Findx, Fynd, GMX Search, GoodSearch, Gabanza, Givero, Gnomit, Gowiki, High Browse, Ichido, Infinity Decentralized, Infotiger, Jambo, Keybot, Kozmonavt, Kukei.eu, LetSearch.ru, Live Search Books, Lixia Labs Search, Marlo, Meorca, Moose.at, Netzzappen, Ninfex, Paperity, Plumb, PriEco, PrivacyWall, Privado, Private.sh, SOLOFIELD, Scientific Information Database, SeSe Engine, SearchScene, Siik, Slzii.com, Sparrho, Spyda, StarFinder, Teclis, Thunderstone, TinyGem, Vuhuv, Wanfang Data, Weblog DataBase, Wikilala, Yessle, Yisou, Zarebin, eTools.ch, fastbot, greppr, kaz.kz, kilroy, search.dxhub.de, search.tl, Seekport, sengine.info, wbsrch.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 4.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Mail.ru Search.
- Folded into an existing answer as an alias (1): Lens.org -> The Lens.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/search-engine.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## search-engine
_Name a search engine_

Works on my machine:
- [ ] Dogpile
- [ ] Ask Jeeves
- [ ] Yandex
- [ ] Lycos
- [ ] other: 

Bit Flip:
- [ ] Veronica
- [ ] Archie
- [ ] Yippy
- [ ] Swoogle
- [ ] Sproose
- [ ] Fireball
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 14 |
| aliases | done | 19 |
| recall | failed | 1 |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## search-engine
_Name a search engine_

Works on my machine:
- [ ] Dogpile
- [ ] Ask Jeeves
- [ ] Yandex
- [ ] Lycos
- [ ] other: 

Bit Flip:
- [ ] Veronica
- [ ] Archie
- [ ] Yippy
- [ ] Swoogle
- [ ] Sproose
- [ ] Fireball
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 14 |
| aliases | done | 19 |
| recall | done | 1 |
| links | done | 0 |
| precision | done | 16 |
| search | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/search-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Veronica; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 86, pass B kept 84 of 514 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted |
| head recall | PASS | head 40/40 common and mid probe answers playable (100%); all depths 61/63 (97%); 2 Inbox-only, 0 added to the Inbox; misses: Galaxy, W3Catalog (design/recall/search-engine-probe.md) |
| link coverage | PASS | 98/121 answers have an article (0 found now) (81%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 121 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 14 | 14 |
| Race condition | 59 | 59 |
| Heisenbug | 35 | 35 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 1 proposed sources exist (design/source-audit/search-engine.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Veronica**: A real Gopher-era search index (Very Easy Rodent-Oriented Net-wide Index to Computerized Archives) that almost nobody would ever name, and it needs the Gopher protocol to make sense.
- **Works on my machine: none**: No candidate reaches the owner's tier of famous oddity or retold in-joke. Lycos's spider name and Ask Jeeves's butler mascot are mildly interesting, but they are mainstream names a show-off would not reach for.

Contenders:

- Bit Flip: Archie: The first FTP file-search index, real and early, but well known enough in retro-internet circles that it is not truly exotic.
- Bit Flip: Swoogle: A real semantic-web search engine for RDF documents that almost no one has heard of, making it a strong exotic alternative.
- Bit Flip: Sproose: A real, defunct early-2000s web search engine that is obscure enough to fit the bit-flip role.
- Works on my machine: Lycos: Named after the wolf spider family Lycosidae, a story people sometimes retell, but it is a mid-tier fact rather than a show-off pick.
- Works on my machine: Ask Jeeves: The butler mascot and the question-answering pitch give it a recognizable story, but it is a mainstream brand rather than a clever oddity.
- Works on my machine: Dogpile: The metasearch name is a playful pun that people may enjoy, but it is too ordinary to count as a clever pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## search-engine
_Name a search engine_

Works on my machine:
- [ ] Dogpile
- [ ] Ask Jeeves
- [ ] Yandex
- [ ] Lycos
- [ ] other: 

Bit Flip:
- [ ] Veronica
- [ ] Archie
- [ ] Yippy
- [ ] Swoogle
- [ ] Sproose
- [ ] Fireball
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 26 |
| merge | done | 14 |
| aliases | done | 19 |
| recall | done | 1 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |
