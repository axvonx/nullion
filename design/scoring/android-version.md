# Scoring: android-version (Name an Android version)

23 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (13%) | 3 | 0 |
| npe | 19 (83%) | 19 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 1 (4%) | 1 | 0 |

Same tier as today: 23/23 (100%).

## Off-by-one (3)

Gingerbread 5.0* [3316c 485q 0f 0s 0p], Oreo 4.5 [5518c 1370q 0f 0s 0p], Lollipop 4.4 [5775c 2800q 0f 0s 0p]

## Null pointer exception (19)

KitKat 4.3 [5098c 1481q 0f 0s 0p], Marshmallow 4.3 [5324c 2169q 0f 0s 0p], Pie 4.3 [5541c 631q 0f 0s 0p], Ice Cream Sandwich 4.2 [4446c 1248q 0f 0s 0p], Nougat 4.2 [5676c 878q 1f 0s 0p], Jelly Bean 4.0 [4265c 835q 1f 0s 0p], Vanilla Ice Cream 3.0* [8977c 0q 0f 0s 0p], Tiramisu 3.0* [7861c 296q 9f 0s 0p], Snow Cone 3.0* [0c 550q 0f 0s 0p], Honeycomb 2.9 [2179c 885q 0f 0s 0p], Froyo 2.9 [2232c 851q 0f 0s 0p], Eclair 2.8 [2215c 93q 0f 0s 0p], Cupcake 2.8 [1898c 36q 0f 0s 0p], Donut 2.0 [1837c 25q 2f 0s 0p], Baklava 2.0* [16522c 0q 0f 0s 0p], Upside Down Cake 2.0* [9407c 125q 0f 0s 0p], Quince Tart 2.0* [6394c 973q 0f 0s 0p], Red Velvet Cake 2.0* [5737c 0q 0f 0s 0p], Cinnamon Bun 0.8 [38345c 0q 0f 0s 0p]^

## Memory leak (0)



## Race condition (0)



## Heisenbug (1)

Snow Cone v2 1.9 [0c 7q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
