# Scoring: timekeeping-bug (Name a timekeeping bug)

14 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (21%) | 3 | 0 |
| npe | 7 (50%) | 7 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 4 (29%) | 4 | 0 |

Same tier as today: 14/14 (100%).

## Off-by-one (3)

Year 2000 problem 6.1 [30400c 0q 0f 0s], Year 2038 problem 4.6 [30928c 66q 0f 0s], Patriot missile failure at Dhahran 4.4 [0c 0q 0f 0s]

## Null pointer exception (7)

Excel 1900 leap year bug 3.3 [0c 0q 0f 0s], GPS week number rollover 3.1 [1623c 0q 0f 0s], Cloudflare 2017 leap second 2.8 [0c 0q 0f 0s], 2012 leap second 2.7 [0c 0q 0f 0s], Year 10,000 problem 2.1 [0c 2q 0f 0s], Zune leap-year freeze 2.0* [0c 0q 0f 0s], 2106 problem 2.0* [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (4)

NTP era rollover 1.9 [0c 0q 0f 0s], Boeing 787 248-day bug 1.5 [0c 0q 0f 0s], NTP era rollover 2036 1.5 [0c 0q 0f 0s], Y2K22 bug 1.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
