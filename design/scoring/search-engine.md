# Scoring: search-engine (Name a search engine)

120 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 13 (11%) | 10 | 0 |
| leak | 16 (13%) | 14 | 0 |
| race | 16 (13%) | 59 | 0 |
| heisenbug | 73 (61%) | 35 | 0 |

Same tier as today: 50/120 (42%).

## Off-by-one (2)

Google 6.7 [406659c 2632q 0f 0s], Bing 6.0* [0c 0q 6f 0s]

## Null pointer exception (13)

DuckDuckGo 4.1 [243364c 45q 1f 0s], Google Scholar 4.0* [69314c 127q 0f 0s], Perplexity AI 3.0* [66809c 0q 2f 0s], Google Images 3.0* [10806c 298q 0f 0s], Baidu 2.8 [20493c 96q 0f 0s], Shodan 2.5 [6173c 49q 2f 0s], Yahoo Search 2.5 [5656c 14q 0f 0s], Yandex 2.2 [240427c 211q 1f 0s], Ask Jeeves 2.1 [13444c 0q 0f 0s], Sourcegraph 2.1 [1005c 18q 0f 0s], Google News 2.0 [7487c 132q 0f 0s], SearXNG 1.8 [9051c 7q 3f 40049s]^, WebCrawler 1.2 [2730c 9898q 0f 0s]^

## Memory leak (16)

Naver 2.0 [9197c 0q 0f 0s], Brave Search 2.0 [13415c 0q 0f 0s], AltaVista 2.0 [7123c 0q 0f 0s], Ecosia 1.9 [18184c 0q 0f 0s], Google Books 1.8 [5830c 241q 0f 0s], Semantic Scholar 1.8 [5020c 0q 0f 0s], Kagi 1.7 [6410c 0q 0f 0s], Dogpile 1.6 [5689c 0q 0f 0s], PubMed 1.6 [16231c 202q 0f 0s], Skyscanner 1.5 [20514c 62q 0f 0s], Startpage 1.5 [13651c 29q 0f 0s], Live Search 1.4 [0c 187q 0f 0s], Qwant 1.2 [7001c 0q 0f 0s], Magellan 1.1 [0c 34q 1f 0s], Ahmia 0.9 [10736c 0q 0f 0s], PubSub 0.4 [60c 2985q 0f 0s]

## Race condition (16)

You.com 2.0 [2945c 0q 0f 0s], Searx 1.7 [3434c 0q 3f 0s], Lycos 1.6 [3435c 0q 0f 0s], MetaCrawler 1.5 [1928c 0q 0f 0s], Sogou 1.4 [1618c 0q 0f 0s], Excite 1.4 [4479c 0q 0f 0s], Google Video 1.4 [2684c 2q 0f 0s], TinEye 1.4 [2688c 0q 0f 0s], Trivago 1.2 [3284c 0q 0f 0s], Petal Search 1.1 [1725c 0q 0f 0s], Goo 1.1 [1915c 0q 0f 0s], YaCy 1.1 [1014c 0q 4f 4115s], Kiddle 0.9 [2712c 0q 0f 0s], Archie 0.8 [1551c 0q 1f 0s], Mojeek 0.8 [4067c 0q 0f 0s], Teoma 0.8 [2173c 0q 0f 0s]

## Heisenbug (73)

Bing Images 1.7 [0c 0q 0f 0s], Google Patents 1.6 [1046c 0q 0f 0s], Krugle 1.6 [38c 0q 0f 0s], CiteSeerX 1.6 [628c 0q 0f 0s], Google Code Search 1.5 [202c 0q 0f 0s], Momondo 1.4 [983c 0q 0f 0s], Kayak 1.4 [0c 0q 0f 0s], Infoseek 1.4 [741c 0q 0f 0s], Daum 1.3 [1125c 0q 0f 0s], Google Blog Search 1.2 [43c 0q 0f 0s], Neeva 1.2 [746c 0q 0f 0s], Koders 1.2 [17c 0q 0f 0s], Presearch 1.2 [1417c 0q 0f 0s], HotBot 1.1 [777c 0q 0f 0s], MetaGer 1.1 [719c 0q 0f 0s], Shenma 1.1 [113c 0q 0f 0s], Cuil 1.1 [369c 0q 0f 0s], Seznam 1.1 [1349c 0q 0f 0s], Seeks 1.1 [279c 0q 1f 284s], Technorati 1.1 [179c 0q 0f 0s], Q-go 1.1 [121c 0q 0f 0s], Fireball 1.0 [508c 0q 0f 0s], Najdi.si 1.0 [153c 0q 0f 0s], Microsoft Academic 1.0 [493c 0q 0f 0s], Mamma 1.0* [0c 0q 0f 0s], Swisscows 1.0 [1294c 0q 0f 0s], Mahalo.com 1.0 [187c 0q 0f 0s], Inktomi 0.9 [449c 0q 0f 0s], Rambler 0.9 [1128c 0q 1f 0s], Pubget 0.9 [14c 0q 0f 0s], Yep 0.9 [1466c 0q 0f 0s], HotelsCombined 0.9 [175c 0q 0f 0s], Info.com 0.9 [333c 0q 0f 0s], Parsijoo 0.9 [204c 0q 0f 0s], Chomp 0.9 [40c 0q 1f 0s], Hakia 0.9 [40c 0q 0f 0s], Search.ch 0.9 [290c 0q 0f 0s], Wandex 0.8 [0c 0q 0f 0s], Yippy 0.8 [313c 0q 1f 0s], Exalead 0.8 [199c 0q 0f 0s], Picsearch 0.8 [72c 0q 0f 0s], Jumpstation 0.8 [242c 0q 0f 0s], Leit.is 0.8 [206c 0q 0f 0s], Openverse 0.8 [637c 0q 0f 0s], Million Short 0.8 [122c 0q 0f 0s], InfoSpace 0.8 [1307c 0q 0f 0s], BASE 0.8 [549c 0q 0f 0s], Snap.com 0.8 [0c 0q 0f 0s], IceRocket 0.7 [86c 0q 0f 0s], Sproose 0.7 [39c 0q 0f 0s], Northern Light 0.7 [0c 0q 0f 0s], Pipl 0.7 [0c 0q 0f 0s], Swoogle 0.7 [78c 0q 0f 0s], Scirus 0.7 [0c 0q 0f 0s], Gigablast 0.7 [656c 0q 0f 0s], KidRex 0.7 [422c 0q 0f 0s], Open Text Index 0.7 [0c 0q 0f 0s], Science.gov 0.7 [86c 0q 0f 0s], Kartoo 0.7 [124c 0q 0f 0s], Zoo.com 0.6 [257c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
