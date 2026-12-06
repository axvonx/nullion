# Scoring: web-browser (Name a web browser)

129 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (4%) | 5 | 0 |
| npe | 11 (9%) | 11 | 0 |
| leak | 18 (14%) | 15 | 0 |
| race | 21 (16%) | 20 | 0 |
| heisenbug | 74 (57%) | 78 | 0 |

Same tier as today: 123/129 (95%).

## Off-by-one (5)

Google Chrome 6.1 [313132c 85570q 19f 0s 924p], Internet Explorer 6.0* [14830c 41210q 0f 0s 725p], Firefox 5.0 [80767c 49026q 48f 13995s 10280p], Safari 4.6 [45655c 4637q 3f 0s 0p], Microsoft Edge 4.5 [20264c 5805q 9f 0s 278p]

## Null pointer exception (11)

Opera 3.0 [19047c 0q 19f 0s 0p], Tor Browser 2.8 [0c 20q 13f 0s 0p], Netscape Navigator 2.5 [8218c 31q 1f 0s 925p], Vivaldi 2.2 [9547c 83q 17f 0s 541p], Arc 2.2 [13421c 6q 2f 0s 0p], Opera Mini 2.2 [9842c 132q 0f 0s 58p], Chromium 2.0* [57431c 770q 28f 0s 0p], Brave 2.0* [36171c 178q 17f 3829s 0p], Waterfox 1.2 [6545c 19q 13f 6407s 285p], Zen Browser 1.0 [11122c 0q 13f 46087s 185p]^, Ladybird 0.7 [4736c 0q 9f 70078s 0p]^

## Memory leak (18)

ELinks 1.7 [781c 36q 37f 0s 50p], Opera Mobile 1.7 [817c 47q 0f 0s 0p], Yandex Browser 1.6 [4800c 213q 6f 0s 11p], Samsung Browser 1.6 [5105c 23q 0f 0s 29p], Firefox Focus 1.6 [1083c 0q 0f 0s 104p], qutebrowser 1.6 [1163c 7q 32f 11790s 58p], UC Browser 1.5 [9721c 47q 0f 0s 2p], NCSA Mosaic 1.5 [7167c 0q 2f 0s 40p], Ungoogled Chromium 1.4 [4158c 0q 13f 0s 145p], Internet Explorer Mobile 1.4 [312c 41q 0f 0s 0p], LibreWolf 1.4 [8738c 0q 20f 0s 488p], Iceweasel 1.2 [1196c 109q 3f 0s 42p], Nyxt 1.1 [0c 0q 9f 11085s 0p], SeaMonkey 0.9 [2493c 31q 22f 0s 57p], Comet 0.9 [1842c 0q 7f 0s 0p], Browsh 0.9 [582c 0q 8f 19143s 27p], Floorp 0.8 [2722c 0q 8f 8517s 77p], Dillo 0.6 [1645c 0q 26f 1169s 151p]

## Race condition (21)

DuckDuckGo Browser 1.9 [0c 0q 0f 0s 29p], Netscape Communicator 1.6 [669c 0q 1f 0s 22p], w3m 1.4 [1375c 0q 0f 1091s 0p], Konqueror 1.3 [2937c 27q 30f 0s 87p], Links 1.3 [2042c 0q 46f 0s 0p], Mullvad Browser 1.1 [0c 0q 10f 2683s 77p], Pale Moon 1.1 [4171c 18q 16f 0s 59p], Dolphin 1.1 [581c 27q 0f 0s 0p], GNOME Web 1.1 [2461c 29q 1f 0s 0p], GNU IceCat 1.1 [3414c 8q 8f 0s 44p], Mozilla Application Suite 1.0 [1109c 0q 0f 0s 21p], WorldWideWeb 1.0 [4145c 0q 0f 0s 28p], Amazon Silk 0.9 [1144c 17q 0f 0s 0p], Uzbl 0.9 [211c 1q 5f 1043s 5p], Midori 0.9 [1956c 26q 20f 429s 0p], Conkeror 0.7 [224c 21q 3f 0s 0p], Otter Browser 0.6 [842c 0q 20f 1996s 0p], NetSurf 0.6 [1855c 0q 33f 0s 59p], Falkon 0.6 [1431c 0q 36f 496s 43p], Basilisk 0.5 [1537c 0q 8f 0s 0p], Vimb 0.0* [0c 0q 13f 1483s 1p]

## Heisenbug (74)

Opera GX 1.8 [0c 0q 6f 0s 9p], Ceno Browser 1.5 [0c 0q 0f 0s 3p], QQ Browser 1.4 [1228c 0q 1f 0s 0p], Iridium 1.2 [0c 0q 2f 0s 0p], Avast Secure Browser 1.1 [468c 0q 1f 0s 0p], Citrio 1.1 [44c 0q 0f 0s 0p], EWW 1.1 [1109c 0q 0f 0s 3p], Puffin Browser 1.1 [944c 2q 0f 0s 0p], Flock 1.0 [1406c 0q 0f 0s 0p], Cốc Cốc 1.0 [888c 0q 0f 0s 0p], Naver Whale 1.0 [439c 0q 1f 0s 0p], Maxthon 0.9 [610c 7q 1f 0s 6p], iCab 0.9 [290c 0q 1f 0s 6p], Vanadium 0.9 [0c 0q 0f 0s 0p], Sleipnir 0.8 [465c 0q 1f 0s 0p], Beaker 0.8 [244c 0q 0f 0s 0p], IBM WebExplorer 0.8 [173c 0q 0f 0s 2p], Lunascape 0.8 [358c 0q 0f 0s 0p], Eolie 0.8 [0c 0q 5f 0s 0p], Camino 0.8 [426c 4q 0f 0s 0p], K-Meleon 0.8 [1346c 0q 2f 0s 8p], Epic 0.7 [562c 0q 0f 0s 0p], Kazehakase 0.7 [62c 0q 2f 0s 0p], Opera Coast 0.7 [59c 0q 0f 0s 0p], Oregano 0.7 [10c 0q 8f 0s 0p], Cliqz 0.7 [322c 0q 1f 0s 12p], Xombrero 0.7 [175c 0q 3f 0s 0p], Surf 0.7 [944c 0q 0f 0s 0p], Galeon 0.7 [214c 0q 0f 0s 4p], Blazer 0.7 [188c 0q 0f 0s 0p], SRWare Iron 0.6 [503c 7q 1f 0s 0p], Ghostzilla 0.6 [78c 0q 0f 0s 1p], Minimo 0.6 [76c 0q 0f 0s 0p], Dolphin Anty 0.6 [1122c 0q 1f 0s 0p], Dooble 0.6 [482c 0q 11f 531s 2p], NetFront 0.6 [432c 0q 0f 0s 6p], CM Browser 0.6 [165c 0q 0f 0s 0p], OmniWeb 0.6 [261c 0q 0f 0s 8p], Nokia Browser for Symbian 0.6 [180c 9q 0f 0s 1p], Skyfire 0.6 [147c 0q 0f 0s 0p], Arora 0.6 [333c 0q 11f 277s 0p], GreenBrowser 0.6 [246c 0q 0f 0s 0p], Iris Browser 0.6 [137c 0q 0f 0s 0p], Arachne 0.6 [539c 0q 0f 0s 0p], IBrowse 0.6 [73c 0q 0f 0s 0p], ThunderHawk 0.6 [68c 0q 0f 0s 0p], Line Mode Browser 0.6 [1010c 0q 0f 0s 0p], Emacs/W3 0.6 [0c 0q 0f 0s 2p], AWeb 0.6 [87c 0q 1f 0s 0p], Mercury Browser 0.5 [77c 0q 2f 0s 0p], Shiira 0.5 [128c 0q 0f 0s 0p], Arena 0.5 [233c 0q 0f 0s 0p], QtWeb 0.5 [171c 0q 2f 75s 1p], Beonex Communicator 0.5 [53c 0q 0f 0s 1p], WinWAP 0.5 [23c 0q 0f 0s 0p], Cyberdog 0.5 [478c 0q 0f 0s 0p], Timberwolf 0.5 [121c 0q 1f 0s 0p], Fresco 0.5 [0c 0q 1f 0s 0p], Spyglass Mosaic 0.4 [0c 0q 0f 0s 0p], ViolaWWW 0.4 [763c 0q 0f 0s 4p] ...

## Recency: lifted one tier by a rise in the last two years

- Waterfox: Memory leak -> Null pointer exception — hn "waterfox": 141 in the two years to 2024-12, 444 since (224 of them in the last 12 months), by 84 people before and 285 since in 197 threads
- Comet: Race condition -> Memory leak — hn "comet + perplexity": 0 in the two years to 2024-12, 148 since (32 of them in the last 12 months), by 0 people before and 133 since in 114 threads; wiki Comet_(browser): no recorded readers in 2024-11 under this or a former title, 1,842 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
