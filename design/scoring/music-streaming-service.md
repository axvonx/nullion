# Scoring: music-streaming-service (Name a music streaming service)

156 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (3%) | 5 | 0 |
| npe | 8 (5%) | 8 | 0 |
| leak | 5 (3%) | 12 | 0 |
| race | 12 (8%) | 44 | 0 |
| heisenbug | 126 (81%) | 87 | 0 |

Same tier as today: 114/156 (73%).

## Off-by-one (5)

Spotify 6.2 [70482c 4169q 15f 0s 0p], YouTube Music 5.0* [41242c 0q 5f 34185s 0p], Pandora 5.0* [4704c 0q 6f 0s 0p], Amazon Music 5.0* [2774c 0q 2f 0s 0p], Apple Music 4.8 [12770c 199q 1f 183s 0p]

## Null pointer exception (8)

SoundCloud 4.0* [29316c 2090q 1f 625s 0p], Bandcamp 2.6 [7566c 0q 0f 0s 0p], iHeartRadio 2.5 [5710c 0q 0f 0s 0p], Deezer 2.4 [4672c 329q 3f 0s 0p], Tidal 2.3 [15011c 0q 6f 0s 0p], Napster 2.1 [28146c 0q 0f 0s 0p], Google Play Music 2.1 [3685c 49q 0f 0s 0p], Last.fm 2.1 [3422c 333q 3f 0s 0p]

## Memory leak (5)

Wynk Music 1.6 [25257c 0q 0f 0s 0p], Beats Music 1.5 [1361c 40q 0f 0s 0p], Slacker Radio 1.4 [5171c 0q 0f 0s 0p], Qobuz 1.1 [5446c 0q 2f 0s 0p], Bugs 0.8 [139c 141q 0f 0s 0p]

## Race condition (12)

QQ Music 2.0 [2369c 0q 3f 0s 0p], JioSaavn 2.0 [2328c 0q 0f 0s 0p], Grooveshark 1.7 [1471c 26q 0f 0s 0p], Mixcloud 1.6 [767c 11q 0f 0s 0p], Groove Music 1.4 [1438c 29q 0f 0s 0p], Audiomack 1.4 [2613c 0q 0f 0s 0p], Rdio 1.4 [612c 21q 0f 0s 0p], Joox 1.3 [489c 16q 0f 0s 0p], Rhapsody 1.2 [1620c 0q 5f 0s 0p], Muve Music 0.7 [2178c 0q 0f 0s 0p], Nintendo Music 0.5 [2781c 0q 0f 0s 0p], Batanga Radio 0.4 [4190c 0q 0f 0s 0p]

## Heisenbug (126)

NetEase Cloud Music 1.9 [1388c 0q 2f 0s 0p], Gaana 1.8 [1219c 0q 0f 0s 0p], Audius 1.7 [0c 0q 2f 0s 0p], KuGou 1.7 [294c 0q 0f 0s 0p], Yandex Music 1.6 [579c 0q 4f 0s 0p], 8tracks 1.6 [0c 0q 0f 0s 0p], Free Music Archive 1.5 [0c 0q 0f 0s 0p], iTunes Radio 1.4 [314c 0q 0f 0s 0p], Mi Music 1.4 [0c 0q 0f 0s 0p], Xiami Music 1.4 [0c 0q 1f 0s 0p], TikTok Music 1.4 [569c 0q 0f 0s 0p], Baidu Music 1.4 [21c 0q 0f 0s 0p], Turntable.fm 1.4 [366c 0q 4f 0s 0p], KKBOX 1.3 [464c 0q 2f 0s 0p], Moov 1.3 [140c 0q 0f 0s 0p], Resso 1.3 [0c 0q 0f 0s 0p], KakaoMusic 1.2 [61c 0q 0f 0s 0p], Lala 1.2 [0c 0q 1f 0s 0p], Naver Vibe 1.2 [119c 0q 0f 0s 0p], Line Music 1.2 [443c 0q 0f 0s 0p], Brain.fm 1.2 [0c 0q 1f 7s 0p], Jango 1.2 [0c 0q 0f 0s 0p], Zvuk 1.2 [0c 0q 0f 0s 0p], Endel 1.2 [0c 0q 0f 0s 0p], Simfy 1.2 [31c 0q 0f 0s 0p], Fizy 1.2 [0c 0q 0f 0s 0p], thesixtyone 1.2 [77c 0q 0f 0s 0p], Songza 1.2 [338c 0q 0f 0s 0p], FLO 1.2 [0c 0q 0f 0s 0p], Hype Machine 1.2 [0c 0q 0f 0s 0p], Resonate 1.1 [56c 0q 1f 0s 0p], Anghami 1.1 [938c 0q 0f 0s 0p], Sua Música 1.1 [67c 0q 0f 0s 0p], DatPiff 1.1 [1237c 0q 0f 0s 0p], Boomplay 1.1 [753c 0q 0f 0s 0p], Huawei Music 1.1 [0c 0q 0f 0s 0p], Hungama Music 1.1 [0c 0q 0f 0s 0p], Rakuten Music 1.1 [0c 0q 0f 0s 0p], PureVolume 1.1 [500c 0q 0f 0s 0p], Jamendo 1.1 [458c 0q 0f 0s 0p], Thumbplay 1.1 [0c 0q 0f 0s 0p], Mixcrate 1.1 [49c 0q 0f 0s 0p], Migu Music 1.1 [0c 0q 0f 0s 0p], Cdigix 1.0 [0c 0q 0f 0s 0p], Yahoo! Music Unlimited 1.0 [424c 0q 0f 0s 0p], Juke 1.0 [0c 0q 3f 0s 0p], Kuwo 1.0 [0c 0q 0f 0s 0p], Melon 1.0* [1005c 0q 2f 0s 0p], AliMusic 1.0 [51c 0q 0f 0s 0p], Mirlo 1.0 [0c 0q 0f 0s 0p], Spinrilla 1.0 [0c 0q 0f 0s 0p], Ubuntu One Music 1.0 [0c 0q 0f 0s 0p], Imeem 1.0 [534c 0q 0f 0s 0p], ReverbNation 0.9 [562c 0q 0f 0s 0p], Myspace Music 0.9 [0c 0q 0f 0s 0p], LAUNCHcast 0.9 [0c 0q 0f 0s 0p], Muud 0.9 [0c 0q 0f 0s 0p], Focus@Will 0.9 [45c 0q 2f 0s 0p], Apple Music Classical 0.9 [0c 0q 0f 0s 0p], Music Unlimited 0.9 [734c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
