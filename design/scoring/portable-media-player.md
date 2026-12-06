# Scoring: portable-media-player (Name a portable media player)

45 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (9%) | 4 | 0 |
| npe | 6 (13%) | 6 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 7 (16%) | 5 | 0 |
| heisenbug | 27 (60%) | 29 | 0 |

Same tier as today: 43/45 (96%).

## Off-by-one (4)

iPod 5.9 [48099c 717q 0f 0s 1283p], MP3 player 5.8 [5366c 42q 0f 0s 311p], iPod Classic 4.8 [17425c 0q 0f 0s 54p], iPod Touch 4.7 [16157c 575q 0f 0s 147p]

## Null pointer exception (6)

iPod Nano 4.0* [17294c 587q 59f 0s 70p], Walkman 4.0* [15647c 0q 0f 0s 243p], iPod Shuffle 3.0* [10565c 0q 2f 0s 34p], Zune 2.4 [8203c 44q 1f 0s 173p], Creative Zen 2.0 [2412c 0q 1f 0s 8p], iPod Mini 2.0* [6254c 0q 0f 0s 23p]

## Memory leak (1)

Yoto 0.8 [1681c 0q 0f 0s 0p]

## Race condition (7)

Discman 1.9 [4642c 0q 0f 0s 33p], Sansa 1.8 [2111c 12q 1f 0s 36p], Zune HD 1.4 [1622c 7q 0f 0s 4p], Archos 1.4 [666c 25q 0f 0s 10p], FiiO 1.1 [222c 0q 0f 0s 52p], Samsung Yepp 1.0 [483c 0q 0f 0s 21p], PonoPlayer 1.0 [1856c 0q 0f 0s 1p]

## Heisenbug (27)

Diamond Rio 1.9 [613c 0q 0f 0s 0p], iRiver 1.9 [1362c 0q 0f 0s 13p], Creative Nomad 1.7 [987c 0q 0f 0s 0p], Creative MuVo 1.6 [400c 0q 0f 0s 5p], iPodLinux 1.5 [790c 0q 0f 0s 5p], Philips GoGear 1.4 [193c 0q 0f 0s 0p], Samsung Galaxy Player 1.2 [500c 0q 0f 0s 1p], Portable Media Center 1.2 [166c 0q 0f 0s 0p], RCA Lyra 1.2 [341c 0q 6f 0s 1p], Cowon iAudio 1.1 [216c 0q 0f 0s 4p], Archos Jukebox 1.1 [573c 0q 0f 0s 3p], Astell&Kern 1.0 [0c 0q 0f 0s 2p], Archos Gmini 1.0 [150c 0q 0f 0s 3p], Dell Digital Jukebox 1.0 [298c 0q 0f 0s 0p], Gigabeat 1.0 [215c 0q 0f 0s 1p], MPMan 0.9 [461c 0q 0f 0s 0p], Zune software 0.9 [765c 0q 0f 0s 2p], iRiver Clix 0.9 [215c 0q 0f 0s 1p], Olympus m:robe 0.7 [121c 0q 0f 0s 0p], Shanling 0.7 [0c 0q 0f 0s 9p], Mpio 0.7 [101c 0q 0f 0s 2p], HiBy 0.7 [0c 0q 0f 0s 14p], Pioneer XDP 0.6 [0c 0q 0f 0s 0p], TrekStor Vibez 0.6 [10c 0q 0f 0s 0p], Cowon Plenue 0.5 [32c 0q 0f 0s 2p], Zvue 0.5 [18c 0q 0f 0s 0p], Sony Signature Series 0.5 [0c 0q 0f 0s 0p]

## Recency: lifted one tier by a rise in the last two years

- Yoto: Race condition -> Memory leak — hn "yoto + cards": 10 in the two years to 2024-12, 68 since (31 of them in the last 12 months), by 10 people before and 61 since in 24 threads; wiki Yoto_(audio_player): no recorded readers in 2024-11 under this or a former title, 1,681 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
