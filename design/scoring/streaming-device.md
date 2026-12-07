# Scoring: streaming-device (Name a TV streaming box or media player device)

31 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (13%) | 5 | 0 |
| npe | 4 (13%) | 3 | 0 |
| leak | 0 (0%) | 2 | 0 |
| race | 2 (6%) | 9 | 0 |
| heisenbug | 21 (68%) | 12 | 0 |

Same tier as today: 19/31 (61%).

## Off-by-one (4)

Roku 5.3 [0c 505q 0f 0s 0p], Apple TV 5.2 [42751c 610q 0f 0s 0p], Chromecast 5.1 [0c 2161q 0f 0s 0p], Amazon Fire TV 4.9 [0c 225q 0f 0s 0p]

## Null pointer exception (4)

Nvidia Shield TV 2.7 [0c 0q 0f 0s 0p], TiVo 2.5 [0c 12q 0f 0s 0p], Google TV Streamer 2.4 [0c 0q 0f 0s 0p], Xiaomi Mi Box 2.4 [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

Nexus Player 1.4 [0c 16q 0f 0s 0p], Boxee Box 1.1 [0c 28q 0f 0s 0p]

## Heisenbug (21)

X96 Max 1.3 [0c 0q 0f 0s 0p], Mecool 1.2 [0c 0q 0f 0s 0p], Vero 4K 1.1 [0c 0q 0f 0s 0p], Slingbox 1.0 [0c 0q 0f 0s 0p], H96 Max 1.0 [0c 0q 0f 0s 0p], WeTek Play 1.0 [0c 0q 0f 0s 0p], Dreambox 1.0 [0c 0q 0f 0s 0p], Phicomm N1 0.9 [0c 0q 0f 0s 0p], Beelink GT-King 0.8 [0c 0q 0f 0s 0p], Mecool KII Pro 0.8 [0c 0q 0f 0s 0p], Nexbox A95X 0.8 [0c 0q 0f 0s 0p], Tanix TX3 0.7 [0c 0q 0f 0s 0p], Minix Neo 0.7 [0c 0q 0f 0s 0p], Tronsmart Vega S95 0.6 [0c 0q 0f 0s 0p], Amkette EvoTV 0.6 [0c 0q 0f 0s 0p], Logitech Revue 0.6 [0c 0q 0f 0s 0p], Netgear Digital Entertainer 0.6 [0c 0q 0f 0s 0p], Ugoos AM6 0.5 [0c 0q 0f 0s 0p], HP MediaSmart Connect 0.5 [0c 0q 0f 0s 0p], Hauppauge MediaMVP 0.4 [0c 0q 0f 0s 0p], Hwacom AmazeTV 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
