# Scoring: amd-microarchitecture (Name an AMD CPU microarchitecture)

140 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 6 | 0 |
| npe | 19 (14%) | 6 | 0 |
| leak | 9 (6%) | 24 | 0 |
| race | 7 (5%) | 44 | 0 |
| heisenbug | 104 (74%) | 60 | 0 |

Same tier as today: 65/140 (46%).

## Off-by-one (1)

Zen 4.4 [2902c 0q 0f 0s 0p]

## Null pointer exception (19)

Zen 2 3.6 [5307c 0q 0f 0s 0p], Zen 3 3.5 [8259c 0q 0f 0s 0p], Bulldozer 3.5 [2280c 0q 0f 0s 0p], Zen 4 3.3 [8249c 0q 0f 0s 0p], Cezanne 3.0* [0c 0q 0f 0s 0p], K8 2.9 [765c 0q 2f 0s 0p], Zen+ 2.6 [1415c 0q 0f 0s 0p], Piledriver 2.6 [1162c 0q 0f 0s 0p], Barcelona 2.5 [0c 0q 0f 0s 0p], Zen 5 2.5 [13431c 0q 1f 0s 0p], Renoir 2.4 [0c 0q 0f 0s 0p], K7 2.4 [0c 0q 0f 0s 0p], Zeppelin 2.2 [0c 0q 4f 0s 0p], Steamroller 2.1 [832c 0q 0f 0s 0p], K10 2.1 [1149c 0q 0f 0s 0p], Raven Ridge 2.1 [0c 0q 0f 0s 0p], K6 2.0 [1528c 0q 0f 0s 0p], Vishera 2.0 [0c 0q 0f 0s 0p], Llano 2.0 [0c 0q 0f 0s 0p]

## Memory leak (9)

Deneb 1.9 [0c 181q 0f 0s 0p], Picasso 1.7 [0c 2540q 2f 0s 0p], Istanbul 1.5 [0c 632q 2f 0s 0p], Windsor 1.4 [0c 2766q 1f 0s 0p], Beema 1.1 [5384c 0q 0f 0s 0p], Dalí 1.0* [0c 45q 0f 0s 0p], Trinidad 0.9 [0c 190q 0f 0s 0p], Orleans 0.6 [0c 227q 0f 0s 0p], Zen 6 0.5 [18223c 0q 0f 0s 0p]

## Race condition (7)

Jaguar 1.9 [2052c 0q 2f 0s 0p], Thunderbird 1.8 [0c 0q 43f 0s 0p], K6-2 1.8 [1545c 0q 0f 0s 0p], Excavator 1.4 [1693c 0q 0f 0s 0p], Kuma 1.3 [0c 11q 1f 0s 0p], Callisto 0.8 [0c 19q 2f 0s 0p], Pluto 0.5 [0c 13q 0f 0s 0p]

## Heisenbug (104)

Trinity 2.0 [0c 0q 0f 0s 0p], Bobcat 1.9 [450c 0q 4f 0s 0p], Zen 3+ 1.9 [0c 0q 0f 0s 0p], Kaveri 1.9 [0c 0q 0f 0s 0p], Palomino 1.7 [0c 0q 0f 0s 0p], Shanghai 1.6 [0c 0q 0f 0s 0p], Barton 1.6 [0c 0q 0f 0s 0p], Richland 1.6 [0c 0q 0f 0s 0p], Rembrandt 1.6 [0c 0q 0f 0s 0p], Thuban 1.6 [0c 0q 1f 0s 0p], Carrizo 1.5 [0c 0q 0f 0s 0p], Kabini 1.5 [0c 0q 0f 0s 0p], Valencia 1.4 [0c 0q 0f 0s 0p], Puma 1.4 [452c 0q 0f 0s 0p], Bristol Ridge 1.4 [0c 0q 0f 0s 0p], Zambezi 1.4 [0c 0q 0f 0s 0p], Zen 4c 1.3 [0c 0q 4f 0s 0p], K5 1.3 [1012c 0q 0f 0s 0p], Phoenix 1.3 [0c 0q 0f 0s 0p], Interlagos 1.3 [0c 0q 0f 0s 0p], Toledo 1.2 [0c 0q 0f 0s 0p], ClawHammer 1.2 [0c 0q 0f 0s 0p], Toronto 1.2 [0c 0q 0f 0s 0p], Mullins 1.2 [0c 0q 0f 0s 0p], Magny-Cours 1.2 [0c 0q 0f 0s 0p], Zacate 1.2 [0c 0q 0f 0s 0p], Lucienne 1.2 [0c 0q 0f 0s 0p], Heka 1.2 [0c 0q 1f 0s 0p], Brisbane 1.1 [0c 0q 0f 0s 0p], Taylor 1.1 [0c 0q 0f 0s 0p], Thoroughbred 1.1 [0c 0q 0f 0s 0p], Newcastle 1.1 [0c 0q 0f 0s 0p], K6-III 1.1 [1107c 0q 0f 0s 0p], Zen 5c 1.1 [0c 0q 0f 0s 0p], Manchester 1.1 [0c 0q 0f 0s 0p], Morgan 1.0 [0c 0q 1f 0s 0p], Strix Point 1.0 [0c 0q 3f 0s 0p], Stoney Ridge 1.0 [0c 0q 0f 0s 0p], Keene 1.0 [0c 0q 0f 0s 0p], Georgetown 1.0 [0c 0q 0f 0s 0p], Italy 1.0* [0c 0q 0f 0s 0p], Roma 1.0* [0c 0q 0f 0s 0p], Propus 1.0 [0c 0q 0f 0s 0p], Desna 1.0 [0c 0q 0f 0s 0p], Paris 1.0 [0c 0q 0f 0s 0p], Richmond 1.0 [0c 0q 1f 0s 0p], Lisbon 1.0 [0c 0q 0f 0s 0p], Ontario 1.0 [0c 0q 0f 0s 0p], Delhi 0.9 [0c 0q 0f 0s 0p], Abu Dhabi 0.9 [0c 0q 0f 0s 0p], Thorton 0.9 [0c 0q 0f 0s 0p], Zosma 0.9 [0c 0q 0f 0s 0p], Regor 0.9 [0c 0q 2f 0s 0p], Winchester 0.9 [0c 0q 0f 0s 0p], Mendocino 0.9 [0c 0q 0f 0s 0p], Family 11h 0.9 [0c 0q 0f 0s 0p], Troy 0.9 [0c 0q 0f 0s 0p], Newark 0.9 [0c 0q 0f 0s 0p], Sable 0.9 [0c 0q 5f 0s 0p], K9 0.8 [86c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
