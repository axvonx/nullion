# Scoring: search-engine (Name a search engine)

433 answers (Bit Flip and Works on my machine left out); 25 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 15 (3%) | 15 | 0 |
| leak | 31 (7%) | 42 | 0 |
| race | 29 (7%) | 149 | 0 |
| heisenbug | 356 (82%) | 225 | 0 |

Same tier as today: 269/433 (62%).

## Off-by-one (2)

Google 6.7 [406659c 2632q 0f 0s 8887p], Bing 6.0* [0c 0q 6f 0s 74p]

## Null pointer exception (15)

DuckDuckGo 4.1 [243364c 45q 1f 0s 1161p], Google Scholar 4.0* [69314c 127q 0f 0s 322p], Perplexity AI 3.0* [66809c 0q 2f 0s 0p], Google Images 3.0* [10806c 298q 0f 0s 138p], Baidu 2.8 [20493c 96q 0f 0s 312p], Shodan 2.5 [6173c 49q 2f 0s 166p], Indeed 2.5 [0c 0q 0f 0s 72p], Yahoo Search 2.5 [5656c 14q 0f 0s 0p], Yandex 2.2 [240427c 211q 1f 0s 876p], Ask Jeeves 2.1 [13444c 0q 2f 0s 70p], Sourcegraph 2.1 [1005c 18q 0f 0s 152p], Google News 2.0 [7487c 132q 0f 0s 221p], Not Evil 2.0* [0c 0q 0f 0s 2p], SearXNG 1.8 [9051c 7q 3f 40049s 180p]^, WebCrawler 1.2 [2730c 9898q 0f 0s 0p]^

## Memory leak (31)

Naver 2.0 [9197c 0q 0f 0s 48p], Brave Search 2.0 [13415c 0q 0f 0s 0p], AltaVista 2.0 [7123c 0q 0f 0s 283p], Ecosia 1.9 [18184c 0q 0f 0s 212p], Google Books 1.8 [5830c 241q 0f 0s 264p], Semantic Scholar 1.8 [5020c 0q 0f 0s 0p], Phind 1.7 [0c 0q 0f 0s 120p], Kagi 1.7 [6410c 0q 0f 0s 544p], Dogpile 1.6 [5689c 0q 0f 0s 4p], PubMed 1.6 [16231c 202q 0f 0s 1166p], Skyscanner 1.5 [20514c 62q 0f 0s 45p], Startpage 1.5 [13651c 29q 0f 0s 2p], Justdial 1.4 [6288c 0q 0f 0s 0p], Live Search 1.4 [0c 187q 0f 0s 4p], Qwant 1.2 [7001c 0q 0f 0s 128p], GoTo 1.1 [0c 1068q 6f 0s 1p], Scopus 1.1 [6032c 97q 0f 0s 18p], OpenText 1.1 [6702c 146q 0f 0s 0p], Web of Science 1.1 [7805c 0q 0f 0s 0p], FAST Search & Transfer 1.0 [0c 33q 0f 0s 0p], Google Shopping 1.0 [1117c 74q 0f 0s 75p], Grams 1.0* [7297c 0q 0f 0s 0p], Lilo 1.0* [177c 45q 18f 0s 0p], Spock 1.0* [22c 2384q 4f 0s 0p], Genspark 1.0 [306c 0q 0f 0s 26p], Ahmia 0.9 [10736c 0q 0f 0s 1p], Info.com 0.9 [333c 225q 2f 0s 11p], BTDigg 0.9 [29131c 0q 0f 0s 8p], Go.com 0.8 [1034c 0q 0f 0s 337p], Dimensions 0.6 [0c 1271q 1f 0s 2p], Powerset 0.3 [0c 225q 0f 0s 20p]

## Race condition (29)

You.com 2.0 [2945c 0q 0f 0s 25p], Searx 1.7 [3434c 0q 3f 0s 68p], Yahoo! JAPAN 1.7 [0c 0q 0f 0s 18p], Google Patents 1.6 [1046c 20q 0f 0s 13p], Lycos 1.6 [3435c 0q 0f 0s 74p], CiteSeerX 1.6 [628c 0q 0f 0s 29p], MetaCrawler 1.5 [1928c 0q 0f 0s 10p], Sogou 1.4 [1618c 0q 0f 0s 7p], Excite 1.4 [4479c 0q 0f 0s 5p], Google Video 1.4 [2684c 2q 0f 0s 70p], TinEye 1.4 [2688c 0q 0f 0s 16p], Censys 1.3 [0c 0q 2f 471s 34p], Spokeo 1.2 [1933c 0q 0f 0s 2p], Trivago 1.2 [3284c 0q 0f 0s 9p], Petal Search 1.1 [1725c 0q 2f 0s 0p], Goo 1.1 [1915c 0q 0f 0s 1p], Technorati 1.1 [179c 0q 0f 0s 25p], YaCy 1.1 [1014c 0q 4f 4115s 40p], Tenor 1.0* [2566c 0q 0f 0s 0p], Exa 0.9 [0c 0q 0f 0s 49p], Kiddle 0.9 [2712c 0q 0f 0s 5p], Mojeek 0.8 [4067c 0q 0f 0s 51p], Teoma 0.8 [2173c 0q 0f 0s 2p], SearchFox 0.8 [0c 0q 0f 0s 29p], Snap.com 0.8 [0c 0q 0f 0s 18p], Wiby 0.7 [0c 0q 0f 0s 49p], PeekYou 0.7 [1522c 0q 0f 0s 1p], Sesam 0.0* [80c 28q 0f 0s 0p], Stract 0.0* [0c 0q 1f 2363s 0p]

## Heisenbug (356)

Youdao 1.8 [0c 0q 0f 0s 6p], grep.app 1.7 [0c 0q 0f 0s 17p], FOFA 1.7 [0c 0q 0f 0s 1p], Bing Images 1.7 [0c 0q 0f 0s 5p], Blackle 1.7 [428c 0q 0f 0s 2p], Krugle 1.6 [38c 0q 0f 0s 0p], Torrentz 1.6 [0c 0q 0f 0s 0p], Yisou 1.6 [0c 0q 0f 0s 1p], ZoomEye 1.6 [0c 0q 0f 0s 1p], Google Code Search 1.5 [202c 0q 0f 0s 2p], Halalgoogling 1.4 [78c 0q 0f 0s 0p], Yahoo! Directory 1.4 [0c 0q 0f 0s 0p], Bing News 1.4 [0c 0q 0f 0s 0p], Bing Videos 1.4 [840c 0q 0f 0s 1p], Momondo 1.4 [983c 0q 0f 0s 2p], Deja News 1.4 [0c 0q 0f 0s 14p], Kayak 1.4 [0c 0q 0f 0s 0p], Infoseek 1.4 [741c 0q 0f 0s 14p], CNKI 1.3 [0c 0q 0f 0s 2p], Mamma.com 1.3 [235c 0q 0f 0s 0p], Google Dataset Search 1.3 [372c 0q 0f 0s 0p], Daum 1.3 [1125c 0q 0f 0s 4p], isoHunt 1.2 [1081c 0q 0f 0s 2p], A9 1.2 [763c 0q 0f 0s 1p], Empas 1.2 [69c 0q 0f 0s 0p], PimEyes 1.2 [0c 0q 0f 0s 3p], Google Blog Search 1.2 [43c 0q 0f 0s 1p], Neeva 1.2 [746c 0q 0f 0s 4p], Koders 1.2 [17c 0q 0f 0s 1p], SAPO 1.2 [0c 0q 0f 0s 4p], Zuula 1.2 [251c 0q 0f 0s 0p], Andi 1.2 [0c 3q 7f 0s 0p], Presearch 1.2 [1417c 0q 0f 0s 0p], Jooble 1.2 [0c 0q 0f 0s 2p], Ekoru 1.2 [0c 0q 0f 0s 0p], 360 Search 1.2 [0c 0q 0f 0s 0p], HotBot 1.1 [777c 0q 0f 0s 16p], MetaGer 1.1 [719c 0q 0f 0s 5p], Shenma 1.1 [113c 0q 0f 0s 0p], SimplyHired 1.1 [0c 0q 0f 0s 0p], Adzuna 1.1 [0c 0q 0f 0s 5p], mozDex 1.1 [0c 0q 0f 0s 0p], The Lens 1.1 [369c 0q 0f 0s 1p], Cuil 1.1 [369c 0q 0f 0s 7p], Mullvad Leta 1.1 [0c 0q 0f 0s 8p], Seznam 1.1 [1349c 0q 0f 0s 15p], Yessle 1.1 [0c 0q 0f 0s 0p], Seeks 1.1 [279c 0q 1f 284s 0p], Blekko 1.1 [228c 4q 0f 0s 10p], Q-go 1.1 [121c 0q 0f 0s 0p], BinaryEdge 1.1 [0c 0q 0f 0s 1p], Magellan 1.1 [0c 0q 1f 0s 0p], Hitta.se 1.1 [0c 0q 0f 0s 5p], Google Squared 1.1 [0c 0q 0f 0s 0p], Cue 1.0 [570c 0q 0f 0s 1p], Zarebin 1.0 [0c 0q 0f 0s 0p], Mwmbl 1.0 [0c 0q 0f 0s 8p], AOL Search 1.0 [0c 0q 0f 0s 4p], Fireball 1.0 [508c 0q 0f 0s 0p], Najdi.si 1.0 [153c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Genspark: Race condition -> Memory leak — hn "genspark": 0 in the two years to 2024-12, 34 since (12 of them in the last 12 months), by 0 people before and 26 since in 32 threads; wiki Genspark: no recorded readers in 2024-11 under this or a former title, 306 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
