# Scoring: web-browser (Name a web browser)

683 answers (Bit Flip and Works on my machine left out); 31 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (1%) | 7 | 0 |
| npe | 12 (2%) | 13 | 0 |
| leak | 31 (5%) | 31 | 0 |
| race | 34 (5%) | 32 | 0 |
| heisenbug | 599 (88%) | 600 | 0 |

Same tier as today: 681/683 (100%).

## Off-by-one (7)

Google Chrome 6.1 [313132c 85570q 19f 0s 924p], Internet Explorer 6.0* [14830c 41210q 1f 0s 725p], Mozilla 6.0* [14538c 1746q 1f 0s 0p], Firefox 5.0 [80767c 49026q 48f 13995s 10280p], DuckDuckGo 5.0* [243364c 45q 1f 0s 0p], Safari 4.6 [45655c 4637q 3f 0s 0p], Microsoft Edge 4.5 [20264c 5805q 9f 0s 278p]

## Null pointer exception (12)

Opera 3.0 [19047c 0q 19f 0s 0p], Tor Browser 2.8 [0c 20q 13f 0s 0p], Netscape Navigator 2.5 [8218c 31q 1f 0s 925p], Vivaldi 2.2 [9547c 83q 17f 0s 541p], Arc 2.2 [13421c 6q 2f 0s 0p], Opera Mini 2.2 [9842c 132q 0f 0s 58p], Chromium 2.0* [57431c 770q 28f 0s 0p], Brave 2.0* [36171c 178q 17f 3829s 0p], Waterfox 1.2 [6545c 19q 13f 6407s 285p], Responsively App 1.1 [0c 0q 4f 25655s 1p]^, Zen Browser 1.0 [11122c 0q 13f 46087s 185p]^, Ladybird 0.7 [4736c 0q 9f 70078s 0p]^

## Memory leak (31)

Android Browser 1.9 [0c 526q 0f 0s 0p], ELinks 1.7 [781c 36q 37f 0s 50p], Opera Mobile 1.7 [817c 47q 0f 0s 0p], Yandex Browser 1.6 [4800c 213q 6f 0s 11p], Samsung Browser 1.6 [5105c 23q 0f 0s 29p], Firefox Focus 1.6 [1083c 0q 0f 0s 104p], Ecosia Browser 1.6 [18184c 0q 1f 0s 0p], qutebrowser 1.6 [1163c 7q 32f 11790s 58p], UC Browser 1.5 [9721c 47q 0f 0s 2p], NCSA Mosaic 1.5 [7167c 0q 2f 0s 40p], Ungoogled Chromium 1.4 [4158c 0q 13f 0s 145p], Internet Explorer Mobile 1.4 [312c 41q 0f 0s 0p], LibreWolf 1.4 [8738c 0q 20f 0s 488p], Iceweasel 1.2 [1196c 109q 3f 0s 42p], Baidu Browser 1.2 [357c 96q 0f 0s 0p], Nyxt 1.1 [0c 0q 9f 11085s 0p], Polaris 1.1 [0c 100q 0f 0s 0p], SeaMonkey 0.9 [2493c 31q 22f 0s 57p], Thorium 0.9 [0c 0q 8f 7723s 0p], Comet 0.9 [1842c 0q 7f 0s 0p], Browsh 0.9 [582c 0q 8f 19143s 27p], Floorp 0.8 [2722c 0q 8f 8517s 77p], Cromite 0.8 [0c 0q 4f 8661s 29p], Sidekick 0.7 [0c 40q 0f 0s 0p], Carbonyl 0.7 [0c 0q 2f 19635s 0p], Synth 0.6 [0c 96q 0f 0s 0p], Orion 0.6 [0c 0q 1f 0s 119p], Off By One 0.6 [0c 53q 0f 0s 0p], Dillo 0.6 [1645c 0q 26f 1169s 151p], BrowserOS 0.3 [0c 0q 3f 14805s 25p], ChatGPT Atlas 0.3 [3963c 0q 1f 0s 84p]

## Race condition (34)

Lynx 1.9 [4815c 0q 48f 0s 0p], DuckDuckGo Browser 1.9 [0c 0q 0f 0s 29p], Netscape Communicator 1.6 [669c 0q 1f 0s 22p], w3m 1.4 [1375c 0q 0f 1091s 0p], Konqueror 1.3 [2937c 27q 30f 0s 87p], Links 1.3 [2042c 0q 46f 0s 0p], Polypane 1.3 [0c 0q 3f 0s 23p], Fennec 1.2 [2194c 0q 0f 0s 0p], Mullvad Browser 1.1 [0c 0q 10f 2683s 77p], Pale Moon 1.1 [4171c 18q 16f 0s 59p], Dolphin 1.1 [581c 27q 0f 0s 0p], GNOME Web 1.1 [2461c 29q 1f 0s 0p], GNU IceCat 1.1 [3414c 8q 8f 0s 44p], Luakit 1.1 [0c 0q 14f 2340s 10p], Torch 1.0 [3093c 0q 4f 0s 0p], Mozilla Application Suite 1.0 [1109c 0q 0f 0s 21p], WorldWideWeb 1.0 [4145c 0q 0f 0s 28p], Amazon Silk 0.9 [1144c 17q 0f 0s 0p], Kiwi Browser 0.9 [0c 0q 0f 0s 30p], Uzbl 0.9 [211c 1q 5f 1043s 5p], Midori 0.9 [1956c 26q 20f 429s 0p], Maelstrom 0.7 [0c 0q 22f 0s 0p], Conkeror 0.7 [224c 21q 3f 0s 0p], Cheshire 0.7 [0c 17q 0f 0s 0p], Otter Browser 0.6 [842c 0q 20f 1996s 0p], NetSurf 0.6 [1855c 0q 33f 0s 59p], Falkon 0.6 [1431c 0q 36f 496s 43p], Glide Browser 0.5 [0c 0q 2f 1525s 0p], Basilisk 0.5 [1537c 0q 8f 0s 0p], Flow Browser 0.4 [0c 0q 1f 1108s 0p], Supermium 0.3 [2523c 0q 2f 0s 15p], MacWWW 0.2 [108c 0q 43f 0s 0p], Vimb 0.0* [0c 0q 13f 1483s 1p], Vieb 0.0* [0c 0q 5f 1631s 0p]

## Heisenbug (599)

DuckDuckGo Private Browser 2.0 [0c 0q 0f 0s 0p], Onion Browser 1.9 [0c 0q 0f 0s 0p], Opera GX 1.8 [0c 0q 6f 0s 9p], Arc Search 1.8 [0c 0q 0f 0s 0p], WebDiscover 1.6 [0c 0q 0f 0s 0p], Silk 1.5 [0c 0q 4f 0s 0p], Ceno Browser 1.5 [0c 0q 0f 0s 3p], MSN Explorer 1.4 [0c 0q 0f 0s 4p], 360 Web Browser 1.4 [25c 0q 0f 0s 0p], Pola Browser 1.4 [0c 0q 0f 0s 1p], QQ Browser 1.4 [1228c 0q 1f 0s 0p], NetCruiser 1.3 [0c 0q 0f 0s 0p], Steel 1.3 [64c 0q 2f 0s 0p], Iridium 1.2 [0c 0q 2f 0s 0p], Cruz 1.2 [0c 0q 0f 0s 0p], Prism 1.2 [0c 0q 0f 0s 0p], Puffin 1.2 [0c 0q 3f 0s 0p], 360 Secure Browser 1.2 [774c 0q 0f 0s 0p], Huawei Browser 1.2 [0c 3q 0f 0s 1p], Wolvic 1.2 [0c 0q 0f 0s 0p], Weltweitimnetz Browser 1.2 [0c 0q 0f 0s 0p], Fellou 1.2 [0c 0q 0f 0s 10p], Opera Touch 1.2 [0c 0q 0f 0s 0p], InternetWorks 1.2 [0c 0q 0f 0s 0p], Light 1.2 [288c 0q 13f 0s 0p], 360 Speed Browser 1.2 [0c 0q 0f 0s 0p], Opera Neon 1.2 [0c 0q 1f 0s 0p], Avast Secure Browser 1.1 [468c 0q 1f 0s 0p], Citrio 1.1 [44c 0q 0f 0s 0p], Tuber 1.1 [0c 0q 1f 0s 0p], Voyager 1.1 [38c 0q 0f 0s 0p], 115 Browser 1.1 [0c 0q 1f 0s 0p], EWW 1.1 [1109c 0q 0f 0s 3p], Element Browser 1.1 [0c 0q 0f 0s 0p], Edgescape Navigator 1.1 [0c 0q 1f 3s 0p], K-browser 1.1 [0c 0q 1f 0s 0p], Lolifox 1.1 [0c 0q 0f 0s 0p], Ghostery Browser 1.1 [0c 0q 1f 0s 1p], UR Browser 1.1 [0c 0q 0f 0s 0p], Puffin Browser 1.1 [944c 2q 0f 0s 0p], 360 AI Browser 1.1 [0c 0q 0f 0s 0p], Baidu Mobile Browser 1.1 [0c 0q 0f 0s 0p], Whale 1.1 [0c 0q 4f 0s 0p], Quark 1.1 [633c 0q 8f 0s 0p], Perk 1.1 [0c 0q 0f 0s 0p], Dezor 1.0 [0c 0q 1f 0s 0p], GBrowser 1.0 [0c 0q 0f 0s 0p], Privacy Browser 1.0 [0c 0q 3f 0s 0p], 360 Phone Browser 1.0 [0c 0q 0f 0s 0p], Catalyst 1.0 [0c 0q 0f 0s 0p], Companion 1.0 [0c 0q 2f 0s 0p], Arctic Fox 1.0 [0c 0q 1f 512s 0p], Ghost Browser 1.0 [0c 0q 1f 0s 0p], Flock 1.0 [1406c 0q 0f 0s 0p], Ninetails 1.0 [0c 0q 0f 0s 0p], Min 1.0* [0c 0q 0f 0s 0p], Mercury 1.0 [0c 0q 0f 0s 0p], IceDragon 1.0* [0c 0q 0f 0s 1p], HotJava 1.0 [255c 0q 0f 0s 10p], Bromite 1.0 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Waterfox: Memory leak -> Null pointer exception — hn "waterfox": 141 in the two years to 2024-12, 444 since (224 of them in the last 12 months), by 84 people before and 285 since in 197 threads
- Comet: Race condition -> Memory leak — hn "comet + perplexity": 0 in the two years to 2024-12, 148 since (32 of them in the last 12 months), by 0 people before and 133 since in 114 threads; wiki Comet_(browser): no recorded readers in 2024-11 under this or a former title, 1,842 a month now
- ChatGPT Atlas: Race condition -> Memory leak — hn "chatgpt atlas": 0 in the two years to 2024-12, 102 since (29 of them in the last 12 months), by 0 people before and 84 since in 72 threads; wiki ChatGPT_Atlas: no recorded readers in 2024-11 under this or a former title, 3,963 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
