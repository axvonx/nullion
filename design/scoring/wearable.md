# Scoring: wearable (Name a smartwatch or fitness tracker line)

56 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (7%) | 2 | 0 |
| npe | 11 (20%) | 10 | 0 |
| leak | 4 (7%) | 5 | 0 |
| race | 2 (4%) | 18 | 0 |
| heisenbug | 35 (62%) | 21 | 0 |

Same tier as today: 31/56 (55%).

## Off-by-one (4)

Apple Watch 5.9 [28012c 2404q 9f 0s 0p], Fitbit 5.4 [5345c 248q 0f 0s 0p], Pixel Watch 5.0* [1768c 0q 0f 0s 0p], Samsung Galaxy Watch 4.7 [1658c 14q 0f 0s 0p]

## Null pointer exception (11)

Xiaomi Mi Band 4.0* [0c 0q 0f 0s 0p], Garmin 3.7 [14366c 163q 0f 0s 0p], Moto 360 3.0* [528c 51q 0f 0s 0p], Pebble 2.9 [3839c 290q 0f 0s 0p], Huawei Watch 2.9 [569c 0q 0f 0s 0p], Samsung Gear 2.6 [548c 137q 0f 0s 0p], Jawbone UP 2.5 [0c 0q 0f 0s 0p], Whoop 2.5 [9748c 0q 0f 0s 0p], Amazfit 2.2 [5092c 0q 0f 0s 0p], Polar 2.2 [1745c 0q 3f 106s 0p], Samsung Galaxy Fit 2.0 [517c 0q 0f 0s 0p]

## Memory leak (4)

Oura 1.9 [9288c 0q 1f 0s 0p], Microsoft Band 1.8 [310c 253q 0f 0s 0p], Withings 1.7 [1705c 46q 0f 0s 0p], Sony SmartWatch 1.4 [397c 298q 0f 0s 0p]

## Race condition (2)

Suunto 1.9 [2023c 0q 0f 0s 0p], Coros 1.1 [3692c 0q 0f 0s 0p]

## Heisenbug (35)

TicWatch 1.9 [0c 0q 0f 0s 0p], Timex Datalink 1.9 [1007c 0q 1f 0s 0p], Nike+ FuelBand 1.9 [660c 0q 0f 0s 0p], Misfit 1.8 [279c 0q 0f 0s 0p], LG G Watch 1.8 [134c 0q 0f 0s 0p], Samsung Galaxy Ring 1.6 [721c 0q 0f 0s 0p], Casio Databank 1.4 [1015c 0q 0f 0s 0p], Wahoo 1.4 [0c 0q 0f 0s 0p], Fossil Gen 1.4 [0c 0q 0f 0s 0p], Asus ZenWatch 1.2 [86c 0q 0f 0s 0p], Lenovo Watch 1.2 [33c 0q 0f 0s 0p], CMF Watch 1.2 [0c 0q 0f 0s 0p], PineTime 1.1 [0c 0q 0f 0s 0p], MetaWatch 1.1 [62c 4q 0f 0s 0p], Colmi 1.1 [0c 0q 0f 0s 0p], Motoactv 1.1 [104c 0q 0f 0s 0p], Bangle.js 1.1 [0c 0q 0f 0s 0p], Seiko Data 2000 1.0 [0c 0q 0f 0s 0p], Qualcomm Toq 0.9 [37c 0q 0f 0s 0p], Ultrahuman 0.9 [0c 0q 0f 0s 0p], I'm Watch 0.9 [44c 0q 0f 0s 0p], WIMM One 0.7 [20c 0q 0f 0s 0p], BodyMedia 0.7 [129c 0q 0f 0s 0p], Omate TrueSmart 0.6 [62c 0q 0f 0s 0p], Kreyos 0.6 [10c 0q 0f 0s 0p], Fossil Wrist PDA 0.5 [324c 0q 0f 0s 0p], Olio Model One 0.5 [39c 0q 0f 0s 0p], Simband 0.5 [0c 0q 0f 0s 0p], Open Smartwatch 0.5 [0c 0q 0f 0s 0p], Smart Personal Objects Technology 0.5 [107c 0q 0f 0s 0p], Ruputer 0.5 [116c 0q 0f 0s 0p], ZYPAD 0.4 [82c 0q 0f 0s 0p], Martian Watches 0.4 [34c 0q 0f 0s 0p], Neptune Pine 0.3 [45c 0q 0f 0s 0p], WakeMate 0.3 [47c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
