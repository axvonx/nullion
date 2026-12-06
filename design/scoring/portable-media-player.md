# Scoring: portable-media-player (Name a portable media player)

45 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (9%) | 4 | 0 |
| npe | 6 (13%) | 6 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 5 (11%) | 5 | 0 |
| heisenbug | 29 (64%) | 29 | 0 |

Same tier as today: 45/45 (100%).

## Off-by-one (4)

iPod 5.9 [48099c 717q 0f 0s], MP3 player 5.8 [5366c 42q 0f 0s], iPod Classic 4.8 [17425c 0q 0f 0s], iPod Touch 4.7 [16157c 575q 0f 0s]

## Null pointer exception (6)

iPod Nano 4.0* [17294c 587q 59f 0s], Walkman 4.0* [15647c 0q 0f 0s], iPod Shuffle 3.0* [10565c 0q 2f 0s], Zune 2.4 [8203c 44q 1f 0s], Creative Zen 2.0 [2412c 0q 1f 0s], iPod Mini 2.0* [6254c 0q 0f 0s]

## Memory leak (1)

Yoto 0.8 [1681c 0q 0f 0s]

## Race condition (5)

Discman 1.9 [4642c 0q 0f 0s], Sansa 1.8 [2111c 12q 1f 0s], Zune HD 1.4 [1622c 7q 0f 0s], Archos 1.4 [666c 25q 0f 0s], PonoPlayer 1.0 [1856c 0q 0f 0s]

## Heisenbug (29)

Diamond Rio 1.9 [613c 0q 0f 0s], iRiver 1.9 [1362c 0q 0f 0s], Creative Nomad 1.7 [987c 0q 0f 0s], Creative MuVo 1.6 [400c 0q 0f 0s], iPodLinux 1.5 [790c 0q 0f 0s], Philips GoGear 1.4 [193c 0q 0f 0s], Samsung Galaxy Player 1.2 [500c 0q 0f 0s], Portable Media Center 1.2 [166c 0q 0f 0s], RCA Lyra 1.2 [341c 0q 6f 0s], Cowon iAudio 1.1 [216c 0q 0f 0s], Archos Jukebox 1.1 [573c 0q 0f 0s], FiiO 1.1 [222c 0q 0f 0s], Astell&Kern 1.0 [0c 0q 0f 0s], Samsung Yepp 1.0 [483c 0q 0f 0s], Archos Gmini 1.0 [150c 0q 0f 0s], Dell Digital Jukebox 1.0 [298c 0q 0f 0s], Gigabeat 1.0 [215c 0q 0f 0s], MPMan 0.9 [461c 0q 0f 0s], Zune software 0.9 [765c 0q 0f 0s], iRiver Clix 0.9 [215c 0q 0f 0s], Olympus m:robe 0.7 [121c 0q 0f 0s], Shanling 0.7 [0c 0q 0f 0s], Mpio 0.7 [101c 0q 0f 0s], HiBy 0.7 [0c 0q 0f 0s], Pioneer XDP 0.6 [0c 0q 0f 0s], TrekStor Vibez 0.6 [10c 0q 0f 0s], Cowon Plenue 0.5 [32c 0q 0f 0s], Zvue 0.5 [18c 0q 0f 0s], Sony Signature Series 0.5 [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- Yoto: Race condition -> Memory leak — hn "yoto + cards": 10 in the two years to 2024-12, 68 since (31 of them in the last 12 months), by 10 people before and 61 since in 24 threads; wiki Yoto_(audio_player): no recorded readers in 2024-11 under this or a former title, 1,681 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
