# Scoring: music-streaming-service (Name a music streaming service)

83 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (6%) | 4 | 0 |
| npe | 8 (10%) | 8 | 0 |
| leak | 4 (5%) | 10 | 0 |
| race | 11 (13%) | 29 | 0 |
| heisenbug | 55 (66%) | 32 | 0 |

Same tier as today: 46/83 (55%).

## Off-by-one (5)

Spotify 6.2 [70482c 4169q 15f 0s 0p], YouTube Music 5.0* [41242c 0q 5f 34185s 0p], Pandora 5.0* [4704c 0q 6f 0s 0p], Amazon Music 5.0* [2774c 0q 2f 0s 0p], Apple Music 4.8 [12770c 199q 1f 183s 0p]

## Null pointer exception (8)

SoundCloud 4.0* [29316c 2090q 1f 625s 0p], Bandcamp 2.6 [7566c 0q 0f 0s 0p], iHeartRadio 2.5 [5710c 0q 0f 0s 0p], Deezer 2.4 [4672c 329q 3f 0s 0p], Tidal 2.3 [15011c 0q 6f 0s 0p], Napster 2.1 [28146c 0q 0f 0s 0p], Google Play Music 2.1 [3685c 49q 0f 0s 0p], Last.fm 2.1 [3422c 333q 3f 0s 0p]

## Memory leak (4)

Beats Music 1.5 [1361c 40q 0f 0s 0p], Slacker Radio 1.4 [5171c 0q 0f 0s 0p], Qobuz 1.1 [5446c 0q 2f 0s 0p], Bugs 0.8 [139c 141q 0f 0s 0p]

## Race condition (11)

QQ Music 2.0 [2369c 0q 3f 0s 0p], JioSaavn 2.0 [2328c 0q 0f 0s 0p], Grooveshark 1.7 [1471c 26q 0f 0s 0p], Mixcloud 1.6 [767c 11q 0f 0s 0p], Groove Music 1.4 [1438c 29q 0f 0s 0p], Audiomack 1.4 [2613c 0q 0f 0s 0p], Rdio 1.4 [612c 21q 0f 0s 0p], Joox 1.3 [489c 16q 0f 0s 0p], Rhapsody 1.2 [1620c 0q 5f 0s 0p], Nintendo Music 0.5 [2781c 0q 0f 0s 0p], Batanga Radio 0.4 [4190c 0q 0f 0s 0p]

## Heisenbug (55)

NetEase Cloud Music 1.9 [1388c 0q 2f 0s 0p], Gaana 1.8 [1219c 0q 0f 0s 0p], KuGou 1.7 [294c 0q 0f 0s 0p], Yandex Music 1.6 [579c 0q 4f 0s 0p], iTunes Radio 1.4 [314c 0q 0f 0s 0p], TikTok Music 1.4 [569c 0q 0f 0s 0p], Baidu Music 1.4 [21c 0q 0f 0s 0p], Turntable.fm 1.4 [366c 0q 4f 0s 0p], KKBOX 1.3 [464c 0q 2f 0s 0p], Moov 1.3 [140c 0q 0f 0s 0p], KakaoMusic 1.2 [61c 0q 0f 0s 0p], Naver Vibe 1.2 [119c 0q 0f 0s 0p], Line Music 1.2 [443c 0q 0f 0s 0p], Jango 1.2 [0c 0q 0f 0s 0p], Simfy 1.2 [31c 0q 0f 0s 0p], thesixtyone 1.2 [77c 0q 0f 0s 0p], Songza 1.2 [338c 0q 0f 0s 0p], Anghami 1.1 [938c 0q 0f 0s 0p], Sua Música 1.1 [67c 0q 0f 0s 0p], Boomplay 1.1 [753c 0q 0f 0s 0p], Thumbplay 1.1 [0c 0q 0f 0s 0p], Yahoo! Music Unlimited 1.0 [424c 0q 0f 0s 0p], AliMusic 1.0 [51c 0q 0f 0s 0p], Melon 1.0* [0c 0q 2f 0s 0p], Ubuntu One Music 1.0 [0c 0q 0f 0s 0p], Music Unlimited 0.9 [734c 0q 0f 0s 0p], Rara 0.9 [32c 0q 0f 0s 0p], MixRadio 0.9 [162c 4q 0f 0s 0p], Patari 0.9 [117c 0q 0f 0s 0p], Wowloud 0.9 [12c 0q 0f 0s 0p], Pulselocker 0.8 [24c 0q 0f 0s 0p], Style Jukebox 0.8 [27c 0q 0f 0s 0p], Raaga 0.8 [242c 0q 0f 0s 0p], Musicovery 0.7 [0c 0q 0f 0s 0p], AccuRadio 0.7 [693c 0q 0f 0s 0p], Radical.fm 0.7 [25c 0q 0f 0s 0p], Zune Pass 0.7 [765c 0q 0f 0s 0p], Genie Music 0.7 [378c 0q 0f 0s 0p], IDAGIO 0.7 [290c 0q 1f 0s 0p], Stingray Music 0.7 [943c 0q 0f 0s 0p], RockMyRun 0.7 [30c 0q 0f 0s 0p], SoundClick 0.7 [289c 0q 0f 0s 0p], Guvera 0.7 [117c 0q 0f 0s 0p], LiveOne 0.6 [807c 0q 0f 0s 0p], Aftown 0.6 [0c 0q 0f 0s 0p], MOG 0.6 [0c 0q 0f 0s 0p], Electric Jukebox 0.6 [0c 0q 0f 0s 0p], Claro Música 0.6 [49c 0q 0f 0s 0p], Blinkbox Music 0.6 [0c 0q 0f 0s 0p], Mflow 0.5 [0c 4q 0f 0s 0p], 24Six 0.5 [330c 0q 0f 0s 0p], Primephonic 0.5 [200c 0q 0f 0s 0p], Milk Music 0.5 [103c 0q 0f 0s 0p], GYROstream 0.3 [93c 0q 0f 0s 0p], ROXi 0.0* [203c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
