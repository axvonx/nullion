# Scoring: timekeeping-bug (Name a timekeeping bug)

78 answers (Bit Flip and Works on my machine left out); 28 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (8%) | 6 | 0 |
| npe | 19 (24%) | 19 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 52 (67%) | 52 | 0 |

Same tier as today: 78/78 (100%).

## Off-by-one (6)

Year 2000 problem 6.1 [30400c 0q 0f 0s 0p], Year 2000 leap year problem 5.5 [0c 0q 0f 0s 0p], Year 1000 problem 5.2 [0c 0q 0f 0s 0p], leap year bug 5.0 [589c 0q 0f 0s 0p], Year 2038 problem 4.6 [30928c 66q 0f 0s 28p], Patriot missile failure at Dhahran 4.4 [0c 0q 0f 0s 0p]

## Null pointer exception (19)

Patriot missile failure 4.2 [0c 0q 0f 0s 0p], Year 1900 problem 4.0* [498c 0q 0f 0s 0p], 9/9/99 problem 4.0* [0c 0q 0f 0s 0p], Excel 1900 leap year bug 3.3 [0c 0q 0f 0s 0p], GPS week number rollover 3.1 [1623c 0q 0f 0s 6p], Year 2020 problem 3.0* [0c 0q 0f 0s 0p], 2015 leap second 2.9 [0c 0q 0f 0s 1p], Cloudflare 2017 leap second 2.8 [0c 0q 0f 0s 0p], 2012 leap second 2.7 [102036c 54q 0f 0s 0p], iOS New Year's alarm bug 2.7 [0c 0q 0f 0s 0p], Azure leap day outage 2.6 [0c 0q 0f 0s 0p], Year 10,000 problem 2.1 [0c 2q 0f 0s 16p], Zune leap-year freeze 2.0* [0c 0q 0f 0s 0p], 2106 problem 2.0* [0c 0q 0f 0s 1p], Unix billennium 2.0* [0c 0q 0f 0s 2p], Linux 208-day bug 2.0* [0c 0q 0f 0s 0p], Year 0 problem 2.0* [0c 0q 0f 0s 0p], Year 2010 problem 2.0* [0c 0q 0f 0s 0p], 19100 bug 2.0* [0c 0q 0f 0s 2p]

## Memory leak (1)

HFS+ 2040 date rollover 0.7 [0c 252q 2f 0s 0p]

## Race condition (0)



## Heisenbug (52)

jiffies wraparound 2.0 [0c 0q 0f 0s 0p], NTP era rollover 1.9 [0c 0q 0f 0s 1p], OpenVMS 10,000-day bug 1.9 [0c 0q 0f 0s 0p], Qantas Amadeus leap second outage 1.9 [0c 0q 0f 0s 0p], iOS 6 Do Not Disturb New Year bug 1.8 [0c 0q 0f 0s 0p], GPS week rollover (2038) 1.8 [0c 0q 0f 0s 6p], AMD EPYC Rome 1044-day bug 1.8 [0c 0q 0f 0s 0p], Japanese calendar era bug 1.7 [157c 0q 0f 0s 0p], TomTom leap year bug 1.7 [0c 0q 0f 0s 0p], Year 1582 problem 1.6 [0c 0q 0f 0s 0p], New Zealand fuel pump leap day bug 1.5 [0c 0q 0f 0s 0p], Boeing 787 248-day bug 1.5 [0c 0q 0f 0s 0p], NTP era rollover 2036 1.5 [0c 0q 0f 0s 0p], 2004 Los Angeles air traffic control outage 1.5 [0c 0q 0f 0s 0p], HPE SSD 32,768-hour bug 1.4 [0c 0q 0f 0s 0p], Boeing 787 51-day bug 1.4 [0c 0q 0f 0s 0p], Honda clock 2022 bug 1.4 [0c 0q 0f 0s 0p], ISO week-year bug 1.3 [0c 0q 0f 0s 0p], Year 2262 problem 1.2 [0c 0q 0f 0s 0p], Year 2079 problem 1.2 [0c 0q 0f 0s 0p], gpsd 2021 rollover bug 1.2 [0c 0q 0f 0s 0p], HFS 2040 problem 1.2 [0c 0q 0f 0s 0p], 2016 GPS 13-microsecond anomaly 1.1 [0c 0q 0f 0s 0p], Year 292,277,026,596 problem 1.1 [0c 0q 0f 0s 0p], SpamAssassin 2010 bug 1.0 [0c 0q 0f 0s 0p], Year 2011 problem 1.0* [243c 0q 0f 0s 0p], Y2K22 bug 1.0* [0c 0q 0f 0s 0p], Years 32,768 and 65,536 problems 1.0* [0c 0q 0f 0s 0p], iOS 1970 brick bug 1.0* [0c 0q 0f 0s 0p], 1989 32,768-day hospital bug 1.0* [0c 0q 0f 0s 0p], iOS 11 December 2 crash bug 1.0* [0c 0q 0f 0s 0p], iOS 6 Do Not Disturb bug 1.0* [0c 0q 0f 0s 0p], Year 2100 problem 1.0* [0c 0q 0f 0s 0p], PlayStation 3 leap year bug 1.0* [0c 0q 0f 0s 0p], Domain/OS 1997 clock rollover 1.0* [0c 0q 0f 0s 0p], Deep Impact time overflow 1.0 [0c 0q 0f 0s 0p], Splunk 2020 timestamp bug 0.9 [0c 0q 0f 0s 0p], HPE SSD 40,000-hour bug 0.9 [0c 0q 0f 0s 0p], Airbus A350 149-hour bug 0.8 [0c 0q 0f 0s 0p], Showa 100 problem 0.8 [0c 0q 0f 0s 0p], EA Sports WRC leap day bug 0.8 [0c 0q 0f 0s 0p], Motorola Oncore leap second bug 0.7 [0c 0q 0f 0s 0p], Tiwai Point smelter leap year bug 0.5 [0c 0q 0f 0s 0p], Theatrhythm Final Bar Line leap day bug 0.3 [0c 0q 0f 0s 0p], WWE 2K20 New Year bug 0.0* [0c 0q 0f 0s 0p], Year 2042 problem 0.0* [0c 0q 0f 0s 0p], Year 2108 problem 0.0* [0c 0q 0f 0s 0p], Android 4.2 missing December bug 0.0* [0c 0q 0f 0s 0p], DATE75 0.0* [0c 0q 0f 0s 0p], Honda clock bug 0.0* [0c 0q 0f 0s 0p], Crucial M4 5184-hour bug 0.0* [0c 0q 0f 0s 0p], Year 2040 problem 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
