# Scoring: web-browser (Name a web browser)

126 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (4%) | 5 | 0 |
| npe | 11 (9%) | 10 | 0 |
| leak | 16 (13%) | 17 | 0 |
| race | 20 (16%) | 22 | 0 |
| heisenbug | 74 (59%) | 72 | 0 |

Same tier as today: 120/126 (95%).

## Off-by-one (5)

Google Chrome 6.1 [313132c 85570q 19f 0s], Internet Explorer 6.0* [14830c 41210q 0f 0s], Firefox 5.0 [80767c 49026q 48f 13995s], Safari 4.6 [45655c 4637q 3f 0s], Microsoft Edge 4.5 [20264c 5805q 9f 0s]

## Null pointer exception (11)

Opera 3.0 [19047c 0q 19f 0s], Tor Browser 2.8 [0c 20q 13f 0s], Netscape Navigator 2.5 [8218c 31q 1f 0s], Vivaldi 2.2 [9547c 83q 17f 0s], Arc 2.2 [13421c 6q 2f 0s], Opera Mini 2.2 [9842c 132q 0f 0s], Chromium 2.0* [57431c 770q 28f 0s], Brave 2.0* [36171c 178q 17f 3829s], Waterfox 1.2 [6545c 19q 13f 6407s], Zen Browser 1.0 [11122c 0q 13f 46087s]^, Ladybird 0.7 [4736c 0q 9f 70078s]^

## Memory leak (16)

ELinks 1.7 [781c 36q 37f 0s], Opera Mobile 1.7 [817c 47q 0f 0s], Yandex Browser 1.6 [4800c 213q 6f 0s], Samsung Browser 1.6 [5105c 23q 0f 0s], qutebrowser 1.6 [1163c 7q 32f 11790s], UC Browser 1.5 [9721c 47q 0f 0s], NCSA Mosaic 1.5 [7167c 0q 2f 0s], Internet Explorer Mobile 1.4 [312c 41q 0f 0s], LibreWolf 1.4 [8738c 0q 20f 0s], Iceweasel 1.2 [1196c 109q 3f 0s], Nyxt 1.1 [0c 0q 9f 11085s], SeaMonkey 0.9 [2493c 31q 22f 0s], Comet 0.9 [1842c 0q 7f 0s], Browsh 0.9 [582c 0q 8f 19143s], Floorp 0.8 [2722c 0q 8f 8517s], Kylo 0.2 [35c 68q 0f 0s]

## Race condition (20)

Ungoogled Chromium 1.4 [4158c 0q 13f 0s], w3m 1.4 [1375c 0q 0f 1091s], Konqueror 1.3 [2937c 27q 30f 0s], Links 1.3 [2042c 0q 46f 0s], Mullvad Browser 1.1 [0c 0q 10f 2683s], Pale Moon 1.1 [4171c 18q 16f 0s], Dolphin 1.1 [581c 27q 0f 0s], GNOME Web 1.1 [2461c 29q 1f 0s], GNU IceCat 1.1 [3414c 8q 8f 0s], WorldWideWeb 1.0 [4145c 0q 0f 0s], Amazon Silk 0.9 [1144c 17q 0f 0s], Uzbl 0.9 [211c 1q 5f 1043s], Midori 0.9 [1956c 26q 20f 429s], Conkeror 0.7 [224c 21q 3f 0s], Otter Browser 0.6 [842c 0q 20f 1996s], NetSurf 0.6 [1855c 0q 33f 0s], Falkon 0.6 [1431c 0q 36f 496s], Dillo 0.6 [1645c 0q 26f 1169s], Basilisk 0.5 [1537c 0q 8f 0s], Vimb 0.0* [0c 0q 13f 1483s]

## Heisenbug (74)

DuckDuckGo Browser 1.9 [0c 0q 0f 0s], Netscape Communicator 1.6 [669c 0q 1f 0s], Firefox Focus 1.6 [1083c 0q 0f 0s], Ceno Browser 1.5 [0c 0q 0f 0s], QQ Browser 1.4 [1228c 0q 1f 0s], Iridium 1.2 [0c 0q 2f 0s], Avast Secure Browser 1.1 [468c 0q 1f 0s], Citrio 1.1 [44c 0q 0f 0s], Eww 1.1 [1109c 0q 0f 0s], Puffin Browser 1.1 [944c 2q 0f 0s], Flock 1.0 [1406c 0q 0f 0s], Mozilla Application Suite 1.0 [1109c 0q 0f 0s], Cốc Cốc 1.0 [888c 0q 0f 0s], Naver Whale 1.0 [439c 0q 1f 0s], Maxthon 0.9 [610c 7q 1f 0s], ICab 0.9 [290c 0q 1f 0s], Sleipnir 0.8 [465c 0q 1f 0s], Beaker 0.8 [244c 0q 0f 0s], IBM WebExplorer 0.8 [173c 0q 0f 0s], Lunascape 0.8 [358c 0q 0f 0s], Eolie 0.8 [0c 0q 5f 0s], Camino 0.8 [426c 4q 0f 0s], K-Meleon 0.8 [1346c 0q 2f 0s], Epic 0.7 [562c 0q 0f 0s], Kazehakase 0.7 [62c 0q 2f 0s], Opera Coast 0.7 [59c 0q 0f 0s], Oregano 0.7 [10c 0q 8f 0s], Cliqz 0.7 [322c 0q 1f 0s], Xombrero 0.7 [175c 0q 3f 0s], Surf 0.7 [944c 0q 0f 0s], Galeon 0.7 [214c 0q 0f 0s], Blazer 0.7 [188c 0q 0f 0s], SRWare Iron 0.6 [503c 7q 1f 0s], Ghostzilla 0.6 [78c 0q 0f 0s], Minimo 0.6 [76c 0q 0f 0s], Dolphin Anty 0.6 [1122c 0q 1f 0s], Dooble 0.6 [482c 0q 11f 531s], NetFront 0.6 [432c 0q 0f 0s], CM Browser 0.6 [165c 0q 0f 0s], OmniWeb 0.6 [261c 0q 0f 0s], Nokia Browser for Symbian 0.6 [180c 9q 0f 0s], Skyfire 0.6 [147c 0q 0f 0s], Arora 0.6 [333c 0q 11f 277s], GreenBrowser 0.6 [246c 0q 0f 0s], Iris Browser 0.6 [137c 0q 0f 0s], Arachne 0.6 [539c 0q 0f 0s], IBrowse 0.6 [73c 0q 0f 0s], ThunderHawk 0.6 [68c 0q 0f 0s], Line Mode Browser 0.6 [1010c 0q 0f 0s], Emacs/W3 0.6 [0c 0q 0f 0s], AWeb 0.6 [87c 0q 1f 0s], Mercury Browser 0.5 [77c 0q 2f 0s], Shiira 0.5 [128c 0q 0f 0s], Arena 0.5 [233c 0q 0f 0s], QtWeb 0.5 [171c 0q 2f 75s], Beonex Communicator 0.5 [53c 0q 0f 0s], WinWAP 0.5 [23c 0q 0f 0s], Cyberdog 0.5 [478c 0q 0f 0s], Timberwolf 0.5 [121c 0q 1f 0s], Fresco 0.5 [0c 0q 1f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- Waterfox: Memory leak -> Null pointer exception — hn "waterfox": 140 in the two years to 2024-12, 447 since (225 of them in the last 12 months), by 83 people before and 286 since in 201 threads
- Comet: Race condition -> Memory leak — hn "comet + perplexity": 0 in the two years to 2024-12, 145 since (30 of them in the last 12 months), by 0 people before and 131 since in 114 threads; wiki Comet_(browser): no recorded readers in 2024-11 under this or a former title, 1,842 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
